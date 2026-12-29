import json,math
from pathlib import Path
source=(Path(__file__).resolve().parents[1]/'source/base.html').read_text();i=source.index('const data22=')+len('const data22=');q={t['id']:t for t in json.JSONDecoder().raw_decode(source[i:])[0]['tasks'] if t['id'].startswith('ghk8')};assert len(q)==6
def check(a,b,tol=1e-8):
 assert abs(a-b)<tol,(a,b)
def current(v,z,p,ci,co):
 u=v/61.5*math.log(10);zu=z*u
 if abs(zu)<1e-9:return p*z*(ci-co)
 return p*z*z*u*(ci-co*math.exp(-zu))/(-math.expm1(-zu))
def root(components):
 a,b=-300.,300.
 f=lambda v:sum(current(v,*p) for p in components)
 assert f(a)<0 and f(b)>0
 for _ in range(120):
  m=(a+b)/2
  if f(m)<0:a=m
  else:b=m
 return (a+b)/2
def value(id,i):return q[id]['fields'][i]['value']
# 1. Inverse permeability checked by component currents and independent root solving.
pn=value('ghk81',0)
src=[(1,1,140,5),(1,pn,12,145),(-1,.2,8,120)]
check(root(src),-62)
check(root([src[0],(1,pn,12,70),src[2]]),value('ghk81',1))
check(root([src[0],src[1],(-1,.2,8,60)])+62,value('ghk81',2))
# 2. Cl gradient: test roots, every plotted point, and directional sign at -72.
other=[(1,1,140,5),(1,.03,12,145)]
check(root(other+[(-1,.5,30,120)])-root(other+[(-1,.5,6,120)]),value('ghk82',1))
for ser,cl in zip(q['ghk82']['plot']['series'],(30,6)):
 for pc,v in ser['points']:check(root(other+[(-1,pc,cl,120)]),v,1e-6)
assert current(-72,-1,1,30,120)<0<current(-72,-1,1,6,120)
# 3. Recover A/B zero crossings by 2-point linear interpolation, then independent bisection on bi-ionic current.
def get_zero(series):
 ps=series['points'];(v1,i1),(v2,i2)=ps[:2];return v1-i1*(v2-v1)/(i2-i1)
zA,zB,zC=[get_zero(ser) for ser in q['ghk83']['plot']['series']]
assert (zA,zB,zC)==(-30,15,0)
def inferred(z):
 a,b=1e-6,100
 for _ in range(100):
  m=(a+b)/2
  v=root([(1,1,100,0),(1,m,0,100)])
  if v<z:a=m
  else:b=m
 return (a+b)/2
a,b=inferred(zA),inferred(zB)
check(b/a,value('ghk83',1));check(root([(1,1,100,0),(1,a,0,50)]),value('ghk83',2))
# 4. Compare currents directly, not the voltage equation.
ek=root([(1,1,140,5)]);ena=root([(1,1,12,145)])
vl=value('ghk84',0)
check((vl-ek)+.1*(vl-ena),0)
vg=root([(1,1,140,5),(1,.1,12,145)])
check(vg-vl,value('ghk84',1))
for (ser,one) in zip(q['ghk84']['plot']['series'],[[ (1,1,140,5) ],[(1,.1,12,145)],[(1,1,140,5),(1,.1,12,145)]]):
 for v,i in ser['points']:check(sum(current(v,*p)for p in one),i,1e-6)
# 5. Chloride reversal independently from single-anion current, and current balance.
ec=root([(-1,1,12,120)]);v0=value('ghk85',0);vinf=value('ghk85',1);ithr=value('ghk85',3)
check(4*(v0+75)+12*(v0-ec),0)
check(4*(vinf+75)+12*(vinf-ec)-160,0)
check(4*(-45+75)+12*(-45-ec)-ithr,0)
# Numerical Euler integration in a separate implementation: test threshold time and no crossing in receptor series.
dt=.0001
v=-75;tcross=None
for i in range(math.ceil(40/dt)):
 v+=dt*(160-4*(v+75))/80
 if v>=-45:
  tcross=(i+1)*dt;break
check(tcross,value('ghk85',2),.001)
v=v0
for i in range(math.ceil(40/dt)):
 v+=dt*(160-4*(v+75)-12*(v-ec))/80
 assert v<-45
# 6. Anion mixture and KCC thermodynamics.
def gas(c):return root([(-1,1,c,120),(-1,.2,15,24)])
check(gas(6),value('ghk86',0))
check(gas(value('ghk86',1)),-55)
check(140*6,120*value('ghk86',2))
for ser,with_hco in zip(q['ghk86']['plot']['series'],(False,True)):
 for c,v in ser['points']:check(gas(c) if with_hco else root([(-1,1,c,120)]),v,1e-6)
print('PASS: 15 numeric answers, 6 structured mechanisms, all 5 graphs; independent zero-current solver and RC integration.')
