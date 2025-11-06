document.getElementById("today").addEventListener("click",function(){

    const today = new Date().toISOString().split("T")[0];
    
document.getElementById("current-date").value=today;

    
});
window.addEventListener("DOMContentLoaded", function () {
    const today = new Date().toISOString().split("T")[0];
    document.getElementById("dob").setAttribute("max", today);
    document.getElementById("current-date").setAttribute("max", today);
    
});
document.getElementById("calculate").addEventListener("click",function(){

const birth=document.getElementById("dob");
const end=document.getElementById("current-date");
const total=document.getElementById("result");

if(!birth.value||!end.value){
    total.textContent="Please enter both the given dates";
    return;
}

const b= new Date(birth.value);
const e=new Date(end.value);

if(b>e){
    total.textContent="Please enter the proper dates";
    return;
}

let year= e.getFullYear()-b.getFullYear();
let month=e.getMonth()-b.getMonth();
let day=e.getDate()-b.getDate();

 if (day < 0) {
        month--;
        day += new Date(e.getFullYear(),e.getMonth(), 0).getDate();
    }

    if (month < 0) {
        year--;
        month += 12;
    }  

    total.textContent = `Age: ${year} years, ${month} months, and ${day} days.`;
});


document.getElementById("cal").addEventListener("click",function(){
let temp1=parseFloat(document.getElementById("t1").value);
let temp2=document.getElementById("t2");
const select1=document.getElementById("s1");
const select2=document.getElementById("s2");

let abc=0;
if(isNaN(temp1))
{
    alert("please enter the temperature");
    return;
}

if(select1.value==="celius"&&select2.value==="kelvin"){
    abc=temp1+273.15;
    
}else if(select1.value==="celius"&&select2.value==="fahrenheit"){
    abc=(temp1*9/5)+32;
    
}else if(select1.value==="fahrenheit"&&select2.value==="kelvin"){
    abc=(temp1-32)*5/9+273.15;
    
}else if(select1.value==="fahrenheit"&&select2.value==="celius"){
    abc=(temp1-32)*5/9;
    
}else if(select1.value==="kelvin"&&select2.value==="celius"){
    abc=temp1-273.15;
    
}else if(select1.value==="kelvin"&&select2.value==="fahrenheit"){
    abc=(temp1-273.15)*9/5+32;
    
}else if(select1.value===select2.value){
    abc=temp1;
}else{
    alert("Conversion is not possible");
    return;
}
if(abc<0){
    xyz.textContent="the value is less than zero";
    return;

}
temp2.value = abc.toFixed(2);

});

