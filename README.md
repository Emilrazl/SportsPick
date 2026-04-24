# ⚡ SportsPick — Спортивные прогнозы

Мобильное приложение для спортивных прогнозов на React Native (Expo).  
Цветовая схема: чёрно-оранжевая 🖤🟠

## 📱 Экраны

| Экран | Описание |
|-------|----------|
| 🏠 Главная | Горячие матчи, статистика, фильтры по спорту |
| ⚽ Матчи | Все события с поиском и фильтрами по лиге/дню |
| 🎯 Мои пики | История прогнозов, статусы, симуляция результатов |
| 🏆 Рейтинг | Таблица лидеров, топ-3 подиум, твоя позиция |
| 👤 Профиль | Достижения, XP-прогресс, настройки |

## 🚀 Запуск

### Требования
- Node.js 18+
- npm или yarn
- Expo CLI: `npm install -g expo-cli`
- Приложение **Expo Go** на Android/iOS

### Установка

```bash
cd SportsPick
npm install
npx expo start
```

Затем отсканируй QR-код в **Expo Go** на телефоне.

## 🎮 Как работает

1. **Выбираешь матч** → нажимаешь на коэффициент (П1 / X / П2)
2. **Прогноз сохраняется** в разделе "Мои пики"
3. **Симулируешь итог** → видишь результат и получаешь очки
4. **Соревнуешься** с другими в рейтинге

## 🏗️ Структура

```
SportsPick/
├── App.js                    # Навигация (Bottom Tabs)
├── context/
│   └── PicksContext.js       # Глобальный стейт (матчи, пики, очки)
├── screens/
│   ├── HomeScreen.js         # Главная
│   ├── MatchesScreen.js      # Список матчей
│   ├── MyPicksScreen.js      # Мои прогнозы
│   ├── LeaderboardScreen.js  # Рейтинг
│   └── ProfileScreen.js      # Профиль
└── components/
    └── MatchCard.js          # Карточка матча с коэффициентами
```

## 📦 Зависимости

- `expo` ~52
- `react-navigation` (bottom-tabs)
- `@expo/vector-icons` (Ionicons)
- `react-native-screens`
- `react-native-safe-area-context`
- `firebase` (Remote Config)
- `onesignal-react-native` (Push-уведомления)
- `@react-native-async-storage/async-storage` (Локальное хранилище)

## 🔥 Firebase Remote Config & OneSignal Push

Приложение интегрировано с:
- **Firebase Remote Config** — для удалённого управления функциями и конфигурацией
- **OneSignal** — для отправки push-уведомлений

### Быстрый старт

1. Создайте Firebase проект: https://console.firebase.google.com/
2. Создайте OneSignal аккаунт: https://onesignal.com/
3. Скопируйте учётные данные в `.env.local`
4. Запустите приложение

**Полная инструкция:** см. [FIREBASE_ONESIGNAL_SETUP.md](FIREBASE_ONESIGNAL_SETUP.md)

### Примеры использования

```javascript
// Remote Config
import { useRemoteConfig } from './hooks/useRemoteConfig';

const config = useRemoteConfig('feature_leaderboard_enabled', true, 'boolean');
if (config.value) {
  // Рейтинг включён
}

// OneSignal теги
import { setOneSignalTag } from './services/oneSignalService';

await setOneSignalTag('user_level', 'gold');
```

## 📁 Структура проекта

```
SportsPick/
├── App.js                          # Главный компонент (навигация)
├── app.json                        # Конфиг Expo (имя, иконка, версия)
├── package.json                    # Зависимости
├── .env.local                      # Переменные окружения
├── .env.example                    # Шаблон переменных
├── FIREBASE_ONESIGNAL_SETUP.md    # Инструкция по настройке
│
├── context/
│   └── PicksContext.js             # Глобальный стейт
│
├── screens/                        # Экраны приложения
│   ├── HomeScreen.js
│   ├── MatchesScreen.js
│   ├── MyPicksScreen.js
│   ├── LeaderboardScreen.js
│   └── ProfileScreen.js
│
├── components/
│   └── MatchCard.js                # Компоненты UI
│
├── services/                       # Интеграции
│   ├── firebase-config.js          # Firebase конфиг
│   ├── remoteConfigService.js      # Remote Config API
│   └── oneSignalService.js         # OneSignal Push API
│
└── hooks/
    └── useRemoteConfig.js          # React хуки
```

## 🎯 Публикация с обновлением названия и иконки

После публикации первой версии, чтобы обновить название и иконку:

1. Обновите `app.json`:
```json
{
  "expo": {
    "name": "Новое название",
    "icon": "./assets/new-icon.png"
  }
}
```

2. Подготовьте иконку 1024x1024px
3. Обновите версию в `app.json` и `package.json`
4. Пересоберите и опубликуйте обновление
