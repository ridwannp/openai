// @core/configs/menuConfig.js

const menuConfig = [
  {
    title: 'Home',
    href: '/home',
    key: 'home',
    icon: <i className='ri-home-smile-line' />
  },
  {
    section: 'Media Sosial'
  },
  {
    title: 'Content Tools',
    key: 'content-tools',
    icon: <i className='ri-tools-line' />,
    children: [
      {
        title: 'Analyze Content',
        href: '/contentinsight',
        icon: <i className='ri-chat-4-fill' />
      },
      {
        title: 'Caption Generator',
        href: '/caption',
        icon: <i className='ri-chat-4-fill' />
      },
      {
        title: 'Script Generator',
        href: '/script',
        icon: <i className='ri-chat-4-fill' />
      },
      {
        title: 'Influencer Recommendation',
        href: '/influencer',
        icon: <i className='ri-chat-4-fill' />
      },
      {
        title: 'Trend Finder',
        href: '/trend',
        icon: <i className='ri-chat-4-fill' />
      }
    ]
  },
  {
    title: 'Content Planner',
    href: '/contentplanner',
    key: 'content-planner',
    icon: <i className='ri-presentation-fill' />
  },
  {
    section: 'Content Creator'
  },
  {
    title: 'Pro Creator Tools',
    key: 'pro-creator-tools',
    icon: <i className='ri-tools-line' />,
    children: [
      {
        title: 'Video Generator',
        href: '/video',
        icon: <i className='ri-chat-4-fill' />
      },
      {
        title: 'Video Analyze',
        href: '/comment',
        icon: <i className='ri-chat-4-fill' />
      }
    ]
  },
  {
    section: 'Productivity'
  },
  {
    title: 'Curriculum Vitae',
    key: 'cv-builder',
    href: '/cvbuilder',
    icon: <i className='ri-profile-line' />
  },
  {
    title: 'Digital Invitation',
    key: 'digital-invitation',
    href: '/digitalinvitation',
    icon: <i className='ri-honour-line' />
  }
  // {
  //   section: 'Pendidikan'
  // },
  // {
  //   title: 'Modul Belajar',
  //   href: '/modul',
  //   icon: <i className='ri-book-open-line' />
  // },
  // {
  //   title: 'Evaluasi',
  //   href: '/evaluasi',
  //   icon: <i className='ri-clipboard-line' />
  // },
  // {
  //   section: 'Kesehatan'
  // },
  // {
  //   title: 'Konsultasi',
  //   href: '/konsultasi',
  //   icon: <i className='ri-stethoscope-line' />
  // },
  // {
  //   title: 'Data Pasien',
  //   href: '/pasien',
  //   icon: <i className='ri-user-heart-line' />
  // }
]

export default menuConfig
