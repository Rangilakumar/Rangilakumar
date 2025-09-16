import {ScrollView, View } from "react-native"
import Join from "../menu/Join";
import Menu from "../menu/Menu";

const Menu =()=>{
    return(
        <View>
            <ScrollView>
                <Join />
                <Menu />
            </ScrollView>


        </View>
    )
}

export default Menu;