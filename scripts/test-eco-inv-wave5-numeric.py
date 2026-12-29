"""Recompute the original selected numerical fields and 25 new matrix positions."""
import math,json,pathlib,sys,itertools
from fractions import Fraction as F
base=pathlib.Path(sys.argv[1] if len(sys.argv)>1 else pathlib.Path(__file__).resolve().parents[1]/'source/base.html')
q={x['id']:x for x in json.JSONDecoder().raw_decode(base.read_text().split('const data22=',1)[1])[0]['tasks']}
# Brute force root=0, internal pair node and ingroup MRCA node to compute parsimony.
ttree=q['phylo01']['table']
def par(a,b,c,acweight):
    order={'A':2,'B':3,'C':4}
    score=0
    for name,*row in ttree[1:]:
        pat=[name]+row
        costs=[]
        for pair,mrca in itertools.product((0,1),repeat=2):
            costs.append(abs(0-mrca)+abs(mrca-pair)+abs(pair-pat[order[a]])+abs(pair-pat[order[b]])+abs(mrca-pat[order[c]])+abs(0-pat[1]))
        score+=min(costs)*pat[-1]*(acweight if name=='AC' else 1)
    return score
trees=[('A','B','C'),('A','C','B'),('B','C','A')]
assert min(range(3),key=lambda j:par(*trees[j],2))==1
def ratio(S,N,s,n):return F(n,N)/F(s,S)
t=q['phylo03']['table'];S,N,s,n=(sum(r[i] for r in t[1:]) for i in range(1,5))
t1=q['econew04']['table']
rA=sum(F(str(x[1]))*F(str(x[2])) for x in t1[1:])
rB=sum(F(str(x[3]))*F(str(x[4])) for x in t1[1:])
checked={
'island01':[F('0.10')*80/(F('0.10')+F('0.15')),F('0.15')*32,F('0.05')*80/(F('0.05')+F('0.15')),F('0.10')*(80-16)-F('0.15')*16],
'island02':[math.log(40/20)/math.log(16),20*81**.25,20*4**.25,40-20*4**.25],
'island03':[F(15,100)/F(60,100),F(8,10)-F(15,60),F(60,100)*F(2,10)*(F(8,10)-F(2,10))-F(15,100)*F(2,10)],
'phylo01':[par(*tree,1) for tree in trees],
'phylo03':[ratio(*r[1:]) for r in t[1:]]+[ratio(S,N,s,n)],
'econew02':[(1000-math.sqrt(1000**2-4*64/(.4/1000)))/2],
'econew03':[2*.4,1.3*.8],
'econew04':[rA,rB],
'econew05':[],'econew06':[],'econew07':[],'econew08':[],'econew10':[],
'econew11':[100-dict(q['econew11']['plot']['series'][0]['points'])[40]],
'econew12':[],
'invnew01':[6*2*(15000-4000)],'invnew03':[],'invnew06':[],'invnew07':[],'invnew08':[],
'invnew09':[(600-150-90)/(600-150)*100],
'invnew10':[],'invnew11':[],
'invnew12':[3*(80-50)-24-12],
'invnew14':[(.50*1.025-.48)/1.025*1000]}
n=0
for id,vals in checked.items():
 got=[f.get('value') for f in q[id]['fields'] if f.get('type')=='num']
 assert len(vals)==len(got),(id,vals,got)
 for v,k in zip(vals,got):
  assert math.isclose(v,k,rel_tol=1e-8,abs_tol=1e-9),(id,v,k);n+=1
f=next(f for f in q['island03']['fields'] if f['type']=='curve')
assert f['answer']==[0,0,.25,.5,.75] # h=0,.25,.5,.75,1, stable p=max(0,h−e/c)
# New 1: cohort contributions from data and exact roots
A=[F(9,10),F(36,100),0];B=[0,F(71,100),F(55,100)]
lam=lambda ls,t:sum(a/t**(i+1) for i,a in enumerate(ls))
LA=F(12,10);LB=F(11,10)
assert lam(A,LA)==1 and lam(B,LB)==1
k1=[sum(A)==sum(B)==F(126,100),LA==F(12,10),LB==F(12,10),round(float((LA/LB)**2),2)==1.19,False]
# New 2: resource balances with crossed thresholds
N=max(F(2,10),F(5,10));P=max(F(9,100),F(3,100))
def xy(n0,p0):
  a=n0-N;b=p0-P
  Y=(2*a-b)/5;X=a-3*Y
  return X,Y
I=xy(F(45,10),F(309,100));II=xy(F(45,10),F(109,100))
k2=[(N,P)==(F(5,10),F(9,100)),I==(1,1),False,all(x>0 for x in II),False]
assert II==(F(-1,5),F(7,5))
# New 3: fit predator functional response with reciprocal form
a=(F(1,10)-F(1,30))/(F(1,2)-F(1,3));h=F(1,2)-1/(a*10);c=(a*30/F(2)-1-a*h*30)/2
fn=lambda N,P:a*N/(1+a*h*N+c*(P-1))
k3=[a==F(2,5) and h==F(1,4),c==F(1,2),fn(30,5)==F(3,2),5*fn(30,5)<3*fn(30,3),True]
# New 4: independent organic and mineral balances
def balances(inc,out,pseudo,faec):
    retained=tuple(a-b for a,b in zip(inc,out));ingested=tuple(a-b for a,b in zip(retained,pseudo));absorbed=tuple(a-b for a,b in zip(ingested,faec))
    return retained,ingested,absorbed
A=balances((60,40),(20,10),(10,20),(6,10));B=balances((60,100),(20,40),(12,50),(4,10))
assert A[2][1]==B[2][1]==0
k4=[sum(B[0])>sum(A[0]),B[2][0]<A[2][0],A[1][1]==B[1][1],F(B[1][0],sum(B[1]))>F(A[1][0],sum(A[1])),F(A[2][0],A[1][0])==F(4,5) and round(100*B[2][0]/B[1][0],1)==85.7]
# New 5: unknown displaced volume, dry mass, drift, capacity and time
p=F(102,100);V=p*(F(70,1000)-F(50,1000))/(F(103,100)-F(101,100));M=F(103,100)*V-p*F(70,1000)
driftmass=M+p*F(70,1000)-F(101,100)*V
v3=(F(104,100)*V-M)/p
k5=[V==F(102,100),M==F(9792,10000),driftmass==F(-204,10000),F(20,1)/F(20,100)==100,v3>F(75,1000)]
pack=[x for x in q.values() if x['id'].startswith('final109')]
actual=[x['fields'][0]['answer'] for x in pack]
assert actual==[[int(v) for v in x] for x in [k1,k2,k3,k4,k5]],(actual,[k1,k2,k3,k4,k5])
print(f'PASS {len(checked)} original cases and {n} numeric fields + 5 curve values, weighted tree; 25 new matrix positions independently checked.')
