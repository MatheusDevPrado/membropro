# Publicar o MembroPro

## Git

```bash
git init
git add .
git commit -m "Primeira versao do MembroPro"
git branch -M main
git remote add origin URL_DO_REPOSITORIO
git push -u origin main
```

## Hospedagem

Este MVP e estatico e pode ser publicado em:

- Vercel
- Netlify
- GitHub Pages

## Pagamento

MVP:

- Crie links de pagamento no Mercado Pago ou Stripe
- Use um formulario para liberar acesso manualmente

Versao SaaS:

- Supabase para autenticacao e banco
- Stripe ou Mercado Pago para assinatura recorrente
- Webhooks para liberar/bloquear membros automaticamente
- Armazenamento de videos em Mux, Vimeo, Cloudflare Stream ou similar

## Modelo de negocio

- Mensalidade fixa cobrada do criador
- Comissao por assinatura vendida
- Plano misto: mensalidade menor + comissao
