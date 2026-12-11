let f=require('fs'),n=f.readdirSync('/input')[0],s=f.readFileSync('/input/'+n,'utf8')
f.writeFileSync('/output/'+n.slice(0,-3)+'.out',s.replace(/.*\n/,'').replace(/([A-Z])\1*/g,m=>m.length+m[0]))