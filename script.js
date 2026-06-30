/* ===========================================================
   FRAMEWORK — app data & logic
   =========================================================== */

/* ---------- Pose icon system (blueprint stick-figure SVGs) ---------- */
/* op codes: L=limb line, J=small joint, H=head, D=dashed reference line, R=dashed support rect */
const POSES = {
  pushup: [['D',8,80,95,80],['L',18,72,24,58],['L',24,58,30,48],['L',30,48,62,44],['L',62,44,78,40],['L',78,40,90,38],
    ['J',18,72],['J',24,58],['J',62,44],['J',78,40],['J',90,38],['L',30,48,26,40],['H',26,40]],
  pike: [['D',8,83,95,83],['L',30,80,38,55],['L',38,55,55,30],['L',55,30,70,55],['L',70,55,85,80],
    ['J',30,80],['J',85,80],['J',55,30],['H',34,62]],
  handstand: [['D',10,89,40,89],['D',75,10,75,90],['L',40,85,45,68],['L',45,68,45,45],['L',45,45,48,10],
    ['J',40,85],['J',45,45],['J',48,10],['H',45,76]],
  rowhoriz: [['D',20,35,80,35],['L',50,35,45,50],['L',45,50,60,65],['L',60,65,80,75],
    ['J',50,35],['J',45,50],['J',80,75],['H',40,46]],
  superman: [['D',10,58,90,58],['L',35,55,65,50],['L',65,50,85,40],['L',35,55,15,45],
    ['J',35,55],['J',65,50],['J',85,40],['J',15,45],['H',70,46]],
  ytw: [['D',10,58,90,58],['L',35,55,65,50],['L',65,50,82,30],['L',35,55,15,45],
    ['J',35,55],['J',65,50],['J',82,30],['J',15,45],['H',70,46]],
  plank: [['D',8,78,95,78],['L',25,72,25,55],['L',25,55,60,50],['L',60,50,92,45],
    ['J',25,72],['J',25,55],['J',60,50],['J',92,45],['H',22,48]],
  sideplank: [['D',8,76,95,76],['L',25,70,25,55],['L',25,55,55,50],['L',55,50,85,48],['L',25,55,15,35],
    ['J',25,70],['J',25,55],['J',85,48],['J',15,35],['H',22,47]],
  deadbug: [['D',10,60,90,60],['L',35,55,65,55],['L',35,55,20,35],['L',35,55,40,45],['L',65,55,85,40],['L',65,55,60,45],
    ['J',35,55],['J',65,55],['J',20,35],['J',85,40],['H',28,52]],
  hollow: [['D',10,60,90,60],['L',40,55,60,55],['L',40,55,20,40],['L',60,55,85,40],
    ['J',40,55],['J',60,55],['J',20,40],['J',85,40],['H',35,52]],
  situp: [['D',10,64,90,64],['L',55,60,35,35],['L',55,60,75,55],['L',75,55,85,62],['L',35,35,25,25],
    ['J',55,60],['J',75,55],['J',85,62],['J',25,25],['H',30,30]],
  squat: [['D',10,85,90,85],['L',45,22,48,48],['L',48,48,40,62],['L',40,62,46,82],['L',45,22,30,35],
    ['J',48,48],['J',40,62],['J',46,82],['J',30,35],['H',45,15]],
  splitsquat: [['D',10,85,90,85],['L',50,20,50,45],['L',50,45,40,65],['L',40,65,38,85],['L',50,45,65,70],['L',65,70,80,82],
    ['J',50,45],['J',40,65],['J',38,85],['J',65,70],['J',80,82],['H',50,14]],
  stepup: [['R',55,60,30,18],['D',10,85,55,85],['L',50,18,50,40],['L',50,40,60,55],['L',60,55,65,60],['L',50,40,45,65],['L',45,65,40,85],
    ['J',50,40],['J',65,60],['J',40,85],['H',50,12]],
  wallsit: [['D',20,10,20,90],['L',22,30,35,55],['L',35,55,55,55],['L',55,55,55,80],['L',22,30,15,45],
    ['J',35,55],['J',55,55],['J',55,80],['J',15,45],['H',22,22]],
  bridge: [['D',10,63,90,63],['L',20,60,50,45],['L',50,45,70,55],['L',70,55,85,70],
    ['J',20,60],['J',50,45],['J',70,55],['J',85,70],['H',15,58]],
  hipthrust: [['R',3,55,22,8],['D',10,70,90,70],['L',20,58,50,38],['L',50,38,70,52],['L',70,52,85,68],
    ['J',20,58],['J',50,38],['J',70,52],['J',85,68],['H',13,56]],
  calfraise: [['D',10,88,90,88],['L',50,22,50,84],['L',46,88,54,84],
    ['J',50,48],['J',50,84],['H',50,15]],
  balance: [['D',10,88,90,88],['L',50,45,50,65],['L',50,65,50,85],['L',50,45,60,60],['L',60,60,58,50],['L',50,22,30,28],['L',50,22,70,28],
    ['J',50,45],['J',50,85],['J',58,50],['H',50,15]],
  stepdown: [['R',30,55,25,15],['D',10,85,90,85],['L',45,18,45,40],['L',45,40,45,55],['L',45,40,60,60],['L',60,60,70,82],
    ['J',45,40],['J',45,55],['J',70,82],['H',45,12]],
  pistol: [['D',10,88,90,88],['L',45,25,45,50],['L',45,50,35,68],['L',35,68,33,85],['L',45,50,80,52],['L',45,25,65,30],
    ['J',45,50],['J',35,68],['J',33,85],['J',80,52],['H',45,18]],
  lateral: [['D',10,88,90,88],['L',50,20,50,45],['L',50,45,30,65],['L',30,65,25,85],['L',50,45,80,80],
    ['J',50,45],['J',30,65],['J',25,85],['J',80,80],['H',50,13]],
  nordic: [['R',75,78,15,8],['D',15,85,60,85],['L',60,80,50,65],['L',50,65,35,45],['L',35,45,15,40],
    ['J',60,80],['J',50,65],['J',15,40],['H',28,38]],
  dip: [['R',12,55,18,6],['D',10,85,90,85],['L',20,58,28,70],['L',28,70,38,58],['L',50,65,70,68],['L',70,68,88,66],['L',38,58,50,65],
    ['J',20,58],['J',28,70],['J',38,58],['J',88,66],['H',32,50]],
  isocurl: [['L',50,25,58,40],['L',58,40,50,50],['L',45,25,42,45],['L',42,45,50,55],['L',48,50,48,85],
    ['J',50,25],['J',58,40],['J',50,50],['J',50,55],['J',48,85],['H',48,15]],
  cossack: [['D',10,88,90,88],['L',50,28,50,55],['L',50,55,28,70],['L',28,70,22,85],['L',50,55,82,80],
    ['J',50,55],['J',28,70],['J',22,85],['J',82,80],['H',50,20]],
  shrimp: [['D',10,88,90,88],['L',45,22,45,45],['L',45,45,40,68],['L',40,68,38,85],['L',45,45,60,55],['L',60,55,65,40],['L',45,22,60,30],['L',60,30,65,38],
    ['J',45,45],['J',40,68],['J',65,40],['H',35,30]],
  generic: [['D',10,85,90,85],['L',50,20,50,80],['L',50,40,30,55],['L',50,40,70,55],
    ['J',50,40],['J',50,80],['H',50,14]],
};

function poseSVG(key) {
  // Simple, friendly stick-figure pictograms — rounded lines, a single
  // accent color, and no technical/blueprint clutter (no dashed
  // reference lines or measurement boxes), so each pose reads at a glance.
  const ops = POSES[key] || POSES.generic;
  let inner = '';
  ops.forEach(op => {
    if (op[0] === 'L') inner += `<line x1="${op[1]}" y1="${op[2]}" x2="${op[3]}" y2="${op[4]}" stroke="var(--accent)" stroke-width="5" stroke-linecap="round"/>`;
    else if (op[0] === 'J') inner += `<circle cx="${op[1]}" cy="${op[2]}" r="3" fill="var(--surface)" stroke="var(--accent)" stroke-width="2.5"/>`;
    else if (op[0] === 'H') inner += `<circle cx="${op[1]}" cy="${op[2]}" r="7.5" fill="var(--amber)" stroke="var(--surface)" stroke-width="2"/>`;
    // 'D' (reference line) and 'R' (reference box) ops are intentionally
    // skipped here — they added technical-drawing noise without helping
    // anyone understand the movement.
  });
  return `<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">${inner}</svg>`;
}

/* ---------- Muscle group metadata ---------- */
const GROUPS = [
  { key: 'chest', label: 'Chest' },
  { key: 'back', label: 'Back' },
  { key: 'shoulders', label: 'Shoulders' },
  { key: 'arms', label: 'Arms' },
  { key: 'core', label: 'Core' },
  { key: 'legs', label: 'Legs & Knees' },
];

const SUBGROUP_LABELS = {
  triceps: 'Triceps', biceps: 'Biceps',
  quads: 'Quads', 'post-chain': 'Hamstrings & Glutes', calves: 'Calves', stability: 'Knee Stability',
};

/* ---------- Exercise database ---------- */
const EXERCISES = [
  // ---------------- CHEST ----------------
  { id: 'incline-pushup', name: 'Incline Push-up', group: 'chest', level: 'beginner', pose: 'pushup',
    targets: ['Chest', 'Triceps', 'Shoulders'], setsReps: '3 x 10-15',
    instructions: ['Place hands on a stable elevated surface (couch arm, stairs, sturdy table) shoulder-width apart.', 'Walk feet back so your body forms a straight line from head to heel.', 'Lower your chest toward the surface with elbows at ~45°, then press back up.'],
    cues: ['Keep a straight line from shoulders to ankles — no sagging hips.', 'Squeeze your glutes and brace your core throughout.', 'Lower until your upper arm is roughly parallel to the floor.'],
    mistakes: ['Letting the hips sag or pike up.', 'Flaring elbows straight out to the sides.', 'Only doing a partial range of motion.'],
    progression: 'Once 3 x 15 feels easy with strict form, lower the incline (use a shorter surface) until you can do them flat on the floor.' },
  { id: 'standard-pushup', name: 'Standard Push-up', group: 'chest', level: 'intermediate', pose: 'pushup',
    targets: ['Chest', 'Triceps', 'Shoulders', 'Core'], setsReps: '3 x 8-12',
    instructions: ['Hands on the floor just outside shoulder width, body in a straight plank line.', 'Lower your chest to within an inch of the floor, elbows ~45° from your torso.', 'Drive through your palms to return to the top.'],
    cues: ['Brace your abs like you\'re about to be poked in the stomach.', 'Keep your neck neutral — eyes slightly ahead of your hands, not straight down.', 'Full lockout at the top without flaring your shoulder blades.'],
    mistakes: ['Letting the hips drop (banana back).', 'Flaring elbows to 90° (shoulder strain).', 'Rushing the descent instead of controlling it.'],
    progression: 'Add 1-2 reps per session. Once you can do 3 x 12-15 strict reps, move to Decline or Diamond Push-ups.' },
  { id: 'diamond-pushup', name: 'Diamond Push-up', group: 'chest', level: 'intermediate', pose: 'pushup',
    targets: ['Triceps', 'Inner Chest'], setsReps: '3 x 6-10',
    instructions: ['Form a diamond/triangle with your thumbs and index fingers under your chest.', 'Lower your chest to your hands keeping elbows tracking back, not out.', 'Press back up to full lockout.'],
    cues: ['Keep elbows tucked close to your ribs.', 'Core tight — this variation tends to pull your hips down.'],
    mistakes: ['Letting elbows flare wide, turning it into a regular push-up.', 'Sagging hips under the higher triceps demand.'],
    progression: 'Build to 3 x 12 clean reps before adding Decline Diamond Push-ups.' },
  { id: 'decline-pushup', name: 'Decline Push-up', group: 'chest', level: 'intermediate', pose: 'pushup',
    targets: ['Upper Chest', 'Shoulders', 'Triceps'], setsReps: '3 x 8-12',
    instructions: ['Place feet on a stable elevated surface (couch, low step), hands on the floor.', 'Lower your chest toward the floor keeping your body rigid.', 'Press back to full extension.'],
    cues: ['The higher your feet, the harder it gets — start modest.', 'Keep your core braced so your lower back doesn\'t arch.'],
    mistakes: ['Letting the lower back sag under the steeper angle.', 'Using a surface so high it compromises shoulder position.'],
    progression: 'Increase foot elevation gradually, then progress toward Archer Push-ups.' },
  { id: 'archer-pushup', name: 'Archer Push-up', group: 'chest', level: 'advanced', pose: 'pushup',
    targets: ['Chest', 'Triceps', 'Shoulders (unilateral)'], setsReps: '3 x 5-8 per side',
    instructions: ['Start in a wide push-up stance.', 'Lower toward one hand while the other arm stays straight, sliding out to the side.', 'Push back to center using mainly the bent arm.'],
    cues: ['Keep hips square — resist rotating.', 'Think "shift," not "twist."'],
    mistakes: ['Rotating the torso instead of shifting weight.', 'Letting the straight arm bend and share the load.'],
    progression: 'Once both sides feel balanced and controlled, begin one-arm push-up negatives (slow lowers) against a wall or elevated hand position.' },
  { id: 'onearm-progression', name: 'One-Arm Push-up Progression', group: 'chest', level: 'advanced', pose: 'pushup',
    targets: ['Chest', 'Triceps', 'Core (anti-rotation)'], setsReps: '3 x 3-5 negatives per side',
    instructions: ['Place feet wide for a stable base, one hand behind your back.', 'Lower yourself as slowly as possible (aim for 5+ seconds) under control.', 'Use the other hand to assist back up if needed, or reset from the floor.'],
    cues: ['Wide stance and a slight forward hand placement add stability.', 'Keep hips level the entire way down.'],
    mistakes: ['Rushing the eccentric — slow is the entire point of this drill.', 'Twisting the torso to "cheat" the rep.'],
    progression: 'This is a long-term advanced goal — patience and consistent negatives matter more than rep count.' },

  // ---------------- BACK ----------------
  { id: 'superman-hold', name: 'Superman Hold', group: 'back', level: 'beginner', pose: 'superman',
    targets: ['Lower Back', 'Glutes', 'Rear Shoulders'], setsReps: '3 x 20-30 sec hold',
    instructions: ['Lie face down, arms extended overhead.', 'Simultaneously lift your chest, arms, and legs a few inches off the floor.', 'Hold, squeezing your glutes and upper back.'],
    cues: ['Reach long through your fingers and toes rather than overarching your neck.', 'Keep your gaze toward the floor to protect your neck.'],
    mistakes: ['Yanking the head up and back.', 'Bending knees instead of keeping legs long.'],
    progression: 'Extend the hold time, then move to Y-T-W Raises for more controlled range of motion.' },
  { id: 'ytw-raise', name: 'Prone Y-T-W Raises', group: 'back', level: 'beginner', pose: 'ytw',
    targets: ['Rear Delts', 'Mid/Lower Traps', 'Rhomboids'], setsReps: '2 x 10 each position (Y, T, W)',
    instructions: ['Lie face down, arms forming a "Y" overhead — raise and lower.', 'Reposition arms straight out to the sides forming a "T" — raise and lower.', 'Pull elbows to your sides forming a "W" — squeeze shoulder blades together.'],
    cues: ['Small range, big squeeze — this is about control, not height.', 'Keep your ribs down, don\'t arch through the lower back to gain height.'],
    mistakes: ['Using momentum to fling the arms up.', 'Shrugging the shoulders up toward the ears.'],
    progression: 'Add a 1-2 second pause at the top of each position once the basic version feels easy.' },
  { id: 'towel-row', name: 'Table / Towel Row', group: 'back', level: 'intermediate', pose: 'rowhoriz',
    targets: ['Lats', 'Mid Back', 'Biceps'], setsReps: '3 x 8-12',
    instructions: ['Lie under a sturdy, weighted table (or loop a towel around a secure post/banister).', 'Grip the table edge or towel ends with arms extended.', 'Pull your chest up toward the table, leading with your elbows.'],
    cues: ['Keep your body rigid like an inverted plank.', 'Pull your shoulder blades together at the top.'],
    mistakes: ['Using a wobbly or unsecured table — safety check it first.', 'Letting the hips sag.'],
    progression: 'Walk your feet further from the table to increase the angle and difficulty.' },
  { id: 'doorframe-row', name: 'Doorframe Row', group: 'back', level: 'intermediate', pose: 'rowhoriz',
    targets: ['Lats', 'Mid Back', 'Biceps'], setsReps: '3 x 10-15',
    instructions: ['Hold both sides of a sturdy doorframe, lean back with arms extended and heels braced near the base.', 'Pull your chest to the doorframe, elbows driving back and down.', 'Control the return to a full arm extension.'],
    cues: ['The further your feet are from the frame, the harder the pull.', 'Keep a straight line from shoulders to ankles.'],
    mistakes: ['Picking an unstable or hollow door frame.', 'Bending at the hips instead of staying rigid.'],
    progression: 'Walk feet back to increase the lean angle, or slow the eccentric to 3-4 seconds.' },
  { id: 'single-arm-towel-row', name: 'Single-Arm Towel Row', group: 'back', level: 'advanced', pose: 'rowhoriz',
    targets: ['Lats', 'Mid Back (unilateral)', 'Core (anti-rotation)'], setsReps: '3 x 6-10 per side',
    instructions: ['Loop a towel securely around a sturdy table leg or post.', 'Lie back, gripping one end with one arm extended, body rigid.', 'Row your chest toward your hand while resisting rotation.'],
    cues: ['Brace your core hard — this variation wants to twist you.', 'Keep both hips and shoulders square to the ceiling.'],
    mistakes: ['Letting the free side rotate up to help.', 'Using an unsecured anchor — always test it before loading it.'],
    progression: 'If you have access to a pull-up bar, scapular pulls and assisted pull-ups are a natural next step from here.' },

  // ---------------- SHOULDERS ----------------
  { id: 'pike-pushup', name: 'Pike Push-up', group: 'shoulders', level: 'beginner', pose: 'pike',
    targets: ['Shoulders', 'Triceps', 'Upper Chest'], setsReps: '3 x 8-12',
    instructions: ['Start in a downward-dog position, hips high, hands and feet on the floor.', 'Bend your elbows to lower the crown of your head toward the floor.', 'Press back up through your hands.'],
    cues: ['Keep hips high throughout — more vertical torso means more shoulder emphasis.', 'Look toward your feet to keep your neck neutral.'],
    mistakes: ['Letting the hips drop, turning it into a push-up.', 'Flaring elbows too wide.'],
    progression: 'Once 3 x 12 feels easy, elevate your feet to increase the vertical angle.' },
  { id: 'elevated-pike-pushup', name: 'Elevated Pike Push-up', group: 'shoulders', level: 'intermediate', pose: 'pike',
    targets: ['Shoulders', 'Triceps'], setsReps: '3 x 6-10',
    instructions: ['Place your feet on a chair or low step, hands on the floor, hips stacked high.', 'Lower the top of your head toward the floor with control.', 'Press back to the top.'],
    cues: ['The more vertical your torso, the closer this gets to a handstand push-up.', 'Keep your core tight to avoid arching.'],
    mistakes: ['Going so high your form breaks down — raise feet gradually.', 'Rushing the descent.'],
    progression: 'Practice wall-assisted handstand holds to build the confidence and shoulder stability for the next step.' },
  { id: 'wall-handstand-hold', name: 'Wall-Assisted Handstand Hold', group: 'shoulders', level: 'advanced', pose: 'handstand',
    targets: ['Shoulders', 'Triceps', 'Core', 'Balance'], setsReps: '3 x 15-30 sec',
    instructions: ['Kick up to a handstand with your chest facing the wall, or walk your feet up a wall from a plank ("wall walk").', 'Squeeze your glutes and brace your core, pressing actively through your shoulders.', 'Hold, then carefully walk back down.'],
    cues: ['Stack wrists under shoulders under hips — think "tall and tight."', 'Keep breathing — don\'t hold your breath through the hold.'],
    mistakes: ['Overarching the lower back (banana shape).', 'Kicking up wildly without control — build up via wall walks first.'],
    progression: 'Once 30-second holds are comfortable, begin small pike push-up reps from this position (wall handstand push-ups).' },
  { id: 'wall-handstand-pushup', name: 'Wall Handstand Push-up', group: 'shoulders', level: 'advanced', pose: 'handstand',
    targets: ['Shoulders', 'Triceps'], setsReps: '3 x 3-6',
    instructions: ['From a wall-supported handstand, lower your head toward the floor with control.', 'Press back to full lockout.', 'Use a folded towel or pillow under your head for confidence as you learn the range.'],
    cues: ['Move slowly — this is a high-skill movement.', 'Keep elbows tracking roughly forward, not flared wide.'],
    mistakes: ['Losing the wall connection through the hips.', 'Dropping too fast and crashing into the bottom position.'],
    progression: 'A long-term goal — track partial range reps and let full range come gradually.' },

  // ---------------- ARMS ----------------
  { id: 'chair-dip', name: 'Chair / Bench Dip', group: 'arms', sub: 'triceps', level: 'beginner', pose: 'dip',
    targets: ['Triceps', 'Shoulders'], setsReps: '3 x 10-15',
    instructions: ['Sit on the edge of a sturdy chair, hands gripping next to your hips.', 'Walk feet out, slide off the edge, and lower your hips straight down.', 'Bend elbows to ~90°, then press back up.'],
    cues: ['Keep elbows pointing backward, not flaring out.', 'Keep hips close to the chair, not drifting forward.'],
    mistakes: ['Letting shoulders shrug up toward the ears.', 'Using an unstable chair — always check it first.'],
    progression: 'Straighten your legs further out to increase difficulty, then progress to single-leg elevated dips.' },
  { id: 'closegrip-pushup', name: 'Close-Grip Push-up', group: 'arms', sub: 'triceps', level: 'intermediate', pose: 'pushup',
    targets: ['Triceps', 'Chest'], setsReps: '3 x 8-12',
    instructions: ['Hands just inside shoulder width on the floor.', 'Lower your chest with elbows tracking close to your body.', 'Press back to lockout.'],
    cues: ['Keep your core tight to stop the hips from sagging.', 'Think "elbows brushing your ribs."'],
    mistakes: ['Hands too close together (wrist strain) — inside shoulder width is enough.', 'Flaring elbows wide.'],
    progression: 'Build to 3 x 12, then try Diamond Push-ups for an even greater triceps bias.' },
  { id: 'single-leg-dip', name: 'Single-Leg Elevated Dip', group: 'arms', sub: 'triceps', level: 'advanced', pose: 'dip',
    targets: ['Triceps', 'Shoulders'], setsReps: '3 x 6-10',
    instructions: ['Hands on a chair behind you, feet on another elevated surface in front, one leg lifted.', 'Lower your hips straight down between the two surfaces.', 'Press back up without letting the hips drift forward.'],
    cues: ['Keep both supports stable and tested before loading them.', 'Move slow — this is a demanding range of motion.'],
    mistakes: ['Letting the shoulders roll forward at the bottom.', 'Bouncing out of the bottom position.'],
    progression: 'Add a 2-3 second pause at the bottom once form is consistent.' },
  { id: 'iso-curl', name: 'Isometric Self-Resisted Curl', group: 'arms', sub: 'biceps', level: 'beginner', pose: 'isocurl',
    targets: ['Biceps', 'Forearms'], setsReps: '3 x 15-20 sec per arm',
    instructions: ['Grip one hand with the other at chest height.', 'Try to "curl" the bottom hand up while the top hand resists with equal force.', 'Hold the tension without movement, then switch arms.'],
    cues: ['Match the force exactly so there\'s no actual movement.', 'Breathe normally — don\'t hold your breath.'],
    mistakes: ['Letting one hand overpower the other (turns it into a static hold instead of an even contest).', 'Using a weak, half-effort squeeze.'],
    progression: 'Increase hold time toward 30-40 seconds before moving to towel curls.' },
  { id: 'towel-curl', name: 'Towel Curl', group: 'arms', sub: 'biceps', level: 'intermediate', pose: 'isocurl',
    targets: ['Biceps'], setsReps: '3 x 10-12 per arm',
    instructions: ['Stand on the middle of a towel with one foot, grip both ends in one hand.', 'Curl your hand upward, using your foot pressing down as the resistance.', 'Lower with control over 2-3 seconds.'],
    cues: ['Keep your elbow pinned to your side throughout.', 'Control the eccentric — that\'s where most of the growth signal comes from.'],
    mistakes: ['Swinging the torso to help curl the weight.', 'Letting the elbow drift forward.'],
    progression: 'Stand on the towel with more foot pressure or pause for 2 seconds at the top of each rep.' },
  { id: 'doorframe-iso-curl', name: 'Doorframe Isometric Curl (Loaded Hold)', group: 'arms', sub: 'biceps', level: 'advanced', pose: 'isocurl',
    targets: ['Biceps', 'Forearms'], setsReps: '4 x 30-45 sec per arm',
    instructions: ['Stand in a doorframe, press the back of your wrist up under the frame at elbow height.', 'Push upward into the frame as if curling it, holding the contraction.', 'Hold for time, then switch arms.'],
    cues: ['Push hard enough to feel real fatigue by the end of the hold.', 'Keep your elbow angle constant through the hold (~90°).'],
    mistakes: ['Using a doorframe that flexes or isn\'t solid.', 'Changing elbow angle mid-hold, which changes the muscle emphasis.'],
    progression: 'Bodyweight-only biceps work plateaus eventually — a single resistance band turns this into normal curls if you ever want to add equipment.' },

  // ---------------- CORE ----------------
  { id: 'deadbug', name: 'Dead Bug', group: 'core', level: 'beginner', pose: 'deadbug',
    targets: ['Deep Core', 'Hip Flexors (control)'], setsReps: '3 x 8-10 per side',
    instructions: ['Lie on your back, arms reaching to the ceiling, knees bent at 90° above your hips.', 'Slowly extend one arm overhead and the opposite leg out straight, hovering just off the floor.', 'Return to center and switch sides.'],
    cues: ['Press your lower back into the floor the entire time — that\'s the rep.', 'Move slowly; this is a control drill, not a speed drill.'],
    mistakes: ['Letting the lower back arch off the floor.', 'Rushing through reps instead of controlling them.'],
    progression: 'Once smooth and controlled, slow the tempo further (4-5 sec per rep) before progressing to V-ups.' },
  { id: 'plank', name: 'Plank', group: 'core', level: 'beginner', pose: 'plank',
    targets: ['Core', 'Shoulders (isometric)'], setsReps: '3 x 30-45 sec',
    instructions: ['Forearms on the floor, elbows under shoulders, body in a straight line from head to heel.', 'Brace your abs and glutes, keep your gaze down.', 'Hold without sagging or piking.'],
    cues: ['Imagine pulling your elbows toward your toes without moving — that engages the lats and abs together.', 'Keep your neck neutral.'],
    mistakes: ['Letting the hips sag (common) or pike up (less common but also wrong).', 'Holding your breath.'],
    progression: 'Extend hold time, then move toward Hollow Body Holds for a more advanced anti-extension challenge.' },
  { id: 'side-plank', name: 'Side Plank', group: 'core', level: 'beginner', pose: 'sideplank',
    targets: ['Obliques', 'Hips'], setsReps: '3 x 20-30 sec per side',
    instructions: ['Lie on your side, prop up on your forearm with elbow under your shoulder.', 'Stack your feet and lift your hips so your body forms a straight line.', 'Hold, then switch sides.'],
    cues: ['Stack hips directly over each other — don\'t let the top hip roll forward.', 'Reach your top arm to the ceiling for an easy balance check.'],
    mistakes: ['Letting the hips sag toward the floor.', 'Holding the breath through the set.'],
    progression: 'Add a top-leg raise once the basic hold is rock solid for 30+ seconds.' },
  { id: 'bicycle-crunch', name: 'Bicycle Crunch', group: 'core', level: 'intermediate', pose: 'situp',
    targets: ['Rectus Abdominis', 'Obliques'], setsReps: '3 x 16-20 total reps',
    instructions: ['Lie on your back, hands lightly behind your head, knees bent at 90°.', 'Bring one elbow toward the opposite knee while extending the other leg out.', 'Alternate sides in a controlled pedaling motion.'],
    cues: ['Rotate from the ribs, not by yanking on your neck.', 'Slow and controlled beats fast and sloppy here.'],
    mistakes: ['Pulling on the neck with the hands.', 'Going so fast that range of motion shrinks.'],
    progression: 'Slow the tempo to 2 seconds per side before adding more total reps.' },
  { id: 'hollow-hold', name: 'Hollow Body Hold', group: 'core', level: 'intermediate', pose: 'hollow',
    targets: ['Full Core (anti-extension)'], setsReps: '3 x 15-25 sec',
    instructions: ['Lie on your back, press your lower back firmly into the floor.', 'Raise shoulders and legs slightly off the floor, arms reaching overhead.', 'Hold the "banana" shape without your back arching up.'],
    cues: ['The lower your back stays glued to the floor, the better the rep.', 'If your back arches, bend your knees or bring arms down by your sides to regress.'],
    mistakes: ['Letting the lower back lift off the floor (loses the point of the drill).', 'Holding your breath.'],
    progression: 'Extend hold time, then progress to V-ups for a dynamic version of the same pattern.' },
  { id: 'vup', name: 'V-Up', group: 'core', level: 'advanced', pose: 'situp',
    targets: ['Full Core', 'Hip Flexors'], setsReps: '3 x 8-12',
    instructions: ['Lie flat, arms extended overhead, legs straight.', 'Simultaneously lift your torso and legs, reaching hands toward your toes to form a "V".', 'Lower with control back to the start.'],
    cues: ['Lead with your ribs, not your neck.', 'Control the descent — don\'t just flop back down.'],
    mistakes: ['Using momentum to fling up instead of controlled contraction.', 'Bending the knees excessively to cheat the range.'],
    progression: 'Slow the eccentric to 3 seconds, then try single-leg V-ups.' },
  { id: 'leg-raise', name: 'Lying / Hanging Leg Raise', group: 'core', level: 'advanced', pose: 'deadbug',
    targets: ['Lower Abs', 'Hip Flexors'], setsReps: '3 x 8-12',
    instructions: ['Lying version: lie flat, hands under your hips for support, legs straight.', 'Raise both legs to vertical keeping knees mostly straight, then lower slowly without touching down.', 'If you have access to a pull-up bar, the same motion works as a hanging leg raise.'],
    cues: ['Posteriorly tilt your pelvis at the top — think "curl your hips," not just "lift your legs."', 'Control the lowering phase — that\'s where this exercise earns its keep.'],
    mistakes: ['Using momentum/swinging.', 'Arching the lower back off the floor on the lying version.'],
    progression: 'Slow the negative to 4-5 seconds, or stop just short of the floor each rep to keep tension on.' },

  // ---------------- LEGS: QUADS ----------------
  { id: 'wall-sit', name: 'Wall Sit', group: 'legs', sub: 'quads', level: 'beginner', pose: 'wallsit', kneeFocus: true,
    targets: ['Quads', 'Knee Stability (isometric)'], setsReps: '3 x 30-45 sec',
    instructions: ['Back flat against a wall, slide down until knees are bent around 90° (or shallower if that\'s uncomfortable).', 'Keep feet flat, knees tracking over your toes (not caving in).', 'Hold, breathing normally.'],
    cues: ['Press your lower back into the wall the whole time.', 'Knees should track in line with your second toe — watch for inward collapse.'],
    mistakes: ['Letting knees cave inward.', 'Going so deep it becomes painful — a shallower angle is a valid regression.'],
    progression: 'Add 5-10 seconds per week, or try single-leg wall sits once 60 seconds feels easy.' },
  { id: 'bw-squat', name: 'Bodyweight Squat', group: 'legs', sub: 'quads', level: 'beginner', pose: 'squat', kneeFocus: true,
    targets: ['Quads', 'Glutes', 'Hips'], setsReps: '3 x 12-15',
    instructions: ['Stand feet shoulder-width, toes slightly out.', 'Push your hips back and bend your knees to lower down as far as comfortable.', 'Drive through your whole foot to stand back up.'],
    cues: ['Knees track over your toes — avoid letting them collapse inward.', 'Keep your chest tall and weight balanced through the middle of your foot.'],
    mistakes: ['Knees caving in (valgus) on the way up — a key thing to watch for post-ACL.', 'Rising onto the toes/heels lifting off the floor.'],
    progression: 'Once smooth and pain-free for 3 x 15, add a 3-second pause at the bottom, then progress to Split Squats.' },
  { id: 'split-squat', name: 'Split Squat', group: 'legs', sub: 'quads', level: 'intermediate', pose: 'splitsquat', kneeFocus: true,
    targets: ['Quads', 'Glutes', 'Single-Leg Stability'], setsReps: '3 x 10-12 per side',
    instructions: ['Step into a staggered stance, back heel lifted.', 'Lower straight down until both knees are around 90°.', 'Push through your front foot to return to standing.'],
    cues: ['Keep your front knee tracking over your foot, not drifting inward.', 'Keep your torso fairly upright.'],
    mistakes: ['Letting the front knee cave inward at the bottom.', 'Stance too narrow, causing balance issues.'],
    progression: 'Once 3 x 12 per side feels controlled, elevate the back foot (Bulgarian Split Squat).' },
  { id: 'bulgarian-split-squat', name: 'Bulgarian Split Squat', group: 'legs', sub: 'quads', level: 'intermediate', pose: 'splitsquat', kneeFocus: true,
    targets: ['Quads', 'Glutes', 'Single-Leg Stability'], setsReps: '3 x 8-12 per side',
    instructions: ['Rest the top of your back foot on a chair or low step behind you.', 'Lower straight down on the front leg until the back knee nearly touches the floor.', 'Drive through the front heel to stand.'],
    cues: ['Most of your weight should be on the front leg — the back foot is just for balance.', 'Keep the front knee aligned over the foot throughout.'],
    mistakes: ['Letting the front knee drift past the toes excessively or cave inward.', 'Using a chair that\'s too high, causing a hip hinge instead of a squat.'],
    progression: 'This is a key Phase 2-3 Knee Lab movement — once 10-12 controlled reps per side feel solid, see the Knee Lab tab for what comes next.' },
  { id: 'step-up', name: 'Step-Up', group: 'legs', sub: 'quads', level: 'intermediate', pose: 'stepup', kneeFocus: true,
    targets: ['Quads', 'Glutes', 'Balance'], setsReps: '3 x 10-12 per side',
    instructions: ['Stand in front of a sturdy step or low box (start around knee height or lower).', 'Place one foot fully on the step and drive up through that leg without pushing off the bottom foot.', 'Lower back down with control and repeat.'],
    cues: ['Avoid stabbing the back toe down for a push — the working leg should do the lifting.', 'Keep the knee of the stepping leg tracking straight over the foot.'],
    mistakes: ['Using momentum/bouncing off the bottom leg.', 'Box too high, causing the knee to cave to complete the rep.'],
    progression: 'Increase step height gradually, or slow the lowering phase to 3 seconds for more control work.' },
  { id: 'cossack-squat', name: 'Cossack Squat', group: 'legs', sub: 'quads', level: 'advanced', pose: 'cossack', kneeFocus: true,
    targets: ['Quads', 'Adductors', 'Hip Mobility'], setsReps: '3 x 6-10 per side',
    instructions: ['Stand in a wide stance, toes turned slightly out.', 'Shift your weight to one side, bending that knee deeply while the other leg stays straight.', 'Push back through the bent leg to return to center, then repeat on the other side.'],
    cues: ['Keep the bent knee tracking over the foot, not collapsing inward.', 'Keep the straight leg\'s foot flat or allow the heel to lift slightly if your ankle mobility is limited.'],
    mistakes: ['Letting the working knee cave in at end range.', 'Bouncing out of the bottom instead of controlling it.'],
    progression: 'Build depth and control before layering this into Knee Lab Phase 3.' },
  { id: 'shrimp-squat', name: 'Shrimp Squat', group: 'legs', sub: 'quads', level: 'advanced', pose: 'shrimp', kneeFocus: true,
    targets: ['Quads', 'Glutes', 'Single-Leg Strength'], setsReps: '3 x 5-8 per side',
    instructions: ['Stand on one leg, holding the other foot behind you with the same-side hand.', 'Hinge forward slightly and bend the standing knee, lowering your back knee toward the floor.', 'Tap down lightly (or hover just above the floor) and return to standing.'],
    cues: ['Keep the standing knee tracking over the foot.', 'Use your free arm for balance, reaching forward as needed.'],
    mistakes: ['Letting the standing knee cave inward as fatigue sets in.', 'Dropping fast instead of controlling the descent.'],
    progression: 'This is a direct stepping stone to the pistol squat — see the Pistol Squat Progression Ladder in Knee Lab.' },
  { id: 'pistol-squat', name: 'Pistol Squat', group: 'legs', sub: 'quads', level: 'advanced', pose: 'pistol', kneeFocus: true,
    targets: ['Quads', 'Glutes', 'Balance', 'Ankle Mobility'], setsReps: '3 x 3-5 per side',
    instructions: ['Stand on one leg, extend the other leg straight out in front of you.', 'Lower under control, keeping the extended leg off the floor and your standing heel down.', 'Push through your standing foot to return to full standing.'],
    cues: ['Keep the knee tracking over (not caving past) your toes.', 'Drive through the whole foot, especially the heel.'],
    mistakes: ['Heel lifting off the floor (often an ankle mobility limiter).', 'Knee collapsing inward near the bottom.'],
    progression: 'Don\'t jump straight to this — work the full Pistol Squat Progression Ladder in the Knee Lab tab, especially given your surgical history.' },

  // ---------------- LEGS: HAMSTRINGS & GLUTES ----------------
  { id: 'glute-bridge', name: 'Glute Bridge', group: 'legs', sub: 'post-chain', level: 'beginner', pose: 'bridge', kneeFocus: true,
    targets: ['Glutes', 'Hamstrings', 'Lower Back'], setsReps: '3 x 12-15',
    instructions: ['Lie on your back, knees bent, feet flat hip-width apart.', 'Drive through your heels to lift your hips until your body forms a straight line knee-to-shoulder.', 'Squeeze your glutes at the top, then lower with control.'],
    cues: ['Push through your heels, not your toes.', 'Avoid overarching the lower back at the top — stop at a straight line.'],
    mistakes: ['Pushing through the toes instead of heels (overworks the quads).', 'Going too high and hyperextending the lower back.'],
    progression: 'Add a 2-second pause at the top, then progress to Single-Leg Glute Bridges.' },
  { id: 'donkey-kick', name: 'Donkey Kick / Glute Kickback', group: 'legs', sub: 'post-chain', level: 'beginner', pose: 'bridge', kneeFocus: true,
    targets: ['Glutes'], setsReps: '3 x 12-15 per side',
    instructions: ['Start on hands and knees.', 'Keeping the knee bent at roughly 90°, kick one heel up toward the ceiling.', 'Squeeze at the top, then lower with control without letting the knee touch down.'],
    cues: ['Drive from the glute, not the lower back.', 'Avoid arching the spine to gain height.'],
    mistakes: ['Using back extension instead of hip extension to lift the leg.', 'Going too fast and using momentum.'],
    progression: 'Add a 2-second hold at the top, or progress to Single-Leg Glute Bridges for a more knee-friendly variation.' },
  { id: 'single-leg-glute-bridge', name: 'Single-Leg Glute Bridge', group: 'legs', sub: 'post-chain', level: 'intermediate', pose: 'bridge', kneeFocus: true,
    targets: ['Glutes', 'Hamstrings', 'Single-Leg Stability'], setsReps: '3 x 10-12 per side',
    instructions: ['Lie on your back, one knee bent and foot flat, the other leg extended straight.', 'Drive through the planted heel to lift your hips, keeping both hips level.', 'Lower with control and repeat, then switch sides.'],
    cues: ['Keep both hips square — don\'t let the unsupported side drop.', 'Squeeze the glute at the top rather than just lifting higher.'],
    mistakes: ['Letting the opposite hip rotate or dip.', 'Arching through the lower back instead of using the glute.'],
    progression: 'Once 12 controlled reps per side feels easy, add a 2-second pause at the top, or move to Hip Thrusts for more range.' },
  { id: 'hip-thrust', name: 'Hip Thrust (Shoulders Elevated)', group: 'legs', sub: 'post-chain', level: 'intermediate', pose: 'hipthrust', kneeFocus: true,
    targets: ['Glutes', 'Hamstrings'], setsReps: '3 x 10-15',
    instructions: ['Rest your upper back on a couch or sturdy bench, feet flat on the floor, knees bent.', 'Drop your hips down, then drive them up until your torso is parallel to the floor.', 'Squeeze your glutes hard at the top, then lower with control.'],
    cues: ['Tuck your chin slightly and keep your ribs down to avoid overarching.', 'Drive through your heels.'],
    mistakes: ['Using a surface that\'s unstable or too high.', 'Hyperextending the lower back at the top instead of stopping at a straight line.'],
    progression: 'Add a 2-second pause at the top, or try single-leg hip thrusts once double-leg feels easy.' },
  { id: 'single-leg-rdl', name: 'Single-Leg Romanian Deadlift', group: 'legs', sub: 'post-chain', level: 'intermediate', pose: 'balance', kneeFocus: true,
    targets: ['Hamstrings', 'Glutes', 'Balance', 'Knee Stability'], setsReps: '3 x 8-10 per side',
    instructions: ['Stand on one leg with a soft bend in the knee.', 'Hinge at the hip, reaching your hands toward the floor as your other leg extends straight back.', 'Keep your back flat, then drive your hips forward to return to standing.'],
    cues: ['Think "close a car door with your heel" behind you, not "kick up" — the movement is a hinge, not a kick.', 'Keep a slight, consistent bend in the standing knee throughout.'],
    mistakes: ['Rounding the lower back to reach further.', 'Letting the standing knee wobble or cave inward.'],
    progression: 'One of the best ACL-friendly posterior chain and balance movements — increase range and control before adding any load.' },
  { id: 'nordic-curl', name: 'Nordic Curl Negative', group: 'legs', sub: 'post-chain', level: 'advanced', pose: 'nordic', kneeFocus: true,
    targets: ['Hamstrings (eccentric strength)'], setsReps: '3 x 4-6',
    instructions: ['Kneel on a cushioned surface, anchor your ankles securely under a heavy couch or have someone hold them.', 'Keeping your hips extended and body in a straight line, lean forward as slowly as possible.', 'Catch yourself with your hands at the bottom and push back to the kneeling position.'],
    cues: ['Resist with your hamstrings the entire way down — the slower the better.', 'Keep your hips extended; don\'t let them fold first.'],
    mistakes: ['Letting the hips bend before the torso lowers (turns it into a different movement).', 'Dropping uncontrolled instead of resisting.'],
    progression: 'This is an advanced hamstring exercise — start with very short controlled ranges and build up over weeks. Strong, balanced hamstrings support knee stability significantly.' },

  // ---------------- LEGS: CALVES ----------------
  { id: 'calf-raise', name: 'Standing Calf Raise', group: 'legs', sub: 'calves', level: 'beginner', pose: 'calfraise',
    targets: ['Calves'], setsReps: '3 x 15-20',
    instructions: ['Stand with feet hip-width, near a wall for light balance support if needed.', 'Rise up onto the balls of your feet as high as possible.', 'Lower with control back to the floor.'],
    cues: ['Pause briefly at the top for a full contraction.', 'Control the descent rather than dropping.'],
    mistakes: ['Bouncing through reps instead of controlling them.', 'Rolling the ankles outward.'],
    progression: 'Move to single-leg calf raises once 3 x 20 feels easy.' },
  { id: 'single-leg-calf-raise', name: 'Single-Leg Calf Raise', group: 'legs', sub: 'calves', level: 'intermediate', pose: 'calfraise',
    targets: ['Calves', 'Ankle Stability'], setsReps: '3 x 12-15 per side',
    instructions: ['Stand on one leg near a wall for light fingertip balance support.', 'Rise onto the ball of your foot as high as possible.', 'Lower with control, keeping the ankle stacked under the knee.'],
    cues: ['Avoid letting the ankle roll in or out at the top.', 'Keep the movement slow and controlled rather than bouncy.'],
    mistakes: ['Using the wall for major support instead of balance only.', 'Cutting the range of motion short.'],
    progression: 'Move to an elevated edge (stair step) for a deficit calf raise once this feels strong and controlled.' },
  { id: 'elevated-calf-raise', name: 'Elevated Calf Raise (Stair Deficit)', group: 'legs', sub: 'calves', level: 'advanced', pose: 'calfraise',
    targets: ['Calves (full range)'], setsReps: '3 x 10-15 per side',
    instructions: ['Stand on the edge of a stair or sturdy step with your heel hanging off, holding the rail for balance.', 'Lower your heel below the step for a deep stretch.', 'Rise up onto your toes as high as possible, then lower with control.'],
    cues: ['Use the rail for balance only, not to take weight off your calf.', 'Full range — deep stretch at the bottom, full contraction at the top.'],
    mistakes: ['Rushing the stretch position at the bottom.', 'Skipping the balance support and risking a slip on the edge.'],
    progression: 'Add a 2-second pause at both the top and bottom for extra time under tension.' },

  // ---------------- LEGS: KNEE STABILITY (also featured in Knee Lab) ----------------
  { id: 'quad-isometric-set', name: 'Quad Isometric Set', group: 'legs', sub: 'stability', level: 'beginner', pose: 'situp', kneeFocus: true,
    targets: ['Quads (VMO emphasis)', 'Knee Control'], setsReps: '3 x 10 reps, 5 sec hold',
    instructions: ['Sit on the floor with the target leg straight, the other knee bent if more comfortable.', 'Tighten your thigh muscle hard, pressing the back of your knee down into the floor.', 'Hold, then relax and repeat.'],
    cues: ['You should feel a strong squeeze in the front of the thigh, especially just above the kneecap.', 'Keep the kneecap pulled "up" by the contraction rather than letting the leg rotate.'],
    mistakes: ['Using only a light squeeze — this should be a maximal voluntary contraction.', 'Holding your breath through the hold.'],
    progression: 'A classic, low-irritation rehab staple — this is a great place to start or warm up with on any leg day.' },
  { id: 'single-leg-balance', name: 'Single-Leg Balance Hold', group: 'legs', sub: 'stability', level: 'beginner', pose: 'balance', kneeFocus: true,
    targets: ['Knee/Ankle Stability', 'Proprioception'], setsReps: '3 x 30-45 sec per side',
    instructions: ['Stand on one leg, the other knee lifted to roughly hip height.', 'Find a soft, stable knee position (not locked out) and hold.', 'Keep your gaze on a fixed point ahead.'],
    cues: ['A little wobble is normal — total stillness isn\'t the goal, controlled correction is.', 'Keep your standing knee soft, not locked.'],
    mistakes: ['Locking the standing knee out hard.', 'Looking down at your feet, which makes balance easier but trains less.'],
    progression: 'Once 45 seconds feels stable, close your eyes for Single-Leg Balance (Eyes Closed) — a meaningful jump in difficulty.' },
  { id: 'single-leg-balance-eyes-closed', name: 'Single-Leg Balance (Eyes Closed)', group: 'legs', sub: 'stability', level: 'intermediate', pose: 'balance', kneeFocus: true,
    targets: ['Proprioception', 'Knee/Ankle Stability'], setsReps: '3 x 20-30 sec per side',
    instructions: ['Stand near a wall or counter you can catch yourself on.', 'Lift one knee to hip height and close your eyes.', 'Hold as steady as possible, opening your eyes if you feel a real loss of balance.'],
    cues: ['Removing vision forces your joint and muscle sensors to work harder — that\'s the entire point.', 'Stay near something to catch yourself the first several sessions.'],
    mistakes: ['Standing somewhere with no safety net nearby.', 'Tensing up instead of staying relaxed and reactive.'],
    progression: 'Once stable for 30 seconds eyes-closed, try adding small head turns or reaching tasks while balancing.' },
  { id: 'terminal-knee-extension-iso', name: 'Standing Mini-Squat Knee Tracking Hold', group: 'legs', sub: 'stability', level: 'beginner', pose: 'squat', kneeFocus: true,
    targets: ['Quads', 'Knee Tracking Control'], setsReps: '3 x 8 reps, 5 sec hold at 20-30°',
    instructions: ['Stand with feet hip-width apart, a mirror in front of you if possible.', 'Bend your knees slightly (a shallow quarter-squat, ~20-30°), watching that they track straight over your toes.', 'Hold for 5 seconds, focusing on keeping the kneecap centered, then stand tall.'],
    cues: ['This is about precision, not depth — shallow and controlled beats deep and wobbly.', 'Use a mirror or take a video periodically to check your knee doesn\'t drift inward.'],
    mistakes: ['Letting the knee drift inward, especially as you fatigue.', 'Going too deep too soon and losing alignment.'],
    progression: 'Once tracking is consistently clean, this same pattern carries directly into your squats, lunges, and eventually the pistol squat.' },
  { id: 'step-down', name: 'Step-Down (Eccentric Control)', group: 'legs', sub: 'stability', level: 'intermediate', pose: 'stepdown', kneeFocus: true,
    targets: ['Quads', 'Glutes', 'Eccentric Knee Control'], setsReps: '3 x 8 per side',
    instructions: ['Stand on a low step or sturdy box (start around 4-6 inches), one foot near the edge.', 'Slowly lower the other heel toward the floor over 3-4 seconds, tapping lightly without putting weight on it.', 'Push back up through the standing leg to return to the top.'],
    cues: ['Watch the standing knee in a mirror — it should track straight, not cave inward as the heel descends.', 'Keep the descent slow — speed is what causes the knee to collapse.'],
    mistakes: ['Letting the standing knee cave inward, especially near the bottom.', 'Box too high for your current control level — lower it if form breaks down.'],
    progression: 'This is a cornerstone Knee Lab Phase 3 exercise — gradually increase step height as your control improves, tracked separately for each leg.' },
  { id: 'lateral-lunge', name: 'Lateral Lunge', group: 'legs', sub: 'stability', level: 'intermediate', pose: 'lateral', kneeFocus: true,
    targets: ['Adductors', 'Quads', 'Glutes', 'Frontal-Plane Knee Control'], setsReps: '3 x 8-10 per side',
    instructions: ['Stand tall, take a wide step to one side.', 'Bend that knee and push your hips back, keeping the other leg straight.', 'Push off the bent leg to return to standing center.'],
    cues: ['Keep the bent knee tracking over the foot, not collapsing inward.', 'Keep the toes of both feet pointing forward throughout.'],
    mistakes: ['Letting the working knee cave inward at the bottom.', 'Rounding the lower back instead of hinging from the hips.'],
    progression: 'Builds the side-to-side (frontal plane) control that straight-ahead squats don\'t — a key gap-filler for knee resilience.' },
  { id: 'monster-walk', name: 'Monster Walk', group: 'legs', sub: 'stability', level: 'intermediate', pose: 'squat', kneeFocus: true,
    targets: ['Glute Medius', 'Hip & Knee Stability'], setsReps: '3 x 10 steps each direction',
    instructions: ['Stand in a quarter-squat position, feet hip-width apart.', 'Take wide, deliberate steps sideways, staying low the entire time.', 'Walk 10 steps one direction, then 10 steps back.'],
    cues: ['Stay low throughout — don\'t pop up between steps.', 'Keep your knees pressed slightly outward, resisting any inward collapse.'],
    mistakes: ['Standing up tall between steps instead of maintaining the squat position.', 'Taking small, shuffling steps instead of deliberate wide ones.'],
    progression: 'If you ever pick up a mini resistance band, this is one of the best exercises to add it to.' },
];

/* ---------- Knee Lab: phases ---------- */
const KNEE_PHASES = [
  { id: 1, title: 'Phase 1 — Foundation & Control', amber: true,
    criteria: 'Advance once you can: hold a single-leg balance 30+ sec each side without excessive wobble, wall-sit 45+ sec pain-free, and finish every session with zero swelling the next morning.',
    exIds: ['quad-isometric-set', 'glute-bridge', 'single-leg-balance', 'wall-sit', 'calf-raise'] },
  { id: 2, title: 'Phase 2 — Strength Building',
    criteria: 'Advance once you can: do 3 x 12 controlled split squats and step-ups per side with level hips, and hold single-leg RDL balance through the full set without touching down.',
    exIds: ['split-squat', 'step-up', 'single-leg-glute-bridge', 'single-leg-rdl', 'lateral-lunge', 'single-leg-balance-eyes-closed'] },
  { id: 3, title: 'Phase 3 — Advanced Control & Eccentric Load',
    criteria: 'Advance once you can: step down from a 6-8in box with zero knee cave for 8 reps per side at a slow 3-second descent, and do 10+ Bulgarian split squats per side at full depth.',
    exIds: ['bulgarian-split-squat', 'step-down', 'cossack-squat', 'monster-walk', 'terminal-knee-extension-iso'] },
  { id: 4, title: 'Phase 4 — Pistol Squat Mastery',
    criteria: 'Work through the Pistol Squat Progression Ladder below on both legs independently — don\'t rush the unassisted steps, and don\'t assume the leg with the older surgery is automatically ready first.',
    exIds: ['shrimp-squat', 'nordic-curl', 'pistol-squat'] },
];

/* ---------- Pistol Squat Progression Ladder ---------- */
const PISTOL_LADDER = [
  { title: 'High Box Single-Leg Squat', desc: 'Sit back to a high box or sturdy chair (around hip height) on one leg, control the descent, stand back up without using your hands.' },
  { title: 'Lower Box Single-Leg Squat', desc: 'Gradually lower the box height (stack of books, lower step) while keeping the same control — work toward roughly knee height.' },
  { title: 'Assisted Pistol (Light Counterbalance)', desc: 'Lightly hold a doorframe or sturdy rail for balance only (not pulling), squat to full depth on one leg with the other leg extended forward.' },
  { title: 'Negative Pistol Squat', desc: 'From standing, lower yourself as slowly as possible (5+ seconds) to full depth on one leg. Use your hands or the other leg to help you back up if needed.' },
  { title: 'Full Pistol Squat (Unassisted)', desc: 'Complete a full rep down and up on one leg with no hand support, full range, controlled tempo.' },
  { title: 'Full Pistol Squat x5 Clean Reps', desc: '3 sets of 5 strict reps per leg — full depth, no knee cave, no hand support, every rep looks the same.' },
];

/* ---------- State / persistence ---------- */
const STORAGE_KEYS = { LOGS: 'fw_logs', LADDER: 'fw_ladder', FILTER_LEVEL: 'fw_filter_level' };

function loadLogs() {
  try { return JSON.parse(localStorage.getItem(STORAGE_KEYS.LOGS)) || []; }
  catch (e) { return []; }
}
function saveLogs(logs) { localStorage.setItem(STORAGE_KEYS.LOGS, JSON.stringify(logs)); }

function loadLadder() {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEYS.LADDER)) ||
      { left: new Array(PISTOL_LADDER.length).fill(false), right: new Array(PISTOL_LADDER.length).fill(false) };
  } catch (e) {
    return { left: new Array(PISTOL_LADDER.length).fill(false), right: new Array(PISTOL_LADDER.length).fill(false) };
  }
}
function saveLadder(l) { localStorage.setItem(STORAGE_KEYS.LADDER, JSON.stringify(l)); }

let state = {
  logs: loadLogs(),
  ladder: loadLadder(),
  levelFilter: 'all',
  activeGroupFilter: 'all',
};

function exById(id) { return EXERCISES.find(e => e.id === id); }

/* ---------- Tabs ---------- */
function initTabs() {
  const tabs = document.querySelectorAll('.tab');
  tabs.forEach(tab => {
    tab.addEventListener('click', () => switchTab(tab.dataset.tab));
  });
}
function switchTab(name) {
  document.querySelectorAll('.tab').forEach(t => t.classList.toggle('is-active', t.dataset.tab === name));
  document.querySelectorAll('.panel').forEach(p => { p.hidden = p.dataset.panel !== name; });
  window.scrollTo({ top: 0, behavior: 'smooth' });
  if (name === 'progress') renderCharts();
}

/* ---------- Exercise card / modal ---------- */
function levelBadge(level) {
  return `<span class="level-badge level-badge--${level}">${level}</span>`;
}

function exerciseCardHTML(ex) {
  return `
    <div class="ex-card" tabindex="0" role="button" data-ex-id="${ex.id}">
      <div class="ex-card__icon">${poseSVG(ex.pose)}</div>
      <div class="ex-card__name">${ex.name}</div>
      <div class="ex-card__meta">
        ${levelBadge(ex.level)}
        <span class="ex-card__setsreps">${ex.setsReps}</span>
      </div>
      ${ex.kneeFocus ? '<span class="knee-flag">⬡ Knee-focused</span>' : ''}
    </div>`;
}

function renderProgram() {
  const container = document.getElementById('exerciseGroups');
  const groupsToShow = state.activeGroupFilter === 'all' ? GROUPS : GROUPS.filter(g => g.key === state.activeGroupFilter);
  let html = '';
  groupsToShow.forEach(g => {
    const groupExercises = EXERCISES.filter(e => e.group === g.key && (state.levelFilter === 'all' || e.level === state.levelFilter));
    if (groupExercises.length === 0) return;
    html += `<div class="group-block"><div class="group-block__head"><h3>${g.label}</h3><span class="group-block__count">${groupExercises.length} exercises</span></div>`;

    const subs = [...new Set(groupExercises.map(e => e.sub).filter(Boolean))];
    if (subs.length) {
      subs.forEach(sub => {
        const subEx = groupExercises.filter(e => e.sub === sub);
        html += `<div class="subgroup-label">${SUBGROUP_LABELS[sub] || sub}</div><div class="ex-grid">${subEx.map(exerciseCardHTML).join('')}</div>`;
      });
      const noSub = groupExercises.filter(e => !e.sub);
      if (noSub.length) html += `<div class="ex-grid">${noSub.map(exerciseCardHTML).join('')}</div>`;
    } else {
      html += `<div class="ex-grid">${groupExercises.map(exerciseCardHTML).join('')}</div>`;
    }
    html += `</div>`;
  });
  container.innerHTML = html || '<p class="muted">No exercises match this filter.</p>';

  container.querySelectorAll('.ex-card').forEach(card => {
    card.addEventListener('click', () => openExerciseModal(card.dataset.exId));
    card.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); openExerciseModal(card.dataset.exId); } });
  });
}

function initGroupFilters() {
  const wrap = document.getElementById('groupFilters');
  let html = `<button class="chip is-active" data-group="all">All Groups</button>`;
  GROUPS.forEach(g => { html += `<button class="chip" data-group="${g.key}">${g.label}</button>`; });
  wrap.innerHTML = html;
  wrap.querySelectorAll('.chip').forEach(chip => {
    chip.addEventListener('click', () => {
      wrap.querySelectorAll('.chip').forEach(c => c.classList.remove('is-active'));
      chip.classList.add('is-active');
      state.activeGroupFilter = chip.dataset.group;
      renderProgram();
    });
  });

  document.getElementById('levelFilters').querySelectorAll('.chip').forEach(chip => {
    chip.addEventListener('click', () => {
      document.getElementById('levelFilters').querySelectorAll('.chip').forEach(c => c.classList.remove('is-active'));
      chip.classList.add('is-active');
      state.levelFilter = chip.dataset.level;
      renderProgram();
    });
  });
}

function openExerciseModal(id) {
  const ex = exById(id);
  if (!ex) return;
  const modal = document.getElementById('exerciseModal');
  const body = document.getElementById('modalBody');
  body.innerHTML = `
    <div class="modal-icon">${poseSVG(ex.pose)}</div>
    <div class="modal-title-row">
      <h3>${ex.name}</h3>
      ${levelBadge(ex.level)}
      ${ex.kneeFocus ? '<span class="knee-flag">⬡ Knee-focused</span>' : ''}
    </div>
    <p class="muted small">${ex.setsReps}</p>
    <div class="targets-row">${ex.targets.map(t => `<span class="target-pill">${t}</span>`).join('')}</div>

    <div class="modal-section"><h4>How To</h4><ol>${ex.instructions.map(i => `<li>${i}</li>`).join('')}</ol></div>
    <div class="modal-section"><h4>Form Cues</h4><ul>${ex.cues.map(c => `<li>${c}</li>`).join('')}</ul></div>
    <div class="modal-section"><h4>Common Mistakes</h4><ul>${ex.mistakes.map(m => `<li>${m}</li>`).join('')}</ul></div>
    <div class="modal-section"><h4>Progressing Forward</h4><p>${ex.progression}</p></div>
  `;
  modal.hidden = false;
  document.body.style.overflow = 'hidden';
}
function closeModal() {
  document.getElementById('exerciseModal').hidden = true;
  document.body.style.overflow = '';
}

/* ---------- Knee Lab rendering ---------- */
function renderKneeLab() {
  const wrap = document.getElementById('kneePhases');
  wrap.innerHTML = KNEE_PHASES.map(phase => `
    <div class="card phase-card ${phase.amber ? 'note-card--amber' : ''}">
      <div class="phase-card__head">
        <h4>${phase.title}</h4>
      </div>
      <p class="phase-card__criteria">${phase.criteria}</p>
      <div class="phase-card__exlist">
        ${phase.exIds.map(id => {
          const ex = exById(id);
          return ex ? `<button class="phase-ex-chip" data-ex-id="${ex.id}">${ex.name}</button>` : '';
        }).join('')}
      </div>
    </div>
  `).join('');

  wrap.querySelectorAll('.phase-ex-chip').forEach(chip => {
    chip.addEventListener('click', () => openExerciseModal(chip.dataset.exId));
  });

  renderPistolLadder();
}

function renderPistolLadder() {
  const wrap = document.getElementById('pistolLadder');
  wrap.innerHTML = PISTOL_LADDER.map((step, i) => `
    <div class="ladder-step">
      <div class="ladder-step__num">${i + 1}</div>
      <div class="ladder-step__body">
        <div class="ladder-step__title">${step.title}</div>
        <div class="ladder-step__desc">${step.desc}</div>
        <div class="ladder-step__checks">
          <label class="ladder-check"><input type="checkbox" data-side="left" data-idx="${i}" ${state.ladder.left[i] ? 'checked' : ''}> Left knee</label>
          <label class="ladder-check"><input type="checkbox" data-side="right" data-idx="${i}" ${state.ladder.right[i] ? 'checked' : ''}> Right knee</label>
        </div>
      </div>
    </div>
  `).join('');

  wrap.querySelectorAll('input[type="checkbox"]').forEach(cb => {
    cb.addEventListener('change', () => {
      const side = cb.dataset.side, idx = Number(cb.dataset.idx);
      state.ladder[side][idx] = cb.checked;
      saveLadder(state.ladder);
      renderDashboard();
    });
  });
}

/* ---------- Tracker: exercise picker rows ---------- */
function exerciseSelectOptionsHTML() {
  let html = '<option value="">— Select exercise —</option>';
  GROUPS.forEach(g => {
    const opts = EXERCISES.filter(e => e.group === g.key).map(e => `<option value="${e.id}">${e.name}</option>`).join('');
    html += `<optgroup label="${g.label}">${opts}</optgroup>`;
  });
  return html;
}

function addExerciseRow(prefillId, prefillDetail) {
  const rows = document.getElementById('logExerciseRows');
  const row = document.createElement('div');
  row.className = 'log-exercise-row';
  row.innerHTML = `
    <select class="row-ex-select">${exerciseSelectOptionsHTML()}</select>
    <input type="text" class="row-ex-detail" placeholder="e.g. 3x10, 45 sec hold">
    <button type="button" class="remove-row" aria-label="Remove">&times;</button>
  `;
  rows.appendChild(row);
  if (prefillId) row.querySelector('.row-ex-select').value = prefillId;
  if (prefillDetail) row.querySelector('.row-ex-detail').value = prefillDetail;
  row.querySelector('.remove-row').addEventListener('click', () => row.remove());
}

function initTrackerForm() {
  document.getElementById('logDate').value = new Date().toISOString().slice(0, 10);
  addExerciseRow();
  document.getElementById('addExerciseRowBtn').addEventListener('click', () => addExerciseRow());

  const painLeft = document.getElementById('painLeft');
  const painRight = document.getElementById('painRight');
  painLeft.addEventListener('input', () => document.getElementById('painLeftVal').textContent = painLeft.value);
  painRight.addEventListener('input', () => document.getElementById('painRightVal').textContent = painRight.value);

  document.getElementById('logForm').addEventListener('submit', e => {
    e.preventDefault();
    const date = document.getElementById('logDate').value;
    const focus = document.getElementById('logFocus').value;
    const exercises = [];
    document.querySelectorAll('.log-exercise-row').forEach(row => {
      const id = row.querySelector('.row-ex-select').value;
      const detail = row.querySelector('.row-ex-detail').value.trim();
      if (id) exercises.push({ id, detail });
    });
    const entry = {
      id: 'log_' + Date.now(),
      date, focus, exercises,
      painLeft: Number(painLeft.value),
      painRight: Number(painRight.value),
      notes: document.getElementById('logNotes').value.trim(),
    };
    state.logs.push(entry);
    saveLogs(state.logs);

    document.getElementById('logForm').reset();
    document.getElementById('logDate').value = new Date().toISOString().slice(0, 10);
    document.getElementById('logExerciseRows').innerHTML = '';
    addExerciseRow();
    painLeft.value = 0; painRight.value = 0;
    document.getElementById('painLeftVal').textContent = '0';
    document.getElementById('painRightVal').textContent = '0';

    renderLogHistory();
    renderDashboard();
  });

  document.getElementById('exportBtn').addEventListener('click', exportData);
  document.getElementById('importInput').addEventListener('change', importData);
}

function renderLogHistory() {
  const wrap = document.getElementById('logHistory');
  const sorted = [...state.logs].sort((a, b) => b.date.localeCompare(a.date) || b.id.localeCompare(a.id));
  if (sorted.length === 0) {
    wrap.innerHTML = '<p class="muted">Nothing logged yet.</p>';
    return;
  }
  wrap.innerHTML = sorted.map(log => `
    <div class="log-entry" data-id="${log.id}">
      <div class="log-entry__head">
        <span class="log-entry__date">${log.date}</span>
        <span class="log-entry__focus">${log.focus}</span>
        <button class="btn btn--ghost btn--small log-entry__delete" data-id="${log.id}">Delete</button>
      </div>
      ${log.exercises.map(e => {
        const ex = exById(e.id);
        return `<div class="log-entry__ex">• ${ex ? ex.name : e.id}${e.detail ? ' — ' + e.detail : ''}</div>`;
      }).join('')}
      <div class="log-entry__pain"><span>Left knee: ${log.painLeft}/10</span><span>Right knee: ${log.painRight}/10</span></div>
      ${log.notes ? `<div class="log-entry__notes">"${log.notes}"</div>` : ''}
    </div>
  `).join('');

  wrap.querySelectorAll('.log-entry__delete').forEach(btn => {
    btn.addEventListener('click', () => {
      state.logs = state.logs.filter(l => l.id !== btn.dataset.id);
      saveLogs(state.logs);
      renderLogHistory();
      renderDashboard();
    });
  });
}

function exportData() {
  const payload = { logs: state.logs, ladder: state.ladder, exportedAt: new Date().toISOString() };
  const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `framework-backup-${new Date().toISOString().slice(0, 10)}.json`;
  a.click();
  URL.revokeObjectURL(url);
}

function importData(e) {
  const file = e.target.files[0];
  if (!file) return;
  const reader = new FileReader();
  reader.onload = () => {
    try {
      const payload = JSON.parse(reader.result);
      if (Array.isArray(payload.logs)) { state.logs = payload.logs; saveLogs(state.logs); }
      if (payload.ladder) { state.ladder = payload.ladder; saveLadder(state.ladder); }
      renderLogHistory();
      renderDashboard();
      renderPistolLadder();
      alert('Backup imported successfully.');
    } catch (err) {
      alert('Could not read that file — make sure it\'s a FRAMEWORK export.');
    }
  };
  reader.readAsText(file);
  e.target.value = '';
}

/* ---------- Dashboard ---------- */
const WEEKDAY_FOCUS = [
  { name: 'Sunday', title: 'Full Body + Mobility', desc: 'Light full-body circuit and mobility work, or a full rest day if you trained hard this week. Recovery is part of the program.' },
  { name: 'Monday', title: 'Push — Chest, Shoulders, Triceps', desc: 'Work through the Chest, Shoulders, and Triceps sections in Program. Pick 1-2 exercises per group at your current level.' },
  { name: 'Tuesday', title: 'Legs & Knee Lab — Strength', desc: 'Quad and posterior-chain strength work, plus your current Knee Lab phase exercises. This is a cornerstone day — don\'t skip the knee-focused movements.' },
  { name: 'Wednesday', title: 'Pull — Back, Biceps, Core', desc: 'Work through the Back and Biceps sections, then finish with 2-3 Core exercises.' },
  { name: 'Thursday', title: 'Knee Lab — Stability & Control', desc: 'Dedicated knee day: balance work, step-downs, isometrics. Lower overall fatigue, higher precision — this is where bulletproof knees get built.' },
  { name: 'Friday', title: 'Legs & Knee Lab — Continue Ladder', desc: 'Continue your Knee Lab phase and, if you\'re ready, work a rung of the Pistol Squat Progression Ladder on each leg.' },
  { name: 'Saturday', title: 'Full Body + Core', desc: 'A lighter full-body session mixing Push, Pull, and Core — keep intensity moderate heading into Sunday recovery.' },
];

function renderDashboard() {
  document.getElementById('statTotal').textContent = state.logs.length;
  document.getElementById('statStreak').textContent = computeStreak();

  const last7 = state.logs.filter(l => isWithinDays(l.date, 7));
  document.getElementById('statPainL').textContent = avgOrDash(last7.map(l => l.painLeft));
  document.getElementById('statPainR').textContent = avgOrDash(last7.map(l => l.painRight));

  const today = new Date();
  const focus = WEEKDAY_FOCUS[today.getDay()];
  document.getElementById('dayName').textContent = focus.name;
  document.getElementById('todayFocusTitle').textContent = focus.title;
  document.getElementById('todayFocusDesc').textContent = focus.desc;

  const sorted = [...state.logs].sort((a, b) => b.date.localeCompare(a.date) || b.id.localeCompare(a.id));
  const lastBody = document.getElementById('lastSessionBody');
  if (sorted.length === 0) {
    lastBody.innerHTML = '<p class="muted">No sessions logged yet. Head to the Tracker tab once you finish a workout.</p>';
  } else {
    const l = sorted[0];
    lastBody.innerHTML = `
      <p><strong>${l.date}</strong> — ${l.focus} (${l.exercises.length} exercise${l.exercises.length === 1 ? '' : 's'})</p>
      <p class="muted small">Left knee ${l.painLeft}/10 · Right knee ${l.painRight}/10</p>
    `;
  }
}

function isWithinDays(dateStr, days) {
  const d = new Date(dateStr + 'T00:00:00');
  const now = new Date();
  const diff = (now - d) / (1000 * 60 * 60 * 24);
  return diff >= 0 && diff <= days;
}
function avgOrDash(arr) {
  if (arr.length === 0) return '—';
  return (arr.reduce((a, b) => a + b, 0) / arr.length).toFixed(1);
}

function computeStreak() {
  if (state.logs.length === 0) return 0;
  const dateSet = new Set(state.logs.map(l => l.date));
  let streak = 0;
  let cursor = new Date();
  // allow today to be "open" — start counting from today or yesterday, whichever has a log
  if (!dateSet.has(cursor.toISOString().slice(0, 10))) {
    cursor.setDate(cursor.getDate() - 1);
  }
  while (dateSet.has(cursor.toISOString().slice(0, 10))) {
    streak++;
    cursor.setDate(cursor.getDate() - 1);
  }
  return streak;
}

/* ---------- Progress charts (canvas, no libraries) ---------- */
function renderCharts() {
  renderWeeklyChart();
  renderPainChart();
  renderPistolStatus();
}

function getCSSVar(name) {
  return getComputedStyle(document.documentElement).getPropertyValue(name).trim();
}

function renderWeeklyChart() {
  const canvas = document.getElementById('weeklyChart');
  const ctx = canvas.getContext('2d');
  const w = canvas.width, h = canvas.height;
  ctx.clearRect(0, 0, w, h);

  const weeks = [];
  const now = new Date();
  for (let i = 7; i >= 0; i--) {
    const start = new Date(now);
    start.setDate(now.getDate() - now.getDay() - i * 7);
    const end = new Date(start);
    end.setDate(start.getDate() + 6);
    const count = state.logs.filter(l => {
      const d = new Date(l.date + 'T00:00:00');
      return d >= start && d <= end;
    }).length;
    weeks.push({ label: `${start.getMonth() + 1}/${start.getDate()}`, count });
  }

  const max = Math.max(4, ...weeks.map(wk => wk.count));
  const padding = 30;
  const barW = (w - padding * 2) / weeks.length * 0.6;
  const gap = (w - padding * 2) / weeks.length;

  ctx.strokeStyle = getCSSVar('--border') || '#E5E3DB';
  ctx.beginPath(); ctx.moveTo(padding, h - 30); ctx.lineTo(w - 10, h - 30); ctx.stroke();

  weeks.forEach((wk, i) => {
    const barH = (wk.count / max) * (h - 70);
    const x = padding + i * gap + (gap - barW) / 2;
    const y = h - 30 - barH;
    ctx.fillStyle = getCSSVar('--accent') || '#2F6F5E';
    ctx.beginPath();
    if (ctx.roundRect) ctx.roundRect(x, y, barW, barH, 4); else ctx.rect(x, y, barW, barH);
    ctx.fill();
    ctx.fillStyle = getCSSVar('--text-dim') || '#6B7280';
    ctx.font = '10px Inter, sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText(wk.label, x + barW / 2, h - 14);
    if (wk.count > 0) {
      ctx.fillStyle = getCSSVar('--text') || '#20242B';
      ctx.fillText(wk.count, x + barW / 2, y - 6);
    }
  });
}

function renderPainChart() {
  const canvas = document.getElementById('painChart');
  const ctx = canvas.getContext('2d');
  const w = canvas.width, h = canvas.height;
  ctx.clearRect(0, 0, w, h);

  const sorted = [...state.logs].sort((a, b) => a.date.localeCompare(b.date) || a.id.localeCompare(b.id)).slice(-14);
  const padding = 30;

  ctx.strokeStyle = getCSSVar('--border') || '#E5E3DB';
  for (let p = 0; p <= 10; p += 2) {
    const y = h - 30 - (p / 10) * (h - 60);
    ctx.beginPath(); ctx.moveTo(padding, y); ctx.lineTo(w - 10, y); ctx.stroke();
    ctx.fillStyle = getCSSVar('--text-dim') || '#6B7280';
    ctx.font = '9px Inter, sans-serif';
    ctx.textAlign = 'right';
    ctx.fillText(p, padding - 6, y + 3);
  }

  if (sorted.length === 0) {
    ctx.fillStyle = getCSSVar('--text-dim') || '#6B7280';
    ctx.font = '12px sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('No entries yet', w / 2, h / 2);
    return;
  }

  const stepX = (w - padding - 20) / Math.max(1, sorted.length - 1);
  function plot(key, color) {
    ctx.strokeStyle = color;
    ctx.lineWidth = 2;
    ctx.beginPath();
    sorted.forEach((l, i) => {
      const x = padding + i * stepX;
      const y = h - 30 - (l[key] / 10) * (h - 60);
      if (i === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
    });
    ctx.stroke();
    sorted.forEach((l, i) => {
      const x = padding + i * stepX;
      const y = h - 30 - (l[key] / 10) * (h - 60);
      ctx.fillStyle = color;
      ctx.beginPath(); ctx.arc(x, y, 3, 0, Math.PI * 2); ctx.fill();
    });
  }
  plot('painLeft', getCSSVar('--accent') || '#2F6F5E');
  plot('painRight', getCSSVar('--amber') || '#C97B2E');
}

function renderPistolStatus() {
  const wrap = document.getElementById('pistolStatus');
  const total = PISTOL_LADDER.length;
  const leftDone = state.ladder.left.filter(Boolean).length;
  const rightDone = state.ladder.right.filter(Boolean).length;
  function legBlock(label, done) {
    const pct = Math.round((done / total) * 100);
    return `
      <div class="pistol-status__leg">
        <h4>${label} Knee</h4>
        <div class="pistol-status__bar"><div class="pistol-status__fill" style="width:${pct}%"></div></div>
        <div class="pistol-status__text">${done} / ${total} steps — ${pct}%</div>
      </div>`;
  }
  wrap.innerHTML = legBlock('Left', leftDone) + legBlock('Right', rightDone);
}

/* ---------- Init ---------- */
document.addEventListener('DOMContentLoaded', () => {
  document.getElementById('todayDate').textContent = new Date().toLocaleDateString(undefined, { year: 'numeric', month: 'short', day: 'numeric' });

  initTabs();
  initGroupFilters();
  renderProgram();
  renderKneeLab();
  initTrackerForm();
  renderLogHistory();
  renderDashboard();

  document.getElementById('goToProgramBtn').addEventListener('click', () => switchTab('program'));
  document.getElementById('goToKneeLabBtn').addEventListener('click', () => switchTab('kneelab'));

  document.getElementById('modalClose').addEventListener('click', closeModal);
  document.getElementById('modalBackdrop').addEventListener('click', closeModal);
  document.addEventListener('keydown', e => { if (e.key === 'Escape') closeModal(); });
});
