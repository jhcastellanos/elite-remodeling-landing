# 🏗️ Elite Remodeling & Construction - Guía de Configuración

## 📋 Pasos para Completar la Configuración

### 1️⃣ Configurar Base de Datos Neon

1. Ve a [https://neon.tech](https://neon.tech) y crea una cuenta gratuita
2. Crea un nuevo proyecto llamado "elite-remodeling"
3. Copia la connection string (DATABASE_URL)
4. Pega la URL en tu archivo `.env.local`:

```bash
DATABASE_URL=postgresql://user:password@host/database?sslmode=require
```

### 2️⃣ Configurar Resend (Email Service)

1. Ve a [https://resend.com](https://resend.com) y crea una cuenta gratuita
2. En el dashboard, ve a "API Keys"
3. Crea una nueva API key
4. Copia la key y pégala en `.env.local`:

```bash
RESEND_API_KEY=re_xxxxxxxxxxxxxxxxxxxxx
```

5. Configura tu email de contacto:

```bash
CONTACT_EMAIL=tu-email@example.com
```

### 3️⃣ Personalizar Información del Negocio

Edita el archivo `.env.local` con la información real de tu negocio:

```bash
NEXT_PUBLIC_BUSINESS_NAME="Tu Nombre de Negocio"
NEXT_PUBLIC_BUSINESS_PHONE="+1 (561) XXX-XXXX"
NEXT_PUBLIC_BUSINESS_EMAIL="tu-email@ejemplo.com"
```

### 4️⃣ Crear las Tablas en Neon

Ejecuta estos comandos para crear la estructura de la base de datos:

```bash
npm run db:generate
npm run db:push
```

### 5️⃣ Iniciar el Servidor de Desarrollo

```bash
npm run dev
```

Visita [http://localhost:3000](http://localhost:3000)

---

## 🚀 Deployment en Vercel (Gratis)

### Opción 1: Desde la Línea de Comandos

1. Instala Vercel CLI:
```bash
npm i -g vercel
```

2. Despliega tu proyecto:
```bash
vercel
```

3. Sigue las instrucciones interactivas

### Opción 2: Desde el Dashboard de Vercel

1. Ve a [https://vercel.com](https://vercel.com)
2. Importa tu repositorio de Git
3. Configura las variables de entorno:
   - `DATABASE_URL`
   - `RESEND_API_KEY`
   - `CONTACT_EMAIL`
   - `NEXT_PUBLIC_BUSINESS_NAME`
   - `NEXT_PUBLIC_BUSINESS_PHONE`
   - `NEXT_PUBLIC_BUSINESS_EMAIL`
4. Haz clic en "Deploy"

---

## 📧 Configuración de Email con Dominio Propio (Opcional)

Para usar tu propio dominio en los emails:

1. En Resend, ve a "Domains"
2. Agrega tu dominio
3. Configura los registros DNS según las instrucciones
4. Una vez verificado, actualiza el `from` en `app/api/quotes/route.ts`:

```typescript
from: "Elite Remodeling <noreply@tudominio.com>",
```

---

## 🎨 Personalización

### Cambiar Colores

Edita `tailwind.config.ts` para cambiar los colores principales:

```typescript
primary: {
  // Cambia estos valores por tus colores preferidos
  500: '#0ea5e9',  // Azul principal
  600: '#0284c7',
},
accent: {
  500: '#f97316',  // Naranja/acento
  600: '#ea580c',
}
```

### Actualizar Servicios

Edita `components/Services.tsx` para modificar los servicios que ofreces.

### Cambiar Ciudades de Cobertura

Edita `components/Coverage.tsx` para actualizar las ciudades que sirves.

### Personalizar Galería

Edita `components/Gallery.tsx` y reemplaza las URLs de imágenes con fotos reales de tus proyectos.

---

## 🛠️ Comandos Útiles

```bash
npm run dev          # Inicia el servidor de desarrollo
npm run build        # Construye para producción
npm run start        # Inicia el servidor de producción
npm run lint         # Ejecuta el linter
npm run db:generate  # Genera migraciones de la base de datos
npm run db:push      # Aplica cambios al schema
npm run db:studio    # Abre Drizzle Studio para ver los datos
```

---

## 📱 Características Implementadas

✅ Diseño responsive (mobile, tablet, desktop)
✅ Formulario de cotización con validación
✅ Almacenamiento en base de datos Neon
✅ Notificaciones por email con Resend
✅ SEO optimizado
✅ Animaciones suaves
✅ Galería filtrable de proyectos
✅ Sección de área de cobertura
✅ Información de contacto completa

---

## 🎯 Próximos Pasos Sugeridos

1. **Agregar fotos reales**: Reemplaza las imágenes de ejemplo con fotos de tus proyectos
2. **Testimonios**: Agrega una sección de testimonios de clientes
3. **Blog**: Considera agregar un blog con consejos de remodelación
4. **Chat en vivo**: Integra un chat widget (ej: Tawk.to gratis)
5. **Google Analytics**: Agrega tracking para medir el tráfico
6. **Google Maps**: Embebe un mapa con tu ubicación
7. **WhatsApp**: Agrega un botón de WhatsApp para contacto rápido

---

## 📞 Soporte

Si necesitas ayuda, revisa la documentación oficial:
- [Next.js Docs](https://nextjs.org/docs)
- [Neon Docs](https://neon.tech/docs)
- [Resend Docs](https://resend.com/docs)
- [Tailwind CSS Docs](https://tailwindcss.com/docs)

---

**¡Tu landing page está lista para lanzar! 🎉**
