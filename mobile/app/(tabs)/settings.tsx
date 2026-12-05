import { router } from 'expo-router';
import React from 'react';
import { Alert, Pressable, StyleSheet, Text, View } from 'react-native';
import { ThemeToggle } from '../../src/components/ThemeToggle';
import { useTheme } from '../../src/context/ThemeContext';

export default function SettingsScreen() {
  const { colors, mode } = useTheme();
  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <Text style={[styles.kicker, { color: colors.muted }]}>MAKE IT YOURS</Text>
      <Text style={[styles.heading, { color: colors.text }]}>Settings.</Text>

      <View style={[styles.row, { borderColor: colors.border, backgroundColor: colors.surface }]}>
        <View style={styles.copy}>
          <Text style={[styles.rowTitle, { color: colors.text }]}>Appearance</Text>
          <Text style={[styles.rowDescription, { color: colors.muted }]}>Currently using {mode} mode</Text>
        </View>
        <ThemeToggle />
      </View>

      <View style={[styles.info, { backgroundColor: colors.surface, borderColor: colors.border }]}>
        <Text style={[styles.rowTitle, { color: colors.text }]}>Your workspace</Text>
        <Text style={[styles.rowDescription, { color: colors.muted }]}>Your theme and task list are saved on this device for this preview.</Text>
      </View>

      <Pressable
        onPress={() => Alert.alert('Sign out', 'This preview uses local navigation only.', [
          { text: 'Stay here', style: 'cancel' },
          { text: 'Go to login', onPress: () => router.replace('/login') },
        ])}
        style={[styles.signOut, { borderColor: colors.border }]}
      >
        <Text style={[styles.signOutText, { color: colors.text }]}>Sign out</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, paddingHorizontal: 22, paddingTop: 28 },
  kicker: { fontSize: 9, letterSpacing: 1.7, fontWeight: '800', marginBottom: 8 },
  heading: { fontSize: 35, fontWeight: '800', letterSpacing: -1.2, marginBottom: 25 },
  row: { borderWidth: 1, borderRadius: 16, padding: 14, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  copy: { flex: 1, paddingRight: 10 },
  rowTitle: { fontSize: 13, fontWeight: '800' },
  rowDescription: { fontSize: 11, lineHeight: 17, marginTop: 5 },
  info: { borderWidth: 1, borderRadius: 16, padding: 16, marginTop: 13 },
  signOut: { borderWidth: 1, borderRadius: 13, height: 50, alignItems: 'center', justifyContent: 'center', marginTop: 24 },
  signOutText: { fontSize: 12, fontWeight: '800' },
});
