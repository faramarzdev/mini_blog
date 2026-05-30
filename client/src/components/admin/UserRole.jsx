import { useState } from "react";
import Button from "./Button";
import Modal from "./Modal";
import api from "../../config/api";
import LoadingSpinner from "../LoadingSpinner";

export default function UserRole({ user, onRoleChange }) {
  const [showModal, setShowModal] = useState(false);
  const [roleToSave, setRoleToSave] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleSave = async () => {
    const userId = user.id;

    if (!roleToSave) {
      alert("Please select a role to save.");
      return;
    }
    if (roleToSave === user.role) {
      alert("Selected role is the same as current role. No changes to save.");
      return;
    }
    if (!["user", "editor", "admin"].includes(roleToSave)) {
      alert("Invalid role selected.");
      return;
    }

    try {
      setLoading(true);
      await api.patch(`/admin/users/${userId}/role`, { role: roleToSave });
      setShowModal(false);
      onRoleChange();
    } catch (err) {
      alert(err.response?.data?.message || "Failed to save role change");
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <Button
        variant={
          user.role === "admin"
            ? "danger"
            : user.role === "editor"
              ? "warning"
              : "secondary"
        }
        children={user.role}
        onClick={() => setShowModal(true)}
      />
      {showModal && (
        <>
          <Modal
            title="Role Details"
            isOpen={showModal}
            onClose={() => setShowModal(false)}
          >
            <p className="text-sm text-slate-600 dark:text-slate-400 mb-6">
              User: <b>{user.name}</b> <br />
              Role: <b>{user.role}</b>
            </p>
            <div className="items-center gap-3 border rounded-2xl p-3">
              <h4 className="font-bold">Change role:</h4>
              {loading && (
                <div>
                  <LoadingSpinner /> Saving changes...
                </div>
              )}

              <input
                type="radio"
                id="role_user"
                name="role"
                value="user"
                onChange={() => setRoleToSave("user")}
                checked={roleToSave === "user"}
              />
              <label className="ms-2" htmlFor="role_user">
                User
              </label>
              <br />
              <input
                type="radio"
                id="role_editor"
                name="role"
                value="editor"
                onChange={() => setRoleToSave("editor")}
                checked={roleToSave === "editor"}
              />
              <label className="ms-2" htmlFor="role_editor">
                Editor
              </label>
              <br />
              <input
                type="radio"
                id="role_admin"
                name="role"
                value="admin"
                onChange={() => setRoleToSave("admin")}
                checked={roleToSave === "admin"}
              />
              <label className="ms-2" htmlFor="role_admin">
                Admin
              </label>
              <Button
                onClick={() => handleSave()}
                className="mt-3"
                disabled={loading}
              >
                Save
              </Button>
            </div>
          </Modal>
        </>
      )}
    </>
  );
}
