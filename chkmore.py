import os, glob, re
DIST = r"D:\工作台\12.设计室\04_编辑排版\A-独立站\A6.ledleon-site\dist"
bad = []
for p in glob.glob(DIST + r"\**\search\index.html", recursive=True):
    h = open(p, encoding="utf-8").read()
    m = re.search(r"<button[^>]*data-search-more[^>]*>(.*?)</button>", h, re.S)
    txt = re.sub(r"<[^>]+>", "", m.group(1)).strip() if m else ""
    if not txt: bad.append(p)
    else: print(os.path.relpath(p, DIST).replace("\\","/"), "->", txt)
print("EMPTY:", len(bad))
