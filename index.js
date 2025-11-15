let name = "Anwar"
let age = 28
let isHungry = true
 
let btn = document.querySelector(".ctabtn")
let clicksDisplay = document.querySelector(".clicks")
let clicks = 0


function checkAge(){
    if(age >= 18){
            console.log("Добро пожадовать!")
    }
    else{
            console.log("Вход запрещен!")
    }
}

btn.addEventListener("click", ()=> {
    clicksDisplay.innerHTML = clicks += 1
})