import { StyleSheet, Text, View } from 'react-native';
import { ScreenShell } from '../components/ScreenShell';
import { SectionCard } from '../components/SectionCard';
import { COLORS, SPACING } from '../constants/design';

export default function ExperienciaAcademicaScreen() {
  return (
    <ScreenShell>
      <SectionCard title="Formação Acadêmica">
        <View style={styles.list}>
          <View style={styles.item}>
            <Text style={styles.title}>Universidade Católica de Pernambuco (UNICAP)</Text>
            <Text style={styles.subtitle}>Bacharelado em Ciência da Computação — 5º período</Text>
            <Text style={styles.paragraph}>
              Disciplinas focadas em algoritmos, estruturas de dados, engenharia de
              software e desenvolvimento de sistemas. Participação ativa em
              projetos acadêmicos que integram teoria e prática.
            </Text>
          </View>

          <View style={styles.item}>
            <Text style={styles.title}>SENAI Areias</Text>
            <Text style={styles.subtitle}>Técnico em Informática — 2022</Text>
            <Text style={styles.paragraph}>
              Formação técnica com foco em redes, suporte, desenvolvimento de
              aplicações e manutenção de computadores. Base essencial para atuar
              em ambientes corporativos de tecnologia.
            </Text>
          </View>

          <View style={styles.item}>
            <Text style={styles.title}>CPM Colégio da Polícia Militar de Pernambuco</Text>
            <Text style={styles.subtitle}>Ensino Médio — 2020</Text>
            <Text style={styles.paragraph}>
              Desenvolvimento de habilidades socioemocionais, disciplina e
              projetos extracurriculares que fortaleceram a organização e o
              trabalho em equipe.
            </Text>
          </View>
        </View>
      </SectionCard>
    </ScreenShell>
  );
}

const styles = StyleSheet.create({
  list: {
    marginBottom: SPACING.lg,
  },
  item: {
    marginBottom: SPACING.lg,
  },
  title: {
    fontSize: 18,
    fontWeight: '700',
    color: COLORS.heading,
  },
  subtitle: {
    fontSize: 16,
    color: COLORS.heading,
    marginTop: 2,
  },
  paragraph: {
    fontSize: 16,
    color: COLORS.text,
    lineHeight: 22,
    marginTop: SPACING.xs,
  },
});
