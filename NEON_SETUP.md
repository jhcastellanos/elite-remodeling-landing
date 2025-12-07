# 🗄️ Configuración de Neon Database - Guía Paso a Paso

## 📝 ¿Qué es Neon?

Neon es una base de datos PostgreSQL serverless completamente gratis para proyectos pequeños y medianos. Incluye:
- ✅ 512 MB de almacenamiento
- ✅ 100 horas de computación por mes
- ✅ Escalamiento automático
- ✅ Conexiones serverless
- ✅ Sin tarjeta de crédito requerida

---

## 🚀 Paso 1: Crear Cuenta en Neon

1. Ve a [https://neon.tech](https://neon.tech)
2. Click en "Sign Up" (arriba a la derecha)
3. Puedes registrarte con:
   - GitHub (Recomendado - más rápido)
   - Google
   - Email

---

## 🏗️ Paso 2: Crear Tu Proyecto

1. Una vez dentro, click en "Create a project" o "New Project"
2. Completa los datos:
   - **Project name**: `elite-remodeling` (o el nombre que prefieras)
   - **Database name**: `neondb` (mantén el predeterminado)
   - **Region**: Selecciona `US East (Ohio)` o el más cercano a Florida
   - **Postgres version**: Deja la última versión

3. Click en "Create Project"

---

## 🔗 Paso 3: Obtener la Connection String

1. Una vez creado el proyecto, verás el dashboard
2. Busca la sección "Connection string" o "Connect"
3. Verás algo como:

```
postgresql://username:password@ep-cool-name-123456.us-east-2.aws.neon.tech/neondb?sslmode=require
```

4. **Copia esta URL completa** (incluye el `?sslmode=require` al final)

---

## 📋 Paso 4: Configurar en Tu Proyecto

1. En tu proyecto, crea el archivo `.env.local`:

```bash
cp .env.local.example .env.local
```

2. Abre `.env.local` y pega tu connection string:

```bash
DATABASE_URL=postgresql://username:password@ep-cool-name-123456.us-east-2.aws.neon.tech/neondb?sslmode=require
```

---

## 🛠️ Paso 5: Crear las Tablas

Ejecuta estos comandos en orden:

```bash
# 1. Generar las migraciones
npm run db:generate

# 2. Aplicar los cambios a Neon
npm run db:push
```

Deberías ver un mensaje de éxito confirmando que la tabla `quotes` fue creada.

---

## 👀 Paso 6: Verificar (Opcional)

### Opción A: Usar Drizzle Studio

```bash
npm run db:studio
```

Esto abrirá una interfaz visual en tu navegador donde puedes ver y editar tus datos.

### Opción B: Desde Neon Console

1. En el dashboard de Neon, ve a "SQL Editor"
2. Ejecuta esta query:

```sql
SELECT * FROM quotes;
```

Debería mostrar la tabla vacía (sin datos todavía).

---

## 🎯 Estructura de la Tabla `quotes`

Tu tabla tiene estos campos:

| Campo | Tipo | Descripción |
|-------|------|-------------|
| id | serial | ID único (auto-incrementa) |
| name | varchar(255) | Nombre del cliente |
| email | varchar(255) | Email del cliente |
| phone | varchar(20) | Teléfono |
| address | text | Dirección del proyecto |
| city | varchar(100) | Ciudad |
| service_type | varchar(100) | Tipo de servicio solicitado |
| project_description | text | Descripción del proyecto |
| budget | varchar(50) | Presupuesto estimado |
| preferred_contact_method | varchar(20) | email, phone o both |
| created_at | timestamp | Fecha de creación |

---

## 🔒 Seguridad

**IMPORTANTE:** 
- ❌ NUNCA compartas tu DATABASE_URL públicamente
- ❌ NUNCA la subas a GitHub sin `.gitignore`
- ✅ Manténla solo en `.env.local` (que está en `.gitignore`)
- ✅ Para producción, úsala como variable de entorno en Vercel

---

## 📊 Monitorear Uso

1. En el dashboard de Neon, ve a "Usage"
2. Aquí puedes ver:
   - Almacenamiento usado
   - Horas de computación
   - Número de conexiones

**Plan Gratuito incluye:**
- 512 MB de almacenamiento (suficiente para ~50,000 cotizaciones)
- 100 horas de computación/mes (más que suficiente)

---

## 🆘 Problemas Comunes

### Error: "connection refused"
- Verifica que copiaste la URL completa
- Asegúrate de incluir `?sslmode=require`

### Error: "password authentication failed"
- La URL de Neon incluye usuario y contraseña
- No modifiques la URL, cópiala exactamente como te la da Neon

### Error: "relation does not exist"
- No ejecutaste `npm run db:push`
- Ejecuta los comandos del Paso 5

---

## 🎉 ¡Listo!

Tu base de datos está configurada. Ahora cuando alguien llene el formulario en tu landing page:

1. ✅ Los datos se guardan en Neon
2. ✅ Recibes un email con la información
3. ✅ Puedes ver todas las cotizaciones en Drizzle Studio

---

## 📈 Próximos Pasos

- Configura Resend para recibir emails (ver `QUICKSTART.md`)
- Inicia el servidor de desarrollo con `npm run dev`
- Prueba el formulario de cotización
- Revisa los datos en Drizzle Studio

¿Necesitas más ayuda? Revisa la documentación de [Neon](https://neon.tech/docs) o [Drizzle](https://orm.drizzle.team).
