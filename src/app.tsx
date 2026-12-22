import { File, Paths } from "expo-file-system";
import {
  KeyboardAvoidingView,
  StyleSheet,
  TextInput,
  useColorScheme,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function App() {
  const file = new File(Paths.document, "note");
  if (!file.exists) file.create();

  const theme = useColorScheme();
  const fg = theme === "dark" ? "white" : "black";
  const bg = theme === "dark" ? "black" : "white";
  const style = StyleSheet.create({
    input: {
      color: fg,
      fontFamily: "monospace",
      fontSize: 32,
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
      <KeyboardAvoidingView style={{ flex: 1 }} behavior="height">
        <TextInput
          style={style.input}
          multiline
          autoCorrect={false}
          defaultValue={file.textSync()}
          onChangeText={(i) => {
            file.write(i);
          }}
          textAlignVertical="top"
          selectionColor="gray"
          autoFocus
        />
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}
