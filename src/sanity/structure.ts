import type { StructureResolver } from "sanity/structure";

const SINGLETONS = [
  "siteSettings",
  "homePage",
  "coachingPage",
  "aboutPage",
  "reviewsPage",
  "contactPage",
];

export const structure: StructureResolver = (S) =>
  S.list()
    .title("Tehzib Fitness Hub Admin")
    .items([
      // Group A: Global
      S.listItem()
        .title("Global Settings (Navbar, Footer, WhatsApp & Tracking)")
        .id("siteSettings")
        .child(
          S.document()
            .schemaType("siteSettings")
            .documentId("siteSettings")
        ),
      S.divider(),

      // Group B: Editable Pages
      S.listItem()
        .title("Pages (Edit Every Section)")
        .child(
          S.list()
            .title("Website Pages")
            .items([
              S.listItem()
                .title("Home Page (10 Sections)")
                .id("homePage")
                .child(S.document().schemaType("homePage").documentId("homePage")),
              S.listItem()
                .title("Coaching Page")
                .id("coachingPage")
                .child(
                  S.document()
                    .schemaType("coachingPage")
                    .documentId("coachingPage")
                ),
              S.listItem()
                .title("About Page")
                .id("aboutPage")
                .child(S.document().schemaType("aboutPage").documentId("aboutPage")),
              S.listItem()
                .title("Reviews Page")
                .id("reviewsPage")
                .child(
                  S.document().schemaType("reviewsPage").documentId("reviewsPage")
                ),
              S.listItem()
                .title("Contact Page")
                .id("contactPage")
                .child(
                  S.document().schemaType("contactPage").documentId("contactPage")
                ),
            ])
        ),
      S.divider(),

      // Group C: Dynamic Content
      S.documentTypeListItem("article").title("Articles & Blog Guides"),
      S.documentTypeListItem("topic").title("Article Topics (4 Core)"),
      S.documentTypeListItem("review").title("Client Reviews (Text Only)"),
      S.documentTypeListItem("program").title("Coaching Programs"),
      S.documentTypeListItem("faqItem").title("FAQ Items"),
      S.documentTypeListItem("credential").title("Professional Certifications"),
      S.documentTypeListItem("universityCoursework").title(
        "University Coursework"
      ),
      S.divider(),

      // Group D: Legal
      S.documentTypeListItem("legalPage").title("Legal & Policy Pages"),

      // Any future types not listed above
      ...S.documentTypeListItems().filter(
        (item) =>
          !SINGLETONS.includes(item.getId() || "") &&
          ![
            "article",
            "topic",
            "review",
            "program",
            "faqItem",
            "credential",
            "universityCoursework",
            "legalPage",
          ].includes(item.getId() || "")
      ),
    ]);
