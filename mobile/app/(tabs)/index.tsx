import { router } from 'expo-router';
import React from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { ThemeToggle } from '../../src/components/ThemeToggle';
import { useTasks } from '../../src/context/TasksContext';
import { useTheme } from '../../src/context/ThemeContext';

export default function HomeScreen() {
  const { colors } = useTheme();
  const { tasks, completedCount } = useTasks();
  const total = tasks.length;
  const progress = total ? Math.round((completedCount / total) * 100) : 0;

  return (
    <ScrollView style={{ backgroundColor: colors.background }} contentContainerStyle={styles.container}>
      <View style={styles.header}>
        <View>
          <Text style={[styles.kicker, { color: colors.muted }]}>YOUR PERSONAL WORKSPACE</Text>
          <Text style={[styles.heading, { color: colors.text }]}>Today.</Text>
        </View>
        <ThemeToggle />
      </View>

      <Text style={[styles.date, { color: colors.muted }]}>{new Date().toLocaleDateString(undefined, { weekday: 'long', month: 'long', day: 'numeric' })}</Text>

      <View style={[styles.heroCard, { backgroundColor: colors.primary }]}>
        <Text style={[styles.heroEyebrow, { color: colors.onPrimary, opacity: 0.68 }]}>A FRESH START</Text>
        <Text style={[styles.heroTitle, { color: colors.onPrimary }]}>Make room for{ '\n' }what matters.</Text>
        <Text style={[styles.heroBody, { color: colors.onPrimary, opacity: 0.72 }]}>Small steps. Consistent progress.</Text>
        <Pressable onPress={() => router.push('/(tabs)/tasks')} style={[styles.heroButton, { backgroundColor: colors.onPrimary }]}>
          <Text style={{ color: colors.primary, fontSize: 12, fontWeight: '800' }}>View my tasks  →</Text>
        </Pressable>
      </View>

      <View style={styles.sectionHeader}>
        <Text style={[styles.sectionTitle, { color: colors.text }]}>Your progress</Text>
        <Text style={[styles.muted, { color: colors.muted }]}>{progress}% complete</Text>
      </View>
      <View style={[styles.progressCard, { backgroundColor: colors.surface, borderColor: colors.border }]}>
        <View style={styles.statsRow}>
          <View><Text style={[styles.statNumber, { color: colors.text }]}>{completedCount}</Text><Text style={[styles.statLabel, { color: colors.muted }]}>Completed</Text></View>
          <View><Text style={[styles.statNumber, { color: colors.text }]}>{Math.max(total - completedCount, 0)}</Text><Text style={[styles.statLabel, { color: colors.muted }]}>Remaining</Text></View>
          <View><Text style={[styles.statNumber, { color: colors.text }]}>{total}</Text><Text style={[styles.statLabel, { color: colors.muted }]}>Total tasks</Text></View>
        </View>
        <View style={[styles.track, { backgroundColor: colors.border }]}>
          <View style={[styles.fill, { backgroundColor: colors.primary, width: progress + '%' }]} />
        </View>
      </View>

      <View style={styles.sectionHeader}>
        <Text style={[styles.sectionTitle, { color: colors.text }]}>Up next</Text>
        <Pressable onPress={() => router.push('/(tabs)/tasks')}><Text style={[styles.link, { color: colors.text }]}>See all</Text></Pressable>
      </View>
      {tasks.filter((task) => !task.completed).slice(0, 3).map((task) => (
        <View key={task.id} style={[styles.taskRow, { borderBottomColor: colors.border }]}>
          <View style={[styles.taskDot, { borderColor: colors.muted }]} />
          <Text numberOfLines={1} style={[styles.taskTitle, { color: colors.text }]}>{task.title}</Text>
        </View>
      ))}
      {tasks.every((task) => task.completed) && <Text style={[styles.empty, { color: colors.muted }]}>Everything is complete. Enjoy the breathing room.</Text>}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { paddingHorizontal: 22, paddingTop: 25, paddingBottom: 32 },
  header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  kicker: { fontSize: 9, letterSpacing: 1.7, fontWeight: '800', marginBottom: 7 },
  heading: { fontSize: 36, fontWeight: '800', letterSpacing: -1.3 },
  date: { fontSize: 12, marginTop: 6, marginBottom: 23 },
  heroCard: { borderRadius: 22, padding: 22, marginBottom: 28 },
  heroEyebrow: { fontSize: 9, fontWeight: '800', letterSpacing: 1.7 },
  heroTitle: { fontSize: 28, lineHeight: 32, fontWeight: '800', letterSpacing: -0.8, marginTop: 12 },
  heroBody: { fontSize: 12, marginTop: 9 },
  heroButton: { alignSelf: 'flex-start', paddingHorizontal: 15, paddingVertical: 12, borderRadius: 11, marginTop: 20 },
  sectionHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 13 },
  sectionTitle: { fontSize: 16, fontWeight: '800', letterSpacing: -0.3 },
  muted: { fontSize: 11 },
  progressCard: { borderRadius: 18, borderWidth: 1, padding: 17, marginBottom: 27 },
  statsRow: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 17 },
  statNumber: { fontSize: 23, fontWeight: '800' },
  statLabel: { fontSize: 10, marginTop: 3 },
  track: { height: 6, borderRadius: 9, overflow: 'hidden' },
  fill: { height: 6, borderRadius: 9 },
  link: { fontSize: 11, fontWeight: '800' },
  taskRow: { minHeight: 48, flexDirection: 'row', alignItems: 'center', borderBottomWidth: 1, gap: 12 },
  taskDot: { width: 17, height: 17, borderRadius: 6, borderWidth: 1.4 },
  taskTitle: { fontSize: 12, flex: 1 },
  empty: { fontSize: 12, marginTop: 4 },
});
