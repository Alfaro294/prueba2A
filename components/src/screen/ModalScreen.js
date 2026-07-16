import React, { useState } from "react";
import { View, Text, TouchableOpacity, Button } from "react-native";
import MD from "../components/Modal";
import TextInputExample from "../components/InputText";
import But from "../components/Button";
const MoD = ({navigation}) => {

    return ( <>
    <Text>Componentes</Text>
    <MD />
    <TextInputExample />
    <But />
        <Button title="Ir a la pantalla 2" onPress={() => navigation.navigate("Touch")}/>
    </>
    );
};


export default MoD;
