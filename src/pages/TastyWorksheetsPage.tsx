import captainDaughterWorksheet from "../assets/work-paper.jpeg";

const tastyWorksheets = [
    {
        src: captainDaughterWorksheet,
        title: "8 класс. «Капитанская дочка», глава VIII «Незваный гость»",
        alt: "Рабочий лист для 8 класса по отрывкам из повести А. С. Пушкина «Капитанская дочка»: меню знатной персоны, обособленные члены предложения, расстановка знаков препинания и творческая зарисовка пира.",
    },
] as const;

export default function TastyWorksheetsPage() {
    return (
        <div className="tasty-worksheets-page">
            <section className="tasty-worksheets-header">
                <h2>Вкусные рабочие листы для 5–9 классов</h2>
                <p>
                    Задания по литературным отрывкам: еда и стол в тексте
                    классики и русский язык.
                </p>
            </section>

            <div className="tasty-worksheets-list">
                {tastyWorksheets.map((sheet) => (
                    <section key={sheet.src} className="tasty-worksheets-section">
                        <h3>{sheet.title}</h3>
                        <figure className="worksheet-figure">
                            <img src={sheet.src} alt={sheet.alt} />
                        </figure>
                    </section>
                ))}
            </div>
        </div>
    );
}