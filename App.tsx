import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View, Button } from 'react-native';
import { useState } from 'react';

export default function App() {
  const [count, setCount] = useState(0);

  return (
    <View style={styles.container}>
      <Text style={styles.text}>Hello World! My app is working!</Text>
      <Text style={styles.text}>You clicked the button {count} times.</Text>
      
      <View style={styles.buttonRow}>
        <Button 
          title="Click Me!" 
          onPress={() => setCount(count + 1)} 
        />
        <View style={{width: 10}} />
        <Button 
          title="Reset" 
          color="red"
          onPress={() => setCount(0)} 
        />
      </View>
      
      <StatusBar style="auto" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f0f4f8',
    alignItems: 'center',
    justifyContent: 'center',
  },
  text: {
    fontSize: 18,
    marginBottom: 15,
  },
  buttonRow: {
    flexDirection: 'row',
    marginTop: 10,
  }
});
