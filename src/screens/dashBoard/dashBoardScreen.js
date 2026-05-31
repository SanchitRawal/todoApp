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
import CustomModal from '../../common/components/customModal/customModal';
import { useIsFocused } from '@react-navigation/native';

const DashBoardScreen = () => {
  const [listTodo, setListToDo] = useState([]);
  const [isVisible, setIsVisible] = useState(false);
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');

  const isFocused = useIsFocused();

  const getToDoList = async () => {
    try {
      const response = await httpServices.get('/');
      if (response.status === 200) {
        setListToDo(response.data.data);
      }
    } catch (error) {
      Alert.alert({ error });
    }
  };
  useEffect(() => {
    getToDoList();
  }, [isFocused]);

  const handleSubmit = async () => {
    if(!title.trim()) {
      Alert.alert('Title Should be there')
    }
    const payload = {
      title: title.trim(),
      description: description.trim()
    }
    try {
      const response = await httpServices.post('/', payload);
      if(response.status === 201) {
        setIsVisible(!isVisible);
      } else {
        Alert.alert('Unable to create the record please try again');
        setIsVisible(!isVisible)
      }
    } catch (error) {
      Alert.alert('unable to create the todo record')
    }
  };

  return (
    <>
      <View style={{ flex: 1, gap: 15 }}>
        <View style={{ alignItems: 'center' }}>
          <Text>DashBoardScreen</Text>
        </View>
        <TouchableOpacity
          onPress={() => setIsVisible(!isVisible)}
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
      <CustomModal
        isVisible={isVisible}
        type={'createModal'}
        setTitle = {(e)=>setTitle(e)}
        title= {title}
        setDescription = {(e)=>setDescription(e)}
        description= {description}
        onhandleSubmit={() => handleSubmit()}
      />
    </>
  );
};

export default DashBoardScreen;
