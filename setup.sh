#!/bin/bash

# Script de configuración inicial para Elite Remodeling Landing Page

echo "🏗️  Elite Remodeling & Construction - Setup Script"
echo "=================================================="
echo ""

# Check if .env.local exists
if [ -f .env.local ]; then
    echo "✅ .env.local ya existe"
else
    echo "📝 Creando archivo .env.local..."
    cp .env.local.example .env.local
    echo "⚠️  IMPORTANTE: Edita .env.local con tus credenciales antes de continuar"
    echo ""
    read -p "¿Has configurado tus variables de entorno? (y/n) " -n 1 -r
    echo ""
    if [[ ! $REPLY =~ ^[Yy]$ ]]; then
        echo "❌ Por favor configura .env.local primero"
        exit 1
    fi
fi

echo ""
echo "🔄 Generando esquema de base de datos..."
npm run db:generate

echo ""
echo "📤 Aplicando cambios a Neon..."
npm run db:push

echo ""
echo "✅ ¡Configuración completada!"
echo ""
echo "🚀 Para iniciar el servidor de desarrollo, ejecuta:"
echo "   npm run dev"
echo ""
echo "📊 Para ver tus datos, ejecuta:"
echo "   npm run db:studio"
echo ""
