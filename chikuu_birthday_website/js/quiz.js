window.initializeQuizPage = () => {
  const optionsContainer = document.getElementById("answerOptions");
  if (!optionsContainer) return;
  optionsContainer.replaceChildren();

  const questions = [
    {
      title: "Question 1 – The beginning 🥰",
      prompt: "Who is the most special person in this birthday surprise?",
      options: [
        "My best friend ❤️",
        "My favourite headache 😂",
        "My second home 🏡",
        "All of the above 💗"
      ],
      feeling: "beginning",
      sticker: "🥰",
      correctAnswers: ["D"]
    },
    {
      title: "Question 2 – Our friendship 🧿",
      prompt: "What makes our friendship so special?",
      options: [
        "Sharing happiness 😊",
        "Supporting each other during difficult times 🫂",
        "Understanding each other without words ❤️",
        "All of the above 🥹"
      ],
      feeling: "friendship",
      sticker: "🫂",
      correctAnswers: ["D"]
    },
    {
      title: "Question 3 – A little secret 🤭",
      prompt: "What do I wish for you every single day?",
      options: [
        "A peaceful life 🌸",
        "Endless happiness 💕",
        "Success in everything ✨",
        "All of the above ❤️"
      ],
      feeling: "secret",
      sticker: "🤫",
      correctAnswers: ["D"]
    },
    {
      title: "Question 4 – Emotional moment 🥺",
      prompt: "What are you to me?",
      options: [
        "Just a friend",
        "A partner in crime 😂",
        "My second home 🏡",
        "Someone I never want to lose 🧿"
      ],
      feeling: "emotional",
      sticker: "🥺",
      correctAnswers: ["C", "D"]
    },
    {
      title: "Question 5 – Promise forever 🤝",
      prompt: "What is the one thing I never want to happen?",
      options: [
        "Losing our beautiful friendship 💔",
        "Forgetting our memories",
        "Stopping our conversations",
        "All of the above 🥺"
      ],
      feeling: "promise",
      sticker: "🤝",
      correctAnswers: ["D"]
    },
    {
      title: "Question 6 – The special number 🎂",
      prompt: "What are we celebrating today?",
      options: [
        "Your 18th birthday",
        "Your 19th birthday",
        "Your 20th birthday",
        "Your 21st birthday"
      ],
      feeling: "birthday",
      sticker: "🎂",
      correctAnswers: ["C"]
    },
    {
      title: "Question 7 – The final challenge 🎁",
      prompt: "Are you ready to discover what your favourite friend has prepared for you?",
      options: [
        "Yes! Show me now 😍",
        "I'm super excited! 🥳",
        "I can't wait anymore! ❤️",
        "Open my surprise! 🎀"
      ],
      feeling: "surprise",
      sticker: "🎁",
      correctAnswers: ["A", "B", "C", "D"]
    }
  ];

  const questionNumber = Number(document.body.dataset.quizQuestion);
  const question = questions[questionNumber - 1];
  if (!question) throw new Error("The quiz page has an invalid question number.");

  const title = document.getElementById("questionTitle");
  const prompt = document.getElementById("questionPrompt");
  const card = document.querySelector(".quiz-card");
  const options = document.getElementById("answerOptions");
  const feedback = document.getElementById("quizFeedback");
  const nextLink = document.getElementById("nextQuestion");
  if (!title || !prompt || !card || !options || !feedback || !nextLink) {
    throw new Error("The quiz page is missing required content.");
  }

  title.textContent = question.title;
  prompt.textContent = question.prompt;
  card.dataset.feeling = question.feeling;

  const sticker = document.createElement("span");
  sticker.className = "question-sticker";
  sticker.textContent = question.sticker;
  sticker.setAttribute("aria-hidden", "true");
  card.insertBefore(sticker, prompt);

  let answeredCorrectly = false;
  question.options.forEach((text, index) => {
    const letter = String.fromCharCode(65 + index);
    const button = document.createElement("button");
    button.className = "quiz-option";
    button.type = "button";
    button.textContent = `${letter}. ${text}`;
    button.addEventListener("click", () => {
      if (answeredCorrectly) return;

      const isCorrect = question.correctAnswers.includes(letter);
      feedback.classList.remove("is-correct", "is-wrong");
      feedback.textContent = isCorrect ? "💖" : "😭";
      void feedback.offsetWidth;
      feedback.classList.add(isCorrect ? "is-correct" : "is-wrong");

      if (isCorrect) {
        answeredCorrectly = true;
        options.querySelectorAll("button").forEach((option) => {
          option.disabled = true;
        });
        nextLink.removeAttribute("aria-disabled");
      }
    });
    options.appendChild(button);
  });
};

if (document.body.hasAttribute("data-quiz-question")) {
  window.initializeQuizPage();
}
