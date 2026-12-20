import { create } from 'zustand';

export const useFormStore = create((set) => ({
  // Состояние
  status: 'idle', // 'idle' | 'loading' | 'success' | 'error'
  message: '',

  // Действия (Actions)
  submitForm: async (formData) => {
    set({ status: 'loading', message: '' });
    
    // Имитация сетевого запроса (отправки данных на сервер)
    try {
      await new Promise((resolve) => setTimeout(resolve, 1500)); // задержка 1.5 сек
      
      // Здесь могла бы быть реальная отправка: await fetch('/api', ...)
      console.log('Отправленные данные:', formData);
      
      set({ 
        status: 'success', 
        message: 'Заявка успешно отправлена!' 
      });
      
    } catch (error) {
      set({ 
        status: 'error', 
        message: 'Произошла ошибка при отправке.' 
      });
    }
  },

  // Сброс статуса (чтобы уведомление можно было закрыть)
  resetStatus: () => set({ status: 'idle', message: '' }),
}));