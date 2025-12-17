import { createTheme } from "@mui/material/styles";

export const theme = createTheme({
    typography: {
        fontFamily: `'Darker Grotesque', sans-serif`,
    },
    components: {
        MuiCssBaseline: {
            styleOverrides: {
                body: {
                    fontFamily: `'Darker Grotesque', sans-serif`,
                },
            },
        },
    },
});
