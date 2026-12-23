# Task 1 - Implement server.py
# Create FastMCP("WeatherDemo").
# Register get_weather(city: str) tool that returns a dict like
# { "city": city, "temp_c": 21, "condition": "sunny" } using a small in-memory lookup.
# If city not found, return an error dict.
# Register cities://list resource that returns the supported cities as text.
# In __main__, start the server with mcp.run().
# Optional: log tool calls to stderr.

import logging

from mcp.server.fastmcp import FastMCP

# logging writes to stderr: stdout is reserved for the MCP messages
logging.basicConfig(level=logging.INFO)

mcp = FastMCP("WeatherDemo")

CITY_DATA = {
    "paris": {"city": "Paris", "temp_c": 21, "condition": "sunny"},
    "london": {"city": "London", "temp_c": 18, "condition": "cloudy"},
    "nyc": {"city": "NYC", "temp_c": 24, "condition": "breezy"},
}


@mcp.tool()
def get_weather(city: str) -> dict:
    """Return simple (static) weather info for a supported city."""
    logging.info("get_weather called for %s", city)
    data = CITY_DATA.get(city.strip().lower())
    if data is None:
        names = ", ".join(c["city"] for c in CITY_DATA.values())
        return {"error": f"Unsupported city: {city}. Try one of: {names}"}
    return data


@mcp.resource("cities://list")
def list_cities() -> str:
    """Return the supported cities, one per line."""
    logging.info("cities://list was read")
    return "\n".join(c["city"] for c in CITY_DATA.values())


if __name__ == "__main__":
    mcp.run()
