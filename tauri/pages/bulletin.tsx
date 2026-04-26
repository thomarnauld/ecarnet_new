import Bulletin from "../components/bulletin";
import { config } from "../helpers/config";
import AdminLayout from "../layouts/common";

const Home = (props: any) => {
  return (
    <Bulletin user={props.user} module={"eleve"} form_data={config.classe} />
  );
};

Home.getLayout = function getLayout(page: React.ReactElement) {
  return <AdminLayout>{page}</AdminLayout>;
};

export default Home;
