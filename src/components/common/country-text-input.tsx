import React from 'react';
import PropTypes, { InferProps } from 'prop-types';
import {
  StyleSheet,
  View,
  TextInput,
  Image,
  Text,
  ReturnKeyTypeOptions,
} from 'react-native';

export default function CountryTextInput(
  props: InferProps<typeof CountryTextInput.propTypes>
) {
  return (
    <View style={styles.inputParent}>
      <Text style={styles.countryCode}>+91</Text>
      <TextInput
        editable={props.isEditable}
        style={styles.input}
        keyboardType="number-pad"
        placeholder={props.placeholder}
        onChangeText={props.onChangeText}
        returnKeyType={props.returnKeyType as ReturnKeyTypeOptions}
        maxLength={props.maxLength}
      />
    </View>
  );
}

CountryTextInput.propTypes = {
  isEditable: PropTypes.bool.isRequired,
  returnKeyType: PropTypes.oneOf(['done', 'next', 'go', 'search']),
  placeholder: PropTypes.string.isRequired,
  onChangeText: PropTypes.func.isRequired,
  maxLength: PropTypes.number.isRequired,
};

CountryTextInput.defaultProps = {
  isEditable: true,
  returnKeyType: 'done',
  placeholder: 'Enter your mobile number',
  onChangeText: () => {},
  maxLength: 10,
};

const styles = StyleSheet.create({
  inputParent: {
    flexDirection: 'row',
    alignItems: 'center',
    height: 48,
    padding: 10,
    paddingStart: 14,
    borderRadius: 10,
    paddingEnd: 20,
    borderWidth: 1.5,
    borderColor: 'rgba(34, 17, 12, 1)',
    backgroundColor: '#fff',
  },
  input: {
    paddingStart: 10,
    paddingEnd: 10,
    height: 48,
    width: '100%',
    fontSize: 18,
    fontFamily: 'fontRegular',
  },
  countryCode: {
    fontWeight: 'bold',
  },
  countryFlag: {
    width: 24,
    height: 14,
  },
});
