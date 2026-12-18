import React, { useContext } from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Ionicons } from '@expo/vector-icons';
import { AppProvider, AppContext } from './AppContext';
import LibraryTab from './LibraryTab';
import ReadingListTab from './ReadingListTab';

const Tab = createBottomTabNavigator();

// Must live INSIDE the Provider so it can call useContext
function Tabs() {
  const { readingList } = useContext(AppContext);

  return (
    <Tab.Navigator screenOptions={{ headerShown: false, tabBarActiveTintColor: '#2e7d32' }}>
      <Tab.Screen
        name="Library"
        component={LibraryTab}
        options={{
          tabBarIcon: ({ color, size }) => <Ionicons name="library" color={color} size={size} />,
        }}
      />
      <Tab.Screen
        name="My List"
        component={ReadingListTab}
        options={{
          tabBarBadge: readingList.length > 0 ? readingList.length : undefined,
          tabBarIcon: ({ color, size }) => <Ionicons name="bookmark" color={color} size={size} />,
        }}
      />
    </Tab.Navigator>
  );
}

export default function App() {
  return (
    <AppProvider>
      <NavigationContainer>
        <Tabs />
      </NavigationContainer>
    </AppProvider>
  );
}