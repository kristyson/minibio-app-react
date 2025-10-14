import { Stack } from 'expo-router';
import { COLORS } from '../constants/design';

export default function RootLayout() {
  return (
    <Stack
      screenOptions={{
        headerStyle: { backgroundColor: COLORS.appBg },
        headerTintColor: '#ffffff',
        headerTitleStyle: { fontWeight: '600' },
        headerShadowVisible: false,
        contentStyle: { backgroundColor: COLORS.appBg },
      }}
    >
      <Stack.Screen name="index" options={{ title: 'Mini Bio' }} />
      <Stack.Screen name="sobre" options={{ title: 'Sobre' }} />
      <Stack.Screen
        name="experiencia-academica"
        options={{ title: 'Experiência Acadêmica' }}
      />
      <Stack.Screen
        name="experiencia-profissional"
        options={{ title: 'Experiência Profissional' }}
      />
      <Stack.Screen name="projetos" options={{ title: 'Projetos' }} />
      <Stack.Screen name="jogo" options={{ title: 'Jogo da Forca' }} />
    </Stack>
  );
}
