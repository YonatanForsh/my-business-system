import { StyleSheet, Font } from "@react-pdf/renderer";
import AssistantFont from "../../assets/fonts/Assistant-Regular.ttf";
import AssistantBold from "../../assets/fonts/Assistant-Bold.ttf";

Font.register({
  family: "Assistant",
  fonts: [
    { src: AssistantFont, fontWeight: "normal" },
    { src: AssistantBold, fontWeight: "bold" }
  ]
});

const pdfStyles = StyleSheet.create({
  page: {
    size: "A4",
    width: "100%",
    height: "100%",
    flexDirection: "column",
    backgroundColor: "#ffffff",
    fontFamily: "Assistant",
  },
  header: {
    width: "100%",
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 10,
  },
  title: {
    fontFamily: "Assistant",
    fontWeight: "bold",
    fontSize: 20,
    textDecoration: "underline",
    textAlign: "center",
  },
  subTitle: {
    fontSize: 16,
    fontWeight: 800,
    marginBottom: 5,
  },
  line: { 
    borderTop: 1,
    borderColor: "#000",
    marginHorizontal: 20,
    marginBottom: 10 
  },
  content: {
    direction: "rtl",
    width: "100%",
    alignItems: "center"
  },
  customerDetails: {
    width: "100%",
    alignItems: "flex-start",
    flexDirection: "row",
    justifyContent: "space-between",
    paddingLeft: 20,
    fontSize: 14,
  },
  section: {
    margin: 10,
    padding: 10,
    alignItems: "flex-end",
    textAlign: "right",
    fontSize: 14,
  },
  logo: {
    width: 120,
    height: 120,
    marginTop: 10,
    marginRight: 10,
    marginLeft: 10,
    padding: 10,
  },
  table: {
    display: "flex",
    width: "80%",
    margin: 10,
    borderStyle: "solid",
    borderWidth: 1,
    borderColor: "#000",
    fontSize: 15
  },
  footer: {
    flexDirection: "row",
    justifyContent: "space-between",
    position: "absolute",
    bottom: 30,
    left: 20,
    right: 20,
    textAlign: "center",
    fontSize: 14,
    color: "#000",
  },
  notes: {
    maxWidth: "30%",
    direction: "rtl",
    alignItems: "flex-end",
    textAlign: "right",
  },
  total: {
    width: "80%",
    marginTop: 10,
    fontSize: 15,
    alignItems: "flex-start",
  },
  totalRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    width: "40%",
  },
  totalLabel: {
    fontWeight: "bold",
  },
  totalValue: {
    textAlign: "left",
  },
  buttons: {
    display: "flex",
    gap: "2rem",
    justifyContent: "center",
    marginTop: "1rem",
    fontFamily: "Arial, sans-serif"
  },
  button: {
    backgroundColor: "var(--sidebar-button-color)",
    color: "white",
    padding: "10px 20px",
    borderRadius: "8px",
    border: "none",
    fontSize: "16px",
    fontWeight: "bold",
    cursor: "pointer",
    textDecoration: "none",
    transition: "background-color 0.3s ease",
  }
});

export default pdfStyles;
