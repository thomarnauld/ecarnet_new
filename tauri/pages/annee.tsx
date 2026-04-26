import Annee from "../components/annee";
import AdminLayout from "../layouts/common";

const Home = (props: any) => {
  return (
    <Annee
      data={props.data}
      user={props.user}
      module={"site"}
      form_data={props.config}
    />
  );
};

Home.getLayout = function getLayout(page: React.ReactElement) {
  return <AdminLayout>{page}</AdminLayout>;
};

export default Home;
