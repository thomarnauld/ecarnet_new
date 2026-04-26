import { UserOutlined } from "@ant-design/icons";
import { Flex, Form, Layout, Space } from "antd";
import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Form_, SwitchYear } from "../components/all";
import useAll from "../components/all/hook";
import AdminLayout from "../layouts/common";
import { RootState } from "../store/configureStore";
import { addInfo } from "../store/Reducers/dataSlice";
import sty from "../styles/admin.module.css";
const { Header, Content } = Layout;

const Home = (props: any) => {
  const dispatch = useDispatch();

  const [form] = Form.useForm();
  const recordSelected = useSelector((state: RootState) => {
    return state.data.info;
  });

  const dataSelect = {};

  const _: any = useAll({
    form,
    form_data: props.config,
    user: props.user,
    module: "info",
  });

  useEffect(() => {
    let record_ = _.onFill({ ...recordSelected });
    form.setFieldsValue(record_);
  }, []);

  const onFinish = async (values: any) => {
    if (_.sending) return;
    // _.setSending(true);

    const id = recordSelected?.id; //info

    const vala = await _.onFinish_({
      id,
      values,
      form_data: props.form_data,
      operation: "modifier",
      dataSwitch: _.dataSwitch,
      dataSelect,
      deleteFile: _.deleteFile,
      uploadFile: _.uploadFile,
      uploadImg: _.uploadImg,
      changeCheck: _.changeCheck,
      changeRadio: _.changeRadio,
    });

    const valb = await _.additionalDataDefault({
      id,
      operation: "modifier",
      user: props.user,
    });
    values = { ...vala, ...valb };

    // _.onClose();
    _.operationFct({
      module,
      value: values,
      operation: "modifier",
      coll_: `client/${props.user.client}/info`,
    });
    dispatch(addInfo(values));
    _.setSending(false);
  };

  return (
    <Layout className="site-layout">
      <Content className={sty.content}>
        <Header className={sty.header}>
          <Flex wrap className={sty.header_flex}>
            <Space style={{ color: "#fff" }}>
              <span style={{ color: "#fff" }}>
                <UserOutlined /> {props.user.user_nomcomplet}
              </span>
            </Space>

            <Space style={{ color: "#fff" }}>
              <SwitchYear />
            </Space>
          </Flex>
        </Header>
        <div style={{ height: 30 }}></div>
        <Form_
          _={_}
          operation={"modifier"}
          form={form}
          form_data={props.config}
          onFinish={onFinish}
          recordSelected={recordSelected}
          hideCancel={true}
        />
      </Content>
    </Layout>
  );
};

Home.getLayout = function getLayout(page: React.ReactElement) {
  return <AdminLayout>{page}</AdminLayout>;
};

export default Home;
