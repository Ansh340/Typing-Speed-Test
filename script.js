const typingText = document.querySelector('.typing-text p');
const input = document.querySelector('.wrapper .input-field');
const time = document.querySelector('.time span b');
const mistakes = document.querySelector('.mistake span');
const wpm = document.querySelector('.wpm span');
const cpm = document.querySelector('.cpm span');
const btn = document.querySelector('button');

// set Values
let timer;
let maxTime = 60;
let timeLeft = maxTime;
let charIndex = 0;
let mistake = 0;
let isTyping = false;

function loadParagraph(){
 const paragraph = [
    "The sun was rising slowly over the quiet village","Birds began to chirp in the soft morning breeze",
    "People opened their doors to start a new day with hope and energy","Technology has changed the way we learn, work, and communicate",
    "With just a few clicks, we can access information from any corner of the world","The internet has brought everyone closer and opened endless opportunities",
    "Creativity is not limited to talent alone; it is a skill that grows through observation and curiosity","When people explore new ideas and experiment without fear, their imagination expands",
    "Innovation begins with a simple thought that refuses to fade away","In a rapidly evolving digital era, adaptability has become one of the most essential traits",
    "Those who embrace change with a curious mind continue to thrive, while others are left behind","The world no longer waits for slow progress; it rewards those who dare to learn quickly and evolve constantly",
    "Growth begins the moment you decide to step out of your comfort zone","Every new challenge expands your thinking and builds confidence",
    "People who improve daily eventually outperform those who wait for the perfect moment","Small victories create big changes over time","Do not fear mistakes; they are part of your progress",
    "Keep moving forward, even if the steps are slow","In a world full of distractions, the ability to focus has become a superpower",
    "Most people do not fail because they lack talent, but because they lose direction halfway","The mind works best when it is calm and centered on one goal at a time",
    "When you remove distractions, you gain clarity, and with clarity comes purpose","Success is rarely about doing more; it is about doing the right thing at the right moment with full concentration",
    "Growth happens when you choose learning over entertainment and improvement over excuses",
    "The difference between ordinary and extraordinary is just consistency with focus When you build the habit of deep work, your results naturally become remarkable over time"
 ];

 const randomIndex = Math.floor(Math.random()*paragraph.length);
 typingText.innerHTML='';
 for(const char of paragraph[randomIndex]){
    console.log(char);
    typingText.innerHTML += `<span>${char}</span>`;
 }
 typingText.querySelectorAll('span')[0].classList.add('active')
 document.addEventListener('keydown',()=>input.focus())
 typingText.addEventListener("click",()=>input.focus())
}

// Handle User Input
function initTyping(){
    const char = typingText.querySelectorAll('span');
    const typedChar = input.value.charAt(charIndex);

    if(charIndex < char.length && timeLeft > 0){

        if(!isTyping){
            timer = setInterval(initTime, 1000);
            isTyping = true;
        }

        if(char[charIndex].innerText === typedChar){
            char[charIndex].classList.add('correct');
        }
        else{
            mistake++;
            char[charIndex].classList.add('incorrect');            
        }
        charIndex++;
        char[charIndex].classList.add('active');
        mistakes.innerText = mistake;
        cpm.innerText = charIndex - mistake;
    }
    else{
        clearInterval(timer);
        input.value='';
    }
}

function initTime(){
    if(timeLeft>0){
        timeLeft--;
        time.innerText = timeLeft;
        const wpmCalc = Math.round(((charIndex - mistake) / 5) / (maxTime - timeLeft) * 60);
        wpm.innerText = wpmCalc;
    }
    else{
        clearInterval(timer);
    }
}

function reset(){
    loadParagraph();
    clearInterval(timer);
    timeLeft = maxTime;
    time.innerText = timeLeft;
    input.value='';
    charIndex = 0;
    mistake = 0;
    isTyping = false;
    wpm.innerText = 0;
    cpm.innerText = 0;
    mistakes.innerText = 0;
}

input.addEventListener("input", initTyping);
btn.addEventListener("click",reset)
loadParagraph();