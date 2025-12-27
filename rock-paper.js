
let userscore = 0;
let compscore = 0;

let choices = document.querySelectorAll(".choie");
let result = document.querySelector("#result");
let userscorePera = document.querySelector("#your-scor");
let compscorePera = document.querySelector("#comp-scor");
let p1 = document.createElement("p");
let p2 = document.createElement("p");




let gamecompchoiece = () => {
    let options = ['rock','paper','scissor'];
    let randinx = Math.floor(Math.random()*options.length);
    
    return options[randinx];
}

let drowgame = () => {
    console.log("this game will be drow. ");
    result.innerText="Game will be Drow ";
    result.style.backgroundColor="black";
}

let showiner = (userwin,userchoiceid,compgame) => {
    if(userwin){
        userscore++;
        console.log("you win");
        result.innerText = `You Win your ${userchoiceid} Bets ${compgame}`;
        result.style.backgroundColor="green";
        p1.innerHTML="you";
        userscorePera.before(p1)
        userscorePera.innerText=userscore;

    }else{
        compscore++;
        console.log("you lose this game.");
        result.innerText=`You Lose  comp ${compgame} Bets ${userchoiceid}`;
        result.style.backgroundColor="red";
        p2.innerText="Computer";
        compscorePera.before(p2);
        compscorePera.innerText=compscore;
    }
}

let playgame = (userchoiceid) =>{
    console.log("user choices :",userchoiceid);

    let compgame = gamecompchoiece();
    console.log("comp choies :",compgame)

    if(userchoiceid == compgame){
        //drow function
        drowgame();
    }else{

        let userwin = true;

        if(userchoiceid === 'rock'){
            userwin = compgame === 'paper' ? false : true;
        }else if (userchoiceid === 'paper') {
            userwin = compgame === 'scissor' ? false : true;
        }else{
            userwin = compgame === 'rock'? false : true;
        }
        showiner(userwin,userchoiceid,compgame);
    }
} 


choices.forEach((choices) => {
    choices.addEventListener('click', () => {
        let userchoiceid = choices.getAttribute('id');
        playgame(userchoiceid);
    });
});
