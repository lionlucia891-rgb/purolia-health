# Guia de Deploy — Purolia Health
## GitHub Desktop → Netlify → luciacalmon.com

---

## Pré-requisitos

- [ ] GitHub Desktop instalado e com sessão iniciada
- [ ] Conta no Netlify (netlify.com)
- [ ] Domínio luciacalmon.com com acesso ao DNS

---

## PARTE 1 — Criar repositório no GitHub Desktop

1. Abre o **GitHub Desktop**
2. Vai a **File → Add Local Repository**
3. Clica em **Choose** e seleciona a pasta do projeto `purolia-health`
4. Se aparecer "This directory does not appear to be a Git repository":
   - Clica em **Create a Repository**
   - Name: `purolia-health`
   - Description: `Purolia Health affiliate blog`
   - Deixa **Initialize this repository with a README** desmarcado
   - Clica **Create Repository**

---

## PARTE 2 — Fazer o primeiro commit

1. No painel esquerdo vês todos os ficheiros do projeto listados
2. Confirma que estão todos marcados (checkbox)
3. Na caixa **Summary** escreve:
   ```
   Initial commit — Purolia Health launch
   ```
4. Na caixa **Description** (opcional):
   ```
   Astro 4 static site with SEO, FTC/ASA compliance, affiliate links for Synaptigen and AMF
   ```
5. Clica **Commit to main**

---

## PARTE 3 — Publicar no GitHub

1. Clica no botão **Publish repository** (aparece no topo)
2. Confirma:
   - Name: `purolia-health`
   - **Keep this code private** → marcado (recomendado)
   - Organization: None
3. Clica **Publish Repository**
4. Aguarda o upload — verás a barra de progresso

---

## PARTE 4 — Conectar ao Netlify

1. Vai a **netlify.com** e faz login
2. Clica em **Add new site → Import an existing project**
3. Seleciona **Deploy with GitHub**
4. Autoriza o Netlify a aceder ao teu GitHub se pedido
5. Seleciona o repositório `purolia-health`
6. Configura o build:
   - **Branch to deploy:** `main`
   - **Build command:** `npm run build`
   - **Publish directory:** `dist`
7. Clica **Deploy site**
8. Aguarda o primeiro deploy (1–3 minutos) — verás os logs em tempo real

---

## PARTE 5 — Configurar o domínio luciacalmon.com

1. No painel do Netlify, vai a **Domain settings**
2. Clica **Add custom domain**
3. Escreve: `luciacalmon.com` → clica **Verify**
4. Clica **Add domain**
5. O Netlify mostra os **DNS records** necessários:

   ```
   Type: A
   Name: @
   Value: 75.2.60.5

   Type: CNAME
   Name: www
   Value: [teu-site].netlify.app
   ```

6. Vai ao painel do teu registador de domínio e adiciona esses records
7. Aguarda a propagação DNS (15 min a 24h)
8. Ativa **HTTPS** no Netlify → clica **Verify DNS configuration** → **Provision certificate**

---

## PARTE 6 — Deploys futuros (automáticos)

Após o setup inicial, qualquer alteração que fizeres é publicada automaticamente:

1. Edita os ficheiros localmente
2. No **GitHub Desktop**: verás as alterações listadas
3. Escreve o summary do commit (ex: "Add new article — cognitive health")
4. Clica **Commit to main**
5. Clica **Push origin**
6. O Netlify detecta o push e faz deploy automático em ~1 minuto

---

## Verificação pós-deploy

Após o site estar live, verifica:

- [ ] https://luciacalmon.com/health/ carrega corretamente
- [ ] https://luciacalmon.com/health/sitemap-index.xml está acessível
- [ ] https://luciacalmon.com/robots.txt está correto
- [ ] Links de afiliado com #aff=LuciaCalmon funcionam
- [ ] Página de disclosure em /health/disclosure/ está acessível
- [ ] HTTPS ativo (cadeado verde no browser)
- [ ] Testar em mobile

---

## Comandos úteis (terminal opcional)

```bash
# Instalar dependências
npm install

# Testar localmente antes de publicar
npm run dev

# Verificar build sem erros
npm run build

# Preview do build
npm run preview
```

---

**Domínio:** luciacalmon.com  
**Projeto:** purolia-health  
**Stack:** Astro 4 + Netlify + GitHub  
**Afiliados:** Synaptigen + AMF (#aff=LuciaCalmon)
