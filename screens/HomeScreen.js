import React, { useState } from 'react';
import {
  View, Text, ScrollView, TouchableOpacity,
  StyleSheet, Animated, Dimensions,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { usePicks } from '../context/PicksContext';
import MatchCard from '../components/MatchCard';

const { width } = Dimensions.get('window');

const SPORTS = ['Все', 'Футбол', 'Баскетбол', 'ММА'];

export default function HomeScreen({ navigation }) {
  const { matches, myPicks, userPoints, userStreak, userCorrect } = usePicks();
  const [activeSport, setActiveSport] = useState('Все');

  const hotMatches = matches.filter(m => m.hot);
  const accuracy = myPicks.length > 0
    ? Math.round((myPicks.filter(p => p.status === 'won').length / myPicks.filter(p => p.status !== 'pending').length || 0) * 100)
    : 0;

  return (
    <View style={styles.container}>
      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Header */}
        <View style={styles.header}>
          <View>
            <Text style={styles.greeting}>Добро пожаловать 👋</Text>
            <Text style={styles.subtitle}>Делай прогнозы — побеждай!</Text>
          </View>
          <View style={styles.notifBtn}>
            <Ionicons name="notifications" size={22} color="#FF6B00" />
          </View>
        </View>

        {/* Stats Banner */}
        <View style={styles.statsBanner}>
          <View style={styles.statItem}>
            <Text style={styles.statValue}>{userPoints}</Text>
            <Text style={styles.statLabel}>Очки</Text>
          </View>
          <View style={styles.statDivider} />
          <View style={styles.statItem}>
            <Text style={styles.statValue}>{userStreak}🔥</Text>
            <Text style={styles.statLabel}>Серия</Text>
          </View>
          <View style={styles.statDivider} />
          <View style={styles.statItem}>
            <Text style={styles.statValue}>{userCorrect}</Text>
            <Text style={styles.statLabel}>Угадано</Text>
          </View>
        </View>

        {/* Hot Banner */}
        <View style={styles.hotBanner}>
          <View style={styles.hotBannerLeft}>
            <Text style={styles.hotBannerTitle}>⚡ Горячие матчи</Text>
            <Text style={styles.hotBannerSub}>Топ события этой недели</Text>
          </View>
          <TouchableOpacity
            style={styles.hotBannerBtn}
            onPress={() => navigation.navigate('Matches')}
          >
            <Text style={styles.hotBannerBtnText}>Все матчи</Text>
            <Ionicons name="arrow-forward" size={14} color="#0a0a0a" />
          </TouchableOpacity>
        </View>

        {/* Sport Filter */}
        <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.filterRow} contentContainerStyle={{ paddingHorizontal: 16 }}>
          {SPORTS.map(s => (
            <TouchableOpacity
              key={s}
              style={[styles.filterChip, activeSport === s && styles.filterChipActive]}
              onPress={() => setActiveSport(s)}
            >
              <Text style={[styles.filterChipText, activeSport === s && styles.filterChipTextActive]}>{s}</Text>
            </TouchableOpacity>
          ))}
        </ScrollView>

        {/* Hot Matches */}
        <View style={styles.section}>
          {hotMatches.map(match => (
            <MatchCard key={match.id} match={match} />
          ))}
        </View>

        {/* Quick Tips */}
        <View style={styles.tipsSection}>
          <Text style={styles.sectionTitle}>💡 Совет дня</Text>
          <View style={styles.tipCard}>
            <Text style={styles.tipText}>
              Следи за статистикой последних 5 матчей команды перед прогнозом. Форма — ключ к точности!
            </Text>
          </View>
        </View>

        <View style={{ height: 20 }} />
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#0a0a0a' },
  header: {
    flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center',
    paddingHorizontal: 16, paddingTop: 56, paddingBottom: 16,
  },
  greeting: { color: '#fff', fontSize: 22, fontWeight: '800' },
  subtitle: { color: '#666', fontSize: 13, marginTop: 2 },
  notifBtn: {
    width: 42, height: 42, borderRadius: 21,
    backgroundColor: '#1a1a1a', justifyContent: 'center', alignItems: 'center',
    borderWidth: 1, borderColor: '#2a2a2a',
  },
  statsBanner: {
    flexDirection: 'row', marginHorizontal: 16, backgroundColor: '#151515',
    borderRadius: 16, padding: 16, borderWidth: 1, borderColor: '#222',
    marginBottom: 16,
  },
  statItem: { flex: 1, alignItems: 'center' },
  statValue: { color: '#FF6B00', fontSize: 22, fontWeight: '900' },
  statLabel: { color: '#666', fontSize: 11, marginTop: 2 },
  statDivider: { width: 1, backgroundColor: '#2a2a2a' },
  hotBanner: {
    marginHorizontal: 16, backgroundColor: '#FF6B00', borderRadius: 16,
    padding: 16, flexDirection: 'row', justifyContent: 'space-between',
    alignItems: 'center', marginBottom: 16,
  },
  hotBannerLeft: {},
  hotBannerTitle: { color: '#0a0a0a', fontSize: 16, fontWeight: '900' },
  hotBannerSub: { color: '#0a0a0a', fontSize: 12, marginTop: 2, opacity: 0.7 },
  hotBannerBtn: {
    backgroundColor: '#0a0a0a', borderRadius: 8, paddingHorizontal: 12,
    paddingVertical: 7, flexDirection: 'row', alignItems: 'center', gap: 4,
  },
  hotBannerBtnText: { color: '#FF6B00', fontWeight: '800', fontSize: 13 },
  filterRow: { marginBottom: 12 },
  filterChip: {
    borderRadius: 20, paddingHorizontal: 16, paddingVertical: 8,
    backgroundColor: '#1a1a1a', marginRight: 8, borderWidth: 1, borderColor: '#2a2a2a',
  },
  filterChipActive: { backgroundColor: '#FF6B00', borderColor: '#FF6B00' },
  filterChipText: { color: '#666', fontWeight: '700', fontSize: 13 },
  filterChipTextActive: { color: '#0a0a0a' },
  section: { paddingHorizontal: 16 },
  sectionTitle: { color: '#fff', fontSize: 16, fontWeight: '800', marginBottom: 12 },
  tipsSection: { paddingHorizontal: 16, marginTop: 20 },
  tipCard: {
    backgroundColor: '#151515', borderRadius: 12, padding: 16,
    borderLeftWidth: 3, borderLeftColor: '#FF6B00',
  },
  tipText: { color: '#999', fontSize: 14, lineHeight: 20 },
});
