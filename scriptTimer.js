function updateClock(){
    //alert("update clock!");
    const nowTime=new Date();
    //alert(nowTime);

    let hr=nowTime.getHours();
    let min=nowTime.getMinutes();
    let sec=nowTime.getSeconds();
    let amPm ="AM";

    if(hr>=12) amPm="PM";

    if(hr>12) hr=hr-12;
    else if (hr===0) hr=12;

    if (hr<10) hr="0"+hr;
    if (min<10) min="0"+min;
    if (sec<10) sec="0"+sec;


    const myTime=hr+":"+min+":"+sec+" " +amPm;

    document.getElementById("clock").textContent=myTime;
}

updateClock();

setInterval(updateClock,1000);