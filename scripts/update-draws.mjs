// draws.json에 새 당첨번호를 이어 붙인다. 사용: node scripts/update-draws.mjs
// 형식: [회차, 번호 6개(오름차순), 보너스]. 1~1248회는 index.html 안에 들어 있다.
import {readFile,writeFile} from 'node:fs/promises';
const BASE=process.env.DRAWS_BASE||'https://smok95.github.io/lotto/results/';
const FILE=new URL('../draws.json',import.meta.url), FIRST=1249;
const isNo=n=>Number.isInteger(n)&&n>=1&&n<=45;
const rows=JSON.parse(await readFile(FILE,'utf8').catch(()=>'[]'));
const drawn=Math.floor((Date.now()-Date.UTC(2002,11,7,11,35))/6048e5)+1;
let added=0;
for(let n=FIRST+rows.length;n<=drawn;n++){
  const r=await fetch(BASE+n+'.json',{signal:AbortSignal.timeout(20000)});
  if(r.status===404){console.log(n+'회는 아직 올라오지 않았습니다.');break}
  if(!r.ok)throw new Error(n+'회 응답 오류: '+r.status);
  const j=await r.json(), a=[...(j.numbers||[])].sort((x,y)=>x-y), all=[...a,j.bonus_no];
  const date=new Date(Date.UTC(2002,11,7+7*(n-1))).toISOString().slice(0,10);
  if(j.draw_no!==n||a.length!==6||!all.every(isNo)||new Set(all).size!==7||String(j.date).slice(0,10)!==date)
    throw new Error(n+'회 데이터가 올바르지 않습니다: '+JSON.stringify(j).slice(0,200));
  rows.push([n,...all]);added++;
}
if(added)await writeFile(FILE,'[\n'+rows.map(r=>JSON.stringify(r)).join(',\n')+'\n]\n');
console.log(`추가 ${added}회, 마지막 ${rows.length?rows.at(-1)[0]:FIRST-1}회`);
