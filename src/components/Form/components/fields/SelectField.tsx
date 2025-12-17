import {MenuItem} from "@mui/material";
import {Controller} from "react-hook-form";
import type {Control, FieldValues, Path} from "react-hook-form";
import {StyledTextField} from "./TextField.styled.ts";
import {FormField} from "./FormField.tsx";
import {SelectIcon} from "../icons/Icons.tsx";


interface SelectFieldProps<T extends FieldValues> {
    name: Path<T>;
    control: Control<T>;
    label: string;
    placeholder?: string;
    options: { label: string; value: string }[];
}

export const SelectField = <T extends FieldValues>(
    {
        name,
        label,
        options,
        placeholder,
        control,
    }: SelectFieldProps<T>) => {
    return (
        <Controller
            name={name}
            control={control}
            render={({field, fieldState}) => (
                <FormField label={label}>
                    <StyledTextField
                        select
                        fullWidth
                        {...field}
                        value={field.value ?? ""}
                        error={!!fieldState.error}
                        helperText={fieldState.error?.message}
                        SelectProps={{
                            IconComponent: SelectIcon,
                            displayEmpty: true,
                        }}
                    >
                        {placeholder && (
                            <MenuItem value="">
                                {placeholder}
                            </MenuItem>
                        )}

                        {options.map((opt) => (
                            <MenuItem key={opt.value} value={opt.value}>
                                {opt.label}
                            </MenuItem>
                        ))}
                    </StyledTextField>

                </FormField>
            )}
        />
    );
};


