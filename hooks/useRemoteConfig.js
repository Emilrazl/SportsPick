import { useState, useEffect } from 'react';
import { 
  getRemoteConfigString,
  getRemoteConfigBoolean,
  getRemoteConfigNumber,
  refreshRemoteConfig 
} from '../services/remoteConfigService';

/**
 * Хук для получения значений из Firebase Remote Config
 * 
 * @param {string} key - Ключ параметра Remote Config
 * @param {*} defaultValue - Значение по умолчанию
 * @param {string} type - Тип значения: 'string', 'boolean', 'number'
 * @returns {*} Значение из Remote Config или defaultValue
 * 
 * @example
 * const isFeatureEnabled = useRemoteConfig('feature_leaderboard_enabled', false, 'boolean');
 * const message = useRemoteConfig('maintenance_message', 'На обслуживании', 'string');
 */
export const useRemoteConfig = (key, defaultValue, type = 'string') => {
  const [value, setValue] = useState(defaultValue);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchRemoteConfig = async () => {
      try {
        let configValue;

        switch (type) {
          case 'boolean':
            configValue = getRemoteConfigBoolean(key, defaultValue);
            break;
          case 'number':
            configValue = getRemoteConfigNumber(key, defaultValue);
            break;
          case 'string':
          default:
            configValue = getRemoteConfigString(key, defaultValue);
            break;
        }

        setValue(configValue);
        setError(null);
      } catch (err) {
        console.error(`Ошибка получения Remote Config ${key}:`, err);
        setError(err);
        setValue(defaultValue);
      } finally {
        setLoading(false);
      }
    };

    fetchRemoteConfig();
  }, [key, defaultValue, type]);

  const refetch = async () => {
    setLoading(true);
    try {
      await refreshRemoteConfig();
      let configValue;

      switch (type) {
        case 'boolean':
          configValue = getRemoteConfigBoolean(key, defaultValue);
          break;
        case 'number':
          configValue = getRemoteConfigNumber(key, defaultValue);
          break;
        case 'string':
        default:
          configValue = getRemoteConfigString(key, defaultValue);
          break;
      }

      setValue(configValue);
      setError(null);
    } catch (err) {
      console.error(`Ошибка обновления Remote Config ${key}:`, err);
      setError(err);
    } finally {
      setLoading(false);
    }
  };

  return {
    value,
    loading,
    error,
    refetch,
  };
};

/**
 * Хук для получения нескольких значений из Remote Config одновременно
 * 
 * @param {Object} config - Объект с параметрами для получения
 * @returns {Object} Объект с полученными значениями и утилитами
 * 
 * @example
 * const config = useRemoteConfigs({
 *   leaderboardEnabled: { key: 'feature_leaderboard_enabled', type: 'boolean', default: true },
 *   maintenanceMessage: { key: 'maintenance_message', type: 'string', default: '' },
 * });
 */
export const useRemoteConfigs = (config) => {
  const [values, setValues] = useState({});
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchConfigs = async () => {
      try {
        const results = {};

        Object.entries(config).forEach(([key, { key: configKey, type, default: defaultValue }]) => {
          switch (type) {
            case 'boolean':
              results[key] = getRemoteConfigBoolean(configKey, defaultValue);
              break;
            case 'number':
              results[key] = getRemoteConfigNumber(configKey, defaultValue);
              break;
            case 'string':
            default:
              results[key] = getRemoteConfigString(configKey, defaultValue);
              break;
          }
        });

        setValues(results);
        setError(null);
      } catch (err) {
        console.error('Ошибка получения Remote Configs:', err);
        setError(err);
      } finally {
        setLoading(false);
      }
    };

    fetchConfigs();
  }, [config]);

  const refetch = async () => {
    setLoading(true);
    try {
      await refreshRemoteConfig();
      const results = {};

      Object.entries(config).forEach(([key, { key: configKey, type, default: defaultValue }]) => {
        switch (type) {
          case 'boolean':
            results[key] = getRemoteConfigBoolean(configKey, defaultValue);
            break;
          case 'number':
            results[key] = getRemoteConfigNumber(configKey, defaultValue);
            break;
          case 'string':
          default:
            results[key] = getRemoteConfigString(configKey, defaultValue);
            break;
        }
      });

      setValues(results);
      setError(null);
    } catch (err) {
      console.error('Ошибка обновления Remote Configs:', err);
      setError(err);
    } finally {
      setLoading(false);
    }
  };

  return {
    ...values,
    loading,
    error,
    refetch,
  };
};
