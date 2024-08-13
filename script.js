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
const extraControls = document.querySelector('.extra_controls');
const stop = document.querySelector('.stop');
const volume = document.querySelector('.e_c.volume');
const volumeSpace = document.querySelector('.volume_space');
const volumeFiller = document.querySelector('.volume_filler');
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
        progress.classList.remove('pause');
        extraControls.classList.add('playing');
        musicDuration.classList.add('active');
    
        audio.play();
    }
    
    function pauseAudio(){
        pause.classList.remove('active');
        play.classList.add('active');
        progress.classList.remove('playing');
        progress.classList.add('pause');
        musicImage.classList.remove('playing');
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

        if(audio.duration !== NaN){
            musicDuration.textContent = `${(audio.currentTime).toFixed(2)} - ${(audio.duration).toFixed(2)}`;
        }else{
            musicDuration.textContent = `${(audio.currentTime).toFixed(2)} - 00`;
        }

        musicDuration.textContent = `-- . --`;
        playAudio();

    }

    function updateProgress(e){
        const {duration, currentTime} = e.srcElement;
        const progressPercent = (currentTime / duration) * 100;
        filler.style.width = `${progressPercent}%`;

        musicDuration.textContent = `${(audio.currentTime).toFixed(2)} - ${(audio.duration).toFixed(2)}`;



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

    function stopAudio(){
        pauseAudio();
        progress.classList.remove('pause');
        progress.classList.remove('playing');
        extraControls.classList.remove('playing');
        
        audio.currentTime = 0;
    }

    function setVolume(e){
        const width = this.clientWidth;
        const clickX = e.offsetX;

        const currentVol = (clickX / width) * 1
        audio.volume =  currentVol;

        if(currentVol <= 1){
            volumeFiller.style.width = `${currentVol * 100}%`;
        }

        volume.children[0].innerHTML = `
                                <path id="Path_25832" data-name="Path 25832" d="M382.77,8130.33a2.949,2.949,0,0,0-2.407.58,32.016,32.016,0,0,0-2.885,2.22l-1.04.86c-.2.17-.28.23-.36.29a4.2,4.2,0,0,1-2.332.84h-.5a4.416,4.416,0,0,0-.548.02,2.747,2.747,0,0,0-2.427,2.43,5.139,5.139,0,0,0-.017.55v1.23a5.029,5.029,0,0,0,.017.54,2.747,2.747,0,0,0,2.427,2.43,4.416,4.416,0,0,0,.548.02h.5a4.363,4.363,0,0,1,2.332.84c.08.06.161.13.36.29l1.04.86a32.546,32.546,0,0,0,2.885,2.23,2.944,2.944,0,0,0,2.407.57,2.546,2.546,0,0,0,.778-.37,2.95,2.95,0,0,0,1.087-2.22,32.461,32.461,0,0,0,.115-3.64v-4.34a32.461,32.461,0,0,0-.115-3.64,2.95,2.95,0,0,0-1.087-2.22A2.808,2.808,0,0,0,382.77,8130.33Z" transform="translate(-370.25 -8130.25)" fill="#fff"/>
                                <path id="Path_25833" data-name="Path 25833" d="M388.53,8134.2a.749.749,0,1,0-1.06,1.06l.4.4c.061.06.087.09.107.11a4.245,4.245,0,0,1,0,5.92c-.02.02-.046.05-.107.11l-.4.4a.749.749,0,0,0,1.06,1.06l.406-.4c.054-.06.088-.09.117-.12a5.758,5.758,0,0,0,0-8.02c-.029-.03-.063-.06-.117-.11Z" transform="translate(-370.25 -8130.25)" fill="#fff"/>
    `;
    }

    function muteAudio(){
        audio.volume = 0;

    
        volume.children[0].innerHTML = `
            <path id="Path_25844" data-name="Path 25844" d="M750.113,8130.66a2.949,2.949,0,0,1,2.407-.58,2.807,2.807,0,0,1,.778.37,2.95,2.95,0,0,1,1.087,2.22,17.923,17.923,0,0,1,.106,1.84l4.29-4.29a.749.749,0,0,1,1.06,1.06l-16,16a.749.749,0,0,1-1.06-1.06l3.183-3.18c-.056-.05-.1-.08-.136-.11a4.363,4.363,0,0,0-2.332-.84h-.5a4.416,4.416,0,0,1-.548-.02,2.747,2.747,0,0,1-2.427-2.43,5.02,5.02,0,0,1-.017-.54v-1.23a5.13,5.13,0,0,1,.017-.55,2.747,2.747,0,0,1,2.427-2.43,4.416,4.416,0,0,1,.548-.02h.5a4.2,4.2,0,0,0,2.332-.84c.08-.06.161-.12.36-.29l1.04-.86A32.017,32.017,0,0,1,750.113,8130.66Z" transform="translate(-740 -8130)" fill="#fff"/>
            <path id="Path_25845" data-name="Path 25845" d="M753.067,8140.05a.843.843,0,0,1,1.433.6,32.461,32.461,0,0,1-.115,3.64,2.95,2.95,0,0,1-1.087,2.22,2.545,2.545,0,0,1-.778.37,2.944,2.944,0,0,1-2.407-.57c-.038-.03-.077-.05-.116-.08-.831-.54-1.247-.81-1.3-1.29s.332-.85,1.094-1.61Z" transform="translate(-740 -8130)" fill="#fff"/>
        `;
    }

    // reset volume 
    volumeFiller.style.width = `${audio.volume * 100}%`;

    play.addEventListener('click', playAudio);
    pause.addEventListener('click', pauseAudio);
    previous.addEventListener('click', previousAudio);
    next.addEventListener('click', nextAudio);
    stop.addEventListener('click', stopAudio);
    volumeSpace.addEventListener('click', setVolume);
    volume.addEventListener('dblclick', muteAudio);

    audio.addEventListener('timeupdate', updateProgress);
    progressSpace.addEventListener('click', setProgress);
}

