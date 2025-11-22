import { StyleSheet } from "react-native";

export const SetSerialStyle = StyleSheet.create({
    box:{
        alignItems:'center',
        backgroundColor:'rgba(51, 51, 51, 1)',
        borderRadius:15,
        padding: 5,
    },
    button:{
        backgroundColor:'rgba(0, 132, 209, 1)',
        width:150,
        height:40,
        borderRadius:10,
        borderColor:'rgb(255,255,255)',
        alignItems:'center',
        justifyContent:'center',
        marginTop:10
    },
    input:{
        backgroundColor:'rgba(146, 146, 146, 1)',
        borderRadius:5,
        width:190,
        marginTop:10,
        fontSize:22,
        color:'rgb(255,255,255)',
        height:55,
        textAlign:'center'
    },
    text:{
        alignSelf:'flex-start',
        color:'rgba(0, 0, 0, 1)',
        marginTop:20,
        marginLeft:2,
        fontSize:22,
        backgroundColor:'rgba(238, 238, 238, 1)',
        width:188,
        borderRadius:10,
        paddingLeft:5
    }
    ,
    buttonText:{
        backgroundColor:'rgba(106, 176, 216, 1)',
        borderRadius:5,
        width:130,
        height:25,
        textAlign:'center',
        fontSize:17,
        fontWeight:'bold',
        color:'rgba(216, 216, 216, 1)'
    }
})