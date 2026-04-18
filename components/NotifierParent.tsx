"use client";

import { useState, ChangeEvent } from "react";

interface NotifierParentProps {
  nomParent?: string;
}

export default function NotifierParent({ nomParent = "jeannot rakoto" }: NotifierParentProps) {
  const [message, setMessage] = useState("");

  const handleEnvoyer = () => {
    console.log("Message envoyé au parent:", message);
  };

  const handleAnnuler = () => {
    setMessage("");
  };

  return (
    <div className="min-h-screen bg-base-200 flex justify-center items-start py-6 sm:py-10 px-4">
      <div className="bg-white rounded-2xl shadow-md p-4 sm:p-8 md:p-10 w-full max-w-lg">

        {/* Titre */}
        <h2 className="text-center text-lg sm:text-xl font-bold text-[#2bbf9d] mb-1 truncate px-2">
          Notifier le parent
        </h2>
        <div className="text-center text-gray-500 text-sm sm:text-base mb-6 sm:mb-8 truncate px-2">
          ({nomParent})
        </div>

        <div className="flex flex-col gap-4 sm:gap-5">
          {/* Message */}
          <div>
            <label className="block text-sm text-gray-600 mb-1">Contenu du message</label>
            <textarea
              name="message"
              value={message}
              onChange={e => setMessage(e.target.value)}
              rows={4}
              className="textarea textarea-bordered w-full resize-none text-sm sm:text-base"
            />
          </div>
        </div>

        {/* Boutons */}
        <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 mt-6 sm:mt-8">
          <button
            onClick={handleEnvoyer}
            className="flex-1 py-3 bg-[#1e295f] hover:bg-[#162d4a] text-white text-sm sm:text-base font-semibold rounded-xl transition"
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