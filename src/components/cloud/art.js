const shapes={
 home:'M3 11L12 3 21 11V21H15V14H9V21H3Z',
 phone:'M7 2h10q2 0 2 2v16q0 2-2 2H7q-2 0-2-2V4q0-2 2-2M10 18h4',
 tower:'M7 22l5-15 5 15M9 17h6M8 4a6 6 0 0 0 0 8M16 4a6 6 0 0 1 0 8M5 1a10 10 0 0 0 0 14M19 1a10 10 0 0 1 0 14',
 core:'M3 6l9-4 9 4v12l-9 4-9-4zM3 6l9 5 9-5M12 11v11M8 8l9-4',
 rack:'M2 3h20v7H2ZM2 14h20v7H2ZM6 6.5h1M6 17.5h1M14 7h4M14 18h4',
 flow:'M3 6h16l-4-4M21 18H5l4 4M4 6v6m16 0v6',
 graph:'M3 3v18h18M7 16l4-7 4 4 6-9',layers:'M2 7l10-5 10 5-10 5zM2 12l10 5 10-5M2 17l10 5 10-5',
 pulse:'M1 12h5l3-9 5 18 3-9h6',ok:'M4 12l5 5 11-11',no:'M6 6l12 12M18 6L6 18',
 shield:'M12 2L3 5v6c0 5 4 9 9 11 5-2 9-6 9-11V5zM8 12l3 3 5-6',
 expand:'M4 10V4h6m4 0h6v6m0 4v6h-6m-4 0H4v-6',out:'M5 19 19 5M6 5h13v13',
 right:'M3 12h18m-7-7 7 7-7 7',left:'M21 12H3m7-7-7 7 7 7',code:'M7 6l-6 6 6 6m10-12 6 6-6 6M14 3l-4 18',
 db:'M3 6v12c0 5 18 5 18 0V6M3 6c0 5 18 5 18 0S3 1 3 6M3 12c0 5 18 5 18 0',
 net:'M8 3h8v6H8zM12 9v4M5 16v-3h14v3M2 16h6v5H2zM16 16h6v5h-6z',
 layers2:'M4 2h12l4 4v16H4zM8 10h8M8 14h8M8 18h5'
}
function icon(t,n=18){return `<svg aria-hidden="true" width="${n}" height="${n}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linejoin="round" stroke-linecap="round" stroke-width="1.7"><path d="${shapes[t]}"/></svg>`}
const pal=['#99cedc','#becd86','#edbd88','#cfaaa6']
function iso(type,c=0){
 const ink=pal[c],front=['#4185a4','#7b9140','#ad6e42','#985962'][c],side=['#20445d','#435731','#684029','#653440'][c]
 const block=(x,y,s=1,height=13)=>`<g transform="translate(${x} ${y}) scale(${s})"><path fill="${side}" d="M0 0l34 16v${height}L0 ${height}z"/><path fill="${front}" d="M0 0l-34 16v${height}l34-16z"/><path fill="${side}" d="M-34 16l34 16v${height}l-34-16Z"/><path fill="${front}" d="M34 16L0 32v${height}l34-16Z"/><path fill="${ink}" stroke="#fff" stroke-opacity=".58" stroke-width=".75" d="M0 0l34 16-34 16-34-16Z"/><path d="M-27 24l16 7.5" stroke="#0f2129" stroke-width="3"/><path d="M-26 23l13 6" stroke="${ink}" stroke-width=".85"/><path d="M8 32l2-1m3-1.5l2-1" stroke="#f6ffe0" stroke-width="2"/></g>`
 const phone=(x,y)=>`<g transform="translate(${x} ${y}) skewY(22)"><rect x="-3" y="-2" width="24" height="43" rx="4" fill="${front}"/><rect width="22" height="43" rx="4" fill="#1a303c" stroke="${ink}" stroke-width="1.8"/><path d="M4 8h14v25H4z" fill="${ink}" opacity=".25"/><path d="M7 28v-5m4 5v-9m4 9V14M9 38h4" stroke="${ink}" stroke-width="2.2"/></g>`
 const base=`<path d="M50 48L96 69 50 92 4 69Z" fill="${ink}" opacity=".1"/><path d="M5 67l45 22 45-22v6L50 96 5 73Z" fill="${side}"/><path d="M5 67L50 46 95 67 50 89Z" fill="#233038" stroke="${ink}" stroke-width="1.1"/>`
 let draw=block(50,37)+block(50,22)+block(50,7)
 if(type==='phone')draw='<g transform="translate(26 9) scale(1.19)">'+phone(9,1)+'</g>'
 if(type==='fleet')draw='<g transform="translate(5 9) scale(.76)">'+phone(80,10)+phone(53,1)+phone(26,12)+phone(59,41)+phone(30,37)+'</g>'
 if(type==='tower')draw=`<g fill="none" stroke="${ink}" stroke-width="3" stroke-linejoin="round"><path d="M33 73L50 24 67 73M39 56L61 56 44 40H56L39 56 62 70 35 70 60 56"/><path d="M36 12q-14 12 0 24M64 12q14 12 0 24M29 6q-20 18 0 36M71 6q20 18 0 36" stroke-width="2.6" stroke-linecap="round"/><circle cx="50" cy="23" r="5" fill="${ink}"/></g>`
 if(type==='net')draw=block(31,42,.6,21)+block(60,13,.76,44)+`<path stroke="${ink}" stroke-width="2" d="M27 61l-10-4M50 43l-9-4M50 49l-9-4M50 55l-9-4M50 61l-9-4"/>`
 if(type==='pulse')draw=`<g transform="translate(16 9) skewY(15)"><path d="M36 46v14m-14 0h28" stroke="${ink}" stroke-width="5"/><rect x="0" width="70" height="48" rx="5" fill="${side}" stroke="${ink}" stroke-width="2.4"/><path d="M7 28h12l6-11 9 19 8-26 5 18h15" stroke="${ink}" stroke-width="3" fill="none"/></g>`
 if(type==='core')draw=block(50,44,.9,8)+block(50,29,.9,8)+block(50,14,.9,8)+`<path d="M38 27L50 21 62 27 50 33Z" fill="${side}"/>`
 return `<svg class="iso" aria-hidden="true" viewBox="0 0 100 100">${base}${draw}</svg>`
}

export {icon,iso}
