import { Toast } from '../contexts/ToastContext';

type ShowToast = (t: Omit<Toast, 'id'>) => void;

let showToast: ShowToast = () => {
  console.warn('Toast service not initialized');
};

export const toastService = {
  setShow(show: ShowToast) {
    showToast = show;
  },
  show(toast: Omit<Toast, 'id'>) {
    showToast(toast);
  },
};
