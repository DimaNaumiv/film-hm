import SerialList from '@/components/serialList';
import SetSerialCom from '@/components/setSerial';
import { AppStyle } from '@/styleCom/AppStyle';
import { serialType } from '@/type/seriakType';
import { useState } from 'react';
import { View,Text,ScrollView } from 'react-native';
export default function App(){
  const [serial,setSerial] = useState<serialType>({name:'',about:'',type:'film',id:0})
  const [serlist,setSerlist] = useState<serialType[]>([]);
  return(
    <ScrollView>
      <View style={AppStyle.box}>
      <Text style={AppStyle.text}>Film adder</Text>
      <SetSerialCom setSerial={setSerial} setSerlist={setSerlist}/>
    </View>
    <SerialList serlist={serlist}></SerialList>
    </ScrollView>
  )
}