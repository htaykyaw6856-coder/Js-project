// function ShowTime(){
//     var date=new Date();
//     var h=date.getHours();
//     var m=date.getMinutes();
//     var s=date.getSeconds();
    
//     var session="AM";
//     if(h==0){
//         h=12;
//     }
//     if(h>12){
//         h=h-12;
//         session="PM"
//     //13//14
//     }
//     h=(h<10)? "0"+h:h;
//     m=(m<10)? "0"+m:m;
//     s=(s<10)? "0"+s:s;

//     var time=h+":"+m+":"+s+" "+session;
//     document.getElementById("di").innerHTML=time;
//     setTimeout(ShowTime,1000);
// }
// ShowTime();
 function ShowTime(){
    var date=new Date();
    var h=date.getHours();
    var m=date.getMinutes();
    var s=date.getSeconds();

    var session="AM";
    if(h==0){
     h=12;
    }
    if(h>12){
        h=h-12;
        session="PM";
    }
    h=(h<10)?"0"+h:h;
    m=(m<10)?"0"+m:m;
    s=(s<10)?"0"+s:s;
    var time=h+":"+m+":"+s+":"+session;

    // Date & Day
    var days = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
    var currentDay = days[date.getDay()]; // နေ့အမည် (ဥပမာ - Sunday)
    var currentDate = date.toLocaleDateString(); // ရက်စွဲ (ဥပမာ - 11/15/2026)

    // Time & Day 
    var fullDateTime = currentDay + " | " + currentDate + " | " + time;
    document.getElementById("di").innerHTML= fullDateTime;
    setTimeout(ShowTime,1000);

 }
 ShowTime();
    
  