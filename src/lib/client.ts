import { createClient } from "@sanity/client";

// Reemplaza el placeholder con el ID real de tu proyecto de Sanity.
// Búscalo en el archivo 'sanity.json' dentro de tu carpeta 'feud-cms'.
export const client = createClient({
  projectId: "3ysleje5", 
  dataset: "production",          
  apiVersion: "2023-03-01",       
  useCdn: true,                   
});