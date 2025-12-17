import type {FormSchema} from "../models/form.model.ts";

export const requirementFormSchema: FormSchema = {
    formTitle: "Project Summary",
    fields: [
        {
            id: "projectTitle",
            label: "Project Title",
            required: true,
            inputType: "text",
            placeholder: "Full Title (no more than 80 characters)",
            validation: { maxLength: 80 }
        },
        {
            id: "projectSummary",
            label: "Please provide a summary of the project",
            inputType: "textarea",
            placeholder: "Project Overview",
            validation: {
                maxLength: 2000,
                showCharacterCount: true
            }
        },
        {
            id: "directorate",
            label: "Directorate / Service Area",
            required: true,
            inputType: "text",
            placeholder: "Please Enter"
        },
        {
            id: "deliveryLocation",
            label: "Delivery Location/Regions",
            inputType: "select",
            placeholder: "Please Select",
            options: [{label: 'Option', value: "Selected Subcategory"}]
        },
        {
            id: "categoriesSection",
            label: "Categories",
            isGroupHeader: true,
            fields: [
                {
                    id: "category",
                    label: "Selected Category",
                    inputType: "select",
                    gridSpan: 6,
                    placeholder:'Select category',
                    options: [{label: 'Option 1', value: "Selected Subcategory"}]
                },
                {
                    id: "subcategory",
                    label: "Selected Subcategory",
                    inputType: "select",
                    gridSpan: 6,
                    placeholder:'Select subcategory',
                    options: [{label: 'Option 2', value: "Selected Subcategory"}]
                }
            ]
        }
    ]
};
