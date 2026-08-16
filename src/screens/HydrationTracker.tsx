import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  SafeAreaView,
  StatusBar,
  Dimensions,
} from 'react-native';
import { Feather, MaterialCommunityIcons } from '@expo/vector-icons';

const { width } = Dimensions.get('window');

const HydrationTracker = () => {
  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" />
      
      {/* Header */}
      <View style={styles.header}>
        <View style={styles.headerLeft}>
          <Feather name="droplet" size={24} color="#3E5E7A" />
          <Text style={styles.headerTitle}>H2O Track</Text>
        </View>
        <TouchableOpacity>
          <Feather name="settings" size={22} color="#3E3E3E" />
        </TouchableOpacity>
      </View>

      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollContent}>
        
        {/* Main Progress Card */}
        <View style={styles.mainCard}>
          <TouchableOpacity style={styles.editIcon}>
            <Feather name="edit-2" size={16} color="#666" />
          </TouchableOpacity>
          
          {/* Circular Progress Mock */}
          <View style={styles.progressCircleContainer}>
            <View style={styles.progressCircleOuter}>
              {/* Fake water fill (a styled view at the bottom) */}
              <View style={styles.waterFill} />
              
              <View style={styles.progressTextContainer}>
                <Text style={styles.percentageText}>65%</Text>
                <Text style={styles.dailyGoalText}>of daily goal</Text>
              </View>
            </View>
          </View>

          <Text style={styles.greetingText}>Stay Refreshed!</Text>
          <Text style={styles.volumeText}>1,625ml / 2,500ml total</Text>
        </View>

        {/* Quick Add Buttons */}
        <View style={styles.quickAddContainer}>
          <TouchableOpacity style={styles.quickAddBtn}>
            <MaterialCommunityIcons name="glass-tulip" size={24} color="#3E5E7A" style={{ marginBottom: 4 }} />
            <Text style={styles.quickAddText}>250ml</Text>
          </TouchableOpacity>
          
          <TouchableOpacity style={styles.quickAddBtn}>
            <Text style={[styles.quickAddText, { marginTop: 28 }]}>500ml</Text>
          </TouchableOpacity>
          
          <TouchableOpacity style={styles.quickAddBtn}>
            <MaterialCommunityIcons name="bottle-wine-outline" size={24} color="#3E5E7A" style={{ marginBottom: 4 }} />
            <Text style={styles.quickAddText}>750ml</Text>
          </TouchableOpacity>
        </View>

        {/* Timeline Header */}
        <View style={styles.timelineHeader}>
          <Text style={styles.sectionTitle}>Hydration Timeline</Text>
          <View style={styles.timelineHeaderRight}>
            <TouchableOpacity style={styles.statsBtn}>
              <MaterialCommunityIcons name="chart-bar" size={16} color="#3E5E7A" />
              <Text style={styles.statsText}>Stats</Text>
            </TouchableOpacity>
            <TouchableOpacity>
              <Text style={styles.viewAllText}>View All</Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* Timeline Items */}
        <View style={styles.timelineList}>
          
          {/* Item 1 */}
          <View style={styles.timelineItem}>
            <View style={styles.timelineItemLeft}>
              <View style={[styles.iconCircle, { backgroundColor: '#DCEBFA' }]}>
                <Feather name="droplet" size={20} color="#3E5E7A" />
              </View>
              <View>
                <Text style={styles.itemTitle}>250ml Glass</Text>
                <Text style={styles.itemSubtitle}>Morning Routine</Text>
              </View>
            </View>
            <Text style={styles.itemTime}>8:00 AM</Text>
          </View>

          {/* Item 2 */}
          <View style={styles.timelineItem}>
            <View style={styles.timelineItemLeft}>
              <View style={[styles.iconCircle, { backgroundColor: '#FADEE2' }]}>
                <MaterialCommunityIcons name="glass-pint-outline" size={20} color="#A75764" />
              </View>
              <View>
                <Text style={styles.itemTitle}>500ml Bottle</Text>
                <Text style={styles.itemSubtitle}>After Workout</Text>
              </View>
            </View>
            <Text style={styles.itemTime}>10:30 AM</Text>
          </View>

          {/* Item 3 */}
          <View style={styles.timelineItem}>
            <View style={styles.timelineItemLeft}>
              <View style={[styles.iconCircle, { backgroundColor: '#E4E798' }]}>
                <MaterialCommunityIcons name="bottle-wine" size={20} color="#666A1D" />
              </View>
              <View>
                <Text style={styles.itemTitle}>750ml Pitcher</Text>
                <Text style={styles.itemSubtitle}>During Work</Text>
              </View>
            </View>
            <Text style={styles.itemTime}>1:15 PM</Text>
          </View>
        </View>

        {/* Tip of the Day */}
        <View style={styles.tipCard}>
          <View style={styles.tipIconWrapper}>
            <MaterialCommunityIcons name="lightbulb-on" size={24} color="#616719" />
          </View>
          <View style={styles.tipContent}>
            <Text style={styles.tipTitle}>TIP OF THE DAY</Text>
            <Text style={styles.tipText}>
              Drinking water first thing in the morning boosts your metabolism and keeps you alert.
            </Text>
          </View>
        </View>

        {/* Extra spacing for fab */}
        <View style={{ height: 100 }} />
      </ScrollView>

      {/* Floating Action Button */}
      <View style={styles.fabWrapper}>
        <TouchableOpacity style={styles.fab}>
          <Feather name="plus" size={24} color="#FFF" />
        </TouchableOpacity>
      </View>

      {/* Bottom Navigation Mock */}
      <View style={styles.bottomNav}>
        <TouchableOpacity style={styles.navItem}>
          <View style={styles.activeNavIcon}>
            <Feather name="home" size={20} color="#1C2024" />
          </View>
          <Text style={styles.activeNavText}>Home</Text>
        </TouchableOpacity>
        
        <TouchableOpacity style={styles.navItem}>
          <Feather name="aperture" size={22} color="#888D93" />
          <Text style={styles.navText}>AI</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.navItem}>
          <Feather name="user" size={22} color="#888D93" />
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
    paddingTop: 15,
    paddingBottom: 15,
  },
  headerLeft: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: '800',
    color: '#3E5E7A',
    marginLeft: 10,
  },
  scrollContent: {
    paddingHorizontal: 20,
    paddingTop: 10,
    paddingBottom: 20,
  },
  mainCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 35,
    padding: 30,
    alignItems: 'center',
    marginBottom: 25,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 5 },
    shadowOpacity: 0.05,
    shadowRadius: 15,
    elevation: 4,
  },
  editIcon: {
    position: 'absolute',
    top: 25,
    right: 25,
  },
  progressCircleContainer: {
    marginBottom: 20,
    marginTop: 10,
  },
  progressCircleOuter: {
    width: 160,
    height: 160,
    borderRadius: 80,
    backgroundColor: '#EBEBEB',
    overflow: 'hidden',
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 4,
    borderColor: '#F3F3F3',
  },
  waterFill: {
    position: 'absolute',
    bottom: 0,
    width: '100%',
    height: '65%', // Matches the 65% text
    backgroundColor: '#A9C6E2', // Light blue fill
    borderTopLeftRadius: 10,
    borderTopRightRadius: 10,
  },
  progressTextContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    zIndex: 1,
  },
  percentageText: {
    fontSize: 38,
    fontWeight: '800',
    color: '#26415E',
  },
  dailyGoalText: {
    fontSize: 12,
    fontWeight: '600',
    color: '#3A546F',
  },
  greetingText: {
    fontSize: 22,
    fontWeight: '700',
    color: '#3E5E7A',
    marginBottom: 8,
  },
  volumeText: {
    fontSize: 14,
    color: '#7B7B7B',
    fontWeight: '500',
  },
  quickAddContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 30,
  },
  quickAddBtn: {
    width: (width - 60) / 3, // Roughly one third of available width
    height: 90,
    backgroundColor: '#A9C6E2',
    borderRadius: 45,
    justifyContent: 'center',
    alignItems: 'center',
  },
  quickAddText: {
    fontSize: 14,
    color: '#26415E',
    fontWeight: '600',
  },
  timelineHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#1A1A1A',
  },
  timelineHeaderRight: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  statsBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    marginRight: 15,
  },
  statsText: {
    fontSize: 12,
    fontWeight: '600',
    color: '#3E5E7A',
    marginLeft: 4,
  },
  viewAllText: {
    fontSize: 12,
    fontWeight: '600',
    color: '#3E5E7A',
  },
  timelineList: {
    marginBottom: 30,
  },
  timelineItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: '#F7F6F3',
    borderRadius: 25,
    paddingVertical: 14,
    paddingHorizontal: 16,
    marginBottom: 12,
  },
  timelineItemLeft: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  iconCircle: {
    width: 44,
    height: 44,
    borderRadius: 22,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 15,
  },
  itemTitle: {
    fontSize: 15,
    fontWeight: '600',
    color: '#222',
    marginBottom: 2,
  },
  itemSubtitle: {
    fontSize: 11,
    color: '#777',
    fontWeight: '500',
  },
  itemTime: {
    fontSize: 12,
    fontWeight: '700',
    color: '#1A1A1A',
  },
  tipCard: {
    backgroundColor: '#E6E7C4',
    borderRadius: 30,
    padding: 24,
    flexDirection: 'row',
  },
  tipIconWrapper: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: '#A8AF31', // Darker olive
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 16,
  },
  tipContent: {
    flex: 1,
  },
  tipTitle: {
    fontSize: 13,
    fontWeight: '700',
    color: '#55591A',
    marginBottom: 8,
  },
  tipText: {
    fontSize: 13,
    color: '#55591A',
    fontWeight: '500',
    lineHeight: 20,
  },
  fabWrapper: {
    position: 'absolute',
    bottom: 95,
    right: 20,
    alignItems: 'flex-end',
  },
  fab: {
    backgroundColor: '#3C5B75',
    width: 56,
    height: 56,
    borderRadius: 28,
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#3C5B75',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 5,
  },
  bottomNav: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'center',
    backgroundColor: '#FAFAFA',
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
    backgroundColor: '#FFC0D3',
    width: 55,
    height: 55,
    borderRadius: 27.5,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 4,
  },
  activeNavText: {
    fontSize: 11,
    color: '#A75764',
    fontWeight: '700',
  },
  navText: {
    fontSize: 11,
    color: '#888D93',
    fontWeight: '600',
    marginTop: 4,
  },
});

export default HydrationTracker;
