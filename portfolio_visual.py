"""Append an editorial visual layer without rewriting the original portfolio data."""
import base64
import json
from pathlib import Path

ROOT = Path(__file__).resolve().parent
def asset(filename, mime):
    return f"data:{mime};base64," + base64.b64encode((ROOT / 'assets' / filename).read_bytes()).decode('ascii')

def enhance(html):
    css = (ROOT / 'visual_refresh.css').read_text(encoding='utf-8')
    script = (ROOT / 'visual_refresh.js').read_text(encoding='utf-8')
    assets = {'serenity': asset('serenity.jpg','image/jpeg'),
              'engrow': asset('engrow.png','image/png'),
              'abm': asset('abm.png','image/png')}
    script = script.replace('__VISUAL_ASSETS__', json.dumps(assets))
    html = html.replace('</head>', '<style>\n' + css + '\n</style></head>', 1)
    return html.replace('</body></html>', '<script>\n' + script + '\n</script></body></html>', 1)
