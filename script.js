const audio = document.getElementById('audio');
const play = document.querySelector('.btn.play');
const pause = document.querySelector('.btn.pause');
const previous = document.querySelector('.previous_btn');
const next = document.querySelector('.next_btn');
const progress = document.querySelector('.progress');
const progressSpace = document.querySelector('.progress_space');
const filler = document.querySelector('.filler');
const musicDuration = document.querySelector('.music_currentTime');
const musicImage = document.querySelector('.music_image');
const musicName = document.querySelector('.music_name');

// let musicArr;

let currMusic = 1;


const xhr = new XMLHttpRequest();
xhr.open('GET', '/music_player/music.json');

xhr.onreadystatechange = function(){
    if(this.readyState === 4 && this.status === 200){
        let musicArr = JSON.parse(this.responseText);
        runGlobal(musicArr);
    }
}
xhr.send();

function runGlobal(musicArr) {
    function playAudio(){
        play.classList.remove('active');
        pause.classList.add('active');
    
        musicImage.classList.add('playing');
        progress.classList.add('playing');
        musicDuration.classList.add('active');
    
        audio.play();
    }
    
    function pauseAudio(){
        pause.classList.remove('active');
        play.classList.add('active');
    
        musicImage.classList.remove('playing');
        progress.classList.remove('playing');
        musicDuration.classList.remove('active');
    
        audio.pause();
    }
    
    function previousAudio(){
        currMusic < 1
        ?currMusic = musicArr.length  - 1
        :currMusic = currMusic - 1
        musicImage.src = `/music_player/music_image/${musicArr[currMusic].file_name}.jpeg`;
        audio.src = `music/${musicArr[currMusic].file_name}.mp3`;
        musicName.textContent = musicArr[currMusic].name;
        playAudio();
    }

    function nextAudio(){
        currMusic === musicArr.length - 1
        ?currMusic = 0
        :currMusic = currMusic + 1
        musicImage.src = `/music_player/music_image/${musicArr[currMusic].file_name}.jpeg`;
        audio.src = `music/${musicArr[currMusic].file_name}.mp3`;
        musicName.textContent = musicArr[currMusic].name;

        musicDuration.textContent = `-- . --`;
        playAudio();

    }

    function updateProgress(e){
        const {duration, currentTime} = e.srcElement;
        const progressPercent = (currentTime / duration) * 100;
        filler.style.width = `${progressPercent}%`;

        if(audio.duration !== NaN){
            musicDuration.textContent = `${(audio.currentTime).toFixed(2)} - ${(audio.duration).toFixed(2)}`;
        }else{
            musicDuration.textContent = `${(audio.currentTime).toFixed(2)} - 00`;
        }


        if(audio.currentTime === audio.duration){
            nextAudio();
        }
    }

    function setProgress(e){
        const width = this.clientWidth;
        const clickX = e.offsetX;
        const duration = audio.duration;

        audio.currentTime = (clickX / width) * duration;
    }


    play.addEventListener('click', playAudio);
    pause.addEventListener('click', pauseAudio);
    previous.addEventListener('click', previousAudio);
    next.addEventListener('click', nextAudio);

    audio.addEventListener('timeupdate', updateProgress);
    progressSpace.addEventListener('click', setProgress);
}

