const SINGLE_TAGS = ['br', 'hr', 'img', 'input', 'meta', 'link'];

type Attributes = Record<string, string | number | boolean | undefined>;

export default class Tag {
    readonly name: string;

    readonly attributes: Attributes;

    readonly body: string | undefined;

    constructor(name: string, attributes: Attributes = {}, body?: string) {
        this.name = name;
        this.attributes = attributes;
        this.body = body;
    }

    private isSingle(): boolean {
        return SINGLE_TAGS.includes(this.name);
    }

    private buildAttributes(): string {
        const parts = Object.entries(this.attributes)
            .filter(([, value]) => value !== undefined && value !== false)
            .map(([key, value]) => (value === true ? key : `${key}="${value}"`));

        return parts.length > 0 ? ` ${parts.join(' ')}` : '';
    }

    toString(): string {
        const attrs = this.buildAttributes();

        if (this.isSingle()) {
            return `<${this.name}${attrs}>`;
        }

        return `<${this.name}${attrs}>${this.body ?? ''}</${this.name}>`;
    }
}