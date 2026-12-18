import { StyleSheet } from 'react-native';
import COLORS from '../../constants/colors';

const styles = StyleSheet.create({

  container: {
  paddingHorizontal: 25,
  paddingVertical: 20,
},

  keyboardContainer: { 
  flex: 1,
  backgroundColor: COLORS.background,
},

 scrollContainer: { 
  flexGrow: 1,
  justifyContent: 'center',
},

  loginLogo: {
    width: 150,
    height: 150,
    alignSelf: 'center',
    marginBottom: 10,
  },

  title: {
    fontSize: 32,
    fontWeight: 'bold',
    color: COLORS.white,
    textAlign: 'center',
  },

  subtitle: {
    fontSize: 16,
    color: COLORS.textSecondary,
    textAlign: 'center',
    marginTop: 10,
    marginBottom: 40,
  },

  label: {
    fontSize: 14,
    color: COLORS.white,
    marginBottom: 8,
  },

  input: {
    backgroundColor: COLORS.card,
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: 10,
    padding: 15,
    color: COLORS.white,
    fontSize: 16,
    marginBottom: 20,
  }, 

  button: {
    backgroundColor: COLORS.primary,
    padding: 16,
    borderRadius: 10,
    alignItems: 'center',
    marginTop: 10,
  },

  buttonText: {
    color: COLORS.white,
    fontSize: 16,
    fontWeight: 'bold',
  },
});

export default styles;