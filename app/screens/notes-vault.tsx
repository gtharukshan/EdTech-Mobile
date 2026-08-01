import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, Pressable, Alert } from 'react-native';
import { useRouter } from 'expo-router';
import { FileText, Download } from 'lucide-react-native';
import { typography } from '../../src/theme';
import { CustomHeader } from '../../src/components/common/CustomHeader';
import { GlassCard } from '../../src/components/common/GlassCard';
import { SearchBar } from '../../src/components/input/SearchBar';
import { Badge } from '../../src/components/common/Badge';
import { useTheme } from '../../src/store/useThemeStore';

interface NoteVaultItem {
  id: string;
  title: string;
  subjectName: string;
  chapterName: string;
  fileSizeMB: number;
}

const mockNotesList: NoteVaultItem[] = [
  {
    id: 'note-01',
    title: 'Integration by Parts & Partial Fractions Master Notes',
    subjectName: 'Combined Mathematics',
    chapterName: 'Pure Maths - Chapter 04',
    fileSizeMB: 4.8,
  },
  {
    id: 'note-02',
    title: 'Rotational Motion & Rigid Body Dynamics Formulas',
    subjectName: 'Physics',
    chapterName: 'Mechanics - Chapter 02',
    fileSizeMB: 3.2,
  },
  {
    id: 'note-03',
    title: 'Organic Chemistry Reaction Mechanisms & Synthesis Chart',
    subjectName: 'Chemistry',
    chapterName: 'Organic Chem - Chapter 08',
    fileSizeMB: 5.5,
  },
  {
    id: 'note-04',
    title: '2015-2025 All-Island Physics MCQ Answer Keys & Hints',
    subjectName: 'Physics',
    chapterName: 'Past Papers Vault',
    fileSizeMB: 8.1,
  },
];

export default function NotesVaultScreen() {
  const router = useRouter();
  const [search, setSearch] = useState('');
  const { colors } = useTheme();

  const handleDownload = (title: string) => {
    Alert.alert('PDF Downloaded', `"${title}" offline PDF note saved to device storage.`);
  };

  const filteredNotes = mockNotesList.filter(
    (n) =>
      n.title.toLowerCase().includes(search.toLowerCase()) ||
      n.subjectName.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <View style={[styles.container, { backgroundColor: colors.bg }]}>
      <CustomHeader title="PDF Notes & Formula Vault" subtitle="Downloaded Offline Study Materials" onBack={() => router.back()} />

      <ScrollView contentContainerStyle={styles.content}>
        <SearchBar value={search} onChangeText={setSearch} placeholder="Search PDF notes, past paper solutions..." />

        <Text style={[styles.sectionTitle, { color: colors.text }]}>Downloaded Study Vault ({filteredNotes.length})</Text>

        {filteredNotes.map((note: NoteVaultItem) => (
          <GlassCard key={note.id} style={styles.noteCard}>
            <View style={styles.noteRow}>
              <View style={[styles.fileIconBox, { backgroundColor: `${colors.primary}20` }]}>
                <FileText color={colors.primary} size={24} />
              </View>

              <View style={styles.noteMetaCol}>
                <Text style={[styles.noteTitle, { color: colors.text }]}>{note.title}</Text>
                <Text style={[styles.noteSub, { color: colors.textSecondary }]}>
                  {note.subjectName} • {note.chapterName}
                </Text>

                <View style={styles.noteBottomRow}>
                  <Badge label={`${note.fileSizeMB} MB PDF`} variant="glass" />
                  <Pressable
                    onPress={() => handleDownload(note.title)}
                    style={[styles.downloadBtn, { backgroundColor: colors.primary }]}
                  >
                    <Download color="#FFFFFF" size={14} />
                    <Text style={styles.downloadText}>Download</Text>
                  </Pressable>
                </View>
              </View>
            </View>
          </GlassCard>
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
    marginVertical: 14,
  },
  noteCard: {
    marginBottom: 12,
  },
  noteRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  fileIconBox: {
    width: 48,
    height: 48,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
  },
  noteMetaCol: {
    marginLeft: 14,
    flex: 1,
  },
  noteTitle: {
    fontSize: typography.sizes.sm,
    fontWeight: typography.weights.bold,
  },
  noteSub: {
    fontSize: typography.sizes.xs,
    marginTop: 2,
  },
  noteBottomRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 10,
  },
  downloadBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 10,
  },
  downloadText: {
    color: '#FFFFFF',
    fontSize: typography.sizes.xs,
    fontWeight: typography.weights.bold,
    marginLeft: 4,
  },
});
