import React, { useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, Alert } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { usePicks } from '../context/PicksContext';

export default function MatchCard({ match }) {
  const { addPick, getPickForMatch } = usePicks();
  const existingPick = getPickForMatch(match.id);
  const [selected, setSelected] = useState(existingPick?.selection || null);

  const handleSelect = (type) => {
    if (existingPick?.status === 'won' || existingPick?.status === 'lost') return;
    const newSel = selected === type ? null : type;
    setSelected(newSel);
    if (newSel) {
      addPick(match, newSel);
      Alert.alert('✅ Прогноз добавлен!', `Ты выбрал: ${getLabelForType(type, match)}`, [{ text: 'OK' }]);
    }
  };

  const getLabelForType = (type, m) => {
    if (type === 'home') return `П1 — ${m.home}`;
    if (type === 'draw') return 'Ничья';
    if (type === 'away') return `П2 — ${m.away}`;
    return type;
  };

  const isSel = (type) => selected === type || existingPick?.selection === type;

  return (
    <View style={styles.card}>
      {/* League */}
      <View style={styles.leagueRow}>
        <Text style={styles.leagueText}>{match.leagueIcon} {match.league}</Text>
        <View style={styles.timeBadge}>
          <Text style={styles.timeText}>{match.date} · {match.time}</Text>
        </View>
        {match.hot && (
          <View style={styles.hotBadge}>
            <Text style={styles.hotText}>🔥 ТОП</Text>
          </View>
        )}
      </View>

      {/* Teams */}
      <View style={styles.teamsRow}>
        <View style={styles.teamSide}>
          <Text style={styles.teamEmoji}>{match.homeFlag}</Text>
          <Text style={styles.teamName} numberOfLines={1}>{match.home}</Text>
        </View>
        <View style={styles.vsContainer}>
          <Text style={styles.vsText}>VS</Text>
        </View>
        <View style={[styles.teamSide, styles.teamRight]}>
          <Text style={styles.teamEmoji}>{match.awayFlag}</Text>
          <Text style={[styles.teamName, { textAlign: 'right' }]} numberOfLines={1}>{match.away}</Text>
        </View>
      </View>

      {/* Odds */}
      <View style={styles.oddsRow}>
        <TouchableOpacity
          style={[styles.oddsBtn, isSel('home') && styles.oddsBtnActive]}
          onPress={() => handleSelect('home')}
          activeOpacity={0.75}
        >
          <Text style={[styles.oddsLabel, isSel('home') && styles.oddsLabelActive]}>П1</Text>
          <Text style={[styles.oddsValue, isSel('home') && styles.oddsValueActive]}>{match.odds.home.toFixed(2)}</Text>
        </TouchableOpacity>

        {match.odds.draw !== null && (
          <TouchableOpacity
            style={[styles.oddsBtn, isSel('draw') && styles.oddsBtnActive]}
            onPress={() => handleSelect('draw')}
            activeOpacity={0.75}
          >
            <Text style={[styles.oddsLabel, isSel('draw') && styles.oddsLabelActive]}>X</Text>
            <Text style={[styles.oddsValue, isSel('draw') && styles.oddsValueActive]}>{match.odds.draw.toFixed(2)}</Text>
          </TouchableOpacity>
        )}

        <TouchableOpacity
          style={[styles.oddsBtn, isSel('away') && styles.oddsBtnActive]}
          onPress={() => handleSelect('away')}
          activeOpacity={0.75}
        >
          <Text style={[styles.oddsLabel, isSel('away') && styles.oddsLabelActive]}>П2</Text>
          <Text style={[styles.oddsValue, isSel('away') && styles.oddsValueActive]}>{match.odds.away.toFixed(2)}</Text>
        </TouchableOpacity>
      </View>

      {/* Status indicator */}
      {existingPick && (
        <View style={[
          styles.pickedBanner,
          existingPick.status === 'won' && styles.pickedBannerWon,
          existingPick.status === 'lost' && styles.pickedBannerLost,
        ]}>
          <Ionicons
            name={existingPick.status === 'won' ? 'checkmark-circle' : existingPick.status === 'lost' ? 'close-circle' : 'time'}
            size={14}
            color={existingPick.status === 'won' ? '#00D26A' : existingPick.status === 'lost' ? '#FF4545' : '#FF6B00'}
          />
          <Text style={[
            styles.pickedText,
            existingPick.status === 'won' && { color: '#00D26A' },
            existingPick.status === 'lost' && { color: '#FF4545' },
          ]}>
            {existingPick.status === 'pending' ? 'Прогноз сделан' : existingPick.status === 'won' ? 'Угадал! +150 очков' : 'Не угадал'}
          </Text>
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#151515',
    borderRadius: 16,
    padding: 14,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: '#222',
  },
  leagueRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
    gap: 8,
    flexWrap: 'wrap',
  },
  leagueText: { color: '#aaa', fontSize: 12, fontWeight: '700' },
  timeBadge: {
    backgroundColor: '#1f1f1f',
    borderRadius: 6,
    paddingHorizontal: 8,
    paddingVertical: 3,
  },
  timeText: { color: '#777', fontSize: 11 },
  hotBadge: {
    backgroundColor: '#FF6B0022',
    borderRadius: 6,
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderWidth: 1,
    borderColor: '#FF6B0044',
  },
  hotText: { color: '#FF6B00', fontSize: 11, fontWeight: '700' },
  teamsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 14,
  },
  teamSide: { flex: 1, alignItems: 'flex-start' },
  teamRight: { alignItems: 'flex-end' },
  teamEmoji: { fontSize: 22, marginBottom: 4 },
  teamName: { color: '#fff', fontSize: 14, fontWeight: '800' },
  vsContainer: {
    width: 40,
    alignItems: 'center',
  },
  vsText: { color: '#FF6B00', fontWeight: '900', fontSize: 13 },
  oddsRow: { flexDirection: 'row', gap: 8 },
  oddsBtn: {
    flex: 1, backgroundColor: '#1f1f1f', borderRadius: 10,
    paddingVertical: 10, alignItems: 'center',
    borderWidth: 1, borderColor: '#2a2a2a',
  },
  oddsBtnActive: {
    backgroundColor: '#FF6B00', borderColor: '#FF6B00',
  },
  oddsLabel: { color: '#666', fontSize: 11, fontWeight: '700' },
  oddsLabelActive: { color: '#0a0a0a' },
  oddsValue: { color: '#fff', fontSize: 16, fontWeight: '900', marginTop: 2 },
  oddsValueActive: { color: '#0a0a0a' },
  pickedBanner: {
    flexDirection: 'row', alignItems: 'center', gap: 6,
    marginTop: 10, paddingTop: 10, borderTopWidth: 1, borderTopColor: '#222',
  },
  pickedBannerWon: {},
  pickedBannerLost: {},
  pickedText: { color: '#FF6B00', fontSize: 12, fontWeight: '700' },
});
