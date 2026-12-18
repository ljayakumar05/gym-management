 import { StyleSheet } from 'react-native';
 import COLORS from '../../constants/colors';
 
 const styles = StyleSheet.create({
 
   header: {
     flexDirection: 'row',
     alignItems: 'center',
     justifyContent: 'space-between',
     backgroundColor: '#121212',
     paddingHorizontal: 36,
     paddingVertical: 12,
     marginTop: 5,
     borderBottomWidth: 1,
     borderBottomColor: '#242424',
   },
 
   leftSection: {
     flex: 1,
     flexDirection: 'row',
     alignItems: 'center',
   },
 
   logo: {
     width: 50,
     height: 50,
     resizeMode: 'contain',
   },
 
   divider: {
     width: 1,
     height: 35,
     backgroundColor: '#555555',
     marginHorizontal: 12,
   },
 
   titleContainer: {
     flex: 1,
   },
 
   title: {
     fontSize: 17,
     fontWeight: 'bold',
     color: '#FFFFFF',
   },
 
   highlight: {
     color: '#F97316',
   },
 
   subtitle: {
     fontSize: 13,
     color: '#A1A1AA',
     marginTop: 3,
   },
 
   notificationButton: {
     position: 'relative',
     padding: 8,
     marginLeft: 8,
   },
 
   notificationDot: {
     position: 'absolute',
     top: 7,
     right: 7,
     width: 9,
     height: 9,
     borderRadius: 5,
     backgroundColor: '#F97316',
   },
 
 });
 
 
 export default styles;