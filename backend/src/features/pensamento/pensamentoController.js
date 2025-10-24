export async function listarPensamentos(request, response, next) {
    response.status(200).json({mensagem: "Pensamentos"})
}