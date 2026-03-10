import { useNavigate } from "react-router-dom";

const Home = () =>
{
    const navigate = useNavigate();

    return (
        <>
            <p>Hello World at Home</p>
            <button value={"Login"} onClick={() => navigate('/login')}>Login</button>
            <button value={"Prices"} onClick={() => navigate('/prices')}>Prices</button>
        </>
    )
}

export default Home;