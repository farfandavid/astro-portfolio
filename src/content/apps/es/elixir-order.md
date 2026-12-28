---
lang: es
appSlug: elixir-order
title: Elixir Order
tagline: Deducción alquímica, desafíos diarios y estrategia visual en tu taller de pociones.
summary: Juego de rompecabezas para Android con modo Aventura, Desafío Diario, Modo Libre, personalización de frascos y sincronización opcional en la nube.
category: Rompecabezas · Estrategia
packageName: com.aistudio.botiorden.vqmrzx
status: published
statusLabel: Disponible en Android
platform: Android
banner: /images/apps/elixir-order.jpg
accent: amber
featured: true
order: 1
contactEmail: farfetchdev@hotmail.com
techStack:
  - Kotlin
  - Android SDK
  - Room Database
  - Firebase Auth & Firestore
  - Google Play Games v2
  - Google Drive AppData
  - AdMob & UMP
highlights:
  - title: Modo Aventura y Modo Libre
    description: Progresa a través de niveles estructurados con estrellas y récords por cantidad de botellas, o practica a tu ritmo en partidas rápidas.
  - title: Elixir Diario
    description: Un reto diario para poner a prueba tu lógica, sostener rachas y superar tus propios tiempos y movimientos.
  - title: Taller personalizable
    description: Desbloquea diseños de botellas y fondos para tu taller utilizando monedas obtenidas jugando o mediante anuncios bonificados opcionales.
  - title: Offline primero, nube opcional
    description: Juega completamente sin cuenta ni conexión, o activa copias privadas en Google Drive, Firestore y Google Play Games.
privacySnapshot:
  - label: Modo offline
    value: Completo sin crear cuenta
  - label: Permisos
    value: Solo INTERNET y VIBRATE (opcional)
  - label: Compras integradas
    value: Sin pagos ni suscripciones
  - label: Publicidad
    value: AdMob (bonificados opcionales e intersticiales con UMP)
---

**Elixir Order** es un juego de lógica y deducción ambientado en un taller de alquimia donde debes descubrir el orden exacto de una secuencia de elixires usando pistas, memoria visual y estrategia.

El juego fue pensado para disfrutarse en sesiones cortas o largas sin fricción: todo tu progreso principal (niveles de Aventura, estrellas, récords, rachas del *Elixir Diario*, monedas y cosméticos) se almacena primero de forma local en tu dispositivo mediante Room y `SharedPreferences`.

Para quienes cambian de teléfono o desean conservar sus avances entre dispositivos, la aplicación integra sincronización voluntaria con **Google Sign-In + Cloud Firestore**, respaldos privados en la carpeta oculta de **Google Drive (`appDataFolder`)** e instantáneas con **Google Play Games Services v2**. Ninguna de estas opciones es obligatoria para jugar.
