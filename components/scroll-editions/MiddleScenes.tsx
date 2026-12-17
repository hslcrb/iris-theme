"use client";

import { useEffect, useRef, useState } from "react";
import { useSceneSeek } from "./useSceneSeek";
import { AtlasObject } from "./AtlasObject";
import { atlasWorks } from "./atlas-works";
import { paintLens } from "./mechanical-eye";
import "./middle-scenes.css";

type Scene = { progress: number; active: boolean };
const photo = (name: string) => `/images/scroll-editions/middle/${name}.webp`;
const background = (name: string) => ({ backgroundImage: `url("${photo(name)}")` });
const clamp = (value: number) => Math.max(0, Math.min(1, value));
function phase(value: number, from: number, to: number) {
    const t = clamp((value - from) / (to - from));
    return t * t * (3 - 2 * t);
}
function curve(value: number, points: readonly (readonly [number, number])[]) {
    for (let i = 1; i < points.length; i++) {
        const [from, a] = points[i - 1];
        const [to, b] = points[i];
        if (value <= to) return a + (b - a) * phase(value, from, to);
    }
    return points[points.length - 1][1];
}
const prints = "/third-portfolio/motion-atlas/prints/";
const views = [
    ["Woljeonggyo", "woljeonggyo.webp", "Dusk at the bridge", "Gyeongju · 3D still"],
    ["Songdaemal", "songdaemal.webp", "Light on the reef", "Gyeongju · 3D still"],
    ["Gwangan Bridge", "boat.webp", "From the boat", "Busan · Photograph"],
    ["ASCII LAND", "gwangan.jpg", "A sky in type", "Busan · Reconstruction"],
];
const viewImage = (file: string) => ({ backgroundImage: `url("${prints + file}")` });

function Tower() {
    return (
        <svg viewBox="0 0 60 400" preserveAspectRatio="none" aria-hidden="true">
            <defs>
                <linearGradient id="me-tower-steel">
                    <stop stopColor="#101931" />
                    <stop offset=".19" stopColor="#555676" />
                    <stop offset=".32" stopColor="#272d50" />
                    <stop offset=".65" stopColor="#1c2545" />
                    <stop offset=".9" stopColor="#80768b" />
                    <stop offset="1" stopColor="#fbaf8f" />
                </linearGradient>
                <linearGradient id="me-tower-crown" x2="0" y2="1">
                    <stop stopColor="#fff4ab" />
                    <stop offset=".5" stopColor="#ffc089" />
                    <stop offset="1" stopColor="#754855" />
                </linearGradient>
                <pattern id="me-tower-glass" width="8" height="4.2" patternUnits="userSpaceOnUse">
                    <path d="M0 4H8 M2 0V4" stroke="#e4c9aa" opacity=".5" strokeWidth=".55" />
                    <path d="M5 0v2.8" stroke="#7186a8" strokeWidth="1" />
                </pattern>
            </defs>
            <path d="M13 12Q30 2 47 12L52 400H8Z" fill="url(#me-tower-steel)" />
            <path d="M13 12Q30 2 47 12L52 400H8Z" fill="url(#me-tower-glass)" />
            <path d="M13 12Q30 0 47 11L47 21Q29 11 13 22Z" fill="url(#me-tower-crown)" />
            <path d="M13 22Q31 14 47 21" stroke="#ffc77f" fill="none" />
        </svg>
    );
}

export function Five({ progress: p, active }: Scene) {
    const seek = useSceneSeek();
    const [detail, setDetail] = useState<number | null>(null);
    const frame = p * 209;
    const room = phase(frame, 145, 167);
    const reveal = phase(frame, 0, 36);
    const title = phase(frame, 47, 69) * (1 - phase(frame, 116, 132));
    const nav = phase(frame, 24, 33);
    const cards = phase(frame, 158, 175);
    const selected = detail === null ? null : views[detail];
    return (
        <div className="me-stage me-estate">
            <div className="me-estate-backdrop" style={{ opacity: 1 - room }} />
            <div className="me-estate-floor" style={{ opacity: room }} />
            <div
                className="me-view"
                style={{
                    width: `${100 - 51 * room}%`,
                    height: `${100 - 29 * room}%`,
                    top: `${room * 7}%`,
                    transform: `translate(-50%, ${(1 - reveal) * 32}%) scale(${1 + 0.13 * phase(frame, 130, 145) * (1 - room)})`,
                }}
            >
                <div className="me-city" />
                <div className="me-tower"><Tower /><AtlasObject subject="tower" active={active} pose={p} /></div>
                <div className="me-view-pane" style={{ opacity: room }} />
            </div>
            <div
                className="me-person"
                style={{ opacity: room, transform: `translateX(-50%) scale(${2.8 - 1.8 * room})` }}
                aria-hidden="true"
            >
                <svg viewBox="0 0 38 118">
                    <path
                        d="M15 14q-5-12 3-13 9-1 7 11l-2 4 6 3q7 2 7 13l-2 31-5 2-4 50h-6l-1-44-4 44H9l1-51-4-2L2 38q-2-14 7-18l7-4z"
                        fill="#0b0b1a"
                        stroke="#80586b"
                        strokeWidth=".7"
                    />
                </svg>
            </div>
            <div className="me-stairs" style={{ opacity: room }} aria-hidden="true">
                {[0, 1, 2, 3].map((i) => (
                    <i key={i} style={{ width: `${54 + i * 14}%` }} />
                ))}
            </div>
            <div className="me-estate-head" style={{ opacity: nav }} inert={nav < 0.4}>
                <strong>IRIS</strong>
                <div>
                    {["Skyline", "Light", "Views", "Bridge"].map((s, i) => (
                        <button
                            key={s}
                            onClick={() => {
                                setDetail(i === 3 ? 0 : null);
                                seek([0.42, 0.49, 0.87, 0.89][i]);
                            }}
                        >
                            {s}
                        </button>
                    ))}
                </div>
                <span>◎ &nbsp; 05</span>
            </div>
            <div
                className="me-estate-notes"
                style={{ opacity: phase(frame, 76, 88) * (1 - phase(frame, 115, 127)) }}
            >
                <i style={viewImage("woljeonggyo.webp")} />
                <span>
                    Walk to the
                    <br />
                    sea.
                </span>
                <small>
                    In my model of Gyeongju, I wanted to walk from a tiled roof to the coast. I kept pulling
                    the camera back until I could see the route.
                </small>
            </div>
            <div className="me-invest" style={{ opacity: title, transform: `translateY(${(1 - title) * 45}%)` }}>
                <em>Read the</em>
                <div>
                    SKY<span>LINE</span>
                </div>
            </div>
            {views.map(([name, img, caption, medium], i) => (
                <button
                    key={name}
                    className={`me-house me-house-${i}`}
                    style={{ opacity: cards, transform: `translateX(${(i % 2 ? 1 : -1) * (1 - cards) * 200}%)` }}
                    tabIndex={cards > 0.8 ? 0 : -1}
                    onClick={() => setDetail(i)}
                >
                    <i style={viewImage(img)} />
                    <b>{name}</b>
                    <small>{caption}</small>
                    <span>{medium}</span>
                </button>
            ))}
            {selected && room > 0.9 && (
                <button
                    className="me-estate-detail"
                    onClick={() => setDetail(null)}
                    aria-label="Close image"
                >
                    <i style={viewImage(selected[1])} />
                    <strong>{selected[0]}</strong>
                    <span>{selected[2]} &nbsp; · &nbsp; Close ×</span>
                </button>
            )}
        </div>
    );
}

const prismKeys = [
    [0, 0.1],
    [8, 0.16],
    [16, 0.72],
    [27, 0.81],
    [42, 0.85],
    [51, 0.7],
    [59, 0.4],
    [67, 0.8],
    [76, 0.36],
    [84, 0.04],
    [105, -0.05],
    [118, 0.02],
    [127, 0.15],
    [135, 0.04],
    [143, 0.8],
    [153, 1],
    [160, 1],
] as const;
const palette = ["#ff3127", "#ff9123", "#fff328", "#8dff2a", "#0dffc6", "#12cfff", "#2075ff", "#5330ff"];
export function Six({ progress, active }: Scene) {
    const seek = useSceneSeek();
    const [point, setPoint] = useState<number | null>(null);
    const [panel, setPanel] = useState<"Docs" | "Palettes" | null>(null);
    const angle = clamp(curve(progress * 160, prismKeys) + (point ?? 0));
    const spread = 1 - phase(angle, 0.17, 0.53) + phase(angle, 0.9, 1) * 0.68;
    const entryX = 405 - angle * 67,
        entryY = 183 + angle * 123;
    const bounceX = 473 + angle * 17,
        bounceY = 179 + angle * 140;
    const exitX = 538 + angle * 32,
        exitY = 181 + angle * 82;
    const startY = 306 - angle * 620,
        endY = 241 - angle * 250;
    const light = `M-90 ${startY} L${entryX} ${entryY} L${bounceX} ${bounceY} L${exitX} ${exitY} L810 ${endY}`;
    return (
        <div
            className="me-stage me-prism"
            onPointerMove={(e) => {
                if (e.pointerType === "mouse") {
                    const b = e.currentTarget.getBoundingClientRect();
                    setPoint((0.5 - clamp((e.clientY - b.top) / b.height)) * 0.55);
                }
            }}
            onPointerLeave={() => setPoint(null)}
        >
            <div className="me-prism-header">
                <span>
                    ▲ &nbsp; / &nbsp; <b>iris</b>
                </span>
                <button aria-expanded={panel === "Docs"} onClick={() => setPanel(panel === "Docs" ? null : "Docs")}>
                    Docs
                </button>
                <button
                    aria-expanded={panel === "Palettes"}
                    onClick={() => setPanel(panel === "Palettes" ? null : "Palettes")}
                >
                    Palettes
                </button>
            </div>
            {panel && (
                <aside className="me-prism-panel">
                    <button onClick={() => setPanel(null)} aria-label="Close panel">
                        ×
                    </button>
                    <b>{panel}</b>
                    {panel === "Docs" ? (
                        <p>
                            I drew the beam in eight bands and placed it across a glass prism. Scroll to follow
                            its path, or choose a colour to jump to a frame.
                        </p>
                    ) : (
                        <div>
                            {palette.map((color, i) => (
                                <button
                                    key={color}
                                    aria-label={`Explore spectrum position ${i + 1}`}
                                    style={{ backgroundColor: color }}
                                    onClick={() => {
                                        setPoint(null);
                                        setPanel(null);
                                        seek((i + 1) / 10);
                                    }}
                                />
                            ))}
                        </div>
                    )}
                </aside>
            )}
            <div className="me-prism-copy">
                <h2>iris</h2>
                <p>
                    One ray of light,
                    <br />
                    eight bands of colour.
                </p>
                <small>IRIS &nbsp; / &nbsp; Light study &nbsp; 06</small>
                <hr />
                <small>Move up or down to bend the beam.</small>
            </div>
            <div className="me-prism-housing"><AtlasObject subject="prism" active={active} pose={angle} /></div>
            <svg className="me-prism-optics" viewBox="0 0 720 438" preserveAspectRatio="none" aria-hidden="true">
                <defs>
                    <linearGradient id="me-glass-a" x2=".92" y2=".95">
                        <stop stopColor="#9c9a98" stopOpacity=".64" />
                        <stop offset=".38" stopColor="#070a11" stopOpacity=".08" />
                        <stop offset=".67" stopColor="#242124" stopOpacity=".25" />
                        <stop offset="1" stopColor="#d1d3d8" stopOpacity=".6" />
                    </linearGradient>
                    <linearGradient id="me-glass-b" x2="0" y2="1">
                        <stop stopColor="#888" stopOpacity=".37" />
                        <stop offset=".48" stopColor="#0b0b15" stopOpacity=".48" />
                        <stop offset=".91" stopColor="#2a2832" stopOpacity=".55" />
                        <stop offset="1" stopColor="#b0b1b4" stopOpacity=".44" />
                    </linearGradient>
                    <filter id="me-prism-blur" x="-60%" y="-60%" width="220%" height="220%">
                        <feGaussianBlur stdDeviation="7" />
                    </filter>
                    <filter id="me-spectrum-blur" x="-15%" y="-35%" width="140%" height="170%">
                        <feGaussianBlur stdDeviation="3.5" />
                    </filter>
                </defs>
                <g className="me-glass-fallback">
                <path d="M477 64 624 319 331 319Z" fill="url(#me-glass-a)" stroke="#676568" strokeWidth="1.2" />
                <path d="M477 88 603 304 352 304Z" fill="url(#me-glass-b)" stroke="#363536" strokeWidth="3" />
                <path d="M331 319 352 304 603 304 624 319Z" fill="#94949e" opacity=".3" />
                <path
                    d="M477 64 468 108 446 116Z M331 317 375 284 356 315Z M557 315 572 299 551 301 539 316Z"
                    fill="#c1c1c4"
                    opacity=".42"
                />
                </g>
                <g style={{ mixBlendMode: "screen" }}>
                    <path
                        d={light}
                        fill="none"
                        stroke="#fff"
                        strokeWidth="12"
                        filter="url(#me-prism-blur)"
                        opacity=".8"
                    />
                    <path d={light} fill="none" stroke="#e4e4ec" strokeWidth="3.4" />
                    <g filter="url(#me-spectrum-blur)">
                        {palette.map((c, i) => {
                            const y = startY + i * spread * 31;
                            return (
                                <path
                                    key={c}
                                    d={`M-90 ${y} L${entryX} ${entryY + i * 0.9} L${bounceX} ${bounceY + i * 0.6} L${exitX} ${exitY + i * 0.4} L${bounceX} ${bounceY + i * 0.6 + 2} L${entryX} ${entryY + i * 0.9 + 2} L-90 ${y + 4 + spread * 35}Z`}
                                    fill={c}
                                />
                            );
                        })}
                    </g>
                    <path
                        d={`M${entryX} ${entryY + 6} L${entryX + 53} ${entryY + 130} L655 506`}
                        stroke="#492bff"
                        strokeWidth="8"
                        opacity={spread * 0.65}
                        filter="url(#me-spectrum-blur)"
                        fill="none"
                    />
                </g>
                <path
                    className="me-glass-fallback" d="M478 64 622 318 M333 318 466 88"
                    stroke="#bbb6bd"
                    strokeWidth="1.1"
                    fill="none"
                    opacity=".6"
                />
            </svg>
        </div>
    );
}

// Use photographs, renders and process plates in pairs. The index opens the corresponding work.
const works = atlasWorks.flatMap(work => work.pair.flatMap(print =>
    print.src && !print.src.endsWith(".png") ? [{ title: print.caption, url: print.src, work }] : [],
));
const orbitTiles = Array.from({ length: 32 }, (_, i) => {
    const y = 1 - (2 * (i + 0.5)) / 32;
    return { y, r: Math.sqrt(1 - y * y), angle: i * Math.PI * (3 - Math.sqrt(5)) };
});
export function Seven({ progress: p, active }: Scene) {
    const seek = useSceneSeek();
    const frame = p * 209;
    const opening = 1 - phase(frame, 39, 54);
    const cluster = curve(frame, [
        [0, 1],
        [31, 1],
        [51, 0.15],
        [62, 1],
        [81, 1],
        [94, 0.02],
    ]);
    const orbitOpacity = phase(frame, 12, 31) * (1 - phase(frame, 85, 94));
    const grid = phase(frame, 93, 100) * (1 - phase(frame, 134, 141));
    const statement = phase(frame, 136, 142) * (1 - phase(frame, 189, 198));
    const about = phase(frame, 186, 202);
    const shift = phase(frame, 115, 134);
    const sphere = phase(frame, 144, 157);
    return (
        <div className="me-stage me-orbit">
            <span
                className="me-orbit-mark"
                style={{ opacity: (1 - phase(frame, 15, 26)) * (0.3 + 0.7 * phase(frame, 0, 8)) }}
            >
                IRIS
            </span>
            <div
                className="me-orbit-sides"
                style={{
                    opacity:
                        phase(frame, 6, 13) * (1 - phase(frame, 40, 51)) +
                        phase(frame, 55, 64) * (1 - phase(frame, 79, 89)),
                }}
            >
                <span>Suwon, Korea</span>
                <span>Hose Rhee · Design &amp; code</span>
            </div>
            <div className="me-orbit-space" style={{ opacity: orbitOpacity }}>
                {orbitTiles.map(({ angle, y, r }, i) => {
                    const theta = angle + frame * 0.044,
                        z = Math.cos(theta) * r;
                    const orbitX = Math.sin(theta) * r * (19 + opening * 3) * cluster,
                        orbitY = y * 28 * cluster;
                    return (
                        <div
                            key={i}
                            className="me-orbit-tile"
                            style={{
                                left: `${50 + orbitX}%`,
                                top: `${50 + orbitY}%`,
                                width: `${(2.5 + (z + 1) * 2.4) * (1 - 0.14 * opening)}%`,
                                zIndex: Math.round((z + 1) * 100),
                                opacity: phase(frame, 12 + i * 0.6, 20 + i * 0.6) * (0.53 + (0.47 * (z + 1)) / 2),
                                backgroundImage: `url("${works[i % works.length].url}")`,
                            }}
                        />
                    );
                })}
            </div>
            <div
                className="me-grid-reel"
                style={{ opacity: grid, transform: `translateY(-${shift * 93}cqh)` }}
                inert={grid < 0.2}
            >
                <small>Choose a print to open the project.</small>
                <div>
                    {works.map(({title, url, work}) => (
                        <a key={title} href={work.href} target="_blank" rel="noopener noreferrer">
                            <i style={{ backgroundImage: `url("${url}")` }} />
                            <b>{title}</b>
                            <small>{work.medium} ↗</small>
                        </a>
                    ))}
                </div>
            </div>
            <div
                className="me-orbit-statement"
                style={{ opacity: statement, transform: `translateX(-${about * 47}%)` }}
            >
                I can still hear the boat.
                <br />
                So I took the lights on the bridge
                <br /> and set them in type.<small>ASCII LAND · Busan, 15 October 2025</small>
            </div>
            <div
                className="me-orbit-about"
                style={{ opacity: about, transform: `translateX(${(1 - about) * 35}%)` }}
            >
                <span>
                    Profile
                    <br />
                    <b>
                        Hose Rhee · Suwon
                        <br />
                        Designer and developer.
                    </b>
                </span>
                <span>
                    At Hanbom High
                    <br />
                    <em>Noon</em>
                    <br />
                    What’s for lunch?
                    <br />
                    I built a tool to answer that.
                </span>
                <span>
                    Selected notes
                    <br />
                    01 &nbsp; Hanbom Data
                    <br />
                    02 &nbsp; Gyeongju in 3D
                    <br />
                    03 &nbsp; ASCII LAND
                </span>
                <i>A school day, a city, a night at sea.</i>
            </div>
            <div
                className="me-orbit-chrome"
                style={{ opacity: sphere, top: `${17 + 48 * about}%`, transform: `translate(-50%,-50%) scale(${0.2 + 0.8 * sphere})` }}
            ><AtlasObject subject="iris" active={active && frame > 110} pose={phase(frame, 143, 209)} /></div>
            <div className="me-orbit-dock" style={{ opacity: phase(frame, 56, 65) }} inert={frame < 60}>
                <b>IRIS</b>
                {["Projects", "Motion", "About"].map((s, i) => (
                    <button key={s} onClick={() => seek([0.48, 0.73, 0.97][i])}>
                        {s}
                    </button>
                ))}
            </div>
        </div>
    );
}

const travelStops = [
    ["BANGKOK", "Three views", "river"],
    ["INSIDE THE GREEN", "Places to stay", "garden"],
    ["ABOVE THE ROOFS", "Places to go", "shrine"],
];
const stays = [
    ["River verandas", "retreat", "I start with the widest view. It gives the river a direction before I add any type."],
    ["A green courtyard", "garden", "The path through the leaves points to the centre. I leave that strip clear."],
    ["A quiet interior", "loft", "I move indoors here to see how much of the skyline a single window can hold."],
    ["Water after sunset", "river", "The light on the water repeats the colour of the heading. I lower the text until they meet."],
    ["A roof by the sea", "thai", "The low roof keeps the horizon visible, even in a narrow crop."],
    ["Temple courtyard", "shrine", "The roof has the busiest edge in the photograph. I keep the title in the sky."],
    ["The white facade", "villa", "I try a small caption in the shadow and let the building take the rest of the frame."],
    ["Last light", "city", "I end on the skyline. It brings the eye back to the first evening by the river."],
];
export function Eight({ progress: p }: Scene) {
    const seek = useSceneSeek();
    const [chosen, setChosen] = useState(1);
    const [arrival, setArrival] = useState("");
    const [departure, setDeparture] = useState("");
    const f = p * 209;
    const title = phase(f, 5, 22),
        scroll = phase(f, 135, 161),
        details = phase(f, 185, 203);
    const phases = [1, phase(f, 61, 79), phase(f, 99, 118)];
    const idx = f < 71 ? 0 : f < 108 ? 1 : 2;
    const [name, img] = stays[chosen];
    const browse = (value: number) => {
        seek(value);
    };
    return (
        <div className="me-stage me-travel">
            <div
                className="me-travel-land"
                style={{ transform: `translateY(-${scroll * 65}%)`, opacity: 1 - details }}
            >
                {travelStops.map(([heading, caption, place], i) => (
                    <div
                        key={place}
                        className={`me-travel-panel me-stop-${i}`}
                        style={{ ...background(place), clipPath: `inset(0 0 0 ${(1 - phases[i]) * 100}%)` }}
                    >
                        <div className="me-travel-sunset" />
                        <h2 style={{ opacity: title, transform: `translateY(${(1 - title) * 85}%)` }}>{heading}</h2>
                        <div className="me-travel-caption" style={{ opacity: phase(f, 32, 45) }}>
                            <strong>{caption}</strong>
                            <small>
                                A travel interface I sketched
                                <br />
                                in three moving panels.
                            </small>
                        </div>
                    </div>
                ))}
                <div className="me-travel-fog" />
                <div
                    className="me-travel-selector"
                    inert={f < 11 || scroll > 0.5}
                    style={{ opacity: phase(f, 5, 19) }}
                >
                    {travelStops.map(([, name, img], i) => (
                        <button
                            key={name}
                            aria-label={name}
                            aria-pressed={idx === i}
                            style={background(img)}
                            onClick={() => browse([0.21, 0.42, 0.6][i])}
                        />
                    ))}
                </div>
            </div>
            <div
                className="me-travel-navbar"
                style={{
                    backgroundColor: `rgba(248,222,202,${scroll * 0.96})`,
                    color: scroll > 0.65 || details > 0.6 ? "#4b342e" : "#fff4eb",
                }}
            >
                <b>IRIS / Travel study</b>
                <button onClick={() => browse(0.78)}>Photo index</button>
                <button onClick={() => browse(0.59)}>Three views</button>
                <button onClick={() => browse(0.96)}>My notes</button>
            </div>
            <div
                className="me-booking"
                inert={f < 17 || details > 0.2}
                style={{ opacity: phase(f, 12, 25) * (1 - details), top: `${74 - scroll * 52}%` }}
            >
                <button onClick={() => browse(0.23)}>
                    <b>Bangkok</b>
                    <small>Interface prototype</small>
                </button>
                <label>
                    <b>Check in</b>
                    <input
                        type="date"
                        aria-label="Check-in date"
                        value={arrival}
                        onChange={(e) => {
                            setArrival(e.target.value);
                            if (departure < e.target.value) setDeparture("");
                        }}
                    />
                </label>
                <label>
                    <b>Check out</b>
                    <input
                        type="date"
                        aria-label="Check-out date"
                        min={arrival}
                        value={departure}
                        onChange={(e) => setDeparture(e.target.value)}
                    />
                </label>
                <label>
                    <b>Visitors</b>
                    <select aria-label="Guests" defaultValue="1">
                        <option value="1">1 guest</option>
                        <option value="2">2 guests</option>
                        <option value="3">3 guests</option>
                        <option value="4">4 guests</option>
                    </select>
                </label>
                <button aria-label="Browse image studies" onClick={() => browse(0.8)}>
                    ↗
                </button>
            </div>
            <div
                className="me-stay-grid"
                inert={details > 0.3}
                style={{ opacity: 1 - details, top: `${84 - scroll * 50}%` }}
            >
                <div>
                    <h3>Eight crops from my travel prototype</h3>
                    <button onClick={() => {setChosen(0); browse(0.98);}}>First note</button>
                </div>
                <section>
                    {stays.map(([title, img], i) => (
                        <button
                            key={title}
                            onClick={() => {
                                setChosen(i);
                                browse(0.98);
                            }}
                            style={background(img)}
                        >
                            <small>Plate 0{i + 1}</small>
                            <b>{title}</b>
                            <span>Open note ↗</span>
                        </button>
                    ))}
                </section>
            </div>
            <div
                className="me-stay-detail"
                inert={details < 0.65}
                style={{ opacity: details, transform: `translateY(${(1 - details) * 62}%)` }}
            >
                <div>
                    <i style={background(img)} />
                    <div>
                        {["retreat", "loft", "shrine"].map((t) => (
                            <i key={t} style={background(t)} />
                        ))}
                    </div>
                </div>
                <aside>
                    <button onClick={() => browse(0.8)}>← &nbsp; All studies</button>
                    <h3>{name}</h3>
                    <small>Photo study 0{chosen+1}</small>
                    <h4>On framing</h4>
                    <p>{stays[chosen][2]}</p>
                    <b>
                        IRIS <small>/ Travel UI concept</small>
                    </b>
                </aside>
            </div>
        </div>
    );
}

const magazines = [
    ["LOOK", "portrait"],
    ["FOCUS", "helmet"],
    ["PRINT", "rock"],
];
export function Nine({ progress: p, active }: Scene) {
    const seek = useSceneSeek();
    const canvas = useRef<HTMLCanvasElement>(null);
    const f = p * 209;
    const covers = phase(f, 179, 195);
    const masthead = phase(f, 166, 185);
    useEffect(() => {
        if (!active || !canvas.current || f > 188) return;
        paintLens(canvas.current, f);
    }, [active, f]);
    return (
        <div className="me-stage me-eye">
            <canvas
                ref={canvas}
                width={900}
                height={508}
                aria-label="A mechanical eye opens, focuses and dissolves into a four-pointed star."
                role="img"
                style={{ opacity: 1 - phase(f, 168, 188) }}
            />
            <i
                className="me-eye-progress"
                style={{
                    opacity: phase(f, 124, 133) * (1 - phase(f, 157, 168)),
                    width: `${phase(f, 115, 170) * 90}%`,
                }}
            />
            <div className="me-mag-header" inert={masthead < 0.5} style={{ opacity: masthead }}>
                <b>✦</b>
                <button onClick={() => seek(0.18)}>Home</button>
            </div>
            <h2 className="me-mag-name" style={{ clipPath: `inset(0 ${(1 - masthead) * 100}% 0 0)` }}>
                IRIS/9
            </h2>
            <div className="me-magazines" style={{ opacity: covers }}>
                {magazines.map(([name, img], i) => (
                    <div
                        key={name}
                        className={`me-mag me-mag-${i}`}
                        style={{
                            ...background(img),
                            transform: `translateY(${(1 - covers) * (105 + i * 19)}%) rotate(${[-8, -5, 10][i]}deg)`,
                        }}
                    >
                        <b>{name}</b>
                        <small>{["A FACE IN THE LIGHT", "THE LENS BETWEEN US", "A FIELD OF LETTERS"][i]}</small>
                    </div>
                ))}
            </div>
        </div>
    );
}
