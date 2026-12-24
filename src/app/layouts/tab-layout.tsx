import { Outlet } from 'react-router'

// 하단 탭바가 있는 화면(홈, 캘린더, 가이드, 덕메, 마이)
// TODO: 하단 탭바 컴포넌트 연결
export const TabLayout = () => {
  return (
    <>
      <main>
        <Outlet />
      </main>
    </>
  )
}
