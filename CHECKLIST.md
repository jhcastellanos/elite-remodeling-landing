# ✅ Checklist de Personalización

## 📝 ANTES DE LANZAR - Lista de Verificación

### 🔧 Configuración Básica

- [ ] Copiar `.env.local.example` a `.env.local`
- [ ] Configurar `DATABASE_URL` de Neon
- [ ] Configurar `RESEND_API_KEY` de Resend
- [ ] Configurar `CONTACT_EMAIL` (tu email real)
- [ ] Ejecutar `npm run db:generate`
- [ ] Ejecutar `npm run db:push`
- [ ] Probar `npm run dev`

---

### 🏢 Información del Negocio

**Archivo: `.env.local`**

- [ ] `NEXT_PUBLIC_BUSINESS_NAME` - Nombre de tu empresa
- [ ] `NEXT_PUBLIC_BUSINESS_PHONE` - Tu teléfono real
- [ ] `NEXT_PUBLIC_BUSINESS_EMAIL` - Tu email de contacto

---

### 🎨 Personalización Visual

#### 1. Logo y Nombre

**Archivo: `components/Navbar.tsx`** (líneas 36-45)
- [ ] Cambiar "Elite Remodeling" por tu nombre
- [ ] Opcional: Reemplazar el icono SVG con tu logo

**Archivo: `components/Footer.tsx`** (líneas 14-23)
- [ ] Cambiar "Elite Remodeling" por tu nombre
- [ ] Actualizar descripción de la empresa

#### 2. Hero Section

**Archivo: `components/Hero.tsx`**
- [ ] Línea 27: Cambiar "Servicio de Calidad en West Palm Beach"
- [ ] Línea 33: Cambiar título principal
- [ ] Línea 40: Cambiar descripción
- [ ] Líneas 66-74: Actualizar estadísticas (años, proyectos)

#### 3. Servicios

**Archivo: `components/Services.tsx`** (líneas 4-63)
- [ ] Revisar los 6 servicios listados
- [ ] Agregar/eliminar servicios según tu oferta
- [ ] Actualizar descripciones
- [ ] Actualizar características de cada servicio

#### 4. Sobre Nosotros

**Archivo: `components/About.tsx`**
- [ ] Líneas 39-48: Actualizar textos "¿Por Qué Elegirnos?"
- [ ] Línea 42: Cambiar "15 años" por tus años reales
- [ ] Líneas 66-76: Actualizar estadísticas

#### 5. Cobertura

**Archivo: `components/Coverage.tsx`**
- [ ] Línea 4: Actualizar array de ciudades que sirves
- [ ] Línea 26: Cambiar "West Palm Beach" por tu ciudad base
- [ ] Línea 28: Actualizar "Miami hasta Port St. Lucie"
- [ ] Línea 36: Actualizar teléfono
- [ ] Línea 42: Actualizar email
- [ ] Línea 52: Actualizar radio de servicio

#### 6. Galería

**Archivo: `components/Gallery.tsx`** (líneas 6-33)
- [ ] Reemplazar URLs de Unsplash con tus fotos
- [ ] Subir fotos a Cloudinary o similar (gratis)
- [ ] Actualizar títulos de proyectos
- [ ] Actualizar categorías si es necesario

#### 7. Formulario de Contacto

**Archivo: `components/Contact.tsx`**
- [ ] Líneas 44-48: Actualizar teléfono
- [ ] Líneas 52-56: Actualizar email
- [ ] Líneas 60-64: Actualizar ubicación
- [ ] Líneas 68-71: Actualizar horario de atención

**Archivo: `components/Services.tsx`** (línea 10)
- [ ] Revisar tipos de servicio en el formulario
- [ ] Asegurarse que coincidan con tus servicios

---

### 📧 Configuración de Emails

**Archivo: `app/api/quotes/route.ts`**

- [ ] Línea 20: Cambiar `from` cuando tengas dominio verificado
- [ ] Líneas 22-40: Personalizar template del email si quieres
- [ ] Opcional: Agregar email de confirmación al cliente

---

### 🎨 Colores y Branding

**Archivo: `tailwind.config.ts`** (líneas 12-32)

- [ ] Decidir si quieres cambiar los colores
- [ ] `primary` - Color principal (azul por defecto)
- [ ] `accent` - Color de acento (naranja por defecto)

**Sugerencias de paletas:**
- **Azul profesional**: `#0ea5e9` y `#0284c7`
- **Verde construcción**: `#10b981` y `#059669`
- **Rojo/naranja energético**: `#f97316` y `#ea580c`
- **Gris elegante**: `#6b7280` y `#4b5563`

---

### 📱 Redes Sociales

**Archivo: `components/Footer.tsx`** (líneas 35-47)

- [ ] Agregar link de Facebook (si tienes)
- [ ] Agregar link de Instagram (si tienes)
- [ ] Opcional: Agregar más redes sociales

---

### 🖼️ Imágenes Reales

#### Opciones para hospedar imágenes (GRATIS):

1. **Cloudinary** - [cloudinary.com](https://cloudinary.com)
   - 25 GB almacenamiento gratis
   - Optimización automática
   - CDN global

2. **imgbb** - [imgbb.com](https://imgbb.com)
   - Hosting gratuito ilimitado
   - Sin registro necesario

3. **Vercel Blob** - Incluido con Vercel
   - Parte de tu deployment

#### Fotos necesarias:

- [ ] 6-12 fotos de proyectos completados
- [ ] Fotos de diferentes servicios:
  - [ ] Cocinas remodeladas
  - [ ] Baños renovados
  - [ ] Pisos instalados
  - [ ] Trabajos de pintura
  - [ ] Carpintería
  - [ ] Plomería

---

### 🔍 SEO y Meta Tags

**Archivo: `app/layout.tsx`** (líneas 10-20)

- [ ] Actualizar `title` con tu nombre de empresa
- [ ] Actualizar `description`
- [ ] Agregar tu ciudad en keywords
- [ ] Actualizar OpenGraph tags

---

### 📄 Legal (Opcional pero Recomendado)

Crear páginas adicionales:

- [ ] `app/privacy/page.tsx` - Política de privacidad
- [ ] `app/terms/page.tsx` - Términos de servicio
- [ ] Agregar links en el footer

---

### 🧪 Pruebas Antes de Lanzar

#### Desarrollo Local

- [ ] Todos los links del navbar funcionan
- [ ] El formulario se puede enviar
- [ ] Recibes el email de cotización
- [ ] Los datos se guardan en Neon
- [ ] Responsive en mobile
- [ ] Responsive en tablet
- [ ] Sin errores en consola

#### Verificación de Datos

- [ ] Abrir Drizzle Studio: `npm run db:studio`
- [ ] Verificar que los datos se guardan correctamente
- [ ] Revisar formato de la información

#### Email

- [ ] Enviar cotización de prueba
- [ ] Verificar que recibes el email
- [ ] Revisar que toda la información llegue
- [ ] Verificar que puedes responder al cliente (replyTo)

---

### 🚀 Deployment a Vercel

- [ ] Crear repositorio en GitHub
- [ ] Subir código a GitHub
- [ ] Conectar GitHub con Vercel
- [ ] Configurar variables de entorno en Vercel
- [ ] Hacer primer deployment
- [ ] Probar en producción
- [ ] Verificar que formulario funciona
- [ ] Verificar que emails llegan

#### Variables de Entorno en Vercel:

- [ ] `DATABASE_URL`
- [ ] `RESEND_API_KEY`
- [ ] `CONTACT_EMAIL`
- [ ] `NEXT_PUBLIC_BUSINESS_NAME`
- [ ] `NEXT_PUBLIC_BUSINESS_PHONE`
- [ ] `NEXT_PUBLIC_BUSINESS_EMAIL`

---

### 🌐 Dominio Personalizado (Opcional)

- [ ] Comprar dominio (GoDaddy, Namecheap, etc.)
- [ ] Conectar dominio a Vercel
- [ ] Configurar DNS
- [ ] Verificar dominio en Resend
- [ ] Actualizar email sender en código

---

### 📊 Analytics y Tracking (Opcional)

- [ ] Configurar Google Analytics
- [ ] Configurar Google Search Console
- [ ] Configurar Facebook Pixel (si usas ads)
- [ ] Configurar Google Tag Manager

---

### 💡 Mejoras Futuras (Post-Lanzamiento)

- [ ] Agregar testimonios de clientes
- [ ] Crear sección de FAQ
- [ ] Agregar blog con tips
- [ ] Integrar WhatsApp button
- [ ] Agregar live chat (Tawk.to gratis)
- [ ] Crear calculadora de costos
- [ ] Agregar video de presentación
- [ ] Integrar Google Maps
- [ ] Agregar certificaciones/licencias
- [ ] Crear newsletter signup

---

### ✅ Checklist de Lanzamiento Final

- [ ] Todo personalizado con tu información
- [ ] Fotos reales de tus proyectos
- [ ] Formulario probado y funcionando
- [ ] Emails llegando correctamente
- [ ] Responsive en todos los dispositivos
- [ ] Sin errores en consola
- [ ] Deploy en Vercel exitoso
- [ ] Dominio configurado (si aplicable)
- [ ] Google Analytics activo (si aplicable)
- [ ] Redes sociales actualizadas
- [ ] Tarjetas de presentación con nuevo sitio
- [ ] Firma de email con link al sitio

---

## 🎯 Tiempo Estimado de Personalización

- **Configuración básica**: 10-15 minutos
- **Personalización de textos**: 20-30 minutos
- **Cambio de imágenes**: 30-45 minutos
- **Pruebas**: 15-20 minutos
- **Deployment**: 10-15 minutos

**TOTAL: 1.5 - 2 horas para tener tu sitio 100% personalizado y en producción**

---

## 📞 Recursos de Ayuda

Si te atascas en algo:

1. Lee `QUICKSTART.md` para guía rápida
2. Lee `SETUP.md` para documentación completa
3. Lee `NEON_SETUP.md` para problemas con la DB
4. Lee `RESEND_SETUP.md` para problemas con emails
5. Revisa la documentación oficial de cada herramienta

---

**¡Éxito con tu nuevo sitio! 🚀**

Recuerda: No necesitas hacer todo perfecto desde el principio. Lanza con lo básico funcionando y ve mejorando progresivamente.
