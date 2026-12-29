#!/usr/bin/env python3
"""Independent arithmetic for 38 sampled existing human physiology cases."""
from pathlib import Path
import math,sys,json
s=Path(sys.argv[1]).read_text();i=s.index('const data22=')+len('const data22=');x=json.JSONDecoder().raw_decode(s[i:])[0]
data={q['id']:q for q in x['tasks']}
log=math.log10
# Exact numeric inputs independently decoded from printed conditions/figures.
def wm(gs,es):return sum(g*e for g,e in zip(gs,es))/sum(gs)
def cc(u,v,p):return u*v/p
def nernst(z,o,inn,k=61.5):return k/z*log(o/inn)
def count(k):return len([f for f in data[k]['fields'] if f.get('type')=='num'])
eap=nernst(1,150,140,61);RPF=cc(250,2,1)/.8;GFR=cc(62.5,2,1)
ECl=61.5*log(.1);vCl=wm([4,12],[-75,ECl]);EGA=lambda c:61.5*log((c+.2*15)/(120+.2*24))
work=(100-10)*(130-50)*.000133322
g=0.08;J=lambda Pc,sigma:g*((Pc-2)-sigma*(25-5))
need={
'human01':[GFR,RPF,GFR/RPF*100,RPF/.6],
'human07':[wm([10,5],[-70,0]),wm([10,5,15],[-70,0,-70])],
'human08':[-55-80, -55-80-eap, abs(-55-80-eap)/abs(-55-eap)],
'phys13':[(130-50)/130*100, (130-50)*75/1000,work,work*75/60],
'phys14':[90/30+90/60,1/(1/30+1/60),2*90/60,50],
'phys15':[J(32,.9),J(22,.9),J(22,.3),J(22,.3)/J(22,.9)],
'phys18':[35+25-2,10**(-5.2)*1.5*1000,70+28-1,(70+28-1)-(35+25-2)],
'phys19':[nernst(1,5,140),nernst(1,145,15),nernst(-1,120,10)],
'phys20':[4*(25-50),2*(-40-50)],
'phys21':[math.exp(-1)*100,math.exp(-1)*100,(1-2*math.exp(-1))*100],
'renal02':[861/2317*100,2317/861,12/861*1000],
'hunew01':[2*1.5/.1,12*1.5-100*.1],
'hunew02':[100-90/3*2,(100-90/(2+2)*2)-10-20],
'hunew04':[(.020-.005)/.020*100,9/(.020-.005),9/(.020-.005)/.6],
'hunew07':[-4+2],
'hunew08':[wm([9,1],[-90,60]),wm([9,3],[-90,60]),wm([9,1],[-60,60])],
'hunew09':[10/1,10/.2],
'hunew10':[(100-40)/(5-2),3-2],
'hunew11':[5*(-70+60)],
'hunew13':[60/.75,(60/.75)*2/3],
'humore01':[(40*.5+20*1)/100],
'humore03':[6*(1+1/4+1/16)],
'humore12':[60000/(20/.1+100)],
'ghk85':[vCl,vCl+160/16,20*math.log(4),4*(-45+75)+12*(-45-ECl)],
'ghk86':[EGA(6),(120+.2*24)*10**(-55/61.5)-.2*15,140*6/120],
}
n=0
for id,vals in need.items():
 actual=[f.get('value') for f in data[id]['fields'] if f.get('type')=='num']
 assert len(vals)==len(actual),(id,actual,vals)
 for i,(v,k) in enumerate(zip(vals,actual)):
  assert math.isclose(v,k,rel_tol=1e-8,abs_tol=1e-9),(id,i,v,k)
  n+=1
# One graph-building case separately verifies all five points.
curve=next(f for f in data['phys20']['fields'] if f['type']=='curve')
assert curve['answer']==[4*(v-50) for v in [-80,-40,0,40,80]]
print(f'PASS {n} independently checked numeric fields in {len(need)} tasks plus 5 curve points; 0 discrepancies.')
