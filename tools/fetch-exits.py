"""Highway exit numbers and exit-sign text (OpenStreetMap via Overture Maps) for the map area.
  junctions.csv: lon, lat, exit ref               (base/infrastructure class=motorway_junction, OSM ref)
  signs.csv:     lon, lat, class, sign text        (start of each ramp/link segment with OSM destination tags)
Usage: python3 tools/fetch-exits.py <out-dir> [release] [W,S,E,N]"""
import sys, os, csv
import pyarrow.fs as pfs, pyarrow.dataset as ds, pyarrow.compute as pc
from shapely import wkb
OUT = sys.argv[1]; REL = sys.argv[2] if len(sys.argv) > 2 else '2026-11-18.0'
W, S, E, N = map(float, sys.argv[3].split(',')) if len(sys.argv) > 3 else (-95.2, 23.8, -52.3, 62.9)
os.makedirs(OUT, exist_ok=True)
fs = pfs.S3FileSystem(anonymous=True, region='us-west-2')
box = lambda: (pc.field('bbox', 'xmin') >= W) & (pc.field('bbox', 'xmax') <= E) & (pc.field('bbox', 'ymin') >= S) & (pc.field('bbox', 'ymax') <= N)
d = ds.dataset(f'overturemaps-us-west-2/release/{REL}/theme=base/type=infrastructure/', filesystem=fs, format='parquet')
n = 0
with open(os.path.join(OUT, 'junctions.csv'), 'w', newline='') as fh:
    w = csv.writer(fh)
    for b in d.to_batches(columns=['bbox', 'source_tags', 'names'], filter=box() & (pc.field('class') == 'motorway_junction'), batch_size=50000):
        for bb, tags, nm in zip(*(b.column(c).to_pylist() for c in ['bbox', 'source_tags', 'names'])):
            t = dict(tags or []); ref = (t.get('ref') or t.get('junction:ref') or '').strip()
            if not ref: continue
            w.writerow([round(bb['xmin'], 6), round(bb['ymin'], 6), ref[:12]]); n += 1
print('junctions', n, flush=True)
def label(v): return v.replace('I ', 'I-', 1) if v.startswith('I ') and v[2:3].isdigit() else v
d = ds.dataset(f'overturemaps-us-west-2/release/{REL}/theme=transportation/type=segment/', filesystem=fs, format='parquet')
n = 0
with open(os.path.join(OUT, 'signs.csv'), 'w', newline='') as fh:
    w = csv.writer(fh)
    for b in d.to_batches(columns=['geometry', 'class', 'destinations'], filter=box() & (pc.field('subclass') == 'link'), batch_size=50000):
        for g, c, dest in zip(*(b.column(x).to_pylist() for x in ['geometry', 'class', 'destinations'])):
            if not dest: continue
            routes, streets, toward = [], [], []
            for dd in dest:
                for lb in dd.get('labels') or []:
                    v = (lb.get('value') or '').strip(); ty = lb.get('type')
                    if not v: continue
                    (routes if ty == 'route_ref' else toward if ty == 'toward_route_ref' else streets).append(label(v))
            uniq = lambda xs: list(dict.fromkeys(xs))
            sign = ' / '.join(uniq(routes)[:2] + uniq(streets)[:2]) + ((' toward ' + ', '.join(uniq(toward)[:2])) if toward else '')
            if not sign: continue
            x, y = wkb.loads(g).coords[0]
            w.writerow([round(x, 6), round(y, 6), c, sign[:80]]); n += 1
print('signs', n, flush=True)
