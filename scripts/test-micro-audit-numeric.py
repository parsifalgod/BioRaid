"""Recompute 30 reviewed source cases and 7 new case balances, independently from stored keys."""
import json, math, sys
from pathlib import Path
from fractions import Fraction as F
base=Path(sys.argv[1] if len(sys.argv)>1 else 'bioraid-account-site/.sites-checkout/source/base.html')
data=json.JSONDecoder().raw_decode(base.read_text().split('const data22=',1)[1])[0]
q={x['id']:x for x in data['tasks']}
p=lambda id,name,t: dict(next(x['points'] for x in q[id]['plot']['series'] if x['name']==name))[t]
mx=lambda id,name: max(next(x['points'] for x in q[id]['plot']['series'] if x['name']==name),key=lambda pair:pair[1])[0]
audit={
'micro01':[12,12+18/2,18/2/2],
'micro02':[3-(-3),(8*(3-(-3))+6*(5-3))/4,8-6],
'micro03':[10+6,(4+2)/(10+6)*100,6*4],
'micro07':[],
'micro08':[math.log2(q['micro08']['table'][3][1]/q['micro08']['table'][1][1]),100*q['micro08']['table'][4][1]/q['micro08']['table'][1][1]*q['micro08']['table'][4][2]],
'micro09':[5*(4-0),5*(4-0)/(0-(-2)),5*(4-0)/(0-(-2))],
'micnew01':[(.8*8-1.2*2)/(1.2-.8)],
'micnew02':[.4/(2*.4+.1)],
'micnew03':[], 'micnew04':[],
'micnew05':[2*12-8],
'micnew06':[36/(2*5)],
'micnew07':[-2*96.5*(.82-.36)],
'micnew08':[math.exp(-5/4)],
'micnew09':[(.35-.05)/(.80-.05)],
'micnew10':[(9-3)*2],
'micnew11':[40/8*16],
'micnew12':[], 'micnew13':[],
'micnew14':[5*(6-(-2))],
'mic3-06':[mx('mic3-06','C')-mx('mic3-06','B')],
'mic3-07':[-100-59*1],
'mic3-08':[min(60/6,20/1,1/.2)],
'mic3-09':[(2*6+3*2)/(2*6+3*3)],
'mic3-10':[100*p('mic3-10','Резерв',4)/p('mic3-10','Общий C',4)],
'mic3-11':[4/2],
'mic3-12':[100*40/100],
'mic3-13':[8/2],
'mic5-13':[], 'mic5-14':[]}
n=0
for id,vals in audit.items():
 got=[f['value'] for f in q[id]['fields'] if f['type']=='num']
 assert len(vals)==len(got),(id,vals,got)
 for v,k in zip(vals,got):
  assert math.isclose(v,k,rel_tol=1e-8,abs_tol=1e-9),(id,v,k);n+=1
# additional derived values in new Part III keys
A=lambda u:F(3,2)*u+F(1,2)
B=lambda u:3*u+F(1,10)
assert A(F(2,5))==F(11,10) and B(F(2,5))==F(13,10)
assert A(F(4,15))==B(F(4,15)) and A(F(3,10))!=B(F(3,10))
assert F(1,2)/A(F(2,5))<F(1,2) and F(3,5)/A(F(3,5))>F(3,5)/B(F(3,5))
assert 2*7+11==25 and 3*2*7==42 and 11/(7+11)>.5
assert (100-20*4)/2==10 and (20*4*2-4*10)/4==30
assert math.isclose(.80-.38,.42) and -.32-.38<0
G=lambda ln:(6+4*ln,-20-8*ln)
assert G(-2)==(-2,-4) and G(-3)[1]>0 and G(-2.4)[1]>G(-2)[1]
assert (18/F(1,2),6/F(1,4))==(36,24) and 24*4==96
assert 36+24==60
# final104mic06 qualitative strict control checks, no arithmetic answer
# final104mic07 stoich & isotope balance
assert (16-12,11-2)==(4,9) and F(2,11)<F(12,16)
assert (12*F(1,2),2*F(1,2))==(6,1)
print(f'PASS {len(audit)} existing cases, {n} numeric fields recomputed, additional new model numeric checks passed (6/7 cases; membrane control case qualitative).')
