import re, csv, io, json, sys

src = open('master.md').read().splitlines()
items = []
cat = None
for l in src:
    if l.startswith('### '):
        cat = l[4:].strip()
    elif l.startswith('- ') and cat:
        items.append((cat, l[2:].strip()))

# extra exercises needed for goals/progressions that the catalog does not have
EXTRA = [
 ('Neck', 'Chin tucks'),
 ('Neck', 'Isometric neck holds (4 directions, hand resistance)'),
 ('Thighs (quads/hamstrings/adductors)', 'Goblet squat'),
 ('Thighs (quads/hamstrings/adductors)', 'Nordic curl negatives (band-assisted)'),
 ('Thighs (quads/hamstrings/adductors)', 'Nordic curl negatives'),
 ('Thighs (quads/hamstrings/adductors)', 'Nordic curl'),
 ('Thighs (quads/hamstrings/adductors)', 'Half split hold'),
 ('Thighs (quads/hamstrings/adductors)', 'Front split hold (blocks)'),
 ('Thighs (quads/hamstrings/adductors)', 'Front split hold'),
 ('Thighs (quads/hamstrings/adductors)', 'Middle split hold (blocks)'),
 ('Thighs (quads/hamstrings/adductors)', 'Middle split hold'),
 ('Thighs (quads/hamstrings/adductors)', 'Horse stance side split slides'),
 ('Pulling', 'Scapular pull-ups'),
 ('Pulling', 'Pull-up negatives'),
 ('Pulling', 'Band-assisted pull-ups'),
 ('Skills (L-sit, handstand)', 'Pike hold on box (feet up)'),
 ('Skills (L-sit, handstand)', 'Chest-to-wall handstand'),
 ('Skills (L-sit, handstand)', 'Wall handstand toe pulls'),
 ('Skills (L-sit, handstand)', 'Handstand kick-ups'),
 ('Core', 'Glute bridge march'),
]
items += EXTRA
DROP = {'Wall sit (timed test)', 'Dead hang (10-20 s to max)', 'Spanish squat / banded isometric squat', 'Tibialis raises against wall', 'Isometric split-squat / lunge hold', 'Hindu push-up'}
items = [x for x in items if x[1] not in DROP]
IDS = {'Nordic curl negatives (band-assisted)': 'nordic-negatives-band', 'Nordic curl negatives': 'nordic-negatives', 'Front split hold (blocks)': 'front-split-blocks', 'Front split hold': 'front-split', 'Middle split hold (blocks)': 'middle-split-blocks', 'Middle split hold': 'middle-split'}
RECAT = {'Wall sit': 'Isometric holds', 'Split-squat isometric hold': 'Isometric holds', 'Spanish squat (banded isometric)': 'Tendons', 'Calf raises on step (slow eccentric)': 'Tendons', 'Achilles loading (slow heel raises on step)': 'Tendons'}

def slug(s):
    s = re.sub(r'\(.*?\)', '', s).lower()
    s = s.replace("'", '').replace('&', 'and')
    s = re.sub(r'[^a-z0-9]+', '-', s).strip('-')
    return '-'.join(s.split('-')[:6])

def has(n, *ks):
    n = n.lower()
    return any(k in n for k in ks)

def category(c, n):
    if c == 'Neck': return 'Neck'
    if c == 'Shoulders & scapula': return 'Shoulders & scapula'
    if c == 'Upper back & posture': return 'Upper back & posture'
    if c == 'Pushing': return 'Push'
    if c == 'Pulling':
        if has(n, 'dead hang', 'towel hang', 'german hang'): return 'Pull'
        return 'Pull'
    if c == 'Grip/wrist/forearm/elbow': return 'Grip, wrists & forearms'
    if c == 'Core':
        if has(n, 'kegel', 'pelvic-floor'): return 'Core'
        return 'Core'
    if c == 'Glutes': return 'Glutes'
    if c == 'Thighs (quads/hamstrings/adductors)':
        if has(n, 'reverse nordic'): return 'Quads & knees'
        if has(n, 'pancake good morning'): return 'Hamstrings & posterior chain'
        if has(n, 'split hold', 'half split', 'front split', 'middle split', 'frog stretch', 'pancake', 'butterfly', 'straddle', 'wide-leg standing', 'standing pike fold', 'child\'s pose walkouts', 'frog rocks', 'side split', 'couch stretch', 'hamstring stretch', 'flat-back toe', 'hamstring rock'): return 'Splits & flexibility'
        if has(n, 'adductor', 'copenhagen', 'groin', 'inner-thigh', 'knee drops', 'scissors', 'side kick', 'side leg raise', 'bench side plank', 'cossack', 'lateral lunge'): return 'Adductors & inner thigh'
        if has(n, 'rdl', 'deadlift', 'good morning', 'leg curl', 'nordic', 'nerve flossing'): return 'Hamstrings & posterior chain'
        if has(n, 'quad', 'rectus'): return 'Splits & flexibility'
        return 'Quads & knees'
    if c == 'Knees': return 'Quads & knees'
    if c == 'Lower leg & feet': return 'Lower leg, ankles & feet'
    if c == 'Hip mobility': return 'Hip mobility'
    if c == 'Spine & flexibility':
        if has(n, 'pancake', 'straddle', 'forward bend', 'forward fold', 'pike stretch', 'head to shins'): return 'Splits & flexibility'
        if has(n, 'nerve', 'sciatic'): return 'Spine & nerve glides'
        if has(n, 'good morning', 'back extension'): return 'Hamstrings & posterior chain'
        return 'Spine & nerve glides'
    if c == 'Isometric/tendon':
        if has(n, 'achilles', 'tibialis', 'tip-toe', 'wrist', 'grip', 'spanish', 'calf'): return 'Tendons'
        return 'Isometric holds'
    if c == 'Skills (L-sit, handstand)':
        return 'Skills'
    if c == 'Speed/plyometrics/boxing':
        if has(n, 'heavy-bag', 'knuckle and fist', 'punch'): return 'Boxing'
        return 'Power, speed & conditioning'
    return c

DEFMUS = {
 'Neck': 'Deep neck flexors, upper traps',
 'Shoulders & scapula': 'Delts, rotator cuff, scapula',
 'Upper back & posture': 'Thoracic spine, mid back, rhomboids',
 'Push': 'Chest, shoulders, triceps',
 'Pull': 'Lats, upper back, biceps',
 'Grip, wrists & forearms': 'Forearms, wrists, grip',
 'Core': 'Abs, obliques, deep core',
 'Glutes': 'Glutes, hips',
 'Quads & knees': 'Quads, glutes, knees',
 'Hamstrings & posterior chain': 'Hamstrings, glutes, lower back',
 'Adductors & inner thigh': 'Adductors, inner thigh',
 'Lower leg, ankles & feet': 'Calves, shins, ankles, feet',
 'Hip mobility': 'Hips, hip flexors, glutes',
 'Splits & flexibility': 'Hamstrings, hip flexors, adductors',
 'Spine & nerve glides': 'Spine, lower back, nerves',
 'Isometric holds': 'Whole-body tension, tendons',
 'Tendons': 'Tendons, ligaments',
 'Skills': 'Shoulders, core, wrists',
 'Power, speed & conditioning': 'Full body, fast-twitch',
 'Boxing': 'Shoulders, core, hands',
}
KMUS = [
 (('crow', 'frog stand', 'planche', 'lever', 'handstand'), 'Shoulders, wrists, core'),
 (('forward bend', 'head to shins'), 'Hamstrings, calves'),
 (('chin tuck', 'neck', 'chin-on'), 'Deep neck flexors, neck'),
 (('copenhagen', 'adductor', 'inner-thigh'), 'Adductors, inner thigh'),
 (('reverse nordic',), 'Quads, patellar tendon'),
 (('lateral raise', 'front raise', 'arnold', 'upright row', 'rear delt'), 'Delts, upper traps'),
 (('pike push', 'handstand push', 'pseudo-planche', 'planche-lean'), 'Shoulders, triceps, wrists'),
 (('diamond', 'close /'), 'Triceps, chest'),
 (('push-up', 'push up') , 'Chest, shoulders, triceps'),
 (('calf', 'heel raise', 'achilles', 'tip-toe'), 'Calves, Achilles'),
 (('tibialis', 'shin'), 'Shins (tibialis)'),
 (('hip flexor', 'psoas', 'couch', 'rectus'), 'Hip flexors, quads'),
 (('hamstring', 'pike fold', 'forward fold', 'forward bend', 'half split', 'toe touch'), 'Hamstrings, calves'),
 (('front split',), 'Hamstrings, hip flexors'),
 (('middle split', 'frog', 'butterfly', 'straddle', 'pancake', 'groin', 'side split'), 'Adductors, hips'),
 (('nordic',), 'Hamstrings, knee tendons'),
 (('reverse nordic',), 'Quads, patellar tendon'),
 (('wall sit', 'spanish', 'split-squat isometric', 'split-squat / lunge hold'), 'Quads, patellar tendon'),
 (('dips',), 'Triceps, chest, shoulders'),
 (('pike push', 'handstand push', 'shoulder press', 'overhead press'), 'Shoulders, triceps'),
 (('diamond', 'triceps'), 'Triceps, chest'),
 (('dead hang', 'hang'), 'Grip, lats, shoulders'),
 (('row',), 'Upper back, lats, biceps'),
 (('side plank', 'russian twist', 'oblique', 'woodchop', 'bicycle'), 'Obliques, abs'),
 (('leg raise', 'reverse crunch', 'compression', 'l-sit', 'v-sit', 'flutter', 'tuck'), 'Lower abs, hip flexors'),
 (('hollow', 'dead bug', 'plank', 'dragon flag'), 'Abs, deep core'),
 (('clamshell', 'abduction', 'fire hydrant', 'monster walk', 'lateral walk', 'side-lying leg'), 'Glute medius, hips'),
 (('bridge', 'hip thrust', 'donkey'), 'Glutes, hamstrings'),
 (('90/90', 'figure-4', 'pigeon', 'internal rotation', 'external rotation', 'cars'), 'Hip rotators, glutes'),
 (('nerve', 'sciatic', 'floss'), 'Nerves, hamstrings'),
 (('thoracic', 't-spine', 'thread-the-needle', 'open-book'), 'Thoracic spine'),
 (('cobra', 'press-up', 'backbend', 'bridge / wheel', 'bow pose', 'wheel', 'sphinx pose', 'scorpion'), 'Spine extension, hip flexors'),
 (('wrist', 'finger', 'knuckle', 'fist', 'palm'), 'Wrists, forearms, fingers'),
 (('farmer', 'carry', 'pinch', 'grip', 'squeeze'), 'Grip, forearms, traps'),
 (('chin tuck', 'neck'), 'Deep neck flexors, neck'),
 (('punch', 'heavy-bag'), 'Shoulders, core, hands'),
 (('squat', 'lunge', 'step-down', 'leg press', 'knee extension', 'tke'), 'Quads, glutes, knees'),
 (('rdl', 'deadlift', 'good morning', 'leg curl', 'back extension'), 'Hamstrings, glutes, lower back'),
 (('ankle', 'dorsiflexion', 'arch lift', 'arch hold', 'toe yoga', 'toe spreading', 'toe sit', 'towel scrunch', 'inversion'), 'Ankles, feet'),
 (('pull-up', 'pull up', 'muscle-up', '(lats)'), 'Lats, biceps, grip'),
 (('push-up', 'push up'), 'Chest, shoulders, triceps'),
]
def muscles(c, n):
    nl = n.lower()
    for ks, m in KMUS:
        if any(k in nl for k in ks): return m
    return DEFMUS[c]

STRETCH = ('stretch', 'pose', 'fold', 'child', 'split hold', 'frog stretch', 'pigeon', 'puppy', 'couch', 'butterfly', 'lizard', 'figure-4', 'pancake', 'straddle', 'hang overhead', 'foam-roller hold', 'roller hold', 'cobra', 'sphinx')
HOLDK = ('hold', 'plank', 'wall sit', 'hang', 'isometric', 'l-sit', 'v-sit', 'handstand', 'crow', 'frog stand', 'lever', 'planche lean', 'pseudo-planche lean', 'horse stance', 'balance', 'squat hold', 'bear hold', 'superman', 'spanish', 'press holds', 'tactical frog', 'deep squat hold', 'straddle sit', '90-degree')
TIMEK = ('jumping jacks', 'mountain climbers', 'crawl', 'flow', 'walk', 'jump', 'taps', 'pistons', 'shuffle', 'punches', 'spinning', 'circles', 'cars', 'rocks', 'cat-cow', 'flossing', 'glide', 'floss', 'kicks', 'switch', 'march')
REPSK = ('push-up', 'pull-up', 'raise', 'curl', 'row', 'squat', 'lunge', 'dips', 'press', 'lift', 'bridge', 'crunch', 'twist', 'thrust', 'deadlift', 'extension', 'step-down', 'clamshell', 'hydrant', 'kick-up', 'negatives', 'tuck', 'rollout', 'dead bug', 'toe pulls', 'slides', 'chin tucks')

def kind(c, n):
    nl = n.lower()
    if 'tuck planche' in nl: return 'hold'
    if has(nl, 'hanging leg raise', 'plank up-down', 'walking plank'): return 'reps'
    if has(nl, 'spiderman', 'knee to elbow', 'knee-to-elbow', 'knee tuck', 'hip dips', 'shoulder taps', 'cross-body reach', 'plank knee slides', 'shoulder circles'): return 'time'
    if has(nl, 'hip thrust', 'kick-up', 'toe pulls', 'negatives', 'pull-up', 'push-up', 'nordic curl'):
        if not has(nl, 'hold', 'plank'): return 'reps'
    if any(k in nl for k in STRETCH) and not has(nl, 'stretch with', 'push-up'):
        if 'hold' in nl or c in ('Splits & flexibility', 'Hip mobility', 'Spine & nerve glides', 'Shoulders & scapula', 'Upper back & posture', 'Grip, wrists & forearms', 'Lower leg, ankles & feet', 'Quads & knees', 'Adductors & inner thigh', 'Neck', 'Pull', 'Hamstrings & posterior chain', 'Core'):
            return 'stretch'
    if any(k in nl for k in HOLDK): return 'hold'
    if any(k in nl for k in TIMEK): return 'time'
    if any(k in nl for k in REPSK): return 'reps'
    if c in ('Power, speed & conditioning', 'Boxing'): return 'time'
    if c in ('Hip mobility', 'Spine & nerve glides', 'Splits & flexibility'): return 'time'
    return 'reps'

SIDEK = ('single-leg', 'single-arm', 'half-kneeling', 'lunge', 'pigeon', 'lizard', '90/90', 'side plank', 'figure-4', 'couch', 'archer', 'copenhagen', 'side-lying', 'pistol', 'split squat', 'split-squat', 'half split', 'front split', 'one-arm', 'clamshell', 'fire hydrant', 'donkey', 'leg extension', 'step-down', 'thread-the-needle', 'open-book', 'cossack', 'mermaid', 'side bend', 'side lean', 'single-leg crow', 'rotation', 'shin hug', 'foot-on-chair', 'leg-on-bar', 'hamstring stretch', 'quad', 'kneeling side leg', 'lateral lunge', 'lateral hip shift', 'side kick', 'neck / upper-trap', 'upper-trap')
NOSIDE = ('windshield', 'switches', 'switch', 'jumping split', 'pancake', 'middle split', 'frog', 'butterfly', 'straddle', 'squat rotations', 'cossack shift', 'walking', 'deep squat')
def sided(n):
    nl = n.lower()
    if any(k in nl for k in NOSIDE): return 0
    return 1 if any(k in nl for k in SIDEK) else 0

ADV = ('handstand push-up', 'muscle-up', 'pistol', 'dragon flag', 'tuck planche', 'front lever', 'back lever', 'press to handstand', 'clap push-up', 'straight-bar dips', 'single-leg crow', 'crow to tripod', 'floor straddle press', 'nordic curl', 'german hang', 'parallette l-sit', 'v-sit', 'elbow lever', 'handstand', 'front split hold', 'middle split hold', 'archer squat', 'explosive', 'bridge / wheel', 'bow pose', 'levels 1-7', 'towel pull-ups', 'hanging leg raises')
INT = ('pull-up', 'dips', 'pike push-up', 'decline', 'l-sit', 'crow', 'frog stand', 'cossack', 'copenhagen', 'jumping', 'atg', 'reverse nordic', 'archer', 'dive-bomber', 'hindu', 'pseudo-planche', 'planche', 'straddle sit', 'compression', 'single-leg rdl', 'single-leg calf', 'pike to handstand', 'chest-to-wall', 'toe pulls', 'kick-ups', 'negatives', 'deep squat hop', 'beast flow', 'kick-through', 'underswitch', 'barbell', 'muscle', 'blocks', 'hollow-body leg lowering', 'rollout', 'fingertip push', 'knuckle push-ups', 'tip-toe squat', 'slant-board', 'horse stance side split', 'tactical frog', 'scorpion', 'pull-up negatives', 'wide-stance box squat', 'lever', 'staggered', 'band-assisted pull')
def level(n):
    nl = n.lower()
    if 'jumping jacks' in nl: return 1
    if 'reverse nordic' in nl: return 2
    if 'band-assisted' in nl and 'pull' in nl: return 2
    if 'nordic curl negatives (band' in nl: return 2
    if any(k in nl for k in ADV) and not has(nl, 'pike to handstand', 'chest-to-wall', 'kick-ups', 'toe pulls', 'nordic curl negatives', 'blocks', 'pike hold'): return 3
    if any(k in nl for k in INT): return 2
    return 1

EQ = [('resistance band', ('band', 'banded')), ('dumbbell', ('dumbbell', 'kettlebell', 'goblet', 'weighted', 'backpack', 'lateral raise', 'front raise', 'arnold', 'upright row', 'rear delt', 'with weight')), ('barbell', ('barbell',)), ('machine', ('machine', 'leg press', 'cable')),
 ('pull-up bar', ('pull-up', 'dead hang', 'hanging', 'muscle-up', 'bar hang', 'towel hang', 'german hang', 'top-of-pull-up', 'lever', 'scapular pull', 'australian', 'inverted row', 'straight-bar')),
 ('dip bars', ('parallel-bar', 'parallette')), ('box or bench', ('box', 'bench', 'step', 'slant-board', 'elevated', 'chair', 'sofa', 'table', 'stool')),
 ('foam roller', ('foam roller', 'foam-roller', 'roller')), ('wall', ('wall',)), ('stick', ('stick', 'dowel', 'staff', 'club', 'bat /')), ('weight plate', ('plate',)), ('heavy bag', ('heavy-bag',)),
 ('ball', ('tennis-ball', 'ball-roll', 'ball between', 'ball reach')), ('towel', ('towel',)), ('yoga blocks', ('blocks',))]
def equip(n):
    nl = n.lower()
    out = [e for e, ks in EQ if any(k in nl for k in ks)]
    if 'box or bench' in out and 'machine' in out: out.remove('box or bench')
    return '; '.join(out) or 'none'

AMCATS = {'Hip mobility', 'Splits & flexibility', 'Spine & nerve glides', 'Upper back & posture'}
def session(c, k, n):
    if has(n, 'nerve', 'floss', 'glide'): return 'am'
    if c in AMCATS: return 'am'
    if c in ('Neck',) or (k == 'stretch'): return 'any'
    if c in ('Shoulders & scapula',) and has(n, 'circle', 'dislocate', 'stretch', 'opener', 'reach'): return 'any'
    return 'pm'

def dose(c, k, lv):
    if k == 'stretch': return (2, 0, 45)
    if k == 'hold':
        if c == 'Skills': return (3, 0, 20)
        return (3, 0, 30)
    if k == 'time':
        if c in ('Hip mobility', 'Spine & nerve glides', 'Splits & flexibility', 'Shoulders & scapula', 'Grip, wrists & forearms', 'Lower leg, ankles & feet', 'Neck', 'Upper back & posture'): return (1, 0, 45)
        return (3, 0, 30)
    if c == 'Skills': return (3, 5, 0)
    if c in ('Hip mobility', 'Spine & nerve glides', 'Neck', 'Upper back & posture', 'Splits & flexibility'): return (2, 8, 0)
    if c == 'Power, speed & conditioning': return (3, 8, 0)
    return (3, 10 if lv < 3 else 5, 0)

OVR = {  # name fragment -> dict overrides
 'Chin tucks': dict(reps=12, sets=2, hold=0),
 'Goblet squat': dict(sets=3, reps=12),
 'Nordic curl negatives': dict(sets=3, reps=5),
 'Nordic curl negatives (band-assisted)': dict(sets=3, reps=5),
 'Nordic curl': dict(sets=3, reps=3),
 'Pull-up negatives': dict(sets=3, reps=5),
 'Pull-ups': dict(sets=3, reps=5),
 'Dead hang': dict(sets=3, hold=20),
 'Wall sit': dict(sets=3, hold=45),
 'Frog stretch': dict(sets=2, hold=60),
 'Half split hold': dict(sets=2, hold=45),
 'Front split hold': dict(sets=2, hold=45),
 'Middle split hold': dict(sets=2, hold=45),
 'Handstand kick-ups': dict(sets=3, reps=6),
 'Wall handstand toe pulls': dict(sets=3, reps=6),
 'Chest-to-wall handstand': dict(sets=3, hold=20),
 'Calves raises': dict(),
}

MET = {'Hip mobility': 2.3, 'Splits & flexibility': 2.3, 'Spine & nerve glides': 2.3, 'Neck': 2, 'Upper back & posture': 2.5, 'Shoulders & scapula': 3, 'Grip, wrists & forearms': 2.5,
 'Isometric holds': 3.8, 'Tendons': 3.5, 'Core': 3.8, 'Glutes': 4, 'Quads & knees': 4.5, 'Hamstrings & posterior chain': 4.5, 'Adductors & inner thigh': 3.8, 'Lower leg, ankles & feet': 3,
 'Push': 4.5, 'Pull': 4.8, 'Skills': 4, 'Power, speed & conditioning': 7, 'Boxing': 7.5}

IMG_ALIAS = {'Goblet squat': 'goblet-squat'}

rows, seen = [], set()
for c0, n in items:
    c = RECAT.get(n) or category(c0, n)
    k = kind(c, n)
    lv = level(n)
    s, r, h = dose(c, k, lv)
    o = OVR.get(n, {})
    s = o.get('sets', s); r = o.get('reps', r); h = o.get('hold', h)
    if k in ('hold', 'stretch', 'time') and not h: h = 30
    if k == 'reps' and not r: r = 10
    if n in ('Chin tucks',): k = 'reps'
    i = IDS.get(n) or slug(n)
    base = i; j = 2
    while i in seen: i = f'{base}-{j}'; j += 1
    seen.add(i)
    rows.append(dict(id=i, name=n, category=c, muscles=muscles(c, n), type=k, sets=s, reps=r if k == 'reps' else '', hold=h if k != 'reps' else '', side=sided(n), equipment=equip(n), session=session(c, k, n), level=lv, image=IMG_ALIAS.get(n, i), met=MET[c]))

# weighted / bench exercises added later (explicit values)
for l in open('extra2.txt').read().strip().split('\n')[1:]:
    f = l.split('|')
    k = dict(zip(['id','name','category','muscles','type','sets','reps','hold','side','level','session','equipment','met'], f[:13]))
    if k['id'] in seen: continue
    seen.add(k['id'])
    rows.append(dict(k, sets=int(k['sets']), reps=k['reps'], hold=k['hold'], side=int(k['side']), level=int(k['level']), image=k['id'], met=float(k['met'])))

cols = ['id', 'name', 'category', 'muscles', 'type', 'sets', 'reps', 'hold', 'side', 'level', 'session', 'equipment', 'image', 'met']
buf = io.StringIO()
w = csv.writer(buf, lineterminator='\n')
w.writerow(cols)
for r in rows: w.writerow([r[c] for c in cols])
open('exercises.csv', 'w').write(buf.getvalue())
from collections import Counter
print(len(rows)); print(Counter(r['category'] for r in rows)); print(Counter(r['type'] for r in rows)); print(Counter(r['session'] for r in rows))
