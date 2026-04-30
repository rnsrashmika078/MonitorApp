import { LinearGradient } from "expo-linear-gradient";
import React from "react";
import { Image, Text, View } from "react-native";

import Logo from "../assets/images/background.png";

const Home = () => {
  return (
    <View className="flex-1 items-center justify-center relative  w-full h-full">
      <View className="w-[250px] h-[500px] border relative rounded-2xl overflow-hidden">
        <Image source={Logo} style={{ width: "100%", height: "100%" }} />

        <LinearGradient
          colors={["transparent", "rgba(0,0,0,0.7)"]}
          style={{
            position: "absolute",
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
          }}
        />
        <View className="absolute left-5 right-5 bottom-5">
          <Text className="text-4xl font-bold text-white">Title</Text>
          <Text className="text-md text-gray-400">
            This is the description of the following image
          </Text>
        </View>
      </View>
    </View>
  );
};

export default Home;
