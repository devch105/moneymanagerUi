import Dashboard from "../components/Dashboard";
import useUser from "../hooks/useUser";

const  Filter = () => {
  useUser();
    return (
    <Dashboard activemenu ="Filters" >
        This is filter page 
      </Dashboard>
    )
}
export default Filter;