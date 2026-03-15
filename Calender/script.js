const days = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
const calendar = document.getElementById("calendar");

//load events from torage
let savedEvents = JSON.parse(localStorage.getItem("events")) || {};

//day columns
days.forEach(day => {
  const dayDiv = document.createElement("div");
  dayDiv.classList.add("day");
  dayDiv.id = day.toLowerCase();

  //day header
  const dayHeader = document.createElement("h3");
  dayHeader.textContent = day;
  dayDiv.appendChild(dayHeader);

  //control buttons 
  const controlsDiv = document.createElement("div");
  controlsDiv.classList.add("controls"); // sticky stylinG

  const deleteAllBtn = document.createElement("button");
  deleteAllBtn.textContent = "Delete All";
  deleteAllBtn.style.marginRight = "5px";
  deleteAllBtn.addEventListener("click", () => {
    const eventsContainer = dayDiv.querySelector(".events-container");
    eventsContainer.innerHTML = "";
    savedEvents[day] = [];
    localStorage.setItem("events", JSON.stringify(savedEvents));
  });

  controlsDiv.appendChild(deleteAllBtn);
  dayDiv.appendChild(controlsDiv);

  //scrollable
  const eventsContainer = document.createElement("div");
  eventsContainer.classList.add("events-container");
  dayDiv.appendChild(eventsContainer);

  calendar.appendChild(dayDiv);

  // Load saved events
  if (savedEvents[day]) {
    savedEvents[day].forEach(text => addEventToDay(eventsContainer, dayDiv.id, text));
  }
});

//function to add event 
function addEventToDay(eventsContainer, dayId, text) {
  const eventDiv = document.createElement("div");
  eventDiv.classList.add("event");

  const eventTextSpan = document.createElement("span");
  eventTextSpan.textContent = text;
  eventTextSpan.style.cursor = "text";

  //inline edit
  eventTextSpan.addEventListener("click", () => {
    const input = document.createElement("input");
    input.type = "text";
    input.value = eventTextSpan.textContent;
    eventDiv.replaceChild(input, eventTextSpan);
    input.focus();

    const save = () => {
      if (input.value.trim() === "") {
        eventDiv.remove();
        removeEventFromStorage(dayId, text);
      } else {
        updateEventInStorage(dayId, text, input.value.trim());
        eventTextSpan.textContent = input.value.trim();
        eventDiv.replaceChild(eventTextSpan, input);
      }
    };

    input.addEventListener("blur", save);
    input.addEventListener("keydown", e => { if (e.key === "Enter") save(); });
  });

  eventDiv.appendChild(eventTextSpan);
  eventsContainer.appendChild(eventDiv);
}

//single event button
document.getElementById("addEventBtn").addEventListener("click", () => {
  const day = document.getElementById("daySelect").value;
  const text = document.getElementById("eventText").value.trim();

  if (text === "") {
    alert("Please enter an event!");
    return;
  }

  const dayDiv = document.getElementById(day.toLowerCase());
  const eventsContainer = dayDiv.querySelector(".events-container");
  addEventToDay(eventsContainer, dayDiv.id, text);

  if (!savedEvents[day]) savedEvents[day] = [];
  savedEvents[day].push(text);
  localStorage.setItem("events", JSON.stringify(savedEvents));

  document.getElementById("eventText").value = "";
});

//storage 
function removeEventFromStorage(day, text) {
  if (!savedEvents[capitalize(day)]) return;
  savedEvents[capitalize(day)] = savedEvents[capitalize(day)].filter(e => e !== text);
  localStorage.setItem("events", JSON.stringify(savedEvents));
}

function updateEventInStorage(day, oldText, newText) {
  if (!savedEvents[capitalize(day)]) return;
  const index = savedEvents[capitalize(day)].indexOf(oldText);
  if (index > -1) savedEvents[capitalize(day)][index] = newText;
  localStorage.setItem("events", JSON.stringify(savedEvents));
}

function capitalize(str) {
  return str.charAt(0).toUpperCase() + str.slice(1);
}
