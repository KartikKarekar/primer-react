import json,sys,collections,re
fig={}
for l in open(sys.argv[1]):
    p=l.rstrip('\n').split('|')
    if len(p)<6: continue
    v=p[4].split(','); fig[p[0]]=dict(t=p[1],h=p[2],al=p[3],v=v if len(v)==9 else v*9,sc=p[5])
D=sys.argv[2]+'/node_modules/@primer/primitives/dist/figma/'
files=['light','dark','dark-dimmed','light-high-contrast','dark-high-contrast','light-colorblind','dark-colorblind','light-tritanopia','dark-tritanopia']
H=lambda c:''.join('%02x'%int(c[k]*255+.5) for k in 'rgb')+('' if c.get('a') is None or c['a']>=1 else '%02x'%int(c['a']*255+.5))
code=[{x['name']:x for x in json.load(open(D+'themes/'+f+'.json'))} for f in files]
cn=set(code[0]); fn=set(fig)
top=lambda s:collections.Counter('/'.join(n.split('/')[:2]) if n.split('/')[0] in('color','display','data') else n.split('/')[0] for n in s).most_common(40)
print('figma',len(fn),'code',len(cn),'both',len(cn&fn)); print('CODE ONLY',len(cn-fn),top(cn-fn)); print('FIGMA ONLY',len(fn-cn),top(fn-cn))
def same(a,b):
    if a==b: return True
    if re.fullmatch('[0-9a-f]{6,8}',a) and re.fullmatch('[0-9a-f]{6,8}',b):
        a=a.ljust(8,'f');b=b.ljust(8,'f')
        if a[6:]=='00'==b[6:]: return True
        return all(abs(int(a[i:i+2],16)-int(b[i:i+2],16))<=1 for i in(0,2,4,6))
    try: return abs(float(a)-float(b))<.01
    except: return False
diff={}
per=collections.Counter()
for n in cn&fn:
    d=[]
    for i,f in enumerate(files):
        v=code[i][n]['value']; cv=H(v) if isinstance(v,dict) else str(v)
        if not same(fig[n]['v'][i],cv): d.append((f,fig[n]['v'][i],cv)); per[f]+=1
    if d: diff[n]=d
print('tokens differing',len(diff),'per theme',dict(per)); print('light or dark diff',sum(any(x[0] in('light','dark') for x in d) for d in diff.values()))
print(top(diff))
sem=[n for n in sorted(diff) if n.split('/')[0] in('bgColor','fgColor','borderColor','control','focus','selection','shadow')]
print('SEMANTIC',len(sem))
for n in sem: print(' ',n,'; '.join('%s fig %s code %s'%x for x in diff[n])[:230])
print('CODE-ONLY SEMANTIC',[n for n in sorted(cn-fn) if n.split('/')[0] in('bgColor','fgColor','borderColor','control','focus','selection','shadow','data')])
print('FIGMA-ONLY',sorted(fn-cn))
print('alias light: figma raw but code ref',len([n for n in cn&fn if not fig[n]['al'] and code[0][n].get('reference')]), [n for n in sorted(cn&fn) if not fig[n]['al'] and code[0][n].get('reference')][:20])
json.dump({'diff':diff,'codeonly':sorted(cn-fn),'figonly':sorted(fn-cn)},open(sys.argv[3],'w'),indent=1)
