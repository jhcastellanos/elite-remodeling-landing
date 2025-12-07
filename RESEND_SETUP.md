# 📧 Configuración de Resend - Guía Paso a Paso

## 📝 ¿Qué es Resend?

Resend es un servicio moderno de emails para desarrolladores. Plan gratuito incluye:
- ✅ 3,000 emails por mes
- ✅ 100 emails por día
- ✅ Sin tarjeta de crédito
- ✅ API simple y confiable

---

## 🚀 Paso 1: Crear Cuenta

1. Ve a [https://resend.com](https://resend.com)
2. Click en "Start Building" o "Sign Up"
3. Regístrate con:
   - GitHub (Recomendado)
   - Google
   - Email

---

## 🔑 Paso 2: Crear API Key

1. Una vez dentro del dashboard, ve a "API Keys" en el menú lateral
2. Click en "Create API Key"
3. Dale un nombre descriptivo: `elite-remodeling-production`
4. Permisos: Deja "Sending access" (es lo que necesitas)
5. Click en "Create"
6. **¡IMPORTANTE!** Copia la key inmediatamente - solo la verás una vez

La key se ve así:
```
re_123456789abcdefghijklmnop
```

---

## 📋 Paso 3: Configurar en Tu Proyecto

1. Abre tu archivo `.env.local`
2. Pega tu API key:

```bash
RESEND_API_KEY=re_123456789abcdefghijklmnop
```

3. Configura tu email de contacto:

```bash
CONTACT_EMAIL=tu-email@gmail.com
```

Este es el email donde recibirás las solicitudes de cotización.

---

## 📮 Paso 4: Probar el Email

### Usando el Dominio de Prueba (Desarrollo)

Por defecto, el proyecto usa `onboarding@resend.dev` para enviar emails. Esto funciona inmediatamente para pruebas.

**Limitaciones del dominio de prueba:**
- ⚠️ Solo puedes enviar a emails verificados
- ⚠️ Los emails pueden ir a spam
- ✅ Perfecto para desarrollo y pruebas

### Verificar Tu Email para Pruebas

1. En Resend dashboard, ve a "Emails" → "Audience"
2. Agrega tu email de prueba
3. Verifica el email (revisa tu inbox)
4. Ahora puedes recibir emails de prueba

---

## 🌐 Paso 5: Usar Tu Propio Dominio (RECOMENDADO para Producción)

### ¿Por qué usar tu dominio?

- ✅ Mejor entrega (no va a spam)
- ✅ Más profesional
- ✅ Sin limitaciones de envío
- ✅ Tu marca en los emails

### Configuración

#### 1. Agregar Dominio en Resend

1. En el dashboard, ve a "Domains"
2. Click en "Add Domain"
3. Ingresa tu dominio: `eliteremodeling.com` (sin www)
4. Click en "Add"

#### 2. Configurar DNS

Resend te dará 3 registros DNS para agregar:

**SPF Record (TXT):**
```
Type: TXT
Name: @
Value: v=spf1 include:_spf.resend.com ~all
```

**DKIM Record (TXT):**
```
Type: TXT
Name: resend._domainkey
Value: [valor largo que te da Resend]
```

**DMARC Record (TXT):**
```
Type: TXT
Name: _dmarc
Value: v=DMARC1; p=none;
```

#### 3. Agregar Registros en tu Proveedor de Dominio

Depende de dónde compraste tu dominio:

**GoDaddy:**
1. DNS → Manage Zones → Add Record
2. Agrega cada registro como TXT

**Namecheap:**
1. Domain List → Manage → Advanced DNS
2. Add New Record → TXT Record

**Cloudflare:**
1. DNS → Add Record → Type: TXT
2. Agrega cada uno

#### 4. Verificar Dominio

1. Vuelve a Resend
2. En "Domains", click en "Verify"
3. Puede tardar hasta 48 horas (usualmente 10-30 minutos)

#### 5. Actualizar el Código

Una vez verificado, edita `app/api/quotes/route.ts`:

```typescript
from: "Elite Remodeling <cotizaciones@tudominio.com>",
```

---

## 🎨 Personalizar los Emails

### Cambiar el Template

Edita `app/api/quotes/route.ts` en la línea ~25:

```typescript
await resend.emails.send({
  from: "Elite Remodeling <cotizaciones@tudominio.com>",
  to: process.env.CONTACT_EMAIL,
  replyTo: validatedData.email, // Permite responder directo al cliente
  subject: `Nueva Cotización - ${validatedData.serviceType}`,
  html: `
    <!DOCTYPE html>
    <html>
      <head>
        <style>
          body { font-family: Arial, sans-serif; }
          .header { background: linear-gradient(135deg, #0ea5e9 0%, #f97316 100%); color: white; padding: 20px; }
          .content { padding: 20px; }
          .info { background: #f3f4f6; padding: 15px; margin: 10px 0; border-radius: 8px; }
          .label { font-weight: bold; color: #374151; }
        </style>
      </head>
      <body>
        <div class="header">
          <h1>Nueva Solicitud de Cotización</h1>
        </div>
        <div class="content">
          <div class="info">
            <p><span class="label">Cliente:</span> ${validatedData.name}</p>
            <p><span class="label">Email:</span> ${validatedData.email}</p>
            <p><span class="label">Teléfono:</span> ${validatedData.phone}</p>
          </div>
          <div class="info">
            <p><span class="label">Dirección:</span> ${validatedData.address}</p>
            <p><span class="label">Ciudad:</span> ${validatedData.city}</p>
          </div>
          <div class="info">
            <p><span class="label">Servicio:</span> ${validatedData.serviceType}</p>
            <p><span class="label">Presupuesto:</span> ${validatedData.budget || 'No especificado'}</p>
            <p><span class="label">Contactar por:</span> ${validatedData.preferredContactMethod}</p>
          </div>
          <h3>Descripción del Proyecto:</h3>
          <div class="info">
            <p>${validatedData.projectDescription}</p>
          </div>
        </div>
      </body>
    </html>
  `,
});
```

---

## 📊 Monitorear Emails

### Dashboard de Resend

1. Ve a "Emails" en el menú
2. Verás todos los emails enviados:
   - ✅ Entregados (Delivered)
   - ⏳ En proceso (Queued)
   - ❌ Rebotados (Bounced)

### Ver Detalles

Click en cualquier email para ver:
- Timestamp exacto
- Estado de entrega
- IP del destinatario
- Errores (si los hay)

---

## 🆘 Problemas Comunes

### "Email not sent - API key missing"
- Verifica que `RESEND_API_KEY` esté en `.env.local`
- Reinicia el servidor de desarrollo

### "From address not verified"
- Si usas dominio personalizado, debe estar verificado
- Usa `onboarding@resend.dev` para pruebas

### Emails van a Spam
- Usa tu propio dominio verificado
- Configura SPF, DKIM y DMARC correctamente
- Evita palabras spam en el asunto

### Rate Limit Exceeded
- Plan gratuito: 100 emails/día
- Espera 24 horas o upgradea el plan

---

## 💡 Tips Pro

### 1. Email de Confirmación al Cliente

Puedes enviar un email de confirmación al cliente también:

```typescript
// Después del primer email
await resend.emails.send({
  from: "Elite Remodeling <cotizaciones@tudominio.com>",
  to: validatedData.email,
  subject: "Hemos Recibido Tu Solicitud de Cotización",
  html: `
    <h2>¡Gracias por contactarnos!</h2>
    <p>Hola ${validatedData.name},</p>
    <p>Hemos recibido tu solicitud para ${validatedData.serviceType}.</p>
    <p>Te contactaremos en las próximas 24 horas.</p>
    <p>Saludos,<br>Elite Remodeling Team</p>
  `,
});
```

### 2. Notificaciones por Slack/Discord

Puedes integrar webhooks para recibir notificaciones instantáneas en Slack o Discord cuando llegue una cotización.

### 3. Templates de Email

Para emails más complejos, usa React Email:
```bash
npm install @react-email/components
```

---

## 📈 Límites del Plan Gratuito

- ✅ 3,000 emails/mes
- ✅ 100 emails/día
- ✅ 1 dominio verificado
- ✅ Logs de 30 días

**¿Necesitas más?**
- **Pro**: $20/mes - 50,000 emails
- **Business**: Precios personalizados

Para una landing page de remodelación, el plan gratuito es más que suficiente.

---

## 🎉 ¡Listo!

Ahora cuando alguien llene el formulario:

1. ✅ Los datos se guardan en Neon
2. ✅ Recibes un email con toda la información
3. ✅ Puedes responder directamente al cliente (gracias a replyTo)

---

## 🔗 Recursos

- [Resend Docs](https://resend.com/docs)
- [React Email Templates](https://react.email)
- [Email Best Practices](https://resend.com/docs/send-with-nextjs)

¿Listo para probar? ¡Llena el formulario en tu landing page y verifica que recibas el email! 📧
