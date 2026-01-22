import { useNavigate } from "react-router-dom";


const LoginPage = () => {
    const navigate = useNavigate();
  return (
    <div className="flex flex-col items-center justify-center w-full min-h-screen bg-gray-100 ">
        <button className="bg-blue-500 text-white w-full px-4 py-2 rounded cursor-pointer"
            onClick={() => {navigate("/");
            }}
        >
            Login
        </button>
    </div>
  )
}

LoginPage.propTypes = {}

export default LoginPage