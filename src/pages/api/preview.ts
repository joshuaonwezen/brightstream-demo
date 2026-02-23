/**
 * Preview API Endpoint - Story 2.5
 * Handles entering and exiting CMS preview mode
 */
import type { APIRoute } from 'astro';

/**
 * POST /api/preview
 * Enter preview mode - validates secret and sets cookie
 */
export const POST: APIRoute = async ({ request, cookies, redirect }) => {
  try {
    const body = await request.json();
    const { secret, path } = body;

    // Validate secret
    const previewSecret = import.meta.env.OPTIMIZELY_PREVIEW_SECRET;

    if (!previewSecret || secret !== previewSecret) {
      return new Response(
        JSON.stringify({ error: 'Invalid preview secret' }),
        {
          status: 401,
          headers: { 'Content-Type': 'application/json' },
        }
      );
    }

    // Set preview cookie with security settings
    cookies.set('opti-preview', 'true', {
      path: '/',
      httpOnly: true,
      secure: import.meta.env.PROD,
      sameSite: 'lax',
      maxAge: 60 * 60, // 1 hour
    });

    // Redirect to the specified path or homepage
    return redirect(path || '/', 302);
  } catch (error) {
    return new Response(
      JSON.stringify({ error: 'Invalid request body' }),
      {
        status: 400,
        headers: { 'Content-Type': 'application/json' },
      }
    );
  }
};

/**
 * DELETE /api/preview
 * Exit preview mode - deletes cookie
 */
export const DELETE: APIRoute = async ({ cookies, redirect }) => {
  // Delete preview cookie
  cookies.delete('opti-preview', { path: '/' });

  // Redirect to homepage
  return redirect('/', 302);
};

/**
 * GET /api/preview?action=exit
 * Alternative exit via link (for easy "Exit Preview" button)
 */
export const GET: APIRoute = async ({ url, cookies, redirect }) => {
  const action = url.searchParams.get('action');

  if (action === 'exit') {
    cookies.delete('opti-preview', { path: '/' });
    return redirect('/', 302);
  }

  // Return preview status
  const isPreview = cookies.get('opti-preview')?.value === 'true';

  return new Response(
    JSON.stringify({
      preview: isPreview,
      message: isPreview ? 'Preview mode is active' : 'Not in preview mode',
    }),
    {
      status: 200,
      headers: { 'Content-Type': 'application/json' },
    }
  );
};
