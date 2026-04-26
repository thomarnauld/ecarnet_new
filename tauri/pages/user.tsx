import User from "../components/user";
import AdminLayout from "../layouts/common";

const Home = (props: any) => {
  return (
    <User user={props.user} module={props.module} form_data={props.config} />
  );
};

Home.getLayout = function getLayout(page: React.ReactElement) {
  return <AdminLayout>{page}</AdminLayout>;
};

export default Home;
