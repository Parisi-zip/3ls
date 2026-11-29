# 3L’s Impressão 3D
Node 22+ e npm. Abra duas janelas de terminal no VS Code.

## API
```
cd backend
npm install
```
Copie `.env.example` para `.env` (PowerShell: `Copy-Item .env.example .env`). Preencha MESHY_API_KEY com a chave da sua conta Meshy. Execute `npm run dev`.

## Web
```
cd frontend
npm install
npm run dev
```
Abra http://localhost:5173. Vite encaminha /api ao servidor local. Para compilar, execute `npm run build` em cada pasta. Para produção, sirva frontend/dist via HTTPS e encaminhe /api para o Express; ajuste FRONTEND_ORIGIN. O servidor escuta loopback; para containers adapte o bind e a rede de forma explícita.

## Fluxo
Foto: Image-to-3D; foto + descrição: referência de geometria e orientação de textura via texture_prompt. Texto: Text-to-3D preview e refine (duas cobranças possíveis). O ID público aleatório identifica uma tarefa temporária no servidor. O acompanhamento termina em 20 minutos; parar acompanhamento não cancela cobranças nem tarefas remotas. URLs GLB assinadas podem expirar. O link de download abre o ativo remoto se o navegador não respeitar download cross-origin.

## Antes de publicar
Implementar autenticação, autorização por usuário, cotas por conta, controle de gastos, armazenamento persistente de tarefas e fila de workers, limites de concorrência e de upload no proxy, política de privacidade/consentimento para enviar imagens à Meshy, HTTPS e configuração de proxy confiável. Rate limit e registros de tarefas são locais ao processo; reinícios perdem o acompanhamento. Não publicar a geração anônima com créditos reais. Chave apenas no backend. Modelos GLB não são garantia de malha imprimível; validar escala, espessura e geometria em um slicer. A imagem de marca fornecida é usada como referência visual no hero.

Docs: https://docs.meshy.ai/en/api/image-to-3d e https://docs.meshy.ai/en/api/text-to-3d
