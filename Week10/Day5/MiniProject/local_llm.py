"""Tool calling for a local model that has no native support for it (llama3 in Ollama).

At each step the model must fill a JSON form: which action, with which arguments.
The form is converted into a normal LangChain tool call, so the agent code
is the same as with Gemini.
"""
import json
import uuid

from langchain_core.language_models.chat_models import BaseChatModel
from langchain_core.messages import AIMessage, HumanMessage, SystemMessage, ToolMessage
from langchain_core.outputs import ChatGeneration, ChatResult
from langchain_core.utils.function_calling import convert_to_openai_tool
from langchain_ollama import ChatOllama

PROTOCOL = """
TOOLS:
{tools}

Answer with ONE JSON object: {{"thought": "...", "action": "...", "args": {{...}}, "answer": "..."}}
- thought: what is already done, and what is still missing to satisfy the user.
- action: the name of ONE tool, or "final_answer" when nothing is missing.
- args: the arguments of the tool ({{}} for final_answer).
- answer: empty for a tool, or your message to the user for final_answer.
Tool results come back as "TOOL RESULT". Never invent a result, and do not repeat a call that worked."""


class LocalToolChat(BaseChatModel):
    model: str = "llama3"
    tool_schemas: list = []

    @property
    def _llm_type(self) -> str:
        return "ollama-json-tools"

    def bind_tools(self, tools, **kwargs):
        return self.model_copy(update={
            "tool_schemas": [convert_to_openai_tool(t)["function"] for t in tools]})

    def _system(self, text: str) -> str:
        lines = []
        for tool in self.tool_schemas:
            params = tool.get("parameters", {})
            required = params.get("required", [])
            args = ", ".join(f"{k}: {v.get('type', 'any')}" + ("" if k in required else " (optional)")
                             for k, v in params.get("properties", {}).items())
            lines.append(f"- {tool['name']}({args}): {tool.get('description', '').strip().splitlines()[0][:160]}")
        return text + "\n" + PROTOCOL.format(tools="\n".join(lines))

    def _history(self, messages):
        out = []
        for m in messages:
            if isinstance(m, SystemMessage):
                out.append(SystemMessage(self._system(m.content)))
            elif isinstance(m, ToolMessage):
                out.append(HumanMessage(f"TOOL RESULT ({m.name}): {m.text}"))
            elif isinstance(m, AIMessage) and m.tool_calls:
                call = m.tool_calls[0]
                out.append(AIMessage(json.dumps({"thought": m.content, "action": call["name"],
                                                 "args": call["args"], "answer": ""})))
            else:
                out.append(m)
        return out

    def _generate(self, messages, stop=None, run_manager=None, **kwargs) -> ChatResult:
        form = {"type": "object",
                "properties": {"thought": {"type": "string"},
                               "action": {"enum": [t["name"] for t in self.tool_schemas] + ["final_answer"]},
                               "args": {"type": "object"},
                               "answer": {"type": "string"}},
                "required": ["thought", "action", "args", "answer"]}
        llm = ChatOllama(model=self.model, temperature=0, num_ctx=8192, num_predict=900, format=form)
        text = llm.invoke(self._history(messages)).content
        try:
            data = json.loads(text)
        except json.JSONDecodeError:
            data = {"action": "final_answer", "answer": "The local model returned an invalid answer: " + text[:200]}
        if data["action"] == "final_answer":
            message = AIMessage(data.get("answer") or data.get("thought", ""))
        else:
            message = AIMessage(content=data["thought"], tool_calls=[
                {"name": data["action"], "args": data["args"], "id": "call_" + uuid.uuid4().hex[:8]}])
        return ChatResult(generations=[ChatGeneration(message=message)])
