import {TxtField} from "./components/fields/TextField.tsx";
import {TextArea} from "./components/fields/TextArea.tsx";
import {SelectField} from "./components/fields/SelectField.tsx";
import {Box, Grid} from "@mui/material";

import type {Control, FieldValues, Path} from "react-hook-form";
import type {FormFieldSchema, FormSchema} from "../../models/form.model.ts";
import {FormHeader} from "./components/FormHeader/FormHeader.tsx";

interface Props<T extends FieldValues> {
    schema: FormSchema;
    control: Control<T>;
}

export function FormRenderer<T extends FieldValues>(
    {
        schema,
        control
    }: Props<T>) {
    return (
        <Grid container sx={{ position: 'relative' }}>
            {schema.fields.map((field: FormFieldSchema) => {
                if ("isGroupHeader" in field) {
                    return (
                        <Box key={field.id} sx={{ width: '100%',  }}>
                            <FormHeader title="Categories" />
                            <Grid container spacing={5}>
                                {field.fields.map(sub => (
                                    <Grid key={sub.id} sx={{ width: '312px' }}>
                                        <SelectField<T>
                                            name={sub.id as Path<T>}
                                            control={control}
                                            label={sub.label}
                                            placeholder={sub.placeholder}
                                            options={sub.options}
                                        />
                                    </Grid>
                                ))}
                            </Grid>
                        </Box>
                    );
                }

                switch (field.inputType) {
                    case "textarea":
                        return (
                            <Box key={field.id} sx={{ width: '100%'}}>
                                <TextArea<T>
                                    name={field.id as Path<T>}
                                    control={control}
                                    label={field.label}
                                    placeholder={field.placeholder}
                                    maxLength={field.validation?.maxLength}
                                />
                            </Box>
                        );

                    case "select":
                        return (
                            <Box key={field.id} sx={{ width: '100%',}}>
                                <SelectField<T>
                                    name={field.id as Path<T>}
                                    control={control}
                                    label={field.label}
                                    placeholder={field.placeholder}
                                    options={field.options}
                                />
                            </Box>
                        );

                    default:
                        return (
                            <Box key={field.id} sx={{ width: '100%', }}>
                                <TxtField<T>
                                    name={field.id as Path<T>}
                                    control={control}
                                    label={field.label}
                                    placeholder={field.placeholder}
                                />
                            </Box>
                        );
                }
            })}
        </Grid>
    );
}
