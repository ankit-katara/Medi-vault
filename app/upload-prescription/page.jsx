"use client";
import { useEffect, useState } from "react";
import { UserButton, useUser } from "@clerk/nextjs";

export default function CloudVaultUpload() {
  const { user, isLoaded, isSignedIn } = useUser();
  const [file, setFile] = useState(null);
  const [email, setEmail] = useState("");
  const [recordId, setRecordId] = useState("");

  useEffect(() => {
    if (isLoaded && isSignedIn) {
      const clerkEmail = user?.primaryEmailAddress?.emailAddress || "";
      setEmail(clerkEmail);
    }
  }, [isLoaded, isSignedIn, user]);

  const uploadFile = async () => {
    if (!isSignedIn) {
      alert("Please sign in to upload.");
      return;
    }

    if (!file) {
      alert("Please select a file.");
      return;
    }

    if (!email.trim()) {
      alert("Email not available for your account.");
      return;
    }

    const formData = new FormData();
    formData.append("file", file);

    const res = await fetch("/api/upload", {
      method: "POST",
      body: formData,
      credentials: 'include',
    });

    let data = null;
    try {
      data = await res.json();
    } catch (error) {
      alert("Upload failed: invalid server response");
      return;
    }

    if (data?.success) {
      setRecordId(data.data?.recordId || "");
    } else {
      const detail = data?.detail ? `: ${data.detail}` : "";
      alert(`${data?.error || "Upload failed"}${detail}`);
    }
  };

  return (
    <div
      className="min-h-screen bg-cover bg-center flex items-center justify-center px-4"
      style={{ backgroundImage: "url('/im.jpg')" }} // Add your Cloudinary URL here if needed
    >
      <div className="bg-white bg-opacity-90 backdrop-blur-md p-8 rounded-2xl shadow-lg w-full max-w-xl">
        <div className="flex items-center justify-between mb-6">
          <h1 className="text-3xl font-bold text-center text-blue-700">
            MediLink Secure Vault
          </h1>
          {isSignedIn && <UserButton afterSignOutUrl="/" />}
        </div>
        <input
          type="email"
          value={email}
          readOnly={isLoaded && isSignedIn}
          disabled={!isSignedIn}
          placeholder={
            isSignedIn
              ? "Email from your account"
              : "Sign in to auto-fill email"
          }
          className="w-full mb-4 border border-gray-300 rounded-lg p-2"
        />

        <input
          type="file"
          onChange={(e) => setFile(e.target.files[0])}
          className="w-full mb-4 border border-gray-300 rounded-lg p-2"
        />

        <button
          onClick={uploadFile}
          disabled={!isSignedIn}
          className="w-full bg-blue-600 text-white py-2 px-4 rounded-full hover:bg-white hover:text-blue-600 hover:border hover:border-blue-600 transition disabled:opacity-50 disabled:cursor-not-allowed"
        >
          Upload
        </button>

        {recordId && (
          <div className="mt-6 text-center">
            <p className="text-green-600 font-semibold">
              ✅ Encrypted upload saved!
            </p>
            {recordId && (
              <p className="text-sm text-gray-700 mt-2">
                Record ID: {recordId}
              </p>
            )}
            <a
              href={`/api/patient-records/${recordId}/decrypt`}
              className="text-blue-700 underline block mt-2"
            >
              Download Decrypted File
            </a>
          </div>
        )}
      </div>
    </div>
  );
}
