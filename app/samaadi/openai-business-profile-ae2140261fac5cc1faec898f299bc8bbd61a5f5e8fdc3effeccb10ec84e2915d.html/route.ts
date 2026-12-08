export const dynamic = "force-static";

export function GET() {
  return new Response(
    '<!doctype html>\n<html><head><meta charset="utf-8"><title>Business profile verification</title></head><body>openai-business-profile-html-file-v1:ae2140261fac5cc1faec898f299bc8bbd61a5f5e8fdc3effeccb10ec84e2915d:b7OlhxWQZfP7APHHfI5u9PWOVaJejtVmJ8sGcLTdrss</body></html>\n',
    {
      headers: {
        "Content-Type": "text/html; charset=utf-8",
      },
    }
  );
}
