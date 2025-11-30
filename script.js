const socket = io();

// USERS
let attempts=0;
let users={
"BLACKPANTHER":"1234","SHADOWPANTHER":"1234","STEELPANTHER":"1234","FIREPANTHER":"1234",
"NEONPANTHER":"1234","GOLDPANTHER":"1234","SILVERPANTHER":"1234","DARKPANTHER":"1234",
"REDPANTHER":"1234","BLUEPANTHER":"1234","GHOSTPANTHER":"1234","NIGHTPANTHER":"1234",
"STORMPANTHER":"1234","IRONPANTHER":"1234","LIONPANTHER":"1234","FURYANTHER":"1234",
"WILDANTHER":"1234","THUNDERPANTHER":"1234","BLAZEPANTHER":"1234","VENOMPANTHER":"1234"
};

// --- LOGIN ---
function speak(msg){
  const synth = window.speechSynthesis;
  const utter = new SpeechSynthesisUtterance(msg);
  utter.lang='ta-IN'; synth.speak(utter);
}

function checkPassword(){
  const userId=document.getElementById("userId").value.toUpperCase();
  const password=document.getElementById("password").value;
  if(users[userId] && users[userId]===password){
    speak("Valthukal Valthukal"); attempts=0; openChatPage();
  } else { attempts++; speak("Veliya Poda"); shakeLoginBox();
    if(attempts>=3){alert("Too many attempts! Wait 30 seconds."); setTimeout(()=>{attempts=0;},30000);}
  }
}
function shakeLoginBox(){ const box=document.querySelector(".login-box"); box.classList.add("animate-wiggle"); setTimeout(()=>box.classList.remove("animate-wiggle"),500); }

// --- FORGOT PASSWORD ---
let generatedOTP="";
function forgotPassword(){
  const userId=prompt("Enter your USERNAME:").toUpperCase();
  if(userId in users){ generatedOTP=Math.floor(1000+Math.random()*9000); alert("Your OTP: "+generatedOTP); enterOTP(userId);}
  else alert("User not found!");
}
function enterOTP(userId){
  const otp=prompt("Enter OTP:");
  if(otp==generatedOTP){ const newPass=prompt("Enter new password:"); users[userId]=newPass; alert("Password changed!"); speak("Password changed!"); generatedOTP=""; }
  else alert("Wrong OTP!");
}

// --- CHAT ---
const contacts=Object.keys(users);
let currentChat="";
function openChatPage(){
  document.getElementById("loginPage").style.display="none";
  document.getElementById("chatPage").style.display="flex";
  const list=document.getElementById("contactsList");
  contacts.forEach(c=>{ const li=document.createElement("li"); li.textContent=c; li.onclick=()=>selectContact(c); li.classList.add("animate-bounce"); list.appendChild(li); });
}
function selectContact(contact){ 
  currentChat=contact;
  document.getElementById("chatHeader").textContent=contact;
  document.getElementById("chatMessages").innerHTML="";
}

// --- SEND / RECEIVE MESSAGES ---
function sendMessage(event){
  if(event && event.key!=="Enter") return;
  const input=document.getElementById("chatInput");
  const msg=input.value.trim(); if(msg==="") return;

  const sender=document.getElementById("userId").value.toUpperCase();
  socket.emit('chat message', {sender:sender, text:msg});
  input.value="";
}

socket.on('chat message', function(msg){
  const chatArea=document.getElementById("chatMessages");
  const div=document.createElement("div");
  div.className=(msg.sender===document.getElementById("userId").value.toUpperCase()) ? "message sent animate-pop" : "message received animate-pop";
  div.textContent=msg.sender + ": " + msg.text;
  chatArea.appendChild(div);
  chatArea.scrollTop=chatArea.scrollHeight;
});

// --- SCREENSHOT ALERT ---
document.addEventListener("keyup",function(e){ if(e.key==="PrintScreen"){ alert("Screenshot detected!"); speak("Don’t even think about it!"); }});