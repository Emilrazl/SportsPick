import { initializeApp } from 'firebase/app';
import { getRemoteConfig, fetchAndActivate, getString, getBoolean, getNumber } from 'firebase/remote-config';
import { firebaseConfig } from './firebase-config';

let remoteConfig = null;

// Инициализация Firebase и Remote Config
export const initializeFirebaseRemoteConfig = async () => {
  try {
    const app = initializeApp(firebaseConfig);
    remoteConfig = getRemoteConfig(app);
    
    // Установка времени кэширования в разработке (1 час в production)
    remoteConfig.settings.minimumFetchIntervalMillis = 3600000;
    
    // Установка значений по умолчанию
    remoteConfig.defaultConfig = {
      feature_leaderboard_enabled: true,
      feature_predictions_enabled: true,
      feature_social_sharing_enabled: true,
      app_min_version: '1.0.0',
      app_latest_version: '1.0.0',
      maintenance_mode: false,
      maintenance_message: 'Приложение на обслуживании',
    };
    
    // Получение конфигурации с Firebase
    await fetchAndActivate();
    
    console.log('✅ Firebase Remote Config инициализирован');
  } catch (error) {
    console.error('❌ Ошибка инициализации Firebase:', error);
  }
};

// Получение строкового значения
export const getRemoteConfigString = (key, defaultValue = '') => {
  if (!remoteConfig) return defaultValue;
  try {
    return getString(remoteConfig, key) || defaultValue;
  } catch (error) {
    console.error(`Ошибка получения строки ${key}:`, error);
    return defaultValue;
  }
};

// Получение булевого значения
export const getRemoteConfigBoolean = (key, defaultValue = false) => {
  if (!remoteConfig) return defaultValue;
  try {
    return getBoolean(remoteConfig, key);
  } catch (error) {
    console.error(`Ошибка получения булева значения ${key}:`, error);
    return defaultValue;
  }
};

// Получение числового значения
export const getRemoteConfigNumber = (key, defaultValue = 0) => {
  if (!remoteConfig) return defaultValue;
  try {
    return getNumber(remoteConfig, key);
  } catch (error) {
    console.error(`Ошибка получения числа ${key}:`, error);
    return defaultValue;
  }
};

// Обновление конфигурации
export const refreshRemoteConfig = async () => {
  try {
    if (remoteConfig) {
      await fetchAndActivate();
      console.log('✅ Remote Config обновлён');
      return true;
    }
  } catch (error) {
    console.error('❌ Ошибка обновления Remote Config:', error);
    return false;
  }
};

// Хелпер для проверки версии приложения
export const checkAppVersion = (currentVersion) => {
  const minVersion = getRemoteConfigString('app_min_version', '1.0.0');
  const latestVersion = getRemoteConfigString('app_latest_version', '1.0.0');
  
  return {
    isMinimumVersion: compareVersions(currentVersion, minVersion) >= 0,
    isLatestVersion: currentVersion === latestVersion,
    minVersion,
    latestVersion,
  };
};

// Сравнение версий (вспомогательная функция)
const compareVersions = (v1, v2) => {
  const parts1 = v1.split('.').map(Number);
  const parts2 = v2.split('.').map(Number);
  
  for (let i = 0; i < Math.max(parts1.length, parts2.length); i++) {
    const part1 = parts1[i] || 0;
    const part2 = parts2[i] || 0;
    if (part1 > part2) return 1;
    if (part1 < part2) return -1;
  }
  return 0;
};
