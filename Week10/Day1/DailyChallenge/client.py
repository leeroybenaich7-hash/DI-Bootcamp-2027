# Task 2 - Implement client.py
# Use StdioServerParameters(command="mcp", args=["run", "server.py"], env=None).
# With stdio_client(...) + ClientSession, call initialize().
# List and print resources; list and print tools.
# Read cities://list and print its content.
# Call get_weather with a valid city (e.g., "Paris") and print the returned dict.

import asyncio
import json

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

            resources = await session.list_resources()
            print("Resources:")
            for resource in resources.resources:
                print(f"- {resource.uri} ({resource.name})")

            tools = await session.list_tools()
            print("Tools:")
            for tool in tools.tools:
                print(f"- {tool.name}: {tool.description}")

            cities = await session.read_resource("cities://list")
            print("cities://list ->")
            print(extract_content(cities))

            # The tool answer arrives as JSON text: json.loads makes it a dict again
            weather = await session.call_tool("get_weather", {"city": "Paris"})
            print("get_weather(Paris) ->", json.loads(extract_content(weather)))

            # Extra check: a city that is not supported returns an error dict
            unknown = await session.call_tool("get_weather", {"city": "Tokyo"})
            print("get_weather(Tokyo) ->", json.loads(extract_content(unknown)))


if __name__ == "__main__":
    asyncio.run(run())
