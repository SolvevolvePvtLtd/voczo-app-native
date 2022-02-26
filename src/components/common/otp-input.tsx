import { StyleSheet, TextInput, View } from 'react-native';
import { Grid, Col } from 'react-native-easy-grid';
import React, { useEffect } from 'react';
import PropTypes, { InferProps } from 'prop-types';

export default class OtpInput extends React.Component<Props, State> {
  constructor(props: Props) {
    super(props);
    this.state = {
      otp: '',
      otpTextInput: [],
    };
  }

  componentDidMount() {
    this.state.otpTextInput[0].focus();
  }

  renderInputs() {
    return Array(this.props.otpCount)
      .fill(0)
      .map((_, index) => (
        <Col key={index} style={styles.column}>
          <TextInput
            editable={!this.props.disabled}
            returnKeyType="done"
            style={{
              ...styles.otpInput,
              ...(this.props.disabled && styles.disabledOtpInput),
            }}
            maxLength={1}
            keyboardType="numeric"
            onChangeText={(v) => this.focusNext(index, v)}
            onKeyPress={(e) => this.focusPrevious(e.nativeEvent.key, index)}
            onFocus={() => this.handleFocus(index)}
            ref={(ref) => {
              if (ref) this.state.otpTextInput[index] = ref;
            }}
          />
        </Col>
      ));
  }

  handleFocus(index: number) {
    console.log('handleFocus', index, this.state.otp.length);
    if (this.state.otp.length !== index) {
      this.state.otpTextInput[
        this.state.otp.length < 6
          ? this.state.otp.length
          : this.state.otp.length - 1
      ].focus();
    }
  }

  focusPrevious(key: string, index: number) {
    if (key !== 'Backspace') return;

    if (
      index > 0 &&
      (index < 5 || (index === 5 && this.state.otp.length === 5))
    ) {
      this.updateOTP(null);
      this.state.otpTextInput[index - 1].clear();
      this.state.otpTextInput[index - 1].focus();
    }
  }

  focusNext(index: number, value: string) {
    if (index < this.state.otpTextInput.length - 1 && value) {
      this.state.otpTextInput[index + 1].focus();
    }
    if (index === this.state.otpTextInput.length - 1 && index !== 5) {
      this.state.otpTextInput[index].blur();
    }

    this.updateOTP(value);
  }

  updateOTP(otp: string | null) {
    const newOtp = otp
      ? `${this.state.otp}${otp}`
      : this.state.otp.slice(0, -1);

    this.setState((state) => ({
      otp: newOtp,
    }));

    this.props.setOTP(newOtp);
  }

  render() {
    return (
      // <View style={{ backgroundColor: 'red' }}>
      <Grid style={styles.gridPad}>{this.renderInputs()}</Grid>
      // </View>
    );
  }
}

interface Props {
  setOTP: (otp: string) => void;
  otpCount: number;
  disabled?: boolean;
}
interface State {
  otp: string;
  otpTextInput: Array<TextInput>;
}

// interface

const styles = StyleSheet.create({
  gridPad: {
    padding: 10,
    paddingTop: 30,
    //  backgroundColor: 'green'
  },
  column: {
    margin: 3,
    // backgroundColor: 'yellow'
  },
  otpInput: {
    textAlign: 'center',
    height: 48,
    borderRadius: 8,
    borderWidth: 1.5,
    borderColor: 'rgba(34, 17, 12, 1)',
    backgroundColor: '#fff',
    fontSize: 24,
    fontFamily: 'fontBold',
  },
  disabledOtpInput: {
    borderColor: 'rgba(34, 17, 12, 0.5)',
    backgroundColor: '#f2f2f2',
  },
});
