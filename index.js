
const stone_ = document.getElementById('stone');
const paper_ = document.getElementById('paper');
const scissor_ = document.getElementById('scissor');
const playerdiv = document.getElementById('firstline');
const computerdiv = document.getElementById('nextline');
const scoreElement = document.querySelector('#box2');
const conc = document.getElementById('conclude');
const statusText = document.getElementById('conclude').children[0];
const sText = scoreElement.children[0];
const winText = scoreElement.children[1];
const lossText = scoreElement.children[2];
const tieText = scoreElement.children[3];


function addimage(div,path,label){
    const oldImg = div.querySelector('img');
    if (oldImg) oldImg.remove();

    const oldLabel = div.querySelector('p.image-label');
    if (oldLabel) oldLabel.remove();

    
    const img = document.createElement('img');
    img.src = path;
    img.alt = label;
    img.style.width = '100px';
    img.style.height = '100px';
    div.appendChild(img);

    img.classList.add('animate__animated', 'animate__bounce');
    img.addEventListener('animationend', () => {
        img.classList.remove('animate__animated', 'animate__bounce');
    });

    div.appendChild(img);

    
    const p = document.createElement('p');
    p.className = 'image-label'; 
    p.innerText = label;
    div.appendChild(p);
}



let win = 0;
let loss = 0;
let tie= 0;
let a = 0;
let b = 0;
let c = 0;



function playgame(choice){
    addimage(playerdiv, `${choice}.png`, choice);

    const li = ['Rock','Paper','Scissor'];

    let check = Math.floor(Math.random()*3);

    let computerguess = li[check];

    addimage(computerdiv, `${computerguess}.png`, computerguess);

    let yourguess = choice;


    if ((yourguess === 'Rock' && computerguess === 'Scissor') || (yourguess === 'Paper' && computerguess === 'Rock') || (yourguess === 'Scissor' && computerguess === 'Paper')){
        a = win;
        win += 1;
    }
    else if (yourguess === computerguess){
        c = tie;
        tie += 1;
    }
    else{
        b = loss;
        loss += 1;
    }
    
    scoreElement.children[1].textContent = "Win: "+ win;
    scoreElement.children[2].textContent = "loss: "+ loss;
    scoreElement.children[3].textContent = "tie: "+ tie;

}

function state(){
    if (win > a){
        conc.children[0].textContent = "Status: "+ "You won!"
        a = win;
    }
    else if (loss > b){
        conc.children[0].textContent = "Status: "+ "You loss!"
        b = loss;
    }
    else {
        conc.children[0].textContent = "Status: "+ "It's a tie!"
        c = tie;
    }

    statusText.classList.add('animate__animated', 'animate__pulse', 'animate__infinite','animate__slow','animate__tada');


}

document.querySelector('#welcome').children[0].classList.add('animate__animated', 'animate__pulse', 'animate__infinite', 'animate__slow');

const scoreTexts = [sText,winText,lossText,tieText];

for(i=0;i<scoreTexts.length;i++){
    scoreTexts[i].classList.add('animate__animated', 'animate__pulse', 'animate__infinite', 'animate__slow');
}


const buttons = [stone_, paper_, scissor_];

for(i=0;i<buttons.length;i++){
    buttons[i].classList.add('animate__animated', 'animate__bounce', 'animate__infinite');
}



stone_.addEventListener('click',() => {playgame("Rock");state()});
paper_.addEventListener('click',() => {playgame("Paper");state()});
scissor_.addEventListener('click',() => {playgame("Scissor");state()});
