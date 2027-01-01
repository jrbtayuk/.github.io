import subprocess,re,json,random
ok=lambda b:'yes' if b else 'NO'
for p,f in [('/humanity','hub'),('/humanity/same-brain','same'),('/humanity/beat-humanity','beat'),('/humanity/experiments','exp')]:
    h=subprocess.run(['curl','-s','-A','Mozilla/5.0','-w','\n%{http_code}',f'https://www.taylortailored.co.uk{p}?cb={random.random()}'],capture_output=True,text=True).stdout
    g=lambda r:(re.search(r,h) or [0,'-'])[1]
    print(p,h[-3:],'| embed',ok(open(f'dist/squarespace/{f}.html').read().strip() in h),'| wrapper',len(re.findall(r'src="[^"]*scriptwrapper\.com/tags',h)),'| ad target',len(re.findall(r'class="blog-item-content',h)),'| stale timeline code',ok('TT TIMELINE (moved' in h),'|',g(r'<title>(.*?)</title>')[:50],'| canon',g(r'rel="canonical" href="https://www.taylortailored.co.uk([^"]+)'),'| og',g(r'property="og:image" content="[^"]*/([^"/]+)')[:30])
