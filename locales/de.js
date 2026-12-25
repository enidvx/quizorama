(() => {
const baseQuestions = {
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
const translatedQuestions = {
        math: [
          { prompt: "Du hast 3 Äpfel. Ein Freund schenkt dir 2 dazu. Wie viele Äpfel hast du jetzt?", hint: "Zähle von 3 weiter!", choices: ["4 Äpfel", "5 Äpfel", "6 Äpfel", "3 Äpfel"] },
          { prompt: "Kannst du die Marienkäfer zählen?", hint: "Zähle laut mit!", choices: ["6", "7", "8", "9"] },
          { prompt: "Welche Zahl kommt direkt nach 14?", hint: "Zähle eins weiter!", choices: ["13", "15", "16", "12"] },
          { prompt: "Es gibt 8 Kekse. Du isst 3. Wie viele bleiben übrig?", hint: "Ziehe 3 von 8 ab.", choices: ["4", "6", "5", "3"] },
          { prompt: "Ein Frosch hat 4 Beine. Wie viele Beine haben 2 Frösche zusammen?", hint: "Zähle 4 und dann noch einmal 4!", choices: ["6", "8", "4", "10"] },
          { prompt: "Welche Zahl ist am größten?", hint: "Finde die größte Zahl!", choices: ["17", "12", "19", "15"] },
          { prompt: "Du findest 5 glänzende Münzen und dann noch 5. Wie viele Münzen sind es?", hint: "Du kannst in Fünferschritten zählen!", choices: ["10", "9", "11", "15"] }
        ],
        words: [
          { prompt: "Welches Wort reimt sich auf MAUS?", hint: "Achte auf den Klang am Ende.", choices: ["Tasse", "Haus", "Hund", "Sonne"] },
          { prompt: "Mit welchem Buchstaben beginnt MOND?", hint: "Mmm … Mond!", choices: ["N", "W", "M", "O"] },
          { prompt: "Welches Wort passt zu diesem fleißigen Tierchen?", hint: "Sie macht Honig!", choices: ["Biene", "Baum", "drei", "frei"] },
          { prompt: "Was ist das Gegenteil von HEISS?", hint: "Brrr …!", choices: ["warm", "kalt", "sonnig", "hell"] },
          { prompt: "Welches Wort reimt sich auf FUCHS?", hint: "Es ist ein anderes Tier!", choices: ["Luchs", "Fisch", "Füchse", "Spaß"] },
          { prompt: "Wie viele kleine Wörter hörst du in „Sonnenschein“?", hint: "Sonne + Schein!", choices: ["1", "2", "3", "4"] },
          { prompt: "Was davon ist eine Farbe?", hint: "Denk an einen Regenbogen!", choices: ["Lila", "Pfütze", "Bleistift", "Pizza"] }
        ],
        patterns: [
          { prompt: "Was kommt als Nächstes? 🔴 🔵 🔴 🔵 …", hint: "Die Farben wechseln sich ab!", choices: ["🔴 Rot", "🔵 Blau", "🟢 Grün", "🟡 Gelb"] },
          { prompt: "Was kommt als Nächstes? 🐰 🐰 🐢 🐰 🐰 …", hint: "Zwei Hasen, dann eine Schildkröte!", choices: ["🐰 Hase", "🐢 Schildkröte", "🐸 Frosch", "🐱 Katze"] },
          { prompt: "Was kommt als Nächstes? ⭐ 🌙 ⭐ 🌙 …", hint: "Stern, Mond, Stern, Mond …", choices: ["🌙 Mond", "☀️ Sonne", "⭐ Stern", "☁️ Wolke"] },
          { prompt: "Was kommt als Nächstes? 🍓 🍓 🍋 🍓 🍓 …", hint: "Zwei Erdbeeren, dann eine Zitrone!", choices: ["🍓 Erdbeere", "🍋 Zitrone", "🍇 Traube", "🍊 Orange"] },
          { prompt: "Was kommt als Nächstes? 🟩 🟨 🟨 🟩 🟨 🟨 …", hint: "Grün, gelb, gelb. Und wieder!", choices: ["🟨 Gelb", "🟩 Grün", "🟦 Blau", "🟥 Rot"] },
          { prompt: "Was kommt als Nächstes? 🐟 🐟 🐠 🐟 🐟 …", hint: "Zwei Fische, dann ein anderer Fisch!", choices: ["🐟 Fisch", "🐙 Krake", "🐠 Clownfisch", "🦀 Krabbe"] },
          { prompt: "Was kommt als Nächstes? 🔺 ⬜ 🔺 ⬜ …", hint: "Dreieck, Quadrat, immer wieder!", choices: ["⬜ Quadrat", "🔺 Dreieck", "⚪ Kreis", "⭐ Stern"] }
        ],
        nature: [
          { prompt: "Wie viele Arme hat ein Oktopus?", hint: "Das sind ganz schön viele Arme!", choices: ["6", "8", "10", "4"] },
          { prompt: "Was braucht ein kleiner Samen zum Wachsen?", hint: "Denk an Sonne und etwas zu trinken!", choices: ["Wasser und Sonnenlicht", "Schuhe und einen Hut", "Süßigkeiten und Kuchen", "Ein Kissen"] },
          { prompt: "Welches Tier fliegt nachts und findet sich mit seinen Ohren zurecht?", hint: "Es hängt kopfüber!", choices: ["Fledermaus", "Pinguin", "Delfin", "Schildkröte"] },
          { prompt: "Wie heißen Tiere, die vor langer, langer Zeit lebten und heute ausgestorben sind?", hint: "Der T-Rex war einer!", choices: ["Dinosaurier", "Gänseblümchen", "Delfine", "Drachen"] },
          { prompt: "Wo verbringen Pinguine viel Zeit?", hint: "Sie können toll schwimmen!", choices: ["Im Wasser", "Auf einem Baum", "In der Wüste", "Auf dem Mond"] },
          { prompt: "Was kann eine Wolke voller Wasser machen?", hint: "Hol deinen Regenschirm!", choices: ["Regen", "Sand", "Schneebälle", "Blätter"] },
          { prompt: "Was wird aus einer Raupe?", hint: "Sie bekommt bunte Flügel!", choices: ["Ein Schmetterling", "Ein Welpe", "Eine Blume", "Ein Fisch"] }
        ]
      };
const questions = Object.fromEntries(Object.keys(baseQuestions).map((game) => [
  game,
  baseQuestions[game].map((question, index) => ({ ...question, ...translatedQuestions[game][index] }))
]));
const translations = { de: {
          brandTagline: "große Weltraumabenteuer", eyebrow: "MISSION: NEUGIER", welcomeFirst: "Bist du bereit?", welcomeSecond: "Auf ins Weltall!",
          heroDescription: "Such dir einen Planeten aus, löse knifflige Rätsel und sammle Sterne auf deiner Reise durch die Galaxie!",
          chooseTitle: "Wähle dein Abenteuer", chooseDescription: "Welche Superkraft setzt du ein?", ages: "ALTER 6–8",
          brandHome: "Little Orbit Startseite", choosePuzzle: "Wähle eine Rätselart", puzzleMission: "Deine Rätselmission", missionProgress: "Missionsfortschritt",
          answerChoices: "Antwortmöglichkeiten", spaceBuddy: "Dein Weltraumfreund", missionControl: "Missionszentrale", starStreak: "🔥 Sterneserie",
          backToAdventures: "Zurück zur Auswahl",
          returnToAdventures: "Abenteuer",
          bottomNote: "🌈 Beim Lernen gibt es keine falschen Wege. Probier es aus!", playAgain: "Noch eine Mission spielen 🚀",
          gameMath: "Zahlen-Nebel", gameMathDescription: "Zähle, rechne, vergleiche und löse Zahlenrätsel!",
          gameWords: "Wörter-Wald", gameWordsDescription: "Entdecke Buchstaben, Wörter, Reime und fehlende Buchstaben!",
          gamePatterns: "Muster-Planet", gamePatternsDescription: "Was kommt als Nächstes? Du schaffst das!",
          gameNature: "Wunderwelt", gameNatureDescription: "Entdecke Tiere und spannende Dinge!",
          gameShapes: "Formen-Station", gameShapesDescription: "Ordne Formen zu oder fülle ein Rechteck mit Blöcken!",
          gameMemory: "Mond-Memory", gameMemoryDescription: "Dreh Karten um und finde die Paare!",
          gameOdd: "Außenseiter-Rätsel", gameOddDescription: "Finde das Bild, das nicht dazugehört!",
          gameLogic: "Bild-Logik", gameLogicDescription: "Finde heraus, was zusammengehört!",
          gameIspy: "Ich sehe was! Schatzsuche", gameIspyDescription: "Sieh dir das Beispiel an und finde das passende Bild!",
          gameMaze: "Labyrinth-Mission", gameMazeDescription: "Führe deine Rakete durch ein neues Labyrinth!",
          gameStory: "Geschichten-Kette", gameStoryDescription: "Erfindet abwechselnd eine Geschichte!",
          gameOpposites: "Das Gegenteil-Spiel", gameOppositesDescription: "Mach das Gegenteil von dem, was der Roboter sagt!",
          speakerRobot: "Der Roboter", speakerAlien: "Das Alien",
          groupSpace: "Weltraum", groupAnimals: "Tiere", groupFood: "Essen", groupThings: "Dinge",
          buddyReady: "Psst … Ich habe Snacks eingepackt! Ich bin startklar.",
          buddyGameReady: "{game} ist bereit! Los geht's mit den Rätseln!",
          buddyCorrect: "Wow! Dein Gehirn hat gerade einen neuen Stern gemacht!", buddyWrong: "Gut versucht! Jetzt hast du etwas Neues gelernt.",
          mission: "MISSION {current} VON {total}", progress: "{score} von {total} richtig",
          stars: "{count} {word}", oneStar: "Stern", manyStars: "Sterne",
          tryAgain: "Gut versucht! Die richtige Antwort ist {answer}.",
          resultChampion: "Galaxie-Meister!", resultSuper: "Super-Weltraumforscher!", resultBrave: "Mutiger Weltraumforscher!",
          resultMessage: "Du hast {score} von {total} Rätseln in der Kategorie {game} gelöst und in dieser Mission {stars} gesammelt. Jedes Rätsel macht dein Gehirn stärker!",
          gameResultMath: "im Zahlen-Nebel", gameResultWords: "im Wörter-Wald",
          gameResultPatterns: "auf dem Muster-Planeten", gameResultNature: "in der Wunderwelt",
          resultStars: "{count} {word}", oneResultStar: "Stern", manyResultStars: "Sterne",
          correctFeedback: "⭐ {praise}", nextPuzzle: "Nächstes Rätsel →", switchLanguage: "Sprache auswählen",
          switchToLight: "Helles Design einschalten", switchToDark: "Dunkles Design einschalten",
          soundOff: "Ton ausschalten", soundOn: "Ton einschalten",
          shapeMission: "FORMEN-MISSION", shapeProgress: "{score} von {total} zugeordnet",
          shapeTitle: "Ordne die Formen zu!", shapeInstructions: "Zieh jede Form auf den passenden Umriss. Oder tippe erst eine Form und dann ihren Umriss an.",
          shapeBlockMission: "BAUSTEIN-BAUER", shapeBlockTitle: "Fülle das Rechteck!",
          shapeBlockProgress: "{score} von {total} Bausteinen platziert",
          shapeBlockInstructions: "Ziehe die Bausteine in das leere Rechteck. Wenn alle liegen, prüfen wir dein Puzzle. Tastatur: Baustein auswählen, Leertaste drücken, mit Pfeilen bewegen und mit Enter ablegen.",
          shapeBlockPiecesLabel: "Bausteine zum Ziehen",
          shapeBlockBoardLabel: "Leeres Rechteck zum Anordnen der Bausteine",
          shapeBlockPieceLabel: "Baustein {number}. Ziehe ihn ins Rechteck.",
          shapeBlockPlacedPieceLabel: "Baustein {number}, Zeile {row}, Spalte {column}. Zum Verschieben ziehen.",
          shapeBlockCorrect: "Alle Felder sind ohne Überlappung gefüllt! Toll gemacht!",
          shapeBlockTry: "Noch nicht ganz! Fülle alle Felder ohne Überlappung. Verschiebe die Bausteine und versuche es erneut.",
          shapeBlockDrop: "Ziehe einen Baustein in das Rechteck.",
          shapeBlockDropInvalid: "Der Baustein passt dort nicht hin. Probiere eine andere Stelle.",
          shapeBlockKeyboardPickup: "Baustein aufgenommen. Mit Pfeilen bewegen, Enter zum Ablegen oder Escape zum Abbrechen.",
          shapeBlockKeyboardCancel: "Verschieben abgebrochen.",
          shapeBlockReset: "Nochmal versuchen",
          shapeBlockRemoved: "Baustein zurückgelegt.",
          shapeBlockResult: "Du hast das Rechteck mit {total} Bausteinen gefüllt und {stars} gesammelt. Toll gebaut!",
          shapePiecesLabel: "Formen zum Zuordnen", shapeTargetsLabel: "Formen-Umrisse",
          shapePieceLabel: "Form {shape} in {color}", shapeTargetLabel: "Umriss: {shape} in {color}",
          shapeTargetPlaced: "Form {shape} in {color} eingesetzt",
          shapeCorrect: "{shape} in {color} passt! Toll zugeordnet!", shapeTry: "Dieser Umriss passt nicht. Versuch eine andere Form!",
          shapeChoose: "Wähle zuerst eine Form und dann ihren Umriss.",
          shapeCircle: "Kreis", shapeTriangle: "Dreieck", shapeSquare: "Quadrat", shapeRectangle: "Rechteck",
          shapeDiamond: "Raute", shapePentagon: "Fünfeck", shapeHexagon: "Sechseck", shapeStar: "Stern",
          shapeColorCoral: "Koralle", shapeColorBlue: "Blau", shapeColorYellow: "Gelb",
          shapeColorGreen: "Grün", shapeColorPurple: "Lila",
          shapeResult: "Du hast alle {total} Formen zugeordnet und {stars} gesammelt. Super Formen erkannt!",
          memoryMission: "MEMORY-MISSION", memoryProgress: "{score} von {total} Paaren gefunden",
          memoryTitle: "Finde die passenden Paare!",
          memoryInstructions: "Dreh zwei Karten um. Passen sie zusammen, bleiben sie offen!",
          memoryGroup: "Memory-Karten", memoryHidden: "Karte {number}, verdeckt",
          memoryFace: "Karte mit {name}", memoryFound: "Paar {name} gefunden",
          memoryFind: "Finde das gleiche Bild!", memoryMatch: "Ein Treffer! Du hast ein Paar gefunden!",
          memoryMismatch: "Noch kein Paar! Merke dir, wo die Bilder liegen.",
          memoryStar: "Stern", memoryMoon: "Mond", memoryRocket: "Rakete", memoryPlanet: "Planet",
          memoryResult: "Du hast alle {total} Paare gefunden und {stars} gesammelt! Dein Gedächtnis ist galaktisch gut!",
          iSpyMission: "SCHATZ-SUCHE", iSpyProgress: "{score} / {total} Schätze gefunden",
          iSpyTitle: "Ich sehe was!", iSpyInstructions: "Schau dir das Beispiel an und finde dasselbe Bild im Gewimmel.",
          iSpyTarget: "Finde dieses Bild: {name}", iSpyTargetTile: "{name}", iSpySearchTile: "Bild {number}",
          iSpyBoard: "Finde die versteckten Schatzbilder",
          iSpyTry: "Das ist nicht das gleiche Bild. Such weiter!", iSpyOneFound: "Gefunden! Gut aufgepasst.",
          iSpyAllFound: "Gefunden! Gut aufgepasst!",
          iSpyNext: "Nächster Schatz →",
          iSpyResult: "Du hast alle {total} Schätze gefunden und {stars} gesammelt. Super aufgepasst!",
          mazeMission: "LABYRINTH-MISSION", mazeProgress: "{moves} Schritte",
          mazeTitle: "Hilf der Rakete zum Stern!", mazeInstructions: "Nutze die Pfeile oder die Pfeiltasten auf der Tastatur.",
          mazeControls: "Richtungssteuerung fürs Labyrinth", mazeBoardLabel: "Weltraum-Labyrinth",
          mazeMoveUp: "Nach oben", mazeMoveDown: "Nach unten", mazeMoveLeft: "Nach links", mazeMoveRight: "Nach rechts",
          mazeBlocked: "Eine Weltraumwand! Versuch einen anderen Weg.", mazeResult: "Du hast den Stern in {moves} Schritten gefunden. Toll navigiert!",
          storyMission: "GESCHICHTEN-KETTE", storyProgress: "{score} / {total} Sätze hinzugefügt",
          storyTitle: "Wir erfinden zusammen eine Geschichte!", storyInstructions: "Wechselt euch ab. Jeder Satz führt das Abenteuer weiter.",
          storyExplorer: "Weltraumforscher", storyBuddy: "Reisepartner",
          storyTurn: "Runde {current} von {total} — {player}, füge einen Satz hinzu!",
          storyInputLabel: "Dein Satz", storyPlaceholder: "Es war einmal …",
          storyAdd: "Satz hinzufügen", storyNeedSentence: "Schreib einen Satz für die Geschichte.",
          storyResult: "Ihr habt zusammen eine Geschichte mit {turns} Sätzen erfunden. Lest sie laut vor!",
          screenFreeTitle: "Lust auf eine Pause ohne Bildschirm?",
          screenFreeDescription: "Probiert eines dieser Spiele zusammen aus und legt dann das Gerät weg.",
          twentyQuestionsTitle: "20 Fragen",
          twentyQuestionsDescription: "Denk dir ein Tier oder einen Gegenstand aus. Stellt abwechselnd Ja-Nein-Fragen, bis jemand es errät.",
          groceryMemoryTitle: "Einkaufslisten-Memory",
          groceryMemoryDescription: "Sagt: „Ich war einkaufen und habe … gekauft.“ Wiederholt die Liste und fügt reihum etwas hinzu.",
          travelStoryTitle: "Geschichten-Kette",
          travelStoryDescription: "Jeder sagt abwechselnd einen Satz und erfindet so eine lustige, überraschende Geschichte.",
          travelOppositesTitle: "Das Gegenteil-Spiel",
          travelOppositesDescription: "Eine Person nennt eine einfache Bewegung. Alle machen das Gegenteil!",
          pageTitle: "Little Orbit — Große Weltraumabenteuer!",
          pageDescription: "Ein fröhliches Rätsel- und Quizabenteuer für neugierige Weltraumforscher."
        } };
const pools = {
  mathAdd: "Was ist {a} + {b}?", mathAddHint: "Zähle die beiden Zahlen zusammen.",
  mathSubtract: "Was ist {a} - {b}?", mathSubtractHint: "Zähle rückwärts bis zur Lösung.",
  mathNext: "Welche Zahl kommt direkt nach {number}?", mathNextHint: "Zähle noch eins weiter.",
  mathBiggest: "Welche Zahl ist am größten: {numbers}?", mathBiggestHint: "Vergleiche die vier Zahlen.",
  patternPrompt: "Was kommt als Nächstes?", patternHint: "Achte auf die wiederkehrenden Bilder.",
  wordStart: "Mit welchem Buchstaben beginnt {word}?", wordStartHint: "Hör auf den ersten Laut.",
  naturePrompt: "Zu welcher Gruppe gehört dieses Bild?", naturePromptAlt: "Was für ein Ding ist das?",
  natureHint: "Wähle die passende Gruppe.",
  oddPrompt: "Welches Bild passt nicht dazu?", oddHint: "Drei Bilder haben etwas gemeinsam.",
  riddleAdd: "Eine Rakete hat {a} Sterne. {b} Sterne kommen dazu. Wie viele sind es jetzt?",
  riddleAddHint: "Zähle alle Sterne zusammen.",
  riddleSubtract: "Es sind {a} Sterne da. {b} fliegen weg. Wie viele bleiben?",
  riddleSubtractHint: "Ziehe die weggeflogenen Sterne ab.",
  riddleGroups: "In {groups} Beuteln liegen je {each} Murmeln. Wie viele Murmeln sind es?",
  riddleGroupsHint: "Zähle in jedem Beutel gleich viele.",
  riddleSequence: "Welche Zahl kommt als Nächstes? {first}, {second}, {third}, …",
  riddleSequenceHint: "Finde heraus, wie viel jeweils dazukommt.",
  wordMissing: "Welcher Buchstabe fehlt? {word}", wordMissingHint: "Sprich das Wort laut aus.",
  logicPrompt: "Welches Bild passt zu diesen beiden?", logicHint: "Was haben die Bilder gemeinsam?",
  oppositePrompt: "{speaker} sagt „{word}“! Wähle das Gegenteil.",
  oppositeHint: "Finde ein Wort mit der entgegengesetzten Bedeutung."
};
const alphabet = "ABCDEFGHIJKLMNOPQRSTUVWXYZÄÖÜ";
const itemGroups = {
  space: [
    ["⭐", "Stern"], ["🌙", "Mond"], ["🚀", "Rakete"], ["🪐", "Planet"], ["☄️", "Komet"],
    ["🧑‍🚀", "Astronaut"], ["🌍", "Erde"], ["🔭", "Fernrohr"], ["🛰️", "Satellit"], ["👽", "Alien"]
  ],
  animals: [
    ["🐱", "Katze"], ["🐶", "Hund"], ["🐸", "Frosch"], ["🐢", "Schildkröte"], ["🐟", "Fisch"],
    ["🐝", "Biene"], ["🦋", "Schmetterling"], ["🦉", "Eule"], ["🐧", "Pinguin"], ["🦊", "Fuchs"]
  ],
  food: [
    ["🍎", "Apfel"], ["🍌", "Banane"], ["🍓", "Erdbeere"], ["🍊", "Orange"], ["🍇", "Trauben"],
    ["🍉", "Melone"], ["🍕", "Pizza"], ["🍪", "Keks"], ["🧀", "Käse"], ["🥕", "Karotte"]
  ],
  things: [
    ["⚽", "Ball"], ["🚲", "Fahrrad"], ["📚", "Bücher"], ["✏️", "Bleistift"], ["🎈", "Ballon"],
    ["🎁", "Geschenk"], ["☂️", "Regenschirm"], ["🧸", "Teddybär"], ["🚂", "Zug"], ["🏠", "Haus"]
  ]
};
const items = Object.entries(itemGroups).flatMap(([category, group]) =>
  group.map(([emoji, name], index) => ({ id: `${category}-${index}`, emoji, name, category }))
);
const oppositePairs = [
  ["⬆️", "oben", "unten", "⬆️", "⬇️"], ["⬅️", "links", "rechts", "⬅️", "➡️"], ["🐢", "langsam", "schnell", "🐢", "⚡"], ["🐘", "groß", "klein", "🐘", "🐭"],
  ["☀️", "Tag", "Nacht", "☀️", "🌙"], ["🔥", "heiß", "kalt", "🔥", "❄️"], ["🔓", "offen", "geschlossen", "🔓", "🔒"], ["🔊", "laut", "leise", "📣", "🤫"],
  ["😊", "fröhlich", "traurig", "😄", "😢"], ["💧", "nass", "trocken", "💦", "🏜️"]
];
const praise = { de: ["Klasse nachgedacht!", "Du hast es geknackt!", "Dein Gehirn ist blitzschnell!", "Rätsel super gelöst!", "Sternenstarke Lösung!"] };
const gameKeys = {
  math: "gameMath", words: "gameWords", patterns: "gamePatterns", nature: "gameNature",
  shapes: "gameShapes", memory: "gameMemory", odd: "gameOdd", logic: "gameLogic",
  ispy: "gameIspy", maze: "gameMaze", story: "gameStory", opposites: "gameOpposites"
};
const resultGameKeys = { math: "gameResultMath", words: "gameResultWords", patterns: "gameResultPatterns", nature: "gameResultNature" };
window.QUIZORAMA_LOCALE = {
  lang: "de",
  questions,
  items,
  alphabet,
  pools,
  oppositePairs,
  translations: translations.de,
  praise: praise.de,
  gameKeys,
  resultGameKeys
};
})();
