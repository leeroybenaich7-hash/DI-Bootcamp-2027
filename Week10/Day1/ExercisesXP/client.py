# Exercise B - Client
# Use STDIO transport to spawn your server via the mcp CLI.
# Initialize a ClientSession.
# List resources and list tools; print their names.
# Read greeting://hello and call the add tool with a=1, b=7; print results.

import asyncio

from mcp import ClientSession, StdioServerParameters
from mcp.client.stdio import stdio_client

server_params = StdioServerParameters(command="mcp", args=["run", "server.py"], env=None)


def extract_content(payload):
    """Get the text out of an MCP response (resource or tool result)."""
    # A resource answer has "contents", a tool answer has "content"
    items = getattr(payload, "contents", None) or getattr(payload, "content", None)
    if items and hasattr(items[0], "text"):
        return items[0].text
    return str(payload)


async def run():
    async with stdio_client(server_params) as (read, write):
        async with ClientSession(read, write) as session:
            await session.initialize()

            # greeting://{name} has a parameter, so MCP lists it as a
            # resource TEMPLATE. The list of fixed resources is empty.
            resources = await session.list_resources()
            print("Resources:", [str(r.uri) for r in resources.resources])

            templates = await session.list_resource_templates()
            print("Resource templates:")
            for template in templates.resourceTemplates:
                print(f"- {template.uriTemplate} ({template.name})")

            tools = await session.list_tools()
            print("Tools:")
            for tool in tools.tools:
                print(f"- {tool.name}: {tool.description}")

            greeting = await session.read_resource("greeting://hello")
            print("greeting://hello ->", extract_content(greeting))

            result = await session.call_tool("add", {"a": 1, "b": 7})
            print("add(1, 7) ->", extract_content(result))


if __name__ == "__main__":
    asyncio.run(run())
