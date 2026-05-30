import { useState } from 'react';
import { Alert, Text, TextInput, TouchableOpacity, View } from 'react-native';
import httpServices from '../../services/httpservcies';
import {useNavigation} from '@react-navigation/native'
import ScreenName from '../../constants/screenNames';

const LoginScreen = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const navigation = useNavigation()

  const handleLogin = async () => {
    if(!email.trim()) {
        Alert.alert('enter the correct email')
    } 
    const payload = {
        email: email,
        password: password
    }
    console.log(payload)
    try {
        const res = await httpServices.post('/login', payload);
        console.log(res)
        if(res.status === 201) {
            navigation.navigate(ScreenName.DashBoardScreen)
        }
    } catch (error) {
        Alert.alert('unable to login')
    }
  };
  return (
    <View
      style={{
        backgroundColor: '#fff',
        flex: 1,
        alignItems: 'center',
        borderWidth: 10,
        justifyContent: 'center',
      }}
    >
      <View
        style={{
          borderWidth: 2,
          padding: 20,
          borderRadius: 20,
          paddingHorizontal: 30,
          gap: 30,
        }}
      >
        <Text style={{ fontSize: 40 }}>Login Panel</Text>
        <View style={{ gap: 5 }}>
          <Text style={{ fontSize: 20 }}>Email</Text>
          <TextInput
            style={{ borderWidth: 1, borderRadius: 10, color: '#000' }}
            value={email}
            onChangeText={e => {
              setEmail(e);
            }}
          />
        </View>
        <View style={{ gap: 5 }}>
          <Text style={{ fontSize: 20 }}>Password</Text>
          <TextInput
            style={{ borderWidth: 1, borderRadius: 10, color: '#000' }}
            onChangeText={e => {
              setPassword(e);
            }}
            value={password}
          />
        </View>
        <TouchableOpacity
          onPress={() => handleLogin()}
          style={{
            borderWidth: 1,
            alignSelf: 'center',
            padding: 15,
            borderRadius: 15,
            flexDirection: 'row',
            paddingHorizontal: 35,
          }}
        >
          <Text style={{ fontSize: 18 }}>Login</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

export default LoginScreen;
