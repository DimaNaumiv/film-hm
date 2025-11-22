import { serialType } from "@/type/seriakType";
import { Serial } from "./serial";
import React from "react";
import { FlatList, View,Text } from "react-native";
import { ListStyle } from "@/styleCom/ListStyle";
const SerialList = ({serlist}:{serlist:serialType[]})=>{
return(
    <View style={ListStyle.box}>
        <Text style={ListStyle.text}>Your films and serials:</Text>
        <FlatList data={serlist} keyExtractor={(k)=>k.id.toString()} renderItem={data =>
            <Serial serial={data.item}></Serial>
        }>
        </FlatList>
    </View>
)
}
export default SerialList;