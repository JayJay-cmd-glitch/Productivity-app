import React, { useState } from 'react';
import { Alert, Pressable, ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';
import { useTasks } from '../../src/context/TasksContext';
import { useTheme } from '../../src/context/ThemeContext';

export default function TasksScreen() {
  const { colors } = useTheme();
  const { tasks, addTask, toggleTask, deleteTask, completedCount } = useTasks();
  const [newTask, setNewTask] = useState('');

  const submitTask = () => {
    if (!newTask.trim()) {
      Alert.alert('Add a task', 'Write a short task before adding it.');
      return;
    }
    addTask(newTask);
    setNewTask('');
  };

  return (
    <ScrollView style={{ backgroundColor: colors.background }} contentContainerStyle={styles.container} keyboardShouldPersistTaps="handled">
      <Text style={[styles.kicker, { color: colors.muted }]}>KEEP YOUR MOMENTUM</Text>
      <Text style={[styles.heading, { color: colors.text }]}>My tasks.</Text>
      <Text style={[styles.subtitle, { color: colors.muted }]}>{completedCount} of {tasks.length} completed</Text>

      <View style={[styles.addCard, { backgroundColor: colors.surface, borderColor: colors.border }]}>
        <TextInput
          value={newTask} onChangeText={setNewTask} onSubmitEditing={submitTask}
          returnKeyType="done" placeholder="What needs to get done?"
          placeholderTextColor={colors.muted} style={[styles.input, { color: colors.text }]}
        />
        <Pressable onPress={submitTask} style={[styles.addButton, { backgroundColor: colors.primary }]}>
          <Text style={{ color: colors.onPrimary, fontSize: 21, fontWeight: '500' }}>+</Text>
        </Pressable>
      </View>

      <View style={styles.listHeader}>
        <Text style={[styles.sectionTitle, { color: colors.text }]}>Today's list</Text>
        <Text style={[styles.count, { color: colors.muted }]}>{tasks.length} TASKS</Text>
      </View>

      {tasks.map((task) => (
        <View key={task.id} style={[styles.taskCard, { backgroundColor: colors.surfaceRaised, borderColor: colors.border }]}>
          <Pressable onPress={() => toggleTask(task.id)} style={[styles.checkbox, { borderColor: task.completed ? colors.primary : colors.muted, backgroundColor: task.completed ? colors.primary : 'transparent' }]}>
            {task.completed && <Text style={{ color: colors.onPrimary, fontSize: 12, fontWeight: '900' }}>✓</Text>}
          </Pressable>
          <Pressable onPress={() => toggleTask(task.id)} style={styles.taskContent}>
            <Text style={[styles.taskTitle, { color: task.completed ? colors.muted : colors.text, textDecorationLine: task.completed ? 'line-through' : 'none' }]}>{task.title}</Text>
            <Text style={[styles.taskStatus, { color: colors.muted }]}>{task.completed ? 'COMPLETED' : 'TO DO'}</Text>
          </Pressable>
          <Pressable onPress={() => deleteTask(task.id)} accessibilityRole="button" accessibilityLabel={'Delete ' + task.title} style={styles.deleteButton}>
            <Text style={{ color: colors.muted, fontSize: 18 }}>×</Text>
          </Pressable>
        </View>
      ))}

      {tasks.length === 0 && (
        <View style={[styles.emptyCard, { borderColor: colors.border }]}>
          <Text style={[styles.emptyTitle, { color: colors.text }]}>A clean slate.</Text>
          <Text style={[styles.subtitle, { color: colors.muted }]}>Add your first task above and start moving.</Text>
        </View>
      )}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { paddingHorizontal: 22, paddingTop: 28, paddingBottom: 34 },
  kicker: { fontSize: 9, letterSpacing: 1.7, fontWeight: '800', marginBottom: 8 },
  heading: { fontSize: 35, fontWeight: '800', letterSpacing: -1.2 },
  subtitle: { fontSize: 12, marginTop: 7 },
  addCard: { minHeight: 60, borderWidth: 1, borderRadius: 15, paddingLeft: 15, paddingRight: 7, flexDirection: 'row', alignItems: 'center', marginTop: 25, marginBottom: 29 },
  input: { flex: 1, fontSize: 13, paddingVertical: 14 },
  addButton: { width: 44, height: 44, borderRadius: 12, alignItems: 'center', justifyContent: 'center' },
  listHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 },
  sectionTitle: { fontSize: 15, fontWeight: '800' },
  count: { fontSize: 9, fontWeight: '800', letterSpacing: 1 },
  taskCard: { minHeight: 70, borderWidth: 1, borderRadius: 15, paddingHorizontal: 14, flexDirection: 'row', alignItems: 'center', marginBottom: 10 },
  checkbox: { width: 21, height: 21, borderWidth: 1.4, borderRadius: 7, alignItems: 'center', justifyContent: 'center' },
  taskContent: { flex: 1, marginLeft: 12, paddingVertical: 13 },
  taskTitle: { fontSize: 12, fontWeight: '700' },
  taskStatus: { fontSize: 8, letterSpacing: 1, fontWeight: '800', marginTop: 5 },
  deleteButton: { width: 34, height: 42, alignItems: 'center', justifyContent: 'center' },
  emptyCard: { borderWidth: 1, borderRadius: 16, padding: 22, alignItems: 'center', marginTop: 8 },
  emptyTitle: { fontSize: 16, fontWeight: '800' },
});
