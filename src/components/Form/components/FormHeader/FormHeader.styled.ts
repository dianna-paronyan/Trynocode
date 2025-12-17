import {styled} from "@mui/material/styles";
import {Divider, Typography} from "@mui/material";

export const StyledTypography = styled(Typography)(() => ({
    marginTop: "24px",
    fontWeight: 600,
    fontSize: "18px",
    lineHeight: "24px",
    letterSpacing: 0,
    color: "#3F3F3F"

}));

export const StyledDivider = styled(Divider)(() => ({
    border: "0.5px solid #A8A7A7",
    marginTop: "4px"
}));

