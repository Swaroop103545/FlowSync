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
import { Glass, MoonStars, ToiletPaperBlankUnder } from '../assets';
import { FilterPill } from '../components';

const { width } = Dimensions.get('window');

const Dashboard = () => {
  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" />
      
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollContent}>
        {/* Header */}
        <View style={styles.header}>
          <View style={styles.headerLeft}>
            <Feather name="calendar" size={24} color="#1C2024" />
            <Text style={styles.headerTitle}>Today</Text>
          </View>
          <TouchableOpacity style={styles.searchButton}>
            <Feather name="search" size={20} color="#1C2024" />
          </TouchableOpacity>
        </View>

        {/* Top Filter Pills */}
        <FilterPill
          items={[
            { id: 'hydration', label: 'HYDRATION', icon: <Glass width={24} height={24} color="#6B8EBD" />, backgroundColor: '#EBF2FB', textColor: '#6B8EBD' },
            { id: 'sleep', label: 'SLEEP', icon: <MoonStars width={24} height={24} color="#C48995" />, backgroundColor: '#FCEBEF', textColor: '#C48995' },
            { id: 'flush', label: 'FLUSH', icon: <ToiletPaperBlankUnder width={24} height={24} color="#D16965" />, backgroundColor: '#FDF1F0', textColor: '#D16965' },
          ]}
          navScreen={null}
        />

        {/* Date Section */}
        <View style={styles.dateHeader}>
          <Text style={styles.dateTitle}>August 31, 2020</Text>
          <TouchableOpacity>
            <Text style={styles.viewMonthText}>View Month</Text>
          </TouchableOpacity>
        </View>

        <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.dateList}>
          {/* Day 31 */}
          <View style={[styles.dayCard, { backgroundColor: '#FCEBEF' }]}>
            <Text style={[styles.dayName, { color: '#C48995' }]}>Mon</Text>
            <Text style={[styles.dayNumber, { color: '#1C2024' }]}>31</Text>
          </View>
          {/* Day 1 */}
          <View style={[styles.dayCard, { backgroundColor: '#E1EBAA' }]}>
            <Text style={[styles.dayName, { color: '#777B4A' }]}>Tue</Text>
            <Text style={[styles.dayNumber, { color: '#1C2024' }]}>1</Text>
          </View>
          {/* Day 2 */}
          <View style={[styles.dayCard, { backgroundColor: '#F3F4F6' }]}>
            <Text style={styles.dayName}>Wed</Text>
            <Text style={styles.dayNumber}>2</Text>
          </View>
          {/* Day 3 */}
          <View style={[styles.dayCard, { backgroundColor: '#F3F4F6' }]}>
            <Text style={styles.dayName}>Thu</Text>
            <Text style={styles.dayNumber}>3</Text>
          </View>
          {/* Day 4 */}
          <View style={[styles.dayCard, { backgroundColor: '#F3F4F6' }]}>
            <Text style={styles.dayName}>Fri</Text>
            <Text style={styles.dayNumber}>4</Text>
          </View>
          {/* Day 5 */}
          <View style={[styles.dayCard, { backgroundColor: '#F3F4F6' }]}>
            <Text style={styles.dayName}>Sat</Text>
            <Text style={styles.dayNumber}>5</Text>
          </View>
        </ScrollView>

        {/* To Do Section */}
        <Text style={styles.sectionTitle}>To Do</Text>
        
        <View style={styles.tasksContainer}>
          {/* Hydration Task */}
          <View style={[styles.taskCard, { backgroundColor: '#9BB8CF' }]}>
            <View style={[styles.taskLeftAccent, { backgroundColor: '#2E4C69' }]} />
            <View style={styles.taskContent}>
              <Text style={[styles.taskTitle, { color: '#2E4C69' }]}>Hydration</Text>
              <Text style={[styles.taskSubtitle, { color: '#5A758D' }]}>Goal: 8 glasses</Text>
            </View>
            <MaterialCommunityIcons name="check-circle" size={24} color="#2E4C69" />
          </View>

          {/* Sleep Task */}
          <View style={[styles.taskCard, { backgroundColor: '#F3AABF' }]}>
             <View style={[styles.taskLeftAccent, { backgroundColor: '#752A3F' }]} />
            <View style={styles.taskContent}>
              <Text style={[styles.taskTitle, { color: '#752A3F' }]}>Sleep</Text>
              <Text style={[styles.taskSubtitle, { color: '#9E5B6E' }]}>Goal: 8 hours</Text>
            </View>
            <MaterialCommunityIcons name="check-circle" size={24} color="#752A3F" />
          </View>

          {/* Flush Task */}
          <View style={[styles.taskCard, { backgroundColor: '#FAD2CE' }]}>
             <View style={[styles.taskLeftAccent, { backgroundColor: '#A21008' }]} />
            <View style={styles.taskContent}>
              <Text style={[styles.taskTitle, { color: '#A21008' }]}>Flush</Text>
              <Text style={[styles.taskSubtitle, { color: '#C05953' }]}>Daily routine</Text>
            </View>
            <MaterialCommunityIcons name="check-circle" size={24} color="#A21008" />
          </View>

          {/* Read Task */}
          <View style={[styles.taskCard, { backgroundColor: '#F3F4F6' }]}>
            <View style={styles.taskContent}>
              <Text style={[styles.taskTitle, { color: '#3A3F45' }]}>Read 10 pages</Text>
              <Text style={[styles.taskSubtitle, { color: '#888D93' }]}>Daily growth</Text>
            </View>
            <Feather name="check-circle" size={24} color="#3A3F45" />
          </View>

          {/* Meditate Task */}
          <View style={[styles.taskCard, { backgroundColor: '#F3F4F6' }]}>
            <View style={styles.taskContent}>
              <Text style={[styles.taskTitle, { color: '#3A3F45' }]}>Meditate</Text>
              <Text style={[styles.taskSubtitle, { color: '#888D93' }]}>10 minutes</Text>
            </View>
            <Feather name="check-circle" size={24} color="#3A3F45" />
          </View>

          {/* Stretch Task */}
          <View style={[styles.taskCard, { backgroundColor: '#F3F4F6' }]}>
            <View style={styles.taskContent}>
              <Text style={[styles.taskTitle, { color: '#3A3F45' }]}>Stretch</Text>
              <Text style={[styles.taskSubtitle, { color: '#888D93' }]}>Morning routine</Text>
            </View>
            <Feather name="check-circle" size={24} color="#3A3F45" />
          </View>
        </View>

        {/* Done Section */}
        <Text style={[styles.sectionTitle, { color: '#888D93', marginTop: 25 }]}>Done</Text>
        <View style={styles.tasksContainer}>
          <View style={[styles.taskCard, { backgroundColor: '#F1F1DF' }]}>
            <View style={styles.taskContent}>
              <Text style={[styles.taskTitle, { color: '#888D93' }]}>Wake up early</Text>
              <Text style={[styles.taskSubtitle, { color: '#A1A5A9' }]}>Completed at 7:00 AM</Text>
            </View>
            <Feather name="x-circle" size={24} color="#A7AA8E" style={{ backgroundColor: '#D8D8B6', borderRadius: 12 }} />
          </View>
        </View>

        {/* Extra spacing for fab */}
        <View style={{ height: 100 }} />
      </ScrollView>

      {/* Floating Action Button */}
      <View style={styles.fabWrapper}>
        <TouchableOpacity style={styles.fab}>
          <Feather name="plus" size={18} color="#FFF" style={styles.fabIcon} />
          <Text style={styles.fabText}>Add New Habit</Text>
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
    paddingTop: 10,
    paddingBottom: 20,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 20,
  },
  headerLeft: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  headerTitle: {
    fontSize: 26,
    fontWeight: '800',
    color: '#1C2024',
    marginLeft: 10,
  },
  searchButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#F3F4F6',
    justifyContent: 'center',
    alignItems: 'center',
  },
  filterContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 30,
  },
  filterPill: {
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 18,
    paddingHorizontal: 10,
    borderRadius: 30,
    flex: 1,
    marginHorizontal: 5,
  },
  filterText: {
    fontSize: 11,
    fontWeight: '700',
    marginTop: 8,
    letterSpacing: 0.5,
  },
  dateHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 15,
  },
  dateTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#1C2024',
  },
  viewMonthText: {
    fontSize: 12,
    color: '#6B8EBD',
    fontWeight: '600',
  },
  dateList: {
    marginBottom: 25,
  },
  dayCard: {
    width: 60,
    height: 80,
    borderRadius: 30,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 10,
  },
  dayName: {
    fontSize: 12,
    fontWeight: '600',
    color: '#888D93',
    marginBottom: 4,
  },
  dayNumber: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#1C2024',
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#1C2024',
    marginBottom: 15,
  },
  tasksContainer: {
    gap: 12,
  },
  taskCard: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 18,
    paddingHorizontal: 20,
    borderRadius: 26,
    overflow: 'hidden',
  },
  taskLeftAccent: {
    position: 'absolute',
    left: -15,
    width: 30,
    height: '150%',
    borderRadius: 15,
    opacity: 0.8,
  },
  taskContent: {
    flex: 1,
    justifyContent: 'center',
  },
  taskTitle: {
    fontSize: 16,
    fontWeight: '700',
    marginBottom: 4,
  },
  taskSubtitle: {
    fontSize: 12,
    fontWeight: '500',
  },
  fabWrapper: {
    position: 'absolute',
    bottom: 95,
    right: 20,
    alignItems: 'flex-end',
  },
  fab: {
    backgroundColor: '#3C5B75',
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 14,
    paddingHorizontal: 22,
    borderRadius: 30,
    shadowColor: '#3C5B75',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 5,
  },
  fabIcon: {
    marginRight: 8,
  },
  fabText: {
    color: '#FFF',
    fontSize: 15,
    fontWeight: '600',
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
    paddingBottom: 25, // safe area padding
    borderTopLeftRadius: 30,
    borderTopRightRadius: 30,
  },
  navItem: {
    alignItems: 'center',
    justifyContent: 'center',
    width: 70,
  },
  activeNavIcon: {
    backgroundColor: '#C5D66C',
    width: 55,
    height: 55,
    borderRadius: 27.5,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 4,
  },
  activeNavText: {
    fontSize: 11,
    color: '#1C2024',
    fontWeight: '700',
  },
  navText: {
    fontSize: 11,
    color: '#888D93',
    fontWeight: '600',
    marginTop: 4,
  },
});

export default Dashboard;