let userScore = 0;
let aiScore = 0;
const choices = document.querySelectorAll(".choice");
const msg = document.querySelector("#msg");
const userScorePara = document.querySelector("#user-score");
const aiScorePara = document.querySelector("#Ai-score");


const themeToggle = document.querySelector("#theme-toggle");

themeToggle.addEventListener("click", () => {
    document.body.classList.toggle("dark");
    
    if(document.body.classList.contains("dark")){
        themeToggle.innerText = "☀️";
    } else {
        themeToggle.innerText = "🌙";
    }
});



const genAi=()=>
{
    let options = ["rock","paper","scissors"];
    let rndmIdx = Math.floor(Math.random()*3);
    return options[rndmIdx];
}
const drawGame=()=>
{
    msg.innerText="MATCH DRAW 🤝";
    msg.style.backgroundColor="#081b31";

};
const showWinner=(userWin,userChoice,Aichoice,choice)=>
{
    if(userWin){
        userScore++;
        userScorePara.innerText=userScore;
        
        msg.innerText = `YOU WON 🥳! your ${userChoice} beats ${Aichoice}`;
        choice.classList.add("win");
        setTimeout(() => {
        choice.classList.remove("win");
        }, 1000); 
        msg.style.backgroundColor= "green";
    }
    else{
        aiScore++;
        aiScorePara.innerText=aiScore;
        msg.innerText=`AI WON 🤖! ${Aichoice} beats yours ${userChoice}`;
        msg.style.backgroundColor="red";
    }
};
const playGame=(userChoice,choice)=>
{
    const Aichoice = genAi();
    if(userChoice===Aichoice){
        drawGame();
    }
    else{
        let userWin = true;
        if(userChoice==="rock")
        {
            userWin = Aichoice==="paper"?false:true;
        }
        else if(userChoice==="paper"){
            userWin=Aichoice==="scissors"?false:true;
        }
        else{
            userWin = Aichoice==="rock"?false:true;
        }
        showWinner(userWin,userChoice,Aichoice,choice);
        
        
    }
};




choices.forEach((choice)=>
{
    choice.addEventListener("click",()=>{
        const userChoice = choice.getAttribute("id");
        playGame(userChoice,choice);
        new Audio("sounds/clickSound.mp3").play();
    });
    
});
