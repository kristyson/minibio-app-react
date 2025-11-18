import { StyleSheet, Text, View } from 'react-native';
import { ScreenShell } from '../components/ScreenShell';
import { SectionCard } from '../components/SectionCard';
import { COLORS, SPACING } from '../constants/design';

const PROJECTS = [
  {
    name: 'Mini Bio App',
    description:
      'Aplicativo desenvolvido em Expo Router que traduz o site original de mini biografia para uma experiência nativa. Inclui navegação entre telas temáticas, layout inspirado no portfólio e jogo da forca totalmente refeito para dispositivos móveis.',
    stack: ['Expo', 'React Native', 'TypeScript', 'Expo Router'],
  },
  {
    name: 'Aplicativos WorldSkills',
    description:
      'Soluções criadas durante os treinamentos da WorldSkills, com foco em desafios de mobilidade urbana, e-commerce e produtividade. Envolvem integrações com APIs, persistência local e utilização de componentes nativos.',
    stack: ['Kotlin', 'Android Jetpack', 'Firebase', 'REST APIs'],
  },
  {
    name: 'Painel de Suporte Interno',
    description:
      'Ferramenta utilizada no estágio para organizar chamados, registrar inventário e padronizar respostas para a equipe de suporte técnico.',
    stack: ['HTML', 'CSS', 'JavaScript', 'Planilhas Google'],
  },
];

export default function ProjetosScreen() {
  return (
    <ScreenShell>
      {PROJECTS.map((project) => (
        <SectionCard key={project.name} title={project.name}>
          <Text style={styles.paragraph}>{project.description}</Text>
          <View style={styles.chipsRow}>
            {project.stack.map((tech) => (
              <View key={tech} style={styles.chip}>
                <Text style={styles.chipText}>{tech}</Text>
              </View>
            ))}
          </View>
        </SectionCard>
      ))}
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
  chipsRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginTop: SPACING.xs,
  },
  chip: {
    borderRadius: 999,
    borderWidth: 1,
    borderColor: COLORS.border,
    paddingHorizontal: SPACING.md,
    paddingVertical: 6,
    backgroundColor: COLORS.soft,
    marginRight: 8,
    marginBottom: 8,
  },
  chipText: {
    fontSize: 14,
    color: COLORS.heading,
    fontWeight: '600',
  },
});
