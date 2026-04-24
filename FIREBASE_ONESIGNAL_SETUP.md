# Настройка Firebase и OneSignal

## 📋 Обзор

Приложение SportsPick интегрировано с:
- **Firebase Remote Config** — для удалённого управления конфигурацией приложения
- **OneSignal** — для отправки push-уведомлений

## 🔥 Настройка Firebase

### Шаг 1: Создание проекта Firebase

1. Перейдите на [Firebase Console](https://console.firebase.google.com/)
2. Нажмите **"+ Add project"**
3. Введите название: `SportsPick`
4. Продолжите до завершения создания проекта

### Шаг 2: Создание веб-приложения

1. В Firebase Console выберите созданный проект
2. Нажмите на иконку **Web** (`</>`)
3. Введите название приложения: `SportsPick Web`
4. Зарегистрируйте приложение
5. Скопируйте конфигурацию Firebase

### Шаг 3: Получение учётных данных

После регистрации вы получите объект конфигурации:

```javascript
{
  apiKey: "YOUR_API_KEY",
  authDomain: "YOUR_PROJECT.firebaseapp.com",
  projectId: "YOUR_PROJECT_ID",
  storageBucket: "YOUR_PROJECT.appspot.com",
  messagingSenderId: "YOUR_MESSAGING_SENDER_ID",
  appId: "YOUR_APP_ID"
}
```

### Шаг 4: Настройка Remote Config в Firebase

1. В левом меню выберите **"Engagement"** → **"Remote Config"**
2. Нажмите **"Add parameter"** и добавьте следующие параметры:

| Название параметра | Тип | Значение по умолчанию |
|---|---|---|
| `feature_leaderboard_enabled` | Boolean | `true` |
| `feature_predictions_enabled` | Boolean | `true` |
| `feature_social_sharing_enabled` | Boolean | `true` |
| `app_min_version` | String | `"1.0.0"` |
| `app_latest_version` | String | `"1.0.0"` |
| `maintenance_mode` | Boolean | `false` |
| `maintenance_message` | String | `"Приложение на обслуживании"` |

3. Нажмите **"Publish changes"**

### Шаг 5: Добавление учётных данных в .env.local

Обновите файл `.env.local` с полученными учётными данными:

```env
EXPO_PUBLIC_FIREBASE_API_KEY=YOUR_API_KEY
EXPO_PUBLIC_FIREBASE_AUTH_DOMAIN=YOUR_AUTH_DOMAIN
EXPO_PUBLIC_FIREBASE_PROJECT_ID=YOUR_PROJECT_ID
EXPO_PUBLIC_FIREBASE_STORAGE_BUCKET=YOUR_STORAGE_BUCKET
EXPO_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=YOUR_MESSAGING_SENDER_ID
EXPO_PUBLIC_FIREBASE_APP_ID=YOUR_APP_ID
```

## 📲 Настройка OneSignal

### Шаг 1: Создание аккаунта OneSignal

1. Перейдите на [OneSignal.com](https://onesignal.com/)
2. Зарегистрируйтесь или войдите
3. Создайте новое приложение

### Шаг 2: Настройка платформ

**Для Android:**
1. В OneSignal выберите **"Android"** как платформу
2. Получите **Server API Key** (REST API Key)
3. Добавьте Firebase Cloud Messaging (FCM):
   - Перейдите в Firebase Console
   - Выберите проект
   - Откройте **Project Settings**
   - Перейдите на вкладку **"Cloud Messaging"**
   - Скопируйте **Server API Key** и **Sender ID**
   - Вставьте их в OneSignal

**Для iOS:**
1. В OneSignal выберите **"iOS"** как платформу
2. Загрузьте сертификат Apple Push Notification (APN)
3. Следуйте инструкциям OneSignal для iOS

### Шаг 3: Получение OneSignal App ID

1. В OneSignal Dashboard выберите своё приложение
2. В левом меню нажмите **"Settings"** → **"Keys & IDs"**
3. Скопируйте **OneSignal App ID**

### Шаг 4: Добавление OneSignal App ID в .env.local

```env
EXPO_PUBLIC_ONESIGNAL_APP_ID=YOUR_ONESIGNAL_APP_ID
```

## 🚀 Использование в коде

### Инициализация (происходит автоматически в App.js)

```javascript
import { initializeFirebaseRemoteConfig } from './services/remoteConfigService';
import { initializeOneSignal } from './services/oneSignalService';

// Firebase Remote Config инициализируется автоматически
// OneSignal инициализируется автоматически
```

### Получение значений Remote Config

```javascript
import { 
  getRemoteConfigString, 
  getRemoteConfigBoolean 
} from './services/remoteConfigService';

// Получение строкового значения
const maintenanceMessage = getRemoteConfigString('maintenance_message');

// Получение булевого значения
const isLeaderboardEnabled = getRemoteConfigBoolean('feature_leaderboard_enabled');
```

### Работа с OneSignal тегами

```javascript
import { 
  setOneSignalTag, 
  setOneSignalTags,
  getOneSignalUserId 
} from './services/oneSignalService';

// Установка одного тега
await setOneSignalTag('user_level', 'gold');

// Установка нескольких тегов
await setOneSignalTags({
  user_type: 'player',
  region: 'EU',
  language: 'ru'
});

// Получение ID пользователя
const userId = await getOneSignalUserId();
```

## 🔄 Обновление названия и иконки

Когда приложение будет опубликовано и вы захотите обновить название и иконку:

1. Обновите `app.json`:
```json
{
  "expo": {
    "name": "Новое название",
    "icon": "./assets/new-icon.png"
  }
}
```

2. Подготовьте новую иконку размером 1024x1024px
3. Обновите версию в `package.json`
4. Опубликуйте обновление

## 📋 Чек-лист перед публикацией

- [ ] Заменены все значения `YOUR_*` в `.env.local`
- [ ] Firebase Remote Config настроен и опубликован
- [ ] OneSignal аккаунт создан и настроен
- [ ] FCM ключи добавлены в OneSignal
- [ ] Иконка приложения добавлена в `assets/icon.png`
- [ ] Название приложения установлено в `app.json`
- [ ] Версия приложения установлена в `package.json` и `app.json`

## 🧪 Тестирование

### Тестирование Remote Config

```javascript
import { 
  refreshRemoteConfig,
  getRemoteConfigBoolean 
} from './services/remoteConfigService';

// Обновить конфигурацию
await refreshRemoteConfig();

// Проверить значения
console.log(getRemoteConfigBoolean('maintenance_mode'));
```

### Тестирование OneSignal

1. Установите приложение на тестовое устройство
2. В OneSignal Dashboard перейдите на **"Messages"**
3. Нажмите **"New push"**
4. Установите название и содержание
5. В разделе **"Send to"** выберите тестовое устройство
6. Отправьте тестовое уведомление

## 📚 Полезные ссылки

- [Firebase Documentation](https://firebase.google.com/docs)
- [Firebase Remote Config Guide](https://firebase.google.com/docs/remote-config)
- [OneSignal Documentation](https://documentation.onesignal.com/)
- [OneSignal React Native Guide](https://documentation.onesignal.com/docs/react-native-sdk)

## 🆘 Решение проблем

### Remote Config не обновляется

- Проверьте наличие интернета
- Убедитесь, что конфигурация опубликована в Firebase Console
- Перезагрузите приложение

### OneSignal уведомления не приходят

- Проверьте, что уведомления не заблокированы в настройках устройства
- Убедитесь, что FCM ключи правильно добавлены в OneSignal
- Проверьте логи OneSignal Dashboard

### Ошибки Firebase инициализации

- Убедитесь, что все значения в `.env.local` верны
- Проверьте наличие интернета
- Убедитесь, что приложение добавлено в Firebase Console
