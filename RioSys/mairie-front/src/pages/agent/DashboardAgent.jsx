import MainLayout from "../../components/layout/MainLayout";

export default function DashboardAgent() {
    //Mock data (en attendant l'API...)
    const dossiers = [
        {
            id: 1,
            numero: "RN-2025-001",
            procedure:"Acte de naissance",
            statut: "En attente",
        },
        {
            id: 2,
            numero: "RN-2025-002",
            procedure: "Attestation de résidence",
            statut: "En traitement",
        },
    ];

    return (
        <MainLayount>
            <h2 className="text-xl font-bold mb-4"> Dossiers à traiter </h2>

            <table className="w-full bg-white rounded shadow">
                <thead className="bg-gray-200">
                    <tr>
                        <th className="p-2 text-left"> N° Dossier </th>
                        <th className="p-2 text-left"> Procédure </th>
                        <th className="p-2"> Statut </th>
                        <th className="p-2"> Action </th>
                    </tr>
                </thead>
                <tbody>
                    {dossiers.map((d) => (
                        <tr key={d.id} className="border-t">
                            <td className="p-2">{d.numero}</td>
                            <td className="p-2">{d.procedure}</td>
                            <td className="p-2 text-center">{d.statut}</td>
                            <td className="p-2 text-center">
                                <button className="text-blue-600 underline">
                                    Ouvrir
                                </button>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </MainLayount>
    );
}