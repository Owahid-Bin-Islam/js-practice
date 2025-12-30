/*
var today=new Date();
var day=today.getDay();
var daylist=["Sunday","Monday","Tuesday","Wednesday","Thursday","Friday","Saturday"];
console.log("Today is:"+daylist[day]+".");

var hour=today.getHours();
var minutes=today.getMinutes();
var second=today.getSeconds();

var prepand=(hour >= 12)?"PM":"AM";
hour= (hour >= 12)? hour-12:hour;

console.log("Current Time:"+hour+prepand+ ":" +minutes+ ":" +second);
*/

var today=new Date();
var dd=today.getDate();
var mm=today.getMonth()+1;
var yy=today.getFullYear();

if(dd<10){
    dd='0'+dd;
}
if(mm<10){
    mm='0'+mm;
}
console.log(dd+'-'+mm+'-'+yy);
console.log(dd+'/'+mm+'/'+yy);
console.log(mm+'-'+dd+'-'+yy);
console.log(mm+'/'+dd+'/'+yy);

var hour=today.getHours();
var minutes=today.getMinutes();
var second=today.getSeconds();

var prepand=(hour >= 12)?"PM":"AM";
hour= (hour >= 12)? hour-12:hour;
if (hour === 0) {
    hour = 12;
}

console.log("Current Time:"+hour+prepand+ ":" +minutes+ ":" +second);

