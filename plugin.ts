export function transformPlugin() {
    return {
        name: 'test_transform_plugin',
        enforce: 'post',
        transform(code: string, id: string) {
            console.log('id$$$$$$$$$$$$$$$$$$$$', id)
            console.log(code)
            return {
                code,
            }
        }
    }
}
