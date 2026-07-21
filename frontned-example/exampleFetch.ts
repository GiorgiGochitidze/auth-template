// Example frontend auth action (e.g. in a component or Server Action)
async function getProfile() {
  const response = await fetch('/api/auth/me', {
    method: 'GET',
    headers: {
      'Content-Type': 'application/json',
    },
    // Required if making cross-origin requests, but with the proxy rewrite it's sent automatically
    credentials: 'include', 
  });

  if (!response.ok) {
    throw new Error('Failed to fetch profile');
  }

  return response.json();
}