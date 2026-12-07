# 🇮🇹 Parla Subito

**Italiano real y conversacional diseñado específicamente para hispanohablantes.**  
Una aplicación web progresiva (*mobile-first* PWA) construida con React y TypeScript que aprovecha la cercanía entre el español y el italiano —y ataca directamente sus trampas— para que puedas entender y hablar desde el primer día.

---

## ✨ Qué incluye

- **🗺️ Ruta de Aprendizaje Progresiva (`Gioco`)**  
  Niveles estructurados por semanas y subniveles con desbloqueo por precisión (≥ 80 % al primer intento), racha diaria, corazones regenerables, sistema de combos y misiones diarias.

- **📖 Vocabolario de Alta Frecuencia (`1,000 entradas`)**  
  Léxico cotidiano basado en corpus orales y el *Nuovo Vocabolario di Base (NVdB)*, organizado en 6 categorías temáticas:
  - **Verbos (150):** conjugaciones completas en *Presente* y *Passato Prossimo* con indicación explícita de auxiliar (`avere` / `essere`).
  - **Objetos y Casa (200)**, **Comida y Bar (200)**, **Ciudad y Transporte (180)**, **Personas y Tiempo (150)** y **Adjetivos y Conectores (120)** con género, artículo, plurales irregulares, ejemplos bilingües y modo *Flashcards*.

- **🎭 False Friends (`100 falsi amici`)**  
  Entrenamiento dedicado a las trampas clásicas entre español e italiano (*burro*, *salire*, *caldo*, *guardare*, *largo*, *imbarazzata*), mostrando tanto el significado real como la traducción correcta de la palabra española.

- **⚡ Modos Situacionales (`Modi`)**  
  - **Ripasso SRS:** algoritmo de repetición espaciada (cajas de Leitner) conectado globalmente a todo el vocabulario, falsos amigos, mapa y errores reales.
  - **Modo Calcio & Modo Serata:** frases de supervivencia para partidos, bares, aperitivos y salidas nocturnas.
  - **Letture Veloci:** diálogos tipo chat con audio por burbuja, glosario integrado y mini-quiz.
  - **Parolacce + alternative sicure:** comprensión de jerga coloquial sin meterte en apuros.

- **🧠 Studio & Gramática Interactiva**  
  - Mecánicas clave (pronunciación `C/G/H/GN/GLI`, preposiciones articuladas, etc.) con **constructor de oraciones** token por token.
  - **Cuaderno de errores reales:** guarda expresiones escuchadas en la calle para integrarlas automáticamente a tu cola SRS.
  - **Glosario interactivo en vivo:** toca cualquier palabra o modismo en italiano dentro de las preguntas para ver su traducción sin spoilers.

- **🔊 Audio Nativo (Web Speech TTS)**  
  Pronunciación integrada en tarjetas, ejemplos, verbos conjugados y ejercicios de escucha con control de velocidad (normal y lento).

---

## 🛠️ Stack Técnico

- **Frontend:** React 18 + TypeScript + Vite
- **Motor de aprendizaje:** Sistema SRS por cajas de Leitner, cola de repetición de errores en sesión y persistencia local (`localStorage` con exportación/importación JSON)
- **Audio:** Web Speech API (`speechSynthesis` en `it-IT`)
- **Despliegue:** GitHub Pages + GitHub Actions (CI/CD automático)

---

## 🚀 Ejecución local

```bash
# Instalar dependencias
npm install

# Iniciar servidor de desarrollo
npm run dev

# Compilar para producción
npm run build
