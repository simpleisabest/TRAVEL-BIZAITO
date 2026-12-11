/** 테스트에서 쓰는 작은 검사 도구 */

export const safetyChecks = {
  /** 외부 이미지 핫링크(라이선스 미확인)가 섞였는지 찾는다. */
  unsplashUrls(blob: string): string[] {
    const patterns = ["images.unsplash.com", "images.pexels.com", "source.unsplash.com", "picsum.photos"];
    return patterns.filter((pattern) => blob.includes(pattern));
  },
};
