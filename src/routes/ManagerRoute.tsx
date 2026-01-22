import ManagerLayout from "../layouts/ManagerLayout"
import { Outlet } from "react-router-dom";

const ManagerRoute:React.FC = () => {
  return (
    <ManagerLayout>
        <Outlet />
    </ManagerLayout>
  )
}

ManagerRoute.propTypes = {}

export default ManagerRoute