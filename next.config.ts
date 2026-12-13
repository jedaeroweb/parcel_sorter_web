import createNextIntlPlugin from 'next-intl/plugin';

const withNextIntl = createNextIntlPlugin();

export default withNextIntl({
    // 개발 모드에서 localhost 외 주소(127.0.0.1, 같은 공유기의 휴대폰 등)로 접속해도
    // dev 리소스가 차단되지 않도록 허용 (차단되면 하이드레이션이 안 돼 버튼이 전부 동작하지 않음)
    allowedDevOrigins: ['127.0.0.1', '192.168.*.*'],
    // APP_ENV(.env) 값을 클라이언트 번들에도 주입 (src/config 에서 사용)
    env: {
        APP_ENV: process.env.APP_ENV ?? '',
    },
});
