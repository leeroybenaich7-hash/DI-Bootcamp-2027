from mcp.server.fastmcp import FastMCP

# log_level="WARNING" keeps the output short
mcp = FastMCP("DemoServer", log_level="WARNING")


@mcp.tool()
def add(a: int, b: int) -> int:
    """Add two numbers."""
    return a + b


# Optional exercise
@mcp.tool()
def multiply(a: int, b: int) -> int:
    """Multiply two numbers."""
    return a * b


@mcp.tool()
def greet(name: str) -> str:
    """Return a greeting string."""
    return f"Hello, {name}!"


@mcp.resource("info://server")
def server_info() -> str:
    """Short description of this server."""
    return "DemoServer: add, multiply and greet."


if __name__ == "__main__":
    mcp.run()
