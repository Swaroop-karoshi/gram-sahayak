import { NextResponse } from 'next/server';

export interface ApiMeta {
  page: number;
  pageSize: number;
  total: number;
}

export function apiSuccess<T>(data: T, meta?: ApiMeta, status = 200) {
  return NextResponse.json(
    {
      success: true,
      data,
      error: null,
      meta: meta ?? null,
    },
    { status }
  );
}

export function apiError(code: string, message: string, status = 400) {
  return NextResponse.json(
    {
      success: false,
      data: null,
      error: { code, message },
      meta: null,
    },
    { status }
  );
}
