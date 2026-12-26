import { File, Paths } from "expo-file-system";
import { useRef, useState } from "react";
import {
  GestureResponderEvent,
  KeyboardAvoidingView,
  StyleSheet,
  TextInput,
  useColorScheme,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

const file = new File(Paths.document, "note");
const sizeFile = new File(Paths.document, "misc");

export default function App() {
  const [text, setText] = useState(() => {
    if (!file.exists) file.create();
    return file.textSync();
  });
  const [fontSize, setFontSize] = useState(() => {
    if (!sizeFile.exists) return 32;
    return sizeFile.textSync() === "16" ? 16 : 32;
  });
  const [pinching, setPinching] = useState(false);
  const startDistance = useRef<number | null>(null);

  const changeText = (value: string) => {
    setText(value);
    file.write(value);
  };

  const changeFontSize = (size: number) => {
    if (size === fontSize) return;
    setFontSize(size);
    if (!sizeFile.exists) sizeFile.create();
    sizeFile.write(String(size));
  };

  const handleTouch = (e: GestureResponderEvent) => {
    const { touches } = e.nativeEvent;
    if (touches.length !== 2) return;

    const [a, b] = touches;
    const distance = Math.hypot(a.pageX - b.pageX, a.pageY - b.pageY);

    if (startDistance.current === null) {
      startDistance.current = distance;
      setPinching(true);
      return;
    }

    const scale = distance / startDistance.current;
    if (scale > 1.2) changeFontSize(32);
    else if (scale < 0.8) changeFontSize(16);
  };

  const handleTouchEnd = (e: GestureResponderEvent) => {
    if (e.nativeEvent.touches.length < 2) {
      startDistance.current = null;
      setPinching(false);
    }
  };

  const theme = useColorScheme();
  const fg = theme === "dark" ? "white" : "black";
  const bg = theme === "dark" ? "black" : "white";
  const style = StyleSheet.create({
    input: {
      color: fg,
      fontFamily: "monospace",
      fontSize: fontSize,
      flex: 1,
    },
    body: {
      flex: 1,
      backgroundColor: bg,
      padding: 16,
    },
  });

  return (
    <SafeAreaView style={style.body}>
      <KeyboardAvoidingView
        style={{ flex: 1 }}
        behavior="height"
        onTouchStart={handleTouch}
        onTouchMove={handleTouch}
        onTouchEnd={handleTouchEnd}
        onTouchCancel={handleTouchEnd}
      >
        <TextInput
          style={style.input}
          scrollEnabled={!pinching}
          autoCorrect={false}
          value={text}
          onChangeText={changeText}
          textAlignVertical="top"
          selectionColor="gray"
          multiline
          autoFocus
        />
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}
