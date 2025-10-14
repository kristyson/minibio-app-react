import { StyleSheet, Text, View } from 'react-native';
import { ScreenShell } from '../components/ScreenShell';
import { SectionCard } from '../components/SectionCard';
import { COLORS, SPACING } from '../constants/design';

const EXPERIENCES = [
  {
    role: 'Instrutor de Educação — SENAI Pernambuco',
    period: 'abril de 2024 • atual',
    description:
      'Responsável por formar equipes para a WorldSkills na ocupação de Desenvolvimento de Aplicativos Mobile, conduzindo trilhas de Kotlin, arquitetura de projetos e boas práticas de UX.',
    highlights: [
      'Planejamento de cronogramas de treino e avaliação de desempenho',
      'Mentoria técnica em integração com APIs REST e uso de Android Jetpack',
      'Acompanhamento das soft skills necessárias para competições internacionais',
    ],
  },
  {
    role: 'Competidor WorldSkills — SENAI Pernambuco',
    period: '2022 • 2023',
    description:
      'Seleção estadual com foco em desenvolvimento mobile. Responsável por prototipar, desenvolver e publicar aplicativos completos utilizando Kotlin.',
    highlights: [
      'Criação de soluções do zero em ciclos curtos, com documentação completa',
      'Integração com serviços externos, autenticação e armazenamento offline',
      'Apresentação técnica dos projetos para bancas avaliadoras',
    ],
  },
  {
    role: 'Estagiário de Informática — Nassau Tecnologia',
    period: '2022 • 2023',
    description:
      'Atuação em suporte técnico remoto e presencial, manutenção de hardware e administração básica de redes Windows e Linux.',
    highlights: [
      'Monitoramento de infraestrutura e atendimento a chamados',
      'Implantação de melhorias em processos internos com documentação clara',
      'Colaboração direta com a equipe para garantir continuidade dos serviços',
    ],
  },
];

export default function ExperienciaProfissionalScreen() {
  return (
    <ScreenShell>
      {EXPERIENCES.map((experience) => (
        <SectionCard key={experience.role} title={experience.role}>
          <Text style={styles.period}>{experience.period}</Text>
          <Text style={styles.paragraph}>{experience.description}</Text>

          <View style={styles.list}>
            {experience.highlights.map((highlight) => (
              <Text key={highlight} style={styles.listItem}>
                • {highlight}
              </Text>
            ))}
          </View>
        </SectionCard>
      ))}
    </ScreenShell>
  );
}

const styles = StyleSheet.create({
  period: {
    fontSize: 14,
    color: COLORS.heading,
    marginBottom: SPACING.xs,
    fontWeight: '600',
  },
  paragraph: {
    fontSize: 16,
    color: COLORS.text,
    lineHeight: 22,
    marginBottom: SPACING.sm,
  },
  list: {
    marginTop: SPACING.xs,
  },
  listItem: {
    fontSize: 16,
    color: COLORS.text,
    lineHeight: 22,
    marginBottom: SPACING.xs,
  },
});
