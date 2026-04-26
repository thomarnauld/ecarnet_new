import { Col, Typography } from "antd";
import React from "react";
import AdminLayout from "../layouts/common";
const { Title, Text } = Typography;

const Home = (props: any) => {
  return (
    <>
      <Col
        lg={{
          span: 20,
          offset: 2,
        }}
        style={{
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          alignItems: "center",
          marginBottom: 80,
          marginTop: 60,
        }}
      >
        {/* <BookFilled
          style={{ color: "#0083cd", fontSize: 180, marginTop: 30 }}
        /> */}
        <Title level={2}>Bienvenu.e</Title>
        {/* <Text style={{ color: "#0083cd", fontSize: 26 }}>
          Le carnet de correspondance électronique
        </Text>
        <Text style={{}}>
          Votre partenaire idéal pour optimiser la gestion quotidienne de votre
          école
        </Text>

        <Text style={{ fontSize: 20, marginTop: 60, color: "#666" }}>
          Classe{" "}
          <span style={{ color: "#0083cd", fontWeight: "bold" }}>08</span> .
          Effectif{" "}
          <span style={{ color: "#0083cd", fontWeight: "bold" }}>78</span>{" "}
          33f(23%) 65m(23%) . Prof{" "}
          <span style={{ color: "#0083cd", fontWeight: "bold" }}>02</span>
        </Text> */}
      </Col>

      {/* <Divider orientation="left">
        Classe 08, Effectif 101, 37F(12%) 12M(23%), Prof 08{" "}
      </Divider>
      <Col
        lg={{
          span: 20,
          offset: 2,
        }}
      >
        <Row justify="center" align="top">
          <Col span={6}>
            <Card bordered={false}>
              <Statistic
                style={{ fontSize: 50 }}
                precision={2}
                // valueStyle={{ color: "#0083cd" }}
              />
            </Card>
          </Col>
          <Col span={6}>
            <Card bordered={false}>
              <Statistic
                style={{ fontSize: 50 }}
                precision={2}
                valueStyle={{ color: "#0083cd" }}
              />
            </Card>
          </Col>
        </Row>
      </Col> */}
    </>
  );
};

Home.getLayout = function getLayout(page: React.ReactElement) {
  return <AdminLayout>{page}</AdminLayout>;
};

export default Home;
