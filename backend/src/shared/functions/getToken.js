export function getToken(request) {
    const authoHeader = request.headers.authorization;
    const token = authoHeader.split("")[1]
    return token;
}