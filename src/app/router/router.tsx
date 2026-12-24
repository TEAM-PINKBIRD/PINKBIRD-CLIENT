import { createBrowserRouter } from 'react-router'

import { RootLayout } from '@app/layouts/root-layout'
import { TabLayout } from '@app/layouts/tab-layout'

import { HomePage } from '@pages/home/home-page'
import { NotFoundPage } from '@pages/not-found/not-found-page'

import { ROUTE_PATH } from './path'

export const router = createBrowserRouter([
  {
    Component: RootLayout,
    HydrateFallback: () => null,
    children: [
      {
        // 하단 탭바가 있는 화면
        Component: TabLayout,
        children: [
          { path: ROUTE_PATH.HOME, Component: HomePage },
          {
            path: ROUTE_PATH.CALENDAR,
            lazy: async () => {
              const { CalendarPage } = await import('@pages/calendar/calendar-page')
              return { Component: CalendarPage }
            },
          },
          {
            path: ROUTE_PATH.GUIDE,
            lazy: async () => {
              const { GuidePage } = await import('@pages/guide/guide-page')
              return { Component: GuidePage }
            },
          },
          {
            path: ROUTE_PATH.DMATE,
            lazy: async () => {
              const { DmatePage } = await import('@pages/dmate/dmate-page')
              return { Component: DmatePage }
            },
          },
          {
            path: ROUTE_PATH.MY,
            lazy: async () => {
              const { MyPage } = await import('@pages/my/my-page')
              return { Component: MyPage }
            },
          },
        ],
      },
      // 탭바 없는 화면
      {
        path: ROUTE_PATH.CONCERT_DETAIL,
        lazy: async () => {
          const { ConcertDetailPage } = await import('@pages/concert-detail/concert-detail-page')
          return { Component: ConcertDetailPage }
        },
      },
      {
        path: ROUTE_PATH.LOGIN,
        lazy: async () => {
          const { LoginPage } = await import('@pages/login/login-page')
          return { Component: LoginPage }
        },
      },
      { path: '*', Component: NotFoundPage },
    ],
  },
])
