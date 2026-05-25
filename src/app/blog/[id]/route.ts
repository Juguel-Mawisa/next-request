import { articles } from "../data";

export async function GET(
    request: Request,
    {params}: {params: {id: string}}

) {
     const { id } = await params
    const article = articles.find((article) => article.id === parseInt(id))

    if (!article) {
    return Response.json(
      { message: "Article non trouvé" },
      { status: 404 }
    );
  }

    return Response.json(article)
}

export async function PATCH(
    request: Request,
    {params}: {params: {id: string}})
    {
    const { id } = await params
    const body = await request.json()
    const title = body.title
    const index = articles.findIndex(
        (article) => article.id === parseInt(id)
    )

    if (index === -1) {
    return Response.json(
      { message: "Article non trouvé" },
      { status: 404 }
    );
  }

    articles[index].title = title
    return Response.json(articles[index])

}

export async function DELETE(
    request: Request,
    {params}: {params: {id: string}} 
    ) {
        const { id } = await params
        const index = articles.findIndex(
            (article) => article.id === parseInt(id)
        )

        if (index === -1) {
            return Response.json(
            { message: "Article non trouvé" },
            { status: 404 }
            );
        }
        const deletedArticle = articles[index]
        articles.splice(index, 1)
        return Response.json(deletedArticle)
}   