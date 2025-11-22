import { SetSerialStyle } from "@/styleCom/SetSerial";
import { serialType } from "@/type/seriakType";
import React, { useState } from "react";
import { Text, TextInput, TouchableOpacity, View } from "react-native";

type SetSerialType = React.Dispatch<React.SetStateAction<serialType>>;
type AddToListType = React.Dispatch<React.SetStateAction<serialType[]>>

const SetSerialCom = ({setSerial,setSerlist}:{setSerial:SetSerialType,setSerlist:AddToListType})=>{
    const [name , setName] = useState('');
    const [type , setType] = useState<'Film'|'Serial'|''>('');
    const [typeInput,setTypeinpurt] = useState<string>('')
    const [about , setAbout] = useState('');

    const hendler = (name_t?:string|'',type_t?:string|'',about_t?:string|'')=>{
        if(name_t){
            setSerial(p=>({...p,name:name_t}));
            setName(name_t)
        }
        else if(type_t===''){
            setTypeinpurt('')
        }
        
        if(type_t){
            setTypeinpurt(type_t)
            if(type_t.toLowerCase() === 'film'||type_t.toLowerCase() === 'serial'){
                setSerial(p=>({...p,type:type_t.toLowerCase()==='film'?'Film':'Serial'}));
                setType(type_t.toLowerCase()==='film'?'Film':'Serial');
            }
        }else if(type_t===''){
            setTypeinpurt('')
        }

        if(about_t){
            setSerial(p=>({...p,about:about_t}));
            setAbout(about_t)
        }
        else if(type_t===''){
            setTypeinpurt('')
        }
    }

    return(
        <View style={SetSerialStyle.box}>
            <Text style={SetSerialStyle.text}>Input type:</Text>
            <TextInput style={SetSerialStyle.input} value={typeInput} onChangeText={(text)=>hendler(undefined,text,undefined)}></TextInput>
            <Text style={SetSerialStyle.text}>Input name of film/serial:</Text>
            <TextInput style={SetSerialStyle.input} value={name} onChangeText={(text)=>hendler(text,undefined,undefined)}></TextInput>
            <Text style={SetSerialStyle.text}>About what this film is?</Text>
            <TextInput style = {SetSerialStyle.input} value={about} onChangeText={(text)=>hendler(undefined,undefined,text)}></TextInput>
            <TouchableOpacity style={SetSerialStyle.button} onPress={()=>{
        if(name!==''&&about!=='' && type!==''){
            const _id = Date.now()
            setSerial(p=>({...p,id:_id}))
            setSerlist(ps => [...ps,{name:name,about:about,type:type,id:_id}])
            setName('')
            setAbout('')
            setType('')
            setTypeinpurt('')
        }
        return
            }}><Text style={SetSerialStyle.buttonText}>Add film/serial</Text></TouchableOpacity>
        </View>
    )
}
export default SetSerialCom;