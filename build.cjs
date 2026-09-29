/* Produces one HTML file with no network or neighbouring-file dependencies. */
const fs=require('node:fs');
const path=require('node:path');
const root=__dirname,source=path.join(root,'source');
fs.writeFileSync(path.join(source,'inventory.js'),'window.FormCoachInventory = '+JSON.stringify(fs.readFileSync(path.join(source,'Shift-Coaching-source-inventory.md'),'utf8'))+';\n');
let html=fs.readFileSync(path.join(source,'index.html'),'utf8');
html=html.replace(/<link rel="stylesheet" href="([^"]+)">/g,(_,file)=>'<style>\n'+fs.readFileSync(path.join(source,file),'utf8')+'\n</style>');
const assets=Object.fromEntries(fs.readdirSync(path.join(root,'assets')).filter(n=>n.endsWith('.png')).map(name=>[name,'data:image/png;base64,'+fs.readFileSync(path.join(root,'assets',name)).toString('base64')]));
html=html.replace('<script src="icons.js"></script>','<script>window.FormCoachAssets='+JSON.stringify(assets)+';</script>\n<script src="icons.js"></script>');
html=html.replace(/<script src="([^\"]+)"><\/script>/g,(_,file)=>'<script>\n'+fs.readFileSync(path.join(source,file),'utf8').replace(/<\/script/gi,'<\\/script')+'\n</script>');
fs.writeFileSync(path.join(root,'index.html'),html);
console.log('Built self-contained Shift Coaching prototype:',Buffer.byteLength(html),'bytes');
