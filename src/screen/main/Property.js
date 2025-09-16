import { ScrollView,View } from "react-native"
import Booknow from"../property/Booknow";
import Burjroyal from"../property/Burjroyal";
import Amenities from"../property/Amenities";
import Location from"../property/Location";
import Additionalinformation from "../property/Additionalinformation";



const Property =()=>{
    return(
        <View>
            <ScrollView>
                <Booknow />
                 <Burjroyal />
                  <Amenities />
                  <Location/>
                <Additionalinformation />
            
            
                
    
            
            </ScrollView>


        </View>
    )
}

export default Property;