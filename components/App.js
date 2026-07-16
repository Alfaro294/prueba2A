import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View } from 'react-native';
import Image from './src/screen/ImagesScreen';
import Alerts from './src/components/Alerts'
import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import Touch from './src/screen/TouchableHighlightScreen';
import MD from './src/screen/ModalScreen';
const Stack = createNativeStackNavigator();

export default function App() {
  return (
    <>
    <NavigationContainer>
      <Stack.Navigator initialRouteName='Image'>
        <Stack.Screen name="Image" component = {Image}/>
                <Stack.Screen name="Touch" component = {Touch}/>
                                <Stack.Screen name="MD" component = {MD}/>

      </Stack.Navigator>
    </NavigationContainer>
    </>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#f3edcd',
    alignItems: 'center',
    justifyContent: 'center',
  },
});
