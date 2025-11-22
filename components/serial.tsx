import { SerialStyle } from "@/styleCom/SerialStyle"
import { serialType } from "@/type/seriakType"
import { View,Text, TextInput } from "react-native"


export const Serial = ({serial}:{serial:serialType})=>{
    return(
        <View style={serial.type==='Film'?SerialStyle.boxF:SerialStyle.boxS}>
            <View style={SerialStyle.bg}>
                <Text style={SerialStyle.text}>{serial.type}: {serial.name}</Text>
                <Text style={SerialStyle.text}>is about: {serial.about}</Text>
            </View>
        </View>
    )
}