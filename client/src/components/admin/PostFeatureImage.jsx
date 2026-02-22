import React, { useRef, useState } from "react";

export default function PostFeatureImage({
  formData,
  setFormData,
  oldImagePreview,
}) {
  const [imagePreview, setImagePreview] = useState(null);
  const fileInputRef = useRef(null);

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setFormData({ ...formData, image: file });
      // Create preview
      const reader = new FileReader();
      reader.onloadend = () => {
        setImagePreview(reader.result);
      };
      reader.readAsDataURL(file);
    }
  };

  return (
    <div>
      <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
        Featured Image
      </label>
      <input
        type="file"
        ref={fileInputRef}
        accept="image/jpeg,image/png,image/jpg,image/webp"
        onChange={handleImageChange}
        className="block w-full text-sm text-slate-500 dark:text-slate-400
                file:mr-4 file:py-2 file:px-4
                file:rounded-lg file:border-0
                file:text-sm file:font-semibold
                file:bg-blue-50 file:text-blue-700
                hover:file:bg-blue-100
                dark:file:bg-blue-900/30 dark:file:text-blue-400"
      />
      {imagePreview && (
        <div className="mt-4">
          <img
            src={imagePreview}
            alt="Preview"
            className="max-w-sm rounded-lg border border-slate-200 dark:border-slate-700"
          />
          <button
            type="button"
            onClick={() => {
              setImagePreview(null);
              setFormData({ ...formData, image: null });
              if (fileInputRef.current) {
                fileInputRef.current.value = "";
              }
            }}
            className="mt-2 text-sm text-red-600 hover:text-red-700 dark:text-red-400 dark:hover:text-red-300"
          >
            Unselect image
          </button>
        </div>
      )}
      {oldImagePreview && (
        <div className="border rounded-xl p-3 m-4">
          <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
            Current Featured Image{" "}
            <span className="font-semibold text-red-600">
              It will be removed if you choose a new image!
            </span>
          </label>
          <img
            src={oldImagePreview}
            alt="Current featured"
            className="max-w-sm rounded-lg border border-slate-200 dark:border-slate-700"
          />
        </div>
      )}
    </div>
  );
}
