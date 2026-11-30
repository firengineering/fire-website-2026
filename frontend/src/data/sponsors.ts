/**
 * Used to list all the sponsors of the club
 * 
 * To add a sponsor, make sure to provide a name, logo, website URL, category, and description 
 * of the company. You can also optionally add a quote from the company.
 * 
 * 
 * 11/2026
 * The below information is based on the August 2026 newsletter.
 * 
 */


// what level sponsor the company is
export type SPONSOR_CATEGORY = "bronze" | "silver" | "gold";

// the format for sponsor details
export interface Sponsor {
    // the name of the company
    name: string;

    // an image path - make sure that the image is in the *industry* folder
    // this will be prepended with "/industry/" then the image name
    // please make sure this is the company's logo
    logo: string;

    // a link to their website to find out more about the company
    website: string;

    // what the sponsorship level is
    category: SPONSOR_CATEGORY;

    // a short description of the company
    description: string;

    // an optional message FROM the company - basically a quote
    message?: string;
}


// the list of sponsors
export const SPONSORS : Sponsor[] = [
    {
        name: "Vanguard",
        logo: "vanguard.png",
        description: "Vanguard is one of the world's largest investment management companies with more than 50 million investors worldwide who have worked in Australia for over 25 years and globally since 1975.",
        website: "https://www.vanguard.com.au/corporate/",
        category: "silver",
        message: "We are proud to continue our partnership with FIRE+ (Females in RMIT Engineering), reinforcing our commitment to diversity, inclusion, and supporting the next generation of engineering talent. As an inclusive organisation, we are guided by our mission: to take a stand for all investors, to treat them fairly, and to give them the best chance for investment success."
    },

    {
        name: "KBR",
        logo: "kbr.png",
        description: "KBR is a company operating in the field of science, technology and engineering, conducting projects and providing comprehensive, efficient, safe and sustainable solutions to their clients and the government to solve challenges in various fields such as space exploration, national security, climate change, and energy. For instance, KBR provide solutions for NASA regarding space exploration, health innovation, engineering, technological and scientific research.",
        website: "https://www.kbr.com/en",
        category: "silver"
    }
]