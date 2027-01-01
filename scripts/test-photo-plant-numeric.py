#!/usr/bin/env python3
"""Independent numeric re-solve of 22 pre-existing fields in audited 28 tasks."""
import pathlib,json,math,sys
p=pathlib.Path(sys.argv[1] if len(sys.argv)>1 else '/workspace/scratch/accf243f8794/bioraid-account-site/.sites-checkout/source/base.html')
s=p.read_text();i=s.index('const data22=')+len('const data22=');d=json.loads(s[i:s.index(';\n',i)])
q={x['id']:x for x in d['tasks']}
H=lambda S:60*S/(5+S)
L=lambda S:120*S/(300+S)
J=lambda I:100*I/(100+I)
deltas=lambda A,tau,T:A*tau*(1-math.exp(-T/tau))
def pstar(g): return (-1+math.sqrt(1+1440/g))/2
def ATP(g): return .8*g*pstar(g)*3/14
O2=[.1,.2,.6,.1,.1,.2]
expected={
'plnew03':[2.8/1],
'plnew04':[H(5)+L(5),100*L(300)/(H(300)+L(300))],
'plnew06':[100*(9-4)/4],
'plnew18':[100*(1-.2*(1-.75))**2,100*(1-.2)**2],
'plnew21':[3*8],
'ph3new01':[60*J(100)-30*J(0)-30*J(200)],
'ph3new02':[100*20-deltas(80,20,20)],
'ph3new04':[min(30,50*.9+50*.4)+min(50,50*(1-.9)*.5+50*(1-.4)*.75)],
'ph3new06':[100*sum(O2)],
'ph3new09':[(15+(12-8)*7)/50],
'ph3new20':[1-.6/1],
'ph4new03':[deltas(8,2,4)/deltas(2,8,4)],
'ph4new04':[((420-300)/(500-100))/((490-480)/(500-100))],
'ph4new07':[(min(90,90,100)-min(30,40,100))-((min(90,40,100)-min(30,40,100))+(min(30,90,100)-min(30,40,100)))],
'ph4new08':[ATP(60)/ATP(180)],
'plnf01':[65/5],
'plnf02':[100/25],
'plnf06':[30/15,(30/15)/(30/36)],
'plnf12':[35/5]
}
n=0
for id,vals in expected.items():
 fs=[f for f in q[id]['fields'] if f.get('type')=='num']
 assert len(vals)==len(fs),(id,len(fs),len(vals))
 for f,v in zip(fs,vals):
  assert math.isclose(f['value'],v,rel_tol=1e-10,abs_tol=1e-10),(id,f['label'],v,f['value'])
  n+=1
print(f'PASS {n} independently recalculated quantitative fields, 0 mismatches.')
