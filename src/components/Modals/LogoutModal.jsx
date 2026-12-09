import React from "react";
import { Modal } from "antd";
import { LogOut } from "lucide-react";

const LogoutModal = ({ open, onCancel, onConfirm }) => (
  <Modal
    open={open}
    footer={null}
    closable={false}
    centered
    width={650}
    zIndex={4000}
    onCancel={onCancel}
  >
    <div className="flex flex-col items-center text-center px-2 py-6 sm:px-6 ">
      <div className="w-16 h-16 rounded-full bg-[#FEF2F2] flex items-center justify-center">
        <LogOut size={26} className="text-[#E7000B]" />
      </div>

      <h2 className="mt-6 text-[20px] font-semibold text-[#101828]">
        Log out of your account?
      </h2>
      <p className="mt-2 text-sm text-gray-500 max-w-sm">
        You are about to securely end your current session. You will need to
        sign in again to access your form.
      </p>

      <div className="flex gap-4 mt-8">
        <button
          type="button"
          onClick={onCancel}
          className="px-10 py-2 rounded-xl border border-[#D1D5DC] bg-white text-sm cursor-pointer"
        >
          Cancel
        </button>
        <button
          type="button"
          onClick={onConfirm}
          className="px-10 py-2 rounded-xl bg-[#E7000B] text-white text-sm cursor-pointer"
        >
          Log Out
        </button>
      </div>
    </div>
  </Modal>
);

export default LogoutModal;
