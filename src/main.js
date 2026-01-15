import { ctx } from "./canvas.js";
import MusicSheet from "./music-sheet.js";

const start_button = document.getElementById("start-button");
const pause_button = document.getElementById("pause-button");
const restart_button = document.getElementById("restart-button");
const status_element = document.getElementById("status");

start_button.addEventListener("click",()=>{
    MusicSheet.play();
})

pause_button.addEventListener("click",()=>{
    MusicSheet.pause();
})

restart_button.addEventListener("click",()=>{
    MusicSheet.restart();
})

const loop_spd = 10;//ms inbetween each frame

let last_time = Date.now();
export let delta_time = 0;
function loop() {
    updateHTML();
    MusicSheet.update();
    draw();

    const current_time = Date.now();
    delta_time = current_time - last_time;
    last_time = current_time;
    
    requestAnimationFrame(loop); 
    
}
loop();

function updateHTML() {
    status_element.innerText = "Playing: " + MusicSheet.playing;
}

function draw() {
    ctx.clearRect(0,0,canvas.width,canvas.height);

    //Draw background
    ctx.fillStyle = "rgba(255, 255, 255, 0.71)";
    ctx.fillRect(0,0,canvas.width,canvas.height);

    //Draw music sheet
    MusicSheet.draw();
}