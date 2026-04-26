import Matiere from "../components/matiere";
import AdminLayout from "../layouts/common";

const Home = (props: any) => {
  return (
    <Matiere
      data={props.data}
      user={props.user}
      open={props.open}
      setOpen={props.setOpen}
      operation={props.operation}
      setOperation={props.setOperation}
      site={props.site}
      siteSelected={props.siteSelected}
      module={props.module}
      form_data={props.config}
      privilege={props.privilege}
      classeArr={props.classeArr}
      profArr={props.profArr}
      anneeArr={props.anneeArr}
      matiereArr={props.matiereArr}
    />
  );
};

Home.getLayout = function getLayout(page: React.ReactElement) {
  return <AdminLayout>{page}</AdminLayout>;
};

export default Home;
