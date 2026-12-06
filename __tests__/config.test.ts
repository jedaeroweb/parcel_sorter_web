describe("config", () => {
  const originalEnv = process.env;

  afterEach(() => {
    process.env = originalEnv;
  });

  function loadConfig(env: Record<string, string | undefined>) {
    process.env = { ...originalEnv, ...env };

    let loaded!: typeof import("@/src/config");
    jest.isolateModules(() => {
      loaded = jest.requireActual("@/src/config");
    });
    return loaded.config;
  }

  it("APP_ENV=development 이면 localhost:8000 을 사용한다", () => {
    const config = loadConfig({ APP_ENV: "development" });

    expect(config.appEnv).toBe("development");
    expect(config.rankingApi.baseUrl).toBe("http://localhost:8000");
  });

  it("APP_ENV=production 이면 ranking-api.jedaeroweb.co.kr 을 사용한다", () => {
    const config = loadConfig({ APP_ENV: "production" });

    expect(config.appEnv).toBe("production");
    expect(config.rankingApi.baseUrl).toBe(
      "https://ranking-api.jedaeroweb.co.kr"
    );
  });

  it("APP_ENV 가 없으면 NODE_ENV 로 판단한다", () => {
    expect(
      loadConfig({ APP_ENV: undefined, NODE_ENV: "production" }).appEnv
    ).toBe("production");

    expect(
      loadConfig({ APP_ENV: undefined, NODE_ENV: "test" }).appEnv
    ).toBe("development");
  });

  it("game_id 와 platform 을 설정에서 가져온다", () => {
    const config = loadConfig({ APP_ENV: "development" });

    expect(config.game.id).toBe("parcel-sorter");
    expect(config.game.platform).toBe("web");
  });
});
