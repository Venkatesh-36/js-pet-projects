let player1,computer,score=0,opposite=0;
function rock(){
    player1 = "rock";
    document.getElementById("player1").innerText = player1;
    return win();
}
function scissor(){
    player1 = "scissor";
    document.getElementById("player1").innerText = player1;
    return win();
}
function paper(){
    player1 = "paper";
    document.getElementById("player1").innerText = player1;
    return win();
}
function lizard(){
    player1 = "lizard";
    document.getElementById("player1").innerText = player1;
    return win();
}
function spock(){
    player1 = "spock";
    document.getElementById("player1").innerText = player1;
    return win();
}
function win(){
    let max=6,min=1;
    computer = Math.floor(Math.random()*(max-min)+min);
    switch(computer){
        case 1:
            computer = "rock";
            break;
        case 2:
            computer = "scissor";
            break;
        case 3:
            computer = "paper";
            break;
        case 4:
            computer = "lizard";
            break;
        case 5:
            computer = "spock";
            break;
    }
    document.getElementById("com").innerText = computer;
    return Enter();
}
function Enter(){
    if(player1 == computer){
        document.getElementById("winner").innerText="Match tie";
        document.getElementById("winner").style.color = "white";
        document.getElementById("me").innerText= score;
        document.getElementById("bot").innerText=opposite;
    }
    else if(player1 == "rock"){
        if((computer == "scissor") || (computer == "lizard")){
            document.getElementById("winner").innerText="You win";
            document.getElementById("winner").style.color = "green";
            score++; 
            document.getElementById("me").innerText= score;
            document.getElementById("bot").innerText=opposite;
        }
        else{
            document.getElementById("winner").innerText="You lost";
            document.getElementById("winner").style.color = "red";
            opposite++;
            document.getElementById("me").innerText= score;
            document.getElementById("bot").innerText=opposite;
        }
    }
    else if(player1 == "scissor"){
        if((computer == "paper") || (computer == "lizard")){
            document.getElementById("winner").innerText="You win";
            document.getElementById("winner").style.color = "green";
            score++;
            document.getElementById("me").innerText= score;
            document.getElementById("bot").innerText=opposite;
        }
        else{
            document.getElementById("winner").innerText="You lost";
            document.getElementById("winner").style.color = "red";
            opposite++;
            document.getElementById("me").innerText= score;
            document.getElementById("bot").innerText=opposite;
        }
    }
    else if(player1 == "paper"){
        if((computer == "rock") || (computer == "spock")){
            document.getElementById("winner").innerText="You win";
            document.getElementById("winner").style.color = "green";
            score++;
            document.getElementById("me").innerText= score;
            document.getElementById("bot").innerText=opposite;
        }
        else{
            document.getElementById("winner").innerText="You lost";
            document.getElementById("winner").style.color = "red";
            opposite++;
            document.getElementById("me").innerText= score;
            document.getElementById("bot").innerText=opposite;
        }
    }
    else if(player1 == "lizard"){
        if((computer == "paper") || (computer == "spock")){
            document.getElementById("winner").innerText="You win";
            document.getElementById("winner").style.color = "green";
            score++;
            document.getElementById("me").innerText= score;
            document.getElementById("bot").innerText=opposite;
        }
        else{
            document.getElementById("winner").innerText="You lost";
            document.getElementById("winner").style.color = "red";
            opposite++;
            document.getElementById("me").innerText=score;
            document.getElementById("bot").innerText=opposite;
        }
    }
    else { 
        if((computer == "rock") || (computer == "scissor")){
            document.getElementById("winner").innerText="You win";
            document.getElementById("winner").style.color = "green";
            score++;
            document.getElementById("me").innerText=score;
            document.getElementById("bot").innerText=opposite;
        }
        else{
            document.getElementById("winner").innerText="You lost";
            document.getElementById("winner").style.color = "red";
            opposite++;
            document.getElementById("me").innerText=score;
            document.getElementById("bot").innerText=opposite;
        }
    }
    if(opposite >= 10 ){
        document.getElementById("final").innerText = "You are lost the game!";
            document.getElementById("final").style.color = "red";
        disableButtons();
        return
    }
    if(score >= 10){
        document.getElementById("final").innerText = "You own the game!";
            document.getElementById("final").style.color = "green";
        disableButtons();
        return;
    }
}
function disableButtons() {
    document.getElementById("stone").disabled = true;
    document.getElementById("metal").disabled = true;
    document.getElementById("note").disabled = true;
    document.getElementById("live").disabled = true;
    document.getElementById("human").disabled = true;
}