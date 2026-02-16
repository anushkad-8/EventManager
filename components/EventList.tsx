import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  TouchableOpacity,
} from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';

interface Event {
  name: string;
  date: string;
  time: string;
  venue: string;
}

interface Props {
  navigation: any;
  darkMode: boolean;
}

const EventList: React.FC<Props> = ({ navigation, darkMode }) => {
  const [events, setEvents] = useState<Event[]>([]);

  useEffect(() => {
    const fetchData = async () => {
      const storedEvents = await AsyncStorage.getItem('events');
      setEvents(storedEvents ? JSON.parse(storedEvents) : []);
    };
    fetchData();
  }, []);

  const renderEvent = ({ item }: { item: Event }) => (
    <View style={[styles.card, darkMode && styles.darkCard]}>
      <Text style={darkMode ? styles.darkText : styles.lightText}>
        {item.name}
      </Text>
      <Text style={darkMode ? styles.darkText : styles.lightText}>
        {item.date} at {item.time}
      </Text>
      <Text style={darkMode ? styles.darkText : styles.lightText}>
        Venue: {item.venue}
      </Text>
    </View>
  );

  return (
    <View style={[styles.container, darkMode && styles.darkContainer]}>
      <FlatList
        data={events}
        keyExtractor={(item, index) => index.toString()}
        renderItem={renderEvent}
      />
      <TouchableOpacity
        style={styles.addButton}
        onPress={() => navigation.navigate('AddEventScreen', { events, setEvents })}
      >
        <Text style={styles.addButtonText}>Add Event</Text>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1 },
  darkContainer: { backgroundColor: '#121212' },
  card: {
    padding: 10,
    margin: 10,
    backgroundColor: '#f8f8f8',
    borderRadius: 5,
    elevation: 3,
  },
  darkCard: { backgroundColor: '#1e1e1e' },
  lightText: { color: '#000' },
  darkText: { color: '#fff' },
  addButton: {
    backgroundColor: '#007bff',
    padding: 15,
    margin: 10,
    borderRadius: 5,
    alignItems: 'center',
  },
  addButtonText: { color: '#fff', fontWeight: 'bold' },
});

export default EventList;
