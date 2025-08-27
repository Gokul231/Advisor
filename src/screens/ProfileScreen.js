import React from 'react';
import { View, Text } from 'react-native';
import { Header } from '../components/common';

const ProfileScreen = () => {
  return (
    <View className="flex-1 bg-gray-100">
      <Header title="Profile" />
      <View className="flex-1 justify-center items-center">
        <Text className="text-xl text-gray-500">Coming Soon</Text>
      </View>
    </View>
  );
};

export default ProfileScreen;
