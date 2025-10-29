import React, {useState} from 'react';
import Button from '@mui/material/Button';
import Box from '@mui/material/Box';
import GitHubIcon from '@mui/icons-material/GitHub';
import {useMediaQuery, useTheme} from "@mui/material";

function EnlargingButton() {
    const [isClick, setIsClick] = useState(false);
    const theme = useTheme();
    const isSmallScreen = useMediaQuery(theme.breakpoints.down('sm'))

    const handleClick = () => {
        setIsClick(!isClick);
    };

    const LargeScreen = () => (
        <Box
            sx={{
                display: 'flex',
                justifyContent: 'center',
                alignItems: 'center',
            }}
        >
            <Button
                className='button-base'
                variant="contained"
                onClick={handleClick}
                sx={{
                    ...(!isClick && {
                        width: 48,
                        height: 48,
                        minWidth: 48,
                        borderRadius: '50%',
                        px: 0,
                        justifyContent: 'center',
                    }),

                    ...(isClick && {
                        width: 'auto',
                        minWidth: 'initial',
                        borderRadius: 2,
                        px: 2,
                    }),

                    display: 'flex',
                    alignItems: 'center',
                    gap: 1,
                    minHeight: '37px',
                }}
            >
                {isClick ? (
                    <a
                        href="https://github.com/vitalina-kostenko"
                        target="_blank"
                        rel="noopener noreferrer"
                        className='button-link-text'
                        style={{
                            display: 'flex',
                            alignItems: 'center',
                            gap: '8px',
                        }}
                    >
                        <GitHubIcon/>
                        github.com/vitalina-kostenko
                    </a>
                ) : (
                    <GitHubIcon/>
                )}
            </Button>
        </Box>
    );

    const SmallScreen = () => (
        <Box
            sx={{
                position: 'absolute',
                display: 'flex',
                justifyContent: 'flex-end',
                transform: 'translateY(-50%)',
                zIndex: 10,
            }}
        >
            <Button
                className='button-base'
                variant="contained"
                onClick={handleClick}
                sx={{
                    overflow: 'hidden',
                    alignItems: 'center',

                    ...(!isClick && {
                        width: 48,
                        height: 48,
                        minWidth: 48,
                        borderRadius: '50%',
                        px: 0,
                        justifyContent: 'center',
                    }),

                    ...(isClick && {
                        width: 'auto',
                        maxWidth: '100%',
                        height: 72,
                        borderRadius: 2,
                        px: 2,
                        py: 1,
                        textAlign: 'left',
                        display: 'flex',
                        gap: 1,
                    }),
                }}
            >
                <GitHubIcon/>
                {isClick && (
                    <Box
                        component="a"
                        href="https://github.com/vitalina-kostenko"
                        target="_blank"
                        rel="noopener noreferrer"
                        className='button-link-text'
                        sx={{ whiteSpace: 'normal' }}
                    >
                        github.com/vitalina-kostenko
                    </Box>
                )}
            </Button>
        </Box>
    );
    return (
        <>
            {isSmallScreen ? <SmallScreen/> : <LargeScreen/>}
        </>
    );
}

export default EnlargingButton;