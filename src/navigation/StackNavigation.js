import * as React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import HomeScreen from '../screen/main/HomeScreen';
import Properties from '../screen/main/Properties';
import About from '../screen/main/About'
import Menu from '../screen/menu/Menu';
import Home from '../screen/main/HomeScreen';
import Property from '../screen/main/Property';
import Tours from '../screen/main/Tours';
import Tour from '../screen/main/Tour';
import Contact from '../screen/main/Contact';


const Stack = createNativeStackNavigator();

 const StackNavigation = () => {
    

    return (
        <NavigationContainer>
            <Stack.Navigator initialRouteName="Home">
                <Stack.Screen name="Home" component={HomeScreen} />         
                 <Stack.Screen name ="about" component={About}/> 
                <Stack.Screen name ="properties" component={Properties}/>
                 <Stack.Screen name ="property" component={Property}/>
                <Stack.Screen name="tours" component={Tours}/>
                <Stack.Screen name="tour" component={Tour}/>
                <Stack.Screen name="contact" component={Contact}/> 
                <Stack.Screen name="menu"  component={Menu}/>

            </Stack.Navigator>
        </NavigationContainer>
    )
}

export default StackNavigation;