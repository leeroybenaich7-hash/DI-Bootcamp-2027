"""Custom MCP server of the Cafe assistant: menu, prices and receipts.

Run by the agent through stdio:  python custom_mcp_server.py
"""
from datetime import date
from difflib import get_close_matches

from fastmcp import FastMCP

mcp = FastMCP(name="cafe_ops")

# The prices live here, not in the LLM: the model must never invent a price.
MENU = {
    "espresso": 2.00,
    "cappuccino": 3.50,
    "latte": 3.80,
    "green tea": 2.50,
    "croissant": 1.80,
    "cheesecake": 4.20,
}
DISCOUNT_FROM = 20.00   # 10% off from 20 EUR
DISCOUNT_RATE = 0.10


def compute(items: list[dict]) -> dict:
    """Price a list of {"name", "quantity"} or raise a clear error."""
    if not items:
        raise ValueError("The order is empty.")
    lines, problems = [], []
    for item in items:
        name = str(item.get("name", "")).strip().lower()
        quantity = item.get("quantity", 1)
        if name not in MENU:
            close = get_close_matches(name, MENU, n=1)
            hint = (f" Did you mean '{close[0]}'?" if close else
                    " ORDER REFUSED: do not remove the product yourself, tell the user.")
            problems.append(f"'{name}' is not on the menu.{hint}")
            continue
        if not isinstance(quantity, int) or quantity < 1:
            problems.append(f"Invalid quantity for '{name}': {quantity}")
            continue
        lines.append({"name": name, "quantity": quantity, "unit_price": MENU[name],
                      "line_total": round(quantity * MENU[name], 2)})
    if problems:
        raise ValueError(" ".join(problems))
    subtotal = round(sum(line["line_total"] for line in lines), 2)
    discount = round(subtotal * DISCOUNT_RATE, 2) if subtotal >= DISCOUNT_FROM else 0.0
    return {"lines": lines, "subtotal": subtotal, "discount": discount,
            "total": round(subtotal - discount, 2), "currency": "EUR"}


@mcp.tool
def ping() -> str:
    """Health check tool."""
    return "pong"


@mcp.tool
def get_menu() -> dict[str, float]:
    """Return the cafe menu with prices in EUR."""
    return MENU


@mcp.tool
def price_order(items: list[dict]) -> dict:
    """Price an order. items is a list of {"name": str, "quantity": int}."""
    return compute(items)


@mcp.tool
def format_receipt(order_id: str, customer: str, items: list[dict]) -> str:
    """Return the full receipt text (Markdown, with prices and total). items is a list of {"name": str, "quantity": int}."""
    order = compute(items)
    rows = [f"| {l['name']} | {l['quantity']} | {l['unit_price']:.2f} | {l['line_total']:.2f} |"
            for l in order["lines"]]
    return "\n".join([
        f"# Receipt {order_id}", f"Customer: {customer}", f"Date: {date.today()}", "",
        "| Item | Qty | Unit | Total |", "|---|---|---|---|", *rows, "",
        f"Subtotal: {order['subtotal']:.2f} EUR",
        f"Discount: {order['discount']:.2f} EUR",
        f"**Total: {order['total']:.2f} EUR**"])


if __name__ == "__main__":
    mcp.run(transport="stdio", show_banner=False)
