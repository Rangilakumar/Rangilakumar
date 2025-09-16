import {ScrollView, View } from "react-native"

import Backtosearch from "../tour/Backtosearch";
import Desertcamp from "../tour/Desertcamp";
import Seemore from "../tour/Seemore";

const Tour =()=>{
    return(
        <View>
            <ScrollView>
                <Seemore />
                 <Desertcamp />
                <Backtosearch />
                
            
            </ScrollView>


        </View>
    )
}

export default Tour;