import { useCallback, useEffect, useMemo, useState } from 'react';
import {
  StyleSheet,
  Text,
  TextInput,
  View,
  TouchableOpacity,
  FlatList,
} from 'react-native';
import { COLORS, RADIUS, SPACING } from '../constants/design';

const HANGMAN_WORDS = [
  'SENAI',
  'UNICAP',
  'PYTHON',
  'KOTLIN',
  'REACT',
  'JAVASCRIPT',
  'FRONTEND',
  'DESENVOLVEDOR',
  'ALGORITMO',
  'ESTAGIO',
  'APRENDIZADO',
  'DOCUMENTACAO',
  'EQUIPE',
  'TECNOLOGIA',
  'SUPORTE',
  'PROTOTIPO',
  'PROJETO',
  'MOBILE',
  'WEB',
  'API',
  'BANCO',
  'DADOS',
  'INTEGRACAO',
  'APLICATIVO',
  'USABILIDADE',
  'COTIDIANO',
  'LOGICA',
  'COMUNICACAO',
  'RESPONSABILIDADE',
  'ORGANIZACAO',
  'INFORMATICA',
  'RELATORIO',
  'SERVICOS',
  'AUTONOMIA',
  'CRONOGRAMA',
  'PLANEJAMENTO',
];

const ALPHABET = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'.split('');
const MAX_WRONG_GUESSES = 6;

export function HangmanGame() {
  const [currentWord, setCurrentWord] = useState('');
  const [guessedLetters, setGuessedLetters] = useState<Set<string>>(new Set());
  const [wrongGuesses, setWrongGuesses] = useState(0);
  const [gameState, setGameState] = useState<'playing' | 'won' | 'lost'>('playing');
  const [inputLetter, setInputLetter] = useState('');

  const initializeGame = useCallback(() => {
    const randomWord =
      HANGMAN_WORDS[Math.floor(Math.random() * HANGMAN_WORDS.length)];
    setCurrentWord(randomWord);
    setGuessedLetters(new Set());
    setWrongGuesses(0);
    setGameState('playing');
    setInputLetter('');
  }, []);

  useEffect(() => {
    initializeGame();
  }, [initializeGame]);

  const displayWord = useMemo(() => {
    return currentWord
      .split('')
      .map((letter) => (guessedLetters.has(letter) ? letter : '_'))
      .join(' ');
  }, [currentWord, guessedLetters]);

  const handleGuess = useCallback(
    (letter: string) => {
      if (!letter) return;
      const normalized = letter.toUpperCase();
      if (gameState !== 'playing' || !/^[A-Z]$/.test(normalized)) {
        return;
      }
      if (guessedLetters.has(normalized)) {
        return;
      }

      const updated = new Set(guessedLetters);
      updated.add(normalized);
      setGuessedLetters(updated);

      if (!currentWord.includes(normalized)) {
        const nextWrong = wrongGuesses + 1;
        setWrongGuesses(nextWrong);
        if (nextWrong >= MAX_WRONG_GUESSES) {
          setGameState('lost');
        }
      } else {
        const isComplete = currentWord
          .split('')
          .every((character) => updated.has(character));
        if (isComplete) {
          setGameState('won');
        }
      }
    },
    [currentWord, gameState, guessedLetters, wrongGuesses],
  );

  const renderHangman = useMemo(() => {
    const head = wrongGuesses > 0 ? 'O' : ' ';
    const body = wrongGuesses > 1 ? '|' : ' ';
    const leftArm = wrongGuesses > 2 ? '/' : ' ';
    const rightArm = wrongGuesses > 3 ? '\\' : ' ';
    const leftLeg = wrongGuesses > 4 ? '/' : ' ';
    const rightLeg = wrongGuesses > 5 ? '\\' : ' ';

    return [
      '  +---+',
      '  |   |',
      `  ${head}   |`,
      ` ${leftArm}${body}${rightArm}  |`,
      ` ${leftLeg} ${rightLeg}  |`,
      '      |',
      '=======',
    ].join('\n');
  }, [wrongGuesses]);

  const remainingGuesses = MAX_WRONG_GUESSES - wrongGuesses;

  const onSubmitLetter = useCallback(() => {
    if (inputLetter.trim().length === 1) {
      handleGuess(inputLetter.trim());
      setInputLetter('');
    }
  }, [handleGuess, inputLetter]);

  return (
    <View style={styles.container}>
      <Text style={[styles.heading, styles.sectionSpacing]}>Jogo da Forca</Text>

      <View style={[styles.hangmanBox, styles.sectionSpacing]}>
        <Text style={styles.hangmanArt}>{renderHangman}</Text>
        <Text style={styles.status}>Tentativas restantes: {remainingGuesses}</Text>
      </View>

      <Text style={[styles.word, styles.sectionSpacing]}>{displayWord}</Text>

      {gameState === 'playing' && (
        <View>
          <View style={styles.sectionSpacing}>
            <Text style={styles.label}>Digite uma letra:</Text>
            <View style={styles.inputRow}>
              <TextInput
                value={inputLetter}
                onChangeText={(text) => setInputLetter(text.toUpperCase())}
                onSubmitEditing={onSubmitLetter}
                maxLength={1}
                autoCapitalize="characters"
                keyboardType="default"
                style={styles.input}
                placeholder="A"
                placeholderTextColor={COLORS.mutedBorder}
              />
              <TouchableOpacity
                style={[styles.button, styles.primaryButton, styles.tryButton]}
                onPress={onSubmitLetter}
              >
                <Text style={styles.primaryButtonText}>Tentar</Text>
              </TouchableOpacity>
            </View>
          </View>

          <View style={styles.sectionSpacing}>
            <Text style={styles.label}>Teclado virtual:</Text>
            <FlatList
              data={ALPHABET}
              keyExtractor={(item) => item}
              numColumns={7}
              scrollEnabled={false}
              columnWrapperStyle={styles.keyboardRow}
              renderItem={({ item }) => {
                const already = guessedLetters.has(item);
                const correct = currentWord.includes(item);
                return (
                  <TouchableOpacity
                    style={[
                      styles.key,
                      already && (correct ? styles.keyCorrect : styles.keyWrong),
                    ]}
                    onPress={() => handleGuess(item)}
                    disabled={already}
                  >
                    <Text style={styles.keyText}>{item}</Text>
                  </TouchableOpacity>
                );
              }}
            />
          </View>

          <View style={styles.sectionSpacing}>
            <Text style={styles.label}>Letras tentadas:</Text>
            <View style={styles.chipsContainer}>
              {Array.from(guessedLetters).map((letter) => {
                const correct = currentWord.includes(letter);
                return (
                  <View
                    key={letter}
                    style={[
                      styles.chip,
                      correct ? styles.chipCorrect : styles.chipWrong,
                    ]}
                  >
                    <Text style={styles.chipText}>{letter}</Text>
                  </View>
                );
              })}
            </View>
          </View>

          <TouchableOpacity
            style={[styles.button, styles.sectionSpacing]}
            onPress={initializeGame}
          >
            <Text style={styles.buttonText}>Reiniciar jogo</Text>
          </TouchableOpacity>
        </View>
      )}

      {gameState === 'won' && (
        <View style={[styles.feedback, styles.feedbackSuccess]}>
          <Text style={styles.feedbackText}>
            Parabéns! Você descobriu a palavra {currentWord}.
          </Text>
          <TouchableOpacity style={styles.button} onPress={initializeGame}>
            <Text style={styles.buttonText}>Jogar novamente</Text>
          </TouchableOpacity>
        </View>
      )}

      {gameState === 'lost' && (
        <View style={[styles.feedback, styles.feedbackDanger]}>
          <Text style={styles.feedbackText}>
            Suas tentativas acabaram. A palavra era {currentWord}.
          </Text>
          <TouchableOpacity style={styles.button} onPress={initializeGame}>
            <Text style={styles.buttonText}>Tentar outra</Text>
          </TouchableOpacity>
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    width: '100%',
  },
  sectionSpacing: {
    marginBottom: SPACING.lg,
  },
  heading: {
    fontSize: 24,
    fontWeight: '700',
    color: COLORS.heading,
    textAlign: 'center',
  },
  hangmanBox: {
    borderWidth: 1,
    borderStyle: 'dashed',
    borderColor: COLORS.border,
    borderRadius: RADIUS.md,
    padding: SPACING.md,
    alignItems: 'center',
    backgroundColor: COLORS.cardBg,
  },
  hangmanArt: {
    fontFamily: 'Courier',
    fontSize: 16,
    lineHeight: 18,
    textAlign: 'center',
    color: COLORS.heading,
  },
  status: {
    marginTop: SPACING.xs,
    color: COLORS.text,
  },
  word: {
    fontSize: 22,
    letterSpacing: 6,
    textAlign: 'center',
    fontWeight: '700',
    color: COLORS.heading,
  },
  label: {
    color: COLORS.text,
    marginBottom: SPACING.xs,
  },
  inputRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  input: {
    flex: 1,
    height: 44,
    borderRadius: RADIUS.sm,
    borderWidth: 1,
    borderColor: COLORS.mutedBorder,
    paddingHorizontal: SPACING.md,
    fontSize: 16,
    color: COLORS.heading,
    backgroundColor: '#fff',
  },
  button: {
    borderRadius: RADIUS.sm,
    borderWidth: 1,
    borderColor: COLORS.mutedBorder,
    paddingVertical: 10,
    paddingHorizontal: 16,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: COLORS.cardBg,
  },
  tryButton: {
    marginLeft: SPACING.sm,
  },
  buttonText: {
    fontWeight: '600',
    color: COLORS.text,
  },
  primaryButton: {
    backgroundColor: COLORS.primary,
    borderColor: COLORS.primary,
  },
  primaryButtonText: {
    color: '#fff',
    fontWeight: '600',
  },
  keyboardRow: {
    justifyContent: 'space-between',
    marginBottom: SPACING.sm,
  },
  key: {
    flex: 1,
    marginHorizontal: 4,
    marginVertical: 4,
    height: 40,
    borderRadius: RADIUS.sm,
    borderWidth: 1,
    borderColor: COLORS.mutedBorder,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#f0f2fb',
  },
  keyCorrect: {
    backgroundColor: '#e8f9eb',
    borderColor: '#b7e4be',
  },
  keyWrong: {
    backgroundColor: '#fde8e8',
    borderColor: '#f3b7b7',
  },
  keyText: {
    fontWeight: '700',
    color: COLORS.heading,
  },
  chipsContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
  },
  chip: {
    borderWidth: 1,
    borderRadius: 999,
    paddingHorizontal: SPACING.md,
    paddingVertical: 6,
    backgroundColor: COLORS.cardBg,
    marginRight: SPACING.xs,
    marginBottom: SPACING.xs,
  },
  chipCorrect: {
    borderColor: '#b7e4be',
    backgroundColor: '#e8f9eb',
  },
  chipWrong: {
    borderColor: '#f3b7b7',
    backgroundColor: '#fde8e8',
  },
  chipText: {
    fontWeight: '600',
    color: COLORS.heading,
  },
  feedback: {
    borderRadius: RADIUS.md,
    padding: SPACING.lg,
    alignItems: 'center',
    marginBottom: SPACING.lg,
  },
  feedbackSuccess: {
    backgroundColor: '#e8f9eb',
  },
  feedbackDanger: {
    backgroundColor: '#fde8e8',
  },
  feedbackText: {
    color: COLORS.heading,
    fontWeight: '700',
    textAlign: 'center',
  },
});
