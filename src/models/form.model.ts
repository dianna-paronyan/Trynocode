export interface ValidationRules {
    maxLength?: number;
    minLength?: number;
    required?: boolean;
    showCharacterCount?: boolean;
}

export interface BaseField {
    id: string;
    label: string;
    required?: boolean;
    placeholder?: string;
}

export interface TextFieldSchema extends BaseField {
    inputType: "text";
    validation?: ValidationRules;
}

export interface TextAreaFieldSchema extends BaseField {
    inputType: "textarea";
    validation?: ValidationRules;
}

export interface SelectOption {
    label: string;
    value: string | number;
}

export interface SelectFieldSchema extends BaseField {
    inputType: "select";
    options: SelectOption[];
    gridSpan?: number;
}

export interface GroupFieldSchema {
    id: string;
    label: string;
    isGroupHeader: true;
    fields: SelectFieldSchema[];
}

export type FormFieldSchema =
    | TextFieldSchema
    | TextAreaFieldSchema
    | SelectFieldSchema
    | GroupFieldSchema;

export interface FormSchema {
    formTitle: string;
    fields: FormFieldSchema[];
}
