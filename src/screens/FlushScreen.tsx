import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  SafeAreaView,
  StatusBar,
  Image,
  ImageBackground,
} from 'react-native';
import { Feather, MaterialCommunityIcons } from '@expo/vector-icons';

const FlushScreen = () => {
  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" />
      
      {/* Header */}
      <View style={styles.header}>
        <View style={styles.profileImagePlaceholder}>
          {/* Mocking profile image with an icon if actual image isn't available */}
          <Image 
            source={{ uri: 'https://i.pravatar.cc/100?img=5' }} 
            style={styles.profileImage}
          />
        </View>
        <Text style={styles.headerTitle}>Luminous Habit</Text>
        <TouchableOpacity>
          <Feather name="settings" size={22} color="#1C4863" />
        </TouchableOpacity>
      </View>

      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollContent}>
        
        {/* Main Card */}
        <View style={styles.mainCard}>
          <View style={styles.mainCardContent}>
            <View>
              <Text style={styles.lastFlushLabel}>Last Flush</Text>
              <Text style={styles.lastFlushTime}>2h 15m ago</Text>
              <Text style={styles.feelingText}>Feeling lighter ✨</Text>
            </View>
            <TouchableOpacity style={styles.addButton}>
              <Feather name="plus" size={32} color="#FFFFFF" />
            </TouchableOpacity>
          </View>
          
          {/* Bottom section with fake pink wave bg */}
          <View style={styles.mainCardBottom}>
            <View style={styles.progressBarBg}>
              <View style={styles.progressBarFill} />
            </View>
            <View style={styles.progressTextRow}>
              <Text style={styles.dailyGoalLabel}>Daily Goal</Text>
              <Text style={styles.dailyGoalValue}>2/3 Recorded</Text>
            </View>
          </View>
        </View>

        {/* Weekly Trends Header */}
        <View style={styles.trendsHeader}>
          <Text style={styles.sectionTitle}>Weekly Flush Trends</Text>
          <View style={styles.toggleContainer}>
            <TouchableOpacity style={[styles.toggleBtn, styles.toggleBtnActive]}>
              <Text style={styles.toggleBtnTextActive}>Details</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.toggleBtn}>
              <Text style={styles.toggleBtnText}>Stats</Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* Trend Cards */}
        <View style={styles.trendCardsContainer}>
          {/* Urgent Card */}
          <TouchableOpacity style={styles.trendCard}>
            <View style={[styles.trendCardLeftEdge, { backgroundColor: '#FFB8D2' }]} />
            <View style={styles.trendCardContent}>
              <View style={styles.trendCardLeft}>
                <View style={[styles.trendIconCircle, { backgroundColor: '#F8DEE6' }]}>
                  <Text style={{ color: '#A53453', fontWeight: '800', fontSize: 16 }}>!</Text>
                </View>
                <View>
                  <Text style={styles.trendTitle}>Urgent</Text>
                  <Text style={styles.trendSubtitle}>10:15 AM</Text>
                </View>
              </View>
              <Feather name="chevron-right" size={20} color="#C4C4C4" />
            </View>
          </TouchableOpacity>

          {/* Routine Card */}
          <TouchableOpacity style={styles.trendCard}>
            <View style={[styles.trendCardLeftEdge, { backgroundColor: '#FFB8D2' }]} />
            <View style={styles.trendCardContent}>
              <View style={styles.trendCardLeft}>
                <View style={[styles.trendIconCircle, { backgroundColor: '#F2EFED' }]}>
                  <Feather name="sunrise" size={18} color="#6C5050" />
                </View>
                <View>
                  <Text style={styles.trendTitle}>Routine</Text>
                  <Text style={styles.trendSubtitle}>08:30 AM</Text>
                </View>
              </View>
              <Feather name="chevron-right" size={20} color="#C4C4C4" />
            </View>
          </TouchableOpacity>

          {/* Next Window Card */}
          <View style={styles.dashedCard}>
            <View style={styles.trendCardLeft}>
              <View style={[styles.trendIconCircle, { backgroundColor: 'transparent', borderWidth: 1, borderColor: '#D3D3D3' }]}>
                <Feather name="clock" size={18} color="#A3A3A3" />
              </View>
              <View>
                <Text style={styles.dashedTitle}>Next average window</Text>
                <Text style={styles.dashedSubtitle}>Est. 04:00 PM</Text>
              </View>
            </View>
          </View>
        </View>

        {/* Tip of the Day */}
        <View style={styles.tipCard}>
          <View style={styles.tipIconWrapper}>
            <MaterialCommunityIcons name="lightbulb-on" size={20} color="#454A23" />
          </View>
          <View style={styles.tipContent}>
            <Text style={styles.tipTitle}>TIP OF THE DAY</Text>
            <Text style={styles.tipText}>
              Incorporate <Text style={{ fontWeight: '700' }}>fiber-rich foods</Text> like lentils and berries into your next meal. Staying hydrated helps maintain a smooth rhythm!
            </Text>
          </View>
        </View>

        {/* Image Card */}
        <View style={styles.imageCardContainer}>
          <ImageBackground 
            source={{ uri: 'https://images.unsplash.com/photo-1490645935967-10de6ba17061?auto=format&fit=crop&q=80&w=600' }}
            style={styles.imageCard}
            imageStyle={{ borderRadius: 25 }}
          >
            <View style={styles.imageOverlay}>
              <Text style={styles.imageText}>Inspired by your progress today</Text>
            </View>
          </ImageBackground>
        </View>

        {/* Extra spacing for bottom nav */}
        <View style={{ height: 100 }} />
      </ScrollView>

      {/* Bottom Navigation Mock */}
      <View style={styles.bottomNav}>
        <TouchableOpacity style={styles.navItem}>
          <Feather name="calendar" size={24} color="#333" />
          <Text style={styles.navText}>Today</Text>
        </TouchableOpacity>
        
        <TouchableOpacity style={styles.navItem}>
          <View style={styles.activeNavIcon}>
            <MaterialCommunityIcons name="chart-bar" size={24} color="#7A394D" />
          </View>
          <Text style={styles.activeNavText}>Stats</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.navItem}>
          <Feather name="compass" size={24} color="#333" />
          <Text style={styles.navText}>Explore</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.navItem}>
          <Feather name="user" size={24} color="#333" />
          <Text style={styles.navText}>Profile</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FAFAFA',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingTop: 10,
    paddingBottom: 15,
  },
  profileImagePlaceholder: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#EBEBEB',
    overflow: 'hidden',
  },
  profileImage: {
    width: '100%',
    height: '100%',
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#1C4863',
  },
  scrollContent: {
    paddingHorizontal: 20,
    paddingTop: 10,
    paddingBottom: 20,
  },
  mainCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 30,
    overflow: 'hidden',
    marginBottom: 30,
    // Add shadow
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.04,
    shadowRadius: 10,
    elevation: 3,
  },
  mainCardContent: {
    padding: 24,
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  lastFlushLabel: {
    fontSize: 14,
    color: '#6B7A83',
    fontWeight: '500',
    marginBottom: 4,
  },
  lastFlushTime: {
    fontSize: 28,
    fontWeight: '800',
    color: '#121212',
    marginBottom: 6,
  },
  feelingText: {
    fontSize: 14,
    color: '#8A4A62',
    fontWeight: '600',
  },
  addButton: {
    width: 65,
    height: 65,
    borderRadius: 32.5,
    backgroundColor: '#82495E',
    justifyContent: 'center',
    alignItems: 'center',
  },
  mainCardBottom: {
    backgroundColor: '#FAEDF1', // Fake wave color
    paddingHorizontal: 24,
    paddingTop: 20,
    paddingBottom: 24,
    borderTopLeftRadius: 100, // To give a subtle curve effect
  },
  progressBarBg: {
    height: 8,
    backgroundColor: '#F3D9E1',
    borderRadius: 4,
    marginBottom: 10,
  },
  progressBarFill: {
    width: '66%',
    height: '100%',
    backgroundColor: '#FFA3C1',
    borderRadius: 4,
  },
  progressTextRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  dailyGoalLabel: {
    fontSize: 14,
    color: '#555',
    fontWeight: '500',
  },
  dailyGoalValue: {
    fontSize: 14,
    color: '#1A2935',
    fontWeight: '700',
  },
  trendsHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: '#1A1A1A',
  },
  toggleContainer: {
    flexDirection: 'row',
    backgroundColor: '#EBEBEB',
    borderRadius: 20,
    padding: 2,
  },
  toggleBtn: {
    paddingVertical: 6,
    paddingHorizontal: 16,
    borderRadius: 18,
  },
  toggleBtnActive: {
    backgroundColor: '#FFB8D2',
  },
  toggleBtnText: {
    fontSize: 13,
    fontWeight: '600',
    color: '#666',
  },
  toggleBtnTextActive: {
    fontSize: 13,
    fontWeight: '600',
    color: '#82495E',
  },
  trendCardsContainer: {
    gap: 12,
    marginBottom: 30,
  },
  trendCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 24,
    overflow: 'hidden',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.03,
    shadowRadius: 5,
    elevation: 2,
  },
  trendCardLeftEdge: {
    position: 'absolute',
    left: -10,
    width: 20,
    height: '100%',
    borderRadius: 10,
  },
  trendCardContent: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 14,
    paddingHorizontal: 16,
    paddingLeft: 24, // extra padding for left edge
  },
  trendCardLeft: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  trendIconCircle: {
    width: 46,
    height: 46,
    borderRadius: 23,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 16,
  },
  trendTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: '#111',
    marginBottom: 2,
  },
  trendSubtitle: {
    fontSize: 13,
    color: '#666',
    fontWeight: '500',
  },
  dashedCard: {
    borderWidth: 2,
    borderColor: '#E2E2E2',
    borderStyle: 'dashed',
    borderRadius: 24,
    paddingVertical: 14,
    paddingHorizontal: 24,
  },
  dashedTitle: {
    fontSize: 15,
    fontWeight: '500',
    color: '#A3A3A3',
    marginBottom: 2,
  },
  dashedSubtitle: {
    fontSize: 13,
    color: '#B0B0B0',
    fontWeight: '400',
  },
  tipCard: {
    backgroundColor: '#EEF0CA',
    borderRadius: 24,
    padding: 24,
    flexDirection: 'row',
    marginBottom: 25,
  },
  tipIconWrapper: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: '#D1D764', 
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 16,
  },
  tipContent: {
    flex: 1,
  },
  tipTitle: {
    fontSize: 14,
    fontWeight: '700',
    color: '#1A1A1A',
    marginBottom: 8,
  },
  tipText: {
    fontSize: 13,
    color: '#333333',
    fontWeight: '400',
    lineHeight: 22,
  },
  imageCardContainer: {
    height: 160,
    borderRadius: 25,
    overflow: 'hidden',
  },
  imageCard: {
    flex: 1,
    justifyContent: 'flex-end',
  },
  imageOverlay: {
    height: '100%',
    width: '100%',
    backgroundColor: 'rgba(0,0,0,0.1)',
    justifyContent: 'flex-end',
    padding: 20,
    borderRadius: 25,
  },
  imageText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '700',
    textShadowColor: 'rgba(0, 0, 0, 0.4)',
    textShadowOffset: { width: 0, height: 1 },
    textShadowRadius: 3,
  },
  bottomNav: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'flex-end',
    backgroundColor: '#F3F2F2',
    paddingVertical: 10,
    position: 'absolute',
    bottom: 0,
    width: '100%',
    paddingBottom: 25, 
    borderTopLeftRadius: 30,
    borderTopRightRadius: 30,
  },
  navItem: {
    alignItems: 'center',
    justifyContent: 'center',
    width: 70,
  },
  activeNavIcon: {
    backgroundColor: '#FFB8D2',
    width: 55,
    height: 55,
    borderRadius: 27.5,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 4,
  },
  activeNavText: {
    fontSize: 11,
    color: '#65233A',
    fontWeight: '700',
  },
  navText: {
    fontSize: 11,
    color: '#333',
    fontWeight: '600',
    marginTop: 4,
  },
});

export default FlushScreen;
