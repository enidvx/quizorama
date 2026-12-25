(() => {
const questions = {
        math: [
          { emoji: "🍎", prompt: "You have 3 apples. A friend gives you 2 more. How many apples now?", hint: "Count on from 3!", choices: ["4 apples", "5 apples", "6 apples", "3 apples"], answer: 1 },
          { emoji: "🐞", prompt: "Can you count the ladybugs?", hint: "Say each one out loud!", choices: ["6", "7", "8", "9"], answer: 2, picture: ["🐞 🐞 🐞 🐞", "🐞 🐞 🐞 🐞"] },
          { emoji: "🚀", prompt: "What number comes right after 14?", hint: "Count one more!", choices: ["13", "15", "16", "12"], answer: 1 },
          { emoji: "🍪", prompt: "There are 8 cookies. You eat 3. How many are left?", hint: "Take 3 away from 8.", choices: ["4", "6", "5", "3"], answer: 2 },
          { emoji: "🐸", prompt: "A frog has 4 legs. How many legs do 2 frogs have altogether?", hint: "Count 4, then 4 more!", choices: ["6", "8", "4", "10"], answer: 1 },
          { emoji: "🎈", prompt: "Which number is the biggest?", hint: "Look for the greatest number!", choices: ["17", "12", "19", "15"], answer: 2 },
          { emoji: "🪙", prompt: "You find 5 shiny coins, then 5 more. How many coins?", hint: "You can count by fives!", choices: ["10", "9", "11", "15"], answer: 0 }
        ],
        words: [
          { emoji: "🐱", prompt: "Which word rhymes with CAT?", hint: "Listen to the ending sound.", choices: ["cup", "hat", "dog", "sun"], answer: 1 },
          { emoji: "🌙", prompt: "Which letter does MOON start with?", hint: "Mmm… moon!", choices: ["N", "W", "M", "O"], answer: 2 },
          { emoji: "🐝", prompt: "Which word names this busy little helper?", hint: "It makes honey!", choices: ["bee", "tree", "three", "free"], answer: 0 },
          { emoji: "☀️", prompt: "Which word is the opposite of HOT?", hint: "Brrr…!", choices: ["warm", "cold", "sunny", "bright"], answer: 1 },
          { emoji: "🦊", prompt: "Which word rhymes with FOX?", hint: "It starts with an O!", choices: ["box", "fish", "foxes", "fun"], answer: 0 },
          { emoji: "🐢", prompt: "How many little words can you hear in 'sunshine'?", hint: "Sun + shine!", choices: ["1", "2", "3", "4"], answer: 1 },
          { emoji: "🌈", prompt: "Which one is a color?", hint: "Think of a rainbow!", choices: ["purple", "puddle", "pencil", "pizza"], answer: 0 }
        ],
        patterns: [
          { emoji: "🔴", prompt: "What comes next? 🔴 🔵 🔴 🔵 …", hint: "The colors take turns!", choices: ["🔴 Red", "🔵 Blue", "🟢 Green", "🟡 Yellow"], answer: 0 },
          { emoji: "🐰", prompt: "What comes next? 🐰 🐰 🐢 🐰 🐰 …", hint: "Two bunnies, then one turtle!", choices: ["🐰 Bunny", "🐢 Turtle", "🐸 Frog", "🐱 Cat"], answer: 1 },
          { emoji: "⭐", prompt: "What comes next? ⭐ 🌙 ⭐ 🌙 …", hint: "Star, moon, star, moon…", choices: ["🌙 Moon", "☀️ Sun", "⭐ Star", "☁️ Cloud"], answer: 2 },
          { emoji: "🍓", prompt: "What comes next? 🍓 🍓 🍋 🍓 🍓 …", hint: "Two berries, then a lemon!", choices: ["🍓 Berry", "🍋 Lemon", "🍇 Grape", "🍊 Orange"], answer: 1 },
          { emoji: "🟩", prompt: "What comes next? 🟩 🟨 🟨 🟩 🟨 🟨 …", hint: "Green, yellow, yellow. Again!", choices: ["🟨 Yellow", "🟩 Green", "🟦 Blue", "🟥 Red"], answer: 1 },
          { emoji: "🐟", prompt: "What comes next? 🐟 🐟 🐠 🐟 🐟 …", hint: "Two fish, then a different fish!", choices: ["🐟 Fish", "🐙 Octopus", "🐠 Clownfish", "🦀 Crab"], answer: 2 },
          { emoji: "🔺", prompt: "What comes next? 🔺 ⬜ 🔺 ⬜ …", hint: "Triangle, square, repeat!", choices: ["⬜ Square", "🔺 Triangle", "⚪ Circle", "⭐ Star"], answer: 1 }
        ],
        nature: [
          { emoji: "🐙", prompt: "How many arms does an octopus have?", hint: "That's a lot of arms!", choices: ["6", "8", "10", "4"], answer: 1 },
          { emoji: "🌱", prompt: "What does a little seed need to grow?", hint: "Think sunshine and a drink!", choices: ["Water and sunlight", "Shoes and a hat", "Candy and cake", "A pillow"], answer: 0 },
          { emoji: "🦇", prompt: "Which animal can fly at night and uses its ears to find things?", hint: "It hangs upside down!", choices: ["Bat", "Penguin", "Dolphin", "Turtle"], answer: 0 },
          { emoji: "🦕", prompt: "What do we call animals that lived long, long ago and are now gone?", hint: "T-Rex was one!", choices: ["Dinosaurs", "Daisies", "Dolphins", "Dragons"], answer: 0 },
          { emoji: "🐧", prompt: "Where do penguins spend lots of time?", hint: "They are great swimmers!", choices: ["In the water", "In a tree", "In a desert", "On the moon"], answer: 0 },
          { emoji: "🌧️", prompt: "What can a cloud full of water make?", hint: "Grab your umbrella!", choices: ["Rain", "Sand", "Snowballs", "Leaves"], answer: 0 },
          { emoji: "🦋", prompt: "What does a caterpillar turn into?", hint: "It has colorful wings!", choices: ["A butterfly", "A puppy", "A flower", "A fish"], answer: 0 }
        ]
      };
const translations = { en: {
          brandTagline: "big brain adventures", eyebrow: "MISSION: CURIOUS", welcomeFirst: "Ready, little", welcomeSecond: "space explorer?",
          heroDescription: "Pick a planet, solve some brainy puzzles, and collect stars on your way across the galaxy!",
          chooseTitle: "Choose your adventure", chooseDescription: "Which kind of brain power will you use?", ages: "AGES 6–8",
          brandHome: "Little Orbit home", choosePuzzle: "Choose a puzzle type", puzzleMission: "Your puzzle mission", missionProgress: "Mission progress",
          answerChoices: "Answer choices", spaceBuddy: "Your space buddy", missionControl: "Mission control", starStreak: "🔥 Star streak",
          backToAdventures: "Back to adventures",
          returnToAdventures: "Adventures",
          bottomNote: "🌈 There are no wrong turns in learning. Give it a go!", playAgain: "Play another mission 🚀",
          gameMath: "Number Nebula", gameMathDescription: "Count, add, compare, and solve number stories!",
          gameWords: "Word Woods", gameWordsDescription: "Explore letters, words, rhymes, and missing letters!",
          gamePatterns: "Pattern Planet", gamePatternsDescription: "What comes next? You can figure it out!",
          gameNature: "Wonder World", gameNatureDescription: "Discover animals and amazing things!",
          gameShapes: "Shape Station", gameShapesDescription: "Match shapes or pack blocks into a rectangle!",
          gameMemory: "Memory Moon", gameMemoryDescription: "Flip cards and find the matching pairs!",
          gameOdd: "Odd One Out", gameOddDescription: "Find the picture that doesn't belong!",
          gameLogic: "Picture Logic", gameLogicDescription: "Find what belongs together!",
          gameIspy: "I Spy Treasure Hunt", gameIspyDescription: "Study the sample picture and find its match!",
          gameMaze: "Maze Mission", gameMazeDescription: "Guide your rocket through a new maze!",
          gameStory: "Story Chain", gameStoryDescription: "Take turns adding a sentence to a story!",
          gameOpposites: "Opposite Switch", gameOppositesDescription: "Do the opposite of what the robot says!",
          speakerRobot: "The robot", speakerAlien: "The alien",
          groupSpace: "Space", groupAnimals: "Animals", groupFood: "Food", groupThings: "Things",
          buddyReady: "Psst… I packed snacks for the trip! Ready when you are.",
          buddyGameReady: "{game} is ready! Let's solve some puzzles!",
          buddyCorrect: "Whoa! Your brain just made a new star!", buddyWrong: "Nice try! Now you know something new.",
          mission: "MISSION {current} OF {total}", progress: "{score} / {total} solved",
          stars: "{count} {word}", oneStar: "star", manyStars: "stars",
          tryAgain: "Good try! The answer is {answer}.",
          resultChampion: "Galaxy champion!", resultSuper: "Super explorer!", resultBrave: "Brave space explorer!",
          resultMessage: "You solved {score} out of {total} puzzles in {game} and collected {stars} this mission. Every puzzle makes your brain grow!",
          gameResultMath: "Number Nebula", gameResultWords: "Word Woods",
          gameResultPatterns: "Pattern Planet", gameResultNature: "Wonder World",
          resultStars: "{count} {word}", oneResultStar: "star", manyResultStars: "stars",
          correctFeedback: "⭐ {praise}", nextPuzzle: "Next puzzle →", switchLanguage: "Choose a language",
          switchToLight: "Switch to light mode", switchToDark: "Switch to dark mode",
          soundOff: "Turn sound off", soundOn: "Turn sound on",
          shapeMission: "SHAPE MISSION", shapeProgress: "{score} / {total} matched",
          shapeTitle: "Match the shapes!", shapeInstructions: "Drag each shape to its matching outline. Or tap a shape, then its outline.",
          shapeBlockMission: "BLOCK BUILDER", shapeBlockTitle: "Fill the rectangle!",
          shapeBlockProgress: "{score} / {total} blocks placed",
          shapeBlockInstructions: "Drag blocks into the empty rectangle. When every block is placed, we'll check your puzzle. Keyboard: focus a block, press Space, move with arrow keys, then press Enter.",
          shapeBlockPiecesLabel: "Blocks to drag",
          shapeBlockBoardLabel: "Empty rectangle for arranging blocks",
          shapeBlockPieceLabel: "Block piece {number}. Drag it to the rectangle.",
          shapeBlockPlacedPieceLabel: "Block piece {number}, row {row}, column {column}. Drag to move.",
          shapeBlockCorrect: "Every space is filled with no overlaps! Great job!",
          shapeBlockTry: "Not quite! Fill every space without overlaps. Move the blocks and try again.",
          shapeBlockDrop: "Drop a block inside the rectangle.",
          shapeBlockDropInvalid: "That block won't fit there. Try another spot.",
          shapeBlockKeyboardPickup: "Block picked up. Use arrow keys to move it, Enter to place, or Escape to cancel.",
          shapeBlockKeyboardCancel: "Move cancelled.",
          shapeBlockReset: "Try again",
          shapeBlockRemoved: "Block returned to the pieces.",
          shapeBlockResult: "You filled the rectangle with {total} blocks and earned {stars}. Fantastic building!",
          shapePiecesLabel: "Shapes to move", shapeTargetsLabel: "Shape outlines",
          shapePieceLabel: "{color} {shape} shape", shapeTargetLabel: "{color} {shape} outline",
          shapeTargetPlaced: "{color} {shape} shape placed",
          shapeCorrect: "The {color} {shape} fits! Great matching!", shapeTry: "Not that outline! Try another shape.",
          shapeChoose: "Choose a shape first, then its outline.",
          shapeCircle: "Circle", shapeTriangle: "Triangle", shapeSquare: "Square", shapeRectangle: "Rectangle",
          shapeDiamond: "Diamond", shapePentagon: "Pentagon", shapeHexagon: "Hexagon", shapeStar: "Star",
          shapeColorCoral: "Coral", shapeColorBlue: "Blue", shapeColorYellow: "Yellow",
          shapeColorGreen: "Green", shapeColorPurple: "Purple",
          shapeResult: "You matched all {total} shapes and earned {stars}. Great shape spotting!",
          memoryMission: "MEMORY MISSION", memoryProgress: "{score} / {total} pairs found",
          memoryTitle: "Find the matching pairs!",
          memoryInstructions: "Flip two cards. If they match, they stay face up!",
          memoryGroup: "Memory cards", memoryHidden: "Card {number}, hidden",
          memoryFace: "Card showing {name}", memoryFound: "{name} pair found",
          memoryFind: "Find the matching picture!", memoryMatch: "A match! You found a pair!",
          memoryMismatch: "Not a pair yet! Try to remember where each picture is.",
          memoryStar: "Star", memoryMoon: "Moon", memoryRocket: "Rocket", memoryPlanet: "Planet",
          memoryResult: "You found all {total} matching pairs and earned {stars}! Your memory is out of this world!",
          iSpyMission: "TREASURE SCAN", iSpyProgress: "{score} / {total} treasures found",
          iSpyTitle: "I Spy!", iSpyInstructions: "Look at the sample, then find the same picture in the busy board.",
          iSpyTarget: "Find this picture: {name}", iSpyTargetTile: "{name}", iSpySearchTile: "Picture {number}",
          iSpyBoard: "Find the hidden treasure pictures",
          iSpyTry: "Not that picture. Keep looking!", iSpyOneFound: "You found it! Great spotting.",
          iSpyAllFound: "You found it! Great spotting!",
          iSpyNext: "Next treasure →",
          iSpyResult: "You found all {total} treasures and earned {stars}. Great spotting!",
          mazeMission: "MAZE MISSION", mazeProgress: "{moves} moves",
          mazeTitle: "Help the rocket find the star!", mazeInstructions: "Use the arrows or keyboard arrows to find your way.",
          mazeControls: "Maze direction controls", mazeBoardLabel: "Space maze",
          mazeMoveUp: "Move up", mazeMoveDown: "Move down", mazeMoveLeft: "Move left", mazeMoveRight: "Move right",
          mazeBlocked: "A space wall! Try another way.", mazeResult: "You found the star in {moves} moves. What a great navigator!",
          storyMission: "STORY CHAIN", storyProgress: "{score} / {total} sentences added",
          storyTitle: "Let's make a story together!", storyInstructions: "Take turns. Add one sentence to continue the adventure.",
          storyExplorer: "Explorer", storyBuddy: "Travel buddy",
          storyTurn: "Turn {current} of {total} — {player}, add a sentence!",
          storyInputLabel: "Your sentence", storyPlaceholder: "Once upon a time…",
          storyAdd: "Add sentence", storyNeedSentence: "Type a sentence to add to the story.",
          storyResult: "You made a story together with {turns} sentences. Read it aloud!",
          screenFreeTitle: "Ready for a screen-free break?",
          screenFreeDescription: "Try one of these together, then put the screen away.",
          twentyQuestionsTitle: "20 Questions",
          twentyQuestionsDescription: "Think of an animal or object. Take turns asking yes-or-no questions until someone guesses it.",
          groceryMemoryTitle: "Grocery Store Memory",
          groceryMemoryDescription: "Say “I went shopping and bought…” Each player repeats the list and adds one new item.",
          travelStoryTitle: "Story Chain",
          travelStoryDescription: "Take turns saying one sentence each to make a silly, surprising story.",
          travelOppositesTitle: "Opposite Instructions",
          travelOppositesDescription: "One person gives a simple action. Everyone does the opposite!",
          pageTitle: "Little Orbit — Big brain adventures!",
          pageDescription: "Blast off on a cheerful quiz-and-puzzle adventure for curious young explorers."
        } };
const pools = {
  mathAdd: "What is {a} + {b}?", mathAddHint: "Put the two numbers together.",
  mathSubtract: "What is {a} - {b}?", mathSubtractHint: "Count backwards to find the answer.",
  mathNext: "What number comes right after {number}?", mathNextHint: "Count one more.",
  mathBiggest: "Which number is the biggest: {numbers}?", mathBiggestHint: "Compare the four numbers.",
  patternPrompt: "What comes next?", patternHint: "Look closely at the repeating pictures.",
  wordStart: "Which letter does {word} start with?", wordStartHint: "Listen to the first sound.",
  naturePrompt: "What kind of thing is this?", naturePromptAlt: "Which group does this picture belong to?",
  natureHint: "Choose the group that fits best.",
  oddPrompt: "Which picture does not belong?", oddHint: "Three pictures have something in common.",
  riddleAdd: "A rocket has {a} stars. {b} more stars join. How many stars now?",
  riddleAddHint: "Put the stars together.",
  riddleSubtract: "There are {a} stars. {b} fly away. How many are left?",
  riddleSubtractHint: "Take away the stars that flew off.",
  riddleGroups: "There are {groups} bags with {each} marbles in each. How many marbles?",
  riddleGroupsHint: "Count the same number in every bag.",
  riddleSequence: "What number comes next? {first}, {second}, {third}, …",
  riddleSequenceHint: "Find how much the numbers grow each time.",
  wordMissing: "Fill in the missing letter: {word}", wordMissingHint: "Say the word out loud.",
  logicPrompt: "Which picture belongs with these?", logicHint: "Look for something the pictures have in common.",
  oppositePrompt: "{speaker} says “{word}”! Choose the opposite.",
  oppositeHint: "Think of a word that means the other thing."
};
const alphabet = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
const itemGroups = {
  space: [
    ["⭐", "star"], ["🌙", "moon"], ["🚀", "rocket"], ["🪐", "planet"], ["☄️", "comet"],
    ["🧑‍🚀", "astronaut"], ["🌍", "Earth"], ["🔭", "telescope"], ["🛰️", "satellite"], ["👽", "alien"]
  ],
  animals: [
    ["🐱", "cat"], ["🐶", "dog"], ["🐸", "frog"], ["🐢", "turtle"], ["🐟", "fish"],
    ["🐝", "bee"], ["🦋", "butterfly"], ["🦉", "owl"], ["🐧", "penguin"], ["🦊", "fox"]
  ],
  food: [
    ["🍎", "apple"], ["🍌", "banana"], ["🍓", "strawberry"], ["🍊", "orange"], ["🍇", "grapes"],
    ["🍉", "watermelon"], ["🍕", "pizza"], ["🍪", "cookie"], ["🧀", "cheese"], ["🥕", "carrot"]
  ],
  things: [
    ["⚽", "ball"], ["🚲", "bicycle"], ["📚", "books"], ["✏️", "pencil"], ["🎈", "balloon"],
    ["🎁", "present"], ["☂️", "umbrella"], ["🧸", "teddy bear"], ["🚂", "train"], ["🏠", "house"]
  ]
};
const items = Object.entries(itemGroups).flatMap(([category, group]) =>
  group.map(([emoji, name], index) => ({ id: `${category}-${index}`, emoji, name, category }))
);
const oppositePairs = [
  ["⬆️", "up", "down", "⬆️", "⬇️"], ["⬅️", "left", "right", "⬅️", "➡️"], ["🐢", "slow", "fast", "🐢", "⚡"], ["🐘", "big", "small", "🐘", "🐭"],
  ["☀️", "day", "night", "☀️", "🌙"], ["🔥", "hot", "cold", "🔥", "❄️"], ["🔓", "open", "closed", "🔓", "🔒"], ["🔊", "loud", "quiet", "📣", "🤫"],
  ["😊", "happy", "sad", "😄", "😢"], ["💧", "wet", "dry", "💦", "🏜️"]
];
const praise = { en: ["Brilliant thinking!", "You cracked it, explorer!", "Your brain is zooming!", "Fantastic puzzle power!", "Super-star solving!"] };
const gameKeys = {
  math: "gameMath", words: "gameWords", patterns: "gamePatterns", nature: "gameNature",
  shapes: "gameShapes", memory: "gameMemory", odd: "gameOdd", logic: "gameLogic",
  ispy: "gameIspy", maze: "gameMaze", story: "gameStory", opposites: "gameOpposites"
};
const resultGameKeys = { math: "gameMath", words: "gameWords", patterns: "gamePatterns", nature: "gameNature" };
window.QUIZORAMA_LOCALE = {
  lang: "en",
  questions,
  items,
  alphabet,
  pools,
  oppositePairs,
  translations: translations.en,
  praise: praise.en,
  gameKeys,
  resultGameKeys
};
})();
