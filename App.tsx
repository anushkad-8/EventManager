import React, { useState } from 'react';
import { View, Switch, StyleSheet, Text } from 'react-native';

const Stack = createStackNavigator();

const App: React.FC = () => {
  const [darkMode, setDarkMode] = useState<boolean>(false);

  return (
    <Container>
      <View style={[styles.container, darkMode && styles.darkContainer]}>
        <View style={styles.darkModeToggle}>
          <Text style={darkMode ? styles.darkText : styles.lightText}>Dark Mode</Text>
          <Switch
            value={darkMode}
            onValueChange={(value) => setDarkMode(value)}
          />
        </View>
        <Stack.Navigator screenOptions={{ headerShown: false }}>
          <Stack.Screen name="EventList">
            {(props) => <EventList {...props} darkMode={darkMode} />}
          </Stack.Screen>
          <Stack.Screen name="AddEventScreen" component={AddEventScreen} />
        </Stack.Navigator>
      </View>
    </Container>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1 },
  darkContainer: { backgroundColor: '#121212' },
  darkModeToggle: { flexDirection: 'row', justifyContent: 'center', margin: 10 },
  lightText: { color: '#000' },
  darkText: { color: '#fff' },
});

export default App;
function createStackNavigator() {
  throw new Error('Function not implemented.');
}

