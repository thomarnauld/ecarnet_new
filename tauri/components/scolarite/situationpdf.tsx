import {
  Document,
  Font,
  Image as Imagee,
  Page,
  PDFViewer,
  StyleSheet,
  Text,
  View,
} from "@react-pdf/renderer";

import moment from "moment";
import "moment/locale/fr"; // without this line it didn't work
import { classeType } from "../../helpers/type";
moment.locale("fr");

Font.register({
  family: "Roboto",
  fonts: [
    {
      src: "./Roboto/Roboto-Regular.ttf",
      fontStyle: "normal",
      fontWeight: 400,
    },
    { src: "./Roboto/Roboto-Bold.ttf", fontStyle: "normal", fontWeight: 700 },
  ],
});

export function SituationPdf({
  parentRecord,
  scolariteRecord,
  classe,
  eleve,
  height,
  thousand_separator,
  user,
  mode,
  info,
}: any) {
  return (
    <PDFViewer style={{ minWidth: "100%", height: height - 60 }}>
      <Document>
        <Page
          size="A4"
          style={{
            ...styles.page,
            flexDirection: "column",
            justifyContent: "flex-start",
            alignItems: "center",
            fontSize: 10,
            fontFamily: "Roboto",
            fontWeight: "normal",
          }}
        >
          <View
            style={{
              flexDirection: "row",
              width: 500,
              // marginTop: e === 0 ? 50 : 0,
              justifyContent: "space-between",
            }}
          >
            <View style={{ width: 78 }}>
              {info.logo_ && (
                <Imagee
                  style={{ objectFit: "contain", width: 70 }}
                  src={info.logo_}
                />
              )}
            </View>

            <View
              style={{
                width: 416,
                padding: 5,
                flexDirection: "column",
                alignItems: "center",
              }}
            >
              <Text style={{ fontSize: 16, marginBottom: 5 }}>{info.des}</Text>
              <Text style={{}}>{info.adr}</Text>
              <Text style={{}}>Tél : {info.tel}</Text>
              <Text style={{}}>Email : {info.email}</Text>
            </View>
          </View>

          <View
            style={{
              flexDirection: "row",
              width: 500,
              marginTop: 20,
              marginBottom: 20,
              justifyContent: "center",
            }}
          >
            <Text style={{ fontSize: 12 }}>
              SITUATION DE PAIEMENT DE FRAIS{" "}
              {mode === "inscription" ? "D'INSCRIPTION" : "SCOLAIRE"}
            </Text>
          </View>

          <View
            style={{
              width: 500,
              marginTop: 20,
              marginBottom: 0,
              flexDirection: "row",
              justifyContent: "space-between",
              textTransform: "uppercase",
            }}
          >
            <Text style={{}}>
              DATE : {moment().format("dddd DD MMM YY HH:mm")}
            </Text>
          </View>

          {classe.map((e: any, i: number) => (
            <View key={i.toString()}>
              <View
                style={{
                  flexDirection: "row",
                  width: 500,
                  marginTop: 20,
                  marginBottom: 20,
                  justifyContent: "center",
                }}
              >
                <Text style={{ fontSize: 12 }}>Classe : {e.des}</Text>
              </View>

              <View style={{ flexDirection: "row" }}>
                <View
                  style={{
                    width: 500,
                    marginRight: 6,
                    flexDirection: "column",
                    borderTop: 1,
                    borderLeft: 1,
                    borderColor: "#777",
                  }}
                >
                  <View style={{ width: 500, flexDirection: "row" }}>
                    <View style={{ ...styles.cel0 }}>
                      <Text>NOM & PRENOM.S</Text>
                    </View>
                    <View style={{ ...styles.cel1 }}>
                      <Text>MONT. TOTAL</Text>
                    </View>
                    <View style={{ ...styles.cel1 }}>
                      <Text>MONT. VERSE</Text>
                    </View>
                    <View style={{ ...styles.cel1 }}>
                      <Text>MONT. RESTANT</Text>
                    </View>
                  </View>

                  {eleve
                    .filter((ele: classeType) => ele.classe === e.id)
                    .map((ele_: any, i_: number) => (
                      <View
                        key={i_.toString()}
                        style={{ width: 500, flexDirection: "row" }}
                      >
                        <View style={{ ...styles.cel0 }}>
                          <Text style={{}}>
                            {ele_.nom} {ele_.pren}
                          </Text>
                        </View>
                        <View style={{ ...styles.cel1 }}>
                          <Text>{thousand_separator(e?.[`${mode}`])}</Text>
                        </View>
                        <View style={{ ...styles.cel1 }}>
                          <Text>
                            {thousand_separator(ele_?.[`total_${mode}`])}
                          </Text>
                        </View>
                        <View style={{ ...styles.cel1 }}>
                          <Text>
                            {thousand_separator(
                              e?.[`${mode}`] - ele_?.[`total_${mode}`]
                            )}
                          </Text>
                        </View>
                      </View>
                    ))}
                </View>
              </View>

              {i !== classe.length - 1 && (
                <View
                  style={{
                    width: 500,
                    borderBottom: 1,
                    borderStyle: "dashed",
                    borderBottomColor: "gray",
                    marginTop: 60,
                    marginBottom: 20,
                    flexDirection: "column",
                    justifyContent: "center",
                    alignItems: "flex-end",
                  }}
                ></View>
              )}
            </View>
          ))}
        </Page>
      </Document>
    </PDFViewer>
  );
}

const styles = StyleSheet.create({
  page: {
    flexDirection: "column",
    backgroundColor: "#fff",
    color: "#444",
  },
  section: {
    // marginHorizontal: 40,
    // padding: 10,
    // flexGrow: 1,
  },
  cel0: {
    width: 200,
    minHeight: 24,
    borderBottom: 1,
    borderRight: 1,
    borderColor: "#777",
    flexDirection: "column",
    justifyContent: "center",
    alignItems: "flex-start",
    paddingHorizontal: 3,
  },
  cel1: {
    width: 100,
    minHeight: 24,
    borderBottom: 1,
    borderRight: 1,
    borderColor: "#777",
    flexDirection: "column",
    justifyContent: "center",
    alignItems: "flex-end",
    paddingHorizontal: 3,
  },
  cel2: {
    width: 166,
    minHeight: 24,
    borderBottom: 1,
    borderRight: 1,
    borderColor: "#777",
    flexDirection: "column",
    justifyContent: "center",
    alignItems: "flex-end",
    paddingHorizontal: 3,
  },
  separation: {
    width: 387,
    height: 14,
    backgroundColor: "#eee",
    borderBottom: 1,
    borderRight: 1,
    borderColor: "#777",
    flexDirection: "row",
  },
});
