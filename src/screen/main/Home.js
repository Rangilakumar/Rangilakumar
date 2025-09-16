import { ScrollView, View } from "react-native"

import Discover from "../home/Discover";
import Exploreourhome from "../home/Exploreourhome";
import Findproperty from "../home/Booknexttrip";
import Learnmore from "../home/Learnmore";
import Review from "../home/Review";
import Reviews from "../home/Reviews";
const Home =()=>{
    return(
        <View>

 <ScrollView>
                <Discover/>
                <Exploreourhome/>
                <Findproperty/>
                <Learnmore/>
                <Review/>
                <Reviews/>
            </ScrollView>
        </View>
    )
}

export default Home;