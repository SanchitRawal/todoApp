import { useState } from "react";
import { Text, TextInput, TouchableOpacity, View } from "react-native";
import sendOtp from '../../../firebaseAuth'

const OtpScreen = () => {
    const [otpInput, setOtpInput] = useState('')
    const handleOtp = async () => {
        try {
            const result = await sendOtp(otpInput);
            console.log(result)
        } catch (error) {
            console.log(error)
        }
    }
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
            <Text style={{ fontSize: 40 }}>Otp Panel</Text>
            <View style={{ gap: 5 }}>
              <Text style={{ fontSize: 20 }}>enter otp</Text>
              <TextInput
                style={{ borderWidth: 1, borderRadius: 10, color: '#000' }}
                value={otpInput}
                onChangeText={e => {
                  setOtpInput(e);
                }}
              />
            </View>
            <TouchableOpacity
              onPress={() => handleOtp()}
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

export default OtpScreen;