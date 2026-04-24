import OneSignal from 'react-native-onesignal';
import { oneSignalConfig } from './firebase-config';
import AsyncStorage from '@react-native-async-storage/async-storage';

// Инициализация OneSignal для push-уведомлений
export const initializeOneSignal = async () => {
  try {
    // Установка логирования
    OneSignal.Debug.setLogLevel(6); // 6 = Verbose
    
    // Инициализация OneSignal
    OneSignal.initialize(oneSignalConfig.appId);
    
    // Запрос разрешения на отправку уведомлений
    OneSignal.Notifications.requestPermission(true);
    
    // Слушатель события при получении уведомления
    OneSignal.Notifications.addEventListener('click', onNotificationClick);
    OneSignal.Notifications.addEventListener('foreground', onNotificationForeground);
    
    // Получение OneSignal ID пользователя
    const userId = await OneSignal.User.pushSubscription.id;
    if (userId) {
      await AsyncStorage.setItem('oneSignalUserId', userId);
      console.log('✅ OneSignal инициализирован. User ID:', userId);
    }
    
    return true;
  } catch (error) {
    console.error('❌ Ошибка инициализации OneSignal:', error);
    return false;
  }
};

// Обработчик клика на уведомление
const onNotificationClick = (notification) => {
  try {
    console.log('📱 Клик по уведомлению:', notification);
    const data = notification.notification.additionalData;
    
    // Здесь можно добавить логику навигации в зависимости от типа уведомления
    if (data && data.screen) {
      // Пример: навигация на определённый экран
      console.log('Переход на экран:', data.screen);
    }
  } catch (error) {
    console.error('Ошибка при обработке клика:', error);
  }
};

// Обработчик получения уведомления в foreground
const onNotificationForeground = (notification) => {
  try {
    console.log('🔔 Уведомление в foreground:', notification);
  } catch (error) {
    console.error('Ошибка при обработке foreground уведомления:', error);
  }
};

// Отправка тега для сегментации пользователей
export const setOneSignalTag = async (tagName, tagValue) => {
  try {
    OneSignal.User.addTag(tagName, tagValue);
    console.log(`✅ Tag установлен: ${tagName} = ${tagValue}`);
  } catch (error) {
    console.error(`❌ Ошибка установки tag ${tagName}:`, error);
  }
};


export const setOneSignalTags = async (tags) => {
  try {
    OneSignal.User.addTags(tags);
    console.log('Tags установлены:', tags);
  } catch (error) {
    console.error('Ошибка установки tags:', error);
  }
};

export const removeOneSignalTag = async (tagName) => {
  try {
    OneSignal.User.removeTag(tagName);
    console.log(`Tag удалён: ${tagName}`);
  } catch (error) {
    console.error(`Ошибка удаления tag ${tagName}:`, error);
  }
};

export const setOneSignalUserProperties = async (properties) => {
  try {
    OneSignal.User.addObserver({
      onUserStateChange: (state) => {
        console.log('Состояние пользователя изменилось');
      },
    });

    Object.entries(properties).forEach(([key, value]) => {
      OneSignal.User[key] = value;
    });
    
    console.log('Пользовательские свойства установлены:', properties);
  } catch (error) {
    console.error('Ошибка установки пользовательских свойств:', error);
  }
};

export const getOneSignalUserId = async () => {
  try {
    const userId = await AsyncStorage.getItem('oneSignalUserId');
    return userId;
  } catch (error) {
    console.error('Ошибка получения OneSignal ID:', error);
    return null;
  }
};


export const trackOneSignalEvent = (eventName, eventData = {}) => {
  try {
    OneSignal.User.addObserver({
      onUserStateChange: (state) => {
        console.log(`Событие: ${eventName}`, eventData);
      },
    });
  } catch (error) {
    console.error(`Ошибка отслеживания события ${eventName}:`, error);
  }
};
