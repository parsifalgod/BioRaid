import json,re,xml.etree.ElementTree as ET
from fractions import Fraction as F
from pathlib import Path
h=(Path(__file__).resolve().parents[1]/'source/base.html').read_text();i=h.index('const data22=')+len('const data22=');q=[x for x in json.loads(h[i:h.index(';\n',i)])['tasks'] if x['id'].startswith('finalWave4molgen')]
def texts(i):
    f=q[i]['fields'][0]
    root=ET.fromstring(f['svg'])
    assert root.attrib['viewBox'] and f['alt']
    return [t.text for t in root.findall('{http://www.w3.org/2000/svg}text')]
def rows(i,n,k):
    vals=texts(i)[-(n*k):]
    return [vals[j:j+n] for j in range(0,n*k,n)]
# Template bases read from SVG; complementary orientation explicit.
t=texts(0)
mat=[]
for line in t:
    if '— 5′ (' in line:
        mat.append(''.join(re.search(r'3′ — ([ACGU ]+) — 5′',line).group(1).split()))
dna=[x.translate(str.maketrans('ACGU','TGCA')) for x in mat]
assert dna==['TTGGGG','TTAGGG']
r=rows(0,2,4); sizes=[list(map(int,x[1].split(', '))) for x in r]
assert [(s-18)//6 for s in sizes[0]]==[0,1,2,3] and [(s-18)//6 for s in sizes[1]]==[0,1,2]
assert sizes[2:]==[[18],[18]]
# splicing length, mass balance and degradation rates
t=texts(1); E2=int(next(x.split('· ')[1] for x in t if x.startswith('E2 · ')))
assert E2==91 and E2%3==1
r=rows(1,3,3); rr=[[list(map(int,x.split(' / '))) for x in a[1:]] for a in r]
R,M=rr[1];assert F(R[0],sum(R))==F(4,5) and F(M[0],sum(M))==F(4,9)
k=[F(a,b) for a,b in zip(R,M)];assert k[0]/k[1]==5
assert rr[1][0]==rr[2][0] and F(rr[2][1][0],sum(rr[2][1]))==F(4,5)
# EMSA lane positions and cell assay
root=ET.fromstring(q[2]['fields'][0]['svg']);r=rows(2,3,4)
wt,mut,res=[list(map(int,x[1:])) for x in r[1:]];assert F(mut[0],wt[0])==F(17,18) and F(mut[1],wt[1])==F(7,100) and res==[82,92]
band_coords={(int(x.attrib['x']),int(x.attrib['y'])) for x in root.findall('{http://www.w3.org/2000/svg}rect') if x.attrib.get('fill')=='#b9f4f4'}
assert band_coords=={(86,190),(231,126),(376,126),(376,190),(521,190),(666,126)}
# genome copy state
r=rows(3,5,5);c=[list(map(int,x[1:4])) for x in r]
assert c[2][0]==6 and F(sum(c[2]),6)*2==F(10,3) and c[3][0]==4 and F(sum(c[4]),6)==F(7,3)
# reciprocal expression and parental contribution
r=rows(4,3,4);vals=[[list(map(int,x.split(' / '))) for x in row[1:]] for row in r]
x1,x2=vals[2][0],vals[3][0];assert F(*x1)==F(*x2)==2 and F(sum(x1),sum(x2))==2
assert F(vals[0][0][0],vals[1][0][1])/F(*x1)==4
assert F(*vals[2][1])==4 and F(*vals[3][1])==F(1,4)
# pollen selection and linkage
r=rows(5,4,4);vals=[list(map(int,x[1:])) for x in r]
assert F(vals[1][0]+vals[2][0],sum(v[0] for v in vals))==F(1,5)
assert F(vals[0][1]+vals[2][1],sum(v[1] for v in vals))==F(1,5)
assert F(vals[0][2]+vals[2][2],sum(v[2] for v in vals))==F(1,2)
assert len({x['qualityRevisionOf'] for x in q})==6
# verify baseline linkage not already used as of all previously staged maps
from pathlib import Path
existing={}
for p in Path('.').glob('*revisions.json'):
    if p.name!='gen-mol-quality-wave4-revisions.json':
        existing.update(json.load(open(p)))
assert all(x['qualityRevisionOf'] not in existing for x in q)
print('PASS: independent SVG values and sequence/gel geometry; explicit claims recalculated; 6 unique baseline IDs.')
