// Curriculum definition for Learn The Keys 1 & 2 with real practice texts and target keys

export const CURRICULUM_DATA = {
  // LEARN THE KEYS 1
  intro: {
    id: "intro",
    title: "Introduction to Typing",
    category: "keys_1",
    type: "interactive_guide",
  },
  mouse_trackpad: {
    id: "mouse_trackpad",
    title: "Using a Mouse or Trackpad",
    category: "keys_1",
    type: "interactive_guide",
  },
  computer_parts: {
    id: "computer_parts",
    title: "Parts of a Computer",
    category: "keys_1",
    type: "interactive_guide",
  },

  // STARTING UP
  typing_jfs: {
    id: "typing_jfs",
    title: "J, F, and Space Keys",
    category: "keys_1",
    type: "typing",
    targetKeys: ["J", "F", " "],
    screens: [
      {
        id: 1,
        instruction: "Let's start with your home row index fingers: J and F!",
        text: "jjj fff jjj fff j f j f",
      },
      {
        id: 2,
        instruction: "Use your thumb to press the Spacebar between letters.",
        text: "j f j f j f jj ff jj ff",
      },
      {
        id: 3,
        instruction: "Practice alternating smoothly between left and right hand.",
        text: "jf fj jf fj jfj fjf jff fjj",
      },
    ],
  },
  typing_urk: {
    id: "typing_urk",
    title: "U, R, and K Keys",
    category: "keys_1",
    type: "typing",
    targetKeys: ["U", "R", "K", " "],
    screens: [
      {
        id: 1,
        instruction: "Reach up with your index fingers for U and R, and middle finger for K.",
        text: "uuu rrr kkk u r k u r k",
      },
      {
        id: 2,
        instruction: "Combine U, R, K with J and F from your home row.",
        text: "fur jug rug fur jug rug",
      },
      {
        id: 3,
        instruction: "Keep your eyes on the screen as you type these words.",
        text: "jerk fur rug jug ruff kuff",
      },
    ],
  },
  typing_dei: {
    id: "typing_dei",
    title: "D, E, and I Keys",
    category: "keys_1",
    type: "typing",
    targetKeys: ["D", "E", "I", " "],
    screens: [
      {
        id: 1,
        instruction: "Use your middle finger for D and I, and index finger for E.",
        text: "ddd eee iii d e i d e i",
      },
      {
        id: 2,
        instruction: "Let's type real words using D, E, I along with previous keys.",
        text: "red did feed ride deer fire",
      },
      {
        id: 3,
        instruction: "Great job! Keep a steady rhythm without rushing.",
        text: "free ride deer did feed red",
      },
    ],
  },
  typing_cgn: {
    id: "typing_cgn",
    title: "C, G, and N Keys",
    category: "keys_1",
    type: "typing",
    targetKeys: ["C", "G", "N", " "],
    screens: [
      {
        id: 1,
        instruction: "Reach to the center for G, and down for C and N.",
        text: "ccc ggg nnn c g n c g n",
      },
      {
        id: 2,
        instruction: "Let's combine C, G, N into common words.",
        text: "can gun nag gin cage nice",
      },
      {
        id: 3,
        instruction: "Build speed while keeping accuracy above 90%.",
        text: "green can nag cage nice gun",
      },
    ],
  },

  // LEARN THE KEYS 2
  keys2_tsl: {
    id: "keys2_tsl",
    title: "T, S, and L Keys",
    category: "keys_2",
    type: "typing",
    targetKeys: ["T", "S", "L", " "],
    screens: [
      {
        id: 1,
        instruction: "Reach up for T, and use ring/pinky fingers for S and L.",
        text: "ttt sss lll t s l t s l",
      },
      {
        id: 2,
        instruction: "Type words using T, S, L and your existing keys.",
        text: "sit list tell sell left tilt",
      },
      {
        id: 3,
        instruction: "Smooth, continuous typing practice.",
        text: "tell us list left sit tilt",
      },
    ],
  },
  keys2_oba: {
    id: "keys2_oba",
    title: "O, B, and A Keys",
    category: "keys_2",
    type: "typing",
    targetKeys: ["O", "B", "A", " "],
    screens: [
      {
        id: 1,
        instruction: "Left pinky for A, right ring for O, and reach for B.",
        text: "ooo bbb aaa o b a o b a",
      },
      {
        id: 2,
        instruction: "Practice typing words with O, B, A.",
        text: "boat ball rob bad bold born",
      },
      {
        id: 3,
        instruction: "Maintain proper posture and curved fingers.",
        text: "a boat and a ball bold rob",
      },
    ],
  },
  keys2_vhm: {
    id: "keys2_vhm",
    title: "V, H, and M Keys",
    category: "keys_2",
    type: "typing",
    targetKeys: ["V", "H", "M", " "],
    screens: [
      {
        id: 1,
        instruction: "Reach for index keys H, V, and M.",
        text: "vvv hhh mmm v h m v h m",
      },
      {
        id: 2,
        instruction: "Combine V, H, M into everyday words.",
        text: "have move him ham van more",
      },
      {
        id: 3,
        instruction: "Great reach control! Let's type a sentence.",
        text: "we have more ham in the van",
      },
    ],
  },

  // THE HOME STRETCH
  keys2_wxsemi: {
    id: "keys2_wxsemi",
    title: "W, X, and ; Keys",
    category: "keys_2",
    type: "typing",
    targetKeys: ["W", "X", ";", " "],
    screens: [
      {
        id: 1,
        instruction: "Ring finger for W, ring/middle for X, and pinky for semicolon.",
        text: "www xxx ;;; w x ; w x ;",
      },
      {
        id: 2,
        instruction: "Practice words with W and X.",
        text: "wax box six well next wave;",
      },
    ],
  },
  keys2_qyp: {
    id: "keys2_qyp",
    title: "Q, Y, and P Keys",
    category: "keys_2",
    type: "typing",
    targetKeys: ["Q", "Y", "P", " "],
    screens: [
      {
        id: 1,
        instruction: "Top row outer keys Q and P, and center reach Y.",
        text: "qqq yyy ppp q y p q y p",
      },
      {
        id: 2,
        instruction: "Type words using Q, Y, P.",
        text: "quit play year open quiet yes",
      },
    ],
  },
  keys2_zenter: {
    id: "keys2_zenter",
    title: "Z and Enter Keys",
    category: "keys_2",
    type: "typing",
    targetKeys: ["Z", "Enter", " "],
    screens: [
      {
        id: 1,
        instruction: "Left pinky reaches down for Z.",
        text: "zzz zzz zoo zone size zero",
      },
    ],
  },
  keys2_period: {
    id: "keys2_period",
    title: "Period and Comma",
    category: "keys_2",
    type: "typing",
    targetKeys: [".", ",", " "],
    screens: [
      {
        id: 1,
        instruction: "Right ring finger for period, middle finger for comma.",
        text: "cat, dog, bird. yes, no, ok.",
      },
    ],
  },

  // WORD PRACTICE
  keys2_rhyme: {
    id: "keys2_rhyme",
    title: "Rhyming Words",
    category: "keys_2",
    type: "typing",
    targetKeys: ["A", "E", "I", "O", "U", " "],
    screens: [
      {
        id: 1,
        instruction: "Practice typing rhyming word patterns.",
        text: "cat hat mat bat sat rat fat",
      },
      {
        id: 2,
        instruction: "More rhyming words for speed and muscle memory.",
        text: "bake make cake lake take wake",
      },
    ],
  },
  keys2_freq: {
    id: "keys2_freq",
    title: "High Frequency Words",
    category: "keys_2",
    type: "typing",
    targetKeys: ["T", "H", "E", "A", "N", "D", " "],
    screens: [
      {
        id: 1,
        instruction: "These are the most common words in English.",
        text: "the of and a to in is you that",
      },
      {
        id: 2,
        instruction: "Keep your eyes on the text for maximum flow.",
        text: "it he was for on are as with his",
      },
    ],
  },
  keys2_vocab: {
    id: "keys2_vocab",
    title: "Vocabulary Practice",
    category: "keys_2",
    type: "typing",
    targetKeys: ["A", "B", "C", "D", "E", " "],
    screens: [
      {
        id: 1,
        instruction: "Expand vocabulary while practicing typing accuracy.",
        text: "brave calm eager gentle happy",
      },
    ],
  },

  // WRAPPING UP
  keys2_rev2: {
    id: "keys2_rev2",
    title: "Beginner Review 2",
    category: "keys_2",
    type: "typing",
    targetKeys: ["A", "B", "C", "D", "E", "F", "G", "H", "I", "J", "K", "L", "M", "N", "O", "P", "Q", "R", "S", "T", "U", "V", "W", "X", "Y", "Z", " "],
    screens: [
      {
        id: 1,
        instruction: "Comprehensive review of all beginner keys.",
        text: "the quick brown fox jumps over the lazy dog",
      },
    ],
  },
  keys2_pers: {
    id: "keys2_pers",
    title: "Personalized Practice",
    category: "keys_2",
    type: "typing",
    targetKeys: ["C", "G", "N", "U", "R", " "],
    screens: [
      {
        id: 1,
        instruction: "Focusing on your most commonly missed keys.",
        text: "can gun nag fur jug rug nice",
      },
    ],
  },
  keys2_assess: {
    id: "keys2_assess",
    title: "Assessment 1",
    category: "keys_2",
    type: "typing",
    targetKeys: ["A", "B", "C", "D", "E", "F", "G", "H", "I", "J", "K", "L", "M", "N", "O", "P", "Q", "R", "S", "T", "U", "V", "W", "X", "Y", "Z", " "],
    screens: [
      {
        id: 1,
        instruction: "Final assessment test! Try for 100% accuracy.",
        text: "typing is a valuable skill for work and creative projects",
      },
    ],
  },

  // ==========================================
  // CLASSIC LESSONS
  // ==========================================
  // Home Row
  cls_home_fj: {
    id: "cls_home_fj",
    title: "Lesson 1 : F J",
    category: "classic_home",
    type: "typing",
    targetKeys: ["F", "J", " "],
    screens: [
      { id: 1, instruction: "Rest index fingers on F and J bumps.", text: "fff jjj ff jj f j f j" },
      { id: 2, instruction: "Keep your wrists elevated.", text: "fj jf ff jj fj jf" },
    ],
  },
  cls_home_dk: {
    id: "cls_home_dk",
    title: "Lesson 2 : D K",
    category: "classic_home",
    type: "typing",
    targetKeys: ["D", "K", " "],
    screens: [
      { id: 1, instruction: "Use middle fingers for D and K.", text: "ddd kkk dd kk d k d k" },
      { id: 2, instruction: "Combine with F and J.", text: "fd jk df kj f d j k" },
    ],
  },
  cls_home_fjdk_rev: {
    id: "cls_home_fjdk_rev",
    title: "Review 1 : F J D K",
    category: "classic_home",
    type: "typing",
    targetKeys: ["F", "J", "D", "K", " "],
    screens: [
      { id: 1, instruction: "Reviewing index and middle fingers.", text: "fd kj df jk ffd jjk" },
    ],
  },
  cls_home_sl: {
    id: "cls_home_sl",
    title: "Lesson 3 : S L",
    category: "classic_home",
    type: "typing",
    targetKeys: ["S", "L", " "],
    screens: [
      { id: 1, instruction: "Use ring fingers for S and L.", text: "sss lll ss ll s l s l" },
      { id: 2, instruction: "Combine S and L with D and K.", text: "ls kd sl dk slkd" },
    ],
  },
  cls_home_asemi: {
    id: "cls_home_asemi",
    title: "Lesson 4 : A ;",
    category: "classic_home",
    type: "typing",
    targetKeys: ["A", ";", " "],
    screens: [
      { id: 1, instruction: "Use pinky fingers for A and ;.", text: "aaa ;;; aa ;; a ; a ;" },
      { id: 2, instruction: "Full outer home row practice.", text: "as ;l sa l; asdf jkl;" },
    ],
  },
  cls_home_slasemi_rev: {
    id: "cls_home_slasemi_rev",
    title: "Review 2 : S L A ;",
    category: "classic_home",
    type: "typing",
    targetKeys: ["S", "L", "A", ";", " "],
    screens: [
      { id: 1, instruction: "Reviewing ring and pinky fingers.", text: "asla ;lsa aass ;;ll" },
    ],
  },
  cls_home_gh: {
    id: "cls_home_gh",
    title: "Lesson 5 : G H",
    category: "classic_home",
    type: "typing",
    targetKeys: ["G", "H", " "],
    screens: [
      { id: 1, instruction: "Reach inward with index fingers for G and H.", text: "ggg hhh gg hh g h g h" },
      { id: 2, instruction: "Return index fingers back to F and J.", text: "fg jh gf hj fgjh" },
    ],
  },
  cls_home_all_rev: {
    id: "cls_home_all_rev",
    title: "Review 3 : Home Row",
    category: "classic_home",
    type: "typing",
    targetKeys: ["A", "S", "D", "F", "G", "H", "J", "K", "L", ";", " "],
    screens: [
      { id: 1, instruction: "Mastering the entire Home Row.", text: "asdfg hjkl; asdf gh jkl;" },
      { id: 2, instruction: "Practice home row words.", text: "glad had fall ask flash" },
    ],
  },

  // Top Row
  cls_top_ru: {
    id: "cls_top_ru",
    title: "Lesson 6 : R U",
    category: "classic_top",
    type: "typing",
    targetKeys: ["R", "U", " "],
    screens: [
      { id: 1, instruction: "Reach up with index fingers for R and U.", text: "rrr uuu rr uu r u r u" },
      { id: 2, instruction: "Practice reaching from F and J.", text: "fr ju rf uj fur rug" },
    ],
  },
  cls_top_ei: {
    id: "cls_top_ei",
    title: "Lesson 7 : E I",
    category: "classic_top",
    type: "typing",
    targetKeys: ["E", "I", " "],
    screens: [
      { id: 1, instruction: "Reach up with middle fingers for E and I.", text: "eee iii ee ii e i e i" },
      { id: 2, instruction: "Combine E and I with D and K.", text: "de ki ed ik red kid" },
    ],
  },
  cls_top_ruei_rev: {
    id: "cls_top_ruei_rev",
    title: "Review 4 : R U E I",
    category: "classic_top",
    type: "typing",
    targetKeys: ["R", "U", "E", "I", " "],
    screens: [
      { id: 1, instruction: "Reviewing R, U, E, and I.", text: "rue ire ride rude fire" },
    ],
  },
  cls_top_wo: {
    id: "cls_top_wo",
    title: "Lesson 8 : W O",
    category: "classic_top",
    type: "typing",
    targetKeys: ["W", "O", " "],
    screens: [
      { id: 1, instruction: "Reach up with ring fingers for W and O.", text: "www ooo ww oo w o w o" },
      { id: 2, instruction: "Combine W and O with S and L.", text: "sw lo ws ol word low" },
    ],
  },
  cls_top_qp: {
    id: "cls_top_qp",
    title: "Lesson 9 : Q P",
    category: "classic_top",
    type: "typing",
    targetKeys: ["Q", "P", " "],
    screens: [
      { id: 1, instruction: "Reach up with pinky fingers for Q and P.", text: "qqq ppp qq pp q p q p" },
      { id: 2, instruction: "Combine Q and P with A and ;.", text: "aq ;p qa p; quit part" },
    ],
  },
  cls_top_woqp_rev: {
    id: "cls_top_woqp_rev",
    title: "Review 5 : W O Q P",
    category: "classic_top",
    type: "typing",
    targetKeys: ["W", "O", "Q", "P", " "],
    screens: [
      { id: 1, instruction: "Reviewing outer top row keys.", text: "wq op pow wow prop" },
    ],
  },
  cls_top_ty: {
    id: "cls_top_ty",
    title: "Lesson 10 : T Y",
    category: "classic_top",
    type: "typing",
    targetKeys: ["T", "Y", " "],
    screens: [
      { id: 1, instruction: "Reach inward and up for T and Y.", text: "ttt yyy tt yy t y t y" },
      { id: 2, instruction: "Practice T and Y words.", text: "try yet toy you type" },
    ],
  },
  cls_top_all_rev: {
    id: "cls_top_all_rev",
    title: "Review 6 : Top Row",
    category: "classic_top",
    type: "typing",
    targetKeys: ["Q", "W", "E", "R", "T", "Y", "U", "I", "O", "P", " "],
    screens: [
      { id: 1, instruction: "Mastering the Top Row.", text: "qwert yuiop quiet power" },
    ],
  },

  // Bottom Row
  cls_bot_vm: {
    id: "cls_bot_vm",
    title: "Lesson 11 : V M",
    category: "classic_bottom",
    type: "typing",
    targetKeys: ["V", "M", " "],
    screens: [
      { id: 1, instruction: "Reach down with index fingers for V and M.", text: "vvv mmm vv mm v m v m" },
      { id: 2, instruction: "Practice V and M words.", text: "van man move view" },
    ],
  },
  cls_bot_ccomma: {
    id: "cls_bot_ccomma",
    title: "Lesson 12 : C ,",
    category: "classic_bottom",
    type: "typing",
    targetKeys: ["C", ",", " "],
    screens: [
      { id: 1, instruction: "Reach down with middle fingers for C and ,.", text: "ccc ,,, cc ,, c , c ," },
      { id: 2, instruction: "Combine C and comma in phrases.", text: "can, come, call, cool," },
    ],
  },
  cls_bot_vmccomma_rev: {
    id: "cls_bot_vmccomma_rev",
    title: "Review 7 : V M C ,",
    category: "classic_bottom",
    type: "typing",
    targetKeys: ["V", "M", "C", ",", " "],
    screens: [
      { id: 1, instruction: "Reviewing V, M, C, and comma.", text: "vic, mac, cam, cave," },
    ],
  },
  cls_bot_xdot: {
    id: "cls_bot_xdot",
    title: "Lesson 13 : X .",
    category: "classic_bottom",
    type: "typing",
    targetKeys: ["X", ".", " "],
    screens: [
      { id: 1, instruction: "Reach down with ring fingers for X and period.", text: "xxx ... xx .. x . x ." },
      { id: 2, instruction: "End sentences with period.", text: "six. box. fix. mix." },
    ],
  },
  cls_bot_zapos: {
    id: "cls_bot_zapos",
    title: "Lesson 14 : Z '",
    category: "classic_bottom",
    type: "typing",
    targetKeys: ["Z", "'", " "],
    screens: [
      { id: 1, instruction: "Reach down with pinky fingers for Z and apostrophe.", text: "zzz ''' zz '' z ' z '" },
      { id: 2, instruction: "Practice contractions and Z words.", text: "zoo's it's can't zone'" },
    ],
  },
  cls_bot_xdotzapos_rev: {
    id: "cls_bot_xdotzapos_rev",
    title: "Review 8 : X . Z '",
    category: "classic_bottom",
    type: "typing",
    targetKeys: ["X", ".", "Z", "'", " "],
    screens: [
      { id: 1, instruction: "Reviewing X, period, Z, and apostrophe.", text: "fox's. zoo. six's. ax." },
    ],
  },
  cls_bot_bn: {
    id: "cls_bot_bn",
    title: "Lesson 15 : B N",
    category: "classic_bottom",
    type: "typing",
    targetKeys: ["B", "N", " "],
    screens: [
      { id: 1, instruction: "Reach inward and down for B and N.", text: "bbb nnn bb nn b n b n" },
      { id: 2, instruction: "Practice B and N words.", text: "ban bin nub bun nab" },
    ],
  },
  cls_bot_all_rev: {
    id: "cls_bot_all_rev",
    title: "Review 9 : Bottom Row",
    category: "classic_bottom",
    type: "typing",
    targetKeys: ["Z", "X", "C", "V", "B", "N", "M", ",", ".", "'", " "],
    screens: [
      { id: 1, instruction: "Mastering the Bottom Row.", text: "zxcv bnm,.' van, box." },
    ],
  },

  // All Keys
  cls_all_shift: {
    id: "cls_all_shift",
    title: "Lesson 16 : Shift",
    category: "classic_all",
    type: "typing",
    targetKeys: ["SHIFT", "A", "B", "C", " "],
    screens: [
      { id: 1, instruction: "Use opposite pinky for Shift key.", text: "Ada Bob Cal Dan Eve" },
    ],
  },
  cls_all_punc: {
    id: "cls_all_punc",
    title: 'Lesson 17 : " ! ?',
    category: "classic_all",
    type: "typing",
    targetKeys: ['"', "!", "?", " "],
    screens: [
      { id: 1, instruction: "Hold Shift for exclamation and question mark.", text: '"Hi!" "Who?" "Yes!"' },
    ],
  },
  cls_all_shift_rev: {
    id: "cls_all_shift_rev",
    title: "Review 10 : Shift",
    category: "classic_all",
    type: "typing",
    targetKeys: ["SHIFT", " "],
    screens: [
      { id: 1, instruction: "Review capitalization across all rows.", text: "London Paris Tokyo Rome" },
    ],
  },
  cls_all_idx_rev: {
    id: "cls_all_idx_rev",
    title: "Review 11 : Index Finger",
    category: "classic_all",
    type: "typing",
    targetKeys: ["F", "G", "R", "T", "V", "B", "J", "H", "U", "Y", "M", "N", " "],
    screens: [
      { id: 1, instruction: "Reviewing all index finger reaches.", text: "frtgb juyhn fun run gun" },
    ],
  },
  cls_all_mid_rev: {
    id: "cls_all_mid_rev",
    title: "Review 12 : Middle Finger",
    category: "classic_all",
    type: "typing",
    targetKeys: ["D", "E", "C", "K", "I", ",", " "],
    screens: [
      { id: 1, instruction: "Reviewing all middle finger reaches.", text: "dec ki, ice, kick, nice," },
    ],
  },
  cls_all_ring_rev: {
    id: "cls_all_ring_rev",
    title: "Review 13 : Ring Finger",
    category: "classic_all",
    type: "typing",
    targetKeys: ["S", "W", "X", "L", "O", ".", " "],
    screens: [
      { id: 1, instruction: "Reviewing all ring finger reaches.", text: "swx lo. slow. wool. ox." },
    ],
  },
  cls_all_pinky_rev: {
    id: "cls_all_pinky_rev",
    title: "Review 14 : Pinky Finger",
    category: "classic_all",
    type: "typing",
    targetKeys: ["A", "Q", "Z", ";", "P", "'", " "],
    screens: [
      { id: 1, instruction: "Reviewing all pinky finger reaches.", text: "aqz ;p' quiz; zap's" },
    ],
  },
  cls_all_master_rev: {
    id: "cls_all_master_rev",
    title: "Review 15 : All",
    category: "classic_all",
    type: "typing",
    targetKeys: ["A", "B", "C", "D", "E", "F", "G", "H", "I", "J", "K", "L", "M", "N", "O", "P", "Q", "R", "S", "T", "U", "V", "W", "X", "Y", "Z", " "],
    screens: [
      { id: 1, instruction: "Complete classic keyboard mastery review.", text: "the quick brown fox jumps over the lazy dog" },
    ],
  },

  // ==========================================
  // ADVANCED LESSONS
  // ==========================================
  // Home Row
  adv_home_1: {
    id: "adv_home_1",
    title: "Advanced Lesson 1 : A J K L",
    category: "advanced_home",
    type: "typing",
    targetKeys: ["A", "J", "K", "L", " "],
    screens: [
      { id: 1, instruction: "Advanced home row rhythm combinations.", text: "ajak alak jalk lajk klaj" },
    ],
  },
  adv_home_2: {
    id: "adv_home_2",
    title: "Advanced Lesson 2 : S D F",
    category: "advanced_home",
    type: "typing",
    targetKeys: ["S", "D", "F", " "],
    screens: [
      { id: 1, instruction: "Left hand home row patterns.", text: "fsd dfs sfd fds sdf dsf" },
    ],
  },
  adv_home_3: {
    id: "adv_home_3",
    title: "Advanced Lesson 3 : G H",
    category: "advanced_home",
    type: "typing",
    targetKeys: ["G", "H", " "],
    screens: [
      { id: 1, instruction: "Inward home row speed drills.", text: "ghg hgh gg hh ghjh fghg" },
    ],
  },
  adv_home_rev: {
    id: "adv_home_rev",
    title: "Advanced Review 1 : Home Row",
    category: "advanced_home",
    type: "typing",
    targetKeys: ["A", "S", "D", "F", "G", "H", "J", "K", "L", " "],
    screens: [
      { id: 1, instruction: "Advanced Home Row endurance.", text: "half glad flag dash lash gash" },
    ],
  },

  // Top Row
  adv_top_1: {
    id: "adv_top_1",
    title: "Advanced Lesson 4 : E I",
    category: "advanced_top",
    type: "typing",
    targetKeys: ["E", "I", " "],
    screens: [
      { id: 1, instruction: "Vowel coordination drills.", text: "eie iei eii iee ieie eiei" },
    ],
  },
  adv_top_2: {
    id: "adv_top_2",
    title: "Advanced Lesson 5 : O U",
    category: "advanced_top",
    type: "typing",
    targetKeys: ["O", "U", " "],
    screens: [
      { id: 1, instruction: "Back vowel coordination.", text: "ouo uou ouu uoo ouou uouo" },
    ],
  },
  adv_top_rev1: {
    id: "adv_top_rev1",
    title: "Advanced Review 2 : E I O U",
    category: "advanced_top",
    type: "typing",
    targetKeys: ["E", "I", "O", "U", " "],
    screens: [
      { id: 1, instruction: "All top row vowels together.", text: "audio euro quiet route voice" },
    ],
  },
  adv_top_3: {
    id: "adv_top_3",
    title: "Advanced Lesson 6 : R T Y",
    category: "advanced_top",
    type: "typing",
    targetKeys: ["R", "T", "Y", " "],
    screens: [
      { id: 1, instruction: "Top row reach sequences.", text: "rty tyr ytr try yet tyro" },
    ],
  },
  adv_top_4: {
    id: "adv_top_4",
    title: "Advanced Lesson 7 : Q W P",
    category: "advanced_top",
    type: "typing",
    targetKeys: ["Q", "W", "P", " "],
    screens: [
      { id: 1, instruction: "Outer top row pinky and ring drills.", text: "qwp pwq wqp power wrap" },
    ],
  },
  adv_top_rev2: {
    id: "adv_top_rev2",
    title: "Advanced Review 3 : Top Row",
    category: "advanced_top",
    type: "typing",
    targetKeys: ["Q", "W", "E", "R", "T", "Y", "U", "I", "O", "P", " "],
    screens: [
      { id: 1, instruction: "Advanced top row mastery words.", text: "report output purity quote type" },
    ],
  },

  // Bottom Row
  adv_bot_1: {
    id: "adv_bot_1",
    title: "Advanced Lesson 8 : C V N M",
    category: "advanced_bottom",
    type: "typing",
    targetKeys: ["C", "V", "N", "M", " "],
    screens: [
      { id: 1, instruction: "Inner bottom row sequences.", text: "cvnm nmvc mncv cvmn common" },
    ],
  },
  adv_bot_2: {
    id: "adv_bot_2",
    title: "Advanced Lesson 9 : Z X B",
    category: "advanced_bottom",
    type: "typing",
    targetKeys: ["Z", "X", "B", " "],
    screens: [
      { id: 1, instruction: "Outer and center bottom row drills.", text: "zxb bxz xzb buzz box zebra" },
    ],
  },
  adv_bot_rev: {
    id: "adv_bot_rev",
    title: "Advanced Review 4 : Bottom Row",
    category: "advanced_bottom",
    type: "typing",
    targetKeys: ["Z", "X", "C", "V", "B", "N", "M", " "],
    screens: [
      { id: 1, instruction: "Advanced bottom row complete drill.", text: "maximum combat vacuum bronze" },
    ],
  },

  // All Row
  adv_all_1: {
    id: "adv_all_1",
    title: "Advanced Lesson 10 : Shift",
    category: "advanced_all",
    type: "typing",
    targetKeys: ["SHIFT", " "],
    screens: [
      { id: 1, instruction: "Advanced proper noun capitalization speed.", text: "Google Microsoft Apple Amazon" },
    ],
  },
  adv_all_2: {
    id: "adv_all_2",
    title: "Advanced Lesson 11 : Punctuation",
    category: "advanced_all",
    type: "typing",
    targetKeys: [",", ".", ";", "'", '"', "!", "?", " "],
    screens: [
      { id: 1, instruction: "Complex punctuation in sentence context.", text: '"Ready?" she asked; "Yes!" he said.' },
    ],
  },
  adv_all_rev: {
    id: "adv_all_rev",
    title: "Advanced Review 5 : All",
    category: "advanced_all",
    type: "typing",
    targetKeys: ["A", "B", "C", "D", "E", "F", "G", "H", "I", "J", "K", "L", "M", "N", "O", "P", "Q", "R", "S", "T", "U", "V", "W", "X", "Y", "Z", " "],
    screens: [
      { id: 1, instruction: "Advanced typing speed and accuracy challenge.", text: "pack my box with five dozen liquor jugs" },
    ],
  },

  // ==========================================
  // PERSONALIZED PRACTICE (from errorKeys)
  // ==========================================
  problem_keys: {
    id: "problem_keys",
    title: "Personalized Practice (Error Keys)",
    category: "problem_keys",
    type: "typing",
    targetKeys: ["E", "R", "T", "Y", " "],
    screens: [
      { id: 1, instruction: "Dynamic practice focusing on your most missed keys.", text: "error retry typo your entry" },
    ],
  },
};

export function getLessonData(lessonId) {
  // If requesting personalized practice / errorKeys, check localStorage dynamically
  if (lessonId === "problem_keys" || lessonId === "pers_custom") {
    if (typeof window !== "undefined") {
      try {
        const rawErrors = localStorage.getItem("jaz_typing_error_keys");
        if (rawErrors) {
          const keys = JSON.parse(rawErrors);
          if (Array.isArray(keys) && keys.length > 0) {
            const customText = keys.join(" ") + " " + keys.join(" ") + " " + keys.join(" ");
            return {
              id: "problem_keys",
              title: "Personalized Practice",
              category: "problem_keys",
              type: "typing",
              targetKeys: [...keys, " "],
              screens: [
                {
                  id: 1,
                  instruction: `Custom drill generated from your error keys: ${keys.join(", ")}`,
                  text: customText.toLowerCase(),
                },
              ],
            };
          }
        }
      } catch (e) {
        console.error("Error loading errorKeys:", e);
      }
    }
  }

  return CURRICULUM_DATA[lessonId] || CURRICULUM_DATA.typing_cgn;
}
