import { type ToastContainerProps, ToastContainer } from "react-toastify"

export const Toaster = () => {

    const toasterConfig: ToastContainerProps = {
        position: "top-right",
        autoClose: 4000,
        hideProgressBar: false,
        newestOnTop: true
    }

    return (
        <ToastContainer {...toasterConfig} />
    )
}