import React, {useState} from 'react'
import { Text, View, Button, ScrollView } from 'react-native'

export default function App(){
  const [cart,setCart] = useState<any[]>([])
  const add = (p:any)=> setCart(c=>[...c, p])
  return (
    <ScrollView contentContainerStyle={{flexGrow:1,padding:16}}>
      <Text style={{fontSize:20,marginBottom:12}}>POS Móvil (Expo)</Text>
      <Button title="Agregar hamburguesa" onPress={()=>add({name:'Hamburguesa', price:18000})} />
      <View style={{marginTop:16}}>
        {cart.map((c,i)=>(<Text key={i}>{c.name} - ${c.price}</Text>))}
      </View>
    </ScrollView>
  )
}
