import { StyleSheet } from 'react-native';

const styles = StyleSheet.create({

  paymentItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 14,
    gap: 12,
  },

  avatar: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: '#F9731620',
    justifyContent: 'center',
    alignItems: 'center',
  },

  avatarText: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#F97316',
  },

  memberDetails: {
    flex: 1,
    gap: 5,
  },

  memberName: {
    fontSize: 15,
    fontWeight: '600',
    color: '#FFFFFF',
  },

  paymentDate: {
    fontSize: 12,
    color: '#A1A1AA',
  },

  paymentDetails: {
    alignItems: 'flex-end',
    gap: 5,
  },

  amount: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#22C55E',
  },

  statusContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },

  status: {
    fontSize: 11,
    color: '#22C55E',
  },

});

export default styles;