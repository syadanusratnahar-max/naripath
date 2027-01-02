// Original NariPath vector artwork. Run with Node 18+ from the repository root.
// All coordinates are in the drawing's own viewBox. No external fonts or images.
const fs=require("node:fs");
const path=require("node:path");
const out=path.resolve(process.argv[2]||"assets/heritage");
fs.mkdirSync(out,{recursive:true});
const C={ink:"#402c38",plum:"#74283f",madder:"#ad4658",rose:"#db827c",
 peach:"#efb39a",cream:"#fff0d8",paper:"#f7dfce",leaf:"#718367",
 sage:"#a7ad89",deep:"#4e6756",gold:"#c58a4b",river:"#a7beb2"};
const {ink,plum,madder,rose,peach,cream,paper,leaf,sage,deep,gold,river}=C;
const line=(d,c=ink,w=1.7,extra="")=>`<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" ${extra}/>`;
const shape=(d,c,stroke="none",w=1.6)=>`<path d="${d}" fill="${c}" stroke="${stroke}" stroke-width="${w}" stroke-linejoin="round"/>`;
const circle=(x,y,r,c,stroke="none",w=1)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${c}" stroke="${stroke}" stroke-width="${w}"/>`;
function flower(x,y,s=1,c=rose){
 let a="";for(let i=0;i<8;i++)a+=`<ellipse cx="0" cy="-7" rx="2.8" ry="6.5" fill="${c}" transform="rotate(${i*45})"/>`;
 return `<g transform="translate(${x} ${y}) scale(${s})">${a}${circle(0,0,3,cream,gold,1.1)}</g>`;
}
function sprig(x,y,s=1,flip=1){
 let a=line("M0 0 Q22 -43 43 -91",deep,2);
 for(const [tx,ty,angle] of [[8,-17,-45],[14,-31,40],[22,-46,-43],[29,-60,40],[36,-75,-35]]){
  a+=`<g transform="translate(${tx} ${ty}) rotate(${angle})">${shape("M0 0 Q-12 -9 -7 -23 Q4 -17 0 0Z",leaf)}${line("M0 0 L-5 -17",sage,1)}</g>`;
 }
 return `<g transform="translate(${x} ${y}) scale(${s*flip} ${s})">${a}${flower(44,-93,.75)}</g>`;
}
function stitch(d,c=cream,w=1.5){return line(d,c,w,'stroke-dasharray="3 5"');}
const defs=`<defs>
 <pattern id="kantha" width="38" height="34" patternUnits="userSpaceOnUse" patternTransform="rotate(-12)">
 <path d="M1 3h7m4 0h7m4 0h7M1 31h7m4 0h7m4 0h7" stroke="${peach}" stroke-width="1.3" stroke-linecap="round"/>
 <path d="M19 8l3 5 5 3-5 3-3 5-3-5-5-3 5-3z" fill="none" stroke="${peach}" stroke-width="1.2"/>
 <circle cx="19" cy="16" r="1.5" fill="${cream}"/></pattern>
 <pattern id="alpana" width="24" height="24" patternUnits="userSpaceOnUse">
 <path d="M12 3Q18 9 12 12Q6 9 12 3ZM12 21Q6 15 12 12Q18 15 12 21Z" fill="none" stroke="${cream}" stroke-width="1.4"/>
 </pattern>
 </defs>`;
function svg(w,h,title,body){
 const usedDefs=body.includes("url(#kantha)")?defs:"";
 return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" role="img"><title>${title}</title>${usedDefs}${body}</svg>\n`;
}
function boat(x,y,s=1){
 return `<g transform="translate(${x} ${y}) scale(${s})">${shape("M-40 1 Q-7 12 40 -4 Q31 16 3 19 Q-25 18 -40 1Z",plum,ink)}
 ${line("M-30 5 Q0 15 32 1",peach,1.5)}${shape("M-9 3 Q0 -14 15 -4 L23 4Z",gold,ink)}
 ${line("M-5 2 Q3 -10 14 -3",cream,1.3)}</g>`;
}
function house(x,y,s=1){
 return `<g transform="translate(${x} ${y}) scale(${s})">${shape("M-22 0h44v26h-44z",peach,deep,1.2)}
 ${shape("M-29 1 Q-14 -14 1 -18 Q16 -13 29 1Z",deep)}
 ${shape("M-5 12h10v14H-5z",deep)}${line("M-18 7h10m18 0h8",gold,1.3)}</g>`;
}
function palm(x,y,s=1){
 return `<g transform="translate(${x} ${y}) scale(${s})">${shape("M-3 0 Q3 -39 -1 -67 L3 -69 Q10 -33 4 0Z",gold,deep,1)}
 ${shape("M1 -65 Q-17 -85 -37 -70 Q-20 -72 1 -63 Q-24 -69 -32 -53 Q-18 -62 1 -63 Q14 -88 34 -75 Q17 -76 3 -63 Q26 -76 39 -59 Q19 -66 3 -62Z",deep)}
 ${line("M0 -65 Q-15 -74 -30 -71 M3 -65 Q17 -77 28 -75",sage,1.3)}</g>`;
}
function hero(){
 let a=shape("M0 0h760v470H0z",paper);
 a+=circle(176,100,47,peach)+circle(176,100,38,"none",cream,1.5);
 a+=line("M55 87q10 -9 20 0q10 -9 20 0 M267 62q7 -6 14 0q7 -6 14 0",plum,1.6);
 a+=shape("M0 198 Q86 120 177 175 Q243 128 314 167 Q385 113 477 164 Q575 112 760 157 V300H0Z",sage);
 a+=shape("M0 221 Q88 168 173 207 Q253 165 355 202 Q461 148 565 196 Q670 151 760 188 V313H0Z",leaf);
 a+=shape("M0 231 Q143 211 255 232 Q405 253 520 207 Q645 185 760 217 V470H0Z",river);
 a+=shape("M0 278 Q123 243 236 269 Q353 301 425 257 Q529 225 760 246 V470H0Z","#d4c9a6");
 a+=shape("M0 291 Q141 251 252 286 Q361 309 458 264 Q581 243 760 261 V470H0Z",river);
 for(const [x,y,s] of [[58,205,.66],[101,201,.85],[143,210,.55]])a+=house(x,y,s);
 a+=palm(25,236,.9)+palm(158,216,.78)+boat(208,302,.85);
 for(const [x,y,w] of [[20,321,70],[94,337,46],[230,337,78],[50,371,80],[290,292,52],[8,398,55]])
  a+=line(`M${x} ${y}q${w/2} 5 ${w} 0`,cream,1.6);
 // Water lilies and fine lines on the river.
 for(const [x,y] of [[70,350],[272,327],[133,389]]){
  a+=shape(`M${x-11} ${y}q12 8 24 0q-11 -5 -24 0Z`,leaf);
  a+=shape(`M${x} ${y}q-10 -5 -8 -14q8 4 8 14q-3 -11 2 -18q5 8 -2 18q5 -10 12 -12q-1 9 -12 12Z`,peach,plum,1);
 }
 // A seated reader in a stitched sari, drawn in profile.
 a+=shape("M442 171 Q436 132 469 105 Q500 81 537 98 Q578 113 588 153 Q610 181 597 222 Q632 245 626 283 Q597 309 544 300 L438 270 Q422 244 437 217 Q424 194 442 171Z",ink);
 a+=shape("M447 173 Q440 194 447 216 Q429 237 445 264 Q461 281 485 268 L550 255 Q562 222 548 196Z","#553441");
 a+=shape("M494 205 Q502 233 485 251 L506 283 L559 267 Q538 240 541 202Z","#c58267",ink);
 a+=shape("M466 135 Q449 155 450 172 Q444 183 435 190 Q433 194 446 198 Q446 216 458 224 Q475 235 497 221 Q520 207 530 179 L526 139 Q492 116 466 135Z","#d99777",ink);
 a+=shape("M449 162 Q460 132 480 121 Q509 111 531 144 Q521 150 509 146 Q490 136 474 145 Q461 151 449 162Z",ink);
 a+=shape("M508 147 Q521 154 525 173 Q525 188 513 197 Q530 190 537 173 Q541 153 530 138Z",ink);
 a+=line("M456 174q8 -6 17 -1 M458 181q6 4 13 0",ink,1.8)+circle(464,180,1.7,ink);
 a+=line("M447 202q6 3 12 0 M449 190q3 2 6 1",plum,1.4);
 a+=shape("M515 173q12 -8 14 3q0 12 -12 17", "#d99777",ink,1.3);
 a+=circle(520,197,5,gold,plum,1.2)+circle(520,197,2,cream);
 a+=line("M489 114q45 -5 70 30 M533 115q41 25 44 67 M567 185q12 28 -2 51 M447 219q-9 20 2 37", "#79505a",2);
 a+=line("M476 124q20 -16 46 -15 M541 125q30 23 32 52 M552 133q32 31 29 65 M581 204q10 23 -3 39 M453 232q-7 13 4 26 M590 231q22 20 12 39", "#8c5960",1.2);
 a+=shape("M491 245 Q469 244 444 260 Q420 274 406 312 L384 470 H760 Q736 414 694 365 Q653 310 605 280 Q576 262 551 245 Q526 265 491 245Z",rose,ink,2.2);
 a+=shape("M492 247 Q464 264 447 299 Q429 356 427 470 H384 L406 312 Q420 273 444 260Z",gold,ink);
 a+=shape("M550 245 Q590 254 621 291 Q654 325 695 369 Q737 418 760 470 H479 Q505 414 512 352 Q520 283 550 245Z",plum,ink,2);
 a+=shape("M550 245 Q590 254 621 291 Q654 325 695 369 Q737 418 760 470 H479 Q505 414 512 352 Q520 283 550 245Z","url(#kantha)");
 a+=shape("M552 246 Q525 300 519 361 Q514 417 488 470 H465 Q492 409 498 351 Q505 285 534 250Z",madder,ink,1.5);
 a+=stitch("M543 254 Q514 307 507 367 Q501 418 477 468");
 a+=flower(596,347,.9,rose)+flower(651,410,1.05,peach)+flower(556,421,.7,rose);
 a+=line("M570 274 Q561 327 549 355 M601 295 Q613 339 639 367 M535 405q-4 34 -14 58",rose,2);
 // Sleeve and hands resting on an open book.
 a+=shape("M440 268 Q416 280 410 309 L397 358 Q414 371 443 370 L463 308 Q470 281 452 269Z",gold,ink,1.8);
 a+=stitch("M406 348q18 12 39 10",cream,2);
 a+=shape("M402 357 Q392 387 366 400 Q345 408 321 407 L308 418 Q344 431 382 419 Q422 409 444 370Z","#d99777",ink,1.8);
 a+=shape("M316 407q-15 -1 -24 4l-15 10q-4 5 4 4l16 -6 -9 8q-1 5 5 2l19 -10 16 -3Z","#d99777",ink,1.5);
 a+=shape("M197 406 Q248 397 288 417 Q325 398 382 403 L390 444 Q339 436 288 454 Q249 435 198 444Z",plum,ink,2);
 a+=shape("M196 401 Q245 392 288 411 Q325 391 380 398 L382 436 Q333 429 288 446 Q251 427 198 437Z",cream,ink,1.7);
 a+=line("M288 412v33 M205 410q41 -5 72 11 M207 418q38 -5 68 10 M300 419q33 -14 69 -13 M300 428q33 -13 69 -13",gold,1.4);
 a+=sprig(33,468,1.45)+sprig(92,469,.9)+sprig(731,467,1.15,-1);
 a+=line("M0 466h760",plum,2)+stitch("M0 458h760",cream,2);
 a+=`<path class="seam-reveal" d="M12 453H748" pathLength="100" fill="none" stroke="${cream}" stroke-width="1.2"/>
 <style>@media (prefers-reduced-motion:no-preference){.seam-reveal{stroke-dasharray:100;stroke-dashoffset:0;animation:sew 1.4s ease-out both}}
 @keyframes sew{from{stroke-dashoffset:100}to{stroke-dashoffset:0}}</style>`;
 return svg(760,470,"A reader beside a Bengali river",a);
}
function tile(title,objects,accent){
 let a=shape("M0 0h260v150H0z",paper);
 a+=shape("M0 105 Q54 84 107 106 Q173 125 260 92 V150H0Z",accent);
 a+=line("M0 137q72 -13 135 0t125 -3",cream,1.5);
 a+=circle(215,34,18,peach)+circle(215,34,13,"none",cream,1.2);
 a+=line("M201 34q7 -8 14 0q7 8 14 0 M215 20q-7 7 0 14q7 7 0 14",cream,1.2);
 a+=line("M9 17q7 8 14 0q7 -8 14 0q7 8 14 0",gold,1.3);
 a+=sprig(19,141,.68)+sprig(247,145,.6,-1);
 a+=objects+stitch("M8 145h244",cream,1.5);
 return svg(260,150,title,a);
}
function book(x,y,s=1){
 return `<g transform="translate(${x} ${y}) scale(${s})">
 ${shape("M-48 4q23 -7 48 4q22 -13 48 -8v31q-26 -5 -48 8q-25 -13 -48 -7Z",plum,ink)}
 ${shape("M-46 0q22 -7 46 5q23 -13 46 -8v28q-25 -4 -46 8q-24 -13 -46 -6Z",cream,ink)}
 ${line("M0 5v28M-40 8q18 -4 33 5m14 -1q17 -9 33 -9M-40 16q18 -4 33 5m14 -1q17 -9 33 -9",gold,1.3)}</g>`;
}
function heart(x,y,s=1){
 return `<g transform="translate(${x} ${y}) scale(${s})">
 ${shape("M0 19Q-37 -3 -27 -22Q-17 -38 0 -20Q17 -38 27 -22Q37 -3 0 19Z",madder,plum,2)}
 ${stitch("M0 11Q-29 -8 -21 -20Q-12 -30 0 -13Q12 -30 21 -20Q29 -8 0 11Z",cream,1.6)}</g>`;
}
function portrait(x,y,s=1,cloth=plum,flip=1){
 return `<g transform="translate(${x} ${y}) scale(${s*flip} ${s})">
 ${shape("M-18 4q-7 -32 5 -43q16 -16 33 -1q13 12 8 43l7 23-56 1Z",ink)}
 ${shape("M-9 -8q3 17 -8 25l19 14 19 -15q-15 -7 -14 -26Z","#c58267",ink)}
 ${shape("M-15 -31q-5 14 -1 22q-6 5 -1 8q6 13 17 10q17 -4 22 -22l-3 -23q-19 -15 -34 5Z","#d99777",ink)}
 ${shape("M-17 -26q2 -19 22 -21q17 2 22 17q-11 -1 -20 -10q-10 12 -24 14Z",ink)}
 ${line("M-13 -17q5 -4 10 0m-9 4q4 2 7 0m-7 14q5 2 9 -1",plum,1.2)}
 ${circle(16,0,3,gold,plum,1)}
 ${shape("M-17 13q-20 8 -26 32h88q-6 -23 -27 -33q-16 16 -35 1Z",cloth,ink)}
 ${shape("M-17 13q15 15 37 0l7 5q-24 23 -48 1Z",rose)}
 ${stitch("M-20 21q23 17 46 0",cream,1.2)}</g>`;
}
const tiles=[
 tile("Study and work",shape("M69 92l58 -13 59 16 -58 16Z",madder,ink)+
  shape("M69 92v11l59 17 58 -16V95l-58 16Z",cream,ink)+
  shape("M76 78l52 -12 52 15 -52 15Z",leaf,ink)+
  shape("M76 78v12l52 16 52 -14V81l-52 15Z",cream,ink)+
  book(125,61,.82)+shape("M162 65l21 -35 5 3 -20 36Z",gold,ink)+
  line("M182 31l5 3",plum,2),sage),
 tile("Health and wellbeing",heart(130,68,1.15)+
  shape("M72 112q13 -21 34 -17l22 13q8 4 12 0q-9 -12 -24 -21q-7 -5 -13 -4l-22 7 -14 15Z",peach,ink)+
  shape("M188 112q-13 -21 -34 -17l-15 11q-5 6 0 8q19 3 35 -4l8 9Z",peach,ink)+
  flower(188,62,.65),rose),
 tile("Rights and legal support",shape("M85 111h91v12H85z",plum,ink)+
  shape("M97 102h67v10H97z",madder,ink)+line("M130 103V39M91 55h78M130 42l-39 13m39 -13 39 13",plum,3)+
  circle(130,38,4,gold,plum)+line("M91 55l-13 29h26L91 55m78 0 -13 29h26l-13 -29",ink,1.5)+
  shape("M76 84q15 19 30 0Z",gold,ink)+shape("M154 84q15 19 30 0Z",gold,ink),sage),
 tile("Personal and digital safety",shape("M83 75l46 -34 48 34v42H83Z",peach,ink)+
  shape("M72 76l57 -46 59 46 -7 7 -52 -39 -50 39Z",plum,ink)+
  shape("M116 92h23v25h-23z",leaf,ink)+
  shape("M166 70l22 8v17q-3 18 -22 26q-19 -8 -22 -26V78Z",madder,ink)+
  line("M155 94l8 8 14 -17",cream,3),sage),
 tile("Financial independence",shape("M92 69q14 4 20 -11l-4 -12q17 7 31 0l-4 12q25 14 28 39q1 22 -34 24q-43 0 -46 -20q-3 -17 9 -32Z",madder,ink)+
  line("M110 60q12 5 26 0",cream,2)+stitch("M99 83q-8 22 14 29",peach)+
  [0,1,2].map((n)=>shape(`M153 ${103+n*7}q16 -8 32 0v6q-16 8 -32 0Z`,gold,ink,1.2)).join("")+
  `<ellipse cx="169" cy="103" rx="16" ry="5" fill="${peach}" stroke="${ink}" stroke-width="1.2"/>`,rose),
 tile("Everyday life and community",portrait(91,82,.78,leaf)+portrait(166,79,.84,madder,-1)+portrait(128,79,1,plum),sage)
];
function alpana(){
 return svg(64,64,"Alpana-inspired floral motif",
  `<g transform="translate(32 32)" fill="none" stroke="${plum}" stroke-width="1.6" stroke-linecap="round">
  ${Array.from({length:8},(_,i)=>`<path d="M0 -5Q-7 -15 0 -25Q7 -15 0 -5Z" transform="rotate(${i*45})"/>`).join("")}
  <circle r="3"/><circle r="28" stroke-dasharray="1 5"/></g>`);
}
for(const [name,art] of [["hero",hero()],...tiles.map((a,i)=>["topic-"+(i+1),a]),["alpana",alpana()]])
 fs.writeFileSync(path.join(out,name+".svg"),art);
