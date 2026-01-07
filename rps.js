function rps(Riya, Deva){
    if(Riya === Deva)return "draw";
    if (Riya === "rock" && Deva === "Scissor") return "Riya";
    if (Riya === "Paper" && Deva ==="rock") return "Riya";
    if ( Riya === "Scissor" && Deva === "Paper") return "Riya";
    return "Deva";
}

console.log(rps("rock", "Scissor")); // Riya
console.log(rps("rock", "paper"));
console.log(rps("paper", "Scissor"));
