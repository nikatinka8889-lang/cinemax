
import { useState } from 'react'
import './FAQ.scss'

const questions = [
  {
    question: 'Как купить билет в CINEMAX?',
    answer: 'Выберите фильм, сеанс и свободные места. Затем перейдите к оплате и подтвердите покупку.'
  },
  {
    question: 'Можно ли выбрать конкретное место?',
    answer: 'Да, при покупке билета вы можете выбрать любое свободное место на схеме кинозала.'
  },
  {
    question: 'Какие способы оплаты доступны?',
    answer: 'Оплатить билет можно банковской картой через доступную платёжную систему.'
  },
  {
    question: 'Можно ли вернуть билет?',
    answer: 'Условия возврата зависят от правил кинотеатра и времени до начала сеанса.'
  },
  {
    question: 'Где найти купленный билет?',
    answer: 'После успешной оплаты электронный билет будет доступен в вашем личном кабинете.'
  },
  {
    question: 'Нужно ли распечатывать билет?',
    answer: 'Нет, достаточно предъявить электронный билет на экране смартфона.'
  },
  {
    question: 'Что делать, если оплата не прошла?',
    answer: 'Проверьте статус платежа и банковскую карту. Если деньги списались, но билет не появился, обратитесь в поддержку.'
  }
]

export default function FAQ() {
  const [activeIndex, setActiveIndex] = useState(null)

  function toggleQuestion(index) {
    setActiveIndex(activeIndex === index ? null : index)
  }

  return (
    <section className="faq">
      <div className="faq__heading">
        <span>HELP CENTER</span>
        <h1>Часто задаваемые вопросы</h1>
        <p>Всё, что нужно знать о CINEMAX и покупке билетов</p>
      </div>

      <div className="faq__list">
        {questions.map((item, index) => (
          <div className={`faq__item ${activeIndex === index ? 'active' : ''}`} key={index}>
            <button
              className="faq__question"
              onClick={() => toggleQuestion(index)}
            >
              {item.question}
              <span>{activeIndex === index ? '−' : '+'}</span>
            </button>

            {activeIndex === index && (
              <div className="faq__answer">
                {item.answer}
              </div>
            )}
          </div>
        ))}
      </div>
    </section>
  )
}
