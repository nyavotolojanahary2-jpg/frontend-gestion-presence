"use client";

import { useState, ChangeEvent } from "react";

interface NotifierEtudiantProps {
  nomEtudiant?: string;
}

export default function NotifierEtudiant({ nomEtudiant = "lahatra rafano" }: NotifierEtudiantProps) {
  const [form, setForm] = useState({
    moyen: "",
    objet: "",
    message: "",
  });

  const handleChange = (
    e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleEnvoyer = () => {
    console.log("Notification envoyée :", form);
  };

  const handleAnnuler = () => {
    setForm({ moyen: "", objet: "", message: "" });
  };

  return (
    <div className="min-h-screen bg-base-200 flex justify-center items-start py-6 sm:py-10 px-4">
      <div className="bg-white rounded-2xl shadow-md p-4 sm:p-8 md:p-10 w-full max-w-lg">

        {/* Titre */}
        <h2 className="text-center text-lg sm:text-xl font-bold text-[#2bbf9d] mb-6 sm:mb-8 truncate px-2">
          Notifier {nomEtudiant}
        </h2>

        <div className="flex flex-col gap-4 sm:gap-5">

          {/* Choisir par */}
          <div>
            <label className="block text-sm text-gray-600 mb-2">Choisir par</label>
            <div className="flex flex-row gap-4 sm:gap-6 ml-1">
              <label className="flex items-center gap-2 cursor-pointer text-sm text-gray-700">
                <input
                  type="radio"
                  name="moyen"
                  value="sms"
                  checked={form.moyen === "sms"}
                  onChange={handleChange}
                  className="radio radio-sm border-gray-400"
                />
                SMS
              </label>
              <label className="flex items-center gap-2 cursor-pointer text-sm text-gray-700">
                <input
                  type="radio"
                  name="moyen"
                  value="email"
                  checked={form.moyen === "email"}
                  onChange={handleChange}
                  className="radio radio-sm border-gray-400"
                />
                e-mail
              </label>
            </div>
          </div>

          {/* Objet */}
          <div>
            <label className="block text-sm text-gray-600 mb-1">Objet</label>
            <input
              name="objet"
              value={form.objet}
              onChange={handleChange}
              className="input input-bordered w-full text-sm sm:text-base"
            />
          </div>

          {/* Message */}
          <div>
            <label className="block text-sm text-gray-600 mb-1">Message</label>
            <textarea
              name="message"
              value={form.message}
              onChange={handleChange}
              rows={4}
              className="textarea textarea-bordered w-full resize-none text-sm sm:text-base"
            />
          </div>

        </div>

        {/* Boutons */}
        <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 mt-6 sm:mt-8">
          <button
            onClick={handleEnvoyer}
            className="flex-1 py-3 bg-[#1e3a5f] hover:bg-[#162d4a] text-white text-sm sm:text-base font-semibold rounded-xl transition"
          >
            Envoyer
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