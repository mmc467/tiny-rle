const f=require('fs'),n=f.readdirSync('/input')[0],
o=f.writeFileSync('/output/'+n.slice(0,-2)+'out',f.readFileSync('/input/'+n,'utf8').replace(/^.*\n|(.)\1*/g,(m,c)=>c?m.length+c:''))