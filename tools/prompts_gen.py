import csv, json, re
P={}
for f in ['poses1.txt','poses2.txt','poses3.txt','poses4.txt']:
    for l in open(f):
        if l.strip():
            i,s,e=l.rstrip('\n').split('|'); P[i]=(s.strip(),e.strip())
rows=list(csv.DictReader(open('exercises.csv')))
missing=[r['id'] for r in rows if r['id'] not in P]; assert not missing, missing
usage=json.loads(open('usage.txt').readline())
lib=open('/home/user/flexforge/library.js').read()
gt=set(re.findall(r"ex: '([a-z0-9-]+)'",lib))
new=set(l.split('|')[0] for l in open('poses4.txt') if l.strip())
STYLE=("Square 1:1 image in exactly the same style as the reference picture: flat, clean vector illustration on a plain white background, "
       "the same woman (brown hair in a ponytail, orange tank top, dark navy leggings, grey trainers), full body in view, three-quarter side view, "
       "soft grey shadow on the floor, no text, no labels, no logos.")
def eqtxt(r):
    eq=[q.strip() for q in r['equipment'].split(';') if q.strip() and q.strip()!='none']
    return (' Equipment shown: '+', '.join(eq)+'.') if eq else ''
def prompts(r):
    s,e=P[r['id']]; side=' Show her right side working.' if r['side']=='1' else ''
    return (f"{STYLE} Exercise: {r['name']}. Show the START position. Pose: {s}.{eqtxt(r)}{side}",
            f"Now make the END position of the same exercise ({r['name']}), with the same woman, same style, same camera angle, scale and framing as the start image. Pose: {e}.{eqtxt(r)}{side}")
order=sorted(rows,key=lambda r:(0 if r['id'] in gt else 1,-usage.get(r['id'],0)))
inplan=[r for r in order if (r['id'] in gt or usage.get(r['id'])) and r['id']!='goblet-squat']
other=[r for r in order if not(r['id'] in gt or usage.get(r['id'])) and r['id']!='goblet-squat']
out=['# Flexforge: Gemini prompts for exercise pictures','',
'Each exercise needs two square pictures saved in `Flexforge\\images`: `<name>-start.jpg` and `<name>-end.jpg`.','',
'## How to get matching pictures','',
'1. Open a new Gemini chat and attach your goblet squat picture (`goblet-squat-start.jpg`) as the style reference.',
'2. Paste the START prompt and save the result as the start file name shown.',
'3. In the same chat, paste the END prompt so Gemini keeps the same woman and framing. Save it as the end file name.',
'4. Start a fresh chat every 5 to 10 exercises (re-attach the reference) so the style stays consistent.',
'5. Drop the files into `Flexforge\\images`. In the app, More > Exercise library > "List missing pictures" shows what is left.','',
'Every prompt is also inside the app: tap any exercise, then "Copy start prompt" or "Copy end prompt". Exercises marked NEW were added for your bench, barbell and dumbbells.','',
f'## Part 1: exercises in your plan and goals ({len(inplan)}), most used first','']
def block(r,n):
    s,e=prompts(r); tag=' (NEW)' if r['id'] in new else ''
    return [f"### {n}. {r['name']}{tag}",'',f"**Start file:** `{r['image']}-start.jpg`",'','```',s,'```','',f"**End file:** `{r['image']}-end.jpg`",'','```',e,'```','']
n=0
for r in inplan: n+=1; out+=block(r,n)
out+=[f'## Part 2: rest of the library ({len(other)}), only needed for focus sessions or swaps','']
for r in other: n+=1; out+=block(r,n)
open('/mnt/project-files/flexforge/gemini-prompts.md','w').write('\n'.join(out))
with open('/mnt/project-files/flexforge/gemini-prompts.csv','w',newline='') as f:
    w=csv.writer(f); w.writerow(['priority','exercise','new','category','start_file','start_prompt','end_file','end_prompt'])
    for k,r in enumerate(inplan+other,1):
        s,e=prompts(r); w.writerow([k,r['name'],'yes' if r['id'] in new else '',r['category'],r['image']+'-start.jpg',s,r['image']+'-end.jpg',e])
open('/home/user/flexforge/prompts.js','w').write('/* Pose descriptions used to build the Gemini picture prompts: id: [start, end] */\nconst POSES = '+json.dumps({k:list(v) for k,v in P.items()},ensure_ascii=False,indent=0)+';\nconst POSE_STYLE = '+json.dumps(STYLE)+';\n')
print(len(inplan),len(other),n, sum(1 for r in inplan if r['id'] in new),'new in plan')

# one list file for the single master prompt (one wide picture per exercise)
lines=['FLEXFORGE EXERCISE LIST FOR GEMINI',
'One wide picture per exercise: LEFT half = start position, RIGHT half = end position.',
'Format: number | file name | exercise | LEFT pose | RIGHT pose | equipment | notes','']
for k,r in enumerate(inplan+other,1):
    s,e=P[r['id']]; eq=', '.join(q.strip() for q in r['equipment'].split(';') if q.strip()!='none') or 'none'
    lines.append(f"{k} | {r['image']}.jpg | {r['name']} | LEFT: {s} | RIGHT: {e} | equipment: {eq}" + (' | show her right side working' if r['side']=='1' else ''))
open('/mnt/project-files/flexforge/gemini-exercise-list.txt','w').write('\n'.join(lines)+'\n')
