export const maskUtils = {
    cpf: (value: string | number | undefined) => {
        if (!value) return ''
        const v = String(value).replace(/\D/g, '')
        return v
            .replace(/(\d{3})(\d)/, '$1.$2')
            .replace(/(\d{3})(\d)/, '$1.$2')
            .replace(/(\d{3})(\d{1,2})/, '$1-$2')
            .replace(/(-\d{2})\d+?$/, '$1')
    },

    phone: (value: string | undefined) => {
        if (!value) return ''
        const v = value.replace(/\D/g, '')
        // (11) 99999-9999
        return v
            .replace(/(\d{2})(\d)/, '($1) $2')
            .replace(/(\d{5})(\d)/, '$1-$2')
            .replace(/(-\d{4})\d+?$/, '$1')
    },

    unmask: (value: string | undefined) => {
        if (!value) return ''
        return value.replace(/\D/g, '')
    }
}
