window.onload=function(){
    var seconds= "00";
    var tens= "00";
    // seleter
    var apperten=document.getElementById("tens");
    var appersecond=document.getElementById("seconds");
    var bbstart=document.getElementById("bstart");
    var bbstop=document.getElementById("bstop");
    var bbrestart=this.document.getElementById("brestart");

    var Interval;
    bbstart.onclick=function(){
        clearInterval(Interval);
        // ၁ စက္ကန့် = ၁,၀၀၀ Milliseconds
        Interval=setInterval(startTimer,10);
    };
    bbstop.onclick=function(){
        clearInterval(Interval);
    }
    bbrestart.onclick=function(){
        clearInterval(Interval);
        tens="00";
        seconds="00";
        apperten.innerHTML=tens;
        appersecond.innerHTML=seconds;
    }
    function startTimer(){
        tens++;
        // plus 1 every 10 millionseconds
        if(tens<=9){
            apperten.innerHTML="0"+tens;
        }
        else{
            apperten.innerHTML=tens;
        }
        if(tens>99){
            console.log("seconds");
            seconds++;
            appersecond.innerHTML="0"+seconds;
            tens=0;
            apperten.innerHTML="0"+0;
        }
        if(seconds>9){
            appersecond.innerHTML=seconds;
        }

    }
}