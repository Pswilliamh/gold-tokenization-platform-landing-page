import Text "mo:base/Text";

module {
  type OldAboutUsSection = {
    founderStory : Text;
    mission : Text;
    philosophy : Text;
    triLevelArchitecture : Text;
    goldTokenizationEcosystem : Text;
    vision : Text;
  };

  type OldActor = {
    aboutUsSection : OldAboutUsSection;
  };

  type NewAboutUsSection = {
    founderStory : Text;
    mission : Text;
    philosophy : Text;
    triLevelArchitecture : Text;
    goldTokenizationEcosystem : Text;
    vision : Text;
  };

  type NewActor = {
    aboutUsSection : NewAboutUsSection;
  };

  public func run(old : OldActor) : NewActor {
    let newAboutUsSection : NewAboutUsSection = {
      founderStory = "Like many early believers in blockchain and cryptocurrency, founder William Hardrick was drawn to the promise of decentralization, financial freedom, and a new economic future. But in those early years, he also encountered what many experienced: scams, rug pulls, broken promises, false claims, and systems built on deception rather than truth. Instead of giving up, William did the opposite — he committed himself to finding a way to build a financial structure rooted not in greed, but in integrity. Over time, through years of study, prayer, research, and spiritual insight, a new vision emerged: a gold tokenization system built on truth, transparency, and divine order.";
      mission = old.aboutUsSection.mission;
      philosophy = old.aboutUsSection.philosophy;
      triLevelArchitecture = old.aboutUsSection.triLevelArchitecture;
      goldTokenizationEcosystem = old.aboutUsSection.goldTokenizationEcosystem;
      vision = old.aboutUsSection.vision;
    };

    {
      aboutUsSection = newAboutUsSection;
    };
  };
};

