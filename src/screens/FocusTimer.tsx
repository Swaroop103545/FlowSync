import { View, Text } from 'react-native'
import React, { useEffect, useState } from 'react'

const FocusTimer = () => {
  const [minutes, setMinutes] = useState(0)
  const [seconds, setSeconds] = useState(0)
  const [hours, setHours] = useState(0)

  useEffect(() => {
    // 1. Start the timer
    const timer = setTimeout(() => {
      setSeconds(seconds+1);
    }, 3000);

    // 2. Return cleanup function (runs if component unmounts)
    return () => clearTimeout(timer);
  }, []); // Empty dependency array means it runs once on mount

  return (
    <View style={{alignItems: 'center'}}>
      <Text>Focus Timer</Text>

      <Text>{seconds}</Text>
    </View>
  )
}

export default FocusTimer