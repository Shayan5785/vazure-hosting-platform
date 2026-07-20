export default function generateRandomId(): string {
    const str = '1234567890qwertyuiopasdfghjklzxcvbnm'

    let id = ''

    for (let i = 0; i < 5; i++) {
        id += str[Math.floor(Math.random() * str.length)]
    }

    return id
}