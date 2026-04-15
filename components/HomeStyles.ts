import { StyleSheet, Dimensions } from 'react-native';

const { width, height } = Dimensions.get('window');

export default StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: '#0A0E1A',
  },

  bgLayer1: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: '#0A0E1A',
  },

  bgLayer2: {
    ...StyleSheet.absoluteFillObject,
  },

  bgLayer3: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    height: height * 0.45,
    backgroundColor: '#070B14',
  },

  circle: {
    position: 'absolute',
    borderRadius: 999,
    opacity: 0.08,
  },

  circleTopRight: {
    width: 320,
    height: 320,
    backgroundColor: '#4A7CFF',
    top: -100,
    right: -80,
  },

  circleBottomLeft: {
    width: 260,
    height: 260,
    backgroundColor: '#00C9A7',
    bottom: 100,
    left: -100,
  },

  circleMid: {
    width: 180,
    height: 180,
    backgroundColor: '#4A7CFF',
    top: height * 0.38,
    right: -40,
    opacity: 0.05,
  },

  scrollContent: {
    flexGrow: 1,
    paddingTop: 60,
    paddingBottom: 40,
    paddingHorizontal: 24,
  },

  topSection: {
    alignItems: 'center',
    marginBottom: 32,
  },

  badge: {
    flexDirection: 'row',
    alignItems: 'center',
  },

  badgeDot: {
    width: 7,
    height: 7,
    borderRadius: 4,
    backgroundColor: '#4A7CFF',
  },

  badgeText: {
    color: '#8AABFF',
  },

  title: {
    fontSize: 48,
    color: '#fff',
    textAlign: 'center',
  },

  titleAccent: {
    color: '#4A7CFF',
  },

  icon360Wrapper: {
    alignItems: 'center',
    justifyContent: 'center',
  },

  icon360Ring: {
    position: 'absolute',
    width: 90,
    height: 90,
    borderRadius: 45,
    borderWidth: 2,
  },

  icon360Text: {
    color: '#4A7CFF',
  },

  descCard: {
    padding: 20,
  },

  cardAccentLine: {
    width: 40,
    height: 3,
    backgroundColor: '#00C9A7',
  },

  descTitle: {
    color: '#fff',
  },

  descText: {
    color: '#aaa',
  },

  statsRow: {
    flexDirection: 'row',
  },

  statItem: {
    flex: 1,
    alignItems: 'center',
  },

  statDivider: {
    width: 1,
    height: 36,
  },

  statNumber: {
    color: '#4A7CFF',
  },

  statLabel: {
    color: '#aaa',
  },

  btnWrapper: {
    alignItems: 'center',
  },

  btn: {
    backgroundColor: '#4A7CFF',
    padding: 20,
    borderRadius: 20,
    width: width - 48,
    alignItems: 'center',
  },

  btnLabel: {
    color: '#fff',
    fontSize: 18,
  },
});