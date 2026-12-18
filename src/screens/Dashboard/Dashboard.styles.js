import { StyleSheet } from 'react-native';

const styles = StyleSheet.create({

  container: {
    flex: 1,
    backgroundColor: '#121212',
  },

//   content: {
//     padding: 16,
//     flexGrow: 1,
//   },
    statsContainer: {
    marginTop: 20,
    gap: 12,
    },

    statsRow: {
    flexDirection: 'row',
    gap: 12,
    },

  title: {
    fontSize: 26,
    fontWeight: 'bold',
    color: '#FFFFFF',
  },

  subtitle: {
    fontSize: 16,
    color: '#A1A1AA',
    marginTop: 5,
  },

  quickActionsContainer: {
  marginTop: 25,
},

sectionHeader: {
  flexDirection: 'row',
  alignItems: 'center',
  gap: 10,
  marginBottom: 15,
},

sectionIndicator: {
  width: 4,
  height: 22,
  borderRadius: 5,
  backgroundColor: '#F97316',
},

sectionTitle: {
  fontSize: 20,
  fontWeight: 'bold',
  color: '#FFFFFF',
},

quickActionsRow: {
  flexDirection: 'row',
  gap: 10,
},

recentPaymentsContainer: {
  marginTop: 25,
  marginBottom: 20,
},

paymentHeader: {
  flexDirection: 'row',
  alignItems: 'center',
  justifyContent: 'space-between',
  marginBottom: 15,
},

paymentHeaderLeft: {
  flexDirection: 'row',
  alignItems: 'center',
  gap: 10,
  flex: 1,
},

viewAllButton: {
  flexDirection: 'row',
  alignItems: 'center',
  gap: 3,
},

viewAllText: {
  fontSize: 13,
  fontWeight: '600',
  color: '#F97316',
},

paymentList: {
  backgroundColor: '#242424',
  borderRadius: 15,
  borderWidth: 1,
  borderColor: '#333333',
  paddingHorizontal: 14,
},

paymentDivider: {
  height: 1,
  backgroundColor: '#383838',
},

});

export default styles;