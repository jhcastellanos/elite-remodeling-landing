# 🚀 Guía Rápida de Inicio

## ⚡ Configuración Rápida (5 minutos)

### Paso 1: Configurar Variables de Entorno

```bash
cp .env.local.example .env.local
```

Edita `.env.local` y completa:

1. **DATABASE_URL**: Ve a [neon.tech](https://neon.tech), crea un proyecto y copia la URL
2. **RESEND_API_KEY**: Ve a [resend.com](https://resend.com), crea una cuenta y copia la API key
3. **CONTACT_EMAIL**: Tu email donde recibirás las cotizaciones
4. **NEXT_PUBLIC_BUSINESS_***: Información de tu negocio

### Paso 2: Configurar Base de Datos

```bash
npm run db:generate
npm run db:push
```

### Paso 3: Iniciar el Servidor

```bash
npm run dev
```

Abre [http://localhost:3000](http://localhost:3000)

---

## 🎨 Personalización Rápida

### 1. Cambiar Nombre del Negocio

Edita `.env.local`:
```
NEXT_PUBLIC_BUSINESS_NAME="Tu Nombre de Negocio"
```

### 2. Actualizar Teléfono y Email

```
NEXT_PUBLIC_BUSINESS_PHONE="+1 (561) XXX-XXXX"
NEXT_PUBLIC_BUSINESS_EMAIL="tu-email@ejemplo.com"
```

### 3. Personalizar Servicios

Edita `components/Services.tsx` - busca el array `services`

### 4. Actualizar Ciudades

Edita `components/Coverage.tsx` - busca el array `cities`

### 5. Cambiar Imágenes de Galería

Edita `components/Gallery.tsx` - reemplaza las URLs en el array `projects`

---

## 📧 Configurar Email (Resend - GRATIS)

1. Crea cuenta en [resend.com](https://resend.com)
2. En el dashboard: API Keys → Create API Key
3. Copia la key a `.env.local`
4. ¡Listo! 3,000 emails/mes gratis

**Para usar tu dominio:**
- Resend → Domains → Add Domain
- Configura los registros DNS
- Actualiza `app/api/quotes/route.ts` línea 18

---

## 🚀 Deploy a Producción (GRATIS en Vercel)

### Opción A: GitHub + Vercel (Recomendado)

1. Sube tu código a GitHub
2. Ve a [vercel.com](https://vercel.com)
3. Importa tu repositorio
4. Agrega las variables de entorno
5. Deploy!

### Opción B: CLI

```bash
npm i -g vercel
vercel
```

---

## 🛠️ Comandos Importantes

```bash
npm run dev          # Desarrollo
npm run build        # Build producción
npm run db:studio    # Ver base de datos
npm run db:push      # Actualizar schema
```

---

## ✅ Checklist Pre-Lanzamiento

- [ ] Configurar DATABASE_URL
- [ ] Configurar RESEND_API_KEY
- [ ] Actualizar información del negocio
- [ ] Personalizar servicios
- [ ] Actualizar ciudades de cobertura
- [ ] Cambiar imágenes por fotos reales
- [ ] Probar formulario de cotización
- [ ] Verificar que recibes los emails
- [ ] Revisar en mobile
- [ ] Deploy a Vercel
- [ ] Configurar dominio personalizado (opcional)

---

## 🆘 Problemas Comunes

**Error al conectar a Neon:**
- Verifica que DATABASE_URL esté correcta
- Asegúrate de incluir `?sslmode=require` al final

**No recibo emails:**
- Verifica RESEND_API_KEY
- Revisa que CONTACT_EMAIL esté configurado
- Chequea la carpeta de spam

**Error al hacer build:**
- Ejecuta `npm run lint` para ver errores
- Asegúrate de tener Node.js 18+ instalado

---

## 📱 Próximos Pasos

1. Agrega fotos reales de tus proyectos
2. Personaliza colores en `tailwind.config.ts`
3. Agrega testimonios de clientes
4. Integra Google Analytics
5. Agrega botón de WhatsApp
6. Configura dominio personalizado

---

**¿Necesitas ayuda?** Revisa `SETUP.md` para documentación completa.
