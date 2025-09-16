import {ScrollView, View } from "react-native"
import Helicoptertour from "../tours/Helicoptertour";
import Justride from "../tours/Justride";
import Search from "../tours/Search";

const Tours =()=>{
    return(
        <View>
            <ScrollView>
                <Justride />
                 <Search />
                <Helicoptertour/>
            
        
            </ScrollView>


        </View>
    )
}

export default Tours;