import Header from "@/components/Header";
import ImageCarousel from "@/components/ImageCarousel";
import ProfileCard from "@/components/ProfileCard";

export default function Page() {
  return (
    <main>
      <Header />
      <div className="my-6" />
      <ImageCarousel />

      <section className="mx-auto max-w-3xl px-6 py-12">
        <article className="prose prose-neutral">
          <h2>Pengantar</h2>
          <p>
            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Integer nec odio. Praesent libero. Sed cursus ante dapibus diam. 
            Sed nisi. Nulla quis sem at nibh elementum imperdiet. Duis sagittis ipsum. Praesent mauris. 
          </p>
          <p>
            Fusce nec tellus sed augue semper porta. Mauris massa. Vestibulum lacinia arcu eget nulla. 
            Class aptent taciti sociosqu ad litora torquent per conubia nostra, per inceptos himenaeos. 
            Curabitur sodales ligula in libero. Sed dignissim lacinia nunc.
          </p>
          <h3>Algoritma Platform & Polarisasi</h3>
          <p>
            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Quisque volutpat condimentum velit. 
            Class aptent taciti sociosqu ad litora torquent per conubia nostra.
          </p>
          <blockquote>
            Demokrasi membutuhkan literasi digital — tidak hanya kemampuan mengakses, tetapi juga memahami dan memverifikasi.
          </blockquote>
          <p>
            Cras mattis consectetur purus sit amet fermentum. Aenean lacinia bibendum nulla sed consectetur. 
            Vestibulum id ligula porta felis euismod semper.
          </p>
          <h3>Partisipasi Warga & Etika Moderasi</h3>
          <p>
            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed posuere consectetur est at lobortis. 
            Aenean lacinia bibendum nulla sed consectetur. Donec sed odio dui.
          </p>
        </article>
      </section>

      <ProfileCard />

      <footer className="py-10 text-center text-xs text-neutral-500">
        © {new Date().getFullYear()} — Ditulis & dibuat dengan Next.js + Tailwind.
      </footer>
    </main>
  );
}
