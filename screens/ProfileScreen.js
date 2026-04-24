import React, { useState } from 'react';
import {
  View, Text, ScrollView, TouchableOpacity, StyleSheet, Switch, Alert,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { usePicks } from '../context/PicksContext';

const ACHIEVEMENTS = [
  { id: '1', icon: '🎯', title: 'Снайпер', desc: '10 верных прогнозов подряд', locked: true },
  { id: '2', icon: '🔥', title: 'На волне', desc: 'Серия из 5 побед', locked: false },
  { id: '3', icon: '🏆', title: 'Топ-10', desc: 'Войти в топ-10 рейтинга', locked: true },
  { id: '4', icon: '⚡', title: 'Первый пик', desc: 'Сделать первый прогноз', locked: false },
  { id: '5', icon: '🦁', title: 'Лев арены', desc: 'Набрать 5000 очков', locked: true },
  { id: '6', icon: '👑', title: 'Легенда', desc: 'Попасть в топ-3', locked: true },
];

export default function ProfileScreen() {
  const { myPicks, userPoints, userStreak, userCorrect } = usePicks();
  const [notifs, setNotifs] = useState(true);
  const [darkMode, setDarkMode] = useState(true);

  const total = myPicks.filter(p => p.status !== 'pending').length;
  const accuracy = total > 0 ? Math.round((userCorrect / total) * 100) : 0;

  const handleSetting = (name) => {
    Alert.alert(name, 'Настройка будет добавлена в следующем обновлении!', [{ text: 'OK' }]);
  };

  return (
    <View style={styles.container}>
      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Header */}
        <View style={styles.header}>
          <Text style={styles.title}>👤 Профиль</Text>
        </View>

        {/* Profile card */}
        <View style={styles.profileCard}>
          <View style={styles.avatarRing}>
            <Text style={styles.avatarEmoji}>⚡</Text>
          </View>
          <Text style={styles.profileName}>Мой профиль</Text>
          <Text style={styles.profileHandle}>@sportspicker</Text>
          <View style={styles.levelBadge}>
            <Text style={styles.levelText}>Уровень 7 · Эксперт</Text>
          </View>
        </View>

        {/* XP Bar */}
        <View style={styles.xpSection}>
          <View style={styles.xpLabelRow}>
            <Text style={styles.xpLabel}>Прогресс до уровня 8</Text>
            <Text style={styles.xpValue}>{userPoints} / 2000 XP</Text>
          </View>
          <View style={styles.xpBar}>
            <View style={[styles.xpFill, { width: `${Math.min((userPoints / 2000) * 100, 100)}%` }]} />
          </View>
        </View>

        {/* Stats */}
        <View style={styles.statsGrid}>
          <View style={styles.statsCard}>
            <Text style={styles.statsIcon}>⚡</Text>
            <Text style={styles.statsVal}>{userPoints}</Text>
            <Text style={styles.statsLbl}>Очки</Text>
          </View>
          <View style={styles.statsCard}>
            <Text style={styles.statsIcon}>🎯</Text>
            <Text style={styles.statsVal}>{accuracy}%</Text>
            <Text style={styles.statsLbl}>Точность</Text>
          </View>
          <View style={styles.statsCard}>
            <Text style={styles.statsIcon}>🔥</Text>
            <Text style={styles.statsVal}>{userStreak}</Text>
            <Text style={styles.statsLbl}>Серия</Text>
          </View>
          <View style={styles.statsCard}>
            <Text style={styles.statsIcon}>📊</Text>
            <Text style={styles.statsVal}>{myPicks.length}</Text>
            <Text style={styles.statsLbl}>Прогнозы</Text>
          </View>
        </View>

        {/* Achievements */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>🏅 Достижения</Text>
          <View style={styles.achievementsGrid}>
            {ACHIEVEMENTS.map(a => (
              <View key={a.id} style={[styles.achievementCard, a.locked && styles.achievementLocked]}>
                <Text style={[styles.achievementIcon, a.locked && { opacity: 0.3 }]}>{a.icon}</Text>
                <Text style={[styles.achievementTitle, a.locked && styles.lockedText]}>{a.title}</Text>
                <Text style={[styles.achievementDesc, a.locked && styles.lockedText]} numberOfLines={2}>{a.desc}</Text>
                {a.locked && (
                  <View style={styles.lockBadge}>
                    <Ionicons name="lock-closed" size={10} color="#555" />
                  </View>
                )}
              </View>
            ))}
          </View>
        </View>

        {/* Settings */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>⚙️ Настройки</Text>
          <View style={styles.settingsCard}>
            <View style={styles.settingRow}>
              <View style={styles.settingLeft}>
                <Ionicons name="notifications" size={18} color="#FF6B00" />
                <Text style={styles.settingText}>Уведомления</Text>
              </View>
              <Switch
                value={notifs}
                onValueChange={setNotifs}
                trackColor={{ false: '#2a2a2a', true: '#FF6B0066' }}
                thumbColor={notifs ? '#FF6B00' : '#555'}
              />
            </View>
            <View style={styles.settingDivider} />
            <View style={styles.settingRow}>
              <View style={styles.settingLeft}>
                <Ionicons name="moon" size={18} color="#FF6B00" />
                <Text style={styles.settingText}>Тёмная тема</Text>
              </View>
              <Switch
                value={darkMode}
                onValueChange={setDarkMode}
                trackColor={{ false: '#2a2a2a', true: '#FF6B0066' }}
                thumbColor={darkMode ? '#FF6B00' : '#555'}
              />
            </View>
            <View style={styles.settingDivider} />
            <TouchableOpacity style={styles.settingRow} onPress={() => handleSetting('Язык')}>
              <View style={styles.settingLeft}>
                <Ionicons name="language" size={18} color="#FF6B00" />
                <Text style={styles.settingText}>Язык</Text>
              </View>
              <View style={styles.settingRight}>
                <Text style={styles.settingVal}>Русский</Text>
                <Ionicons name="chevron-forward" size={16} color="#444" />
              </View>
            </TouchableOpacity>
            <View style={styles.settingDivider} />
            <TouchableOpacity style={styles.settingRow} onPress={() => handleSetting('О приложении')}>
              <View style={styles.settingLeft}>
                <Ionicons name="information-circle" size={18} color="#FF6B00" />
                <Text style={styles.settingText}>О приложении</Text>
              </View>
              <Ionicons name="chevron-forward" size={16} color="#444" />
            </TouchableOpacity>
          </View>
        </View>

        <TouchableOpacity style={styles.logoutBtn} onPress={() => Alert.alert('Выход', 'Выйти из профиля?', [{ text: 'Отмена' }, { text: 'Выйти', style: 'destructive' }])}>
          <Ionicons name="log-out" size={18} color="#FF4545" />
          <Text style={styles.logoutText}>Выйти из профиля</Text>
        </TouchableOpacity>

        <View style={{ height: 30 }} />
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#0a0a0a' },
  header: { paddingHorizontal: 16, paddingTop: 56, paddingBottom: 16 },
  title: { color: '#fff', fontSize: 22, fontWeight: '900' },
  profileCard: {
    alignItems: 'center', paddingVertical: 24,
    marginHorizontal: 16, backgroundColor: '#151515',
    borderRadius: 20, marginBottom: 16, borderWidth: 1, borderColor: '#222',
  },
  avatarRing: {
    width: 80, height: 80, borderRadius: 40,
    backgroundColor: '#FF6B0022', justifyContent: 'center', alignItems: 'center',
    borderWidth: 2, borderColor: '#FF6B00', marginBottom: 12,
  },
  avatarEmoji: { fontSize: 36 },
  profileName: { color: '#fff', fontSize: 20, fontWeight: '900', marginBottom: 4 },
  profileHandle: { color: '#555', fontSize: 13, marginBottom: 10 },
  levelBadge: {
    backgroundColor: '#FF6B0022', borderRadius: 20, paddingHorizontal: 14,
    paddingVertical: 5, borderWidth: 1, borderColor: '#FF6B0044',
  },
  levelText: { color: '#FF6B00', fontWeight: '800', fontSize: 12 },
  xpSection: { paddingHorizontal: 16, marginBottom: 16 },
  xpLabelRow: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 8 },
  xpLabel: { color: '#777', fontSize: 12 },
  xpValue: { color: '#FF6B00', fontSize: 12, fontWeight: '700' },
  xpBar: { height: 6, backgroundColor: '#1f1f1f', borderRadius: 3 },
  xpFill: { height: 6, backgroundColor: '#FF6B00', borderRadius: 3 },
  statsGrid: {
    flexDirection: 'row', paddingHorizontal: 16, gap: 8, marginBottom: 20,
  },
  statsCard: {
    flex: 1, backgroundColor: '#151515', borderRadius: 14, padding: 12,
    alignItems: 'center', borderWidth: 1, borderColor: '#222',
  },
  statsIcon: { fontSize: 20, marginBottom: 6 },
  statsVal: { color: '#FF6B00', fontSize: 18, fontWeight: '900' },
  statsLbl: { color: '#555', fontSize: 10, marginTop: 2 },
  section: { paddingHorizontal: 16, marginBottom: 20 },
  sectionTitle: { color: '#fff', fontSize: 16, fontWeight: '800', marginBottom: 12 },
  achievementsGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  achievementCard: {
    width: '31%', backgroundColor: '#151515', borderRadius: 12,
    padding: 10, alignItems: 'center', borderWidth: 1, borderColor: '#222',
  },
  achievementLocked: { opacity: 0.6 },
  achievementIcon: { fontSize: 24, marginBottom: 4 },
  achievementTitle: { color: '#fff', fontSize: 11, fontWeight: '800', textAlign: 'center', marginBottom: 2 },
  achievementDesc: { color: '#555', fontSize: 9, textAlign: 'center', lineHeight: 12 },
  lockedText: { color: '#444' },
  lockBadge: {
    position: 'absolute', top: 6, right: 6,
  },
  settingsCard: {
    backgroundColor: '#151515', borderRadius: 16, overflow: 'hidden',
    borderWidth: 1, borderColor: '#222',
  },
  settingRow: {
    flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center',
    paddingHorizontal: 16, paddingVertical: 14,
  },
  settingLeft: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  settingText: { color: '#ccc', fontSize: 15, fontWeight: '600' },
  settingRight: { flexDirection: 'row', alignItems: 'center', gap: 6 },
  settingVal: { color: '#555', fontSize: 14 },
  settingDivider: { height: 1, backgroundColor: '#1e1e1e', marginHorizontal: 16 },
  logoutBtn: {
    flexDirection: 'row', alignItems: 'center', justifyContent: 'center',
    gap: 8, marginHorizontal: 16, paddingVertical: 14,
    backgroundColor: '#FF454515', borderRadius: 14,
    borderWidth: 1, borderColor: '#FF454533',
  },
  logoutText: { color: '#FF4545', fontWeight: '800', fontSize: 15 },
});
