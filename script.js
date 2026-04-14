let play = document.getElementById("play")
let progressBar = document.getElementById("progressBar")
let audio = new Audio('Audio/1.mp3') // this Audio is an object 

let currentSong = 1

play.addEventListener("click", () => {
  if (audio.paused || audio.currentTime == 0) { // paused and currentTime are properties of Audio
    audio.play()   // play is a method of Audio object
    play.classList.remove("fa-circle-play") // this classList.remove is removing the html applied play icon
    play.classList.add("fa-circle-pause")
  }
  else {
    audio.pause()
    play.classList.remove("fa-circle-pause")
    play.classList.add("fa-circle-play")

  }
})

audio.addEventListener("timeupdate", () => {
  let progress = (audio.currentTime / audio.duration) * 100 // finding percentage of audio progress
  progressBar.value = progress
  progressBar.style.background = `linear-gradient(to right, #20f25f ${progress}% , #333 ${progress}% )`
})

progressBar.addEventListener("input", function () {   // usually arrow function is used in eventListener but to use 'this' we use function
  let value = this.value
  this.style.background = `linear-gradient(to right, #20f25f ${value}% , #333 ${value}% )`
  audio.currentTime = (progressBar.value * audio.duration) / 100
})

makeAllPlay = () => {
  playMusic.forEach((element) => {
    element.classList.remove("fa-circle-pause")
    element.classList.add("fa-circle-play")
  }
  )
}


let allMusic = Array.from(document.getElementsByClassName("music-card"))

songs = [
  { songName: 'Majboor', songDes: 'Sheheryar Rehan,Zoha Waseem', songImage: 'assests/songs-cover/1.jfif', songPath: 'Audio/1.mp3' },
  { songName: 'Khasara', songDes: 'Abdul Hannan,Samar Jafri', songImage: 'assests/songs-cover/2.jfif', songPath: 'Audio/2.mp3' },
  { songName: 'Jealous', songDes: '9mice,Egor Kreed,тёмный принц,madk1d', songImage: 'assests/songs-cover/3.jfif', songPath: 'Audio/3.mp3' },
  { songName: 'Bairan', songDes: 'Banjaare', songImage: 'assests/songs-cover/4.jfif', songPath: 'Audio/4.mp3' },
  { songName: 'Hum', songDes: 'Murtaza Qizilbash', songImage: 'assests/songs-cover/5.jfif', songPath: 'Audio/5.mp3' },
  { songName: 'Jhol', songDes: 'Maanu,Annural Khalid', songImage: 'assests/songs-cover/6.jfif', songPath: 'Audio/6.mp3' },
  { songName: 'Gal Sun', songDes: 'Sabat Batin,Rackstar', songImage: 'assests/songs-cover/7.jfif', songPath: 'Audio/7.mp3' },
  { songName: 'Apt', songDes: 'Rose', songImage: 'assests/songs-cover/8.jpg', songPath: 'Audio/8.mp3' },
  { songName: 'Winter-Bear', songDes: 'BTS-V', songImage: 'assests/songs-cover/9.png', songPath: 'Audio/9.mp3' },
  { songName: 'Kahani Suno 2.0', songDes: 'Kaifi Khalil', songImage: 'assests/songs-cover/10.jpg', songPath: 'Audio/10.mp3' },
  { songName: 'Rangrez', songDes: 'Lakhwinder', songImage: 'assests/songs-cover/11.jpg', songPath: 'Audio/11.mp3' },
  { songName: 'Normal', songDes: 'BTS', songImage: 'assests/songs-cover/12.jfif', songPath: 'Audio/12.mp3' }
]

order = [...songs]

allMusic.forEach((element, i) => {
  element.getElementsByTagName("img")[0].src = songs[i].songImage;
  element.getElementsByClassName("img-title")[0].innerText = songs[i].songName
  element.getElementsByClassName("img-description")[0].innerText = songs[i].songDes
})

let shuffle = document.getElementById("shuffle");
let repeat = document.getElementById("repeat");
let nowBar = document.querySelector(".now-bar");

let songOnRepeat = false;
let songOnShuffle = false;

function shuffleSongs(originalOrder) {
  order = [...originalOrder]
  for (let i = order.length-1; i >0; i--){
    let j = Math.floor((Math.random())* (i+1))
    [order[i],order[j]] = [order[j],order[i]]
  }
  return order
}

shuffle.addEventListener("click",() => {
  if(!songOnShuffle){
    songOnShuffle=true;
    songOnRepeat=false;
    shuffle.classList.add("active");
    repeat.classList.remove("active");

    order = shuffleSongs(songs)
    }else{
      songOnShuffle=false;
      shuffle.classList.remove("active")

      order = songs
    }
})

repeat.addEventListener("click",() => {
  if(!songOnRepeat){
    songOnRepeat=true;
    songOnShuffle=false;
    repeat.classList.add("active");
    shuffle.classList.remove("active");

    }
    else{
      songOnRepeat=false;
      repeat.classList.remove("active")
    }
})

let playMusic = Array.from(document.getElementsByClassName("playMusic"))
playMusic.forEach((elements) => {
  elements.addEventListener("click", (e) => {
    makeAllPlay();
    e.target.classList.remove("fa-circle-play");
    e.target.classList.add("fa-circle-pause");
    play.classList.remove("fa-circle-play")
    play.classList.add("fa-circle-pause")

    index = parseInt(e.target.id);
    currentSong = index;
    audio.src = `Audio/${index}.mp3`;
    audio.currentTime = 0;
    audio.play()
    updateNowBar()
  })
})

playNextSong = () => {
  if(!songOnRepeat){
    let nextSong = (currentSong + 1) % playMusic.length; // playMusic means all green button
    currentSong = nextSong == 0 ? 12 : nextSong;
    audio.src = order[currentSong-1].songPath;  // order array or cuurent -1 indexing ka kam kr ri ha
    audio.currentTime = 0;
    audio.play();
    updateNowBar();
  }
  else{
    audio.src = order[currentSong-1].songPath;  // order array or cuurent -1 indexing ka kam kr ri ha
    audio.currentTime = 0;
    audio.play()
    updateNowBar();
  }
}

playPrevSong = () => {
  let prevSong = (currentSong - 1);
  currentSong = prevSong == 0 ? 12 : prevSong;
  audio.src = `Audio/${currentSong}.mp3`;
  audio.currentTime = 0;
  audio.play();
  updateNowBar()
}

function updateNowBar() {
  nowBar.getElementsByTagName("img")[0].src = order[currentSong-1].songImage;
  nowBar.getElementsByClassName("img-title-info")[0].innerText = order[currentSong-1].songName
  nowBar.getElementsByClassName("img-des-info")[0].innerText = order[currentSong-1].songDes
}

let forward = document.getElementById("forward")
backward = document.getElementById("backward")

forward.addEventListener("click", () => {
  playNextSong()
})

audio.addEventListener("ended", () => {
  playNextSong()
})

backward.addEventListener("click", () => {
  playPrevSong()
})