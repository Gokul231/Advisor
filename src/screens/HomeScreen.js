import React from 'react';
import { View, FlatList, StyleSheet } from 'react-native';
import { Card, Header } from '../components/common';
import { categories } from '../services/mockData';
import { useNavigation } from '@react-navigation/native';

const HomeScreen = () => {
  const navigation = useNavigation();

  const handleCategoryPress = (category) => {
    navigation.navigate('Suggestions', { category });
  };

  const renderItem = ({ item }) => (
    <Card
      title={item.name}
      icon={item.icon}
      color={item.color}
      onPress={() => handleCategoryPress(item)}
    />
  );

  return (
    <View style={styles.container}>
      <Header title="Choose a Category" />
      <FlatList
        data={categories}
        renderItem={renderItem}
        keyExtractor={(item) => item.id}
        numColumns={2}
        contentContainerStyle={styles.listContainer}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f3f4f6',
  },
  listContainer: {
    padding: 8,
  }
});

export default HomeScreen;
