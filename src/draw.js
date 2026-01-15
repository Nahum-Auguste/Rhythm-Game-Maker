import { ctx } from "./canvas.js";

export default class Draw {

    static line(x1,y1,x2,y2,color='black', lineWidth = 1) {
        ctx.strokeStyle = color;
        ctx.beginPath();
        ctx.moveTo(x1,y1);
        ctx.lineTo(x2,y2);
        ctx.lineWidth = lineWidth;
        ctx.stroke();
        ctx.closePath();
    }

    static circle(x,y,size=2,color="black",border = false) {
        if (border) {
            ctx.strokeStyle = "black";
            ctx.lineWidth = size-1;
            ctx.beginPath();
            ctx.arc(x,y,size,0,Math.PI*2);
            ctx.stroke();
            ctx.closePath();
        }

        ctx.fillStyle = color;
        ctx.arc(x,y,size,0,Math.PI*2);
        ctx.fill();

        
    }
}




