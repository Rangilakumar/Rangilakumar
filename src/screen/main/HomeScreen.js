import React from 'react';
import { View, Text, Button, StyleSheet, ScrollView } from 'react-native';
import Learnmore from '../home/Learnmore'
import Findproperty from '../home/Booknexttrip'

import Exploreourhome from '../home/Exploreourhome'
import Review from '../home/Review'
import Discover from '../home/Discover'
import Reviews from '../home/Reviews'
import Aboutus from '../about/Aboutus'
import Insertcouple from '../about/Insertcouple'
import Usptitle from '../about/Usptitle'
import Viewstays from '../about/Viewstays'
import Bookyourstay from '../properties/Bookyourstay'
import Seeavaikabilit from '../properties/Seeavaikability'
import Findlocation from '../properties/Findlocation'
import Booknow from '../property/Booknow'
import Burjroyal from '../property/Burjroyal'
import Amenities from '../property/Amenities'
import Location from '../property/Location'
import Additionalinformation from '../property/Additionalinformation'
import Justride from '../tours/Justride'
import Search from '../tours/Search'
import Helicoptertour from '../tours/Helicoptertour'
import Seemore from '../tour/Seemore'
import Desertcamp from '../tour/Desertcamp'
import Backtosearch from '../tour/Backtosearch'
import Askedquestion from '../contact/Askedquestion'
import Getintuch from '../contact/Getintuch'
import Googlemap from '../contact/Googlemap'
import Menu from '../menu/Menu'
import About from './About';
import Properties from './Properties';
import property from './Property';
import Property from './Property';
import Home from '../main/Home';
import Booknexttrip from '../home/Booknexttrip';


const HomeScreen = ({ navigation }) => {
  return (
    <ScrollView contentContainerStyle={{paddingBottom:50}}>
      <View style={styles.container}>
        <Booknexttrip/>
          <Exploreourhome/>
          <Review/>
        <Learnmore/>
        <Discover/>
        <Reviews/>
        
        
      
        
      
      </View>
  
    </ScrollView>

  );
};

export default HomeScreen;

const styles = StyleSheet.create({
  container: { flex: 1, alignItems: 'center', justifyContent: 'center' },
});
