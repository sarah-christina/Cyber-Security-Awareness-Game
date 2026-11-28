const quiz = [
{
question:"Which password is strongest?",
options:[
"123456",
"password",
"Admin123",
"X@7k!Pz9#Lm"
],
answer:3
},
{
question:"What is phishing?",
options:[
"A fishing hobby",
"A cyber attack",
"A game",
"A browser"
],
answer:1
},
{
question:"Should you share OTP?",
options:[
"Yes",
"No",
"Sometimes",
"Only with friends"
],
answer:1
},
{
question:"What does HTTPS indicate?",
options:[
"Secure connection",
"Virus detected",
"Slow website",
"Fake website"
],
answer:0
}
];

let current = 0;
let score = 0;
let answered = false;

loadQuestion();

function loadQuestion(){

answered = false;

let q = quiz[current];

document.getElementById("question").innerHTML =
q.question;

let optionsHTML = "";

q.options.forEach((option,index)=>{

optionsHTML += `
<button class="option"
onclick="checkAnswer(${index}, this)">
${option}
</button>
`;

});

document.getElementById("options").innerHTML =
optionsHTML;
}

function checkAnswer(index, element){

if(answered) return;

answered = true;

let correctAnswer =
quiz[current].answer;

let buttons =
document.querySelectorAll(".option");

buttons.forEach(btn=>{
btn.disabled = true;
});

if(index === correctAnswer){

score++;

element.style.background = "green";
element.style.color = "white";

}else{

element.style.background = "red";
element.style.color = "white";

buttons[correctAnswer].style.background =
"green";

buttons[correctAnswer].style.color =
"white";
}
}

function nextQuestion(){

if(!answered){
alert("Please select an answer first!");
return;
}

current++;

if(current < quiz.length){

loadQuestion();

}else{

document.getElementById("questionBox").innerHTML = "";

document.getElementById("result").innerHTML =

`
<h2>🏆 Quiz Completed</h2>
<h3>Your Score: ${score} / ${quiz.length}</h3>
`;

}
}