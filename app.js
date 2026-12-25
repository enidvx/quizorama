    (() => {
      const roundsPerMission = 5;
      const locale = window.QUIZORAMA_LOCALE;
      if (!locale) throw new Error("The selected language file did not load.");
      if (!window.QUIZORAMA_BUILD_POOLS) throw new Error("The quiz pool builder did not load.");
      const { questions, shapeDefinitions, memoryDefinitions } = window.QUIZORAMA_BUILD_POOLS(locale);
      const { translations, praise, gameKeys } = locale;
      const languagePages = { en: "index.html", de: "de.html", sq: "sq.html" };
      const state = {
        game: "math", round: 0, score: 0, streak: 0, stars: 0, missionTotal: roundsPerMission,
        sound: true, theme: "dark", lang: locale.lang, order: [], locked: false, selectedAnswer: null,
        shapeOrder: [], shapePlaced: {}, shapeSelected: null, shapeFeedbackKey: "", shapeFeedbackId: "", shapeWrongTarget: null, shapeDrag: null,
        memoryCards: [], memoryRevealed: [], memoryMatched: [], memoryOpen: [], memoryLocked: false,
        memoryFeedbackKey: "", memoryTimer: null, audio: null
      };
      const $ = (id) => document.getElementById(id);

      function text(key, values = {}) {
        return translations[key].replace(/\{(\w+)\}/g, (_, name) => values[name] ?? "");
      }
      function updateStarCount() {
        $("star-count").textContent = text("stars", {
          count: state.stars,
          word: state.stars === 1 ? text("oneStar") : text("manyStars")
        });
      }
      function currentQuestion() {
        return state.order[state.round];
      }
      function updatePageLanguage() {
        document.documentElement.lang = state.lang;
        document.body.dataset.lang = state.lang;
        document.title = text("pageTitle");
        document.querySelector('meta[name="description"]').content = text("pageDescription");
        document.querySelectorAll("[data-i18n]").forEach((element) => {
          element.textContent = text(element.dataset.i18n);
        });
        document.querySelectorAll("[data-i18n-aria]").forEach((element) => {
          element.setAttribute("aria-label", text(element.dataset.i18nAria));
        });
        $("language-switch").value = languagePages[state.lang];
        $("sound-toggle").setAttribute("aria-label", text(state.sound ? "soundOff" : "soundOn"));
        $("sound-toggle").title = text(state.sound ? "soundOff" : "soundOn");
        $("theme-toggle").textContent = state.theme === "dark" ? "☀️" : "🌙";
        $("theme-toggle").setAttribute("aria-label", text(state.theme === "dark" ? "switchToLight" : "switchToDark"));
        $("theme-toggle").title = text(state.theme === "dark" ? "switchToLight" : "switchToDark");
        updateStarCount();
        if (state.game === "shapes") renderShapeGame();
        else if (state.game === "memory") renderMemoryGame();
        else if (!state.finished && state.order.length) renderQuestion();
        if (state.finished) renderResult();
      }
      function shuffle(list) {
        const result = [...list];
        for (let i = result.length - 1; i > 0; i--) {
          const j = Math.floor(Math.random() * (i + 1));
          [result[i], result[j]] = [result[j], result[i]];
        }
        return result;
      }
      function playTone(frequency, duration = .12) {
        if (!state.sound) return;
        try {
          const AudioContext = window.AudioContext || window.webkitAudioContext;
          if (!AudioContext) return;
          state.audio ||= new AudioContext();
          const oscillator = state.audio.createOscillator();
          const gain = state.audio.createGain();
          oscillator.type = "sine";
          oscillator.frequency.value = frequency;
          gain.gain.setValueAtTime(.08, state.audio.currentTime);
          gain.gain.exponentialRampToValueAtTime(.001, state.audio.currentTime + duration);
          oscillator.connect(gain); gain.connect(state.audio.destination);
          oscillator.start(); oscillator.stop(state.audio.currentTime + duration);
        } catch (error) {
          console.warn("Could not play the game sound.", error);
        }
      }
      function setPlayArea(mode) {
        $("question-area").hidden = mode !== "quiz";
        $("shape-play-area").hidden = mode !== "shapes";
        $("memory-play-area").hidden = mode !== "memory";
      }
      function startSelectedMission() {
        clearTimeout(state.memoryTimer);
        state.memoryTimer = null;
        if (state.game === "shapes") startShapeMission();
        else if (state.game === "memory") startMemoryMission();
        else startMission();
      }
      function startShapeMission() {
        state.finished = false;
        state.round = 0;
        state.score = 0;
        state.streak = 0;
        state.shapeOrder = shuffle(shapeDefinitions).slice(0, roundsPerMission);
        state.missionTotal = state.shapeOrder.length;
        state.shapePlaced = {};
        state.shapeSelected = null;
        state.shapeFeedbackKey = "";
        state.shapeWrongTarget = null;
        state.order = [];
        setPlayArea("shapes");
        $("result-overlay").classList.remove("show");
        $("streak-count").textContent = "0";
        $("buddy").textContent = "🤖";
        $("buddy-caption").textContent = text("buddyReady");
        renderShapeGame();
      }
      function shapeGraphic(definition, filled) {
        const namespace = "http://www.w3.org/2000/svg";
        const svg = document.createElementNS(namespace, "svg");
        svg.setAttribute("viewBox", "0 0 100 100");
        svg.setAttribute("class", "shape-icon");
        svg.setAttribute("aria-hidden", "true");
        const graphic = document.createElementNS(namespace, definition.type === "circle" ? "circle" : "polygon");
        if (definition.type === "circle") {
          graphic.setAttribute("cx", "50");
          graphic.setAttribute("cy", "50");
          graphic.setAttribute("r", "39");
        } else {
          graphic.setAttribute("points", definition.points);
        }
        graphic.setAttribute("fill", filled ? definition.color : "transparent");
        graphic.setAttribute("stroke", definition.color);
        graphic.setAttribute("stroke-width", "6");
        graphic.setAttribute("stroke-linejoin", "round");
        svg.append(graphic);
        return svg;
      }
      function renderShapeGame() {
        $("round-label").textContent = text("shapeMission");
        $("progress-label").textContent = text("shapeProgress", { score: state.score, total: state.missionTotal });
        $("progress-fill").style.width = `${state.score / state.missionTotal * 100}%`;
        const progress = document.querySelector('[role="progressbar"]');
        progress.setAttribute("aria-valuemax", String(state.missionTotal));
        progress.setAttribute("aria-valuenow", String(state.score));
        $("shape-title").textContent = text("shapeTitle");
        $("shape-instructions").textContent = text("shapeInstructions");
        $("shape-pieces").setAttribute("aria-label", text("shapePiecesLabel"));
        $("shape-targets").setAttribute("aria-label", text("shapeTargetsLabel"));
        updateStarCount();
        $("shape-pieces").replaceChildren();
        shuffle(state.shapeOrder.filter((shape) => !state.shapePlaced[shape.id])).forEach((shape) => {
          const piece = document.createElement("button");
          piece.type = "button";
          piece.className = `shape-piece${state.shapeSelected === shape.id ? " selected" : ""}`;
          piece.setAttribute("aria-label", text("shapePieceLabel", {
            shape: text(shape.nameKey), color: text(shape.colorNameKey)
          }));
          piece.setAttribute("aria-pressed", String(state.shapeSelected === shape.id));
          piece.dataset.shape = shape.id;
          piece.append(shapeGraphic(shape, true));
          attachShapePiece(piece, shape);
          $("shape-pieces").append(piece);
        });
        $("shape-targets").replaceChildren();
        [...state.shapeOrder].reverse().forEach((shape) => {
          const placed = Boolean(state.shapePlaced[shape.id]);
          const target = document.createElement("button");
          target.type = "button";
          target.className = `shape-target${placed ? " complete" : ""}${state.shapeWrongTarget === shape.id ? " wrong" : ""}`;
          target.dataset.shape = shape.id;
          target.setAttribute("aria-label", text(placed ? "shapeTargetPlaced" : "shapeTargetLabel", {
            shape: text(shape.nameKey), color: text(shape.colorNameKey)
          }));
          target.disabled = placed;
          target.append(shapeGraphic(shape, placed));
          target.addEventListener("click", () => placeShape(state.shapeSelected, shape.id));
          $("shape-targets").append(target);
        });
        const message = state.shapeFeedbackKey
          ? text(state.shapeFeedbackKey, {
            shape: text(shapeDefinitions.find((shape) => shape.id === state.shapeFeedbackId)?.nameKey ?? "shapeCircle"),
            color: text(shapeDefinitions.find((shape) => shape.id === state.shapeFeedbackId)?.colorNameKey ?? "shapeColorBlue")
          })
          : "";
        $("shape-feedback").textContent = message;
        $("shape-feedback").className = `hands-on-feedback${state.shapeFeedbackKey === "shapeTry" || state.shapeFeedbackKey === "shapeChoose" ? " miss" : ""}`;
        $("buddy-caption").textContent = state.shapeFeedbackKey === "shapeCorrect"
          ? text("buddyCorrect")
          : state.shapeFeedbackKey === "shapeTry" || state.shapeFeedbackKey === "shapeChoose"
            ? text("buddyWrong") : text("buddyReady");
      }
      function attachShapePiece(piece, shape) {
        piece.addEventListener("click", () => {
          state.shapeSelected = state.shapeSelected === shape.id ? null : shape.id;
          document.querySelectorAll(".shape-piece").forEach((item) => {
            const selected = item.dataset.shape === state.shapeSelected;
            item.classList.toggle("selected", selected);
            item.setAttribute("aria-pressed", String(selected));
          });
        });
        piece.addEventListener("pointerdown", (event) => {
          if (event.button !== 0) return;
          event.preventDefault();
          const bounds = piece.getBoundingClientRect();
          const ghost = piece.cloneNode(true);
          ghost.classList.add("shape-ghost");
          ghost.style.width = `${bounds.width}px`;
          ghost.style.height = `${bounds.height}px`;
          ghost.style.left = `${bounds.left}px`;
          ghost.style.top = `${bounds.top}px`;
          document.body.append(ghost);
          piece.style.opacity = ".25";
          state.shapeDrag = { id: shape.id, pointerId: event.pointerId, ghost, piece, offsetX: event.clientX - bounds.left, offsetY: event.clientY - bounds.top };
          piece.setPointerCapture(event.pointerId);
        });
        piece.addEventListener("pointermove", (event) => {
          if (!state.shapeDrag || state.shapeDrag.pointerId !== event.pointerId) return;
          state.shapeDrag.ghost.style.left = `${event.clientX - state.shapeDrag.offsetX}px`;
          state.shapeDrag.ghost.style.top = `${event.clientY - state.shapeDrag.offsetY}px`;
        });
        piece.addEventListener("pointerup", (event) => {
          if (!state.shapeDrag || state.shapeDrag.pointerId !== event.pointerId) return;
          const targetElement = document.elementFromPoint(event.clientX, event.clientY);
          const target = targetElement?.closest(".shape-target");
          const shapeId = state.shapeDrag.id;
          state.shapeDrag.ghost.remove();
          state.shapeDrag.piece.style.opacity = "";
          state.shapeDrag = null;
          if (target?.dataset.shape) {
            state.shapeSelected = null;
            placeShape(shapeId, target.dataset.shape);
          }
        });
        piece.addEventListener("pointercancel", () => {
          if (!state.shapeDrag || state.shapeDrag.piece !== piece) return;
          state.shapeDrag.ghost.remove();
          piece.style.opacity = "";
          state.shapeDrag = null;
        });
      }
      function placeShape(shapeId, targetId) {
        if (!shapeId) {
          state.shapeFeedbackKey = "shapeChoose";
          renderShapeGame();
          return;
        }
        if (state.shapePlaced[targetId]) return;
        if (shapeId === targetId) {
          state.shapePlaced[targetId] = true;
          state.shapeSelected = null;
          state.shapeFeedbackKey = "shapeCorrect";
          state.shapeFeedbackId = shapeId;
          state.score++;
          state.stars++;
          state.streak++;
          $("buddy").textContent = "🤩";
          $("streak-count").textContent = String(state.streak);
          playTone(660, .11);
          renderShapeGame();
          $("announcer").textContent = $("shape-feedback").textContent;
          if (state.score === state.missionTotal) finishHandsOnMission();
          else $("shape-targets").querySelector(`[data-shape="${targetId}"]`)?.focus();
          return;
        }
        state.shapeFeedbackKey = "shapeTry";
        state.shapeFeedbackId = "";
        state.shapeWrongTarget = targetId;
        state.streak = 0;
        $("buddy").textContent = "🫶";
        $("streak-count").textContent = "0";
        renderShapeGame();
        $("announcer").textContent = $("shape-feedback").textContent;
        $("shape-targets").querySelector(`[data-shape="${targetId}"]`)?.focus();
        setTimeout(() => {
          if (state.game !== "shapes" || state.shapeWrongTarget !== targetId) return;
          state.shapeWrongTarget = null;
          $("shape-targets").querySelector(`[data-shape="${targetId}"]`)?.classList.remove("wrong");
        }, 350);
      }
      function startMemoryMission() {
        clearTimeout(state.memoryTimer);
        state.memoryTimer = null;
        state.finished = false;
        state.round = 0;
        state.score = 0;
        state.streak = 0;
        state.missionTotal = roundsPerMission;
        state.order = [];
        state.memoryCards = shuffle(memoryDefinitions).slice(0, roundsPerMission)
          .flatMap((card) => [{ ...card }, { ...card }]);
        state.memoryRevealed = Array(state.memoryCards.length).fill(false);
        state.memoryMatched = Array(state.memoryCards.length).fill(false);
        state.memoryOpen = [];
        state.memoryLocked = false;
        state.memoryFeedbackKey = "memoryFind";
        setPlayArea("memory");
        $("result-overlay").classList.remove("show");
        $("streak-count").textContent = "0";
        $("buddy").textContent = "🦉";
        $("buddy-caption").textContent = text("buddyReady");
        renderMemoryGame();
      }
      function renderMemoryGame(focusIndex = null) {
        $("round-label").textContent = text("memoryMission");
        $("progress-label").textContent = text("memoryProgress", { score: state.score, total: state.missionTotal });
        $("progress-fill").style.width = `${state.score / state.missionTotal * 100}%`;
        const progress = document.querySelector('[role="progressbar"]');
        progress.setAttribute("aria-valuemax", String(state.missionTotal));
        progress.setAttribute("aria-valuenow", String(state.score));
        $("memory-title").textContent = text("memoryTitle");
        $("memory-instructions").textContent = text("memoryInstructions");
        $("memory-grid").setAttribute("aria-label", text("memoryGroup"));
        updateStarCount();
        $("memory-grid").replaceChildren();
        state.memoryCards.forEach((card, index) => {
          const revealed = state.memoryRevealed[index] || state.memoryMatched[index];
          const button = document.createElement("button");
          button.type = "button";
          button.className = `memory-card${revealed ? " revealed" : ""}${state.memoryMatched[index] ? " matched" : ""}`;
          button.textContent = revealed ? card.emoji : "✦";
          button.setAttribute("aria-pressed", String(Boolean(revealed)));
          button.setAttribute("aria-label", state.memoryMatched[index]
            ? text("memoryFound", { name: card.name })
            : revealed ? text("memoryFace", { name: card.name }) : text("memoryHidden", { number: index + 1 }));
          button.disabled = state.memoryMatched[index] || state.memoryLocked;
          button.dataset.memoryIndex = String(index);
          button.addEventListener("click", () => flipMemoryCard(index));
          $("memory-grid").append(button);
        });
        $("memory-feedback").textContent = state.memoryFeedbackKey ? text(state.memoryFeedbackKey) : "";
        $("memory-feedback").className = `hands-on-feedback${state.memoryFeedbackKey === "memoryMismatch" ? " miss" : ""}`;
        $("buddy-caption").textContent = state.memoryFeedbackKey === "memoryMatch"
          ? text("buddyCorrect")
          : state.memoryFeedbackKey === "memoryMismatch"
            ? text("buddyWrong") : text("buddyReady");
        if (focusIndex !== null) {
          const preferred = $("memory-grid").querySelector(`[data-memory-index="${focusIndex}"]`);
          (preferred && !preferred.disabled ? preferred : $("memory-grid").querySelector("button:not(:disabled)"))?.focus();
        }
      }
      function flipMemoryCard(index) {
        if (state.memoryLocked || state.memoryMatched[index] || state.memoryRevealed[index]) return;
        state.memoryRevealed[index] = true;
        state.memoryOpen.push(index);
        state.memoryFeedbackKey = "memoryFind";
        if (state.memoryOpen.length < 2) {
          renderMemoryGame(index);
          return;
        }
        const [first, second] = state.memoryOpen;
        if (state.memoryCards[first].id === state.memoryCards[second].id) {
          state.memoryMatched[first] = true;
          state.memoryMatched[second] = true;
          state.memoryOpen = [];
          state.score++;
          state.stars++;
          state.streak++;
          state.memoryFeedbackKey = "memoryMatch";
          $("buddy").textContent = "🤩";
          $("streak-count").textContent = String(state.streak);
          playTone(660, .11);
          renderMemoryGame(index);
          $("announcer").textContent = $("memory-feedback").textContent;
          if (state.score === state.missionTotal) finishHandsOnMission();
          return;
        }
        state.memoryLocked = true;
        state.memoryFeedbackKey = "memoryMismatch";
        state.streak = 0;
        $("buddy").textContent = "🫶";
        $("streak-count").textContent = "0";
        renderMemoryGame(index);
        $("announcer").textContent = $("memory-feedback").textContent;
        state.memoryTimer = setTimeout(() => {
          state.memoryOpen.forEach((cardIndex) => { state.memoryRevealed[cardIndex] = false; });
          state.memoryOpen = [];
          state.memoryLocked = false;
          state.memoryFeedbackKey = "";
          renderMemoryGame(index);
        }, 900);
      }
      function finishHandsOnMission() {
        state.finished = true;
        renderResult();
        $("result-overlay").classList.add("show");
        $("restart-button").focus();
        makeConfetti();
      }
      function startMission() {
        clearTimeout(state.memoryTimer);
        state.memoryTimer = null;
        state.round = 0;
        state.score = 0;
        state.streak = 0;
        state.finished = false;
        state.missionTotal = roundsPerMission;
        state.order = shuffle(questions[state.game]).slice(0, roundsPerMission);
        setPlayArea("quiz");
        $("result-overlay").classList.remove("show");
        $("streak-count").textContent = "0";
        $("buddy-caption").textContent = text("buddyReady");
        showQuestion();
      }
      function showQuestion() {
        state.locked = false;
        state.selectedAnswer = null;
        renderQuestion();
      }
      function renderQuestion() {
        const question = currentQuestion();
        const completedRounds = state.round + (state.locked ? 1 : 0);
        $("round-label").textContent = text("mission", { current: state.round + 1, total: roundsPerMission });
        $("progress-label").textContent = text("progress", { score: state.score, total: roundsPerMission });
        $("progress-fill").style.width = `${completedRounds / roundsPerMission * 100}%`;
        const progress = document.querySelector('[role="progressbar"]');
        progress.setAttribute("aria-valuemax", String(roundsPerMission));
        progress.setAttribute("aria-valuenow", String(completedRounds));
        const illustration = $("question-emoji");
        illustration.replaceChildren();
        illustration.classList.toggle("count-picture", Boolean(question.picture));
        if (question.picture) {
          question.picture.forEach((row) => {
            const line = document.createElement("span");
            line.textContent = row;
            illustration.append(line);
          });
        } else {
          illustration.textContent = question.emoji;
        }
        $("question-text").textContent = question.prompt;
        $("question-hint").textContent = question.hint;
        $("next-button").textContent = text("nextPuzzle");
        $("answers").replaceChildren();
        question.choices.forEach((choice, index) => {
          const button = document.createElement("button");
          button.type = "button";
          button.className = "answer-button";
          button.textContent = choice;
          button.disabled = state.locked;
          if (state.locked && index === question.answer) button.classList.add("correct");
          else if (state.locked && index === state.selectedAnswer) button.classList.add("wrong");
          button.addEventListener("click", () => chooseAnswer(index));
          $("answers").append(button);
        });
        const correct = state.selectedAnswer === question.answer;
        $("feedback").textContent = !state.locked ? "" : correct
          ? text("correctFeedback", { praise: praise[state.praiseIndex] })
          : text("tryAgain", { answer: question.choices[question.answer] });
        $("feedback").className = `feedback${state.locked && !correct ? " miss" : ""}`;
        $("next-button").style.display = state.locked ? "inline-block" : "none";
        $("buddy-caption").textContent = !state.locked ? text("buddyReady") : correct
          ? text("buddyCorrect") : text("buddyWrong");
        updateStarCount();
      }
      function chooseAnswer(index) {
        if (state.locked) return;
        state.locked = true;
        state.selectedAnswer = index;
        const question = state.order[state.round];
        const correct = index === question.answer;
        if (correct) {
          state.score++;
          state.streak++;
          state.stars++;
          state.praiseIndex = Math.floor(Math.random() * praise.length);
          $("buddy").textContent = "🤩";
          playTone(660, .11); setTimeout(() => playTone(880, .16), 90);
        } else {
          state.streak = 0;
          $("buddy").textContent = "🫶";
          playTone(280, .15);
        }
        $("streak-count").textContent = String(state.streak);
        renderQuestion();
        $("announcer").textContent = $("feedback").textContent;
        $("next-button").focus();
      }
      function nextQuestion() {
        state.round++;
        if (state.round >= roundsPerMission) finishMission();
        else showQuestion();
      }
      function finishMission() {
        state.finished = true;
        renderResult();
        $("result-overlay").classList.add("show");
        $("restart-button").focus();
        if (state.score >= 3) makeConfetti();
      }
      function renderResult() {
        $("result-emoji").textContent = state.score === state.missionTotal ? "🏆" : state.score >= 3 ? "🌟" : "🚀";
        $("result-title").textContent = text(state.score === state.missionTotal ? "resultChampion" : state.score >= 3 ? "resultSuper" : "resultBrave");
        const stars = text("resultStars", {
          count: state.score,
          word: state.score === 1 ? text("oneResultStar") : text("manyResultStars")
        });
        if (state.game === "shapes") {
          $("result-message").textContent = text("shapeResult", { total: state.missionTotal, stars });
        } else if (state.game === "memory") {
          $("result-message").textContent = text("memoryResult", { total: state.missionTotal, stars });
        } else {
          const gameNameKey = gameKeys[state.game];
          $("result-message").textContent = text("resultMessage", {
            score: state.score, total: state.missionTotal, game: text(gameNameKey), stars
          });
        }
      }
      function makeConfetti() {
        const colors = ["#ff887c", "#ffd86d", "#7557e8", "#45c98a", "#66c9eb"];
        for (let i = 0; i < 34; i++) {
          const bit = document.createElement("i");
          bit.className = "confetti";
          bit.setAttribute("aria-hidden", "true");
          bit.style.left = `${Math.random() * 100}vw`;
          bit.style.background = colors[i % colors.length];
          bit.style.animationDelay = `${Math.random() * .8}s`;
          bit.style.transform = `rotate(${Math.random() * 360}deg)`;
          document.body.append(bit);
          setTimeout(() => bit.remove(), 3400);
        }
      }
      document.querySelectorAll(".game-card").forEach((card) => {
        card.addEventListener("click", () => {
          state.game = card.dataset.game;
          document.querySelectorAll(".game-card").forEach((item) => item.setAttribute("aria-pressed", String(item === card)));
          $("buddy").textContent = ({
            math: "👾", words: "🦉", patterns: "🤖", nature: "🦕", shapes: "🤖", memory: "🦉",
            odd: "🦊", logic: "🧩"
          })[state.game];
          $("buddy-caption").textContent = text("buddyGameReady", { game: text(gameKeys[state.game]) });
          startSelectedMission();
        });
      });
      $("next-button").addEventListener("click", nextQuestion);
      $("restart-button").addEventListener("click", startSelectedMission);
      $("sound-toggle").addEventListener("click", () => {
        state.sound = !state.sound;
        $("sound-toggle").textContent = state.sound ? "🔊" : "🔇";
        $("sound-toggle").setAttribute("aria-label", text(state.sound ? "soundOff" : "soundOn"));
        $("sound-toggle").title = text(state.sound ? "soundOff" : "soundOn");
        if (state.sound) playTone(520);
      });
      $("theme-toggle").addEventListener("click", () => {
        state.theme = state.theme === "dark" ? "light" : "dark";
        document.body.dataset.theme = state.theme;
        document.querySelector('meta[name="theme-color"]').content = state.theme === "dark" ? "#101426" : "#fbf9f2";
        updatePageLanguage();
      });
      $("language-switch").addEventListener("change", (event) => {
        window.location.href = event.currentTarget.value;
      });
      $("result-overlay").addEventListener("click", (event) => {
        if (event.target === $("result-overlay")) $("restart-button").focus();
      });
      document.addEventListener("keydown", (event) => {
        if (event.key === "Escape" && $("result-overlay").classList.contains("show")) $("restart-button").focus();
      });
      updatePageLanguage();
      startSelectedMission();
    })();
