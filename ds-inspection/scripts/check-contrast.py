import json,sys
D=sys.argv[1]+'/node_modules/@primer/primitives/dist/figma/themes/'
th=['light','dark','dark-dimmed','light-high-contrast','dark-high-contrast','light-colorblind','dark-colorblind','light-tritanopia','dark-tritanopia']
def L(c):
    f=lambda x:x/12.92 if x<=.04045 else ((x+.055)/1.055)**2.4
    return .2126*f(c[0])+.7152*f(c[1])+.0722*f(c[2])
def over(c,b):
    a=c.get('a'); a=1 if a is None else a; return tuple(c[k]*a+b[i]*(1-a) for i,k in enumerate('rgb'))
pairs=[]
roles=['default','muted','accent','success','attention','severe','danger','open','closed','done','sponsors','link','neutral']
for r in roles:
    for b in['default','muted','inset']: pairs.append(('fgColor/'+r,'bgColor/'+b,4.5))
for r in['accent','success','attention','severe','danger','open','closed','done','sponsors','neutral']:
    pairs.append(('fgColor/onEmphasis','bgColor/%s-emphasis'%r,4.5)); pairs.append(('fgColor/'+r,'bgColor/%s-muted'%r,4.5)); pairs.append(('fgColor/default','bgColor/%s-muted'%r,4.5))
for s in['rest','hover','active']: pairs.append(('button/primary/fgColor/rest','button/primary/bgColor/'+s,4.5)); 
pairs+=[('button/danger/fgColor/rest','button/danger/bgColor/rest',4.5),('button/danger/fgColor/hover','button/danger/bgColor/hover',4.5),('control/fgColor/placeholder','bgColor/default',4.5),('tooltip/fgColor','tooltip/bgColor',4.5)]
for b in['default','muted']: pairs+=[('focus/outlineColor','bgColor/'+b,3),('control/borderColor/emphasis','bgColor/'+b,3),('control/borderColor/rest','bgColor/'+b,3)]
n=0;bad={}
for t in th:
    d={x['name']:x['value'] for x in json.load(open(D+t+'.json'))}
    page=over(d['bgColor/default'],(1,1,1))
    for f,b,m in pairs:
        B=over(d[b],page);F=over(d[f],B);x,y=sorted((L(F),L(B)));r=(y+.05)/(x+.05);n+=1
        if r<m: bad.setdefault((f,b,m),[]).append('%s %.2f'%(t,r))
print(n,'checks',sum(map(len,bad.values())),'fail');
for k,v in bad.items(): print(k,v)
