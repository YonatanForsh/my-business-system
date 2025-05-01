import { Document, Page, Text, View, StyleSheet } from '@react-pdf/renderer';

export default function AddDocument() {
    const styles = StyleSheet.create({
        page: {
          flexDirection: 'row',
          backgroundColor: '#E4E4E4',
        },
        section: {
          margin: 10,
          padding: 10,
          flexGrow: 1,
        },
      });
    // Create a PDF document using react-pdf
    const doc = (
        <Document>
        <Page size="A4" style={styles.page}>
            <View style={styles.section}>
            <Text>Section #1</Text>
            </View>
            <View style={styles.section}>
            <Text>Section #2</Text>
            </View>
        </Page>
        </Document>
    );
    
    // Return the document to be rendered
    return doc;
    }

// Create styles


// // Create Document Component
// const MyDocument = () => (
//   <Document>
//     <Page size="A4" style={styles.page}>
//       <View style={styles.section}>
//         <Text>Section #1</Text>
//       </View>
//       <View style={styles.section}>
//         <Text>Section #2</Text>
//       </View>
//     </Page>
//   </Document>
// );