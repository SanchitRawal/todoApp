import { useCallback, useEffect, useState } from 'react';
import { Alert, FlatList, Text, TouchableOpacity, View } from 'react-native';
import httpServices from '../../services/httpservcies';
import CustomModal from '../../common/components/customModal/customModal';
import { useIsFocused } from '@react-navigation/native';

const DashBoardScreen = () => {
  const [listTodo, setListToDo] = useState([]);
  const [isVisible, setIsVisible] = useState(false);
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [mode, setMode] = useState('createModal');
  const [recordId, setRecordId] = useState('');

  const isFocused = useIsFocused();

  const getToDoList = useCallback(async () => {
    try {
      const response = await httpServices.get('/');
      if (response.status === 200) {
        setListToDo(response.data.data);
      }
    } catch (error) {
      Alert.alert({ error });
    }
  }, []);

  useEffect(() => {
    getToDoList();
  }, [isFocused]);

  const handleSubmit = async () => {
    if (!title.trim()) {
      Alert.alert('Title Should be there');
    }
    const payload = {
      title: title.trim(),
      description: description.trim(),
    };
    try {
      const response = !recordId
        ? await httpServices.post('/', payload)
        : await httpServices.put(`/${recordId}`, payload);
      if (response.status === 201 || response.status === 200) {
        setIsVisible(!isVisible);
        getToDoList();
      } else {
        Alert.alert('Unable to create the record please try again');
        setIsVisible(!isVisible);
      }
    } catch (error) {
      Alert.alert('unable to create the todo record');
    }
  };

  const handleDelete = async id => {
    try {
      console.log(id);
      await httpServices.delete(`/${id}`);
      getToDoList();
    } catch (error) {
      Alert.alert('unable to delete the record');
    }
  };

  const handleEdit = async id => {
    setMode('editModal');
    setIsVisible(!isVisible);
    try {
      const response = await httpServices.get(`/${id}`);
      if (response?.status == 200) {
        setTitle(response?.data?.data?.title);
        setDescription(response?.data?.data?.description);
        setRecordId(response?.data?.data?._id);
      }
      console.log(response);
    } catch (error) {
      Alert.alert('unable to edit the data');
    }
  };

  const onPressCreate = useCallback(() => {
    setIsVisible(!isVisible);
    setMode('createModal');
    setTitle('');
    setDescription('');
  }, []);

  return (
    <>
      <View style={{ flex: 1, gap: 15 }}>
        <View style={{ alignItems: 'center' }}>
          <Text>DashBoardScreen</Text>
        </View>
        <TouchableOpacity
          onPress={onPressCreate}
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
            justifyContent: 'space-between',
            alignItems: 'center',
          }}
        >
          <Text style={{ textAlign: 'center', flex: 1 }}>Title</Text>
          <Text style={{ textAlign: 'center', flex: 1 }}>Description</Text>
          <Text style={{ textAlign: 'center', flex: 1 }}>Actions</Text>
        </View>
        <FlatList
          data={listTodo}
          renderItem={({ item, index }) => {
            return (
              <View
                key={index}
                style={{
                  flexDirection: 'row',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  paddingVertical: 8,
                }}
              >
                <Text
                  style={{
                    color: '#000',
                    flex: 1,
                    textAlign: 'center',
                    flexWrap: 'wrap',
                    maxWidth: '30%',
                  }}
                >
                  {item?.title}
                </Text>
                <Text
                  style={{
                    flex: 1,
                    textAlign: 'center',
                    maxWidth: '30%',
                    flexWrap: 'wrap',
                  }}
                >
                  {item?.description}
                </Text>
                <View
                  style={{
                    flexDirection: 'row',
                    flex: 1,
                    textAlign: 'center',
                    maxWidth: '30%',
                  }}
                >
                  <TouchableOpacity
                    style={{ flex: 1 }}
                    onPress={() => handleEdit(item?._id)}
                  >
                    <Text style={{ flex: 1, textAlign: 'center' }}>Edit</Text>
                  </TouchableOpacity>
                  <TouchableOpacity
                    style={{ flex: 1 }}
                    onPress={() => handleDelete(item?._id)}
                  >
                    <Text style={{ flex: 1, textAlign: 'center' }}>Del</Text>
                  </TouchableOpacity>
                </View>
              </View>
            );
          }}
        />
      </View>
      <CustomModal
        isVisible={isVisible}
        type={mode}
        setTitle={e => setTitle(e)}
        title={title}
        setDescription={e => setDescription(e)}
        description={description}
        onhandleSubmit={() => handleSubmit()}
        onPressClose={() => setIsVisible(!isVisible)}
      />
    </>
  );
};

export default DashBoardScreen;
