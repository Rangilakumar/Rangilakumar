import {ScrollView, View } from "react-native"

import Askedquestion from "../contact/Askedquestion";
import Getintuch from "../contact/Getintuch";
import Googlemap from "../contact/Googlemap";

const Contact =()=>{
    return(
        <View>
            <ScrollView>
                <Askedquestion />
                <Getintuch />
                <Googlemap />
            </ScrollView>


        </View>
    )
}

export default Contact;