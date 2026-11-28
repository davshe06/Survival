"""Add highway exits to the per-state map data (data/se/XX.json -> "ex": [[dx, dy, exitRef, signText], ...]).
Pairs each ramp's sign text with the OSM exit number of the junction where the ramp leaves the highway.
Input: the output dir of tools/fetch-exits.py.  Usage: python3 tools/build-exits.py <exits-dir>"""
import sys, os, json, csv, math, collections
from shapely.geometry import Polygon, Point
from shapely.strtree import STRtree
from shapely.ops import unary_union
D = sys.argv[1]
src = open('data/map-se.js').read(); MD = json.loads(src[src.index('{'):src.rindex('}') + 1])
codes = [s['code'] for s in json.load(open('data/se/index.json'))['states']]
polys, names = [], []
for f in MD['states']:
    if f['n'] not in codes: continue
    rings = []
    for r in f['r']:
        x = y = 0; pts = []
        for i in range(0, len(r), 2): x += r[i]; y += r[i + 1]; pts.append((x / 1e4, y / 1e4))
        if len(pts) > 2: rings.append(Polygon(pts).buffer(0))
    polys.append(unary_union(rings)); names.append(f['n'])
tree = STRtree(polys)
def state_of(x, y):
    p = Point(x, y)
    for i in tree.query(p):
        if polys[i].contains(p): return names[i]
    i = tree.query_nearest(p, max_distance=0.02)
    return names[i[0]] if len(i) else None
dist = lambda a, b: math.hypot((a[0] - b[0]) * math.cos(math.radians(a[1])), a[1] - b[1]) * 111320
CELL = 0.002; jgrid = collections.defaultdict(list); J = []
for row in csv.reader(open(os.path.join(D, 'junctions.csv'))):
    x, y, ref = float(row[0]), float(row[1]), row[2]; J.append((x, y, ref)); jgrid[(int(x / CELL), int(y / CELL))].append(len(J) - 1)
def near_j(x, y, m):
    best, bd = None, m
    for dx in (-1, 0, 1):
        for dy in (-1, 0, 1):
            for i in jgrid.get((int(x / CELL) + dx, int(y / CELL) + dy), ()):
                d = dist((x, y), J[i][:2])
                if d < bd: best, bd = i, d
    return best
out = collections.defaultdict(list); usedJ = set(); seen = set()
for row in csv.reader(open(os.path.join(D, 'signs.csv'))):
    x, y, cls, sign = float(row[0]), float(row[1]), row[2], row[3]
    k = (round(x, 4), round(y, 4), sign)
    if k in seen: continue
    seen.add(k)
    j = near_j(x, y, 70); ref = J[j][2] if j is not None else ''
    if j is not None: usedJ.add(j)
    st = state_of(x, y)
    if st: out[st].append((x, y, ref, sign))
for i, (x, y, ref) in enumerate(J):  # exit numbers with no sign text
    if i in usedJ: continue
    st = state_of(x, y)
    if st: out[st].append((x, y, ref, ''))
tot = 0
for c in codes:
    a = sorted(out.get(c, []), key=lambda p: (round(p[1], 1), p[0])); flat = []; px = py = 0
    for x, y, ref, sign in a:
        ix, iy = round(x * 1e5), round(y * 1e5); flat.append([ix - px, iy - py, ref, sign]); px, py = ix, iy
    fn = f'data/se/{c}.json'; d = json.load(open(fn)); d['ex'] = flat
    json.dump(d, open(fn, 'w'), separators=(',', ':'), ensure_ascii=False); tot += len(flat)
    print(c, len(flat), sum(1 for p in a if p[2]), 'with exit numbers')
print('total', tot)
