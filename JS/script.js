(function () {
const launchConfetti = () => {
  const layer = document.createElement("div");
  const colors = ["#6c3e2e", "#d18b52", "#315b3c", "#e7bb55", "#7894b5"];
  layer.className = "confetti-layer";
  layer.setAttribute("aria-hidden", "true");

  for (let index = 0; index < 36; index += 1) {
    const piece = document.createElement("span");
    piece.className = "confetti-piece";
    piece.style.left = `${Math.random() * 100}%`;
    piece.style.backgroundColor = colors[index % colors.length];
    piece.style.setProperty("--drift", `${Math.random() * 240 - 120}px`);
    piece.style.setProperty("--spin", `${360 + Math.random() * 720}deg`);
    piece.style.animationDelay = `${Math.random() * 250}ms`;
    piece.style.animationDuration = `${1800 + Math.random() * 1000}ms`;
    layer.appendChild(piece);
  }

  document.body.appendChild(layer);
  window.setTimeout(() => layer.remove(), 3200);
};

const questionPools = {
  home: [
    { id: "home-aperture", prompt: "Which setting is most directly used to control depth of field?", choices: ["Aperture", "White balance", "File format"], correct: 0 },
    { id: "home-iso", prompt: "What is a common tradeoff when raising ISO?", choices: ["More image noise", "A wider lens angle", "A slower autofocus motor"], correct: 0 },
    { id: "home-histogram", prompt: "What can the histogram help you check?", choices: ["Whether highlights or shadows are clipping", "Whether the horizon is straight", "Whether a lens is clean"], correct: 0 },
    { id: "home-priority-mode", prompt: "What does aperture priority let you choose directly?", choices: ["Depth of field", "The camera's file name", "The memory card format"], correct: 0 },
    { id: "home-exposure-triangle", prompt: "Which three controls make up the exposure triangle?", choices: ["Aperture, shutter speed, and ISO", "Focus, zoom, and crop", "Contrast, saturation, and sharpness"], correct: 0 },
    { id: "home-viewpoint", prompt: "Why make frames of a scene from different heights?", choices: ["To compare how viewpoint changes the composition", "To change the lens's maximum aperture", "To reduce the file size"], correct: 0 }
  ],
  page2: [
    { id: "camera-setup-card", prompt: "What should you do before formatting a memory card?", choices: ["Confirm important files are backed up", "Remove the battery while writing", "Assume formatting preserves every image"], correct: 0 },
    { id: "camera-setup-raw", prompt: "Which format generally preserves more flexibility for later editing?", choices: ["RAW", "A screen capture", "A contact sheet"], correct: 0 },
    { id: "camera-setup-date", prompt: "Why set the camera's date and time correctly?", choices: ["It helps images sort and carry accurate timestamps", "It improves lens sharpness", "It changes the exposure mode"], correct: 0 },
    { id: "camera-setup-lens", prompt: "What is a safe way to attach a lens?", choices: ["Switch the camera off, align mount marks, and turn until it locks", "Force it onto the mount at an angle", "Hold the glass while twisting the barrel"], correct: 0 },
    { id: "camera-setup-focus", prompt: "Which focus mode is often useful for a moving subject?", choices: ["Continuous autofocus", "Single autofocus locked before the subject moves", "Focus disabled"], correct: 0 },
    { id: "camera-setup-test", prompt: "What is a useful way to check settings before an important moment?", choices: ["Take a test photo and review it", "Change every setting without testing", "Turn off image review and guess"], correct: 0 },
    { id: "camera-setup-portrait", prompt: "Which exposure mode is a useful starting point when you want to control portrait depth of field?", choices: ["Aperture priority (A/Av)", "Shutter priority (S/Tv) only", "Bulb mode"], correct: 0 },
    { id: "camera-setup-action", prompt: "Which setup is a good starting point for freezing fast action?", choices: ["Shutter priority near 1/1000 sec, continuous AF, and burst drive", "A slow shutter, single AF, and single-frame drive", "Aperture priority at f/22 with focus disabled"], correct: 0 },
    { id: "camera-setup-landscape", prompt: "Which is a reasonable starting setup for a landscape in good light?", choices: ["Aperture priority near f/8 and low/base ISO", "Continuous autofocus and the fastest burst mode", "The widest aperture and maximum Auto ISO"], correct: 0 }
  ],
  page3: [
    { id: "page2-negative-space", prompt: "How can negative space help a composition?", choices: ["It gives the subject room and reduces competition", "It guarantees a brighter exposure", "It makes every background sharp"], correct: 0 },
    { id: "page2-backlight", prompt: "What can backlight do for a subject?", choices: ["Separate it from the background", "Remove all shadows", "Increase depth of field"], correct: 0 },
    { id: "page2-frontlight", prompt: "What is a common effect of front light?", choices: ["It reduces visible contrast", "It always creates a rim light", "It freezes motion"], correct: 0 },
    { id: "page2-move", prompt: "What should you try before buying a new lens to improve a frame?", choices: ["Change your position or height", "Increase image saturation", "Use a slower memory card"], correct: 0 },
    { id: "page2-shade", prompt: "Why is open shade a useful place to begin for portraits?", choices: ["It often provides soft, even light", "It removes the need to focus", "It makes the background disappear"], correct: 0 },
    { id: "page2-highlights", prompt: "In bright, contrasty natural light, which area is a useful exposure priority?", choices: ["The brightest important area", "An empty corner of the frame", "The darkest unimportant shadow"], correct: 0 }
  ],
  page4: [
    { id: "page3-landscape", prompt: "What can a foreground element add to a landscape?", choices: ["A sense of depth", "A faster shutter speed", "A different color profile"], correct: 0 },
    { id: "page3-autofocus", prompt: "Which autofocus approach is useful for a moving subject?", choices: ["Continuous autofocus", "Manual focus locked at infinity in every case", "Face detection turned off"], correct: 0 },
    { id: "page3-prefocus", prompt: "Why pre-focus where an action moment will happen?", choices: ["It helps you be ready when the subject arrives", "It guarantees the subject will stop moving", "It brightens the background"], correct: 0 },
    { id: "page3-lowlight-grain", prompt: "Why might a little grain be preferable to blur in a low-light photo?", choices: ["It can preserve a sharp, usable moment", "It automatically fixes missed focus", "It creates a faster shutter speed"], correct: 0 },
    { id: "page3-landscape-weather", prompt: "What can waiting for changing weather add to a landscape?", choices: ["Atmosphere and depth", "A different autofocus mode", "A wider aperture setting"], correct: 0 },
    { id: "page3-pan", prompt: "What can a deliberate pan communicate in an action photo?", choices: ["A sense of movement", "A perfectly still background", "A change in white balance"], correct: 0 }
  ],
  page5: [
    { id: "page4-compare", prompt: "How can you choose between similar frames?", choices: ["Compare them side by side and keep the strongest", "Edit all of them before looking", "Choose the largest file automatically"], correct: 0 },
    { id: "page4-local", prompt: "What is a good purpose for a local editing adjustment?", choices: ["Guide attention within the image", "Hide every texture", "Replace a backup"], correct: 0 },
    { id: "page4-export-destination", prompt: "Why make separate exports for web and print?", choices: ["Each destination may need different size and color settings", "It prevents you from keeping an original", "It makes every image brighter"], correct: 0 },
    { id: "page4-restore", prompt: "How can you check that a backup is useful?", choices: ["Try restoring a file", "Rename the backup folder", "Keep it on the same drive only"], correct: 0 },
    { id: "page4-naming", prompt: "What makes a photo archive easier to search?", choices: ["Consistent folder names and keywords", "Random names for each image", "Mixing all shoots into one folder"], correct: 0 },
    { id: "page4-local-timing", prompt: "When are local adjustments most useful?", choices: ["After basic corrections, to guide attention", "Before choosing any photos", "Only after deleting the original"], correct: 0 }
  ],
  page6: [
    { id: "page5-distance", prompt: "What can moving a flash closer to a subject change?", choices: ["Its intensity and apparent size", "The camera's autofocus mode", "The image's file format"], correct: 0 },
    { id: "page5-soft-light", prompt: "What generally makes a light source appear softer on a subject?", choices: ["A larger apparent light source", "A faster memory card", "A wider crop"], correct: 0 },
    { id: "page5-pan", prompt: "How can panning create intentional motion?", choices: ["Move with the subject during exposure", "Keep the camera fixed and shorten exposure", "Increase ISO until the background disappears"], correct: 0 },
    { id: "page5-water", prompt: "What does a slower shutter often do to flowing water?", choices: ["Make it appear smooth or blurred", "Freeze every droplet", "Change the lens's focal length"], correct: 0 },
    { id: "page5-revisit", prompt: "Why return to a project subject more than once?", choices: ["To notice changes in moments, light, and place", "To avoid reviewing earlier photos", "To make every image identical"], correct: 0 },
    { id: "page5-contact-sheet", prompt: "How can a contact sheet help a project?", choices: ["Reveal patterns and gaps across a set", "Correct white balance automatically", "Replace the original files"], correct: 0 }
  ],
  page7: [
    { id: "page6-contact-sheet", prompt: "What can a contact sheet help you see?", choices: ["Patterns and gaps across a group of images", "The camera's live exposure meter", "A backup drive's remaining space"], correct: 0 },
    { id: "page6-feedback", prompt: "What makes critique feedback more useful?", choices: ["Specific observations about attention and meaning", "A rating with no explanation", "Advice unrelated to the project"], correct: 0 },
    { id: "page6-critique", prompt: "Which critique question is likely to be most useful?", choices: ["What do you remember, and where does your attention drop?", "Did you like every picture?", "Can you guess the camera model?"], correct: 0 },
    { id: "page6-opening", prompt: "What should a portfolio's opening image do?", choices: ["Establish the work's point of view", "Show the oldest file", "Repeat the closing image exactly"], correct: 0 },
    { id: "page6-edit", prompt: "Why remove a technically good image from a portfolio?", choices: ["It may not support the direction of the work", "It has a descriptive file name", "It was photographed in daylight"], correct: 0 },
    { id: "page6-ending", prompt: "What should a portfolio's final image aim to do?", choices: ["Leave a clear impression that lingers", "Repeat the opening frame exactly", "Show the oldest file"], correct: 0 }
  ],
  final: [
    { id: "final-aperture", prompt: "Which setting most directly changes depth of field?", choices: ["Aperture", "Shutter speed", "White balance"], correct: 0 },
    { id: "final-negative-space", prompt: "What can negative space do in a frame?", choices: ["Give the subject room to stand out", "Add motion blur", "Change the image's color profile"], correct: 0 },
    { id: "final-portrait", prompt: "What is a strong starting point for a portrait?", choices: ["Focus on the eyes and simplify the background", "Use the busiest background available", "Ignore the direction of light"], correct: 0 },
    { id: "final-edit-order", prompt: "What should you do before applying a strong color style?", choices: ["Correct exposure and white balance", "Delete the original", "Add a watermark"], correct: 0 },
    { id: "final-flash", prompt: "What is a reliable way to learn off-camera flash?", choices: ["Start with one light and adjust one variable at a time", "Begin with several lights at full power", "Change all settings between each frame"], correct: 0 },
    { id: "final-series", prompt: "What helps a photo series feel connected?", choices: ["A guiding question and repeated visits to the subject", "A different subject in every frame", "A single preset applied at random"], correct: 0 },
    { id: "final-sequence", prompt: "What can make a portfolio sequence more memorable?", choices: ["A decisive opening and a lingering ending", "Putting images in alphabetical order", "Including every image from a shoot"], correct: 0 },
    { id: "final-review", prompt: "What is worth checking at full size before sharing an image?", choices: ["Focus, retouching, and distracting edges", "Only the file name", "The camera strap"], correct: 0 },
    { id: "final-histogram", prompt: "What can a histogram warn you about?", choices: ["Clipped highlights or shadows", "A weak portfolio sequence", "A missing lens cap"], correct: 0 },
    { id: "final-backlight", prompt: "What can backlight help create?", choices: ["Separation between subject and background", "A sharper memory card", "A slower aperture"], correct: 0 },
    { id: "final-autofocus", prompt: "What is continuous autofocus useful for?", choices: ["Tracking a subject that is moving", "Backing up finished files", "Choosing a color profile"], correct: 0 },
    { id: "final-backup", prompt: "What is a safer way to protect finished photographs?", choices: ["Keep separate backups in more than one location", "Store the only copy on the camera card", "Delete the originals after export"], correct: 0 },
    { id: "final-panning", prompt: "When panning with a moving subject, what can happen to the background?", choices: ["It can blur while the subject stays clearer", "It always becomes brighter", "It becomes the main point of focus automatically"], correct: 0 },
    { id: "final-critique", prompt: "What is a useful question to ask after sharing a photo series?", choices: ["What do you remember, and where does your attention drop?", "Can you guess the camera model?", "Did you like every image equally?"], correct: 0 },
    { id: "final-card", prompt: "What should you confirm before formatting a memory card?", choices: ["Important files are backed up", "The card is empty because formatting saves a copy", "The camera is in burst mode"], correct: 0 },
    { id: "final-raw", prompt: "Which file type generally preserves more flexibility for editing?", choices: ["RAW", "A screen capture", "A contact sheet"], correct: 0 },
    { id: "final-focus-mode", prompt: "Which autofocus approach is commonly useful for a moving subject?", choices: ["Continuous autofocus", "Focus disabled", "Single autofocus locked before movement"], correct: 0 },
    { id: "final-action-setup", prompt: "Which combination is a useful starting point for photographing fast action?", choices: ["Fast shutter, continuous autofocus, and burst drive", "Slow shutter, single autofocus, and no card", "Wide aperture, manual focus, and image review off"], correct: 0 }
  ]
};

const shuffle = items => {
  const shuffled = items.slice();
  for (let index = shuffled.length - 1; index > 0; index -= 1) {
    const swapIndex = Math.floor(Math.random() * (index + 1));
    [shuffled[index], shuffled[swapIndex]] = [shuffled[swapIndex], shuffled[index]];
  }
  return shuffled;
};

let storageWarningShown = false;
const getSessionStorage = () => {
  try {
    return window.sessionStorage;
  } catch (error) {
    if (error.name !== "SecurityError") throw error;
    if (!storageWarningShown) {
      console.warn("Quiz history will last only until this page is closed because session storage is unavailable.");
      storageWarningShown = true;
    }
    return null;
  }
};

document.querySelectorAll("[data-quiz]").forEach(quiz => {
  const questionElements = Array.from(quiz.querySelectorAll("[data-question]"));
  const feedback = quiz.querySelector("[data-feedback]");
  const progress = quiz.querySelector("[data-progress]");
  const result = quiz.querySelector("[data-result]");
  const next = quiz.querySelector("[data-next]");
  const game = quiz.querySelector(".quiz-game");
  const quizId = quiz.dataset.quiz;
  const pool = questionPools[quizId];
  const baseQuestions = questionElements.map((element, index) => {
    const prompt = element.querySelector("[data-prompt]").textContent.trim();
    const choices = Array.from(element.querySelectorAll("[data-choice]"));
    return {
      id: `${quizId}-base-${index}`,
      prompt,
      choices: choices.map(choice => {
        const text = choice.querySelector(".choice-text");
        return text ? text.textContent.trim() : choice.textContent.trim();
      }),
      correct: choices.findIndex(choice => choice.dataset.correct === "true")
    };
  });
  let current = 0;
  let score = 0;
  let finished = false;
  let questions = [];
  let usedQuestions = new Set();

  if (!quizId || !pool || baseQuestions.length === 0) {
    console.error("Quiz is missing an ID, question pool, or starting questions.");
    return;
  }

  const bank = [...baseQuestions, ...pool];
  if (bank.some(question => question.correct < 0 || question.correct >= question.choices.length)) {
    console.error(`Quiz "${quizId}" contains a question without a valid correct answer.`);
    return;
  }

  const storageKey = `photography-quiz-v2-${quizId}`;
  const storage = getSessionStorage();
  if (storage) {
    try {
      usedQuestions = new Set(JSON.parse(storage.getItem(storageKey) || "[]"));
    } catch (error) {
      if (error.name !== "SecurityError") throw error;
      console.warn(`Quiz "${quizId}" history could not be read; repeats may occur after reload.`);
      storageWarningShown = true;
    }
  }

  questionElements.forEach(element => element.remove());

  const makeQuestionElement = question => {
    const element = document.createElement("div");
    element.dataset.question = "";
    const prompt = document.createElement("p");
    prompt.className = "quiz-prompt";
    prompt.dataset.prompt = "";
    prompt.tabIndex = -1;
    prompt.textContent = question.prompt;

    const choicesContainer = document.createElement("div");
    choicesContainer.className = "quiz-choices";
    choicesContainer.setAttribute("role", "group");
    choicesContainer.setAttribute("aria-label", "Answer choices");
    const choices = shuffle(question.choices.map((text, index) => ({
      text,
      correct: index === question.correct
    })));
    choices.forEach(choice => {
      const button = document.createElement("button");
      button.className = "quiz-choice";
      button.type = "button";
      button.dataset.choice = "";
      button.dataset.correct = String(choice.correct);
      button.textContent = choice.text;
      choicesContainer.appendChild(button);
    });

    element.append(prompt, choicesContainer);
    return element;
  };

  const updateProgress = () => {
    progress.textContent = `Question ${current + 1} of ${questions.length}`;
  };

  const startNextRound = () => {
    questions.forEach(question => question.remove());
    const availableQuestions = shuffle(bank.filter(question => !usedQuestions.has(question.id)));
    if (availableQuestions.length === 0) {
      result.textContent = "You have answered every unique question in this quiz. No repeats are available during this tab session.";
      result.hidden = false;
      progress.hidden = true;
      next.hidden = true;
      return;
    }

    const round = availableQuestions.slice(0, Math.min(baseQuestions.length, availableQuestions.length));
    round.forEach(question => usedQuestions.add(question.id));
    if (storage) {
      try {
        storage.setItem(storageKey, JSON.stringify(Array.from(usedQuestions)));
      } catch (error) {
        if (error.name !== "SecurityError") throw error;
        if (!storageWarningShown) {
          console.warn(`Quiz "${quizId}" history will last only until this page is closed because session storage is unavailable.`);
          storageWarningShown = true;
        }
      }
    }

    questions = round.map(makeQuestionElement);
    questions.forEach((question, index) => {
      question.hidden = index !== 0;
      game.insertBefore(question, feedback);
    });
    current = 0;
    score = 0;
    finished = false;
    result.hidden = true;
    feedback.hidden = true;
    progress.hidden = false;
    next.textContent = "Next question";
    next.disabled = true;
    next.hidden = false;
    updateProgress();
  };

  quiz.addEventListener("click", event => {
    const choice = event.target.closest("[data-choice]");
    if (choice && quiz.contains(choice)) {
      const question = choice.closest("[data-question]");
      if (question.hasAttribute("data-answered")) return;

      question.setAttribute("data-answered", "");
      const choices = Array.from(question.querySelectorAll("[data-choice]"));
      const correctChoice = choices.find(item => item.dataset.correct === "true");
      const isCorrect = choice.dataset.correct === "true";
      if (isCorrect) score += 1;
      choices.forEach(item => {
        item.disabled = true;
        if (item === correctChoice) item.classList.add("is-correct");
      });
      if (!isCorrect) choice.classList.add("is-incorrect");
      feedback.textContent = isCorrect
        ? "Correct! Nice recall."
        : `Not quite. The answer is: ${correctChoice.textContent}`;
      feedback.hidden = false;
      next.disabled = false;
      next.focus();
      return;
    }

    if (event.target.closest("[data-next]") && !next.disabled) {
      if (finished) {
        startNextRound();
        return;
      }

      if (current < questions.length - 1) {
        questions[current].hidden = true;
        current += 1;
        questions[current].hidden = false;
        feedback.hidden = true;
        next.disabled = true;
        updateProgress();
        questions[current].querySelector("[data-prompt]").focus();
      } else {
        finished = true;
        questions.forEach(question => { question.hidden = true; });
        feedback.hidden = true;
        progress.hidden = true;
        result.textContent = `You scored ${score} out of ${questions.length}.`;
        result.hidden = false;
        next.textContent = "New questions";
        launchConfetti();
      }
    }
  });

  startNextRound();
});
})();

(function () {
const tutorials = {
  "home-overview": {
    title: "A simple camera-walk exercise",
    guidance: "Choose one subject and make three frames: one wide, one close, and one from a different height. Keep the subject clear and notice how each viewpoint changes the story.",
    practice: "Before each frame, choose whether depth or motion matters most, then set aperture or shutter speed to match."
  },
  foundations: {
    title: "Practice the exposure triangle",
    guidance: "Aperture changes depth of field, shutter speed changes how motion appears, and ISO affects sensitivity and image noise. Make one creative choice first, then adjust the other settings to get a usable exposure.",
    practice: "Photograph a moving subject twice: freeze it with a faster shutter, then show motion with a slower one."
  },
  "camera-setup-overview": {
    title: "Prepare your camera before a shoot",
    guidance: "Check power, card capacity, lens, file quality, focus, and exposure controls before you begin. A repeatable setup prevents avoidable interruptions and helps you catch mistakes with a test frame.",
    practice: "Before your next photo walk, check the battery, card, lens, focus mode, and a test image in the same order."
  },
  "power-and-lens": {
    title: "Check the camera body and lens",
    guidance: "Start with a charged battery and a compatible card with enough room. With the camera off, align the lens mount marks and turn until it locks. Keep the mount facing down while changing lenses, avoid touching the sensor, and check the front glass for dust.",
    practice: "Confirm the lens is locked, the strap is secure, and the battery and card are seated before you leave."
  },
  "file-setup": {
    title: "Choose your file and date settings",
    guidance: "In Image Quality, choose JPEG Large/Fine for ready-to-share files, RAW for editing, or RAW+JPEG for both. Full image size and sRGB are useful starting points for many photographers sharing online. Set date, time, and time zone. Formatting erases a card, so verify your backup first.",
    practice: "Check file quality, card space, and date/time, then verify the card is backed up before formatting."
  },
  "shooting-settings": {
    title: "Set a practical shooting baseline",
    guidance: "Start with Auto White Balance and Auto ISO. Try A/Av with Eye AF and a wide practical aperture for portraits; S/Tv near 1/1000 sec with AF-C/Servo and burst drive for fast action; or A/Av near f/8 and low/base ISO for a landscape. These are starting points—adjust for the actual light and subject.",
    practice: "Try one of these setups, take a test frame, zoom in to check focus, and adjust one control at a time."
  },
  "focus-modes": {
    title: "Choose focus behavior for your subject",
    guidance: "Use AF-S/One Shot for a still subject and AF-C/Servo to follow movement. A single focus point gives precise placement; eye detection or subject tracking can help when your camera supports it. For portraits, check that the nearer eye is sharp.",
    practice: "Focus on a stationary object, then track a person walking toward you. Compare the sharpest frame from each approach."
  },
  "test-review": {
    title: "Review and correct a test frame",
    guidance: "Zoom in during playback to check focus and motion blur. Use the histogram or highlight warning to spot clipped tones. Exposure compensation can brighten or darken a frame in A/Av, S/Tv, and P; a faster shutter helps freeze motion.",
    practice: "Take a test photo, name one thing to correct, change one setting, and shoot again."
  },
  composition: {
    title: "Build a cleaner composition",
    guidance: "Check the edges for distractions, then try a leading line, foreground detail, or negative space to guide attention. Small changes in position can simplify the frame without changing lenses.",
    practice: "Make three versions of one scene from different heights. Compare which one makes the subject easiest to notice."
  },
  editing: {
    title: "Use a repeatable editing order",
    guidance: "Cull first, then correct white balance and exposure. Refine the crop and local contrast after the image is balanced, and keep retouching restrained so the photograph still feels natural.",
    practice: "Compare your edit with the original before exporting. Keep separate copies for web and print."
  },
  "advanced-practice": {
    title: "Turn a technique into a short project",
    guidance: "Choose one visual idea, such as motion, low light, or a repeated shape. Make several frames exploring that idea instead of changing every technique at once.",
    practice: "Write a one-sentence question for your project, then review a contact sheet to see which frames answer it."
  },
  "final-touches": {
    title: "Prepare a finished photograph",
    guidance: "Review the image with fresh eyes. Check the edges, horizon, focus, and retouching at full size, then export a copy sized and profiled for its destination.",
    practice: "Keep an untouched master and verify that backups exist in more than one location."
  },
  "creative-practice": {
    title: "Try a light-and-shape photo walk",
    guidance: "Look for one repeated shape or patch of light, then build different compositions around it. Notice whether changing distance, angle, or foreground makes the subject clearer.",
    practice: "Choose your favorite frame and write down one decision that helped guide the viewer's eye."
  },
  "page3-overview": {
    title: "Combine framing and light",
    guidance: "Start by deciding what the subject is. Simplify the frame, then look for the direction and quality of light that best supports the subject.",
    practice: "Move a few steps around your subject and compare how the background and light change."
  },
  framing: {
    title: "Frame with intention",
    guidance: "Use leading lines, repetition, foreground, or negative space to direct attention. Check the corners and move your feet before reaching for another lens.",
    practice: "Make one frame from eye level and another from a lower or higher angle. Keep only the version with fewer distractions."
  },
  "natural-light": {
    title: "Read natural light",
    guidance: "Side light reveals texture, front light keeps contrast gentle, and backlight can separate a subject from the background. Open shade is a useful starting point for soft portraits.",
    practice: "Move your subject a few steps and watch how the light changes. Expose for the brightest important area."
  },
  "artificial-light": {
    title: "Build a simple artificial-light setup",
    guidance: "Begin with one light placed slightly to the side and above the subject. Change distance to affect softness and intensity, and adjust one variable at a time.",
    practice: "Take a frame with ambient light only, then add your key light and compare the direction of the shadows."
  },
  "page4-overview": {
    title: "Make a deliberate shooting plan",
    guidance: "For each scene, decide what matters most: a person, a place, action, or available light. Set up for that goal, then make small variations instead of changing everything at once.",
    practice: "After a short shoot, choose one frame that works and name the decision that made it successful."
  },
  "portraits-landscapes": {
    title: "Approach portraits and landscapes",
    guidance: "For portraits, prioritize the eyes and a simple background. For landscapes, add a foreground element and wait for light or weather to add depth.",
    practice: "Make one portrait with a clean background, or one landscape with a foreground, middle ground, and background."
  },
  "street-action": {
    title: "Anticipate street and action moments",
    guidance: "Choose the background or patch of light first. For action, pre-focus where the subject will arrive and decide whether you want crisp motion or a deliberate blur.",
    practice: "Wait for a subject to enter a frame you have already composed instead of chasing the action."
  },
  "low-light": {
    title: "Keep low-light shots intentional",
    guidance: "Stabilize the camera, then use the slowest shutter your subject can tolerate. Open the aperture and raise ISO only as needed; a little grain may be preferable to unintended blur.",
    practice: "Take a test frame, inspect it for motion blur, and adjust shutter speed before changing other settings."
  },
  "page5-overview": {
    title: "Follow a three-pass editing workflow",
    guidance: "First select the frames, then correct exposure and color, and finally organize and back up the results. Separating these stages makes decisions easier to review.",
    practice: "Finish one small set of images from selection through export, and note where your workflow can be simplified."
  },
  selection: {
    title: "Make a tighter selection",
    guidance: "Reject technical misses first. Flag frames with a clear gesture, feeling, or relationship, then compare similar frames side by side and keep the strongest one.",
    practice: "Do a quick first pass without retouching. Return later to make the final selection with fresh eyes."
  },
  "color-retouching": {
    title: "Correct before you stylize",
    guidance: "Start with white balance, exposure, and contrast. Use local adjustments to guide attention and remove distractions without erasing useful texture.",
    practice: "Make a neutral correction first, then create a second version with a subtle color treatment and compare them."
  },
  "file-management": {
    title: "Protect and find your files",
    guidance: "Use consistent folders and names, keep originals separate from exports, and add ratings or keywords that help you search later.",
    practice: "Back up the finished set to another location and check that at least one file can be restored."
  },
  "page6-overview": {
    title: "Use advanced tools to serve an idea",
    guidance: "Flash, long exposure, and project planning are most useful when they solve a visual problem. Start with one tool and one clear intention.",
    practice: "Choose a simple scene and make a short series that explores one technique consistently."
  },
  flash: {
    title: "Shape a scene with one flash",
    guidance: "Set the ambient exposure first, then add one off-camera light. Light direction changes the mood; distance and modifiers affect intensity and softness.",
    practice: "Move one light from near the camera to the side of your subject and compare the shadows."
  },
  "long-exposure": {
    title: "Control motion with a long exposure",
    guidance: "Use a tripod when you want a stable frame and moving elements to blur. For intentional camera motion, pan with the subject or move the camera during exposure.",
    practice: "Keep the composition fixed and try two shutter speeds. Compare how much movement each one records."
  },
  "project-planning": {
    title: "Give a photo project a guiding question",
    guidance: "Choose a subject you can revisit and write one sentence that explains what you want to explore. A small shot list helps you notice gaps without making the work rigid.",
    practice: "Plan three frames that answer different parts of your question, then revisit the subject in different light."
  },
  "page7-overview": {
    title: "Build a coherent body of work",
    guidance: "A visual voice grows through repeated choices. Review your strongest images together, identify patterns, and sequence them so each frame changes how the next is seen.",
    practice: "Ask a trusted viewer what they remember after seeing the sequence, then decide which feedback serves the work."
  },
  "visual-voice": {
    title: "Notice your visual voice",
    guidance: "Look for decisions you return to: distance, subject matter, light, color, and what you leave out. Patterns are easier to recognize when images are viewed together.",
    practice: "Arrange a small set of favorite frames and write down two choices that appear more than once."
  },
  "sequencing-critique": {
    title: "Sequence images and ask useful questions",
    guidance: "Try arranging a series by visual rhythm, emotional shift, or a simple narrative. Ask viewers what they remember and where their attention drops.",
    practice: "Change the order of three images. Notice whether the opening and closing frames make the story clearer."
  },
  portfolio: {
    title: "Edit a focused portfolio",
    guidance: "A portfolio should present a point of view, not act as a complete archive. Keep images that support the direction you want to pursue and give the sequence a decisive opening and lingering ending.",
    practice: "Remove one image that repeats a point already made by another, then review whether the portfolio feels clearer."
  },
  "page8-overview": {
    title: "Finish and share your work",
    guidance: "Give the edit a final review, prepare a copy for its destination, and keep the original safe. Use what you learn from sharing the work to plan your next project.",
    practice: "Before publishing, check the export on the device or medium where people will see it."
  },
  "final-review": {
    title: "Do a careful final review",
    guidance: "Step away from the edit and return with fresh eyes. Check the edges, horizon, focus, distractions, and consistency with nearby images.",
    practice: "Inspect one image at full size, then compare it side by side with the rest of the set."
  },
  sharing: {
    title: "Prepare an export for its destination",
    guidance: "Keep an untouched master and make separate copies for web and print. For screens, use sRGB unless the platform requests another profile; ask a print lab for its specifications.",
    practice: "Export a small test copy and review it on the target screen or as a test print before sharing the full set."
  },
  "keep-growing": {
    title: "Turn a finished project into the next lesson",
    guidance: "Write down what worked, what surprised you, and one skill to practice next. Save exports with the originals and keep backups in separate locations.",
    practice: "Share the project with a trusted peer and ask one specific question about the work."
  }
};

const dialog = document.createElement("dialog");
dialog.className = "tutorial-dialog";
dialog.setAttribute("aria-labelledby", "tutorial-dialog-title");

const heading = document.createElement("h2");
heading.className = "tutorial-dialog-title";
heading.id = "tutorial-dialog-title";
heading.tabIndex = -1;

const guidance = document.createElement("p");
guidance.className = "tutorial-dialog-guidance";
guidance.id = "tutorial-dialog-guidance";
dialog.setAttribute("aria-describedby", guidance.id);

const practice = document.createElement("div");
practice.className = "tutorial-dialog-practice";
const practiceHeading = document.createElement("h3");
practiceHeading.textContent = "Try this";
const practiceText = document.createElement("p");
practice.append(practiceHeading, practiceText);

const closeButton = document.createElement("button");
closeButton.className = "button";
closeButton.type = "button";
closeButton.textContent = "Close tutorial";

const content = document.createElement("div");
content.className = "tutorial-dialog-content";
content.append(heading, guidance, practice);

const actions = document.createElement("div");
actions.className = "tutorial-dialog-actions";
actions.append(closeButton);
dialog.append(content, actions);
document.body.append(dialog);

closeButton.addEventListener("click", () => dialog.close());
dialog.addEventListener("keydown", event => {
  if (event.key === "Escape") {
    event.preventDefault();
    dialog.close();
  }
});
dialog.addEventListener("click", event => {
  if (event.target === dialog) dialog.close();
});

document.querySelectorAll("[data-tutorial]").forEach(trigger => {
  const tutorial = tutorials[trigger.dataset.tutorial];
  if (!tutorial) {
    console.error(`No image tutorial found for "${trigger.dataset.tutorial}".`);
    return;
  }

  trigger.addEventListener("click", event => {
    event.preventDefault();
    heading.textContent = tutorial.title;
    guidance.textContent = tutorial.guidance;
    practiceText.textContent = tutorial.practice;
    dialog.showModal();
    heading.focus();
  });
});
})();

