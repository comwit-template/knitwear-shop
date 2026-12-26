"use client";
import Link from "next/link";
import { useUser } from "@/services/app/state/user";
import { AppScreen } from "@/lib/components/ui/app-screen";
import { Button } from "@/lib/components/ui/button";
import { sampleShop } from "@/lib/shop-mode";
export default function Account() {
  const user = useUser((s) => ({
    me: s.me.data,
    busy: s.isLoading,
    actions: s.actions,
  }));
  return (
    <AppScreen>
      <main className="shop-section">
        <h1 className="shop-page-title">내 계정</h1>
        {user.me ? (
          <div className="space-y-6">
            <p>{user.me.name}</p>
            <nav aria-label="내 계정 메뉴" className="tz-menu">
              <Link href="/account/orders">주문 내역</Link>
              <Link href="/cart">장바구니</Link>
              <Link href="/yarn">실로 고르기</Link>
              <Link href="/care">관리법</Link>
            </nav>
            {sampleShop ? (
              <p className="text-body-sm text-soft-foreground">
                최근 테스트 주문 10건까지 이 브라우저에만 보관합니다. 실제
                결제와 배송은 없습니다.
              </p>
            ) : (
              <Button
                variant="outline"
                disabled={user.busy}
                onClick={() => void user.actions.signOut()}
              >
                로그아웃
              </Button>
            )}
          </div>
        ) : (
          <div className="flex gap-3">
            <Button asChild>
              <Link href="/login">로그인</Link>
            </Button>
            <Button variant="outline" asChild>
              <Link href="/signup">회원가입</Link>
            </Button>
          </div>
        )}
      </main>
    </AppScreen>
  );
}
