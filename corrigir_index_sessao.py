"""
Conserta o index.js: tira o import de shared/js/utils/session-manager.js (arquivo removido na
"Fase 2") e as duas chamadas iniciarSessao()/encerrarSessao(). O rastreio de sessão agora é do
src/session-tracker.js (que o index.js já importa).
Terminal na PASTA RAIZ:  python corrigir_index_sessao.py     (backup: index.js.bak2)
Pode rodar de novo: se já estiver corrigido, não muda nada.
"""
import os, re, sys, shutil
P = os.path.join(os.path.dirname(os.path.abspath(__file__)), 'index.js')
if not os.path.exists(P): sys.exit('Não achei index.js. Rode na pasta raiz do projeto.')
raw = open(P, 'rb').read().decode('utf-8'); nl = '\r\n' if '\r\n' in raw else '\n'
s = raw.replace('\r\n', '\n'); o = s
s = re.sub(r"^import \{[^}]*\}\s*from '\./shared/js/utils/session-manager\.js';\n", '', s, flags=re.M)
s = re.sub(r"^[ \t]*iniciarSessao\(\);\n", '', s, flags=re.M)
s = re.sub(r"^[ \t]*encerrarSessao\(\);\n", '', s, flags=re.M)
if 'session-manager' in s or 'iniciarSessao' in s or 'encerrarSessao' in s: sys.exit('Sobrou referência; não alterei nada. Me mande o index.js.')
if s == o: sys.exit('Nada a fazer (já estava corrigido).')
shutil.copy(P, P + '.bak2'); open(P, 'wb').write(s.replace('\n', nl).encode('utf-8'))
print('OK: import e chamadas de session-manager removidos (backup: index.js.bak2)')
