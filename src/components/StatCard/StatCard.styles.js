import { StyleSheet } from 'react-native';

const styles = StyleSheet.create({

  card: {
    flex: 1,
    backgroundColor: '#242424',
    borderRadius: 15,
    padding: 15,
    borderWidth: 1,
    borderColor: '#333333',
    margin: 2,
  },

  iconContainer: {
    width: 42,
    height: 42,
    borderRadius: 10,
    justifyContent: 'center', 
    alignItems: 'center',
    marginBottom: 12,
  },

  title: {
    fontSize: 14,
    color: '#A1A1AA',
    marginBottom: 5,
  },

  value: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#FFFFFF',
  },

});

export default styles;