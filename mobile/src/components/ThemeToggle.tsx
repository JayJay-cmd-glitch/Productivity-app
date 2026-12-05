import React from 'react';
import { Pressable, StyleSheet, Text } from 'react-native';
import { useTheme } from '../context/ThemeContext';

export function ThemeToggle() {
  const { mode, colors, toggleTheme } = useTheme();
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={mode === 'light' ? 'Switch to dark mode' : 'Switch to light mode'}
      onPress={toggleTheme}
      style={[styles.button, { borderColor: colors.border, backgroundColor: colors.surface }]}
    >
      <Text style={[styles.label, { color: colors.text }]}>{mode === 'light' ? '☾  Dark' : '☀  Light'}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  button: { minHeight: 40, paddingHorizontal: 13, borderWidth: 1, borderRadius: 22, alignItems: 'center', justifyContent: 'center' },
  label: { fontSize: 12, fontWeight: '700' },
});
