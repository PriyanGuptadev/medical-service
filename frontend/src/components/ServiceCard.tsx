import { Ambulance, Edit2, MapPin, Trash2, User } from "lucide-react";
import type { Service } from "../types/service.types";

const ServiceCard: React.FC<{
  service: Service;
  onEdit: () => void;
  onDelete: () => void;
}> = ({ service, onEdit, onDelete }) => {
  return (
    <div className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition">
      {service.image && (
        <img
          src={service.image}
          alt={service.title}
          className="w-full h-48 object-cover"
        />
      )}
      <div className="p-4">
        <div className="flex items-start justify-between mb-2">
          <div className="flex items-center gap-2">
            {service.type === "ambulance" ? (
              <Ambulance className="text-red-500" size={24} />
            ) : (
              <User className="text-blue-500" size={24} />
            )}
            <span className="text-xs font-semibold uppercase text-gray-500">
              {service.type}
            </span>
          </div>
          <div className="flex gap-2">
            <button
              onClick={onEdit}
              className="text-blue-600 hover:text-blue-800 transition"
              title="Edit"
            >
              <Edit2 size={18} />
            </button>
            <button
              onClick={onDelete}
              className="text-red-600 hover:text-red-800 transition"
              title="Delete"
            >
              <Trash2 size={18} />
            </button>
          </div>
        </div>

        <h3 className="text-lg font-semibold mb-2">{service.title}</h3>
        <p className="text-gray-600 text-sm mb-3">{service.description}</p>

        <div className="flex items-start gap-2 text-gray-500 text-sm">
          <MapPin size={16} className="mt-0.5 flex-shrink-0" />
          <span>{service.location}</span>
        </div>
      </div>
    </div>
  );
};

export default ServiceCard;
