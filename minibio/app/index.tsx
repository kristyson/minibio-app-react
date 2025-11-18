import { Image, StyleSheet, Text, View, TouchableOpacity } from 'react-native';
import { Link } from 'expo-router';
import { ScreenShell } from '../components/ScreenShell';
import { SectionCard } from '../components/SectionCard';
import { COLORS, RADIUS, SPACING } from '../constants/design';

const LINKS = [
  { label: 'Sobre', href: '/sobre' },
  { label: 'Experiência Acadêmica', href: '/experiencia-academica' },
  { label: 'Experiência Profissional', href: '/experiencia-profissional' },
  { label: 'Projetos', href: '/projetos' },
  { label: 'Jogo', href: '/jogo', variant: 'primary' as const },
];

export default function HomeScreen() {
  return (
    <ScreenShell>
      <View style={styles.header}>
        <View style={styles.avatarWrapper}>
          <Image
            source={require('../assets/images/img.webp')}
            style={styles.avatar}
          />
        </View>
        <Text style={styles.title}>Kristyson Silva</Text>
        <Text style={styles.caption}>
          Recife, Pernambuco • Estudante de Ciência da Computação na UNICAP
        </Text>
      </View>

      <View style={styles.linksContainer}>
        {LINKS.map((link) => (
          <Link key={link.href} href={link.href} asChild>
            <TouchableOpacity
              style={[
                styles.linkButton,
                link.variant === 'primary' && styles.primaryButton,
              ]}
            >
              <Text
                style={[
                  styles.linkButtonText,
                  link.variant === 'primary' && styles.primaryButtonText,
                ]}
              >
                {link.label}
              </Text>
            </TouchableOpacity>
          </Link>
        ))}
      </View>

      <SectionCard title="Perfil">
        <Text style={styles.paragraph}>
          Formado em Técnico em Informática pelo SENAI Areias, com experiência
          em redes, suporte e desenvolvimento mobile com Kotlin. Hoje curso
          Ciência da Computação na UNICAP e reforço a base em algoritmos,
          estruturas de dados e desenvolvimento de sistemas.
        </Text>
      </SectionCard>

      <SectionCard title="Objetivo">
        <Text style={styles.paragraph}>
          Atuar em projetos de tecnologia e inovação, contribuindo com soluções
          digitais, desenvolvimento de software e estratégias de transformação
          digital. Busco desafios que me permitam aplicar meu conhecimento em
          tecnologia, aprender com profissionais experientes e gerar valor real
          para os clientes.
        </Text>
      </SectionCard>

      <SectionCard title="Experiência">
        <Text style={styles.paragraph}>
          <Text style={styles.strong}>Instrutor de Educação - SENAI PE</Text>{' '}
          (abr/2024 – atual): Responsável por capacitar alunos para a WorldSkills
          na área de desenvolvimento mobile (Android).
        </Text>
        <Text style={styles.paragraph}>
          <Text style={styles.strong}>Competidor da WorldSkills - SENAI PE</Text>{' '}
          (2022 – 2023): Desenvolvimento de aplicativos móveis em Kotlin,
          documentação e integração com APIs.
        </Text>
        <Text style={styles.paragraph}>
          <Text style={styles.strong}>Estagiário em Informática - Nassau Tecnológia</Text>{' '}
          (2022 – 2023): Suporte operacional em Windows e Linux (remoto e
          presencial), montagem/manutenção de hardware e gerenciamento de redes.
        </Text>
      </SectionCard>

      <SectionCard title="Formação">
        <View style={styles.list}>
          <Text style={styles.listItem}>UNICAP – Ciência da Computação (5º período)</Text>
          <Text style={styles.listItem}>SENAI – Técnico em Informática (2022)</Text>
          <Text style={styles.listItem}>CPM Colégio da Polícia Militar – Ensino Médio (2020)</Text>
        </View>
      </SectionCard>

      <SectionCard title="Contato">
        <View style={styles.list}>
          <Text style={styles.listItem}>
            Telefone: <Text style={styles.linkText}>(55) 81 99450-4501</Text>
          </Text>
          <Text style={styles.listItem}>
            Email: <Text style={styles.linkText}>kristyson.business@gmail.com</Text>
          </Text>
          <Text style={styles.listItem}>
            LinkedIn:{' '}
            <Text style={styles.linkText}>linkedin.com/in/kristyson-alpino/</Text>
          </Text>
        </View>
      </SectionCard>
    </ScreenShell>
  );
}

const styles = StyleSheet.create({
  header: {
    alignItems: 'center',
    marginBottom: SPACING.xl,
  },
  avatarWrapper: {
    borderRadius: 80,
    padding: 4,
    backgroundColor: COLORS.soft,
    marginBottom: SPACING.md,
    borderWidth: 2,
    borderColor: '#f0f2fb',
  },
  avatar: {
    width: 160,
    height: 160,
    borderRadius: 80,
  },
  title: {
    fontSize: 28,
    fontWeight: '700',
    color: COLORS.heading,
  },
  caption: {
    marginTop: SPACING.xs,
    color: COLORS.text,
    textAlign: 'center',
  },
  linksContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'center',
    marginBottom: SPACING.xl,
  },
  linkButton: {
    borderRadius: RADIUS.md,
    borderWidth: 1,
    borderColor: COLORS.mutedBorder,
    paddingVertical: 10,
    paddingHorizontal: 18,
    backgroundColor: COLORS.cardBg,
    margin: 6,
  },
  linkButtonText: {
    color: COLORS.text,
    fontWeight: '600',
  },
  primaryButton: {
    backgroundColor: COLORS.primary,
    borderColor: COLORS.primary,
  },
  primaryButtonText: {
    color: '#fff',
  },
  paragraph: {
    fontSize: 16,
    color: COLORS.text,
    lineHeight: 22,
    marginBottom: SPACING.sm,
  },
  strong: {
    fontWeight: '700',
    color: COLORS.heading,
  },
  listItem: {
    fontSize: 16,
    color: COLORS.text,
    marginBottom: SPACING.xs,
  },
  linkText: {
    color: COLORS.heading,
    fontWeight: '600',
  },
});
