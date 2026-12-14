"""Original procedural loops, regenerate with Python, numpy and ffmpeg."""
import numpy as np, wave, subprocess, tempfile
from pathlib import Path
out=Path('www/themes/music');out.mkdir(parents=True,exist_ok=True)
rate=22050
for world,bpm in [('ghibli',84),('kpop',112)]:
 beat=60/bpm;n=round(32*beat*rate);buf=np.zeros(n);rng=np.random.default_rng(42)
 def note(m,start,dur,amp,kind):
  t=np.arange(round(dur*rate))/rate;f=440*2**((m-69)/12);env=np.minimum(t/.025,1)*np.minimum((dur-t)/.12,1)*np.exp(-t/(dur*.8));y=np.sin(2*np.pi*f*t)
  if kind=='bell':y+=.23*np.sin(2*np.pi*f*2*t)+.12*np.sin(2*np.pi*f*3*t)
  if kind=='pad':y+=.2*np.sin(2*np.pi*f*1.003*t)
  idx=(round(start*rate)+np.arange(len(t)))%n;np.add.at(buf,idx,amp*y*env)
 chords=[(60,64,67,71),(57,60,64,67),(53,57,60,64),(55,59,62,69)]
 for bar in range(8):
  c=chords[bar%4];base=bar*4*beat
  for m in c:note(m,base,4*beat,.028,'pad')
  for i in range(8):note(c[(i+[0,1,2,1][bar%4])%4]+12,base+i*beat/2,beat*(.75 if world=='ghibli' else .42),.07,'bell')
  if world=='kpop':
   for i in range(4):
    note(c[0]-24,base+i*beat,beat*.55,.12,'pad');t=np.arange(round(.16*rate))/rate;y=.12*np.sin(2*np.pi*(52*t+2*(1-np.exp(-t*45))))*np.exp(-t*30);np.add.at(buf,(round((base+i*beat)*rate)+np.arange(len(t)))%n,y)
 buf*=.7/max(.7,np.max(np.abs(buf)))
 with tempfile.NamedTemporaryFile(suffix='.wav') as tmp:
  with wave.open(tmp.name,'wb') as w:w.setparams((1,2,rate,0,'NONE','not compressed'));w.writeframes((buf*32767).astype('<i2').tobytes())
  subprocess.run(['ffmpeg','-loglevel','error','-y','-i',tmp.name,'-b:a','64k',str(out/(world+'.mp3'))],check=True)
