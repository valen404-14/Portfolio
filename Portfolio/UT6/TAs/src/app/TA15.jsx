import React from "react";
import { View, Text, SafeAreaView } from "react-native";

export default function TA15() {
  return (
    <SafeAreaView style={{ flex: 1 }}>
      <View
        style={{
          flex: 1,
          justifyContent: "center",
          alignItems: "center",
        }}
      >
        <Text>Safe Area Adjusted Content</Text>
      </View>
    </SafeAreaView>
  );
}