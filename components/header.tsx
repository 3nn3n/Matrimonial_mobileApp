import { StyleSheet, Text, View, Image } from 'react-native'
import React from 'react'
import { SafeAreaView } from 'react-native-safe-area-context'
import { useSegments } from 'expo-router'

export default function Header() {
  const segments = useSegments()
  
  const getTabName = () => {
    const tabSegment = segments[segments.length - 1] || "index"
    switch (tabSegment) {
      case "index": return "Matches"
      case "(tabs)": return "Matches"
      case "activity": return "Activity"
      case "messenger": return "Messenger"
      default: return tabSegment
    }
  }

  return (
    <SafeAreaView style={{ flexDirection: "row", justifyContent: "space-between", alignItems: "center", paddingHorizontal: 16, paddingVertical: 8 }}>
      <Image source={require("../assets/icon.png")} style={{ width: 40, height: 40, borderRadius: 20 }} />
      <View>
        <Text>{getTabName()}</Text>
      </View>
      <View>
        <Text>Profile</Text>
      </View>
    </SafeAreaView>
  )
}

const styles = StyleSheet.create({})