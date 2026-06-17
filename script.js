// Cute Images

const cuteAnimals = [

  "https://images.unsplash.com/photo-1540573133985-87b6da6d54a9?q=80&w=800",

  "https://w0.peakpx.com/wallpaper/657/309/HD-wallpaper-hamster-with-bow-cute-red-bow-white-hamster.jpg"

];

function randomCute(){

  const img =
    cuteAnimals[
      Math.floor(Math.random()*cuteAnimals.length)
    ];

  document.getElementById("cuteAnimal").src = img;
}

randomCute();

// Dark Mode

function toggleDarkMode(){

  document.body.classList.toggle("dark");
}

// Comfort

const comfortMessages = [

  "You are safe ❤️",
  "Healing takes time 🌸",
  "You deserve peace 🌙",
  "Breathe—one moment at a time 🌬️",
  "It’s okay to rest 🤍",
  "You’re doing your best, and that matters 💛",
  "You are not alone 🌸",
  "Small steps are still progress 🌱",
  "You can take your time today 🫶",
  "Your feelings are valid ✨",
  "Even today can be gentle 🌷",
  "You deserve kindness—starting with you 🌼"

];


function showComfortMessage(){

  document.getElementById("comfortBox").innerHTML =
    comfortMessages[
      Math.floor(Math.random()*comfortMessages.length)
    ];
}

// Mood

const moodMessages = {

  happy:[
    "Your smile matters 😊",
    "Happy moments matter 🌸",
    "You’re allowed to feel good today ✨",
    "Small wins count—keep going 💛",
    "Your joy is contagious 🌼"
  ],

  sad:[
    "It's okay to rest 🤍",
    "You are still loved ❤️",
    "Grief and sadness are part of healing 🤍",
    "You don’t have to be strong right now 🌙",
    "Be gentle with yourself 🤍"
  ],

  stress:[
    "Take one breath 🌙",
    "Everything will slowly be okay 🌸",
    "Relax your shoulders—right now 🌬️",
    "One step at a time, you’ve got this 🫶",
    "Your pace is enough 🌱"
  ],

  love:[
    "Love still exists ❤️",
    "You are deeply cared for 🌸",
    "Someone cares about you—today and always 💗",
    "Your heart is safe here 💞",
    "You deserve warmth and kindness 🌷"
  ]

};


function saveMood(mood){

  const random =
    moodMessages[mood][
      Math.floor(
        Math.random()*moodMessages[mood].length
      )
    ];

  document.getElementById("moodMessage").innerHTML = random;
}

// Journal

function saveJournal(){

  const input =
    document.getElementById("journalInput");

  if(!input.value.trim()) return;

  const text = input.value;

  let journals =
    JSON.parse(
      localStorage.getItem("journals")
    ) || [];

  journals.unshift(text);

  localStorage.setItem(
    "journals",
    JSON.stringify(journals)
  );

  // Add a supportive suggestion based on what user wrote
  const support = getJournalSupport(text);
  const supportEl = document.getElementById("journalSupport");
  if(supportEl){
    supportEl.innerHTML = support;
  }

  input.value = "";

  loadJournals();
}


function deleteJournal(index){

  let journals =
    JSON.parse(
      localStorage.getItem("journals")
    ) || [];

  journals.splice(index,1);

  localStorage.setItem(
    "journals",
    JSON.stringify(journals)
  );

  loadJournals();
}

function getJournalSupport(text){

  const t = (text || "").toLowerCase();

  const picks = (arr) =>
    arr[Math.floor(Math.random()*arr.length)];

  const cheerUp = [
    "You don’t have to carry this alone. One step at a time 🤍",
    "I hear you. Your feelings are valid, and you’re still safe here 🌸",
    "Let’s make today a little lighter—small comfort first 🌙",
    "You’re allowed to rest. Healing can be gentle 🤍",
    "Breathe with me—slow inhale, slow exhale 🌬️"
  ];

  const strength = [
    "You’re tired, not broken. You can go slowly 🫶",
    "Even resting is progress. You’re doing your best 💛",
    "Take it minute by minute. You’ve got this 🌱",
    "Weak moments don’t cancel your strength. Keep going softly ✨"
  ];

  const happyMore = [
    "Your happiness matters. Keep sharing that light 🌼",
    "That’s beautiful—feel proud of yourself today 🌸",
    "I’m celebrating your joy with you 🎉💛",
    "Hold on to this good moment. You earned it 🌷"
  ];

  const calmFromStress = [
    "Breathe—right now you’re safe 🌬️",
    "Let the stress loosen its grip. Slow breaths only 🤍",
    "You don’t need to solve everything today 🌙",
    "Lower your shoulders. We’ll take one step at a time 🫶"
  ];

  const sadWords = [
    "sad","cry","tears","hurt","broken","alone","lonely","depress","empty","hopeless"
  ];

  const tiredWords = [
    "tired","fatigue","exhaust","sleep","weak","burnt","stressed","overwhelmed"
  ];

  const happyWords = [
    "happy","joy","excited","great","good","glad","love","smile","amazing"
  ];

  // If user mentions stress, we show a calm message (no “stress” wording)
  const stressWords = [
    "stress","anxious","panic","worry","worried","overthink","overthinking","pressure"
  ];

  const hasAny = (arr) => arr.some(w => t.includes(w));

  if(hasAny(stressWords)){
    return picks(calmFromStress);
  }

  if(hasAny(happyWords)){
    return picks(happyMore);
  }

  // tired / strength
  if(hasAny(tiredWords)){
    // also cover sad, but keep it strength-focused
    return picks(strength.concat(cheerUp.slice(0,2)));
  }

  // sad
  if(hasAny(sadWords)){
    return picks(cheerUp);
  }

  // fallback
  return picks(cheerUp.concat(strength).concat(["Thanks for writing this out. I’m here with you 🤍"]));
}

function loadJournals(){


  const container =
    document.getElementById("journalContainer");

  container.innerHTML = "";

  let journals =
    JSON.parse(
      localStorage.getItem("journals")
    ) || [];

  journals.forEach((item,index)=>{

    container.innerHTML += `
      <div class="journal-item">

        <p>${item}</p>

        <button onclick="deleteJournal(${index})">
          Delete
        </button>

      </div>
    `;
  });
}

loadJournals();

// Todo

function addTodo(){

  const input =
    document.getElementById("todoInput");

  if(!input.value.trim()) return;

  let todos =
    JSON.parse(
      localStorage.getItem("todos")
    ) || [];

  todos.unshift({
    text:input.value,
    done:false
  });

  localStorage.setItem(
    "todos",
    JSON.stringify(todos)
  );

  input.value = "";

  loadTodos();
}

function loadTodos(){

  const container =
    document.getElementById("todoContainer");

  container.innerHTML = "";

  let todos =
    JSON.parse(
      localStorage.getItem("todos")
    ) || [];

  todos.forEach((todo,index)=>{

    container.innerHTML += `
      <div class="todo-item">

        <p style="
          text-decoration:${
            todo.done?"line-through":"none"
          };
        ">
          ${todo.text}
        </p>

        <div class="todo-buttons">

          <button onclick="completeTodo(${index})">
            ✅
          </button>

          <button onclick="editTodo(${index})">
            ✏
          </button>

          <button onclick="deleteTodo(${index})">
            ❌
          </button>

        </div>

      </div>
    `;
  });
}

function completeTodo(index){

  let todos =
    JSON.parse(
      localStorage.getItem("todos")
    ) || [];

  todos[index].done = !todos[index].done;

  localStorage.setItem(
    "todos",
    JSON.stringify(todos)
  );

  loadTodos();
}

function editTodo(index){

  let todos =
    JSON.parse(
      localStorage.getItem("todos")
    ) || [];

  const updated =
    prompt("Edit task:", todos[index].text);

  if(updated){

    todos[index].text = updated;

    localStorage.setItem(
      "todos",
      JSON.stringify(todos)
    );

    loadTodos();
  }
}

function deleteTodo(index){

  let todos =
    JSON.parse(
      localStorage.getItem("todos")
    ) || [];

  todos.splice(index,1);

  localStorage.setItem(
    "todos",
    JSON.stringify(todos)
  );

  loadTodos();
}

loadTodos();

// Voice Notes

let mediaRecorder;
let audioChunks = [];

const recordBtn = document.getElementById("recordBtn");
const stopBtn = document.getElementById("stopBtn");

recordBtn.onclick = async () => {

  // Basic permission + browser support checks
  if(!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia){
    alert("Your browser does not support microphone recording.");
    return;
  }

  try{
    const stream = await navigator.mediaDevices.getUserMedia({
      audio:true
    });

    mediaRecorder = new MediaRecorder(stream);

    audioChunks = [];

    mediaRecorder.ondataavailable = event => {
      if(event.data && event.data.size > 0){
        audioChunks.push(event.data);
      }
    };

    mediaRecorder.onstop = () => {

      const audioBlob = new Blob(audioChunks, { type: "audio/webm" });
      const audioUrl = URL.createObjectURL(audioBlob);

      createVoiceNote(audioUrl);

      // Stop the mic stream after recording
      stream.getTracks().forEach(track => track.stop());
    };

    mediaRecorder.start();
  }catch(err){
    console.error(err);
    alert("Microphone permission denied or unavailable.");
  }
};


stopBtn.onclick = () => {
  if(mediaRecorder){
    mediaRecorder.stop();
  }
};

function createVoiceNote(audioUrl){

  const container =
    document.getElementById("voiceNotesContainer");

  const div = document.createElement("div");

  div.classList.add("voice-note");

  div.innerHTML = `
    <audio controls src="${audioUrl}"></audio>
    <button>Delete</button>
  `;

  div.querySelector("button").onclick = () => {
    div.remove();
  };

  container.prepend(div);
}

// AI Chat

const aiReplies = {

  sad:[
    "I'm here with you 🌸",
    "You are still loved ❤️",
    "It's okay to feel sad sometimes 🌙",
    "You do not have to carry this alone 🤍",
    "Your feelings matter 🌼",
    "Small steps are still progress 🌱",
    "You deserve kindness and rest 💛",
    "Even difficult days can pass slowly 🌤️",
    "You are valuable just as you are 💖",
    "Please be gentle with yourself today 🌸"
  ],

  stress:[
     "Take one slow breath 🌙",
    "Rest gently today 🤍",
    "You do not need to solve everything right now 🌼",
    "Pause for a moment and breathe deeply 🍃",
    "One step at a time is enough 🌱",
    "Your mind deserves calm too 💙",
    "Drink some water and relax your shoulders 🌸",
    "You are doing better than you think ✨",
    "It's okay to take breaks 🌤️",
    "You are allowed to rest without guilt 💛"
  ],

  alone:[
        "You are not alone ❤️",
    "Distance cannot remove love 🌸",
    "Someone cares about you deeply 🌙",
    "Your presence matters in this world 🌼",
    "You deserve connection and comfort 🤍",
    "Even quiet moments do not define your worth 🌱",
    "There are people who would want to hear your voice 💖",
    "You are worthy of love and support ✨",
    "You matter more than you realize 🌤️",
    "I'm staying here with you 🌸"
  ]

};

function sendMessage(){

  const input = document.getElementById("chatInput");
  const text = input.value.toLowerCase();

  if(!text.trim()) return;

  const chatBox = document.getElementById("chatBox");

  chatBox.innerHTML += `
    <div class="chat-user">${input.value}</div>
  `;

  let replies = ["I'm here ❤️"];

  for(let key in aiReplies){
    if(text.includes(key)){
      replies = aiReplies[key];
    }
  }

  const random =
    replies[
      Math.floor(Math.random()*replies.length)
    ];

  setTimeout(()=>{

    chatBox.innerHTML += `
      <div class="chat-ai">${random}</div>
    `;

  },700);

  input.value = "";
}

// Relax Sounds

let relaxAudio = new Audio();

function playRelax(type){

  if(type === "rain"){
    relaxAudio.src = "https://assets.mixkit.co/active_storage/sfx/2415/2415.wav";
  } else if(type === "night"){
    relaxAudio.src = "https://cdn.pixabay.com/download/audio/2022/02/07/audio_51b5acd355.mp3?filename=freesound_community-night-ambience-17064.mp3";
  } else {
    relaxAudio.src = "https://cdn.pixabay.com/download/audio/2025/12/28/audio_af59887422.mp3?filename=u_thlvfy3fsc-birds-forrest-457845.mp3";
  }

  relaxAudio.play();
}

// Monkey

const petImages = {
  normal: [
    "https://media1.tenor.com/m/GInmBLIFgKMAAAAC/fat-fat-monkey.gif",
    "https://media1.tenor.com/m/GInmBLIFgKMAAAAC/fat-fat-monkey.gif"
  ],
  feed: [
    "https://media1.tenor.com/m/drkrcofR2bUAAAAd/monkey-monke.gif",
    "https://media1.tenor.com/m/drkrcofR2bUAAAAd/monkey-monke.gif"
  ],
  dance: [
    "https://media1.tenor.com/m/RwRfdAshMlsAAAAd/punch-monkey-punch-the-monkey.gif",
    "https://media1.tenor.com/m/RwRfdAshMlsAAAAd/punch-monkey-punch-the-monkey.gif"
  ]
};

function pick(arr){
  return arr[Math.floor(Math.random()*arr.length)];
}

function setPetImage(mode){
  const pet = document.getElementById("petImage");
  if(!pet) return;
  const list = petImages[mode] || petImages.normal;
  pet.src = pick(list);
}

function feedPet(){
  setPetImage("feed");
  document.getElementById("petMessage").innerHTML =
    "Your pet is eating banana 🍌";
}

function petPet(){
  // Only change picture (no round/dance effect)
  setPetImage("dance");

  const pet = document.getElementById("petImage");
  if(pet) pet.classList.remove("dance");

  document.getElementById("petMessage").innerHTML =
    "Your pet is dancing 🕺";
}



// Letters

const letters = {

  sad:[
    "You are allowed to rest ❤️",
    "It’s okay to feel sad—this moment will pass 🤍",
    "Your softness is not a weakness 🌙",
    "You don’t have to be okay all at once 🤍"
  ],

  happy:[
    "I’m proud of your smile 🌸",
    "Keep that good energy close today 💛",
    "Your joy is real, and you deserve it ✨",
    "Celebrate yourself—small wins count 🎉"
  ],

  lonely:[
    "Distance cannot remove love 🌙",
    "You’re not alone. I’m here with you 🤍",
    "Even quiet days have comfort 🌸",
    "Your heart still matters—always 💛"
  ]

};

function pick(arr){
  return arr[Math.floor(Math.random()*arr.length)];
}

function openLetter(type){

  const msg = pick(letters[type] || letters.sad);

  document.getElementById("letterBox").innerHTML = `
    <div class="letter-animation">
      <span class="letter-ribbon"></span>
      <div class="letter-text">
        ${msg}
      </div>
    </div>
  `;
}



// Sleep

let sleepRunning = false;

function activateSleepMode(){

  if(sleepRunning) return;

  sleepRunning = true;

  let percent = 0;

  const water = document.getElementById("water");
  const text = document.getElementById("sleepPercent");

  const afterBtn = document.getElementById("afterSleepBtn");
  const afterWrap = document.getElementById("afterSleepImageWrap");
  const afterImg = document.getElementById("afterSleepImage");

  if(afterBtn) afterBtn.style.display = "none";
  if(afterWrap) afterWrap.style.display = "none";
  if(afterImg) afterImg.src = "";

  const interval = setInterval(()=>{

    percent++;

    water.style.height = percent + "%";
    text.innerHTML = percent + "%";

    if(percent >= 100){

      clearInterval(interval);
      sleepRunning = false;

      document.getElementById("sleepMessage").innerHTML =
        "Your mind is calming down 🌙";

      // show button to open the dream image
      if(afterBtn) afterBtn.style.display = "block";

      if(afterImg){
        // you can change this image url anytime
        afterImg.src = "https://media1.tenor.com/m/s_j3cVxt0M8AAAAC/donald-duck-sleepy.gif";
      }

    }

  },80);
}

// After sleep image reveal
function showAfterSleepImage(){

  const afterWrap = document.getElementById("afterSleepImageWrap");
  if(afterWrap) afterWrap.style.display = "block";
}


// Translation

let currentLang = "en";

function toggleLanguage(){

  if(currentLang === "en"){

    currentLang = "kr";

    document.getElementById("mainTitle").innerHTML =
      "🌸 우리의 안전한 공간";

    document.getElementById("safeTitle").innerHTML =
      "당신은 안전해요 ❤️";

    document.getElementById("moodTitle").innerHTML =
      "📊 감정";

    document.getElementById("journalTitle").innerHTML =
      "📝 일기";

    document.getElementById("todoTitle").innerHTML =
      "✅ 할 일";

  } else {

    location.reload();
  }
}

