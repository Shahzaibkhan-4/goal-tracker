const checkBoxList = document.querySelectorAll('.custom-checkbox')
const addGoalBtn = document.getElementById("addGoalBtn");
const inputFields = document.querySelectorAll('.goal-input')
const errorLabel = document.querySelector('.error-label')
const progressLabel = document.querySelector('.progress-label')
const progressBar = document.querySelector('.progress-bar')
const progressValue = document.querySelector('.progress-value')
const goalsWrapper = document.getElementById("goalsWrapper");

let allGoals = JSON.parse(localStorage.getItem("allGoals")) || {};

const allQuotes = [
  'Raise the bar by completing your goals!',
  'Well begun is half done!',
  'Just a step away, keep going!',
  'Whoa! You just completed all the goals, time for chill :D',
]


let completedGoalsCount = Object.values(allGoals).filter(
  (goal) => goal.completed
).length

progressValue.style.width = `${(completedGoalsCount / inputFields.length) * 100}%`
progressValue.firstElementChild.innerText = `${completedGoalsCount}/${inputFields.length} completed`
progressLabel.innerText = allQuotes[completedGoalsCount]

checkBoxList.forEach((checkbox) => {
  checkbox.addEventListener('click', (e) => {
    const allGoalsAdded = [...inputFields].every(function (input) {
      return input.value
    })

    if (allGoalsAdded) {
      checkbox.parentElement.classList.toggle('completed')
      const inputId = checkbox.nextElementSibling.id
      allGoals[inputId].completed = !allGoals[inputId].completed
      completedGoalsCount = Object.values(allGoals).filter(
        (goal) => goal.completed
      ).length

      progressValue.style.width = `${(completedGoalsCount / inputFields.length) * 100}%`
      progressValue.firstElementChild.innerText = `${completedGoalsCount}/${inputFields.length} completed`
      progressLabel.innerText = allQuotes[completedGoalsCount]

      localStorage.setItem('allGoals', JSON.stringify(allGoals))
    } else {
      progressBar.classList.add('show-error')
    }
  })
})

function renderGoals() {
  goalsWrapper.innerHTML = "";

  Object.keys(allGoals).forEach((id) => {
    const goal = allGoals[id];

    const goalDiv = document.createElement("div");
    goalDiv.classList.add("goal-container");

    if (goal.completed) {
      goalDiv.classList.add("completed");
    }

    goalDiv.innerHTML = `
  <div class="custom-checkbox" data-id="${id}">
    <img class="check-icon" src="./images/check-icon.svg" />
  </div>

  <input 
    class="goal-input" 
    data-id="${id}" 
    value="${goal.name || ''}" 
    placeholder="Add new goal..."
  />

  <button class="delete-btn" data-id="${id}">×</button>
     `;

    goalsWrapper.appendChild(goalDiv);
  });
}

if (Object.keys(allGoals).length === 0) {
  allGoals["1"] = { name: "", completed: false };
  allGoals["2"] = { name: "", completed: false };
  allGoals["3"] = { name: "", completed: false };

  localStorage.setItem("allGoals", JSON.stringify(allGoals));
}
renderGoals();
updateProgress();

function updateProgress() {
  const goals = Object.values(allGoals).filter(g => g.name.trim() !== "");
  const total = goals.length;
  const completed = goals.filter(g => g.completed).length;

  const percentage = total === 0 ? 0 : (completed / total) * 100;

  progressValue.style.width = `${percentage}%`;
  progressValue.firstElementChild.innerText = `${completed}/${total} completed`;

  progressLabel.innerText = allQuotes[completed] || allQuotes[0];
}


document.addEventListener("click", (e) => {
  const checkbox = e.target.closest(".custom-checkbox");

  if (!checkbox) return;

  const id = checkbox.getAttribute("data-id");

  if (!allGoals[id]) return;

  allGoals[id].completed = !allGoals[id].completed;

  localStorage.setItem("allGoals", JSON.stringify(allGoals));

  renderGoals();
  updateProgress();
});


document.addEventListener("input", (e) => {
  const input = e.target.closest(".goal-input");
  if (!input) return;

  const id = input.getAttribute("data-id");
  if (!id) return;

  const value = input.value;

  if (!allGoals[id]) {
    allGoals[id] = {
      name: "",
      completed: false,
    };
  }

  allGoals[id].name = value;

  localStorage.setItem("allGoals", JSON.stringify(allGoals));
});

addGoalBtn.addEventListener("click", () => {
  const id = Date.now().toString();

  allGoals[id] = {
    name: "",
    completed: false,
  };

  localStorage.setItem("allGoals", JSON.stringify(allGoals));

  renderGoals();
  updateProgress();
});

document.addEventListener("click", (e) => {
  const deleteBtn = e.target.closest(".delete-btn");

  if (!deleteBtn) return;

  const id = deleteBtn.getAttribute("data-id");

  delete allGoals[id];

  localStorage.setItem("allGoals", JSON.stringify(allGoals));

  renderGoals();
  updateProgress();
});