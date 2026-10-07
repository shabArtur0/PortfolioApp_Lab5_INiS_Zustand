import PropTypes from 'prop-types'
import Button from '../Button/Button'
import styles from './ProjectCard.module.css'
import arrowIcon from '../../assets/Arrow.svg'

function ProjectCard({ title, description, image }) {
  return (
    <div className={styles.card}>
      <img src={image} alt={title} className={styles.image} />
      <div className={styles.content}>
        <h3 className={styles.title}>{title}</h3>
        <p className={styles.description}>{description}</p>
        <Button variant="primary" icon={arrowIcon}>Подробнее</Button>
      </div>
    </div>
  )
}

ProjectCard.propTypes = {
  title: PropTypes.string.isRequired,
  description: PropTypes.string.isRequired,
  image: PropTypes.string.isRequired,
}

export default ProjectCard