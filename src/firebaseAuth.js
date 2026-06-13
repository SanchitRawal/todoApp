import auth from '@react-native-firebase/auth';

const sendOtp = async phoneNumber => {
  console.log(phoneNumber,'treter')
  const confirmation = await auth().signInWithPhoneNumber(
    `+91${phoneNumber}`
  );

  return confirmation;
};

export default sendOtp