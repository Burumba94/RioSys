import { useEffect, useState } from "react";
import axios from "../../api/axios";

export default function Procedures() {
    const [procedures, setProcedures] = useState([]);

    useEffect(() => {
        axios.get("/procedures").then(res => setProcedures(res.data));
    }, []);

    return (
        <div className="p-6">
            <h1 className="text-xl font-bold mb-4"> Procédures disponibles </h1>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {procedures.map(p => (
                    <a
                      key={p._id}
                      href={`/procedures/${p._id}`}
                      className="border p-4 rounded hover:shadow"
                    >
                      <h2 className="font-semibold">{p.nom}</h2>
                      <p className="text-sm">{p.description}</p>
                    </a>
                ))}
            </div>
        </div>        
    );
}