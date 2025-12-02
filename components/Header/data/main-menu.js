const mainMenu = [
    {
        id: 'blockchain',
        name: 'Blockchain',
        link: '/blockchain'
    },
    {
        id: 'wallet',
        name: 'Wallet',
        link: '/wallet'
    },
    {
        id: 'exchange',
        name: 'Exchange',
        link: '/fintech'
    },
    {
        id: 'ecosystem',
        name: 'Ecosystem',
        link: '/collection/services'
    },
    {
        id: 'company',
        name: 'Company',
        child: [
            {
                id: 'about',
                name: 'About Us',
                link: '/company/about'
            },
            {
                id: 'faq',
                name: 'FAQ',
                link: '/company/faq'
            },
            {
                id: 'career',
                name: 'Career',
                link: '/company/career'
            },
            {
                id: 'blogs',
                name: 'Blogs',
                link: '/company/blogs'
            }
        ]
    }
];

export default mainMenu;
