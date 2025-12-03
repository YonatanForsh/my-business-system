import {
  Document,
  Page,
  Text,
  View,
  PDFDownloadLink,
  BlobProvider,
  PDFViewer,
} from "@react-pdf/renderer";
import pdfStyles from "./pdfStyles";
import { useStoreSelector } from "../../redux/store";
import { Table, TD, TH, TR } from "@ag-media/react-pdf-table";
import { DocumentResponse } from "../../types/IDocument";
import { Image } from "@react-pdf/renderer";
import logo from "../../assets/logo.png";

interface PDFViewProps {
  document: DocumentResponse;
}

export default function PDFView({ document }: PDFViewProps) {
  console.log(document);
  const user = useStoreSelector((state) => state.user.user);
  const DocumentToPDF = () => (
    <Document>
      <Page style={pdfStyles.page}>
        <View style={pdfStyles.header}>
          <View>
            <Image style={pdfStyles.logo} src={logo} />
          </View>
          <View style={pdfStyles.section}>
            <Text style={pdfStyles.subTitle}>{user?.companyName}</Text>
            <Text>{user?.companyNumber} .ע.מ</Text>
            <Text>{user?.address}</Text>
            <Text>{user?.phone}</Text>
            <Text>{user?.email}</Text>
          </View>
        </View>
        <View style={pdfStyles.line} />
        <View style={pdfStyles.content}>
          <Text style={pdfStyles.title}>
            {document.type + " מספר " + document.number}
          </Text>
          <View style={pdfStyles.customerDetails}>
            <View style={pdfStyles.section}>
              <Text>
                {new Date(document.date).toLocaleDateString("he-IL")} :תאריך
              </Text>
            </View>
            <View style={pdfStyles.section}>
              <Text>לכבוד:  {document.billTo}</Text>
              <Text>{document.person.name}</Text>
              <Text>{document.person.address}</Text>
              <Text>{document.person.phone}</Text>
              <Text>{document.person.email}</Text>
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
            {document.productList.map((product, index) => {
              const VAT = 1.18;
              const priceIncludingVAT = product.product.price;
              const priceExcludingVAT = priceIncludingVAT / VAT;
              const priceWithDiscount = priceExcludingVAT - product.discount;
              const priceWithVAT = priceWithDiscount * VAT;
              const discountPercent = (
                (product.discount / priceExcludingVAT) *
                100
              ).toFixed(2);

              return (
                <TR key={index}>
                  <TD>{(product.count * priceWithVAT).toFixed(2)}</TD>
                  <TD>{discountPercent} %</TD>
                  <TD>{product.count}</TD>
                  <TD>{priceWithVAT.toFixed(2)}</TD>
                  <TD>{product.product.name}</TD>
                </TR>
              );
            })}
          </Table>
          <View style={pdfStyles.total}>
            <View style={pdfStyles.totalRow}>
              <Text style={pdfStyles.totalValue}>
                {document.productList
                  .reduce(
                    (acc, p) =>
                      acc + p.count * (p.product.price / 1.18 - p.discount),
                    0
                  )
                  .toFixed(2)}
              </Text>
              <Text style={pdfStyles.totalLabel}>: סה"כ לפני מע"מ</Text>
            </View>
            <View style={pdfStyles.totalRow}>
              <Text style={pdfStyles.totalValue}>
                {(
                  document.productList.reduce(
                    (acc, p) =>
                      acc + p.count * (p.product.price / 1.18 - p.discount),
                    0
                  ) * 0.18
                ).toFixed(2)}
              </Text>
              <Text style={pdfStyles.totalLabel}>: (18%) מע"מ</Text>
            </View>
            <View style={pdfStyles.totalRow}>
              <Text style={pdfStyles.totalValue}>
                {(
                  document.productList.reduce(
                    (acc, p) =>
                      acc + p.count * (p.product.price / 1.18 - p.discount),
                    0
                  ) * 1.18
                ).toFixed(2)}
              </Text>
              <Text style={pdfStyles.totalLabel}>: סה"כ לאחר מע"מ</Text>
            </View>
          </View>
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

  if (!document) {
    return <Text>טוען נתונים...</Text>;
  }

  return (
    <>
      <PDFViewer style={pdfStyles.page}>
        <DocumentToPDF />
      </PDFViewer>
      <div style={pdfStyles.buttons}>
        {document?.type && document?.number && (
          <PDFDownloadLink
            style={pdfStyles.button}
            document={<DocumentToPDF />}
            fileName={`${document.type}-${document.number}.pdf`}
          >
            הורד מסמך ⬇️
          </PDFDownloadLink>
        )}
        <BlobProvider document={<DocumentToPDF />}>
          {({ url, loading }) =>
            loading ? (
              <p>מכין להדפסה...</p>
            ) : (
              <button
                style={pdfStyles.button}
                onClick={() => {
                  if (url) {
                    const printWindow = window.open(url, "_blank");
                    printWindow?.addEventListener("load", () => {
                      printWindow.focus();
                      printWindow.print();
                    });
                  }
                }}
              >
                הדפס מסמך 🖨️
              </button>
            )
          }
        </BlobProvider>
      </div>
    </>
  );
}
