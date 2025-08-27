import React from 'react';
import { TouchableOpacity, Text, View, StyleSheet } from 'react-native';
import Icon from 'react-native-vector-icons/FontAwesome';

export const Card = ({ title, icon, color, onPress }) => {
  return (
    <TouchableOpacity 
      onPress={onPress}
      style={styles.card}
    >
      <Icon name={icon} size={40} color={color} />
      <Text style={styles.cardTitle}>{title}</Text>
    </TouchableOpacity>
  );
};

export const Button = ({ title, onPress, variant = 'primary' }) => {
  return (
    <TouchableOpacity 
      onPress={onPress}
      style={[
        styles.button,
        variant === 'primary' ? styles.buttonPrimary : styles.buttonSecondary
      ]}
    >
      <Text style={styles.buttonText}>{title}</Text>
    </TouchableOpacity>
  );
};

export const Header = ({ title }) => {
  return (
    <View style={styles.header}>
      <Text style={styles.headerTitle}>{title}</Text>
    </View>
  );
};

export const IntervalSelector = ({ selectedInterval, onSelect }) => {
  const intervals = [
    { id: 'daily', name: 'Daily' },
    { id: 'weekly', name: 'Weekly' },
    { id: 'monthly', name: 'Monthly' },
  ];

  return (
    <View style={styles.intervalContainer}>
      {intervals.map((interval) => (
        <TouchableOpacity
          key={interval.id}
          onPress={() => onSelect(interval.id)}
          style={[
            styles.intervalButton,
            selectedInterval === interval.id && styles.selectedInterval
          ]}
        >
          <Text
            style={[
              styles.intervalText,
              selectedInterval === interval.id && styles.selectedIntervalText
            ]}
          >
            {interval.name}
          </Text>
        </TouchableOpacity>
      ))}
    </View>
  );
};

const styles = StyleSheet.create({
  card: {
    backgroundColor: 'white',
    padding: 16,
    borderRadius: 8,
    margin: 8,
    width: 160,
    height: 160,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
    elevation: 5,
  },
  cardTitle: {
    marginTop: 8,
    fontSize: 16,
    fontWeight: 'bold',
    color: '#1f2937',
  },
  header: {
    padding: 16,
    backgroundColor: 'white',
    borderBottomWidth: 1,
    borderBottomColor: '#e5e7eb',
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#1f2937',
  },
  button: {
    padding: 12,
    borderRadius: 8,
    alignItems: 'center',
  },
  buttonPrimary: {
    backgroundColor: '#4169E1',
  },
  buttonSecondary: {
    backgroundColor: '#6B7280',
  },
  buttonText: {
    color: 'white',
    fontWeight: 'bold',
    fontSize: 16,
  },
  intervalContainer: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    padding: 16,
  },
  intervalButton: {
    paddingVertical: 8,
    paddingHorizontal: 16,
    borderRadius: 20,
    backgroundColor: '#e5e7eb',
  },
  selectedInterval: {
    backgroundColor: '#4169E1',
  },
  intervalText: {
    fontWeight: '600',
    color: '#1f2937',
  },
  selectedIntervalText: {
    color: 'white',
  },
});
