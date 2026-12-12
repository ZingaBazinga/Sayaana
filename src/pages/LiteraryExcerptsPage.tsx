import { literaryExcerpts } from "../data/literaryExcerpts";

export default function LiteraryExcerptsPage() {
    return (
        <div className="literary-excerpts-page">
            <section className="literary-excerpts-header">
                <h2>
                    Отрывки из художественных произведений с названиями блюд
                </h2>
                <p>
                    Классика XIX–XX веков: гастрономические образы в тексте и
                    блюда, которые помогают лучше понять героев и эпоху.
                </p>
            </section>

            <ol className="literary-excerpts-list">
                {literaryExcerpts.map((item, index) => (
                    <li key={item.id} className="literary-excerpt-section">
                        <h3>
                            {index + 1}. {item.author}, {item.work}
                        </h3>
                        <p className="literary-excerpt-dishes">
                            <strong>Блюда:</strong> {item.dishes}
                        </p>
                        <figure className="literary-excerpt-quote">
                            <blockquote cite={`#${item.id}`}>
                                {item.quote}
                            </blockquote>
                            <figcaption>Отрывок</figcaption>
                        </figure>
                    </li>
                ))}
            </ol>
        </div>
    );
}