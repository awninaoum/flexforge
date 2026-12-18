/* ==================================================================
   FLEXFORGE LIBRARY  -  edit this file to change the app's content.

   EXERCISES: one exercise per line, comma separated, first line = column names.
     id        short unique name (letters, numbers, dashes). Never change it once you have logs.
     name      what you see in the app
     category  what the exercise trains (the app groups and builds sessions by this)
     muscles   main muscles worked
     type      reps | hold | stretch | time
     sets, reps, hold (seconds), side (1 = do each side)
     level     1 beginner, 2 intermediate, 3 advanced
     session   am | pm | any
     equipment separated by ;  (none = bodyweight)
     image     picture name: the app shows images/<image>-start.jpg and images/<image>-end.jpg
     met       energy estimate used for calories
   If a value contains a comma, put it in "double quotes".
   ================================================================== */
const EXERCISES_CSV = `
id,name,category,muscles,type,sets,reps,hold,side,level,session,equipment,image,met
prone-chin-tucks-with-head-lifts,Prone chin tucks with head lifts (deep neck flexors),Neck,"Deep neck flexors, neck",reps,2,8,,0,1,any,none,prone-chin-tucks-with-head-lifts,2
prone-chin-on-foam-roller-hold,Prone chin-on-foam-roller hold (forward head posture),Neck,"Deep neck flexors, neck",stretch,2,,45,0,1,any,foam roller,prone-chin-on-foam-roller-hold,2
kneeling-neck-upper-trap-stretch,Kneeling neck / upper-trap stretch,Neck,"Deep neck flexors, neck",stretch,2,,45,1,1,any,none,kneeling-neck-upper-trap-stretch,2
standing-radial-nerve-glide-with-head,Standing radial nerve glide with head tilt,Neck,"Nerves, hamstrings",time,1,,45,0,1,am,none,standing-radial-nerve-glide-with-head,2
arm-circles,Arm circles,Shoulders & scapula,"Delts, rotator cuff, scapula",time,1,,45,0,1,any,none,arm-circles,3
prone-y-t-w-raises,Prone Y-T-W raises,Shoulders & scapula,"Delts, rotator cuff, scapula",reps,3,10,,0,1,pm,none,prone-y-t-w-raises,3
prone-y-w-raises,"Prone Y / W raises (floor angels, snow angels)",Shoulders & scapula,"Delts, rotator cuff, scapula",reps,3,10,,0,1,pm,none,prone-y-w-raises,3
prone-t-raises,Prone T raises,Shoulders & scapula,"Delts, rotator cuff, scapula",reps,3,10,,0,1,pm,none,prone-t-raises,3
prone-reverse-snow-angels,Prone reverse snow angels,Shoulders & scapula,"Delts, rotator cuff, scapula",reps,3,10,,0,1,pm,none,prone-reverse-snow-angels,3
prone-y-raise-lower-trap-lift,Prone Y raise / lower-trap lift,Shoulders & scapula,"Delts, rotator cuff, scapula",reps,3,10,,0,1,pm,none,prone-y-raise-lower-trap-lift,3
prone-towel-pull-downs,Prone towel pull-downs (Y-to-W),Shoulders & scapula,"Delts, rotator cuff, scapula",reps,3,10,,0,1,pm,towel,prone-towel-pull-downs,3
prone-arm-sweep-with-book,Prone arm sweep with book (shoulder slide),Shoulders & scapula,"Delts, rotator cuff, scapula",reps,3,10,,0,1,pm,none,prone-arm-sweep-with-book,3
prone-single-arm-sweep,Prone single-arm sweep (swimmer),Shoulders & scapula,"Delts, rotator cuff, scapula",reps,3,10,,1,1,pm,none,prone-single-arm-sweep,3
prone-hands-behind-back-ball-reach,Prone hands-behind-back ball reach (internal rotation),Shoulders & scapula,"Hip rotators, glutes",reps,3,10,,1,1,any,ball,prone-hands-behind-back-ball-reach,3
stick-dowel-shoulder-dislocates,Stick / dowel shoulder dislocates (pass-throughs),Shoulders & scapula,"Delts, rotator cuff, scapula",reps,3,10,,0,1,any,stick,stick-dowel-shoulder-dislocates,3
wall-supported-shoulder-external-rotation-stretch,Wall-supported shoulder external-rotation stretch,Shoulders & scapula,"Delts, rotator cuff, scapula",stretch,2,,45,1,1,any,wall,wall-supported-shoulder-external-rotation-stretch,3
wall-slides-serratus-wall-press,Wall slides / serratus wall press,Shoulders & scapula,"Delts, rotator cuff, scapula",reps,3,10,,0,1,pm,wall,wall-slides-serratus-wall-press,3
standing-scapular-retraction-w-squeeze,Standing scapular retraction / W squeeze,Shoulders & scapula,"Grip, forearms, traps",reps,3,10,,0,1,pm,none,standing-scapular-retraction-w-squeeze,3
seated-banded-face-pull-band-pull,Seated banded face pull / band pull-down,Shoulders & scapula,"Delts, rotator cuff, scapula",reps,3,10,,0,1,pm,resistance band,seated-banded-face-pull-band-pull,3
push-up-plus,Push-up plus (scapular push-up),Shoulders & scapula,"Chest, shoulders, triceps",reps,3,10,,0,1,pm,none,push-up-plus,3
pike-scapular-shrugs,Pike scapular shrugs,Shoulders & scapula,"Delts, rotator cuff, scapula",reps,3,10,,0,1,pm,none,pike-scapular-shrugs,3
plank-shoulder-taps,Plank shoulder taps,Shoulders & scapula,"Abs, deep core",time,1,,45,0,1,pm,none,plank-shoulder-taps,3
piked-shoulder-taps,Piked shoulder taps,Shoulders & scapula,"Delts, rotator cuff, scapula",time,1,,45,0,1,pm,none,piked-shoulder-taps,3
plank-cross-body-reaches,Plank cross-body reaches,Shoulders & scapula,"Abs, deep core",time,1,,45,0,1,any,none,plank-cross-body-reaches,3
bear-to-plank-shoulder-circles,Bear-to-plank shoulder circles,Shoulders & scapula,"Abs, deep core",time,1,,45,0,1,any,none,bear-to-plank-shoulder-circles,3
childs-pose-arm-reach-shoulder-opener,Child's pose arm reach / shoulder opener,Shoulders & scapula,"Delts, rotator cuff, scapula",stretch,2,,45,0,1,any,none,childs-pose-arm-reach-shoulder-opener,3
kneeling-prayer-stretch-on-foam-roller,Kneeling prayer stretch on foam roller (lats),Shoulders & scapula,"Lats, biceps, grip",stretch,2,,45,0,1,any,foam roller,kneeling-prayer-stretch-on-foam-roller,3
seated-scapula-depression,Seated scapula depression (L-sit prep),Shoulders & scapula,"Lower abs, hip flexors",hold,3,,30,0,2,pm,none,seated-scapula-depression,3
bar-hang-overhead-stretch,Bar hang overhead stretch,Shoulders & scapula,"Grip, lats, shoulders",stretch,2,,45,0,1,any,pull-up bar,bar-hang-overhead-stretch,3
dumbbell-front-press,Dumbbell front press,Shoulders & scapula,"Delts, rotator cuff, scapula",reps,3,10,,0,1,pm,dumbbell,dumbbell-front-press,3
upright-row,Upright row,Shoulders & scapula,"Delts, upper traps",reps,3,10,,0,1,pm,dumbbell,upright-row,3
bent-over-rear-delt-fly,Bent-over rear delt fly,Shoulders & scapula,"Delts, upper traps",reps,3,10,,0,1,pm,dumbbell,bent-over-rear-delt-fly,3
arnold-press,Arnold press,Shoulders & scapula,"Delts, upper traps",reps,3,10,,0,1,pm,dumbbell,arnold-press,3
lateral-raise,Lateral raise,Shoulders & scapula,"Delts, upper traps",reps,3,10,,0,1,pm,dumbbell,lateral-raise,3
dumbbell-around-the-world,Dumbbell around-the-world,Shoulders & scapula,"Delts, rotator cuff, scapula",reps,3,10,,0,1,pm,dumbbell,dumbbell-around-the-world,3
seated-dumbbell-shoulder-press,Seated dumbbell shoulder press,Shoulders & scapula,"Shoulders, triceps",reps,3,10,,0,1,pm,dumbbell,seated-dumbbell-shoulder-press,3
barbell-overhead-press,Barbell overhead press,Shoulders & scapula,"Shoulders, triceps",reps,3,10,,0,2,pm,barbell,barbell-overhead-press,3
front-raise,Front raise,Shoulders & scapula,"Delts, upper traps",reps,3,10,,0,1,pm,dumbbell,front-raise,3
wall-angels,Wall angels,Shoulders & scapula,"Delts, rotator cuff, scapula",reps,3,10,,0,1,pm,wall,wall-angels,3
kneeling-foam-roller-thoracic-extension,Kneeling foam-roller thoracic extension (elbows on roller),Upper back & posture,Thoracic spine,reps,2,8,,0,1,am,foam roller,kneeling-foam-roller-thoracic-extension,2.5
supine-thoracic-foam-roller-hold-arms,"Supine thoracic foam-roller hold, arms crossed",Upper back & posture,Thoracic spine,stretch,2,,45,0,1,am,foam roller,supine-thoracic-foam-roller-hold-arms,2.5
prone-hands-behind-head-thoracic-extension,Prone hands-behind-head thoracic extension,Upper back & posture,Thoracic spine,reps,2,8,,0,1,am,none,prone-hands-behind-head-thoracic-extension,2.5
prone-upper-back-extension-hold,Prone upper-back extension hold,Upper back & posture,"Hamstrings, glutes, lower back",hold,3,,30,0,1,am,none,prone-upper-back-extension-hold,2.5
kneeling-thread-the-needle,Kneeling thread-the-needle,Upper back & posture,Thoracic spine,reps,2,8,,1,1,am,none,kneeling-thread-the-needle,2.5
kneeling-t-spine-open-book-rotation,Kneeling T-spine open-book rotation,Upper back & posture,Thoracic spine,reps,2,8,,1,1,am,none,kneeling-t-spine-open-book-rotation,2.5
seated-stick-assisted-trunk-rotation,Seated stick-assisted trunk rotation,Upper back & posture,"Thoracic spine, mid back, rhomboids",reps,2,8,,1,1,am,stick,seated-stick-assisted-trunk-rotation,2.5
short-foot-arch-hold-and-seated,Short-foot arch hold and seated posture reset (posture chain),Upper back & posture,"Ankles, feet",hold,3,,30,0,1,am,none,short-foot-arch-hold-and-seated,2.5
prone-t-pose-stretch,Prone T-pose stretch,Upper back & posture,"Thoracic spine, mid back, rhomboids",stretch,2,,45,0,1,am,none,prone-t-pose-stretch,2.5
superman-hold,Superman hold,Upper back & posture,"Thoracic spine, mid back, rhomboids",hold,3,,30,0,1,am,none,superman-hold,2.5
regular-push-up,Regular push-up,Push,"Chest, shoulders, triceps",reps,3,10,,0,1,pm,none,regular-push-up,4.5
wide-push-up,Wide push-up,Push,"Chest, shoulders, triceps",reps,3,10,,0,1,pm,none,wide-push-up,4.5
close-diamond-push-up,Close / diamond push-up,Push,"Triceps, chest",reps,3,10,,0,1,pm,none,close-diamond-push-up,4.5
knee-push-ups,"Knee push-ups (wide, diamond, piked)",Push,"Triceps, chest",reps,3,10,,0,1,pm,none,knee-push-ups,4.5
decline-push-up,Decline push-up (feet on box),Push,"Chest, shoulders, triceps",reps,3,10,,0,2,pm,box or bench,decline-push-up,4.5
incline-box-pseudo-planche-push-up,Incline / box pseudo-planche push-up,Push,"Shoulders, wrists, core",reps,3,10,,0,2,pm,box or bench,incline-box-pseudo-planche-push-up,4.5
pseudo-planche-push-up,Pseudo-planche push-up,Push,"Shoulders, wrists, core",reps,3,10,,0,2,pm,none,pseudo-planche-push-up,4.5
planche-lean-push-up,Planche-lean push-up,Push,"Shoulders, wrists, core",reps,3,10,,0,2,pm,none,planche-lean-push-up,4.5
sphinx-push-up,Sphinx push-up (forearm-to-hand),Push,"Chest, shoulders, triceps",reps,3,10,,0,1,pm,none,sphinx-push-up,4.5
pseudo-push-up,Pseudo push-up,Push,"Chest, shoulders, triceps",reps,3,10,,0,1,pm,none,pseudo-push-up,4.5
t-push-up,T push-up (rotation to side),Push,"Chest, shoulders, triceps",reps,3,10,,1,1,pm,none,t-push-up,4.5
dive-bomber-hindu-push-up,Dive-bomber / Hindu push-up,Push,"Chest, shoulders, triceps",reps,3,10,,0,2,pm,none,dive-bomber-hindu-push-up,4.5
archer-push-up,Archer push-up,Push,"Chest, shoulders, triceps",reps,3,10,,1,2,pm,none,archer-push-up,4.5
staggered-hand-push-up,Staggered-hand push-up,Push,"Chest, shoulders, triceps",reps,3,10,,0,2,pm,none,staggered-hand-push-up,4.5
fast-push-up,Fast push-up,Push,"Chest, shoulders, triceps",reps,3,10,,0,1,pm,none,fast-push-up,4.5
slow-chest-to-floor-push-up,Slow chest-to-floor push-up,Push,"Chest, shoulders, triceps",reps,3,10,,0,1,pm,none,slow-chest-to-floor-push-up,4.5
pike-push-up,Pike push-up (floor and feet-on-box),Push,"Shoulders, triceps, wrists",reps,3,10,,0,2,pm,box or bench,pike-push-up,4.5
elevated-feet-pike-shoulder-press,Elevated-feet pike shoulder press,Push,"Shoulders, triceps",reps,3,10,,0,1,pm,box or bench,elevated-feet-pike-shoulder-press,4.5
handstand-push-up,Handstand push-up,Push,"Shoulders, wrists, core",reps,3,5,,0,3,pm,none,handstand-push-up,4.5
pancake-push-up-wide-stance-press,Pancake push-up / wide-stance press,Push,"Chest, shoulders, triceps",reps,3,10,,0,1,pm,none,pancake-push-up-wide-stance-press,4.5
bench-box-dips,Bench / box dips,Push,"Triceps, chest, shoulders",reps,3,10,,0,2,pm,box or bench,bench-box-dips,4.5
parallel-bar-dips,Parallel-bar dips,Push,"Triceps, chest, shoulders",reps,3,10,,0,2,pm,dip bars,parallel-bar-dips,4.5
straight-bar-dips,Straight-bar dips,Push,"Triceps, chest, shoulders",reps,3,5,,0,3,pm,pull-up bar,straight-bar-dips,4.5
kneeling-bodyweight-triceps-extension-on-low,Kneeling bodyweight triceps extension on low bar,Push,"Triceps, chest",reps,3,10,,0,1,pm,none,kneeling-bodyweight-triceps-extension-on-low,4.5
bench-press,Bench press (barbell or dumbbell),Push,"Chest, shoulders, triceps",reps,3,10,,0,2,pm,dumbbell; barbell; box or bench,bench-press,4.5
pull-ups,Pull-ups,Pull,"Lats, biceps, grip",reps,3,5,,0,2,pm,pull-up bar,pull-ups,4.8
australian-inverted-rows,Australian / inverted rows,Pull,"Upper back, lats, biceps",reps,3,10,,0,1,pm,pull-up bar,australian-inverted-rows,4.8
muscle-up,Muscle-up,Pull,"Lats, biceps, grip",reps,3,5,,0,3,pm,pull-up bar,muscle-up,4.8
dead-hang,Dead hang,Pull,"Grip, lats, shoulders",hold,3,,20,0,1,pm,pull-up bar,dead-hang,4.8
dead-hang-leg-swings,Dead hang + leg swings,Pull,"Grip, lats, shoulders",hold,3,,30,0,1,pm,pull-up bar,dead-hang-leg-swings,4.8
towel-hang-towel-pull-ups,Towel hang / towel pull-ups,Pull,"Grip, lats, shoulders",reps,3,5,,0,3,pm,pull-up bar; towel,towel-hang-towel-pull-ups,4.8
german-hang,German hang (skin the cat),Pull,"Grip, lats, shoulders",hold,3,,30,0,3,pm,pull-up bar,german-hang,4.8
isometric-strap-towel-pull,Isometric strap / towel pull (floor anchor),Pull,"Lats, upper back, biceps",hold,3,,30,0,1,pm,towel,isometric-strap-towel-pull,4.8
dumbbell-row,Dumbbell row,Pull,"Upper back, lats, biceps",reps,3,10,,0,1,pm,dumbbell,dumbbell-row,4.8
barbell-bent-over-row,Barbell bent-over row,Pull,"Upper back, lats, biceps",reps,3,10,,0,2,pm,barbell,barbell-bent-over-row,4.8
prone-dumbbell-floor-pull,Prone dumbbell floor pull (pull-up progression),Pull,"Lats, biceps, grip",reps,3,10,,0,2,pm,dumbbell; pull-up bar,prone-dumbbell-floor-pull,4.8
wrist-circles,Wrist circles,"Grip, wrists & forearms","Wrists, forearms, fingers",time,1,,45,0,1,pm,none,wrist-circles,2.5
wrist-push-ups,Wrist push-ups (back of wrist / fists),"Grip, wrists & forearms","Chest, shoulders, triceps",reps,3,10,,0,1,pm,none,wrist-push-ups,2.5
wrist-push-up-progression,Wrist push-up progression,"Grip, wrists & forearms","Chest, shoulders, triceps",reps,3,10,,0,1,pm,none,wrist-push-up-progression,2.5
kneeling-wrist-support-in-4-hand,Kneeling wrist support in 4 hand positions,"Grip, wrists & forearms","Wrists, forearms, fingers",reps,3,10,,0,1,pm,none,kneeling-wrist-support-in-4-hand,2.5
kneeling-wrist-rocks-forward-back,Kneeling wrist rocks forward / back,"Grip, wrists & forearms","Wrists, forearms, fingers",time,1,,45,0,1,pm,none,kneeling-wrist-rocks-forward-back,2.5
fingers-to-index-side-rocks,Fingers-to-index side rocks,"Grip, wrists & forearms","Wrists, forearms, fingers",time,1,,45,0,1,pm,none,fingers-to-index-side-rocks,2.5
back-of-hand-wrist-rocks-and,Back-of-hand (reverse) wrist rocks and loading,"Grip, wrists & forearms","Wrists, forearms, fingers",time,1,,45,0,1,pm,none,back-of-hand-wrist-rocks-and,2.5
palm-pulses,Palm pulses,"Grip, wrists & forearms","Wrists, forearms, fingers",reps,3,10,,0,1,pm,none,palm-pulses,2.5
external-finger-lifts,External finger lifts,"Grip, wrists & forearms","Wrists, forearms, fingers",reps,3,10,,0,1,pm,none,external-finger-lifts,2.5
extension-lift-offs,Extension lift-offs,"Grip, wrists & forearms","Forearms, wrists, grip",reps,3,10,,0,1,pm,none,extension-lift-offs,2.5
quadruped-fingertip-claw-lifts,Quadruped fingertip / claw lifts,"Grip, wrists & forearms","Wrists, forearms, fingers",reps,3,10,,1,1,pm,none,quadruped-fingertip-claw-lifts,2.5
quadruped-fist-to-palm-rolls,Quadruped fist-to-palm rolls,"Grip, wrists & forearms","Wrists, forearms, fingers",reps,3,10,,1,1,pm,none,quadruped-fist-to-palm-rolls,2.5
kneeling-knuckle-wrist-rolls,Kneeling knuckle wrist rolls,"Grip, wrists & forearms","Wrists, forearms, fingers",reps,3,10,,0,1,pm,none,kneeling-knuckle-wrist-rolls,2.5
finger-curl-wrist-push-ups,Finger-curl wrist push-ups,"Grip, wrists & forearms","Chest, shoulders, triceps",reps,3,10,,0,1,pm,none,finger-curl-wrist-push-ups,2.5
fingertip-push-ups,Fingertip push-ups,"Grip, wrists & forearms","Chest, shoulders, triceps",reps,3,10,,0,2,pm,none,fingertip-push-ups,2.5
fingertip-plank-holds,Fingertip plank holds,"Grip, wrists & forearms","Abs, deep core",hold,3,,30,0,1,pm,none,fingertip-plank-holds,2.5
knuckle-push-ups,Knuckle push-ups,"Grip, wrists & forearms","Chest, shoulders, triceps",reps,3,10,,0,2,pm,none,knuckle-push-ups,2.5
knuckle-push-up-holds-pulses,Knuckle push-up holds / pulses,"Grip, wrists & forearms","Chest, shoulders, triceps",hold,3,,30,0,1,pm,none,knuckle-push-up-holds-pulses,2.5
knuckle-press-holds-on-hard-floor,Knuckle-press holds on hard floor,"Grip, wrists & forearms","Wrists, forearms, fingers",hold,3,,30,0,1,pm,none,knuckle-press-holds-on-hard-floor,2.5
kneeling-forearm-to-palm-walk-ups,Kneeling forearm-to-palm walk-ups,"Grip, wrists & forearms","Wrists, forearms, fingers",time,1,,45,0,1,pm,none,kneeling-forearm-to-palm-walk-ups,2.5
kneeling-forearm-to-fist-plank-walk,Kneeling forearm-to-fist plank walk,"Grip, wrists & forearms","Abs, deep core",hold,3,,30,0,1,pm,none,kneeling-forearm-to-fist-plank-walk,2.5
kneeling-wrist-forearm-flexor-stretch,Kneeling wrist / forearm flexor stretch (hands reversed),"Grip, wrists & forearms","Wrists, forearms, fingers",stretch,2,,45,0,1,any,none,kneeling-wrist-forearm-flexor-stretch,2.5
wrist-extensor-stretch,Wrist extensor stretch (palms down on table),"Grip, wrists & forearms","Wrists, forearms, fingers",stretch,2,,45,0,1,any,box or bench,wrist-extensor-stretch,2.5
seated-wrist-curls,Seated wrist curls (band or dumbbell),"Grip, wrists & forearms","Wrists, forearms, fingers",reps,3,10,,0,1,pm,resistance band; dumbbell,seated-wrist-curls,2.5
banded-wrist-extension-flexion-over-table,Banded wrist extension / flexion over table,"Grip, wrists & forearms","Wrists, forearms, fingers",reps,3,10,,0,1,pm,resistance band; box or bench,banded-wrist-extension-flexion-over-table,2.5
weight-plate-wrist-rotations,Weight-plate wrist rotations (pronation / supination),"Grip, wrists & forearms","Wrists, forearms, fingers",reps,3,10,,1,1,pm,weight plate,weight-plate-wrist-rotations,2.5
plate-press-wrist-elbow-reset,Plate-press wrist-elbow reset,"Grip, wrists & forearms","Wrists, forearms, fingers",reps,3,10,,0,1,pm,weight plate,plate-press-wrist-elbow-reset,2.5
ball-roll-forearm-nerve-glides,Ball-roll forearm nerve glides,"Grip, wrists & forearms","Nerves, hamstrings",time,1,,45,0,1,am,ball,ball-roll-forearm-nerve-glides,2.5
overhead-stick-assisted-nerve-stretch,Overhead stick-assisted nerve stretch,"Grip, wrists & forearms","Nerves, hamstrings",stretch,2,,45,0,1,am,stick,overhead-stick-assisted-nerve-stretch,2.5
tennis-ball-squeeze,Tennis-ball squeeze,"Grip, wrists & forearms","Grip, forearms, traps",reps,3,10,,0,1,pm,ball,tennis-ball-squeeze,2.5
fist-punches-into-rice-sand-bucket,Fist punches into rice / sand bucket,"Grip, wrists & forearms","Wrists, forearms, fingers",time,1,,45,0,1,pm,none,fist-punches-into-rice-sand-bucket,2.5
staff-stick-spinning-drills,Staff / stick spinning drills,"Grip, wrists & forearms","Forearms, wrists, grip",time,1,,45,0,1,pm,stick,staff-stick-spinning-drills,2.5
finger-coordination-drills,"Finger coordination drills (index-pinky, hunt the rabbit, pinky-thumb)","Grip, wrists & forearms","Wrists, forearms, fingers",reps,3,10,,0,1,pm,none,finger-coordination-drills,2.5
farmers-walk,Farmer's walk,"Grip, wrists & forearms","Grip, forearms, traps",time,1,,45,0,1,pm,none,farmers-walk,2.5
bear-hug-walk,Bear hug walk (carry),"Grip, wrists & forearms","Grip, forearms, traps",time,1,,45,0,1,pm,none,bear-hug-walk,2.5
seated-dumbbell-reverse-wrist-curls,Seated dumbbell reverse wrist curls,"Grip, wrists & forearms","Wrists, forearms, fingers",reps,3,10,,0,1,pm,dumbbell,seated-dumbbell-reverse-wrist-curls,2.5
weight-plate-pinch-hold-and-flips,Weight-plate pinch hold and flips,"Grip, wrists & forearms","Grip, forearms, traps",hold,3,,30,0,1,pm,weight plate,weight-plate-pinch-hold-and-flips,2.5
kettlebell-dumbbell-wrist-rotations,Kettlebell / dumbbell wrist rotations,"Grip, wrists & forearms","Wrists, forearms, fingers",reps,3,10,,1,1,pm,dumbbell,kettlebell-dumbbell-wrist-rotations,2.5
bat-club-leverage-wrist-rotation,Bat / club leverage wrist rotation,"Grip, wrists & forearms","Shoulders, wrists, core",hold,3,,30,1,2,pm,pull-up bar; stick,bat-club-leverage-wrist-rotation,2.5
heavy-dumbbell-hold,Heavy dumbbell hold (static grip),"Grip, wrists & forearms","Grip, forearms, traps",hold,3,,30,0,1,pm,dumbbell,heavy-dumbbell-hold,2.5
forearm-plank,Forearm plank,Core,"Abs, deep core",hold,3,,30,0,1,pm,none,forearm-plank,3.8
wide-plank,Wide plank,Core,"Abs, deep core",hold,3,,30,0,1,pm,none,wide-plank,3.8
reverse-plank,Reverse plank,Core,"Abs, deep core",hold,3,,30,0,1,pm,none,reverse-plank,3.8
wall-plank,Wall plank,Core,"Abs, deep core",hold,3,,30,0,1,pm,wall,wall-plank,3.8
plank-reach,Plank reach (long-lever plank),Core,"Shoulders, wrists, core",hold,3,,30,0,2,pm,pull-up bar,plank-reach,3.8
reverse-lean-plank,Reverse lean plank,Core,"Abs, deep core",hold,3,,30,0,1,pm,none,reverse-lean-plank,3.8
walking-plank-plank-up-downs,Walking plank / plank up-downs,Core,"Abs, deep core",reps,3,10,,0,1,pm,none,walking-plank-plank-up-downs,3.8
forearm-plank-hip-dips,Forearm plank hip dips,Core,"Triceps, chest, shoulders",time,3,,30,0,2,pm,none,forearm-plank-hip-dips,3.8
forearm-plank-knee-tuck,Forearm plank knee tuck,Core,"Lower abs, hip flexors",time,3,,30,0,1,pm,none,forearm-plank-knee-tuck,3.8
plank-spiderman,Plank spiderman (knee to same elbow),Core,"Abs, deep core",time,3,,30,0,1,pm,none,plank-spiderman,3.8
plank-cross-body-knee-to-elbow,Plank cross-body knee to elbow,Core,"Abs, deep core",time,3,,30,0,1,pm,none,plank-cross-body-knee-to-elbow,3.8
bear-plank-knee-to-elbow,Bear plank knee-to-elbow,Core,"Abs, deep core",time,3,,30,0,1,pm,none,bear-plank-knee-to-elbow,3.8
bear-hold,Bear hold (knees hovering),Core,"Abs, obliques, deep core",hold,3,,30,0,1,pm,none,bear-hold,3.8
single-leg-bear-hold-with-leg,Single-leg bear hold with leg extension,Core,"Abs, obliques, deep core",hold,3,,30,1,1,pm,none,single-leg-bear-hold-with-leg,3.8
side-plank,Side plank,Core,"Obliques, abs",hold,3,,30,1,1,pm,none,side-plank,3.8
side-plank-with-reach-through,Side plank with reach-through,Core,"Obliques, abs",hold,3,,30,1,1,pm,none,side-plank-with-reach-through,3.8
side-plank-crunch-knee-tuck,Side plank + crunch / knee tuck,Core,"Obliques, abs",time,3,,30,1,1,pm,none,side-plank-crunch-knee-tuck,3.8
kneeling-bar-rollout,Kneeling bar rollout,Core,"Abs, obliques, deep core",reps,3,10,,0,2,pm,none,kneeling-bar-rollout,3.8
hollow-body-hold,Hollow body hold,Core,"Abs, deep core",hold,3,,30,0,1,pm,none,hollow-body-hold,3.8
dead-bug,Dead bug,Core,"Abs, deep core",reps,3,10,,0,1,pm,none,dead-bug,3.8
bicycle-crunch,Bicycle crunch,Core,"Obliques, abs",reps,3,10,,0,1,pm,none,bicycle-crunch,3.8
russian-twist,Russian twist,Core,"Obliques, abs",reps,3,10,,0,1,pm,none,russian-twist,3.8
seated-leg-raise-with-tuck,Seated leg raise with tuck,Core,"Lower abs, hip flexors",reps,3,10,,0,1,pm,none,seated-leg-raise-with-tuck,3.8
seated-tuck-crunch,Seated tuck crunch (V-up tuck),Core,"Lower abs, hip flexors",reps,3,10,,0,1,pm,none,seated-tuck-crunch,3.8
seated-in-and-out-crunches,Seated in-and-out crunches,Core,"Abs, obliques, deep core",reps,3,10,,0,1,pm,none,seated-in-and-out-crunches,3.8
seated-flutter-kicks,Seated flutter kicks,Core,"Lower abs, hip flexors",time,3,,30,0,1,pm,none,seated-flutter-kicks,3.8
lying-leg-raises,Lying leg raises,Core,"Lower abs, hip flexors",reps,3,10,,0,1,pm,none,lying-leg-raises,3.8
leg-raises-over-chair,Leg raises over chair,Core,"Lower abs, hip flexors",reps,3,10,,0,1,pm,box or bench,leg-raises-over-chair,3.8
reverse-crunch,Reverse crunch,Core,"Lower abs, hip flexors",reps,3,10,,0,1,pm,none,reverse-crunch,3.8
hanging-leg-raises,Hanging leg raises,Core,"Grip, lats, shoulders",reps,3,5,,0,3,pm,pull-up bar,hanging-leg-raises,3.8
seated-leg-lift-progression,Seated leg-lift progression (levels 0-6),Core,"Abs, obliques, deep core",reps,3,10,,0,1,pm,none,seated-leg-lift-progression,3.8
seated-pike-compressions,Seated pike compressions,Core,"Lower abs, hip flexors",reps,3,10,,0,2,pm,none,seated-pike-compressions,3.8
seated-single-leg-compression-lifts,Seated single-leg compression lifts,Core,"Lower abs, hip flexors",reps,3,10,,1,2,pm,none,seated-single-leg-compression-lifts,3.8
straddle-compression-lifts,Straddle compression lifts,Core,"Adductors, hips",stretch,2,,45,0,2,any,none,straddle-compression-lifts,3.8
seated-scapula-depression-to-hip-lift,Seated scapula-depression to hip lift (L-sit support),Core,"Lower abs, hip flexors",hold,3,,30,0,2,pm,none,seated-scapula-depression-to-hip-lift,3.8
crunch,Crunch,Core,"Abs, obliques, deep core",reps,3,10,,0,1,pm,none,crunch,3.8
mountain-climbers,Mountain climbers,Core,"Abs, obliques, deep core",time,3,,30,0,1,pm,none,mountain-climbers,3.8
standing-rotational-twist-woodchop,Standing rotational twist / woodchop,Core,"Obliques, abs",reps,3,10,,1,1,pm,none,standing-rotational-twist-woodchop,3.8
dragon-flag-negatives,Dragon flag negatives,Core,"Abs, deep core",reps,3,5,,0,3,pm,none,dragon-flag-negatives,3.8
plank-knee-slides,Plank knee slides,Core,"Abs, deep core",time,3,,30,0,1,pm,none,plank-knee-slides,3.8
hollow-body-leg-lowering,Hollow-body leg lowering,Core,"Abs, deep core",reps,3,10,,0,2,pm,none,hollow-body-leg-lowering,3.8
dead-stop-plank,Dead-stop plank,Core,"Abs, deep core",hold,3,,30,0,1,pm,none,dead-stop-plank,3.8
plank-press,Plank press,Core,"Abs, deep core",hold,3,,30,0,1,pm,none,plank-press,3.8
kegel-contractions,Kegel (pelvic-floor) contractions,Core,"Abs, obliques, deep core",reps,3,10,,0,1,pm,none,kegel-contractions,3.8
wide-stance-squat-hold-with-pelvic,Wide-stance squat hold with pelvic-floor release,Core,"Quads, glutes, knees",hold,3,,30,0,1,pm,none,wide-stance-squat-hold-with-pelvic,3.8
glute-bridge,Glute bridge,Glutes,"Glutes, hamstrings",reps,3,10,,0,1,pm,none,glute-bridge,4
single-leg-glute-bridge,Single-leg glute bridge,Glutes,"Glutes, hamstrings",reps,3,10,,1,1,pm,none,single-leg-glute-bridge,4
supine-bridge-with-feet-together,Supine bridge with feet together,Glutes,"Glutes, hamstrings",reps,3,10,,0,1,pm,none,supine-bridge-with-feet-together,4
supine-single-leg-bridge-on-bench,Supine single-leg bridge on bench with knee hug,Glutes,"Glutes, hamstrings",reps,3,10,,1,1,pm,box or bench,supine-single-leg-bridge-on-bench,4
side-lying-clamshell,Side-lying clamshell (floor and elevated),Glutes,"Glute medius, hips",reps,3,10,,1,1,pm,box or bench,side-lying-clamshell,4
side-lying-leg-raise-bent-knee,Side-lying leg raise / bent-knee abduction,Glutes,"Lower abs, hip flexors",reps,3,10,,1,1,pm,none,side-lying-leg-raise-bent-knee,4
side-lying-leg-lift-with-weight,Side-lying leg lift with weight,Glutes,"Glute medius, hips",reps,3,10,,1,1,pm,dumbbell,side-lying-leg-lift-with-weight,4
side-lying-hip-lift-and-turn,Side-lying hip lift and turn,Glutes,"Glutes, hips",reps,3,10,,1,1,pm,none,side-lying-hip-lift-and-turn,4
prone-heel-clicks,Prone heel clicks,Glutes,"Glutes, hips",reps,3,10,,0,1,pm,none,prone-heel-clicks,4
quadruped-fire-hydrant,Quadruped fire hydrant,Glutes,"Glute medius, hips",reps,3,10,,1,1,pm,none,quadruped-fire-hydrant,4
fire-hydrant-to-donkey-kick,Fire hydrant to donkey kick,Glutes,"Glute medius, hips",reps,3,10,,1,1,pm,none,fire-hydrant-to-donkey-kick,4
quadruped-leg-extension,Quadruped leg extension,Glutes,"Glutes, hips",reps,3,10,,1,1,pm,none,quadruped-leg-extension,4
pigeon-glute-glide,Pigeon glute glide,Glutes,"Hip rotators, glutes",time,3,,30,1,1,am,none,pigeon-glute-glide,4
hip-thrust,Hip thrust (machine),Glutes,"Glutes, hamstrings",reps,3,10,,0,1,pm,machine,hip-thrust,4
barbell-hip-thrust,Barbell hip thrust,Glutes,"Glutes, hamstrings",reps,3,10,,0,2,pm,barbell,barbell-hip-thrust,4
squats,Squats,Quads & knees,"Quads, glutes, knees",reps,3,10,,0,1,pm,none,squats,4.5
lunges,Lunges,Quads & knees,"Quads, glutes, knees",reps,3,10,,1,1,pm,none,lunges,4.5
jumping-split-squats,Jumping split squats,Quads & knees,"Quads, glutes, knees",time,3,,30,0,2,pm,none,jumping-split-squats,4.5
archer-squat,Archer squat,Quads & knees,"Quads, glutes, knees",reps,3,5,,1,3,pm,none,archer-squat,4.5
cossack-squat,Cossack squat (bodyweight and goblet),Adductors & inner thigh,"Quads, glutes, knees",reps,3,10,,1,2,pm,dumbbell,cossack-squat,3.8
pistol-squat,Pistol squat,Quads & knees,"Quads, glutes, knees",reps,3,5,,1,3,pm,none,pistol-squat,4.5
single-leg-rdl,Single-leg RDL (bodyweight),Hamstrings & posterior chain,"Hamstrings, glutes, lower back",reps,3,10,,1,2,pm,none,single-leg-rdl,4.5
wide-stance-box-squat,Wide-stance box squat,Quads & knees,"Quads, glutes, knees",reps,3,10,,0,2,pm,box or bench,wide-stance-box-squat,4.5
sumo-dumbbell-deadlift,Sumo dumbbell deadlift,Hamstrings & posterior chain,"Hamstrings, glutes, lower back",reps,3,10,,0,1,pm,dumbbell,sumo-dumbbell-deadlift,4.5
pancake-good-morning,Pancake good morning (barbell),Hamstrings & posterior chain,"Adductors, hips",stretch,2,,45,0,2,any,barbell,pancake-good-morning,4.5
copenhagen-plank,"Copenhagen plank (levels 1-3, bench or chair)",Adductors & inner thigh,"Adductors, inner thigh",hold,3,,30,1,2,pm,box or bench,copenhagen-plank,3.8
bench-side-plank-with-top-leg,Bench side plank with top-leg abduction and rotation,Adductors & inner thigh,"Obliques, abs",hold,3,,30,1,1,pm,box or bench,bench-side-plank-with-top-leg,3.8
adductor-machine-cable-adduction,Adductor machine / cable adduction,Adductors & inner thigh,"Adductors, inner thigh",reps,3,10,,0,1,pm,machine,adductor-machine-cable-adduction,3.8
half-kneeling-adductor-weight-shift,Half-kneeling adductor weight shift (adductor dip),Adductors & inner thigh,"Adductors, inner thigh",reps,3,10,,1,1,pm,none,half-kneeling-adductor-weight-shift,3.8
adductor-rock-backs,Adductor rock-backs,Adductors & inner thigh,"Adductors, inner thigh",reps,3,10,,0,1,pm,none,adductor-rock-backs,3.8
bench-supported-tabletop-adductor-stretch,Bench-supported tabletop adductor stretch,Adductors & inner thigh,"Adductors, inner thigh",stretch,2,,45,0,1,any,box or bench,bench-supported-tabletop-adductor-stretch,3.8
standing-leg-on-bar-adductor-stretch,Standing leg-on-bar adductor stretch,Adductors & inner thigh,"Adductors, inner thigh",stretch,2,,45,1,1,any,none,standing-leg-on-bar-adductor-stretch,3.8
standing-sofa-assisted-adductor-stretch,Standing sofa-assisted adductor stretch,Adductors & inner thigh,"Adductors, inner thigh",stretch,2,,45,0,1,any,box or bench,standing-sofa-assisted-adductor-stretch,3.8
tabletop-groin-rocks,Tabletop groin rocks,Adductors & inner thigh,"Adductors, hips",time,3,,30,0,1,pm,box or bench,tabletop-groin-rocks,3.8
frog-stretch,Frog stretch,Splits & flexibility,"Adductors, hips",stretch,2,,60,0,1,am,none,frog-stretch,2.3
dynamic-frog-rocks,Dynamic frog rocks,Splits & flexibility,"Adductors, hips",time,1,,45,0,1,am,none,dynamic-frog-rocks,2.3
childs-pose-walkouts,Child's pose walkouts (wide knees),Splits & flexibility,"Hamstrings, hip flexors, adductors",stretch,2,,45,0,1,am,none,childs-pose-walkouts,2.3
seated-pancake-pancake-lean-backs,Seated pancake / pancake lean-backs,Splits & flexibility,"Adductors, hips",stretch,2,,45,0,1,am,none,seated-pancake-pancake-lean-backs,2.3
butterfly-stretch,Butterfly stretch,Splits & flexibility,"Adductors, hips",stretch,2,,45,0,1,am,none,butterfly-stretch,2.3
seated-straddle-reach-l-shape-straddle,Seated straddle reach / L-shape straddle,Splits & flexibility,"Adductors, hips",stretch,2,,45,0,1,am,none,seated-straddle-reach-l-shape-straddle,2.3
half-kneeling-quad-rectus-femoris-stretch,Half-kneeling quad / rectus femoris stretch,Splits & flexibility,"Hip flexors, quads",stretch,2,,45,1,1,am,none,half-kneeling-quad-rectus-femoris-stretch,2.3
couch-stretch,Couch stretch,Splits & flexibility,"Hip flexors, quads",stretch,2,,45,1,1,am,none,couch-stretch,2.3
prone-frog-quad-stretch-with-knee,Prone frog / quad stretch with knee drop,Splits & flexibility,"Adductors, hips",time,1,,45,0,1,am,none,prone-frog-quad-stretch-with-knee,2.3
flat-back-toe-touch,Flat-back toe touch,Splits & flexibility,"Hamstrings, calves",time,1,,45,0,1,am,none,flat-back-toe-touch,2.3
supine-hamstring-nerve-flossing,Supine hamstring nerve flossing,Hamstrings & posterior chain,"Hamstrings, calves",time,3,,30,0,1,am,none,supine-hamstring-nerve-flossing,4.5
half-kneeling-hamstring-stretch,Half-kneeling hamstring stretch,Splits & flexibility,"Hamstrings, calves",stretch,2,,45,1,1,am,none,half-kneeling-hamstring-stretch,2.3
wide-leg-standing-forward-fold,Wide-leg standing forward fold,Splits & flexibility,"Hamstrings, calves",stretch,2,,45,0,1,am,none,wide-leg-standing-forward-fold,2.3
standing-pike-fold,Standing pike fold,Splits & flexibility,"Hamstrings, calves",stretch,2,,45,0,1,am,none,standing-pike-fold,2.3
low-lunge-with-hamstring-rock,Low lunge with hamstring rock,Splits & flexibility,"Hamstrings, calves",reps,2,8,,1,1,am,none,low-lunge-with-hamstring-rock,2.3
lunge-to-half-split,Lunge to half split,Splits & flexibility,"Hamstrings, calves",reps,2,8,,1,1,am,none,lunge-to-half-split,2.3
barbell-back-squat,Barbell back squat,Quads & knees,"Quads, glutes, knees",reps,3,10,,0,2,pm,barbell,barbell-back-squat,4.5
pause-goblet-squat,Pause goblet squat,Quads & knees,"Quads, glutes, knees",reps,3,10,,0,1,pm,dumbbell,pause-goblet-squat,4.5
hindu-squat,Hindu squat,Quads & knees,"Quads, glutes, knees",reps,3,10,,0,2,pm,none,hindu-squat,4.5
leg-press,Leg press,Quads & knees,"Quads, glutes, knees",reps,3,10,,0,1,pm,machine,leg-press,4.5
leg-curl,Leg curl (machine),Hamstrings & posterior chain,"Hamstrings, glutes, lower back",reps,3,10,,0,1,pm,machine,leg-curl,4.5
barbell-deadlift,Barbell deadlift,Hamstrings & posterior chain,"Hamstrings, glutes, lower back",reps,3,10,,0,2,pm,barbell,barbell-deadlift,4.5
romanian-deadlift,Romanian deadlift (barbell or dumbbell),Hamstrings & posterior chain,"Hamstrings, glutes, lower back",reps,3,10,,0,2,pm,dumbbell; barbell,romanian-deadlift,4.5
dumbbell-lateral-lunge,Dumbbell lateral lunge,Adductors & inner thigh,"Quads, glutes, knees",reps,3,10,,1,1,pm,dumbbell,dumbbell-lateral-lunge,3.8
atg-split-squat,ATG split squat,Quads & knees,"Quads, glutes, knees",reps,3,10,,1,2,pm,none,atg-split-squat,4.5
reverse-nordic-curl,Reverse Nordic curl (kneeling and band-assisted),Quads & knees,"Quads, patellar tendon",reps,3,10,,0,2,pm,resistance band,reverse-nordic-curl,4.5
kneeling-side-leg-raise,Kneeling side leg raise (side kick),Adductors & inner thigh,"Lower abs, hip flexors",reps,3,10,,1,1,pm,none,kneeling-side-leg-raise,3.8
side-lying-inner-thigh-lifts,Side-lying inner-thigh lifts,Adductors & inner thigh,"Adductors, inner thigh",reps,3,10,,1,1,pm,none,side-lying-inner-thigh-lifts,3.8
supine-leg-scissors-open-close,Supine leg scissors / open-close,Adductors & inner thigh,"Adductors, inner thigh",reps,3,10,,0,1,pm,none,supine-leg-scissors-open-close,3.8
supine-knee-drops,Supine knee drops (inner-thigh opener),Adductors & inner thigh,"Adductors, inner thigh",reps,3,10,,0,1,pm,none,supine-knee-drops,3.8
banded-terminal-knee-extension,Banded terminal knee extension (TKE),Quads & knees,"Quads, glutes, knees",reps,3,10,,0,1,pm,resistance band,banded-terminal-knee-extension,4.5
wall-sit,Wall sit,Isometric holds,"Quads, patellar tendon",hold,3,,45,0,1,pm,wall,wall-sit,3.8
spanish-squat,Spanish squat (banded isometric),Tendons,"Quads, patellar tendon",hold,3,,30,0,1,pm,resistance band,spanish-squat,3.5
split-squat-isometric-hold,Split-squat isometric hold,Isometric holds,"Quads, patellar tendon",hold,3,,30,1,1,pm,none,split-squat-isometric-hold,3.8
slant-board-single-leg-step-down,Slant-board single-leg step-down,Quads & knees,"Quads, glutes, knees",reps,3,10,,1,2,pm,box or bench,slant-board-single-leg-step-down,4.5
single-leg-balance-with-band,Single-leg balance with band,Quads & knees,"Quads, glutes, knees",hold,3,,30,1,1,pm,resistance band,single-leg-balance-with-band,4.5
banded-lateral-monster-walk,Banded lateral / monster walk,Quads & knees,"Glute medius, hips",time,3,,30,0,1,pm,resistance band,banded-lateral-monster-walk,4.5
banded-squat-with-knee-abduction,Banded squat with knee abduction,Quads & knees,"Glute medius, hips",reps,3,10,,0,1,pm,resistance band,banded-squat-with-knee-abduction,4.5
deep-squat-with-hands-on-support,Deep squat with hands on support,Quads & knees,"Quads, glutes, knees",reps,3,10,,0,1,pm,none,deep-squat-with-hands-on-support,4.5
kneeling-to-squat-transition,Kneeling-to-squat transition (knee over toe),Quads & knees,"Quads, glutes, knees",reps,3,10,,0,1,pm,none,kneeling-to-squat-transition,4.5
hands-supported-knee-over-toe-lunge,Hands-supported knee-over-toe lunge rock,Quads & knees,"Quads, glutes, knees",reps,3,10,,1,1,pm,none,hands-supported-knee-over-toe-lunge,4.5
tip-toe-squat-hold,Tip-toe squat hold,Quads & knees,"Calves, Achilles",hold,3,,30,0,2,pm,none,tip-toe-squat-hold,4.5
seated-banded-knee-extension,Seated banded knee extension,Quads & knees,"Quads, glutes, knees",reps,3,10,,0,1,pm,resistance band,seated-banded-knee-extension,4.5
seated-banded-knee-out-abduction,Seated banded knee-out abduction,Quads & knees,"Glute medius, hips",reps,3,10,,0,1,pm,resistance band,seated-banded-knee-out-abduction,4.5
calf-raises-on-step,Calf raises on step (slow eccentric),Tendons,"Calves, Achilles",reps,3,10,,0,1,pm,box or bench,calf-raises-on-step,3.5
single-leg-calf-raise,"Single-leg calf raise (slow tempo, weighted)","Lower leg, ankles & feet","Calves, Achilles",reps,3,10,,1,2,pm,dumbbell,single-leg-calf-raise,3
single-leg-heel-raise-with-ball,Single-leg heel raise with ball between heels,"Lower leg, ankles & feet","Calves, Achilles",reps,3,10,,1,1,pm,ball,single-leg-heel-raise-with-ball,3
low-squat-heel-raise,Low squat heel raise,"Lower leg, ankles & feet","Calves, Achilles",reps,3,10,,0,1,pm,none,low-squat-heel-raise,3
tibialis-raises,Tibialis raises (toes up against wall),"Lower leg, ankles & feet",Shins (tibialis),reps,3,10,,0,1,pm,wall,tibialis-raises,3
kneeling-shin-foot-stretch,Kneeling shin / foot (tibialis) stretch,"Lower leg, ankles & feet",Shins (tibialis),stretch,2,,45,0,1,any,none,kneeling-shin-foot-stretch,3
kneeling-toe-sit-toes-tucked-sit,Kneeling toe sit / toes-tucked sit-back,"Lower leg, ankles & feet","Lower abs, hip flexors",reps,3,10,,0,1,pm,none,kneeling-toe-sit-toes-tucked-sit,3
half-kneeling-ankle-dorsiflexion-push,Half-kneeling ankle dorsiflexion push,"Lower leg, ankles & feet","Ankles, feet",reps,3,10,,1,1,pm,none,half-kneeling-ankle-dorsiflexion-push,3
knee-over-toe-ankle-lunge-with,Knee-over-toe ankle lunge with dumbbell,"Lower leg, ankles & feet","Quads, glutes, knees",reps,3,10,,1,1,pm,dumbbell,knee-over-toe-ankle-lunge-with,3
ankle-dorsiflexion-plantar-flexion-drill,Ankle dorsiflexion / plantar-flexion drill,"Lower leg, ankles & feet","Ankles, feet",reps,3,10,,0,1,pm,none,ankle-dorsiflexion-plantar-flexion-drill,3
short-foot-standing-arch-lift,Short-foot / standing arch lift,"Lower leg, ankles & feet","Ankles, feet",reps,3,10,,0,1,pm,none,short-foot-standing-arch-lift,3
banded-foot-inversion,Banded foot inversion,"Lower leg, ankles & feet","Ankles, feet",reps,3,10,,0,1,pm,resistance band,banded-foot-inversion,3
towel-scrunches,Towel scrunches,"Lower leg, ankles & feet","Ankles, feet",reps,3,10,,0,1,pm,towel,towel-scrunches,3
toe-spreading-toe-yoga,Toe spreading / toe yoga,"Lower leg, ankles & feet","Ankles, feet",reps,3,10,,0,1,pm,none,toe-spreading-toe-yoga,3
single-leg-balance-on-step,Single-leg balance on step,"Lower leg, ankles & feet","Calves, shins, ankles, feet",hold,3,,30,1,1,pm,box or bench,single-leg-balance-on-step,3
seated-calf-ankle-self-mobilisation,Seated calf / ankle self-mobilisation,"Lower leg, ankles & feet","Calves, Achilles",reps,3,10,,0,1,pm,none,seated-calf-ankle-self-mobilisation,3
dumbbell-standing-calf-raise,Dumbbell standing calf raise,"Lower leg, ankles & feet","Calves, Achilles",reps,3,10,,0,1,pm,dumbbell,dumbbell-standing-calf-raise,3
seated-dumbbell-tibialis-raise,Seated dumbbell tibialis raise,"Lower leg, ankles & feet",Shins (tibialis),reps,3,10,,0,1,pm,dumbbell,seated-dumbbell-tibialis-raise,3
half-kneeling-wall-ankle-mobilisation,Half-kneeling wall ankle mobilisation,"Lower leg, ankles & feet","Ankles, feet",reps,3,10,,1,1,pm,wall,half-kneeling-wall-ankle-mobilisation,3
90-90-hip-switches,90/90 hip switches (windshield wipers),Hip mobility,"Hip rotators, glutes",time,1,,45,0,1,am,none,90-90-hip-switches,2.3
90-90-with-back-leg-lift,90/90 with back-leg lift,Hip mobility,"Hip rotators, glutes",reps,2,8,,1,1,am,none,90-90-with-back-leg-lift,2.3
90-90-with-forward-lean-to,90/90 with forward lean / to forward fold,Hip mobility,"Hamstrings, calves",stretch,2,,45,1,1,am,none,90-90-with-forward-lean-to,2.3
90-90-hip-internal-rotation-lifts,90/90 hip internal-rotation lifts,Hip mobility,"Hip rotators, glutes",reps,2,8,,1,1,am,none,90-90-hip-internal-rotation-lifts,2.3
extended-hip-external-rotation-lifts,Extended hip external-rotation lifts,Hip mobility,"Hips, hip flexors, glutes",reps,2,8,,1,1,am,none,extended-hip-external-rotation-lifts,2.3
90-90-leg-extension,90/90 leg extension,Hip mobility,"Hip rotators, glutes",reps,2,8,,1,1,am,none,90-90-leg-extension,2.3
plate-overhead-90-90,Plate-overhead 90/90 (shin box),Hip mobility,Shins (tibialis),time,1,,45,1,1,am,box or bench; weight plate,plate-overhead-90-90,2.3
seated-90-90-hip-rotation-with,Seated 90/90 hip rotation with hip lift,Hip mobility,"Hip rotators, glutes",reps,2,8,,1,1,am,none,seated-90-90-hip-rotation-with,2.3
seated-90-90-front-shin-hug,Seated 90/90 front-shin hug,Hip mobility,Shins (tibialis),time,1,,45,1,1,am,none,seated-90-90-front-shin-hug,2.3
seated-windshield-wiper-knee-drops,Seated windshield-wiper knee drops,Hip mobility,"Hips, hip flexors, glutes",time,1,,45,0,1,am,none,seated-windshield-wiper-knee-drops,2.3
seated-internal-rotation-knee-to-knee,Seated internal rotation knee-to-knee,Hip mobility,"Hip rotators, glutes",time,1,,45,1,1,am,none,seated-internal-rotation-knee-to-knee,2.3
seated-cross-knee-turndown,Seated cross-knee turndown,Hip mobility,"Hips, hip flexors, glutes",time,1,,45,0,1,am,none,seated-cross-knee-turndown,2.3
seated-hip-flexor-lift-offs-hip,Seated hip flexor lift-offs / hip flexor raises,Hip mobility,"Hip flexors, quads",reps,2,8,,0,1,am,none,seated-hip-flexor-lift-offs-hip,2.3
seated-straight-leg-lifts-over-foam,Seated straight-leg lifts over foam roller,Hip mobility,"Hips, hip flexors, glutes",reps,2,8,,0,1,am,foam roller,seated-straight-leg-lifts-over-foam,2.3
figure-4-rotations,"Figure-4 rotations (contours, extended contours)",Hip mobility,"Hip rotators, glutes",stretch,2,,45,1,1,am,none,figure-4-rotations,2.3
tabletop-figure-4,Tabletop figure-4 (isometric push),Hip mobility,"Hip rotators, glutes",stretch,2,,45,1,1,am,box or bench,tabletop-figure-4,2.3
tabletop-hip-hinge-stretch,Tabletop hip hinge stretch,Hip mobility,"Hips, hip flexors, glutes",stretch,2,,45,0,1,am,box or bench,tabletop-hip-hinge-stretch,2.3
tabletop-knee-lifts,Tabletop knee lifts,Hip mobility,"Hips, hip flexors, glutes",reps,2,8,,0,1,am,box or bench,tabletop-knee-lifts,2.3
side-to-side-hip-opener,Side-to-side hip opener (hand on knee),Hip mobility,"Hips, hip flexors, glutes",time,1,,45,0,1,am,none,side-to-side-hip-opener,2.3
straight-leg-hip-hinge-in-tabletop,Straight-leg hip hinge in tabletop,Hip mobility,"Hips, hip flexors, glutes",time,1,,45,0,1,am,box or bench,straight-leg-hip-hinge-in-tabletop,2.3
pigeon-pose,"Pigeon pose (floor, bed, or forward fold)",Hip mobility,"Hamstrings, calves",stretch,2,,45,1,1,am,none,pigeon-pose,2.3
supine-figure-4-stretch,Supine figure-4 stretch,Hip mobility,"Hip rotators, glutes",stretch,2,,45,1,1,am,none,supine-figure-4-stretch,2.3
seated-figure-4-on-chair,Seated figure-4 on chair,Hip mobility,"Hip rotators, glutes",stretch,2,,45,1,1,am,box or bench,seated-figure-4-on-chair,2.3
standing-figure-4,Standing figure-4 (wall or stool),Hip mobility,"Hip rotators, glutes",stretch,2,,45,1,1,am,box or bench; wall,standing-figure-4,2.3
standing-foot-on-chair-hip-opener,Standing foot-on-chair hip opener and rotation,Hip mobility,"Hips, hip flexors, glutes",time,1,,45,1,1,am,box or bench,standing-foot-on-chair-hip-opener,2.3
standing-hip-control-over-and-back,"Standing hip control ""over and back""",Hip mobility,"Hips, hip flexors, glutes",time,1,,45,0,1,am,none,standing-hip-control-over-and-back,2.3
standing-hip-cars-knee-circles,Standing hip CARs / knee circles,Hip mobility,"Hip rotators, glutes",time,1,,45,0,1,am,none,standing-hip-cars-knee-circles,2.3
standing-single-leg-balance-hip-circles,Standing single-leg balance hip circles,Hip mobility,"Hips, hip flexors, glutes",hold,3,,30,1,1,am,none,standing-single-leg-balance-hip-circles,2.3
half-kneeling-hip-flexor-stretch,"Half-kneeling hip flexor stretch (lean, reach, glute squeeze, shift)",Hip mobility,"Hip flexors, quads",stretch,2,,45,1,1,am,none,half-kneeling-hip-flexor-stretch,2.3
half-kneeling-hip-flexor-lunge-with,Half-kneeling hip flexor lunge with rotation,Hip mobility,"Hip flexors, quads",reps,2,8,,1,1,am,none,half-kneeling-hip-flexor-lunge-with,2.3
rear-foot-elevated-hip-flexor-lift,Rear-foot-elevated hip flexor lift / lunge rock,Hip mobility,"Hip flexors, quads",reps,2,8,,1,1,am,box or bench,rear-foot-elevated-hip-flexor-lift,2.3
kneeling-overhead-reach-with-hip-extension,Kneeling overhead reach with hip extension,Hip mobility,"Hips, hip flexors, glutes",reps,2,8,,0,1,am,none,kneeling-overhead-reach-with-hip-extension,2.3
kneeling-lateral-hip-shift,Kneeling lateral hip shift,Hip mobility,"Hips, hip flexors, glutes",time,1,,45,1,1,am,none,kneeling-lateral-hip-shift,2.3
half-kneeling-to-side-lunge-shift,Half-kneeling to side-lunge shift,Hip mobility,"Quads, glutes, knees",reps,2,8,,1,1,am,none,half-kneeling-to-side-lunge-shift,2.3
bench-straight-leg-hip-flexor-lift,Bench straight-leg hip flexor lift (psoas / TFL),Hip mobility,"Hip flexors, quads",reps,2,8,,0,1,am,box or bench,bench-straight-leg-hip-flexor-lift,2.3
bench-supported-lateral-hip-opener,Bench-supported lateral hip opener,Hip mobility,"Hips, hip flexors, glutes",time,1,,45,0,1,am,box or bench,bench-supported-lateral-hip-opener,2.3
lizard-lunge,"Lizard lunge (elbow drop, lateral lizard)",Hip mobility,"Quads, glutes, knees",stretch,2,,45,1,1,am,none,lizard-lunge,2.3
lizard-to-frog-transition,Lizard to frog transition,Hip mobility,"Adductors, hips",stretch,2,,45,0,1,am,none,lizard-to-frog-transition,2.3
low-lunge-with-hip-opener-hip,Low lunge with hip opener / hip-flexor reach,Hip mobility,"Quads, glutes, knees",reps,2,8,,1,1,am,none,low-lunge-with-hip-opener-hip,2.3
front-foot-elevated-atg-lunge-with,Front-foot-elevated ATG lunge with hip rotation,Hip mobility,"Quads, glutes, knees",reps,2,8,,1,2,am,box or bench,front-foot-elevated-atg-lunge-with,2.3
crawling-hip-opener,Crawling hip opener (all-fours knee drive),Hip mobility,"Hips, hip flexors, glutes",time,1,,45,0,1,am,none,crawling-hip-opener,2.3
frog-rocks,Frog rocks,Hip mobility,"Adductors, hips",time,1,,45,0,1,am,none,frog-rocks,2.3
tactical-frog,Tactical frog,Hip mobility,"Adductors, hips",hold,3,,30,0,2,am,none,tactical-frog,2.3
wide-frog-low-frog-squat-with,Wide frog / low frog squat with rotation,Hip mobility,"Adductors, hips",reps,2,8,,0,1,am,none,wide-frog-low-frog-squat-with,2.3
deep-squat-hold,"Deep squat hold (prying, wall-assisted, weighted)",Hip mobility,"Quads, glutes, knees",hold,3,,30,0,1,am,dumbbell; wall,deep-squat-hold,2.3
deep-squat-knee-taps-with-external,Deep squat knee taps with external rotation,Hip mobility,"Hip rotators, glutes",time,1,,45,0,1,am,none,deep-squat-knee-taps-with-external,2.3
deep-squat-to-cossack-shift,Deep squat to cossack shift,Hip mobility,"Quads, glutes, knees",reps,2,8,,0,2,am,none,deep-squat-to-cossack-shift,2.3
squat-rotations,Squat rotations,Hip mobility,"Quads, glutes, knees",reps,2,8,,0,1,am,none,squat-rotations,2.3
sumo-squat-with-prayer-pry,Sumo squat with prayer pry,Hip mobility,"Quads, glutes, knees",reps,2,8,,0,1,am,none,sumo-squat-with-prayer-pry,2.3
charged-squat-push-backs,Charged squat push-backs,Hip mobility,"Quads, glutes, knees",reps,2,8,,0,1,am,none,charged-squat-push-backs,2.3
horse-stance-chest-down-isometric-push,Horse-stance chest-down isometric push,Hip mobility,"Hips, hip flexors, glutes",hold,3,,30,0,1,am,none,horse-stance-chest-down-isometric-push,2.3
twisted-l-with-arm-reach,Twisted L with arm reach,Hip mobility,"Hips, hip flexors, glutes",reps,2,8,,0,1,am,none,twisted-l-with-arm-reach,2.3
seated-stick-assisted-hip-rotation,Seated stick-assisted hip rotation,Hip mobility,"Hips, hip flexors, glutes",time,1,,45,1,1,am,stick,seated-stick-assisted-hip-rotation,2.3
kneeling-90-90-shift,Kneeling 90/90 shift,Hip mobility,"Hip rotators, glutes",time,1,,45,1,1,am,none,kneeling-90-90-shift,2.3
cat-cow,Cat-cow,Spine & nerve glides,"Spine, lower back, nerves",time,1,,45,0,1,am,none,cat-cow,2.3
childs-pose,Child's pose,Spine & nerve glides,"Spine, lower back, nerves",stretch,2,,45,0,1,am,none,childs-pose,2.3
childs-pose-to-cobra,Child's pose to cobra,Spine & nerve glides,"Spine extension, hip flexors",stretch,2,,45,0,1,am,none,childs-pose-to-cobra,2.3
cobra-upward-dog,Cobra / upward dog,Spine & nerve glides,"Spine extension, hip flexors",stretch,2,,45,0,1,am,none,cobra-upward-dog,2.3
cobra-with-twists,Cobra with twists,Spine & nerve glides,"Spine extension, hip flexors",stretch,2,,45,0,1,am,none,cobra-with-twists,2.3
downward-dog,Downward dog (incl. wide-stance walk),Spine & nerve glides,"Spine, lower back, nerves",time,1,,45,0,1,am,none,downward-dog,2.3
prone-press-up,Prone press-up (McKenzie extension),Spine & nerve glides,"Spine extension, hip flexors",reps,2,8,,0,1,am,none,prone-press-up,2.3
side-press-ups,Side press-ups (hips shifted),Spine & nerve glides,"Spine extension, hip flexors",reps,2,8,,0,1,am,none,side-press-ups,2.3
pillow-supported-prone-lumbar-extension,Pillow-supported prone lumbar extension,Spine & nerve glides,"Spine, lower back, nerves",reps,2,8,,0,1,am,none,pillow-supported-prone-lumbar-extension,2.3
supine-lumbar-foam-roller-hold,Supine lumbar foam-roller hold,Spine & nerve glides,"Spine, lower back, nerves",stretch,2,,45,0,1,am,foam roller,supine-lumbar-foam-roller-hold,2.3
supine-knee-to-chest,Supine knee-to-chest,Spine & nerve glides,"Spine, lower back, nerves",time,1,,45,0,1,am,none,supine-knee-to-chest,2.3
supine-knee-drop-twist,Supine knee-drop twist (lying spinal rotation),Spine & nerve glides,"Spine, lower back, nerves",reps,2,8,,1,1,am,none,supine-knee-drop-twist,2.3
supine-starfish-rotation,Supine starfish rotation,Spine & nerve glides,"Spine, lower back, nerves",time,1,,45,1,1,am,none,supine-starfish-rotation,2.3
quadruped-rocking,Quadruped rocking (rock back),Spine & nerve glides,"Spine, lower back, nerves",time,1,,45,1,1,am,none,quadruped-rocking,2.3
crab-reach-tabletop-bridge-rotation,Crab reach / tabletop bridge rotation,Spine & nerve glides,"Glutes, hamstrings",reps,2,8,,1,1,am,box or bench,crab-reach-tabletop-bridge-rotation,2.3
reverse-tabletop,"Reverse tabletop (and with hip rotation, single-leg raise)",Spine & nerve glides,"Lower abs, hip flexors",reps,2,8,,1,1,am,box or bench,reverse-tabletop,2.3
bridge-wheel,Bridge / wheel (backbend),Spine & nerve glides,"Glutes, hamstrings",reps,2,8,,0,3,am,none,bridge-wheel,2.3
standing-forward-bend,Standing forward bend (head to shins),Splits & flexibility,"Hamstrings, calves",time,1,,45,0,1,am,none,standing-forward-bend,2.3
bent-knee-forward-fold-ragdoll,Bent-knee forward fold / ragdoll,Splits & flexibility,"Hamstrings, calves",stretch,2,,45,0,1,am,none,bent-knee-forward-fold-ragdoll,2.3
squat-to-stand,Squat-to-stand (hands under feet),Spine & nerve glides,"Quads, glutes, knees",reps,2,8,,0,1,am,none,squat-to-stand,2.3
rolling-back-to-pike-stretch,Rolling back to pike stretch,Splits & flexibility,"Hamstrings, hip flexors, adductors",stretch,2,,45,0,1,am,none,rolling-back-to-pike-stretch,2.3
worlds-greatest-stretch,World's greatest stretch,Spine & nerve glides,"Spine, lower back, nerves",stretch,2,,45,0,1,am,none,worlds-greatest-stretch,2.3
wide-stance-side-bend-with-overhead,Wide-stance side bend with overhead reach,Spine & nerve glides,"Spine, lower back, nerves",time,1,,45,1,1,am,none,wide-stance-side-bend-with-overhead,2.3
seated-slump-sciatic-nerve-glide,Seated slump sciatic nerve glide,Spine & nerve glides,"Nerves, hamstrings",time,1,,45,0,1,am,none,seated-slump-sciatic-nerve-glide,2.3
seated-banded-sciatic-nerve-glide,Seated banded sciatic nerve glide,Spine & nerve glides,"Nerves, hamstrings",time,1,,45,0,1,am,resistance band,seated-banded-sciatic-nerve-glide,2.3
sciatic-nerve-floss,Sciatic nerve floss (supine),Spine & nerve glides,"Nerves, hamstrings",time,1,,45,0,1,am,none,sciatic-nerve-floss,2.3
prone-scorpion-big-circles,Prone scorpion / big circles,Spine & nerve glides,"Spine extension, hip flexors",time,1,,45,0,2,am,none,prone-scorpion-big-circles,2.3
seated-pancake-isometric-holds,Seated pancake isometric holds,Splits & flexibility,"Adductors, hips",stretch,2,,45,0,1,am,none,seated-pancake-isometric-holds,2.3
straddle-stand,Straddle stand,Splits & flexibility,"Adductors, hips",stretch,2,,45,0,1,am,none,straddle-stand,2.3
standing-backbend-reach,Standing backbend reach,Spine & nerve glides,"Spine extension, hip flexors",time,1,,45,0,1,am,none,standing-backbend-reach,2.3
low-lunge-backbend,Low lunge backbend (crescent),Spine & nerve glides,"Spine extension, hip flexors",reps,2,8,,1,1,am,none,low-lunge-backbend,2.3
seated-mermaid-pigeon-backbend,Seated mermaid / pigeon backbend,Spine & nerve glides,"Hip rotators, glutes",stretch,2,,45,1,1,am,none,seated-mermaid-pigeon-backbend,2.3
sphinx-pose,Sphinx pose,Spine & nerve glides,"Spine extension, hip flexors",stretch,2,,45,0,1,am,none,sphinx-pose,2.3
puppy-pose,Puppy pose,Spine & nerve glides,"Spine, lower back, nerves",stretch,2,,45,0,1,am,none,puppy-pose,2.3
supine-bridge-holding-ankles,Supine bridge holding ankles,Spine & nerve glides,"Glutes, hamstrings",hold,3,,30,0,1,am,none,supine-bridge-holding-ankles,2.3
bow-pose,Bow pose,Spine & nerve glides,"Spine extension, hip flexors",stretch,2,,45,0,3,am,none,bow-pose,2.3
seated-cross-legged-side-lean,Seated cross-legged side lean,Spine & nerve glides,"Spine, lower back, nerves",time,1,,45,1,1,am,none,seated-cross-legged-side-lean,2.3
kneeling-forward-fold-with-hands-behind,Kneeling forward fold with hands behind head,Splits & flexibility,"Hamstrings, calves",stretch,2,,45,0,1,am,none,kneeling-forward-fold-with-hands-behind,2.3
45-degree-back-extension,45-degree back extension,Hamstrings & posterior chain,"Hamstrings, glutes, lower back",reps,3,10,,0,1,pm,none,45-degree-back-extension,4.5
barbell-good-morning,Barbell good morning,Hamstrings & posterior chain,"Hamstrings, glutes, lower back",reps,3,10,,0,2,pm,barbell,barbell-good-morning,4.5
doorframe-isometric-press,Doorframe isometric press,Isometric holds,"Whole-body tension, tendons",hold,3,,30,0,1,pm,none,doorframe-isometric-press,3.8
overcoming-isometric-pulls,Overcoming isometric pulls (chain / strap),Isometric holds,"Whole-body tension, tendons",hold,3,,30,0,1,pm,none,overcoming-isometric-pulls,3.8
isometric-rack-bar-press,Isometric rack / bar press,Isometric holds,"Whole-body tension, tendons",hold,3,,30,0,1,pm,none,isometric-rack-bar-press,3.8
overhead-isometric-bar-press,Overhead isometric bar press,Isometric holds,"Whole-body tension, tendons",hold,3,,30,0,1,pm,none,overhead-isometric-bar-press,3.8
isometric-wrist-forearm-hold,Isometric wrist / forearm hold,Tendons,"Wrists, forearms, fingers",hold,3,,30,0,1,pm,none,isometric-wrist-forearm-hold,3.5
arm-wrestling-style-isometric-grip,Arm-wrestling-style isometric grip,Tendons,"Grip, forearms, traps",hold,3,,30,0,1,pm,none,arm-wrestling-style-isometric-grip,3.5
achilles-loading,Achilles loading (slow heel raises on step),Tendons,"Calves, Achilles",reps,3,10,,0,1,pm,box or bench,achilles-loading,3.5
push-up-plank-hold,Push-up plank hold,Isometric holds,"Chest, shoulders, triceps",hold,3,,30,0,1,pm,none,push-up-plank-hold,3.8
sumo-wide-squat-isometric-hold,Sumo / wide squat isometric hold,Isometric holds,"Quads, glutes, knees",hold,3,,30,0,1,pm,none,sumo-wide-squat-isometric-hold,3.8
goblet-squat-hold,Goblet squat hold,Isometric holds,"Quads, glutes, knees",hold,3,,30,0,1,pm,dumbbell,goblet-squat-hold,3.8
glute-bridge-hold,Glute bridge hold,Isometric holds,"Glutes, hamstrings",hold,3,,30,0,1,pm,none,glute-bridge-hold,3.8
seated-straddle-isometric-holds,Seated straddle isometric holds,Isometric holds,"Adductors, hips",stretch,2,,45,0,1,any,none,seated-straddle-isometric-holds,3.8
90-90-isometric-push-on-table,90/90 isometric push on table,Isometric holds,"Hip rotators, glutes",hold,3,,30,1,1,pm,box or bench,90-90-isometric-push-on-table,3.8
standing-lunge-with-stick-isometric-push,Standing lunge with stick isometric push,Isometric holds,"Quads, glutes, knees",hold,3,,30,1,1,pm,stick,standing-lunge-with-stick-isometric-push,3.8
horse-stance-hold,Horse stance hold,Isometric holds,"Whole-body tension, tendons",hold,3,,30,0,1,pm,none,horse-stance-hold,3.8
mid-range-low-push-up-hold,Mid-range / low push-up hold,Isometric holds,"Chest, shoulders, triceps",hold,3,,30,0,1,pm,none,mid-range-low-push-up-hold,3.8
top-of-pull-up-hold,Top-of-pull-up hold,Isometric holds,"Lats, biceps, grip",hold,3,,30,0,2,pm,pull-up bar,top-of-pull-up-hold,3.8
tip-toe-calf-raise-hold,Tip-toe calf raise hold,Tendons,"Calves, Achilles",hold,3,,30,0,1,pm,none,tip-toe-calf-raise-hold,3.5
l-sit-progression-single-leg-raise,"L-sit progression: single-leg raise, tuck hold, hip lift, full L-sit",Skills,"Lower abs, hip flexors",hold,3,,20,1,2,pm,none,l-sit-progression-single-leg-raise,4
straddle-sit,Straddle sit (straddle L-sit),Skills,"Adductors, hips",hold,3,,20,0,2,pm,none,straddle-sit,4
v-sit-high-leg-raise-hold,V-sit / high leg-raise hold,Skills,"Lower abs, hip flexors",hold,3,,20,0,3,pm,none,v-sit-high-leg-raise-hold,4
parallette-l-sit,Parallette L-sit,Skills,"Lower abs, hip flexors",hold,3,,20,0,3,pm,dip bars,parallette-l-sit,4
handstand,Handstand,Skills,"Shoulders, wrists, core",hold,3,,20,0,3,pm,none,handstand,4
pike-to-handstand,Pike to handstand,Skills,"Shoulders, wrists, core",hold,3,,20,0,2,pm,none,pike-to-handstand,4
press-to-handstand,Press to handstand,Skills,"Shoulders, wrists, core",hold,3,,20,0,3,pm,none,press-to-handstand,4
floor-straddle-press-ups-toward-handstand,Floor straddle press-ups toward handstand,Skills,"Shoulders, wrists, core",hold,3,,20,0,3,pm,none,floor-straddle-press-ups-toward-handstand,4
frog-stand,Frog stand (crow),Skills,"Shoulders, wrists, core",hold,3,,20,0,2,pm,none,frog-stand,4
balance-hinge-to-crow-transition,Balance hinge to crow transition,Skills,"Shoulders, wrists, core",hold,3,,20,0,2,pm,none,balance-hinge-to-crow-transition,4
pseudo-planche-lean,Pseudo-planche lean,Skills,"Shoulders, wrists, core",hold,3,,20,0,2,pm,none,pseudo-planche-lean,4
90-degree-hold-progression-levels-1,90-degree hold (bent-arm planche) progression levels 1-7,Skills,"Shoulders, wrists, core",hold,3,,20,0,3,pm,none,90-degree-hold-progression-levels-1,4
tuck-planche,Tuck planche,Skills,"Shoulders, wrists, core",hold,3,,20,0,3,pm,none,tuck-planche,4
tuck-front-lever,Tuck front lever,Skills,"Shoulders, wrists, core",hold,3,,20,0,3,pm,pull-up bar,tuck-front-lever,4
tuck-back-lever,Tuck back lever,Skills,"Shoulders, wrists, core",hold,3,,20,0,3,pm,pull-up bar,tuck-back-lever,4
elbow-lever,Elbow lever,Skills,"Shoulders, wrists, core",hold,3,,20,0,3,pm,pull-up bar,elbow-lever,4
single-leg-crow,Single-leg crow,Skills,"Shoulders, wrists, core",hold,3,,20,1,3,pm,none,single-leg-crow,4
crow-to-tripod-headstand-press,Crow to tripod headstand press,Skills,"Shoulders, wrists, core",hold,3,,20,0,3,pm,none,crow-to-tripod-headstand-press,4
jumping-jacks,Jumping jacks,"Power, speed & conditioning","Full body, fast-twitch",time,3,,30,0,1,pm,none,jumping-jacks,7
toe-jumps,Toe jumps,"Power, speed & conditioning","Full body, fast-twitch",time,3,,30,0,1,pm,none,toe-jumps,7
leg-kicks,Leg kicks (dynamic),"Power, speed & conditioning","Full body, fast-twitch",time,3,,30,0,1,pm,none,leg-kicks,7
explosive-hand-release-push-up,Explosive hand-release push-up,"Power, speed & conditioning","Chest, shoulders, triceps",reps,3,8,,0,3,pm,none,explosive-hand-release-push-up,7
clap-push-up,Clap push-up,"Power, speed & conditioning","Chest, shoulders, triceps",reps,3,8,,0,3,pm,none,clap-push-up,7
deep-squat-hop,Deep squat hop,"Power, speed & conditioning","Quads, glutes, knees",reps,3,8,,0,2,pm,none,deep-squat-hop,7
pistons,Pistons (hand-foot rebounds),"Power, speed & conditioning","Full body, fast-twitch",time,3,,30,0,1,pm,none,pistons,7
ghost-taps,Ghost taps (quick hand taps),"Power, speed & conditioning","Full body, fast-twitch",time,3,,30,0,1,pm,none,ghost-taps,7
front-switches,Front switches (bear-to-crawl),"Power, speed & conditioning","Full body, fast-twitch",time,3,,30,0,1,pm,none,front-switches,7
lateral-crawl-shuffles,Lateral crawl shuffles,"Power, speed & conditioning","Full body, fast-twitch",time,3,,30,0,1,pm,none,lateral-crawl-shuffles,7
caterpillar-inchworm,Caterpillar / inchworm,"Power, speed & conditioning","Full body, fast-twitch",time,3,,30,0,1,pm,none,caterpillar-inchworm,7
bear-crawl-to-crab-reach,Bear crawl to crab reach (beast flow),"Power, speed & conditioning","Full body, fast-twitch",time,3,,30,0,2,pm,none,bear-crawl-to-crab-reach,7
crab-beast-flow-with-kick-through,Crab / beast flow with kick-through (beginner to advanced),"Power, speed & conditioning","Full body, fast-twitch",time,3,,30,0,2,pm,none,crab-beast-flow-with-kick-through,7
underswitch-to-crab-with-leg-extension,Underswitch to crab with leg extension,"Power, speed & conditioning","Full body, fast-twitch",time,3,,30,0,2,pm,none,underswitch-to-crab-with-leg-extension,7
side-kick-through-crab-reach-flow,Side kick-through / crab reach flow,"Power, speed & conditioning","Full body, fast-twitch",time,3,,30,1,2,pm,none,side-kick-through-crab-reach-flow,7
standing-single-leg-balance-with-kick,Standing single-leg balance with kick out,"Power, speed & conditioning","Full body, fast-twitch",hold,3,,30,1,1,pm,none,standing-single-leg-balance-with-kick,7
heavy-bag-straight-punch-technique,Heavy-bag straight punch technique,Boxing,"Shoulders, core, hands",time,3,,30,0,1,pm,heavy bag,heavy-bag-straight-punch-technique,7.5
heavy-bag-punches,Heavy-bag punches,Boxing,"Shoulders, core, hands",time,3,,30,0,1,pm,heavy bag,heavy-bag-punches,7.5
knuckle-and-fist-conditioning,Knuckle and fist conditioning,Boxing,"Wrists, forearms, fingers",time,3,,30,0,1,pm,none,knuckle-and-fist-conditioning,7.5
bear-crawl,Bear crawl,"Power, speed & conditioning","Full body, fast-twitch",time,3,,30,0,1,pm,none,bear-crawl,7
chin-tucks,Chin tucks,Neck,"Deep neck flexors, neck",reps,2,12,,0,1,any,none,chin-tucks,2
isometric-neck-holds,"Isometric neck holds (4 directions, hand resistance)",Neck,"Deep neck flexors, neck",hold,3,,30,0,1,any,none,isometric-neck-holds,2
goblet-squat,Goblet squat,Quads & knees,"Quads, glutes, knees",reps,3,12,,0,1,pm,dumbbell,goblet-squat,4.5
nordic-negatives-band,Nordic curl negatives (band-assisted),Hamstrings & posterior chain,"Hamstrings, knee tendons",reps,3,5,,0,2,pm,resistance band,nordic-negatives-band,4.5
nordic-negatives,Nordic curl negatives,Hamstrings & posterior chain,"Hamstrings, knee tendons",reps,3,5,,0,2,pm,none,nordic-negatives,4.5
nordic-curl,Nordic curl,Hamstrings & posterior chain,"Hamstrings, knee tendons",reps,3,3,,0,3,pm,none,nordic-curl,4.5
half-split-hold,Half split hold,Splits & flexibility,"Hamstrings, calves",stretch,2,,45,1,1,am,none,half-split-hold,2.3
front-split-blocks,Front split hold (blocks),Splits & flexibility,"Hamstrings, hip flexors",stretch,2,,45,1,2,am,yoga blocks,front-split-blocks,2.3
front-split,Front split hold,Splits & flexibility,"Hamstrings, hip flexors",stretch,2,,45,1,3,am,none,front-split,2.3
middle-split-blocks,Middle split hold (blocks),Splits & flexibility,"Adductors, hips",stretch,2,,45,0,2,am,yoga blocks,middle-split-blocks,2.3
middle-split,Middle split hold,Splits & flexibility,"Adductors, hips",stretch,2,,45,0,3,am,none,middle-split,2.3
horse-stance-side-split-slides,Horse stance side split slides,Splits & flexibility,"Adductors, hips",hold,3,,30,0,2,am,none,horse-stance-side-split-slides,2.3
scapular-pull-ups,Scapular pull-ups,Pull,"Lats, biceps, grip",reps,3,10,,0,2,pm,pull-up bar,scapular-pull-ups,4.8
pull-up-negatives,Pull-up negatives,Pull,"Lats, biceps, grip",reps,3,5,,0,2,pm,pull-up bar,pull-up-negatives,4.8
band-assisted-pull-ups,Band-assisted pull-ups,Pull,"Lats, biceps, grip",reps,3,10,,0,2,pm,resistance band; pull-up bar,band-assisted-pull-ups,4.8
pike-hold-on-box,Pike hold on box (feet up),Skills,"Shoulders, core, wrists",hold,3,,20,0,1,pm,box or bench,pike-hold-on-box,4
chest-to-wall-handstand,Chest-to-wall handstand,Skills,"Shoulders, wrists, core",hold,3,,20,0,2,pm,wall,chest-to-wall-handstand,4
wall-handstand-toe-pulls,Wall handstand toe pulls,Skills,"Shoulders, wrists, core",reps,3,6,,0,2,pm,wall,wall-handstand-toe-pulls,4
handstand-kick-ups,Handstand kick-ups,Skills,"Shoulders, wrists, core",reps,3,6,,0,2,pm,none,handstand-kick-ups,4
glute-bridge-march,Glute bridge march,Core,"Glutes, hamstrings",time,3,,30,0,1,pm,none,glute-bridge-march,3.8
dumbbell-bulgarian-split-squat,Dumbbell Bulgarian split squat,Quads & knees,"Quads, glutes, adductors",reps,3,8,,1,2,pm,dumbbell; box or bench,dumbbell-bulgarian-split-squat,5.0
dumbbell-step-up,Dumbbell step-up onto bench,Quads & knees,"Quads, glutes",reps,3,10,,1,1,pm,dumbbell; box or bench,dumbbell-step-up,5.0
dumbbell-reverse-lunge,Dumbbell reverse lunge,Quads & knees,"Quads, glutes",reps,3,10,,1,1,pm,dumbbell,dumbbell-reverse-lunge,5.0
barbell-front-squat,Barbell front squat,Quads & knees,"Quads, glutes, core",reps,4,6,,0,2,pm,barbell,barbell-front-squat,5.5
dumbbell-sumo-squat,Dumbbell sumo squat,Adductors & inner thigh,"Adductors, glutes, quads",reps,3,12,,0,1,pm,dumbbell,dumbbell-sumo-squat,4.5
dumbbell-romanian-deadlift,Dumbbell Romanian deadlift,Hamstrings & posterior chain,"Hamstrings, glutes, lower back",reps,3,10,,0,1,pm,dumbbell,dumbbell-romanian-deadlift,5.0
single-leg-dumbbell-rdl,Single-leg dumbbell RDL,Hamstrings & posterior chain,"Hamstrings, glutes, balance",reps,3,8,,1,2,pm,dumbbell,single-leg-dumbbell-rdl,4.5
barbell-glute-bridge,Barbell glute bridge,Glutes,"Glutes, hamstrings",reps,3,12,,0,1,pm,barbell,barbell-glute-bridge,4.5
dumbbell-hip-thrust-on-bench,Dumbbell hip thrust (back on bench),Glutes,"Glutes, hamstrings",reps,3,12,,0,1,pm,dumbbell; box or bench,dumbbell-hip-thrust-on-bench,4.5
single-leg-hip-thrust-on-bench,Single-leg hip thrust (back on bench),Glutes,"Glutes, hamstrings",reps,3,10,,1,2,pm,box or bench,single-leg-hip-thrust-on-bench,4.5
dumbbell-floor-press,Dumbbell floor press,Push,"Chest, triceps",reps,3,10,,0,1,pm,dumbbell,dumbbell-floor-press,4.5
dumbbell-bench-press,Dumbbell bench press,Push,"Chest, shoulders, triceps",reps,3,10,,0,1,pm,dumbbell; box or bench,dumbbell-bench-press,4.5
incline-dumbbell-press,Incline dumbbell press,Push,"Upper chest, shoulders",reps,3,10,,0,2,pm,dumbbell; box or bench,incline-dumbbell-press,4.5
close-grip-bench-press,Close-grip barbell bench press,Push,"Triceps, chest",reps,3,8,,0,2,pm,barbell; box or bench,close-grip-bench-press,4.5
dumbbell-fly,Dumbbell fly,Push,"Chest, front shoulders",reps,3,12,,0,1,pm,dumbbell; box or bench,dumbbell-fly,4.0
dumbbell-overhead-triceps-extension,Dumbbell overhead triceps extension,Push,Triceps,reps,3,12,,0,1,pm,dumbbell,dumbbell-overhead-triceps-extension,4.0
dumbbell-skull-crusher,Dumbbell skull crusher,Push,Triceps,reps,3,12,,0,1,pm,dumbbell; box or bench,dumbbell-skull-crusher,4.0
barbell-push-press,Barbell push press,"Power, speed & conditioning","Shoulders, legs, power",reps,4,5,,0,2,pm,barbell,barbell-push-press,6.0
dumbbell-z-press,Seated dumbbell Z-press,Shoulders & scapula,"Shoulders, core",reps,3,10,,0,2,pm,dumbbell,dumbbell-z-press,4.5
landmine-press,Landmine press (barbell in a corner),Shoulders & scapula,"Shoulders, upper chest, serratus",reps,3,10,,1,1,pm,barbell,landmine-press,4.5
chest-supported-dumbbell-row,Chest-supported dumbbell row (incline bench),Pull,"Upper back, lats, rear shoulders",reps,3,12,,0,1,pm,dumbbell; box or bench,chest-supported-dumbbell-row,4.5
dumbbell-renegade-row,Dumbbell renegade row,Pull,"Upper back, core",reps,3,8,,1,2,pm,dumbbell,dumbbell-renegade-row,5.0
dumbbell-pullover,Dumbbell pullover,Pull,"Lats, chest, core",reps,3,12,,0,1,pm,dumbbell; box or bench,dumbbell-pullover,4.0
dumbbell-shrug,Dumbbell shrug,Upper back & posture,"Upper traps, neck",reps,3,15,,0,1,pm,dumbbell,dumbbell-shrug,3.5
dumbbell-biceps-curl,Dumbbell biceps curl,Pull,"Biceps, forearms",reps,3,12,,0,1,pm,dumbbell,dumbbell-biceps-curl,3.5
hammer-curl,Hammer curl,"Grip, wrists & forearms","Biceps, forearms, elbow tendons",reps,3,12,,0,1,pm,dumbbell,hammer-curl,3.5
barbell-curl,Barbell curl,Pull,"Biceps, forearms",reps,3,10,,0,1,pm,barbell,barbell-curl,3.5
dumbbell-side-bend,Dumbbell side bend,Core,"Obliques, quadratus lumborum",reps,3,12,,1,1,pm,dumbbell,dumbbell-side-bend,3.5
dumbbell-suitcase-carry,Dumbbell suitcase carry,Core,"Obliques, grip",time,3,,30,1,1,pm,dumbbell,dumbbell-suitcase-carry,5.0
landmine-rotation,Landmine rotation,Core,"Obliques, core, shoulders",reps,3,10,,0,2,pm,barbell,landmine-rotation,5.0
dumbbell-swing,Dumbbell swing,"Power, speed & conditioning","Glutes, hamstrings, power",reps,3,15,,0,1,pm,dumbbell,dumbbell-swing,7.0
dumbbell-thruster,Dumbbell thruster,"Power, speed & conditioning","Legs, shoulders, conditioning",reps,3,10,,0,2,pm,dumbbell,dumbbell-thruster,7.0
dumbbell-snatch,Single-arm dumbbell snatch,"Power, speed & conditioning","Full body, power",reps,3,6,,1,3,pm,dumbbell,dumbbell-snatch,7.0
barbell-hang-power-clean,Barbell hang power clean,"Power, speed & conditioning","Full body, power",reps,4,4,,0,3,pm,barbell,barbell-hang-power-clean,7.0
dumbbell-jump-squat,Light dumbbell jump squat,"Power, speed & conditioning","Quads, glutes, power",reps,3,6,,0,2,pm,dumbbell,dumbbell-jump-squat,7.0
heavy-rdl-isometric-hold,Barbell RDL isometric hold (mid-shin),Isometric holds,"Hamstrings, back, tendons",hold,3,,20,0,2,pm,barbell,heavy-rdl-isometric-hold,4.0
dumbbell-split-squat-hold,Weighted split-squat hold,Tendons,"Quads, patellar tendon",hold,3,,30,1,2,pm,dumbbell,dumbbell-split-squat-hold,4.0
barbell-calf-raise,Barbell calf raise,Tendons,"Calves, Achilles",reps,3,15,,0,1,pm,barbell,barbell-calf-raise,4.0
jefferson-curl,"Jefferson curl (light dumbbell, on bench)",Splits & flexibility,"Hamstrings, spine",reps,2,8,,0,2,am,dumbbell; box or bench,jefferson-curl,3.0
weighted-pancake-good-morning,Dumbbell pancake good morning,Splits & flexibility,"Adductors, hamstrings",reps,2,8,,0,2,am,dumbbell,weighted-pancake-good-morning,3.0
weighted-cossack-squat,Goblet Cossack squat,Adductors & inner thigh,"Adductors, quads, hips",reps,3,8,,1,2,pm,dumbbell,weighted-cossack-squat,4.5
bench-nordic-curl,Nordic curl (ankles hooked under bench),Hamstrings & posterior chain,"Hamstrings, knee tendons",reps,3,4,,0,3,pm,box or bench,bench-nordic-curl,5.0
shrimping-hip-escape,Shrimping (hip escape),Jiu-jitsu,"Hips, core, obliques",reps,3,10,,1,1,pm,none,shrimping-hip-escape,6
reverse-shrimp,Reverse shrimp,Jiu-jitsu,"Hips, core, glutes",reps,2,8,,1,1,pm,none,reverse-shrimp,6
bridge-and-roll-upa,Bridge and roll (upa),Jiu-jitsu,"Glutes, core, neck",reps,3,8,,1,1,pm,none,bridge-and-roll-upa,6
technical-stand-up,Technical stand-up,Jiu-jitsu,"Legs, core, shoulders",reps,3,6,,1,1,pm,none,technical-stand-up,6
sit-out,Sit-out (from all fours),Jiu-jitsu,"Core, hips, shoulders",reps,3,8,,1,1,pm,none,sit-out,6
granby-roll,Granby roll,Jiu-jitsu,"Neck, shoulders, core",reps,3,6,,1,2,pm,none,granby-roll,6
forward-shoulder-roll,Forward shoulder roll,Jiu-jitsu,"Shoulders, back, coordination",reps,2,6,,1,1,pm,none,forward-shoulder-roll,5
backward-shoulder-roll,Backward shoulder roll,Jiu-jitsu,"Shoulders, back, coordination",reps,2,6,,1,1,pm,none,backward-shoulder-roll,5
back-breakfall,Back breakfall,Jiu-jitsu,"Neck, core, arms",reps,2,8,,0,1,pm,none,back-breakfall,5
side-breakfall,Side breakfall,Jiu-jitsu,"Neck, core, arms",reps,2,6,,1,1,pm,none,side-breakfall,5
sprawl,Sprawl,Jiu-jitsu,"Hips, core, shoulders",reps,3,10,,0,1,pm,none,sprawl,8
guard-leg-circles,Guard leg circles (guard retention),Jiu-jitsu,"Hip flexors, core, adductors",time,3,,30,0,1,pm,none,guard-leg-circles,5
hip-heist,Hip heist (seated base switch),Jiu-jitsu,"Hips, core, shoulders",reps,3,8,,1,1,pm,none,hip-heist,6
crab-walk,Crab walk,Jiu-jitsu,"Triceps, glutes, shoulders",time,3,,30,0,1,pm,none,crab-walk,6
`;

/* ------------------------------------------------------------------
   16-WEEK PROGRAMME
   Four phases of four weeks. Each day has an AM session (mobility +
   splits) and a PM session (strength + isometric holds + tendons).
   A slot is [category, how many exercises, optional filter].
   ------------------------------------------------------------------ */
const PHASES = [
  { n: 1, name: 'Repair', weeks: [1, 4], maxLevel: 1, setsAdd: 0, repsMul: 1, holdMul: 1,
    goal: 'Fix weak links: neck, shoulders, glutes, thighs, back and hip mobility. Slow, controlled reps and lots of isometric holds.',
    extraPM: { 0: [['Neck', 1], ['Shoulders & scapula', 1]], 2: [['Glutes', 1]], 3: [['Upper back & posture', 1]], 4: [['Neck', 1]] } },
  { n: 2, name: 'Build', weeks: [5, 8], maxLevel: 2, setsAdd: 0, repsMul: 1.25, holdMul: 1.25,
    goal: 'Build muscle and work capacity. More reps, longer holds, first intermediate progressions.',
    extraPM: { 1: [['Pull', 1]], 3: [['Glutes', 1]] } },
  { n: 3, name: 'Strength + tendons', weeks: [9, 12], maxLevel: 3, setsAdd: 1, repsMul: 0.8, holdMul: 1.5,
    goal: 'Harder progressions with fewer reps, heavy isometrics and tendon loading every session.',
    extraPM: { 0: [['Tendons', 1]], 1: [['Isometric holds', 1]], 2: [['Tendons', 1]], 3: [['Tendons', 1]], 4: [['Isometric holds', 1]], 5: [['Tendons', 1]] } },
  { n: 4, name: 'Power + speed', weeks: [13, 16], maxLevel: 3, setsAdd: 0, repsMul: 0.8, holdMul: 1.25,
    goal: 'Turn strength into speed: plyometrics, fast reps, skill work and boxing conditioning.',
    extraPM: { 0: [['Power, speed & conditioning', 2]], 1: [['Power, speed & conditioning', 1]], 3: [['Power, speed & conditioning', 2]], 4: [['Power, speed & conditioning', 1]], 5: [['Boxing', 1]] } }
];

// Day of the programme week (0 = first day) -> what each session trains.
const WEEK = [
  { title: 'Lower body A', am: [['Hip mobility', 2], ['Splits & flexibility', 2, 'front'], ['Spine & nerve glides', 1]],
    pm: [['Glutes', 2], ['Quads & knees', 1], ['Hamstrings & posterior chain', 1], ['Isometric holds', 1], ['Tendons', 1]] },
  { title: 'Upper body A', am: [['Hip mobility', 2], ['Splits & flexibility', 2, 'middle'], ['Upper back & posture', 1]],
    pm: [['Push', 2], ['Pull', 2], ['Shoulders & scapula', 1], ['Neck', 1]] },
  { title: 'Core + tendons', am: [['Hip mobility', 2], ['Splits & flexibility', 2, 'front'], ['Spine & nerve glides', 1]],
    pm: [['Core', 3], ['Lower leg, ankles & feet', 1], ['Tendons', 1], ['Upper back & posture', 1]] },
  { title: 'Lower body B', am: [['Hip mobility', 2], ['Splits & flexibility', 2, 'middle'], ['Neck', 1]],
    pm: [['Adductors & inner thigh', 1], ['Glutes', 1], ['Quads & knees', 1], ['Hamstrings & posterior chain', 1], ['Isometric holds', 1], ['Lower leg, ankles & feet', 1]] },
  { title: 'Upper body B', am: [['Hip mobility', 2], ['Splits & flexibility', 2, 'front'], ['Upper back & posture', 1]],
    pm: [['Pull', 2], ['Push', 1], ['Shoulders & scapula', 1], ['Grip, wrists & forearms', 1], ['Skills', 1]] },
  { title: 'Skills + power', am: [['Hip mobility', 2], ['Splits & flexibility', 2, 'middle'], ['Spine & nerve glides', 1]],
    pm: [['Skills', 2], ['Power, speed & conditioning', 2], ['Core', 1], ['Isometric holds', 1]] },
  { title: 'Recovery', am: [['Spine & nerve glides', 2], ['Hip mobility', 2], ['Splits & flexibility', 1]], pm: [] }
];

// Words that mark a stretch as front-split or middle-split work.
const SPLIT_FOCUS = {
  front: ['half split', 'front split', 'couch', 'hamstring', 'pike', 'forward', 'quad', 'toe touch', 'ragdoll'],
  middle: ['middle split', 'frog', 'pancake', 'straddle', 'butterfly', 'horse stance', 'side split', 'walkouts']
};

// Tests that show you are ready for the next phase (best logged value must reach target).
const PHASE_TESTS = {
  1: [{ ex: 'glute-bridge-hold', hold: 60 }, { ex: 'wall-sit', hold: 60 }, { ex: 'side-plank', hold: 30 }, { ex: 'deep-squat-hold', hold: 60 }, { ex: 'chin-tucks', reps: 15 }],
  2: [{ ex: 'regular-push-up', reps: 15 }, { ex: 'australian-inverted-rows', reps: 12 }, { ex: 'split-squat-isometric-hold', hold: 45 }, { ex: 'hollow-body-hold', hold: 30 }, { ex: 'dead-hang', hold: 30 }],
  3: [{ ex: 'pull-up-negatives', reps: 5 }, { ex: 'wall-sit', hold: 120 }, { ex: 'single-leg-calf-raise', reps: 20 }, { ex: 'copenhagen-plank', hold: 30 }, { ex: 'nordic-negatives', reps: 5 }],
  4: []
};

/* ------------------------------------------------------------------
   GOALS: step-by-step progressions. A step is done when your best
   logged hold (seconds) or reps reaches its target, or when you tick it.
   You can add your own goals inside the app.
   ------------------------------------------------------------------ */
const GOALS = [
  { id: 'front-split', name: '180° front split', session: 'am', measure: 'Front split', steps: [
    { t: 'Half split hold, 60 s each side', ex: 'half-split-hold', hold: 60 },
    { t: 'Lunge to half split, 2 × 10 each side', ex: 'lunge-to-half-split', reps: 10 },
    { t: 'Couch stretch, 90 s each side', ex: 'couch-stretch', hold: 90 },
    { t: 'Lizard lunge, 60 s each side', ex: 'lizard-lunge', hold: 60 },
    { t: 'Front split on blocks, 60 s each side', ex: 'front-split-blocks', hold: 60 },
    { t: 'Front split within 10 cm of the floor', ex: 'front-split', depth: 10 },
    { t: 'Full front split, hips on the floor, 30 s', ex: 'front-split', depth: 0, hold: 30 }
  ] },
  { id: 'middle-split', name: '180° middle split', session: 'am', measure: 'Middle split', steps: [
    { t: 'Frog stretch, 90 s', ex: 'frog-stretch', hold: 90 },
    { t: 'Butterfly stretch, 60 s', ex: 'butterfly-stretch', hold: 60 },
    { t: 'Cossack squat, 3 × 8 each side', ex: 'cossack-squat', reps: 8 },
    { t: 'Horse stance hold, 60 s', ex: 'horse-stance-hold', hold: 60 },
    { t: 'Seated straddle reach, 90 s', ex: 'seated-straddle-reach-l-shape-straddle', hold: 90 },
    { t: 'Middle split on blocks, 60 s', ex: 'middle-split-blocks', hold: 60 },
    { t: 'Middle split within 10 cm of the floor', ex: 'middle-split', depth: 10 },
    { t: 'Full middle split, 30 s', ex: 'middle-split', depth: 0, hold: 30 }
  ] },
  { id: 'handstand', name: 'Handstand', session: 'pm', steps: [
    { t: 'Wall plank, 45 s', ex: 'wall-plank', hold: 45 },
    { t: 'Pike hold on box, 30 s', ex: 'pike-hold-on-box', hold: 30 },
    { t: 'Pike push-up, 3 × 8', ex: 'pike-push-up', reps: 8 },
    { t: 'Frog stand (crow), 30 s', ex: 'frog-stand', hold: 30 },
    { t: 'Chest-to-wall handstand, 60 s', ex: 'chest-to-wall-handstand', hold: 60 },
    { t: 'Wall handstand toe pulls, 3 × 6', ex: 'wall-handstand-toe-pulls', reps: 6 },
    { t: 'Kick up and balance, 5 s', ex: 'handstand-kick-ups', hold: 5 },
    { t: 'Freestanding handstand, 30 s', ex: 'handstand', hold: 30 }
  ] },
  { id: 'pull-ups', name: 'Pull-ups', session: 'pm', steps: [
    { t: 'Dead hang, 30 s', ex: 'dead-hang', hold: 30 },
    { t: 'Scapular pull-ups, 3 × 10', ex: 'scapular-pull-ups', reps: 10 },
    { t: 'Australian rows, 3 × 12', ex: 'australian-inverted-rows', reps: 12 },
    { t: 'Top-of-pull-up hold, 20 s', ex: 'top-of-pull-up-hold', hold: 20 },
    { t: 'Pull-up negatives, 3 × 5 (5 s down)', ex: 'pull-up-negatives', reps: 5 },
    { t: 'Band-assisted pull-ups, 3 × 8', ex: 'band-assisted-pull-ups', reps: 8 },
    { t: 'First strict pull-up', ex: 'pull-ups', reps: 1 },
    { t: '5 strict pull-ups', ex: 'pull-ups', reps: 5 },
    { t: '10 strict pull-ups', ex: 'pull-ups', reps: 10 }
  ] },
  { id: 'nordic', name: 'Nordic curl', session: 'pm', steps: [
    { t: 'Glute bridge hold, 60 s', ex: 'glute-bridge-hold', hold: 60 },
    { t: 'Single-leg RDL, 3 × 10 each side', ex: 'single-leg-rdl', reps: 10 },
    { t: 'Romanian deadlift, 3 × 10', ex: 'romanian-deadlift', reps: 10 },
    { t: 'Band-assisted Nordic negatives, 3 × 5', ex: 'nordic-negatives-band', reps: 5 },
    { t: 'Nordic negatives, 3 × 5', ex: 'nordic-negatives', reps: 5 },
    { t: 'First full Nordic curl', ex: 'nordic-curl', reps: 1 },
    { t: '5 full Nordic curls', ex: 'nordic-curl', reps: 5 }
  ] }
];

/* ------------------------------------------------------------------
   MARTIAL ARTS MODULES. Add a new object to add a module.
   ------------------------------------------------------------------ */
const MODULES = [
  { id: 'boxing', name: 'Boxing', status: 'Ready to start', tool: 'timer', cats: ['Boxing', 'Power, speed & conditioning'],
    about: 'Stand-up striking with the fists. Great for conditioning, coordination and shoulder endurance.',
    guidelines: [
      'Warm up 5 to 8 minutes: skipping or jumping jacks, arm circles, shadow boxing at half speed.',
      'Wrap your hands before any bag work and keep your wrist straight in line with the forearm.',
      'Start with 3 rounds of 2 minutes and 1 minute rest, then build to 6 rounds of 3 minutes.',
      'Learn the basic numbers: 1 jab, 2 cross, 3 lead hook, 4 rear hook, 5 lead uppercut, 6 rear uppercut.',
      'Hands back to your face after every punch, chin down, breathe out on each strike.',
      'Do it on a PM session or swap it for the Skills + power day, at most 3 times a week.'
    ] },
  { id: 'taekwondo', name: 'Taekwondo', status: 'Planned', cats: ['Splits & flexibility', 'Power, speed & conditioning'],
    about: 'Kicking art that rewards hip mobility and split flexibility, so your AM sessions feed straight into it.',
    guidelines: [
      'Keep up daily AM mobility; high kicks need active flexibility, not just passive stretch.',
      'Learn chambering first: knee up, then extend, then re-chamber before putting the foot down.',
      'Basic kicks to learn in order: front kick, roundhouse, side kick, back kick.',
      'Practise slow kicks with a 2 to 3 second hold at full extension before adding speed.',
      'Train barefoot on a non-slip surface and warm up the hips and ankles first.'
    ] },
  { id: 'jiu-jitsu', name: 'Jiu-jitsu', status: 'Ready to start', tool: 'timer', preset: 'bjj', cats: ['Jiu-jitsu', 'Core', 'Grip, wrists & forearms', 'Hip mobility', 'Neck'],
    about: 'Grappling art built on hips, grip and core. Start with the solo drills at home; your neck, hip and grip work prepares you for live rolling.',
    sessions: [
      { id: 'bjj-movement', name: 'Solo movement drills', desc: 'Core BJJ movements: escapes, stand-ups and bridges', hold: 40,
        ex: ['shrimping-hip-escape', 'reverse-shrimp', 'bridge-and-roll-upa', 'technical-stand-up', 'sit-out', 'hip-heist', 'sprawl', 'guard-leg-circles'] },
      { id: 'bjj-falls', name: 'Rolls & breakfalls', desc: 'Learn to fall and roll safely. Use a soft mat', hold: 40,
        ex: ['back-breakfall', 'side-breakfall', 'forward-shoulder-roll', 'backward-shoulder-roll', 'granby-roll'] },
      { id: 'bjj-conditioning', name: 'Grappling conditioning', desc: 'Crawls, sprawls and bridges for the gas tank', hold: 40,
        ex: ['bear-crawl', 'crab-walk', 'sprawl', 'shrimping-hip-escape', 'bridge-and-roll-upa', 'technical-stand-up', 'hollow-body-hold'] },
      { id: 'bjj-strength', name: 'Neck & grip strength', desc: 'Protect the neck and build a grip that holds', hold: 30,
        ex: ['chin-tucks', 'isometric-neck-holds', 'towel-hang-towel-pull-ups', 'isometric-strap-towel-pull', 'arm-wrestling-style-isometric-grip', 'dead-hang', 'glute-bridge-hold'] },
      { id: 'bjj-mobility', name: 'Grappler mobility', desc: 'Hips, spine and shoulders for guard work', hold: 40,
        ex: ['90-90-hip-switches', 'butterfly-stretch', 'frog-stretch', 'pigeon-pose', 'cat-cow', 'kneeling-thread-the-needle', 'supine-figure-4-stretch', 'childs-pose'] }
    ],
    guidelines: [
      'Train with a qualified coach and a partner; never practise chokes or joint locks alone or at full force.',
      'Tap early and often. Release immediately when your partner taps.',
      'Do rolls and breakfalls on a soft mat only. Tuck your chin and never land on your head or neck.',
      'Granby rolls load the neck: learn them slowly with your weight on the shoulders, and skip them if your neck hurts.',
      'Start each solo session with Grappler mobility or the auto warm-up; build to 2 or 3 solo sessions a week.',
      'Strengthen the neck (chin tucks, isometric holds) and grip before live rolling.',
      'Round timer presets: drilling 5 rounds of 3 minutes with 30 seconds rest; rolling 6 rounds of 5 minutes with 1 minute rest.',
      'Keep nails short, train in clean kit and wash after every session to avoid skin infections.'
    ] }
];

const EQUIPMENT = ['dumbbell', 'resistance band', 'pull-up bar', 'box or bench', 'foam roller', 'stick', 'yoga blocks', 'ball', 'towel', 'weight plate', 'dip bars', 'barbell', 'machine', 'heavy bag'];

/* ---------- QUICK ROUTINES ----------
   Short sessions outside the 16-week plan. hold = seconds for timed moves; rep moves use up to 10 reps.
   Add or edit freely: ids must exist in EXERCISES_CSV. */
const ROUTINES = [
  { id: 'wake-up', name: 'Wake up', desc: 'Get the joints moving after sleep', hold: 30,
    ex: ['cat-cow', 'arm-circles', 'standing-hip-cars-knee-circles', 'worlds-greatest-stretch', 'downward-dog', 'squat-to-stand', 'standing-forward-bend'] },
  { id: 'posture', name: 'Posture reset', desc: 'Open the chest, wake up the upper back', hold: 30,
    ex: ['chin-tucks', 'kneeling-thread-the-needle', 'prone-t-pose-stretch', 'superman-hold', 'sphinx-pose', 'kneeling-t-spine-open-book-rotation', 'puppy-pose'] },
  { id: 'desk', name: 'Desk neck and back', desc: 'After long hours at the computer', hold: 30,
    ex: ['chin-tucks', 'kneeling-neck-upper-trap-stretch', 'isometric-neck-holds', 'arm-circles', 'wrist-circles', 'cat-cow', 'childs-pose'] },
  { id: 'sleep', name: 'Before sleep', desc: 'Slow, calm stretches to wind down', hold: 45,
    ex: ['childs-pose', 'supine-knee-to-chest', 'supine-knee-drop-twist', 'supine-figure-4-stretch', 'butterfly-stretch', 'pigeon-pose'] },
  { id: 'hips', name: 'Hips', desc: 'Hip rotation and hip flexors', hold: 40,
    ex: ['90-90-hip-switches', 'frog-rocks', 'lizard-lunge', 'pigeon-pose', 'half-kneeling-hip-flexor-stretch', 'deep-squat-knee-taps-with-external', 'frog-stretch'] },
  { id: 'splits-express', name: 'Splits express', desc: 'Quick front and middle split practice', hold: 45,
    ex: ['low-lunge-with-hamstring-rock', 'lunge-to-half-split', 'half-split-hold', 'couch-stretch', 'butterfly-stretch', 'seated-straddle-reach-l-shape-straddle', 'frog-stretch'] },
  { id: 'back-hamstrings', name: 'Lower back and hamstrings', desc: 'Ease a stiff lower back', hold: 40,
    ex: ['cat-cow', 'flat-back-toe-touch', 'half-kneeling-hamstring-stretch', 'supine-hamstring-nerve-flossing', 'cobra-upward-dog', 'childs-pose'] },
];

/* ---------- WARM-UP AND COOL-DOWN ----------
   Added automatically to PM and merged sessions (switch off in Workout settings).
   The app picks `count` moves from each list, changing every day. */
const WARMUP = { count: 4, hold: 30, ex: ['jumping-jacks', 'arm-circles', 'cat-cow', 'standing-hip-cars-knee-circles', 'worlds-greatest-stretch', 'squat-to-stand', 'caterpillar-inchworm', 'wrist-circles', 'bear-to-plank-shoulder-circles'] };
const COOLDOWN = { count: 3, hold: 30, ex: ['childs-pose', 'supine-knee-drop-twist', 'supine-figure-4-stretch', 'standing-forward-bend', 'puppy-pose', 'cobra-upward-dog', 'butterfly-stretch'] };

/* Optional "Watch how" video for complex exercises. It plays INSIDE the app in a pop-up (YouTube or Facebook player).
   Format: 'exercise-id': ['video link', start second, end second]
   Start/end trim the clip to the part that shows this exercise; 0, 0 = play the whole video.
   More matches from the WhatsApp catalog are in tools/videos-all.txt. Add, change or delete lines freely. */
/* Animated loops made by us (e.g. Veo), shown in place of the two pictures on the exercise screen */
const LOOPS = {
  'goblet-squat': 'videos/goblet-squat.mp4',
  'dumbbell-snatch': 'videos/dumbbell-snatch.mp4',
};

const VIDEOS = {
  /* week-1 review 2026-12-18: links (full clip) */
  'dumbbell-hip-thrust-on-bench': ['https://www.youtube.com/shorts/tdSey_Enhd4', 0, 0],
  'half-kneeling-hamstring-stretch': ['https://www.facebook.com/reel/4145716612228048', 0, 0],
  'low-lunge-with-hamstring-rock': ['https://www.facebook.com/reel/1030736906419034', 0, 0],
  'sphinx-pose': ['https://www.youtube.com/watch?v=YyOoQ0qTZeo', 0, 0],
  'supine-figure-4-stretch': ['https://www.facebook.com/reel/2163098247888642', 0, 0],
  'wide-frog-low-frog-squat-with': ['https://www.facebook.com/reel/1693304252578227', 0, 0],
  'handstand': ['https://www.facebook.com/reel/2068959603737308', 64.5, 67.3],
  'frog-stand': ['https://www.facebook.com/reel/2068959603737308', 11.3, 14.8],
  'german-hang': ['https://www.facebook.com/reel/2068959603737308', 17.3, 22.3],
  'tuck-front-lever': ['https://www.facebook.com/reel/2068959603737308', 22.5, 24.9],
  'tuck-back-lever': ['https://www.facebook.com/reel/2068959603737308', 31.5, 35.6],
  'tuck-planche': ['https://www.facebook.com/reel/2068959603737308', 47.6, 50.8],
  'muscle-up': ['https://www.facebook.com/reel/2068959603737308', 61, 64.3],
  'pistol-squat': ['https://www.facebook.com/reel/2068959603737308', 28.2, 31.2],
  'reverse-nordic-curl': ['https://www.facebook.com/reel/2068959603737308', 51.2, 55.3],
  'single-leg-crow': ['https://www.youtube.com/shorts/lesqJ6zIvOw', 3, 8],
  'crow-to-tripod-headstand-press': ['https://www.youtube.com/shorts/lesqJ6zIvOw', 8, 0],
  'balance-hinge-to-crow-transition': ['https://www.facebook.com/reel/3951301961676683', 0, 0],
  '90-degree-hold-progression-levels-1': ['https://www.facebook.com/reel/1025815476645199', 0, 0],
  'parallette-l-sit': ['https://www.facebook.com/reel/878841405279001', 36, 40],
  'straight-bar-dips': ['https://www.facebook.com/reel/2279779186095713', 17, 22],
  'towel-hang-towel-pull-ups': ['https://www.facebook.com/reel/2780695388965907', 145, 181],
  'dragon-flag-negatives': ['https://www.youtube.com/shorts/IRlXnf16VJM', 20, 31],
  'archer-squat': ['https://www.facebook.com/reel/641684531732959', 43, 51],
  'cossack-squat': ['https://www.facebook.com/reel/940960155355633', 97, 109],
  'barbell-back-squat': ['https://www.youtube.com/shorts/tdSey_Enhd4', 6, 12],
  'barbell-hip-thrust': ['https://www.youtube.com/shorts/tdSey_Enhd4', 28, 33],
  'barbell-deadlift': ['https://www.youtube.com/shorts/qHOjn0OeLM0', 4, 15],
  'barbell-good-morning': ['https://www.youtube.com/shorts/qHOjn0OeLM0', 39, 45],
  'barbell-overhead-press': ['https://www.youtube.com/shorts/_TjTPun0pqs', 19, 25],
  'romanian-deadlift': ['https://www.youtube.com/shorts/_TjTPun0pqs', 25, 30],
  'barbell-bent-over-row': ['https://www.youtube.com/shorts/ZbNwOgbcY2k', 13, 17],
  '90-90-hip-switches': ['https://www.facebook.com/reel/1011215901359804', 0, 12],
  'sciatic-nerve-floss': ['https://www.facebook.com/reel/1457677416381138', 39, 57],
  'pancake-push-up-wide-stance-press': ['https://www.facebook.com/reel/392259173689676', 60, 66],
  'lunge-to-half-split': ['https://www.facebook.com/reel/940960155355633', 109, 124],
  'back-breakfall': ['https://www.youtube.com/watch?v=VzWrcsaoXCQ', 5, 0],
  'side-breakfall': ['https://www.youtube.com/watch?v=C67Koc_0cI0', 5, 0],
  'backward-shoulder-roll': ['https://www.youtube.com/watch?v=RqvNYwSAWrY', 5, 0],
  'forward-shoulder-roll': ['https://www.youtube.com/watch?v=VQhg9B9fd3U', 0, 9],
  'granby-roll': ['https://www.youtube.com/watch?v=jCLOBTQtRTI', 2, 13],
  'technical-stand-up': ['https://www.youtube.com/watch?v=YAFqZsIV9ns', 0, 23],
  'sit-out': ['https://www.youtube.com/watch?v=3QAXh2jO25A', 1, 0],
  'hip-heist': ['https://www.youtube.com/watch?v=M16fxjnyYiE', 4, 23],
  'shrimping-hip-escape': ['https://www.youtube.com/watch?v=o0efZ6eaWyo', 5, 0],
  /* week-1 exercises, links added 2026-12-18 */
  'prone-heel-clicks': ['https://www.facebook.com/reel/967188769132676', 0, 0],
  'goblet-squat': ['https://www.youtube.com/shorts/ZbNwOgbcY2k', 0, 0],
  'dumbbell-romanian-deadlift': ['https://www.youtube.com/shorts/66jBA9Y6rO4', 0, 0],
  'doorframe-isometric-press': ['https://www.facebook.com/reel/1486550606712915', 0, 0],
  'isometric-wrist-forearm-hold': ['https://www.facebook.com/reel/1890889228555985', 0, 0],
  'kneeling-neck-upper-trap-stretch': ['https://www.facebook.com/reel/27723824903886220', 0, 0],
  'prone-y-t-w-raises': ['https://www.facebook.com/reel/1726593318528538', 0, 0],
  'pigeon-pose': ['https://www.facebook.com/reel/1515641036615631', 0, 0],
  'crawling-hip-opener': ['https://www.facebook.com/reel/2050777878803773', 0, 0],
  'seated-straddle-reach-l-shape-straddle': ['https://www.facebook.com/reel/4145716612228048', 0, 0],
  'straddle-stand': ['https://www.facebook.com/reel/392259173689676', 0, 0],
  'short-foot-arch-hold-and-seated': ['https://www.youtube.com/watch?v=n01CTSYfowA', 0, 0],
  'kneeling-bodyweight-triceps-extension-on-low': ['https://www.facebook.com/reel/997742656551672', 0, 0],
  'elevated-feet-pike-shoulder-press': ['https://www.facebook.com/reel/1370656584537392', 0, 0],
  'dumbbell-row': ['https://www.youtube.com/shorts/_TjTPun0pqs', 0, 0],
  'barbell-curl': ['https://www.youtube.com/watch?v=oTkpQrzRVRo', 0, 0],
  'pike-scapular-shrugs': ['https://www.facebook.com/reel/1371937014968705', 0, 0],
  'deep-squat-knee-taps-with-external': ['https://www.facebook.com/reel/1010784864630425', 0, 0],
  'straight-leg-hip-hinge-in-tabletop': ['https://www.facebook.com/reel/1021903860351859', 0, 0],
  'couch-stretch': ['https://www.facebook.com/reel/1349690113300372', 0, 0],
  'standing-pike-fold': ['https://www.facebook.com/reel/4145716612228048', 0, 0],
  'hollow-body-hold': ['https://www.facebook.com/reel/2279779186095713', 0, 0],
  'bicycle-crunch': ['https://www.facebook.com/reel/1676676683818257', 0, 0],
  'wide-plank': ['https://www.facebook.com/reel/1420871753505817', 0, 0],
  'half-kneeling-wall-ankle-mobilisation': ['https://www.youtube.com/shorts/8B4t-TVOQEg', 0, 0],
  'dumbbell-shrug': ['https://www.youtube.com/watch?v=xiLT85G_GuU', 0, 0],
  'side-lying-leg-lift-with-weight': ['https://www.facebook.com/reel/1635507181422133', 0, 0],
  'tabletop-hip-hinge-stretch': ['https://www.facebook.com/reel/1021903860351859', 0, 0],
  'prone-frog-quad-stretch-with-knee': ['https://www.facebook.com/reel/1515641036615631', 0, 0],
  'frog-stretch': ['https://www.facebook.com/reel/1127234839785669', 0, 0],
  'isometric-neck-holds': ['https://www.youtube.com/watch?v=OXDTBMXXHVo', 0, 0],
  'side-lying-inner-thigh-lifts': ['https://www.youtube.com/shorts/y9XHtXoaDUg', 0, 0],
  'dumbbell-step-up': ['https://www.youtube.com/watch?v=9ZknEYboBOQ', 0, 0],
  'sumo-dumbbell-deadlift': ['https://www.facebook.com/reel/1127234839785669', 0, 0],
  'wall-sit': ['https://www.youtube.com/shorts/orcZ9jKtOnU', 0, 0],
  'toe-spreading-toe-yoga': ['https://www.facebook.com/reel/28193462487020110', 0, 0],
  'bench-supported-lateral-hip-opener': ['https://www.facebook.com/reel/948269401255926', 0, 0],
  'half-split-hold': ['https://www.youtube.com/watch?v=h_wtmUMu0MU', 0, 0],
  'half-kneeling-quad-rectus-femoris-stretch': ['https://www.facebook.com/reel/1380741246486456', 0, 0],
  'kneeling-thread-the-needle': ['https://www.facebook.com/reel/2503785260069763', 0, 0],
  'dumbbell-biceps-curl': ['https://www.facebook.com/reel/392259173689676', 0, 0],
  'slow-chest-to-floor-push-up': ['https://www.facebook.com/reel/1017191167383971', 0, 0],
  'prone-single-arm-sweep': ['https://www.facebook.com/reel/1726593318528538', 0, 0],
  'kneeling-wrist-rocks-forward-back': ['https://www.facebook.com/reel/1014351910934390', 0, 0],
  'pike-hold-on-box': ['https://www.youtube.com/watch?v=uO2ntHDqaYo', 0, 0],
  'prone-chin-tucks-with-head-lifts': ['https://www.facebook.com/reel/997526085931458', 0, 0],
  'standing-foot-on-chair-hip-opener': ['https://www.facebook.com/reel/1793093325397133', 0, 0],
  'tabletop-figure-4': ['https://www.facebook.com/reel/1538100451109011', 0, 0],
  'seated-pancake-isometric-holds': ['https://www.facebook.com/reel/1635507181422133', 0, 0],
  'side-press-ups': ['https://www.facebook.com/reel/1457677416381138', 0, 0],
  'bear-crawl': ['https://www.youtube.com/shorts/VorseTpg4Gk', 0, 0],
  'ghost-taps': ['https://www.facebook.com/reel/1900893717534430', 0, 0],
  'reverse-plank': ['https://www.facebook.com/reel/1420871753505817', 0, 0],
  'split-squat-isometric-hold': ['https://www.facebook.com/reel/1486550606712915', 0, 0],
  'supine-bridge-holding-ankles': ['https://www.youtube.com/watch?v=YyOoQ0qTZeo', 0, 0],
  'low-lunge-backbend': ['https://www.youtube.com/watch?v=YyOoQ0qTZeo', 0, 0],
  'lizard-lunge': ['https://www.youtube.com/watch?v=1l3T7DQZBt8', 0, 0],
  /* all other catalog matches, links added 2026-12-18 */
  '45-degree-back-extension': ['https://www.youtube.com/shorts/qHOjn0OeLM0', 0, 0],
  '90-90-hip-internal-rotation-lifts': ['https://www.facebook.com/reel/1850157929654142', 0, 0],
  '90-90-isometric-push-on-table': ['https://www.facebook.com/reel/1635507181422133', 0, 0],
  '90-90-leg-extension': ['https://www.facebook.com/reel/1850157929654142', 0, 0],
  '90-90-with-back-leg-lift': ['https://www.facebook.com/reel/1011215901359804', 0, 0],
  '90-90-with-forward-lean-to': ['https://www.facebook.com/reel/1171879201666607', 0, 0],
  'achilles-loading': ['https://www.facebook.com/reel/1890889228555985', 0, 0],
  'adductor-machine-cable-adduction': ['https://www.facebook.com/reel/1127234839785669', 0, 0],
  'adductor-rock-backs': ['https://www.facebook.com/reel/1948709809436311', 0, 0],
  'ankle-dorsiflexion-plantar-flexion-drill': ['https://www.facebook.com/reel/940960155355633', 0, 0],
  'archer-push-up': ['https://www.facebook.com/reel/641684531732959', 0, 0],
  'arm-circles': ['https://www.facebook.com/reel/641684531732959', 0, 0],
  'arm-wrestling-style-isometric-grip': ['https://www.facebook.com/reel/1890889228555985', 0, 0],
  'arnold-press': ['https://www.youtube.com/shorts/2l7GcTciDUE', 0, 0],
  'atg-split-squat': ['https://www.youtube.com/shorts/aVoLSBNU64k', 0, 0],
  'australian-inverted-rows': ['https://www.facebook.com/reel/2279779186095713', 0, 0],
  'back-of-hand-wrist-rocks-and': ['https://www.facebook.com/reel/1014351910934390', 0, 0],
  'ball-roll-forearm-nerve-glides': ['https://www.facebook.com/reel/1726516785061601', 0, 0],
  'banded-foot-inversion': ['https://www.facebook.com/reel/28193462487020110', 0, 0],
  'banded-lateral-monster-walk': ['https://www.facebook.com/reel/36758469030435498', 0, 0],
  'banded-squat-with-knee-abduction': ['https://www.facebook.com/reel/36758469030435498', 0, 0],
  'banded-terminal-knee-extension': ['https://www.facebook.com/reel/36758469030435498', 0, 0],
  'banded-wrist-extension-flexion-over-table': ['https://www.facebook.com/reel/1726516785061601', 0, 0],
  'bar-hang-overhead-stretch': ['https://www.facebook.com/reel/392259173689676', 0, 0],
  'bat-club-leverage-wrist-rotation': ['https://www.youtube.com/shorts/G8aoxLxMRic', 0, 0],
  'bear-crawl-to-crab-reach': ['https://www.facebook.com/reel/1435152151965936', 0, 0],
  'bear-hold': ['https://www.facebook.com/reel/1471579057629422', 0, 0],
  'bear-hug-walk': ['https://www.youtube.com/shorts/VorseTpg4Gk', 0, 0],
  'bear-plank-knee-to-elbow': ['https://www.facebook.com/reel/2334077920415563', 0, 0],
  'bear-to-plank-shoulder-circles': ['https://www.facebook.com/reel/1371937014968705', 0, 0],
  'bench-box-dips': ['https://www.facebook.com/reel/1361182025877556', 0, 0],
  'bench-press': ['https://www.youtube.com/shorts/_TjTPun0pqs', 0, 0],
  'bench-side-plank-with-top-leg': ['https://www.facebook.com/reel/2205471536526534', 0, 0],
  'bench-straight-leg-hip-flexor-lift': ['https://www.facebook.com/reel/948269401255926', 0, 0],
  'bench-supported-tabletop-adductor-stretch': ['https://www.facebook.com/reel/948269401255926', 0, 0],
  'bent-knee-forward-fold-ragdoll': ['https://www.facebook.com/reel/1109108991591579', 0, 0],
  'bent-over-rear-delt-fly': ['https://www.youtube.com/shorts/2l7GcTciDUE', 0, 0],
  'bow-pose': ['https://www.youtube.com/watch?v=YyOoQ0qTZeo', 0, 0],
  'bridge-wheel': ['https://www.facebook.com/reel/4542109912781728', 0, 0],
  'butterfly-stretch': ['https://www.facebook.com/reel/2163098247888642', 0, 0],
  'calf-raises-on-step': ['https://www.facebook.com/reel/1747376690280914', 0, 0],
  'cat-cow': ['https://www.facebook.com/reel/1030736906419034', 0, 0],
  'caterpillar-inchworm': ['https://www.facebook.com/reel/1900893717534430', 0, 0],
  'charged-squat-push-backs': ['https://www.facebook.com/reel/1902283617398353', 0, 0],
  'childs-pose': ['https://www.youtube.com/watch?v=YyOoQ0qTZeo', 0, 0],
  'childs-pose-arm-reach-shoulder-opener': ['https://www.facebook.com/reel/2503785260069763', 0, 0],
  'childs-pose-walkouts': ['https://www.facebook.com/reel/1010784864630425', 0, 0],
  'clap-push-up': ['https://www.facebook.com/reel/1017191167383971', 0, 0],
  'close-diamond-push-up': ['https://www.facebook.com/reel/1045513324629476', 0, 0],
  'cobra-upward-dog': ['https://www.youtube.com/watch?v=YyOoQ0qTZeo', 0, 0],
  'cobra-with-twists': ['https://www.facebook.com/reel/940960155355633', 0, 0],
  'copenhagen-plank': ['https://www.facebook.com/reel/1127234839785669', 0, 0],
  'crab-reach-tabletop-bridge-rotation': ['https://www.facebook.com/reel/2503785260069763', 0, 0],
  'crunch': ['https://www.youtube.com/shorts/477rojoLrJ4', 0, 0],
  'dead-bug': ['https://www.youtube.com/shorts/477rojoLrJ4', 0, 0],
  'dead-hang': ['https://www.youtube.com/shorts/aVoLSBNU64k', 0, 0],
  'dead-hang-leg-swings': ['https://www.facebook.com/reel/1349690113300372', 0, 0],
  'dead-stop-plank': ['https://www.youtube.com/shorts/orcZ9jKtOnU', 0, 0],
  'decline-push-up': ['https://www.facebook.com/reel/1361182025877556', 0, 0],
  'deep-squat-hold': ['https://www.facebook.com/reel/1349690113300372', 0, 0],
  'deep-squat-hop': ['https://www.facebook.com/reel/392259173689676', 0, 0],
  'deep-squat-to-cossack-shift': ['https://www.facebook.com/reel/4173865219572219', 0, 0],
  'deep-squat-with-hands-on-support': ['https://www.facebook.com/reel/1202524135111182', 0, 0],
  'dive-bomber-hindu-push-up': ['https://www.facebook.com/reel/2225816938155136', 0, 0],
  'downward-dog': ['https://www.facebook.com/reel/1030736906419034', 0, 0],
  'dumbbell-bench-press': ['https://www.youtube.com/shorts/YZnNk-ZKrlo', 0, 0],
  'dumbbell-front-press': ['https://www.youtube.com/shorts/2l7GcTciDUE', 0, 0],
  'dumbbell-lateral-lunge': ['https://www.youtube.com/shorts/66jBA9Y6rO4', 0, 0],
  'dumbbell-split-squat-hold': ['https://www.facebook.com/reel/1890889228555985', 0, 0],
  'dumbbell-standing-calf-raise': ['https://www.youtube.com/shorts/tdSey_Enhd4', 0, 0],
  'dynamic-frog-rocks': ['https://www.facebook.com/reel/1010784864630425', 0, 0],
  'explosive-hand-release-push-up': ['https://www.facebook.com/reel/1017191167383971', 0, 0],
  'extended-hip-external-rotation-lifts': ['https://www.facebook.com/reel/1850157929654142', 0, 0],
  'extension-lift-offs': ['https://www.facebook.com/reel/2504236540085073', 0, 0],
  'external-finger-lifts': ['https://www.facebook.com/reel/2504236540085073', 0, 0],
  'farmers-walk': ['https://www.youtube.com/shorts/CFr_19zp_Qg', 0, 0],
  'fast-push-up': ['https://www.facebook.com/reel/1017191167383971', 0, 0],
  'figure-4-rotations': ['https://www.facebook.com/reel/1948709809436311', 0, 0],
  'finger-curl-wrist-push-ups': ['https://www.facebook.com/reel/1311181067476995', 0, 0],
  'fingers-to-index-side-rocks': ['https://www.facebook.com/reel/1014351910934390', 0, 0],
  'fingertip-plank-holds': ['https://www.facebook.com/reel/2780695388965907', 0, 0],
  'fingertip-push-ups': ['https://www.facebook.com/reel/1045513324629476', 0, 0],
  'fire-hydrant-to-donkey-kick': ['https://www.facebook.com/reel/1693304252578227', 0, 0],
  'fist-punches-into-rice-sand-bucket': ['https://www.facebook.com/reel/2930565977305302', 0, 0],
  'flat-back-toe-touch': ['https://www.facebook.com/reel/4145716612228048', 0, 0],
  'floor-straddle-press-ups-toward-handstand': ['https://www.facebook.com/reel/1957512508233434', 0, 0],
  'forearm-plank': ['https://www.facebook.com/reel/975255338469218', 0, 0],
  'forearm-plank-hip-dips': ['https://www.facebook.com/reel/975255338469218', 0, 0],
  'forearm-plank-knee-tuck': ['https://www.facebook.com/reel/975255338469218', 0, 0],
  'frog-rocks': ['https://www.facebook.com/reel/1902283617398353', 0, 0],
  'front-foot-elevated-atg-lunge-with': ['https://www.facebook.com/reel/1850157929654142', 0, 0],
  'front-raise': ['https://www.youtube.com/shorts/2l7GcTciDUE', 0, 0],
  'front-switches': ['https://www.facebook.com/reel/1900893717534430', 0, 0],
  'glute-bridge': ['https://www.facebook.com/reel/1948651292516224', 0, 0],
  'glute-bridge-hold': ['https://www.facebook.com/reel/1948651292516224', 0, 0],
  'goblet-squat-hold': ['https://www.youtube.com/shorts/ZbNwOgbcY2k', 0, 0],
  'half-kneeling-adductor-weight-shift': ['https://www.facebook.com/reel/1948709809436311', 0, 0],
  'half-kneeling-ankle-dorsiflexion-push': ['https://www.facebook.com/reel/1902283617398353', 0, 0],
  'half-kneeling-hip-flexor-lunge-with': ['https://www.facebook.com/reel/28895955836772853', 0, 0],
  'half-kneeling-hip-flexor-stretch': ['https://www.facebook.com/reel/1619072719178804', 0, 0],
  'half-kneeling-to-side-lunge-shift': ['https://www.facebook.com/reel/1619072719178804', 0, 0],
  'hands-supported-knee-over-toe-lunge': ['https://www.facebook.com/reel/1202524135111182', 0, 0],
  'hanging-leg-raises': ['https://www.facebook.com/reel/2279779186095713', 0, 0],
  'heavy-bag-punches': ['https://www.facebook.com/reel/2930565977305302', 0, 0],
  'heavy-bag-straight-punch-technique': ['https://www.facebook.com/reel/945554234917014', 0, 0],
  'heavy-dumbbell-hold': ['https://www.youtube.com/shorts/RAZw60BY9JI', 0, 0],
  'hindu-squat': ['https://www.youtube.com/shorts/VorseTpg4Gk', 0, 0],
  'hip-thrust': ['https://www.youtube.com/shorts/tdSey_Enhd4', 0, 0],
  'hollow-body-leg-lowering': ['https://www.youtube.com/shorts/IRlXnf16VJM', 0, 0],
  'horse-stance-chest-down-isometric-push': ['https://www.facebook.com/reel/1538100451109011', 0, 0],
  'horse-stance-hold': ['https://www.youtube.com/shorts/LBwqn88IwKs', 0, 0],
  'incline-box-pseudo-planche-push-up': ['https://www.facebook.com/reel/1361182025877556', 0, 0],
  'isometric-rack-bar-press': ['https://www.facebook.com/reel/1890889228555985', 0, 0],
  'isometric-strap-towel-pull': ['https://www.facebook.com/reel/1486550606712915', 0, 0],
  'jumping-jacks': ['https://www.facebook.com/reel/641684531732959', 0, 0],
  'jumping-split-squats': ['https://www.facebook.com/reel/641684531732959', 0, 0],
  'kegel-contractions': ['https://www.facebook.com/reel/1338510428136178', 0, 0],
  'kettlebell-dumbbell-wrist-rotations': ['https://www.youtube.com/shorts/G8aoxLxMRic', 0, 0],
  'knee-over-toe-ankle-lunge-with': ['https://www.facebook.com/reel/28193462487020110', 0, 0],
  'kneeling-90-90-shift': ['https://www.facebook.com/reel/28895955836772853', 0, 0],
  'kneeling-bar-rollout': ['https://www.facebook.com/reel/997742656551672', 0, 0],
  'kneeling-foam-roller-thoracic-extension': ['https://www.facebook.com/reel/1272642115012823', 0, 0],
  'kneeling-forearm-to-fist-plank-walk': ['https://www.facebook.com/reel/1126793016340683', 0, 0],
  'kneeling-forearm-to-palm-walk-ups': ['https://www.facebook.com/reel/4269975693266106', 0, 0],
  'kneeling-forward-fold-with-hands-behind': ['https://www.youtube.com/shorts/BOoYU6keLL4', 0, 0],
  'kneeling-knuckle-wrist-rolls': ['https://www.facebook.com/reel/4269975693266106', 0, 0],
  'kneeling-lateral-hip-shift': ['https://www.facebook.com/reel/1619072719178804', 0, 0],
  'kneeling-overhead-reach-with-hip-extension': ['https://www.facebook.com/reel/1619072719178804', 0, 0],
  'kneeling-prayer-stretch-on-foam-roller': ['https://www.facebook.com/reel/1272642115012823', 0, 0],
  'kneeling-shin-foot-stretch': ['https://www.facebook.com/reel/1612637826629742', 0, 0],
  'kneeling-side-leg-raise': ['https://www.youtube.com/shorts/y9XHtXoaDUg', 0, 0],
  'kneeling-t-spine-open-book-rotation': ['https://www.facebook.com/reel/1030736906419034', 0, 0],
  'kneeling-to-squat-transition': ['https://www.facebook.com/reel/1011215901359804', 0, 0],
  'kneeling-toe-sit-toes-tucked-sit': ['https://www.facebook.com/reel/1202524135111182', 0, 0],
  'kneeling-wrist-forearm-flexor-stretch': ['https://www.facebook.com/reel/1045513324629476', 0, 0],
  'kneeling-wrist-support-in-4-hand': ['https://www.facebook.com/reel/1014351910934390', 0, 0],
  'knuckle-and-fist-conditioning': ['https://www.facebook.com/reel/945554234917014', 0, 0],
  'knuckle-press-holds-on-hard-floor': ['https://www.facebook.com/reel/2930565977305302', 0, 0],
  'knuckle-push-up-holds-pulses': ['https://www.facebook.com/reel/945554234917014', 0, 0],
  'knuckle-push-ups': ['https://www.facebook.com/reel/945554234917014', 0, 0],
  'lateral-raise': ['https://www.youtube.com/shorts/2l7GcTciDUE', 0, 0],
  'leg-kicks': ['https://www.facebook.com/reel/641684531732959', 0, 0],
  'leg-press': ['https://www.youtube.com/shorts/tdSey_Enhd4', 0, 0],
  'leg-raises-over-chair': ['https://www.facebook.com/reel/2457836824715490', 0, 0],
  'lizard-to-frog-transition': ['https://www.facebook.com/reel/1171879201666607', 0, 0],
  'low-lunge-with-hip-opener-hip': ['https://www.facebook.com/reel/1693304252578227', 0, 0],
  'low-squat-heel-raise': ['https://www.facebook.com/reel/1612637826629742', 0, 0],
  'lunges': ['https://www.facebook.com/reel/2279779186095713', 0, 0],
  'mid-range-low-push-up-hold': ['https://www.youtube.com/shorts/orcZ9jKtOnU', 0, 0],
  'mountain-climbers': ['https://www.youtube.com/shorts/T54ZPalgYgk', 0, 0],
  'overcoming-isometric-pulls': ['https://www.facebook.com/reel/1890889228555985', 0, 0],
  'overhead-isometric-bar-press': ['https://www.facebook.com/reel/1890889228555985', 0, 0],
  'overhead-stick-assisted-nerve-stretch': ['https://www.facebook.com/reel/1726516785061601', 0, 0],
  'palm-pulses': ['https://www.facebook.com/reel/2504236540085073', 0, 0],
  'pancake-good-morning': ['https://www.facebook.com/reel/1127234839785669', 0, 0],
  'parallel-bar-dips': ['https://www.facebook.com/reel/2279779186095713', 0, 0],
  'pause-goblet-squat': ['https://www.youtube.com/shorts/CFr_19zp_Qg', 0, 0],
  'pigeon-glute-glide': ['https://www.facebook.com/reel/2409082096169119', 0, 0],
  'pike-push-up': ['https://www.facebook.com/reel/1023851296973571', 0, 0],
  'pike-to-handstand': ['https://www.facebook.com/reel/3312256148964052', 0, 0],
  'piked-shoulder-taps': ['https://www.facebook.com/reel/3312256148964052', 0, 0],
  'pillow-supported-prone-lumbar-extension': ['https://www.facebook.com/reel/1457677416381138', 0, 0],
  'pistons': ['https://www.facebook.com/reel/1900893717534430', 0, 0],
  'planche-lean-push-up': ['https://www.facebook.com/reel/392259173689676', 0, 0],
  'plank-cross-body-knee-to-elbow': ['https://www.facebook.com/reel/975255338469218', 0, 0],
  'plank-cross-body-reaches': ['https://www.facebook.com/reel/1371937014968705', 0, 0],
  'plank-knee-slides': ['https://www.youtube.com/shorts/IRlXnf16VJM', 0, 0],
  'plank-press': ['https://www.youtube.com/shorts/X91zju-FI7A', 0, 0],
  'plank-reach': ['https://www.facebook.com/reel/1420871753505817', 0, 0],
  'plank-shoulder-taps': ['https://www.facebook.com/reel/1371937014968705', 0, 0],
  'plank-spiderman': ['https://www.facebook.com/reel/975255338469218', 0, 0],
  'plate-overhead-90-90': ['https://www.facebook.com/reel/1850157929654142', 0, 0],
  'plate-press-wrist-elbow-reset': ['https://www.facebook.com/reel/1726516785061601', 0, 0],
  'press-to-handstand': ['https://www.facebook.com/reel/1957512508233434', 0, 0],
  'prone-arm-sweep-with-book': ['https://www.facebook.com/reel/1370656584537392', 0, 0],
  'prone-chin-on-foam-roller-hold': ['https://www.facebook.com/reel/2949432265406495', 0, 0],
  'prone-hands-behind-back-ball-reach': ['https://www.facebook.com/reel/1370656584537392', 0, 0],
  'prone-hands-behind-head-thoracic-extension': ['https://www.facebook.com/reel/1726593318528538', 0, 0],
  'prone-press-up': ['https://www.facebook.com/reel/1726593318528538', 0, 0],
  'prone-reverse-snow-angels': ['https://www.facebook.com/reel/1726593318528538', 0, 0],
  'prone-scorpion-big-circles': ['https://www.facebook.com/reel/28895955836772853', 0, 0],
  'prone-t-raises': ['https://www.facebook.com/reel/1726593318528538', 0, 0],
  'prone-towel-pull-downs': ['https://www.facebook.com/reel/1272642115012823', 0, 0],
  'prone-upper-back-extension-hold': ['https://www.facebook.com/reel/997526085931458', 0, 0],
  'prone-y-raise-lower-trap-lift': ['https://www.facebook.com/reel/1756113152140854', 0, 0],
  'prone-y-w-raises': ['https://www.facebook.com/reel/1726593318528538', 0, 0],
  'pseudo-planche-lean': ['https://www.facebook.com/reel/641684531732959', 0, 0],
  'pseudo-planche-push-up': ['https://www.facebook.com/reel/392259173689676', 0, 0],
  'pseudo-push-up': ['https://www.facebook.com/reel/1023851296973571', 0, 0],
  'pull-ups': ['https://www.youtube.com/shorts/YZnNk-ZKrlo', 0, 0],
  'puppy-pose': ['https://www.youtube.com/watch?v=YyOoQ0qTZeo', 0, 0],
  'push-up-plus': ['https://www.facebook.com/reel/1371937014968705', 0, 0],
  'quadruped-fingertip-claw-lifts': ['https://www.facebook.com/reel/1311181067476995', 0, 0],
  'quadruped-fire-hydrant': ['https://www.facebook.com/reel/1693304252578227', 0, 0],
  'quadruped-fist-to-palm-rolls': ['https://www.facebook.com/reel/1311181067476995', 0, 0],
  'quadruped-leg-extension': ['https://www.facebook.com/reel/1693304252578227', 0, 0],
  'quadruped-rocking': ['https://www.facebook.com/reel/1471579057629422', 0, 0],
  'regular-push-up': ['https://www.facebook.com/reel/1023851296973571', 0, 0],
  'reverse-crunch': ['https://www.youtube.com/shorts/477rojoLrJ4', 0, 0],
  'reverse-lean-plank': ['https://www.facebook.com/reel/1420871753505817', 0, 0],
  'reverse-tabletop': ['https://www.facebook.com/reel/957480747182335', 0, 0],
  'rolling-back-to-pike-stretch': ['https://www.facebook.com/reel/392259173689676', 0, 0],
  'russian-twist': ['https://www.facebook.com/reel/1676676683818257', 0, 0],
  'seated-90-90-front-shin-hug': ['https://www.facebook.com/reel/1171879201666607', 0, 0],
  'seated-90-90-hip-rotation-with': ['https://www.facebook.com/reel/27723824903886220', 0, 0],
  'seated-banded-face-pull-band-pull': ['https://www.facebook.com/reel/997526085931458', 0, 0],
  'seated-banded-knee-extension': ['https://www.youtube.com/shorts/rHXq_5HLz-k', 0, 0],
  'seated-banded-knee-out-abduction': ['https://www.youtube.com/shorts/rHXq_5HLz-k', 0, 0],
  'seated-banded-sciatic-nerve-glide': ['https://www.facebook.com/reel/831327803174950', 0, 0],
  'seated-calf-ankle-self-mobilisation': ['https://www.facebook.com/reel/28193462487020110', 0, 0],
  'seated-cross-knee-turndown': ['https://www.facebook.com/reel/1850157929654142', 0, 0],
  'seated-cross-legged-side-lean': ['https://www.youtube.com/shorts/BOoYU6keLL4', 0, 0],
  'seated-dumbbell-reverse-wrist-curls': ['https://www.youtube.com/shorts/G8aoxLxMRic', 0, 0],
  'seated-dumbbell-tibialis-raise': ['https://www.youtube.com/shorts/hOkexz3wmpw', 0, 0],
  'seated-figure-4-on-chair': ['https://www.facebook.com/reel/1273369414566629', 0, 0],
  'seated-flutter-kicks': ['https://www.facebook.com/reel/2334077920415563', 0, 0],
  'seated-hip-flexor-lift-offs-hip': ['https://www.facebook.com/reel/967188769132676', 0, 0],
  'seated-in-and-out-crunches': ['https://www.facebook.com/reel/2457836824715490', 0, 0],
  'seated-internal-rotation-knee-to-knee': ['https://www.facebook.com/reel/1902283617398353', 0, 0],
  'seated-leg-lift-progression': ['https://www.facebook.com/reel/848099487856462', 0, 0],
  'seated-leg-raise-with-tuck': ['https://www.facebook.com/reel/1676676683818257', 0, 0],
  'seated-mermaid-pigeon-backbend': ['https://www.youtube.com/watch?v=YyOoQ0qTZeo', 0, 0],
  'seated-pancake-pancake-lean-backs': ['https://www.facebook.com/reel/1021903860351859', 0, 0],
  'seated-pike-compressions': ['https://www.facebook.com/reel/1957512508233434', 0, 0],
  'seated-scapula-depression': ['https://www.facebook.com/reel/878841405279001', 0, 0],
  'seated-scapula-depression-to-hip-lift': ['https://www.facebook.com/reel/878841405279001', 0, 0],
  'seated-single-leg-compression-lifts': ['https://www.facebook.com/reel/1957512508233434', 0, 0],
  'seated-slump-sciatic-nerve-glide': ['https://www.facebook.com/reel/831327803174950', 0, 0],
  'seated-stick-assisted-hip-rotation': ['https://www.facebook.com/reel/4173865219572219', 0, 0],
  'seated-stick-assisted-trunk-rotation': ['https://www.facebook.com/reel/831327803174950', 0, 0],
  'seated-straddle-isometric-holds': ['https://www.facebook.com/reel/1635507181422133', 0, 0],
  'seated-straight-leg-lifts-over-foam': ['https://www.facebook.com/reel/1435152151965936', 0, 0],
  'seated-tuck-crunch': ['https://www.facebook.com/reel/2334077920415563', 0, 0],
  'seated-windshield-wiper-knee-drops': ['https://www.facebook.com/reel/27723824903886220', 0, 0],
  'side-kick-through-crab-reach-flow': ['https://www.facebook.com/reel/4542109912781728', 0, 0],
  'side-lying-clamshell': ['https://www.facebook.com/reel/27723824903886220', 0, 0],
  'side-lying-hip-lift-and-turn': ['https://www.facebook.com/reel/2409082096169119', 0, 0],
  'side-lying-leg-raise-bent-knee': ['https://www.facebook.com/reel/27723824903886220', 0, 0],
  'side-plank': ['https://www.youtube.com/shorts/477rojoLrJ4', 0, 0],
  'side-plank-crunch-knee-tuck': ['https://www.facebook.com/reel/2334077920415563', 0, 0],
  'side-plank-with-reach-through': ['https://www.facebook.com/reel/1676676683818257', 0, 0],
  'side-to-side-hip-opener': ['https://www.facebook.com/reel/1021903860351859', 0, 0],
  'single-leg-balance-on-step': ['https://www.facebook.com/reel/1747376690280914', 0, 0],
  'single-leg-balance-with-band': ['https://www.facebook.com/reel/36758469030435498', 0, 0],
  'single-leg-bear-hold-with-leg': ['https://www.facebook.com/reel/1471579057629422', 0, 0],
  'single-leg-calf-raise': ['https://www.facebook.com/reel/1890889228555985', 0, 0],
  'single-leg-dumbbell-rdl': ['https://www.facebook.com/reel/641684531732959', 0, 0],
  'single-leg-glute-bridge': ['https://www.facebook.com/reel/967188769132676', 0, 0],
  'single-leg-heel-raise-with-ball': ['https://www.facebook.com/reel/28193462487020110', 0, 0],
  'single-leg-rdl': ['https://www.facebook.com/reel/641684531732959', 0, 0],
  'spanish-squat': ['https://www.facebook.com/reel/1890889228555985', 0, 0],
  'sphinx-push-up': ['https://www.facebook.com/reel/1023851296973571', 0, 0],
  'squat-rotations': ['https://www.facebook.com/reel/1948709809436311', 0, 0],
  'squat-to-stand': ['https://www.facebook.com/reel/1109108991591579', 0, 0],
  'squats': ['https://www.youtube.com/shorts/T54ZPalgYgk', 0, 0],
  'staff-stick-spinning-drills': ['https://www.facebook.com/reel/1419466263407339', 0, 0],
  'staggered-hand-push-up': ['https://www.facebook.com/reel/1017191167383971', 0, 0],
  'standing-backbend-reach': ['https://www.youtube.com/watch?v=YyOoQ0qTZeo', 0, 0],
  'standing-figure-4': ['https://www.facebook.com/reel/2409082096169119', 0, 0],
  'standing-forward-bend': ['https://www.facebook.com/reel/1109108991591579', 0, 0],
  'standing-hip-cars-knee-circles': ['https://www.facebook.com/reel/1769787580877366', 0, 0],
  'standing-hip-control-over-and-back': ['https://www.facebook.com/reel/1793093325397133', 0, 0],
  'standing-leg-on-bar-adductor-stretch': ['https://www.facebook.com/reel/1010784864630425', 0, 0],
  'standing-lunge-with-stick-isometric-push': ['https://www.facebook.com/reel/1635507181422133', 0, 0],
  'standing-radial-nerve-glide-with-head': ['https://www.facebook.com/reel/1726516785061601', 0, 0],
  'standing-rotational-twist-woodchop': ['https://www.youtube.com/shorts/477rojoLrJ4', 0, 0],
  'standing-scapular-retraction-w-squeeze': ['https://www.facebook.com/reel/1370656584537392', 0, 0],
  'standing-single-leg-balance-hip-circles': ['https://www.facebook.com/reel/28895955836772853', 0, 0],
  'standing-sofa-assisted-adductor-stretch': ['https://www.facebook.com/reel/4173865219572219', 0, 0],
  'stick-dowel-shoulder-dislocates': ['https://www.facebook.com/reel/1370656584537392', 0, 0],
  'straddle-compression-lifts': ['https://www.facebook.com/reel/878841405279001', 0, 0],
  'straddle-sit': ['https://www.facebook.com/reel/2068959603737308', 0, 0],
  'sumo-squat-with-prayer-pry': ['https://www.facebook.com/reel/1030736906419034', 0, 0],
  'sumo-wide-squat-isometric-hold': ['https://www.facebook.com/reel/1635507181422133', 0, 0],
  'superman-hold': ['https://www.youtube.com/shorts/orcZ9jKtOnU', 0, 0],
  'supine-bridge-with-feet-together': ['https://www.facebook.com/reel/957480747182335', 0, 0],
  'supine-hamstring-nerve-flossing': ['https://www.facebook.com/reel/4145716612228048', 0, 0],
  'supine-knee-drops': ['https://www.youtube.com/shorts/y9XHtXoaDUg', 0, 0],
  'supine-leg-scissors-open-close': ['https://www.youtube.com/shorts/y9XHtXoaDUg', 0, 0],
  'supine-lumbar-foam-roller-hold': ['https://www.facebook.com/reel/2949432265406495', 0, 0],
  'supine-single-leg-bridge-on-bench': ['https://www.facebook.com/reel/2431486450592338', 0, 0],
  'supine-starfish-rotation': ['https://www.facebook.com/reel/2563751117361657', 0, 0],
  'supine-thoracic-foam-roller-hold-arms': ['https://www.facebook.com/reel/2949432265406495', 0, 0],
  't-push-up': ['https://www.facebook.com/reel/2225816938155136', 0, 0],
  'tabletop-groin-rocks': ['https://www.facebook.com/reel/940960155355633', 0, 0],
  'tabletop-knee-lifts': ['https://www.facebook.com/reel/940960155355633', 0, 0],
  'tactical-frog': ['https://www.facebook.com/reel/1457677416381138', 0, 0],
  'tennis-ball-squeeze': ['https://www.facebook.com/reel/2780695388965907', 0, 0],
  'tibialis-raises': ['https://www.facebook.com/reel/1747376690280914', 0, 0],
  'tip-toe-calf-raise-hold': ['https://www.youtube.com/shorts/LBwqn88IwKs', 0, 0],
  'tip-toe-squat-hold': ['https://www.facebook.com/reel/1948651292516224', 0, 0],
  'toe-jumps': ['https://www.facebook.com/reel/641684531732959', 0, 0],
  'top-of-pull-up-hold': ['https://www.youtube.com/shorts/orcZ9jKtOnU', 0, 0],
  'towel-scrunches': ['https://www.facebook.com/reel/28193462487020110', 0, 0],
  'twisted-l-with-arm-reach': ['https://www.facebook.com/reel/1538100451109011', 0, 0],
  'underswitch-to-crab-with-leg-extension': ['https://www.facebook.com/reel/2303620570401999', 0, 0],
  'upright-row': ['https://www.youtube.com/shorts/2l7GcTciDUE', 0, 0],
  'walking-plank-plank-up-downs': ['https://www.facebook.com/reel/3312256148964052', 0, 0],
  'wall-angels': ['https://www.youtube.com/shorts/X91zju-FI7A', 0, 0],
  'wall-plank': ['https://www.facebook.com/reel/1420871753505817', 0, 0],
  'wall-slides-serratus-wall-press': ['https://www.facebook.com/reel/1756113152140854', 0, 0],
  'wall-supported-shoulder-external-rotation-stretch': ['https://www.facebook.com/reel/1370656584537392', 0, 0],
  'weight-plate-pinch-hold-and-flips': ['https://www.youtube.com/shorts/G8aoxLxMRic', 0, 0],
  'weight-plate-wrist-rotations': ['https://www.facebook.com/reel/1726516785061601', 0, 0],
  'weighted-cossack-squat': ['https://www.facebook.com/reel/940960155355633', 0, 0],
  'wide-leg-standing-forward-fold': ['https://www.facebook.com/reel/2503785260069763', 0, 0],
  'wide-push-up': ['https://www.facebook.com/reel/1361182025877556', 0, 0],
  'wide-stance-box-squat': ['https://www.facebook.com/reel/1127234839785669', 0, 0],
  'wide-stance-side-bend-with-overhead': ['https://www.facebook.com/reel/2503785260069763', 0, 0],
  'wide-stance-squat-hold-with-pelvic': ['https://www.facebook.com/reel/1338510428136178', 0, 0],
  'worlds-greatest-stretch': ['https://www.facebook.com/reel/1030736906419034', 0, 0],
  'wrist-circles': ['https://www.facebook.com/reel/641684531732959', 0, 0],
  'wrist-extensor-stretch': ['https://www.facebook.com/reel/1726516785061601', 0, 0],
  'wrist-push-up-progression': ['https://www.facebook.com/reel/1014351910934390', 0, 0],
  'wrist-push-ups': ['https://www.facebook.com/reel/2504236540085073', 0, 0],
  /* remaining exercises, YouTube links added 2026-12-18 */
  'dumbbell-around-the-world': ['https://www.youtube.com/watch?v=ViVe8H50X5Q', 0, 0],
  'seated-dumbbell-shoulder-press': ['https://www.youtube.com/watch?v=WKEl69bIGus', 0, 0],
  'prone-t-pose-stretch': ['https://www.youtube.com/watch?v=4b-vpPOMddc', 0, 0],
  'knee-push-ups': ['https://www.youtube.com/watch?v=KFxW5amBbsw', 0, 0],
  'handstand-push-up': ['https://www.youtube.com/watch?v=h5m_DahOz7E', 0, 0],
  'seated-wrist-curls': ['https://www.youtube.com/watch?v=yio7CGPjQ-8', 0, 0],
  'finger-coordination-drills': ['https://www.youtube.com/watch?v=QLrVEpqNQ98', 0, 0],
  'lying-leg-raises': ['https://www.youtube.com/watch?v=SuIxXbKnwx4', 0, 0],
  'leg-curl': ['https://www.youtube.com/watch?v=SbSNUXPRkc8', 0, 0],
  'slant-board-single-leg-step-down': ['https://www.youtube.com/watch?v=G9HzBkSF78w', 0, 0],
  'rear-foot-elevated-hip-flexor-lift': ['https://www.youtube.com/watch?v=UxNe-H6lzvE', 0, 0],
  'childs-pose-to-cobra': ['https://www.youtube.com/watch?v=oGEvMX1DlM0', 0, 0],
  'supine-knee-to-chest': ['https://www.youtube.com/watch?v=bUHjaXGDm_E', 0, 0],
  'prone-dumbbell-floor-pull': ['https://www.youtube.com/watch?v=CKu7afB8o0s', 0, 0],
  'short-foot-standing-arch-lift': ['https://www.youtube.com/watch?v=n01CTSYfowA', 0, 0],
  'supine-knee-drop-twist': ['https://www.youtube.com/watch?v=2SCXbr33pRw', 0, 0],
  'push-up-plank-hold': ['https://www.youtube.com/watch?v=84rmlPc8q9M', 0, 0],
  'l-sit-progression-single-leg-raise': ['https://www.youtube.com/watch?v=NnT-GIxd3O4', 0, 0],
  'v-sit-high-leg-raise-hold': ['https://www.youtube.com/watch?v=3tQuBuZLma4', 0, 0],
  'elbow-lever': ['https://www.youtube.com/watch?v=ur8bCYP0Kpo', 0, 0],
  'lateral-crawl-shuffles': ['https://www.youtube.com/watch?v=3M2jOohdP8A', 0, 0],
  'crab-beast-flow-with-kick-through': ['https://www.youtube.com/watch?v=xOmY4zm5em8', 0, 0],
  'standing-single-leg-balance-with-kick': ['https://www.youtube.com/watch?v=ZTIUYPLqWN0', 0, 0],
  'chin-tucks': ['https://www.youtube.com/watch?v=gIBoxQ6AlS0', 0, 0],
  'nordic-negatives-band': ['https://www.youtube.com/watch?v=pAi4UVpfZn0', 0, 0],
  'nordic-negatives': ['https://www.youtube.com/watch?v=RCEVP6Y8yI0', 0, 0],
  'nordic-curl': ['https://www.youtube.com/watch?v=NZ31eKoPeIo', 0, 0],
  'bench-nordic-curl': ['https://www.youtube.com/watch?v=xJiyXM5EW8c', 0, 0],
  'front-split-blocks': ['https://www.youtube.com/watch?v=LSol0FJdhiI', 0, 0],
  'front-split': ['https://www.youtube.com/watch?v=h0Yy3tfYQSA', 0, 0],
  'middle-split-blocks': ['https://www.youtube.com/watch?v=wWQoq9HjoQ0', 0, 0],
  'middle-split': ['https://www.youtube.com/watch?v=tLIZ4E_dP6U', 0, 0],
  'horse-stance-side-split-slides': ['https://www.youtube.com/watch?v=kXWtk3NLESk', 0, 0],
  'scapular-pull-ups': ['https://www.youtube.com/watch?v=-ZIpSoTRsuE', 0, 0],
  'pull-up-negatives': ['https://www.youtube.com/watch?v=R4XbkMXGXaI', 0, 0],
  'band-assisted-pull-ups': ['https://www.youtube.com/watch?v=4yE-XGDWJPg', 0, 0],
  'chest-to-wall-handstand': ['https://www.youtube.com/watch?v=fj6lKSg5bSM', 0, 0],
  'wall-handstand-toe-pulls': ['https://www.youtube.com/watch?v=q6Xcsw0O23I', 0, 0],
  'handstand-kick-ups': ['https://www.youtube.com/watch?v=1StYsPxa1lc', 0, 0],
  'glute-bridge-march': ['https://www.youtube.com/watch?v=V8zH6MpcxJA', 0, 0],
  'dumbbell-bulgarian-split-squat': ['https://www.youtube.com/watch?v=Ozv-OPuVw6A', 0, 0],
  'dumbbell-reverse-lunge': ['https://www.youtube.com/watch?v=DkMHHY5jazs', 0, 0],
  'barbell-front-squat': ['https://www.youtube.com/watch?v=k65TavNTuVM', 0, 0],
  'dumbbell-sumo-squat': ['https://www.youtube.com/watch?v=EdErFpqOP8Q', 0, 0],
  'barbell-glute-bridge': ['https://www.youtube.com/watch?v=Awh7KZWU5fY', 0, 0],
  'single-leg-hip-thrust-on-bench': ['https://www.youtube.com/watch?v=GoqoWSAiOsA', 0, 0],
  'dumbbell-floor-press': ['https://www.youtube.com/watch?v=6ASauxpSmbA', 0, 0],
  'incline-dumbbell-press': ['https://www.youtube.com/watch?v=sh5ZsRpEZCw', 0, 0],
  'close-grip-bench-press': ['https://www.youtube.com/watch?v=a2G3IdaTcPU', 0, 0],
  'dumbbell-fly': ['https://www.youtube.com/watch?v=eozdVDA78K0', 0, 0],
  'dumbbell-overhead-triceps-extension': ['https://www.youtube.com/watch?v=a9oPnZReIRE', 0, 0],
  'dumbbell-skull-crusher': ['https://www.youtube.com/watch?v=jO2Jl9eZpXk', 0, 0],
  'barbell-push-press': ['https://www.youtube.com/watch?v=HKx22sWywxc', 0, 0],
  'dumbbell-z-press': ['https://www.youtube.com/watch?v=BK2z6pRRbvQ', 0, 0],
  'landmine-press': ['https://www.youtube.com/watch?v=t9GuiNQo1O4', 0, 0],
  'chest-supported-dumbbell-row': ['https://www.youtube.com/watch?v=0-DXJiceG-0', 0, 0],
  'dumbbell-renegade-row': ['https://www.youtube.com/watch?v=BQncyoPrK_I', 0, 0],
  'dumbbell-pullover': ['https://www.youtube.com/watch?v=KMHZQBfMGS8', 0, 0],
  'hammer-curl': ['https://www.youtube.com/watch?v=CFBZ4jN1CMI', 0, 0],
  'dumbbell-side-bend': ['https://www.youtube.com/watch?v=RREtOVxW9Qo', 0, 0],
  'dumbbell-suitcase-carry': ['https://www.youtube.com/watch?v=OkE7zNxstwE', 0, 0],
  'landmine-rotation': ['https://www.youtube.com/watch?v=ZSkBWzDfB5U', 0, 0],
  'dumbbell-swing': ['https://www.youtube.com/watch?v=wqUKvSouuFI', 0, 0],
  'dumbbell-thruster': ['https://www.youtube.com/watch?v=LA885CMp1yw', 0, 0],
  'dumbbell-snatch': ['https://www.youtube.com/watch?v=O5Nw2ib8cDM', 0, 0],
  'barbell-hang-power-clean': ['https://www.youtube.com/watch?v=hZ5dWERAhzg', 0, 0],
  'dumbbell-jump-squat': ['https://www.youtube.com/watch?v=bK-sGEBJunY', 0, 0],
  'heavy-rdl-isometric-hold': ['https://www.youtube.com/watch?v=n4T1c3IUVmg', 0, 0],
  'barbell-calf-raise': ['https://www.youtube.com/watch?v=czMLq4MsPiE', 0, 0],
  'jefferson-curl': ['https://www.youtube.com/watch?v=BGQ-1Uptah8', 0, 0],
  'weighted-pancake-good-morning': ['https://www.youtube.com/watch?v=tCFs-XJdFYw', 0, 0],
  'reverse-shrimp': ['https://www.youtube.com/watch?v=TblVYQvC6_4', 0, 0],
  'bridge-and-roll-upa': ['https://www.youtube.com/watch?v=01Fe3N1vZMY', 0, 0],
  'sprawl': ['https://www.youtube.com/watch?v=NmqVOswRpW4', 0, 0],
  'guard-leg-circles': ['https://www.youtube.com/watch?v=BdpNm9AoRPg', 0, 0],
  'crab-walk': ['https://www.youtube.com/watch?v=VbxDvCXaJw8', 0, 0],
};

/* Comparison with published norms (check-in card "How you compare").
   Push-ups: ACSM-based norms (topendsports.com/testing/tests/push-up.htm), lower limits for
   Excellent, Good, Above average, Average, Below average; under the last = Needs work. Only age groups filled in are used.
   Hang, plank, wall sit: no reliable age norms exist, so these are general guides (marked as such in the app). */
const NORMS = {
  push: { m: { 50: [31, 25, 18, 13, 9], 60: [30, 24, 17, 11, 6] } },
  guides: {
    hang:  { lim: [120, 90, 60, 15], names: ['Advanced', 'Very good', 'Intermediate', 'Beginner', 'Getting started'], src: 'general hang-time guide' },
    plank: { lim: [120, 90, 60, 30], names: ['Excellent', 'Very good', 'Good', 'Fair', 'Needs work'], src: 'general guide (adult plank studies are mostly on young people)' },
    wall:  { lim: [90, 60, 30, 15], names: ['Excellent', 'Good', 'Average', 'Below average', 'Needs work'], src: 'general guide for the two-leg wall sit' }
  }
};
