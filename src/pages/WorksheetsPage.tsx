import autumnVisits from "../assets/31.jpeg";
import deadSouls from "../assets/32.jpeg";
import karlson from "../assets/33.jpeg";
import nutcracker from "../assets/34.jpeg";
import peter from "../assets/35.jpeg";
import kysh from "../assets/36.jpeg";

const worksheets = [
    {
        src: autumnVisits,
        title: "«Осенние визиты»",
        alt: "Рабочий лист к «Осенним визитам»: рецепт печено вепрево колено и вопросы о продуктах.",
    },
    {
        src: deadSouls,
        title: "«Мёртвые души»",
        alt: "Рабочий лист к «Мёртвым душам»: стерляжья уха, продукты и последовательность приготовления.",
    },
    {
        src: karlson,
        title: "Повелительное наклонение. «Малыш и Карлсон»",
        alt: "Рабочий лист к «Малышу и Карлсону»: мясные тефтели и глаголы повелительного наклонения.",
    },
    {
        src: nutcracker,
        title: "Имя прилагательное. «Лоскутик и Облачко»",
        alt: "Рабочий лист к «Лоскутику и Облачку»: королевская каша, разряды прилагательных и однородные члены.",
    },
    {
        src: peter,
        title: "Глагол. «Пётр Первый»",
        alt: "Рабочий лист к «Петру Первому»: петровский каравай, формы глагола и отглагольные существительные.",
    },
    {
        src: kysh,
        title: "Словосочетание. «Кыш и я в Крыму»",
        alt: "Рабочий лист к «Кыш и я в Крыму»: усатые котлеты и виды словосочетаний.",
    },
] as const;

export default function WorksheetsPage() {
    return (
        <div className="worksheets-page">
            <section className="worksheets-header">
                <h2>Рабочие листы по разделам русского языка</h2>
                <p>Прошлогодние листы к литературным рецептам.</p>
            </section>

            <div className="worksheets-list">
                {worksheets.map((sheet) => (
                    <section key={sheet.src} className="worksheets-section">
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
