import Header from "../components/Header";

const RSVP = () => {
  return (
    <div className="min-h-screen bg-background">
      <Header />

      <div className="max-w-xl mx-auto px-4 py-10 md:py-16">
        <h1 className="text-center font-serif text-foreground text-4xl md:text-6xl tracking-[0.4em] font-light">
          R S V P
        </h1>

        <div className="w-24 h-0.5 bg-primary mx-auto mt-2" />

        <p className="text-center font-serif text-foreground mt-8 text-lg">
          We are no longer accepting RSVPs.
        </p>
      </div>
    </div>
  );
};

export default RSVP;
