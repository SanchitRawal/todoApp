import { useEffect, useState } from 'react';
import {
    Alert,
  FlatList,
  Text,
  Touchable,
  TouchableOpacity,
  View,
} from 'react-native';
import httpServices from '../../services/httpservcies';

const DashBoardScreen = () => {
  const [listTodo, setListToDo] = useState([]);

  const getToDoList = async () => {
    try {
        const response = await httpServices.get('/');
        if (response.status === 200) {
          setListToDo(response.data.data);
        }
    } catch (error) {
        Alert.alert({error})
    }
  };
  useEffect(() => {
    getToDoList();
  }, []);

  return (
    <View style={{ flex: 1, gap: 15 }}>
      <View style={{ alignItems: 'center' }}>
        <Text>DashBoardScreen</Text>
      </View>
      <TouchableOpacity
        style={{
          alignSelf: 'flex-end',
          padding: 5,
          paddingHorizontal: 15,
          borderWidth: 1,
          borderRadius: 10,
          marginHorizontal: 25,
        }}
      >
        <Text>Create</Text>
      </TouchableOpacity>
      <View
        style={{
          flexDirection: 'row',
          justifyContent: 'space-around',
          alignItems: 'center',
        }}
      >
        <Text>Title</Text>
        <Text>Description</Text>
        <Text>Actions</Text>
      </View>
      <FlatList
        data={listTodo}
        renderItem={({ item, index }) => {
          return (
            <View
                key={index}
              style={{
                flexDirection: 'row',
                justifyContent: 'space-around',
                alignItems: 'center',
              }}
            >
              <Text style={{ color: '#000' }}>{item?.title}</Text>
              <Text>{item?.description}</Text>
              <View style={{ flexDirection: 'row', gap: 10 }}>
                <Text>Edit</Text>
                <Text>Del</Text>
              </View>
            </View>
          );
        }}
      />
    </View>
  );
};

export default DashBoardScreen;
