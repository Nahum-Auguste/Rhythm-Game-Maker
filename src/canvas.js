/**
 * @type {HTMLCanvasElement} canvas
 */
const canvas = document.getElementById("canvas");
canvas.width = 1000;
canvas.height = 1000;
export default canvas;

/**
 * @type {CanvasRenderingContext2D}
 */
export const ctx = canvas.getContext("2d");
