import { StyleSheet, Text } from 'react-native';
import { ScreenShell } from '../components/ScreenShell';
import { SectionCard } from '../components/SectionCard';
import { HangmanGame } from '../components/HangmanGame';
import { COLORS } from '../constants/design';

export default function JogoScreen() {
  return (
    <ScreenShell>
      <SectionCard title="Jogo da Forca">
        <Text style={styles.paragraph}>
          Clique nas letras ou utilize o campo de entrada para descobrir a
          palavra secreta relacionada à trajetória profissional. Você tem direito
          a seis erros antes que o boneco seja completado. Boa sorte!
        </Text>
        <HangmanGame />
      </SectionCard>
    </ScreenShell>
  );
}

const styles = StyleSheet.create({
  paragraph: {
    fontSize: 16,
    color: COLORS.text,
    lineHeight: 22,
    marginBottom: 12,
  },
});
