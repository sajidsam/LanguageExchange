import toast from "react-hot-toast";
import Swal from "sweetalert2";

export const notifySuccess = (message) => toast.success(message);
export const notifyError = (message) => toast.error(message);

export const confirmAction = async ({
  title = "Are you sure?",
  text = "This action cannot be undone.",
  confirmButtonText = "Yes, proceed",
} = {}) => {
  const result = await Swal.fire({
    title,
    text,
    icon: "warning",
    showCancelButton: true,
    confirmButtonColor: "#0d9488",
    cancelButtonColor: "#ef4444",
    confirmButtonText,
  });
  return result.isConfirmed;
};
