import Caisse from "../components/caisse";
import AdminLayout from "../layouts/common";

const Home = (props: any) => {
  return (
    <Caisse user={props.user} module={props.module} form_data={props.config} />
  );
};

Home.getLayout = function getLayout(page: React.ReactElement) {
  return <AdminLayout>{page}</AdminLayout>;
};

export default Home;
