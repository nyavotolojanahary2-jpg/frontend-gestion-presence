"use client";

import { useState, useRef, ChangeEvent } from "react";

export default function AjoutEtudiantForm() {
  const [photo, setPhoto] = useState<string | null>(null);
  const [form, setForm] = useState({
    nom: "",
    prenom: "",
    dateNaissance: "",
    adresse: "",
    genre: "",
    email: "",
    contactEtudiant: "",
    contactParent: "",
  });
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handlePhotoChange = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const url = URL.createObjectURL(file);
      setPhoto(url);
    }
  };

  const handleChange = (e: ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = () => {
    console.log("Étudiant soumis :", form, photo);
  };

  const handleAnnuler = () => {
    setForm({
      nom: "",
      prenom: "",
      dateNaissance: "",
      adresse: "",
      genre: "",
      email: "",
      contactEtudiant: "",
      contactParent: "",
    });
    setPhoto(null);
  };

  return (
    <div className="min-h-screen bg-base-200 flex justify-center items-start py-6 sm:py-10 px-4">
      <div className="bg-white rounded-2xl shadow-md p-4 sm:p-8 md:p-10 w-full max-w-lg">

        {/* Titre */}
        <h2 className="text-center text-xl sm:text-2xl font-bold text-[#2bbf9d] mb-6 sm:mb-8">
          Ajouter un étudiant
        </h2>

        {/* Photo */}
        <div className="flex flex-col items-center mb-6 sm:mb-8">
          <div
            className="w-20 h-20 sm:w-24 sm:h-24 rounded-full bg-[#d6e4e0] flex items-center justify-center cursor-pointer overflow-hidden mb-2 hover:opacity-80 transition"
            onClick={() => fileInputRef.current?.click()}
          >
            {photo ? (
              <img
                src={photo}
                alt="Photo étudiant"
                className="w-full h-full object-cover"
              />
            ) : (
              <span className="text-3xl sm:text-4xl text-[#7a9e97] leading-none">+</span>
            )}
          </div>
          <p className="text-xs sm:text-sm text-gray-400">Ajouter une photo 4 X 4</p>
          <input
            type="file"
            accept="image/*"
            ref={fileInputRef}
            onChange={handlePhotoChange}
            className="hidden"
          />
        </div>

        {/* Champs */}
        <div className="flex flex-col gap-3 sm:gap-4">

          {/* Nom */}
          <div>
            <label className="block text-sm text-gray-600 mb-1">Nom</label>
            <input
              name="nom"
              value={form.nom}
              onChange={handleChange}
              className="input input-bordered w-full text-sm sm:text-base"
            />
          </div>

          {/* Prénom */}
          <div>
            <label className="block text-sm text-gray-600 mb-1">Prénom</label>
            <input
              name="prenom"
              value={form.prenom}
              onChange={handleChange}
              className="input input-bordered w-full text-sm sm:text-base"
            />
          </div>

          {/* Date de naissance */}
          <div>
            <label className="block text-sm text-gray-600 mb-1">Date de naissance</label>
            <input
              type="date"
              name="dateNaissance"
              value={form.dateNaissance}
              onChange={handleChange}
              className="input input-bordered w-full text-sm sm:text-base"
            />
          </div>

          {/* Adresse */}
          <div>
            <label className="block text-sm text-gray-600 mb-1">Adresse</label>
            <input
              name="adresse"
              value={form.adresse}
              onChange={handleChange}
              className="input input-bordered w-full text-sm sm:text-base"
            />
          </div>

          {/* Genre */}
          <div>
            <label className="block text-sm text-gray-600 mb-1">Genre</label>
            <select
              name="genre"
              value={form.genre}
              onChange={handleChange}
              className="select select-bordered w-full text-sm sm:text-base"
            >
              <option value="">-- Sélectionner --</option>
              <option value="masculin">Masculin</option>
              <option value="feminin">Féminin</option>
            </select>
          </div>

          {/* Adresse Email */}
          <div>
            <label className="block text-sm text-gray-600 mb-1">Adresse Email</label>
            <input
              type="email"
              name="email"
              value={form.email}
              onChange={handleChange}
              className="input input-bordered w-full text-sm sm:text-base"
            />
          </div>

          {/* Contact étudiant */}
          <div>
            <label className="block text-sm text-gray-600 mb-1">Contact étudiant</label>
            <div className="flex items-center border border-gray-300 rounded-lg overflow-hidden focus-within:border-[#2bbf9d] transition">
              <span className="px-2 sm:px-3 py-3 bg-gray-50 text-gray-500 text-xs sm:text-sm border-r border-gray-300 whitespace-nowrap">
                +261
              </span>
              <input
                name="contactEtudiant"
                value={form.contactEtudiant}
                onChange={handleChange}
                className="flex-1 min-w-0 px-2 sm:px-3 py-3 text-sm outline-none"
                placeholder="XX XX XXX XX"
              />
            </div>
          </div>

          {/* Contact parent */}
          <div>
            <label className="block text-sm text-gray-600 mb-1">Contact parent</label>
            <div className="flex items-center border border-gray-300 rounded-lg overflow-hidden focus-within:border-[#2bbf9d] transition">
              <span className="px-2 sm:px-3 py-3 bg-gray-50 text-gray-500 text-xs sm:text-sm border-r border-gray-300 whitespace-nowrap">
                +261
              </span>
              <input
                name="contactParent"
                value={form.contactParent}
                onChange={handleChange}
                className="flex-1 min-w-0 px-2 sm:px-3 py-3 text-sm outline-none"
                placeholder="XX XX XXX XX"
              />
            </div>
          </div>

        </div>

        {/* Boutons */}
        <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 mt-6 sm:mt-8">
          <button
            onClick={handleSubmit}
            className="flex-1 py-3 bg-[#1e3a5f] hover:bg-[#162d4a] text-white text-sm sm:text-base font-semibold rounded-xl transition"
          >
            Enregistrer
          </button>
          <button
            onClick={handleAnnuler}
            className="flex-1 py-3 bg-[#2bbf9d] hover:bg-[#24a88a] text-white text-sm sm:text-base font-semibold rounded-xl transition"
          >
            Annuler
          </button>
        </div>

      </div>
    </div>
  );
}