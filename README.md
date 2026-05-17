# Quick Discord Token Login — QDTL

Extension para navegadores basados en Chromium para inyectar tokens de autenticacion de Discord directamente en el localStorage, automatizando el proceso de login para entornos de desarrollo y testing.

![Preview](source/image.png)

---

## Caracteristicas

- Inyeccion de token en `localStorage` mediante iframe sandboxed
- Recarga automatica si la pagina sigue en `/login`
- Interfaz con estilo Discord (dark theme)
---

## Estructura

```
extension/
├── manifest.json
├── popup.html
├── popup.js
├── background.js
└── source/
    └── image.png
```

---

## Instalacion

1. Clona o descarga el repositorio
2. Abre `chrome://extensions` en tu navegador
3. Activa **Modo desarrollador**
4. Click en **Cargar descomprimida**
5. Selecciona la carpeta del proyecto

---

## Uso

1. Abre la extension desde la barra del navegador
2. Pega tu token en el campo **Token**
3. Click en **Inyectar**
4. La extension abre `discord.com/login` e inyecta el token automaticamente

---

> [!WARNING]
> Solo para uso en entornos de desarrollo y testing propios. No usar con cuentas de terceros.