// Everest Race – drawings for the questions. Each is drawn in a 120 x 120 box.
"use strict";
const ART_SRC = {
bags:`<g stroke="#1F2340" stroke-width="4" stroke-linejoin="round" stroke-linecap="round">
<path d="M80 60 L86 34" fill="none" stroke="#3FAE6B" stroke-width="7"/><path d="M86 60 L96 38" fill="none" stroke="#5DBB63" stroke-width="7"/>
<circle cx="74" cy="60" r="8" fill="#E5484D" stroke-width="3"/>
<path d="M60 62 L58 110 Q80 116 100 110 L96 62 Q78 66 60 62 Z" fill="#CFE6FF"/>
<path d="M68 62 Q68 44 78 44 Q88 44 88 62" fill="none" stroke-width="4.5"/>
<path d="M72 78 L73 102 M86 80 L85 100" fill="none" stroke="#9CC7F0" stroke-width="2.5"/>
<path d="M38 50 L50 16 Q54 11 57 17 L50 52 Z" fill="#E6A85C" stroke-width="3.5"/>
<path d="M46 28 L52 30 M43 37 L49 39" fill="none" stroke-width="2.5"/>
<path d="M24 52 L20 110 Q44 118 70 110 L66 52 Q45 57 24 52 Z" fill="#F7F9FC"/>
<path d="M32 53 Q31 30 45 30 Q59 30 58 54" fill="none" stroke-width="4.5"/>
<path d="M34 70 L35 100 M54 72 L53 98" fill="none" stroke="#D3DAE6" stroke-width="2.5"/>
<rect x="36" y="78" width="18" height="11" rx="3" fill="#E5484D" stroke="none"/></g>`,
item_storm:`<g stroke="#1F2340" stroke-width="4" stroke-linejoin="round" stroke-linecap="round">
<path d="M28 70 Q12 70 14 54 Q16 40 32 42 Q36 24 56 24 Q76 24 80 42 Q102 38 104 56 Q106 72 88 72 Z" fill="#FFFFFF"/>
<path d="M36 86 L36 102 M28 94 L44 94 M30 88 L42 100 M42 88 L30 100 M60 82 L60 98 M52 90 L68 90 M54 84 L66 96 M66 84 L54 96 M84 88 L84 104 M76 96 L92 96 M78 90 L90 102 M90 90 L78 102" fill="none" stroke="#5AB0F0" stroke-width="3.5"/></g>`,
item_freeze:`<g stroke="#1F2340" stroke-width="4" stroke-linejoin="round" stroke-linecap="round">
<rect x="22" y="26" width="76" height="70" rx="16" fill="#BFE6FF"/><path d="M22 46 L48 46 L60 26" fill="none" stroke-width="3"/>
<rect x="34" y="40" width="10" height="26" rx="5" fill="#fff" stroke="none" opacity=".85"/>
<path d="M36 104 L84 104" fill="none" stroke="#5AB0F0" stroke-width="5"/></g>`,
item_shield:`<g stroke="#1F2340" stroke-width="4" stroke-linejoin="round" stroke-linecap="round">
<path d="M60 14 L98 28 Q98 76 60 106 Q22 76 22 28 Z" fill="#FFC93C"/><path d="M60 26 L86 36 Q85 70 60 92 Z" fill="#FFE07A" stroke="none"/>
<path d="M44 58 L56 70 L78 46" fill="none" stroke-width="6"/></g>`,
item_rope:`<g stroke="#1F2340" stroke-width="4" stroke-linejoin="round" stroke-linecap="round">
<circle cx="60" cy="62" r="38" fill="#D9A273"/><circle cx="60" cy="62" r="26" fill="#C68B5E"/><circle cx="60" cy="62" r="13" fill="#D9A273"/>
<path d="M92 82 Q106 98 100 112" fill="none" stroke-width="9"/><path d="M92 82 Q106 98 100 112" fill="none" stroke="#D9A273" stroke-width="4"/></g>`,
bear:`<g stroke="#1F2340" stroke-width="4" stroke-linejoin="round" stroke-linecap="round">
<ellipse cx="60" cy="88" rx="34" ry="27" fill="#A86B42"/><ellipse cx="60" cy="94" rx="18" ry="15" fill="#E2B184" stroke="none"/>
<ellipse cx="38" cy="110" rx="12" ry="7" fill="#A86B42"/><ellipse cx="82" cy="110" rx="12" ry="7" fill="#A86B42"/>
<circle cx="37" cy="27" r="11" fill="#A86B42"/><circle cx="83" cy="27" r="11" fill="#A86B42"/>
<circle cx="37" cy="27" r="5" fill="#E2B184" stroke="none"/><circle cx="83" cy="27" r="5" fill="#E2B184" stroke="none"/>
<circle cx="60" cy="47" r="27" fill="#A86B42"/><ellipse cx="60" cy="58" rx="14" ry="10.5" fill="#E2B184"/>
<ellipse cx="60" cy="53" rx="5.5" ry="4" fill="#1F2340" stroke="none"/><path d="M60 57 L60 61 M54 61 Q60 66 66 61" fill="none" stroke-width="3"/>
<circle cx="49" cy="42" r="3.4" fill="#1F2340" stroke="none"/><circle cx="71" cy="42" r="3.4" fill="#1F2340" stroke="none"/></g>`,
snake:`<g stroke-linecap="round" stroke-linejoin="round">
<path d="M14 98 C30 78 44 114 62 98 C78 84 90 100 98 80" fill="none" stroke="#1F2340" stroke-width="20"/>
<path d="M14 98 C30 78 44 114 62 98 C78 84 90 100 98 80" fill="none" stroke="#5DBB63" stroke-width="12"/>
<circle cx="31" cy="93" r="3" fill="#FFE07A"/><circle cx="62" cy="98" r="3" fill="#FFE07A"/><circle cx="86" cy="91" r="3" fill="#FFE07A"/>
<ellipse cx="100" cy="66" rx="16" ry="12" fill="#5DBB63" stroke="#1F2340" stroke-width="4"/>
<circle cx="104" cy="62" r="3" fill="#1F2340"/><path d="M103 71 Q108 74 112 70" fill="none" stroke="#1F2340" stroke-width="2.5"/>
<path d="M115 69 L121 71 M121 71 L125 67 M121 71 L124 76" fill="none" stroke="#E5484D" stroke-width="3"/></g>`,
duck:`<g stroke="#1F2340" stroke-width="4" stroke-linejoin="round" stroke-linecap="round">
<path d="M24 78 L10 64 L30 70 Z" fill="#FFD54A"/><ellipse cx="56" cy="80" rx="34" ry="18" fill="#FFD54A"/>
<path d="M38 78 Q54 68 70 80 Q54 90 38 78 Z" fill="#F7C02E" stroke-width="3"/>
<circle cx="84" cy="52" r="17" fill="#FFD54A"/><path d="M98 50 Q113 51 113 57 Q105 63 97 59 Z" fill="#F28C28"/>
<circle cx="88" cy="47" r="3.2" fill="#1F2340" stroke="none"/><circle cx="91" cy="57" r="3" fill="#F29AA3" stroke="none"/>
<path d="M0 94 Q15 88 30 94 T60 94 T90 94 T120 94 L120 122 L0 122 Z" fill="#9ED8F5"/></g>`,
rabbit:`<g stroke="#1F2340" stroke-width="4" stroke-linejoin="round" stroke-linecap="round">
<ellipse cx="47" cy="30" rx="9" ry="24" fill="#F4F1EC" transform="rotate(-10 47 30)"/><ellipse cx="73" cy="30" rx="9" ry="24" fill="#F4F1EC" transform="rotate(10 73 30)"/>
<ellipse cx="47" cy="31" rx="4" ry="15" fill="#F6B3C0" stroke="none" transform="rotate(-10 47 31)"/><ellipse cx="73" cy="31" rx="4" ry="15" fill="#F6B3C0" stroke="none" transform="rotate(10 73 31)"/>
<ellipse cx="60" cy="96" rx="27" ry="20" fill="#F4F1EC"/><ellipse cx="44" cy="113" rx="11" ry="6" fill="#F4F1EC"/><ellipse cx="76" cy="113" rx="11" ry="6" fill="#F4F1EC"/>
<circle cx="60" cy="64" r="21" fill="#F4F1EC"/><circle cx="52" cy="61" r="3.2" fill="#1F2340" stroke="none"/><circle cx="68" cy="61" r="3.2" fill="#1F2340" stroke="none"/>
<circle cx="47" cy="70" r="3.6" fill="#F6B3C0" stroke="none"/><circle cx="73" cy="70" r="3.6" fill="#F6B3C0" stroke="none"/>
<path d="M56 68 L64 68 L60 72 Z" fill="#F28CA0" stroke-width="2.5"/><path d="M60 72 L60 75 M55 76 Q60 79 65 76" fill="none" stroke-width="2.5"/></g>`,
ladybug:`<g stroke="#1F2340" stroke-width="4" stroke-linejoin="round" stroke-linecap="round">
<path d="M28 58 L14 52 M26 74 L12 76 M30 90 L18 100 M92 58 L106 52 M94 74 L108 76 M90 90 L102 100" fill="none"/>
<path d="M52 26 Q46 12 38 12 M68 26 Q74 12 82 12" fill="none"/><circle cx="38" cy="12" r="4" fill="#1F2340"/><circle cx="82" cy="12" r="4" fill="#1F2340"/>
<circle cx="60" cy="34" r="16" fill="#1F2340"/><circle cx="60" cy="72" r="34" fill="#E5484D"/><path d="M60 40 L60 106" fill="none"/>
<circle cx="45" cy="62" r="6" fill="#1F2340" stroke="none"/><circle cx="75" cy="62" r="6" fill="#1F2340" stroke="none"/>
<circle cx="42" cy="84" r="5" fill="#1F2340" stroke="none"/><circle cx="78" cy="84" r="5" fill="#1F2340" stroke="none"/>
<circle cx="52" cy="99" r="4" fill="#1F2340" stroke="none"/><circle cx="68" cy="99" r="4" fill="#1F2340" stroke="none"/>
<circle cx="54" cy="30" r="3" fill="#fff" stroke="none"/><circle cx="66" cy="30" r="3" fill="#fff" stroke="none"/></g>`,
ant:`<g stroke="#1F2340" stroke-width="4" stroke-linejoin="round" stroke-linecap="round">
<path d="M50 68 L40 90 M56 70 L56 94 M62 68 L74 90 M50 56 L38 40 M62 56 L72 40" fill="none"/>
<path d="M26 50 Q20 34 12 32 M33 48 Q35 32 44 27" fill="none"/>
<ellipse cx="86" cy="66" rx="21" ry="16" fill="#7A4A35"/><ellipse cx="56" cy="62" rx="12" ry="9" fill="#7A4A35"/><circle cx="30" cy="60" r="12" fill="#7A4A35"/>
<circle cx="26" cy="57" r="2.8" fill="#fff" stroke="none"/><path d="M24 65 Q28 67 32 64" fill="none" stroke-width="2.5" stroke="#fff"/></g>`,
backpack:`<g stroke="#1F2340" stroke-width="4" stroke-linejoin="round" stroke-linecap="round">
<rect x="22" y="44" width="10" height="44" rx="5" fill="#C9661E"/><rect x="88" y="44" width="10" height="44" rx="5" fill="#C9661E"/>
<path d="M48 30 Q48 14 60 14 Q72 14 72 30" fill="none" stroke-width="5"/>
<rect x="30" y="28" width="60" height="80" rx="18" fill="#E8822E"/><path d="M30 52 Q60 62 90 52" fill="none"/>
<rect x="40" y="68" width="40" height="30" rx="9" fill="#F4A35E"/><rect x="54" y="56" width="12" height="10" rx="3" fill="#FFC93C" stroke-width="3"/>
<path d="M104 26 L112 20 M106 38 L116 38 M104 50 L112 56" fill="none" stroke-width="3.5"/></g>`,
bricks:`<g stroke="#1F2340" stroke-width="3.5" stroke-linejoin="round" stroke-linecap="round">
<rect x="14" y="60" width="30" height="18" rx="3" fill="#E0794F"/><rect x="44" y="60" width="30" height="18" rx="3" fill="#E58A5F"/><rect x="74" y="60" width="32" height="18" rx="3" fill="#E0794F"/>
<rect x="14" y="78" width="15" height="18" rx="3" fill="#E58A5F"/><rect x="29" y="78" width="30" height="18" rx="3" fill="#E0794F"/><rect x="59" y="78" width="30" height="18" rx="3" fill="#E58A5F"/><rect x="89" y="78" width="17" height="18" rx="3" fill="#E0794F"/>
<rect x="14" y="96" width="30" height="18" rx="3" fill="#E0794F"/><rect x="44" y="96" width="30" height="18" rx="3" fill="#E58A5F"/><rect x="74" y="96" width="32" height="18" rx="3" fill="#E0794F"/>
<rect x="66" y="30" width="30" height="18" rx="3" fill="#E58A5F" transform="rotate(-12 81 39)"/>
<path d="M30 46 L52 22" fill="none" stroke-width="9"/><path d="M30 46 L52 22" fill="none" stroke="#9C6B45" stroke-width="4"/>
<path d="M44 18 L62 14 L58 32 Z" fill="#C9D1E0"/></g>`,
bridge:`<g stroke="#1F2340" stroke-width="4" stroke-linejoin="round" stroke-linecap="round">
<rect x="0" y="98" width="120" height="24" fill="#9ED8F5"/>
<path d="M-4 70 L34 70 L42 122 L-4 122 Z" fill="#A996E8"/><path d="M124 70 L86 70 L78 122 L124 122 Z" fill="#A996E8"/>
<rect x="28" y="50" width="7" height="22" rx="2" fill="#9C6B45"/><rect x="85" y="50" width="7" height="22" rx="2" fill="#9C6B45"/>
<path d="M32 54 Q42 66 48 80 M88 54 Q78 66 72 78" fill="none" stroke-width="3"/>
<rect x="34" y="68" width="15" height="7" rx="2" fill="#C68B5E" transform="rotate(25 41 71)"/><rect x="71" y="67" width="15" height="7" rx="2" fill="#C68B5E" transform="rotate(-30 78 70)"/>
<rect x="54" y="86" width="15" height="7" rx="2" fill="#C68B5E" transform="rotate(70 61 89)"/>
<path d="M60 16 L60 32" fill="none" stroke="#E5484D" stroke-width="5"/><circle cx="60" cy="41" r="3" fill="#E5484D" stroke="none"/></g>`,
sandcastle:`<g stroke="#1F2340" stroke-width="4" stroke-linejoin="round" stroke-linecap="round">
<path d="M4 104 Q60 92 116 104 L116 122 L4 122 Z" fill="#F2D38A"/>
<path d="M44 104 L44 70 L76 70 L76 104 Z" fill="#F2C46A"/>
<path d="M22 104 L22 56 L27 56 L27 49 L33 49 L33 56 L38 56 L38 49 L44 49 L44 104 Z" fill="#F2C46A"/>
<path d="M76 104 L76 56 L81 56 L81 49 L87 49 L87 56 L92 56 L92 49 L98 49 L98 104 Z" fill="#F2C46A"/>
<path d="M54 104 L54 90 Q60 83 66 90 L66 104 Z" fill="#C98C3E"/>
<path d="M87 49 L87 26" fill="none" stroke-width="3"/><path d="M87 26 L102 31 L87 36 Z" fill="#E5484D" stroke-width="3"/></g>`,
apple:`<g stroke="#1F2340" stroke-width="4" stroke-linejoin="round" stroke-linecap="round">
<path d="M60 32 Q60 20 66 13" fill="none"/><path d="M64 22 Q76 11 88 17 Q78 29 64 22 Z" fill="#5DBB63"/>
<path d="M60 34 C38 22 14 40 18 68 C22 96 44 112 60 103 C76 112 98 96 102 70 C99 66 93 66 92 60 C86 60 84 54 87 49 C82 48 80 42 83 38 C76 32 68 30 60 34 Z" fill="#E5484D"/>
<ellipse cx="38" cy="58" rx="5" ry="10" fill="#fff" stroke="none" opacity=".55"/></g>`,
dog:`<g stroke="#1F2340" stroke-width="4" stroke-linejoin="round" stroke-linecap="round">
<path d="M36 94 Q60 106 84 94" fill="none" stroke="#3F6FE8" stroke-width="8"/>
<circle cx="60" cy="60" r="30" fill="#E3B67A"/>
<ellipse cx="31" cy="56" rx="11" ry="22" fill="#9C6B45" transform="rotate(18 31 56)"/><ellipse cx="89" cy="56" rx="11" ry="22" fill="#9C6B45" transform="rotate(-18 89 56)"/>
<ellipse cx="60" cy="74" rx="17" ry="12" fill="#F6E0BF"/><ellipse cx="60" cy="67" rx="6" ry="4.5" fill="#1F2340" stroke="none"/>
<path d="M60 71 L60 75 M53 76 Q60 82 67 76" fill="none" stroke-width="3"/><path d="M57 79 Q60 90 64 79" fill="#F28CA0" stroke-width="2.5"/>
<circle cx="48" cy="54" r="3.6" fill="#1F2340" stroke="none"/><circle cx="72" cy="54" r="3.6" fill="#1F2340" stroke="none"/>
<circle cx="60" cy="102" r="5" fill="#FFC93C" stroke-width="3"/></g>`,
binoculars:`<g stroke="#1F2340" stroke-width="4" stroke-linejoin="round">
<rect x="26" y="30" width="18" height="16" rx="4" fill="#2A3550"/><rect x="76" y="30" width="18" height="16" rx="4" fill="#2A3550"/>
<rect x="18" y="42" width="34" height="58" rx="14" fill="#3B4A6B"/><rect x="68" y="42" width="34" height="58" rx="14" fill="#3B4A6B"/>
<rect x="46" y="54" width="28" height="16" rx="6" fill="#2A3550"/>
<circle cx="35" cy="88" r="13" fill="#9ED8F5"/><circle cx="85" cy="88" r="13" fill="#9ED8F5"/>
<circle cx="31" cy="84" r="3.5" fill="#fff" stroke="none"/><circle cx="81" cy="84" r="3.5" fill="#fff" stroke="none"/></g>`,
vista:`<g stroke="#1F2340" stroke-width="4" stroke-linejoin="round" stroke-linecap="round">
<rect x="8" y="14" width="104" height="92" rx="14" fill="#FFD9A8" stroke="none"/>
<circle cx="60" cy="64" r="16" fill="#FFB347"/>
<path d="M8 92 L38 56 L58 78 L84 46 L112 88 L112 106 L8 106 Z" fill="#9D88EA"/>
<path d="M8 106 L8 94 Q40 82 70 94 Q94 103 112 96 L112 106 Z" fill="#5DBB63"/>
<path d="M28 34 q5 -5 10 0 q5 -5 10 0 M74 28 q4 -4 8 0 q4 -4 8 0" fill="none" stroke-width="3"/>
<rect x="8" y="14" width="104" height="92" rx="14" fill="none"/></g>`,
mountain:`<g stroke="#1F2340" stroke-width="4" stroke-linejoin="round" stroke-linecap="round">
<circle cx="92" cy="28" r="12" fill="#FFE7A3" stroke="none"/>
<path d="M6 106 L46 34 L64 62 L78 46 L114 106 Z" fill="#BBAAF2"/>
<path d="M46 34 L56 52 Q51 48 46 54 Q41 48 36 52 Z" fill="#fff" stroke-width="3"/>
<path d="M2 106 Q60 96 118 106 L118 118 L2 118 Z" fill="#9FDDB0"/>
<path d="M46 34 L46 16" fill="none" stroke-width="3"/><path d="M46 16 L60 21 L46 26 Z" fill="#E5484D" stroke-width="3"/></g>`,
honey:`<g stroke="#1F2340" stroke-width="4" stroke-linejoin="round" stroke-linecap="round">
<path d="M90 26 L72 52" fill="none" stroke-width="9"/><path d="M90 26 L72 52" fill="none" stroke="#9C6B45" stroke-width="4"/>
<path d="M30 46 Q20 80 34 104 Q60 114 86 104 Q100 80 90 46 Z" fill="#E8A33A"/>
<rect x="24" y="38" width="72" height="13" rx="6.5" fill="#F2C46A"/>
<path d="M38 51 Q40 66 45 61 Q47 54 52 51" fill="#FFD54A" stroke-width="3"/>
<rect x="40" y="68" width="40" height="22" rx="6" fill="#FFF6E0" stroke-width="3"/>
<path d="M50 79 L70 79" fill="none" stroke-width="3"/></g>`,
bread:`<g stroke="#1F2340" stroke-width="4" stroke-linejoin="round" stroke-linecap="round">
<path d="M18 70 Q14 44 40 42 Q50 30 66 36 Q80 30 92 42 Q108 46 104 70 L104 96 Q60 104 18 96 Z" fill="#E6A85C"/>
<path d="M40 56 Q46 50 52 56 M62 52 Q68 46 74 52 M82 58 Q88 52 94 58" fill="none" stroke-width="3"/>
<path d="M22 100 Q60 108 100 100" fill="none" stroke="#9ED8F5" stroke-width="6"/></g>`,
carrot:`<g stroke-linecap="round" stroke-linejoin="round">
<path d="M62 38 Q58 18 66 10 M68 42 Q76 22 88 20 M72 46 Q88 38 98 44" fill="none" stroke="#1F2340" stroke-width="11"/>
<path d="M62 38 Q58 18 66 10 M68 42 Q76 22 88 20 M72 46 Q88 38 98 44" fill="none" stroke="#3FAE6B" stroke-width="6"/>
<path d="M44 44 Q64 30 78 52 L34 110 Q28 114 25 107 Z" fill="#F08A24" stroke="#1F2340" stroke-width="4"/>
<path d="M46 60 L56 64 M40 76 L50 80 M34 92 L42 95" fill="none" stroke="#1F2340" stroke-width="3"/></g>`,
map:`<g stroke="#1F2340" stroke-width="4" stroke-linejoin="round" stroke-linecap="round">
<path d="M12 30 L42 20 L76 30 L108 20 L108 96 L76 106 L42 96 L12 106 Z" fill="#FFF0C9"/>
<path d="M42 20 L42 96 M76 30 L76 106" fill="none" stroke-width="3"/>
<path d="M22 88 Q38 60 58 70 Q78 80 90 46" fill="none" stroke="#E5484D" stroke-width="3.5" stroke-dasharray="5 6"/>
<path d="M86 40 L94 50 M94 40 L86 50" fill="none" stroke="#E5484D" stroke-width="4"/>
<circle cx="94" cy="86" r="14" fill="#FFC93C"/><path d="M89 82 Q89 76 94 76 Q99 76 99 81 Q99 85 94 87 L94 90" fill="none" stroke-width="3.5"/><circle cx="94" cy="95" r="2" fill="#1F2340" stroke="none"/></g>`,
};
const ART_GUIDE = {color:"#2FA39A", skin:"#B97A52", hat:"#E8822E", beard:true};
// returns an <svg> drawing; "guide" is the mountain guide character with a flag
function drawArt(key){
  if (key==="guide"){
    const s=S("svg",{viewBox:"-56 -70 124 124","aria-hidden":"true"});
    s.append(S("path",{d:"M48 52 L48 -58",stroke:INK,"stroke-width":4.5,"stroke-linecap":"round"}));
    s.append(S("path",{d:"M48 -58 L68 -50 L48 -42 Z",fill:"#E5484D",stroke:INK,"stroke-width":3.5,"stroke-linejoin":"round"}));
    s.append(person(ART_GUIDE));
    return s;
  }
  const s=S("svg",{viewBox:"0 0 120 120","aria-hidden":"true"});
  s.innerHTML = ART_SRC[key] || "";
  return s;
}
