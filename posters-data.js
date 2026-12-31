/* ==========================================================
   StillForm — Multi-Exercise Quick-Glance Wall Posters Data
   3 Studio Wall Charts (9 exercises each = 27 illustrated poses)
   1. Basic Floor Pilates
   2. Stretching for Men
   3. Small Weights & Basic Barbell
   ========================================================== */

window.STILLFORM_POSTER_GROUPS = [
  { id: 'mobility', label: 'Stretching & Mat Mobility', dotVar: 'var(--mod-stretching)' },
  { id: 'strength', label: 'Weights & Strength', dotVar: 'var(--ed-warm)' }
];

window.STILLFORM_POSTERS = {
  pilates: {
    id: 'pilates',
    group: 'mobility',
    kicker: 'Studio Wall Chart 01 · Mat Foundation',
    title: 'Basic Floor Pilates',
    subtitle: 'Nine essential mat movements for deep core stability, spine articulation, and calm breath control.',
    modality: 'pilates',
    totalDuration: 18,
    cadence: 'Slow controlled tempo · Inhale nose, exhale through lips',
    artImage: 'assets/poster-pilates-art.jpg',
    footerNote: 'Move through 1–9 in order. Keep ribs soft and lower back supported on the mat throughout.',
    exercises: [
      {
        num: 1,
        name: 'Pelvic Bridge',
        dose: '10 reps · 3s hold',
        seconds: 60,
        focus: 'Glutes · Spine Mobility',
        cue: 'Exhale as you peel your spine off the mat one vertebra at a time; lower smoothly.',
        breath: 'Exhale lifting up, inhale at the top, exhale rolling down.',
        formTips: [
          'Feet hip-width apart, heels comfortable distance from sit bones.',
          'Keep knees tracking straight forward—avoid flaring ribs at the top.',
          'Articulate down slowly through upper, mid, then lower back.'
        ],
        img: 'assets/posters/pilates-1.jpg'
      },
      {
        num: 2,
        name: 'Hundred Prep',
        dose: '50–100 pulses',
        seconds: 60,
        focus: 'Deep Core · Breath',
        cue: 'Legs in 90° tabletop, curl chest gently, pump long arms beside hips.',
        breath: 'Inhale for 5 small arm pumps, exhale for 5 pumps.',
        formTips: [
          'Keep chin slightly nodded so the neck stays long and relaxed.',
          'If your neck fatigues, rest your head gently on the mat and keep legs in tabletop.',
          'Press navel softly downward without gripping your hip flexors.'
        ],
        img: 'assets/posters/pilates-2.jpg'
      },
      {
        num: 3,
        name: 'Single Leg Circle',
        dose: '6 each direction / leg',
        seconds: 75,
        focus: 'Hip Mobility · Core',
        cue: 'Anchor your pelvis still while tracing smooth, controlled circles with the raised leg.',
        breath: 'Inhale across the midline, exhale sweeping down and around.',
        formTips: [
          'Keep the supporting foot grounded with a bent knee for easy lower-back comfort.',
          'Draw circles only as wide as your opposite hip stays completely anchored.',
          'Soften your knee slightly if hamstrings feel tight today.'
        ],
        img: 'assets/posters/pilates-3.jpg'
      },
      {
        num: 4,
        name: 'Dead Bug Control',
        dose: '8 per side',
        seconds: 65,
        focus: 'Anti-Extension Core',
        cue: 'Reach opposite arm and leg long while keeping your lower back gently imprinted.',
        breath: 'Exhale slowly as arm and leg extend; inhale returning to center.',
        formTips: [
          'Stop extending the leg the moment your lower back wants to arch.',
          'Move slowly—each repetition should take 4 to 5 calm seconds.',
          'Keep shoulders wide and away from ears.'
        ],
        img: 'assets/posters/pilates-4.jpg'
      },
      {
        num: 5,
        name: 'Supine Spine Twist',
        dose: '6 slow / side',
        seconds: 60,
        focus: 'Obliques · Lower Back',
        cue: 'Arms wide in a T; let stacked knees sway calmly side to side with anchored shoulders.',
        breath: 'Inhale as knees lower to the side, exhale using your core to draw them back.',
        formTips: [
          'Keep both shoulder blades heavy on the mat the entire time.',
          'Use your waist muscles—not momentum—to return legs to center.',
          'Turn your gaze softly opposite your knees for an extra neck release.'
        ],
        img: 'assets/posters/pilates-5.jpg'
      },
      {
        num: 6,
        name: 'Side-Lying Leg Lift',
        dose: '12 reps / side',
        seconds: 75,
        focus: 'Outer Hip · Glute Medius',
        cue: 'Stack hips vertically, lengthen top leg out of the hip socket, lift smoothly without rolling back.',
        breath: 'Exhale to lengthen and lift, inhale to lower with control.',
        formTips: [
          'Rest your head comfortably on your extended bottom arm.',
          'Keep a light finger tripod in front of your chest for balance.',
          'Lead with the heel slightly parallel—height matters less than clean hip alignment.'
        ],
        img: 'assets/posters/pilates-6.jpg'
      },
      {
        num: 7,
        name: 'Prone Swan Prep',
        dose: '8 reps · 3s hold',
        seconds: 60,
        focus: 'Upper Back · Posture',
        cue: 'Press forearms softly into the mat to glide chest forward and lengthen the upper spine.',
        breath: 'Inhale lifting chest softly forward; exhale lowering down long.',
        formTips: [
          'Draw shoulder blades down toward your back pockets.',
          'Think length through the crown of the head rather than crunching the lower back.',
          'Gently engage glutes to support the lumbar spine.'
        ],
        img: 'assets/posters/pilates-7.jpg'
      },
      {
        num: 8,
        name: 'Swimming Extension',
        dose: '20s–30s · 2 rounds',
        seconds: 60,
        focus: 'Posterior Chain · Back',
        cue: 'Hover arms and legs just off the mat and flutter opposite limbs smoothly with long reach.',
        breath: 'Steady rhythmic inhale for 4 flutters, exhale for 4 flutters.',
        formTips: [
          'Keep gaze down toward the front edge of the mat so neck stays neutral.',
          'Focus on reaching fingertips and toes in opposite directions.',
          'Option: keep legs grounded and alternate lifting one arm at a time.'
        ],
        img: 'assets/posters/pilates-8.jpg'
      },
      {
        num: 9,
        name: "Child's Pose Reset",
        dose: '60s deep hold',
        seconds: 60,
        focus: 'Decompression · Calm',
        cue: 'Sit hips back toward heels, reach arms long forward, and breathe into your back ribs.',
        breath: 'Slow 4-second inhale expanding lower back, 6-second soft exhale.',
        formTips: [
          'Widen knees slightly to give your torso comfortable breathing room.',
          'Let forehead rest on the mat or a folded towel/cork block.',
          'Notice the quiet stillness before standing up.'
        ],
        img: 'assets/posters/pilates-9.jpg'
      }
    ]
  },

  stretching: {
    id: 'stretching',
    group: 'mobility',
    kicker: 'Studio Wall Chart 02 · Men\'s Mobility',
    title: 'Stretching for Men',
    subtitle: 'Targeted decompression for the nine areas men carry the most tension: hips, hamstrings, glutes, chest, and spine.',
    modality: 'stretching',
    totalDuration: 15,
    cadence: 'Hold each side 45–60s · Ease into tension, never sharp pain',
    artImage: 'assets/poster-stretching-art.jpg',
    footerNote: 'Ideal after cycling, barbell lifting, or long desk hours. Breathe slowly to signal tight muscles to release.',
    exercises: [
      {
        num: 1,
        name: '90/90 & Pigeon Hip Sit',
        dose: '45s per side',
        seconds: 90,
        focus: 'Outer Hip · External Rotation',
        cue: 'Sit tall with front shin folded across the mat; hinge softly forward from the hips.',
        breath: 'Deep nasal inhales; melt 5% deeper on each slow exhale.',
        formTips: [
          'Place a folded towel or yoga block under your front hip if you lean heavily to one side.',
          'Keep your front foot lightly flexed to protect the knee joint.',
          'Stay tall through the sternum rather than rounding your shoulders.'
        ],
        img: 'assets/posters/stretching-1.jpg'
      },
      {
        num: 2,
        name: 'Kneeling Hip Flexor Lunge',
        dose: '45s per side',
        seconds: 90,
        focus: 'Hip Flexors · Quads',
        cue: 'Half-kneeling tall; tuck your tailbone gently under and squeeze the rear glute.',
        breath: 'Steady unhurried breaths; feel the front of the back hip open.',
        formTips: [
          'A subtle posterior pelvic tuck gives twice the stretch without lunging far forward.',
          'Pad the back knee with a folded mat or cushion for comfort.',
          'Keep torso upright—avoid overarching your lower back.'
        ],
        img: 'assets/posters/stretching-2.jpg'
      },
      {
        num: 3,
        name: 'Supine Hamstring Strap Stretch',
        dose: '45s per leg',
        seconds: 90,
        focus: 'Hamstrings · Lower Back Relief',
        cue: 'Loop a strap, belt, or towel around one foot; keep your shoulders relaxed on the mat.',
        breath: 'Exhale while drawing toes gently toward your shin.',
        formTips: [
          'A slight micro-bend in the knee keeps tension in the muscle belly, not behind the knee.',
          'Keep both hips flat and heavy on the floor.',
          'Press the opposite heel gently away for deeper stability.'
        ],
        img: 'assets/posters/stretching-3.jpg'
      },
      {
        num: 4,
        name: 'Supine Figure-4 Glute',
        dose: '45s per side',
        seconds: 90,
        focus: 'Piriformis · Deep Glutes',
        cue: 'Cross ankle over opposite knee and draw the lower thigh gently toward your chest.',
        breath: 'Slow exhales into the outer hip; release jaw and neck.',
        formTips: [
          'Keep your head and tailbone resting softly on the floor.',
          'Gently nudge the crossed knee away from you for a cleaner outer-hip stretch.',
          'Excellent daily relief for tight glutes after bike rides or squats.'
        ],
        img: 'assets/posters/stretching-4.jpg'
      },
      {
        num: 5,
        name: 'Open-Book Thoracic Twist',
        dose: '6 slow opens / side',
        seconds: 80,
        focus: 'Mid-Back · Chest Opener',
        cue: 'Lie on your side with knees stacked; sweep top arm wide across the room following with your eyes.',
        breath: 'Inhale sweeping open, pause for 1 full breath, exhale closing smoothly.',
        formTips: [
          'Keep stacked knees glued together on the floor so rotation comes from your upper back.',
          'Let gravity gently guide the back shoulder toward the floor—no forcing.',
          'Rest your head on a pillow or block if comfortable.'
        ],
        img: 'assets/posters/stretching-5.jpg'
      },
      {
        num: 6,
        name: "World's Greatest Lunge Twist",
        dose: '5 smooth reps / side',
        seconds: 90,
        focus: 'Full-Body Mobility',
        cue: 'Long runner\'s lunge, plant inside hand firmly, rotate chest and reach opposite hand skyward.',
        breath: 'Inhale reaching tall to the ceiling, exhale threading elbow softly inside the front ankle.',
        formTips: [
          'Drop the back knee to the mat anytime for a gentler version.',
          'Push actively through the planted floor hand to open the upper chest.',
          'One of the highest-return 60-second stretches for men.'
        ],
        img: 'assets/posters/stretching-6.jpg'
      },
      {
        num: 7,
        name: 'Seated Chest & Shoulder Clasp',
        dose: '45s hold',
        seconds: 45,
        focus: 'Pecs · Anterior Shoulders',
        cue: 'Sit cross-legged or tall on a block; interlace hands behind your back and lift chest softly.',
        breath: 'Full collar-bone inhales; relax shoulders downward on each exhale.',
        formTips: [
          'Hold a towel between your hands if clasping fingers feels tight.',
          'Avoid jutting your chin forward—keep ears stacked over shoulders.',
          'Directly counters hunched posture from desks, cycling, and bench pressing.'
        ],
        img: 'assets/posters/stretching-7.jpg'
      },
      {
        num: 8,
        name: 'Wall Calf & Achilles Stretch',
        dose: '40s per side',
        seconds: 80,
        focus: 'Calves · Ankle Mobility',
        cue: 'Hands lightly on wall, step one leg back keeping the heel firmly rooted and knee straight.',
        breath: 'Calm even breathing; shift softly forward until you feel a clean stretch.',
        formTips: [
          'Keep back toes pointing straight forward toward the wall, not turned out.',
          'Bend the back knee slightly for the final 15 seconds to reach the deeper soleus/Achilles.',
          'Helps improve squat depth and cycling pedal comfort.'
        ],
        img: 'assets/posters/stretching-8.jpg'
      },
      {
        num: 9,
        name: 'Cat-Cow Spine Flow',
        dose: '10 slow cycles',
        seconds: 60,
        focus: 'Full Spine Lubrication',
        cue: 'On hands and knees, glide gently between an arched rounded spine and a soft open chest.',
        breath: 'Inhale opening chest forward (Cow), exhale rounding ribs skyward (Cat).',
        formTips: [
          'Spread fingers wide under shoulders and knees directly under hips.',
          'Initiate each phase gently from the pelvis so the whole spine ripples.',
          'Finish with 3 quiet neutral breaths.'
        ],
        img: 'assets/posters/stretching-9.jpg'
      }
    ]
  },

  weights: {
    id: 'weights',
    group: 'strength',
    kicker: 'Studio Wall Chart 03 · Foundational Strength',
    title: 'Small Weights & Basic Barbell',
    subtitle: 'Nine timeless compound & light-weight lifts for joint resilience, posture, and steady whole-body strength.',
    modality: 'barbell',
    totalDuration: 25,
    cadence: '2–3 sets × 8–12 controlled reps · Rest 60–90s between sets',
    artImage: 'assets/poster-weights-art.jpg',
    footerNote: 'Choose light-to-moderate weight where the final two reps feel steady and clean. Pair with 5 min of stretching after.',
    exercises: [
      {
        num: 1,
        name: 'Dumbbell Goblet Squat',
        dose: '3 × 10 reps',
        seconds: 75,
        focus: 'Quads · Glutes · Core',
        cue: 'Hold one dumbbell vertically against your sternum, sit smoothly between your heels, stand tall.',
        breath: 'Inhale lowering down, exhale driving smoothly up through mid-foot.',
        formTips: [
          'Keep elbows tucked underneath the dumbbell and chest proud.',
          'Let knees track comfortably over your middle toes.',
          'Great warm-up before barbell back squats or standalone lower-body staple.'
        ],
        img: 'assets/posters/weights-1.jpg'
      },
      {
        num: 2,
        name: 'Barbell Back Squat',
        dose: '3 × 6–8 reps',
        seconds: 90,
        focus: 'Full Lower Body · Core',
        cue: 'Rest barbell comfortably across upper traps, brace your core, descend with control and drive up.',
        breath: 'Deep brace inhale before descending; steady exhale past the sticking point.',
        formTips: [
          'Start with an empty bar or light plates until every rep feels balanced.',
          'Keep whole foot grounded—heel, big toe, and little toe forming a tripod.',
          'Descend to a comfortable, pain-free parallel depth.'
        ],
        img: 'assets/posters/weights-2.jpg'
      },
      {
        num: 3,
        name: 'Barbell Romanian Deadlift',
        dose: '3 × 8–10 reps',
        seconds: 90,
        focus: 'Hamstrings · Glutes · Back',
        cue: 'Soft knees; hinge hips straight backward keeping the bar close to thighs and spine long.',
        breath: 'Inhale hinging back; exhale driving hips forward to stand tall.',
        formTips: [
          'Lower only until your hips stop moving backward (usually mid-shin).',
          'Keep lats engaged as if squeezing oranges in your armpits.',
          'Avoid rounding the lower back—stop early if hamstrings reach full stretch.'
        ],
        img: 'assets/posters/weights-3.jpg'
      },
      {
        num: 4,
        name: 'Standing Overhead Press',
        dose: '3 × 8–10 reps',
        seconds: 75,
        focus: 'Shoulders · Triceps · Core',
        cue: 'Brace glutes and ribs; press light dumbbells (or bar) smoothly overhead without leaning back.',
        breath: 'Exhale pressing up, inhale lowering calmly back to shoulder height.',
        formTips: [
          'Keep elbows angled slightly forward (~30°) rather than flared straight out.',
          'Tighten glutes and abs so your lower back stays completely neutral.',
          'Pause briefly at the bottom to keep reps clean and rhythmic.'
        ],
        img: 'assets/posters/weights-4.jpg'
      },
      {
        num: 5,
        name: 'Bent-Over Barbell Row',
        dose: '3 × 8–10 reps',
        seconds: 80,
        focus: 'Upper Back · Lats · Posture',
        cue: 'Hinge to a 45° flat back; pull barbell smoothly toward lower ribs squeezing shoulder blades.',
        breath: 'Exhale pulling bar toward ribs, inhale lowering slowly to full reach.',
        formTips: [
          'Keep neck long looking slightly ahead on the floor.',
          'Lead the pull with your elbows rather than shrugging shoulders up.',
          'Works equally well with a pair of light dumbbells.'
        ],
        img: 'assets/posters/weights-5.jpg'
      },
      {
        num: 6,
        name: 'Dumbbell Floor Press',
        dose: '3 × 10 reps',
        seconds: 75,
        focus: 'Chest · Triceps (Shoulder-Safe)',
        cue: 'Lie on your mat with knees bent; lower elbows gently to touch the floor, pause, press up.',
        breath: 'Inhale lowering elbows softly to floor, exhale pressing smooth and tall.',
        formTips: [
          'The floor naturally protects shoulders from over-stretching at the bottom.',
          'Angle elbows at roughly 45° from your torso rather than 90°.',
          'Can swap with standard Barbell Bench Press on full gym days.'
        ],
        img: 'assets/posters/weights-6.jpg'
      },
      {
        num: 7,
        name: 'Dumbbell Split Squat',
        dose: '2–3 × 8 / leg',
        seconds: 85,
        focus: 'Single-Leg Balance · Glutes',
        cue: 'Take a steady staggered stance holding light dumbbells; drop back knee softly straight down.',
        breath: 'Inhale descending smoothly, exhale driving up through the front foot.',
        formTips: [
          'Keep feet hip-width apart (like train tracks, not a tightrope) for rock-solid balance.',
          'Stand tall with a slight natural forward lean over the front hip.',
          'Builds knee resilience and balances left/right strength.'
        ],
        img: 'assets/posters/weights-7.jpg'
      },
      {
        num: 8,
        name: 'Standing Bicep Curl',
        dose: '2–3 × 10–12 reps',
        seconds: 65,
        focus: 'Biceps · Forearm Grip',
        cue: 'Elbows quiet at your sides; curl small dumbbells smoothly without swinging your torso.',
        breath: 'Exhale curling up, slow 3-second inhale lowering back down.',
        formTips: [
          'Use lighter weights you can control smoothly all the way down.',
          'Keep wrists straight and shoulders relaxed down away from ears.',
          'Alternate arms or lift together.'
        ],
        img: 'assets/posters/weights-8.jpg'
      },
      {
        num: 9,
        name: 'Lateral Shoulder Raise',
        dose: '2–3 × 12 reps',
        seconds: 65,
        focus: 'Side Delts · Shoulder Health',
        cue: 'With very light dumbbells and soft elbows, float arms gently out to shoulder height.',
        breath: 'Exhale floating arms out, slow controlled inhale lowering down.',
        formTips: [
          'Use light weights (5–15 lb)—keep neck and upper traps completely soft.',
          'Angle arms 15° slightly forward of your body for smooth shoulder joint clearance.',
          'Stop at shoulder height—no need to raise higher.'
        ],
        img: 'assets/posters/weights-9.jpg'
      }
    ]
  },

  kettlebell: {
    id: 'kettlebell',
    group: 'strength',
    kicker: 'Studio Wall Chart 04 · Dynamic Strength & Core',
    title: 'Kettlebell Foundations',
    subtitle: 'Nine essential single-kettlebell movements for hip power, shoulder resilience, grip strength, and functional core control.',
    modality: 'barbell',
    totalDuration: 22,
    cadence: '2–3 rounds · 8–12 crisp reps per move · Rest 45–60s between moves',
    artImage: 'assets/poster-kettlebell-art.jpg',
    footerNote: 'Start with a moderate kettlebell (12–16 kg / 25–35 lb) so every hinge, rack, and press stays crisp and controlled.',
    exercises: [
      {
        num: 1,
        name: 'Kettlebell Deadlift',
        dose: '3 × 10 reps',
        seconds: 75,
        focus: 'Posterior Chain · Hinge Setup',
        cue: 'Place bell between your ankles, hinge hips back with a long flat spine, and stand tall squeezing glutes.',
        breath: 'Inhale bracing core at the bottom; exhale driving smoothly up through mid-foot.',
        formTips: [
          'Keep shins nearly vertical and shoulders packed down away from ears.',
          'Think about pushing the floor away rather than pulling with your lower back.',
          'Master this hinge pattern first—it powers your swing and clean.'
        ],
        img: 'assets/posters/kettlebell-1.jpg'
      },
      {
        num: 2,
        name: 'Two-Hand Kettlebell Swing',
        dose: '3 × 12–15 reps',
        seconds: 65,
        focus: 'Glutes · Hamstrings · Conditioning',
        cue: 'Hike the bell high between thighs, snap hips cleanly to standing tall, and let arms float the bell to chest height.',
        breath: 'Sharp rhythmic exhale at the top lock-out; inhale on the back-swing hinge.',
        formTips: [
          'The swing is a crisp hip hinge—not a squat and not a front arm raise.',
          'Keep forearms connected lightly to your ribs on the way down before hinging late.',
          'Lock knees, glutes, and ribs upright at the top without leaning backward.'
        ],
        img: 'assets/posters/kettlebell-2.jpg'
      },
      {
        num: 3,
        name: 'Kettlebell Goblet Squat',
        dose: '3 × 8–10 reps',
        seconds: 75,
        focus: 'Quads · Glutes · Upright Posture',
        cue: 'Grip the kettlebell horns close to your chest, pull elbows down, and sit smoothly between your heels.',
        breath: 'Inhale descending smoothly; exhale standing tall with steady mid-foot pressure.',
        formTips: [
          'Pause for 1 calm second at the bottom to open hips gently.',
          'Keep chest proud and ribs stacked directly over your pelvis.',
          'Great daily mobility-and-strength combo.'
        ],
        img: 'assets/posters/kettlebell-3.jpg'
      },
      {
        num: 4,
        name: 'Single-Arm Front Rack Hold',
        dose: '20–30s / side',
        seconds: 65,
        focus: 'Core Bracing · Wrist & Shoulder',
        cue: 'Tuck the bell smoothly in the V between forearm and bicep, elbow anchored softly near your ribs.',
        breath: 'Calm belly breaths behind a gently braced core; keep opposite shoulder relaxed.',
        formTips: [
          'Keep your wrist completely straight—avoid letting the handle bend your hand backward.',
          'Stand tall without leaning away from the loaded side.',
          'Builds the safe home base for all single-arm presses and lunges.'
        ],
        img: 'assets/posters/kettlebell-4.jpg'
      },
      {
        num: 5,
        name: 'Single-Arm Overhead Press',
        dose: '3 × 6–8 / side',
        seconds: 80,
        focus: 'Shoulders · Triceps · Anti-Tilt Core',
        cue: 'From the front rack, brace glutes and abs and press the kettlebell straight up until bicep aligns beside ear.',
        breath: 'Exhale smoothly pressing overhead; inhale pulling elbow cleanly back into rack.',
        formTips: [
          'Keep ribs knitted down—avoid overarching your lower back as the arm locks out.',
          'Make a gentle fist with your free hand to stabilize your torso.',
          'Always control the lowering phase back into the rack.'
        ],
        img: 'assets/posters/kettlebell-5.jpg'
      },
      {
        num: 6,
        name: 'Single-Arm Bent-Over Row',
        dose: '3 × 10 / side',
        seconds: 80,
        focus: 'Lats · Upper Back · Grip',
        cue: 'Hinge to a balanced 45° flat back; pull the kettlebell smoothly toward your hip pocket keeping shoulders square.',
        breath: 'Exhale rowing elbow back; slow inhale lowering to a full, controlled reach.',
        formTips: [
          'Rest your free hand lightly on your front thigh for extra lower-back support.',
          'Avoid twisting your torso open as you pull—keep both shoulders level.',
          'Directly strengthens posture against desk and cycling hunch.'
        ],
        img: 'assets/posters/kettlebell-6.jpg'
      },
      {
        num: 7,
        name: 'Kettlebell Halo',
        dose: '6 circles each way',
        seconds: 60,
        focus: 'Shoulder Mobility · Deep Core',
        cue: 'Hold the bell upside-down by the horns and orbit it slowly and closely around your head without moving your ribs.',
        breath: 'Steady, unhurried nasal breathing as shoulders open smoothly behind the neck.',
        formTips: [
          'Keep elbows tucked softly downward as the bell passes behind your head.',
          'Brace glutes and abs so your head stays completely still while your shoulders glide.',
          'Use a lighter bell here—smooth control beats heavy weight.'
        ],
        img: 'assets/posters/kettlebell-7.jpg'
      },
      {
        num: 8,
        name: 'Kettlebell Reverse Lunge',
        dose: '2–3 × 8 / leg',
        seconds: 85,
        focus: 'Single-Leg Strength · Balance',
        cue: 'Hold the kettlebell in goblet hold at your chest, step smoothly backward, tap knee gently, and drive up tall.',
        breath: 'Inhale stepping back under control; exhale pressing through the front whole foot.',
        formTips: [
          'Stepping backward is gentler on knees than forward lunges.',
          'Keep feet hip-width apart like train tracks for easy balance.',
          'Maintain a slight natural torso angle over the front hip.'
        ],
        img: 'assets/posters/kettlebell-8.jpg'
      },
      {
        num: 9,
        name: "Suitcase Farmer's Carry",
        dose: '30–40s / side',
        seconds: 80,
        focus: 'Obliques · Grip · Posture',
        cue: 'Hold one kettlebell at your side and walk smoothly with level shoulders—resist leaning toward the weight.',
        breath: 'Calm, even breaths while standing tall through the crown of your head.',
        formTips: [
          'Imagine holding a matching bell in your empty hand to keep shoulders completely level.',
          'Take steady, unhurried steps with shoulders pulled lightly back and down.',
          'One of the highest-return spine-safe core exercises you can do.'
        ],
        img: 'assets/posters/kettlebell-9.jpg'
      }
    ]
  }
};
