let score = 0;
let current = 0;
let quizData = [];
let timer;
let timeLeft = 10; // seconds per question

// welcome quotes
const welcomeQuotes = [
"🔬 Welcome Scientist!",
"⚛️ Explore knowledge and adventure!",
"🧠 Test your brain power!",
"🚀 Start your journey!"
];

// final quotes
const finalQuotes = [
"🏆 Brilliant!",
"🔥 Great job!",
"💯 Keep learning!",
"👏 Well done!"
];

// adventure (now 10 questions)
const funQuiz = [
  {question:"🌲 Two paths: one safe, one dangerous. Choose?",answers:["Left","Right","Wait","Climb"],correct:2},
  {question:"🐉 Dragon puzzle: Which action saves you?",answers:["Fight","Run","Think","Hide"],correct:2},
  {question:"🧩 Pattern: 2,4,8,16,?",answers:["18","24","32","20"],correct:2},
  {question:"🌊 River crossing logic: first move?",answers:["Wolf","Goat","Cabbage","None"],correct:1},
  {question:"🏰 Puzzle room: best action?",answers:["Guess","Observe","Run","Sleep"],correct:1},

  {question:"🌌 Space door: code 1,1,2,3,5,?",answers:["6","7","8","9"],correct:2},
  {question:"🗝️ Locked chest: best method?",answers:["Break","Pick lock","Think","Leave"],correct:2},
  {question:"🌋 Lava bridge: safest move?",answers:["Run","Jump","Wait","Plan"],correct:3},
  {question:"🧠 Riddle: I speak without mouth?",answers:["Echo","Wind","Shadow","Fire"],correct:0},
  {question:"🏝️ Island escape: choose?",answers:["Swim","Build raft","Wait","Signal"],correct:1}
];

// GK (now 10 questions)
const gkQuiz = [
  {question:"Capital of Australia?",answers:["Sydney","Canberra","Melbourne","Perth"],correct:1},
  {question:"Who discovered gravity?",answers:["Newton","Einstein","Tesla","Darwin"],correct:0},
  {question:"Largest planet?",answers:["Earth","Mars","Jupiter","Saturn"],correct:2},
  {question:"Fastest animal?",answers:["Lion","Cheetah","Tiger","Horse"],correct:1},
  {question:"Smallest bone?",answers:["Stapes","Femur","Rib","Skull"],correct:0},

  {question:"H2O is?",answers:["Oxygen","Hydrogen","Water","Salt"],correct:2},
  {question:"Sun is a?",answers:["Planet","Star","Galaxy","Comet"],correct:1},
  {question:"Plants make food by?",answers:["Respiration","Photosynthesis","Digestion","Breathing"],correct:1},
  {question:"Earth shape?",answers:["Flat","Round","Cube","Triangle"],correct:1},
  {question:"Human heart chambers?",answers:["2","3","4","5"],correct:2}
];

const correctQuotes = ["🎉 Correct!","🔥 Smart!","💯 Nice!"];
const wrongQuotes = ["❌ Wrong! Correct: ","😅 Answer: ","🙃 It is: "];

// welcome
document.getElementById("welcome").innerText =
  welcomeQuotes[Math.floor(Math.random()*welcomeQuotes.length)];

function startQuiz(type){
  document.getElementById("home").style.display="none";
  document.getElementById("quiz").style.display="flex";

  quizData = type === "fun" ? funQuiz : gkQuiz;

  document.getElementById("mode").innerText =
    type === "fun" ? "🌍 Adventure Mode" : "📚 GK Mode";

  score = 0;
  current = 0;
  updateScore();
  loadQuestion();
}

// home
function goHome(){
  clearInterval(timer);
  document.getElementById("quiz").style.display="none";
  document.getElementById("home").style.display="flex";
}

// load question
function loadQuestion(){
  resetTimer();

  const q = quizData[current];

  document.getElementById("question").innerText =
    `Q${current+1}. ${q.question}`;

  const answersDiv = document.getElementById("answers");
  answersDiv.innerHTML="";

  q.answers.forEach((ans,index)=>{
    const btn=document.createElement("button");
    btn.innerText=ans;
    btn.classList.add("btn");
    btn.onclick=()=>selectAnswer(btn,index);
    answersDiv.appendChild(btn);
  });

  startTimer();
}

function updateScore(){
  document.getElementById("score").innerText="Score: "+score;
}

// TIMER FUNCTIONS
function startTimer(){
  timeLeft = 10;
  document.getElementById("quote").innerText = `⏱️ Time: ${timeLeft}s`;

  timer = setInterval(()=>{
    timeLeft--;
    document.getElementById("quote").innerText = `⏱️ Time: ${timeLeft}s`;

    if(timeLeft <= 0){
      clearInterval(timer);
      autoNext();
    }
  },1000);
}

function resetTimer(){
  clearInterval(timer);
}

// if time ends
function autoNext(){
  const q = quizData[current];

  document.getElementById("quote").innerText =
    "⏰ Time's up! Correct: " + q.answers[q.correct];

  setTimeout(()=>{
    current++;
    nextStep();
  },1200);
}

function selectAnswer(btn,index){
  clearInterval(timer);

  const q=quizData[current];
  const buttons=document.querySelectorAll(".btn");

  buttons.forEach(b=>b.disabled=true);

  if(index===q.correct){
    score+=10;
    btn.classList.add("correct");
    document.getElementById("quote").innerText =
      correctQuotes[Math.floor(Math.random()*correctQuotes.length)];
  } else {
    score-=5;
    btn.classList.add("wrong");
    buttons[q.correct].classList.add("correct");

    document.getElementById("quote").innerText =
      wrongQuotes[Math.floor(Math.random()*wrongQuotes.length)] +
      q.answers[q.correct];
  }

  updateScore();

  setTimeout(()=>{
    current++;
    nextStep();
  },1200);
}

function nextStep(){
  if(current<quizData.length){
    loadQuestion();
    document.getElementById("quote").innerText="";
  } else {
    document.getElementById("question").innerText="🎉 Final Score: "+score;
    document.getElementById("answers").innerHTML="";
    document.getElementById("quote").innerText =
      finalQuotes[Math.floor(Math.random()*finalQuotes.length)];
  }
}

// background particles
for(let i=0;i<30;i++){
  let span=document.createElement("span");
  span.style.left=Math.random()*100+"vw";
  span.style.animationDuration=(5+Math.random()*5)+"s";
  document.querySelector(".bg-animation").appendChild(span);
}