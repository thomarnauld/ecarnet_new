//const inter = Inter({ subsets: ["latin"] });
import { GoogleOutlined } from "@ant-design/icons";
import { Button, Col, Row, Space } from "antd";
import { useRouter } from "next/router";
import useAuth from "../hooks/useAuth";
import useCommon from "../hooks/useCommon";
import AdminLayout from "../layouts/common";

const Home = (props: any) => {
  const { connexion } = useAuth();
  const router = useRouter();
  const { info } = useCommon();

  return (
    <Row justify="space-around" align="middle">
      <Col>
        <div className="btn-wrapper text-center">
          <Button
            className="btn-neutral btn-icon"
            style={{
              backgroundColor: "red",
              paddingLeft: 30,
              paddingRight: 30,
            }}
            danger
            shape="round"
            size={"large"}
            onClick={async () => {
              connexion().then((res) => {
                //console.log("first,res", res);
                if (res) {
                  router.push("/");
                  info("Authentification réussie 👍🏾", "success");
                } else {
                  info("Authentification échouée 👎🏾", "error");
                }
              });
            }}
          >
            <Space>
              <span className="btn-inner--icon">
                <GoogleOutlined style={{ color: "#fff" }} />
              </span>
              <span className="btn-inner--text" style={{ color: "#fff" }}>
                AUTHENTIFICATION
              </span>
            </Space>
          </Button>
        </div>
      </Col>
    </Row>
  );
};

Home.getLayout = function getLayout(page: React.ReactElement) {
  return <AdminLayout>{page}</AdminLayout>;
};

export default Home;
