/**
 * Trộn ngẫu nhiên có hạt giống.
 *
 * `Math.random()` trong thân component/useMemo là hàm không thuần khiết — React có thể
 * render lại nhiều lần và mỗi lần cho ra thứ tự khác, khiến nội dung nhấp nháy và
 * không khớp giữa các lần render. Hàm ở đây là thuần khiết: cùng `seed` → cùng kết quả.
 *
 * Đổi `seed` khi bắt đầu lượt chơi mới để có thứ tự mới.
 */

/** Băm chuỗi thành số nguyên 32 bit (mulberry32 cần hạt giống dạng số). */
function hashSeed(seed: string | number): number {
    const s = String(seed);
    let h = 2166136261;
    for (let i = 0; i < s.length; i++) {
        h ^= s.charCodeAt(i);
        h = Math.imul(h, 16777619);
    }
    return h >>> 0;
}

/** Bộ sinh số giả ngẫu nhiên xác định (mulberry32). */
function rng(seed: string | number): () => number {
    let a = hashSeed(seed);
    return () => {
        a = (a + 0x6d2b79f5) >>> 0;
        let t = a;
        t = Math.imul(t ^ (t >>> 15), t | 1);
        t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
        return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
}

/** Trả về bản sao đã trộn của mảng — không sửa mảng gốc. */
export function shuffle<T>(list: readonly T[], seed: string | number): T[] {
    const out = [...list];
    const rand = rng(seed);
    for (let i = out.length - 1; i > 0; i--) {
        const j = Math.floor(rand() * (i + 1));
        [out[i], out[j]] = [out[j], out[i]];
    }
    return out;
}
