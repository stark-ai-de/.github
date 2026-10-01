/** Independent workbench timeline: material transport and scanner movement. */
const q=n=>Number(n.toFixed(3)).toString();
const fraction=n=>((n%1)+1)%1;
const smooth=p=>p*p*(3-2*p);
function set(source,id,attrs){
  if(!/^[a-z0-9-]+$/.test(id))throw Error('Unsafe layer id');
  const pattern=new RegExp(`<[^<>]+\\bid="${id}"[^<>]*>`);
  let found=false;
  const output=source.replace(pattern,tag=>{
    found=true;
    for(const [key,value]of Object.entries(attrs)){
      const attr=new RegExp(`\\s${key}="[^"]*"`);
      tag=attr.test(tag)?tag.replace(attr,` ${key}="${value}"`):tag.replace(/\s*\/?>(?=$)/,end=>` ${key}="${value}"${end}`);
    }
    return tag;
  });
  if(!found)throw Error('Missing workbench layer: '+id);
  return output;
}
export function state(lane,seconds){
  const p=fraction(seconds/8+lane.phase),travel=smooth(p),processed=travel>lane.gatePhase;
  return {
    [`carrier-${lane.index}`]:{transform:`translate(${q(lane.fromX+(lane.toX-lane.fromX)*travel)} ${q(lane.y)})`,opacity:q(Math.sin(Math.PI*p)**2)},
    [`carrier-face-${lane.index}`]:{fill:processed?lane.outputFill:lane.inputFill,stroke:processed?lane.outputColor:lane.inputColor},
    [`carrier-lines-${lane.index}`]:{stroke:processed?lane.outputColor:lane.inputColor},
    [`scanner-${lane.index}`]:{y:q(lane.scannerY+lane.scannerTravel*(1-Math.cos(Math.PI*2*p))/2)},
    [`result-highlight-${lane.index}`]:{opacity:q(.14+.32*(1+Math.cos(Math.PI*2*p))/2)},
  };
}
export function renderFrame(source,config,seconds){
  let frame=source;
  for(const lane of config.lanes)for(const [id,attrs]of Object.entries(state(lane,seconds)))frame=set(frame,id,attrs);
  return frame;
}
export function renderRasterFrame(source,config,seconds){
  return renderFrame(source,config,seconds).replace('</defs>',`</defs><rect width="${config.width}" height="${config.height}" fill="${config.background}"/>`);
}
export function browserSvg(source,config){
  const styles=[],keyframes=[];
  for(const lane of config.lanes){
    const ids=Object.keys(state(lane,0));
    for(const id of ids){
      const steps=[];
      for(let k=0;k<=64;k++){
        const attrs=state(lane,k*8/64)[id];
        const body=Object.entries(attrs).map(([property,value])=>{
          if(property==='transform')value=value.replace(/translate\(([-.\d]+) ([-.\d]+)\)/,'translate($1px,$2px)');
          if(property==='y')value+='px';
          return `${property}:${value}`;
        }).join(';');
        steps.push(`${q(k/64*100)}%{${body}}`);
      }
      styles.push(`#${id}{animation:motion-${id} 8s linear infinite;transform-origin:0 0;transform-box:view-box}`);
      keyframes.push(`@keyframes motion-${id}{${steps.join('')}}`);
    }
  }
  return source.replace('</defs>',`</defs><style>@media(prefers-reduced-motion:no-preference){${styles.join('')}${keyframes.join('')}}</style>`);
}
