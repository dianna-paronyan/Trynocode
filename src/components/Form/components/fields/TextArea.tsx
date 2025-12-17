import {Box} from "@mui/material";
import {Controller} from "react-hook-form";
import type {Control, FieldValues, Path} from "react-hook-form";
import {StyledTextField} from "./TextField.styled.ts";
import {FormField} from "./FormField.tsx";
import {TextAreaCount} from "./TextArea.styled.ts";

interface TextareaProps<T extends FieldValues> {
    name: Path<T>;
    control: Control<T>;
    label: string;
    placeholder?: string;
    maxLength?: number;
    rows?: number;
}

export const TextArea = <T extends FieldValues>(
    {
        name,
        control,
        label,
        placeholder,
        maxLength,
        rows = 4
    }: TextareaProps<T>) => {
    return (
        <Controller
            name={name}
            control={control}
            render={({field}) => (
                <FormField label={label}>
                    <Box sx={{position: 'relative', width: '100%'}}>
                        <StyledTextField
                            {...field}
                            multiline
                            minRows={rows}
                            placeholder={placeholder}
                            fullWidth
                            slotProps={{
                                htmlInput: {maxLength},
                            }}
                        />

                        {maxLength && (
                            <TextAreaCount
                                variant="caption"
                            >
                                {(field.value?.length ?? 0)}/{maxLength}
                            </TextAreaCount>
                        )}
                    </Box>
                </FormField>

            )}
        />
    );
};
