import createNextIntlPlugin from 'next-intl/plugin';

const withNextIntl = createNextIntlPlugin();

export default withNextIntl({
    // APP_ENV(.env) 값을 클라이언트 번들에도 주입 (src/config 에서 사용)
    env: {
        APP_ENV: process.env.APP_ENV ?? '',
    },
});
