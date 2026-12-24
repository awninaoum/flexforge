/* Pose descriptions used to build the Gemini picture prompts: id: [start, end] */
const POSES = {
"prone-chin-tucks-with-head-lifts": [
"lying face down on a mat, forehead resting on the floor, arms by her sides",
"lying face down, chin tucked in and head lifted a few centimetres off the floor, neck long and straight"
],
"prone-chin-on-foam-roller-hold": [
"lying face down with her chin resting on a foam roller, neck relaxed",
"lying face down, chin pressed gently down into the foam roller with a tucked chin, back of the neck long"
],
"kneeling-neck-upper-trap-stretch": [
"kneeling upright on a mat, back straight, hands resting on thighs, head straight",
"kneeling upright, one hand gently pulling her head sideways towards the shoulder, other arm reaching down, stretching the side of the neck"
],
"standing-radial-nerve-glide-with-head": [
"standing tall, one arm straight out to the side at shoulder height, palm facing back, head upright",
"same arm straight to the side with wrist bent so fingers point up, head tilted away from the arm"
],
"arm-circles": [
"standing tall, both arms straight out to the sides at shoulder height",
"standing tall, both arms raised high overhead in a wide circle, motion arcs drawn faintly around the hands"
],
"prone-y-t-w-raises": [
"lying face down, arms on the floor overhead in a Y shape, thumbs up",
"lying face down, arms lifted off the floor in a Y shape, chest slightly raised, shoulder blades squeezed"
],
"prone-y-w-raises": [
"lying face down, arms overhead in a Y shape on the floor",
"lying face down, elbows pulled down and back into a W shape, hands lifted off the floor, chest slightly lifted"
],
"prone-t-raises": [
"lying face down, arms straight out to the sides on the floor in a T, thumbs up",
"lying face down, straight arms lifted off the floor in a T, shoulder blades squeezed together"
],
"prone-reverse-snow-angels": [
"lying face down, arms by her sides, palms down, hands hovering above the floor",
"lying face down, straight arms swept wide overhead in a big arc, hovering above the floor"
],
"prone-y-raise-lower-trap-lift": [
"lying face down, arms resting overhead in a Y, thumbs up",
"lying face down, arms in a Y lifted high off the floor, shoulder blades drawn down and back"
],
"prone-towel-pull-downs": [
"lying face down, holding a towel taut overhead with both hands, arms straight",
"lying face down, towel pulled down behind her head, elbows bent into a W, chest lifted"
],
"prone-arm-sweep-with-book": [
"lying face down, one hand flat on a book overhead, arm straight",
"lying face down, sliding the book in a wide arc out to the side, arm straight"
],
"prone-single-arm-sweep": [
"lying face down, one arm stretched straight overhead, other arm by her side",
"lying face down, the overhead arm swept in a wide arc down to her hip like a swimming stroke"
],
"prone-hands-behind-back-ball-reach": [
"lying face down, holding a small ball in one hand at the lower back, elbow bent",
"lying face down, passing the ball behind her back up towards the shoulder blades, elbow bent high"
],
"stick-dowel-shoulder-dislocates": [
"standing tall, holding a long stick with a wide grip in front of her hips",
"standing tall, straight arms raised overhead with the stick, carrying it behind her head"
],
"wall-supported-shoulder-external-rotation-stretch": [
"standing side-on to a wall, forearm flat on the wall with elbow bent 90 degrees at shoulder height",
"same position, chest turned away from the wall, stretching the front of the shoulder"
],
"wall-slides-serratus-wall-press": [
"standing facing a wall, forearms on the wall at chest height, elbows bent",
"forearms slid up the wall overhead into a Y, pressing gently into the wall"
],
"standing-scapular-retraction-w-squeeze": [
"standing tall, arms out in front at chest height",
"standing tall, elbows pulled back and down into a W shape, shoulder blades squeezed together"
],
"seated-banded-face-pull-band-pull": [
"sitting tall on the floor, holding a resistance band anchored in front at face height, arms straight",
"sitting tall, band pulled towards her face, elbows high and wide, hands beside her ears"
],
"push-up-plus": [
"in a high plank on straight arms, chest sinking slightly between the shoulder blades",
"in a high plank, upper back pushed up high and rounded, shoulder blades spread apart, arms straight"
],
"pike-scapular-shrugs": [
"in a pike position, hips high, hands and feet on the floor, arms straight, head between arms, shoulders relaxed towards ears",
"in the same pike, shoulders pushed away from the floor, shoulder blades elevated towards the hips"
],
"plank-shoulder-taps": [
"in a high plank on straight arms, feet hip-width apart, body straight",
"in a high plank, one hand lifted to tap the opposite shoulder, hips level"
],
"piked-shoulder-taps": [
"in a pike position, hips high, hands and feet on the floor",
"in the pike, one hand lifted to tap the opposite shoulder"
],
"plank-cross-body-reaches": [
"in a high plank on straight arms",
"in a high plank, one arm reaching across under her body towards the opposite side"
],
"bear-to-plank-shoulder-circles": [
"in a bear position on hands and toes, knees hovering just above the floor",
"shifted forward into a high plank with shoulders over and slightly past the wrists"
],
"childs-pose-arm-reach-shoulder-opener": [
"kneeling on hands and knees on a mat",
"in child's pose, hips back on heels, arms stretched far forward, chest sinking towards the floor"
],
"kneeling-prayer-stretch-on-foam-roller": [
"kneeling, elbows resting on a foam roller in front, palms together",
"kneeling, hips pushed back, chest sinking down, elbows on the roller and palms together behind her head"
],
"seated-scapula-depression": [
"sitting on the floor with straight legs, hands flat beside hips, shoulders relaxed",
"same sitting position, arms straight, shoulders pushed down so her hips lift slightly off the floor"
],
"bar-hang-overhead-stretch": [
"standing under a pull-up bar, reaching up with both hands",
"hanging from the bar with straight arms, body relaxed, feet lightly touching the floor"
],
"dumbbell-front-press": [
"standing, holding one dumbbell with both hands at chest height, elbows bent",
"standing, dumbbell pressed straight out in front at chest height, arms extended"
],
"upright-row": [
"standing, holding two dumbbells in front of her thighs, arms straight",
"standing, dumbbells pulled up to chest height, elbows high and out to the sides"
],
"bent-over-rear-delt-fly": [
"hinged forward at the hips, back flat, dumbbells hanging below her chest",
"hinged forward, arms raised out to the sides to shoulder height, slight bend in elbows"
],
"arnold-press": [
"seated on a bench, dumbbells at shoulder height, palms facing her, elbows in front",
"seated, dumbbells pressed overhead, palms facing forward, arms straight"
],
"lateral-raise": [
"standing, dumbbells by her sides",
"standing, arms raised out to the sides to shoulder height holding dumbbells"
],
"dumbbell-around-the-world": [
"standing, holding one dumbbell with both hands at chest height",
"standing, dumbbell circled overhead behind her head, elbows bent"
],
"seated-dumbbell-shoulder-press": [
"seated on a bench, dumbbells at shoulder height, elbows bent",
"seated, dumbbells pressed straight overhead, arms extended"
],
"barbell-overhead-press": [
"standing, barbell resting on the front of her shoulders, hands just outside shoulders",
"standing, barbell pressed straight overhead, arms locked"
],
"front-raise": [
"standing, dumbbells in front of her thighs",
"standing, straight arms raised in front to shoulder height with dumbbells"
],
"wall-angels": [
"standing with back, head and arms flat against a wall, elbows bent 90 degrees in a W at shoulder height",
"same position, arms slid up the wall overhead into a Y, back still flat"
],
"kneeling-foam-roller-thoracic-extension": [
"kneeling, elbows resting on a foam roller in front, back rounded",
"kneeling, hips pushed back, chest sinking towards the floor, upper back arched, elbows on the roller"
],
"supine-thoracic-foam-roller-hold-arms": [
"sitting on the floor with a foam roller behind her mid-back, knees bent, arms crossed on chest",
"lying back over the foam roller, upper back arched over it, arms crossed on chest, hips on the floor"
],
"prone-hands-behind-head-thoracic-extension": [
"lying face down, hands behind her head, elbows wide, forehead down",
"lying face down, chest and elbows lifted off the floor, hands behind head"
],
"prone-upper-back-extension-hold": [
"lying face down, arms by her sides",
"lying face down, chest and arms lifted off the floor, holding, gaze down"
],
"kneeling-thread-the-needle": [
"on hands and knees, one arm reaching up to the ceiling, chest open",
"on hands and knees, the same arm threaded under her body, shoulder and cheek resting on the floor"
],
"kneeling-t-spine-open-book-rotation": [
"kneeling on all fours, one hand behind her head, elbow pointing down",
"on all fours, upper body rotated open, elbow pointing to the ceiling"
],
"seated-stick-assisted-trunk-rotation": [
"sitting cross-legged, a stick across her upper back held by both hands",
"sitting cross-legged, torso rotated to one side with the stick across her shoulders"
],
"short-foot-arch-hold-and-seated": [
"sitting on a chair, back straight, bare feet flat on the floor",
"sitting tall on the chair, arch of the foot lifted by pulling the ball of the foot towards the heel, toes relaxed"
],
"prone-t-pose-stretch": [
"lying face down, arms straight out to the sides in a T",
"lying face down, one arm still out, body rolled onto that side, top leg crossed behind, opening the chest"
],
"superman-hold": [
"lying face down, arms stretched overhead, legs straight",
"lying face down, arms, chest and legs all lifted off the floor, holding"
],
"regular-push-up": [
"in a high plank on straight arms, hands under shoulders, body straight",
"in the bottom of a push-up, chest just above the floor, elbows bent back at 45 degrees"
],
"wide-push-up": [
"in a high plank with hands placed wider than shoulders",
"at the bottom of a wide push-up, chest near the floor, elbows out to the sides"
],
"close-diamond-push-up": [
"in a high plank, hands together under her chest forming a diamond with thumbs and index fingers",
"at the bottom, chest touching her hands, elbows tucked close to the body"
],
"knee-push-ups": [
"in a push-up position on her knees, arms straight, body straight from knees to head",
"at the bottom of a knee push-up, chest near the floor"
],
"decline-push-up": [
"in a high plank with her feet on a box behind her, arms straight",
"at the bottom, chest near the floor, feet still on the box"
],
"incline-box-pseudo-planche-push-up": [
"hands on a box, fingers turned out, body in a plank leaning forward past the hands",
"at the bottom, chest down near the box, shoulders well ahead of the hands, elbows tucked"
],
"pseudo-planche-push-up": [
"in a high plank on the floor, hands by her waist, fingers turned out, shoulders leaning forward past hands",
"at the bottom, chest near the floor, shoulders far ahead of the hands, elbows tucked"
],
"planche-lean-push-up": [
"in a high plank, leaning shoulders far forward over the fingertips",
"at the bottom of the push-up, still leaning forward, elbows tucked tight"
],
"sphinx-push-up": [
"in a forearm plank, elbows under shoulders, body straight",
"pushed up from the forearms onto straight arms, still in a plank, hands where the elbows were"
],
"pseudo-push-up": [
"in a high plank, hands turned outward, arms straight",
"lowered halfway with elbows tucked, shoulders forward, body straight"
],
"t-push-up": [
"at the bottom of a push-up, chest near the floor",
"rotated into a side plank on one straight arm, top arm reaching to the ceiling, body forming a T"
],
"dive-bomber-hindu-push-up": [
"in a downward dog, hips high, arms and legs straight",
"in an upward dog, hips low, chest lifted forward through the arms, arms straight"
],
"archer-push-up": [
"in a high plank with hands placed very wide",
"lowered towards one hand, that elbow bent, the other arm straight out to the side"
],
"staggered-hand-push-up": [
"in a high plank, one hand forward and one hand back",
"at the bottom of the push-up with staggered hands, chest near floor"
],
"fast-push-up": [
"in a high plank, arms straight",
"at the bottom of a push-up, small motion lines suggesting speed"
],
"slow-chest-to-floor-push-up": [
"in a high plank, arms straight",
"lying flat with chest resting on the floor, hands beside chest, elbows bent"
],
"pike-push-up": [
"in a pike, hips high, hands on the floor, head between the arms",
"head lowered towards the floor between her hands, elbows bent, hips still high"
],
"elevated-feet-pike-shoulder-press": [
"feet on a box, hands on the floor, hips high in a pike so her torso is nearly vertical",
"head lowered close to the floor between her hands, elbows bent"
],
"handstand-push-up": [
"in a handstand against a wall, arms straight",
"head lowered close to the floor, elbows bent, still in a handstand against the wall"
],
"pancake-push-up-wide-stance-press": [
"standing with legs very wide, folded forward, hands on the floor, arms straight",
"elbows bent, chest lowered down between her wide legs"
],
"bench-box-dips": [
"sitting on the edge of a bench, hands beside hips, legs out, hips lifted off the bench, arms straight",
"hips lowered in front of the bench, elbows bent 90 degrees behind her"
],
"parallel-bar-dips": [
"supported on straight arms on parallel dip bars, feet off the floor",
"lowered between the bars, elbows bent 90 degrees, leaning slightly forward"
],
"straight-bar-dips": [
"supported on straight arms above a single bar, bar at her hips",
"lowered so the bar is at her chest, elbows bent, leaning forward"
],
"kneeling-bodyweight-triceps-extension-on-low": [
"kneeling, hands on a low bar in front, arms straight, body leaning forward",
"kneeling, elbows bent so her forehead lowers towards the bar, upper arms still"
],
"bench-press": [
"lying on a bench, dumbbells pressed straight up above her chest",
"lying on the bench, dumbbells lowered to chest height, elbows bent"
],
"pull-ups": [
"hanging from a pull-up bar with straight arms, overhand grip",
"chin pulled above the bar, elbows bent and pointing down"
],
"australian-inverted-rows": [
"hanging under a low bar, body straight, heels on the floor, arms straight",
"chest pulled up to the bar, body straight, elbows bent back"
],
"muscle-up": [
"hanging from the bar, arms straight",
"supported above the bar on straight arms, bar at her hips"
],
"dead-hang": [
"standing under a pull-up bar, reaching up",
"hanging from the bar with straight arms, feet off the floor, body relaxed"
],
"dead-hang-leg-swings": [
"hanging from the bar, legs straight down",
"hanging from the bar, both legs swung forward"
],
"towel-hang-towel-pull-ups": [
"hanging from two towels looped over a bar, arms straight",
"pulled up with chin near the hands gripping the towels"
],
"german-hang": [
"hanging from the bar with knees tucked to her chest",
"hanging upside down with legs passed through her arms, arms stretched behind her"
],
"isometric-strap-towel-pull": [
"standing on the middle of a towel, holding both ends, knees slightly bent",
"standing, pulling up hard on the towel with elbows bent, upper back tight"
],
"dumbbell-row": [
"one hand and knee on a bench, other hand holding a dumbbell hanging straight down",
"dumbbell pulled up to her hip, elbow bent high, back flat"
],
"barbell-bent-over-row": [
"hinged forward, back flat, barbell hanging below her shoulders",
"barbell pulled to her lower ribs, elbows bent back"
],
"prone-dumbbell-floor-pull": [
"lying face down, arms straight overhead holding dumbbells on the floor",
"lying face down, dumbbells pulled down beside her shoulders, elbows bent like a pull-up"
],
"wrist-circles": [
"standing, forearms in front, hands relaxed",
"standing, hands rotated in circles at the wrists, circular motion lines"
],
"wrist-push-ups": [
"kneeling on all fours with the backs of her hands on the floor, fingers pointing towards her knees",
"same position, leaning forward, pressing up through the backs of the hands"
],
"wrist-push-up-progression": [
"on all fours, palms flat on the floor",
"on all fours, rocking up onto the backs of her wrists"
],
"kneeling-wrist-support-in-4-hand": [
"kneeling, palms flat on the floor, fingers forward",
"kneeling, palms flat with fingers pointing back towards her knees, leaning back gently"
],
"kneeling-wrist-rocks-forward-back": [
"on all fours, palms flat, shoulders behind the wrists",
"on all fours, shoulders rocked forward past the wrists"
],
"fingers-to-index-side-rocks": [
"on all fours, palms flat, fingers turned out",
"on all fours, body rocked to one side over the hands"
],
"back-of-hand-wrist-rocks-and": [
"on all fours with backs of hands on the floor, fingers facing in",
"leaning weight gently forward onto the backs of the hands"
],
"palm-pulses": [
"on all fours, palms flat on the floor",
"on all fours, palms lifted slightly so only fingers touch, pulsing"
],
"external-finger-lifts": [
"on all fours, palms flat",
"on all fours, fingers lifted off the floor while palms stay down"
],
"extension-lift-offs": [
"on all fours with backs of hands down",
"on all fours, hands lifted just off the floor"
],
"quadruped-fingertip-claw-lifts": [
"on all fours, palms flat",
"on all fours, one hand lifted onto fingertips in a claw shape"
],
"quadruped-fist-to-palm-rolls": [
"on all fours on her fists",
"on all fours, rolled from fist onto open palm"
],
"kneeling-knuckle-wrist-rolls": [
"kneeling on her knuckles, wrists straight",
"kneeling, rolled forward over the knuckles, wrists bending"
],
"finger-curl-wrist-push-ups": [
"on all fours with fingers curled under",
"same position, pressing up and leaning forward over curled fingers"
],
"fingertip-push-ups": [
"in a high plank on her fingertips",
"at the bottom of a push-up on her fingertips"
],
"fingertip-plank-holds": [
"kneeling, hands on the floor",
"in a high plank balanced on her fingertips, holding"
],
"knuckle-push-ups": [
"in a high plank on her knuckles, wrists straight",
"at the bottom of a push-up on her knuckles"
],
"knuckle-push-up-holds-pulses": [
"in a high plank on her knuckles",
"lowered halfway on her knuckles, holding"
],
"knuckle-press-holds-on-hard-floor": [
"kneeling, fists on the floor",
"in a plank on her knuckles, holding with weight forward"
],
"kneeling-forearm-to-palm-walk-ups": [
"kneeling forearm plank",
"kneeling plank on straight arms after walking up onto her palms"
],
"kneeling-forearm-to-fist-plank-walk": [
"kneeling forearm plank",
"kneeling plank on her fists after walking up from the forearms"
],
"kneeling-wrist-forearm-flexor-stretch": [
"kneeling, palms flat on the floor with fingers pointing back towards her knees",
"kneeling, sitting hips back towards the heels, stretching the inner forearms"
],
"wrist-extensor-stretch": [
"standing at a table, backs of hands flat on the table, fingers pointing to her body",
"standing, leaning back gently, stretching the top of the forearms"
],
"seated-wrist-curls": [
"sitting, forearm on her thigh, dumbbell in hand, wrist bent down",
"sitting, wrist curled up lifting the dumbbell"
],
"banded-wrist-extension-flexion-over-table": [
"forearm resting on a table, hand over the edge, holding a band, wrist bent down",
"same position, wrist bent up against the band"
],
"weight-plate-wrist-rotations": [
"standing, holding a small weight plate at its edge, palm down",
"standing, wrist rotated so palm faces up"
],
"plate-press-wrist-elbow-reset": [
"standing, pressing a weight plate between both palms at chest height",
"standing, plate pressed out straight in front with both palms"
],
"ball-roll-forearm-nerve-glides": [
"kneeling at a low table, forearm on a ball, wrist relaxed",
"forearm rolled forward over the ball, wrist and fingers extended"
],
"overhead-stick-assisted-nerve-stretch": [
"standing, holding a stick overhead with both hands",
"standing, stick held overhead, bending sideways"
],
"tennis-ball-squeeze": [
"sitting, holding a tennis ball in one hand, hand open",
"sitting, squeezing the tennis ball hard"
],
"fist-punches-into-rice-sand-bucket": [
"standing over a bucket of rice, fist above it",
"fist pushed down into the rice in the bucket"
],
"staff-stick-spinning-drills": [
"standing, holding a stick vertically in one hand",
"standing, stick spinning in her hand, motion lines"
],
"finger-coordination-drills": [
"sitting, hands in front with fingers spread",
"sitting, touching thumb to pinky finger on each hand"
],
"farmers-walk": [
"standing tall holding a heavy dumbbell in each hand",
"walking forward mid-stride holding the dumbbells"
],
"bear-hug-walk": [
"standing, hugging a heavy bag or object to her chest",
"walking forward mid-stride, hugging the heavy object"
],
"seated-dumbbell-reverse-wrist-curls": [
"sitting, forearm on her thigh, palm down holding a dumbbell, wrist bent down",
"sitting, wrist lifted up, palm down"
],
"weight-plate-pinch-hold-and-flips": [
"standing, pinching a weight plate between fingers and thumb",
"standing, flipping the plate in her hand"
],
"kettlebell-dumbbell-wrist-rotations": [
"standing, holding a dumbbell vertically, elbow bent 90 degrees",
"standing, dumbbell rotated so it tilts sideways"
],
"bat-club-leverage-wrist-rotation": [
"standing, holding a club upright at its base, elbow bent",
"standing, club tilted forward slowly using wrist strength"
],
"heavy-dumbbell-hold": [
"standing, dumbbell on the floor beside her",
"standing tall holding a heavy dumbbell at her side, arm straight"
],
"forearm-plank": [
"kneeling on forearms on a mat",
"in a forearm plank, body straight from head to heels, holding"
],
"wide-plank": [
"kneeling, hands placed wide",
"in a high plank with hands and feet wider than usual, body straight"
],
"reverse-plank": [
"sitting with legs straight, hands behind hips",
"hips lifted, body straight from shoulders to heels, facing the ceiling, arms straight"
],
"wall-plank": [
"standing facing a wall, hands on the wall",
"leaning into the wall in a plank, body straight, feet back from the wall"
],
"plank-reach": [
"in a high plank, hands under shoulders",
"in a long-lever plank with hands placed further forward past her head"
],
"reverse-lean-plank": [
"sitting with knees bent, hands behind",
"leaning back in a reverse tabletop, hips lifted, body straight"
],
"walking-plank-plank-up-downs": [
"in a forearm plank",
"in a high plank on straight arms"
],
"forearm-plank-hip-dips": [
"in a forearm plank",
"in a forearm plank, hips rotated and dipped to one side"
],
"forearm-plank-knee-tuck": [
"in a forearm plank",
"in a forearm plank, one knee pulled in under her chest"
],
"plank-spiderman": [
"in a high plank",
"in a high plank, one knee pulled out to the side to touch the same elbow"
],
"plank-cross-body-knee-to-elbow": [
"in a high plank",
"in a high plank, one knee pulled across under the body towards the opposite elbow"
],
"bear-plank-knee-to-elbow": [
"in a bear position, knees hovering",
"in the bear position, one knee pulled towards the opposite elbow"
],
"bear-hold": [
"on hands and knees, knees on the floor",
"knees hovering just above the floor, back flat, holding"
],
"single-leg-bear-hold-with-leg": [
"in a bear hold, knees hovering",
"in the bear hold, one leg extended straight back"
],
"side-plank": [
"lying on her side propped on one forearm",
"in a side plank, hips lifted, body straight, top arm on the hip"
],
"side-plank-with-reach-through": [
"in a side plank, top arm reaching to the ceiling",
"in the side plank, top arm threaded under her body"
],
"side-plank-crunch-knee-tuck": [
"in a side plank on her forearm, top arm behind head",
"in the side plank, top knee and elbow pulled together"
],
"kneeling-bar-rollout": [
"kneeling, hands on a barbell or ab roller under her shoulders",
"rolled forward, arms extended overhead, body long, hips extended"
],
"hollow-body-hold": [
"lying on her back, knees bent",
"in a hollow body hold, shoulders and legs off the floor, arms overhead, lower back pressed down"
],
"dead-bug": [
"lying on her back, arms reaching up, knees bent 90 degrees above hips",
"one arm extended overhead and the opposite leg straightened out low"
],
"bicycle-crunch": [
"lying on her back, hands behind head, knees bent in the air",
"crunching, one elbow towards the opposite knee, other leg straight"
],
"russian-twist": [
"sitting with knees bent, leaning back, hands together in front",
"rotated to one side, hands touching the floor beside her hip"
],
"seated-leg-raise-with-tuck": [
"sitting, leaning back on hands, legs straight just off the floor",
"knees tucked into the chest, still balanced"
],
"seated-tuck-crunch": [
"sitting balanced on her bottom, leaning back, legs extended",
"crunching up, knees pulled to chest, arms around knees"
],
"seated-in-and-out-crunches": [
"sitting, leaning back on hands, legs extended",
"knees pulled in to the chest, torso leaning forward"
],
"seated-flutter-kicks": [
"sitting, leaning back on her hands, both legs straight just off the floor",
"same position, one leg raised higher and the other lower in a scissor kick"
],
"lying-leg-raises": [
"lying on her back, legs straight, heels just off the floor, hands under hips",
"lying on her back, straight legs raised to point at the ceiling"
],
"leg-raises-over-chair": [
"sitting on the floor beside a chair, legs straight on one side of it",
"legs lifted straight over the chair seat to the other side, leaning back on hands"
],
"reverse-crunch": [
"lying on her back, knees bent 90 degrees above her hips, arms by sides",
"hips curled off the floor, knees pulled towards her chest"
],
"hanging-leg-raises": [
"hanging from a pull-up bar, legs straight down",
"hanging, straight legs raised in front to hip height in an L shape"
],
"seated-leg-lift-progression": [
"sitting tall with legs straight, hands flat beside her knees",
"sitting tall, both straight legs lifted off the floor, hands pressing down"
],
"seated-pike-compressions": [
"sitting in a pike with straight legs, hands on the floor beside her knees",
"sitting in the pike, both heels lifted off the floor by squeezing the thighs to the chest"
],
"seated-single-leg-compression-lifts": [
"sitting tall, legs straight, hands beside one knee",
"sitting tall, one straight leg lifted off the floor"
],
"straddle-compression-lifts": [
"sitting in a wide straddle, hands on the floor between her legs",
"sitting in the straddle, both straight legs lifted off the floor"
],
"seated-scapula-depression-to-hip-lift": [
"sitting with legs straight, hands flat beside hips",
"arms straight, shoulders pushed down, hips lifted off the floor, legs still touching the floor"
],
"crunch": [
"lying on her back, knees bent, hands behind head",
"crunching up, shoulders lifted off the floor"
],
"mountain-climbers": [
"in a high plank",
"in a high plank, one knee driven towards her chest, running motion"
],
"standing-rotational-twist-woodchop": [
"standing, hands together holding a dumbbell up beside one shoulder",
"standing, rotated and swung down diagonally to the opposite hip"
],
"dragon-flag-negatives": [
"lying on a bench holding behind her head, body straight up vertical in the air on her shoulders",
"body lowered as one straight line, hovering just above the bench"
],
"plank-knee-slides": [
"in a high plank",
"in a high plank, one knee sliding forward along the floor towards the chest"
],
"hollow-body-leg-lowering": [
"lying on her back, legs straight up to the ceiling, lower back pressed down",
"legs lowered close to the floor, shoulders lifted, lower back still pressed down"
],
"dead-stop-plank": [
"lying face down, forearms on the floor",
"lifted into a forearm plank"
],
"plank-press": [
"in a forearm plank",
"in a high plank after pressing up onto her hands"
],
"kegel-contractions": [
"sitting on a chair, back straight, hands on thighs, relaxed",
"sitting on the chair, upright posture, a soft orange highlight over the pelvic floor area"
],
"wide-stance-squat-hold-with-pelvic": [
"standing with feet wide, toes out",
"in a deep wide sumo squat, hands in prayer at chest, elbows pushing the knees out"
],
"glute-bridge": [
"lying on her back, knees bent, feet flat",
"hips lifted into a bridge, straight line from shoulders to knees"
],
"single-leg-glute-bridge": [
"lying on her back, knees bent, one leg extended straight",
"hips lifted on one leg, other leg straight in line with the body"
],
"supine-bridge-with-feet-together": [
"lying on her back, knees bent, feet and knees together",
"hips lifted into a bridge with feet together"
],
"supine-single-leg-bridge-on-bench": [
"lying on her back, one heel on a bench, other knee hugged to the chest",
"hips lifted off the floor, pushing through the heel on the bench, other knee still hugged"
],
"side-lying-clamshell": [
"lying on her side, knees bent, feet together",
"top knee opened up like a clamshell, feet still together"
],
"side-lying-leg-raise-bent-knee": [
"lying on her side, legs stacked",
"top leg raised high"
],
"side-lying-leg-lift-with-weight": [
"lying on her side, small ankle weight on the top leg",
"top leg lifted up with the weight"
],
"side-lying-hip-lift-and-turn": [
"lying on her side propped on one elbow, knees bent",
"hips lifted off the floor in a short side plank, rotated slightly forward"
],
"prone-heel-clicks": [
"lying face down, legs apart and lifted slightly, heels apart",
"lying face down, legs lifted, heels clicked together"
],
"quadruped-fire-hydrant": [
"on all fours",
"on all fours, one bent knee lifted out to the side"
],
"fire-hydrant-to-donkey-kick": [
"on all fours, one bent knee lifted out to the side",
"on all fours, that leg kicked back and up, knee bent, sole to the ceiling"
],
"quadruped-leg-extension": [
"on all fours",
"on all fours, one leg extended straight back at hip height"
],
"pigeon-glute-glide": [
"in a pigeon pose, front leg bent across, back leg straight",
"leaning the hips back and sideways, sliding the front knee along the floor"
],
"hip-thrust": [
"seated on a hip-thrust machine, hips low, upper back on the pad",
"hips pushed up level with the knees and shoulders"
],
"barbell-hip-thrust": [
"upper back on a bench, barbell across her hips, hips low",
"hips thrust up level with knees, barbell lifted"
],
"squats": [
"standing, feet shoulder-width apart, arms in front",
"deep bodyweight squat, thighs below parallel, arms forward"
],
"lunges": [
"standing tall",
"in a forward lunge, both knees bent 90 degrees, back knee near the floor"
],
"jumping-split-squats": [
"in a split squat, front knee bent",
"in the air mid-jump, legs switching"
],
"archer-squat": [
"standing with very wide feet",
"squatting to one side over one leg, other leg straight, toes up"
],
"cossack-squat": [
"standing with a wide stance",
"squatting deep over one leg, other leg straight out to the side, toes up"
],
"pistol-squat": [
"standing on one leg, other leg straight in front",
"deep squat on one leg, other leg straight out in front, arms forward"
],
"single-leg-rdl": [
"standing on one leg",
"hinged forward on one leg, other leg extended straight back, body forming a T"
],
"wide-stance-box-squat": [
"standing in front of a box with a wide stance",
"sitting back onto the box, shins vertical, chest up"
],
"sumo-dumbbell-deadlift": [
"standing with a wide stance, holding one dumbbell hanging between her legs",
"squatting down, dumbbell near the floor between her feet, back flat"
],
"pancake-good-morning": [
"standing with very wide legs, light barbell on her upper back",
"hinged forward with flat back between wide legs"
],
"copenhagen-plank": [
"lying on her side, top foot on a bench",
"in a side plank supported by her forearm and the top leg on the bench, bottom leg lifted"
],
"bench-side-plank-with-top-leg": [
"side plank with her forearm on a bench",
"same side plank with the top leg lifted and rotated open"
],
"adductor-machine-cable-adduction": [
"seated in an adductor machine, legs wide",
"legs squeezed together"
],
"half-kneeling-adductor-weight-shift": [
"half-kneeling, one leg straight out to the side",
"hips shifted towards the straight leg, stretching the inner thigh"
],
"adductor-rock-backs": [
"on all fours, one leg straight out to the side",
"hips rocked back towards her heel, stretching the inner thigh"
],
"bench-supported-tabletop-adductor-stretch": [
"on all fours next to a bench, one leg extended sideways with foot on the bench",
"hips pushed back, stretching the inner thigh"
],
"standing-leg-on-bar-adductor-stretch": [
"standing side-on to a bar, one heel resting on the bar at hip height",
"leaning gently away from the raised leg, stretching the inner thigh"
],
"standing-sofa-assisted-adductor-stretch": [
"standing beside a sofa, one leg resting sideways on it",
"bending the standing knee, lowering into a side stretch"
],
"tabletop-groin-rocks": [
"on all fours with knees wide",
"hips rocked back towards the heels with knees wide"
],
"frog-stretch": [
"on all fours with knees wide",
"in frog stretch, knees wide, shins parallel, hips pushed back, forearms down"
],
"dynamic-frog-rocks": [
"in frog stretch on forearms, hips forward",
"hips rocked back towards the heels, knees wide"
],
"childs-pose-walkouts": [
"in child's pose with wide knees",
"hands walked out to one side, stretching"
],
"seated-pancake-pancake-lean-backs": [
"sitting in a wide straddle, upright",
"folded forward in a pancake, chest towards the floor, arms reaching forward"
],
"butterfly-stretch": [
"sitting with soles of the feet together, knees up",
"knees dropped towards the floor, leaning forward with a straight back"
],
"seated-straddle-reach-l-shape-straddle": [
"sitting in a wide straddle",
"reaching towards one foot over the leg"
],
"half-kneeling-quad-rectus-femoris-stretch": [
"half-kneeling, back knee on the floor",
"holding her back foot, pulling it towards the glute"
],
"couch-stretch": [
"kneeling with back shin up against a sofa or wall",
"upright torso, front foot forward, stretching the front of the back thigh"
],
"prone-frog-quad-stretch-with-knee": [
"lying face down, knees bent",
"one knee dropped out to the side in a frog shape, hips pressing down"
],
"flat-back-toe-touch": [
"standing tall",
"hinged forward with a flat back, reaching for her toes"
],
"supine-hamstring-nerve-flossing": [
"lying on her back holding one leg up with the knee bent",
"leg straightened to the ceiling, foot flexed"
],
"half-kneeling-hamstring-stretch": [
"half-kneeling, back knee down",
"front leg straight with toes up, hips shifted back, folded over the front leg"
],
"wide-leg-standing-forward-fold": [
"standing with legs wide",
"folded forward, hands on the floor between her legs"
],
"standing-pike-fold": [
"standing with feet together",
"folded forward with straight legs, chest to thighs"
],
"low-lunge-with-hamstring-rock": [
"in a low lunge, back knee down",
"hips shifted back, front leg straightened"
],
"lunge-to-half-split": [
"in a low lunge, back knee down",
"hips shifted back into a half split, front leg straight"
],
"barbell-back-squat": [
"standing with a barbell on her upper back",
"in a deep squat holding the barbell"
],
"pause-goblet-squat": [
"standing holding a dumbbell at her chest",
"in a deep goblet squat, pausing at the bottom"
],
"hindu-squat": [
"standing tall, arms forward",
"squatting on her toes, heels lifted, arms swinging back"
],
"leg-press": [
"seated in a leg press machine, knees bent",
"legs pressed out straight"
],
"leg-curl": [
"lying face down on a leg-curl machine, legs straight",
"heels curled towards her glutes"
],
"barbell-deadlift": [
"standing over a barbell on the floor, hinged down gripping it",
"standing tall holding the barbell at her hips"
],
"romanian-deadlift": [
"standing holding dumbbells at her thighs",
"hinged forward with flat back, dumbbells below the knees, slight knee bend"
],
"dumbbell-lateral-lunge": [
"standing holding a dumbbell at chest",
"stepping sideways into a lateral lunge, other leg straight"
],
"atg-split-squat": [
"in a split stance, upright",
"in a deep split squat, front knee far over the toes, back knee near the floor"
],
"reverse-nordic-curl": [
"kneeling upright, body straight from knees to head",
"leaning back as one straight line from the knees"
],
"kneeling-side-leg-raise": [
"kneeling on one knee, other leg out to the side",
"that side leg lifted to hip height"
],
"side-lying-inner-thigh-lifts": [
"lying on her side, top leg bent forward, bottom leg straight",
"bottom leg lifted off the floor"
],
"supine-leg-scissors-open-close": [
"lying on her back, legs straight up",
"legs opened wide"
],
"supine-knee-drops": [
"lying on her back, knees bent together",
"knees dropped open wide"
],
"banded-terminal-knee-extension": [
"standing with a band behind one knee, knee bent slightly",
"knee straightened against the band"
],
"wall-sit": [
"standing with her back against a wall",
"sitting against the wall, thighs parallel to the floor"
],
"spanish-squat": [
"standing with a band behind both knees anchored in front",
"sitting back into a squat with shins vertical"
],
"split-squat-isometric-hold": [
"standing in a split stance",
"holding a split squat, both knees 90 degrees"
],
"slant-board-single-leg-step-down": [
"standing on one leg on a slanted board",
"front knee bent, lowering slowly"
],
"single-leg-balance-with-band": [
"standing on one leg",
"balancing with a band pulling the knee sideways"
],
"banded-lateral-monster-walk": [
"standing in a half squat with a band around ankles",
"stepping sideways, band stretched"
],
"banded-squat-with-knee-abduction": [
"standing with a band above the knees",
"in a squat, knees pushed out against the band"
],
"deep-squat-with-hands-on-support": [
"standing holding a support in front",
"in a deep squat holding the support"
],
"kneeling-to-squat-transition": [
"kneeling upright",
"transitioned into a deep squat"
],
"hands-supported-knee-over-toe-lunge": [
"in a lunge, hands on a support",
"front knee pushed forward over the toes"
],
"tip-toe-squat-hold": [
"standing on her toes",
"in a deep squat balanced on her toes"
],
"seated-banded-knee-extension": [
"sitting on a chair, band around ankle, knee bent",
"leg straightened against the band"
],
"seated-banded-knee-out-abduction": [
"sitting on a chair, band above knees",
"knees pushed apart"
],
"calf-raises-on-step": [
"standing on a step with heels hanging down",
"raised high onto tiptoes"
],
"single-leg-calf-raise": [
"standing on one leg on a step",
"raised up on the toes of one leg"
],
"single-leg-heel-raise-with-ball": [
"standing with a ball between her heels",
"raised onto the toes squeezing the ball"
],
"low-squat-heel-raise": [
"in a low squat",
"in the low squat, heels lifted onto toes"
],
"tibialis-raises": [
"leaning back against a wall, heels forward",
"toes lifted up towards her shins"
],
"kneeling-shin-foot-stretch": [
"kneeling with the tops of her feet flat",
"sitting back on her heels, lifting her knees slightly"
],
"kneeling-toe-sit-toes-tucked-sit": [
"kneeling with toes tucked under",
"sitting back on her heels over tucked toes"
],
"half-kneeling-ankle-dorsiflexion-push": [
"half-kneeling, front foot flat",
"front knee pushed forward over the toes, heel down"
],
"knee-over-toe-ankle-lunge-with": [
"half-kneeling holding a dumbbell on the front knee",
"knee pushed forward over the toes with the dumbbell"
],
"ankle-dorsiflexion-plantar-flexion-drill": [
"sitting with legs straight, feet relaxed",
"toes pulled up towards her shins"
],
"short-foot-standing-arch-lift": [
"standing barefoot, feet flat",
"arch lifted, toes relaxed"
],
"banded-foot-inversion": [
"sitting with a band around one foot",
"foot turned inward against the band"
],
"towel-scrunches": [
"sitting with one foot on a flat towel",
"toes scrunching the towel towards her"
],
"toe-spreading-toe-yoga": [
"sitting barefoot, toes relaxed",
"toes spread wide apart"
],
"single-leg-balance-on-step": [
"standing on one leg on a step",
"balancing, arms out to the sides"
],
"seated-calf-ankle-self-mobilisation": [
"sitting, one ankle crossed over the other knee",
"massaging the calf with her hands"
],
"dumbbell-standing-calf-raise": [
"standing holding dumbbells",
"raised onto her toes holding the dumbbells"
],
"seated-dumbbell-tibialis-raise": [
"sitting with a dumbbell held between her feet",
"toes lifted, raising the dumbbell"
],
"half-kneeling-wall-ankle-mobilisation": [
"half-kneeling facing a wall, front foot near the wall",
"front knee pushed forward to touch the wall, heel down"
],
"90-90-hip-switches": [
"sitting in a 90/90 position, both knees bent 90 degrees to one side, hands behind",
"knees rotated to the other side into 90/90"
],
"90-90-with-back-leg-lift": [
"sitting in 90/90 position",
"back leg lifted off the floor"
],
"90-90-with-forward-lean-to": [
"sitting in 90/90 position, upright",
"leaning forward over the front shin"
],
"90-90-hip-internal-rotation-lifts": [
"sitting in 90/90",
"back foot lifted, rotating the hip"
],
"extended-hip-external-rotation-lifts": [
"sitting with one leg extended to the side",
"that leg lifted, rotating outward"
],
"90-90-leg-extension": [
"sitting in 90/90",
"front leg extended straight"
],
"plate-overhead-90-90": [
"sitting in 90/90 holding a weight plate overhead",
"rotated to the other side keeping the plate overhead"
],
"seated-90-90-hip-rotation-with": [
"sitting in 90/90",
"hips lifted while rotating"
],
"seated-90-90-front-shin-hug": [
"sitting in 90/90",
"hugging the front shin towards her chest"
],
"seated-windshield-wiper-knee-drops": [
"sitting with knees bent, feet wide",
"both knees dropped to one side"
],
"seated-internal-rotation-knee-to-knee": [
"sitting with feet wide, knees up",
"one knee dropped inward to touch the other"
],
"seated-cross-knee-turndown": [
"sitting with knees bent",
"one knee crossed over and pressed down"
],
"seated-hip-flexor-lift-offs-hip": [
"sitting with legs straight",
"one straight leg lifted off the floor"
],
"seated-straight-leg-lifts-over-foam": [
"sitting with a foam roller next to one leg",
"leg lifted over the roller"
],
"figure-4-rotations": [
"lying on her back, ankle crossed over the opposite knee",
"hips rotated, both knees moving"
],
"tabletop-figure-4": [
"on all fours, one ankle crossed behind the other knee",
"hips pushed back into the figure-4"
],
"tabletop-hip-hinge-stretch": [
"on all fours",
"hips pushed back, hinging"
],
"tabletop-knee-lifts": [
"on all fours",
"one knee lifted off the floor"
],
"side-to-side-hip-opener": [
"in a deep squat, hand on one knee",
"pushing that knee outward"
],
"straight-leg-hip-hinge-in-tabletop": [
"on all fours, one leg straight",
"hips hinged back over the straight leg"
],
"pigeon-pose": [
"on hands and knees",
"in pigeon pose, front shin across, back leg straight, chest upright"
],
"supine-figure-4-stretch": [
"lying on her back, ankle crossed over knee",
"pulling the thigh towards her chest"
],
"seated-figure-4-on-chair": [
"sitting on a chair, ankle crossed over knee",
"leaning forward with a straight back"
],
"standing-figure-4": [
"standing on one leg",
"ankle crossed over the knee, sitting back into a squat"
],
"standing-foot-on-chair-hip-opener": [
"standing with one foot on a chair",
"knee pushed outward, rotating the hip"
],
"standing-hip-control-over-and-back": [
"standing on one leg, knee raised in front",
"the raised knee moved out to the side"
],
"standing-hip-cars-knee-circles": [
"standing on one leg, knee raised in front",
"knee circled out to the side and back"
],
"standing-single-leg-balance-hip-circles": [
"standing on one leg",
"circling the raised leg in a wide arc"
],
"half-kneeling-hip-flexor-stretch": [
"half-kneeling, upright",
"hips shifted forward, back glute squeezed, arm reaching up"
],
"half-kneeling-hip-flexor-lunge-with": [
"half-kneeling, upright",
"in the lunge, torso rotated towards the front leg"
],
"rear-foot-elevated-hip-flexor-lift": [
"kneeling with the back foot on a bench",
"hips pushed forward, stretching the back hip flexor"
],
"kneeling-overhead-reach-with-hip-extension": [
"kneeling upright",
"hips pushed forward, arms reaching overhead"
],
"kneeling-lateral-hip-shift": [
"kneeling on all fours with knees wide",
"hips shifted to one side"
],
"half-kneeling-to-side-lunge-shift": [
"half-kneeling, upright",
"shifted into a side lunge, one leg straight to the side"
],
"bench-straight-leg-hip-flexor-lift": [
"sitting on a bench, one leg straight",
"straight leg lifted, toes up"
],
"bench-supported-lateral-hip-opener": [
"kneeling beside a bench, one leg resting sideways on it",
"hips shifted away from the bench, opening the hip"
],
"lizard-lunge": [
"in a low lunge, hands inside the front foot",
"elbows dropped to the floor inside the front foot"
],
"lizard-to-frog-transition": [
"in a lizard lunge, elbows down",
"transitioned into a frog stretch, both knees wide"
],
"low-lunge-with-hip-opener-hip": [
"in a low lunge, hands on the front knee",
"one arm reaching overhead, hips pushed forward"
],
"front-foot-elevated-atg-lunge-with": [
"in a lunge with the front foot on a low step",
"front knee pushed far forward, torso rotated towards the front leg"
],
"crawling-hip-opener": [
"on all fours",
"one knee driven out to the side and forward"
],
"frog-rocks": [
"in a frog stretch on forearms",
"hips rocked forward"
],
"tactical-frog": [
"in a deep squat, elbows inside the knees",
"forearms on the floor, hips lifted, knees wide"
],
"wide-frog-low-frog-squat-with": [
"in a deep wide squat, hands on the floor",
"one arm rotated up towards the ceiling"
],
"deep-squat-hold": [
"standing with feet shoulder-width",
"in a deep squat, heels down, elbows inside the knees, holding"
],
"deep-squat-knee-taps-with-external": [
"in a deep squat",
"one knee dropped outward towards the floor"
],
"deep-squat-to-cossack-shift": [
"in a deep squat",
"shifted into a cossack squat over one leg"
],
"squat-rotations": [
"in a deep squat",
"torso rotated, one arm reaching up"
],
"sumo-squat-with-prayer-pry": [
"standing with feet wide, toes out",
"in a deep sumo squat, hands in prayer, elbows pushing knees out"
],
"charged-squat-push-backs": [
"in a deep squat, hands on the floor in front",
"hips pushed back and up, legs straightening"
],
"horse-stance-chest-down-isometric-push": [
"in a wide horse stance",
"chest lowered forward, hands pushing the knees outward"
],
"twisted-l-with-arm-reach": [
"sitting with one leg bent in front and the other bent behind (shin box)",
"torso rotated, one arm reaching far back"
],
"seated-stick-assisted-hip-rotation": [
"sitting, holding a stick for support",
"hips rotated, using the stick"
],
"kneeling-90-90-shift": [
"kneeling in a 90/90 position",
"hips shifted up to kneeling on both knees"
],
"cat-cow": [
"on all fours, back arched down, chest forward (cow)",
"on all fours, back rounded up to the ceiling (cat)"
],
"childs-pose": [
"kneeling on all fours",
"in child's pose, hips on heels, arms stretched forward"
],
"childs-pose-to-cobra": [
"in child's pose",
"in cobra, hips on the floor, chest lifted, arms straight"
],
"cobra-upward-dog": [
"lying face down, hands under shoulders",
"chest lifted, arms straight, hips on the floor"
],
"cobra-with-twists": [
"in cobra position",
"looking over one shoulder, rotating"
],
"downward-dog": [
"on all fours",
"in downward dog, hips high, legs and arms straight"
],
"prone-press-up": [
"lying face down, hands under shoulders",
"chest pressed up, hips staying on the floor"
],
"side-press-ups": [
"lying face down with hips shifted to one side",
"chest pressed up with hips shifted"
],
"pillow-supported-prone-lumbar-extension": [
"lying face down over a pillow",
"propped on her elbows"
],
"supine-lumbar-foam-roller-hold": [
"lying on her back, knees bent",
"foam roller under her lower back, hips elevated"
],
"supine-knee-to-chest": [
"lying on her back, legs straight",
"both knees hugged to her chest"
],
"supine-knee-drop-twist": [
"lying on her back, knees bent",
"knees dropped to one side, arms out"
],
"supine-starfish-rotation": [
"lying on her back like a starfish",
"one leg crossed over the body, rotating"
],
"quadruped-rocking": [
"on all fours",
"hips rocked back towards the heels"
],
"crab-reach-tabletop-bridge-rotation": [
"in a reverse tabletop",
"one arm reaching overhead and across, hips high"
],
"reverse-tabletop": [
"sitting with knees bent, hands behind",
"hips lifted into a reverse tabletop"
],
"bridge-wheel": [
"lying on her back, hands beside ears, knees bent",
"pushed up into a full wheel bridge, arms and legs straight"
],
"standing-forward-bend": [
"standing tall",
"folded forward, head towards the shins"
],
"bent-knee-forward-fold-ragdoll": [
"standing tall",
"folded forward with knees bent, arms hanging"
],
"squat-to-stand": [
"in a deep squat holding her toes",
"legs straightened while holding her toes"
],
"rolling-back-to-pike-stretch": [
"sitting in a pike",
"rolled back with legs overhead"
],
"worlds-greatest-stretch": [
"in a deep lunge, hands on the floor",
"one arm reaching up to the ceiling, chest rotated"
],
"wide-stance-side-bend-with-overhead": [
"standing with feet wide",
"bending to one side, arm reaching overhead"
],
"seated-slump-sciatic-nerve-glide": [
"sitting on a chair, slumped, head down",
"one leg straightened, head lifted"
],
"seated-banded-sciatic-nerve-glide": [
"sitting, band around one foot",
"leg straightened with the band"
],
"sciatic-nerve-floss": [
"lying on her back holding one leg",
"leg straightened, foot flexed"
],
"prone-scorpion-big-circles": [
"lying face down, arms out in a T",
"one leg swung over the body towards the opposite hand"
],
"seated-pancake-isometric-holds": [
"sitting in a wide straddle",
"leaning forward, pressing the heels into the floor"
],
"straddle-stand": [
"standing with feet wide",
"folded forward, hands on the floor"
],
"standing-backbend-reach": [
"standing tall",
"arching back, arms reaching overhead"
],
"low-lunge-backbend": [
"in a low lunge",
"arms overhead, chest arching back"
],
"seated-mermaid-pigeon-backbend": [
"sitting in mermaid, legs bent to one side",
"arching back, one arm overhead"
],
"sphinx-pose": [
"lying face down",
"propped on her forearms, chest lifted"
],
"puppy-pose": [
"on all fours",
"hips high, chest dropped towards the floor, arms forward"
],
"supine-bridge-holding-ankles": [
"lying on her back, knees bent, hands holding her ankles",
"hips lifted high in a bridge, still holding the ankles"
],
"bow-pose": [
"lying face down, holding her ankles behind",
"chest and thighs lifted, back arched like a bow"
],
"seated-cross-legged-side-lean": [
"sitting cross-legged",
"leaning to one side, arm overhead"
],
"kneeling-forward-fold-with-hands-behind": [
"kneeling upright, hands behind head",
"folded forward over the knees"
],
"45-degree-back-extension": [
"lying on a 45-degree back extension bench, folded down",
"body raised into a straight line"
],
"barbell-good-morning": [
"standing with a barbell on her upper back",
"hinged forward with a flat back"
],
"doorframe-isometric-press": [
"standing in a doorframe, hands on the sides",
"pressing outward, holding"
],
"overcoming-isometric-pulls": [
"standing on a strap, holding the handles",
"pulling up hard, holding"
],
"isometric-rack-bar-press": [
"standing under a fixed bar in a rack, hands on it",
"pressing up hard against the bar, holding"
],
"overhead-isometric-bar-press": [
"standing, arms overhead under a fixed bar",
"pressing upward, holding"
],
"isometric-wrist-forearm-hold": [
"standing, forearm in front, hand open",
"wrist held against resistance from the other hand"
],
"arm-wrestling-style-isometric-grip": [
"sitting at a table, elbow on it",
"wrist and grip held against her other hand"
],
"achilles-loading": [
"standing on a step, heels raised high",
"heels lowered slowly below the step"
],
"push-up-plank-hold": [
"kneeling on the floor",
"holding a high plank on straight arms"
],
"sumo-wide-squat-isometric-hold": [
"standing with feet wide",
"holding a deep sumo squat, hands in prayer"
],
"goblet-squat-hold": [
"standing holding a dumbbell at her chest",
"holding a deep goblet squat"
],
"glute-bridge-hold": [
"lying on her back, knees bent",
"holding a high glute bridge"
],
"seated-straddle-isometric-holds": [
"sitting in a wide straddle",
"pressing the legs down into the floor, holding"
],
"90-90-isometric-push-on-table": [
"sitting in 90/90 at a table edge",
"pushing the front shin into the table"
],
"standing-lunge-with-stick-isometric-push": [
"in a lunge holding a stick",
"pushing the stick into the floor, holding"
],
"horse-stance-hold": [
"standing with feet wide",
"holding a deep horse stance, thighs parallel, fists at hips"
],
"mid-range-low-push-up-hold": [
"in a high plank",
"holding halfway down in a push-up"
],
"top-of-pull-up-hold": [
"hanging from a bar",
"holding her chin above the bar"
],
"tip-toe-calf-raise-hold": [
"standing tall",
"holding high on her tiptoes"
],
"l-sit-progression-single-leg-raise": [
"sitting with hands beside hips",
"supported on her hands, legs straight out in front in an L-sit"
],
"straddle-sit": [
"sitting in a straddle, hands between her legs",
"supported on her hands with legs lifted in a straddle"
],
"v-sit-high-leg-raise-hold": [
"sitting, leaning back on hands",
"legs lifted high into a V"
],
"parallette-l-sit": [
"sitting between two parallettes",
"supported on the parallettes in an L-sit"
],
"handstand": [
"standing, arms overhead",
"balancing in a straight handstand"
],
"pike-to-handstand": [
"in a pike position",
"pressed up into a handstand"
],
"press-to-handstand": [
"in a straddle fold, hands on the floor",
"pressed up into a handstand"
],
"floor-straddle-press-ups-toward-handstand": [
"in a straddle fold, hands on the floor",
"hips lifted, legs straddled"
],
"frog-stand": [
"in a deep squat, hands on the floor",
"balancing in a frog stand (crow), knees on elbows, feet off the floor"
],
"balance-hinge-to-crow-transition": [
"in a deep squat",
"transitioned into a crow pose"
],
"pseudo-planche-lean": [
"in a high plank",
"leaning far forward over the hands, holding"
],
"90-degree-hold-progression-levels-1": [
"kneeling, hands on the floor",
"in a bent-arm planche hold, elbows at 90 degrees"
],
"tuck-planche": [
"in a deep squat, hands on the floor",
"balancing on straight arms in a tuck planche"
],
"tuck-front-lever": [
"hanging from a bar",
"in a tuck front lever, back horizontal"
],
"tuck-back-lever": [
"hanging from a bar",
"in a tuck back lever, back horizontal facing the floor"
],
"elbow-lever": [
"kneeling, hands on the floor",
"balancing horizontally on her bent elbows"
],
"single-leg-crow": [
"in a deep squat",
"balancing in crow with one leg extended"
],
"crow-to-tripod-headstand-press": [
"in a crow pose",
"pressed into a tripod headstand"
],
"jumping-jacks": [
"standing, arms by her sides",
"in mid-jump, arms overhead, legs wide"
],
"toe-jumps": [
"standing on her toes",
"in mid-jump, light and fast"
],
"leg-kicks": [
"standing, hands in a guard",
"one leg kicked straight up"
],
"explosive-hand-release-push-up": [
"lying flat with hands lifted off the floor",
"exploding up to the top of a push-up"
],
"clap-push-up": [
"at the bottom of a push-up",
"in the air, clapping her hands"
],
"deep-squat-hop": [
"in a deep squat",
"hopping in the squat"
],
"pistons": [
"in a bear position",
"in the air, hands and feet rebounding"
],
"ghost-taps": [
"in a squat, hands in front",
"hands tapping fast on the floor"
],
"front-switches": [
"in a bear position",
"switched into a crab position"
],
"lateral-crawl-shuffles": [
"in a bear crawl",
"moving sideways"
],
"caterpillar-inchworm": [
"standing, folded forward",
"walked out into a high plank"
],
"bear-crawl-to-crab-reach": [
"in a bear crawl",
"in a crab position, one arm reaching"
],
"crab-beast-flow-with-kick-through": [
"in a beast position",
"one leg kicked through under the body"
],
"underswitch-to-crab-with-leg-extension": [
"in a beast position",
"in a crab position, one leg extended"
],
"side-kick-through-crab-reach-flow": [
"in a beast position",
"kicked through to the side, one arm reaching"
],
"standing-single-leg-balance-with-kick": [
"standing on one leg, knee raised",
"leg kicked out straight"
],
"heavy-bag-straight-punch-technique": [
"standing in a boxing stance, hands up",
"throwing a straight punch"
],
"heavy-bag-punches": [
"standing in a boxing stance in front of a heavy bag",
"punching the heavy bag"
],
"knuckle-and-fist-conditioning": [
"standing with fists ready",
"fist pressed against a padded surface"
],
"bear-crawl": [
"in a bear position",
"crawling forward, one hand and opposite foot moving"
],
"chin-tucks": [
"standing or sitting tall, head relaxed slightly forward",
"chin drawn straight back, making a double chin, head level"
],
"isometric-neck-holds": [
"sitting tall, one palm on her forehead",
"pressing her head into her palm, holding"
],
"goblet-squat": [
"standing tall holding a dumbbell vertically at her chest",
"in a deep goblet squat, thighs parallel or lower, dumbbell at chest"
],
"nordic-negatives-band": [
"kneeling upright, ankles anchored, a band around her chest anchored behind",
"lowering forward slowly as one straight line, band supporting her"
],
"nordic-negatives": [
"kneeling upright with ankles anchored",
"lowered forward to the floor as one straight line, hands catching"
],
"nordic-curl": [
"lowered forward, hands near the floor, ankles anchored",
"pulled back up to kneeling upright"
],
"half-split-hold": [
"in a low lunge",
"holding a half split, front leg straight, chest folded over it"
],
"front-split-blocks": [
"in a lunge with yoga blocks under her hands",
"sliding into a front split supported by blocks"
],
"front-split": [
"in a deep lunge",
"in a full front split, hips square, arms out to the sides"
],
"middle-split-blocks": [
"standing with feet wide",
"sliding into a middle split supported on yoga blocks"
],
"middle-split": [
"in a wide straddle",
"in a full middle split, legs straight to the sides"
],
"horse-stance-side-split-slides": [
"in a horse stance",
"sliding the feet wider into a side split"
],
"scapular-pull-ups": [
"hanging from a bar with relaxed shoulders",
"shoulders pulled down, body lifting slightly, arms straight"
],
"pull-up-negatives": [
"chin above the bar",
"lowering slowly with straight arms"
],
"band-assisted-pull-ups": [
"hanging with a band under her knees",
"pulled up with her chin above the bar"
],
"pike-hold-on-box": [
"hands on the floor, feet on a box",
"hips high in a pike, holding"
],
"chest-to-wall-handstand": [
"hands on the floor near a wall",
"in a handstand facing the wall"
],
"wall-handstand-toe-pulls": [
"in a chest-to-wall handstand",
"toes pulled away from the wall"
],
"handstand-kick-ups": [
"standing in a lunge, arms overhead",
"kicking up into a handstand"
],
"glute-bridge-march": [
"in a glute bridge",
"in the bridge, one knee lifted"
],
"dumbbell-bulgarian-split-squat": [
"standing tall in front of a bench, back foot resting on the bench behind her, a dumbbell in each hand",
"lowered into a deep split squat, front thigh parallel to the floor, back knee near the floor, dumbbells hanging by her sides"
],
"dumbbell-step-up": [
"standing in front of a bench with one foot on it, a dumbbell in each hand",
"standing tall on top of the bench on one leg, other knee lifted, dumbbells by her sides"
],
"dumbbell-reverse-lunge": [
"standing tall holding a dumbbell in each hand",
"stepped back into a reverse lunge, both knees bent 90 degrees, dumbbells by her sides"
],
"barbell-front-squat": [
"standing tall with a barbell resting on the front of her shoulders, elbows high",
"in a deep front squat, chest up, elbows high, barbell on her shoulders"
],
"dumbbell-sumo-squat": [
"standing with feet wide and toes out, holding one dumbbell vertically between her legs",
"in a deep sumo squat, dumbbell lowered between her feet, chest up"
],
"dumbbell-romanian-deadlift": [
"standing tall holding dumbbells in front of her thighs",
"hinged forward with a flat back, dumbbells just below the knees, slight knee bend"
],
"single-leg-dumbbell-rdl": [
"standing on one leg holding a dumbbell in the opposite hand",
"hinged forward on one leg, other leg extended straight back, dumbbell near the floor"
],
"barbell-glute-bridge": [
"lying on her back, knees bent, barbell resting across her hips",
"hips lifted into a bridge with the barbell across her hips"
],
"dumbbell-hip-thrust-on-bench": [
"upper back on the edge of a bench, hips low, a dumbbell resting on her hips",
"hips thrust up level with knees and shoulders, dumbbell on her hips"
],
"single-leg-hip-thrust-on-bench": [
"upper back on a bench, one foot on the floor, other leg lifted, hips low",
"hips thrust up on one leg, lifted leg in line"
],
"dumbbell-floor-press": [
"lying on the floor, knees bent, dumbbells pressed straight up above her chest",
"dumbbells lowered until her upper arms touch the floor, elbows at 45 degrees"
],
"dumbbell-bench-press": [
"lying on a flat bench, dumbbells pressed up above her chest",
"dumbbells lowered to the sides of her chest, elbows bent"
],
"incline-dumbbell-press": [
"lying on an inclined bench, dumbbells pressed above her upper chest",
"dumbbells lowered beside her upper chest"
],
"close-grip-bench-press": [
"lying on a bench, barbell pressed up with hands shoulder-width",
"barbell lowered to her lower chest, elbows tucked"
],
"dumbbell-fly": [
"lying on a bench, dumbbells together above her chest, arms slightly bent",
"arms opened wide to the sides, dumbbells at chest level, slight elbow bend"
],
"dumbbell-overhead-triceps-extension": [
"sitting tall, one dumbbell held overhead with both hands, arms straight",
"dumbbell lowered behind her head, elbows pointing up"
],
"dumbbell-skull-crusher": [
"lying on a bench, dumbbells held straight above her chest",
"elbows bent, dumbbells lowered beside her head, upper arms still"
],
"barbell-push-press": [
"standing with a barbell on the front of her shoulders, knees slightly bent in a dip",
"driving up, barbell pressed overhead with arms locked, legs straight"
],
"dumbbell-z-press": [
"sitting on the floor with legs straight, dumbbells at shoulder height",
"dumbbells pressed straight overhead, sitting tall"
],
"landmine-press": [
"standing in a split stance, holding the end of a barbell wedged in a corner at shoulder height",
"end of the barbell pressed up and forward, arm straight"
],
"chest-supported-dumbbell-row": [
"lying face down on an inclined bench, dumbbells hanging straight down",
"dumbbells rowed up to her ribs, elbows bent back, shoulder blades squeezed"
],
"dumbbell-renegade-row": [
"in a high plank holding dumbbells on the floor",
"in the plank, one dumbbell rowed up to her ribs, hips square"
],
"dumbbell-pullover": [
"lying across a bench, one dumbbell held with both hands above her chest",
"dumbbell lowered behind her head with nearly straight arms"
],
"dumbbell-shrug": [
"standing holding heavy dumbbells by her sides, shoulders relaxed",
"shoulders lifted straight up towards her ears"
],
"dumbbell-biceps-curl": [
"standing holding dumbbells by her sides, palms forward",
"dumbbells curled up to her shoulders, elbows by her sides"
],
"hammer-curl": [
"standing holding dumbbells by her sides, palms facing in",
"dumbbells curled up with palms facing in"
],
"barbell-curl": [
"standing holding a barbell at her thighs, palms forward",
"barbell curled up to her shoulders"
],
"dumbbell-side-bend": [
"standing tall holding a dumbbell in one hand",
"bending sideways towards the dumbbell, other hand behind her head"
],
"dumbbell-suitcase-carry": [
"standing tall holding one heavy dumbbell at her side",
"walking forward mid-stride, staying upright with the dumbbell on one side"
],
"landmine-rotation": [
"standing holding the end of a barbell wedged in a corner, arms straight overhead",
"barbell swung down in an arc beside one hip, torso rotated"
],
"dumbbell-swing": [
"hinged forward, one dumbbell held with both hands between her legs",
"hips snapped forward, standing tall, dumbbell swung to chest height"
],
"dumbbell-thruster": [
"in a deep squat with dumbbells at her shoulders",
"standing tall, dumbbells pressed overhead"
],
"dumbbell-snatch": [
"in a squat position, one dumbbell on the floor between her feet",
"standing tall, dumbbell punched straight overhead in one hand"
],
"barbell-hang-power-clean": [
"standing with a barbell hanging at mid-thigh, slight forward lean",
"barbell caught on the front of her shoulders in a quarter squat, elbows high"
],
"dumbbell-jump-squat": [
"in a half squat holding light dumbbells by her sides",
"in mid-air after a jump, dumbbells by her sides"
],
"heavy-rdl-isometric-hold": [
"standing tall holding a barbell at her thighs",
"hinged forward holding the barbell at mid-shin, flat back, holding"
],
"dumbbell-split-squat-hold": [
"standing in a split stance holding dumbbells",
"holding a split squat with both knees at 90 degrees, dumbbells by her sides"
],
"barbell-calf-raise": [
"standing tall with a barbell on her upper back, heels down",
"raised high onto her toes with the barbell"
],
"jefferson-curl": [
"standing tall on a bench holding a light dumbbell at her thighs",
"spine rolled down vertebra by vertebra, dumbbell lowered below the bench edge"
],
"weighted-pancake-good-morning": [
"standing with legs very wide, holding a dumbbell at her chest",
"hinged forward with a flat back between her wide legs"
],
"weighted-cossack-squat": [
"standing wide holding a dumbbell at her chest",
"deep squat over one leg, other leg straight to the side with toes up, dumbbell at chest"
],
"bench-nordic-curl": [
"kneeling upright on a pad with her ankles hooked under a bench",
"lowered forward slowly as one straight line, hands ready to catch"
],
"shrimping-hip-escape": [
"lying on her back, knees bent, feet flat, both hands framing in front of her as if pushing a partner away",
"turned onto her side, hips pushed far back away from her hands, bottom leg extended, top foot planted, body in a C shape"
],
"reverse-shrimp": [
"lying on her side in a C shape, hips back, knees bent",
"rolled back flat, pulling her body forward towards her feet with hips lifted, shoulders sliding along the mat"
],
"bridge-and-roll-upa": [
"lying on her back, knees bent, feet flat near her hips, one arm tucked to her side",
"hips bridged high and rolling over one shoulder, looking over that shoulder, opposite foot driving"
],
"technical-stand-up": [
"sitting on the floor, one hand posted behind her, one foot planted, other hand raised in front of her face",
"hips lifted, swinging the straight leg back under her, ending in a low lunge stance with the front hand up guarding"
],
"sit-out": [
"on hands and toes in a low all-fours position, knees just off the floor",
"one leg threaded through under her body, hips turned, sitting through with the top hand reaching up"
],
"granby-roll": [
"on her knees and one shoulder on the mat, head turned to the side, hips high",
"rolling across her shoulders (never on the head) with legs tucked, coming back to all fours facing the other way"
],
"forward-shoulder-roll": [
"in a low lunge with one arm curved in front, chin tucked to chest",
"rolling diagonally across her back from shoulder to opposite hip, legs tucked, ready to come up kneeling"
],
"backward-shoulder-roll": [
"squatting low with her chin tucked, arms forward",
"rolling back over one shoulder with legs tucked over, head turned to the side, coming up on one knee"
],
"back-breakfall": [
"squatting low with arms crossed in front of her chest, chin tucked",
"lying on her upper back with chin tucked, both arms slapping the mat at 45 degrees, legs raised"
],
"side-breakfall": [
"standing with one leg swinging across the other, arm across her body",
"landing on her side, chin tucked, bottom arm slapping the mat at 45 degrees, legs apart"
],
"sprawl": [
"standing in a low fighting stance, hands up",
"hips dropped to the floor, legs thrown straight back and wide, chest up, hands on the floor"
],
"guard-leg-circles": [
"lying on her back, knees pulled in, both feet in the air",
"legs circling outward in big circles, one leg further out, hips lifted slightly off the mat; faint motion arcs drawn around the feet"
],
"hip-heist": [
"sitting with one hand posted behind, one foot planted and the other leg straight",
"hips lifted and the straight leg swept back under her body, landing on one knee in a kneeling base"
],
"crab-walk": [
"in a reverse tabletop, hands behind her and feet flat, hips lifted",
"moving forward, one hand and the opposite foot lifted mid-step, hips still high"
],
"eight-count-bodybuilder-burpee": [
"standing tall, feet hip-width apart, arms by her sides",
"lowered to the floor at the bottom of a push-up in the middle of the 8 counts: squat with hands down, jump the feet back to a plank, chest to the floor, push up, jump the feet wide, jump them together, jump the feet to the hands, stand up"
],
"90-degree-bar-hang": [
"standing on a box under a pull-up bar, both hands on the bar with an overhand grip, elbows bent to 90 degrees",
"hanging from the pull-up bar with her feet off the box and elbows held at 90 degrees, shoulders pulled down and back, body still, trying to pull higher without moving"
],
"chest-to-wall-underbalance-shift": [
"in a chest-to-wall handstand with her hands about two feet from the wall, body straight in a slight hollow, toes resting on the wall",
"in the same handstand with her shoulders and hips shifted slowly forward over her fingers until her toes go light and leave the wall, then she shifts back until the toes touch the wall again"
],
"prayer-press": [
"standing tall with her palms together in front of her chest, elbows out to the sides, shoulders down",
"standing tall and pressing her palms together as hard as she can in front of her chest, elbows out, chest and arms tense, breathing slowly without holding her breath"
],
"sanchin-stance-hold": [
"standing with feet shoulder-width apart, one foot half a step ahead, toes turned slightly in, knees slightly bent and pressed outward",
"in sanchin stance with her feet gripping the floor, fists at chest height with elbows tucked in, shoulders down and locked, the whole body tense like one solid unit, breathing out slowly and forcefully"
],
"tai-sabaki-footwork": [
"standing in a relaxed judo stance, feet shoulder-width apart, knees slightly bent, hands up in front of her",
"after stepping in with one foot and pivoting on it to turn her body half way round, hips low and knees bent, then she turns back the other way; alternate sides"
],
"quarter-squat-hold": [
"standing tall, feet shoulder-width apart, arms forward at chest height",
"bent only a quarter of the way down with knees slightly bent, pressing her feet hard into the floor, thighs squeezed as hard as she can and stomach braced, holding still at full effort"
],
"morning-full-body-tensing": [
"lying on her back in bed or on a mat, legs straight and relaxed, arms by her sides",
"lying still on her back, first tensing her whole legs as hard as she can for 5 seconds and letting go, then tensing her stomach as hard as she can for 5 seconds and letting go"
],
"tree-uprooting-embrace": [
"standing in a slightly bent-knee stance with her arms held in a big circle in front of her chest, as if hugging a thick tree, hands clasping her forearms",
"in the same stance squeezing her arms inward and up as hard as she can, as if pulling a tree out of the ground, chest and stomach tight, breathing slowly"
],
"twin-lock-forearm-press": [
"standing tall with her forearms held upright in front of her chest, inner forearms touching, elbows bent, wrists straight",
"standing tall pressing her inner forearms together as hard as she can in front of her chest, wrists straight, shoulders down, breathing slowly"
],
"iron-hand-towel-press": [
"kneeling in front of a folded towel on the floor, one open hand resting on it with fingers spread wide",
"pressing that open hand down into the folded towel as hard as she can, fingers spread and straight, wrist straight, then the other hand"
],
"single-leg-iron-bridge-hold": [
"lying on her back, knees bent, feet flat on the floor, arms by her sides",
"hips lifted high in a bridge on her shoulders, one leg stretched out straight in line with her body, the other foot pressing into the floor, body still and firm"
],
"arms-forward-hold": [
"standing tall, feet hip-width apart, arms by her sides",
"standing tall with both arms stretched straight forward at shoulder height, palms down, shoulders low and relaxed, holding still"
],
"daily-squat-full": [
"standing tall, feet shoulder-width apart, toes slightly out, arms forward",
"at the bottom of a full-depth squat, hips below the knees, heels on the floor, chest up"
],
"daily-squat-slow": [
"standing tall, feet shoulder-width apart, arms forward",
"lowering slowly for 3 seconds into a deep squat, heels down, chest up, then standing up at normal speed"
],
"daily-squat-tempo": [
"standing tall, feet shoulder-width apart, arms forward",
"in a deep squat she reached in 2 seconds, then standing up again in 2 seconds, smooth and even with no pause"
],
"daily-squat-pulse": [
"standing tall, feet shoulder-width apart, arms forward",
"at the bottom of a deep squat making 2 small pulses up and down before standing up"
],
"daily-squat-narrow": [
"standing tall with feet together or hip-width apart, arms forward",
"in a deep squat with feet close together, knees forward over the toes, heels down, chest up"
],
"daily-squat-wide": [
"standing tall with feet wide apart, toes turned out, arms forward",
"in a deep wide squat, knees pushed out over the toes, heels down, chest up"
]
};
const POSE_STYLE = "Square 1:1 image in exactly the same style as the reference picture: flat, clean vector illustration on a plain white background, the same woman (brown hair in a ponytail, orange tank top, dark navy leggings, grey trainers), full body in view, three-quarter side view, soft grey shadow on the floor, no text, no labels, no logos.";
