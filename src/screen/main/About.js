import { ScrollView, View } from "react-native"

import Aboutus from "../about/Aboutus";
import Insertcouple from "../about/Insertcouple";
import Usptitle from "../about/Usptitle";
import Viewstays from "../about/Viewstays";

const About =()=>{
    return(
        <View>

 <ScrollView>
                <Aboutus/>
                <Insertcouple />
                <Usptitle />
                <Viewstays />
            </ScrollView>
        </View>
    )
}

export default About;