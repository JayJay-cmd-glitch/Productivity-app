import { Link, router } from 'expo-router';
import React, { useState } from 'react';
import { Alert, KeyboardAvoidingView, Platform, Pressable, ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';
import { ThemeToggle } from '../src/components/ThemeToggle';
import { useTheme } from '../src/context/ThemeContext';

export default function RegisterScreen() {
  const { colors } = useTheme();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const createAccount = () => {
    if (!name.trim() || !email.trim() || !password.trim()) {
      Alert.alert('Missing details', 'Complete all fields to continue.');
      return;
    }
    if (password.length < 6) {
      Alert.alert('Password too short', 'Use at least 6 characters for this preview.');
      return;
    }
    router.replace('/(tabs)');
  };

  return (
    <KeyboardAvoidingView style={[styles.flex, { backgroundColor: colors.background }]} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
      <ScrollView contentContainerStyle={styles.container} keyboardShouldPersistTaps="handled">
        <View style={styles.topRow}>
          <View style={[styles.logo, { backgroundColor: colors.primary }]}>
            <Text style={{ color: colors.onPrimary, fontWeight: '900', fontSize: 18 }}>P.</Text>
          </View>
          <ThemeToggle />
        </View>

        <Text style={[styles.eyebrow, { color: colors.muted }]}>START WITH A CLEAR PLAN</Text>
        <Text style={[styles.title, { color: colors.text }]}>Create your{ '\n' }account.</Text>
        <Text style={[styles.subtitle, { color: colors.muted }]}>A little structure can change your whole day.</Text>

        <View style={styles.form}>
          <Text style={[styles.label, { color: colors.text }]}>Full name</Text>
          <TextInput value={name} onChangeText={setName} placeholder="Your name" placeholderTextColor={colors.muted} style={[styles.input, { color: colors.text, backgroundColor: colors.surface, borderColor: colors.border }]} />
          <Text style={[styles.label, { color: colors.text }]}>Email address</Text>
          <TextInput value={email} onChangeText={setEmail} placeholder="you@example.com" placeholderTextColor={colors.muted} autoCapitalize="none" keyboardType="email-address" style={[styles.input, { color: colors.text, backgroundColor: colors.surface, borderColor: colors.border }]} />
          <Text style={[styles.label, { color: colors.text }]}>Password</Text>
          <TextInput value={password} onChangeText={setPassword} placeholder="At least 6 characters" placeholderTextColor={colors.muted} secureTextEntry style={[styles.input, { color: colors.text, backgroundColor: colors.surface, borderColor: colors.border }]} />
          <Pressable onPress={createAccount} style={[styles.primaryButton, { backgroundColor: colors.primary }]}>
            <Text style={{ color: colors.onPrimary, fontWeight: '800', fontSize: 14 }}>Create account</Text>
          </Pressable>
        </View>

        <View style={styles.footer}>
          <Text style={{ color: colors.muted, fontSize: 12 }}>Already have an account? </Text>
          <Link href="/login" style={{ color: colors.text, fontSize: 12, fontWeight: '800' }}>Log in</Link>
        </View>
        <Text style={[styles.demoNote, { color: colors.muted }]}>Preview build · Account creation is local only</Text>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  flex: { flex: 1 },
  container: { flexGrow: 1, paddingHorizontal: 26, paddingTop: 22, paddingBottom: 30 },
  topRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginBottom: 54 },
  logo: { width: 42, height: 42, borderRadius: 13, alignItems: 'center', justifyContent: 'center' },
  eyebrow: { fontSize: 10, letterSpacing: 2, fontWeight: '800', marginBottom: 14 },
  title: { fontSize: 43, lineHeight: 48, fontWeight: '800', letterSpacing: -1.8 },
  subtitle: { fontSize: 14, lineHeight: 22, marginTop: 13, marginBottom: 34 },
  form: { gap: 10 },
  label: { fontSize: 12, fontWeight: '700' },
  input: { height: 54, borderWidth: 1, borderRadius: 13, paddingHorizontal: 15, fontSize: 14, marginBottom: 8 },
  primaryButton: { height: 54, borderRadius: 13, alignItems: 'center', justifyContent: 'center', marginTop: 8 },
  footer: { flexDirection: 'row', justifyContent: 'center', marginTop: 30 },
  demoNote: { textAlign: 'center', fontSize: 10, marginTop: 22 },
});
