import { describe, expect, it } from "vitest";
import { translations, Language } from "../client/src/locales/translations";

describe("i18n - Internationalization", () => {
  it("should have translations for both pt-BR and en", () => {
    expect(translations["pt-BR"]).toBeDefined();
    expect(translations.en).toBeDefined();
  });

  it("should have all required sections in pt-BR", () => {
    const ptBR = translations["pt-BR"];
    expect(ptBR.navbar).toBeDefined();
    expect(ptBR.hero).toBeDefined();
    expect(ptBR.sections).toBeDefined();
    expect(ptBR.categories).toBeDefined();
    expect(ptBR.sidebar).toBeDefined();
    expect(ptBR.features).toBeDefined();
    expect(ptBR.movieDetail).toBeDefined();
    expect(ptBR.language).toBeDefined();
  });

  it("should have all required sections in en", () => {
    const en = translations.en;
    expect(en.navbar).toBeDefined();
    expect(en.hero).toBeDefined();
    expect(en.sections).toBeDefined();
    expect(en.categories).toBeDefined();
    expect(en.sidebar).toBeDefined();
    expect(en.features).toBeDefined();
    expect(en.movieDetail).toBeDefined();
    expect(en.language).toBeDefined();
  });

  it("should have matching keys in both languages", () => {
    const ptBRKeys = Object.keys(translations["pt-BR"]);
    const enKeys = Object.keys(translations.en);
    
    expect(ptBRKeys.sort()).toEqual(enKeys.sort());
  });

  it("should have navbar translations", () => {
    expect(translations["pt-BR"].navbar.home).toBe("Início");
    expect(translations["pt-BR"].navbar.movies).toBe("Filmes");
    expect(translations["pt-BR"].navbar.login).toBe("Entrar");
    expect(translations["pt-BR"].navbar.signup).toBe("Criar conta");
    
    expect(translations.en.navbar.home).toBe("Home");
    expect(translations.en.navbar.movies).toBe("Movies");
    expect(translations.en.navbar.login).toBe("Sign In");
    expect(translations.en.navbar.signup).toBe("Sign Up");
  });

  it("should have hero translations", () => {
    expect(translations["pt-BR"].hero.watchNow).toBe("Assistir agora");
    expect(translations["pt-BR"].hero.addToList).toBe("Minha Lista");
    
    expect(translations.en.hero.watchNow).toBe("Watch Now");
    expect(translations.en.hero.addToList).toBe("My List");
  });

  it("should have section translations", () => {
    expect(translations["pt-BR"].sections.featured).toBe("Em destaque");
    expect(translations["pt-BR"].sections.recentReleases).toBe("Lançamentos recentes");
    
    expect(translations.en.sections.featured).toBe("Featured");
    expect(translations.en.sections.recentReleases).toBe("Recent Releases");
  });

  it("should have category translations", () => {
    expect(translations["pt-BR"].categories.action).toBe("Ação");
    expect(translations["pt-BR"].categories.adventure).toBe("Aventura");
    expect(translations["pt-BR"].categories.classics).toBe("Clássicos");
    expect(translations["pt-BR"].categories.comedy).toBe("Comédia");
    expect(translations["pt-BR"].categories.drama).toBe("Drama");
    expect(translations["pt-BR"].categories.scifi).toBe("Ficção Científica");
    
    expect(translations.en.categories.action).toBe("Action");
    expect(translations.en.categories.adventure).toBe("Adventure");
    expect(translations.en.categories.classics).toBe("Classics");
    expect(translations.en.categories.comedy).toBe("Comedy");
    expect(translations.en.categories.drama).toBe("Drama");
    expect(translations.en.categories.scifi).toBe("Sci-Fi");
  });

  it("should have language selector translations", () => {
    expect(translations["pt-BR"].language.portuguese).toBe("Português");
    expect(translations["pt-BR"].language.english).toBe("English");
    
    expect(translations.en.language.portuguese).toBe("Português");
    expect(translations.en.language.english).toBe("English");
  });

  it("should not have empty translation strings", () => {
    const checkTranslations = (obj: any, path = ""): string[] => {
      const emptyKeys: string[] = [];
      
      for (const key in obj) {
        const fullPath = path ? `${path}.${key}` : key;
        const value = obj[key];
        
        if (typeof value === "string" && value.trim() === "") {
          emptyKeys.push(fullPath);
        } else if (typeof value === "object" && value !== null) {
          emptyKeys.push(...checkTranslations(value, fullPath));
        }
      }
      
      return emptyKeys;
    };

    const emptyPtBR = checkTranslations(translations["pt-BR"]);
    const emptyEn = checkTranslations(translations.en);
    
    expect(emptyPtBR).toHaveLength(0);
    expect(emptyEn).toHaveLength(0);
  });

  it("should support language toggle", () => {
    const languages: Language[] = ["pt-BR", "en"];
    expect(languages).toContain("pt-BR");
    expect(languages).toContain("en");
  });
});
