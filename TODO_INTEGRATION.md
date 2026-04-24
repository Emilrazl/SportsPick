# ✅ TODO ИНТЕГРАЦИЯ FIREBASE + ONESIGNAL

Используй этот файл как чек-лист для полной интеграции Firebase и OneSignal.

## 🔥 FIREBASE НАСТРОЙКА (15 минут)

### Шаг 1: Создание проекта
- [ ] Перейти на https://console.firebase.google.com/
- [ ] Нажать "+ Add project"
- [ ] Введи "SportsPick" как название
- [ ] Пропусти остальные шаги
- [ ] Проект создан ✅

### Шаг 2: Создание Web-приложения
- [ ] В Firebase Console найти "+ Create app"
- [ ] Выбрать Web (</>) icon
- [ ] Назвать "SportsPick Web"
- [ ] Нажать "Register app"
- [ ] Скопировать конфигурацию:
  ```
  const firebaseConfig = {
    apiKey: "...",
    authDomain: "...",
    projectId: "...",
    storageBucket: "...",
    messagingSenderId: "...",
    appId: "..."
  };
  ```

### Шаг 3: Добавление Remote Config параметров
- [ ] В левом меню: Engagement → Remote Config
- [ ] Нажать "Create configuration"
- [ ] Добавить параметры:
  - [ ] `feature_leaderboard_enabled` (Boolean) = true
  - [ ] `feature_predictions_enabled` (Boolean) = true
  - [ ] `feature_social_sharing_enabled` (Boolean) = true
  - [ ] `app_min_version` (String) = "1.0.0"
  - [ ] `app_latest_version` (String) = "1.0.0"
  - [ ] `maintenance_mode` (Boolean) = false
  - [ ] `maintenance_message` (String) = "Приложение на обслуживании"
- [ ] Нажать "Publish changes"

### Шаг 4: Добавление Firebase учётных данных
- [ ] Открыть файл `.env.local`
- [ ] Заполнить значения из конфигурации:
  ```env
  EXPO_PUBLIC_FIREBASE_API_KEY=YOUR_VALUE
  EXPO_PUBLIC_FIREBASE_AUTH_DOMAIN=YOUR_VALUE
  EXPO_PUBLIC_FIREBASE_PROJECT_ID=YOUR_VALUE
  EXPO_PUBLIC_FIREBASE_STORAGE_BUCKET=YOUR_VALUE
  EXPO_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=YOUR_VALUE
  EXPO_PUBLIC_FIREBASE_APP_ID=YOUR_VALUE
  ```
- [ ] Сохранить файл

## 📲 ONESIGNAL НАСТРОЙКА (20 минут)

### Шаг 5: Создание OneSignal приложения
- [ ] Перейти на https://onesignal.com/
- [ ] Нажать "Create Application"
- [ ] Назвать "SportsPick"
- [ ] Выбрать "Mobile & Web Apps"
- [ ] Выбрать "React Native"

### Шаг 6: Настройка для Android
- [ ] В OneSignal выбрать Platform: Android
- [ ] Получить Firebase Cloud Messaging ключи:
  - [ ] Перейти в Firebase Console → Project Settings
  - [ ] Вкладка "Cloud Messaging"
  - [ ] Скопировать "Server API Key"
  - [ ] Скопировать "Sender ID"
- [ ] В OneSignal вставить эти ключи
- [ ] Нажать "Save"

### Шаг 7: Настройка для iOS (если нужно)
- [ ] В OneSignal выбрать Platform: iOS
- [ ] Следовать инструкциям OneSignal для загрузки APN сертификата
- [ ] Или пропустить, если только Android

### Шаг 8: Получение OneSignal App ID
- [ ] В OneSignal: Settings → Keys & IDs
- [ ] Скопировать "OneSignal App ID"
- [ ] Открыть `.env.local`
- [ ] Добавить:
  ```env
  EXPO_PUBLIC_ONESIGNAL_APP_ID=YOUR_VALUE
  ```
- [ ] Сохранить файл

## 💻 ЛОКАЛЬНАЯ НАСТРОЙКА (5 минут)

### Шаг 9: Установка зависимостей
```bash
cd /Users/emilka/Downloads/SportsPick
npm install
```
- [ ] Команда выполнена без ошибок

### Шаг 10: Проверка .env.local
- [ ] Открыть `.env.local`
- [ ] Все 7 переменных заполнены (Firebase + OneSignal)
- [ ] Никаких "YOUR_VALUE" в файле
- [ ] Сохранено

## 🧪 ТЕСТИРОВАНИЕ (10 минут)

### Шаг 11: Запуск приложения
```bash
npx expo start
```
- [ ] QR-код отображается в терминале
- [ ] Отсканировать QR-кодом в Expo Go на телефоне

### Шаг 12: Проверка логов Firebase
- [ ] Открыть консоль (Terminal → New Terminal в VS Code)
- [ ] Проверить логи:
  ```
  ✅ Firebase Remote Config инициализирован
  ✅ Remote Config обновлён
  ```
- [ ] Если видишь ошибки — проверить .env.local

### Шаг 13: Проверка логов OneSignal
- [ ] В консоли должно быть:
  ```
  ✅ OneSignal инициализирован. User ID: xxxxxxxx-xxxx-xxxx...
  ```
- [ ] Если нет — проверить OneSignal App ID

### Шаг 14: Отправка тестового уведомления
- [ ] Перейти в OneSignal Dashboard
- [ ] Messages → New push
- [ ] Введи: Title="Test" Body="Hello!"
- [ ] Send to → выбрать свое устройство
- [ ] Send
- [ ] Проверить, пришло ли уведомление
- [ ] ✅ Если пришло — всё работает!

## 🚀 ИСПОЛЬЗОВАНИЕ В КОДЕ (30 минут)

### Шаг 15: Добавить Remote Config в экран
- [ ] Открыть любой файл скрина (например `screens/HomeScreen.js`)
- [ ] Добавить импорт:
  ```javascript
  import { useRemoteConfig } from '../hooks/useRemoteConfig';
  ```
- [ ] Добавить в компонент:
  ```javascript
  const { value: isLeaderboardEnabled } = useRemoteConfig(
    'feature_leaderboard_enabled',
    true,
    'boolean'
  );
  
  if (!isLeaderboardEnabled) {
    return <Text>Рейтинг временно отключён</Text>;
  }
  ```
- [ ] Сохранить и протестировать

### Шаг 16: Добавить OneSignal теги при создании профиля
- [ ] Открыть `screens/ProfileScreen.js`
- [ ] Добавить импорт:
  ```javascript
  import { setOneSignalTag } from '../services/oneSignalService';
  ```
- [ ] Добавить в функцию обновления профиля:
  ```javascript
  await setOneSignalTag('user_level', userData.level);
  await setOneSignalTag('user_type', 'player');
  ```
- [ ] Сохранить

### Шаг 17: Проверить сегментацию в OneSignal
- [ ] OneSignal Dashboard → Audience → Segments
- [ ] Создать новый сегмент
- [ ] Фильтр: tag "user_level" equals "gold"
- [ ] Сохранить
- [ ] Отправить уведомление на этот сегмент
- [ ] ✅ Если только "золотые" игроки получили — работает!

## 📋 ПЕРЕД ПУБЛИКАЦИЕЙ (5 минут)

### Шаг 18: Подготовка иконки и названия
- [ ] Если уже есть иконка 1024x1024:
  - [ ] Переместить в `assets/icon.png`
  - [ ] Заменить текущую иконку
- [ ] Если нет иконки:
  - [ ] Пока оставить текущую иконку (как во втором этапе)
  - [ ] Создать позже и обновить версию

### Шаг 19: Обновление app.json (первый релиз)
- [ ] Открыть `app.json`
- [ ] Установить финальное название (временно):
  ```json
  "name": "SportsPick"
  ```
- [ ] Убедиться, что иконка указана:
  ```json
  "icon": "./assets/icon.png"
  ```

### Шаг 20: Финальная проверка
- [ ] Запустить приложение еще раз
- [ ] Проверить, что всё работает без ошибок
- [ ] Проверить логи для Firebase ✅
- [ ] Проверить логи для OneSignal ✅
- [ ] Отправить тестовое уведомление
- [ ] Проверить Remote Config значения

## 🎉 ПОСЛЕ ПЕРВОЙ ПУБЛИКАЦИИ (Будущее)

### Обновление названия и иконки
- [ ] Подготовить новую иконку (1024x1024)
- [ ] Обновить `app.json`:
  ```json
  "name": "Новое название",
  "icon": "./assets/new-icon.png"
  ```
- [ ] Увеличить версию в `package.json` и `app.json`
- [ ] Пересобрать и опубликовать обновление

## 📊 СТАТУС

```
FIREBASE SETUP:        ⭕ [ ]
ONESIGNAL SETUP:       ⭕ [ ]
LOCAL SETUP:           ⭕ [ ]
TESTING:               ⭕ [ ]
CODE INTEGRATION:      ⭕ [ ]
READY TO PUBLISH:      ⭕ [ ]
```

## 🔗 ССЫЛКИ

- **Firebase Console:** https://console.firebase.google.com/
- **OneSignal Dashboard:** https://app.onesignal.com/apps
- **Full Setup Guide:** [FIREBASE_ONESIGNAL_SETUP.md](FIREBASE_ONESIGNAL_SETUP.md)
- **Code Examples:** [EXAMPLES.md](EXAMPLES.md)
- **Quick Start:** [QUICK_START.md](QUICK_START.md)

## 💡 СОВЕТЫ

✅ **Сохраняй учётные данные в безопасности**
- Никогда не коммитьте `.env.local`
- Поделись только `.env.example` с командой

✅ **Тестируй на реальном устройстве**
- Симулятор может не поддерживать уведомления правильно

✅ **Проверяй логи в консоли**
- Откройте Chrome DevTools (если нужно) для отладки

✅ **Используй Remote Config для тестирования функций**
- Отключи функцию через Firebase вместо редактирования кода

✅ **Не забывай обновлять версию**
- Меняй версию в `package.json` и `app.json` для каждого релиза

---

**Начни с Шага 1 и двигайся вниз! ⬇️**
