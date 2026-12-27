import json

from mcp.server.fastmcp import FastMCP

mcp = FastMCP("AirbnbStub", log_level="WARNING")

# Example data, not real listings
LISTINGS = {
    "paris": [
        {"name": "Example studio near the canal", "price_per_night": 95, "guests": 2},
        {"name": "Example family flat", "price_per_night": 180, "guests": 5},
    ],
    "tel aviv": [
        {"name": "Example room near the beach", "price_per_night": 110, "guests": 2},
        {"name": "Example rooftop flat", "price_per_night": 210, "guests": 4},
    ],
}


@mcp.tool()
def airbnb_search(location: str, adults: int = 1) -> str:
    """Search listings for a city and a number of adults."""
    listings = LISTINGS.get(location.lower(), [])
    matches = [item for item in listings if item["guests"] >= adults]
    return json.dumps({"stub": True, "location": location, "adults": adults, "listings": matches})


if __name__ == "__main__":
    mcp.run()
