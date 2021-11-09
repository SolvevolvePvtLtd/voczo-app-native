import { StyleSheet, TextInput, View } from 'react-native';
import { Grid, Col } from 'react-native-easy-grid';
import React, { useEffect } from 'react';
import PropTypes, { InferProps } from 'prop-types';

export default class OtpInput extends React.Component {
  // const [otpTextInput, setOtpTextInput] = React.useState<Array<TextInput>>([]);
  // const [otp, setOtp] = React.useState<Array<string>>([]);

  // useEffect(() => {
  //   if (otpTextInput.length > 0) {
  //     otpTextInput[otpTextInput.length - 1].focus();
  //   }
  // }, []);

  // state = { otp: [] };

  constructor(props: InferProps<typeof propTypes>) {
    super(props);
    this.state = {
      otp: [],
      otpCount: props.otpCount,
    };
  }

  otpTextInput: Array<TextInput> = [];

  componentDidMount() {
    this.otpTextInput[0].focus();
  }

  renderInputs() {
    const inputs = Array(6).fill(0);
    const txt = inputs.map((i, j) => (
      <Col key={j} style={styles.column}>
        <TextInput
          returnKeyType="done"
          style={styles.otpInput}
          keyboardType="numeric"
          onChangeText={(v) => this.focusNext(j, v)}
          onKeyPress={(e) => this.focusPrevious(e.nativeEvent.key, j)}
          ref={(ref) => {
            if (ref) this.otpTextInput[j] = ref;
          }}
        />
      </Col>
    ));
    return txt;
  }

  focusPrevious(key: string, index: number) {
    if (key === 'Backspace' && index !== 0)
      this.otpTextInput[index - 1].focus();
  }

  focusNext(index: number, value: string) {
    if (index < this.otpTextInput.length - 1 && value) {
      this.otpTextInput[index + 1].focus();
    }
    if (index === this.otpTextInput.length - 1) {
      this.otpTextInput[index].blur();
    }

    // setOtp((otp) => [...otp, value]);
  }

  render() {
    return (
      // <View style={{ backgroundColor: 'red' }}>
      <Grid style={styles.gridPad}>{this.renderInputs()}</Grid>
      // </View>
    );
  }
}

const propTypes = {
  setOTP: PropTypes.func,
  otpCount: PropTypes.number.isRequired,
};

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
});
