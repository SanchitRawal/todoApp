import { useState } from 'react';
import { Modal, Text, TextInput, TouchableOpacity, View } from 'react-native';

const CustomModal = props => {

  return (
    <>
      {props.type === 'createModal' ? (
        <Modal
          transparent={true}
          visible={props.isVisible}
          animationType="fade"
        >
          <View
            style={{
              flex: 1,
              backgroundColor: 'rgba(0,0,0,0.35)',
              justifyContent: 'center',
              paddingHorizontal: 30,
            }}
          >
            <View
              style={{
                padding: 20,
                backgroundColor: '#fff',
                borderRadius: 10,
                gap: 20,
              }}
            >
              <Text style={{ fontSize: 24, alignSelf: 'center' }}>
                Create ToDo
              </Text>
              <View style={{ gap: 6 }}>
                <Text style={{ fontSize: 20 }}>Title</Text>
                <TextInput
                  style={{ borderWidth: 1, borderRadius: 12 }}
                  onChangeText={e => props.setTitle(e)}
                  value={props.title}
                />
              </View>
              <View style={{ gap: 6 }}>
                <Text style={{ fontSize: 20 }}>Description</Text>
                <TextInput
                  style={{ borderWidth: 1, borderRadius: 12 }}
                  onChangeText={(e) => props.setDescription(e)}
                  value={props.description}
                />
              </View>
              <TouchableOpacity
                style={{
                  alignSelf: 'center',
                  borderWidth: 1,
                  padding: 10,
                  paddingHorizontal: 20,
                  borderRadius: 25,
                  justifyContent: 'center',
                  alignItems: 'center',
                }}
                onPress={() => props.onhandleSubmit()}
              >
                <Text style={{ fontSize: 18, textAlign: 'center' }}>
                  create
                </Text>
              </TouchableOpacity>
            </View>
          </View>
        </Modal>
      ) : null}
    </>
  );
};

export default CustomModal;
