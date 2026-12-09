import { Digimon } from "@/types/digimon";

export const getDigimon = async (): Promise<Digimon[]> => {
    try{
        const response = await fetch("https://digimon-api.vercel.app/api/digimon"); 
        if(!response.ok){
            throw new Error("The list did not come back. Status: " + response.status); 
        }
        const data = await response.json(); 
        return data; 
    }catch(error){
        console.log(error); 
        return []; 
    }
}