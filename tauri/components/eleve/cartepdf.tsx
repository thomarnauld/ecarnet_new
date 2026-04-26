import {
  Document,
  Font,
  Image,
  Page,
  PDFViewer,
  StyleSheet,
  Text,
  View,
} from "@react-pdf/renderer";
import moment from "moment";
import "moment/locale/fr"; // without this line it didn't work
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

export function CartePdf({ data, height }: any) {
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
            fontSize: 7,
            fontFamily: "Roboto",
            fontWeight: "normal",
          }}
        >
          <View
            style={{
              borderWidth: 1,
              borderColor: "#777",
              borderStyle: "solid",
              width: 242,
              height: 153,
              padding: 6,
              marginTop: 80,
            }}
          >
            <View
              style={{
                flexDirection: "row",
                width: 242,
                // justifyContent: "space-between",
              }}
            >
              <View style={{ width: 36 }}>
                {data?.info && (
                  <Image
                    style={{ objectFit: "contain", width: 36 }}
                    src={data?.info}
                  />
                )}
              </View>

              <View
                style={{
                  width: 118,
                  flexDirection: "column",
                  alignItems: "flex-start",
                  marginLeft: 4,
                  fontSize: 8,
                  // backgroundColor: "green",
                }}
              >
                <Text
                  style={{ fontSize: 9, fontWeight: "bold", marginBottom: 2 }}
                >
                  {data?.info_?.sigle}
                </Text>
                <Text style={{}}>
                  {data?.info_?.ville} - {data?.info_?.pays}
                </Text>
                <Text style={{}}>Tél : {data?.info_?.tel}</Text>
              </View>
              <View
                style={{
                  width: 70,
                  flexDirection: "column",
                  alignItems: "flex-end",
                }}
              >
                <Text style={{ fontSize: 6, fontWeight: "bold" }}>
                  {data?.info_?.republique}
                </Text>
                <Text style={{}}>{data?.info_?.republique_devise}</Text>
                <View style={{ marginTop: 3 }}>
                  <Image
                    style={{ objectFit: "contain", width: 20 }}
                    src={data?.info_?.flag}
                  />
                </View>
              </View>
            </View>

            <View
              style={{
                flexDirection: "row",
                width: 232,
                justifyContent: "center",
                marginTop: 8,
                marginBottom: 4,
              }}
            >
              <Text style={{ fontSize: 10, fontWeight: "bold" }}>
                {`CARTE D'IDENTITE SCOLAIRE`}
              </Text>
            </View>

            <View
              style={{
                flexDirection: "row",
                width: 242,
                marginTop: 4,
                // justifyContent: "space-between",
              }}
            >
              <View style={{ width: 70, marginRight: 4 }}>
                <Image
                  style={{ objectFit: "contain", width: 70, height: 70 }}
                  src={data.profil}
                />
              </View>

              <View
                style={{
                  width: 150,
                  flexDirection: "column",
                  alignItems: "flex-start",
                  justifyContent: "space-between",
                  marginLeft: 4,
                  fontSize: 9,
                  // backgroundColor: "green",
                }}
              >
                <View style={{ display: "flex", flexDirection: "row" }}>
                  <Text style={{ width: 40, fontSize: 8 }}>No : </Text>{" "}
                  <Text style={{ fontWeight: "bold" }}>{data.matricule}</Text>
                </View>

                <View style={{ display: "flex", flexDirection: "row" }}>
                  <Text style={{ width: 40, fontSize: 8 }}>Classe : </Text>{" "}
                  <Text style={{ fontWeight: "bold" }}>
                    {data?.classe?.des}
                  </Text>
                </View>

                <View style={{ display: "flex", flexDirection: "row" }}>
                  <Text style={{ width: 40, fontSize: 8 }}>Nom : </Text>{" "}
                  <Text style={{ fontWeight: "bold" }}>
                    {data?.parentRecord?.nom}
                  </Text>
                </View>

                <View style={{ display: "flex", flexDirection: "row" }}>
                  <Text style={{ width: 40, fontSize: 8 }}>Prénoms : </Text>{" "}
                  <Text style={{ fontWeight: "bold" }}>
                    {data?.parentRecord?.pren}
                  </Text>
                </View>

                <View style={{ display: "flex", flexDirection: "row" }}>
                  <Text style={{ width: 40, fontSize: 8 }}>
                    Né{data?.parentRecord?.sexe === "F" ? ".e" : ""} le :
                  </Text>{" "}
                  <Text style={{ fontWeight: "bold" }}>
                    {data?.parentRecord?.datenaiss
                      ? moment(data?.parentRecord?.datenaiss).format(
                          "DD MM YYYY"
                        )
                      : ""}
                  </Text>
                </View>

                <View style={{ display: "flex", flexDirection: "row" }}>
                  <Text style={{ width: 40, fontSize: 8 }}>Sexe : </Text>{" "}
                  <Text style={{ fontWeight: "bold" }}>
                    {data?.parentRecord?.sexe}
                  </Text>
                </View>
              </View>
            </View>

            <Image
              style={{
                objectFit: "contain",
                width: 130,
                height: 130,
                position: "absolute",
                opacity: 0.1,
                bottom: 0,
                right: 0,
              }}
              src={data?.info}
            />
          </View>
        </Page>

        <Page
          size="A4"
          style={{
            ...styles.page,
            flexDirection: "column",
            justifyContent: "flex-start",
            alignItems: "center",
            fontSize: 7,
            fontFamily: "Roboto",
            fontWeight: "normal",
          }}
        >
          <View
            style={{
              borderWidth: 1,
              borderColor: "#777",
              borderStyle: "solid",
              width: 242,
              height: 153,
              padding: 6,
              marginTop: 80,
            }}
          >
            <View
              style={{
                display: "flex",
                flexDirection: "row",
                alignItems: "center",
                width: 242,
                height: 153,
                // justifyContent: "space-between",
              }}
            >
              <View
                style={{
                  width: 122,
                  flexDirection: "column",
                  alignItems: "flex-start",
                  marginLeft: 4,
                  fontSize: 8,
                  // backgroundColor: "green",
                }}
              >
                <Text style={{ fontWeight: "bold", fontSize: 10 }}>
                  {data?.info_?.des}
                </Text>
                <Text style={{ marginTop: 2 }}>{data?.info_?.devise}</Text>
                <Text style={{ marginTop: 8 }}>{data?.info_?.adr}</Text>
                <Text style={{ marginTop: 2 }}>{data?.info_?.tel}</Text>
                <Text style={{ marginTop: 2 }}>{data?.info_?.email}</Text>
                <Text style={{ marginTop: 6 }}>
                  {data?.info_?.ville} - {data?.info_?.pays}
                </Text>
              </View>

              <View style={{ width: 100 }}>
                <Image
                  style={{ objectFit: "contain", width: 100, height: 100 }}
                  src={data.qrcode}
                />
              </View>
            </View>
          </View>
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
    width: 167,
    minHeight: 24,
    borderBottom: 1,
    borderRight: 1,
    borderColor: "#777",
    flexDirection: "column",
    justifyContent: "center",
    alignItems: "flex-end",
    paddingHorizontal: 3,
  },
  cel1: {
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
