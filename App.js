import React, { useState } from 'react';
import {View,TextInput,Button,Text,StyleSheet,Pressable,StatusBar,} from 'react-native';

export default function Calculator() {
  const [firstValue, setFirstValue] = useState('');
  const [secondValue, setSecondValue] = useState('');
  const [operator, setOperator] = useState(null);
  const [result, setResult] = useState('');

  const handleOperator = (op) => {
    if (firstValue === '') {
      return;
    }
    setOperator(op);
    setSecondValue('');
  };

  const handleCalculate = () => {
    if (firstValue === '' || secondValue === '' || !operator) {
      return;
    }

    const num1 = parseFloat(firstValue);
    const num2 = parseFloat(secondValue);
    let calculation;

    switch (operator) {
      case '+':
        calculation = num1 + num2;
        break;
      case '-':
        calculation = num1 - num2;
        break;
      case '*':
        calculation = num1 * num2;
        break;
      default:
        return;
    }

    setResult(calculation.toString());
    setFirstValue(calculation.toString());
    setSecondValue('');
    setOperator(null);
  };

  const handleClear = () => {
    setFirstValue('');
    setSecondValue('');
    setOperator(null);
    setResult('');
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Calculatrice</Text>
      
      <TextInput
        style={styles.input}
        placeholder="Première valeur"
        keyboardType="decimal-pad"
        value={firstValue}
        onChangeText={setFirstValue}
      />
      
      <TextInput
        style={styles.input}
        placeholder="Deuxième valeur"
        keyboardType="decimal-pad"
        value={secondValue}
        onChangeText={setSecondValue}
      />

      <View style={styles.operatorsRow}>
        <Pressable style={styles.operatorBtn} onPress={() => handleOperator('+')}>
          <Text style={styles.operatorText}>+</Text>
        </Pressable>
        <Pressable style={styles.operatorBtn} onPress={() => handleOperator('-')}>
          <Text style={styles.operatorText}>-</Text>
        </Pressable>
        <Pressable style={styles.operatorBtn} onPress={() => handleOperator('*')}>
          <Text style={styles.operatorText}>*</Text>
        </Pressable>
      </View>

      {operator && <Text style={styles.operatorDisplay}>Opérateur : {operator}</Text>}

      <Button title="Calculer" onPress={handleCalculate} />
      <Button title="Clear" onPress={handleClear} color="#ff6b6b" />

      {result && <Text style={styles.result}>Résultat : {result}</Text>}
      
      <StatusBar style="auto" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 20,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 20,
  },
  input: {
    borderWidth: 1,
    borderColor: '#ddd',
    padding: 10,
    marginBottom: 15,
    width: '80%',
    borderRadius: 5,
  },
  operatorsRow: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    width: '80%',
    marginBottom: 20,
  },
  operatorBtn: {
    backgroundColor: '#4CAF50',
    padding: 15,
    borderRadius: 5,
    minWidth: 50,
    alignItems: 'center',
  },
  operatorText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: 'bold',
  },
  operatorDisplay: {
    fontSize: 16,
    marginBottom: 10,
    color: '#666',
  },
  result: {
    fontSize: 18,
    fontWeight: 'bold',
    marginTop: 20,
    color: '#2196F3',
  },
});