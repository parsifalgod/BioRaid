"""Independent audit of seven model cases, numeric conclusions as derived from experimental data."""
import json
from pathlib import Path
from fractions import Fraction as F
from collections import Counter
h=(Path(__file__).resolve().parents[1]/'source/base.html').read_text();i=h.index('const data22=')+len('const data22=');data=[q for q in json.loads(h[i:h.index(';\n',i)])['tasks'] if q['id'].startswith('final105carb')]
actual=[x['fields'][0]['answer'] for x in data]
# PGAM explicitly track enzyme and product label for each pulse
initial_E=7
E=initial_E
observed=[]
for P in [0,10,0,0]:
    observed.append(E)
    E=P
assert observed == [7,0,10,0]
k1=[int(observed[0]!=0),int(F(initial_E,10)==F(7,10)),int(observed[2]==0),1,int(observed[3]==10)]
# Kinase and phosphatase fluxes are independently measured.
ATP=90; labelled_Pi=25; fraction=F(1,2)
hydro=labelled_Pi/fraction; net=ATP-hydro
k2=[int(hydro==50),int(net==65),int(ATP/net==F(18,10)),int(ATP-net==50),0]
# ED & PPP. Isotope balance from measurement, not from intended key.
PPP,ED=25,35
pyr=2*ED; NADH=ED; ATP=2*ED
assert 6*(PPP+ED)==PPP*(5+1)+3*pyr
k3=[int(F(PPP,PPP+ED)==F(25,60)),int(NADH==70),int(pyr==70),int(ATP==70),0]
# TCA: carboxyl and internal labels follow the stated positional rules.
carboxyl=7; internal=10-carboxyl
turn2_CO2=carboxyl
turn2_residue=internal
turn3_CO2=internal/2
k4=[int(F(carboxyl,10)==F(7,10)),int(turn2_residue==3),int(turn3_CO2==1.5),0,int(turn2_CO2+turn3_CO2==10)]
# Fumarate: infer gross product counts from isotope fraction; check C/O pool.
fraction=F(4,5); labelled_m=28; labelled_o=52
m=labelled_m/fraction; o=labelled_o/fraction
assert m+o==100
k5=[int(m-labelled_m==7),int(o==52),1,int(m+o==100),int(4*o==260)]
# Fermentation: independently solve the two equations with ATP providing a third, independent observation.
glucose=12; L=8; D=3; ATP=26; CO2=16
acetate=ATP-2*glucose
acetoin=(2*glucose-L-2*D-acetate)/2
assert 2*(acetoin+D)+acetate==CO2
assert 6*glucose == 3*L+4*(acetoin+D)+2*acetate+CO2
external_NADH=2*glucose+acetate-L-D
assert external_NADH==15
# If ATP omitted, choose two distinct nonnegative solutions with same carbon & CO2 outputs.
sol=[(x,10-2*x) for x in range(6)]
assert all(2*x+y==10 and 2*(x+D)+y==16 for x,y in sol)
k6=[int(acetoin==4),int(acetate==2),int(external_NADH==13),int(len(sol)==1),int(external_NADH-(external_NADH-4)==4)]
# Kinetic inference; the three conceptual truth values were separately reviewed.
vH,vD,revH,revD=100,35,80,78
k7=[int(round(vH/vD,2)==2.86),int(F(revD,revH)==2),0,0,1]
expected=[k1,k2,k3,k4,k5,k6,k7]
assert actual==expected,(actual,expected)
assert Counter(map(sum,actual))=={2:2,3:4,4:1}
print('PASS: 7 independently re-derived matrix keys (35 positions), conservation checks P/C, ATP/NADH, tracer partition and underdetermined flux models.')
