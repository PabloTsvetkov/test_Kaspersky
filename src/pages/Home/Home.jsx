import s from "./Home.module.css";

export default function Home() {
  return (
    <>
      <section className={s.resumeBlock}>
        <div className={s.intro}>
          <h2 className={s.introTitle}>
            Frontend-проект в Kaspersky
          </h2>
          <p className={s.introText}>
            Здравствуйте! Меня зовут Цветков Павел, я являюсь фронтенд-разработчиком с реальным опытом работы в проектах. Начал заниматься программированием в 6 классе, участвовал в олимпиадах по математике и программированию. Плотно погрузился в мир фронтенда на первом курсе.
          </p>
          <p className={s.introText}>
            Анекдот: смотрит как то целый стакан на пустой и говорит: "Да ты же вылитый я"
          </p>
        </div>

        <div className={s.card}>
          <div className={s.header}>
            <div>
              <p className={s.kicker}>Резюме</p>
              <h1 className={s.name}>Павел Цветков</h1>
              <p className={s.role}>Frontend-разработчик</p>
            </div>

            <div className={s.meta}>
              <span>Москва</span>
              <span>20 лет</span>
            </div>
          </div>

          <div className={s.grid}>
            <section className={s.section}>
              <h3 className={s.sectionTitle}>Обо мне</h3>
              <p className={s.text}>
                Я студент третьекурсник, учусь в ВШЭ на направлении "Компьютерная безопасность".
                Основной стек — React, JavaScript и TypeScript. Также работал с
                Next.js, Vite, Tailwind CSS, Chart.js и React Flow.
              </p>
              <p className={s.text}>
                Мне интересно делать интерфейсы, которые не только выглядят
                аккуратно, но и решают реальные продуктовые задачи. Пишу чистый
                код, люблю понятную архитектуру и спокойно беру ответственность
                за результат.
              </p>
            </section>

            <section className={s.section}>
              <h3 className={s.sectionTitle}>Сильные стороны</h3>
              <ul className={s.list}>
                <li>Проектирование архитектуры клиентской части</li>
                <li>Разработка интерфейсов на React и TypeScript</li>
                <li>Адаптивная и аккуратная верстка</li>
                <li>Интеграция REST API и продуктовая логика</li>
                <li>Code review, стандарты разработки и работа в команде</li>
              </ul>
            </section>

            <section className={s.section}>
              <h3 className={s.sectionTitle}>Опыт</h3>

              <div className={s.job}>
                <div className={s.jobTop}>
                  <strong>VedAI</strong>
                  <span>2025 — сейчас</span>
                </div>
                <p className={s.jobText}>
                  Лид фронтенд-команды из 4 человек: проектировал архитектуру,
                  формировал стандарты разработки, участвовал в code review и
                  технических решениях.
                </p>
              </div>

              <div className={s.job}>
                <div className={s.jobTop}>
                  <strong>Корзина-Сервис</strong>
                  <span>2025 — сейчас</span>
                </div>
                <p className={s.jobText}>
                  Единственный frontend-разработчик в e-commerce стартапе:
                  полностью разработал лендинг и спроектировал
                  frontend-архитектуру PWA-приложения.
                </p>
              </div>

              <div className={s.job}>
                <div className={s.jobTop}>
                  <strong>Monteco</strong>
                  <span>2025</span>
                </div>
                <p className={s.jobText}>
                  Разработал клиентскую часть корпоративного сайта, реализовал
                  адаптивный интерфейс, SVG-карту мира, мультиязычность и
                  контентное управление.
                </p>
              </div>

              <div className={s.job}>
                <div className={s.jobTop}>
                  <strong>Асоника-К / SwiperApp</strong>
                  <span>2024 — 2025</span>
                </div>
                <p className={s.jobText}>
                  Работал над React-интерфейсами, визуализацией данных,
                  рефакторингом существующего кода и развитием UI-компонентов.
                </p>
              </div>
            </section>

            <section className={s.section}>
              <h3 className={s.sectionTitle}>Стек</h3>
              <div className={s.tags}>
                <span className={s.tag}>React</span>
                <span className={s.tag}>TypeScript</span>
                <span className={s.tag}>JavaScript</span>
                <span className={s.tag}>Next.js</span>
                <span className={s.tag}>Vite</span>
                <span className={s.tag}>Tailwind CSS</span>
                <span className={s.tag}>CSS / SCSS</span>
                <span className={s.tag}>Redux</span>
                <span className={s.tag}>Chart.js</span>
                <span className={s.tag}>React Flow</span>
                <span className={s.tag}>ESLint</span>
                <span className={s.tag}>Prettier</span>
                <span className={s.tag}>Docker</span>
                <span className={s.tag}>CI/CD</span>
              </div>
            </section>

            <section className={s.section}>
              <h3 className={s.sectionTitle}>Образование</h3>
              <p className={s.text}>
                НИУ ВШЭ, МИЭМ
                <br />
                Компьютерная безопасность
                <br />
                Неоконченное высшее, выпуск в 2029
              </p>
            </section>

            <section className={s.section}>
              <h3 className={s.sectionTitle}>Контакты</h3>
              <div className={s.contacts}>
                <a className={s.contact} href="mailto:pcvetkov53@gmail.com">
                  pcvetkov53@gmail.com
                </a>
                <a
                  className={s.contact}
                  href="https://github.com/PabloTsvetkov"
                  target="_blank"
                  rel="noreferrer"
                >
                  GitHub
                </a>
                <a
                  className={s.contact}
                  href="https://t.me/PabloTsvetkov"
                  target="_blank"
                  rel="noreferrer"
                >
                  Telegram
                </a>
              </div>
            </section>
          </div>
        </div>
      </section>
    </>
  );
}
