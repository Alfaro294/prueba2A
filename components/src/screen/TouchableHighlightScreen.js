import React, { useState } from "react";
import { View, Text, TouchableOpacity, Button } from "react-native";
import TouchableHighlight from "../components/TouchableHighlight";
import Switches from "../components/Switch";
import List from "../components/SectionList";
import Scroll from "../components/ScrollView";

const Touch = ({navigation}) => {

    return ( <>
    <Text>Componente 1</Text>
    <TouchableHighlight />
    <Switches />
    <List />
    <Scroll />
        <Button title="Ir a la pantalla 1" onPress={() => navigation.navigate("MD")}/>
    </>
    );
};


export default Touch;
