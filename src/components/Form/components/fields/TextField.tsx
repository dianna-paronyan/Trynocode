// import {TextField} from "@mui/material";
import {Controller} from "react-hook-form";
import type {Control, FieldValues, Path} from "react-hook-form";
import {StyledTextField} from "./TextField.styled.ts";
import {FormField} from "./FormField.tsx";

interface TextFieldProps<T extends FieldValues> {
    name: Path<T>;
    control: Control<T>;
    label: string;
    placeholder?: string;
    type?: "text" | "email" | "password";
}

export const TxtField = <T extends FieldValues>(
    {
        name,
        control,
        label,
        placeholder,
        type = "text"
    }: TextFieldProps<T>) => {
    return (
        <Controller
            name={name}
            control={control}
            render={({ field, fieldState }) => (
                <FormField label={label}>
                    <StyledTextField
                        {...field}
                        type={type}
                        placeholder={placeholder}
                        fullWidth
                        error={!!fieldState.error}
                        helperText={fieldState.error?.message}
                    />
                </FormField>
            )}
        />
    );
};
