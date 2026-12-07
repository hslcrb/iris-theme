// All geometry is evaluated from scroll position. The offscreen atlas holds type alone.
let typeAtlas: HTMLCanvasElement | undefined;
const symbols = "0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ$#*@+.,:=";
function noise(i: number) {
    const n = Math.sin(i * 197.37 + 3.14) * 43758.5453;
    return n - Math.floor(n);
}
function ease(t: number, a: number, b: number) {
    const u = Math.min(1, Math.max(0, (t - a) / (b - a)));
    return u * u * (3 - 2 * u);
}
function atlas() {
    if (typeAtlas) return typeAtlas;
    typeAtlas = document.createElement("canvas");
    typeAtlas.width = 900;
    typeAtlas.height = 508;
    const ctx = typeAtlas.getContext("2d");
    if (ctx) {
        ctx.fillStyle = "white";
        ctx.font = "4.15px monospace";
        ctx.textBaseline = "top";
        for (let y = 0; y < 508; y += 4.4) {
            let line = "";
            for (let x = 0; x < 367; x++) line += symbols[Math.floor(noise(x + y * 53) * symbols.length)];
            ctx.fillText(line, 0, y);
        }
    }
    return typeAtlas;
}
function star(ctx: CanvasRenderingContext2D, x: number, y: number, r: number) {
    ctx.beginPath();
    ctx.moveTo(x, y - r);
    ctx.quadraticCurveTo(x + r * 0.05, y - r * 0.05, x + r, y);
    ctx.quadraticCurveTo(x + r * 0.05, y + r * 0.05, x, y + r);
    ctx.quadraticCurveTo(x - r * 0.05, y + r * 0.05, x - r, y);
    ctx.quadraticCurveTo(x - r * 0.05, y - r * 0.05, x, y - r);
    ctx.fill();
}
function disk(ctx: CanvasRenderingContext2D, x: number, y: number, r: number, color: string | CanvasGradient) {
    ctx.fillStyle = color;
    ctx.beginPath();
    ctx.arc(x, y, r, 0, Math.PI * 2);
    ctx.fill();
}

export function paintLens(canvas: HTMLCanvasElement, f: number) {
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    ctx.clearRect(0, 0, 900, 508);
    ctx.save();
    ctx.scale(1.25, 1.25);
    const stars = ease(f, 118, 138),
        disperse = ease(f, 151, 174);
    if (f < 135) {
        ctx.save();
        ctx.translate(360, 203);
        const zoom = 1 + 2.8 * ease(f, 94, 116);
        ctx.scale(zoom, zoom);
        ctx.globalAlpha = ease(f, 0, 8) * (1 - ease(f, 119, 133));
        ctx.fillStyle = "#a49b91";
        ctx.beginPath();
        ctx.roundRect(-241, -181, 482, 362, 64);
        ctx.fill();
        ctx.fillStyle = "#1a1614";
        ctx.fillRect(-184, -176, 4, 352);
        ctx.fillRect(180, -176, 4, 352);
        for (const x of [-209, 209])
            for (const y of [-130, 130]) {
                disk(ctx, x, y, 11, "#130f0e");
                disk(ctx, x - 1, y - 1, 6, "#8b7d75");
                ctx.save();
                ctx.translate(x, y);
                ctx.rotate(-0.6);
                ctx.fillStyle = "#28201b";
                ctx.fillRect(-7, -1.5, 14, 3);
                ctx.restore();
            }
        ctx.save();
        ctx.beginPath();
        ctx.arc(0, 0, 169, 0, Math.PI * 2);
        ctx.clip();
        ctx.fillStyle = "#241913";
        ctx.fillRect(-170, -170, 340, 340);
        const look = -58 * (ease(f, 39, 51) - ease(f, 55, 65)) + 60 * (ease(f, 56, 67) - ease(f, 68, 81));
        const iris = ctx.createRadialGradient(look - 15, -15, 27, look, 0, 131);
        iris.addColorStop(0, "#cb9c82");
        iris.addColorStop(0.55, "#c18a6b");
        iris.addColorStop(0.78, "#895b4e");
        iris.addColorStop(0.93, "#624136");
        iris.addColorStop(1, "#251c19");
        disk(ctx, look, 0, 131, iris);
        for (let i = 0; i < 180; i++) {
            const a = (i * Math.PI) / 90,
                outer = 94 + 34 * noise(i),
                inner = 47 + 26 * noise(i + 300);
            ctx.strokeStyle = i % 2 ? "#af806d" : "#634734";
            ctx.lineWidth = 1;
            ctx.beginPath();
            ctx.moveTo(look + Math.cos(a) * inner, Math.sin(a) * inner);
            ctx.lineTo(look + Math.cos(a + 0.07) * outer, Math.sin(a + 0.06) * outer);
            ctx.stroke();
        }
        disk(ctx, look, 0, 46 * (1 - ease(f, 98, 109)), "#100d09");
        disk(ctx, look - 36, -46, 8, "#ddd7c9");
        const lidOpening = ease(f, 13, 34) * (1 - ease(f, 100, 111)),
            gap = 145 * lidOpening;
        ctx.fillStyle = "#9c6851";
        ctx.fillRect(-165, -176, 330, 176 - gap);
        ctx.fillRect(-165, gap, 330, 176 - gap);
        ctx.strokeStyle = "#dab8a0";
        ctx.beginPath();
        ctx.moveTo(-165, -gap);
        ctx.lineTo(165, -gap);
        ctx.stroke();
        ctx.restore();
        ctx.restore();
    }
    if (stars > 0) {
        ctx.globalAlpha = stars;
        for (let i = 0; i < 190; i++) {
            const x = noise(i * 3) * 720,
                y = noise(i * 3 + 1) * 406;
            ctx.fillStyle = i % 4 ? "#d5a58d" : "#fff4d9";
            star(ctx, x, y, (0.45 + noise(i * 3 + 2) ** 3 * 5) * stars);
        }
        ctx.globalAlpha = stars * (1 - disperse);
        ctx.fillStyle = f > 141 ? "#cfb9aa" : "#b4866f";
        star(ctx, 360, 203, 167);
        ctx.globalAlpha = disperse * (1 - ease(f, 166, 184));
        for (let i = 0; i < 1400; i++) {
            const a = noise(i * 3) * Math.PI * 2;
            const axis = Math.pow(Math.max(Math.abs(Math.cos(a)), Math.abs(Math.sin(a))), 10);
            const r = (32 + 140 * axis) * Math.sqrt(noise(i * 3 + 1)) * (1 + 1.5 * disperse);
            const x = 360 + Math.cos(a) * r + (noise(i + 200) - 0.5) * 99 * disperse;
            const y = 203 + Math.sin(a) * r + (noise(i + 800) - 0.5) * 99 * disperse;
            ctx.fillStyle = i % 3 ? "#e1ccc0" : "#b79078";
            ctx.fillRect(x, y, 1.3 + noise(i) * 3, 1.8);
        }
    }
    ctx.restore();
    ctx.globalCompositeOperation = "destination-in";
    ctx.drawImage(atlas(), 0, 0);
    ctx.globalCompositeOperation = "source-over";
}
