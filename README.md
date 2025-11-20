# 🌱 AgroApp - Sistema Inteligente de Recomendación de Cultivos
## 📋 Descripción

AgroApp es una aplicación móvil desarrollada en React Native diseñada para agricultores de Boyacá, Colombia. El sistema analiza las condiciones del suelo de la finca y recomienda los cultivos más adecuados mediante algoritmos de compatibilidad, además de monitorear el estado actual de los cultivos y enviar alertas de riego.

**Objetivo:** Optimizar la producción agrícola mediante recomendaciones basadas en datos del suelo (pH, nitrógeno, fósforo, potasio) y condiciones climáticas locales.

## ✨ Características Principales

### 🎯 Sistema de Recomendación
- **Top 3 cultivos recomendados** con porcentaje de compatibilidad (basado en análisis de suelo)
- Información detallada de cada cultivo (dificultad, requerimientos de agua, luz solar, rentabilidad)
- Lista completa de cultivos disponibles ordenados por compatibilidad
- Medallas visuales para los 3 mejores cultivos

### 🌾 Monitoreo de Cultivos Actuales
- Vista en tiempo real del estado de cada cultivo
- Sistema de alertas por colores (saludable, advertencia, crítico)
- Contador de días sin riego
- Barra de progreso de crecimiento
- Fechas de siembra y cosecha estimada
- Botones de acción rápida para riego urgente

### 📊 Análisis de Suelo
- Visualización de datos de pH
- Niveles de nitrógeno, fósforo y potasio
- Humedad y temperatura del suelo
- Interfaz clara con indicadores visuales

### 💧 Sistema de Alertas
- Notificaciones de riego necesario
- Priorización por urgencia (crítico, advertencia, normal)
- Alertas visuales en la navegación

### ⚙️ Configuración y Personalización
- Perfil del agricultor
- Ubicación de la finca
- Activación/desactivación de notificaciones
- Análisis automático de datos
- Historial de análisis

## 🛠️ Tecnologías Utilizadas

| Tecnología | Versión | Uso |
|------------|---------|-----|
| React Native | 0.81.5 | Framework principal |
| Expo | ~54.0.18 | Plataforma de desarrollo |
| JavaScript | ES6+ | Lenguaje de programación |
| Lucide React Native | 0.546.0 | Iconos |
| React Navigation | 7.x | Navegación entre pantallas |

## 📁 Estructura del Proyecto

```
AgroApp/
├── App.js                              # Componente principal y navegación
├── src/
│   ├── screens/                        # Pantallas de la aplicación
│   │   ├── HomeScreen.js              # Pantalla principal con resumen
│   │   ├── RecommendationsScreen.js   # Lista completa de recomendaciones
│   │   ├── MyCropsScreen.js           # Gestión de cultivos actuales
│   │   └── SettingsScreen.js          # Configuración de la app
│   ├── components/                     # Componentes reutilizables
│   │   ├── BottomNavigation.js        # Barra de navegación inferior
│   │   └── StatusBarCustom.js         # Barra de estado personalizada
│   └── styles/                         # Estilos centralizados
│       └── styles.js                  # Todos los estilos del proyecto
├── package.json                        # Dependencias del proyecto
└── README.md                          # Documentación
```

## 🚀 Instalación y Configuración

### Prerrequisitos

- Node.js (v18 o superior)
- npm o yarn
- Expo CLI
- Expo Go app (para pruebas en dispositivo físico)

### Pasos de Instalación

1. **Clonar el repositorio**
```bash
git clone https://github.com/tu-usuario/agroapp.git
cd AgroApp
```

2. **Instalar dependencias**
```bash
npm install
```
3. **Verificar las dependencias**
```bash
npm install lucide-react-native
npm install @react-navigation/native
npm install @react-navigation/bottom-tabs
npm install react-native-safe-area-context
npm install react-native-screens
```

6. **Ejecutar la aplicación**
```bash
npm start
# o
npx expo start
```

7. **Probar en dispositivo**
   - Escanea el código QR con Expo Go (Android/iOS)
   - O presiona `a` para Android emulator
   - O presiona `i` para iOS simulator (solo Mac)

## 📱 Pantallas de la Aplicación

### 1. Home (Inicio)
- Saludo personalizado y ubicación
- Tarjeta de análisis de suelo rápido
- Top 3 cultivos recomendados (resumen)
- Cultivos actuales con estado de riego
- Estadísticas rápidas

### 2. Recomendaciones
- Lista completa de cultivos disponibles
- Porcentaje de compatibilidad para cada cultivo
- Medallas para los top 3 (oro, plata, bronce)
- Información detallada: dificultad, agua, sol, tiempo de crecimiento
- Beneficios específicos de cada cultivo
- Botón para comenzar a cultivar

### 3. Mis Cultivos
- Lista de todos los cultivos activos
- Barra de alertas (cultivos críticos y en advertencia)
- Estado visual por colores
- Información de riego (días sin regar)
- Progreso de crecimiento
- Fechas de siembra y cosecha
- Botones de acción (regar ahora, programar riego)

### 4. Ajustes
- Información de perfil del agricultor
- Ubicación de la finca
- Configuración de análisis automático
- Activar/desactivar notificaciones
- Historial de análisis
- Ayuda y soporte
- Cerrar sesión
```

## 📊 Datos y Algoritmo de Recomendación

### Datos de Entrada (Simulados)
```javascript
{
  ph: 6.5,
  nitrogen: 'Medio',
  phosphorus: 'Alto',
  potassium: 'Medio',
  humidity: '65%',
  temperature: '22°C'
}
```

### Cultivos con Compatibilidad
Cada cultivo tiene un porcentaje de compatibilidad calculado según:
- pH del suelo
- Niveles de nutrientes (N, P, K)
- Condiciones climáticas
- Histórico de datos de la región

**Ejemplo:**
```javascript
{
  name: 'Maíz',
  compatibility: 95%,  // Muy compatible
  difficulty: 'Fácil',
  waterNeeds: 'Moderado',
  profitability: 'Alta'
}
```

## 🔄 Estados de los Cultivos

| Estado | Color | Descripción |
|--------|-------|-------------|
| `healthy` | Verde (#10b981) | Cultivo saludable, no requiere atención |
| `warning` | Naranja (#f59e0b) | Necesita riego en los próximos días |
| `critical` | Rojo (#ef4444) | Riego urgente requerido |

## 🔔 Sistema de Alertas

Las alertas se activan cuando:
- **Crítico:** 5+ días sin riego
- **Advertencia:** 3-4 días sin riego
- **Normal:** 0-2 días sin riego

## 🚧 Próximas Funcionalidades

- [ ] Integración con API de análisis de suelo real
- [ ] Almacenamiento local con AsyncStorage
- [ ] Sistema de notificaciones push
- [ ] Predicción climática integrada
- [ ] Sistema de recordatorios de tareas
- [ ] Calculadora de costos y ganancias
- [ ] Modo offline completo
- [ ] Exportar reportes en PDF

## 🐛 Problemas Conocidos

- Los datos actualmente son simulados (hardcoded)
- No hay persistencia de datos entre sesiones
- Las notificaciones no están implementadas aún

## 🤝 Contribuir

Las contribuciones son bienvenidas. Por favor:

1. Fork el proyecto
2. Crea una rama para tu feature (`git checkout -b feature/AmazingFeature`)
3. Commit tus cambios (`git commit -m 'Add some AmazingFeature'`)
4. Push a la rama (`git push origin feature/AmazingFeature`)
5. Abre un Pull Request

## 📄 Licencia

Este proyecto está bajo la Licencia MIT - ver el archivo [LICENSE](LICENSE) para más detalles.

## 👥 Autores

- **Equipo de Desarrollo** - *Desarrollo inicial* - Semillero UPTC

## 🙏 Agradecimientos

- Agricultores de Tunja, Boyacá por sus aportes
- Universidad Pedagógica y Tecnológica de Colombia (UPTC)
- Comunidad de React Native
- Expo team

## 📞 Contacto

- Email: juan.moreno22@uptc.edu.co
- Ubicación: Tunja, Boyacá, Colombia

---

**Desarrollado con ❤️ para los agricultores de Colombia 🇨🇴**

*Versión: 1.0.0*
*Última actualización: Noviembre 2024*
