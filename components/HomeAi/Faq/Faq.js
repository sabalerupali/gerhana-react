import React from 'react';
import Container from '@mui/material/Container';
import useMediaQuery from '@mui/material/useMediaQuery';
import { useTheme } from '@mui/material/styles';
import Grid from '@mui/material/Grid';
import Accordion from '@mui/material/Accordion';
import AccordionSummary from '@mui/material/AccordionSummary';
import AccordionDetails from '@mui/material/AccordionDetails';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
import Typography from '@mui/material/Typography';
import ScrollAnimation from 'react-scroll-animation-wrapper';
import { useTranslation } from 'next-i18next';
import Parallax from '../Parallax/ParallaxRight';
import Title from '../../Title';
import useStyles from './faq-style';

const faqData = [
  {
    q: 'What does your AI + blockchain ecosystem actually do?',
    a: 'We build practical tools that combine machine learning with blockchain data. This includes analytics, risk detection, automation, and insights that help improve network performance and user experience.'
  },
  {
    q: 'Is your platform open-source?',
    a: 'Yes. Core components and research tools are open-source on GitHub. Some enterprise modules may have restricted licensing based on integrations or compliance needs.'
  },
  {
    q: 'How does AI operate with blockchain data?',
    a: 'AI models analyze on-chain activity, smart contract events, and user patterns. They run off-chain for efficiency, and results are pushed back to dashboards or smart contracts when needed.'
  },
  {
    q: 'Do I need technical knowledge to use your tools?',
    a: 'Not necessarily. Developers can access APIs and SDKs, while general users can rely on dashboards with simplified controls.'
  },
  {
    q: 'How is user data handled and stored?',
    a: 'All sensitive data stays encrypted. We use a mix of on-chain transparency and secure off-chain storage for analytics pipelines. We never sell or misuse user information.'
  },
  {
    q: 'Can developers build on top of your ecosystem?',
    a: 'Yes. We provide documentation, APIs, smart contract templates, and community support channels for builders.'
  },
  {
    q: 'What problems does your ecosystem solve today?',
    a: 'Real, achievable outcomes include: detecting suspicious transactions, forecasting network load, analyzing token movements, automating operational tasks, improving developer productivity, and monitoring ecosystem health.'
  },
  {
    q: 'How do I join the community?',
    a: 'You can connect through Discord, Telegram, GitHub, or our mailing list. These channels are open for contributors, learners, and anyone interested.'
  },
  {
    q: 'Do you support cross-chain analytics?',
    a: 'Yes. Our tools can pull data from multiple networks through supported bridges and indexers.'
  },
  {
    q: 'How can businesses or teams partner with you?',
    a: 'You can reach out through email, schedule a call, or open a partnership request. We collaborate with teams building AI tools, wallets, DApps, exchanges, and L2 projects.'
  }
];

function Faq() {
  const { classes } = useStyles();
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('sm'));
  const isTablet = useMediaQuery(theme.breakpoints.down('md'));

  const { t } = useTranslation('common');
  const [expanded, setExpanded] = React.useState(0);
  const handleChange = panel => (event, newExpanded) => {
    setExpanded(newExpanded ? panel : false);
  };
  return (
    <div className={classes.root}>
      <div className={classes.parallax}>
        <Parallax />
      </div>
      <Container fixed>
        <Grid container spacing={isTablet ? 2 : 8}>
          <Grid item md={5}>
            <Title text={t('ai-landing.faq_subtitle')} align={isMobile ? 'center' : 'left'} />
            {!isTablet && (
              <ScrollAnimation
                animateOnce
                animateIn="fadeInUpShort"
                offset={100}
                delay={500}
                duration={0.5}
              >
                <div className={classes.illustration}>
                  <img src="/images/ai/robot.png" alt="illustration" />
                </div>
              </ScrollAnimation>
            )}
          </Grid>
          <Grid item md={7}>
            <div className={classes.accordion}>
              {faqData.map((item, index) => (
                <div className={classes.item} key={index.toString()}>
                  <Accordion
                    classes={{
                      root: classes.paper
                    }}
                    expanded={expanded === index}
                    onChange={handleChange(index)}
                  >
                    <AccordionSummary
                      classes={{
                        content: classes.content,
                        expanded: classes.expanded,
                      }}
                    >
                      <Typography className={classes.heading}>{item.q}</Typography>
                      <ExpandMoreIcon className={classes.icon} />
                    </AccordionSummary>
                    <AccordionDetails
                      classes={{
                        root: classes.detail,
                      }}
                    >
                      <Typography>
                        {item.a}
                      </Typography>
                    </AccordionDetails>
                  </Accordion>
                </div>
              ))}
            </div>
          </Grid>
        </Grid>
      </Container>
    </div>
  );
}

export default Faq;
