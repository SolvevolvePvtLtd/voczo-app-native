import * as Font from "expo-font";

export default async function fontLoader() {
  await Font.loadAsync({
    fontBlack: {
      uri: require("../../../assets/fonts/Black.ttf"),
      display: Font.FontDisplay.FALLBACK,
    },
    fontBlackItalic: {
      uri: require("../../../assets/fonts/BlackItalic.ttf"),
      display: Font.FontDisplay.FALLBACK,
    },
    fontBold: {
      uri: require("../../../assets/fonts/Bold.ttf"),
      display: Font.FontDisplay.FALLBACK,
    },
    fontExtraLight: {
      uri: require("../../../assets/fonts/ExtraLight.ttf"),
      display: Font.FontDisplay.FALLBACK,
    },
    fontExtraLightItalic: {
      uri: require("../../../assets/fonts/ExtraLightItalic.ttf"),
      display: Font.FontDisplay.FALLBACK,
    },
    fontItalic: {
      uri: require("../../../assets/fonts/Italic.ttf"),
      display: Font.FontDisplay.FALLBACK,
    },
    fontLight: {
      uri: require("../../../assets/fonts/Light.ttf"),
      display: Font.FontDisplay.FALLBACK,
    },
    fontLightItalic: {
      uri: require("../../../assets/fonts/LightItalic.ttf"),
      display: Font.FontDisplay.FALLBACK,
    },
    fontRegular: {
      uri: require("../../../assets/fonts/Regular.ttf"),
      display: Font.FontDisplay.FALLBACK,
    },
    fontSemiBold: {
      uri: require("../../../assets/fonts/SemiBold.ttf"),
      display: Font.FontDisplay.FALLBACK,
    },
    fontSemiBoldItalic: {
      uri: require("../../../assets/fonts/SemiBoldItalic.ttf"),
      display: Font.FontDisplay.FALLBACK,
    },
  });
}
