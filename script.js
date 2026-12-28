// Sample train information for the RailConnect college project.
// This is demonstration data only, not live Indian Railways information.
const trains = [
  {name:"Chennai Express",number:"12601",from:"Chennai",to:"Coimbatore",depart:"06:10",arrive:"13:05",duration:"6h 55m",type:"Express",fare:"₹ 285"},
  {name:"Kovai Superfast",number:"12675",from:"Chennai",to:"Coimbatore",depart:"07:15",arrive:"14:00",duration:"6h 45m",type:"Superfast",fare:"₹ 320"},
  {name:"Intercity Express",number:"12679",from:"Coimbatore",to:"Chennai",depart:"06:20",arrive:"13:25",duration:"7h 05m",type:"Express",fare:"₹ 295"},
  {name:"Pandian Express",number:"12637",from:"Chennai",to:"Madurai",depart:"21:40",arrive:"07:15",duration:"9h 35m",type:"Superfast",fare:"₹ 410"},
  {name:"Vaigai Express",number:"12635",from:"Chennai",to:"Madurai",depart:"13:50",arrive:"22:15",duration:"8h 25m",type:"Superfast",fare:"₹ 390"},
  {name:"Bengaluru Mail",number:"12657",from:"Chennai",to:"Bengaluru",depart:"22:50",arrive:"05:10",duration:"6h 20m",type:"Mail/Express",fare:"₹ 350"},
  {name:"Shatabdi Express",number:"12007",from:"Chennai",to:"Bengaluru",depart:"06:00",arrive:"10:50",duration:"4h 50m",type:"Shatabdi",fare:"₹ 650"},
  {name:"Yercaud Express",number:"22649",from:"Chennai",to:"Salem",depart:"22:40",arrive:"05:25",duration:"6h 45m",type:"Express",fare:"₹ 275"},
  {name:"Cheran Express",number:"12673",from:"Coimbatore",to:"Chennai",depart:"22:50",arrive:"06:50",duration:"8h 00m",type:"Superfast",fare:"₹ 330"},
  {name:"Bengaluru Express",number:"12608",from:"Bengaluru",to:"Chennai",depart:"22:30",arrive:"04:45",duration:"6h 15m",type:"Express",fare:"₹ 340"},
  {name:"Rockfort Express",number:"12653",from:"Chennai",to:"Tiruchirappalli",depart:"23:30",arrive:"06:20",duration:"6h 50m",type:"Express",fare:"₹ 300"},
  {name:"Mumbai Mail",number:"11027",from:"Mumbai",to:"Chennai",depart:"23:45",arrive:"04:20",duration:"28h 35m",type:"Mail/Express",fare:"₹ 580"}
];

const form = document.getElementById("searchForm");
const fromSelect = document.getElementById("from");
const toSelect = document.getElementById("to");
const dateInput = document.getElementById("journeyDate");
const trainList = document.getElementById("trainList");
const emptyState = document.getElementById("emptyState");
const resultsTitle = document.getElementById("resultsTitle");
const resultCount = document.getElementById("resultCount");

// Set the minimum selectable date to today.
const today = new Date();
const localDate = new Date(today.getTime() - today.getTimezoneOffset() * 60000)
  .toISOString().split("T")[0];
dateInput.min = localDate;
dateInput.value = localDate;

function renderTrains(list) {
  trainList.innerHTML = "";
  resultCount.textContent = `${list.length} sample train${list.length === 1 ? "" : "s"}`;
  emptyState.classList.toggle("hidden", list.length !== 0);

  list.forEach(train => {
    const card = document.createElement("article");
    card.className = "train-card";
    card.innerHTML = `
      <div class="train-top">
        <div><div class="train-name">${train.name}</div><div class="train-number">Train No. ${train.number}</div></div>
        <span class="train-type">${train.type}</span>
      </div>
      <div class="journey">
        <div class="station"><strong>${train.depart}</strong><small>${train.from}</small></div>
        <div class="duration">${train.duration}</div>
        <div class="station"><strong>${train.arrive}</strong><small>${train.to}</small></div>
      </div>
      <div class="train-meta"><span>Journey duration: <strong>${train.duration}</strong></span><span>Sample fare: <strong class="fare">${train.fare}</strong></span></div>`;
    trainList.appendChild(card);
  });
}

form.addEventListener("submit", event => {
  event.preventDefault();
  const from = fromSelect.value;
  const to = toSelect.value;
  if (!from || !to) {
    alert("Please select both starting and destination stations.");
    return;
  }
  if (from === to) {
    alert("Starting station and destination cannot be the same.");
    return;
  }
  const matches = trains.filter(train => train.from === from && train.to === to);
  resultsTitle.textContent = `${from} to ${to}`;
  renderTrains(matches);
  document.getElementById("results").scrollIntoView({behavior:"smooth"});
});

document.getElementById("swapBtn").addEventListener("click", () => {
  const oldFrom = fromSelect.value;
  fromSelect.value = toSelect.value;
  toSelect.value = oldFrom;
});

renderTrains(trains.slice(0, 6));
