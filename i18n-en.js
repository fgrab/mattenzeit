/* Mattenzeit – English content and UI translations.
   data: exercise content, checklist, tests and names (swapped in when the app language is English).
   exact / rx: UI and voice strings, looked up by their German text (exact match or pattern). */
window.I18N_EN = {
data: {
 ex: {
  catcow:{n:'Cat-Cow',setup:'Hands under your shoulders, knees under your hips.',
   cues:['Hands under your shoulders, knees under your hips','Inhale: let your belly sink, look forward','Exhale: round your back, chin to chest'],
   bad:['Only the neck moves','Too fast, without breathing']},
  wgs:{n:'World’s Greatest Stretch',setup:'Big lunge forward. Back leg long, knee off the floor, back foot on the ball. Both hands flat on the floor, inside your front foot.',
   cues:['Back leg long, knee stays off the floor, ball of the foot down','Both hands flat inside the front foot, arms straight','Rotate the arm on the side of your front leg up to the ceiling, eyes follow the hand'],
   bad:['Back knee caves in or sags','Only the arm turns, not the upper body','Front knee falls inward'],
   easier:'Easier: rest the back knee on the mat, top of the foot flat.'},
  squat:{n:'Squat',setup:'Feet shoulder-width apart, toes turned out slightly.',
   cues:['Feet shoulder-width, toes turned out slightly','Hips back and down, as if sitting on a chair','Knees track over your toes, heels stay down'],
   bad:['Knees cave in','Heels lift off','Back rounds at the bottom']},
  goblet:{n:'Goblet Squat',setup:'Hold the kettlebell by the horns at your chest, feet shoulder-width apart.',
   cues:['Hold the kettlebell by the horns at your chest','Elbows point down, between your knees','Upper body upright, deep and controlled'],
   bad:['Weight drifts away from the chest','Upper body tips forward']},
  lunge:{n:'Reverse Lunge',setup:'Stand tall, feet hip-width apart, hands on your hips.',
   cues:['Big step backwards','Back knee lowers towards the floor','Push through the front heel back to standing'],
   bad:['Front knee caves in','Upper body falls forward']},
  bss:{n:'Bulgarian Split Squat',setup:'Back to the chair, rest the top of one foot on the seat behind you.',
   cues:['Top of the back foot rests on a chair or sofa','Place the front foot far enough forward','Lower straight down, don’t push forward'],
   bad:['Stance too short, heel lifts','Hips twist open']},
  bridge:{n:'Glute Bridge',where:'at the top',setup:'Feet hip-width apart close to your glutes, arms by your sides.',
   cues:['On your back, feet hip-width, close to your glutes','Press through your heels, squeeze your glutes','Hold at the top: shoulders, hips and knees in one line'],
   bad:['Arching the lower back instead of using the glutes','Knees fall apart'],rh:['Up','Down']},
  slbridge:{n:'Single-Leg Glute Bridge',where:'at the top',setup:'On your back, one foot planted close to your glutes, the other leg straight in line with the thigh.',
   cues:['One foot planted close to your glutes, the other leg straight','Push up through the heel of the standing leg','Keep the pelvis level, don’t let it tip'],
   bad:['Pelvis drops towards the straight leg','Arching the lower back instead of using the glutes'],rh:['Up','Down']},
  goodmorning:{n:'Good Morning',where:'at the bottom',setup:'Feet hip-width, knees slightly bent, hands loosely behind your head.',
   cues:['Hands loosely behind your head, knees slightly bent','Push your hips back, back stays straight','Feel the stretch in the back of your thighs, then stand up'],
   bad:['Back rounds','Bending the knees instead of pushing the hips back'],rh:['Down','Up']},
  swing:{n:'Kettlebell Swing',setup:'Kettlebell half a metre in front of you, feet slightly wider than hip-width.',
   cues:['Hike the kettlebell back between your legs','Snap your hips forward, arms are just ropes','Squeeze glutes and core at the top, bell at chest height'],
   bad:['Lifting with the arms','Bending the knees like a squat','Arching the back at the top']},
  kneepush:{n:'Knee Push-up',setup:'On your knees, hands slightly wider than your shoulders.',
   cues:['Hands slightly wider than your shoulders','Body straight from knees to head','Chest to the floor, elbows about 45° from the body'],
   bad:['Hips stick up','Elbows flare out wide']},
  pushup:{n:'Push-up',setup:'High plank, hands slightly wider than your shoulders.',
   cues:['Your body forms a straight line like a board','Brace your core and glutes','Lower until your chest almost touches the floor'],
   bad:['Hips sag','Only half the range of motion','Head pushed forward']},
  superman:{n:'Superman',where:'at the top',setup:'Arms stretched forward, forehead just above the mat.',
   cues:['Face down, arms stretched forward','Lift arms, chest and legs slightly','Pull your shoulder blades back and down'],
   bad:['Head tilted back','Too high and with momentum'],rh:['Up','Down']},
  bandrow:{n:'Band Row',where:'at the back',setup:'Band anchored in the door at chest height, hold the ends, step back until there is tension.',
   cues:['Anchor the band in the door at chest height','Pull your elbows back close to your body','Squeeze your shoulder blades, return slowly'],
   bad:['Shoulders shrug up to the ears','Leaning back'],rh:['Pull','Back']},
  tablerow:{n:'Table Row',where:'at the top',setup:'Lie under the table, grip the edge shoulder-width, heels on the floor.',
   cues:['Lie under a sturdy table and grip the edge','Body straight, heels on the floor','Pull your chest to the table edge'],
   bad:['Hips sag','Table not sturdy: test it with your weight first'],rh:['Up','Down']},
  deadhang:{n:'Dead Hang',setup:'Stand under the bar, grip shoulder-width overhand, then lift your feet off the floor.',
   cues:['Grip shoulder-width, thumbs around the bar','Actively pull your shoulders down, away from your ears','Body still, legs slightly forward'],
   bad:['Shoulders hang fully passive up to the ears','Swinging']},
  negpullup:{n:'Negative Pull-up',setup:'Jump or step up from a chair, chin over the bar. Every rep starts from there.',
   cues:['Start at the top: chin over the bar','Lower as slowly as you can, 3 to 5 seconds','Straighten fully at the bottom, then jump or step back up'],
   bad:['Just dropping at the bottom','Using momentum instead of control']},
  pullup:{n:'Pull-up',setup:'Hang from the bar, overhand grip shoulder-width, arms straight.',
   cues:['Start from a still hang, shoulders down first','Pull your chest to the bar until your chin is over it','Lower with control until your arms are straight'],
   bad:['Kipping with the legs','Only half the range of motion']},
  pullapart:{n:'Band Pull-Apart',where:'out wide',setup:'Hold the band shoulder-width, arms straight in front of your chest.',
   cues:['Hold the band shoulder-width, arms straight in front of your chest','Pull the band apart to your chest','Squeeze your shoulder blades, return slowly'],
   bad:['Elbows bend a lot','Shoulders shrug up'],rh:['Apart','Back']},
  pikepush:{n:'Pike Push-up',setup:'High plank, then push your hips up until your body forms an upside-down V. Hands shoulder-width.',
   cues:['Hips high, your body forms an upside-down V','Lower your head between your hands toward the floor, elbows point diagonally back','Push back up strongly until your arms are straight'],
   bad:['Hips drop, then it turns into a regular push-up','Elbows flare far out to the side']},
  calfraise:{n:'Calf Raise',where:'at the top',setup:'Stand tall, feet hip-width. One hand on a wall or the back of a chair for balance.',
   cues:['Push up onto the balls of your feet as high as you can','Hold briefly at the top, weight over the big toe','Lower slowly until your heels touch the floor'],
   bad:['Feet roll outward','Bouncing with momentum instead of control'],rh:['Up','Down']},
  sideleg:{n:'Side-Lying Leg Raise',where:'at the top',setup:'Lie on your side, the lower arm supports your head, legs straight on top of each other.',
   cues:['Body in one line, the pelvis stays stacked and doesn’t roll back','Lift the top leg straight, toes point forward, not to the ceiling','Lower slowly without resting the leg'],
   bad:['Pelvis rolls back, then the front of the thigh works instead of the hip','Swinging the leg up too high'],rh:['Up','Down']},
  birddog:{n:'Bird Dog',where:'extended',setup:'On all fours: hands under your shoulders, knees under your hips, back flat.',
   cues:['Extend opposite arm and leg long until they form a line with your back','Your pelvis stays level, as if a glass of water stood on your back','Slowly back, then the other side'],
   bad:['Arching the back because the leg goes too high','Pelvis twists open toward the extended leg'],rh:['Reach','Back']},
  deadbug:{n:'Dead Bug',setup:'Arms to the ceiling, knees bent above your hips.',
   cues:['On your back, arms to the ceiling, knees above your hips','Slowly extend opposite arm and leg','Lower back stays on the floor'],
   bad:['Arching the back','Too fast']},
  plank:{n:'Forearm Plank',setup:'Forearms on the mat, elbows under your shoulders.',
   cues:['Elbows under your shoulders','Squeeze your glutes, belly button in','Keep breathing calmly'],
   bad:['Hips sag','Hips too high']},
  sideplank:{n:'Side Plank',setup:'Elbow under your shoulder, legs straight and stacked.',
   cues:['Elbow under your shoulder','Hips up, body in one line','Reach the top arm to the ceiling'],
   bad:['Hips sag','Upper body rotates forward']},
  climber:{n:'Mountain Climber',setup:'High plank, hands under your shoulders.',
   cues:['High plank, hands under your shoulders','Drive your knees to your chest, alternating','Hips stay low'],
   bad:['Hips shoot up']},
  jack:{n:'Jumping Jack',setup:'Feet together, arms by your sides.',
   cues:['Land softly on the balls of your feet','Bring your arms together overhead','Steady rhythm'],
   bad:['Landing hard on the heels']},
  kbrdl:{n:'Kettlebell Deadlift',setup:'Hold the kettlebell with both hands in front of your thighs, feet hip-width, knees slightly bent.',
   cues:['Arms straight, keep the kettlebell close to your body','Push your hips back, back stays straight','Lower until you feel the stretch in your hamstrings, then drive your hips forward'],
   bad:['Back rounds','Kettlebell drifts away from your legs','Bending the knees like a squat']},
  kbrow:{n:'Kettlebell Row',where:'at the top',setup:'One hand on the seat, one foot further back. Back straight, kettlebell in your free hand.',
   cues:['One hand firmly on the seat, back stays straight','Pull your elbow up and back close to your body, the kettlebell goes to your hip','Lower slowly until your arm is long'],
   bad:['Upper body twists open as you pull','Shoulder shrugs up to the ear','Jerking with momentum'],rh:['Pull','Lower']},
  pushupdecl:{n:'Decline Push-up',setup:'Hands on the mat, slightly wider than your shoulders. Your feet rest behind you on a sturdy chair or sofa.',
   cues:['Body in one line, feet higher than your hands','Brace your core and glutes','Lower until your face is just above the floor, then push up strongly'],
   bad:['Hips sag','Chair slides: put it against a wall first','Only half the range of motion']},
  bandpress:{n:'Band Shoulder Press',setup:'Stand on the band with both feet hip-width, hold the ends at shoulder height.',
   cues:['Both feet firmly on the band, hands at shoulder height','Press straight up until your arms are long','Brace your core and glutes, return slowly to shoulder height'],
   bad:['Arching the back while pressing','Shoulders shrug up to the ears']},
  balance:{n:'Single-Leg Stand',setup:'',cues:[''],bad:[]},
  reach:{n:'Forward Bend',setup:'',cues:[''],bad:[]}
 },
 body: {
  kbrdl:{rows:[['Feet','Hip-width, weight on the heels'],['Knees','Slightly bent, and they stay that way'],['Hips','Push far back, then drive forward as you stand up'],['Back','Straight and braced. Only go as deep as it stays straight'],['Arms','Long and relaxed, the kettlebell stays close to your legs'],['Head','In line with your back'],['Breathing','Inhale on the way down, exhale as you stand up']],
   feel:'A stretch in the back of your thighs, and your glutes work as you stand up. No pressure in the lower back.',
   easier:'Easier: only lower to just above your knees.'},
  kbrow:{rows:[['Support hand','Firmly on the seat, arm straight'],['Feet','Staggered and stable, one foot further back'],['Back','Straight like a board, almost horizontal'],['Shoulders','Stay level and don’t twist open'],['Pulling arm','Elbow up and back close to your body, hand towards your hip'],['Head','In line with your back, eyes on the floor'],['Breathing','Exhale as you pull, inhale as you lower']],
   feel:'The side of your back below the armpit and between your shoulder blades, plus the front of your upper arm.',
   easier:'Easier: fewer reps or a lighter kettlebell. The chair must not slide, ideally it stands against a wall.'},
  pushupdecl:{rows:[['Hands','Slightly wider than your shoulders, the whole hand presses into the floor'],['Elbows','About 45° from your body'],['Feet','Secure on the seat, the chair stands against a wall'],['Hips','In line with shoulders and heels'],['Back','Straight, core and glutes braced'],['Head','Look just ahead of your hands, neck long'],['Breathing','Inhale on the way down, exhale as you push up']],
   feel:'Upper chest, shoulders and arms work clearly harder than in a regular push-up.',
   easier:'Easier: a lower surface, for example a step.'},
  bandpress:{rows:[['Feet','Hip-width, the band runs under the middle of both feet'],['Hands','Start at shoulder height, press straight up'],['Elbows','Under your hands, slightly in front of your body'],['Back','Upright, ribs down, no arch'],['Head','Look straight ahead'],['Breathing','Exhale as you press, inhale as you lower']],
   feel:'Your shoulders and the back of your upper arms work.',
   easier:'Easier: stand on the band with one foot only, or use a lighter band.'},
  catcow:{rows:[['Hands','Under your shoulders, fingers spread, the whole palm presses into the floor'],['Knees','Under your hips, hip-width. Tops of the feet flat on the mat'],['Back','Moves vertebra by vertebra: round up (cat), then gently sag (cow)'],['Head','Follows the movement: look towards your belly button when rounding, forward in cow'],['Breathing','Exhale when rounding, inhale when sagging']],
   feel:'A pleasant loosening through your whole back. No pressure in the lower back.'},
  wgs:{rows:[['Front foot','Flat on the floor, knee above the ankle'],['Back leg','Long and straight, knee off the floor, foot on the ball'],['Hands','Both flat inside the front foot. Then rotate the arm on the side of the front leg up to the ceiling'],['Hips','Let them sink low and slightly forward'],['Back','Long. When rotating, the chest turns with you, not just the arm'],['Head','Eyes follow the upper hand'],['Breathing','Exhale as you rotate, take one calm breath at the top']],
   feel:'A stretch at the front of the hip of the back leg and a rotation through the upper back.'},
  squat:{rows:[['Feet','Shoulder-width, toes turned out slightly. Whole foot stays down, weight on heel and midfoot'],['Knees','Track over your toes, don’t let them cave in'],['Hips','Go back and down, as deep as your back stays straight'],['Back','Straight, chest stays open'],['Arms','Reach forward for balance or cross them in front of your chest'],['Head','Look slightly ahead at the floor, neck long'],['Breathing','Inhale on the way down, exhale on the way up']],
   feel:'Thighs and glutes are working. Nothing pulls or pinches in the knees.',
   easier:'Easier: only go as deep as you can with good form, or sit down on a chair and stand back up.'},
  goblet:{rows:[['Feet','Shoulder-width, slightly turned out, whole foot down'],['Hands','Kettlebell by the horns, close to your chest'],['Elbows','Point down and go between your knees at the bottom'],['Knees','Track over your toes. At the bottom your elbows push them out slightly'],['Back','Upright, the weight doesn’t pull you forward'],['Head','Look straight ahead'],['Breathing','Inhale on the way down, exhale on the way up']],
   feel:'Thighs and glutes work, your upper body stays almost vertical.'},
  lunge:{rows:[['Feet','Start hip-width. The back foot lands on the ball of the foot'],['Front knee','Stays over the foot and doesn’t cave in'],['Back knee','Lowers straight towards the floor and stops just above it'],['Hips','Go straight down, don’t push forward'],['Back','Upright, core lightly braced'],['Arms','Hands on hips or loose for balance'],['Breathing','Inhale on the way down, exhale as you push up']],
   feel:'Mainly the front leg works, the pressure is on the front heel.',
   easier:'Easier: smaller step, not as deep, hold on to a wall with one hand.'},
  bss:{rows:[['Front foot','Far enough forward that the knee is roughly above the ankle at the bottom. Whole foot down'],['Back foot','Top of the foot rests on the seat and only helps with balance'],['Front knee','Points towards your toes'],['Hips','Straight down, both sides of the hip face forward'],['Back','Upright, a slight forward lean is fine'],['Arms','Hang loose or hands on hips'],['Breathing','Inhale on the way down, exhale on the way up']],
   feel:'Strong work in the front leg and glute, a stretch at the front of the back thigh.'},
  bridge:{rows:[['Feet','Hip-width, close to your glutes, whole sole down. Push through your heels'],['Knees','Stay hip-width, neither apart nor together'],['Hips','Rise until shoulders, hips and knees form a line'],['Back','Don’t arch, ribs stay down'],['Arms','By your sides, palms on the mat'],['Head','Rests on the mat, eyes to the ceiling'],['Breathing','Exhale as you push up, inhale as you lower']],
   feel:'You feel it in your glutes, not in your lower back. Cramping hamstrings: move your feet closer to your glutes.'},
  slbridge:{rows:[['Standing foot','Close to your glutes, whole sole down, push through the heel'],['Straight leg','In line with the thigh, knee straight, toes to the ceiling'],['Hips','Rise until shoulder, hip and knee form a line. Both sides of the hip stay level'],['Back','Don’t arch, ribs down'],['Arms','By your sides, supporting lightly'],['Head','Rests on the mat, eyes to the ceiling'],['Breathing','Exhale as you push up, inhale as you lower']],
   feel:'Clearly in the glute of the standing leg. The pelvis stays steady and level.',
   easier:'Easier: keep the free leg bent in the air.'},
  goodmorning:{rows:[['Feet','Hip-width, weight on the heels'],['Knees','Slightly bent, and they stay that way'],['Hips','Push back, as if closing a door with your bum'],['Back','Stays straight like a board. Only go down until you feel the stretch'],['Hands','Loosely behind your head, elbows open'],['Head','In line with your back, eyes to the floor'],['Breathing','Inhale as you bend forward, exhale as you stand up']],
   feel:'A stretch at the back of your thighs, your glutes work as you stand up.'},
  swing:{rows:[['Feet','Slightly wider than hip-width, planted firmly'],['Knees','Slightly bent, no deep squat'],['Hips','The engine: push back, then snap forward'],['Back','Straight, also at the bottom of the swing'],['Arms','Loose like ropes. The bell rises from the hip drive, not the arms'],['Head','Slightly forward at the bottom, straight ahead at the top'],['Breathing','Inhale at the back, exhale sharply as it swings up']],
   feel:'Glutes and hamstrings work, your arms feel almost effortless.'},
  kneepush:{rows:[['Knees','Behind your hips on the mat, padded if needed'],['Hands','Slightly wider than your shoulders, fingers forward'],['Elbows','About 45° from your body, not flared wide'],['Hips','In line with knees and shoulders, bum stays down'],['Back','Straight, core braced'],['Head','Look just ahead of your hands, neck long'],['Breathing','Inhale on the way down, exhale as you push up']],
   feel:'Chest, shoulders and the back of your upper arms are working.',
   easier:'Easier: hands raised on a bench, sofa or against a wall.'},
  pushup:{rows:[['Hands','Slightly wider than your shoulders, the whole hand presses into the floor'],['Elbows','About 45° from your body'],['Feet','Hip-width on your toes'],['Hips','In line with shoulders and heels'],['Back','Straight like a board, core and glutes braced'],['Head','Look just ahead of your hands, neck long'],['Breathing','Inhale on the way down, exhale as you push up']],
   feel:'Chest and arms work, your trunk holds without sagging.',
   easier:'Easier: hands raised, e.g. on the edge of the sofa, or back to knee push-ups.'},
  superman:{rows:[['Arms','Stretched forward, thumbs to the ceiling'],['Shoulders','Pull your shoulder blades back and down'],['Back','Lifts only slightly, no strong arch'],['Legs','Straight, lift slightly at the same time'],['Head','Eyes on the mat, neck long. Don’t look forward'],['Breathing','Exhale as you lift, keep breathing calmly at the top']],
   feel:'Work between your shoulder blades and along your back, not in your neck.',
   easier:'Easier: lift only the arms or only the legs.'},
  bandrow:{rows:[['Feet','Hip-width, one step back until the band is taut'],['Knees','Soft, not locked'],['Elbows','Pull back close to your body'],['Shoulders','Stay down, squeeze your shoulder blades'],['Back','Upright, don’t lean back'],['Hands','Grip loosely, thumbs up'],['Breathing','Exhale as you pull, inhale on the way back']],
   feel:'Work between your shoulder blades, not in your neck.'},
  tablerow:{rows:[['Hands','Grip the table edge firmly, shoulder-width'],['Feet','Heels on the floor, legs straight'],['Hips','Up, in line with shoulders and heels'],['Elbows','Pull close to your body towards the floor'],['Shoulders','Squeeze your shoulder blades first, then pull with the arms'],['Head','In line with your body'],['Breathing','Exhale as you pull up, inhale as you lower']],
   feel:'Back and arms pull, your body stays stiff like a board.',
   easier:'Easier: bend your knees, feet flat on the floor.'},
  deadhang:{rows:[['Hands','Shoulder-width overhand, thumbs around the bar'],['Shoulders','Actively pull down, away from your ears'],['Back','Long, no strong arch'],['Legs','Relaxed, slightly forward, no swinging'],['Head','Neutral, looking ahead'],['Breathing','Keep breathing calmly']],
   feel:'Grip and forearms work, your shoulders feel stable, not strained.',
   easier:'Easier: keep your feet on a chair and hang only part of your weight.'},
  negpullup:{rows:[['Hands','Shoulder-width overhand'],['Elbows','Point down and open slowly as you lower'],['Shoulders','Stay down, don’t let them creep up even at the bottom'],['Back','Long and firm, core braced'],['Legs','Still, no kicking'],['Breathing','Breathe out steadily as you lower']],
   feel:'Back and arms brake your weight. The slower, the more effective.',
   easier:'Easier: lower for a shorter time (2 seconds) or only halfway.'},
  pullup:{rows:[['Hands','Shoulder-width overhand'],['Shoulders','Pull them down first, then bend your arms'],['Elbows','Drive towards your hips'],['Back','Long, chest towards the bar'],['Legs','Still, no momentum'],['Head','Chin over the bar, don’t crane forward'],['Breathing','Exhale as you pull up, inhale as you lower']],
   feel:'Your lats and arms pull you up.',
   easier:'Easier: negative pull-ups or with a band for support.'},
  pullapart:{rows:[['Feet','Hip-width, knees soft'],['Arms','Straight in front of your chest, elbows only slightly bent'],['Hands','Hold the band shoulder-width, thumbs up'],['Shoulders','Stay down, away from your ears'],['Back','Upright, ribs stay down'],['Breathing','Exhale as you pull apart, inhale on the way back']],
   feel:'At the back of your shoulders and between your shoulder blades.',
   easier:'Easier: grip the band wider.'},
  pikepush:{rows:[['Hands','Shoulder-width, fingers spread, the whole palm presses into the floor'],['Hips','Stay high above your shoulders, your body forms an upside-down V'],['Legs','Straight or slightly bent, feet hip-width'],['Elbows','Point diagonally back, not far out to the side'],['Head','Lowers between your hands, just in front of your fingertips']],
   feel:'In the front and top of your shoulders and the back of your upper arms.',easier:'Easier: put your feet closer to your hands, bend your knees slightly or go only halfway down.'},
  calfraise:{rows:[['Feet','Hip-width, toes point forward'],['Knees','Straight but not locked'],['Hips','Stay above your feet, don’t push forward'],['Hands','One hand lightly on the wall, just for balance']],
   feel:'A strong burn in your calves, a clear squeeze at the top.',easier:'Harder: stand on a stair and let your heels sink below the edge, or do it on one leg.'},
  sideleg:{rows:[['Head','Rests on your lower arm'],['Hips','Stacked on top of each other, tipping neither forward nor back'],['Top leg','Straight, the heel leads, toes point forward'],['Bottom leg','Lies straight or slightly bent on the mat'],['Top hand','Rests lightly on the mat in front of your belly']],
   feel:'On the side of your hip, above your glutes. Not in the front of your thigh.',easier:'Easier: lift less high. Harder: a mini band around your ankles.'},
  birddog:{rows:[['Hands','Under your shoulders, fingers spread'],['Knees','Under your hips, hip-width'],['Back','Stays long and flat, no arch'],['Arm and leg','Extend opposite arm and leg, only as far as in line with your back'],['Head','In line with your spine, eyes on the mat'],['Breathing','Breathe out as you extend']],
   feel:'Deep in your belly and lower back, plus in the glute of the extended leg.',easier:'Easier: extend only the leg at first, your hands stay on the floor.'},
  deadbug:{rows:[['Back','Your lower back stays on the mat the whole time'],['Arms','Vertical to the ceiling, above your shoulders'],['Knees','Bent at a right angle above your hips'],['Legs','The straight leg only lowers as far as your back stays down'],['Head','Rests relaxed on the mat'],['Breathing','Exhale as you extend, inhale as you bring it back']],
   feel:'Deep in your belly. Your lower back stays relaxed.',
   easier:'Easier: only extend the leg, the arms stay up.'},
  plank:{rows:[['Elbows','Under your shoulders, forearms parallel'],['Feet','Hip-width on your toes'],['Hips','In line with shoulders and heels'],['Back','Straight. Belly button in, glutes tight'],['Shoulders','Away from your ears, actively push the floor away'],['Head','Eyes on the mat, neck long'],['Breathing','Keep breathing calmly, don’t hold your breath']],
   feel:'Your whole belly works, not your lower back.',
   easier:'Easier: rest your knees on the mat.'},
  sideplank:{rows:[['Elbow','Under your shoulder, forearm points forward'],['Feet','Stacked, or staggered for more stability'],['Hips','Hold them up, don’t let them sag'],['Back','Your body forms a line from head to foot'],['Top arm','Reach to the ceiling or hand on hip'],['Head','In line, eyes forward'],['Breathing','Keep breathing calmly']],
   feel:'The side of your belly and the lower hip are working.',
   easier:'Easier: rest the lower knee on the mat.'},
  climber:{rows:[['Hands','Under your shoulders'],['Hips','Low, about shoulder height'],['Knees','Alternate towards your chest'],['Feet','Tap down lightly, as quietly as possible'],['Back','Straight, core braced'],['Head','Eyes on the mat'],['Breathing','Steady, in rhythm']],
   feel:'Core and shoulders work, your pulse goes up.',
   easier:'Easier: slower, step the feet forward alternately instead of jumping.'},
  jack:{rows:[['Feet','Land softly on the balls of your feet'],['Knees','Slightly springy'],['Arms','Straight overhead and back down'],['Back','Upright'],['Head','Look straight ahead'],['Breathing','Steady, don’t pant']],
   feel:'Your pulse goes up, the landing stays quiet.',
   easier:'Easier: no jump, step one leg out to the side alternately.'}
 },
 tests: [
  {title:'Push-ups',text:'The voice sets the pace: down, up, and counts along. Keep going as long as your reps are clean, then tap anywhere on the screen. If you can’t do 5, choose the knee version. The pace is the same in every test, so the results stay comparable.',
   say:'Follow the pace. Tap the screen when you can’t keep clean form.',choice:['Push-up','Knee push-up']},
  {title:'Squats in 60 seconds',text:'As many clean squats as possible in 60 seconds. There is no pace here: not your usual training tempo, but as fast as you can while staying clean. Count in your head, the app calls out the time.',say:'Your own pace, as fast as you can while staying clean. Count along.'},
  {title:'Hold a forearm plank',text:'Hold as long as your body stays straight. Tap the screen as soon as your hips sag. The app calls out the time every 10 seconds.',
   say:'Hold. Tap the screen when your hips sag.',choice:['Forearm plank','Side plank'],harderNote:'Side plank: one side, the time counts for that side.'},
  {title:'Glute Bridge',text:'The voice sets the pace: up, hold 1 second at the top and squeeze your glutes, slowly down. It counts along. Keep going as long as it’s clean, then tap anywhere on the screen.',
   say:'Follow the pace. Tap the screen when you can’t keep clean form.',choice:['Both legs','Single leg'],harderNote:'Single leg: one side first, the number counts for that side.'},
  {title:'Single-leg stand, eyes closed',text:'Stand on one leg, arms loosely out to the side, then close your eyes. Tap the screen as soon as you have to put your foot down. The app calls out the time, you don’t need to look.',
   say:'Eyes closed. Tap the screen when you put your foot down.'},
  {title:'Standing forward bend',text:'Legs straight, slowly bend forward and hang loosely. Don’t bounce. How far do you get?',
   options:['To the knees','To the shins','To the ankles','Fingertips on the floor','Palms on the floor']}
 ],
 maps:{
  PAT:{squat:'Squat',lunge:'Single leg',hinge:'Back & glutes',push:'Push',pull:'Pull',core:'Core',shoulder:'Shoulders',side:'Calves & hips',mobility:'Mobility',cardio:'Cardio'},
  MUSN:{quads:'Front thighs',glutes:'Glutes',hamstrings:'Hamstrings',adductors:'Inner thighs',hipside:'Outer hips',calves:'Calves',abs:'Abs',obliques:'Obliques',lowerback:'Lower back',chest:'Chest',shoulders:'Shoulders',triceps:'Triceps',biceps:'Biceps',forearms:'Forearms',upperback:'Upper back',lats:'Lats',traps:'Neck'},
  AREAN:{legs:'Front legs & glutes',ham:'Hamstrings',calves:'Calves',hipside:'Outer hips',chest:'Chest & triceps',shoulders:'Shoulders',back:'Back & biceps',core:'Core'},
  GOALS:{fitter:'Get fitter overall',kraft:'More strength',beweglich:'More mobile',ruecken:'Stronger back',abnehmen:'Lose weight'},
  LIMITS:{knee:'Knee',back:'Back',shoulder:'Shoulder'},
  POSSAY:{hang:'Stand under the bar.',stand:'Stand up.',back:'Lie on your back.',prone:'Lie on your front.',quad:'Get on all fours.',floor:'Down on the mat.',side:'Lie on your side.'},
  EQSAY:{pullup:'Go to the pull-up bar.',kb:'Get the kettlebell ready.',band:'Get the band ready.',chair:'Put a chair behind you.',table:'Go to the table.'},
  EQN:{kb:'Kettlebell',band:'Resistance band',chair:'Chair or sofa',table:'Sturdy table',pullup:'Pull-up bar'},
  REACHN:{knee:'to the knees',shin:'to the shins',ankle:'to the ankles',floor:'fingertips on the floor',palm:'palms on the floor'},
  REACHS:{knee:'Knees',shin:'Shins',ankle:'Ankles',floor:'Floor',palm:'Palms flat'}
 },
 tempo:{squat:['Down','Up'],goblet:['Down','Up'],lunge:['Step back and down','And up'],bss:['Down','Up'],kneepush:['Down','Up'],pushup:['Down','Up'],
  deadbug:['Reach','Back'],catcow:['Exhale, round','Inhale'],wgs:['Arm up','Back'],bridge:['Up','Down'],slbridge:['Up','Down'],goodmorning:['Down','Up'],
  superman:['Up','Down'],bandrow:['Pull','Back'],tablerow:['Up','Down'],pullapart:['Apart','Back'],negpullup:['Slowly down','Back up'],pullup:['Up','Down'],pikepush:['Down','Up'],
  kbrdl:['Down','Up'],pushupdecl:['Down','Up'],bandpress:['Up','Down']},
 numw:['zero','one','two','three','four','five','six']
},
exact: {
"Heute": "Today",
"Übungen": "Exercises",
"Verlauf": "Progress",
"Geräte": "Equipment",
"Bereiche": "Sections",
"Einstellungen": "Settings",
"Abbrechen": "Cancel",
"Schließen": "Close",
"Zurück": "Back",
"‹ Zurück": "‹ Back",
"Weiter": "Continue",
"Fertig": "Done",
"Start": "Start",
"Speichern": "Save",
"Löschen": "Delete",
"Prüfen": "Check",
"Übernehmen": "Import",
"Alle": "All",
"Mehr": "More",
"Weniger": "Less",
"Neu": "New",
"Sicher": "Confident",
"In Übung": "Learning",
"Aus": "Off",
"Automatisch": "Automatic",
"Deutsch": "Deutsch",
"English": "English",
"Name": "Name",
"Vorname": "First name",
"Alter": "Age",
"Hallo": "Hello",
"Guten Morgen": "Good morning",
"Guten Abend": "Good evening",
"Dein Training heute": "Your workout today",
"Training starten": "Start workout",
"Plan im Detail ▾": "Plan in detail ▾",
"Plan ausblenden ▴": "Hide plan ▴",
"Dauer in Minuten und Tagesform": "Duration in minutes and how you feel",
"Müde": "Tired",
"Normal": "Normal",
"Fit": "Fit",
"trainiert diese Woche": "trained this week",
"fehlen noch bis Sonntag": "still to go until Sunday",
"Wochenziel geschafft": "Weekly goal reached",
"in Folge dein Wochenziel geschafft": "in a row you reached your weekly goal",
"Dein Fortschritt": "Your progress",
"Alle Verläufe": "All progress",
"Seit dem Einstufungstest": "Since the fitness test",
"Seit Beginn": "Since the start",
"Bauchumfang": "Waist",
"Gewicht:": "Weight:",
"Erreicht": "Achieved",
"Insgesamt": "In total",
"Training mit Mattenzeit": "Mattenzeit workouts",
"Erste Messung": "First measurement",
"Noch nicht gemessen": "Not measured yet",
"Geräte-Empfehlung:": "Equipment tip:",
"Du siehst Beispieldaten. Mit dem Einstufungstest startest du mit deinen eigenen Werten.": "You’re looking at sample data. The fitness test gets you started with your own values.",
"Einrichten": "Set up",
"Sichern": "Back up",
"Du hast deine Trainingsdaten noch nie gesichert.": "You’ve never backed up your workout data.",
"Wiederholungstest fällig.": "Repeat test due.",
"Jetzt testen und vergleichen.": "Test now and compare.",
"Dann siehst du den Vergleich.": "Then you’ll see the comparison.",
"Noch kein Einstufungstest.": "No fitness test yet.",
"10 Minuten, danach passt der Plan genauer und du siehst deinen Fortschritt.": "10 minutes, then the plan fits better and you’ll see your progress.",
"Aufwärmen": "Warm-up",
"Finisher": "Finisher",
"Abschluss": "Cool-down",
"Zum Abschluss": "Cool-down",
"stabil": "stable",
"fallend": "falling",
"steigend": "rising",
"leicht fallend": "slightly falling",
"leicht steigend": "slightly rising",
"Profil & Ziele": "Profile & goals",
"Ziele": "Goals",
"Trainings pro Woche": "Workouts per week",
"Größe (cm)": "Height (cm)",
"Beschwerden an …": "Problems with …",
"Training": "Workout",
"Tempo vorgeben": "Set the pace",
"Stimme sagt jede Wiederholung an, geht automatisch weiter": "The voice calls every rep and moves on automatically",
"Tempo": "Pace",
"Ruhig": "Slow",
"Zügig": "Brisk",
"Leise, ohne Sprünge": "Quiet, no jumps",
"Für Nachbarn und späte Stunden": "For neighbours and late hours",
"Ansagen": "Voice",
"Sprachansage": "Voice guidance",
"Restzeit ansagen": "Announce time left",
"Kopfhörer-Taste (Versuch)": "Headphone button (experiment)",
"Tippen am AirPod oder Taste am Kabel heißt „Weiter“": "Tapping an AirPod or the cable button means “Next”",
"Ton testen": "Test sound",
"Hörst du nichts? Ton testen. Die App sollte auch bei eingeschaltetem Stummschalter zu hören sein.": "Can’t hear anything? Test the sound. The app should be audible even with the silent switch on.",
"Startbildschirm": "Home screen",
"Körperwerte anzeigen": "Show body measurements",
"Bauchumfang, Gewicht nur als Trend": "Waist, weight only as a trend",
"Sprache": "Language",
"Sprache der App": "App language",
"„Automatisch“ richtet sich nach der Sprache deines Handys.": "“Automatic” follows your phone’s language.",
"Daten": "Data",
"An Sicherung erinnern": "Backup reminder",
"Wöchentlich": "Weekly",
"2 Wochen": "2 weeks",
"Jetzt sichern": "Back up now",
"Mehr im Verlauf": "More in Progress",
"Letzte Sicherung: noch keine": "Last backup: none yet",
"Bis zu 3. Das zuerst gewählte (★) ist dein Schwerpunkt.": "Up to 3. The first one chosen (★) is your focus.",
"„Ruhig“ ist langsamer und dadurch härter. Dehnübungen bleiben immer ruhig, der Test hat ein festes Tempo.": "“Slow” is slower and therefore harder. Stretches always stay slow, the test has a fixed pace.",
"2-mal": "2×",
"3-mal": "3×",
"4-mal": "4×",
"Aktuell:": "Current:",
"Ausgangsposition:": "Starting position:",
"Darauf achten": "Watch out for",
"Typische Fehler": "Common mistakes",
"Ausrüstung:": "Equipment:",
"Ausrüstung": "Equipment",
"nur Matte": "mat only",
"(nicht vorhanden)": "(not available)",
"Genau erklärt": "Explained in detail",
"Genau erklärt ▴": "Explained in detail ▴",
"Genau erklärt: Kopf bis Fuß ▾": "Explained in detail: head to toe ▾",
"Tippe auf einen Bereich, dann leuchtet die Stelle an der Figur auf.": "Tap an area and it lights up on the figure.",
"Woran du merkst, dass es richtig ist:": "How you know you’re doing it right:",
"Wegen Beschwerden ausgelassen": "Left out because of your problems",
"Vor dem Training": "Before your workout",
"Probewiederholung, langsam": "Practice rep, slowly",
"Normales Tempo": "Normal speed",
"Verstanden": "Got it",
"Verstanden ✓": "Got it ✓",
"Heute durch etwas Bekanntes ersetzen": "Replace with something familiar today",
"Vermeiden:": "Avoid:",
"Halten:": "Hold:",
"Gleich geht’s los": "Starting soon",
"Pause": "Rest",
"❚❚ Pause": "❚❚ Pause",
"▶ Weiter": "▶ Resume",
"Pausiert": "Paused",
"Fortsetzen": "Resume",
"Beenden": "End",
"Zeit, Takt und Ansagen stehen. Beim Fortsetzen beginnt die angefangene Wiederholung neu.": "Time, pace and voice are paused. When you resume, the current rep starts again.",
"Training beenden": "End workout",
"Training beenden?": "End workout?",
"Weiter trainieren": "Keep training",
"Du kannst danach trotzdem Feedback zu den Übungen geben.": "You can still give feedback on the exercises afterwards.",
"In Position:": "Get into position:",
"Lernsatz: leichter": "Learning set: easier",
"Lernsatz: langsam und sauber": "Learning set: slow and clean",
"+10 s": "+10 s",
"Irgendwo tippen, wenn du fertig bist": "Tap anywhere when you’re done",
"Die Stimme gibt den Takt vor und geht am Ende automatisch weiter. Irgendwo tippen beendet den Satz früher.": "The voice sets the pace and moves on automatically at the end. Tap anywhere to end the set early.",
"abwechselnd links und rechts": "alternating left and right",
"Wechsel": "Switch",
"Sekunden": "seconds",
"Ansage an": "Voice on",
"Ansage aus": "Voice off",
"Bildschirm kann ausgehen.": "Screen may turn off.",
"Dein Gerät erlaubt der App nicht, die Sperre zu verhindern. Tipp: Einstellungen → Anzeige & Helligkeit → Automatische Sperre → Nie, solange du trainierst.": "Your device doesn’t let the app keep the screen on. Tip: Settings → Display & Brightness → Auto-Lock → Never while you train.",
"Kopfhörer-Taste: bereit": "Headphone button: ready",
"Kopfhörer-Taste: nicht aktiv": "Headphone button: not active",
"Kopfhörer-Taste: vom Browser nicht unterstützt": "Headphone button: not supported by the browser",
"Halten": "Hold",
"Hoch": "Up",
"Runter": "Down",
"Halbzeit": "Halfway",
"Noch eine": "One more",
"Und runter": "And down",
"Wie lief’s?": "How did it go?",
"„Passt“ ist vorausgewählt. Ändere nur, was anders war. Daraus berechnet die App dein nächstes Training.": "“Just right” is preselected. Only change what was different. The app uses this to plan your next workout.",
"Zu leicht": "Too easy",
"Passt": "Just right",
"Fordernd": "Challenging",
"Zu schwer": "Too hard",
"Nicht geschafft": "Didn’t make it",
"Technik wurde unsauber": "Form got sloppy",
"Schmerz oder Ziehen": "Pain or strain",
"War die Bewegung klar?": "Was the movement clear?",
"Klar": "Clear",
"Unsicher": "Unsure",
"Unklar": "Unclear",
"Gesamt-Anstrengung": "Overall effort",
"locker": "easy",
"am Limit": "all out",
"Speichern und anpassen": "Save and adjust",
"Nächstes Mal:": "Next time:",
"Anstrengung von 1 bis 10": "Effort from 1 to 10",
"Gespeichert": "Saved",
"Das ändert sich beim nächsten Mal": "What changes next time",
"In Apple Health": "In Apple Health",
"In der iOS-Version würde jetzt ein Workout „Funktionales Krafttraining“ mit Dauer und geschätzten aktiven Kalorien gespeichert, damit sich auch deine Ringe füllen.": "In the iOS version, a “Functional Strength Training” workout with duration and estimated active calories would be saved now, so your rings fill up too.",
"Jetzt sichern?": "Back up now?",
"Sicherung erstellen": "Create backup",
"Sehr anstrengend": "Very hard",
"Fordernd, aber machbar: bleibt gleich.": "Challenging but doable: stays the same.",
"Erst Technik festigen: alles bleibt gleich.": "Lock in your form first: everything stays the same.",
"Schmerz notiert: keine Steigerung. Hält es an, lieber die leichtere Variante oder ärztlich abklären.": "Pain noted: no increase. If it persists, use the easier version or get it checked by a doctor.",
"Bewegung sitzt: gilt jetzt als sicher.": "Movement is solid: now marked as confident.",
"Noch einmal klar, dann gilt sie als sicher.": "Once more clear and it counts as confident.",
"Einweisung kommt beim nächsten Mal wieder.": "The introduction comes again next time.",
"Wenn das zweimal in Folge passiert, wird das nächste Training etwas leichter.": "If that happens twice in a row, the next workout will be a bit easier.",
"Bleibt gleich, bis es sich gut anfühlt.": "Stays the same until it feels good.",
"Minuten pro Woche": "Minutes per week",
"diese": "this",
"Körperwerte": "Body measurements",
"Neu messen": "Measure again",
"Gewicht (kg)": "Weight (kg)",
"Bauchumfang (cm)": "Waist (cm)",
"So misst du richtig": "How to measure correctly",
"So misst du den Bauchumfang richtig": "How to measure your waist correctly",
"Morgens, vor dem Frühstück, Maßband auf Höhe des Bauchnabels, normal ausatmen.": "In the morning, before breakfast, tape at belly-button height, breathe out normally.",
"Gewicht": "Weight",
"Taille-zu-Größe": "Waist-to-height",
"BMI": "BMI",
"Grobe Orientierung, keine medizinische Bewertung.": "Rough guide, not a medical assessment.",
"Trag im Profil deine Größe ein, dann siehst du BMI und Taille-zu-Größe.": "Enter your height in your profile to see BMI and waist-to-height.",
"Noch keine Werte. Gewicht und Bauchumfang sind freiwillig und helfen, Veränderungen zu sehen.": "No values yet. Weight and waist are optional and help you see changes.",
"Einstufung": "Fitness test",
"Wiederholen": "Repeat",
"Test machen": "Take test",
"Noch kein Test. 10 Minuten, danach passt der Plan genauer zu dir.": "No test yet. 10 minutes, then the plan fits you better.",
"Deine Übungen": "Your exercises",
"noch nicht trainiert": "not trained yet",
"Nach deinem ersten Training erscheinen hier deine Übungen mit Fortschritt.": "After your first workout, your exercises and progress appear here.",
"Profil": "Profile",
"Profil bearbeiten": "Edit profile",
"Apple Health": "Apple Health",
"iOS-Version": "iOS version",
"Im Browser-Prototyp nicht möglich. Die iOS-App würde mit deiner Freigabe Folgendes nutzen:": "Not possible in the browser prototype. With your permission, the iOS app would use:",
"Schreiben": "Write",
"Workouts, Dauer, aktive Kalorien, Gewicht, Bauchumfang": "Workouts, duration, active calories, weight, waist",
"Lesen": "Read",
"Schlaf, Ruhepuls, HRV, Schritte": "Sleep, resting heart rate, HRV, steps",
"Wofür": "What for",
"Leichteres Training nach schlechter Nacht": "Easier workout after a bad night",
"Apple Watch": "Apple Watch",
"Übung und Timer am Handgelenk, Vibration": "Exercise and timer on your wrist, vibration",
"Daten sichern": "Back up data",
"Deine Daten liegen nur auf diesem Gerät. Wenn du das App-Symbol löschst, sind sie weg. Eine Sicherung kannst du z. B. in iCloud Drive ablegen und auf dem iPad wieder laden.": "Your data is stored only on this device. If you delete the app icon, it’s gone. You can save a backup e.g. to iCloud Drive and load it on your iPad.",
"Letzte Sicherung:": "Last backup:",
"noch keine": "none yet",
"heute": "today",
"gestern": "yesterday",
"Sicherung laden": "Load backup",
"Daten kopieren": "Copy data",
"Daten einfügen": "Paste data",
"Kopierte Daten hier einfügen": "Paste copied data here",
"Mit „Daten kopieren“ in der alten Version kopiert": "Copied with “Copy data” in the old version",
"Sicherung gefunden:": "Backup found:",
"Verlauf löschen": "Delete history",
"Beispieldaten ansehen": "View sample data",
"Wirklich alles löschen?": "Really delete everything?",
"Trainings, Tests und Übungsstände gehen verloren, Profil und Geräte bleiben.": "Workouts, tests and exercise levels will be lost, profile and equipment stay.",
"Daten übernommen.": "Data imported.",
"Sicherung erstellt.": "Backup created.",
"Sicherung heruntergeladen.": "Backup downloaded.",
"Automatisches Kopieren ging nicht. Text markieren und kopieren:": "Automatic copying didn’t work. Select and copy the text:",
"Das ist keine gültige Mattenzeit-Sicherung. Bitte die ganze Datei oder den ganzen kopierten Text verwenden.": "This isn’t a valid Mattenzeit backup. Please use the whole file or all of the copied text.",
"Daten kopiert. In der neuen App unter Verlauf → „Daten einfügen“.": "Data copied. In the new app go to Progress → “Paste data”.",
" · Speicher dauerhaft geschützt": " · storage protected",
"Was du zu Hause hast": "What you have at home",
"Yogamatte": "Yoga mat",
"Immer dabei, reicht für alle Grundübungen": "Always there, enough for all basic exercises",
"Stuhl oder Sofa": "Chair or sofa",
"Für Bulgarische Kniebeugen": "For Bulgarian split squats",
"Stabiler Tisch": "Sturdy table",
"Für Tisch-Rudern": "For table rows",
"Widerstandsbänder": "Resistance bands",
"Für Rudern und Pull-Aparts": "For rows and pull-aparts",
"Klimmzugstange": "Pull-up bar",
"Übungen folgen in einer späteren Version": "Exercises will follow in a later version",
"Kettlebells": "Kettlebells",
"Empfehlung": "Recommendation",
"Warum:": "Why:",
"Habe ich jetzt": "I have it now",
"Nicht mehr vorschlagen": "Don’t suggest again",
"Keine Empfehlung": "No recommendation",
"Empfehlungen erscheinen frühestens nach 3 Wochen und 6 Trainings, und nur wenn deine Daten eine Lücke zeigen.": "Recommendations appear after 3 weeks and 6 workouts at the earliest, and only if your data shows a gap.",
"Sinnvolle Reihenfolge für zu Hause": "A sensible order for home",
"Widerstandsbänder:": "Resistance bands:",
"günstig, leise, kein Platzbedarf, schließen die Lücke beim Ziehen": "cheap, quiet, no space needed, close the gap in pulling",
"Eine Kettlebell:": "One kettlebell:",
"Beine, Hüfte, Rumpf und Kondition mit einem Gerät": "legs, hips, core and cardio with one piece of kit",
"Klimmzugstange:": "Pull-up bar:",
"sehr effektiv, braucht einen passenden Türrahmen": "very effective, needs a suitable door frame",
"Zweite Kettlebell": "Second kettlebell",
"oder verstellbare Kurzhanteln": "or adjustable dumbbells",
"Ein Set langer Bänder mit Türanker. Damit gehen Band-Rudern und Pull-Aparts, später auch Übungen für Schultern und Beine.": "A set of long bands with a door anchor. That allows band rows and pull-aparts, later also exercises for shoulders and legs.",
"Ohne Kauf: Der gefüllte Rucksack funktioniert für Goblet Squats als Übergang.": "Without buying: a loaded backpack works for goblet squats in the meantime.",
"Widerstandsbänder ": "Resistance bands",
"Kettlebell": "Kettlebell",
"Bereit": "Ready",
"Gleich geht's los. Drei Pieptöne, dann Start.": "Starting soon. Three beeps, then go.",
"Zähl mit. Danach trägst du die Zahl ein.": "Count along. Afterwards you enter the number.",
"Irgendwo tippen, wenn es nicht mehr sauber geht. Die App hat mitgezählt.": "Tap anywhere when you can’t keep clean form. The app counted along.",
"saubere Wiederholungen": "clean reps",
"Gemessene Zeit. Du kannst sie korrigieren.": "Measured time. You can correct it.",
"Die App hat mitgezählt. Wenn die letzten nicht mehr sauber waren, zieh sie ab.": "The app counted along. If the last ones weren’t clean, subtract them.",
"Wie viele saubere Wiederholungen hast du geschafft?": "How many clean reps did you manage?",
"Speichern und weiter": "Save and continue",
"Speichern und auswerten": "Save and evaluate",
"Erhol dich vorher kurz, etwa eine Minute. Die App wartet, bis du startest.": "Rest briefly first, about a minute. The app waits until you start.",
"Letztes Mal Maximum erreicht.": "Maximum reached last time.",
"Probier die schwerere Variante, dann sagt der Test wieder etwas aus.": "Try the harder version so the test tells you something again.",
"Einstufung gespeichert": "Fitness test saved",
"Wiederholungstest gespeichert": "Repeat test saved",
"Geschafft!": "Done!",
"Vorher → jetzt": "Before → now",
"Deine Startwerte": "Your starting values",
"Was das fürs Training heißt": "What this means for your workouts",
"Das sind deine Startwerte. In 4–6 Wochen fragt die App nach einem Wiederholungstest, dann siehst du den Unterschied.": "These are your starting values. In 4–6 weeks the app will ask for a repeat test, then you’ll see the difference.",
"Trainingsstände, die du dir seit dem letzten Test erarbeitet hast, bleiben erhalten. Der Test hebt sie nur an, wenn er mehr zeigt.": "Training levels you’ve built since the last test are kept. The test only raises them if it shows more.",
"Körperwerte aktualisieren?": "Update body measurements?",
"Freiwillig. Passt gut zum Test, dann siehst du beides im Vergleich.": "Optional. Fits well with the test, then you’ll see both compared.",
"Körperwerte im Verlauf": "Body measurements over time",
"Ziehen wurde nicht getestet": "Pulling wasn’t tested",
"Zum ersten Trainingsvorschlag": "To your first workout",
"Zum Training": "To your workout",
"Andere Variante als beim letzten Test.": "Different version than last test.",
"Diesmal im Takt, vorher frei: nur bedingt vergleichbar.": "Paced this time, free last time: only partly comparable.",
"Aufstieg": "Step up",
"Variante": "Version",
"gleich": "same",
"weiter": "further",
"weniger": "less",
"Max.": "Max.",
"Liegestütze": "Push-ups",
"Knie-Liegestütze": "Knee push-ups",
"Unterarmstütz": "Forearm Plank",
"Seitstütz": "Side Plank",
"Stütz": "Plank",
"Glute Bridge": "Glute Bridge",
"Einbeinige Glute Bridge": "Single-Leg Glute Bridge",
"Einbeinstand, Augen zu": "Single-leg stand, eyes closed",
"Vorbeuge": "Forward bend",
"Weniger ": "Less",
"Gleichgewicht ausbaufähig: Ausfallschritte trainieren es mit.": "Balance has room to improve: lunges train it too.",
"Gute Beweglichkeit in der Beinrückseite.": "Good flexibility in the back of the legs.",
"Beinrückseite eher fest: Mobilitätsübungen kommen öfter dran.": "Back of the legs rather tight: mobility exercises will come up more often.",
"Start mit Dead Bug, der Stütz kommt später dazu.": "Start with Dead Bug, the plank comes later.",
"Good Morning ist freigeschaltet.": "Good Morning is unlocked.",
"Mit Kettlebell geht es zum Goblet Squat weiter.": "With a kettlebell you move on to the goblet squat.",
"Beim nächsten Test kannst du den Seitstütz wählen.": "In the next test you can choose the side plank.",
"Beim nächsten Test kannst du die einbeinige Variante wählen.": "In the next test you can choose the single-leg version.",
"Willkommen bei Mattenzeit": "Welcome to Mattenzeit",
"Kurz zu dir": "About you",
"Vier kurze Schritte, alles außer dem Ziel ist freiwillig. Danach schlägt die App passende Trainings vor.": "Four short steps, everything except your goal is optional. Then the app suggests suitable workouts.",
"Wie dürfen wir dich nennen?": "What should we call you?",
"Was sind deine Ziele?": "What are your goals?",
"Bis zu 3 Ziele. Das zuerst gewählte (★) ist dein Schwerpunkt, die anderen fließen schwächer ein.": "Up to 3 goals. The first one chosen (★) is your focus, the others count less.",
"Wie oft pro Woche ist realistisch?": "How often per week is realistic?",
"Feste Tage gibt es nicht. Verpasst du einen, verschiebt sich einfach alles.": "There are no fixed days. If you miss one, everything simply shifts.",
"Erst mal mit Beispieldaten umschauen": "Look around with sample data first",
"Freiwillig": "Optional",
"Körperwerte ": "Body measurements",
"Damit siehst du später Veränderungen. Die App fragt alle 4–6 Wochen wieder nach. Du kannst alles leer lassen.": "This lets you see changes later. The app asks again every 4–6 weeks. You can leave everything empty.",
"Morgens, vor dem Frühstück. Maßband waagerecht auf Höhe des Bauchnabels, nicht einschnüren. Normal ausatmen und dann ablesen. Immer gleich messen, sonst schwanken die Werte stärker als dein Bauch.": "In the morning, before breakfast. Tape level at belly-button height, not too tight. Breathe out normally, then read it. Always measure the same way, otherwise the values vary more than your waist.",
"Der Bauchumfang sagt oft mehr als das Gewicht: Wer Muskeln aufbaut und Fett verliert, wiegt manchmal gleich viel, aber der Umfang sinkt.": "Waist often tells you more than weight: if you build muscle and lose fat, you may weigh the same, but your waist shrinks.",
"Damit nichts wehtut": "So nothing hurts",
"Einschränkungen und Ausrüstung": "Limitations and equipment",
"Hast du Beschwerden an …": "Do you have problems with …",
"Übungen, die diese Stelle stark belasten, lässt die App dann weg oder nimmt eine leichtere Variante. Das ersetzt keine ärztliche Abklärung.": "The app then leaves out exercises that put a lot of strain on that area or uses an easier version. This doesn’t replace seeing a doctor.",
"Was hast du zu Hause?": "What do you have at home?",
"Kettlebells ": "Kettlebells",
"(alle Gewichte antippen, die du hast)": "(tap all the weights you have)",
"Eine Yogamatte reicht. Alles andere ist ein Plus.": "A yoga mat is enough. Everything else is a bonus.",
"Letzter Schritt": "Last step",
"Einstufungstest": "Fitness test",
"Statt mit Standardwerten zu raten, testest du einmal kurz, wo du stehst. Das ist gleichzeitig dein erstes Training. Dauert etwa 10 Minuten.": "Instead of guessing with default values, you briefly test where you stand. It also counts as your first workout. Takes about 10 minutes.",
"60 Sekunden": "60 seconds",
"Zeit messen": "Timed",
"Auswahl": "Choice",
"Maximale Wiederholungen": "Max reps",
"Zwischen den Tests ist Pause, so lange du willst. Die Ergebnisse legen Startstufe und Startmenge pro Bewegungsmuster fest. Wiederholung in 4–6 Wochen.": "Rest as long as you like between tests. The results set the starting level and volume per movement pattern. Repeat in 4–6 weeks.",
"Test starten": "Start test",
"Später, mit Standardwerten": "Later, with default values",
"Vorname ": "First name",
"Los.": "Go.",
"Weiter geht's.": "Let's carry on.",
"Weiter geht's mit der Pause.": "Back to your rest.",
"Gut. Wie viele waren es?": "Good. How many was that?",
"Stopp. Wie viele waren es?": "Stop. How many was that?",
"Seite wechseln.": "Switch sides.",
"Seite wechseln": "Switch sides",
"Und los.": "And go.",
"Jetzt kommt die letzte Runde.": "Now the last round.",
"Lernsatz, etwas leichter.": "Learning set, a bit easier.",
"Geschafft. Das war dein Training. Gut gemacht.": "Done. That was your workout. Well done.",
"Test abgeschlossen. Gut gemacht.": "Test complete. Well done.",
"Test abgeschlossen. Schau dir den Vergleich an.": "Test complete. Have a look at the comparison.",
"Ton ist an. So klingen die Ansagen.": "Sound is on. This is how the voice sounds.",
"Stark, Maximum erreicht. Mehr braucht der Test nicht.": "Strong, maximum reached. The test doesn’t need more.",
"Auf ein Bein stellen. Bei Los Augen zu.": "Stand on one leg. Close your eyes on go.",
"Gut.": "Good.",
"Erhol dich kurz.": "Rest briefly.",
"Noch 5": "5 left",
"Die Stimme zählt mit.": "The voice counts along.",
"Neue Version verfügbar.": "New version available.",
"Neu laden": "Reload",
"Training mit Liegestützen": "Push-up workouts",
"Enthält Beispieldaten. Mit dem Einstufungstest startest du mit deinen eigenen Werten.": "Contains sample data. The fitness test gets you started with your own values.",
"Trainings": "workouts",
"Wiederholungen": "reps",
"„Noch 20 Sekunden“ in Pausen und Zeitübungen": "“20 seconds left” during rests and timed exercises",
"Trainings mit Mattenzeit": "Mattenzeit workouts"
},
rx: [
["^★ (Get fitter overall|More strength|More mobile|Stronger back|Lose weight)$","★ $1"],
[
"^[\\d★ –]+( s)?( – [\\d★]+( s)?)*( reps| seconds)?( per side)?(, hold \\d+ s (at the top|at the bottom|at the back|out wide|extended))?$",
"$&"
],
[
"^\\d{1,2} (January|February|March|April|May|June|July|August|September|October|November|December)$",
"$&"
],
[
"^(approx\\. )?\\d+ kcal$",
"$&"
],
[
"^New best: .+ \\d+$",
"$&"
],
[
"^Einstufungstest gemacht$",
"Took the fitness test"
],
[
"^Seite (\\d+) von (\\d+)$",
"Side $1 of $2"
],
[
"^Start: (.+)$",
"Start: $1"
],
[
"^(\\d+)× trainiert$",
"trained $1×"
],
[
"^Vorbeuge: (.+)$",
"Forward bend: $1"
],
[
"^· hold \\d+ s (at the top|at the bottom|at the back|out wide|extended)$",
"$&"
],
[
"^best \\d+$",
"$&"
],
[
"^hold \\d+ s (at the top|at the bottom|at the back|out wide|extended)\\.$",
"$&"
],
[
"^[A-Z][A-Za-z ]+ → [A-Z][A-Za-z ]+$",
"$&"
],
[
"^.+ now holds \\d+ s$",
"$&"
],
[
"^Stepped up: .+ unlocked$",
"$&"
],
[
"^.+ is now solid$",
"$&"
],
[
"^gleich, (\\d+) Wiederholungen$",
"same, $1 reps"
],
[
"^gleich, (\\d+) Sekunden$",
"same, $1 seconds"
],
[
"^Im Zirkel, ausgewählt nach dem, was in den letzten (\\d+) Tagen zu kurz kam\\.$",
"As a circuit, chosen by what fell short in the last $1 days."
],
[
"^Höchstens (\\d+) neue Übungen pro Einheit\\.$",
"At most $1 new exercises per session."
],
[
"^Wegen deiner Beschwerden ausgelassen: (.+)\\.$",
"Left out because of your problems: $1."
],
[
"^günstig\\. Unter 0,5 gilt als günstig( \\(ab 50 bis etwa 0,6\\))?\\. Sagt mehr über Bauchfett aus als der BMI\\.$",
"favourable. Below 0.5 counts as favourable. Says more about belly fat than BMI."
],
[
"^erhöht\\. Unter 0,5 gilt als günstig( \\(ab 50 bis etwa 0,6\\))?\\. Sagt mehr über Bauchfett aus als der BMI\\.$",
"raised. Below 0.5 counts as favourable. Says more about belly fat than BMI."
],
[
"^deutlich erhöht\\. Unter 0,5 gilt als günstig( \\(ab 50 bis etwa 0,6\\))?\\. Sagt mehr über Bauchfett aus als der BMI\\.$",
"clearly raised. Below 0.5 counts as favourable. Says more about belly fat than BMI."
],
[
"^Untergewicht \\(18,5–24,9 gilt als normal\\)\\. Unterscheidet nicht zwischen Muskeln und Fett\\.$",
"Underweight (18.5–24.9 counts as normal). Doesn’t distinguish between muscle and fat."
],
[
"^Normalgewicht \\(18,5–24,9 gilt als normal\\)\\. Unterscheidet nicht zwischen Muskeln und Fett\\.$",
"Normal weight (18.5–24.9 counts as normal). Doesn’t distinguish between muscle and fat."
],
[
"^Übergewicht \\(18,5–24,9 gilt als normal\\)\\. Unterscheidet nicht zwischen Muskeln und Fett\\.$",
"Overweight (18.5–24.9 counts as normal). Doesn’t distinguish between muscle and fat."
],
[
"^Adipositas \\(18,5–24,9 gilt als normal\\)\\. Unterscheidet nicht zwischen Muskeln und Fett\\.$",
"Obesity (18.5–24.9 counts as normal). Doesn’t distinguish between muscle and fat."
],
[
"^[-+]?[\\d.,]+\\+? ?(s|cm|kg)?( → [-+]?[\\d.,]+\\+? ?(s|cm|kg)?)?$",
"$&"
],
[
"^\\d+ × \\d+( s)?( reps| seconds)?( per side)?(, hold \\d+ s (at the top|at the bottom|at the back|out wide|extended))?$",
"$&"
],
[
"^(reps|seconds)( per side)?(, hold \\d+ s (at the top|at the bottom|at the back|out wide|extended))?$",
"$&"
],
[
"^hold \\d+ s (at the top|at the bottom|at the back|out wide|extended)$",
"$&"
],
[
"^(Monday|Tuesday|Wednesday|Thursday|Friday|Saturday|Sunday)(,? \\d+ [A-Z][a-z]+)?$",
"$&"
],
[
"^(\\d+) Min\\.$",
"$1 min"
],
[
"^(\\d+) Min\\. trainiert$",
"$1 min trained"
],
[
"^ca\\. (\\d+) Min\\.$",
"approx. $1 min"
],
[
"^(\\d+) Sekunden$",
"$1 seconds"
],
[
"^(\\d+) Wiederholungen$",
"$1 reps"
],
[
"^(\\d+) Wiederholungen\\.$",
"$1 reps."
],
[
"^(\\d+) Trainings$",
"$1 workouts"
],
[
"^1 Training$",
"1 workout"
],
[
"^(\\d+) Trainings gespeichert$",
"$1 workouts saved"
],
[
"^1 Training gespeichert$",
"1 workout saved"
],
[
"^(\\d+) Wochen$",
"$1 weeks"
],
[
"^1 Woche$",
"1 week"
],
[
"^(\\d+) Übungen$",
"$1 exercises"
],
[
"^(\\d+) von (\\d+) Trainings diese Woche$",
"$1 of $2 workouts this week"
],
[
"^diese Woche (\\d+) von (\\d+) Trainings$",
"this week $1 of $2 workouts"
],
[
"^(\\d+) Übungen · (\\d+) Runden$",
"$1 exercises · $2 rounds"
],
[
"^(\\d+) Übungen · 1 Runde$",
"$1 exercises · 1 round"
],
[
"^1 Übung ist neu oder noch in Übung\\. Schau sie dir einmal in Ruhe an, dann musst du später nicht auf den Bildschirm schauen\\. Dauert etwa (\\d+) Min\\.$",
"1 exercise is new or still being learned. Take a calm look once so you won’t need to look at the screen later. Takes about $1 min."
],
[
"^(\\d+) Übungen sind neu oder noch in Übung\\. Schau sie dir einmal in Ruhe an, dann musst du später nicht auf den Bildschirm schauen\\. Dauert etwa (\\d+) Min\\.$",
"$1 exercises are new or still being learned. Take a calm look once so you won’t need to look at the screen later. Takes about $2 min."
],
[
"^(\\d+)/(\\d+) verstanden$",
"$1/$2 understood"
],
[
"^Erst 1 Übung kennenlernen$",
"First get to know 1 exercise"
],
[
"^Erst (\\d+) Übungen kennenlernen$",
"First get to know $1 exercises"
],
[
"^(\\d+)–(\\d+) Stärken$",
"$1–$2 strengths"
],
[
"^ca\\. (\\d+)–(\\d+) €$",
"approx. €$1–$2"
],
[
"^\\(([-+]?[\\d,.]+) (cm|kg) seit Start\\)$",
"($1 $2 since start)"
],
[
"^\\(statt (\\d+)\\)$",
"(instead of $1)"
],
[
"^\\(statt (\\d+)\\) pro Seite$",
"(instead of $1) per side"
],
[
"^([-+]?[\\d,.]+) cm seit (.+)$",
"$1 cm since $2"
],
[
"^/Seite$",
"/side"
],
[
"^Seit (.+)\\.$",
"Since $1."
],
[
"^gleich, (\\d+) (reps|seconds)$",
"same, $1 $2"
],
[
"^(\\d+) (reps|seconds)$",
"$1 $2"
],
[
"^(\\d+) s halten$",
"hold $1 s"
],
[
"^Übung (\\d+) von (\\d+)$",
"Exercise $1 of $2"
],
[
"^Runde (\\d+) von (\\d+)$",
"Round $1 of $2"
],
[
"^Test (\\d+) von (\\d+)$",
"Test $1 of $2"
],
[
"^Als Nächstes$",
"Next"
],
[
"^Letzte Übung$",
"Last exercise"
],
[
"^(.+) · neu$",
"$1 · new"
],
[
"^Leichter: (.+)$",
"Easier: $1"
],
[
"^Schwerer: (.+)$",
"Harder: $1"
],
[
"^Braucht: (.+)$",
"Needs: $1"
],
[
"^Start: (.+) · (\\d+)× trainiert$",
"Start: $1 · trained $2×"
],
[
"^bleibt bei (\\d+) Wdh\\.$",
"stays at $1 reps"
],
[
"^bleibt bei (\\d+) s$",
"stays at $1 s"
],
[
"^(\\d+) → (\\d+) Wdh\\.$",
"$1 → $2 reps"
],
[
"^(\\d+) → (\\d+) Wdh\\. · Halten (\\d+) → (\\d+) s$",
"$1 → $2 reps · hold $3 → $4 s"
],
[
"^bleibt bei (\\d+) Wdh\\. · Halten (\\d+) → (\\d+) s$",
"stays at $1 reps · hold $2 → $3 s"
],
[
"^Gesamt (\\d+)–(\\d+) von (\\d+)$",
"Overall $1–$2 of $3"
],
[
"^Kniebeugen in (\\d+) s$",
"Squats in $1 s"
],
[
"^Obergrenze: (\\d+) Wiederholungen\\.$",
"Limit: $1 reps."
],
[
"^Obergrenze: (\\d+):(\\d+) Minuten\\.$",
"Limit: $1:$2 minutes."
],
[
"^Mehr braucht der Test nicht\\.$",
"The test doesn’t need more."
],
[
"^Letzter Test vom (.+), verglichen mit dem davor$",
"Last test on $1, compared with the one before"
],
[
"^Vom (.+)$",
"On $1"
],
[
"^Zuletzt gemessen am (.+)\\.$",
"Last measured on $1."
],
[
"^(\\d+) Messungen\\.$",
"$1 measurements."
],
[
"^1 Messung\\.$",
"1 measurement."
],
[
"^Wochen zurück ab heute\\.$",
"Weeks back from today."
],
[
"^Ziel: (\\d+) Trainings pro Woche, egal an welchen Tagen\\.$",
"Goal: $1 workouts per week, any days you like."
],
[
"^Sätze pro Bewegungsmuster im Vergleich zum Wochenziel \\((\\d+) Trainings pro Woche\\)\\.$",
"Sets per movement pattern compared with the weekly goal ($1 workouts per week)."
],
[
"^Sätze pro Bewegungsmuster im Vergleich zum Wochenziel \\((\\d+) Trainings pro Woche, Ziele?: (.+)\\)\\.$",
"Sets per movement pattern compared with the weekly goal ($1 workouts per week, goals: $2)."
],
[
"^Balance, letzte (\\d+) Tage$",
"Balance, last $1 days"
],
[
"^Ziele?: (.+) · (\\d+)× pro Woche(.*)$",
"Goals: $1 · $2× per week$3"
],
[
"^Version (.+) · als App gestartet$",
"Version $1 · running as app"
],
[
"^Version ([^ ]+)$",
"Version $1"
],
[
"^Version (.+) · Speicher nicht dauerhaft geschützt$",
"Version $1 · storage not protected"
],
[
"^Version (.+) · Speicher dauerhaft geschützt$",
"Version $1 · storage protected"
],
[
"^Version (.+) · Speicher dauerhaft geschützt · als App gestartet$",
"Version $1 · storage protected · running as app"
],
[
"^Letzte Sicherung: (.+)$",
"Last backup: $1"
],
[
"^vor (\\d+) Tagen$",
"$1 days ago"
],
[
"^\\((heute|gestern)\\)$",
"(today)"
],
[
"^Deine letzte Sicherung ist (\\d+) Tage alt\\.$",
"Your last backup is $1 days old."
],
[
"^Du hast noch keine Sicherung\\.$",
"You don’t have a backup yet."
],
[
"^Ein Tipp, dann im Teilen-Menü „In Dateien sichern“ wählen\\.$",
"One tap, then choose “Save to Files” in the share menu."
],
[
"^Stand vom (.+), (\\d+) Trainings?(.*)\\. Sie ersetzt die Daten auf diesem Gerät\\.$",
"Backup from $1, $2 workouts$3. It replaces the data on this device."
],
[
"^Stand, (\\d+) Trainings?(.*)\\. Sie ersetzt die Daten auf diesem Gerät\\.$",
"Backup, $1 workouts$2. It replaces the data on this device."
],
[
"^Nächster Einstufungstest in (\\d+) Tagen?\\.$",
"Next fitness test in $1 days."
],
[
"^Verglichen mit deinem Test vor (\\d+) Tagen?: (\\d+) von (\\d+) Werten besser\\.$",
"Compared with your test $1 days ago: $2 of $3 values better."
],
[
"^Kopfhörer-Taste: (bereit|nicht aktiv) · zuletzt erkannt: (.+)$",
"Headphone button: ready · last detected: $2"
],
[
"^Ziehen kommt zu kurz \\((\\d+) zu (\\d+) Sätzen gegenüber Drücken\\)\\. Ein Band-Set würde das ändern\\.$",
"Pulling falls short ($1 to $2 sets compared with pushing). A band set would change that."
],
[
"^In den letzten (\\d+) Wochen hast du (\\d+) Sätze Drücken gemacht und (\\d+) Sätze Ziehen\\. Ziehen kräftigt den oberen Rücken und hilft der Haltung, gerade wenn du viel sitzt\\. Ohne Gerät gibt es dafür nur wenige gute Übungen\\.$",
"In the last $1 weeks you did $2 sets of pushing and $3 sets of pulling. Pulling strengthens your upper back and helps your posture, especially if you sit a lot. Without equipment there are only a few good exercises for it."
],
[
"^Kniebeugen schaffst du (\\d+)-mal am Stück\\. Eine Kettlebell mit (\\d+) kg wäre der nächste Schritt\\.$",
"You can do $1 squats in a row. A $2 kg kettlebell would be the next step."
],
[
"^Du schaffst (\\d+) Kniebeugen am Stück\\. Ab etwa (\\d+)–(\\d+) Wiederholungen bringt mehr vom Gleichen kaum noch Kraft\\. Mit Gewicht kannst du gezielt steigern\\. Außerdem deckt der Kettlebell-Swing die Hüftbeuge ab \\(Po, Beinrückseite\\)\\.$",
"You can do $1 squats in a row. Beyond about $2–$3 reps, more of the same hardly builds strength. With weight you can progress deliberately. The kettlebell swing also covers the hip hinge (glutes, hamstrings)."
],
[
"^(\\d+) kg für Goblet Squat und Swing\\. Für Übungen über Kopf ist das anfangs zu schwer, dafür später eher (\\d+) kg dazu\\.$",
"$1 kg for goblet squats and swings. That’s too heavy for overhead exercises at first; later add about $2 kg for those."
],
[
"^Selbsttest: einen Rucksack mit etwa (\\d+) kg \\(zum Beispiel (\\d+) Liter Wasser in Flaschen\\) vor der Brust halten und (\\d+) Kniebeugen machen\\. Gehen alle sauber und die letzten (\\d+)–(\\d+) werden anstrengend, passt das Gewicht\\.$",
"Self-test: hold a backpack of about $1 kg (e.g. $2 litres of water in bottles) in front of your chest and do $3 squats. If all are clean and the last $4–$5 get hard, the weight is right."
],
[
"^Nächstes Mal:$",
"Next time:"
],
[
"^(\\d+) Min\\. trainiert$",
"$1 min trained"
],
[
"^Maximum erreicht\\. Nächste Stufe freigeschaltet: (.+)\\. Du lernst sie vor dem nächsten Training kennen\\.$",
"Maximum reached. Next level unlocked: $1. You’ll get an introduction before your next workout."
],
[
"^Maximum erreicht\\. Die nächste Stufe \\((.+)\\) braucht: (.+)\\.$",
"Maximum reached. The next level ($1) needs: $2."
],
[
"^Nächstes Mal wieder (.+), bis die Kraft da ist\\.$",
"Next time back to $1 until the strength is there."
],
[
"^Gesamt 9–10 von 10$",
"Overall 9–10 out of 10"
],
[
"^(\\d+) Wiederholungen\\. Gut\\.$",
"$1 reps. Good."
],
[
"^(\\d+) seconds\\. Gut\\.$",
"$1 seconds. Good."
],
[
"^1 second\\. Gut\\.$",
"1 second. Good."
],
[
"^Training mit Liegestützen, (\\d+) pro Satz\\.$",
"Train with push-ups, $1 per set."
],
[
"^Stark! Weiter mit normalen Liegestützen, (\\d+) pro Satz\\.$",
"Strong! Move on to regular push-ups, $1 per set."
],
[
"^Du bleibst bei Liegestützen \\((\\d+) pro Satz\\)\\.$",
"You stay with push-ups ($1 per set)."
],
[
"^Knie-Liegestütze, (\\d+) pro Satz\\.$",
"Knee push-ups, $1 per set."
],
[
"^Normale Liegestütze kommen, sobald (\\d+) klappen\\.$",
"Regular push-ups come once you can do $1."
],
[
"^Training mit (\\d+) Kniebeugen pro Satz\\.$",
"Train with $1 squats per set."
],
[
"^Training mit (\\d+) Sekunden Stütz\\.$",
"Train with $1 seconds of plank."
],
[
"^Training mit (\\d+) Sekunden Seitstütz pro Seite\\.$",
"Train with $1 seconds of side plank per side."
],
[
"^Training mit (\\d+) Wiederholungen, oben (\\d+) Sekunden halten\\.$",
"Train with $1 reps, hold $2 seconds at the top."
],
[
"^Training mit (\\d+) Wiederholungen pro Seite, oben (\\d+) s halten\\.$",
"Train with $1 reps per side, hold $2 s at the top."
],
[
"^Ausfallschritte mit (\\d+) pro Seite\\.$",
"Lunges with $1 per side."
],
[
"^(.+)\\. Bereit machen\\.$",
"$1. Get ready."
],
[
"^Nächster Test: (.+)\\. Erhol dich kurz\\.$",
"Next test: $1. Rest briefly."
],
[
"^Geschafft, (.+)!$",
"Done, $1!"
],
[
"^Hallo, (.+)$",
"Hello, $1"
],
[
"^Guten Morgen, (.+)$",
"Good morning, $1"
],
[
"^Guten Abend, (.+)$",
"Good evening, $1"
],
[
"^Los geht's\\. (\\d+) Übungen, (\\d+) Runden, etwa (\\d+) Minuten\\.$",
"Let's go. $1 exercises, $2 rounds, about $3 minutes."
],
[
"^Los geht's\\. (\\d+) Übungen, 1 Runde, etwa (\\d+) Minuten\\.$",
"Let's go. $1 exercises, 1 round, about $2 minutes."
],
[
"^Zum Aufwärmen: (.+)\\.$",
"Warm-up: $1."
],
[
"^Als Nächstes: (.+)\\.$",
"Next: $1."
],
[
"^Letzte Übung: (.+)\\.$",
"Last exercise: $1."
],
[
"^Gut\\. (\\d+) Sekunden Pause\\. Das war Übung (\\d+) von (\\d+)\\.$",
"Good. $1 seconds rest. That was exercise $2 of $3."
],
[
"^Gut\\.$",
"Good."
],
[
"^(\\d+) Sekunden Pause\\.$",
"$1 seconds rest."
],
[
"^Das war Übung (\\d+) von (\\d+)\\.$",
"That was exercise $1 of $2."
],
[
"^Jetzt Runde (\\d+) von (\\d+)\\.$",
"Now round $1 of $2."
],
[
"^In Position\\.$",
"Get into position."
],
[
"^Noch (\\d+) Sekunden$",
"$1 seconds left"
],
[
"^Los\\.$",
"Go."
],
[
"^(Achieved|Erreicht)$",
"Achieved"
]
]
};
