let count=0;
let countval=document.querySelector(".count");
document.getElementById("increase").addEventListener("click",()=>{
    count++;
    countval.textContent=count;
});
document.getElementById("decrease").addEventListener("click",()=>
{
    count--;
    countval.textContent=count;
});
document.getElementById("reset").addEventListener("click",()=>
{
    count=0;
    countval.textContent=count;
});
