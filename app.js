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
        shapeMode: "match", blockPieces: [], blockColumns: 4, blockRows: 4,
        blockDrag: null, blockKeyboardDrag: null,
        memoryCards: [], memoryRevealed: [], memoryMatched: [], memoryOpen: [], memoryLocked: false,
        memoryFeedbackKey: "", memoryTimer: null, audio: null,
        ispyTargets: [], ispyRound: 0, ispyBoard: [], ispyFound: 0, ispyComplete: false, ispyFeedbackKey: "",
        maze: null, mazeMoves: 0, mazeFeedbackKey: "",
        storySentences: []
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
        document.querySelectorAll("[data-i18n-title]").forEach((element) => {
          element.title = text(element.dataset.i18nTitle);
        });
        document.querySelectorAll("[data-i18n-placeholder]").forEach((element) => {
          element.setAttribute("placeholder", text(element.dataset.i18nPlaceholder));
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
        else if (state.game === "ispy") renderISpyGame();
        else if (state.game === "maze") renderMazeGame();
        else if (state.game === "story") renderStoryGame();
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
      function createMaze() {
        const size = [5, 7, 9][Math.floor(Math.random() * 3)];
        const length = size * 2 + 1;
        const grid = Array.from({ length }, () => Array(length).fill(1));
        const stack = [{ x: 1, y: 1 }];
        grid[1][1] = 0;
        while (stack.length) {
          const current = stack[stack.length - 1];
          const next = shuffle([[0, -2], [2, 0], [0, 2], [-2, 0]])
            .map(([dx, dy]) => ({ x: current.x + dx, y: current.y + dy, dx, dy }))
            .filter((cell) => cell.x > 0 && cell.y > 0 && cell.x < length - 1 && cell.y < length - 1 && grid[cell.y][cell.x] === 1)[0];
          if (!next) {
            stack.pop();
            continue;
          }
          grid[current.y + next.dy / 2][current.x + next.dx / 2] = 0;
          grid[next.y][next.x] = 0;
          stack.push({ x: next.x, y: next.y });
        }
        return { grid, player: { x: 1, y: 1 }, exit: { x: length - 2, y: length - 2 } };
      }
      function createBlockPuzzle() {
        const sizes = [[4, 3], [5, 3], [4, 4], [5, 4], [6, 4]];
        const [columns, rows] = sizes[Math.floor(Math.random() * sizes.length)];
        const targetCount = 4 + Math.floor(Math.random() * 3);
        const regions = [{ x: 0, y: 0, width: columns, height: rows }];
        while (regions.length < targetCount) {
          const splittable = regions.filter((region) => region.width > 1 || region.height > 1);
          if (!splittable.length) break;
          const regionIndex = regions.indexOf(splittable[Math.floor(Math.random() * splittable.length)]);
          const region = regions.splice(regionIndex, 1)[0];
          const directions = shuffle([
            ...(region.width > 1 ? ["vertical"] : []),
            ...(region.height > 1 ? ["horizontal"] : [])
          ]);
          const direction = directions[0];
          if (direction === "vertical") {
            const cut = 1 + Math.floor(Math.random() * (region.width - 1));
            regions.push(
              { x: region.x, y: region.y, width: cut, height: region.height },
              { x: region.x + cut, y: region.y, width: region.width - cut, height: region.height }
            );
          } else {
            const cut = 1 + Math.floor(Math.random() * (region.height - 1));
            regions.push(
              { x: region.x, y: region.y, width: region.width, height: cut },
              { x: region.x, y: region.y + cut, width: region.width, height: region.height - cut }
            );
          }
        }
        const pieces = shuffle(regions.map((region, index) => ({
          id: `block-${index}`,
          cells: Array.from({ length: region.height }, (_, y) =>
            Array.from({ length: region.width }, (_, x) => [x, y])
          ).flat(),
          color: ["#ff8175", "#63bdec", "#ffd05a", "#59d99b", "#b18aff", "#ff9bc2"][index],
          placedAt: null
        })));
        return { columns, rows, pieces };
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
        $("ispy-play-area").hidden = mode !== "ispy";
        $("maze-play-area").hidden = mode !== "maze";
        $("story-play-area").hidden = mode !== "story";
      }
      function showMissionView() {
        $("adventure-hero").hidden = true;
        $("adventure-selection").hidden = true;
        $("play-layout").hidden = false;
        $("bottom-note").hidden = true;
        $("travel-break").hidden = true;
        $("return-to-adventures").hidden = false;
        document.body.classList.add("mission-active");
        window.scrollTo(0, 0);
      }
      function showAdventureSelection() {
        $("adventure-hero").hidden = false;
        $("adventure-selection").hidden = false;
        $("play-layout").hidden = true;
        $("bottom-note").hidden = false;
        $("travel-break").hidden = false;
        $("return-to-adventures").hidden = true;
        document.body.classList.remove("mission-active");
      }
      function returnToAdventureSelection() {
        clearTimeout(state.memoryTimer);
        state.memoryTimer = null;
        $("result-overlay").classList.remove("show");
        showAdventureSelection();
        document.querySelector(`.game-card[data-game="${state.game}"]`)?.focus();
      }
      function startSelectedMission() {
        clearTimeout(state.memoryTimer);
        state.memoryTimer = null;
        showMissionView();
        if (state.game === "shapes") startShapeMission();
        else if (state.game === "memory") startMemoryMission();
        else if (state.game === "ispy") startISpyMission();
        else if (state.game === "maze") startMazeMission();
        else if (state.game === "story") startStoryMission();
        else startMission();
      }
      function startShapeMission() {
        state.finished = false;
        state.round = 0;
        state.score = 0;
        state.streak = 0;
        state.shapeMode = Math.random() < .5 ? "match" : "blocks";
        const blockPuzzle = state.shapeMode === "blocks" ? createBlockPuzzle() : null;
        state.blockPieces = blockPuzzle?.pieces ?? [];
        state.blockColumns = blockPuzzle?.columns ?? 4;
        state.blockRows = blockPuzzle?.rows ?? 4;
        state.blockDrag = null;
        state.blockKeyboardDrag = null;
        state.shapeOrder = state.shapeMode === "match" ? shuffle(shapeDefinitions).slice(0, roundsPerMission) : [];
        state.missionTotal = state.shapeOrder.length;
        if (state.shapeMode === "blocks") state.missionTotal = state.blockPieces.length;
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
        if (state.shapeMode === "blocks") {
          renderBlockGame();
          return;
        }
        $("shape-match-board").hidden = false;
        $("block-builder").hidden = true;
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
      function blockPieceDimensions(piece) {
        return {
          width: Math.max(...piece.cells.map(([x]) => x)) + 1,
          height: Math.max(...piece.cells.map(([, y]) => y)) + 1
        };
      }
      function appendBlockSquares(container, piece, width, height) {
        for (let y = 0; y < height; y++) {
          for (let x = 0; x < width; x++) {
            const square = document.createElement("span");
            square.className = "block-piece-square";
            square.dataset.blockX = String(x);
            square.dataset.blockY = String(y);
            if (piece.cells.some(([cellX, cellY]) => cellX === x && cellY === y)) {
              square.style.background = piece.color;
            }
            container.append(square);
          }
        }
      }
      function createBlockPieceButton(piece, index, placed = false) {
        const { width, height } = blockPieceDimensions(piece);
        const button = document.createElement("button");
        button.type = "button";
        button.className = `block-piece${placed ? " block-piece-placed" : ""}${state.blockKeyboardDrag?.pieceId === piece.id ? " keyboard-held" : ""}`;
        button.dataset.blockPiece = piece.id;
        button.style.gridTemplateColumns = `repeat(${width}, minmax(0, 1fr))`;
        if (placed) {
          button.style.gridTemplateRows = `repeat(${height}, minmax(0, 1fr))`;
          button.style.gridColumn = `${piece.placedAt.column + 1} / span ${width}`;
          button.style.gridRow = `${piece.placedAt.row + 1} / span ${height}`;
          button.setAttribute("aria-label", text("shapeBlockPlacedPieceLabel", {
            number: index + 1, row: piece.placedAt.row + 1, column: piece.placedAt.column + 1
          }));
        } else {
          button.setAttribute("aria-label", text("shapeBlockPieceLabel", { number: index + 1 }));
          button.setAttribute("aria-pressed", String(state.blockKeyboardDrag?.pieceId === piece.id));
        }
        appendBlockSquares(button, piece, width, height);
        button.addEventListener("pointerdown", (event) => startBlockPieceDrag(event, piece, button));
        button.addEventListener("keydown", (event) => handleBlockPieceKeyDown(event, piece));
        return button;
      }
      function createBlockPiecePlaceholder(piece) {
        const { width, height } = blockPieceDimensions(piece);
        const placeholder = document.createElement("div");
        placeholder.className = "block-piece block-piece-placeholder";
        placeholder.setAttribute("aria-hidden", "true");
        placeholder.style.gridTemplateColumns = `repeat(${width}, minmax(0, 1fr))`;
        appendBlockSquares(placeholder, piece, width, height);
        return placeholder;
      }
      function createBlockPreview(piece, column, row) {
        const { width, height } = blockPieceDimensions(piece);
        const preview = document.createElement("div");
        preview.className = "block-piece-preview";
        preview.setAttribute("aria-hidden", "true");
        preview.style.gridTemplateColumns = `repeat(${width}, minmax(0, 1fr))`;
        preview.style.gridTemplateRows = `repeat(${height}, minmax(0, 1fr))`;
        preview.style.gridColumn = `${column + 1} / span ${width}`;
        preview.style.gridRow = `${row + 1} / span ${height}`;
        appendBlockSquares(preview, piece, width, height);
        return preview;
      }
      function renderBlockGame(focusPieceId = null) {
        const placedCount = state.blockPieces.filter((piece) => piece.placedAt).length;
        $("round-label").textContent = text("shapeBlockMission");
        $("progress-label").textContent = text("shapeBlockProgress", { score: placedCount, total: state.missionTotal });
        $("progress-fill").style.width = `${placedCount / state.missionTotal * 100}%`;
        const progress = document.querySelector('[role="progressbar"]');
        progress.setAttribute("aria-valuemax", String(state.missionTotal));
        progress.setAttribute("aria-valuenow", String(placedCount));
        $("shape-title").textContent = text("shapeBlockTitle");
        $("shape-instructions").textContent = text("shapeBlockInstructions");
        $("shape-match-board").hidden = true;
        $("block-builder").hidden = false;
        $("block-pieces").setAttribute("aria-label", text("shapeBlockPiecesLabel"));
        $("block-board").setAttribute("aria-label", text("shapeBlockBoardLabel"));
        $("block-pieces").replaceChildren();
        state.blockPieces.forEach((piece, index) => {
          $("block-pieces").append(piece.placedAt
            ? createBlockPiecePlaceholder(piece)
            : createBlockPieceButton(piece, index));
        });
        const emptyGrid = $("block-board-empty-grid");
        const piecesLayer = $("block-board-pieces");
        emptyGrid.replaceChildren();
        piecesLayer.replaceChildren();
        for (const layer of [emptyGrid, piecesLayer]) {
          layer.style.gridTemplateColumns = `repeat(${state.blockColumns}, minmax(0, 1fr))`;
          layer.style.gridTemplateRows = `repeat(${state.blockRows}, minmax(0, 1fr))`;
        }
        $("block-board").style.aspectRatio = `${state.blockColumns} / ${state.blockRows}`;
        for (let y = 0; y < state.blockRows; y++) {
          for (let x = 0; x < state.blockColumns; x++) {
            const cell = document.createElement("span");
            cell.className = "block-board-cell";
            cell.setAttribute("aria-hidden", "true");
            emptyGrid.append(cell);
          }
        }
        state.blockPieces.forEach((piece, index) => {
          if (piece.placedAt) piecesLayer.append(createBlockPieceButton(piece, index, true));
        });
        if (state.blockKeyboardDrag) {
          const piece = state.blockPieces.find((item) => item.id === state.blockKeyboardDrag.pieceId);
          if (piece) {
            piecesLayer.append(createBlockPreview(
              piece, state.blockKeyboardDrag.column, state.blockKeyboardDrag.row
            ));
          }
        }
        $("block-reset").hidden = state.shapeFeedbackKey !== "shapeBlockTry";
        $("shape-feedback").textContent = state.shapeFeedbackKey ? text(state.shapeFeedbackKey) : "";
        $("shape-feedback").className = `hands-on-feedback${["shapeTry", "shapeChoose", "shapeBlockTry", "shapeBlockDrop", "shapeBlockDropInvalid"].includes(state.shapeFeedbackKey) ? " miss" : ""}`;
        $("buddy-caption").textContent = state.shapeFeedbackKey === "shapeBlockCorrect"
          ? text("buddyCorrect")
          : ["shapeTry", "shapeChoose", "shapeBlockTry", "shapeBlockDrop", "shapeBlockDropInvalid"].includes(state.shapeFeedbackKey)
            ? text("buddyWrong") : text("buddyReady");
        updateStarCount();
        if (focusPieceId) {
          document.querySelector(`[data-block-piece="${focusPieceId}"]`)?.focus({ preventScroll: true });
        }
      }
      function startBlockPieceDrag(event, piece, button) {
        if (event.button !== 0 || state.blockDrag || state.blockKeyboardDrag) return;
        event.preventDefault();
        const bounds = button.getBoundingClientRect();
        const grabbedSquare = event.target.closest(".block-piece-square");
        const dimensions = blockPieceDimensions(piece);
        const ghost = button.cloneNode(true);
        ghost.className = "block-drag-ghost";
        ghost.removeAttribute("data-block-piece");
        ghost.setAttribute("aria-hidden", "true");
        ghost.style.gridTemplateColumns = `repeat(${dimensions.width}, minmax(0, 1fr))`;
        ghost.style.gridTemplateRows = `repeat(${dimensions.height}, minmax(0, 1fr))`;
        ghost.style.width = `${bounds.width}px`;
        ghost.style.height = `${bounds.height}px`;
        ghost.style.left = `${bounds.left}px`;
        ghost.style.top = `${bounds.top}px`;
        document.body.append(ghost);
        button.classList.add("dragging");
        state.blockDrag = {
          pieceId: piece.id,
          pointerId: event.pointerId,
          grabX: Number(grabbedSquare?.dataset.blockX ?? 0),
          grabY: Number(grabbedSquare?.dataset.blockY ?? 0),
          offsetX: event.clientX - bounds.left,
          offsetY: event.clientY - bounds.top,
          source: button,
          ghost
        };
        document.addEventListener("pointermove", moveBlockPieceDrag, { passive: false });
        document.addEventListener("pointerup", finishBlockPieceDrag);
        document.addEventListener("pointercancel", cancelBlockPieceDrag);
      }
      function moveBlockPieceDrag(event) {
        const drag = state.blockDrag;
        if (!drag || event.pointerId !== drag.pointerId) return;
        event.preventDefault();
        drag.ghost.style.left = `${event.clientX - drag.offsetX}px`;
        drag.ghost.style.top = `${event.clientY - drag.offsetY}px`;
      }
      function removeBlockDragListeners() {
        document.removeEventListener("pointermove", moveBlockPieceDrag);
        document.removeEventListener("pointerup", finishBlockPieceDrag);
        document.removeEventListener("pointercancel", cancelBlockPieceDrag);
      }
      function getBlockDropPosition(clientX, clientY, grabX, grabY) {
        const grid = $("block-board-empty-grid");
        const firstCell = grid.querySelector(".block-board-cell");
        if (!firstCell) return null;
        const boardBounds = grid.getBoundingClientRect();
        if (clientX < boardBounds.left || clientX > boardBounds.right || clientY < boardBounds.top || clientY > boardBounds.bottom) {
          return null;
        }
        const cellBounds = firstCell.getBoundingClientRect();
        const styles = getComputedStyle($("block-board-pieces"));
        const stepX = cellBounds.width + parseFloat(styles.columnGap);
        const stepY = cellBounds.height + parseFloat(styles.rowGap);
        const column = Math.round((clientX - cellBounds.left - cellBounds.width / 2) / stepX);
        const row = Math.round((clientY - cellBounds.top - cellBounds.height / 2) / stepY);
        if (column < 0 || column >= state.blockColumns || row < 0 || row >= state.blockRows) return null;
        return { column: column - grabX, row: row - grabY };
      }
      function finishBlockPieceDrag(event) {
        const drag = state.blockDrag;
        if (!drag || event.pointerId !== drag.pointerId) return;
        event.preventDefault();
        state.blockDrag = null;
        removeBlockDragListeners();
        drag.ghost.remove();
        const piece = state.blockPieces.find((item) => item.id === drag.pieceId);
        if (!piece) return;
        const position = getBlockDropPosition(event.clientX, event.clientY, drag.grabX, drag.grabY);
        if (!position) {
          if (piece.placedAt) {
            piece.placedAt = null;
            state.shapeFeedbackKey = "shapeBlockRemoved";
          } else {
            state.shapeFeedbackKey = "shapeBlockDrop";
          }
          renderBlockGame(piece.id);
          return;
        }
        const { width, height } = blockPieceDimensions(piece);
        if (position.column < 0 || position.row < 0 ||
            position.column + width > state.blockColumns || position.row + height > state.blockRows) {
          state.shapeFeedbackKey = "shapeBlockDropInvalid";
          renderBlockGame(piece.id);
          return;
        }
        piece.placedAt = position;
        state.shapeFeedbackKey = "";
        if (state.blockPieces.every((item) => item.placedAt)) checkBlockArrangement(piece.id);
        else renderBlockGame(piece.id);
      }
      function cancelBlockPieceDrag(event) {
        const drag = state.blockDrag;
        if (!drag || event.pointerId !== drag.pointerId) return;
        state.blockDrag = null;
        removeBlockDragListeners();
        drag.ghost.remove();
        renderBlockGame(drag.pieceId);
      }
      function handleBlockPieceKeyDown(event, piece) {
        let keyboardDrag = state.blockKeyboardDrag;
        if (!keyboardDrag) {
          if (event.key !== " " && event.key !== "Enter") return;
          event.preventDefault();
          const position = piece.placedAt ?? { column: 0, row: 0 };
          state.blockKeyboardDrag = { pieceId: piece.id, ...position };
          state.shapeFeedbackKey = "shapeBlockKeyboardPickup";
          renderBlockGame(piece.id);
          return;
        }
        if (keyboardDrag.pieceId !== piece.id) return;
        if (event.key === "Escape") {
          event.preventDefault();
          state.blockKeyboardDrag = null;
          state.shapeFeedbackKey = "shapeBlockKeyboardCancel";
          renderBlockGame(piece.id);
          return;
        }
        if (event.key === "Enter" || event.key === " ") {
          event.preventDefault();
          piece.placedAt = { column: keyboardDrag.column, row: keyboardDrag.row };
          state.blockKeyboardDrag = null;
          state.shapeFeedbackKey = "";
          if (state.blockPieces.every((item) => item.placedAt)) checkBlockArrangement(piece.id);
          else renderBlockGame(piece.id);
          return;
        }
        const moves = {
          ArrowUp: [0, -1], ArrowDown: [0, 1], ArrowLeft: [-1, 0], ArrowRight: [1, 0]
        };
        const [moveX, moveY] = moves[event.key] ?? [];
        if (moveX === undefined) return;
        event.preventDefault();
        const { width, height } = blockPieceDimensions(piece);
        keyboardDrag.column = Math.max(0, Math.min(state.blockColumns - width, keyboardDrag.column + moveX));
        keyboardDrag.row = Math.max(0, Math.min(state.blockRows - height, keyboardDrag.row + moveY));
        renderBlockGame(piece.id);
      }
      function checkBlockArrangement(focusPieceId = null) {
        const occupied = new Set();
        let correct = true;
        for (const piece of state.blockPieces) {
          const { width, height } = blockPieceDimensions(piece);
          for (const [x, y] of piece.cells) {
            const column = piece.placedAt.column + x;
            const row = piece.placedAt.row + y;
            const cell = `${column}:${row}`;
            if (column < 0 || column >= state.blockColumns ||
                row < 0 || row >= state.blockRows || occupied.has(cell)) {
              correct = false;
            }
            occupied.add(cell);
          }
          if (piece.cells.length !== width * height) correct = false;
        }
        if (occupied.size !== state.blockColumns * state.blockRows) correct = false;
        if (!correct) {
          state.shapeFeedbackKey = "shapeBlockTry";
          state.streak = 0;
          $("buddy").textContent = "🫶";
          $("streak-count").textContent = "0";
          renderBlockGame(focusPieceId);
          $("announcer").textContent = $("shape-feedback").textContent;
          return;
        }
        state.shapeFeedbackKey = "shapeBlockCorrect";
        state.score = state.missionTotal;
        state.stars += state.missionTotal;
        state.streak = state.missionTotal;
        $("buddy").textContent = "🤩";
        $("streak-count").textContent = String(state.streak);
        playTone(660, .11);
        renderBlockGame();
        $("announcer").textContent = $("shape-feedback").textContent;
        finishHandsOnMission();
      }
      function resetBlockArrangement() {
        state.blockPieces.forEach((piece) => { piece.placedAt = null; });
        state.shapeFeedbackKey = "";
        state.streak = 0;
        $("streak-count").textContent = "0";
        $("buddy").textContent = "🤖";
        renderBlockGame(state.blockPieces[0]?.id);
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
        state.memoryCards = shuffle(shuffle(memoryDefinitions).slice(0, roundsPerMission)
          .flatMap((card) => [{ ...card }, { ...card }]));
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
      function startISpyMission() {
        state.finished = false;
        state.round = 0;
        state.score = 0;
        state.streak = 0;
        state.missionTotal = roundsPerMission;
        state.ispyTargets = shuffle(memoryDefinitions).slice(0, roundsPerMission);
        state.ispyRound = 0;
        state.order = [];
        setPlayArea("ispy");
        $("result-overlay").classList.remove("show");
        $("streak-count").textContent = "0";
        $("buddy").textContent = "🦊";
        $("buddy-caption").textContent = text("buddyReady");
        prepareISpyBoard();
      }
      function prepareISpyBoard() {
        const target = state.ispyTargets[state.ispyRound];
        const decoys = shuffle(memoryDefinitions.filter((item) => item.id !== target.id)).slice(0, 15);
        state.ispyBoard = shuffle([
          { ...target, isTarget: true, found: false },
          ...decoys.map((item) => ({ ...item, isTarget: false, found: false }))
        ]);
        state.ispyFound = 0;
        state.ispyComplete = false;
        state.ispyFeedbackKey = "";
        renderISpyGame();
      }
      function renderISpyGame(focusIndex = null) {
        const target = state.ispyTargets[state.ispyRound];
        $("round-label").textContent = `${text("iSpyMission")} · ${text("mission", { current: state.ispyRound + 1, total: state.missionTotal })}`;
        $("progress-label").textContent = text("iSpyProgress", { score: state.score, total: state.missionTotal });
        $("progress-fill").style.width = `${state.score / state.missionTotal * 100}%`;
        const progress = document.querySelector('[role="progressbar"]');
        progress.setAttribute("aria-valuemax", String(state.missionTotal));
        progress.setAttribute("aria-valuenow", String(state.score));
        $("ispy-title").textContent = text("iSpyTitle");
        $("ispy-instructions").textContent = text("iSpyInstructions");
        const sample = document.createElement("span");
        sample.className = "ispy-sample";
        sample.textContent = target.emoji;
        sample.setAttribute("aria-hidden", "true");
        const prompt = document.createElement("span");
        prompt.textContent = text("iSpyTarget", { name: target.name });
        $("ispy-target").replaceChildren(sample, prompt);
        $("ispy-target").setAttribute("aria-label", text("iSpyTarget", { name: target.name }));
        $("ispy-board").setAttribute("aria-label", text("iSpyBoard"));
        $("ispy-board").replaceChildren();
        state.ispyBoard.forEach((item, index) => {
          const tile = document.createElement("button");
          tile.type = "button";
          tile.className = `ispy-tile${item.found ? " found" : ""}`;
          tile.textContent = item.emoji;
          tile.disabled = item.found || state.ispyComplete;
          tile.setAttribute("aria-label", item.isTarget
            ? text("iSpyTargetTile", { name: item.name })
            : text("iSpySearchTile", { number: index + 1 }));
          tile.addEventListener("click", () => chooseISpyTile(index));
          $("ispy-board").append(tile);
        });
        $("ispy-feedback").textContent = state.ispyFeedbackKey
          ? text(state.ispyFeedbackKey, { name: target.name }) : "";
        $("ispy-feedback").className = `hands-on-feedback${state.ispyFeedbackKey === "iSpyTry" ? " miss" : ""}`;
        $("ispy-next").textContent = text("iSpyNext");
        $("ispy-next").style.display = state.ispyComplete ? "inline-block" : "none";
        $("buddy-caption").textContent = state.ispyFeedbackKey === "iSpyTry" ? text("buddyWrong")
          : state.ispyFeedbackKey ? text("buddyCorrect") : text("buddyReady");
        updateStarCount();
        if (focusIndex !== null) $("ispy-board").querySelectorAll("button")[focusIndex]?.focus();
        else if (state.ispyComplete) $("ispy-next").focus();
      }
      function chooseISpyTile(index) {
        const tile = state.ispyBoard[index];
        if (tile.found || state.ispyComplete) return;
        if (!tile.isTarget) {
          state.ispyFeedbackKey = "iSpyTry";
          $("buddy").textContent = "🫶";
          renderISpyGame(index);
          return;
        }
        tile.found = true;
        state.ispyFound++;
        if (state.ispyFound === 1) {
          state.ispyComplete = true;
          state.score++;
          state.stars++;
          state.streak++;
          state.ispyFeedbackKey = "iSpyAllFound";
          $("buddy").textContent = "🤩";
          $("streak-count").textContent = String(state.streak);
          playTone(660, .11);
        } else {
          state.ispyFeedbackKey = "iSpyOneFound";
        }
        renderISpyGame(index);
        $("announcer").textContent = $("ispy-feedback").textContent;
      }
      function nextISpyTarget() {
        if (!state.ispyComplete) return;
        if (state.ispyRound + 1 === state.missionTotal) {
          finishHandsOnMission();
          return;
        }
        state.ispyRound++;
        prepareISpyBoard();
      }
      function startMazeMission() {
        state.finished = false;
        state.round = 0;
        state.score = 0;
        state.streak = 0;
        state.missionTotal = 1;
        state.maze = createMaze();
        state.mazeMoves = 0;
        state.mazeFeedbackKey = "";
        state.order = [];
        setPlayArea("maze");
        $("result-overlay").classList.remove("show");
        $("streak-count").textContent = "0";
        $("buddy").textContent = "🧭";
        $("buddy-caption").textContent = text("buddyReady");
        renderMazeGame();
      }
      function renderMazeGame() {
        $("round-label").textContent = text("mazeMission");
        $("progress-label").textContent = text("mazeProgress", { moves: state.mazeMoves });
        $("progress-fill").style.width = `${state.score / state.missionTotal * 100}%`;
        const progress = document.querySelector('[role="progressbar"]');
        progress.setAttribute("aria-valuemax", String(state.missionTotal));
        progress.setAttribute("aria-valuenow", String(state.score));
        $("maze-title").textContent = text("mazeTitle");
        $("maze-instructions").textContent = text("mazeInstructions");
        $("maze-board").setAttribute("aria-label", text("mazeBoardLabel"));
        $("maze-board").style.gridTemplateColumns = `repeat(${state.maze.grid.length}, minmax(0, 1fr))`;
        $("maze-board").replaceChildren();
        state.maze.grid.forEach((row, y) => row.forEach((wall, x) => {
          const cell = document.createElement("span");
          cell.className = `maze-cell${wall ? " wall" : ""}`;
          if (state.maze.player.x === x && state.maze.player.y === y) cell.classList.add("player");
          else if (state.maze.exit.x === x && state.maze.exit.y === y) cell.classList.add("exit");
          if (state.maze.player.x === x && state.maze.player.y === y) cell.textContent = "🚀";
          else if (state.maze.exit.x === x && state.maze.exit.y === y) cell.textContent = "⭐";
          cell.setAttribute("aria-hidden", "true");
          $("maze-board").append(cell);
        }));
        $("maze-feedback").textContent = state.mazeFeedbackKey ? text(state.mazeFeedbackKey) : "";
        $("maze-feedback").className = `hands-on-feedback${state.mazeFeedbackKey === "mazeBlocked" ? " miss" : ""}`;
        updateStarCount();
      }
      function moveMaze(direction) {
        if (state.game !== "maze" || state.finished || !state.maze) return;
        const moves = { up: [0, -1], down: [0, 1], left: [-1, 0], right: [1, 0] };
        const [dx, dy] = moves[direction];
        const x = state.maze.player.x + dx;
        const y = state.maze.player.y + dy;
        if (state.maze.grid[y][x] !== 0) {
          state.mazeFeedbackKey = "mazeBlocked";
          renderMazeGame();
          return;
        }
        state.maze.player = { x, y };
        state.mazeMoves++;
        state.mazeFeedbackKey = "";
        if (x === state.maze.exit.x && y === state.maze.exit.y) {
          state.score = 1;
          state.stars++;
          state.streak = 1;
          $("buddy").textContent = "🤩";
          $("streak-count").textContent = "1";
          playTone(660, .11);
          renderMazeGame();
          finishHandsOnMission();
          return;
        }
        renderMazeGame();
      }
      function startStoryMission() {
        state.finished = false;
        state.round = 0;
        state.score = 0;
        state.streak = 0;
        state.missionTotal = roundsPerMission;
        state.storySentences = [];
        state.order = [];
        setPlayArea("story");
        $("result-overlay").classList.remove("show");
        $("streak-count").textContent = "0";
        $("buddy").textContent = "📖";
        $("buddy-caption").textContent = text("buddyReady");
        renderStoryGame();
      }
      function renderStoryGame() {
        $("round-label").textContent = text("storyMission");
        $("progress-label").textContent = text("storyProgress", { score: state.score, total: state.missionTotal });
        $("progress-fill").style.width = `${state.score / state.missionTotal * 100}%`;
        $("story-title").textContent = text("storyTitle");
        $("story-instructions").textContent = text("storyInstructions");
        const playerKey = state.storySentences.length % 2 ? "storyBuddy" : "storyExplorer";
        $("story-turn").textContent = text("storyTurn", {
          current: state.storySentences.length + 1,
          total: state.missionTotal,
          player: text(playerKey)
        });
        $("story-lines").replaceChildren();
        state.storySentences.forEach((sentence) => {
          const line = document.createElement("li");
          line.textContent = sentence;
          $("story-lines").append(line);
        });
        const progress = document.querySelector('[role="progressbar"]');
        progress.setAttribute("aria-valuemax", String(state.missionTotal));
        progress.setAttribute("aria-valuenow", String(state.score));
        updateStarCount();
      }
      function addStorySentence(event) {
        event.preventDefault();
        const sentence = $("story-input").value.trim();
        if (!sentence) {
          $("story-turn").textContent = text("storyNeedSentence");
          $("story-input").focus();
          return;
        }
        state.storySentences.push(sentence);
        state.round = state.storySentences.length;
        state.score = state.storySentences.length;
        state.stars++;
        state.streak++;
        $("story-input").value = "";
        $("buddy-caption").textContent = text("buddyCorrect");
        $("streak-count").textContent = String(state.streak);
        renderStoryGame();
        if (state.score === state.missionTotal) finishHandsOnMission();
        else $("story-input").focus();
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
          const choiceIcon = state.game === "opposites" ? question.choiceIcons?.[index] : "";
          button.textContent = choiceIcon ? `${choiceIcon} ${choice}` : choice;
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
          $("result-message").textContent = text(state.shapeMode === "blocks" ? "shapeBlockResult" : "shapeResult", {
            total: state.missionTotal, stars
          });
        } else if (state.game === "memory") {
          $("result-message").textContent = text("memoryResult", { total: state.missionTotal, stars });
        } else if (state.game === "ispy") {
          $("result-message").textContent = text("iSpyResult", { total: state.missionTotal, stars });
        } else if (state.game === "maze") {
          $("result-message").textContent = text("mazeResult", { moves: state.mazeMoves });
        } else if (state.game === "story") {
          $("result-message").textContent = text("storyResult", { turns: state.storySentences.length });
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
            odd: "🦊", logic: "🧩", ispy: "🔎", maze: "🧭", story: "📖", opposites: "🔄"
          })[state.game];
          $("buddy-caption").textContent = text("buddyGameReady", { game: text(gameKeys[state.game]) });
          startSelectedMission();
          const missionHeading = state.game === "shapes" ? $("shape-title")
            : state.game === "memory" ? $("memory-title")
              : state.game === "ispy" ? $("ispy-title")
                : state.game === "maze" ? $("maze-title")
                  : state.game === "story" ? $("story-title") : $("question-text");
          missionHeading.focus({ preventScroll: true });
        });
      });
      $("next-button").addEventListener("click", nextQuestion);
      $("ispy-next").addEventListener("click", nextISpyTarget);
      document.querySelectorAll("[data-maze-move]").forEach((button) => {
        button.addEventListener("click", () => moveMaze(button.dataset.mazeMove));
      });
      $("story-form").addEventListener("submit", addStorySentence);
      $("restart-button").addEventListener("click", startSelectedMission);
      $("return-to-adventures").addEventListener("click", returnToAdventureSelection);
      $("result-selection-button").addEventListener("click", returnToAdventureSelection);
      $("block-reset").addEventListener("click", resetBlockArrangement);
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
        if (state.game === "maze") {
          const directions = {
            ArrowUp: "up", w: "up", ArrowDown: "down", s: "down",
            ArrowLeft: "left", a: "left", ArrowRight: "right", d: "right"
          };
          const direction = directions[event.key];
          if (direction) {
            event.preventDefault();
            moveMaze(direction);
          }
        }
        if (event.key === "Escape" && $("result-overlay").classList.contains("show")) $("restart-button").focus();
      });
      updatePageLanguage();
      showAdventureSelection();
    })();
