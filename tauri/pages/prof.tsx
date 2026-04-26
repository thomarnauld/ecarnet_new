import AdminLayout from "../layouts/common";
import Prof from "../components/prof";

const Home = (props: any) => {
  return (
    <Prof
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
