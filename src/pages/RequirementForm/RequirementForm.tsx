import {useForm} from "react-hook-form";
import {FormHeader} from "../../components/Form/components/FormHeader/FormHeader.tsx";
import {requirementFormSchema} from "../../config/form-schema.ts";
import {FormRenderer} from "../../components/Form/Requirements.tsx";
import {StyledContainer} from "./RequirementForm.styled.ts";

export default function RequirementForm() {
    const {control, handleSubmit} = useForm();

    const onSubmit = (data: any) => {
        console.log(data);
    };

    return (
        <StyledContainer disableGutters>
            <FormHeader title='Project Summary'/>
            <form onSubmit={handleSubmit(onSubmit)}>
                <FormRenderer schema={requirementFormSchema} control={control}/>
            </form>
        </StyledContainer>
    );
}
