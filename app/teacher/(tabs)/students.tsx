import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, Alert } from 'react-native';
import { useRouter } from 'expo-router';
import { typography } from '../../../src/theme';
import { CustomHeader } from '../../../src/components/common/CustomHeader';
import { SearchBar } from '../../../src/components/input/SearchBar';
import { StudentCard } from '../../../src/components/teacher/StudentCard';
import { SubjectBadge } from '../../../src/components/teacher/SubjectBadge';
import { useTeacherStore, ManagedStudent } from '../../../src/store/useTeacherStore';
import { useTheme } from '../../../src/store/useThemeStore';

export default function TeacherStudentsScreen() {
  const router = useRouter();
  const { colors } = useTheme();
  const { subjectId, students } = useTeacherStore();
  const [search, setSearch] = useState('');

  const filteredStudents = students.filter(
    (s) =>
      s.fullName.toLowerCase().includes(search.toLowerCase()) ||
      s.indexNumber.toLowerCase().includes(search.toLowerCase())
  );

  const handleMessageStudent = (student: ManagedStudent) => {
    Alert.alert('Direct Student Message', `Opening encrypted chat thread with ${student.fullName} (${student.indexNumber}).`, [
      { text: 'Start Direct Chat', onPress: () => router.push('/screens/teacher-chat') },
      { text: 'Cancel', style: 'cancel' },
    ]);
  };

  const handleViewProfile = (student: ManagedStudent) => {
    Alert.alert(
      `${student.fullName} Academic Record`,
      `Index: ${student.indexNumber}\nAttendance: ${student.attendancePercent}%\nPerformance Score: ${student.performanceScore}%\nGuardian Contact: ${student.guardianPhone}\nWeak Topics: ${student.weakTopics.join(', ')}`
    );
  };

  return (
    <View style={[styles.container, { backgroundColor: colors.bg }]}>
      <CustomHeader
        title="Student Roster & Monitoring"
        subtitle={`Enrolled Students in ${subjectId.replace('-', ' ').toUpperCase()}`}
        rightAction={<SubjectBadge subjectId={subjectId} size="sm" />}
      />

      <ScrollView contentContainerStyle={styles.content}>
        <SearchBar
          value={search}
          onChangeText={setSearch}
          placeholder="Search student by name or index number..."
        />

        <Text style={[styles.sectionTitle, { color: colors.text }]}>
          Enrolled Students ({filteredStudents.length})
        </Text>

        {filteredStudents.map((std) => (
          <StudentCard
            key={std.id}
            student={std}
            onPressMessage={() => handleMessageStudent(std)}
            onPressProfile={() => handleViewProfile(std)}
          />
        ))}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  content: {
    padding: 20,
    paddingBottom: 40,
  },
  sectionTitle: {
    fontSize: typography.sizes.md,
    fontWeight: typography.weights.bold,
    marginVertical: 12,
  },
});
