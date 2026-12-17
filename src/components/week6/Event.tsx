import React, { useEffect, useState } from "react";
import { FlatList, Image, Text, View } from "react-native";

export default function Event(props: any) {
  const [onlineEvents, setOnlineEvents] = useState<any[]>([]);

  const loadOnlineEvents = async () => {
    try {
      const response = await fetch(
        "https://raw.githubusercontent.com/arc6828/myreactnative/master/assets/json/events.json"
      );
      const data = await response.json();
      console.log("Load Events : ", data);
      setOnlineEvents(data);
    } catch (error) {
      console.error("ERROR : ", error);
    }
  };

  useEffect(() => {
    loadOnlineEvents();
  }, []);

  return (
    <View style={props.style}>
      <Text style={{ fontSize: 20 }}>Up Coming Events</Text>
      <Text style={{ color: "grey", marginBottom: 10 }}>
        What's the Worst That Could Happend
      </Text>

      <FlatList
        horizontal={true}
        data={onlineEvents}
        keyExtractor={(item: any) => item.id}
        renderItem={({ item }: any) => {
          return (
            <View style={{ marginRight: 15, width: 260 }}>
              <Image
                style={{
                  width: 260,
                  height: 140,
                  borderTopLeftRadius: 10,
                  borderTopRightRadius: 10,
                }}
                source={{ uri: item.uri }}
              />
              <View
                style={{
                  flexDirection: "row",
                  backgroundColor: "white",
                  borderBottomLeftRadius: 10,
                  borderBottomRightRadius: 10,
                  borderWidth: 1,
                  borderColor: "#dddddd",
                }}
              >
                <View style={{ padding: 10, justifyContent: "center" }}>
                  <Text
                    style={{ fontSize: 14, color: "red", textAlign: "center" }}
                  >
                    {item.month}
                  </Text>
                  <Text
                    style={{ fontSize: 16, color: "grey", textAlign: "center" }}
                  >
                    {item.date}
                  </Text>
                </View>

                <View style={{ padding: 10, flex: 1 }}>
                  <Text
                    style={{ fontSize: 16, color: "black" }}
                    numberOfLines={1}
                  >
                    {item.title}
                  </Text>
                  <Text
                    style={{ fontSize: 12, color: "grey" }}
                    numberOfLines={1}
                  >
                    {item.datetime}
                  </Text>
                  <Text
                    style={{ fontSize: 12, color: "grey" }}
                    numberOfLines={1}
                  >
                    {item.place}
                  </Text>
                </View>
              </View>
            </View>
          );
        }}
      />
    </View>
  );
}
