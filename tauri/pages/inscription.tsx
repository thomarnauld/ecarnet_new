import Scolarite from "../components/scolarite";
import AdminLayout from "../layouts/common";

const Home = (props: any) => {
  return (
    <Scolarite
      user={props.user}
      mode={"inscription"}
      module={"eleve"}
      form_data={props.config}
    />
  );
};

Home.getLayout = function getLayout(page: React.ReactElement) {
  return <AdminLayout>{page}</AdminLayout>;
};

export default Home;
