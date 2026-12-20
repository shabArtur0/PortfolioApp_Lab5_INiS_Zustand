import { useState } from 'react'
import Button from './components/Button/Button'
import InputField from './components/InputField/InputField'
import ProjectCard from './components/ProjectCard/ProjectCard'
import { Notification } from './components/Notification/Notification'
import { useFormStore } from './store/useFormStore'
import photoCoffee from './assets/Coffee.png'
import photoShop from './assets/Electronika.png'
import photoPortal from './assets/Portal.png'
import './App.css'

function App() {
  const [inputValue, setInputValue] = useState('')

  
  const { submitForm, status } = useFormStore()

  const handleButtonClick = () => {
    
    if (!inputValue.trim()) {
      alert('Введите имя или контакт перед отправкой!')
      return
    }

    
    submitForm(inputValue)
  }

  return (
    <div className="app">
      <h1>Портфолио фриланс-разработчика</h1>

      { }
      <Notification />

      <section className="section">
        <h2>Связаться со мной</h2>
        <div className="form">
          <InputField
            placeholder="Введите ваше имя..."
            onChange={setInputValue}
          />
          <Button variant="primary" onClick={handleButtonClick}>
            {status === 'loading' ? 'Отправка...' : 'Отправить'}
          </Button>
        </div>
      </section>

      <section className="section">
        <h2>Мои проекты</h2>
        <div className="projects">
          <ProjectCard
            title="Сайт для кофейни «Утро»"
            description="Разработка адаптивного лендинга для городской кофейни. Меню, онлайн-бронирование столиков и карта локаций."
            image={photoCoffee}
          />
          <ProjectCard
            title="Интернет-магазин электроники"
            description="Каталог товаров, корзина, оформление заказа, интеграция с платёжной системой."
            image={photoShop}
          />
          <ProjectCard
            title="Корпоративный портал"
            description="Личный кабинет сотрудника, система задач, документооборот."
            image={photoPortal}
          />
        </div>
      </section>
    </div>
  )
}

export default App