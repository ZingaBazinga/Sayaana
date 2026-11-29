import titleNn from "../assets/21.jpeg";
import rye from "../assets/22.jpeg";
import linen from "../assets/23.jpeg";
import fried from "../assets/24.jpeg";
import tsyaRule from "../assets/12.jpeg";
import tsyaExamples from "../assets/13.jpeg";
import tsyaMirror from "../assets/11.jpeg";

const nnCards = [
    {
        src: titleNn,
        alt: "Вкусная разминка. Задание 6 ОГЭ: -Н- и -НН- в прилагательных и причастиях.",
    },
    {
        src: rye,
        alt: "Ржаной: в суффиксе прилагательного, образованного от основы имени существительного с помощью суффикса -ан-, пишется одна буква Н.",
    },
    {
        src: linen,
        alt: "Льняной: в имени прилагательном, образованном от имени существительного с основой на -н с помощью суффикса -н-, пишется НН.",
    },
    {
        src: fried,
        alt: "Поджаренный: в полном страдательном причастии прошедшего времени совершенного вида пишется НН.",
    },
] as const;

const tsyaCards = [
    {
        src: tsyaRule,
        alt: "Правописание -тся и -ться в глаголах. Правило зеркала: есть мягкий знак в вопросе — ставим его в глагол, нет в вопросе — не ставим.",
    },
    {
        src: tsyaExamples,
        alt: "Примеры: пломбир накаляется — -тся; мороженому нельзя накаляться — -ться; шоколад льётся — -тся.",
    },
    {
        src: tsyaMirror,
        alt: "Пора лопать — пишем -ться. Шоколад лопает — пишем -тся.",
    },
] as const;

function CardList({
    cards,
}: {
    cards: ReadonlyArray<{ src: string; alt: string }>;
}) {
    return (
        <div className="warmup-cards">
            {cards.map((card) => (
                <figure key={card.src} className="warmup-figure">
                    <img src={card.src} alt={card.alt} />
                </figure>
            ))}
        </div>
    );
}

export default function WarmupsPage() {
    return (
        <div className="warmups-gallery">
            <section className="warmups-gallery-header">
                <h2>Вкусные разминки</h2>
                <p>Карточки к заданию 6 ОГЭ и к правописанию -тся и -ться.</p>
            </section>

            <section className="warmups-gallery-section">
                <h3>-Н- и -НН- в прилагательных и причастиях</h3>
                <CardList cards={nnCards} />
            </section>

            <section className="warmups-gallery-section">
                <h3>Правописание -тся и -ться</h3>
                <CardList cards={tsyaCards} />
            </section>
        </div>
    );
}
