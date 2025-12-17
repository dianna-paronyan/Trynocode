import {Box} from "@mui/material";
import type {ReactNode} from "react";
import {FormFieldStyled} from "./FormField.styled.ts";

interface FormFieldProps {
    label: string;
    children: ReactNode;
}

export const FormField = ({label, children}: FormFieldProps) => {
    return (
        <Box>
            <FormFieldStyled
            >
                {label}
            </FormFieldStyled>

            {children}
        </Box>
    );
};
