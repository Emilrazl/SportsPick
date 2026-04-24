import React, { useState } from 'react';
import {
  View, Text, ScrollView, TouchableOpacity, StyleSheet, Alert,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { usePicks } from '../context/PicksContext';

const STATUS_FILTERS = ['Все', 'Ожидают', 'Победы', 'Проигрыши'];

export default function MyPicksScreen() {
  const { myPicks, removePick, simulateResult, userPoints } = usePicks();
  const [filter, setFilter] = useState('Все');

  const filtered = myPicks.filter(p => {
    if (filter === 'Ожидают') return p.status === 'pending';
    if (filter === 'Победы') return p.status === 'won';
    if (filter === 'Проигрыши') return p.status === 'lost';
    return true;
  });

  const pending = myPicks.filter(p => p.status === 'pending').length;
  const won = myPicks.filter(p => p.status === 'won').length;
  const lost = myPicks.filter(p => p.status === 'lost').length;
  const total = won + lost;
  const accuracy = total > 0 ? Math.round((won / total) * 100) : 0;

  const handleRemove = (pick) => {
    if (pick.status !== 'pending') return;
    Alert.alert('Удалить прогноз?', 'Это действие нельзя отменить.', [
      { text: 'Отмена', style: 'cancel' },
      { text: 'Удалить', style: 'destructive', onPress: () => removePick(pick.id) },
    ]);
  };

  const handleSimulate = (pick) => {
    Alert.alert('Симулировать результат?', 'Это для теста — как будто матч завершился!', [
      { text: 'Отмена', style: 'cancel' },
      { text: '▶ Симулировать', onPress: () => simulateResult(pick.id) },
    ]);
  };

  const getSelectionLabel = (pick) => {
    const sel = pick.selection;
    if (sel === 'home') return `П1 · ${pick.match.home}`;
    if (sel === 'draw') return 'Ничья';
    if (sel === 'away') return `П2 · ${pick.match.away}`;
    return sel;
  };

  const getOddsValue = (pick) => {
    const s = pick.selection;
    if (s === 'home') return pick.match.odds.home;
    if (s === 'draw') return pick.match.odds.draw;
    if (s === 'away') return pick.match.odds.away;
    return 0;
  };

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>🎯 Мои прогнозы</Text>
        <Text style={styles.pointsBadge}>⚡ {userPoints} очков</Text>
      </View>

      {/* Stats row */}
      <View style={styles.statsRow}>
        <View style={styles.statBox}>
          <Text style={styles.statNum}>{pending}</Text>
          <Text style={styles.statLbl}>Ожидают</Text>
        </View>
        <View style={[styles.statBox, styles.statBoxWon]}>
          <Text style={[styles.statNum, { color: '#00D26A' }]}>{won}</Text>
          <Text style={styles.statLbl}>Угадал</Text>
        </View>
        <View style={[styles.statBox, styles.statBoxLost]}>
          <Text style={[styles.statNum, { color: '#FF4545' }]}>{lost}</Text>
          <Text style={styles.statLbl}>Не угадал</Text>
        </View>
        <View style={[styles.statBox, styles.statBoxAcc]}>
          <Text style={[styles.statNum, { color: '#FF6B00' }]}>{accuracy}%</Text>
          <Text style={styles.statLbl}>Точность</Text>
        </View>
      </View>

      {/* Filter */}
      <View style={styles.filterRow}>
        {STATUS_FILTERS.map(f => (
          <TouchableOpacity
            key={f}
            style={[styles.filterBtn, filter === f && styles.filterBtnActive]}
            onPress={() => setFilter(f)}
          >
            <Text style={[styles.filterText, filter === f && styles.filterTextActive]}>{f}</Text>
          </TouchableOpacity>
        ))}
      </View>

      {/* Picks list */}
      <ScrollView style={styles.list} showsVerticalScrollIndicator={false} contentContainerStyle={{ padding: 16 }}>
        {filtered.length === 0 ? (
          <View style={styles.empty}>
            <Text style={styles.emptyIcon}>🎯</Text>
            <Text style={styles.emptyTitle}>
              {myPicks.length === 0 ? 'Прогнозов пока нет' : 'Нет прогнозов в этой категории'}
            </Text>
            <Text style={styles.emptySub}>
              {myPicks.length === 0 ? 'Перейди в Матчи и выбери событие!' : 'Попробуй другой фильтр'}
            </Text>
          </View>
        ) : (
          filtered.map(pick => (
            <View key={pick.id} style={[
              styles.pickCard,
              pick.status === 'won' && styles.pickCardWon,
              pick.status === 'lost' && styles.pickCardLost,
            ]}>
              {/* Status badge */}
              <View style={styles.pickHeader}>
                <Text style={styles.pickLeague}>{pick.match.leagueIcon} {pick.match.league}</Text>
                <View style={[
                  styles.statusBadge,
                  pick.status === 'won' && styles.statusWon,
                  pick.status === 'lost' && styles.statusLost,
                ]}>
                  <Ionicons
                    name={pick.status === 'pending' ? 'time' : pick.status === 'won' ? 'checkmark-circle' : 'close-circle'}
                    size={12}
                    color={pick.status === 'pending' ? '#FF6B00' : pick.status === 'won' ? '#00D26A' : '#FF4545'}
                  />
                  <Text style={[
                    styles.statusText,
                    pick.status === 'won' && { color: '#00D26A' },
                    pick.status === 'lost' && { color: '#FF4545' },
                  ]}>
                    {pick.status === 'pending' ? 'Ожидает' : pick.status === 'won' ? 'Победа' : 'Поражение'}
                  </Text>
                </View>
              </View>

              {/* Match info */}
              <Text style={styles.pickMatchup}>{pick.match.home} — {pick.match.away}</Text>
              <View style={styles.pickDetails}>
                <View style={styles.pickSelectionBox}>
                  <Text style={styles.pickSelLabel}>Прогноз</Text>
                  <Text style={styles.pickSelection}>{getSelectionLabel(pick)}</Text>
                </View>
                <View style={styles.pickOddsBox}>
                  <Text style={styles.pickSelLabel}>Коэф</Text>
                  <Text style={styles.pickOdds}>{getOddsValue(pick)?.toFixed(2)}</Text>
                </View>
                {pick.status === 'won' && (
                  <View style={styles.pickPointsBox}>
                    <Text style={styles.pickSelLabel}>Очки</Text>
                    <Text style={styles.pickPoints}>+150</Text>
                  </View>
                )}
              </View>

              {/* Time */}
              <Text style={styles.pickTime}>{pick.match.date} · {pick.match.time}</Text>

              {/* Actions */}
              {pick.status === 'pending' && (
                <View style={styles.pickActions}>
                  <TouchableOpacity style={styles.simulateBtn} onPress={() => handleSimulate(pick)}>
                    <Ionicons name="play-circle" size={14} color="#FF6B00" />
                    <Text style={styles.simulateText}>Симулировать итог</Text>
                  </TouchableOpacity>
                  <TouchableOpacity style={styles.removeBtn} onPress={() => handleRemove(pick)}>
                    <Ionicons name="trash" size={14} color="#FF4545" />
                  </TouchableOpacity>
                </View>
              )}
            </View>
          ))
        )}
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
  title: { color: '#fff', fontSize: 22, fontWeight: '900' },
  pointsBadge: {
    backgroundColor: '#FF6B0022', color: '#FF6B00', paddingHorizontal: 12,
    paddingVertical: 6, borderRadius: 12, fontWeight: '800', fontSize: 13,
    borderWidth: 1, borderColor: '#FF6B0044',
  },
  statsRow: {
    flexDirection: 'row', paddingHorizontal: 16, gap: 8, marginBottom: 16,
  },
  statBox: {
    flex: 1, backgroundColor: '#151515', borderRadius: 12, padding: 10,
    alignItems: 'center', borderWidth: 1, borderColor: '#222',
  },
  statBoxWon: { borderColor: '#00D26A22' },
  statBoxLost: { borderColor: '#FF454522' },
  statBoxAcc: { borderColor: '#FF6B0022' },
  statNum: { color: '#FF6B00', fontSize: 18, fontWeight: '900' },
  statLbl: { color: '#555', fontSize: 10, marginTop: 2 },
  filterRow: {
    flexDirection: 'row', paddingHorizontal: 16, gap: 6, marginBottom: 4,
  },
  filterBtn: {
    flex: 1, paddingVertical: 8, borderRadius: 10,
    backgroundColor: '#151515', alignItems: 'center',
    borderWidth: 1, borderColor: '#222',
  },
  filterBtnActive: { backgroundColor: '#FF6B0022', borderColor: '#FF6B00' },
  filterText: { color: '#555', fontWeight: '700', fontSize: 11 },
  filterTextActive: { color: '#FF6B00' },
  list: { flex: 1 },
  empty: { alignItems: 'center', paddingTop: 70 },
  emptyIcon: { fontSize: 52, marginBottom: 14 },
  emptyTitle: { color: '#fff', fontSize: 17, fontWeight: '800', marginBottom: 6 },
  emptySub: { color: '#555', fontSize: 13 },
  pickCard: {
    backgroundColor: '#151515', borderRadius: 16, padding: 14,
    marginBottom: 12, borderWidth: 1, borderColor: '#222',
  },
  pickCardWon: { borderColor: '#00D26A44', backgroundColor: '#0d1f14' },
  pickCardLost: { borderColor: '#FF454544', backgroundColor: '#1f0d0d' },
  pickHeader: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 8 },
  pickLeague: { color: '#777', fontSize: 12, fontWeight: '700' },
  statusBadge: {
    flexDirection: 'row', alignItems: 'center', gap: 4,
    backgroundColor: '#FF6B0018', paddingHorizontal: 8, paddingVertical: 3, borderRadius: 6,
  },
  statusWon: { backgroundColor: '#00D26A18' },
  statusLost: { backgroundColor: '#FF454518' },
  statusText: { color: '#FF6B00', fontSize: 11, fontWeight: '700' },
  pickMatchup: { color: '#fff', fontSize: 15, fontWeight: '800', marginBottom: 10 },
  pickDetails: { flexDirection: 'row', gap: 8, marginBottom: 8 },
  pickSelectionBox: {
    flex: 2, backgroundColor: '#1f1f1f', borderRadius: 8, padding: 8,
  },
  pickOddsBox: {
    flex: 1, backgroundColor: '#1f1f1f', borderRadius: 8, padding: 8,
  },
  pickPointsBox: {
    flex: 1, backgroundColor: '#00D26A18', borderRadius: 8, padding: 8,
    borderWidth: 1, borderColor: '#00D26A33',
  },
  pickSelLabel: { color: '#555', fontSize: 10, marginBottom: 2 },
  pickSelection: { color: '#FF6B00', fontSize: 13, fontWeight: '700' },
  pickOdds: { color: '#fff', fontSize: 15, fontWeight: '900' },
  pickPoints: { color: '#00D26A', fontSize: 15, fontWeight: '900' },
  pickTime: { color: '#555', fontSize: 11, marginBottom: 8 },
  pickActions: { flexDirection: 'row', gap: 8, alignItems: 'center' },
  simulateBtn: {
    flex: 1, flexDirection: 'row', alignItems: 'center', gap: 6,
    backgroundColor: '#FF6B0018', borderRadius: 8, paddingVertical: 8,
    paddingHorizontal: 12, borderWidth: 1, borderColor: '#FF6B0033',
  },
  simulateText: { color: '#FF6B00', fontSize: 12, fontWeight: '700' },
  removeBtn: {
    width: 36, height: 36, borderRadius: 8,
    backgroundColor: '#FF454518', justifyContent: 'center', alignItems: 'center',
    borderWidth: 1, borderColor: '#FF454533',
  },
});
