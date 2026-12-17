import React from 'react';
import { View, Text, ScrollView } from 'react-native';

import Header from '../../components/Header/Header';
import WelcomeBanner from '../../components/WelcomeBanner/WelcomeBanner';

import styles from './Dashboard.styles';

export default function DashboardScreen() {
  return (
    <View style={styles.container}>
 
      <Header />

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.content}
      >

         {/* <Text style={styles.title}>
          Welcome, Admin! 
         </Text>

       <Text style={styles.subtitle}>
          Here's your gym overview today.
       </Text> */}

       <WelcomeBanner />

        {/* <WelcomeBanner /> */}

        {/* Statistics Cards */}

        {/* Quick Actions */}

        {/* Recent Payments */}

      </ScrollView>

    </View>
  );
}




// import React from 'react';
// import { View, Text } from 'react-native';
// import styles from './Dashboard.styles';

// import Header from '../../components/Header/Header';

// export default function DashboardScreen() {
//   return (
//     <View style={styles.container}>
//       <Header />

//       <Text style={styles.title}>
//         Welcome, Admin! JAI 
//       </Text>

//       <Text style={styles.subtitle}>
//         JASWA FITNESS GYM
//       </Text>

//     </View>
//   );
// }