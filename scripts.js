showDateElement = document.getElementById("current-date");
mainPage = document.getElementById("main-page");

const currentDate = new Date();
const localDate = currentDate.toLocaleDateString();

showDateElement.textContent = localDate;

const Habits = [
  {
    id: crypto.randomUUID(),
    title: "Workout",
    description: "Workout 2 to 3 times every week",
    checklist: [
      { id: 1, text: "Back workout", completed: false },
      { id: 1, text: "Chest and Arms workout", completed: false },
      { id: 1, text: "Legs workout", completed: false },
    ],
  },
];
