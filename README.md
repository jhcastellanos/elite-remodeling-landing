# 🏗️ Elite Remodeling & Construction - Landing Page

> Landing page profesional para compañía de remodelación y construcción en West Palm Beach, Florida.

![Next.js](https://img.shields.io/badge/Next.js-15-black?style=flat-square&logo=next.js)
![TypeScript](https://img.shields.io/badge/TypeScript-5.6-blue?style=flat-square&logo=typescript)
![Tailwind CSS](https://img.shields.io/badge/Tailwind-3.4-38bdf8?style=flat-square&logo=tailwindcss)
![License](https://img.shields.io/badge/license-MIT-green?style=flat-square)

---

## ✨ Demo en Vivo

🔗 **[Ver Demo](https://tu-sitio.vercel.app)** _(Deploy después de configurar)_

---

## 🎯 Características Principales

- 🎨 **Diseño Moderno y Responsivo** - Se ve perfecto en mobile, tablet y desktop
- 📝 **Formulario de Cotización** - Los clientes pueden solicitar presupuestos gratis
- 📧 **Notificaciones por Email** - Recibe cada solicitud en tu correo automáticamente
- 💾 **Base de Datos PostgreSQL** - Almacena todas las solicitudes de forma segura
- ⚡ **Rendimiento Optimizado** - Carga rápida con Next.js 15
- 🔍 **SEO Optimizado** - Mejor posicionamiento en Google
- 🎭 **Animaciones Suaves** - Experiencia de usuario profesional

---

## 🚀 Inicio Rápido (5 minutos)

### 1️⃣ Instalar Dependencias

```bash
npm install --legacy-peer-deps
```

### 2️⃣ Configurar Variables de Entorno

```bash
cp .env.local.example .env.local
```

Edita `.env.local` con tus credenciales (ver guías abajo).

### 3️⃣ Configurar Base de Datos

```bash
npm run db:generate
npm run db:push
```

### 4️⃣ Iniciar Desarrollo

```bash
npm run dev
```

Abre [http://localhost:3000](http://localhost:3000) 🎉

---

## 📚 Documentación Completa

- 📖 **[QUICKSTART.md](QUICKSTART.md)** - Inicio rápido en 5 minutos
- 🔧 **[SETUP.md](SETUP.md)** - Configuración detallada paso a paso
- 🗄️ **[NEON_SETUP.md](NEON_SETUP.md)** - Guía completa de Neon Database
- 📧 **[RESEND_SETUP.md](RESEND_SETUP.md)** - Guía completa de Resend Email
- ✅ **[CHECKLIST.md](CHECKLIST.md)** - Lista de verificación pre-lanzamiento
- 📋 **[PROJECT_SUMMARY.md](PROJECT_SUMMARY.md)** - Resumen completo del proyecto

---

## 🛠️ Stack Tecnológico (100% GRATIS)

| Herramienta | Propósito | Plan Gratuito |
|-------------|-----------|---------------|
| **Next.js 15** | Framework React | ✅ Open Source |
| **TypeScript** | Tipado estático | ✅ Open Source |
| **Tailwind CSS** | Estilos | ✅ Open Source |
| **Neon** | PostgreSQL Database | ✅ 512 MB + 100h/mes |
| **Drizzle ORM** | ORM Type-Safe | ✅ Open Source |
| **Resend** | Servicio de Emails | ✅ 3,000 emails/mes |
| **Vercel** | Hosting | ✅ Unlimited projects |

**💰 Costo Total: $0/mes**

---

## 📁 Estructura del Proyecto

```
victor/
├── app/
│   ├── api/quotes/route.ts    # API endpoint para cotizaciones
│   ├── globals.css            # Estilos globales
│   ├── layout.tsx             # Layout principal
│   └── page.tsx               # Página principal
├── components/
│   ├── Navbar.tsx             # Navegación
│   ├── Hero.tsx               # Hero section
│   ├── Services.tsx           # Servicios
│   ├── About.tsx              # Sobre nosotros
│   ├── Coverage.tsx           # Área de cobertura
│   ├── Gallery.tsx            # Galería de proyectos
│   ├── Contact.tsx            # Formulario de contacto
│   └── Footer.tsx             # Footer
├── lib/
│   ├── db/                    # Configuración de base de datos
│   └── validations/           # Schemas de validación
└── docs/                      # Documentación completa
```

---

## 🎨 Personalización

### Información del Negocio

Edita `.env.local`:

```bash
NEXT_PUBLIC_BUSINESS_NAME="Tu Nombre de Negocio"
NEXT_PUBLIC_BUSINESS_PHONE="+1 (XXX) XXX-XXXX"
NEXT_PUBLIC_BUSINESS_EMAIL="tu-email@ejemplo.com"
```

### Servicios

Edita `components/Services.tsx` para cambiar los servicios ofrecidos.

### Ciudades de Cobertura

Edita `components/Coverage.tsx` para actualizar las ciudades que sirves.

### Colores

Edita `tailwind.config.ts` para cambiar la paleta de colores.

**👉 Ver [CHECKLIST.md](CHECKLIST.md) para personalización completa**

---

## 🌐 Deployment a Producción

### Opción 1: Vercel (Recomendado)

1. Sube tu código a GitHub
2. Ve a [vercel.com](https://vercel.com)
3. Importa tu repositorio
4. Agrega las variables de entorno
5. ¡Deploy! 🚀

### Opción 2: Vercel CLI

```bash
npm i -g vercel
vercel
```

---

## 🔐 Variables de Entorno

Necesitas configurar estas variables en `.env.local`:

```bash
# Neon Database (PostgreSQL)
DATABASE_URL=postgresql://user:password@host/database?sslmode=require

# Resend Email Service
RESEND_API_KEY=re_xxxxxxxxxxxxx

# Tu Email de Contacto
CONTACT_EMAIL=tu-email@ejemplo.com

# Información del Negocio (visible en el sitio)
NEXT_PUBLIC_BUSINESS_NAME="Elite Remodeling & Construction"
NEXT_PUBLIC_BUSINESS_PHONE="+1 (561) 555-0100"
NEXT_PUBLIC_BUSINESS_EMAIL="info@eliteremodeling.com"
```

---

## 🧪 Comandos Disponibles

```bash
npm run dev          # Inicia servidor de desarrollo
npm run build        # Construye para producción
npm run start        # Inicia servidor de producción
npm run lint         # Ejecuta el linter

# Base de Datos
npm run db:generate  # Genera migraciones
npm run db:push      # Aplica cambios al schema
npm run db:studio    # Abre Drizzle Studio (interfaz visual)
```

---

## 📧 Configuración de Emails

### Resend (Gratis - 3,000 emails/mes)

1. Crea cuenta en [resend.com](https://resend.com)
2. Crea una API Key
3. Copia la key a `.env.local`

**Para usar tu dominio:**
- Verifica tu dominio en Resend
- Configura DNS (SPF, DKIM)
- Actualiza `app/api/quotes/route.ts`

**👉 Ver [RESEND_SETUP.md](RESEND_SETUP.md) para guía completa**

---

## 🗄️ Base de Datos

### Neon PostgreSQL (Gratis - 512 MB)

1. Crea cuenta en [neon.tech](https://neon.tech)
2. Crea un proyecto
3. Copia la connection string
4. Pégala en `.env.local`

**👉 Ver [NEON_SETUP.md](NEON_SETUP.md) para guía completa**

---

## 📍 Área de Cobertura

Por defecto configurado para servir estas ciudades en Florida:

- Miami
- Fort Lauderdale
- Boca Ratón
- Delray Beach
- West Palm Beach
- Lake Worth
- Boynton Beach
- Jupiter
- Stuart
- Port St. Lucie

---

## 🆘 Soporte y Ayuda

### ¿Problemas con la instalación?
Lee [QUICKSTART.md](QUICKSTART.md)

### ¿Problemas con Neon?
Lee [NEON_SETUP.md](NEON_SETUP.md)

### ¿Problemas con emails?
Lee [RESEND_SETUP.md](RESEND_SETUP.md)

### ¿Listo para lanzar?
Revisa [CHECKLIST.md](CHECKLIST.md)

---

## 📄 Licencia

MIT License - Puedes usar este proyecto libremente para tu negocio.

---

## 🎉 Recursos Adicionales

- [Next.js Docs](https://nextjs.org/docs)
- [Tailwind CSS Docs](https://tailwindcss.com/docs)
- [Neon Docs](https://neon.tech/docs)
- [Resend Docs](https://resend.com/docs)
- [Drizzle ORM Docs](https://orm.drizzle.team)

---

**Hecho con ❤️ para emprendedores en el sector de remodelación y construcción**

¿Te gustó? Dale una ⭐ en GitHub
