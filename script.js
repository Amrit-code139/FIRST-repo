let count = 0

function increase(){

    count++

    document.getElementById("count").innerHTML = count
}

function decrease(){

    count--

    document.getElementById("count").innerHTML = count
}

function reset(){

    count = 0

    document.getElementById("count").innerHTML = count
}


document.addEventListener("keydown", function(event){

    if(event.key === "ArrowUp"){
        increase()
    }

    else if(event.key === "ArrowDown"){
        decrease()
    }

    else if(event.key === "r"){
        reset()
    }

})
