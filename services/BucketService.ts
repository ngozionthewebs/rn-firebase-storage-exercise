// TODO: Upload Image to Buckets
import React, { useState } from 'react';
import{ref, uploadBytes} from 'firebase/storage';
import { storage } from '../firebase'; // Adjust the import path as necessary 
import { getDownloadURL } from 'firebase/storage';  

export const uploadImageToBucket = async (imageUri: string, imageName: string) => {
    //create our storage reference
    //this where image upload takes place
    const storageRef = ref(storage, `images/${imageName}`);

    // Convert the image URI to a Blob(Binary Large Object)
    const blob = await new Promise<Blob>((resolve, reject) => {
        const xhr = new XMLHttpRequest();
        xhr.onload = () => {
            resolve(xhr.response);
        };
        xhr.onerror = () => {
            reject(new Error('Failed to convert image URI to Blob'));
        };
        xhr.responseType = 'blob';
        xhr.open('GET', imageUri);
        xhr.send();
        
    })

    //trying to upload the blob to our storage ref
    const uploadResult = uploadBytes(storageRef, blob)
    
    return await getDownloadURL(storageRef); // Get the download URL of the uploaded image

}