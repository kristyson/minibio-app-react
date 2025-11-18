import { StyleSheet, Text, View } from 'react-native';
import { ScreenShell } from '../components/ScreenShell';
import { SectionCard } from '../components/SectionCard';
import { COLORS, SPACING } from '../constants/design';

const TECHNOLOGIES = [
  'Expo 54 com Expo Router para navegação entre telas',
  'React Native 0.81 e componentes funcionais com Hooks',
  'TypeScript para tipagem estática',
  'Expo StatusBar e SafeAreaView para integração nativa',
  'Componentização com ScreenShell e SectionCard para reutilização de layout',
  'Jogo da Forca desenvolvido em React Native com estados e FlatList',
  'Assets em formato WebP para otimizar imagens',
  'Estilização inspirada no portfólio original com cores e sombras customizadas',
];

export default function SobreScreen() {
  return (
    <ScreenShell>
      <SectionCard title="Sobre o App">
        <Text style={styles.paragraph}>
          Esta versão mobile recria a mini bio de Kristyson Alpino com uma
          experiência moderna em React Native. O objetivo foi transportar a
          proposta visual do site original para um app Expo, mantendo o cartão
          centralizado, os blocos de conteúdo e o destaque para o jogo da forca
          como elemento interativo.
        </Text>
        <Text style={styles.paragraph}>
          Cada tela do aplicativo apresenta uma parte da trajetória e dos
          objetivos profissionais, enquanto o jogo foi reescrito para funcionar
          totalmente no ambiente mobile, sem depender da versão web.
        </Text>
      </SectionCard>

      <SectionCard title="Tecnologias e módulos utilizados">
        <View style={styles.list}>
          {TECHNOLOGIES.map((item) => (
            <Text key={item} style={styles.listItem}>
              • {item}
            </Text>
          ))}
        </View>
      </SectionCard>
    </ScreenShell>
  );
}

const styles = StyleSheet.create({
  paragraph: {
    fontSize: 16,
    color: COLORS.text,
    lineHeight: 22,
    marginBottom: SPACING.sm,
  },
  list: {
    marginTop: SPACING.sm,
  },
  listItem: {
    fontSize: 16,
    color: COLORS.text,
    marginBottom: SPACING.xs,
    lineHeight: 22,
  },
});
