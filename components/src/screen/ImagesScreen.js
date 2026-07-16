import React, { useState } from "react";
import { View, Text, TouchableOpacity, Button } from "react-native";
import Images from "../components/Image";
import Alerts from "../components/Alerts";
import Control from "../components/RefreshControl";

const InfoScreen = ({navigation}) => {

    return ( <>
    <Text>Componente 1</Text>
    <Images />
    <Alerts />
    <Control />
        <Button title="Ir a la pantalla 2" onPress={() => navigation.navigate("Touch")}/>
    </>
    );
};


export default InfoScreen;
