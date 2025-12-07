# 🎬 VIDEO TUTORIAL - Pasos Visuales

## 📺 Si prefieres seguir paso a paso visualmente

---

## PASO 1: Configurar Neon Database (5 minutos)

### 1.1 Crear Cuenta
```
🌐 Abre tu navegador → https://neon.tech
👆 Click en "Sign Up" (esquina superior derecha)
✨ Selecciona "Continue with GitHub" (más rápido)
✅ Autoriza Neon
```

### 1.2 Crear Proyecto
```
📁 Click en "Create a project"
📝 Nombre: elite-remodeling
🌍 Region: US East (Ohio)
🐘 Postgres: Última versión (deja el default)
🚀 Click "Create Project"
```

### 1.3 Copiar Connection String
```
📋 Verás una pantalla con "Connection string"
🔗 La URL se ve así:
   postgresql://username:password@ep-xxx.neon.tech/neondb?sslmode=require
📋 Click en el botón de copiar (clipboard icon)
```

### 1.4 Pegar en tu Proyecto
```
💻 Abre tu proyecto en VS Code
📄 Abre el archivo .env.local
📝 Pega la URL después de DATABASE_URL=
💾 Guarda el archivo (Cmd+S o Ctrl+S)
```

**✅ LISTO CON NEON!**

---

## PASO 2: Configurar Resend Email (3 minutos)

### 2.1 Crear Cuenta
```
🌐 Abre → https://resend.com
👆 Click "Sign Up"
✨ Selecciona "Continue with GitHub"
✅ Autoriza Resend
```

### 2.2 Crear API Key
```
🔑 En el dashboard, mira el menú izquierdo
👆 Click en "API Keys"
➕ Click en "Create API Key"
📝 Nombre: elite-remodeling-production
✅ Permisos: Deja "Sending access" marcado
🚀 Click "Create"
```

### 2.3 Copiar la Key
```
⚠️  IMPORTANTE: Solo la verás UNA VEZ
📋 Se ve así: re_123456789abcdefg...
📋 Click en copiar
```

### 2.4 Pegar en tu Proyecto
```
💻 En VS Code, abre .env.local
📝 Pega la key después de RESEND_API_KEY=
💾 Guarda (Cmd+S o Ctrl+S)
```

**✅ LISTO CON RESEND!**

---

## PASO 3: Completar Variables de Entorno (2 minutos)

### 3.1 Tu Email de Contacto
```
📧 En .env.local
📝 Cambia CONTACT_EMAIL=tu-email@ejemplo.com
   Por tu email REAL donde quieres recibir cotizaciones
💾 Guarda
```

### 3.2 Información del Negocio
```
📝 Cambia:
   NEXT_PUBLIC_BUSINESS_NAME="Elite Remodeling & Construction"
   Por: NEXT_PUBLIC_BUSINESS_NAME="Tu Nombre de Negocio"

📝 Cambia:
   NEXT_PUBLIC_BUSINESS_PHONE="+1 (561) 555-0100"
   Por: NEXT_PUBLIC_BUSINESS_PHONE="+1 (XXX) XXX-XXXX"

📝 Cambia:
   NEXT_PUBLIC_BUSINESS_EMAIL="info@eliteremodeling.com"
   Por: NEXT_PUBLIC_BUSINESS_EMAIL="tu-email@ejemplo.com"

💾 Guarda
```

**✅ LISTO CON VARIABLES!**

---

## PASO 4: Crear Tablas en la Base de Datos (1 minuto)

### 4.1 Abrir Terminal
```
💻 En VS Code:
   - Menu → Terminal → New Terminal
   - O presiona: Ctrl+` (backtick)
```

### 4.2 Ejecutar Comandos
```
⌨️  Escribe: npm run db:generate
⏎  Presiona Enter
⏳ Espera a que termine (5-10 segundos)
✅ Verás: "Migrations generated"

⌨️  Escribe: npm run db:push
⏎  Presiona Enter
⏳ Espera a que termine (5-10 segundos)
✅ Verás: "Schema pushed successfully"
```

**✅ LISTO CON LA BASE DE DATOS!**

---

## PASO 5: Iniciar el Servidor (30 segundos)

### 5.1 Comando de Desarrollo
```
⌨️  En la terminal, escribe: npm run dev
⏎  Presiona Enter
⏳ Espera 10-20 segundos
✅ Verás: "Ready in X ms"
```

### 5.2 Abrir en el Navegador
```
🌐 Abre tu navegador
🔗 Ve a: http://localhost:3000
🎉 ¡Verás tu landing page!
```

**✅ PROYECTO FUNCIONANDO!**

---

## PASO 6: Probar el Formulario (2 minutos)

### 6.1 Navegar al Formulario
```
🖱️  Scroll down en tu sitio
👆 O click en "Cotización Gratis" en el navbar
📝 Verás el formulario de contacto
```

### 6.2 Llenar el Formulario
```
✍️  Llena todos los campos con datos de prueba:
   - Nombre: Tu Nombre
   - Email: tu-email@ejemplo.com
   - Teléfono: (561) 555-1234
   - Ciudad: Miami
   - Dirección: 123 Main St
   - Tipo de Servicio: Remodelación de Cocina
   - Descripción: Quiero remodelar mi cocina...
   - Presupuesto: $10,000 - $25,000
   - Método de contacto: Email
```

### 6.3 Enviar
```
👆 Click en "Enviar Solicitud de Cotización"
⏳ Espera 2-3 segundos
✅ Verás mensaje verde: "¡Solicitud Enviada!"
```

### 6.4 Verificar Email
```
📧 Abre tu email (el que pusiste en CONTACT_EMAIL)
📨 Busca email de "onboarding@resend.dev"
✅ Deberías ver toda la información del formulario
```

### 6.5 Verificar Base de Datos
```
⌨️  En la terminal: npm run db:studio
🌐 Se abrirá tu navegador en http://localhost:4983
👀 Click en la tabla "quotes"
✅ Verás el registro que acabas de crear
```

**✅ TODO FUNCIONANDO PERFECTAMENTE!**

---

## PASO 7: Personalizar (30-60 minutos)

### 7.1 Cambiar Información del Negocio
```
📂 Abre: components/Navbar.tsx
📝 Busca: "Elite Remodeling"
✏️  Cámbialo por tu nombre
💾 Guarda

📂 Abre: components/Hero.tsx
📝 Busca: "West Palm Beach"
✏️  Cámbialo por tu ciudad
💾 Guarda

📂 Abre: components/Footer.tsx
📝 Actualiza descripción y links
💾 Guarda
```

### 7.2 Actualizar Servicios
```
📂 Abre: components/Services.tsx
👀 Línea 4: verás array "services"
✏️  Edita los 6 servicios:
   - Título
   - Descripción
   - Características
💾 Guarda
```

### 7.3 Cambiar Ciudades
```
📂 Abre: components/Coverage.tsx
👀 Línea 4: verás array "cities"
✏️  Edita la lista de ciudades que sirves
💾 Guarda
```

### 7.4 Subir Fotos Reales

**Opción A: Cloudinary (Recomendado)**
```
🌐 Ve a: https://cloudinary.com
✨ Crea cuenta gratis
📸 Upload → Sube 6-12 fotos de tus proyectos
🔗 Copia las URLs de cada foto
📂 Abre: components/Gallery.tsx
✏️  Reemplaza las URLs de Unsplash con las tuyas
💾 Guarda
```

**Opción B: imgbb (Más simple)**
```
🌐 Ve a: https://imgbb.com
📸 Click "Start uploading"
📁 Sube una foto
🔗 Copia "Direct link"
📂 Pega en components/Gallery.tsx
🔁 Repite para cada foto
💾 Guarda
```

**✅ SITIO PERSONALIZADO!**

---

## PASO 8: Deploy a Vercel (10 minutos)

### 8.1 Subir a GitHub

**Opción Visual (GitHub Desktop):**
```
💻 Descarga GitHub Desktop
📂 File → Add Local Repository
📁 Selecciona tu carpeta del proyecto
✍️  Escribe commit message: "Initial commit"
📤 Click "Publish repository"
```

**Opción Terminal:**
```
⌨️  En la terminal:

git init
git add .
git commit -m "Initial commit"
git branch -M main
git remote add origin https://github.com/tu-usuario/tu-repo.git
git push -u origin main
```

### 8.2 Deploy en Vercel
```
🌐 Ve a: https://vercel.com
✨ Sign up with GitHub
➕ Click "Add New..." → "Project"
📂 Selecciona tu repositorio
⚙️  Configure Project:
   - Framework: Next.js (auto-detectado)
   - Root Directory: ./
   - Build Command: next build (auto)
```

### 8.3 Agregar Variables de Entorno
```
📋 En la sección "Environment Variables":

➕ Click "Add"
📝 Name: DATABASE_URL
   Value: [tu URL de Neon]
➕ Add

➕ Click "Add"
📝 Name: RESEND_API_KEY
   Value: [tu API key de Resend]
➕ Add

➕ Click "Add"
📝 Name: CONTACT_EMAIL
   Value: [tu email]
➕ Add

➕ Agrega las demás (NEXT_PUBLIC_BUSINESS_*)
```

### 8.4 Deploy
```
🚀 Click "Deploy"
⏳ Espera 2-3 minutos
✅ Verás: "Congratulations!"
🔗 Click en tu URL: tu-proyecto.vercel.app
🎉 ¡TU SITIO ESTÁ VIVO!
```

**✅ EN PRODUCCIÓN!**

---

## PASO 9: Configurar Dominio Personalizado (Opcional)

### 9.1 Comprar Dominio
```
🌐 Ve a GoDaddy, Namecheap, o Google Domains
🔍 Busca tu dominio: eliteremodeling.com
💳 Cómpralo (~$12/año)
```

### 9.2 Conectar a Vercel
```
⚙️  En Vercel, ve a tu proyecto
🔧 Settings → Domains
➕ Add Domain
📝 Escribe: tudominio.com
✅ Add
📋 Vercel te dará registros DNS
```

### 9.3 Configurar DNS
```
🌐 Ve al panel de tu proveedor de dominio
⚙️  DNS Settings o Manage DNS
➕ Add Record
📝 Type: A
   Name: @
   Value: [IP que te dio Vercel]
➕ Add

➕ Add Record
📝 Type: CNAME
   Name: www
   Value: cname.vercel-dns.com
➕ Add

⏳ Espera 5-30 minutos
✅ Tu dominio funcionará
```

**✅ DOMINIO CONFIGURADO!**

---

## PASO 10: Verificar Todo (5 minutos)

### Checklist Final
```
✅ Sitio carga en tu-sitio.vercel.app
✅ Formulario se puede enviar
✅ Recibes el email de cotización
✅ Datos se guardan en Neon
✅ Se ve bien en mobile (abre en tu teléfono)
✅ Se ve bien en tablet
✅ Se ve bien en desktop
✅ Toda tu información está actualizada
✅ Fotos son de tus proyectos reales
✅ Links de redes sociales funcionan
```

**✅ ¡TODO LISTO PARA LANZAR! 🎉**

---

## 🎊 FELICIDADES!

Tu landing page profesional está lista y en producción.

### Próximos Pasos Recomendados:

1. 📱 **Agrega a tus Redes Sociales**
   - Actualiza bio con link al sitio
   - Anuncia el nuevo sitio

2. 🎨 **Tarjetas de Presentación**
   - Imprime nuevas tarjetas con tu URL

3. 📧 **Firma de Email**
   - Agrega link a tu sitio en tu firma

4. 📊 **Google Analytics**
   - Crea cuenta en analytics.google.com
   - Agrega tracking code

5. 🔍 **Google My Business**
   - Agrega tu sitio a tu perfil

6. 📱 **WhatsApp**
   - Considera agregar botón de WhatsApp

---

## 🆘 Si algo no funciona:

1. 📖 Lee QUICKSTART.md
2. 📖 Lee SETUP.md (más detallado)
3. 📖 Lee NEON_SETUP.md (para DB)
4. 📖 Lee RESEND_SETUP.md (para emails)
5. ✅ Revisa CHECKLIST.md

---

**¡Mucho éxito con tu negocio! 🏗️✨**
