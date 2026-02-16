import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
} from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';

interface Props {
  route: any;
  navigation: any;
}

const AddEventScreen: React.FC<Props> = ({ route, navigation }) => {
  const { events, setEvents } = route.params;
  const [name, setName] = useState<string>('');
  const [date, setDate] = useState<string>('');
  const [time, setTime] = useState<string>('');
  const [venue, setVenue] = useState<string>('');

  const addEvent = async () => {
    const newEvent = { name, date, time, venue };
    const updatedEvents = [...events, newEvent];
    await AsyncStorage.setItem('events', JSON.stringify(updatedEvents));
    setEvents(updatedEvents);
    navigation.goBack();
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Add Event</Text>
      <TextInput
        placeholder="Event Name"
        style={styles.input}
        value={name}
        onChangeText={setName}
      />
      <TextInput
        placeholder="Date (YYYY-MM-DD)"
        style={styles.input}
        value={date}
        onChangeText={setDate}
      />
      <TextInput
        placeholder="Time (HH:MM)"
        style={styles.input}
        value={time}
        onChangeText={setTime}
      />
      <TextInput
        placeholder="Venue"
        style={styles.input}
        value={venue}
        onChangeText={setVenue}
      />
      <TouchableOpacity style={styles.button} onPress={addEvent}>
        <Text style={styles.buttonText}>Add Event</Text>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20 },
  title: { fontSize: 24, fontWeight: 'bold', marginBottom: 20 },
  input: {
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 5,
    padding: 10,
    marginBottom: 15,
  },
  button: {
    backgroundColor: '#007bff',
    padding: 15,
    alignItems: 'center',
    borderRadius: 5,
  },
  buttonText: { color: '#fff', fontWeight: 'bold' },
});

export default AddEventScreen;
