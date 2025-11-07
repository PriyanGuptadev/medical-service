import { useState, useEffect } from "react";
import {
  Search,
  Plus,
  Ambulance,
  User,
  Loader,
  AlertCircle,
} from "lucide-react";
import type { FormData, Service } from "./types/service.types";
import ServiceCard from "./components/ServiceCard";
import Modal from "./components/Modal";
import ServiceForm from "./components/ServiceForm";
import axios from "axios";

// Main App
export default function App() {
  const [services, setServices] = useState<Service[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [total, setTotal] = useState(0);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [ambulanceCount, setAmbulanceCount] = useState(0);
  const [doctorCount, setDoctorCount] = useState(0);
  const [editingService, setEditingService] = useState<Service | undefined>();
  const [filterType, setFilterType] = useState<"all" | "ambulance" | "doctor">(
    "all"
  );

  const loadServices = async (page: number = 1) => {
    setLoading(true);
    setError(null);

    try {
      // Fetch all records once
      const response = await axios.get("http://localhost:5000/api/records");
      const allData = response.data;

      const startIndex = (page - 1) * 10;
      const endIndex = startIndex + 10;
      const paginatedData = allData.slice(startIndex, endIndex);

      setServices(paginatedData);
      setTotal(allData.length);
      setTotalPages(Math.ceil(allData.length / 10));
      setCurrentPage(page);

      const ambulanceCount = allData.filter(
        (s: any) => s.type === "ambulance"
      ).length;

      const doctorCount = allData.filter(
        (s: any) => s.type === "doctor"
      ).length;

      setAmbulanceCount(ambulanceCount);
      setDoctorCount(doctorCount);
    } catch (err) {
      console.error("❌ Error loading services:", err);
      setError("Failed to load services. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadServices();
  }, []);

  const handleCreate = async (data: FormData) => {
    try {
      await axios.post("http://localhost:5000/api/add", data);
      setIsModalOpen(false);
      loadServices(1);
    } catch (err) {
      setError("Failed to create service");
    }
  };

  const handleUpdate = async (data: FormData) => {
    if (!editingService) return;
    try {
      await axios.put(
        `http://localhost:5000/api/edit/${editingService.id}`,
        data
      );
      setIsModalOpen(false);
      setEditingService(undefined);
      loadServices(currentPage);
    } catch (err) {
      setError("Failed to update service");
    }
  };

  const handleDelete = async (id: number) => {
    if (!confirm("Are you sure you want to delete this service?")) return;
    try {
      await axios.delete(`http://localhost:5000/api/${id}`);
      loadServices(currentPage);
    } catch (err) {
      setError("Failed to delete service");
    }
  };

  const openEditModal = (service: Service) => {
    setEditingService(service);
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setIsModalOpen(false);
    setEditingService(undefined);
  };

  const filteredServices =
    filterType === "all"
      ? services
      : services.filter((s) => s.type === filterType);

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      <div className="max-w-7xl mx-auto px-4 py-8">
        {/* Header */}
        <div className="bg-white rounded-lg shadow-md p-6 mb-8">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
            <div>
              <h1 className="text-3xl font-bold text-gray-900 mb-2">
                Emergency Services Finder
              </h1>
              <p className="text-gray-600">
                Find nearby ambulances and doctors quickly
              </p>
            </div>
            <button
              onClick={() => setIsModalOpen(true)}
              className="flex items-center gap-2 bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition shadow-md"
            >
              <Plus size={20} />
              Add New Service
            </button>
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
          <div className="bg-white rounded-lg shadow p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-600 text-sm">Total Services</p>
                <p className="text-3xl font-bold text-gray-900">{total}</p>
              </div>
              <div className="bg-blue-100 p-3 rounded-lg">
                <Search className="text-blue-600" size={24} />
              </div>
            </div>
          </div>
          <div className="bg-white rounded-lg shadow p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-600 text-sm">Ambulances</p>
                <p className="text-3xl font-bold text-red-600">
                  {ambulanceCount}
                </p>
              </div>
              <div className="bg-red-100 p-3 rounded-lg">
                <Ambulance className="text-red-600" size={24} />
              </div>
            </div>
          </div>
          <div className="bg-white rounded-lg shadow p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-600 text-sm">Doctors</p>
                <p className="text-3xl font-bold text-blue-600">
                  {doctorCount}
                </p>
              </div>
              <div className="bg-blue-100 p-3 rounded-lg">
                <User className="text-blue-600" size={24} />
              </div>
            </div>
          </div>
        </div>

        {/* Filter */}
        <div className="bg-white rounded-lg shadow p-4 mb-6">
          <div className="flex gap-2">
            <button
              onClick={() => setFilterType("all")}
              className={`px-4 py-2 rounded-lg transition ${
                filterType === "all"
                  ? "bg-blue-600 text-white"
                  : "bg-gray-100 text-gray-700 hover:bg-gray-200"
              }`}
            >
              All
            </button>
            <button
              onClick={() => setFilterType("ambulance")}
              className={`px-4 py-2 rounded-lg transition ${
                filterType === "ambulance"
                  ? "bg-red-600 text-white"
                  : "bg-gray-100 text-gray-700 hover:bg-gray-200"
              }`}
            >
              Ambulances
            </button>
            <button
              onClick={() => setFilterType("doctor")}
              className={`px-4 py-2 rounded-lg transition ${
                filterType === "doctor"
                  ? "bg-blue-600 text-white"
                  : "bg-gray-100 text-gray-700 hover:bg-gray-200"
              }`}
            >
              Doctors
            </button>
          </div>
        </div>

        {/* Loading State */}
        {loading && (
          <div className="flex flex-col items-center justify-center py-20">
            <Loader className="animate-spin text-blue-600 mb-4" size={48} />
            <p className="text-gray-600">Loading services...</p>
          </div>
        )}

        {/* Error State */}
        {error && !loading && (
          <div className="bg-red-50 border border-red-200 rounded-lg p-6 flex items-start gap-3">
            <AlertCircle className="text-red-600 flex-shrink-0" size={24} />
            <div>
              <h3 className="font-semibold text-red-900 mb-1">Error</h3>
              <p className="text-red-700">{error}</p>
              <button
                onClick={() => loadServices(currentPage)}
                className="mt-3 text-red-600 hover:text-red-800 font-medium"
              >
                Try Again
              </button>
            </div>
          </div>
        )}

        {/* Empty State */}
        {!loading && !error && filteredServices.length === 0 && (
          <div className="bg-white rounded-lg shadow p-12 text-center">
            <div className="bg-gray-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
              <Search className="text-gray-400" size={32} />
            </div>
            <h3 className="text-xl font-semibold text-gray-900 mb-2">
              No services found
            </h3>
            <p className="text-gray-600 mb-6">
              {filterType === "all"
                ? "There are no services available yet."
                : `No ${filterType}s found. Try changing the filter.`}
            </p>
            <button
              onClick={() => setIsModalOpen(true)}
              className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition"
            >
              Add Your First Service
            </button>
          </div>
        )}

        {/* Services Grid */}
        {!loading && !error && filteredServices.length > 0 && (
          <>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
              {filteredServices.map((service) => (
                <ServiceCard
                  key={service.id}
                  service={service}
                  onEdit={() => openEditModal(service)}
                  onDelete={() => handleDelete(service.id)}
                />
              ))}
            </div>

            {/* Pagination */}
            {totalPages > 1 && (
              <div className="flex justify-center gap-2">
                <button
                  onClick={() => loadServices(currentPage - 1)}
                  disabled={currentPage === 1}
                  className="px-4 py-2 bg-white rounded-lg shadow disabled:opacity-50 disabled:cursor-not-allowed hover:bg-gray-50 transition"
                >
                  Previous
                </button>
                <div className="flex gap-2">
                  {Array.from({ length: totalPages }, (_, i) => i + 1).map(
                    (page) => (
                      <button
                        key={page}
                        onClick={() => loadServices(page)}
                        className={`px-4 py-2 rounded-lg shadow transition ${
                          page === currentPage
                            ? "bg-blue-600 text-white"
                            : "bg-white hover:bg-gray-50"
                        }`}
                      >
                        {page}
                      </button>
                    )
                  )}
                </div>
                <button
                  onClick={() => loadServices(currentPage + 1)}
                  disabled={currentPage === totalPages}
                  className="px-4 py-2 bg-white rounded-lg shadow disabled:opacity-50 disabled:cursor-not-allowed hover:bg-gray-50 transition"
                >
                  Next
                </button>
              </div>
            )}
          </>
        )}

        {/* Modal */}
        <Modal isOpen={isModalOpen} onClose={closeModal}>
          <ServiceForm
            service={editingService}
            onSubmit={editingService ? handleUpdate : handleCreate}
            onCancel={closeModal}
          />
        </Modal>
      </div>
    </div>
  );
}
