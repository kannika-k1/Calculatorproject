const number=document.getElementsByClassName("number")


for(let btn of number){
    btn.addEventListener("click",function(e){
        const input=document.getElementById("input")
        input.value=input.value+e.target.value
    })
}
const operator=document.getElementsByClassName("operator")
for(let ope of operator){
    ope.addEventListener("click",function(e){
        const input=document.getElementById("input")
        input.value=input.value+e.target.value
    })
}
const result=document.getElementById("equal")
result.addEventListener("click",function(){

    const input=document.getElementById("input")
    if(/[+\-*/]$/.test(input.value)){
        alert("invalid expression")
        return;
    }
    input.value=eval(input.value)

})
const clear=document.getElementById("clear")
clear.addEventListener("click",function(){
    const input=document.getElementById("input")
    input.value=""
})