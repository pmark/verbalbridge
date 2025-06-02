import { redirect } from 'next/navigation';

export default function HomePage() {
  redirect('/dashboard');
  // The redirect function throws an error, so execution stops here.
  // No need to return null or an empty fragment.
}
