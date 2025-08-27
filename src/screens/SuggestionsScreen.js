import React, { useState, useEffect } from 'react';
import { View, Text, ScrollView } from 'react-native';
import { Button, Header, IntervalSelector } from '../components/common';
import { suggestions, intervals } from '../services/mockData';
import AsyncStorage from '@react-native-async-storage/async-storage';
import Icon from 'react-native-vector-icons/FontAwesome';

const SuggestionsScreen = ({ route }) => {
  const { category } = route.params;
  const [selectedInterval, setSelectedInterval] = useState(null);
  const [currentSuggestion, setCurrentSuggestion] = useState(null);
  const [nextAvailable, setNextAvailable] = useState(null);
  const [isFavorite, setIsFavorite] = useState(false);

  useEffect(() => {
    loadSavedState();
  }, []);

  const loadSavedState = async () => {
    try {
      const savedState = await AsyncStorage.getItem(`${category.id}_state`);
      if (savedState) {
        const { interval, currentIndex, lastShown } = JSON.parse(savedState);
        setSelectedInterval(interval);
        checkAndUpdateSuggestion(interval, currentIndex, lastShown);
      }
    } catch (error) {
      console.error('Error loading saved state:', error);
    }
  };

  const checkAndUpdateSuggestion = (interval, currentIndex = 0, lastShown = null) => {
    const categorySuggestions = suggestions[category.id];
    if (!categorySuggestions || currentIndex >= categorySuggestions.length) {
      setCurrentSuggestion(null);
      return;
    }

    if (!lastShown) {
      setCurrentSuggestion(categorySuggestions[currentIndex]);
      saveState(interval, currentIndex);
      return;
    }

    const intervalDays = intervals.find(i => i.id === interval)?.days || 1;
    const nextDate = new Date(lastShown);
    nextDate.setDate(nextDate.getDate() + intervalDays);
    const now = new Date();

    if (now >= nextDate) {
      setCurrentSuggestion(categorySuggestions[currentIndex]);
      saveState(interval, currentIndex);
    } else {
      setCurrentSuggestion(categorySuggestions[currentIndex - 1]);
      setNextAvailable(nextDate);
    }
  };

  const saveState = async (interval, currentIndex) => {
    try {
      const state = {
        interval,
        currentIndex,
        lastShown: new Date().toISOString(),
      };
      await AsyncStorage.setItem(`${category.id}_state`, JSON.stringify(state));
    } catch (error) {
      console.error('Error saving state:', error);
    }
  };

  const handleIntervalSelect = (interval) => {
    setSelectedInterval(interval);
    checkAndUpdateSuggestion(interval);
  };

  const toggleFavorite = async () => {
    try {
      const favoritesString = await AsyncStorage.getItem('favorites');
      let favorites = favoritesString ? JSON.parse(favoritesString) : [];
      
      if (isFavorite) {
        favorites = favorites.filter(f => f.id !== currentSuggestion.id);
      } else {
        favorites.push(currentSuggestion);
      }
      
      await AsyncStorage.setItem('favorites', JSON.stringify(favorites));
      setIsFavorite(!isFavorite);
    } catch (error) {
      console.error('Error toggling favorite:', error);
    }
  };

  return (
    <View className="flex-1 bg-gray-100">
      <Header title={category.name} />
      
      {!selectedInterval ? (
        <View className="flex-1 p-4">
          <Text className="text-lg font-semibold mb-4">
            How often would you like to receive suggestions?
          </Text>
          <IntervalSelector
            selectedInterval={selectedInterval}
            onSelect={handleIntervalSelect}
          />
        </View>
      ) : (
        <ScrollView className="flex-1 p-4">
          {currentSuggestion ? (
            <View>
              <View className="flex-row justify-between items-center mb-4">
                <Text className="text-2xl font-bold">{currentSuggestion.title}</Text>
                <Icon
                  name={isFavorite ? 'heart' : 'heart-o'}
                  size={24}
                  color="#FF0000"
                  onPress={toggleFavorite}
                />
              </View>
              <Text className="text-lg mb-4">{currentSuggestion.description}</Text>
              <Text className="text-base text-gray-700">{currentSuggestion.details}</Text>
              
              {nextAvailable && (
                <View className="mt-4 p-4 bg-blue-50 rounded-lg">
                  <Text className="text-blue-800">
                    Next suggestion available on: {nextAvailable.toLocaleDateString()}
                  </Text>
                </View>
              )}
            </View>
          ) : (
            <Text className="text-lg text-center text-gray-500">
              No more suggestions available for this category.
            </Text>
          )}
        </ScrollView>
      )}
    </View>
  );
};

export default SuggestionsScreen;
