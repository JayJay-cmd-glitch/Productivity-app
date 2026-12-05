import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import React from 'react';
import { ThemeProvider, useTheme } from '../src/context/ThemeContext';
import { TasksProvider } from '../src/context/TasksContext';

function AppShell() {
  const { mode, colors } = useTheme();
  return <>
    <StatusBar style={mode === 'dark' ? 'light' : 'dark'} />
    <Stack screenOptions={{ headerShown: false, contentStyle: { backgroundColor: colors.background }, animation: 'fade' }} />
  </>;
}

export default function RootLayout() {
  return <ThemeProvider><TasksProvider><AppShell /></TasksProvider></ThemeProvider>;
}
