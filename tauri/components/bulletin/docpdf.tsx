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
moment.locale("fr");

import { info_ } from "../../helpers/tools";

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

export function DocPdf({ height, showPdf, eleveArr }: any) {
  let decoupage = ["trimestre1", "trimestre2", "trimestre3"];
  ["semestre1", "semestre2"].includes(showPdf.keySelected) &&
    (decoupage = ["semestre1", "semestre2"]);
  ["annee1"].includes(showPdf.keySelected) && (decoupage = ["annee1"]);

  let result = showPdf.datos?.result?.[`${showPdf?.record?.id}`];
  let rank = showPdf.datos?.rank;

  let key_ = showPdf.keySelected.slice(0, -1);
  let cpt_ = parseInt(showPdf.keySelected[showPdf.keySelected.length - 1]);

  const retard = showPdf.presenceList.filter((e: any) => e.control === "R");
  const absence = showPdf.presenceList.filter((e: any) => e.control === "A");

  const truncateText = (
    text: string,
    maxWidth: number
    // fontSize: number,
    // fontFamily = "Helvetica"
  ) => {
    const canvas = document.createElement("canvas");
    const context = canvas.getContext("2d");
    if (context) {
      // context.font = `${fontSize}px ${fontFamily}`;
      let width = context.measureText(text).width;
      if (width <= maxWidth) return text;

      let truncated = "";
      for (let i = 0; i < text.length; i++) {
        const nextTruncated = truncated + text[i];
        width = context.measureText(nextTruncated + "...").width;
        if (width > maxWidth) break;
        truncated = nextTruncated;
      }
      return truncated + "...";
    }
    return text;
  };
  function createEmptyStringArray(size: number): string[] {
    return new Array(size).fill("");
  }

  function getAppreciation(note: number): string {
    if (note >= 15 && note <= 20) {
      return "Très Bien"; // Très Bien
    } else if (note >= 12 && note < 15) {
      return "Bien"; // Bien
    } else if (note >= 8 && note < 12) {
      return "Moyen"; // Moyen
    } else if (note >= 5 && note < 8) {
      return "Insuffisant"; // Insuffisant
    } else if (note >= 0 && note < 5) {
      return "Très Insuffisant"; // Très Insuffisant
    } else {
      return "";
    }
  }

  function getMoyAnnuelle(): string {
    let sum_ = 0;
    for (let i = 0; i < decoupage.length; i++) {
      const el = decoupage[i];
      sum_ += result?.[`${key_}${i + 1}`]?.general;
    }
    let ma = sum_ / decoupage.length;
    return ma.toFixed(2);
  }

  function sumTimeInMinutes(data: any) {
    let res_ = data.reduce((total: any, entry: any) => {
      const [debHours, debMinutes] = entry.hr_deb.split(":").map(Number);
      const [finHours, finMinutes] = entry.hr_fin.split(":").map(Number);

      const startTime = debHours * 60 + debMinutes;
      const endTime = finHours * 60 + finMinutes;
      return total + (endTime - startTime);
    }, 0);
    return convertMinutesToHours(res_);
  }

  function convertMinutesToHours(minutes: any) {
    // console.log("minutes", minutes);
    // if (!minutes) return "";
    if (minutes < 60) {
      return `${minutes}min`;
    } else {
      const hours = Math.floor(minutes / 60);
      const remainingMinutes = minutes % 60;
      if (remainingMinutes === 0) {
        return `${hours}hr`;
      } else {
        return `${hours}hr`;
        // return `${hours} hour(s) and ${remainingMinutes} minute(s)`;
      }
    }
  }

  return (
    <PDFViewer style={{ minWidth: "100%", height: height - 60 }}>
      <Document>
        <Page size="A4" style={styles.page}>
          <Imagee
            style={{
              objectFit: "contain",
              width: 400,
              position: "absolute",
              top: 180,
              opacity: 0.05,
            }}
            src={info_.logo}
          />

          <View>
            <View
              style={{
                flexDirection: "row",
                width: 500,
                marginTop: 50,
                justifyContent: "space-between",
              }}
            >
              <View style={{ width: 66 }}>
                <Imagee
                  style={{ objectFit: "contain", width: 60 }}
                  src={info_.logo}
                />
              </View>

              <View
                style={{
                  width: 270,
                  flexDirection: "column",
                  alignItems: "center",
                }}
              >
                <Text
                  style={{ fontSize: 12, marginBottom: 5, fontWeight: "bold" }}
                >
                  {info_.des}
                </Text>
                <Text style={{}}>{info_.adr}</Text>
                <Text style={{}}>Tél : {info_.tel}</Text>
                <Text style={{}}>Email : {info_.email}</Text>
              </View>

              <View style={{ width: 158, textAlign: "center" }}>
                <Text style={{ fontSize: 10 }}>REPUBLIQUE TOGOLAISE</Text>
                <Text style={{ fontSize: 8 }}>Travail - Liberté - Patrie</Text>
                <Text style={{ fontSize: 9, marginTop: 7 }}>
                  MINISTERE DES ENSEIGNEMENTS PRIMAIRES & SECONDAIRES
                </Text>
              </View>
            </View>

            <View
              style={{
                flexDirection: "row",
                width: 500,
                marginTop: 20,
                marginBottom: 5,
                justifyContent: "center",
              }}
            >
              <Text
                style={{
                  fontSize: 12,
                  fontWeight: "bold",
                  backgroundColor: "#0083cd22",
                  paddingRight: 20,
                  paddingLeft: 20,
                  paddingTop: 5,
                  paddingBottom: 5,
                }}
              >
                {(() => {
                  let label = "";
                  if (showPdf.keySelected.startsWith("trimestre")) {
                    const num = showPdf.keySelected.slice(-1);
                    if (num === "1") label = "PREMIER";
                    else if (num === "2") label = "DEUXIEME";
                    else if (num === "3") label = "TROISIEME";
                    return `BULLETIN DE NOTE DU ${label} TRIMESTRE`;
                  } else if (showPdf.keySelected.startsWith("semestre")) {
                    const num = showPdf.keySelected.slice(-1);
                    if (num === "1") label = "PREMIER";
                    else if (num === "2") label = "DEUXIEME";
                    return `BULLETIN DE NOTE DU ${label} SEMESTRE`;
                  } else if (showPdf.keySelected.startsWith("annee")) {
                    return "BULLETIN DE NOTE ANNUEL";
                  }
                  return "BULLETIN DE NOTE";
                })()}
              </Text>
            </View>

            <View
              style={{
                flexDirection: "row",
                width: 500,
                marginBottom: 20,
                justifyContent: "center",
              }}
            >
              <Text
                style={{
                  fontSize: 10,
                  fontWeight: "bold",
                }}
              >
                ANNEE SCOLAIRE {showPdf.site_code}
              </Text>
            </View>

            <View
              style={{
                width: 500,
                marginTop: 5,
                marginBottom: 5,
                flexDirection: "row",
                justifyContent: "space-between",
                textTransform: "uppercase",
              }}
            >
              <Text style={{ fontWeight: "bold" }}>
                ELEVE : {showPdf?.record?.nom} {showPdf?.record?.pren}
              </Text>
              <Text style={{}}>
                CLASSE :{" "}
                {
                  showPdf?.classeArr.find(
                    (c: any) => c.id === showPdf?.record?.classe
                  ).des
                }
              </Text>

              <View style={{ flexDirection: "row", alignItems: "center" }}>
                <Text>Effectif : </Text>
                <View style={styles.cadran}>
                  <Text>
                    {
                      showPdf?.eleveArr.filter(
                        (c: any) => c.classe === showPdf?.record?.classe
                      ).length
                    }
                  </Text>
                </View>
              </View>
            </View>

            <View
              style={{
                width: 500,
                marginTop: 0,
                marginBottom: 10,
                flexDirection: "row",
                justifyContent: "space-between",
                textTransform: "uppercase",
              }}
            >
              <Text style={{}}>ID : {showPdf?.record?.id}</Text>
              <View style={{ flexDirection: "row", alignItems: "center" }}>
                <Text>Doublant(e) : </Text>
                <View style={styles.cadran}>
                  <Text>{showPdf?.record?.doublan ? "Oui" : "Non"}</Text>
                </View>
              </View>
            </View>

            <View style={{ flexDirection: "row" }}>
              <View
                style={{
                  width: 500,
                  marginRight: 6,
                  flexDirection: "column",
                  borderTop: 1,
                  borderLeft: 1,
                  borderColor: "#ccc",
                }}
              >
                <View
                  style={{
                    width: 500,
                    flexDirection: "row",
                    fontSize: 9,
                    fontWeight: "bold",
                    backgroundColor: "#0083cd22",
                  }}
                >
                  <View style={{ ...styles.cel, width: 100, height: 30 }}>
                    <Text>Matières</Text>
                  </View>

                  <View
                    style={{
                      width: 100,
                      // height: 15,
                      flexDirection: "column",
                    }}
                  >
                    <View style={{ ...styles.cel, width: 100, height: 15 }}>
                      <Text>Notes</Text>
                    </View>

                    <View
                      style={{
                        width: 100,
                        height: 15,
                        flexDirection: "row",
                      }}
                    >
                      <View style={{ ...styles.cel, width: 34, height: 15 }}>
                        <Text>Classe</Text>
                      </View>
                      <View style={{ ...styles.cel, width: 34, height: 15 }}>
                        <Text>Comp.</Text>
                      </View>
                      <View style={{ ...styles.cel, width: 33, height: 15 }}>
                        <Text>Géné.</Text>
                      </View>
                    </View>
                  </View>

                  <View style={{ ...styles.cel, width: 30, height: 30 }}>
                    <Text>Coef.</Text>
                  </View>
                  <View style={{ ...styles.cel, width: 30, height: 30 }}>
                    <Text>Note Coef.</Text>
                  </View>
                  <View style={{ ...styles.cel, width: 30, height: 30 }}>
                    <Text>Rang</Text>
                  </View>
                  <View style={{ ...styles.cel, width: 65, height: 30 }}>
                    <Text>Appréciations</Text>
                  </View>
                  <View style={{ ...styles.cel, width: 100, height: 30 }}>
                    <Text>Professeurs</Text>
                  </View>
                  <View style={{ ...styles.cel, width: 55, height: 30 }}>
                    <Text>Signatures</Text>
                  </View>
                </View>

                {[
                  ...showPdf.matiereArrFiltered,
                  ...createEmptyStringArray(
                    16 - showPdf.matiereArrFiltered.length
                  ),
                ].map((e: any, i: number) =>
                  e === "" ? (
                    <View
                      key={i.toString()}
                      style={{
                        width: 500,
                        flexDirection: "row",
                        fontSize: 9,
                        fontWeight: "bold",
                      }}
                    >
                      <View style={{ ...styles.cel0, width: 100, height: 20 }}>
                        <Text></Text>
                      </View>
                      <View
                        style={{ ...styles.cel0, width: 35, height: 20 }}
                      ></View>
                      <View
                        style={{ ...styles.cel0, width: 34, height: 20 }}
                      ></View>
                      <View
                        style={{ ...styles.cel0, width: 33, height: 20 }}
                      ></View>
                      <View
                        style={{ ...styles.cel0, width: 28, height: 20 }}
                      ></View>
                      <View
                        style={{ ...styles.cel0, width: 30, height: 20 }}
                      ></View>
                      <View
                        style={{ ...styles.cel0, width: 30, height: 20 }}
                      ></View>
                      <View
                        style={{ ...styles.cel0, width: 65, height: 20 }}
                      ></View>
                      <View
                        style={{
                          ...styles.cel0,
                          width: 100,
                          height: 20,
                        }}
                      ></View>
                      <View
                        style={{ ...styles.cel0, width: 55, height: 20 }}
                      ></View>
                    </View>
                  ) : (
                    <View
                      key={i.toString()}
                      style={{
                        width: 500,
                        flexDirection: "row",
                        fontSize: 9,
                      }}
                    >
                      <View style={{ ...styles.cel_, width: 100, height: 20 }}>
                        <Text>{e?.des}</Text>
                      </View>
                      <View style={{ ...styles.cel, width: 35, height: 20 }}>
                        <Text>
                          {showPdf?.record?.notes?.[`${showPdf.keySelected}`]?.[
                            `${e?.id}`
                          ]?.classe?.toFixed(2)}
                        </Text>
                      </View>
                      <View style={{ ...styles.cel, width: 34, height: 20 }}>
                        <Text>
                          {showPdf?.record?.notes?.[`${showPdf.keySelected}`]?.[
                            `${e?.id}`
                          ]?.compo?.toFixed(2)}
                        </Text>
                      </View>
                      <View style={{ ...styles.cel, width: 33, height: 20 }}>
                        <Text>
                          {showPdf?.record?.notes?.[`${showPdf.keySelected}`]?.[
                            `${e?.id}`
                          ]
                            ? (
                                (showPdf?.record?.notes?.[
                                  `${showPdf.keySelected}`
                                ]?.[`${e?.id}`]?.classe +
                                  showPdf?.record?.notes?.[
                                    `${showPdf.keySelected}`
                                  ]?.[`${e?.id}`]?.compo) /
                                2
                              )?.toFixed(2)
                            : ""}
                        </Text>
                      </View>
                      <View style={{ ...styles.cel, width: 28, height: 20 }}>
                        <Text>{e?.coef}</Text>
                      </View>
                      <View style={{ ...styles.cel, width: 30, height: 20 }}>
                        <Text>
                          {showPdf?.record?.notes?.[`${showPdf.keySelected}`]?.[
                            `${e?.id}`
                          ]
                            ? (
                                ((showPdf?.record?.notes?.[
                                  `${showPdf.keySelected}`
                                ]?.[`${e?.id}`]?.classe +
                                  showPdf?.record?.notes?.[
                                    `${showPdf.keySelected}`
                                  ]?.[`${e?.id}`]?.compo) /
                                  2) *
                                e?.coef
                              )?.toFixed(2)
                            : ""}
                        </Text>
                      </View>
                      <View style={{ ...styles.cel, width: 30, height: 20 }}>
                        <Text>
                          {
                            rank?.[`${showPdf.keySelected}`]?.lessons?.[
                              `${e?.id}`
                            ]?.[`${showPdf?.record?.id}`]
                          }
                        </Text>
                      </View>
                      <View style={{ ...styles.cel, width: 65, height: 20 }}>
                        <Text>
                          {getAppreciation(
                            (showPdf?.record?.notes?.[
                              `${showPdf.keySelected}`
                            ]?.[`${e?.id}`]?.classe +
                              showPdf?.record?.notes?.[
                                `${showPdf.keySelected}`
                              ]?.[`${e?.id}`]?.compo) /
                              2
                          )}
                        </Text>
                      </View>
                      <View
                        style={{
                          ...styles.cel_,
                          width: 100,
                          height: 20,
                        }}
                      >
                        <Text>
                          {truncateText(
                            showPdf.profArr.find((p: any) => p.id === e?.prof)
                              ?.nom,
                            100
                          )}
                        </Text>
                      </View>
                      <View style={{ ...styles.cel, width: 55, height: 20 }}>
                        <Text></Text>
                      </View>
                    </View>
                  )
                )}

                <View
                  style={{
                    width: 500,
                    flexDirection: "row",
                    fontSize: 9,
                    fontWeight: "bold",
                  }}
                >
                  <View
                    style={{
                      ...styles.cel1,
                      width: 100,
                      height: 20,
                      backgroundColor: "#0083cd22",
                    }}
                  >
                    <Text>MOYENNE</Text>
                  </View>
                  <View
                    style={{
                      ...styles.cel1,
                      width: 35,
                      height: 20,
                      backgroundColor: "#0083cd22",
                    }}
                  >
                    <Text>
                      {result[`${showPdf?.keySelected}`]?.classe?.toFixed(2)}
                    </Text>
                  </View>
                  <View
                    style={{
                      ...styles.cel1,
                      width: 34,
                      height: 20,
                      backgroundColor: "#0083cd22",
                    }}
                  >
                    <Text>
                      {result[`${showPdf?.keySelected}`]?.compo?.toFixed(2)}
                    </Text>
                  </View>
                  <View
                    style={{
                      ...styles.cel1,
                      width: 33,
                      height: 20,
                      backgroundColor: "#0083cd22",
                    }}
                  >
                    <Text>
                      {result[`${showPdf?.keySelected}`]?.general?.toFixed(2)}
                    </Text>
                  </View>

                  <View
                    style={{
                      ...styles.cel1,
                      width: 308,
                      height: 20,
                    }}
                  >
                    <Text></Text>
                  </View>
                </View>
              </View>
            </View>
          </View>

          <View
            style={{
              width: 500,
              marginTop: 5,
              paddingTop: 5,
              flexDirection: "row",
              justifyContent: "space-between",
              textTransform: "uppercase",
              position: "absolute",
              bottom: 60,
              textAlign: "center",
              borderTopWidth: 1,
              borderTopColor: "#E4E4E4",
            }}
          >
            <View>
              <View
                style={{
                  flexDirection: "row",
                  alignItems: "center",
                  marginTop: 3,
                }}
              >
                <View
                  style={{
                    width: 100,
                    display: "flex",
                    alignItems: "flex-start",
                  }}
                >
                  <Text style={{}}>{`TEMPS D'ABSENCES : `}</Text>
                </View>
                <View style={styles.cadran}>
                  <Text>
                    {absence.length === 0
                      ? "-"
                      : `${sumTimeInMinutes(absence)}`}
                  </Text>
                </View>
              </View>
              <View
                style={{
                  flexDirection: "row",
                  alignItems: "center",
                  marginTop: 3,
                }}
              >
                <View
                  style={{
                    width: 100,
                    display: "flex",
                    alignItems: "flex-start",
                  }}
                >
                  <Text style={{}}>{`NB. DE RETARDS : `}</Text>
                </View>
                <View style={styles.cadran}>
                  <Text>{retard.length === 0 ? "-" : retard.length}</Text>
                </View>
              </View>
              <Text style={{ marginTop: 3 }}>
                OBSERVATIONS SUR LA CONDUITE :{" "}
              </Text>

              <Text style={{ marginTop: 30 }}>
                LOME, LE {moment().format("DD MMM YYYY")}
              </Text>
              <Text style={{ marginTop: 5, fontWeight: "bold" }}>
                Le Directeur
              </Text>
            </View>

            <View>
              {decoupage.map((d, i) =>
                i + 1 <= cpt_ ? (
                  <View
                    key={i.toString()}
                    style={{
                      flexDirection: "row",
                      alignItems: "center",
                      marginTop: 3,
                    }}
                  >
                    <View
                      style={{
                        width: 200,
                        display: "flex",
                        alignItems: "flex-end",
                      }}
                    >
                      <Text>
                        MOYENNE DU {i + 1}e{" "}
                        {showPdf?.keySelected.substring(
                          0,
                          showPdf?.keySelected.length - 1
                        )}
                        {" : "}
                      </Text>
                    </View>
                    <View style={styles.cadran}>
                      <Text>
                        {(result?.[`${key_}${i + 1}`]?.general).toFixed(2)}
                      </Text>
                    </View>
                    <Text style={{ marginLeft: 8 }}> RANG : </Text>
                    <View style={styles.cadran}>
                      <Text>
                        {
                          rank?.[`${key_}${i + 1}`]?.general?.[
                            `${showPdf.record.id}`
                          ]
                        }
                        e
                      </Text>
                    </View>
                  </View>
                ) : null
              )}

              {decoupage.length === cpt_ && (
                <View
                  style={{
                    flexDirection: "row",
                    alignItems: "center",
                    marginTop: 3,
                  }}
                >
                  <View
                    style={{
                      width: 200,
                      display: "flex",
                      alignItems: "flex-end",
                    }}
                  >
                    <Text style={{}}>
                      MOYENNE ANNUELLE
                      {" : "}
                    </Text>
                  </View>
                  <View style={styles.cadran}>
                    <Text>{getMoyAnnuelle()}</Text>
                  </View>
                </View>
              )}

              {decoupage.length === cpt_ && (
                <View style={{ flexDirection: "row", alignItems: "center" }}>
                  <View
                    style={{
                      width: 200,
                      display: "flex",
                      alignItems: "flex-end",
                    }}
                  >
                    <Text style={{ fontWeight: "bold", marginTop: 10 }}>
                      Décisions du Conseil des Professeurs
                      {"  "}
                    </Text>
                  </View>

                  <Text style={{ marginLeft: 8 }}> </Text>
                </View>
              )}
              {decoupage.length === cpt_ &&
                [
                  (() => {
                    const classeObj = showPdf?.classeArr.find(
                      (c: any) => c.id === showPdf?.record?.classe
                    );
                    if (
                      !classeObj ||
                      !classeObj.examen ||
                      classeObj.examen.trim().length === 0
                    ) {
                      return "Admis(e) en classe supérieure";
                    } else {
                      return `Admis(e) au ${classeObj.examen}`;
                    }
                  })(),

                  "Redouble",
                  "Exclus(e)",
                ].map((d, i) => (
                  <View
                    key={i.toString()}
                    style={{
                      flexDirection: "row",
                      alignItems: "center",
                      marginTop: 3,
                    }}
                  >
                    <View
                      style={{
                        width: 200,
                        display: "flex",
                        alignItems: "flex-end",
                      }}
                    >
                      <Text style={{}}>{d + " : "}</Text>
                    </View>
                    <Text> Oui </Text>
                    <View style={styles.cadran_}>
                      <Text></Text>
                    </View>
                    <Text style={{ marginLeft: 8 }}> Non </Text>
                    <View style={styles.cadran_}>
                      <Text></Text>
                    </View>
                  </View>
                ))}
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
    color: "#555",
    justifyContent: "flex-start",
    alignItems: "center",
    fontSize: 9,
    fontFamily: "Roboto",
    fontWeight: "normal",
  },
  section: {
    // marginHorizontal: 40,
    // padding: 10,
    // flexGrow: 1,
  },
  cadran: {
    width: 38,
    borderWidth: 1,
    borderColor: "#0083cd",
    borderStyle: "solid",
    paddingHorizontal: 2,
    paddingVertical: 2,
    textAlign: "center",
    fontWeight: "bold",
    textTransform: "lowercase",
  },
  cadran_: {
    width: 16,
    height: 16,
    borderWidth: 1,
    borderColor: "#0083cd",
    borderStyle: "solid",
    paddingHorizontal: 2,
    paddingVertical: 2,
    textAlign: "center",
    fontWeight: "bold",
    textTransform: "lowercase",
  },
  cel: {
    borderBottom: 1,
    borderRight: 1,
    borderColor: "#ccc",
    flexDirection: "column",
    justifyContent: "center",
    alignItems: "center",
  },
  cel0: {
    // borderBottom: 1,
    borderRight: 1,
    borderColor: "#ccc",
    flexDirection: "column",
    justifyContent: "center",
    alignItems: "center",
  },
  cel_: {
    borderBottom: 1,
    borderRight: 1,
    borderColor: "#ccc",
    flexDirection: "column",
    justifyContent: "center",
    // alignItems: "center",
    paddingHorizontal: 3,
  },
  cel1: {
    borderTop: 1,
    borderBottom: 1,
    borderRight: 1,
    borderColor: "#ccc",
    flexDirection: "column",
    justifyContent: "center",
    alignItems: "center",
  },

  cel2: {
    width: 166,
    minHeight: 24,
    borderBottom: 1,
    borderRight: 1,
    borderColor: "#ccc",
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
    borderColor: "#ccc",
    flexDirection: "row",
  },
});
