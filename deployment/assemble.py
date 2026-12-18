"""Assemble a checked visitor copy of the owner-approved portfolio release."""
import base64, concurrent.futures, hashlib, json, re, urllib.parse, urllib.request
from pathlib import Path, PurePosixPath

ORIGIN = "https://chen-zhenru-design-portfolio.adroitraven16.chatgpt.site"
MAX_FILE = 25 * 1024 * 1024
OUT = Path("published")
MANIFEST = Path("deployment/portfolio-v120.json")

def materialize(entry):
    name = entry["path"]
    local = PurePosixPath(name)
    assert not local.is_absolute() and ".." not in local.parts and str(local) == name
    assert re.fullmatch(r"[0-9a-f]{64}", entry["sha256"])
    if "inline" in entry:
        body = base64.b64decode(entry["inline"], validate=True)
    else:
        route = entry["route"]
        assert route.startswith("/") and not route.startswith("//")
        request = urllib.request.Request(ORIGIN + route, headers={"User-Agent": "PortfolioPublish/1.0"})
        for attempt in range(2):
            try:
                with urllib.request.urlopen(request, timeout=35) as response:
                    assert response.status == 200
                    parsed = urllib.parse.urlsplit(response.url)
                    assert parsed.scheme == "https" and parsed.netloc == urllib.parse.urlsplit(ORIGIN).netloc
                    body = response.read(MAX_FILE + 1)
                break
            except (OSError, TimeoutError):
                if attempt == 1:
                    raise
    if len(body) != entry["size"] or len(body) > MAX_FILE or hashlib.sha256(body).hexdigest() != entry["sha256"]:
        raise RuntimeError(f"Asset differs from verified release: {name}")
    target = OUT.joinpath(*local.parts)
    target.parent.mkdir(parents=True, exist_ok=True)
    target.write_bytes(body)

entries = json.loads(MANIFEST.read_text(encoding="utf-8"))
assert len(entries) == 628 and len({e["path"] for e in entries}) == len(entries)
assert not OUT.exists()
with concurrent.futures.ThreadPoolExecutor(max_workers=8) as executor:
    list(executor.map(materialize, entries))
assert (OUT / "index.html").is_file() and (OUT / ".nojekyll").is_file()
print(f"Verified {len(entries)} files against the saved public release.")
