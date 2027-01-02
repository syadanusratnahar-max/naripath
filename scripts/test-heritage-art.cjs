// Run from the repository root with Node 18+.
const fs=require("node:fs");
const path=require("node:path");
const assert=require("node:assert/strict");
const root=path.resolve(process.argv[2]||".");
const html=fs.readFileSync(path.join(root,"index.html"),"utf8");
const sw=fs.readFileSync(path.join(root,"sw.js"),"utf8");
const names=["hero",...Array.from({length:6},(_,i)=>"topic-"+(i+1)),"alpana"];
let bytes=0;
for(const name of names){
 const relative="assets/heritage/"+name+".svg";
 const data=fs.readFileSync(path.join(root,relative),"utf8");
 assert.match(data,/<svg\b[^>]*viewBox="0 0 \d+ \d+"/);
 assert.ok(data.endsWith("</svg>\n"),relative+" must be a complete SVG");
 assert.doesNotMatch(data,/<(?:script|foreignObject|image)\b|(?:href|src)=["']https?:/i);
 assert.ok(sw.includes(relative)||sw.includes('"'+name+'"'),relative+" must be cached offline");
 bytes+=Buffer.byteLength(data);
}
assert.ok(bytes<100000,"Artwork should remain lightweight");
assert.ok(html.includes("./assets/heritage/hero.svg"));
assert.ok(html.includes("./assets/heritage/topic-"));
assert.ok(html.includes("prefers-reduced-motion:reduce"));
console.log("Heritage artwork checks passed ("+bytes+" bytes).");
