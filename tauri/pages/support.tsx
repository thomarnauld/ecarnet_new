import Support from "../components/support";
import AdminLayout from "../layouts/common";

const Home = (props: any) => {
  return (
    <Support user={props.user} module={props.module} form_data={props.config} />
  );
};

Home.getLayout = function getLayout(page: React.ReactElement) {
  return <AdminLayout>{page}</AdminLayout>;
};

export default Home;
