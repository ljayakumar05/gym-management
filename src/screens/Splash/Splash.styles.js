 import { StyleSheet } from 'react-native';
import COLORS from '../../constants/colors';

const styles = StyleSheet.create({

  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },

  content: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },

  logo: {
    width: 170,
    height: 170,
    marginBottom: 20,
    marginTop: 30,
  },

  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: COLORS.white,
    letterSpacing: 2,
    paddingTop: 10,
  },

  subtitle: {
    fontSize: 18,
    color: COLORS.textSecondary,
    marginTop: 10,
    paddingTop: 5,
  },

  loader: {
    marginTop: 40,
    paddingTop: 10,
  },

  version: {
    color: COLORS.textSecondary,
    fontSize: 12,
    textAlign: 'center',
    marginBottom: 40,
  },

});

export default styles;