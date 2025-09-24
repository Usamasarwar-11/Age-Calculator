document.getElementById("ageForm").addEventListener("submit", function (e) {
  e.preventDefault(); // form refresh ko roke

  // DOM se input values lena
  let day = parseInt(document.getElementById("day").value);
  let month = parseInt(document.getElementById("month").value);
  let year = parseInt(document.getElementById("year").value);
  let result = document.getElementById("result");

  // Input Validation
  if (!day || !month || !year) {
    result.textContent = "❌ Please enter a valid date.";
    return;
  }

  let birthDate = new Date(year, month - 1, day); // JS months 0-based hote hain
  let today = new Date();

  if (birthDate > today) {
    result.textContent = "❌ Birth date cannot be in the future!";
    return;
  }

  // Age calculation
  let ageYears = today.getFullYear() - birthDate.getFullYear();
  let ageMonths = today.getMonth() - birthDate.getMonth();
  let ageDays = today.getDate() - birthDate.getDate();

  // Adjust months & days
  if (ageDays < 0) {
    ageMonths--;
    let prevMonth = new Date(today.getFullYear(), today.getMonth(), 0).getDate();
    ageDays += prevMonth;
  }

  if (ageMonths < 0) {
    ageYears--;
    ageMonths += 12;
  }

  // Output
  result.textContent = `✅ Your Age: ${ageYears} years, ${ageMonths} months, ${ageDays} days`;
   document.getElementById("day").value = "";
    document.getElementById("month").value = "";
    document.getElementById("year").value = "";
    
});

function updateWatch() {
  let now = new Date();

  let h = now.getHours();
  let m = now.getMinutes();
  if (h < 10) h = "0" + h;
  if (m < 10) m = "0" + m;

  document.querySelector(".time").textContent = h + " " + m;

  let options = { weekday: "short", month: "short", day: "numeric" };
  document.querySelector(".date").textContent = now.toLocaleDateString("en-US", options);
}

setInterval(updateWatch, 1000);
updateWatch();

const lightBtn = document.getElementById("light-mood");
const darkBtn = document.getElementById("dark-mood");

const weather = document.querySelector(".weather");
const watch = document.querySelector(".watch");


lightBtn.addEventListener("click", () => {
  document.body.style.backgroundColor = "white";
  document.body.style.transition = "2s";
  weather.style.color = "black";
  watch.style.color = "black";

});


darkBtn.addEventListener("click", () => {
  document.body.style.backgroundColor = "#1f1f1f";
  weather.style.color = "white";
  watch.style.color = "white";
});
