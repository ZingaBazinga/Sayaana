import sterletSoup from "../assets/41.jpeg";
import appleDumplings from "../assets/42.jpeg";
import mustacheCutlets from "../assets/43.jpeg";
import royalPorridge from "../assets/44.jpeg";
import pimientoPancakes from "../assets/45.jpeg";
import meatballs from "../assets/46.jpeg";
import petrovskyLoaf from "../assets/47.jpeg";
import pies from "../assets/48.jpeg";
import royalBlini from "../assets/49.jpeg";
import boarLeg from "../assets/410.jpeg";

const recipeCards = [
    {
        src: sterletSoup,
        title: "Стерляжья уха от Н. В. Гоголя",
        alt: "Карточка рецепта «Стерляжья уха от Н. В. Гоголя»: состав и пять шагов приготовления.",
    },
    {
        src: appleDumplings,
        title: "Галушки яблочные от Н. В. Гоголя",
        alt: "Карточка рецепта «Галушки яблочные от Н. В. Гоголя»: состав и три шага приготовления.",
    },
    {
        src: mustacheCutlets,
        title: "Усатые котлеты с макаронами от Юз Алешковского",
        alt: "Карточка рецепта «Усатые котлеты с макаронами от Юз Алешковского»: состав и три шага приготовления.",
    },
    {
        src: royalPorridge,
        title: "Королевская каша от С. Прокофьевой",
        alt: "Карточка рецепта «Королевская каша от С. Прокофьевой»: состав и четыре шага приготовления.",
    },
    {
        src: pimientoPancakes,
        title: "Пимиентские блинчики от О. Генри",
        alt: "Карточка рецепта «Пимиентские блинчики от О. Генри»: состав и пять шагов приготовления.",
    },
    {
        src: meatballs,
        title: "Мясные тефтели «четбулар» от А. Линдгрен",
        alt: "Карточка рецепта «Мясные тефтели «четбулар» от А. Линдгрен»: состав и пять шагов приготовления.",
    },
    {
        src: petrovskyLoaf,
        title: "Петровский каравай от А. Н. Толстого",
        alt: "Карточка рецепта «Петровский каравай от А. Н. Толстого»: состав и три шага приготовления.",
    },
    {
        src: pies,
        title: "Пирожки от Н. В. Гоголя",
        alt: "Карточка рецепта «Пирожки от Н. В. Гоголя»: состав и три шага приготовления.",
    },
    {
        src: royalBlini,
        title: "Царские блины от А. П. Чехова",
        alt: "Карточка рецепта «Царские блины от А. П. Чехова»: состав и три шага приготовления.",
    },
    {
        src: boarLeg,
        title: "Печено вепрево колено от С. Лукьяненко",
        alt: "Карточка рецепта «Печено вепрево колено от С. Лукьяненко»: состав и три шага приготовления.",
    },
] as const;

export default function RecipeCardsPage() {
    return (
        <div className="recipe-cards-page">
            <section className="recipe-cards-header">
                <h2>Авторские карточки с литературными рецептами</h2>
                <p>Состав и способ приготовления блюд из книг.</p>
            </section>

            <div className="recipe-cards-list">
                {recipeCards.map((card) => (
                    <section key={card.src} className="recipe-cards-section">
                        <h3>{card.title}</h3>
                        <figure className="recipe-card-figure">
                            <img src={card.src} alt={card.alt} />
                        </figure>
                    </section>
                ))}
            </div>
        </div>
    );
}
