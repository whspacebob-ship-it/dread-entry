import numpy as np
from scipy import signal
from scipy.io.wavfile import write
rng=np.random.default_rng(42)
sr=32000
t=np.arange(sr*5)/sr
def noise(lo,hi):
 x=signal.sosfilt(signal.butter(3,[lo,hi],fs=sr,btype='band',output='sos'),rng.normal(size=len(t)))
 return x/x.std()
for i,name in enumerate('boss monster storm inferno void frost titan dawn'.split()):
 y=t*0
 def tone(at,f,v,decay,attack=.01,bend=0):
  u=np.maximum(t-at,0)
  y[:]+=v*np.sin(2*np.pi*(f*u+bend*.12*(1-np.exp(-u/.12))))*(1-np.exp(-u/attack))*np.exp(-u/decay)
 def air(at,lo,hi,v,a,d):
  u=np.maximum(t-at,0)
  y[:]+=noise(lo,hi)*v*(1-np.exp(-u/a))*np.exp(-u/d)
 def hit(at,p):
  tone(at,p,1,.65,.004,105)
  air(at,45,180,.45,.006,.42)
  air(at,500,4600,.24,.002,.075)
 if i==0:
  hit(.7,43)
  for f in [55,82.4,110.3]:
   for h in range(1,10):tone(.68,h*f,.72/h,1.15,.12,3*h)
 elif i==1:
  air(0,450,1100,.65,.55,.85)
  for f in [196,197.2,293.6,311,98]:tone(.1,f,.38,1.45,.6,-45)
 elif i==2:
  hit(.48,38)
  air(.48,70,360,.7,.002,.37)
  air(.48,1900,9000,.6,.001,.07)
  for a in [.75,1.22,1.8]:air(a,32,110,.39,.07,.68)
 elif i==3:
  air(.05,120,650,.88,.48,.94)
  hit(.76,52)
  for a in rng.uniform(.52,3,70):air(a,800,4300,.12,.001,.018)
 elif i==4:
  for f in [46,69,92,184]:tone(.05,f,.5,1.2,.42,700)
  hit(.93,39)
  tone(.96,48,.8,1.2,.03,-21)
 elif i==5:
  air(.12,2400,6600,.32,.27,.44)
  for j,f in enumerate([587,880,1174,1397,1760,1174,880]):tone(.4+j*.078,f,.36,1,.002)
  tone(.74,146.8,.42,1.3,.1)
 elif i==6:
  for a in [.16,.48,.91]:
   hit(a,56-a*18)
   for f in [225,337,563,833]:tone(a,f,.21,.39,.003,8)
 else:
  for j,f in enumerate([130.81,196,261.63,329.63,392,523.25,784]):
   for r in [1,1.003]:tone(.12*j,f*r,.35,1.45,.24)
  air(.14,1200,5000,.1,.66,.84)
 impulse=noise(80,4900)*np.exp(-t*3)
 impulse/=np.linalg.norm(impulse)
 y+=.32*signal.fftconvolve(y,impulse)[:len(t)]
 y=np.tanh(y/(6*y.std()))*np.clip((5-t)*2,0,1)
 write('sounds/'+name+'.wav',sr,(y/max(abs(y))*24000).astype('int16'))
