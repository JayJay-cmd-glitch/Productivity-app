import { Link, router } from 'expo-router';
import React, { useState } from 'react';
import { Alert, KeyboardAvoidingView, Platform, Pressable, ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';
import { ThemeToggle } from '../src/components/ThemeToggle';
import { useTheme } from '../src/context/ThemeContext';

export default function LoginScreen() {
  const { colors } = useTheme();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);

  const signIn = () => {
    if (!email.trim() || !password.trim()) {
      Alert.alert('Missing details', 'Enter your email address and password to continue.');
      return;
    }
    router.replace('/(tabs)');
  };

  const socialSignIn = (provider: string) => Alert.alert(
    provider + ' sign-in',
    'This option is shown in the preview. Provider authentication will be connected when the backend and OAuth credentials are ready.',
  );

  return (
    <KeyboardAvoidingView style={[styles.flex, { backgroundColor: colors.background }]} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
      <ScrollView contentContainerStyle={styles.container} keyboardShouldPersistTaps="handled">
        <View style={styles.topRow}>
          <View style={[styles.logo, { backgroundColor: colors.primary }]}>
            <Text style={{ color: colors.onPrimary, fontWeight: '900', fontSize: 18 }}>P.</Text>
          </View>
          <ThemeToggle />
        </View>

        <View style={styles.heading}>
          <Text style={[styles.eyebrow, { color: colors.muted }]}>YOUR DAY, WITH INTENTION</Text>
          <Text style={[styles.title, { color: colors.text }]}>Make today{ '\n' }count.</Text>
          <Text style={[styles.subtitle, { color: colors.muted }]}>Sign in and make space for the work that matters.</Text>
        </View>

        <View style={styles.form}>
          <Text style={[styles.label, { color: colors.text }]}>Email address</Text>
          <TextInput
            value={email} onChangeText={setEmail} placeholder="you@example.com"
            placeholderTextColor={colors.muted} keyboardType="email-address"
            autoCapitalize="none" autoComplete="email"
            style={[styles.input, { color: colors.text, borderColor: colors.border, backgroundColor: colors.surface }]}
          />

          <View style={styles.passwordLabel}>
            <Text style={[styles.label, { color: colors.text }]}>Password</Text>
            <Pressable onPress={() => Alert.alert('Forgot password', 'Password recovery will be connected to the authentication service.')}>
              <Text style={[styles.smallAction, { color: colors.text }]}>Forgot password?</Text>
            </Pressable>
          </View>
          <View style={[styles.passwordWrap, { borderColor: colors.border, backgroundColor: colors.surface }]}>
            <TextInput
              value={password} onChangeText={setPassword} placeholder="Enter your password"
              placeholderTextColor={colors.muted} secureTextEntry={!showPassword}
              autoComplete="password" style={[styles.passwordInput, { color: colors.text }]}
            />
            <Pressable onPress={() => setShowPassword((value) => !value)}>
              <Text style={[styles.smallAction, { color: colors.text }]}>{showPassword ? 'Hide' : 'Show'}</Text>
            </Pressable>
          </View>

          <Pressable onPress={signIn} style={[styles.primaryButton, { backgroundColor: colors.primary }]}>
            <Text style={[styles.primaryButtonText, { color: colors.onPrimary }]}>Log in</Text>
          </Pressable>

          <View style={styles.dividerRow}>
            <View style={[styles.divider, { backgroundColor: colors.border }]} />
            <Text style={[styles.orText, { color: colors.muted }]}>OR CONTINUE WITH</Text>
            <View style={[styles.divider, { backgroundColor: colors.border }]} />
          </View>

          <View style={styles.socialRow}>
            <Pressable onPress={() => socialSignIn('Google')} style={[styles.socialButton, { borderColor: colors.border, backgroundColor: colors.surfaceRaised }]}>
              <Text style={[styles.socialText, { color: colors.text }]}>G  Google</Text>
            </Pressable>
            <Pressable onPress={() => socialSignIn('Apple')} style={[styles.socialButton, { borderColor: colors.border, backgroundColor: colors.surfaceRaised }]}>
              <Text style={[styles.socialText, { color: colors.text }]}>●  Apple</Text>
            </Pressable>
          </View>
        </View>

        <View style={styles.footer}>
          <Text style={[styles.footerText, { color: colors.muted }]}>New here? </Text>
          <Link href="/register" style={[styles.footerLink, { color: colors.text }]}>Create an account</Link>
        </View>
        <Text style={[styles.demoNote, { color: colors.muted }]}>Preview build · Authentication is not connected yet</Text>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  flex: { flex: 1 },
  container: { flexGrow: 1, paddingHorizontal: 26, paddingTop: 22, paddingBottom: 28 },
  topRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  logo: { width: 42, height: 42, borderRadius: 13, alignItems: 'center', justifyContent: 'center' },
  heading: { marginTop: 58, marginBottom: 34 },
  eyebrow: { fontSize: 10, letterSpacing: 2.1, fontWeight: '800', marginBottom: 14 },
  title: { fontSize: 48, lineHeight: 53, fontWeight: '800', letterSpacing: -2.1 },
  subtitle: { fontSize: 14, lineHeight: 22, marginTop: 15, maxWidth: 280 },
  form: { gap: 11 },
  label: { fontSize: 12, fontWeight: '700', marginBottom: 1 },
  input: { height: 54, borderWidth: 1, borderRadius: 13, paddingHorizontal: 15, fontSize: 14, marginBottom: 9 },
  passwordLabel: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  passwordWrap: { minHeight: 54, borderWidth: 1, borderRadius: 13, paddingHorizontal: 15, flexDirection: 'row', alignItems: 'center', marginBottom: 10 },
  passwordInput: { flex: 1, fontSize: 14, paddingVertical: 14 },
  smallAction: { fontSize: 11, fontWeight: '700' },
  primaryButton: { height: 54, borderRadius: 13, alignItems: 'center', justifyContent: 'center', marginTop: 5 },
  primaryButtonText: { fontSize: 14, fontWeight: '800' },
  dividerRow: { flexDirection: 'row', alignItems: 'center', gap: 10, marginVertical: 14 },
  divider: { height: 1, flex: 1 },
  orText: { fontSize: 9, letterSpacing: 1.2, fontWeight: '700' },
  socialRow: { flexDirection: 'row', gap: 10 },
  socialButton: { flex: 1, height: 50, borderRadius: 13, borderWidth: 1, alignItems: 'center', justifyContent: 'center' },
  socialText: { fontSize: 12, fontWeight: '700' },
  footer: { flexDirection: 'row', justifyContent: 'center', marginTop: 30 },
  footerText: { fontSize: 12 },
  footerLink: { fontSize: 12, fontWeight: '800' },
  demoNote: { textAlign: 'center', fontSize: 10, marginTop: 22 },
});
