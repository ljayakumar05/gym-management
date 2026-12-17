import { StyleSheet } from 'react-native';

const styles = StyleSheet.create({

  tabBar: {
    backgroundColor: '#1C1C1C',
    borderTopWidth: 1,
    borderTopColor: '#333333',
    paddingTop: 6,
    marginBottom: 8,
  },

  tabItem: {
    paddingVertical: 4,
  },

  tabLabel: {
    fontSize: 11,
    fontWeight: '600',
  },

  iconContainer: {
    width: 48,
    height: 32,
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 10,
  },

  activeIconContainer: {
    backgroundColor: '#F97316',
  },

});

export default styles;