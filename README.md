# Dolfs Shipping website

Marketing site for Dolfs Shipping & Allied Nigeria Limited. React 19, TypeScript, Vite and Tailwind CSS 4.

```sh
npm install
npm run dev      # local development
npm run build    # type-check and build to dist/
npm run lint
```

## Where things live

| Path | What it holds |
| --- | --- |
| `src/content/` | All page copy: services, vessel support, company, team |
| `src/config/` | Phones, address, social links, URLs and navigation |
| `src/pages/<page>/` | One folder per page; home is split into `sections/` |
| `src/components/layout/` | Header, footer and the shared page shell |
| `src/components/ui/` | Reusable pieces: buttons, page header, portraits, logo |
| `src/styles/index.css` | Colours, type styles and motion |
| `src/app/router.tsx` | Routes; every page except home loads on demand |

`@/` is an alias for `src/`.

## Contact form

Set `VITE_CONTACT_ENDPOINT` (see `.env.example`) to a URL that accepts a JSON POST of `name`, `email`, `subject` and `message`. Until it is set, the form prepares the enquiry for the visitor to text or copy, and says that it has not been sent.
