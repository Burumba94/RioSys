import { useContext } from "react";
import { AuthContext } from "../../context/AuthContext";
import { useNavigate } from "react-router-dom";

export default function Header() {
    const { user, logout } = useContext(AuthContext);
    const navigate = useNavigate();

    const handleLogout = () => {
        logout();
        navigate("/login");
    };

    return (
        <header className="bg-blue-700 text-white px-6 py-3 flex justify-between">
            <h1 className="font-bold"> Commune de Rufisque Nord </h1>

            {user && (
                <div className="flex items-center gap-4">
                    <span className="text-sm">
                        {user.prenom} {user.nom} ({user.role})
                    </span>
                    <button
                      onClick={handleLogout}
                      className="bg-red-500 px-3 py-1 rounded text-sm"
                    >
                        Déconnexion
                    </button>
                </div>
            )}
        </header>
    );
}