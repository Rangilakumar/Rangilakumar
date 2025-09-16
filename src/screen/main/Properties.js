import { ScrollView, View } from "react-native"
import Third from "../properties/Bookyourstay";
import Third2 from "../properties/Findlocation";
import Third1 from "../properties/Seeavaikability";
import Additionalinformation from "../property/Additionalinformation";
import Amenities from "../property/Amenities";
import Booknow from "../property/Booknow";
import Bookyourstay from "../properties/Bookyourstay";
import Findlocation from "../properties/Findlocation";
import Seeavaikability from "../properties/Seeavaikability";

const Properties = () => {
    return (
        <View>
            <ScrollView>
                <Bookyourstay/>
                <Seeavaikability />
                 <Findlocation />
            </ScrollView>




        </View>
    )
}

export default Properties;