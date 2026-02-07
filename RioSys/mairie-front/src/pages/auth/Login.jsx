import { useState, useContext } from "react";
import { useNavigate } from "react-router-dom";
import axios from "../../api/axios";
import { AuthContext } from "../../context/AuthContext";

export default function Login() {
    const [email, setEmail] = useState("");
    const [pasword, setPassword] = useState("");
    const { login } = useContext(AuthContext);
    const navigate = useNavigate();

    const handleSubmit =  async (e) => {
        e.preventDefault();
        try{
            const re = await axios.post("/auth/login", { email, password });
            login(res.data);

            if (res.data.user.role === "agent") navigate("/agent");
            else navigate("/procedures"); 
        } catch (err) {
            alert("Identifiants incorrects");
        }
    };

    return (
        <div className="min-h-screen flex items-center justify-center bg-gray-100">
            <form 
              onSubmit={handleSubmit}
              className="bg-white p-6 rounded shadow w-80"
            >
                <h1 className="text-xl font-bold mb-4 text-center"> Connexion </h1>

                <input
                   type="email"
                   placeholder="Email"
                   className="border p-2 w-full mb-3"
                   value={email}
                   onChange={e => setEmail(e.target.value)}
                />

                <input 
                  type="password"
                  placeholder="Mot de passe"
                  className="border p-2 w-full mb-4"
                  value={password}
                  onChange={e => setPassword(e.target.value)}
                />

                <button className="bg-blue-600 text-white w-full py-2 rounded">
                    Se connecter
                </button>
            </form>
        </div>
    );
}