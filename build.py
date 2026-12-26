from pathlib import Path as P
import json,base64,shutil
src=lambda f:P('src/'+f).read_text(encoding='utf8')
s=P('client/assets/pulso10.js').read_text(encoding='utf8')
i=s.index('function ConnectionView({ r, leave })')
s=s[:i]+src('connection-view.js')+'\n'+s[s.index('function SignalWarning(',i):]
i=s.index('exports.Game = exports.rank');j=s.index('\n};\nmodules["./ice.ts"]')
s=s[:i]+'\n'.join([src('game.js'),src('extra.js'),'const bank=require("./questions.json")',src('catalog.js'),src('engine.js'),src('actions.js'),'Object.assign(exports,{Party,rules,stateFor,modify,pickAvatar,avatars,colors})'])+s[j:]
i=s.index('modules["./net.ts"]=(exports,require)=>{')+len('modules["./net.ts"]=(exports,require)=>{')
s=s[:i]+src('relay.js')+'\n'+src('net.js')+s[s.index('\n};\nmodules["./probe.ts"]'):]
i=s.index('const categories = [game_ts_1.defaults.category');j=s.index('const diagnostic = new URLSearchParams')
s=s[:i]+src('extra.js')+"""
const teamName=['Coral','Turquesa']

"""+src('cloud.js')+'\n'+src('panel.js')+'\n'+src('offline.js')+'\n'+src('main.js')+'\n'+s[j:]
s=s.replace('exports.build = 17;', 'exports.build = 260;').replace("remote===17?", "remote===260?'2.6':remote===252?'2.52':remote===251?'2.51':remote===250?'2.5':remote===243?'2.43':remote===242?'2.42':remote===241?'2.41':remote===231?'2.31':remote===24?'2.4':remote===23?'2.3':remote===22?'2.2':remote===21?'2.1':remote===17?").replace('v1.17','v2.6')
a=s.index('"./questions.json":[')+len('"./questions.json":')
bank=json.loads(src('bank.json'))
for x in bank:
 if 'level' not in x: x['level']=0 if len(x['q'])<46 else 1 if len(x['q'])<65 else 2
s=s[:a]+json.dumps(bank,ensure_ascii=False)+ '});'

assets={}
for f in P('client').rglob('*'):
 if not f.is_file():continue
 b=f.read_bytes()
 if f.suffix=='.js':b=s.encode()
 if f.suffix=='.css':b+=(src('style.css')+src('offline.css')+src('theme.css')).encode()
 assets['/'+f.relative_to('client').as_posix()]=[{'png':'image/png','webmanifest':'application/manifest+json','js':'text/javascript; charset=utf-8','css':'text/css','html':'text/html; charset=utf-8','svg':'image/svg+xml','woff':'font/woff','woff2':'font/woff2'}[f.suffix[1:]],base64.b64encode(b).decode()]
dest=P('dist/server');dest.mkdir(parents=True,exist_ok=True)
code=src('server.js')+'\nconst assets='+json.dumps(assets)+';\n'
(dest/'index.js').write_text(code,encoding='utf8')
P('dist/.openai').mkdir(exist_ok=True)
shutil.copy('.openai/hosting.json','dist/.openai/hosting.json')
shutil.copytree('drizzle','dist/.openai/drizzle',dirs_exist_ok=True)

# GitHub Pages: distribución estática reproducible.
P('docs').mkdir(exist_ok=True)
shutil.copy('src/sw.js','docs/sw.js')
for name, (_, data) in assets.items():
    target=P("docs") / name.lstrip("/")
    target.parent.mkdir(parents=True,exist_ok=True)
    target.write_bytes(base64.b64decode(data))
P("docs/.nojekyll").touch()
