# davidhortas-site (Next.js + Tailwind)

Este proyecto contiene el sitio personal de David Hortas listo para desplegarse en Vercel. Incluye Next.js 14, Tailwind CSS y algunos componentes mínimos (Button, Card, Badge) para que no sea necesario instalar shadcn/ui.

## Desarrollo local

```bash
npm install
npm run dev
# abre http://localhost:3000 en tu navegador
```

## Despliegue

Importa este repositorio en Vercel y asegúrate de que el framework sea **Next.js**. Si lo estás colocando en un repositorio monorepo, establece la **Root Directory** en `davidhortas-nextjs-site`. Vercel detectará las dependencias y construirá la aplicación automáticamente.

Para usar tu dominio personal, añade `davidhortas.com` en la sección *Domains* de Vercel y actualiza los registros DNS en tu proveedor.

## Actualiza tu CV

El archivo `public/David_Hortas_CV.pdf` es un marcador de posición. Sustitúyelo por tu CV real para que el enlace de descarga funcione.