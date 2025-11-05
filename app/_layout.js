import { Stack } from 'expo-router';
import { ConsultasProvider } from './ConsultasContext';

export default function Layout() {
  return (
    <ConsultasProvider>
      <Stack
        screenOptions={{
          headerShown: false,
          animation: 'slide_from_right',
          contentStyle: { backgroundColor: '#fff' },
        }}
      >
        <Stack.Screen name="index" />
        <Stack.Screen name="agendamento" />
        <Stack.Screen name="consultas" />
        <Stack.Screen name="sobre" />
      </Stack>
    </ConsultasProvider>
  );
}