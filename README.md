# blog.martinluzak.sk

Blog Martina Lužáka — samostatná Next.js aplikácia s rovnakým dizajnom ako [martinluzak.sk](https://martinluzak.sk).

- Zoznam článkov: `https://blog.martinluzak.sk/`
- Článok: `https://blog.martinluzak.sk/<slug>`
- Staré adresy `martinluzak.sk/blog/...` presmerúva hlavný web sem.

## Nový článok

Pridaj záznam `BlogPost` do [`lib/blog-data.tsx`](lib/blog-data.tsx) (`id`, `slug`, `title`, `excerpt`, `content`, `date`, `readTime`, `category`, `tags`, `author`, `featured`, `color`).

## Vývoj

```bash
pnpm install
pnpm dev      # http://localhost:3001
pnpm build
```

## Nasadenie (Vercel)

1. Nový projekt vo Verceli z tohto repozitára (Framework: Next.js).
2. Project Settings → Domains → pridaj `blog.martinluzak.sk`.
3. V DNS pre `martinluzak.sk` pridaj `CNAME blog → cname.vercel-dns.com`.
4. Environment Variables podľa `.env.example`.

## Zdieľaný dizajn

Header, footer, témy, jazyky a `app/globals.css` sú skopírované z hlavného webu.
Pri zmene dizajnu na hlavnom webe ich treba prekopírovať aj sem.
