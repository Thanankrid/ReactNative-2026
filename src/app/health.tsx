import React from "react";
import { Keyboard, Text, TouchableWithoutFeedback, View } from "react-native";
import Bmi from "../components/week5/Bmi";
import Heartbeat from "../components/week5/Heartbeat";

export default function Health() {
  return (
    <TouchableWithoutFeedback onPress={Keyboard.dismiss} accessible={false}>
      <View style={{ flex: 1, backgroundColor: "lightblue", justifyContent: "center", padding: 20 }}>
        {/* แสดงชื่อ-นามสกุล และรหัสนักศึกษา */}
        <Text style={{ fontSize: 18, fontWeight: "bold", textAlign: "center", marginBottom: 10 }}>
          ธนัญกฤดิ ไชยชนะ 67122420007
        </Text>

        <Bmi />
        <Heartbeat />
      </View>
    </TouchableWithoutFeedback>
  );
}