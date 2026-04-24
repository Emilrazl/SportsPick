import React, { useState } from 'react';
import {
  View, Text, ScrollView, TouchableOpacity, StyleSheet, TextInput,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { usePicks } from '../context/PicksContext';
import MatchCard from '../components/MatchCard';

const LEAGUES = ['Все лиги', 'Лига чемпионов', 'АПЛ', 'Ла Лига', 'РПЛ', 'НБА', 'UFC'];
const DAYS = ['Сегодня', 'Завтра', 'Все'];

export default function MatchesScreen() {
  const { matches } = usePicks();
  const [activeLeague, setActiveLeague] = useState('Все лиги');
  const [activeDay, setActiveDay] = useState('Все');
  const [search, setSearch] = useState('');

  const filtered = matches.filter(m => {
    const leagueOk = activeLeague === 'Все лиги' || m.league === activeLeague;
    const dayOk = activeDay === 'Все' || m.date === activeDay;
    const searchOk = search === '' ||
      m.home.toLowerCase().includes(search.toLowerCase()) ||
      m.away.toLowerCase().includes(search.toLowerCase()) ||
      m.league.toLowerCase().includes(search.toLowerCase());
    return leagueOk && dayOk && searchOk;
  });

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.title}>⚽ Матчи</Text>
        <Text style={styles.count}>{filtered.length} событий</Text>
      </View>

      {/* Search */}
      <View style={styles.searchRow}>
        <Ionicons name="search" size={16} color="#555" style={{ marginLeft: 12 }} />
        <TextInput
          style={styles.searchInput}
          placeholder="Поиск команды или лиги..."
          placeholderTextColor="#444"
          value={search}
          onChangeText={setSearch}
          returnKeyType="search"
        />
        {search.length > 0 && (
          <TouchableOpacity onPress={() => setSearch('')} style={{ paddingRight: 12 }}>
            <Ionicons name="close-circle" size={18} color="#555" />
          </TouchableOpacity>
        )}
      </View>

      {/* Day filter */}
      <View style={styles.dayRow}>
        {DAYS.map(d => (
          <TouchableOpacity
            key={d}
            style={[styles.dayBtn, activeDay === d && styles.dayBtnActive]}
            onPress={() => setActiveDay(d)}
          >
            <Text style={[styles.dayText, activeDay === d && styles.dayTextActive]}>{d}</Text>
          </TouchableOpacity>
        ))}
      </View>

      {/* League filter */}
      <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.leagueScroll} contentContainerStyle={{ paddingHorizontal: 16 }}>
        {LEAGUES.map(l => (
          <TouchableOpacity
            key={l}
            style={[styles.leagueChip, activeLeague === l && styles.leagueChipActive]}
            onPress={() => setActiveLeague(l)}
          >
            <Text style={[styles.leagueChipText, activeLeague === l && styles.leagueChipTextActive]}>{l}</Text>
          </TouchableOpacity>
        ))}
      </ScrollView>

      {/* Matches list */}
      <ScrollView style={styles.list} showsVerticalScrollIndicator={false} contentContainerStyle={{ padding: 16 }}>
        {filtered.length === 0 ? (
          <View style={styles.empty}>
            <Text style={styles.emptyIcon}>🔍</Text>
            <Text style={styles.emptyText}>Матчи не найдены</Text>
            <Text style={styles.emptySubText}>Попробуй изменить фильтры</Text>
          </View>
        ) : (
          filtered.map(match => <MatchCard key={match.id} match={match} />)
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
  count: { color: '#FF6B00', fontWeight: '700', fontSize: 13 },
  searchRow: {
    flexDirection: 'row', alignItems: 'center',
    backgroundColor: '#151515', marginHorizontal: 16, borderRadius: 12,
    borderWidth: 1, borderColor: '#222', marginBottom: 14,
  },
  searchInput: {
    flex: 1, color: '#fff', paddingVertical: 11, paddingHorizontal: 10, fontSize: 14,
  },
  dayRow: {
    flexDirection: 'row', paddingHorizontal: 16, gap: 8, marginBottom: 12,
  },
  dayBtn: {
    flex: 1, paddingVertical: 9, borderRadius: 10,
    backgroundColor: '#151515', alignItems: 'center',
    borderWidth: 1, borderColor: '#222',
  },
  dayBtnActive: { backgroundColor: '#FF6B0022', borderColor: '#FF6B00' },
  dayText: { color: '#666', fontWeight: '700', fontSize: 13 },
  dayTextActive: { color: '#FF6B00' },
  leagueScroll: { marginBottom: 4 },
  leagueChip: {
    borderRadius: 20, paddingHorizontal: 14, paddingVertical: 7,
    backgroundColor: '#151515', marginRight: 8, borderWidth: 1, borderColor: '#222',
  },
  leagueChipActive: { backgroundColor: '#FF6B00', borderColor: '#FF6B00' },
  leagueChipText: { color: '#666', fontWeight: '700', fontSize: 12 },
  leagueChipTextActive: { color: '#0a0a0a' },
  list: { flex: 1 },
  empty: { alignItems: 'center', paddingTop: 60 },
  emptyIcon: { fontSize: 48, marginBottom: 12 },
  emptyText: { color: '#fff', fontSize: 18, fontWeight: '800', marginBottom: 6 },
  emptySubText: { color: '#555', fontSize: 14 },
});
