(() => {
  const patternPairs = [
    ["🔴", "🔵"], ["⭐", "🌙"], ["🍎", "🍌"], ["🐱", "🐶"],
    ["🔺", "🟦"], ["☀️", "☁️"], ["🚀", "🪐"], ["🐟", "🐢"]
  ];
  const patternRules = [
    { cycle: [0, 1], shown: 4 },
    { cycle: [0, 0, 1], shown: 5 },
    { cycle: [0, 1, 1], shown: 5 },
    { cycle: [0, 1, 0, 0], shown: 6 },
    { cycle: [1, 0, 0], shown: 5 }
  ];
  const categoryOrder = ["space", "animals", "food", "things"];

  function format(template, values) {
    return template.replace(/\{(\w+)\}/g, (_, key) => values[key] ?? "");
  }

  function withAnswer(answer, distractors, seed) {
    const options = [answer, ...distractors.filter((item) => item !== answer)].slice(0, 4);
    const offset = seed % options.length;
    const choices = options.slice(offset).concat(options.slice(0, offset));
    return { choices, answer: (options.length - offset) % options.length };
  }

  function numberDistractors(answer, seed) {
    const values = [];
    for (const offset of [1, -1, 2, -2, 3, -3, 4, -4, 5, -5]) {
      const candidate = answer + offset;
      if (candidate >= 0 && !values.includes(candidate) && candidate !== answer) values.push(candidate);
      if (values.length === 3) break;
    }
    return withAnswer(answer, values, seed);
  }

  function makeQuestion(id, emoji, prompt, hint, choices, answer) {
    return { id, emoji, prompt, hint, choices, answer };
  }

  function makeMathQuestions(copy) {
    const result = [];
    for (let index = 0; index < 10; index++) {
      const a = index + 2;
      const b = index % 5 + 1;
      const answer = a + b;
      const options = numberDistractors(answer, index);
      result.push(makeQuestion(`math-add-${index}`, ["🍎", "⭐", "🚀", "🐸"][index % 4],
        format(copy.mathAdd, { a, b }), copy.mathAddHint, options.choices, options.answer));
    }
    for (let index = 0; index < 10; index++) {
      const a = index + 10;
      const b = index % 6 + 1;
      const answer = a - b;
      const options = numberDistractors(answer, index + 1);
      result.push(makeQuestion(`math-subtract-${index}`, ["🍪", "🐟", "🎈", "🌙"][index % 4],
        format(copy.mathSubtract, { a, b }), copy.mathSubtractHint, options.choices, options.answer));
    }
    for (let index = 0; index < 10; index++) {
      const number = index * 2 + 4;
      const answer = number + 1;
      const options = numberDistractors(answer, index + 2);
      result.push(makeQuestion(`math-next-${index}`, "🔢",
        format(copy.mathNext, { number }), copy.mathNextHint, options.choices, options.answer));
    }
    for (let index = 0; index < 10; index++) {
      const values = [index + 4, index + 7, index + 2, index + 5];
      const answer = values.indexOf(Math.max(...values));
      const options = withAnswer(values[answer], values.filter((_, choice) => choice !== answer), index + 3);
      result.push(makeQuestion(`math-biggest-${index}`, "🔍",
        format(copy.mathBiggest, { numbers: values.join(", ") }),
        copy.mathBiggestHint, options.choices, options.answer));
    }
    return result;
  }

  function makePatternQuestions(copy) {
    const result = [];
    patternPairs.forEach(([first, second], pairIndex) => {
      patternRules.forEach((rule, ruleIndex) => {
        const sequence = Array.from({ length: rule.shown }, (_, index) =>
          [first, second][rule.cycle[index % rule.cycle.length]]);
        const next = [first, second][rule.cycle[rule.shown % rule.cycle.length]];
        const options = withAnswer(next, patternPairs.flat().filter((item) => item !== first && item !== second), pairIndex + ruleIndex);
        result.push(makeQuestion(`pattern-${pairIndex}-${ruleIndex}`, `${sequence.join(" ")} …`,
          copy.patternPrompt, copy.patternHint, options.choices, options.answer));
      });
    });
    return result;
  }

  function makeWordQuestions(items, alphabet, copy) {
    return items.map((item, index) => {
      const letters = Array.from(item.name.toLocaleUpperCase());
      const initial = letters[0];
      const wrong = [4, 9, 14].map((offset) => alphabet[(alphabet.indexOf(initial) + offset) % alphabet.length]);
      const options = withAnswer(initial, wrong, index);
      return makeQuestion(`word-start-${item.id}`, item.emoji,
        format(copy.wordStart, { word: item.name }), copy.wordStartHint, options.choices, options.answer);
    });
  }

  function makeNatureQuestions(items, copy, translations) {
    const labels = categoryOrder.map((category) => translations[`group${category[0].toUpperCase()}${category.slice(1)}`]);
    return items.map((item, index) => {
      const answer = categoryOrder.indexOf(item.category);
      const options = withAnswer(labels[answer], labels.filter((_, choice) => choice !== answer), index);
      return makeQuestion(`nature-${item.id}`, item.emoji,
        index % 2 ? copy.naturePromptAlt : copy.naturePrompt,
        copy.natureHint, options.choices, options.answer);
    });
  }

  function makeOddQuestions(items, copy) {
    const groups = Object.fromEntries(categoryOrder.map((category) => [
      category, items.filter((item) => item.category === category)
    ]));
    return categoryOrder.flatMap((category, categoryIndex) => {
      const group = groups[category];
      const oddGroup = groups[categoryOrder[(categoryIndex + 1) % categoryOrder.length]];
      return group.map((_, index) => {
        const set = [group[index], group[(index + 1) % group.length], group[(index + 2) % group.length], oddGroup[index]];
        const options = withAnswer(set[3].name, set.slice(0, 3).map((item) => item.name), categoryIndex + index);
        return makeQuestion(`odd-${category}-${index}`, set.map((item) => item.emoji).join(" "),
          copy.oddPrompt, copy.oddHint, options.choices, options.answer);
      });
    });
  }

  function makeRiddleQuestions(items, copy) {
    const result = [];
    for (let index = 0; index < 10; index++) {
      const a = index + 2;
      const b = index % 5 + 1;
      const answer = a + b;
      const options = numberDistractors(answer, index);
      result.push(makeQuestion(`riddle-add-${index}`, items[index].emoji,
        format(copy.riddleAdd, { a, b }), copy.riddleAddHint, options.choices, options.answer));
    }
    for (let index = 0; index < 10; index++) {
      const a = index + 10;
      const b = index % 5 + 1;
      const answer = a - b;
      const options = numberDistractors(answer, index + 1);
      result.push(makeQuestion(`riddle-subtract-${index}`, items[index + 10].emoji,
        format(copy.riddleSubtract, { a, b }), copy.riddleSubtractHint, options.choices, options.answer));
    }
    for (let index = 0; index < 10; index++) {
      const groups = index % 4 + 2;
      const each = Math.floor(index / 4) + 2;
      const answer = groups * each;
      const options = numberDistractors(answer, index + 2);
      result.push(makeQuestion(`riddle-groups-${index}`, items[index + 20].emoji,
        format(copy.riddleGroups, { groups, each }), copy.riddleGroupsHint, options.choices, options.answer));
    }
    for (let index = 0; index < 10; index++) {
      const start = index + 1;
      const step = index % 3 + 2;
      const answer = start + step * 3;
      const options = numberDistractors(answer, index + 3);
      result.push(makeQuestion(`riddle-sequence-${index}`, items[index + 30].emoji,
        format(copy.riddleSequence, { first: start, second: start + step, third: start + step * 2 }),
        copy.riddleSequenceHint, options.choices, options.answer));
    }
    return result;
  }

  function makeWordplayQuestions(items, alphabet, copy) {
    return items.map((item, index) => {
      const letters = Array.from(item.name.toLocaleUpperCase());
      const missingIndex = Math.max(0, Math.floor((letters.length - 1) / 2));
      const missing = letters[missingIndex];
      const word = [...letters.slice(0, missingIndex), "□", ...letters.slice(missingIndex + 1)].join("");
      const wrong = [3, 8, 13].map((offset) => alphabet[(alphabet.indexOf(missing) + offset) % alphabet.length]);
      const options = withAnswer(missing, wrong, index + 1);
      return makeQuestion(`wordplay-${item.id}`, item.emoji,
        format(copy.wordMissing, { word }), copy.wordMissingHint, options.choices, options.answer);
    });
  }

  function makeLogicQuestions(items, copy) {
    const groups = Object.fromEntries(categoryOrder.map((category) => [
      category, items.filter((item) => item.category === category)
    ]));
    return categoryOrder.flatMap((category, categoryIndex) => {
      const group = groups[category];
      return group.map((_, index) => {
        const first = group[index];
        const second = group[(index + 1) % group.length];
        const answer = group[(index + 2) % group.length];
        const distractors = categoryOrder
          .filter((other) => other !== category)
          .map((other, offset) => groups[other][(index + categoryIndex + offset) % groups[other].length].name);
        const options = withAnswer(answer.name, distractors, categoryIndex + index);
        return makeQuestion(`logic-${category}-${index}`, `${first.emoji} ${second.emoji} ❓`,
          copy.logicPrompt, copy.logicHint, options.choices, options.answer);
      });
    });
  }

  function makeOppositeQuestions(pairs, copy, translations) {
    const words = pairs.flatMap(([, first, second]) => [first, second]);
    const wordIcons = new Map(pairs.flatMap(([emoji, first, second, firstEmoji = emoji, secondEmoji = emoji]) => [
      [first, firstEmoji], [second, secondEmoji]
    ]));
    const speakers = [translations.speakerRobot, translations.speakerAlien];
    return pairs.flatMap(([emoji, first, second], pairIndex) =>
      [first, second].flatMap((word, directionIndex) => {
        const answer = word === first ? second : first;
        return speakers.map((speaker, speakerIndex) => {
          const seed = pairIndex * 4 + directionIndex * 2 + speakerIndex;
          const distractors = [];
          for (let offset = 0; offset < words.length && distractors.length < 3; offset++) {
            const candidate = words[(seed + offset) % words.length];
            if (candidate !== word && candidate !== answer && !distractors.includes(candidate)) distractors.push(candidate);
          }
          const options = withAnswer(answer, distractors, seed);
          const question = makeQuestion(`opposite-${pairIndex}-${directionIndex}-${speakerIndex}`, emoji,
            format(copy.oppositePrompt, { speaker, word }), copy.oppositeHint,
            options.choices, options.answer);
          question.choiceIcons = options.choices.map((choice) => wordIcons.get(choice));
          return question;
        });
      })
    );
  }

  function makeShapes(translations) {
    const types = [
      { id: "circle", nameKey: "shapeCircle", type: "circle" },
      { id: "triangle", nameKey: "shapeTriangle", type: "polygon", points: "50,7 94,91 6,91" },
      { id: "square", nameKey: "shapeSquare", type: "polygon", points: "12,12 88,12 88,88 12,88" },
      { id: "rectangle", nameKey: "shapeRectangle", type: "polygon", points: "5,25 95,25 95,75 5,75" },
      { id: "diamond", nameKey: "shapeDiamond", type: "polygon", points: "50,4 96,50 50,96 4,50" },
      { id: "pentagon", nameKey: "shapePentagon", type: "polygon", points: "50,4 97,39 79,94 21,94 3,39" },
      { id: "hexagon", nameKey: "shapeHexagon", type: "polygon", points: "25,5 75,5 97,50 75,95 25,95 3,50" },
      { id: "star", nameKey: "shapeStar", type: "polygon", points: "50,5 61,37 95,37 68,57 78,91 50,71 22,91 32,57 5,37 39,37" }
    ];
    const colors = [
      { id: "coral", nameKey: "shapeColorCoral", color: "#ff8175" },
      { id: "blue", nameKey: "shapeColorBlue", color: "#63bdec" },
      { id: "yellow", nameKey: "shapeColorYellow", color: "#ffd05a" },
      { id: "green", nameKey: "shapeColorGreen", color: "#59d99b" },
      { id: "purple", nameKey: "shapeColorPurple", color: "#b18aff" }
    ];
    return types.flatMap((shape) => colors.map((color) => ({
      ...shape,
      id: `${shape.id}-${color.id}`,
      color: color.color,
      colorNameKey: color.nameKey
    })));
  }

  window.QUIZORAMA_BUILD_POOLS = (locale) => {
    const { questions: baseQuestions, items, alphabet, pools, translations } = locale;
    if (!Array.isArray(items) || items.length !== 40) throw new Error("Each locale must define exactly 40 memory items.");
    if (typeof alphabet !== "string" || alphabet.length < 20) throw new Error("Each locale must define an alphabet for word puzzles.");
    for (const category of categoryOrder) {
      if (items.filter((item) => item.category === category).length !== 10) {
        throw new Error(`Each locale must define 10 ${category} items.`);
      }
    }
    const generated = {
      math: [...makeMathQuestions(pools), ...makeRiddleQuestions(items, pools)],
      words: [...makeWordQuestions(items, alphabet, pools), ...makeWordplayQuestions(items, alphabet, pools)],
      patterns: makePatternQuestions(pools),
      nature: makeNatureQuestions(items, pools, translations),
      odd: makeOddQuestions(items, pools),
      logic: makeLogicQuestions(items, pools),
      opposites: makeOppositeQuestions(locale.oppositePairs, pools, translations)
    };
    const questions = Object.fromEntries(Object.entries(generated).map(([game, pool]) => [
      game,
      [...(baseQuestions[game] ?? []), ...pool].map((question, index) => ({
        ...question,
        id: question.id ?? `${game}-base-${index}`
      }))
    ]));
    return { questions, shapeDefinitions: makeShapes(translations), memoryDefinitions: items };
  };
})();
