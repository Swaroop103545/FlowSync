import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  SafeAreaView,
  StatusBar,
} from 'react-native';
import { Feather, MaterialCommunityIcons } from '@expo/vector-icons';

const SleepTracker = () => {
  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" />
      
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollContent}>
        
        {/* Log Entry Card */}
        <View style={styles.logCard}>
          <View style={styles.logHeader}>
            <Text style={styles.logTitle}>Log Entry</Text>
            <TouchableOpacity>
              <MaterialCommunityIcons name="history" size={24} color="#7F83B4" />
            </TouchableOpacity>
          </View>

          {/* Slept At Input */}
          <View style={styles.timeInputBox}>
            <View style={styles.timeInputLeft}>
              <View style={styles.iconCircle}>
                <Feather name="moon" size={20} color="#555299" />
              </View>
              <View>
                <Text style={styles.timeInputLabel}>Slept At</Text>
                <Text style={styles.timeInputValue}>10:30 PM</Text>
              </View>
            </View>
            <TouchableOpacity>
              <Feather name="edit-2" size={18} color="#B0B2C9" />
            </TouchableOpacity>
          </View>

          {/* Woke Up Input */}
          <View style={styles.timeInputBox}>
            <View style={styles.timeInputLeft}>
              <View style={styles.iconCircle}>
                <Feather name="sun" size={20} color="#555299" />
              </View>
              <View>
                <Text style={styles.timeInputLabel}>Woke Up</Text>
                <Text style={styles.timeInputValue}>06:15 AM</Text>
              </View>
            </View>
            <TouchableOpacity>
              <Feather name="edit-2" size={18} color="#B0B2C9" />
            </TouchableOpacity>
          </View>

          {/* Total Sleep & Save */}
          <View style={styles.logFooter}>
            <View>
              <Text style={styles.totalSleepLabel}>TOTAL SLEEP</Text>
              <Text style={styles.totalSleepValue}>7h 45m</Text>
            </View>
            <TouchableOpacity style={styles.saveButton}>
              <Text style={styles.saveButtonText}>Save Log</Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* Weekly Sleep Trends */}
        <Text style={styles.sectionTitle}>Weekly Sleep Trends</Text>
        <View style={styles.trendsCard}>
          
          {/* Trend Item 1 */}
          <View style={styles.trendItem}>
            <View style={styles.trendItemLeft}>
              <View style={[styles.iconCircle, { backgroundColor: '#EBEBFA' }]}>
                <Feather name="moon" size={18} color="#555299" />
              </View>
              <View style={styles.trendTextWrapper}>
                <Text style={styles.trendDate}>Aug 30, 2023</Text>
                <Text style={styles.trendTime}>10:30 PM - 06:45 AM</Text>
              </View>
            </View>
            <Text style={styles.trendDuration}>8h 15m</Text>
          </View>
          
          {/* Trend Item 2 */}
          <View style={styles.trendItem}>
            <View style={styles.trendItemLeft}>
              <View style={[styles.iconCircle, { backgroundColor: '#EBEBFA' }]}>
                <Feather name="moon" size={18} color="#555299" />
              </View>
              <View style={styles.trendTextWrapper}>
                <Text style={styles.trendDate}>Aug 29, 2023</Text>
                <Text style={styles.trendTime}>11:00 PM - 06:30 AM</Text>
              </View>
            </View>
            <Text style={styles.trendDuration}>7h 30m</Text>
          </View>
          
          {/* Trend Item 3 */}
          <View style={styles.trendItem}>
            <View style={styles.trendItemLeft}>
              <View style={[styles.iconCircle, { backgroundColor: '#EBEBFA' }]}>
                <Feather name="moon" size={18} color="#555299" />
              </View>
              <View style={styles.trendTextWrapper}>
                <Text style={styles.trendDate}>Aug 28, 2023</Text>
                <Text style={styles.trendTime}>10:15 PM - 06:15 AM</Text>
              </View>
            </View>
            <Text style={styles.trendDuration}>8h 00m</Text>
          </View>

          {/* Separator */}
          <View style={styles.separator} />

          {/* Stats Footer */}
          <View style={styles.statsFooter}>
            <View style={styles.statBox}>
              <Text style={styles.statLabel}>Average Sleep</Text>
              <Text style={styles.statValue}>7h 12m</Text>
            </View>
            <View style={styles.statDivider} />
            <View style={styles.statBox}>
              <Text style={styles.statLabel}>Sleep Quality</Text>
              <View style={styles.qualityWrapper}>
                <Text style={styles.statValue}>88%</Text>
                <MaterialCommunityIcons name="star" size={18} color="#858348" style={{ marginLeft: 4 }} />
              </View>
            </View>
          </View>

        </View>

        {/* Tip of the Day */}
        <View style={styles.tipCard}>
          <View style={styles.tipIconWrapper}>
            <MaterialCommunityIcons name="lightbulb-on" size={24} color="#64663B" />
          </View>
          <View style={styles.tipContent}>
            <Text style={styles.tipTitle}>TIP OF THE DAY</Text>
            <Text style={styles.tipText}>
              Try to avoid blue light 1 hour before bed to improve your REM cycle. Reading a physical book can help your brain transition to sleep mode.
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
          <Feather name="home" size={24} color="#7F8489" />
          <Text style={styles.navText}>Home</Text>
        </TouchableOpacity>
        
        <TouchableOpacity style={styles.navItem}>
          <Feather name="smile" size={24} color="#7F8489" />
          <Text style={styles.navText}>Profile</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.navItem}>
          <View style={styles.activeNavIcon}>
            <Feather name="bar-chart-2" size={24} color="#454A23" />
          </View>
          <Text style={styles.activeNavText}>Progress</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.navItem}>
          <Feather name="sliders" size={24} color="#7F8489" />
          <Text style={styles.navText}>Settings</Text>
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
  scrollContent: {
    paddingHorizontal: 20,
    paddingTop: 20,
    paddingBottom: 20,
  },
  logCard: {
    backgroundColor: '#EAEBFE',
    borderRadius: 30,
    padding: 24,
    marginBottom: 30,
  },
  logHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 20,
  },
  logTitle: {
    fontSize: 20,
    fontWeight: '700',
    color: '#64639A',
  },
  timeInputBox: {
    backgroundColor: '#FFFFFF',
    borderRadius: 25,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 12,
    paddingHorizontal: 16,
    marginBottom: 12,
  },
  timeInputLeft: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  iconCircle: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#F3F2FA',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  timeInputLabel: {
    fontSize: 12,
    color: '#9E9EB6',
    fontWeight: '600',
    marginBottom: 2,
  },
  timeInputValue: {
    fontSize: 18,
    color: '#555299',
    fontWeight: '700',
  },
  logFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-end',
    marginTop: 15,
  },
  totalSleepLabel: {
    fontSize: 11,
    color: '#9495BC',
    fontWeight: '700',
    letterSpacing: 0.5,
    marginBottom: 4,
  },
  totalSleepValue: {
    fontSize: 32,
    fontWeight: '800',
    color: '#65639D',
  },
  saveButton: {
    backgroundColor: '#6C6BB2',
    paddingVertical: 14,
    paddingHorizontal: 24,
    borderRadius: 25,
  },
  saveButtonText: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: '700',
  },
  sectionTitle: {
    fontSize: 22,
    fontWeight: '800',
    color: '#1C2024',
    marginBottom: 16,
  },
  trendsCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 30,
    padding: 24,
    marginBottom: 30,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.05,
    shadowRadius: 10,
    elevation: 3,
  },
  trendItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: '#F9F9FE',
    borderRadius: 25,
    padding: 12,
    marginBottom: 12,
  },
  trendItemLeft: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  trendTextWrapper: {
    justifyContent: 'center',
  },
  trendDate: {
    fontSize: 14,
    fontWeight: '700',
    color: '#252528',
    marginBottom: 2,
  },
  trendTime: {
    fontSize: 11,
    color: '#767680',
    fontWeight: '500',
  },
  trendDuration: {
    fontSize: 16,
    fontWeight: '600',
    color: '#67679F',
    marginRight: 8,
  },
  separator: {
    height: 1,
    backgroundColor: '#F0F0F5',
    marginVertical: 16,
  },
  statsFooter: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'center',
  },
  statBox: {
    alignItems: 'center',
  },
  statLabel: {
    fontSize: 12,
    color: '#55555C',
    fontWeight: '600',
    marginBottom: 6,
  },
  statValue: {
    fontSize: 18,
    fontWeight: '700',
    color: '#616196',
  },
  qualityWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  statDivider: {
    width: 1,
    height: 30,
    backgroundColor: '#F0F0F5',
  },
  tipCard: {
    backgroundColor: '#E1E383',
    borderRadius: 30,
    padding: 24,
    flexDirection: 'row',
  },
  tipIconWrapper: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: '#FFFFFF',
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
    color: '#242424',
    marginBottom: 8,
  },
  tipText: {
    fontSize: 13,
    color: '#4B4D31',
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
    alignItems: 'flex-end',
    backgroundColor: '#FFFFFF',
    paddingVertical: 10,
    position: 'absolute',
    bottom: 0,
    width: '100%',
    paddingBottom: 25, 
    borderTopLeftRadius: 30,
    borderTopRightRadius: 30,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: -2 },
    shadowOpacity: 0.05,
    shadowRadius: 10,
    elevation: 10,
  },
  navItem: {
    alignItems: 'center',
    justifyContent: 'center',
    width: 70,
  },
  activeNavIcon: {
    backgroundColor: '#D1CE6D',
    width: 55,
    height: 55,
    borderRadius: 27.5,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 4,
  },
  activeNavText: {
    fontSize: 11,
    color: '#454A23',
    fontWeight: '700',
  },
  navText: {
    fontSize: 11,
    color: '#7F8489',
    fontWeight: '600',
    marginTop: 4,
  },
});

export default SleepTracker;
