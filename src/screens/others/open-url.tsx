import React, { useState } from 'react';
import { WebView } from 'react-native-webview';
import { StyleSheet, View, Platform, KeyboardAvoidingView } from 'react-native';
import * as Progress from 'react-native-progress';
import NavBar from '../../components/common/navbar';

export default function OpenUrl({ route, navigation }: any) {
  const [progress, setProgress] = useState(0);

  return (
    <KeyboardAvoidingView
      style={styles.parent}
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
    >
      <View style={styles.container}>
        <NavBar title={route.params.title} navigation={navigation} />
        <View
          style={{
            width: '100%',
            alignItems: 'flex-start',
          }}
        ></View>
        <Progress.Bar
          progress={progress}
          height={progress !== 1 ? 3 : 0}
          color={progress !== 1 ? 'rgba(0, 122, 255, 1)' : 'rgba(0, 0, 0, 0)'}
          borderRadius={0}
          borderWidth={0}
          style={{
            width: undefined,
          }}
        />
        <WebView
          source={{ uri: route.params.url }}
          onLoadProgress={({ nativeEvent }) => {
            setProgress(nativeEvent.progress);
          }}
        />
        {/* { height: "100%", width: "100%" } */}
      </View>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  parent: {
    flex: 1,
    backgroundColor: '#ffffff',
  },
  container: {
    flex: 1,
    flexDirection: 'column',
  },
  topContainer: {
    height: 50,
    flexDirection: 'row',
    alignItems: 'center',
    // backgroundColor: "green",
    paddingStart: 20,
    paddingEnd: 20,
  },
  AboutText: {
    // color: "#3D3D3D",
    color: '#000',
    alignSelf: 'center',
    fontFamily: 'fontBold',
    fontSize: 22,
    marginLeft: 15,
  },
  dividerLine: {
    height: 1.5,
    backgroundColor: '#3D3D3D',
    opacity: 0.07,
  },
});
