const canvas = document.getElementById('lienzoCorazon');
const ctx = canvas.getContext('2d');

let width, height, cx, cy, scale;

const frase = "I love you"; 
const colorBase = "0, 0, 128";
const capas = 6;

const spritesTexto = [];

function preRenderizarTextos() {
    spritesTexto.length = 0; 
    
    spritesTexto.push(crearSpriteTexto(0, 0.9)); 

    for (let i = 1; i <= capas; i++) {
        let desenfoque = i * 0.8;
        let opacidad = 0.8 - (i * 0.12);
        spritesTexto.push(crearSpriteTexto(desenfoque, opacidad));
    }
}

function crearSpriteTexto(desenfoque, opacidad) {
    const offCanvas = document.createElement('canvas');
    const oCtx = offCanvas.getContext('2d');
    
    offCanvas.width = 120; 
    offCanvas.height = 30; 
    
    oCtx.font = "bold 15px monospace"; 
    oCtx.textBaseline = "middle";
    oCtx.textAlign = "center";
    
    if (desenfoque > 0) {
        oCtx.filter = `blur(${desenfoque}px)`;
    }
    oCtx.fillStyle = `rgba(${colorBase}, ${opacidad})`;
    
    oCtx.fillText(frase, offCanvas.width / 2, offCanvas.height / 2);
    
    return offCanvas;
}

function resize() {
    width = window.innerWidth;
    height = window.innerHeight;
    canvas.width = width;
    canvas.height = height;
    cx = width / 2;
    cy = height / 2;
    scale = Math.min(width, height) / 45; 
    
    preRenderizarTextos(); 
}

window.addEventListener('resize', resize);
resize();

function obtenerPuntoCorazon(t) {
    const x = 16 * Math.pow(Math.sin(t), 3);
    const y = -(13 * Math.cos(t) - 5 * Math.cos(2 * t) - 2 * Math.cos(3 * t) - Math.cos(4 * t));
    return { x: x * scale, y: y * scale };
}

let offsetTiempo = 0;

function animar() {
    ctx.clearRect(0, 0, width, height);

    const cantidadPasos = 65; 
    offsetTiempo -= 0.004; 

    ctx.save();
    ctx.translate(cx, cy);
    ctx.rotate(-15 * Math.PI / 180); 

    for (let i = 0; i < cantidadPasos; i++) {
        let t = (i / cantidadPasos) * Math.PI * 2 + offsetTiempo;
        let punto = obtenerPuntoCorazon(t);

        let ladoBase = Math.sin((i / cantidadPasos) * Math.PI * 2);

        if (ladoBase > 0) {
            for (let capa = capas; capa >= 0; capa--) {
                let sprite = spritesTexto[capa];
                
                let despX = capa * 4; 
                let despY = capa * 1.5; 

                ctx.save();
                ctx.translate(punto.x + despX, punto.y + despY);
                ctx.drawImage(sprite, -sprite.width / 2, -sprite.height / 2);
                ctx.restore();
            }
        } 
        else {
            let spriteNitido = spritesTexto[0];
            ctx.save();
            ctx.translate(punto.x, punto.y);
            ctx.drawImage(spriteNitido, -spriteNitido.width / 2, -spriteNitido.height / 2);
            ctx.restore();
        }
    }

    ctx.restore();
    requestAnimationFrame(animar);
}

animar();