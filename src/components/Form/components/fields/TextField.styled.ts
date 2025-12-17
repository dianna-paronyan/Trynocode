import {styled} from "@mui/material/styles";
import {TextField} from "@mui/material";

export const StyledTextField = styled(TextField)(() => ({

    "& .MuiInputBase-root": {
        backgroundColor: "#F3F4F6",
        borderRadius: 8,
        height: "50px",
        padding: "14px 11.8px"
    },

    "& .MuiOutlinedInput-notchedOutline": {
        border: "1.18px solid #DCDCDC"
    },

    "& .MuiInputBase-root.MuiInputBase-multiline": {
        height: "96px",
        alignItems: "flex-start",
        paddingTop: "12px",
    },

    "& .MuiOutlinedInput-input, & .MuiSelect-select": {
        padding: 0,
        color: "#38404A",
        fontSize: "16px",
        fontWeight: 500,
        fontStyle: "Medium"
    },

    "& textarea": {
        resize: "none",
    },
}));
