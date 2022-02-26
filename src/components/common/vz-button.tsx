import React from 'react';
import PropTypes, { InferProps } from 'prop-types';
import {
  ActivityIndicator,
  StyleSheet,
  Text,
  TouchableOpacity,
} from 'react-native';

export default function VzButton(props: InferProps<typeof VzButton.propTypes>) {
  return (
    <TouchableOpacity
      style={{
        ...styles.button,
        backgroundColor: props.backgroundColor,
        opacity: props.isLoading ? 0.5 : 1,
      }}
      onPress={props.onClick}
    >
      {props.isLoading ? (
        <ActivityIndicator color={props.textColor} />
      ) : (
        <Text
          style={{
            ...styles.buttonText,
            color: props.textColor,
          }}
        >
          {props.text}
        </Text>
      )}
    </TouchableOpacity>
  );
}

VzButton.propTypes = {
  text: PropTypes.string.isRequired,
  backgroundColor: PropTypes.string.isRequired,
  textColor: PropTypes.string.isRequired,
  onClick: PropTypes.func.isRequired,
  isLoading: PropTypes.bool.isRequired,
};

VzButton.defaultProps = {
  backgroundColor: '#000000',
  textColor: '#ffffff',
  onClick: () => {},
  isLoading: false,
};

const styles = StyleSheet.create({
  button: {
    height: 48,
    marginTop: 10,
    backgroundColor: '#000',
    borderRadius: 10,
    justifyContent: 'center',
    alignItems: 'center',
  },
  buttonText: {
    color: '#fff',
    fontSize: 16,
    fontFamily: 'fontSemiBold',
  },
});
