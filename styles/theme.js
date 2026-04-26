import { createTheme } from '@mui/material/styles';

const theme = createTheme({
  palette: {
    mode: 'light',
    primary: {
      main: '#C8602A',
      light: '#D9845A',
      dark: '#9E4A1E',
      contrastText: '#FAF8F3',
    },
    secondary: {
      main: '#7A9B8A',
      light: '#9BBDAC',
      dark: '#567A69',
      contrastText: '#FAF8F3',
    },
    background: {
      default: '#FAF8F3',
      paper: '#FFFFFF',
    },
    text: {
      primary: '#2C2A27',
      secondary: '#7A7269',
    },
    divider: '#E0D8CF',
    kalazen: {
      cream: '#FAF8F3',
      sand: '#E8DDD1',
      taupe: '#B5A99A',
      charcoal: '#2C2A27',
      terracotta: '#C8602A',
      sage: '#7A9B8A',
      gold: '#C4A882',
      warmGray: '#9E9189',
    },
  },
  typography: {
    fontFamily: '"DM Sans", "Helvetica Neue", Arial, sans-serif',
    h1: {
      fontFamily: '"Cormorant Garamond", Georgia, serif',
      fontWeight: 300,
      letterSpacing: '-0.02em',
      lineHeight: 1.1,
    },
    h2: {
      fontFamily: '"Cormorant Garamond", Georgia, serif',
      fontWeight: 300,
      letterSpacing: '-0.01em',
      lineHeight: 1.2,
    },
    h3: {
      fontFamily: '"Cormorant Garamond", Georgia, serif',
      fontWeight: 400,
      letterSpacing: '0.01em',
      lineHeight: 1.3,
    },
    h4: {
      fontFamily: '"Cormorant Garamond", Georgia, serif',
      fontWeight: 400,
      lineHeight: 1.4,
    },
    h5: {
      fontFamily: '"DM Sans", sans-serif',
      fontWeight: 500,
      letterSpacing: '0.05em',
    },
    h6: {
      fontFamily: '"DM Sans", sans-serif',
      fontWeight: 500,
    },
    subtitle1: {
      fontFamily: '"Cormorant Garamond", Georgia, serif',
      fontStyle: 'italic',
      fontSize: '1.2rem',
      lineHeight: 1.6,
    },
    body1: {
      fontFamily: '"DM Sans", sans-serif',
      fontSize: '1rem',
      lineHeight: 1.75,
      color: '#4A4540',
    },
    body2: {
      fontFamily: '"DM Sans", sans-serif',
      fontSize: '0.9rem',
      lineHeight: 1.7,
    },
    caption: {
      fontFamily: '"DM Sans", sans-serif',
      fontSize: '0.75rem',
      letterSpacing: '0.1em',
      textTransform: 'uppercase',
    },
    button: {
      fontFamily: '"DM Sans", sans-serif',
      letterSpacing: '0.1em',
      textTransform: 'uppercase',
      fontWeight: 500,
      fontSize: '0.8rem',
    },
  },
  shape: {
    borderRadius: 2,
  },
  components: {
    MuiButton: {
      styleOverrides: {
        root: {
          borderRadius: 0,
          padding: '12px 32px',
          boxShadow: 'none',
          '&:hover': {
            boxShadow: 'none',
          },
        },
        outlined: {
          borderWidth: '1px',
          '&:hover': {
            borderWidth: '1px',
          },
        },
      },
    },
    MuiCard: {
      styleOverrides: {
        root: {
          boxShadow: 'none',
          borderRadius: 0,
        },
      },
    },
    MuiAppBar: {
      styleOverrides: {
        root: {
          boxShadow: 'none',
        },
      },
    },
    MuiTextField: {
      styleOverrides: {
        root: {
          '& .MuiOutlinedInput-root': {
            borderRadius: 0,
          },
        },
      },
    },
    MuiChip: {
      styleOverrides: {
        root: {
          borderRadius: 2,
          fontSize: '0.7rem',
          letterSpacing: '0.08em',
          textTransform: 'uppercase',
        },
      },
    },
  },
});

export default theme;
