let f=require('fs'),n=f.readdirSync('/input')[0],u=f.readFileSync('/input/'+n)+''
u=u.replace(/.*\n/,'').replace(/([A-Z])\1*/g,m=>m.length+m[0])
f.writeFileSync('/output/'+n.slice(0,-3)+'.out',u)