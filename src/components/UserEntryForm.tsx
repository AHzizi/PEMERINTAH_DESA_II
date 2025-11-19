import { useState } from 'react';
import { UserData } from '../types/quiz';

interface UserEntryFormProps {
  onStart: (userData: UserData) => void;
  darkMode: boolean;
}

export default function UserEntryForm({ onStart, darkMode }: UserEntryFormProps) {
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [errors, setErrors] = useState({ firstName: '', lastName: '' });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const newErrors = { firstName: '', lastName: '' };
    let isValid = true;

    if (!firstName.trim()) {
      newErrors.firstName = 'Nama depan harus diisi';
      isValid = false;
    }

    if (!lastName.trim()) {
      newErrors.lastName = 'Nama belakang harus diisi';
      isValid = false;
    }

    setErrors(newErrors);

    if (isValid) {
      onStart({ firstName: firstName.trim(), lastName: lastName.trim() });
    }
  };

  return (
    <div className={`min-h-screen flex items-center justify-center p-4 ${darkMode ? 'bg-gray-900' : 'bg-gradient-to-br from-pink-50 to-white'}`}>
      <div className={`w-full max-w-md ${darkMode ? 'bg-gray-800' : 'bg-white'} rounded-2xl shadow-2xl p-8`}>
        <div className="text-center mb-8">
          <h1 className={`text-3xl font-bold mb-2 ${darkMode ? 'text-pink-400' : 'text-pink-600'}`}>
            LATIHAN SOAL
          </h1>
          <h2 className={`text-xl font-semibold ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>
            PEMERINTAH DESA II
          </h2>
          <p className={`mt-4 ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
            Masukkan nama Anda untuk memulai kuis
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <label htmlFor="firstName" className={`block text-sm font-medium mb-2 ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>
              Nama Depan
            </label>
            <input
              type="text"
              id="firstName"
              value={firstName}
              onChange={(e) => setFirstName(e.target.value)}
              className={`w-full px-4 py-3 rounded-lg border-2 focus:outline-none focus:ring-2 transition-all ${
                errors.firstName
                  ? 'border-red-500 focus:ring-red-500'
                  : darkMode
                  ? 'border-gray-600 focus:ring-pink-500 bg-gray-700 text-white'
                  : 'border-gray-300 focus:ring-pink-500 bg-white'
              }`}
              placeholder="Masukkan nama depan"
            />
            {errors.firstName && (
              <p className="text-red-500 text-sm mt-1">{errors.firstName}</p>
            )}
          </div>

          <div>
            <label htmlFor="lastName" className={`block text-sm font-medium mb-2 ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>
              Nama Belakang
            </label>
            <input
              type="text"
              id="lastName"
              value={lastName}
              onChange={(e) => setLastName(e.target.value)}
              className={`w-full px-4 py-3 rounded-lg border-2 focus:outline-none focus:ring-2 transition-all ${
                errors.lastName
                  ? 'border-red-500 focus:ring-red-500'
                  : darkMode
                  ? 'border-gray-600 focus:ring-pink-500 bg-gray-700 text-white'
                  : 'border-gray-300 focus:ring-pink-500 bg-white'
              }`}
              placeholder="Masukkan nama belakang"
            />
            {errors.lastName && (
              <p className="text-red-500 text-sm mt-1">{errors.lastName}</p>
            )}
          </div>

          <button
            type="submit"
            className="w-full bg-gradient-to-r from-pink-500 to-pink-600 hover:from-pink-600 hover:to-pink-700 text-white font-semibold py-3 px-6 rounded-lg transition-all transform hover:scale-105 shadow-lg"
          >
            Mulai Kuis
          </button>
        </form>

        <div className={`mt-6 text-center text-sm ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>
          <p>20 soal • 20 menit • Pilihan Ganda (A-E)</p>
        </div>
      </div>
    </div>
  );
}
