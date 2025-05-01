import { Document, Page, Text, View, PDFViewer } from "@react-pdf/renderer";
import pdfStyles from "./pdfStyles";
import { useStoreSelector } from "../../redux/store";
import { Table, TD, TH, TR } from "@ag-media/react-pdf-table";
import { DocumentResponse } from "../../redux/types/IDocument";
import { CustomerResponse } from "../../redux/types/ICustomer";
import { Image } from "@react-pdf/renderer";
import logo from "../../assets/logo.png";

interface createDocumentProps {
  document: DocumentResponse;
  customer: CustomerResponse;
}

export default function CreateDocument({
  document,
  customer,
}: createDocumentProps) {
  const user = useStoreSelector((state) => state.user.user);
  const DocumentToPDF = () => (
    <Document>
      <Page style={pdfStyles.page}>
        <View style={pdfStyles.header}>
          <View>
            <Image style={pdfStyles.logo} src={logo} />
          </View>
          <View style={pdfStyles.section}>
            <Text style={pdfStyles.subTitle}>{user?.businessName}</Text>
            <Text>207478793 .ע.מ</Text>
            <Text>שלמה זלמן אוירבעך 64 בית שמש</Text>
            <Text>{user?.phone}</Text>
            <Text>{user?.email}</Text>
          </View>
        </View>
        <View style={pdfStyles.line} />
        <View style={pdfStyles.content} >
        <Text style={pdfStyles.title}>{document.type + " מספר " + document.number}</Text>
        <View style={pdfStyles.customerDetails}>
          <View style={pdfStyles.section}>
            <Text>{new Date(document.date).toLocaleDateString("he-IL")} :תאריך</Text>
          </View>
          <View style={pdfStyles.section}>
            <Text>:לכבוד</Text>
            <Text>{customer.name}</Text>
            <Text>כתובת</Text>
            <Text>{customer.phone}</Text>
            <Text>{customer.email}</Text>
          </View>
        </View>
          <Table style={pdfStyles.table}>
          <TH>
            <TD>סה"כ</TD>
            <TD>הנחה</TD>
            <TD>כמות</TD>
            <TD>מחיר ליחידה</TD>
            <TD>תאור מוצר</TD>
          </TH>
            {document.productList.map((product) => 
            <TR>
              <TD>{product.count}</TD>
              <TD>{product.count}</TD>
              <TD>{product.count}</TD>
              <TD>{product.count}</TD>
              <TD>{product.count}</TD>
            </TR>
            )}
          </Table>
        </View>
        <View style={pdfStyles.footer}>
          <View>
            <Text>______________ :חתימה</Text>
          </View>
          <View style={pdfStyles.notes}>
            <Text>:הערות</Text>
            <Text>{document.note}</Text>
          </View>
        </View>
      </Page>
    </Document>
  );

  return (
    <PDFViewer style={{ width: "100%", height: "100vh" }}>
      <DocumentToPDF />
    </PDFViewer>
  );
}
