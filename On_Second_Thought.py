"""On Second Thought — Streamlit entry point, with the optional editorial enhancement."""
import sys
from pathlib import Path
import original_portfolio as original
from portfolio_visual import enhance

base_html = original.portfolio_html
def portfolio_html():
    return enhance(base_html())

original.portfolio_html = portfolio_html

if __name__ == "__main__":
    if "--export-html" in sys.argv:
        out = Path("On_Second_Thought.html")
        out.write_text(portfolio_html(), encoding="utf-8")
        print(f"Exported {out.resolve()}")
    else:
        original.main()
