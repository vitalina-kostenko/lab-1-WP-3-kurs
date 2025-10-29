import Toolbar from '@mui/material/Toolbar';
import Typography from '@mui/material/Typography';
import Container from '@mui/material/Container';
import {AppBar, Box} from "@mui/material";
import TravelExploreIcon from '@mui/icons-material/TravelExplore';
import EnlargingButton from "../button-click/enlarging-button";

function Header() {
    return (
        <AppBar position="sticky">
            <Container maxWidth="xl">
                <Toolbar disableGutters>
                    <Box sx={{flex: 1, display: 'flex', justifyContent: 'flex-start'}}>
                        {/* Example: <IconButton>...</IconButton> */}
                    </Box>

                    <Box  sx={{
                        flex: 1,
                        display: 'flex',
                        justifyContent: 'center',
                        alignItems: 'center'}}>

                        {/*Large Logo*/}
                        <TravelExploreIcon sx={{display: {xs: 'none', md: 'flex'}, mr: 1}}/>
                        <Typography
                            variant="h6"
                            noWrap
                            component="a"
                            sx={{
                                display: {xs: 'none', md: 'flex'},
                                mr: 2,
                                fontFamily: 'monospace',
                                fontWeight: 700,
                                fontSize: '1.5rem',
                                letterSpacing: '.3rem',
                                color: 'inherit',
                                textDecoration: 'none',
                            }}
                        >
                            Traveling through Europe
                        </Typography>

                        {/*Mobile Logo*/}
                        <TravelExploreIcon sx={{display: {xs: 'flex', md: 'none'}, mr: 1}}/>
                        <Typography
                            variant="h5"
                            noWrap
                            component="a"
                            sx={{
                                display: {xs: 'flex', md: 'none'},
                                mr: 2,
                                // flexGrow: 1,
                                fontFamily: 'monospace',
                                fontWeight: 700,
                                fontSize: '1.2rem',
                                letterSpacing: '.3rem',
                                color: 'inherit',
                                textDecoration: 'none',
                            }}
                        >
                            Traveling through Europe
                        </Typography>
                    </Box>
                    <Box sx={{
                        flex: 1,
                        display: 'flex',
                        justifyContent: 'flex-end',
                        pr: 2
                    }}>
                        <EnlargingButton/>
                    </Box>
                </Toolbar>
            </Container>
        </AppBar>
    );
}

export default Header;