import canvas from "./canvas.js";
import Draw from "./draw.js";
import { delta_time } from "./main.js";
import util from "./util.js";

export default class MusicSheet {
    static beats_per_measure = 4;
    static sheet_width = 300;
    static left = canvas.width/2 - this.sheet_width/2;
    static top = 50;
    static measures = 2;
    static bar_spacing = 200;
    static bpm = 340;
    static playing = false;
    static using_metronome = true;
    /**@type {HTMLAudioElement} */
    static metronome_sound = new Audio("https://cdn.freesound.org/previews/483/483600_6436863-lq.mp3");
    static pointer = {
        x:0,
        y:0,
        get_spd:()=>{
            return (this.bar_spacing * delta_time * this.bpm)/(this.beats_per_measure*60000);
        },
    }
    

    static get_height() {
        return this.measures * this.bar_spacing;
    }

    static get_bottom() {
        return this.top + this.get_height();
    }

    static update() {
        if (this.playing) {
            this.handle_play();
            
            if (this.using_metronome) {
                this.handle_metronome();
            }
        }
        
    }

    static handle_play() {
        this.pointer.y = util.clamp(this.pointer.y+this.pointer.get_spd(),0,this.get_height());
        if (this.pointer.y>=this.get_height()) {
            this.playing = false;
        } 
    }

    static handle_metronome() {
        const leeway = this.bpm/60;
        if ((this.pointer.y>leeway) && (Math.round(this.pointer.y)%this.get_beat_spacing()<=leeway)) {
            this.metronome_sound.play();
        }
    }

    static draw() {
        this.draw_bar_lines();
        this.draw_beat_lines();
        this.draw_pointer();
    }

    static draw_bar_lines() {
        for (let i=0; i<=this.measures; i++) {
            let x1 = this.left;
            let x2 = x1 + this.sheet_width;
            let y = i * this.bar_spacing + this.top;

            //default color
            let color = "black";

            //starting color
            if (i==0) {
                color = "green";
            }

            //ending color
            if (i==this.measures) {
                color = "red";
            }

            Draw.line(x1,y,x2,y,color,1.5);
        }
    }

    static get_beat_spacing() {
        return this.bar_spacing/(this.beats_per_measure);
    }

    static draw_beat_lines() {
        for (let i=0; i<this.measures; i++) {
            for (let j=0; j<this.beats_per_measure; j++) {
                let x1 = this.left;
                let x2 = x1 + this.sheet_width;
                let spacing = this.get_beat_spacing();
                let y = (i*this.bar_spacing) + ((j+1) * spacing) + this.top;
                
                Draw.line(x1,y,x2,y,"black",.5);
            }
        }
    }
    
    static draw_pointer() {
        let x = this.pointer.x + this.left - 30;
        let y = this.pointer.y + this.top;
        Draw.circle(x, y,7,"cyan",true);
    }

    static play() {
        this.restart();
        this.playing = true;
    }

    static pause() {
        this.playing = false;
    }

    static restart() {
        this.pause();
        this.pointer.y = 0;
    }

}
