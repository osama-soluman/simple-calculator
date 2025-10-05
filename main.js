let total = 0

document.querySelector('#pumpkin').addEventListener('click', makeZero)
document.querySelector('#dominosPizza').addEventListener('click', add3)

document.querySelector('#zebra').addEventListener('click', add9)

document.querySelector('#makeIt').addEventListener('click', sub4)

document.querySelector('#cantThinkOfAnythink').addEventListener('click', sub2)




function makeZero() {
    total = 0 
    document.querySelector('#placeToPutResult').innerText = total
}

function add3() {
    total = total + 3
   document.querySelector('#placeToPutResult').innerText = total
}

function add9(){
    total = total + 9 
    document.querySelector('#placeToPutResult').innerText = total
}

function sub4() {
    total = total - 4
    document.querySelector('#placeToPutResult').innerText = total
}

function sub2(){
    total = total - 2
    document.querySelector('#placeToPutResult').innerText = total
}

