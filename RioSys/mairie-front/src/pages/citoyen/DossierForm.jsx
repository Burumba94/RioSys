import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import axios from "../../api/axios";

export default function DossierForm() {
    const { id } = useParams();
    const [procedure, setProcedure] = useState(null);
    const [values, setValues] = useState({});

    useEffect(() => {
        axios.get(`/procedures${id}`).then(res => setProcedure(res.data));
    }, [id]);

    const handleChange = (label, value) => {
        setValues({ ...values, [label]: value });
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        axios.post("/dossiers", {
            procedure: id,
            valeurs: values
        });
    };

    if (!procedure) return null;

    return (
        <form onSubmit={handleSubmit} className="p-6 space-y-4">
            <h1 className="text-xl font-bold">{procedure.nom}</h1>

            {procedure.champs.map((champ, i) => (
                <div key={i}>
                    <label className="block">{champ.label}</label>
                    <input
                      type={champ.type}
                      required={champ.obligatoire}
                      className="border p-2 w-full"
                      onChange={(e) => handleChange(champ.label, e.target.value)}
                    />
                </div>
            ))}

            <button className="bg-blue-600 text-white px-4 py-2 rounded">
                Soumettre
            </button>
        </form>
    );
}