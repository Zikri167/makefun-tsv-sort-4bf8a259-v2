f=require('fs'),[p]=f.globSync`/input/*`,k=s=>s.split`	`[1].replace(/\d+/g,m=>m.padStart(99,0))
f.writeFileSync(`/out${p.slice(3,-2)}out`,`${f.readFileSync(p)}`.slice(0,-1).split`
`.sort((a,b)=>k(a)<k(b)?-1:k(a)>k(b)).join`
`+`
`)