import {useState} from "react";
import {api} from "../../services/api.tsx";
import {FileUp} from "lucide-react";

export const ImportUsers: React.FC = () => {
    const [file, setFile] = useState<File | null>(null);

    const handleImport = async () => {
        if (!file) {
            alert('Please select a file');
            return;
        }

        try {
            await api.importUsers(file);
            alert('File uploaded successfully!');
            setFile(null);
        } catch (err) {
            alert('Error uploading file');
        }
    };

    return (
        <div className="bg-white rounded-lg shadow p-6">
            <h3 className="text-xl font-bold mb-4">Import Users from CSV</h3>
            <div className="border-2 border-dashed border-gray-300 rounded-lg p-8 text-center">
                <FileUp className="w-12 h-12 text-gray-400 mx-auto mb-4" />
                <input
                    type="file"
                    accept=".csv"
                    onChange={(e) => setFile(e.target.files?.[0] || null)}
                    className="mb-4"
                />
                {file && <p className="text-sm text-gray-600 mb-4">Selected: {file.name}</p>}
                <button
                    onClick={handleImport}
                    disabled={!file}
                    className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 disabled:bg-gray-400"
                >
                    Upload
                </button>
            </div>
        </div>
    );
};