let progress= document.querySelector("#progress");
let song= document.querySelector("#song");
let ctrlIcon= document.querySelector("#ctrlIcon");

ctrlIcon.addEventListener("click", function(){
    if(song.paused){
        song.play();
        ctrlIcon.classList.remove("fa-play");
        ctrlIcon.classList.add("fa-pause");
    }
    else{
        song.pause();
        ctrlIcon.classList.remove("fa-pause");
        ctrlIcon.classList.add("fa-play");
    }
});
song.addEventListener("timeupdate", function(){
    const progressPercent= (song.currentTime/ song.duration)*100;
    progress.value= progressPercent;
});

progress.addEventListener("input", function(){
    const seekTime= (progress.value/100)*song.duration;
    song.currentTime= seekTime;
});

document.querySelector(".fa-backward").addEventListener("click", function(){
    song.currentTime-=5;
});

document.querySelector(".fa-forward").addEventListener("click", function(){
    song.currentTime+=5;
});

song.addEventListener("ended", () => {
    ctrlIcon.classList.remove("fa-pause");
    ctrlIcon.classList.add("fa-play");
});

