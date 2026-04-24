# 🚀 БЫСТРЫЙ СТАРТ: Firebase + OneSignal

## 📋 Что было добавлено

Ваше приложение SportsPick теперь имеет:

✅ **Firebase Remote Config** — для управления функциями приложения на лету  
✅ **OneSignal Push** — для отправки push-уведомлений  
✅ **Автоинициализация** — всё запускается при загрузке приложения  
✅ **Примеры кода** — готовые куски для интеграции  

## 🎯 3 ШАГА К ЗАПУСКУ

### Шаг 1️⃣: Создать Firebase проект (5 минут)

```bash
# Перейти на Firebase Console
https://console.firebase.google.com/

# Создать новый проект
Нажми "+ Add project" → назови "SportsPick"

# Добавить веб-приложение
Нажми иконку Web (</>) → зарегистрируй приложение

# Скопировать конфигурацию
Ты получишь объект вида:
{
  "apiKey": "...",
  "projectId": "...",
  ...
}
```

### Шаг 2️⃣: Создать OneSignal аккаунт (5 минут)

```bash
# Перейти на OneSignal
https://onesignal.com/

# Создать новое приложение
Выбери "Create an application"

# Для Android:
1. Выбери Android
2. В Firebase Console: Project Settings → Cloud Messaging
3. Скопируй Server API Key и Sender ID
4. Вставь в OneSignal

# Для iOS:
1. Выбери iOS
2. Загрузи Apple Push Certificate
3. Следуй инструкциям OneSignal

# Получить App ID
Settings → Keys & IDs → OneSignal App ID
```

### Шаг 3️⃣: Добавить учётные данные (2 минуты)

Отредактируй файл `.env.local`:

```env
EXPO_PUBLIC_FIREBASE_API_KEY=YOUR_VALUE_HERE
EXPO_PUBLIC_FIREBASE_AUTH_DOMAIN=YOUR_VALUE_HERE
EXPO_PUBLIC_FIREBASE_PROJECT_ID=YOUR_VALUE_HERE
EXPO_PUBLIC_FIREBASE_STORAGE_BUCKET=YOUR_VALUE_HERE
EXPO_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=YOUR_VALUE_HERE
EXPO_PUBLIC_FIREBASE_APP_ID=YOUR_VALUE_HERE

EXPO_PUBLIC_ONESIGNAL_APP_ID=YOUR_VALUE_HERE
```

Затем:

```bash
npm install
npx expo start
```

**Готово! 🎉**

## 🧪 Как тестировать

### Тест 1: Remote Config работает?

Добавь это в любой компонент:

```javascript
import { useRemoteConfig } from './hooks/useRemoteConfig';

export function TestScreen() {
  const { value } = useRemoteConfig('feature_leaderboard_enabled', true, 'boolean');
  
  return <Text>Рейтинг: {value ? 'Включён' : 'Отключен'}</Text>;
}
```

### Тест 2: OneSignal работает?

```javascript
import { getOneSignalUserId } from './services/oneSignalService';

const userId = await getOneSignalUserId();
console.log('User ID:', userId);
```

Если видишь ID в логах — всё работает! ✅

### Тест 3: Отправить тестовое уведомление

1. Откройи OneSignal Dashboard
2. **Messages** → **New push**
3. Введи название и текст
4. **Send to** → выбери своё устройство
5. **Send** → Отправить

## 📁 Структура новых файлов

```
services/
├── firebase-config.js          # Конфигурация Firebase
├── remoteConfigService.js      # API для Remote Config
└── oneSignalService.js         # API для OneSignal

hooks/
└── useRemoteConfig.js          # React хуки для Remote Config

.env.local                       # Учётные данные (редактируй)
.env.example                     # Шаблон (не редактируй)

FIREBASE_ONESIGNAL_SETUP.md     # Полная инструкция
EXAMPLES.md                      # Примеры кода
QUICK_START.md                   # Этот файл
```

## ✨ Примеры использования

### Проверить статус функции

```javascript
import { getRemoteConfigBoolean } from './services/remoteConfigService';

const isLeaderboardEnabled = getRemoteConfigBoolean('feature_leaderboard_enabled', true);

if (isLeaderboardEnabled) {
  // Показать рейтинг
}
```

### Отправить тег пользователю

```javascript
import { setOneSignalTag } from './services/oneSignalService';

// Когда пользователь создаёт профиль
await setOneSignalTag('user_level', 'beginner');

// Когда пользователь достигает нового уровня
await setOneSignalTag('user_level', 'expert');
```

### Обновить конфигурацию вручную

```javascript
import { refreshRemoteConfig } from './services/remoteConfigService';

// Вызови это когда нужно обновить конфигурацию
await refreshRemoteConfig();
```

## 🎯 Что делать дальше

### Перед публикацией в App Store/Google Play:

1. **Установи правильное название и иконку в `app.json`**
   ```json
   {
     "expo": {
       "name": "Название приложения",
       "icon": "./assets/icon.png"
     }
   }
   ```

2. **Обнови версию в `package.json` и `app.json`**
   ```json
   "version": "1.0.1"
   ```

3. **Убедись, что все учётные данные верны в `.env.local`**

4. **Протестируй на реальных устройствах**

### После публикации (обновление названия/иконки):

1. Обновить `app.json` с новым названием/иконкой
2. Увеличить версию
3. Пересобрать приложение
4. Опубликовать обновление

## 🆘 Быстрая помощь

**Q: Где взять Server API Key для OneSignal (Android)?**  
A: Firebase Console → Project Settings → Cloud Messaging → Server API Key

**Q: Remote Config параметры не меняются**  
A: Убедись, что ты нажал "Publish changes" в Firebase Console

**Q: OneSignal уведомления не приходят**  
A: Проверь, что уведомления не заблокированы в настройках устройства

**Q: Как изменить название/иконку позже?**  
A: Отредактируй `app.json`, увеличь версию, пересобери

## 📚 Полные гайды

- 📖 [Полная инструкция Firebase + OneSignal](FIREBASE_ONESIGNAL_SETUP.md)
- 💡 [Примеры кода для разработчиков](EXAMPLES.md)
- 📋 [README проекта](README.md)

## 🚀 Запуск приложения

```bash
# Установить зависимости
npm install

# Запустить приложение
npx expo start

# Открыть на телефоне
# Отсканируй QR-код в Expo Go на телефоне
```

**Удачи с разработкой! 🎉**
