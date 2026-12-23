# Exercise A - Server
# Create an MCP server with a name (e.g., "Demo").
# Add a tool add(a: int, b: int) -> int that returns the sum.
# Add a resource at URI template greeting://{name} that returns "Hello, {name}!".
# Start the server loop (STDIO).

from mcp.server.fastmcp import FastMCP

# log_level="WARNING" keeps the terminal output short
mcp = FastMCP("Demo", log_level="WARNING")


@mcp.tool()
def add(a: int, b: int) -> int:
    """Return the sum of two integers."""
    return a + b


@mcp.resource("greeting://{name}")
def greet(name: str) -> str:
    """Return a greeting for the given name."""
    return f"Hello, {name}!"


if __name__ == "__main__":
    # STDIO is the default transport
    mcp.run()
