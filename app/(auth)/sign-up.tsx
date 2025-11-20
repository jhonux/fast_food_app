import {View, Text, Button} from 'react-native'
import {router} from "expo-router";
import React from "react";

const SignUp = () => {
  return (
    <View>
      <Text>sign-up</Text>
        <Button title="Sair" onPress={() => router.push("/sign-in")} />
    </View>
  )
}

export default SignUp