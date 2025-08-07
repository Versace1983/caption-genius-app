import React, { useState } from 'react';
import { StyleSheet, Text, View, TextInput, Button, SafeAreaView, ActivityIndicator, Picker } from 'react-native';

export default function App() {
  const [prompt, setPrompt] = useState("");
  const [platform, setPlatform] = useState("Instagram");
  const [tone, setTone] = useState("Amichevole");
  const [caption, setCaption] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  // La logica del tuo handleSubmit è quasi identica a quella web.
  async function handleSubmit() {
    setIsLoading(true);
    setCaption("");

    try {
        // IMPORTANTE: Sostituisci "http://il-tuo-dominio.com" con l'URL della tua API.
        const response = await fetch('https://github.com/Versace1983/caption-genius-app/blob/main/api/generate-caption', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({ prompt, platform, tone }),
        });

        const data = await response.json();
        if (response.status === 200) {
            setCaption(data.caption);
        } else {
            setCaption(data.error || 'Si è verificato un errore');
        }
    } catch (error) {
        setCaption('Errore di rete, riprova più tardi.');
    } finally {
        setIsLoading(false);
    }
  }

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.main}>
        <Text style={styles.title}>Genera Didascalie</Text>
        <Text style={styles.description}>
          Inserisci una descrizione di un'immagine e lascia che Gemini generi didascalie creative per te.
        </Text>
        
        <TextInput
          style={styles.textInput}
          onChangeText={setPrompt}
          value={prompt}
          placeholder="Descrivi l'immagine (es. 'Un gattino che dorme su un cuscino')"
          multiline={true}
          placeholderTextColor="#94a3b8"
        />

        <View style={styles.pickerContainer}>
            <Picker
                selectedValue={platform}
                style={styles.picker}
                onValueChange={(itemValue) => setPlatform(itemValue)}
                itemStyle={styles.pickerItem}
            >
                <Picker.Item label="Instagram" value="Instagram" />
                <Picker.Item label="TikTok" value="TikTok" />
                <Picker.Item label="LinkedIn" value="LinkedIn" />
                <Picker.Item label="Facebook" value="Facebook" />
                <Picker.Item label="Twitter" value="Twitter" />
            </Picker>
            <Picker
                selectedValue={tone}
                style={styles.picker}
                onValueChange={(itemValue) => setTone(itemValue)}
                itemStyle={styles.pickerItem}
            >
                <Picker.Item label="Amichevole" value="Amichevole" />
                <Picker.Item label="Professionale" value="Professionale" />
                <Picker.Item label="Ironico" value="Ironico" />
                <Picker.Item label="Motivazionale" value="Motivazionale" />
            </Picker>
        </View>

        <Button
          title={isLoading ? "Generazione in corso..." : "Genera Didascalie"}
          onPress={handleSubmit}
          disabled={isLoading}
          color="#4f46e5"
        />

        {isLoading && <ActivityIndicator style={styles.loading} size="large" color="#4f46e5" />}

        {caption && (
          <View style={styles.resultContainer}>
            <Text style={styles.resultTitle}>Scegli una didascalia:</Text>
            <Text style={styles.resultText}>{caption}</Text>
          </View>
        )}
      </View>
    </SafeAreaView>
  );
}

// React Native usa StyleSheet per ottimizzare gli stili.
const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#e0e7ff',
    padding: 16,
  },
  main: {
    width: '100%',
    maxWidth: 600,
    backgroundColor: 'rgba(255, 255, 255, 0.8)',
    borderRadius: 12,
    padding: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 5,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 16,
    color: '#4f46e5',
  },
  description: {
    fontSize: 16,
    textAlign: 'center',
    marginBottom: 24,
    color: '#64748b',
  },
  textInput: {
    height: 100,
    borderColor: '#e2e8f0',
    borderWidth: 1,
    borderRadius: 8,
    padding: 10,
    marginBottom: 16,
    backgroundColor: '#f1f5f9',
    color: '#334155',
  },
  pickerContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 16,
  },
  picker: {
    flex: 1,
    height: 50,
    backgroundColor: '#f1f5f9',
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#e2e8f0',
    marginRight: 8, // Aggiungi spazio tra i picker
  },
  pickerItem: {
      color: '#334155',
  },
  loading: {
      marginTop: 20,
  },
  resultContainer: {
    marginTop: 20,
    padding: 16,
    backgroundColor: '#f1f5f9',
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#e2e8f0',
  },
  resultTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 8,
    color: '#334155',
  },
  resultText: {
    fontSize: 16,
    lineHeight: 24,
    color: '#475569',
  },
});