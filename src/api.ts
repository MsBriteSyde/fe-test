


// Add this declaration so TypeScript knows about import.meta.env
interface ImportMetaEnv {
    readonly VITE_API_URL: string;
    // add other env variables here if needed
}

interface ImportMeta {
    readonly env: ImportMetaEnv;
}

export type Employee = {
    employee_id: number;
    name: string;
    department: string;
    role: string;

};

const url = import.meta.env.VITE_API_URL;

export const getEmployees = async () : Promise<Employee[]> => {
    const response = await fetch(`${url}/employee`);
    if (!response.ok) {
        throw new Error('Failed to fetch employees');
    }
    return response.json();
};