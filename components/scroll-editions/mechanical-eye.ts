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

// The luminous disc folds into a diamond before its four sides curve inward.
function aperture(ctx: CanvasRenderingContext2D, radius: number, exponent: number) {
    ctx.beginPath();
    for (let i = 0; i <= 192; i++) {
        const angle = (i * Math.PI) / 96;
        const x = Math.cos(angle),
            y = Math.sin(angle);
        const r = radius / (Math.abs(x) ** exponent + Math.abs(y) ** exponent) ** (1 / exponent);
        const px = 360 + x * r,
            py = 203 + y * r;
        if (i === 0) ctx.moveTo(px, py);
        else ctx.lineTo(px, py);
    }
    ctx.closePath();
    ctx.fill();
}

const glints = Array.from({ length: 205 }, (_, i) => ({
    x: noise(i * 3) * 720,
    y: noise(i * 3 + 1) * 406,
    radius: 0.55 + 7 * noise(i * 3 + 2) ** 4,
}));

// Fragment positions are seeded once. Seeking backwards reconstructs the same field.
const fragments = Array.from({ length: 3500 }, (_, i) => {
    const angle = noise(i + 700) * Math.PI * 2;
    const cx = Math.cos(angle),
        cy = Math.sin(angle);
    const radial =
        (168 * Math.sqrt(noise(i * 3 + 1))) / (Math.abs(cx) ** 0.59 + Math.abs(cy) ** 0.59) ** (1 / 0.59);
    const glint = glints[i % glints.length];
    const central = i < 1900;
    return {
        x: central ? 360 + cx * radial : glint.x + (noise(i + 456) - 0.5) * glint.radius,
        y: central ? 203 + cy * radial : glint.y + (noise(i + 550) - 0.5) * glint.radius,
        vx: (noise(i + 860) - 0.5) * (central ? 130 : 65),
        vy: (noise(i + 659) - 0.5) * (central ? 105 : 63),
        size: 0.55 + 3.8 * noise(i + 987) ** 2,
        alpha: 0.2 + 0.75 * noise(i + 833),
        tint: i % 4 ? "#d4c9c1" : "#aa9087",
    };
});

export function paintLens(canvas: HTMLCanvasElement, f: number) {
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    ctx.clearRect(0, 0, 900, 508);
    ctx.save();
    ctx.scale(1.25, 1.25);
    const disperse = ease(f, 155, 164);
    if (f < 135) {
        ctx.save();
        ctx.translate(360, 203);
        const zoom = 1 + 0.18 * ease(f, 88, 101) + 0.62 * ease(f, 98, 112);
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
        if (f < 106) {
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
            disk(ctx, look, 0, 46, "#100d09");
            disk(ctx, look - 36, -46, 8, "#ddd7c9");
        }
        const lidOpening = ease(f, 13, 34),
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
    if (f >= 106 && f < 165) {
        const change = ease(f, 137, 147);
        const radius = 175 + 33 * ease(f, 105, 115) - 40 * ease(f, 119, 131);
        const exponent = 2 - ease(f, 112, 122) - 0.41 * ease(f, 122, 132);
        ctx.fillStyle = `rgb(${152 + 58 * change} ${103 + 88 * change} ${79 + 100 * change})`;
        ctx.globalAlpha = 1 - disperse;
        aperture(ctx, radius, exponent);
    }
    ctx.restore();
    ctx.globalCompositeOperation = "destination-in";
    ctx.drawImage(atlas(), 0, 0);
    ctx.globalCompositeOperation = "source-over";

    ctx.save();
    ctx.scale(1.25, 1.25);
    const stars = ease(f, 121, 145) * (1 - disperse);
    if (stars > 0) {
        for (let i = 0; i < glints.length; i++) {
            const { x, y, radius } = glints[i];
            ctx.globalAlpha = 0.37 * stars;
            ctx.fillStyle = "#d98667";
            star(ctx, x, y, radius * 1.8 * stars + 0.38);
            ctx.globalAlpha = stars;
            ctx.fillStyle = i % 4 ? "#f3c0a8" : "#fff1ce";
            star(ctx, x, y, radius * stars + 0.3);
        }
    }
    if (disperse > 0) {
        const flight = ease(f, 156, 181);
        const opacity = disperse * (1 - ease(f, 166, 186));
        for (const { x, y, vx, vy, size, alpha, tint } of fragments) {
            ctx.globalAlpha = opacity * alpha;
            ctx.fillStyle = tint;
            ctx.fillRect(x + vx * flight, y + vy * flight, size, size * 0.76);
        }
    }
    ctx.restore();
}
