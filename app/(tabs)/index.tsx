import { supabase } from "@/utils/supabase";
import React, { useEffect, useState } from "react";
import { Text, View } from "react-native";

const Home = () => {
  const [payload, setPayload] = useState<any>(null);
  useEffect(() => {
    const channel = supabase
      .channel("wokwi-data")
      .on(
        "postgres_changes",
        {
          event: "*", // or 'INSERT' | 'UPDATE' | 'DELETE'
          schema: "public",
          table: "ESP_DATA",
        },
        (payload) => {
          console.log("Change received!", payload);
          setPayload(payload);
        },
      )
      .subscribe();

    return () => {
      supabase.removeChannel(channel);
    };
  }, []);

  // const [todos, setTodos] = useState([]);
  // useEffect(() => {
  //   const getTodos = async () => {
  //     try {
  //       const { data: todos, error } = await supabase.from("todos").select();

  //       if (error) {
  //         console.error("Error fetching todos:", error.message);
  //         return;
  //       }
  //       if (todos && todos.length > 0) {
  //         setTodos(todos);
  //       }
  //     } catch (error) {
  //       console.error("Error fetching todos:", error.message);
  //     }
  //   };
  //   getTodos();
  // }, []);

  return (
    <View className="flex-1 items-center justify-center relative  w-full h-full">
      <Text>{JSON.stringify(payload)}</Text>
    </View>
  );
};

export default Home;
