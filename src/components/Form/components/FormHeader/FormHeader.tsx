import {StyledDivider, StyledTypography} from "./FormHeader.styled.ts";

interface FormHeaderProps {
    title: string
}
export const FormHeader = ({title}: FormHeaderProps) => {

    return (
        <>
            <StyledTypography>{title}</StyledTypography>
            <StyledDivider/>
        </>
    )
}

