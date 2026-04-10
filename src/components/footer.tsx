export function Footer() {
  return (
    <footer className="border-t py-6 mt-auto">
      <div className="mx-auto max-w-[1200px] px-4 text-center text-sm text-muted-foreground">
        <p>DevSchool - 비개발자를 위한 웹개발 교육</p>
        <p className="mt-1">&copy; {new Date().getFullYear()} DevSchool. All rights reserved.</p>
      </div>
    </footer>
  );
}
