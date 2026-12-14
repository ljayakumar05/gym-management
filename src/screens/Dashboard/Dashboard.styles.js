import { StyleSheet } from 'react-native';
import COLORS from '../../constants/colors';

const styles = StyleSheet.create({

  container: {
    flex: 1,
    backgroundColor: COLORS.background,
    justifyContent: 'center',
    alignItems: 'center',
  },

  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: COLORS.white,
  },

  subtitle: {
    fontSize: 16,
    color: COLORS.primary,
    marginTop: 10,
  },

});

export default styles;