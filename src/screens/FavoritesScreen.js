import React from 'react';
import { View, Text, FlatList, TouchableOpacity } from 'react-native';
import { Header } from '../components/common';
import AsyncStorage from '@react-native-async-storage/async-storage';
import Icon from 'react-native-vector-icons/FontAwesome';

const FavoritesScreen = () => {
  const [favorites, setFavorites] = React.useState([]);

  React.useEffect(() => {
    loadFavorites();
  }, []);

  const loadFavorites = async () => {
    try {
      const favoritesString = await AsyncStorage.getItem('favorites');
      if (favoritesString) {
        setFavorites(JSON.parse(favoritesString));
      }
    } catch (error) {
      console.error('Error loading favorites:', error);
    }
  };

  const removeFavorite = async (id) => {
    try {
      const newFavorites = favorites.filter(item => item.id !== id);
      await AsyncStorage.setItem('favorites', JSON.stringify(newFavorites));
      setFavorites(newFavorites);
    } catch (error) {
      console.error('Error removing favorite:', error);
    }
  };

  const renderItem = ({ item }) => (
    <View className="bg-white p-4 m-2 rounded-lg shadow-sm">
      <View className="flex-row justify-between items-center">
        <View>
          <Text className="text-lg font-semibold">{item.title}</Text>
          <Text className="text-gray-600 mt-1">{item.description}</Text>
        </View>
        <TouchableOpacity
          onPress={() => removeFavorite(item.id)}
          className="p-2"
        >
          <Icon name="heart" size={24} color="#FF0000" />
        </TouchableOpacity>
      </View>
    </View>
  );

  return (
    <View className="flex-1 bg-gray-100">
      <Header title="Favorites" />
      {favorites.length > 0 ? (
        <FlatList
          data={favorites}
          renderItem={renderItem}
          keyExtractor={(item) => item.id.toString()}
          contentContainerClassName="p-2"
        />
      ) : (
        <View className="flex-1 justify-center items-center">
          <Text className="text-gray-500">No favorites yet</Text>
        </View>
      )}
    </View>
  );
};

export default FavoritesScreen;
