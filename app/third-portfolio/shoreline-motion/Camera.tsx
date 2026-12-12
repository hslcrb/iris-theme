export default function Camera(){
 return <svg viewBox="0 0 250 235" aria-hidden="true" xmlns="http://www.w3.org/2000/svg">
 <defs>
 <linearGradient id="sm-case" x2=".2" y2="1"><stop stopColor="#fff9e9"/><stop offset=".55" stopColor="#d9d5c5"/><stop offset="1" stopColor="#a5a296"/></linearGradient>
 <linearGradient id="sm-side" x2="1" y2=".7"><stop stopColor="#eae4d4"/><stop offset="1" stopColor="#929084"/></linearGradient>
 <radialGradient id="sm-glass" cx=".42" cy=".34" r=".64"><stop stopColor="#687376"/><stop offset=".36" stopColor="#22282a"/><stop offset=".67" stopColor="#0c0e10"/><stop offset="1" stopColor="#292a28"/></radialGradient>
 <linearGradient id="sm-flash" x2="1" y2="1"><stop stopColor="#eeeae0"/><stop offset=".45" stopColor="#999c99"/><stop offset=".7" stopColor="#faf3da"/><stop offset="1" stopColor="#777a76"/></linearGradient>
 </defs>
 <path d="M19 18L218 10Q236 11 237 28L244 179Q242 196 226 207L28 230 12 215 8 39Q8 25 19 18Z" fill="url(#sm-side)"/>
 <path d="M20 13L219 7Q229 7 231 23L232 147 18 165 11 33Q10 20 20 13Z" fill="url(#sm-case)" stroke="#f6f2df" strokeWidth="2"/>
 <path d="M18 151L232 139 241 182 231 212 27 226 12 210Z" fill="url(#sm-case)" stroke="#b6b2a3" strokeWidth="1.2"/>
 <path d="M26 180L225 170 224 187 27 200Z" fill="#59584f"/>
 <path d="M31 183L219 174 219 184 31 196Z" fill="#111218"/>
 <path d="M26 205L223 192" stroke="#faf6e7" strokeWidth="2"/>
 <rect x="27" y="29" width="42" height="42" rx="7" fill="#767873"/>
 <rect x="31" y="33" width="34" height="33" rx="4" fill="url(#sm-flash)" stroke="#f7f0dd"/>
 {Array.from({length:5},(_,i)=><path key={i} d={'M34 '+(38+i*5)+'h28'} stroke="#f0eee4" strokeOpacity=".7"/>)}
 <circle cx="49" cy="99" r="18" fill="#e3dfd1" stroke="#88867c" strokeWidth="2"/>
 <circle cx="49" cy="99" r="15" fill="none" stroke="#fcf7e8"/>
 <ellipse cx="139" cy="72" rx="53" ry="52" fill="#c1bdb0" stroke="#fdf7e9" strokeWidth="4"/>
 <circle cx="139" cy="72" r="44" fill="#17191b" stroke="#777972" strokeWidth="4"/>
 <circle cx="139" cy="72" r="35" fill="#090c0e" stroke="#444a49" strokeWidth="3"/>
 <circle cx="139" cy="72" r="28" fill="url(#sm-glass)"/>
 <ellipse cx="131" cy="61" rx="9" ry="6" fill="#8f9fa0" opacity=".38" transform="rotate(-25 131 61)"/>
 <circle cx="139" cy="72" r="15" fill="#0d1015" opacity=".78"/>
 <rect x="191" y="25" width="26" height="30" rx="5" fill="#262a27" stroke="#918f83" strokeWidth="2"/>
 <rect x="195" y="29" width="17" height="12" rx="3" fill="#090d14"/>
 <circle cx="204" cy="46" r="4" fill="#777f71"/>
 <circle cx="205" cy="86" r="9" fill="#c0bdb0"/>
 <path d="M28 136L220 126" stroke="#c6c2b4"/><path d="M26 139L220 129" stroke="#faf4e3"/>
 </svg>
}
