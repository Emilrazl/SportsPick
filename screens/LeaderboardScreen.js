import React, { useState } from 'react';
import {
  View, Text, ScrollView, TouchableOpacity, StyleSheet,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { usePicks } from '../context/PicksContext';

const PERIODS = ['Неделя', 'Месяц', 'Всё время'];

export default function LeaderboardScreen() {
  const { users, userPoints, userCorrect } = usePicks();
  const [period, setPeriod] = useState('Всё время');

  const sorted = [...users].sort((a, b) => b.points - a.points);
  const myRank = sorted.findIndex(u => u.isMe) + 1;

  const getMedalColor = (rank) => {
    if (rank === 1) return '#FFD700';
    if (rank === 2) return '#C0C0C0';
    if (rank === 3) return '#CD7F32';
    return '#444';
  };

  const getAccuracy = (u) => {
    if (!u.total) return 0;
    return Math.round((u.correct / u.total) * 100);
  };

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>🏆 Рейтинг</Text>
        <Text style={styles.season}>Сезон 2025</Text>
      </View>

      {/* My rank card */}
      <View style={styles.myRankCard}>
        <View style={styles.myRankLeft}>
          <Text style={styles.myRankNum}>#{myRank}</Text>
          <Text style={styles.myRankLabel}>Твоя позиция</Text>
        </View>
        <View style={styles.myRankDivider} />
        <View style={styles.myRankStat}>
          <Text style={styles.myRankStatVal}>{userPoints}</Text>
          <Text style={styles.myRankStatLbl}>Очки</Text>
        </View>
        <View style={styles.myRankStat}>
          <Text style={styles.myRankStatVal}>{userCorrect}</Text>
          <Text style={styles.myRankStatLbl}>Угадано</Text>
        </View>
      </View>

      {/* Period filter */}
      <View style={styles.periodRow}>
        {PERIODS.map(p => (
          <TouchableOpacity
            key={p}
            style={[styles.periodBtn, period === p && styles.periodBtnActive]}
            onPress={() => setPeriod(p)}
          >
            <Text style={[styles.periodText, period === p && styles.periodTextActive]}>{p}</Text>
          </TouchableOpacity>
        ))}
      </View>

      {/* Top 3 podium */}
      <View style={styles.podium}>
        {sorted.slice(0, 3).map((user, i) => (
          <View key={user.id} style={[styles.podiumItem, i === 0 && styles.podiumFirst]}>
            <Text style={styles.podiumAvatar}>{user.avatar}</Text>
            <Text style={[styles.podiumMedal, { color: getMedalColor(i + 1) }]}>
              {i === 0 ? '🥇' : i === 1 ? '🥈' : '🥉'}
            </Text>
            <Text style={[styles.podiumName, user.isMe && { color: '#FF6B00' }]} numberOfLines={1}>
              {user.name}
            </Text>
            <Text style={styles.podiumPoints}>{user.points}</Text>
          </View>
        ))}
      </View>

      {/* Full list */}
      <ScrollView style={styles.list} showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingHorizontal: 16 }}>
        <Text style={styles.listTitle}>Все участники</Text>
        {sorted.map((user, i) => (
          <View key={user.id} style={[styles.userRow, user.isMe && styles.userRowMe]}>
            <View style={styles.userRank}>
              <Text style={[styles.rankNum, { color: getMedalColor(i + 1) }]}>
                {i < 3 ? ['🥇', '🥈', '🥉'][i] : `#${i + 1}`}
              </Text>
            </View>
            <Text style={styles.userAvatar}>{user.avatar}</Text>
            <View style={styles.userInfo}>
              <Text style={[styles.userName, user.isMe && { color: '#FF6B00' }]}>
                {user.name} {user.isMe && '(Ты)'}
              </Text>
              <View style={styles.userMeta}>
                <Text style={styles.userMetaText}>{getAccuracy(user)}% точность</Text>
                {user.streak > 0 && (
                  <Text style={styles.userStreak}>🔥 {user.streak}</Text>
                )}
              </View>
            </View>
            <View style={styles.userPoints}>
              <Text style={styles.userPointsVal}>{user.points}</Text>
              <Text style={styles.userPointsLbl}>очков</Text>
            </View>
          </View>
        ))}
        <View style={{ height: 30 }} />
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
  title: { color: '#fff', fontSize: 22, fontWeight: '900' },
  season: { color: '#FF6B00', fontWeight: '700', fontSize: 13 },
  myRankCard: {
    marginHorizontal: 16, backgroundColor: '#151515', borderRadius: 16,
    padding: 16, flexDirection: 'row', alignItems: 'center',
    borderWidth: 1, borderColor: '#FF6B0033', marginBottom: 16,
  },
  myRankLeft: { flex: 1 },
  myRankNum: { color: '#FF6B00', fontSize: 32, fontWeight: '900' },
  myRankLabel: { color: '#555', fontSize: 12 },
  myRankDivider: { width: 1, height: 40, backgroundColor: '#2a2a2a', marginHorizontal: 16 },
  myRankStat: { flex: 1, alignItems: 'center' },
  myRankStatVal: { color: '#fff', fontSize: 20, fontWeight: '900' },
  myRankStatLbl: { color: '#555', fontSize: 11 },
  periodRow: {
    flexDirection: 'row', paddingHorizontal: 16, gap: 8, marginBottom: 16,
  },
  periodBtn: {
    flex: 1, paddingVertical: 9, borderRadius: 10,
    backgroundColor: '#151515', alignItems: 'center',
    borderWidth: 1, borderColor: '#222',
  },
  periodBtnActive: { backgroundColor: '#FF6B0022', borderColor: '#FF6B00' },
  periodText: { color: '#555', fontWeight: '700', fontSize: 12 },
  periodTextActive: { color: '#FF6B00' },
  podium: {
    flexDirection: 'row', paddingHorizontal: 16, gap: 8, marginBottom: 20,
    justifyContent: 'center',
  },
  podiumItem: {
    flex: 1, backgroundColor: '#151515', borderRadius: 14,
    padding: 12, alignItems: 'center',
    borderWidth: 1, borderColor: '#222',
  },
  podiumFirst: {
    borderColor: '#FFD70033', backgroundColor: '#1a1500',
    transform: [{ scaleY: 1.03 }],
  },
  podiumAvatar: { fontSize: 28, marginBottom: 4 },
  podiumMedal: { fontSize: 18, marginBottom: 4 },
  podiumName: { color: '#fff', fontSize: 11, fontWeight: '700', textAlign: 'center', marginBottom: 2 },
  podiumPoints: { color: '#FF6B00', fontSize: 14, fontWeight: '900' },
  list: { flex: 1 },
  listTitle: { color: '#555', fontSize: 12, fontWeight: '700', marginBottom: 10, letterSpacing: 1 },
  userRow: {
    flexDirection: 'row', alignItems: 'center',
    backgroundColor: '#151515', borderRadius: 12, padding: 12,
    marginBottom: 8, borderWidth: 1, borderColor: '#1e1e1e',
  },
  userRowMe: {
    borderColor: '#FF6B0044', backgroundColor: '#1a1005',
  },
  userRank: { width: 36, alignItems: 'center' },
  rankNum: { fontSize: 18, fontWeight: '800' },
  userAvatar: { fontSize: 24, marginHorizontal: 10 },
  userInfo: { flex: 1 },
  userName: { color: '#fff', fontWeight: '800', fontSize: 14 },
  userMeta: { flexDirection: 'row', gap: 8, marginTop: 2 },
  userMetaText: { color: '#555', fontSize: 11 },
  userStreak: { color: '#FF6B00', fontSize: 11, fontWeight: '700' },
  userPoints: { alignItems: 'flex-end' },
  userPointsVal: { color: '#FF6B00', fontSize: 16, fontWeight: '900' },
  userPointsLbl: { color: '#555', fontSize: 10 },
});
