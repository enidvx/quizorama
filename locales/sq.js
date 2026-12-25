(() => {
  const questions = {
    math: [
      { emoji: "🍎", prompt: "Ke 3 mollë. Një shok të jep edhe 2. Sa mollë ke tani?", hint: "Vazhdo numërimin nga 3!", choices: ["4 mollë", "5 mollë", "6 mollë", "3 mollë"], answer: 1 },
      { emoji: "🐞", prompt: "A mund t'i numërosh mollëkuqet?", hint: "Numëroji me zë!", choices: ["6", "7", "8", "9"], answer: 2, picture: ["🐞 🐞 🐞 🐞", "🐞 🐞 🐞 🐞"] },
      { emoji: "🚀", prompt: "Cili numër vjen menjëherë pas 14?", hint: "Numëro edhe një!", choices: ["13", "15", "16", "12"], answer: 1 },
      { emoji: "🍪", prompt: "Janë 8 biskota. Ti ha 3. Sa biskota mbeten?", hint: "Zbrit 3 nga 8.", choices: ["4", "6", "5", "3"], answer: 2 },
      { emoji: "🐸", prompt: "Një bretkosë ka 4 këmbë. Sa këmbë kanë 2 bretkosa?", hint: "Numëro 4 dhe pastaj edhe 4!", choices: ["6", "8", "4", "10"], answer: 1 },
      { emoji: "🎈", prompt: "Cili numër është më i madh?", hint: "Gjej numrin më të madh!", choices: ["17", "12", "19", "15"], answer: 2 },
      { emoji: "🪙", prompt: "Gjen 5 monedha me shkëlqim dhe pastaj edhe 5. Sa monedha ke?", hint: "Mund të numërosh nga pesë!", choices: ["10", "9", "11", "15"], answer: 0 }
    ],
    words: [
      { emoji: "🐱", prompt: "Cila fjalë rimon me “det”?", hint: "Dëgjo tingullin në fund.", choices: ["mal", "qytet", "ujë", "top"], answer: 1 },
      { emoji: "🌙", prompt: "Me cilën shkronjë fillon fjala HËNË?", hint: "H-h-hënë!", choices: ["D", "H", "M", "A"], answer: 1 },
      { emoji: "🐝", prompt: "Cila fjalë e emërton këtë insekt punëtor?", hint: "Ajo bën mjaltë!", choices: ["Bletë", "Pemë", "Tre", "Liri"], answer: 0 },
      { emoji: "☀️", prompt: "Cila është e kundërta e fjalës NXEHTË?", hint: "Brrr…!", choices: ["i ngrohtë", "i ftohtë", "me diell", "i ndritshëm"], answer: 1 },
      { emoji: "🦊", prompt: "Cila fjalë rimon me “top”?", hint: "Është një fjalë që thotë “ndal”!", choices: ["mal", "stop", "det", "diell"], answer: 1 },
      { emoji: "🐢", prompt: "Sa fjalë ka shprehja “dritë dielli”?", hint: "Dritë + dielli!", choices: ["1", "2", "3", "4"], answer: 1 },
      { emoji: "🌈", prompt: "Cila prej tyre është ngjyrë?", hint: "Mendo për ylberin!", choices: ["vjollcë", "pellg", "laps", "pica"], answer: 0 }
    ],
    patterns: [
      { emoji: "🔴", prompt: "Çfarë vjen më pas? 🔴 🔵 🔴 🔵 …", hint: "Ngjyrat ndërrohen!", choices: ["🔴 E kuqe", "🔵 Blu", "🟢 E gjelbër", "🟡 E verdhë"], answer: 0 },
      { emoji: "🐰", prompt: "Çfarë vjen më pas? 🐰 🐰 🐢 🐰 🐰 …", hint: "Dy lepuj, pastaj një breshkë!", choices: ["🐰 Lepur", "🐢 Breshkë", "🐸 Bretkosë", "🐱 Mace"], answer: 1 },
      { emoji: "⭐", prompt: "Çfarë vjen më pas? ⭐ 🌙 ⭐ 🌙 …", hint: "Yll, hënë, yll, hënë…", choices: ["🌙 Hënë", "☀️ Diell", "⭐ Yll", "☁️ Re"], answer: 2 },
      { emoji: "🍓", prompt: "Çfarë vjen më pas? 🍓 🍓 🍋 🍓 🍓 …", hint: "Dy luleshtrydhe, pastaj një limon!", choices: ["🍓 Luleshtrydhe", "🍋 Limon", "🍇 Rrush", "🍊 Portokall"], answer: 1 },
      { emoji: "🟩", prompt: "Çfarë vjen më pas? 🟩 🟨 🟨 🟩 🟨 🟨 …", hint: "E gjelbër, e verdhë, e verdhë. Përsërite!", choices: ["🟨 E verdhë", "🟩 E gjelbër", "🟦 Blu", "🟥 E kuqe"], answer: 1 },
      { emoji: "🐟", prompt: "Çfarë vjen më pas? 🐟 🐟 🐠 🐟 🐟 …", hint: "Dy peshq, pastaj një peshk tjetër!", choices: ["🐟 Peshk", "🐙 Oktapod", "🐠 Peshk klloun", "🦀 Gaforre"], answer: 2 },
      { emoji: "🔺", prompt: "Çfarë vjen më pas? 🔺 ⬜ 🔺 ⬜ …", hint: "Trekëndësh, katror, përsëri!", choices: ["⬜ Katror", "🔺 Trekëndësh", "⚪ Rreth", "⭐ Yll"], answer: 1 }
    ],
    nature: [
      { emoji: "🐙", prompt: "Sa krahë ka një oktapod?", hint: "Janë shumë krahë!", choices: ["6", "8", "10", "4"], answer: 1 },
      { emoji: "🌱", prompt: "Çfarë i duhet një fare të vogël që të rritet?", hint: "Mendo për diellin dhe ujin!", choices: ["Ujë dhe dritë dielli", "Këpucë dhe kapelë", "Ëmbëlsira", "Jastëk"], answer: 0 },
      { emoji: "🦇", prompt: "Cila kafshë fluturon natën dhe përdor veshët për të gjetur rrugën?", hint: "Ajo rri e varur kokëposhtë!", choices: ["Lakuriq nate", "Pinguin", "Delfin", "Breshkë"], answer: 0 },
      { emoji: "🦕", prompt: "Si quhen kafshët që jetuan shumë kohë më parë dhe tani janë zhdukur?", hint: "T-Rex ishte një prej tyre!", choices: ["Dinosaurë", "Margarita", "Delfinë", "Dragonj"], answer: 0 },
      { emoji: "🐧", prompt: "Ku kalojnë shumë kohë pinguinët?", hint: "Ata notojnë shumë mirë!", choices: ["Në ujë", "Në pemë", "Në shkretëtirë", "Në Hënë"], answer: 0 },
      { emoji: "🌧️", prompt: "Çfarë mund të sjellë një re plot me ujë?", hint: "Merr çadrën!", choices: ["Shi", "Rërë", "Topa bore", "Gjethe"], answer: 0 },
      { emoji: "🦋", prompt: "Në çfarë shndërrohet vemja?", hint: "Ajo merr krahë shumëngjyrësh!", choices: ["Flutur", "Këlysh", "Lule", "Peshk"], answer: 0 }
    ]
  };
  const translations = {
    brandTagline: "aventura të mëdha në hapësirë",
    eyebrow: "MISIONI: KURIOSITET",
    welcomeFirst: "Gati për",
    welcomeSecond: "aventurë në hapësirë?",
    heroDescription: "Zgjidh një planet, zgjidh gjëegjëza dhe mblidh yje gjatë udhëtimit tënd në galaktikë!",
    chooseTitle: "Zgjidh aventurën tënde",
    chooseDescription: "Çfarë fuqie të mendjes do të përdorësh?",
    ages: "MOSHA 6–8",
    brandHome: "Little Orbit, faqja kryesore",
    choosePuzzle: "Zgjidh llojin e lojës",
    puzzleMission: "Misioni yt me lojëra",
    missionProgress: "Përparimi i misionit",
    answerChoices: "Përgjigjet e mundshme",
    spaceBuddy: "Shoku yt i hapësirës",
    missionControl: "Qendra e misionit",
    starStreak: "🔥 Vargu i yjeve",
    bottomNote: "🌈 Në mësim nuk ka rrugë të gabuar. Provoje!",
    playAgain: "Luaj një mision tjetër 🚀",
    gameMath: "Mjegullnaja e Numrave",
    gameMathDescription: "Numëro, mblidh, krahaso dhe zgjidh gjëegjëza me numra!",
    gameWords: "Pylli i Fjalëve",
    gameWordsDescription: "Zbulo shkronja, fjalë, rima dhe plotëso fjalët!",
    gamePatterns: "Planeti i Modeleve",
    gamePatternsDescription: "Çfarë vjen më pas? Ti mund ta gjesh!",
    gameNature: "Bota e Mrekullive",
    gameNatureDescription: "Zbulo kafshë dhe gjëra fantastike!",
    gameShapes: "Stacioni i Formave",
    gameShapesDescription: "Tërhiq format te vendet që përputhen!",
    gameMemory: "Hëna e Kujtesës",
    gameMemoryDescription: "Ktheji kartat dhe gjej çiftet!",
    gameOdd: "Figura e ndryshme",
    gameOddDescription: "Gjej figurën që nuk i përket grupit!",
    gameLogic: "Logjika me figura",
    gameLogicDescription: "Gjej cilat figura shkojnë bashkë!",
    groupSpace: "Hapësira",
    groupAnimals: "Kafshë",
    groupFood: "Ushqime",
    groupThings: "Sende",
    buddyReady: "Psst… Kam marrë ushqime për udhëtimin! Gati kur të jesh edhe ti.",
    buddyGameReady: "{game} është gati! Të zgjidhim disa lojëra!",
    buddyCorrect: "Uau! Truri yt sapo krijoi një yll të ri!",
    buddyWrong: "Provë e mirë! Tani mësove diçka të re.",
    mission: "MISIONI {current} NGA {total}",
    progress: "{score} nga {total} të zgjidhura",
    stars: "{count} {word}",
    oneStar: "yll",
    manyStars: "yje",
    tryAgain: "Provë e mirë! Përgjigjja është {answer}.",
    resultChampion: "Kampion i galaktikës!",
    resultSuper: "Eksplorues fantastik!",
    resultBrave: "Eksplorues trim i hapësirës!",
    resultMessage: "Zgjodhe {score} nga {total} lojëra në kategorinë {game} dhe mblodhe {stars} në këtë mision. Çdo lojë e bën trurin tënd më të fortë!",
    resultStars: "{count} {word}",
    oneResultStar: "yll",
    manyResultStars: "yje",
    correctFeedback: "⭐ {praise}",
    nextPuzzle: "Loja tjetër →",
    switchLanguage: "Zgjidh gjuhën",
    switchToLight: "Kalo te pamja e ndritshme",
    switchToDark: "Kalo te pamja e errët",
    soundOff: "Fike zërin",
    soundOn: "Ndize zërin",
    shapeMission: "MISIONI I FORMAVE",
    shapeProgress: "{score} nga {total} të përputhura",
    shapeTitle: "Përputhi format!",
    shapeInstructions: "Tërhiq çdo formë te konturi që përputhet. Ose prek një formë dhe pastaj konturin e saj.",
    shapePiecesLabel: "Format për t'u zhvendosur",
    shapeTargetsLabel: "Konturet e formave",
    shapePieceLabel: "Forma {shape} me ngjyrë {color}",
    shapeTargetLabel: "Konturi: {shape} me ngjyrë {color}",
    shapeTargetPlaced: "Forma {shape} me ngjyrë {color} u vendos",
    shapeCorrect: "Forma {shape} me ngjyrë {color} përshtatet! Shumë mirë!",
    shapeTry: "Ky kontur nuk përshtatet! Provo një formë tjetër.",
    shapeChoose: "Zgjidh fillimisht një formë dhe pastaj konturin e saj.",
    shapeCircle: "Rreth",
    shapeTriangle: "Trekëndësh",
    shapeSquare: "Katror",
    shapeRectangle: "Drejtkëndësh",
    shapeDiamond: "Romb",
    shapePentagon: "Pesëkëndësh",
    shapeHexagon: "Gjashtëkëndësh",
    shapeStar: "Yll",
    shapeColorCoral: "Koral",
    shapeColorBlue: "Blu",
    shapeColorYellow: "E verdhë",
    shapeColorGreen: "E gjelbër",
    shapeColorPurple: "Vjollcë",
    shapeResult: "Arrite t'i përputhësh të gjitha {total} format dhe fitove {stars}. Sy shumë të mprehtë!",
    memoryMission: "MISIONI I KUJTESËS",
    memoryProgress: "{score} nga {total} çifte të gjetura",
    memoryTitle: "Gjej çiftet që përputhen!",
    memoryInstructions: "Kthe dy karta. Nëse përputhen, qëndrojnë të hapura!",
    memoryGroup: "Kartat e kujtesës",
    memoryHidden: "Karta {number}, e fshehur",
    memoryFace: "Karta me {name}",
    memoryFound: "U gjet çifti {name}",
    memoryFind: "Gjej figurën që përputhet!",
    memoryMatch: "U gjet! Gjete një çift!",
    memoryMismatch: "Nuk janë çift ende! Mbaj mend ku janë figurat.",
    memoryStar: "Yll",
    memoryMoon: "Hënë",
    memoryRocket: "Raketë",
    memoryPlanet: "Planet",
    memoryResult: "Gjete të gjitha {total} çiftet dhe fitove {stars}! Kujtesë yjore!",
    gameResultMath: "Mjegullnaja e Numrave",
    gameResultWords: "Pylli i Fjalëve",
    gameResultPatterns: "Planeti i Modeleve",
    gameResultNature: "Bota e Mrekullive",
    pageTitle: "Little Orbit — Aventura të mëdha në hapësirë!",
    pageDescription: "Një aventurë plot gjëegjëza dhe lojëra për eksploruesit e vegjël kureshtarë."
  };
  const praise = [
    "Mendove shkëlqyeshëm!",
    "E zgjidhe, eksplorues!",
    "Truri yt po fluturon!",
    "E zgjidhe lojën për mrekulli!",
    "Përgjigje yjore!"
  ];
  const pools = {
    mathAdd: "Sa bëjnë {a} + {b}?",
    mathAddHint: "Bashkoji dy numrat.",
    mathSubtract: "Sa bëjnë {a} - {b}?",
    mathSubtractHint: "Numëro mbrapsht për të gjetur përgjigjen.",
    mathNext: "Cili numër vjen menjëherë pas {number}?",
    mathNextHint: "Numëro edhe një.",
    mathBiggest: "Cili numër është më i madh: {numbers}?",
    mathBiggestHint: "Krahasoji katër numrat.",
    patternPrompt: "Çfarë vjen më pas?",
    patternHint: "Shiko me kujdes figurat që përsëriten.",
    wordStart: "Me cilën shkronjë fillon fjala {word}?",
    wordStartHint: "Dëgjo tingullin e parë.",
    naturePrompt: "Në cilin grup bën pjesë kjo figurë?",
    naturePromptAlt: "Çfarë lloj gjëje është kjo?",
    natureHint: "Zgjidh grupin që i përshtatet.",
    oddPrompt: "Cila figurë nuk i përket grupit?",
    oddHint: "Tri figura kanë diçka të përbashkët.",
    riddleAdd: "Një raketë ka {a} yje. Bashkohen edhe {b} yje. Sa yje janë tani?",
    riddleAddHint: "Numëroji të gjithë yjet bashkë.",
    riddleSubtract: "Janë {a} yje. {b} fluturojnë larg. Sa mbeten?",
    riddleSubtractHint: "Hiqi yjet që fluturuan.",
    riddleGroups: "Ka {groups} qese me nga {each} rruaza. Sa rruaza janë gjithsej?",
    riddleGroupsHint: "Numëro të njëjtin numër në çdo qese.",
    riddleSequence: "Cili numër vjen më pas? {first}, {second}, {third}, …",
    riddleSequenceHint: "Gjej sa shtohet numri çdo herë.",
    wordMissing: "Plotëso shkronjën që mungon: {word}",
    wordMissingHint: "Thuaje fjalën me zë.",
    logicPrompt: "Cila figurë shkon me këto të dyja?",
    logicHint: "Mendo çfarë kanë të përbashkët."
  };
  const alphabet = "ABCÇDEËFGHIJKLMNOPQRSTUVWXYZ";
  const itemGroups = {
    space: [
      ["⭐", "Yll"], ["🌙", "Hënë"], ["🚀", "Raketë"], ["🪐", "Planet"], ["☄️", "Kometa"],
      ["🧑‍🚀", "Astronaut"], ["🌍", "Toka"], ["🔭", "Teleskop"], ["🛰️", "Satelit"], ["👽", "Alien"]
    ],
    animals: [
      ["🐱", "Mace"], ["🐶", "Qen"], ["🐸", "Bretkosë"], ["🐢", "Breshkë"], ["🐟", "Peshk"],
      ["🐝", "Bletë"], ["🦋", "Flutur"], ["🦉", "Buf"], ["🐧", "Pinguin"], ["🦊", "Dhelpër"]
    ],
    food: [
      ["🍎", "Mollë"], ["🍌", "Banane"], ["🍓", "Luleshtrydhe"], ["🍊", "Portokall"], ["🍇", "Rrush"],
      ["🍉", "Shalqi"], ["🍕", "Picë"], ["🍪", "Biskotë"], ["🧀", "Djathë"], ["🥕", "Karotë"]
    ],
    things: [
      ["⚽", "Top"], ["🚲", "Biçikletë"], ["📚", "Libra"], ["✏️", "Laps"], ["🎈", "Tullumbace"],
      ["🎁", "Dhuratë"], ["☂️", "Çadër"], ["🧸", "Arushë"], ["🚂", "Tren"], ["🏠", "Shtëpi"]
    ]
  };
  const items = Object.entries(itemGroups).flatMap(([category, group]) =>
    group.map(([emoji, name], index) => ({ id: `${category}-${index}`, emoji, name, category }))
  );
  const gameKeys = {
    math: "gameMath", words: "gameWords", patterns: "gamePatterns",
    nature: "gameNature", shapes: "gameShapes", memory: "gameMemory",
    odd: "gameOdd", logic: "gameLogic"
  };
  const resultGameKeys = {
    math: "gameResultMath", words: "gameResultWords",
    patterns: "gameResultPatterns", nature: "gameResultNature"
  };
  window.QUIZORAMA_LOCALE = {
    lang: "sq",
    questions,
    items,
    alphabet,
    pools,
    translations,
    praise,
    gameKeys,
    resultGameKeys
  };
})();
