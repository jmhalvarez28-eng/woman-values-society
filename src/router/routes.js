const routes = [
  {
    path: '/',
    component: () => import('../layouts/MainLayout.vue'),
    children: [
      { path: '', component: () => import('../pages/HomePage.vue') },
      { path: 'about', component: () => import('../pages/AboutPage.vue') },
      { path: 'services', component: () => import('../pages/ServicesPage.vue') },
      { path: 'contact', component: () => import('../pages/ContactPage.vue') },
      { path: 'instructions', component: () => import('../pages/InstructionsPage.vue') },
      { path: 'general-instructions', component: () => import('../pages/GeneralInstructionsPage.vue') },
      { path: 'mothers-report', component: () => import('../pages/MothersWeeklyReport.vue') },
      { path: 'mothers-weekly-report1st-year', component: () => import('../pages/MothersWeeklyReport.vue') },
      { path: 'annual-syllabus', component: () => import('../pages/AnnualSyllabus.vue') },
      { path: 'annual-syllabus-full', component: () => import('../pages/AnnualSyllabusFullPage.vue') },
      { path: 'annual-syllabus/:month', component: () => import('../pages/SyllabusMonth.vue') },
      { path: 'get-involved', component: () => import('../pages/GetInvolvedPage.vue') },
      { path: 'online-shop', component: () => import('../pages/OnlineShopPage.vue') },
      { path: 'women-values-society', component: () => import('../pages/HomePage.vue') },
      { path: 'cartoon', component: () => import('../pages/CartoonPage.vue') },
      { path: 'topic-of-the-week', component: () => import('../pages/topic-of-the-week.vue') },
      { path: 'alphabetical-weekly-topic', component: () => import('../pages/AlphabeticalWeeklyTopic.vue') },
      { path: 'continentes', component: () => import('../pages/ContinentsPage.vue') },
      { path: 'topics-table', component: () => import('../pages/topics-table.vue') },
      { path: 'grade/:grade', component: () => import('../pages/GradePage.vue') },
      { path: 'under-construction', component: () => import('../pages/UnderConstruction.vue') },
    ],
  },

  // Always leave this as last one,
  // but you can also remove it
  {
    path: '/:catchAll(.*)*',
    component: () => import('../pages/ErrorNotFound.vue'),
  },
]

export default routes
