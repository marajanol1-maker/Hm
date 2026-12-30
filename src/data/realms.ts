import { RealmData, RealmId } from '../types/quiz';

export const PORTAL_BG_PATH = '/src/assets/images/portal_sanctuary_bg_1798593455955.jpg';

export const REALMS: RealmData[] = [
  {
    id: 'harry-potter',
    title: {
      ar: 'هاري بوتر',
      en: 'Harry Potter',
    },
    englishBrand: 'Harry Potter',
    shortLabel: {
      ar: 'هوغوورتس',
      en: 'Hogwarts',
    },
    tagline: {
      ar: 'بيتك في قلعة السحر والنجوم',
      en: 'Your house beneath the enchanted ceiling',
    },
    description: {
      ar: 'اختبار نفسي من ١٦ عبارة يقيس شجاعتك وطموحك وحكمتك ووفاءك لتحديد بيتك الحقيقي في هوغوورتس.',
      en: 'A 16-statement personality assessment weighing courage, ambition, wisdom, and loyalty to reveal your Hogwarts house.',
    },
    resultHeading: {
      ar: 'قد اختارك بيت',
      en: 'You belong to',
    },
    imagePath: '/assets/aistudio/IMG_0504_7719488f.jpeg',
    imagePosition: 'object-center',
    accentHex: '#e0a943',
    glowRgba: 'rgba(224, 169, 67, 0.22)',
    houses: [
      {
        id: 'gryffindor',
        name: { ar: 'جريفندور', en: 'Gryffindor' },
        subtitle: { ar: 'بيت الشجاعة والنار', en: 'House of Courage & Flame' },
        motto: {
          ar: '«حيث تقيم القلوب الجريئة التي لا تخشى العتمة.»',
          en: '"Where dwell the brave at heart."',
        },
        description: {
          ar: 'تتحرك بصدقك قبل حساباتك، وتمدّ يدك عندما يتردد الآخرون. ترى في المواجهة حمايةً لمن تحب، وتحمل في داخلك جذوةً تشتعل كلما اشتد الظلام.',
          en: 'You act on conviction before hesitation and step forward when others falter. Your fire is protective, bold, and brightest when the shadows deepen.',
        },
        traits: [
          { ar: 'الشجاعة', en: 'Courage' },
          { ar: 'الفروسية', en: 'Chivalry' },
          { ar: 'العزيمة', en: 'Resolve' },
        ],
        elementOrSeat: { ar: 'عنصر النار · برج جريفندور', en: 'Element of Fire · Gryffindor Tower' },
        accentColor: '#c94a3f',
        secondaryColor: '#e6b450',
        crestImage: '/assets/aistudio/IMG_0533_f705bebf.png',
        crestStyle: 'transparent',
        crestKind: 'gryffindor',
      },
      {
        id: 'slytherin',
        name: { ar: 'سليذرين', en: 'Slytherin' },
        subtitle: { ar: 'بيت الطموح والدهاء', en: 'House of Ambition & Cunning' },
        motto: {
          ar: '«العظمة لا تُمنح صدفةً، بل تُصاغ بإرادة لا تلين.»',
          en: '"Those cunning folk use any means to achieve their ends."',
        },
        description: {
          ar: 'تمتلك بصيرةً حادة تقرأ ما خلف الكلمات، ولا ترضى بأن تقف في الهامش حين يمكنك رسم الطريق. تحفظ ولاءك للقلّة التي تستحق ثقتك.',
          en: 'You read beneath the surface and refuse to leave destiny to chance. Calculating yet fiercely loyal to the chosen few, you turn obstacles into leverage.',
        },
        traits: [
          { ar: 'الطموح', en: 'Ambition' },
          { ar: 'الدهاء', en: 'Cunning' },
          { ar: 'المهارة', en: 'Resourcefulness' },
        ],
        elementOrSeat: { ar: 'عنصر الماء · زنزانات البحيرة', en: 'Element of Water · The Dungeons' },
        accentColor: '#3f9d73',
        secondaryColor: '#aeb9c4',
        crestImage: '/assets/aistudio/IMG_0540_4566626e.png',
        crestStyle: 'transparent',
        crestKind: 'slytherin',
      },
      {
        id: 'ravenclaw',
        name: { ar: 'رافنكلو', en: 'Ravenclaw' },
        subtitle: { ar: 'بيت الحكمة والفضول', en: 'House of Wit & Wonder' },
        motto: {
          ar: '«العقل الراجح هو أعظم كنزٍ يملكه الإنسان.»',
          en: '"Wit beyond measure is man’s greatest treasure."',
        },
        description: {
          ar: 'تسكن في الأسئلة أكثر من الأجوبة الجاهزة. تحلّق بخيالك نحو ما لا يراه غيرك، وتبحث عن الجمال في المنطق والفن والأسرار القديمة.',
          en: 'You dwell comfortably in mystery and prize clarity over noise. Independent in thought, you collect quiet truths and see patterns hidden from hurried eyes.',
        },
        traits: [
          { ar: 'الحكمة', en: 'Wisdom' },
          { ar: 'البصيرة', en: 'Insight' },
          { ar: 'الأصالة', en: 'Originality' },
        ],
        elementOrSeat: { ar: 'عنصر الهواء · البرج الشرقي', en: 'Element of Air · Ravenclaw Tower' },
        accentColor: '#4f82c4',
        secondaryColor: '#b99364',
        crestImage: '/assets/aistudio/IMG_0537_df1d0843.png',
        crestStyle: 'transparent',
        crestKind: 'ravenclaw',
      },
      {
        id: 'hufflepuff',
        name: { ar: 'هافلباف', en: 'Hufflepuff' },
        subtitle: { ar: 'بيت الوفاء والعدل', en: 'House of Loyalty & Steadfastness' },
        motto: {
          ar: '«بالصبر والصدق والإنصاف تبقى الجذور راسخة.»',
          en: '"Just and loyal, patient and true, unafraid of toil."',
        },
        description: {
          ar: 'لا يغريك الضجيج بقدر ما يهمك أن يكون أثرك حقيقيًا ودافئًا. تقف بجانب أصدقائك حين يتبدّل كل شيء، وتؤمن بأن اللطف شكلٌ عميق من أشكال القوة.',
          en: 'You value sincerity over spectacle and stand firm when seasons turn harsh. Steady, fair, and deeply grounded, you turn endurance into quiet grace.',
        },
        traits: [
          { ar: 'الوفاء', en: 'Loyalty' },
          { ar: 'العدل', en: 'Fairness' },
          { ar: 'الصبر', en: 'Patience' },
        ],
        elementOrSeat: { ar: 'عنصر الأرض · قرب القبو الدافئ', en: 'Element of Earth · The Basement' },
        accentColor: '#d9b141',
        secondaryColor: '#8d7b68',
        crestImage: '/assets/aistudio/IMG_0531_5fc9a012.png',
        crestStyle: 'transparent',
        crestKind: 'hufflepuff',
      },
    ],
    questions: [
      {
        id: 'hp-q1',
        prompt: {
          ar: 'هل ترى أن شخصيتك قيادية وتميل لأخذ المبادرة في المواقف الصعبة؟',
          en: 'Do you have a natural leadership personality that steps forward during crises?',
        },
        weights: { gryffindor: 2, slytherin: 1 },
      },
      {
        id: 'hp-q2',
        prompt: {
          ar: 'هل تستمتع بقضاء وقت طويل في البحث والقراءة وفهم التفاصيل المعقدة؟',
          en: 'Do you enjoy spending quiet hours researching, reading, and understanding complex ideas?',
        },
        weights: { ravenclaw: 2 },
      },
      {
        id: 'hp-q3',
        prompt: {
          ar: 'هل تضع طموحك وأهدافك الكبرى فوق إرضاء من حولك؟',
          en: 'Do you place your personal ambitions and long-term goals ahead of pleasing everyone?',
        },
        weights: { slytherin: 2, hufflepuff: -1 },
      },
      {
        id: 'hp-q4',
        prompt: {
          ar: 'هل تشعر أن الوفاء لأصدقائك وراحتهم أهم من الفوز والمجد؟',
          en: 'Do you believe loyalty and protecting friends matter more than winning glory?',
        },
        weights: { hufflepuff: 2, gryffindor: 1 },
      },
      {
        id: 'hp-q5',
        prompt: {
          ar: 'هل تنجذب للمغامرة والمخاطرة حتى عندما تكون النتيجة غير مضمونة؟',
          en: 'Are you drawn to bold risks and adventures even when the outcome is uncertain?',
        },
        weights: { gryffindor: 2, ravenclaw: -1 },
      },
      {
        id: 'hp-q6',
        prompt: {
          ar: 'هل تجيد قراءة نوايا الناس وما يخفونه خلف كلماتهم بسهولة؟',
          en: 'Can you easily read people’s hidden motives before revealing your own thoughts?',
        },
        weights: { slytherin: 2, ravenclaw: 1 },
      },
      {
        id: 'hp-q7',
        prompt: {
          ar: 'هل تجد متعة حقيقية في حل الألغاز ومناقشة الأفكار غير التقليدية؟',
          en: 'Do you find deep pleasure in solving riddles and debating unconventional ideas?',
        },
        weights: { ravenclaw: 2 },
      },
      {
        id: 'hp-q8',
        prompt: {
          ar: 'هل تؤمن بأن الصبر والعمل الهادئ الثابت يتفوقان دائمًا على الاندفاع؟',
          en: 'Do you believe patience and steady, honest effort always outlast impulsive brilliance?',
        },
        weights: { hufflepuff: 2, gryffindor: -1 },
      },
      {
        id: 'hp-q9',
        prompt: {
          ar: 'عندما ترى ظلمًا يقع أمامك، هل تتدخل فورًا ولو كلّفك ذلك خسارة شخصية؟',
          en: 'When you witness injustice right in front of you, do you step in immediately despite personal cost?',
        },
        weights: { gryffindor: 2, hufflepuff: 1 },
      },
      {
        id: 'hp-q10',
        prompt: {
          ar: 'هل تحرص دائمًا على إعداد خطط بديلة كي لا تجد نفسك في موقف ضعف؟',
          en: 'Do you always keep backup plans ready so you are never caught in a weak position?',
        },
        weights: { slytherin: 2 },
      },
      {
        id: 'hp-q11',
        prompt: {
          ar: 'هل تتمسّك باستقلالية تفكيرك وترفض الرأي السائد لمجرد أن الجميع يتبعه؟',
          en: 'Do you protect your independent thinking and reject consensus simply because it is popular?',
        },
        weights: { ravenclaw: 2, slytherin: 1 },
      },
      {
        id: 'hp-q12',
        prompt: {
          ar: 'هل تحرص على أن يشعر كل شخص في مجموعتك بالعدل والاحترام دون تهميش؟',
          en: 'Do you make a conscious effort to ensure everyone in a group feels treated fairly and included?',
        },
        weights: { hufflepuff: 2 },
      },
      {
        id: 'hp-q13',
        prompt: {
          ar: 'هل تعبّر عن رأيك وموقفك بجرأة وصراحة حتى لو أغضب ذلك الآخرين؟',
          en: 'Do you speak your honest convictions boldly even when it sparks disagreement?',
        },
        weights: { gryffindor: 2 },
      },
      {
        id: 'hp-q14',
        prompt: {
          ar: 'هل تحتفظ بأسرارك وخططك لنفسك بدلًا من مشاركتها مع الجميع؟',
          en: 'Do you prefer keeping your private plans and secrets close rather than sharing them openly?',
        },
        weights: { slytherin: 2, gryffindor: -1 },
      },
      {
        id: 'hp-q15',
        prompt: {
          ar: 'عند وقوع خطأ كبير، هل تميل لتحليله بالمنطق والهدوء قبل الانفعال؟',
          en: 'When something goes wrong, do you rely on calm logical analysis before reacting emotionally?',
        },
        weights: { ravenclaw: 2 },
      },
      {
        id: 'hp-q16',
        prompt: {
          ar: 'هل يلجأ إليك من حولك أولًا عند الأزمات لأنهم يثقون بصدقك وثباتك؟',
          en: 'Do the people around you turn to you first during hard times because of your reliability?',
        },
        weights: { hufflepuff: 2, gryffindor: 1 },
      },
    ],
  },

  {
    id: 'game-of-thrones',
    title: {
      ar: 'صراع العروش',
      en: 'Game of Thrones',
    },
    englishBrand: 'Game of Thrones',
    shortLabel: {
      ar: 'ويستروس',
      en: 'Westeros',
    },
    tagline: {
      ar: 'عائلتك الحاكمة بين الثلج والنار',
      en: 'Your ruling dynasty between ice and ember',
    },
    description: {
      ar: 'اختبار نفسي من ٢٤ عبارة يقيس شرفك ودهاءك وطموحك وصمودك لتحديد عائلتك الحاكمة بين ١٢ بيتًا في ويستروس.',
      en: 'A 24-statement psychological test measuring honor, strategy, ambition, and defiance across twelve great houses of Westeros.',
    },
    resultHeading: {
      ar: 'رايتك في ويستروس',
      en: 'You stand with',
    },
    imagePath: '/assets/aistudio/IMG_5070_4bad1fb8.jpeg',
    imagePosition: 'object-center',
    accentHex: '#d46252',
    glowRgba: 'rgba(184, 79, 65, 0.22)',
    houses: [
      {
        id: 'stark',
        name: { ar: 'آل ستارك', en: 'House Stark' },
        subtitle: { ar: 'حماة الشمال ووينترفل', en: 'Kings of Winter · Winterfell' },
        motto: {
          ar: '«الشتاء قادم.»',
          en: '"Winter Is Coming."',
        },
        description: {
          ar: 'كلمتك أثقل من الذهب، وولاؤك لجذورك وعائلتك لا يهتز مهما قست العاصفة. لا تسعى إلى العرش، لكنك لا تنحني للظلم حين يطرق أبوابك.',
          en: 'Your word carries the weight of northern stone. You seek no gilded throne, yet when winter arrives and others scatter, you hold the line.',
        },
        traits: [
          { ar: 'الشرف', en: 'Honor' },
          { ar: 'الصمود', en: 'Endurance' },
          { ar: 'الولاء', en: 'Loyalty' },
        ],
        elementOrSeat: { ar: 'وينترفل · الشمال', en: 'Winterfell · The North' },
        accentColor: '#9fb0c2',
        secondaryColor: '#566473',
        crestImage: '/assets/aistudio/IMG_0518_34961c64.jpeg',
        crestStyle: 'banner',
        crestKind: 'stark',
      },
      {
        id: 'lannister',
        name: { ar: 'آل لانستر', en: 'House Lannister' },
        subtitle: { ar: 'أسياد كاسترلي روك', en: 'Lords of Casterly Rock' },
        motto: {
          ar: '«اسمع زئيري.»',
          en: '"Hear Me Roar."',
        },
        description: {
          ar: 'تفهم قواعد اللعبة قبل أن يرفع غيرك سيفه. تدرك أن الثروة والنفوذ والذكاء السياسي تحسم الحروب قبل وقوعها، ولا تنسى دينًا لك أو عليك.',
          en: 'You master the ledger before anyone draws steel. Sharp, composed, and proud of your lineage, you win battles quietly and never leave a debt unpaid.',
        },
        traits: [
          { ar: 'النفوذ', en: 'Strategy' },
          { ar: 'الفخر', en: 'Pride' },
          { ar: 'الدهاء', en: 'Cunning' },
        ],
        elementOrSeat: { ar: 'كاسترلي روك · الغرب', en: 'Casterly Rock · Westerlands' },
        accentColor: '#c9a24b',
        secondaryColor: '#8d2b24',
        crestImage: '/assets/aistudio/IMG_0520_6a8ccbc0.jpeg',
        crestStyle: 'banner',
        crestKind: 'lannister',
      },
      {
        id: 'targaryen',
        name: { ar: 'آل تارجاريان', en: 'House Targaryen' },
        subtitle: { ar: 'حماة النار والدم', en: 'Blood of the Dragon' },
        motto: {
          ar: '«نارٌ ودم.»',
          en: '"Fire and Blood."',
        },
        description: {
          ar: 'لا ترضى بأن تحكم العالم بقواعده القديمة، بل تميل إلى كسر السلاسل وإعادة رسم الخريطة من الصفر. طموحك جارف، وإذا آمنت برؤيتك فلا شيء يقف في طريقك.',
          en: 'You were never meant to obey a crumbling order. Visionary, fierce, and magnetic, you carry a destiny that can either remake the realm or turn it to ash.',
        },
        traits: [
          { ar: 'الرؤية', en: 'Vision' },
          { ar: 'الجموح', en: 'Ferocity' },
          { ar: 'الهيبة', en: 'Sovereignty' },
        ],
        elementOrSeat: { ar: 'دراغونستون · بحر الصيف', en: 'Dragonstone · Crownlands' },
        accentColor: '#d04a3e',
        secondaryColor: '#7a7f8a',
        crestImage: '/assets/aistudio/IMG_0519_4fef3699.jpeg',
        crestStyle: 'banner',
        crestKind: 'targaryen',
      },
      {
        id: 'baratheon',
        name: { ar: 'آل باراثيون', en: 'House Baratheon' },
        subtitle: { ar: 'سادة العواصف وستورمز إند', en: 'Lords of Storm’s End' },
        motto: {
          ar: '«لنا الغضب.»',
          en: '"Ours Is the Fury."',
        },
        description: {
          ar: 'صريحٌ كالعاصفة، حازمٌ لا يطيق المواربة أو المؤامرات الخفية. إذا وقعت الأزمة تقف في المقدمة دون خوف، وتفرض هيبتك بالفعل لا بالكلام.',
          en: 'Blunt as a warhammer and fearless in the storm, you despise whispered schemes. You face every tempest standing tall and settle disputes with decisive force.',
        },
        traits: [
          { ar: 'الحزم', en: 'Fury' },
          { ar: 'الصراحة', en: 'Candor' },
          { ar: 'البأس', en: 'Might' },
        ],
        elementOrSeat: { ar: 'ستورمز إند · أراضي العواصف', en: 'Storm’s End · Stormlands' },
        accentColor: '#d9a43d',
        secondaryColor: '#505866',
        crestImage: '/assets/aistudio/IMG_0517_e39f72a3.jpeg',
        crestStyle: 'banner',
        crestKind: 'baratheon',
      },
      {
        id: 'martell',
        name: { ar: 'آل مارتيل', en: 'House Martell' },
        subtitle: { ar: 'أمراء دورن ورمح الشمس', en: 'Princes of Dorne · Sunspear' },
        motto: {
          ar: '«لا ننحني، لا ننكسر، لا نُقهر.»',
          en: '"Unbowed, Unbent, Unbroken."',
        },
        description: {
          ar: 'حريتك أغلى من كل التيجان. تمتاز بالصبر الطويل كالشمس فوق الرمال، وحين يُمسّ حقك لا تتسرع، بل تنتظر اللحظة المثالية التي لا تخطئ.',
          en: 'No throne owns your spirit. Passionate yet endlessly patient, you let rivals underestimate you in the sun until the decisive moment arrives.',
        },
        traits: [
          { ar: 'الاستقلال', en: 'Defiance' },
          { ar: 'الصبر', en: 'Patience' },
          { ar: 'الشغف', en: 'Spirit' },
        ],
        elementOrSeat: { ar: 'رمح الشمس · دورن', en: 'Sunspear · Dorne' },
        accentColor: '#d97c38',
        secondaryColor: '#a63e2e',
        crestImage: '/assets/aistudio/IMG_0524_603830f4.jpeg',
        crestStyle: 'banner',
        crestKind: 'martell',
      },
      {
        id: 'tyrell',
        name: { ar: 'آل تايريل', en: 'House Tyrell' },
        subtitle: { ar: 'حماة هايجاردن والوفرة', en: 'Lords of Highgarden' },
        motto: {
          ar: '«ننمو أقوى.»',
          en: '"Growing Strong."',
        },
        description: {
          ar: 'تجمع بين الدبلوماسية الراقية والبصيرة العملية. تعرف كيف تكسب القلوب وتبني التحالفات بأناقة، وتحت أوراق الورد الناعمة أشواكٌ تحمي بها بيتك.',
          en: 'You command influence with grace rather than brute steel. Persuasive, generous in peace, and quietly sharp beneath the bloom, you make allies thrive beside you.',
        },
        traits: [
          { ar: 'الدبلوماسية', en: 'Diplomacy' },
          { ar: 'الازدهار', en: 'Prosperity' },
          { ar: 'الكياسة', en: 'Grace' },
        ],
        elementOrSeat: { ar: 'هايجاردن · الرّيتش', en: 'Highgarden · The Reach' },
        accentColor: '#5da66b',
        secondaryColor: '#d6ba63',
        crestImage: '/assets/aistudio/IMG_0528_a9558be9.jpeg',
        crestStyle: 'banner',
        crestKind: 'tyrell',
      },
      {
        id: 'velaryon',
        name: { ar: 'آل فيلاريون', en: 'House Velaryon' },
        subtitle: { ar: 'أسياد المدّ والجزر ودريفتمارك', en: 'Lords of the Tides · Driftmark' },
        motto: {
          ar: '«القديم، الصادق، الشجاع.»',
          en: '"The Old, The True, The Brave."',
        },
        description: {
          ar: 'تجمع بين عراقة التاريخ وجرأة الملاح الذي يواجه المجهول بصدرٍ رحب. ترى القوة في السفن والصلات الواسعة والقدرة على الإبحار وسط أعنف العواصف دون أن تفقد بوصلتك.',
          en: 'Old blood meets open sea in your spirit. Proud of your legacy yet eager to chart new horizons, you build lasting strength through mastery, reach, and unshakable poise.',
        },
        traits: [
          { ar: 'العراقة', en: 'Legacy' },
          { ar: 'الإقدام', en: 'Boldness' },
          { ar: 'البُعد الاستراتيجي', en: 'Foresight' },
        ],
        elementOrSeat: { ar: 'دريفتمارك · خليج بلاكووتر', en: 'Driftmark · Blackwater Bay' },
        accentColor: '#3db5c6',
        secondaryColor: '#c9d7e0',
        crestImage: '/assets/aistudio/IMG_0529_286e888f.jpeg',
        crestStyle: 'banner',
        crestKind: 'velaryon',
      },
      {
        id: 'greyjoy',
        name: { ar: 'آل غريجوي', en: 'House Greyjoy' },
        subtitle: { ar: 'ملوك الجزر الحديدية وبايك', en: 'Reapers of Pyke · Iron Islands' },
        motto: {
          ar: '«نحن لا نزرع.»',
          en: '"We Do Not Sow."',
        },
        description: {
          ar: 'لا تطلب الإذن ولا تنتظر ما يُقدَّم لك على طبقٍ من ذهب. روحك عصيّة على الترويض، تصنع طريقك بيدك وسط الصخور والملح، وتؤمن بأن القوة تُنتزع ولا تُستجدى.',
          en: 'Salt, iron, and fierce independence run through you. You despise soft comfort and borrowed power, carving your own path even when every tide turns hostile.',
        },
        traits: [
          { ar: 'الاستقلالية', en: 'Independence' },
          { ar: 'الصلابة', en: 'Grit' },
          { ar: 'الجرأة', en: 'Defiance' },
        ],
        elementOrSeat: { ar: 'بايك · الجزر الحديدية', en: 'Pyke · Iron Islands' },
        accentColor: '#d4a644',
        secondaryColor: '#5c626d',
        crestImage: '/assets/aistudio/IMG_0521_a4f6bc59.jpeg',
        crestStyle: 'banner',
        crestKind: 'greyjoy',
      },
      {
        id: 'tully',
        name: { ar: 'آل تالي', en: 'House Tully' },
        subtitle: { ar: 'أسياد ريفيران والأنهار', en: 'Lords of Riverrun · Riverlands' },
        motto: {
          ar: '«العائلة، الواجب، الشرف.»',
          en: '"Family, Duty, Honour."',
        },
        description: {
          ar: 'قلبُك ينبض بأولويات واضحة لا تتبدل: من تحبّهم أولًا، ثم ما التزمتَ به، ثم صون كرامتك. تعرف كيف توحّد القلوب المتفرقة وتظل سندًا ثابتًا حتى حين تضطرب الأرض من حولك.',
          en: 'Your compass never wavers: family first, sworn duty next, and honor binding them both. Compassionate yet resolute, you hold fragile alliances together when storms break.',
        },
        traits: [
          { ar: 'الأسرة', en: 'Devotion' },
          { ar: 'الواجب', en: 'Duty' },
          { ar: 'التماسك', en: 'Steadiness' },
        ],
        elementOrSeat: { ar: 'ريفيران · أراضي الأنهار', en: 'Riverrun · Riverlands' },
        accentColor: '#b5564f',
        secondaryColor: '#6d84a3',
        crestImage: '/assets/aistudio/IMG_0522_1b5f0ea4.jpeg',
        crestStyle: 'banner',
        crestKind: 'tully',
      },
      {
        id: 'arryn',
        name: { ar: 'آل آرين', en: 'House Arryn' },
        subtitle: { ar: 'حماة الشرق ووادي الإيري', en: 'Defenders of the Vale · The Eyrie' },
        motto: {
          ar: '«بعلوّ الشرف.»',
          en: '"As High As Honour."',
        },
        description: {
          ar: 'تنظر إلى الأمور من ارتفاعٍ يمنحك هدوءًا وصفاءً يفتقدهما الآخرون. تتمسك بالاتزان والمبادئ الرفيعة، وتفضّل حماية سلامك الداخلي ومستقبلك قبل الانجرار وراء كل معركة عابرة.',
          en: 'You stand above the noise, guarding your peace and principles with cool clarity. Selective with your battles yet immovable once sworn, you value high ground above fleeting fury.',
        },
        traits: [
          { ar: 'السموّ', en: 'Poise' },
          { ar: 'الحذر', en: 'Prudence' },
          { ar: 'الشرف', en: 'Honor' },
        ],
        elementOrSeat: { ar: 'الإيري · وادي آرين', en: 'The Eyrie · The Vale' },
        accentColor: '#7c93c4',
        secondaryColor: '#c9cfd8',
        crestImage: '/assets/aistudio/IMG_0526_ffbc3635.jpeg',
        crestStyle: 'banner',
        crestKind: 'arryn',
      },
      {
        id: 'bolton',
        name: { ar: 'آل بولتون', en: 'House Bolton' },
        subtitle: { ar: 'أسياد دريدفورت والشمال القاسي', en: 'Lords of the Dreadfort' },
        motto: {
          ar: '«نصالنا حادّة.»',
          en: '"Our Blades Are Sharp."',
        },
        description: {
          ar: 'هادئٌ حدَّ البرود، ترصد الفرص بصمتٍ وتؤمن أن العاطفة الزائدة نقطة ضعف. لا تتردد في اتخاذ القرارات القاسية إن كانت تحفظ تفوّقك، وتجعل خصومك يخشون صمتك أكثر من صراخك.',
          en: 'Cold, watchful, and brutally pragmatic, you treat sentiment as a flaw others cannot afford. Silent in calculation and ruthless in execution, you let fear win half the battle for you.',
        },
        traits: [
          { ar: 'البرود', en: 'Composure' },
          { ar: 'الصرامة', en: 'Ruthlessness' },
          { ar: 'الحساب', en: 'Precision' },
        ],
        elementOrSeat: { ar: 'دريدفورت · الشمال', en: 'The Dreadfort · The North' },
        accentColor: '#c4464f',
        secondaryColor: '#d9d4ce',
        crestImage: '/assets/aistudio/IMG_0525_cda3771d.jpeg',
        crestStyle: 'banner',
        crestKind: 'bolton',
      },
      {
        id: 'hightower',
        name: { ar: 'آل هايتاور', en: 'House Hightower' },
        subtitle: { ar: 'حماة أولدتاون ونور القلعة', en: 'Lords of Oldtown · The Citadel' },
        motto: {
          ar: '«نحن نضيء الطريق.»',
          en: '"We Light the Way."',
        },
        description: {
          ar: 'تؤمن أن المعرفة والتقاليد والهدوء السياسي هي الأعمدة التي تبقى حين تسقط التيجان. لا تحب الصخب، لكنك تبني نفوذًا هادئًا طويل الأمد يمتد عبر الأجيال.',
          en: 'Where banners burn, your tower endures. Anchored in scholarship, patience, and quiet counsel, you shape dynasties from the light above rather than the chaos below.',
        },
        traits: [
          { ar: 'المعرفة', en: 'Wisdom' },
          { ar: 'الوقار', en: 'Dignity' },
          { ar: 'الصبر', en: 'Continuity' },
        ],
        elementOrSeat: { ar: 'أولدتاون · الرّيتش', en: 'Oldtown · The Reach' },
        accentColor: '#e0b857',
        secondaryColor: '#b5b8c2',
        crestImage: '/assets/aistudio/IMG_0527_16deb2e4.jpeg',
        crestStyle: 'banner',
        crestKind: 'hightower',
      },
    ],
    questions: [
      {
        id: 'got-q1',
        prompt: {
          ar: 'هل تضع الشرف والالتزام بالوعد فوق أي مكسب شخصي مهما كان مغريًا؟',
          en: 'Do you place honor and keeping your sworn word above every personal gain?',
        },
        weights: { stark: 2, bolton: -1 },
      },
      {
        id: 'got-q2',
        prompt: {
          ar: 'هل تجيد إدارة النفوذ والموارد وتحويل الأزمات إلى فرص لصالحك؟',
          en: 'Are you skilled at leveraging resources and influence to turn crises to your favor?',
        },
        weights: { lannister: 2, stark: -1 },
      },
      {
        id: 'got-q3',
        prompt: {
          ar: 'هل تشعر بأن لديك رؤية جريئة لكسر القواعد القديمة وبناء نظام مختلف تمامًا؟',
          en: 'Do you feel driven to shatter outdated rules and forge an entirely new order?',
        },
        weights: { targaryen: 2, hightower: -1 },
      },
      {
        id: 'got-q4',
        prompt: {
          ar: 'هل تميل إلى الصراحة المباشرة ولا تطيق المجاملة أو الدبلوماسية المصطنعة؟',
          en: 'Are you bluntly direct and impatient with veiled flattery or courtly pretense?',
        },
        weights: { baratheon: 2, tyrell: -1 },
      },
      {
        id: 'got-q5',
        prompt: {
          ar: 'هل ترفض بشدة أن يفرض عليك الآخرون قيودهم أو يحددوا لك مسار حياتك؟',
          en: 'Do you fiercely refuse to bow to anyone who tries to control your freedom?',
        },
        weights: { martell: 2, arryn: -1 },
      },
      {
        id: 'got-q6',
        prompt: {
          ar: 'هل تكسب ثقة الناس بسهولة عبر اللباقة والمرونة وبناء التحالفات الذكية؟',
          en: 'Do you win allies effortlessly through charm, tact, and graceful diplomacy?',
        },
        weights: { tyrell: 2, baratheon: -1 },
      },
      {
        id: 'got-q7',
        prompt: {
          ar: 'هل تجذبك الآفاق الواسعة والسفر وبناء إرثٍ يتجاوز حدود مكانك؟',
          en: 'Are you drawn to vast horizons, exploration, and building a legacy far beyond home?',
        },
        weights: { velaryon: 2 },
      },
      {
        id: 'got-q8',
        prompt: {
          ar: 'هل تفضّل انتزاع مكانك بجرأتك الخاصة بدلًا من انتظار المساعدة أو القواعد الجاهزة؟',
          en: 'Would you rather seize your own place through bold effort than rely on favor or comfort?',
        },
        weights: { greyjoy: 2, tully: -1 },
      },
      {
        id: 'got-q9',
        prompt: {
          ar: 'هل تضع مصلحة عائلتك وحماية ترابطها في المرتبة الأولى قبل أي طموح شخصي؟',
          en: 'Do you put your family’s unity and safety ahead of every personal ambition?',
        },
        weights: { tully: 2, greyjoy: -1 },
      },
      {
        id: 'got-q10',
        prompt: {
          ar: 'هل تفضّل التريّث والبقاء في موقعٍ مرتفع ومتزن قبل خوض أي صراع؟',
          en: 'Do you prefer staying calm and guarded on high ground rather than rushing into battle?',
        },
        weights: { arryn: 2, baratheon: -1 },
      },
      {
        id: 'got-q11',
        prompt: {
          ar: 'هل ترى أن إخفاء مشاعرك واستخدام الحزم القاسي أحيانًا ضروري للبقاء في القمة؟',
          en: 'Do you believe hiding emotion and acting with cold severity is sometimes necessary to prevail?',
        },
        weights: { bolton: 2, tully: -1 },
      },
      {
        id: 'got-q12',
        prompt: {
          ar: 'هل تؤمن بأن المعرفة والتقاليد الراسخة تحكم العالم أعمق مما تفعل السيوف؟',
          en: 'Do you believe knowledge and enduring tradition shape the world deeper than steel?',
        },
        weights: { hightower: 2, targaryen: -1 },
      },
      {
        id: 'got-q13',
        prompt: {
          ar: 'هل تستطيع تحمّل العزلة والظروف القاسية بثبات دون أن تفقد مبادئك؟',
          en: 'Can you endure harsh hardship and solitude without losing your principles?',
        },
        weights: { stark: 2, lannister: -1 },
      },
      {
        id: 'got-q14',
        prompt: {
          ar: 'هل يهمك الحفاظ على هيبة عائلتك ومكانتها وصورتها أمام الناس؟',
          en: 'Is protecting your family’s prestige, power, and reputation a top priority for you?',
        },
        weights: { lannister: 2 },
      },
      {
        id: 'got-q15',
        prompt: {
          ar: 'إذا آمنت بقضية أو مصيرٍ كبير، هل تمضي فيه حتى لو وقف العالم كله ضدك؟',
          en: 'Once you believe in a destiny or cause, do you pursue it even if the world stands against you?',
        },
        weights: { targaryen: 2 },
      },
      {
        id: 'got-q16',
        prompt: {
          ar: 'هل تواجه خلافاتك بحزم وجهاً لوجه بدلًا من الانتظار أو التخطيط الخفي؟',
          en: 'Do you confront conflict head-on with decisive force rather than silent plotting?',
        },
        weights: { baratheon: 2, bolton: -1 },
      },
      {
        id: 'got-q17',
        prompt: {
          ar: 'هل تمتلك صبرًا طويلًا يجعلك تنتظر الوقت المثالي للرد بدلًا من الاندفاع؟',
          en: 'Do you have long patience, waiting quietly for the exact right moment to act?',
        },
        weights: { martell: 2, baratheon: -1 },
      },
      {
        id: 'got-q18',
        prompt: {
          ar: 'هل تفضّل السلام والازدهار وتنمية ما تملك على الدخول في مواجهات مدمرة؟',
          en: 'Do you prefer prosperity, growth, and soft power over destructive confrontation?',
        },
        weights: { tyrell: 2, greyjoy: -1 },
      },
      {
        id: 'got-q19',
        prompt: {
          ar: 'هل تجمع بين احترام التاريخ العريق والاستعداد للمغامرة في مياه مجهولة؟',
          en: 'Do you balance deep respect for heritage with daring curiosity for uncharted waters?',
        },
        weights: { velaryon: 2 },
      },
      {
        id: 'got-q20',
        prompt: {
          ar: 'هل تشعر أن القوة الحقيقية تكمن في عدم الخضوع لأي سلطة أو قيد اجتماعي؟',
          en: 'Do you feel true strength means refusing to submit to any outside master or soft rule?',
        },
        weights: { greyjoy: 2, hightower: -1 },
      },
      {
        id: 'got-q21',
        prompt: {
          ar: 'عندما تتوتر الأجواء حولك، هل تحرص أولًا على حفظ الواجب والروابط بين الأحباب؟',
          en: 'When conflict erupts around you, do you act first to keep duty and loved ones united?',
        },
        weights: { tully: 2, bolton: -1 },
      },
      {
        id: 'got-q22',
        prompt: {
          ar: 'هل تميل إلى تحكيم العقل الهادئ والاتزان الأخلاقي قبل اتخاذ قرار مصيري؟',
          en: 'Do you rely on calm moral clarity and restraint before making a defining decision?',
        },
        weights: { arryn: 2, greyjoy: -1 },
      },
      {
        id: 'got-q23',
        prompt: {
          ar: 'هل يهابك الآخرون أحيانًا لهدوئك الغامض وقدرتك على اتخاذ قرارات لا تلين؟',
          en: 'Do others sometimes grow uneasy around your quiet composure and unyielding resolve?',
        },
        weights: { bolton: 2, tyrell: -1 },
      },
      {
        id: 'got-q24',
        prompt: {
          ar: 'هل تفضّل توجيه الأحداث بهدوء من موقع الحكمة والثقة على لفت الأنظار بالصخب؟',
          en: 'Do you prefer guiding events quietly from a seat of wisdom rather than loud spectacle?',
        },
        weights: { hightower: 2, greyjoy: -1 },
      },
    ],
  },

  {
    id: 'lord-of-the-rings',
    title: {
      ar: 'سيد الخواتم',
      en: 'Lord of the Rings',
    },
    englishBrand: 'Lord of the Rings',
    shortLabel: {
      ar: 'الأرض الوسطى',
      en: 'Middle-earth',
    },
    tagline: {
      ar: 'صنفك وجوهرك في الأرض الوسطى',
      en: 'Your people and nature in Middle-earth',
    },
    description: {
      ar: 'اختبار نفسي من ١٨ عبارة يغوص في طبعك وحكمتك وجرأتك ليحدد إن كنت من البشر أو الإلف أو الأقزام أو الأوركس أو الإيستاري أو الهوبيت.',
      en: 'An 18-statement assessment exploring will, wisdom, resilience, and fire to reveal whether you are of Men, Elves, Dwarves, Orcs, Istari, or Hobbits.',
    },
    resultHeading: {
      ar: 'صنفك في الأرض الوسطى',
      en: 'You belong among the',
    },
    imagePath: '/assets/aistudio/IMG_0503_08d81a79.jpeg',
    imagePosition: 'object-center',
    accentHex: '#c6a860',
    glowRgba: 'rgba(110, 168, 143, 0.22)',
    houses: [
      {
        id: 'men',
        name: { ar: 'البشر', en: 'Men' },
        subtitle: { ar: 'أبناء العزيمة والتغيّر', en: 'Bearers of Will & Destiny' },
        motto: {
          ar: '«ما نصنعه بعزيمتنا هو ما يكتب مصيرنا.»',
          en: '"All we have to decide is what to do with the time given us."',
        },
        description: {
          ar: 'تجمع بين الطموح والقدرة المذهلة على التكيّف. لا تكتفي بحياة ثابتة، بل تسعى لترك أثرٍ واضح وتتحمّل المسؤولية حين تتردد الأمم، مهما قصر الزمن أمامك.',
          en: 'Restless, courageous, and endlessly adaptable, you refuse to leave fate unwritten. You carry both great ambition and deep duty, rising brightest when history turns.',
        },
        traits: [
          { ar: 'العزيمة', en: 'Resolve' },
          { ar: 'الطموح', en: 'Ambition' },
          { ar: 'التكيّف', en: 'Adaptability' },
        ],
        elementOrSeat: { ar: 'ممالك البشر · الأرض الوسطى', en: 'Realms of Men · Middle-earth' },
        accentColor: '#d0d7e2',
        secondaryColor: '#6f7c8e',
        crestImage: '/assets/aistudio/IMG_0532_d851df79.png',
        crestStyle: 'transparent',
        crestScale: 1.24,
        crestInvert: true,
        crestKind: 'men',
      },
      {
        id: 'elves',
        name: { ar: 'الإلف', en: 'Elves' },
        subtitle: { ar: 'أهل النجوم والذاكرة الخالدة', en: 'Keepers of Starlight & Lore' },
        motto: {
          ar: '«النجوم لا تنطفئ وإن طال ليل الأرض.»',
          en: '"Even the stars do not forget the light."',
        },
        description: {
          ar: 'تحب الجمال العميق، الموسيقى، والسكينة التي تولد من التأمل الطويل. ترى الوقت كجريان نهرٍ هادئ، وتحتفظ في داخلك بحكمة تتجاوز العجلة اليومية.',
          en: 'You are drawn to quiet craft, starlight, and music that outlasts empires. Thoughtful and luminous, you perceive beauty and consequence far ahead of hurried eyes.',
        },
        traits: [
          { ar: 'البصيرة', en: 'Insight' },
          { ar: 'الجمال', en: 'Grace' },
          { ar: 'السكينة', en: 'Serenity' },
        ],
        elementOrSeat: { ar: 'ريفنديل ولوثلورين', en: 'Rivendell & Lothlórien' },
        accentColor: '#e0b958',
        secondaryColor: '#98c4b0',
        crestImage: '/assets/aistudio/IMG_0535_f93d781f.png',
        crestStyle: 'transparent',
        crestKind: 'elves',
      },
      {
        id: 'dwarves',
        name: { ar: 'الأقزام', en: 'Dwarves' },
        subtitle: { ar: 'صنّاع الجبال والحجر', en: 'Carvers of Stone & Iron' },
        motto: {
          ar: '«ما يُنحت في الصخر يبقى للأبد.»',
          en: '"What is forged deep endures the longest."',
        },
        description: {
          ar: 'تؤمن بالعمل المتقن والأيدي التي تصنع قيمة حقيقية. فخورٌ بإرثك، ثابتٌ كالجبل في وجه الرياح، ووفيّ لعهدك ولو تطلب ذلك عبور الجبال السبعة.',
          en: 'You take pride in masterwork, stone, and promises kept to the last coin. Stubborn as granite yet deeply devoted, you create treasures meant to outlive ages.',
        },
        traits: [
          { ar: 'الإتقان', en: 'Craft' },
          { ar: 'الثبات', en: 'Resilience' },
          { ar: 'الاعتزاز', en: 'Pride' },
        ],
        elementOrSeat: { ar: 'قاعات إيريبور وموريا', en: 'Halls of Erebor & Khazad-dûm' },
        accentColor: '#d19d4e',
        secondaryColor: '#8d99a6',
        crestImage: '/assets/aistudio/IMG_0530_e8b8f30f.png',
        crestStyle: 'transparent',
        crestKind: 'dwarves',
      },
      {
        id: 'orcs',
        name: { ar: 'الأوركس', en: 'Orcs' },
        subtitle: { ar: 'قوة التحدّي والبقاء', en: 'Forged in Ash & Defiance' },
        motto: {
          ar: '«البقاء للأقوى حين تسقط كل الأقنعة.»',
          en: '"Only the fierce outlast the fire."',
        },
        description: {
          ar: 'ترى الحياة ساحة اختبارٍ قاسية لا ترحم المترددين. تكره المجاملات المنمّقة، وتندفع بطاقة جامحة وإرادة بقاء لا تنكسر حين يسقط الجميع في الحيرة.',
          en: 'Raw, unfiltered, and fiercely territorial, you see right through polite illusions. When gentleness fails, your instinct is blunt survival, rebellion, and unstoppable drive.',
        },
        traits: [
          { ar: 'الشراسة', en: 'Fierceness' },
          { ar: 'التمرد', en: 'Defiance' },
          { ar: 'البقاء', en: 'Survival' },
        ],
        elementOrSeat: { ar: 'موردور والجبال الضبابية', en: 'Mordor & Misty Mountains' },
        accentColor: '#e05832',
        secondaryColor: '#f0b63d',
        crestImage: '/assets/aistudio/IMG_0536_03d61a0d.png',
        crestStyle: 'transparent',
        crestKind: 'orcs',
      },
      {
        id: 'istari',
        name: { ar: 'الإيستاري', en: 'Istari' },
        subtitle: { ar: 'حكماء السحر والأسرار', en: 'Order of Wizards & Counsel' },
        motto: {
          ar: '«الحكمة ليست في فرض القوة، بل في إضاءة الدرب.»',
          en: '"A wizard is never late, nor is he early."',
        },
        description: {
          ar: 'تمتلك نظرة واسعة ترى الصورة الكبرى خلف الفوضى اليومية. لا تبحث عن المجد الشخصي بقدر ما تبحث عن توجيه الآخرين، وحلّ الألغاز التي يعجز عنها غيرك.',
          en: 'You walk among mortals with an older eye for the wider pattern. Drawn to lore, quiet guidance, and hidden counsel, you shape destiny not by force, but by wisdom.',
        },
        traits: [
          { ar: 'الحكمة', en: 'Wisdom' },
          { ar: 'الإرشاد', en: 'Guidance' },
          { ar: 'الغموض', en: 'Mystery' },
        ],
        elementOrSeat: { ar: 'مسارات الأرض الوسطى', en: 'Wandering Order · Middle-earth' },
        accentColor: '#4a9ce6',
        secondaryColor: '#c6d6e6',
        crestImage: '/assets/aistudio/IMG_0534_1594dbca.png',
        crestStyle: 'transparent',
        crestScale: 1.48,
        crestKind: 'istari',
      },
      {
        id: 'hobbits',
        name: { ar: 'الهوبيت', en: 'Hobbits' },
        subtitle: { ar: 'أهل الدفء والبساطة العميقة', en: 'Keepers of Hearth & Peace' },
        motto: {
          ar: '«قد تكون أصغر يدٍ هي من تغيّر مجرى العالم.»',
          en: '"Even the smallest person can change the course of the future."',
        },
        description: {
          ar: 'تقدّر الأشياء الصغيرة التي تمنح الحياة معناها: ضحكة صادقة، وجبة دافئة، وصداقة تدوم. لا تطلب المجد، لكن حين يتطلب الأمر فإن شجاعتك الهادئة تفوق توقعات الجميع.',
          en: 'You know that peace, good food, and loyal friends outweigh every throne. Modest yet quietly unbreakable, you resist darkness simply by loving what is good.',
        },
        traits: [
          { ar: 'البساطة', en: 'Warmth' },
          { ar: 'الصفاء', en: 'Heart' },
          { ar: 'الصمود الهادئ', en: 'Quiet Courage' },
        ],
        elementOrSeat: { ar: 'هوبيتون · المقاطعة الخضراء', en: 'Hobbiton · The Shire' },
        accentColor: '#8cb359',
        secondaryColor: '#c7a265',
        crestImage: '/assets/aistudio/IMG_0539_24ef2a90.png',
        crestStyle: 'transparent',
        crestKind: 'hobbits',
      },
    ],
    questions: [
      {
        id: 'lotr-q1',
        prompt: {
          ar: 'هل تحمل رغبة دائمة في إثبات نفسك وترك أثرٍ واضح قبل أن يمر الوقت؟',
          en: 'Do you carry a strong drive to prove yourself and leave a lasting mark before time slips by?',
        },
        weights: { men: 2, hobbits: -1 },
      },
      {
        id: 'lotr-q2',
        prompt: {
          ar: 'هل تجد سلامك الداخلي في الفن والتأمل الهادئ والتفكير بعيد المدى؟',
          en: 'Do you find deep inner peace in art, quiet reflection, and long-term foresight?',
        },
        weights: { elves: 2, orcs: -1 },
      },
      {
        id: 'lotr-q3',
        prompt: {
          ar: 'هل تعتز كثيرًا بإتقان عملك وتؤمن أن الجودة والثبات يدومان أكثر من الكلام؟',
          en: 'Do you take fierce pride in master craftsmanship that endures beyond fleeting words?',
        },
        weights: { dwarves: 2 },
      },
      {
        id: 'lotr-q4',
        prompt: {
          ar: 'هل ترى أن الحياة لا تحترم الضعف وأن الحسم والقوة أحيانًا أصدق من اللطف؟',
          en: 'Do you feel the world rarely rewards softness, and raw strength sometimes speaks truer than courtesy?',
        },
        weights: { orcs: 2, elves: -1 },
      },
      {
        id: 'lotr-q5',
        prompt: {
          ar: 'هل يلجأ إليك الآخرون لطلب النصح العميق لأنك ترى الصورة الكبرى بهدوء؟',
          en: 'Do others turn to you for counsel because you quietly perceive the wider pattern behind chaos?',
        },
        weights: { istari: 2, orcs: -1 },
      },
      {
        id: 'lotr-q6',
        prompt: {
          ar: 'هل تكفيك متع الحياة البسيطة مثل جلسة دافئة ورفقة صادقة وطعام لذيذ؟',
          en: 'Do simple comforts—warm company, laughter, and a peaceful home—fulfill you more than fame?',
        },
        weights: { hobbits: 2, men: -1 },
      },
      {
        id: 'lotr-q7',
        prompt: {
          ar: 'هل تجيد التكيّف بسرعة مع التغييرات الكبرى وقيادة نفسك وسط المجهول؟',
          en: 'Do you adapt quickly to sweeping change and forge ahead even in uncertain territory?',
        },
        weights: { men: 2 },
      },
      {
        id: 'lotr-q8',
        prompt: {
          ar: 'هل يجذبك الجمال والانسجام في اللغة والموسيقى والطبيعة أكثر من المظاهر المادية؟',
          en: 'Are you moved more by beauty, song, and quiet nature than by outward wealth?',
        },
        weights: { elves: 2, dwarves: -1 },
      },
      {
        id: 'lotr-q9',
        prompt: {
          ar: 'هل يصفك الناس بأنك عنيد وثابت الرأي عندما يتعلق الأمر بحقوقك أو إرثك؟',
          en: 'Do others call you stubbornly steadfast when defending your rights or heritage?',
        },
        weights: { dwarves: 2, elves: -1 },
      },
      {
        id: 'lotr-q10',
        prompt: {
          ar: 'هل تشعر أحيانًا برغبة في كسر كل القواعد المفروضة والانتصار بأي ثمن؟',
          en: 'Do you sometimes feel driven to smash imposed rules and win survival on your own fierce terms?',
        },
        weights: { orcs: 2, hobbits: -1 },
      },
      {
        id: 'lotr-q11',
        prompt: {
          ar: 'هل تفضّل البحث في الأسرار القديمة وفهم خفايا الأمور على الانشغال بالسطحيات؟',
          en: 'Are you drawn to deep lore, mysteries, and hidden truths over ordinary daily chatter?',
        },
        weights: { istari: 2 },
      },
      {
        id: 'lotr-q12',
        prompt: {
          ar: 'هل تفضّل الابتعاد عن صراعات السلطة والعيش بهدوء مع من تحب؟',
          en: 'Would you gladly leave power struggles behind for a calm, generous life with loved ones?',
        },
        weights: { hobbits: 2, orcs: -1 },
      },
      {
        id: 'lotr-q13',
        prompt: {
          ar: 'هل تشعر بمسؤولية تجاه حماية مستقبلك ومجتمعك حتى لو أثقل ذلك كاهلك؟',
          en: 'Do you feel responsible for protecting your future and your people even when the weight is heavy?',
        },
        weights: { men: 2 },
      },
      {
        id: 'lotr-q14',
        prompt: {
          ar: 'هل تميل إلى فهم تاريخ الأشياء وجذورها قبل الحكم على أي موقف جديد؟',
          en: 'Do you look far back into memory and history before judging a new moment?',
        },
        weights: { elves: 2 },
      },
      {
        id: 'lotr-q15',
        prompt: {
          ar: 'هل تحفظ الولاء لأصدقائك القدامى وتتذكّر كل جميلٍ صُنع لك عبر السنين؟',
          en: 'Do you keep fierce loyalty to old debts and treasured memories through the years?',
        },
        weights: { dwarves: 2 },
      },
      {
        id: 'lotr-q16',
        prompt: {
          ar: 'هل تجد نفسك أكثر نشاطًا وسط التحديات الحادة والمنافسة التي تشتعل فيها الأعصاب؟',
          en: 'Do you come alive amid intense competition, defiance, and high-stakes conflict?',
        },
        weights: { orcs: 2, istari: -1 },
      },
      {
        id: 'lotr-q17',
        prompt: {
          ar: 'هل تؤمن بأن توجيه الآخرين بلطفٍ وحكمة أقوى أثرًا من إجبارهم بالأوامر؟',
          en: 'Do you believe guiding others with patient wisdom achieves more than commanding them?',
        },
        weights: { istari: 2, orcs: -1 },
      },
      {
        id: 'lotr-q18',
        prompt: {
          ar: 'رغم حبك للراحة، هل تتفاجأ من قوتك الهادئة إذا اضطررت لحماية من تحب؟',
          en: 'Despite loving comfort, do you possess quiet resilience that surprises everyone in danger?',
        },
        weights: { hobbits: 2 },
      },
    ],
  },
];

export function getRealmById(id: RealmId): RealmData {
  const found = REALMS.find((r) => r.id === id);
  return found ?? REALMS[0];
}
