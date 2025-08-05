let userScore = 0;
let compScore = 0;

// accessing all the choices i.e rock,paper,scissor and also msg box to display text

const choices = document.querySelectorAll(".choice");
const msg = document.querySelector("#msg");
const uScore = document.querySelector("#user-score");
const cScore = document.querySelector("#comp-score");

//  making a function for generating random choices by computer, 
//  random choices are made by Math.random func i.e this func rrandomly generate any number less than 1 , as we * it by 3 so it will generate any number less than 3 
// we used 3 bcz our choices index is less than 3 i.e 2           

const genCompChoices = ()=>{
    const options = ["rock","paper", "scissors"];
    const random = Math.floor(Math.random()*3);
    return options[random];
};

// making a draw function for if game becomes draw

const draw = ()=>{
    msg.textContent = "the game is draw!";
    msg.style.backgroundColor= " #beb2ca";
};

// making a func to display the winner

const showWinner = (userWin, userChoice, compChoice)=>{
    if(userWin){
        userScore++;
        uScore.textContent = userScore;
        msg.textContent = `you win! Your ${userChoice} beats ${compChoice}`;
        msg.style.backgroundColor = "green";
    }
    else{
        compScore++;
        cScore.textContent = compScore;
        msg.textContent = `you lose! ${compChoice} beats your ${userChoice}`;
        msg.style.backgroundColor = "#f7165e";
    }
};

// making a func that will input the value of "userchoice" var 
// making var to store the returned value of comp choice func
// printing both user and comp choices
// deciding who wins comp or user 

const playGame = (userChoice)=>{
    console.log("user choice = ", userChoice);
    const compChoice = genCompChoices();
    console.log("computer choice = ", compChoice);

    if(userChoice === compChoice){
        draw();
    }
    else{
        let userWin= true;
        if(userChoice === "rock"){
            userWin = compChoice === "paper"? false: true;
        }
        else if ( userChoice === "paper"){
            userWin = compChoice === "scissors" ? false : true;
        }
        else {
            userWin = compChoice === "rock" ? false: true;
        }
        showWinner(userWin, userChoice, compChoice);
     }
    
};

// adding addEventListener for each clicked choice ie rock paper or Scissor 
// that event listner func will get the id of that clicked choice and passing it as user choice to the play game func
choices.forEach(
    (choice) =>{
        choice.addEventListener("click", ()=>{
            const userChoice = choice.getAttribute("id");
            playGame(userChoice);
        });
    });