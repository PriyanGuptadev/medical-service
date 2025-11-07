export interface Service {
  id: number;
  type: "ambulance" | "doctor";
  title: string;
  description: string;
  location: string;
  image?: string;
  createdAt: string;
}

export interface FormData {
  type: "ambulance" | "doctor";
  title: string;
  description: string;
  location: string;
  image: string;
}
