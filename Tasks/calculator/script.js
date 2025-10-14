let buttons = document.querySelectorAll("button")
let display = document.getElementById("display")

buttons.forEach( btn =>{
    btn.addEventListener("click",()=>{
        if(btn.innerHTML==="="){
            try{
                let calc = eval(display.innerHTML) 
                display.innerHTML = calc
            }
            catch{
                display.innerHTML = "Error"
                setTimeout(()=>{
                    display.innerHTML =0
                },2000)
            }
        }else if(display.innerHTML==="0"){
            display.innerHTML=btn.innerHTML
        }else if(btn.innerHTML==="c"){
            display.innerHTML = "0"
        }else if(btn.innerHTML==="del"){
            display.innerHTML = display.innerHTML.slice(0,display.innerHTML.length-1)
        }
        else{

            display.innerHTML+=btn.innerHTML
        }
    })
})