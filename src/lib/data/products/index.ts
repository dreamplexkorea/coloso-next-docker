/**
 * 상품 데이터 로더
 * - generated/ : docs/curriculum-draft.xlsx 에서 자동 생성된 초등·중등 프로그램 (scripts/curriculum/generate-products.mjs)
 * - 수작업 파일이 필요하면 아래 manualProducts 에 import 해서 추가
 */
import type { CourseDetail } from "@/lib/types";
import { generatedProducts } from "./generated";

const manualProducts: CourseDetail[] = [];

/** slug → CourseDetail 매핑 */
const productMap: Record<string, CourseDetail> = {};

const allProducts: CourseDetail[] = [...generatedProducts, ...manualProducts];

for (const product of allProducts) {
    productMap[product.slug] = product;
}

/** slug로 상품 상세 데이터 조회 */
export function getProductBySlug(slug: string): CourseDetail | null {
    return productMap[slug] ?? null;
}

/** 전체 상품 slug 목록 */
export function getAllProductSlugs(): string[] {
    return Object.keys(productMap);
}

/** 전체 상품 데이터 */
export function getAllProducts(): CourseDetail[] {
    return allProducts;
}

export default productMap;
