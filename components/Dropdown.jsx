
  import React, { useState } from 'react';
  import { StyleSheet, Text, View } from 'react-native';
  import { Dropdown } from 'react-native-element-dropdown';
 import Feather from '@expo/vector-icons/Feather';

  const CITIES= [
  { label: 'Bogota', value: 'Bogota' },
  { label: 'Medellin', value: 'Medellin' },
  { label: 'Cali', value: 'Cali' }
];


export default function  DropdownComponent() {


     const [value, setValue] = useState(null);
    const [isFocus, setIsFocus] = useState(false);

 

    const renderLabel = () => {
      if (value || isFocus) {
        return (
          <Text style={[styles.label, isFocus && { color: 'gray' }]}>
            
          </Text>
        );
      }
      return null;
    };

    return (

<View style={styles.container}>
        {renderLabel()}
        <Dropdown
          style={[styles.dropdown, isFocus && { borderColor: '#5f0404' }]}
          placeholderStyle={styles.placeholderStyle}
          selectedTextStyle={styles.selectedTextStyle}
          inputSearchStyle={styles.inputSearchStyle}
          iconStyle={styles.iconStyle}
          data={CITIES}
          search
          maxHeight={300}
          labelField="label"
          valueField="value"
          placeholder={!isFocus ? 'Selecciona' : '...'}
          searchPlaceholder="Search..."
          value={value}
          onFocus={() => setIsFocus(true)}
          onBlur={() => setIsFocus(false)}
          onChange={item => {
            setValue(item.value);
            setIsFocus(false);
          }}
          renderLeftIcon={() => (
            <Feather
              style={styles.icon}
              color={isFocus ? '#ac0505' : '#630606'}
              name="map-pin"
              size={20}
            />
          )}
        />
      </View>
    );
  };


  const styles = StyleSheet.create({
    container: {
      backgroundColor: 'white',
      padding: 0,
    },
    dropdown: {
    height: 45,
    padding: 10,
    fontSize: 16,
    elevation: 4,
    borderWidth: 1,
    borderRadius: 10,
    backgroundColor: "#eeeaea",
    color: "#000",
    borderColor: '#ccc',
    
    },
    icon: {
      marginRight: 5,
    },
    label: {
      position: 'absolute',
      backgroundColor: 'transparent',
      left: 22,
      top: 8,
      zIndex: 999,
      paddingHorizontal: 8,
      fontSize: 14,
    },
    placeholderStyle: {
      fontSize: 16,
    },
    selectedTextStyle: {
      fontSize: 16,
      color: "#5f0404"
    },
    iconStyle: {
      width: 20,
      height: 20,
    },
    inputSearchStyle: {
      height: 40,
      fontSize: 16,
    },
  });