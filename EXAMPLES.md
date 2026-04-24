/**
 * ПРИМЕРЫ ИСПОЛЬЗОВАНИЯ Firebase Remote Config И OneSignal
 * 
 * Этот файл содержит практические примеры для интеграции Remote Config
 * и OneSignal в различные части приложения.
 */

// =====================================================
// 1️⃣ FIREBASE REMOTE CONFIG - ПРИМЕРЫ
// =====================================================

/**
 * Пример 1: Использование хука useRemoteConfig в компоненте
 */
import React from 'react';
import { View, Text } from 'react-native';
import { useRemoteConfig } from './hooks/useRemoteConfig';

export function FeatureToggleExample() {
  // Получить конкретный флаг функции
  const { value: isLeaderboardEnabled, loading, error } = useRemoteConfig(
    'feature_leaderboard_enabled',
    true,
    'boolean'
  );

  if (loading) return <Text>Загрузка...</Text>;
  
  return (
    <View>
      {isLeaderboardEnabled ? (
        <Text>🏆 Рейтинг включён</Text>
      ) : (
        <Text>⚠️ Рейтинг временно отключён</Text>
      )}
    </View>
  );
}

/**
 * Пример 2: Проверка версии приложения
 */
import { checkAppVersion, getRemoteConfigString } from './services/remoteConfigService';

export function VersionCheckExample() {
  const currentVersion = '1.0.0';
  
  const versionInfo = checkAppVersion(currentVersion);
  
  if (!versionInfo.isMinimumVersion) {
    console.warn('❌ Версия приложения устарела!');
    console.log(`Требуется минимум: ${versionInfo.minVersion}`);
    // Показать экран "Требуется обновление"
  }
  
  if (!versionInfo.isLatestVersion) {
    console.log(`ℹ️ Доступна новая версия: ${versionInfo.latestVersion}`);
    // Показать уведомление об обновлении
  }
}

/**
 * Пример 3: Получение нескольких параметров
 */
import { useRemoteConfigs } from './hooks/useRemoteConfig';

export function MaintenanceModeExample() {
  const config = useRemoteConfigs({
    maintenanceMode: { 
      key: 'maintenance_mode', 
      type: 'boolean', 
      default: false 
    },
    maintenanceMessage: { 
      key: 'maintenance_message', 
      type: 'string', 
      default: 'На обслуживании' 
    },
  });

  if (config.maintenanceMode) {
    return (
      <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
        <Text style={{ fontSize: 18, fontWeight: 'bold' }}>🔧</Text>
        <Text>{config.maintenanceMessage}</Text>
      </View>
    );
  }

  return <Text>Приложение работает нормально</Text>;
}

/**
 * Пример 4: Динамическое обновление конфигурации
 */
import { 
  getRemoteConfigBoolean, 
  refreshRemoteConfig 
} from './services/remoteConfigService';

export async function ForceRefreshConfigExample() {
  try {
    // Обновить конфигурацию с Firebase
    const success = await refreshRemoteConfig();
    
    if (success) {
      console.log('✅ Конфигурация обновлена');
      
      // Получить обновленное значение
      const isPredictionsEnabled = getRemoteConfigBoolean('feature_predictions_enabled', true);
      console.log('Прогнозы включены:', isPredictionsEnabled);
    }
  } catch (error) {
    console.error('❌ Ошибка обновления конфигурации:', error);
  }
}

// =====================================================
// 2️⃣ ONESIGNAL PUSH - ПРИМЕРЫ
// =====================================================

/**
 * Пример 5: Отправка тегов для сегментации
 */
import {
  setOneSignalTag,
  setOneSignalTags,
  getOneSignalUserId,
} from './services/oneSignalService';

export async function UserSegmentationExample() {
  try {
    // Установить один тег
    await setOneSignalTag('user_level', 'gold');
    
    // Установить несколько тегов одновременно
    await setOneSignalTags({
      user_type: 'player',
      region: 'Europe',
      language: 'ru',
      subscription: 'premium',
    });
    
    // Получить OneSignal ID пользователя
    const userId = await getOneSignalUserId();
    console.log('📱 OneSignal User ID:', userId);
    
  } catch (error) {
    console.error('❌ Ошибка установки тегов:', error);
  }
}

/**
 * Пример 6: Отслеживание действий пользователя
 */
import { trackOneSignalEvent } from './services/oneSignalService';

export function UserActionTrackingExample() {
  // Пример 1: Пользователь создал прогноз
  const onPickCreated = (matchId, prediction) => {
    trackOneSignalEvent('pick_created', {
      matchId,
      prediction,
      timestamp: new Date().toISOString(),
    });
    console.log('📊 Событие отслежено: pick_created');
  };

  // Пример 2: Пользователь достиг нового уровня
  const onLevelUp = (newLevel) => {
    setOneSignalTag('user_level', `level_${newLevel}`);
    trackOneSignalEvent('level_up', { newLevel });
    console.log(`📈 Игрок повышен на уровень ${newLevel}`);
  };

  // Пример 3: Пользователь выполнил достижение
  const onAchievementUnlocked = (achievementId, achievementName) => {
    trackOneSignalEvent('achievement_unlocked', {
      achievementId,
      achievementName,
    });
    console.log(`🏅 Достижение: ${achievementName}`);
  };

  return {
    onPickCreated,
    onLevelUp,
    onAchievementUnlocked,
  };
}

/**
 * Пример 7: Сегментированная отправка уведомлений
 * 
 * Используется на вашем сервере для отправки уведомлений определённым группам
 */
export const oneSignalSegmentationExamples = {
  /**
   * Отправить уведомление всем пользователям уровня "gold"
   * 
   * POST https://onesignal.com/api/v1/notifications
   * {
   *   "contents": {"en": "Добро пожаловать, золотой игрок!"},
   *   "filters": [
   *     {"field": "tag", "key": "user_level", "value": "gold"}
   *   ]
   * }
   */
  sendToGoldUsers: 'Фильтр: {"tag":"user_level","value":"gold"}',

  /**
   * Отправить уведомление пользователям из Европы
   * 
   * POST https://onesignal.com/api/v1/notifications
   * {
   *   "contents": {"en": "Новые матчи доступны в вашем регионе!"},
   *   "filters": [
   *     {"field": "tag", "key": "region", "value": "Europe"}
   *   ]
   * }
   */
  sendToEuropeRegion: 'Фильтр: {"tag":"region","value":"Europe"}',

  /**
   * Отправить уведомление премиум подписчикам
   */
  sendToPremiumUsers: 'Фильтр: {"tag":"subscription","value":"premium"}',

  /**
   * Отправить уведомление при комбинированных условиях
   * (премиум ИЖ уровень > 5)
   */
  sendToAdvancedPlayers: 'Комбинированный фильтр: subscription=premium AND user_level=gold',
};

/**
 * Пример 8: Обработка клика по уведомлению (настроена в oneSignalService.js)
 * 
 * Пример структуры данных уведомления:
 * {
 *   "notification": {
 *     "title": "Новый матч!",
 *     "body": "Начинается матч Реал - Барселона",
 *     "additionalData": {
 *       "screen": "Matches",
 *       "matchId": "12345",
 *       "competition": "La Liga"
 *     }
 *   }
 * }
 */

// =====================================================
// 3️⃣ КОМБИНИРОВАННЫЕ ПРИМЕРЫ
// =====================================================

/**
 * Пример 9: Интеграция в экран профиля
 */
export async function ProfileIntegrationExample() {
  // Получить данные из Remote Config
  const { value: isAchievementsEnabled } = useRemoteConfig(
    'feature_achievements_enabled',
    true,
    'boolean'
  );

  // Получить OneSignal ID пользователя
  const oneSignalUserId = await getOneSignalUserId();

  // Установить теги при обновлении профиля
  async function updateUserProfile(userData) {
    await setOneSignalTags({
      user_level: userData.level,
      total_picks: userData.totalPicks.toString(),
      win_rate: Math.round(userData.winRate).toString(),
    });
    
    console.log('✅ Профиль пользователя обновлён в OneSignal');
  }

  return {
    isAchievementsEnabled,
    oneSignalUserId,
    updateUserProfile,
  };
}

/**
 * Пример 10: Инициализация приложения (как в App.js)
 */
export async function AppInitializationExample() {
  const { initializeFirebaseRemoteConfig } = require('./services/remoteConfigService');
  const { initializeOneSignal } = require('./services/oneSignalService');

  async function initializeApp() {
    try {
      console.log('🚀 Инициализация приложения...');
      
      // Инициализировать Firebase
      await initializeFirebaseRemoteConfig();
      console.log('✅ Firebase Remote Config готов');
      
      // Инициализировать OneSignal
      await initializeOneSignal();
      console.log('✅ OneSignal готов к отправке уведомлений');
      
      // Установить начальные теги пользователя
      await setOneSignalTags({
        app_version: '1.0.0',
        platform: 'ios', // или 'android'
      });
      
      console.log('✅ Приложение полностью инициализировано');
      
    } catch (error) {
      console.error('❌ Ошибка инициализации:', error);
    }
  }

  return { initializeApp };
}

// =====================================================
// 📋 ЧЕК-ЛИСТ ДЛЯ РАЗРАБОТЧИКА
// =====================================================

const developmentChecklist = `
✅ ПЕРЕД РАЗВЁРТЫВАНИЕМ:

[ ] Firebase
  [ ] Создан проект Firebase
  [ ] Получены учётные данные
  [ ] Создана новая Web-app в Firebase
  [ ] Remote Config параметры добавлены
  [ ] Конфигурация опубликована
  [ ] .env.local заполнен

[ ] OneSignal
  [ ] Создан аккаунт OneSignal
  [ ] Создано приложение для Android
  [ ] Создано приложение для iOS
  [ ] FCM ключи добавлены в OneSignal (Android)
  [ ] APN сертификат загружен (iOS)
  [ ] .env.local заполнен

[ ] Приложение
  [ ] npm install выполнен
  [ ] Зависимости установлены
  [ ] Тестирование на устройстве
  [ ] Проверка отправки уведомлений
  [ ] Проверка Remote Config значений
  [ ] Логирование работает

[ ] Публикация
  [ ] Название и версия установлены в app.json
  [ ] Иконка подготовлена (1024x1024)
  [ ] Скриншоты подготовлены
  [ ] Готово к публикации в App Store/Google Play
`;

console.log(developmentChecklist);

export default {
  FeatureToggleExample,
  VersionCheckExample,
  MaintenanceModeExample,
  UserSegmentationExample,
  UserActionTrackingExample,
  ProfileIntegrationExample,
  AppInitializationExample,
};
