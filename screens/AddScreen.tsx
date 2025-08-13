import { StyleSheet, Text, TextInput, TouchableOpacity, View, Image, Button } from 'react-native'
import React, { useState } from 'react'
import * as ImagePicker from 'expo-image-picker';

const AddScreen = () => {

  const [title, setTitle] = useState<string>('')
  const [image, setImage] = useState<string | null>(null)

  // Function to handle image selection
    const pickImage = async () => {
        // No permissions request is necessary for launching the image library
        let result = await ImagePicker.launchImageLibraryAsync({
        mediaTypes: ['images'],
        allowsMultipleSelection: false,
        allowsEditing: true,
        aspect: [4, 3],
        quality: 1,
        });

        console.log(result);

        if (!result.canceled) {
        setImage(result.assets[0].uri);
        }
    };

    const handleSave = async () => {
        //ToDo
    }


  return (
    <View style={styles.container}>
        <TextInput
            style={styles.inputField}
            placeholder="Memory Title"
            onChangeText={newText => setTitle(newText)}
            defaultValue={title}
        />

        {/* TODO: Upload Image */}
        <Button title="Pick an image" onPress={pickImage}/>
        <Button title="Pick an image" onPress={pickImage} />
        {image && (
            <Image
                source={{ uri: image }}
                style={{ width: 200, height: 200, marginTop: 20 }}
            />  
        )}

        <TouchableOpacity style={styles.button} onPress={handleSave}>
            <Text style={styles.buttonText}>Add Memory</Text>
        </TouchableOpacity> 
    </View>
  )
}

export default AddScreen

const styles = StyleSheet.create({
    container: {
        padding: 20
    },
    inputField: {
        borderWidth: 2,
        borderColor: 'black',
        marginTop: 15,
        padding: 10
    },
    button: {
        backgroundColor: "green",
        textAlign: 'center',
        padding: 15,
        marginTop: 30
    },
    buttonText: {
        textAlign: 'center',
        color: 'white'
    },
})