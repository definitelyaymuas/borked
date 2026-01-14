const button = document.getElementById("runaway");
let runsLeft = Math.floor(Math.random() * 5) + 4;
  
button.addEventListener("mouseover", () => {
  if (runsLeft <= 0) {
    button.textContent = "Whatever. Click me.";
    return;
  }

  runsLeft--;

  const x = Math.random() * (window.innerWidth - button.offsetWidth);
  const y = Math.random() * (window.innerHeight - button.offsetHeight);
    
  button.style.position = "absolute";
  button.style.left = x + "px";
  button.style.top = y + "px";
  const messages = ["Nope.", "Try again!", "Missed me.", "Hah, too slow.", "LMAO"];
  button.textContent = messages[Math.floor(Math.random() * messages.length)];

});

const spinner = document.getElementById("spinner");

button.addEventListener("click", () => {
    spinner.classList.remove("hidden");
    const fakeTime = Math.random() * 4000 + 1000;

    setTimeout(() => {
        if (Math.random() < 0.5) {
            spinner.textContent = "______";
         } else {
           spinner.classList.add("hidden");
           alert("Loaded! (Absolutely nothing happened.)")
// idea! havethem have a heart to heart convo, pop the q after recording the amount of time theyve talked to user
// ask for input regularly, and then at the end be like yo nothing happened i was just messin w ya
        }
    }, fakeTime);
});
// Form resets when submitted
const form = document.querySelector("form");
form.addEventListener("submit", (e) => {
  e.preventDefault();
  alert("Oops! Try again.");
  form.reset();
});
