---
lang: es
appSlug: elixir-order
appName: Elixir Order
docType: privacy
title: Política de Privacidad — Elixir Order
description: Cómo FarfetchDev recopila, utiliza, almacena y protege tu información en la aplicación Android Elixir Order (com.aistudio.botiorden.vqmrzx).
packageName: com.aistudio.botiorden.vqmrzx
developer: FarfetchDev
contactEmail: farfetchdev@hotmail.com
lastUpdated: 21 de diciembre de 2026
summaryPoints:
  - Puedes jugar Elixir Order completamente en modo local sin crear una cuenta.
  - La sincronización en Firebase Firestore, Google Drive (appDataFolder) y Google Play Games es 100% opcional.
  - Utiliza Google AdMob (anuncios bonificados opcionales e intersticiales) con consentimiento UMP en EEE, Reino Unido y Suiza.
  - No vendemos datos personales ni solicitamos permisos de cámara, micrófono, ubicación o contactos.
---

Esta Política de Privacidad explica cómo **FarfetchDev** («nosotros») recopila, utiliza, almacena y protege la información cuando utilizas la aplicación móvil **Elixir Order** (nombre de paquete: `com.aistudio.botiorden.vqmrzx`).

Al descargar o usar **Elixir Order**, aceptas las prácticas descritas en esta política. Si no estás de acuerdo con ella, por favor no utilices la aplicación.

## 1. Información que recopilamos y cómo se almacena

Puedes jugar **Elixir Order** completamente en modo local **sin crear una cuenta**. Los datos tratados dependen de las funciones opcionales que decidas utilizar:

### a) Almacenamiento local en el dispositivo (siempre activo)

Guardamos tu progreso y preferencias localmente en tu dispositivo (base de datos Room y `SharedPreferences`), incluyendo:

- Avance en los niveles de Aventura, estrellas, récords por cantidad de botellas, monedas y pistas disponibles.
- Rachas y resultados del Desafío Diario (*Elixir Diario*).
- Diseños de botellas y fondos desbloqueados/equipados.
- Preferencias de usuario: idioma, tutorial completado, silencio general, volumen de música, volumen de efectos y vibración.

Estos datos locales pueden respaldarse automáticamente a través de **Android Auto Backup** en tu cuenta personal de Android, según la configuración de tu dispositivo.

### b) Sincronización opcional en la nube (Google Sign-In + Firebase Firestore)

Si decides iniciar sesión con tu cuenta de Google de forma voluntaria, utilizamos **Firebase Authentication** (mediante Android Credential Manager) y **Cloud Firestore** para sincronizar tu progreso entre dispositivos. Los datos almacenados en tu documento privado (`users/{userId}`) son únicamente:

- Identificador único de usuario (`userId`) y nombre visible (`displayName`).
- Estadísticas de juego: `totalWins`, `totalGamesPlayed`, `coins`, `hintsRemaining`, `lastBottleCount`, `doubleCoinsDateKey`, `doubleCoinsUsedToday`.
- Progreso y cosméticos: `records`, `adventureLevels`, `cosmeticUnlocks`, `selectedBottleStyle`, `selectedBackdropId`, `soundEnabled`.
- Metadatos técnicos: `schemaVersion`, `createdAt`, `updatedAt`.

No vendemos ni compartimos tu nombre, correo electrónico ni progreso con terceros con fines de marketing. No tenemos acceso a tu contraseña de Google.

### c) Respaldos opcionales en Google Drive (`appDataFolder`)

Si eliges guardar o restaurar una copia de seguridad en tu Google Drive, la aplicación solicita exclusivamente el permiso limitado `https://www.googleapis.com/auth/drive.appdata`. Este permiso **solo** permite leer y escribir el archivo privado `botiorden_backup.json` dentro de la carpeta oculta de la app en tu propio Google Drive. No tenemos acceso a ningún otro archivo, foto o documento de tu Drive.

### d) Google Play Games Services v2 (opcional)

Si vinculas tu cuenta de Google Play Games, utilizamos los servicios oficiales de Google Play Games para gestionar el inicio de sesión y guardar instantáneas (*Snapshots*) de tu progreso de juego.

### e) Analítica, diagnóstico y seguridad (Firebase)

Para equilibrar la dificultad de los niveles, mejorar la estabilidad y prevenir abusos, la aplicación utiliza:

- **Firebase Analytics**: recopila eventos agregados de uso del juego sin incluir datos personales sensibles (`match_start`, `match_complete`, `daily_challenge_win`, `hint_used`, `ad_reward_earned`, `cosmetic_unlocked`, `tutorial_completed`, `result_shared`, `in_app_review_requested`).
- **Firebase Crashlytics**: recopila informes de cierre inesperado, trazas de error técnicas, registros no fatales y metadatos básicos del dispositivo (modelo, versión de Android y versión de la app).
- **Firebase App Check**: ayuda a verificar que las solicitudes a los servicios en la nube provengan de la aplicación auténtica y prevenir abuso o fraude automatizado.

### f) Publicidad y consentimiento de privacidad (Google AdMob y UMP)

**Elixir Order** muestra anuncios gestionados por **Google AdMob**:

- **Anuncios bonificados opcionales**: solo se muestran si el jugador elige verlos (recarga de pistas, segunda oportunidad de intentos y tiempo, duplicar monedas de victoria y desbloqueo de diseños).
- **Anuncios intersticiales**: pueden aparecer de forma periódica en Modo Libre o después de completar los primeros 5 niveles de Aventura (respetando un tiempo de espera de 3 minutos entre anuncios).

AdMob y sus socios publicitarios pueden recopilar y procesar el **Identificador de publicidad de Android (AAID)**, dirección IP aproximada, interacciones con anuncios y datos de diagnóstico del dispositivo para mostrar anuncios (personalizados o no personalizados según tu consentimiento y ubicación).

En el Espacio Económico Europeo (EEE), el Reino Unido y Suiza, utilizamos **Google User Messaging Platform (UMP)** para solicitar tu consentimiento antes de mostrar anuncios. Cuando la normativa lo requiera, puedes volver a abrir y modificar tus preferencias desde el botón **Acerca de y Privacidad → Privacidad Ads** dentro del menú de la app.

### g) Reseñas integradas (Google Play In-App Review)

En determinados hitos de progreso (como completar ciertos niveles), podemos mostrar el cuadro de diálogo oficial de valoración de Google Play. La app no recibe ni almacena el texto ni la calificación que publiques.

## 2. Permisos del dispositivo

La aplicación solicita únicamente los permisos mínimos necesarios para funcionar:

- `INTERNET`: necesario para sincronización opcional en la nube, copias en Google Drive, analítica, diagnósticos y anuncios.
- `VIBRATE`: necesario para ofrecer vibración táctil opcional al comprobar secuencias (configurable desde *Configuración*).

**Elixir Order NO solicita** acceso a cámara, micrófono, ubicación GPS, contactos, llamadas, SMS, calendario ni archivos/galería de fotos.

## 3. Compartición de datos y enlaces a políticas de terceros

No vendemos tus datos personales. Solo se procesan datos técnicos con los siguientes proveedores de servicios de confianza de Google necesarios para el funcionamiento descrito:

- [Política de Privacidad de Google](https://policies.google.com/privacy)
- [Política de Privacidad y Seguridad en Firebase](https://firebase.google.com/support/privacy)
- [Política de Google AdMob y uso de datos en anuncios](https://support.google.com/admob/answer/6128543)
- [Google Play Services](https://policies.google.com/terms)

## 4. Público objetivo y privacidad de menores

**Elixir Order** está dirigida al **público general (personas de 13 años o más)** y **no está diseñada ni dirigida a menores de 13 años**. No recopilamos intencionadamente información personal de menores de 13 años. Si eres padre, madre o tutor legal y crees que un menor nos ha proporcionado datos personales, escríbenos a [farfetchdev@hotmail.com](mailto:farfetchdev@hotmail.com) y procederemos a eliminarlos de forma oportuna.

## 5. Seguridad y retención de datos

Aplicamos medidas técnicas razonables para proteger tu información:

- Toda comunicación con Firebase, Google Drive y AdMob se realiza mediante conexiones cifradas (**HTTPS/TLS**).
- El acceso a los documentos de Firestore está protegido mediante reglas de seguridad estrictas: cada usuario autenticado solo puede leer y modificar su propio perfil (`request.auth.uid == userId`), con validación de esquema y límite de frecuencia de escritura.
- Tus datos de progreso se conservan mientras mantengas la app instalada o tu cuenta sincronizada, o hasta que solicites su eliminación.

## 6. Tus derechos y eliminación de cuenta y datos

Según tu lugar de residencia (por ejemplo, **RGPD/GDPR** en Europa, **UK GDPR** en Reino Unido o **CCPA/CPRA** en California), puedes ejercer derechos de acceso, rectificación, limitación, oposición, portabilidad y eliminación de tus datos.

**Cómo eliminar tus datos de Elixir Order:**

1. **Datos locales en el dispositivo:** ve a *Ajustes del teléfono → Aplicaciones → Elixir Order → Almacenamiento → Borrar datos*, o desinstala la app.
2. **Copia privada en Google Drive:** puedes revocar el acceso de la app y eliminar sus datos ocultos desde *Cuenta de Google → Seguridad → Conexiones con apps y servicios de terceros → Elixir Order*, o desde *Google Drive → Configuración → Gestionar aplicaciones*.
3. **Datos en Google Play Games:** puedes eliminar tus datos de juego desde la app *Google Play Juegos → Ajustes → Tus datos → Eliminar cuenta y datos de Play Juegos*.
4. **Cuenta y datos en la nube (Firebase Auth y Firestore):**
   - Puedes cerrar sesión en cualquier momento desde el icono de usuario en la app (*Cerrar sesión*).
   - Para solicitar la **eliminación permanente** de tu cuenta autenticada y de tu documento de progreso en Firestore, envíanos un correo a [farfetchdev@hotmail.com](mailto:farfetchdev@hotmail.com) con el asunto `Solicitud de eliminación de datos - Elixir Order` e indica el correo electrónico de la cuenta de Google con la que iniciaste sesión. Procesaremos la eliminación en un plazo máximo de **30 días** y te enviaremos confirmación.
5. **Preferencias de publicidad:**
   - Dentro de la app: *Menú principal → Configuración → Acerca de y Privacidad → Privacidad Ads* (cuando esté disponible por región).
   - En Android: *Ajustes → Google → Anuncios* (para restablecer o eliminar el ID de publicidad).

## 7. Transferencias internacionales

Los servicios de Google (Firebase, Google Drive, Play Games y AdMob) pueden procesar datos en servidores ubicados fuera de tu país de residencia, siguiendo los mecanismos legales de protección aplicables establecidos por Google (como las Cláusulas Contractuales Tipo).

## 8. Cambios en esta Política de Privacidad

Podemos actualizar esta política ocasionalmente para reflejar mejoras en la app o cambios legales. La versión vigente siempre se publicará en esta misma página con la fecha de **Última actualización** en la parte superior.

## 9. Contacto

Si tienes preguntas, dudas sobre privacidad o solicitudes relacionadas con tus datos, contáctanos en:

- **Desarrollador:** FarfetchDev
- **Correo electrónico:** [farfetchdev@hotmail.com](mailto:farfetchdev@hotmail.com)
- **Aplicación:** Elixir Order (`com.aistudio.botiorden.vqmrzx`)
