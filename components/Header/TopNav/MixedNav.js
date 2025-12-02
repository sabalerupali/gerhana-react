import React, {
  useState,
  useRef,
  useEffect
} from 'react';
import { usePathname } from 'next/navigation';
import PropTypes from 'prop-types';
import Container from '@mui/material/Container';
import Button from '@mui/material/Button';
import ButtonBase from '@mui/material/ButtonBase';
import Grid from '@mui/material/Grid';
import Box from '@mui/material/Box';
import AnchorLink from 'react-anchor-link-smooth-scroll';
import ClickAwayListener from '@mui/material/ClickAwayListener';
import Fade from '@mui/material/Fade';
import Paper from '@mui/material/Paper';
import Popper from '@mui/material/Popper';
import Scrollspy from 'react-scrollspy';
import List from '@mui/material/List';
import ListItem from '@mui/material/ListItem';
import ListItemText from '@mui/material/ListItemText';
import ListSubheader from '@mui/material/ListSubheader';
import Icon from '@mui/material/Icon';
import { useTranslation } from 'next-i18next';
import link from 'public/text/link';
import imgAPI from 'public/images/imgAPI';
import LocaleLink from '../../Link';
import useStyles from '../header-style';

const LinkBtn = React.forwardRef(function LinkBtn(props, ref) { // eslint-disable-line
  return <AnchorLink to={props.to} {...props} />; // eslint-disable-line
});

function MixedNav(props) {
  const {
    menuPrimary, menuSecondary, open,
    toggle, close, singleNav,
    prefix,
  } = props;
  const pathname = usePathname();
  const { classes } = useStyles();
  const { t, i18n } = useTranslation('common');

  const [navArr, setNavArr] = useState([]);
  const [dropdownStates, setDropdownStates] = useState({});

  const anchorRef = useRef(null);
  const dropdownRefs = useRef({});
  const [anchorEl, setAnchorEl] = useState(null);
  const [curURL, setCurURL] = useState('');
  const [curOrigin, setCurOrigin] = useState('');
  const [langPath, setLangPath] = useState('');

  const handleToggle = (event) => {
    setAnchorEl(event.currentTarget);
    toggle();
  };

  const handleDropdownToggle = (itemId, event) => {
    setDropdownStates(prev => ({
      ...prev,
      [itemId]: !prev[itemId]
    }));
  };

  const handleDropdownClose = (itemId) => {
    setDropdownStates(prev => ({
      ...prev,
      [itemId]: false
    }));
  };

  useEffect(() => {
    setCurURL(window.location.href);
    setCurOrigin(window.location.origin);
    setLangPath('/' + i18n.language);

    menuPrimary.map(item => setNavArr(navArray => [...navArray, item.id]));

    // Close menu when route changes
    close();
  }, [pathname]);

  return (
    <Scrollspy
      className={classes.scrollactiveNav}
      items={navArr}
      currentClassName="active"
      offset={-30}
    >
      {menuPrimary.map(item => (
        <li key={item.id}>
          {item.child ? (
            // Render dropdown for items with children
            <div>
              <Button
                onClick={(e) => handleDropdownToggle(item.id, e)}
                ref={(el) => { dropdownRefs.current[item.id] = el; }}
                endIcon={<Icon>expand_more</Icon>}
              >
                {item.name || t(`${prefix}.header_` + item.id)}
              </Button>
              <Popper
                open={Boolean(dropdownStates[item.id])}
                anchorEl={dropdownRefs.current[item.id]}
                disablePortal={false}
                role={undefined}
                transition
                placement="bottom-start"
                style={{ zIndex: 1300 }}
              >
                {({ TransitionProps }) => (
                  <Fade {...TransitionProps}>
                    <Paper style={{ marginTop: '8px' }}>
                      <ClickAwayListener onClickAway={() => handleDropdownClose(item.id)}>
                        <List component="div" style={{ minWidth: '150px' }}>
                          {item.child.map((subItem, subIndex) => (
                            <ListItem
                              key={subIndex}
                              button
                              component={LocaleLink}
                              to={subItem.link}
                              onClick={() => handleDropdownClose(item.id)}
                            >
                              <ListItemText
                                primary={subItem.name || t(`${prefix}.header_` + subItem.id)}
                              />
                            </ListItem>
                          ))}
                        </List>
                      </ClickAwayListener>
                    </Paper>
                  </Fade>
                )}
              </Popper>
            </div>
          ) : item.link ? (
            <Button component={LocaleLink} to={item.link}>
              {item.name || t(`${prefix}.header_` + item.id)}
            </Button>
          ) : (
            singleNav ? (
              <Button component={LinkBtn} offset={() => 100} href={`#${item.id}`}>
                {t(`${prefix}.header_` + item.id)}
              </Button>
            ) : (
              <Button component={LocaleLink} to={`/#${item.id}`}>
                {t(`${prefix}.header_` + item.id)}
              </Button>
            )
          )}
        </li>
      ))}
    </Scrollspy>
  );
}

MixedNav.propTypes = {
  menuPrimary: PropTypes.array.isRequired,
  menuSecondary: PropTypes.array.isRequired,
  close: PropTypes.func.isRequired,
  toggle: PropTypes.func.isRequired,
  open: PropTypes.bool.isRequired,
  singleNav: PropTypes.bool,
  prefix: PropTypes.string.isRequired,
};

MixedNav.defaultProps = {
  singleNav: false
};

export default MixedNav;
