import { useFormStore } from '../../store/useFormStore';
import styles from './Notification.module.css';

export const Notification = () => {
  const { status, message, resetStatus } = useFormStore();

  if (status === 'idle' || status === 'loading') return null;

  return (
    <div className={`${styles.notification} ${styles[status]}`}>
      <span>{message}</span>
      <button onClick={resetStatus} className={styles.closeBtn}>×</button>
    </div>
  );
};