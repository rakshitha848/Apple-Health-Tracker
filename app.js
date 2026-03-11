let appleCount = 0;
const caloriePerApple = 95;
const goal = 5;

const today = new Date().toISOString().split("T")[0];
document.getElementById("todayDate").innerText =
    "Today: " + new Date().toDateString();

loadToday();
showWeekly();

function addApple() {
    appleCount++;
    updateUI();
}

function updateUI() {
    document.getElementById("count").innerText =
        appleCount + " Apples";

    document.getElementById("calories").innerText =
        (appleCount * caloriePerApple) + " Calories";

    let progress = (appleCount / goal) * 100;
    if (progress > 100) progress = 100;

    document.getElementById("progressBar").style.width =
        progress + "%";
}

function saveToday() {
    localStorage.setItem(today, appleCount);
    alert("Saved today's progress!");
    showWeekly();
}

function loadToday() {
    appleCount = parseInt(localStorage.getItem(today)) || 0;
    updateUI();

    if (appleCount === 0) {
        setTimeout(() => {
            alert("⚠ You haven't eaten any apples today!");
        }, 1000);
    }
}

function showWeekly() {
    const weeklyDiv = document.getElementById("weeklyData");
    weeklyDiv.innerHTML = "";

    for (let i = 0; i < 7; i++) {
        let date = new Date();
        date.setDate(date.getDate() - i);
        let key = date.toISOString().split("T")[0];

        let value = localStorage.getItem(key) || 0;

        let div = document.createElement("div");
        div.classList.add("day");
        div.innerText = key + " → " + value + " Apples";

        weeklyDiv.appendChild(div);
    }
}

function resetWeek() {
    for (let i = 0; i < 7; i++) {
        let date = new Date();
        date.setDate(date.getDate() - i);
        let key = date.toISOString().split("T")[0];
        localStorage.removeItem(key);
    }
  };