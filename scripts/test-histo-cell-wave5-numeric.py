import json,re,xml.etree.ElementTree as ET
from fractions import Fraction as F
from pathlib import Path
h=(Path(__file__).resolve().parents[1]/'source/base.html').read_text();i=h.index('const data22=')+len('const data22=');q=[x for x in json.loads(h[i:h.index(';\n',i)])['tasks'] if x['id'].startswith('finalWave5hc')]
tf=lambda t:next(f for f in t['fields'] if f['type']=='tf')
def texts(i):
    f=tf(q[i]);root=ET.fromstring(f['svg'])
    assert root.attrib['viewBox'] and f['alt']
    return [t.text for t in root.iter('{http://www.w3.org/2000/svg}text')]
def rows(i,n,k):
    vals=texts(i)[-(n*k):]
    return [vals[j:j+n] for j in range(0,n*k,n)]
# synthetic placental flux: independent cap and diffusion.
r=rows(0,5,2)
def flux(a):A,d,C,flow=map(F,a[1:]);return min(A*C/d,flow)
assert [flux(a) for a in r]==[18,10]
assert flux([r[0][0],24,*r[0][2:]])==18
assert flux(r[0])+flux([r[1][0],r[1][1],2,*r[1][3:]])==38
assert flux([*r[0][:-1],36])==30
# lineage estimator
r=rows(1,4,3);v=[list(map(F,a[1:])) for a in r];assert [a[1]/a[0] for a in v[:2]]==[F(1,2)]*2 and [a[2]/a[0] for a in v[:2]]==[F(3,10)]*2
# SNARE transition matrix, row/column counts
r=rows(2,5,4);m=[list(map(int,a[1:])) for a in r];assert sum(map(sum,m))==100
assert [sum(a) for a in m]==[40,35,20,5] and list(map(sum,zip(*m)))==[10,20,53,17];assert F(m[1][2],sum(m[1]))==F(4,7)
# cGMP gradient and fractional reduction
r=rows(3,5,5);v=[list(map(int,a[1:])) for a in r];assert v[1][1]>v[1][0] and v[3][0]==v[2][0] and v[3][1]>v[2][1];assert v[4][1]==v[2][1] and v[4][2]!=v[2][2];assert F(v[0][1]-v[2][1],v[0][1])==F(7,9)
# graphical ERK using actual SVG polyline geometry, not repeated textual key. Infer heights from axis transform.
root=ET.fromstring(tf(q[4])['svg']);lines=list(root.iter('{http://www.w3.org/2000/svg}polyline'))
A=[]
for line in lines:
    pts=[list(map(float,x.split(','))) for x in line.attrib['points'].split()]
    heights=[round((350-y)*6/255) for _,y in pts[::2]]
    A.append(sum(heights)*10)
assert A==[60,60,60,60,30]
end={x.text.split(': ')[0]:int(x.text.split(': ')[1]) for x in root.iter('{http://www.w3.org/2000/svg}text') if re.fullmatch('[A-E]: [0-9]+',x.text or '')}
assert F(end['E'],end['B'])==F(3,10)
# Baselines unpaired, actual photos distinct and existing.
other={}
for p in Path('.').glob('*revisions.json'):
    if p.name!='histo-cell-quality-wave5-revisions.json':other.update(json.load(open(p)))
assert all(t['qualityRevisionOf'] not in other for t in q)
assert len({t['qualityRevisionOf'] for t in q})==5
assert [t['photo']['id'] for t in q if t.get('photo')]==['h116','h121']
from PIL import Image
for t in q[:2]:
    im=Image.open(Path(__file__).resolve().parents[1]/'source/histo'/(t['photo']['id']+'.jpg'));im.verify()
print('PASS: independent SVG values/graph geometry, both real photo assets, all explicit arithmetic claims and unpaired links.')
