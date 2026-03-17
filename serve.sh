#!/bin/bash

# AZURA Brussels - Local Server Script
# Lance le site en local pour tester avant le déploiement

echo "🎵 Lancement du serveur AZURA Brussels..."
echo ""
echo "📍 Ouvrez votre navigateur et allez à:"
echo "👉 http://localhost:8000"
echo ""
echo "Pour arrêter le serveur: Appuyez sur Ctrl+C"
echo ""

# Vérifier si Python 3 est installé
if command -v python3 &> /dev/null; then
    python3 -m http.server 8000 --bind 127.0.0.1
elif command -v python &> /dev/null; then
    python -m http.server 8000 --bind 127.0.0.1
else
    echo "❌ Python n'est pas installé."
    echo "Installez Python 3 depuis python.org"
    exit 1
fi
