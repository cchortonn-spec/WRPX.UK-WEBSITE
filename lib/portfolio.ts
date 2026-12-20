/**
 * Portfolio photos used by the gallery, homepage and service pages.
 * Edit a caption, alt text or town here and it updates everywhere.
 */

export type PortfolioCategory =
  | "kitchens"
  | "bedrooms"
  | "furniture"
  | "bathrooms"
  | "window-film"
  | "commercial";

export const portfolioCategories: { id: PortfolioCategory; label: string }[] = [
  { id: "kitchens", label: "Kitchens" },
  { id: "bedrooms", label: "Wardrobes & bedrooms" },
  { id: "furniture", label: "Furniture" },
  { id: "bathrooms", label: "Bathrooms" },
  { id: "window-film", label: "Window film" },
  { id: "commercial", label: "Commercial" },
];

export type PortfolioPhoto = {
  src: string;
  alt: string;
  caption: string;
  projectLine?: string;
  categories: PortfolioCategory[];
  town?: string;
  /** Shown in the homepage "Recent projects" grid */
  featured?: boolean;
  /** Project page for this job, when it has its own URL */
  href?: string;
};

const FROSTED = "/images/commercial-frosted-glass-film-sheffield";
const FURNITURE = "/images/3m-wrapped-furniture-rotherham";
const WARDROBES = "/images/wardrobe-wrapping";
const DRESSING = "/images/dressing-table-wrapping";
const BATH = "/images/bath-panel-wrapping";
const KITCHENS = "/images/kitchen-wrapping-projects";
const WINDOWS = "/images/window-film-projects";
const TRIDENT = "/images/gym-solar-film-liverpool";
const GYM_WINDOW_GRAPHICS_LIVERPOOL = "/images/window-graphics-gym-liverpool";

// November 2026 jobs
const RVM = "/images/reverse-vending-machine-wrap-doncaster";
const RVM_PAGE = "/projects/reverse-vending-machine-wraps-doncaster/";
const GREY_KITCHEN = "/images/kitchen-wrap-grey-huddersfield";
const GREY_KITCHEN_PAGE = "/projects/grey-kitchen-wrap-huddersfield/";
const TV_OAK = "/images/tv-unit-wrap-oak";
const BATH_GREY = "/images/bathroom-vanity-wrap-grey";
const WAVERLEY = "/images/stone-dining-table-oak-worktop-wrap-waverley";
const DOOR_PANELS = "/images/frosted-film-front-door-panels";
const DONCASTER_MARBLE = "/images/marble-effect-kitchen-wrap-doncaster";
const POST_OFFICE = "/images/post-office-counter-wrap-sheffield";
const POST_OFFICE_PAGE = "/projects/post-office-counter-wrap-sheffield/";
const HOLLINGWOOD = "/images/hollingwood-pub-washroom-wrap-chesterfield";
const HOLLINGWOOD_PAGE = "/projects/hollingwood-pub-washroom-wrap/";
const LONDON_BAR = "/images/london-bar-counter-wrap";
const LONDON_BAR_PAGE = "/projects/london-bar-counter-wrap/";
const SHEFFIELD_WHITE = "/images/white-marble-worktop-wrap-sheffield";
const YORK_OAK = "/images/oak-effect-worktop-wrap-york";
const LEEDS_GREEN = "/images/forest-green-kitchen-wrap-leeds";
const MANCHESTER_NAVY = "/images/navy-kitchen-wrap-manchester";
const SHEFFIELD_MARBLE = "/images/marble-worktop-splashback-wrap-sheffield";
const WALL_GRAPHICS_LIVERPOOL = "/images/wall-graphics-liverpool";

const BAR_LONDON = "/images/bar-wrap-london";
const BAR_LONDON_PAGE = "/projects/bar-counter-wrap-london/";
const SAGE_BARNSLEY = "/images/kitchen-wrap-sage-green-barnsley";
const GREEN_OAK = "/images/kitchen-wrap-green-oak-splashback";
const LIGHT_OAK_WARDROBES = "/images/wardrobe-wrap-light-oak";
const MARBLE_BRADFORD = "/images/worktop-wrap-white-marble-bradford";
const DARK_WOOD_SHEFFIELD = "/images/wardrobe-wrap-dark-wood-sheffield";
const BLACK_DONCASTER = "/images/kitchen-wrap-black-doncaster";

const decemberProjects: PortfolioPhoto[] = [
  // Pale stone bar counters — London
  { src: `${BAR_LONDON}/bar-wrap-london-01.jpg`, alt: "Horseshoe bar counter with its moulded top wrapped in a pale stone effect, London", caption: "Wrapped bar counter, London", projectLine: "Horseshoe bar top in a pale stone effect", categories: ["commercial"], town: "London", href: BAR_LONDON_PAGE },
  { src: `${BAR_LONDON}/bar-wrap-london-02.jpg`, alt: "Pale stone-effect bar top curving round under crystal pendant lights", caption: "Horseshoe bar, wider view", projectLine: "Moulded edges wrapped in one clean line", categories: ["commercial"], town: "London", href: BAR_LONDON_PAGE },
  { src: `${BAR_LONDON}/bar-wrap-london-03.jpg`, alt: "Long straight bar with a moulded pale stone-effect top beneath glass pendant lights", caption: "Long bar run", projectLine: "The straight bar, wrapped end to end", categories: ["commercial"], town: "London", href: BAR_LONDON_PAGE },
  { src: `${BAR_LONDON}/bar-wrap-london-04.jpg`, alt: "Sunlight across a long bar counter with a pale stone-effect top and panelled front", caption: "Bar in natural light", projectLine: "Pale top against the dark panelled front", categories: ["commercial"], town: "London", href: BAR_LONDON_PAGE },
  { src: `${BAR_LONDON}/bar-wrap-london-05.jpg`, alt: "Wide view of a horseshoe bar with a pale stone-effect top under a crystal chandelier, London", caption: "The finished horseshoe bar, London", projectLine: "The full bar from across the room", categories: ["commercial"], town: "London", href: BAR_LONDON_PAGE },
  { src: `${BAR_LONDON}/bar-wrap-london-06.jpg`, alt: "Close-up of a pale stone-effect bar top fitted tightly around a panelled column", caption: "Detail around a column", projectLine: "Tight fit around the column base", categories: ["commercial"], town: "London", href: BAR_LONDON_PAGE },
  { src: `${BAR_LONDON}/bar-wrap-london-07.jpg`, alt: "Moulded bar edge wrapped in a pale stone effect above a carved corbel", caption: "Moulded edge detail", projectLine: "Wrapped over the moulded edge", categories: ["commercial"], town: "London", href: BAR_LONDON_PAGE },

  // Sage green kitchen — Barnsley
  { src: `${SAGE_BARNSLEY}/kitchen-wrap-sage-green-barnsley-01.jpg`, alt: "Long sage green kitchen with white worktops either side of a dining table, Barnsley", caption: "Sage green kitchen, Barnsley", projectLine: "Doors and drawers wrapped in sage green", categories: ["kitchens"], town: "Barnsley" },

  // Sage green and light oak kitchen. No town.
  { src: `${GREEN_OAK}/kitchen-wrap-green-oak-splashback-01.jpg`, alt: "Sage green kitchen with light oak-effect worktops and splashback, a white sink under the window", caption: "Sage green and light oak kitchen", projectLine: "Green doors with oak-effect worktops and splashback", categories: ["kitchens"] },
  { src: `${GREEN_OAK}/kitchen-wrap-green-oak-splashback-02.jpg`, alt: "Stepped light oak-effect splashback behind a black cooker, with green base units and wall cabinet", caption: "Matching oak-effect splashback", projectLine: "Splashback wrapped to match the worktop", categories: ["kitchens"] },
  { src: `${GREEN_OAK}/kitchen-wrap-green-oak-splashback-03.jpg`, alt: "Green drawer unit with brushed gold handles under a light oak-effect worktop and sink", caption: "Gold handles on sage green", projectLine: "Green drawers with brushed gold handles", categories: ["kitchens"] },
  { src: `${GREEN_OAK}/kitchen-wrap-green-oak-splashback-04.jpg`, alt: "Galley view of a sage green kitchen with light oak worktops and open shelving", caption: "The full kitchen", projectLine: "Whole kitchen finished in green and oak", categories: ["kitchens"] },

  // Light oak wardrobes. No town.
  { src: `${LIGHT_OAK_WARDROBES}/wardrobe-wrap-light-oak-01.jpg`, alt: "Corner fitted wardrobes in a warm light oak effect with long bar handles", caption: "Light oak wardrobes", projectLine: "Fitted wardrobes in a light oak effect", categories: ["bedrooms"] },
  { src: `${LIGHT_OAK_WARDROBES}/wardrobe-wrap-light-oak-02.jpg`, alt: "Light oak wardrobe with one door open, beside a chest of drawers", caption: "Light oak, door open", projectLine: "Doors and interiors finished to match", categories: ["bedrooms"] },
  { src: `${LIGHT_OAK_WARDROBES}/wardrobe-wrap-light-oak-03.jpg`, alt: "Light oak-effect wardrobe doors open to show the shelves inside", caption: "Inside the wardrobe", projectLine: "Clean edges on the opened doors", categories: ["bedrooms"] },

  // White marble worktops — Bradford. Worktops and island top only.
  { src: `${MARBLE_BRADFORD}/worktop-wrap-white-marble-bradford-01.jpg`, alt: "Kitchen island with a curved end, its top wrapped in soft white marble effect, Bradford", caption: "White marble island, Bradford", projectLine: "Island top wrapped in a white marble effect", categories: ["kitchens"], town: "Bradford" },
  { src: `${MARBLE_BRADFORD}/worktop-wrap-white-marble-bradford-02.jpg`, alt: "White marble-effect worktop running past a black induction hob towards the sink", caption: "Hob and sink run", projectLine: "Marble effect carried along the main run", categories: ["kitchens"], town: "Bradford" },
  { src: `${MARBLE_BRADFORD}/worktop-wrap-white-marble-bradford-03.jpg`, alt: "Close-up of the curved island end wrapped in white marble effect", caption: "Curved edge detail", projectLine: "Wrapped neatly around the curved end", categories: ["kitchens"], town: "Bradford" },
  { src: `${MARBLE_BRADFORD}/worktop-wrap-white-marble-bradford-before-01.jpg`, alt: "The same kitchen island before, with a dark brown gloss worktop, Bradford", caption: "Before — dark brown worktop, Bradford", projectLine: "The island before wrapping", categories: ["kitchens"], town: "Bradford" },

  // Dark wood wardrobe — Sheffield
  { src: `${DARK_WOOD_SHEFFIELD}/wardrobe-wrap-dark-wood-sheffield-01.jpg`, alt: "Tall four-door wardrobe wrapped in a rich dark wood effect, Sheffield", caption: "Dark wood wardrobe, Sheffield", projectLine: "Wardrobe doors and carcass in a dark wood effect", categories: ["bedrooms"], town: "Sheffield" },
  { src: `${DARK_WOOD_SHEFFIELD}/wardrobe-wrap-dark-wood-sheffield-02.jpg`, alt: "Angled view of a dark wood-effect wardrobe with slim silver handles", caption: "Dark wood finish, side view", projectLine: "The same wardrobe from the side", categories: ["bedrooms"], town: "Sheffield" },

  // Matt black kitchen — Doncaster
  { src: `${BLACK_DONCASTER}/kitchen-wrap-black-doncaster-01.jpg`, alt: "Matt black wall cabinets above a speckled worktop and dark marble-effect tiles, Doncaster", caption: "Matt black wall units, Doncaster", projectLine: "Wall cabinets wrapped in matt black", categories: ["kitchens"], town: "Doncaster" },
  { src: `${BLACK_DONCASTER}/kitchen-wrap-black-doncaster-02.jpg`, alt: "Stack of matt black drawers with curved brushed-steel handles beside the oven", caption: "Drawer fronts in matt black", projectLine: "Drawers and doors in the same matt black", categories: ["kitchens"], town: "Doncaster" },
];

/**
 * Newest jobs first. Each job lists its finished photos first, then before / during.
 * Waverley is in Sheffield; the front-door frosted film (Memood) is in Nottingham.
 */
const novemberProjects: PortfolioPhoto[] = [
  // London bar counter — hospitality bar top and front panels.
  { src: `${LONDON_BAR}/london-bar-counter-wrap-09.jpg`, alt: "Bar counter wrapped in white architectural film with dark grey panelled front, London", caption: "Bar counter wrap, London", projectLine: "Bar top and raised-panel front wrapped on site", categories: ["commercial"], town: "London", featured: true, href: LONDON_BAR_PAGE },
  { src: `${LONDON_BAR}/london-bar-counter-wrap-12.jpg`, alt: "Finished white-wrapped bar counter with dark grey base panels and pendant lights, London", caption: "Finished bar run, London", projectLine: "White top and charcoal panels on the full bar run", categories: ["commercial"], town: "London", href: LONDON_BAR_PAGE },
  { src: `${LONDON_BAR}/london-bar-counter-wrap-05.jpg`, alt: "Long view of a hospitality bar during architectural wrapping, London", caption: "Bar during wrapping, London", projectLine: "Fitted bar furniture refreshed with architectural film", categories: ["commercial"], town: "London", href: LONDON_BAR_PAGE },
  { src: `${LONDON_BAR}/london-bar-counter-wrap-08.jpg`, alt: "Close view of wrapped bar mouldings and panel fronts, London", caption: "Bar moulding detail, London", projectLine: "Film worked into raised panels and edge profiles", categories: ["commercial"], town: "London", href: LONDON_BAR_PAGE },
  { src: `${LONDON_BAR}/london-bar-counter-wrap-03.jpg`, alt: "Worn bar surface with architectural film partly applied, London", caption: "During — film going on, London", projectLine: "Damaged bar surface covered without full replacement", categories: ["commercial"], town: "London", href: LONDON_BAR_PAGE },
  { src: `${LONDON_BAR}/london-bar-counter-wrap-01.jpg`, alt: "Worn wooden bar countertop before wrapping, London", caption: "Before — worn bar top, London", projectLine: "Original countertop before the wrap", categories: ["commercial"], town: "London", href: LONDON_BAR_PAGE },
  { src: `${LONDON_BAR}/london-bar-counter-wrap-02.jpg`, alt: "Bar preparation area before architectural wrapping, London", caption: "Before — bar preparation, London", projectLine: "Surface prepared on site before film", categories: ["commercial"], town: "London", href: LONDON_BAR_PAGE },

  // Hollingwood pub washrooms — Chesterfield. Pub refurbishment with Box Construction.
  { src: `${HOLLINGWOOD}/hollingwood-pub-washroom-wrap-06.jpg`, alt: "Pub washroom vanity wrapped in white marble-effect film with commercial sinks, Hollingwood", caption: "Washroom vanity wrap, Hollingwood", projectLine: "Marble-effect film on vanity tops and apron fronts", categories: ["commercial"], town: "Chesterfield", featured: true, href: HOLLINGWOOD_PAGE },
  { src: `${HOLLINGWOOD}/hollingwood-pub-washroom-wrap-11.jpg`, alt: "Commercial washroom sinks set into a marble-effect wrapped vanity, Hollingwood", caption: "Vanity sinks, Hollingwood", projectLine: "Film finished around commercial basins", categories: ["commercial"], town: "Chesterfield", href: HOLLINGWOOD_PAGE },
  { src: `${HOLLINGWOOD}/hollingwood-pub-washroom-wrap-02.jpg`, alt: "Oak-effect wrapped washroom panels installed on a black frame, Hollingwood", caption: "Oak-effect washroom panels, Hollingwood", projectLine: "Woodgrain film on washroom partition panels", categories: ["commercial"], town: "Chesterfield", href: HOLLINGWOOD_PAGE },
  { src: `${HOLLINGWOOD}/hollingwood-pub-washroom-wrap-05.jpg`, alt: "Oak-effect architectural film panels with plumbing cut-outs during pub washroom wrapping, Hollingwood", caption: "Panel installation, Hollingwood", projectLine: "Panels wrapped then fitted around services", categories: ["commercial"], town: "Chesterfield", href: HOLLINGWOOD_PAGE },
  { src: `${HOLLINGWOOD}/hollingwood-pub-washroom-wrap-01.jpg`, alt: "Oak woodgrain architectural film sample prepared for washroom panels, Hollingwood", caption: "Oak film sample, Hollingwood", projectLine: "Woodgrain finish selected for the washroom panels", categories: ["commercial"], town: "Chesterfield", href: HOLLINGWOOD_PAGE },
  { src: `${HOLLINGWOOD}/hollingwood-pub-washroom-wrap-03.jpg`, alt: "Marble-effect wrapped washroom countertop during installation, Hollingwood", caption: "During — vanity wrap, Hollingwood", projectLine: "Marble-effect film on the vanity top", categories: ["commercial"], town: "Chesterfield", href: HOLLINGWOOD_PAGE },

  ...decemberProjects,

  // Printed wall graphic, Liverpool. Supplied and fitted in a fan venue.
  { src: `${WALL_GRAPHICS_LIVERPOOL}/wall-graphics-liverpool-01.jpg`, alt: "Large printed wall graphic above a bench and tables in a fan venue, Liverpool", caption: "Printed wall graphic, Liverpool", projectLine: "Full-height printed vinyl across a feature wall", categories: ["commercial"], town: "Liverpool" },
  { src: `${WALL_GRAPHICS_LIVERPOOL}/wall-graphics-liverpool-02.jpg`, alt: "Close view of a large printed text wall graphic", caption: "Detail of the printed wall graphic", projectLine: "Closer view of the same printed wall", categories: ["commercial"], town: "Liverpool" },

  // Grey kitchen — Huddersfield. Doors, drawer fronts and end panels only.
  { src: `${GREY_KITCHEN}/kitchen-wrap-grey-huddersfield-01.jpg`, alt: "Long view down a finished kitchen wrapped in a smooth grey, Huddersfield", caption: "Finished kitchen, Huddersfield", projectLine: "Doors, drawer fronts and end panels in smooth grey", categories: ["kitchens"], town: "Huddersfield", href: GREY_KITCHEN_PAGE },
  { src: `${GREY_KITCHEN}/kitchen-wrap-grey-huddersfield-02.jpg`, alt: "L-shaped run of grey cabinet doors beside a dark worktop, with an integrated washer", caption: "L-shaped run", projectLine: "Grey doors and an end panel along the run", categories: ["kitchens"], town: "Huddersfield", href: GREY_KITCHEN_PAGE },
  { src: `${GREY_KITCHEN}/kitchen-wrap-grey-huddersfield-03.jpg`, alt: "Grey base units and drawer fronts along the sink run, with frosted wall cabinets above", caption: "Sink run", projectLine: "Base units and drawers in the same grey", categories: ["kitchens"], town: "Huddersfield", href: GREY_KITCHEN_PAGE },
  { src: `${GREY_KITCHEN}/kitchen-wrap-grey-huddersfield-04.jpg`, alt: "Corner by the oven, with stacks of grey drawers", caption: "Oven corner", projectLine: "Drawer stacks beside the oven", categories: ["kitchens"], town: "Huddersfield", href: GREY_KITCHEN_PAGE },
  { src: `${GREY_KITCHEN}/kitchen-wrap-grey-huddersfield-07.jpg`, alt: "Second kitchen in smooth grey, with frosted glass wall cabinets, Huddersfield", caption: "Frosted glass wall cabinets", projectLine: "Frosted glass wall cabinets over grey doors", categories: ["kitchens"], town: "Huddersfield", href: GREY_KITCHEN_PAGE },
  { src: `${GREY_KITCHEN}/kitchen-wrap-grey-huddersfield-10.jpg`, alt: "Close view of grey drawer fronts and the edge of a tall unit", caption: "Drawer fronts", projectLine: "Clean edges on the drawer fronts", categories: ["kitchens"], town: "Huddersfield", href: GREY_KITCHEN_PAGE },

  // Oak TV wall unit — York.
  { src: `${TV_OAK}/tv-unit-wrap-oak-01.jpg`, alt: "Floating TV wall unit in York, wrapped in warm oak with white gloss doors", caption: "Oak TV wall unit, York", projectLine: "Back panel, shelves and carcasses in a warm oak finish", categories: ["furniture"], town: "York" },
  { src: `${TV_OAK}/tv-unit-wrap-oak-03.jpg`, alt: "Front view of a floating TV wall in oak, with white gloss doors", caption: "TV wall from the front", projectLine: "White gloss doors set into the oak", categories: ["furniture"], town: "York" },
  { src: `${TV_OAK}/tv-unit-wrap-oak-05.jpg`, alt: "Close view of the oak grain on the shelf and back panel of a TV wall", caption: "Oak grain on the shelf", projectLine: "Warm oak grain running across the shelf", categories: ["furniture"], town: "York" },

  // Light grey bathroom furniture. No town.
  { src: `${BATH_GREY}/bathroom-vanity-wrap-grey-01.jpg`, alt: "Bathroom furniture run in a soft light grey, with a vanity, open shelves and a bath panel", caption: "Bathroom furniture run", projectLine: "Vanity, open shelves and bath panel in soft light grey", categories: ["bathrooms"] },
  { src: `${BATH_GREY}/bathroom-vanity-wrap-grey-03.jpg`, alt: "Close view of bathroom vanity doors in a soft light grey, beside the bath panel", caption: "Vanity doors", projectLine: "Vanity doors in a soft light grey", categories: ["bathrooms"] },
  { src: `${BATH_GREY}/bathroom-vanity-wrap-grey-04.jpg`, alt: "Open shelf unit beside the toilet, in a soft light grey", caption: "Open shelf unit", projectLine: "Open shelves beside the toilet", categories: ["bathrooms"] },

  // Reverse vending machines — Doncaster
  { src: `${RVM}/reverse-vending-machine-wrap-doncaster-01.jpg`, alt: "Red reverse vending machine, seen straight on, Doncaster", caption: "Red machine, Doncaster", projectLine: "Straight-on view of the red machine", categories: ["commercial"], town: "Doncaster", href: RVM_PAGE },
  { src: `${RVM}/reverse-vending-machine-wrap-doncaster-02.jpg`, alt: "Red reverse vending machine from the side, the wrap turning the corner, Doncaster", caption: "Red machine, both faces, Doncaster", projectLine: "The wrap continues around both faces", categories: ["commercial"], town: "Doncaster", href: RVM_PAGE },
  { src: `${RVM}/reverse-vending-machine-wrap-doncaster-03.jpg`, alt: "Green reverse vending machine, seen straight on, Doncaster", caption: "Green machine, Doncaster", projectLine: "Straight-on view of the green machine", categories: ["commercial"], town: "Doncaster", href: RVM_PAGE },
  { src: `${RVM}/reverse-vending-machine-wrap-doncaster-04.jpg`, alt: "Green reverse vending machine from the side, Doncaster", caption: "Green machine, from the side, Doncaster", projectLine: "The green machine from the side", categories: ["commercial"], town: "Doncaster", href: RVM_PAGE },
  { src: `${RVM}/reverse-vending-machine-wrap-doncaster-05.jpg`, alt: "Yellow reverse vending machine wrapped in printed vinyl graphics, Doncaster", caption: "Yellow machine, Doncaster", projectLine: "The vinyl turns cleanly round the corner", categories: ["commercial"], town: "Doncaster", href: RVM_PAGE, featured: true },
  { src: `${RVM}/reverse-vending-machine-wrap-doncaster-06.jpg`, alt: "A closer look at the yellow reverse vending machine, Doncaster", caption: "Yellow machine, closer, Doncaster", projectLine: "A tighter view of the yellow machine", categories: ["commercial"], town: "Doncaster", href: RVM_PAGE },
  { src: `${RVM}/reverse-vending-machine-wrap-doncaster-07.jpg`, alt: "Yellow reverse vending machine, straight on, Doncaster", caption: "Yellow machine, straight on, Doncaster", projectLine: "Front view of the yellow machine", categories: ["commercial"], town: "Doncaster", href: RVM_PAGE },
  { src: `${RVM}/reverse-vending-machine-wrap-doncaster-08.jpg`, alt: "Yellow reverse vending machine, graphics on one face and the screen on the other, Doncaster", caption: "Yellow machine, both faces, Doncaster", projectLine: "Graphics on one face, the screen on the other", categories: ["commercial"], town: "Doncaster", href: RVM_PAGE },
  { src: `${RVM}/reverse-vending-machine-wrap-doncaster-09.jpg`, alt: "Green reverse vending machine, with a yellow machine behind, Doncaster", caption: "Green machine, yellow behind, Doncaster", projectLine: "Green in front, yellow behind", categories: ["commercial"], town: "Doncaster", href: RVM_PAGE },
  { src: `${RVM}/reverse-vending-machine-wrap-doncaster-10.jpg`, alt: "Green reverse vending machine standing in a warehouse aisle, Doncaster", caption: "Green machine in the aisle, Doncaster", projectLine: "The green machine in the aisle", categories: ["commercial"], town: "Doncaster", href: RVM_PAGE },
  { src: `${RVM}/reverse-vending-machine-wrap-doncaster-11.jpg`, alt: "Four reverse vending machines in a row, Doncaster", caption: "Four machines together, Doncaster", projectLine: "All four machines together", categories: ["commercial"], town: "Doncaster", href: RVM_PAGE },
  { src: `${RVM}/reverse-vending-machine-wrap-doncaster-12.jpg`, alt: "A closer view of the four wrapped machines, Doncaster", caption: "The lineup, closer, Doncaster", projectLine: "Closer to the lineup", categories: ["commercial"], town: "Doncaster", href: RVM_PAGE },

  // Stone-effect dining table + oak-effect worktops — Waverley
  { src: `${WAVERLEY}/open-plan-kitchen-dining-wrap-waverley-after-01.jpg`, alt: "Open-plan kitchen and dining area with a stone-effect wrapped table and oak-effect worktops, Sheffield", caption: "Open-plan kitchen and dining, Sheffield", projectLine: "Dining table and kitchen worktops wrapped in one visit", categories: ["kitchens", "furniture"], town: "Sheffield", featured: true },
  { src: `${WAVERLEY}/stone-effect-dining-table-wrap-waverley-after-01.jpg`, alt: "Dining table wrapped in light grey stone-effect vinyl with grey upholstered chairs, Sheffield", caption: "Stone-effect dining table wrap, Sheffield", projectLine: "Table top and edges wrapped in a light grey stone effect", categories: ["furniture"], town: "Sheffield", featured: true },
  { src: `${WAVERLEY}/stone-effect-dining-table-wrap-waverley-after-02.jpg`, alt: "Close-up of stone-effect vinyl on a wrapped dining table top, Sheffield", caption: "Stone finish detail, Sheffield", projectLine: "Clean, seamless finish across the table top", categories: ["furniture"], town: "Sheffield" },
  { src: `${WAVERLEY}/stone-effect-dining-table-wrap-waverley-after-03.jpg`, alt: "Stone-effect wrapped dining table with chairs, end view, Sheffield", caption: "Dining table end view, Sheffield", projectLine: "A fresh finish without buying a new table", categories: ["furniture"], town: "Sheffield" },
  { src: `${WAVERLEY}/stone-effect-dining-table-wrap-waverley-after-04.jpg`, alt: "Stone-effect wrapped dining table beside bi-fold doors, Sheffield", caption: "Dining table by the bi-folds, Sheffield", projectLine: "Stone-effect wrap on a dining table", categories: ["furniture"], town: "Sheffield" },
  { src: `${WAVERLEY}/open-plan-kitchen-dining-wrap-waverley-after-02.jpg`, alt: "Wrapped dining table in front of cream kitchen units, Sheffield", caption: "Table and kitchen units, Sheffield", projectLine: "Table and worktops finished to match the kitchen", categories: ["kitchens", "furniture"], town: "Sheffield" },
  { src: `${WAVERLEY}/open-plan-kitchen-dining-wrap-waverley-after-03.jpg`, alt: "Tall cream kitchen units with built-in ovens beside a stone-effect wrapped table, Sheffield", caption: "Tall units and table, Sheffield", projectLine: "Open-plan kitchen and dining wrap", categories: ["kitchens", "furniture"], town: "Sheffield" },
  { src: `${WAVERLEY}/oak-effect-kitchen-worktop-wrap-waverley-after-01.jpg`, alt: "Light oak-effect wrapped kitchen worktop with gas hob and cream units, Sheffield", caption: "Light oak worktop wrap, Sheffield", projectLine: "Worktops wrapped in a light oak woodgrain", categories: ["kitchens"], town: "Sheffield" },
  { src: `${WAVERLEY}/oak-effect-kitchen-worktop-wrap-waverley-after-02.jpg`, alt: "Oak-effect vinyl worktop beside a gas hob, Sheffield", caption: "Oak worktop by the hob, Sheffield", projectLine: "Neat finish around the hob", categories: ["kitchens"], town: "Sheffield" },
  { src: `${WAVERLEY}/oak-effect-kitchen-worktop-wrap-waverley-after-03.jpg`, alt: "Close-up of oak-effect wrapped worktop and gas hob, Sheffield", caption: "Worktop and hob detail, Sheffield", projectLine: "Close-up of the oak-effect finish", categories: ["kitchens"], town: "Sheffield" },
  { src: `${WAVERLEY}/oak-effect-kitchen-worktop-wrap-waverley-after-04.jpg`, alt: "Oak-effect wrapped worktop on a kitchen run beside the hob, Sheffield", caption: "Worktop run, Sheffield", projectLine: "Oak-effect worktop wrap", categories: ["kitchens"], town: "Sheffield" },
  { src: `${WAVERLEY}/oak-effect-kitchen-worktop-wrap-waverley-after-05.jpg`, alt: "Oak-effect wrapped kitchen worktop with black gas hob, Sheffield", caption: "Oak worktop and gas hob, Sheffield", projectLine: "Wood-effect worktop wrap", categories: ["kitchens"], town: "Sheffield" },
  { src: `${WAVERLEY}/oak-effect-kitchen-worktop-wrap-waverley-after-06.jpg`, alt: "Tall cream kitchen units and oak-effect worktop, Sheffield", caption: "Kitchen units and worktop, Sheffield", projectLine: "Oak-effect worktop against cream units", categories: ["kitchens"], town: "Sheffield" },
  { src: `${WAVERLEY}/stone-effect-dining-table-wrap-waverley-in-progress-04.jpg`, alt: "Installer wrapping a dining table in stone-effect vinyl, Sheffield", caption: "During — installer at work, Sheffield", projectLine: "Stone-effect vinyl going onto the table", categories: ["furniture"], town: "Sheffield" },
  { src: `${WAVERLEY}/stone-effect-dining-table-wrap-waverley-in-progress-01.jpg`, alt: "Roll of stone-effect vinyl on a dining table during wrapping, Sheffield", caption: "During — vinyl on the table, Sheffield", projectLine: "Stone-effect vinyl being laid on the table top", categories: ["furniture"], town: "Sheffield" },
  { src: `${WAVERLEY}/stone-effect-dining-table-wrap-waverley-in-progress-02.jpg`, alt: "Dining table with a vinyl roll laid along the top during wrapping, Sheffield", caption: "During — table top, Sheffield", projectLine: "Wrapping the table on site", categories: ["furniture"], town: "Sheffield" },
  { src: `${WAVERLEY}/stone-effect-dining-table-wrap-waverley-in-progress-03.jpg`, alt: "Stone-effect vinyl laid over a dining table top during wrapping, Sheffield", caption: "During — vinyl laid over the top, Sheffield", projectLine: "Vinyl laid over the table before the edges are finished", categories: ["furniture"], town: "Sheffield" },
  { src: `${WAVERLEY}/oak-effect-kitchen-worktop-wrap-waverley-in-progress-01.jpg`, alt: "Oak-effect vinyl being heat-formed onto a kitchen worktop, Sheffield", caption: "During — worktop wrap, Sheffield", projectLine: "Heat gun and vinyl on the worktop edge", categories: ["kitchens"], town: "Sheffield" },

  // Frosted film on front door side panels
  { src: `${DOOR_PANELS}/frosted-window-film-front-door-panels-01.jpg`, alt: "Frosted window film on the glass panels either side of a black front door", caption: "Frosted door side panels", projectLine: "Frosted film for privacy — daylight still comes through", categories: ["window-film"], town: "Nottingham", featured: true },
  { src: `${DOOR_PANELS}/frosted-window-film-front-door-panels-02.jpg`, alt: "Frosted film fitted to the tall glass panels beside a black front door", caption: "Frosted film, front door panels", projectLine: "Full-height panels covered edge to edge", categories: ["window-film"], town: "Nottingham" },
  { src: `${DOOR_PANELS}/frosted-window-film-front-door-panels-03.jpg`, alt: "Installer applying frosted window film to a tall glazed panel beside a front door", caption: "During — applying frosted film", projectLine: "Film applied on site, panel by panel", categories: ["window-film"], town: "Nottingham" },
  { src: `${DOOR_PANELS}/frosted-window-film-front-door-panels-04.jpg`, alt: "Close-up of frosted window film being applied to door-side glazing", caption: "During — frosted film detail", projectLine: "Frosted film going on the glass", categories: ["window-film"], town: "Nottingham" },

  // Marble-effect kitchen — Doncaster
  { src: `${DONCASTER_MARBLE}/marble-effect-kitchen-wrap-doncaster-01.jpg`, alt: "Light grey kitchen with marble-effect worktop and splashback under lit wall units, Doncaster", caption: "Marble-effect kitchen wrap, Doncaster", projectLine: "Worktop and splashback wrapped in a white marble effect", categories: ["kitchens"], town: "Doncaster", featured: true },
  { src: `${DONCASTER_MARBLE}/marble-effect-kitchen-wrap-doncaster-02.jpg`, alt: "U-shaped kitchen with marble-effect worktop and splashback, Doncaster", caption: "U-shaped kitchen, Doncaster", projectLine: "Marble-effect worktops all the way round", categories: ["kitchens"], town: "Doncaster" },
  { src: `${DONCASTER_MARBLE}/marble-effect-kitchen-wrap-doncaster-03.jpg`, alt: "Marble-effect worktop around a sink with under-cabinet lighting, Doncaster", caption: "Sink run, Doncaster", projectLine: "Marble-effect wrap around the sink", categories: ["kitchens"], town: "Doncaster" },
  { src: `${DONCASTER_MARBLE}/marble-effect-kitchen-wrap-doncaster-04.jpg`, alt: "Kitchen peninsula with marble-effect worktop and hob, Doncaster", caption: "Peninsula and hob, Doncaster", projectLine: "Marble-effect wrap on the peninsula", categories: ["kitchens"], town: "Doncaster" },
  { src: `${DONCASTER_MARBLE}/marble-effect-kitchen-wrap-doncaster-05.jpg`, alt: "Tall grey kitchen units with a built-in oven beside the marble-effect worktop, Doncaster", caption: "Tall units, Doncaster", projectLine: "Finished kitchen with matching worktops", categories: ["kitchens"], town: "Doncaster" },

  // Post Office counter — Sheffield
  { src: `${POST_OFFICE}/post-office-counter-vinyl-wrap-sheffield-after-01.jpg`, alt: "Post Office counter wrapped in red vinyl with a white Post Office logo, Sheffield", caption: "Post Office counter wrap, Sheffield", projectLine: "Counter front wrapped in red vinyl with the logo", categories: ["commercial"], town: "Sheffield", featured: true, href: POST_OFFICE_PAGE },
  { src: `${POST_OFFICE}/post-office-counter-vinyl-wrap-sheffield-after-02.jpg`, alt: "Side view of a red vinyl wrapped Post Office counter with logo, Sheffield", caption: "Counter side view, Sheffield", projectLine: "Clean corners and edges on the wrapped counter", categories: ["commercial"], town: "Sheffield", href: POST_OFFICE_PAGE },
  { src: `${POST_OFFICE}/post-office-counter-vinyl-wrap-sheffield-after-03.jpg`, alt: "Red Post Office counter with the oval logo beside the oak-effect side panel, Sheffield", caption: "Counter and logo, Sheffield", projectLine: "Red wrap against the oak-effect side panel", categories: ["commercial"], town: "Sheffield", href: POST_OFFICE_PAGE },
  { src: `${POST_OFFICE}/post-office-counter-vinyl-wrap-sheffield-after-04.jpg`, alt: "Finished red Post Office counter with white oval logo, Sheffield", caption: "Finished counter, Sheffield", projectLine: "Retail counter wrap, finished", categories: ["commercial"], town: "Sheffield", href: POST_OFFICE_PAGE },
  { src: `${POST_OFFICE}/post-office-counter-vinyl-wrap-sheffield-before-01.jpg`, alt: "Grey Post Office counter before vinyl wrapping, Sheffield", caption: "Before — grey counter, Sheffield", projectLine: "The original counter before the red wrap", categories: ["commercial"], town: "Sheffield", href: POST_OFFICE_PAGE },
  { src: `${POST_OFFICE}/post-office-counter-vinyl-wrap-sheffield-before-02.jpg`, alt: "Counter top and edge of a Post Office counter before wrapping, Sheffield", caption: "Before — counter top, Sheffield", projectLine: "Worn counter top and edge", categories: ["commercial"], town: "Sheffield", href: POST_OFFICE_PAGE },
  { src: `${POST_OFFICE}/post-office-counter-vinyl-wrap-sheffield-before-03.jpg`, alt: "Front of a grey Post Office counter before wrapping, Sheffield", caption: "Before — counter front, Sheffield", projectLine: "Counter front before the new wrap", categories: ["commercial"], town: "Sheffield", href: POST_OFFICE_PAGE },
  { src: `${POST_OFFICE}/post-office-counter-vinyl-wrap-sheffield-in-progress-01.jpg`, alt: "Roll of red vinyl laid on the Post Office counter during wrapping, Sheffield", caption: "During — red vinyl on the counter, Sheffield", projectLine: "Red vinyl being fitted to the counter", categories: ["commercial"], town: "Sheffield", href: POST_OFFICE_PAGE },
  { src: `${POST_OFFICE}/post-office-counter-vinyl-wrap-sheffield-in-progress-02.jpg`, alt: "Roll of red vinyl ready to be cut for the counter, Sheffield", caption: "During — red vinyl roll, Sheffield", projectLine: "Vinyl cut to size on site", categories: ["commercial"], town: "Sheffield", href: POST_OFFICE_PAGE },
  { src: `${POST_OFFICE}/post-office-counter-vinyl-wrap-sheffield-in-progress-03.jpg`, alt: "Counter wrapped in red vinyl with the screen opening still to finish, Sheffield", caption: "During — red wrap going on, Sheffield", projectLine: "Red wrap on the counter, opening still to trim", categories: ["commercial"], town: "Sheffield", href: POST_OFFICE_PAGE },
  { src: `${POST_OFFICE}/post-office-counter-vinyl-wrap-sheffield-in-progress-04.jpg`, alt: "Post Office counter mostly wrapped in red vinyl, Sheffield", caption: "During — nearly finished, Sheffield", projectLine: "Counter wrap almost complete", categories: ["commercial"], town: "Sheffield", href: POST_OFFICE_PAGE },

  // White marble-effect worktop — Sheffield
  { src: `${SHEFFIELD_WHITE}/white-marble-worktop-wrap-sheffield-01.jpg`, alt: "White marble-effect wrapped worktop around a hob in a Sheffield kitchen", caption: "White marble worktop wrap, Sheffield", projectLine: "Worktop wrapped in a white marble effect", categories: ["kitchens"], town: "Sheffield", featured: true },
  { src: `${SHEFFIELD_WHITE}/white-marble-worktop-wrap-sheffield-02.jpg`, alt: "Corner of a white marble-effect wrapped worktop with grey base units, Sheffield", caption: "Worktop corner, Sheffield", projectLine: "Clean corner and edge finish", categories: ["kitchens"], town: "Sheffield" },
  { src: `${SHEFFIELD_WHITE}/white-marble-worktop-wrap-sheffield-03.jpg`, alt: "L-shaped kitchen with white marble-effect wrapped worktop and yellow roller blind, Sheffield", caption: "L-shaped worktop run, Sheffield", projectLine: "White marble-effect wrap across the full run", categories: ["kitchens"], town: "Sheffield" },
  { src: `${SHEFFIELD_WHITE}/white-marble-worktop-wrap-sheffield-04.jpg`, alt: "Grey kitchen units with a white wrapped worktop under a window, Sheffield", caption: "Worktop by the window, Sheffield", projectLine: "Worktop wrap, no new worktops needed", categories: ["kitchens"], town: "Sheffield" },

  // Oak-effect worktops — York
  { src: `${YORK_OAK}/oak-effect-worktop-wrap-york-after-01.jpg`, alt: "Kitchen with peninsula worktop wrapped in oak-effect vinyl, York", caption: "Oak-effect worktop wrap, York", projectLine: "Pale worktops wrapped in a natural oak effect", categories: ["kitchens"], town: "York", featured: true },
  { src: `${YORK_OAK}/oak-effect-worktop-wrap-york-after-02.jpg`, alt: "Oak-effect wrapped breakfast bar and worktop beside a range cooker, York", caption: "Breakfast bar, York", projectLine: "Oak-effect wrap on the breakfast bar", categories: ["kitchens"], town: "York" },
  { src: `${YORK_OAK}/oak-effect-worktop-wrap-york-after-03.jpg`, alt: "Oak-effect wrapped worktop corner next to the range cooker, York", caption: "Worktop corner, York", projectLine: "Worktop wrapped right up to the cooker", categories: ["kitchens"], town: "York" },
  { src: `${YORK_OAK}/oak-effect-worktop-wrap-york-after-04.jpg`, alt: "Oak-effect wrapped worktop edge and breakfast bar, York", caption: "Oak worktop edge, York", projectLine: "Edges wrapped for a clean finish", categories: ["kitchens"], town: "York" },
  { src: `${YORK_OAK}/oak-effect-worktop-wrap-york-after-05.jpg`, alt: "Close-up of an oak-effect wrapped worktop mitred corner, York", caption: "Mitred corner detail, York", projectLine: "Woodgrain lined up through the corner", categories: ["kitchens"], town: "York" },
  { src: `${YORK_OAK}/oak-effect-worktop-wrap-york-after-06.jpg`, alt: "Oak woodgrain vinyl on a kitchen worktop, close-up, York", caption: "Woodgrain detail, York", projectLine: "Close-up of the oak woodgrain finish", categories: ["kitchens"], town: "York" },
  { src: `${YORK_OAK}/oak-effect-worktop-wrap-york-before-01.jpg`, alt: "Kitchen in York before worktop wrapping, pale worktops and breakfast bar", caption: "Before — pale worktops, York", projectLine: "The original pale worktops", categories: ["kitchens"], town: "York" },
  { src: `${YORK_OAK}/oak-effect-worktop-wrap-york-before-02.jpg`, alt: "Pale worktop surface before wrapping, York kitchen", caption: "Before — worktop surface, York", projectLine: "Original worktop before the oak wrap", categories: ["kitchens"], town: "York" },
  { src: `${YORK_OAK}/oak-effect-worktop-wrap-york-in-progress-01.jpg`, alt: "Breakfast bar part-wrapped in oak-effect vinyl, York", caption: "During — oak going on, York", projectLine: "Oak-effect vinyl going over the old worktop", categories: ["kitchens"], town: "York" },
  { src: `${YORK_OAK}/oak-effect-worktop-wrap-york-in-progress-02.jpg`, alt: "Oak-effect vinyl on a breakfast bar, York kitchen", caption: "During — breakfast bar, York", projectLine: "Breakfast bar wrap taking shape", categories: ["kitchens"], town: "York" },

  // Forest green kitchen island — Leeds
  { src: `${LEEDS_GREEN}/forest-green-kitchen-island-wrap-leeds-after-01.jpg`, alt: "Forest green kitchen island with a white worktop and hob, matching green tall units behind, Leeds", caption: "Forest green kitchen island wrap, Leeds", projectLine: "Island and units wrapped in forest green with a white stone-effect top", categories: ["kitchens"], town: "Leeds", featured: true },
  { src: `${LEEDS_GREEN}/forest-green-kitchen-island-wrap-leeds-after-02.jpg`, alt: "Forest green wrapped kitchen island with a white worktop, Leeds", caption: "Island and worktop, Leeds", projectLine: "A completely new look from the existing kitchen", categories: ["kitchens"], town: "Leeds" },
  { src: `${LEEDS_GREEN}/forest-green-kitchen-island-wrap-leeds-after-03.jpg`, alt: "Stainless steel sink set in a white wrapped worktop, Leeds", caption: "Sink cut-out, Leeds", projectLine: "Neat finish around the sink", categories: ["kitchens"], town: "Leeds" },
  { src: `${LEEDS_GREEN}/forest-green-kitchen-island-wrap-leeds-after-04.jpg`, alt: "Close-up of a white wrapped worktop around a double sink, Leeds", caption: "Sink detail, Leeds", projectLine: "Wrapped worktop right up to the sink edge", categories: ["kitchens"], town: "Leeds" },
  { src: `${LEEDS_GREEN}/forest-green-kitchen-island-wrap-leeds-after-05.jpg`, alt: "White wrapped worktop surface with the kitchen window behind, Leeds", caption: "Worktop surface, Leeds", projectLine: "Smooth, even finish across the worktop", categories: ["kitchens"], town: "Leeds" },
  { src: `${LEEDS_GREEN}/forest-green-kitchen-island-wrap-leeds-before-01.jpg`, alt: "Dark grey kitchen with grey worktop and sink before wrapping, Leeds", caption: "Before — dark grey kitchen, Leeds", projectLine: "The kitchen before the forest green wrap", categories: ["kitchens"], town: "Leeds" },
  { src: `${LEEDS_GREEN}/forest-green-kitchen-island-wrap-leeds-before-02.jpg`, alt: "Dark grey kitchen island with black hob before wrapping, Leeds", caption: "Before — island, Leeds", projectLine: "Original dark grey island", categories: ["kitchens"], town: "Leeds" },
  { src: `${LEEDS_GREEN}/forest-green-kitchen-island-wrap-leeds-before-03.jpg`, alt: "Kitchen island and bar stools before wrapping, Leeds", caption: "Before — island and stools, Leeds", projectLine: "Island and breakfast seating before wrapping", categories: ["kitchens"], town: "Leeds" },
  { src: `${LEEDS_GREEN}/forest-green-kitchen-island-wrap-leeds-before-04.jpg`, alt: "Dark kitchen island seen from the end before wrapping, Leeds", caption: "Before — island end, Leeds", projectLine: "Original island before the wrap", categories: ["kitchens"], town: "Leeds" },
  { src: `${LEEDS_GREEN}/forest-green-kitchen-island-wrap-leeds-before-05.jpg`, alt: "Dark grey island and tall units before wrapping, Leeds", caption: "Before — island and tall units, Leeds", projectLine: "Dark grey units before wrapping", categories: ["kitchens"], town: "Leeds" },
  { src: `${LEEDS_GREEN}/forest-green-kitchen-island-wrap-leeds-before-06.jpg`, alt: "Grey worktop and stainless sink before wrapping, Leeds", caption: "Before — grey worktop, Leeds", projectLine: "Original grey worktop around the sink", categories: ["kitchens"], town: "Leeds" },
  { src: `${LEEDS_GREEN}/forest-green-kitchen-island-wrap-leeds-before-07.jpg`, alt: "Close-up of a stainless sink and grey worktop before wrapping, Leeds", caption: "Before — sink close-up, Leeds", projectLine: "Original worktop before the new finish", categories: ["kitchens"], town: "Leeds" },
  { src: `${LEEDS_GREEN}/forest-green-kitchen-island-wrap-leeds-in-progress-01.jpg`, alt: "Installer wrapping a kitchen island worktop in Leeds", caption: "During — island wrap, Leeds", projectLine: "New finish going onto the island", categories: ["kitchens"], town: "Leeds" },
  { src: `${LEEDS_GREEN}/forest-green-kitchen-island-wrap-leeds-in-progress-02.jpg`, alt: "Installer smoothing vinyl onto a kitchen island, Leeds", caption: "During — smoothing the vinyl, Leeds", projectLine: "Vinyl worked into the island edges", categories: ["kitchens"], town: "Leeds" },
  { src: `${LEEDS_GREEN}/forest-green-kitchen-island-wrap-leeds-in-progress-03.jpg`, alt: "Kitchen island worktop covered while the wrap is finished, Leeds", caption: "During — worktop wrap, Leeds", projectLine: "Island worktop wrap in progress", categories: ["kitchens"], town: "Leeds" },

  // Navy kitchen — Manchester
  { src: `${MANCHESTER_NAVY}/navy-kitchen-wrap-manchester-01.jpg`, alt: "Navy blue wrapped kitchen units with an oak-effect worktop and steel bar handles, Manchester", caption: "Navy kitchen wrap, Manchester", projectLine: "Doors and drawer fronts wrapped in matt navy", categories: ["kitchens"], town: "Manchester", featured: true },
  { src: `${MANCHESTER_NAVY}/navy-kitchen-wrap-manchester-02.jpg`, alt: "Navy kitchen with oak-effect worktop, sink and extractor, Manchester", caption: "Sink run, Manchester", projectLine: "Navy units with an oak-effect worktop", categories: ["kitchens"], town: "Manchester" },
  { src: `${MANCHESTER_NAVY}/navy-kitchen-wrap-manchester-03.jpg`, alt: "Close-up of navy wrapped drawer fronts and long steel handles beside an oven, Manchester", caption: "Drawer fronts, Manchester", projectLine: "Crisp edges around the handles", categories: ["kitchens"], town: "Manchester" },
  { src: `${MANCHESTER_NAVY}/navy-kitchen-wrap-manchester-04.jpg`, alt: "Navy wrapped wall unit above a cooker hood, Manchester", caption: "Wall unit, Manchester", projectLine: "Wall units wrapped in the same navy", categories: ["kitchens"], town: "Manchester" },
  { src: `${MANCHESTER_NAVY}/navy-kitchen-wrap-manchester-05.jpg`, alt: "Navy wrapped wall units above the worktop and sink, Manchester", caption: "Wall units and worktop, Manchester", projectLine: "Navy wall units with an oak-effect worktop", categories: ["kitchens"], town: "Manchester" },
  { src: `${MANCHESTER_NAVY}/navy-kitchen-wrap-manchester-06.jpg`, alt: "End panel and door of a navy wrapped base unit, Manchester", caption: "End panel detail, Manchester", projectLine: "End panels wrapped as well as the doors", categories: ["kitchens"], town: "Manchester" },
  { src: `${MANCHESTER_NAVY}/navy-kitchen-wrap-manchester-07.jpg`, alt: "Navy wrapped base unit door with a long handle beside the washing machine, Manchester", caption: "Door and handle detail, Manchester", projectLine: "Smooth matt navy finish", categories: ["kitchens"], town: "Manchester" },
  { src: `${MANCHESTER_NAVY}/navy-kitchen-wrap-manchester-08.jpg`, alt: "Navy wrapped units beside a grey sink, Manchester", caption: "Sink and base units, Manchester", projectLine: "Navy base units and oak-effect worktop", categories: ["kitchens"], town: "Manchester" },
  { src: `${MANCHESTER_NAVY}/navy-kitchen-wrap-manchester-09.jpg`, alt: "Navy wrapped base units with an oak-effect worktop, Manchester", caption: "Base units, Manchester", projectLine: "Full kitchen wrap in navy", categories: ["kitchens"], town: "Manchester" },

  // Marble-effect worktop, splashback and grey doors — Sheffield
  { src: `${SHEFFIELD_MARBLE}/marble-worktop-splashback-wrap-sheffield-after-01.jpg`, alt: "Marble-effect wrapped splashback and worktop behind a black hob, Sheffield", caption: "Marble-effect splashback and worktop, Sheffield", projectLine: "Splashback and worktop wrapped in a marble effect", categories: ["kitchens"], town: "Sheffield", featured: true },
  { src: `${SHEFFIELD_MARBLE}/marble-worktop-splashback-wrap-sheffield-after-02.jpg`, alt: "Grey shaker kitchen with marble-effect worktop and splashback and under-cabinet lighting, Sheffield", caption: "Worktop and lighting, Sheffield", projectLine: "Soft grey doors with a marble-effect worktop", categories: ["kitchens"], town: "Sheffield", featured: true },
  { src: `${SHEFFIELD_MARBLE}/marble-worktop-splashback-wrap-sheffield-after-03.jpg`, alt: "Marble-effect wrapped worktop corner by the hob, Sheffield", caption: "Hob corner, Sheffield", projectLine: "Marble-effect wrap round the corner", categories: ["kitchens"], town: "Sheffield" },
  { src: `${SHEFFIELD_MARBLE}/marble-worktop-splashback-wrap-sheffield-after-04.jpg`, alt: "White sink set in a marble-effect wrapped worktop, Sheffield", caption: "Sink detail, Sheffield", projectLine: "Clean wrap right up to the sink", categories: ["kitchens"], town: "Sheffield" },
  { src: `${SHEFFIELD_MARBLE}/marble-worktop-splashback-wrap-sheffield-after-05.jpg`, alt: "Marble-effect wrapped worktop beside a white ceramic sink, Sheffield", caption: "Sink run, Sheffield", projectLine: "Worktop and splashback wrapped over the old finish", categories: ["kitchens"], town: "Sheffield" },
  { src: `${SHEFFIELD_MARBLE}/marble-worktop-splashback-wrap-sheffield-before-01.jpg`, alt: "Kitchen with wood-effect worktop and white metro tile splashback before wrapping, Sheffield", caption: "Before — wood-effect worktop, Sheffield", projectLine: "Original worktop and tiled splashback", categories: ["kitchens"], town: "Sheffield" },
  { src: `${SHEFFIELD_MARBLE}/marble-worktop-splashback-wrap-sheffield-before-02.jpg`, alt: "Cream shaker kitchen with dust sheets laid before wrapping, Sheffield", caption: "Before — cream shaker kitchen, Sheffield", projectLine: "Cream doors before the wrap", categories: ["kitchens"], town: "Sheffield" },
  { src: `${SHEFFIELD_MARBLE}/marble-worktop-splashback-wrap-sheffield-before-03.jpg`, alt: "Kitchen sink side before wrapping, with washing machine and window, Sheffield", caption: "Before — sink side, Sheffield", projectLine: "Sink run before the worktop wrap", categories: ["kitchens"], town: "Sheffield" },
  { src: `${SHEFFIELD_MARBLE}/marble-worktop-splashback-wrap-sheffield-in-progress-01.jpg`, alt: "Kitchen door on a workbench during wrapping, Sheffield", caption: "During — door on the bench, Sheffield", projectLine: "Doors wrapped off the unit for a clean finish", categories: ["kitchens"], town: "Sheffield" },
  { src: `${SHEFFIELD_MARBLE}/marble-worktop-splashback-wrap-sheffield-in-progress-02.jpg`, alt: "Close-up of grey shaker kitchen doors and handles during wrapping, Sheffield", caption: "During — door detail, Sheffield", projectLine: "Wrapped shaker doors and refitted handles", categories: ["kitchens"], town: "Sheffield" },
  { src: `${SHEFFIELD_MARBLE}/marble-worktop-splashback-wrap-sheffield-in-progress-03.jpg`, alt: "Grey shaker kitchen drawer fronts with long handles during wrapping, Sheffield", caption: "During — drawer fronts, Sheffield", projectLine: "Drawer fronts wrapped to match the doors", categories: ["kitchens"], town: "Sheffield" },
  { src: `${SHEFFIELD_MARBLE}/marble-worktop-splashback-wrap-sheffield-in-progress-04.jpg`, alt: "Installer wrapping the worktop around the sink, Sheffield", caption: "During — worktop wrap, Sheffield", projectLine: "Worktop wrapped around the sink", categories: ["kitchens"], town: "Sheffield" },
  { src: `${SHEFFIELD_MARBLE}/marble-worktop-splashback-wrap-sheffield-in-progress-05.jpg`, alt: "Sink masked with tape while the marble-effect worktop is wrapped, Sheffield", caption: "During — masked sink, Sheffield", projectLine: "Sink taped off for a neat cut-out", categories: ["kitchens"], town: "Sheffield" },
  { src: `${SHEFFIELD_MARBLE}/marble-worktop-splashback-wrap-sheffield-in-progress-06.jpg`, alt: "Marble-effect worktop being fitted around a masked sink, Sheffield", caption: "During — sink cut-out, Sheffield", projectLine: "Trimming the wrap around the sink", categories: ["kitchens"], town: "Sheffield" },
];

const recentProjects: PortfolioPhoto[] = [
  // Cut-vinyl window lettering on gym glass, Liverpool
  { src: `${GYM_WINDOW_GRAPHICS_LIVERPOOL}/window-graphics-gym-liverpool-01.jpg`, alt: "Large cut-vinyl letters on a gym window, looking out over trees and a white building", caption: "Window lettering on the gym glass", projectLine: "Large cut-vinyl letters on the full-height glass", categories: ["window-film", "commercial"], town: "Liverpool" },
  { src: `${GYM_WINDOW_GRAPHICS_LIVERPOOL}/window-graphics-gym-liverpool-02.jpg`, alt: "Tall typographic window graphics across floor-to-ceiling gym glass, Liverpool", caption: "Window graphics, Liverpool", projectLine: "Cut vinyl lettering across the full-height windows", categories: ["window-film", "commercial"], town: "Liverpool" },
  { src: `${GYM_WINDOW_GRAPHICS_LIVERPOOL}/window-graphics-gym-liverpool-03.jpg`, alt: "Gym equipment in front of floor-to-ceiling windows with large vinyl lettering", caption: "Gym floor and window graphics", projectLine: "The lettering sits on the glass behind the training floor", categories: ["window-film", "commercial"], town: "Liverpool" },

  ...novemberProjects,

  // Frosted film on glass balustrade panels — commercial lodge decking
  { src: `${FROSTED}/frosted-film-glass-balustrade-decking-sheffield-01.jpg`, alt: "Frosted window film on glass balustrade panels around timber lodge decking, Sheffield", caption: "Frosted glass balustrade film, Sheffield", projectLine: "Commercial job — frosted privacy film on every glass decking panel", categories: ["commercial", "window-film"], town: "Sheffield", featured: true },
  { src: `${FROSTED}/frosted-film-glass-balustrade-decking-sheffield-02.jpg`, alt: "Corner view of frosted film on glass decking panels, commercial lodge, Sheffield", caption: "Frosted decking panels, Sheffield", projectLine: "Even, bubble-free frosted finish across the full run", categories: ["commercial", "window-film"], town: "Sheffield" },
  { src: `${FROSTED}/frosted-film-glass-balustrade-decking-sheffield-03.jpg`, alt: "Frosted glass balustrade film seen from the decking, Sheffield", caption: "Deck-side view, Sheffield", projectLine: "Privacy for guests while still letting the light through", categories: ["commercial", "window-film"], town: "Sheffield", featured: true },
  { src: `${FROSTED}/frosted-film-glass-balustrade-decking-sheffield-04.jpg`, alt: "Frosted privacy film on glass panels between timber posts, Sheffield", caption: "Frosted panels and posts, Sheffield", projectLine: "Film cut neatly to every panel edge and fixing", categories: ["commercial", "window-film"], town: "Sheffield" },
  { src: `${FROSTED}/frosted-film-glass-balustrade-decking-sheffield-05.jpg`, alt: "Frosted film glass decking panels on a lodge, side view, Sheffield", caption: "Side elevation, Sheffield", projectLine: "Frosted film on outdoor glass balustrades", categories: ["commercial", "window-film"], town: "Sheffield" },
  { src: `${FROSTED}/frosted-film-glass-balustrade-decking-sheffield-06.jpg`, alt: "Close-up of frosted film on a glass balustrade panel, Sheffield", caption: "Panel close-up, Sheffield", projectLine: "Clean edges around the glass clamps", categories: ["commercial", "window-film"], town: "Sheffield" },
  { src: `${FROSTED}/frosted-film-glass-balustrade-decking-sheffield-07.jpg`, alt: "Frosted glass decking screen with privacy film, Sheffield", caption: "Frosted privacy screen, Sheffield", projectLine: "Frosted film installed on site in one visit", categories: ["commercial", "window-film"], town: "Sheffield" },
  { src: `${FROSTED}/frosted-film-glass-balustrade-decking-sheffield-08.jpg`, alt: "Long run of frosted glass balustrade panels on lodge decking, Sheffield", caption: "Full decking run, Sheffield", projectLine: "Commercial frosted film installation", categories: ["commercial", "window-film"], town: "Sheffield" },

  // Dining table, side table and TV unit — all wrapped in the same 3M finish
  { src: `${FURNITURE}/3m-wood-effect-wrapped-dining-table-rotherham-01.jpg`, alt: "Dining table wrapped in 3M wood-effect vinyl, matching TV unit behind, Rotherham", caption: "3M wrapped dining table, Rotherham", projectLine: "Dining table, side tables and TV unit wrapped in the same 3M finish so they all match", categories: ["furniture"], town: "Rotherham", featured: true },
  { src: `${FURNITURE}/3m-wood-effect-wrapped-dining-table-rotherham-02.jpg`, alt: "Pedestal dining table wrapped in 3M wood-effect vinyl, Rotherham", caption: "Pedestal dining table, Rotherham", projectLine: "Top, edges and pedestal base all wrapped", categories: ["furniture"], town: "Rotherham" },
  { src: `${FURNITURE}/3m-wood-effect-wrapped-dining-table-rotherham-03.jpg`, alt: "3M wood-effect vinyl wrapped dining table top, Rotherham living room", caption: "Dining table top, Rotherham", projectLine: "Seamless woodgrain across the full table top", categories: ["furniture"], town: "Rotherham" },
  { src: `${FURNITURE}/3m-wood-effect-wrapped-dining-table-rotherham-04.jpg`, alt: "Close-up of 3M woodgrain vinyl on a wrapped dining table edge, Rotherham", caption: "Woodgrain detail, Rotherham", projectLine: "Grain runs cleanly over the edge", categories: ["furniture"], town: "Rotherham" },
  { src: `${FURNITURE}/3m-wood-effect-wrapped-tv-unit-rotherham-01.jpg`, alt: "TV unit wrapped in 3M wood-effect vinyl to match the dining table, Rotherham", caption: "3M wrapped TV unit, Rotherham", projectLine: "Long media unit wrapped to match the dining set", categories: ["furniture"], town: "Rotherham", featured: true },
  { src: `${FURNITURE}/3m-wood-effect-wrapped-tv-unit-rotherham-02.jpg`, alt: "Wrapped TV unit with open shelf in 3M wood-effect vinyl, Rotherham", caption: "TV unit side view, Rotherham", projectLine: "Shelves, sides and drawer fronts wrapped", categories: ["furniture"], town: "Rotherham" },
  { src: `${FURNITURE}/3m-wood-effect-wrapped-tv-unit-rotherham-03.jpg`, alt: "3M vinyl wrapped TV cabinet under a wall-mounted TV, Rotherham", caption: "TV cabinet, Rotherham", projectLine: "Matching woodgrain finish across the room", categories: ["furniture"], town: "Rotherham" },
  { src: `${FURNITURE}/3m-wood-effect-wrapped-side-table-rotherham-01.jpg`, alt: "Side table wrapped in 3M wood-effect vinyl next to a leather sofa, Rotherham", caption: "3M wrapped side table, Rotherham", projectLine: "Side tables wrapped in the same 3M finish", categories: ["furniture"], town: "Rotherham" },

  // Wardrobes and bedroom furniture
  { src: `${WARDROBES}/walnut-fitted-wardrobe-wrap-barnsley-01.jpg`, alt: "Walnut-effect vinyl wrapped fitted wardrobe and dressing table, Barnsley bedroom", caption: "Walnut wardrobe wrap, Barnsley", projectLine: "Wardrobe, desk and drawers wrapped in matching walnut", categories: ["bedrooms"], town: "Barnsley", featured: true },
  { src: `${WARDROBES}/walnut-fitted-wardrobe-wrap-barnsley-02.jpg`, alt: "Walnut wrapped dressing table with drawers beside fitted wardrobe, Barnsley", caption: "Walnut desk and drawers, Barnsley", projectLine: "Matching walnut finish across the bedroom furniture", categories: ["bedrooms"], town: "Barnsley" },
  { src: `${WARDROBES}/walnut-fitted-wardrobe-wrap-barnsley-03.jpg`, alt: "Triple-door wardrobe wrapped in walnut-effect vinyl, Barnsley", caption: "Triple wardrobe, Barnsley", projectLine: "Doors, frame and cornice wrapped", categories: ["bedrooms"], town: "Barnsley" },
  { src: `${WARDROBES}/walnut-fitted-wardrobe-wrap-barnsley-04.jpg`, alt: "Walnut vinyl wrapped wardrobe with bedside drawers, Barnsley", caption: "Wardrobe and drawers, Barnsley", projectLine: "Walnut-effect bedroom furniture wrap", categories: ["bedrooms"], town: "Barnsley" },
  { src: `${WARDROBES}/walnut-fitted-wardrobe-wrap-barnsley-05.jpg`, alt: "Close-up of walnut woodgrain wardrobe wrap with chrome handles, Barnsley", caption: "Handle detail, Barnsley", projectLine: "Woodgrain close-up around refitted handles", categories: ["bedrooms"], town: "Barnsley" },
  { src: `${WARDROBES}/walnut-fitted-wardrobe-wrap-barnsley-06.jpg`, alt: "Walnut-effect wrapped chest of drawers, Barnsley", caption: "Chest of drawers, Barnsley", projectLine: "Matching walnut chest of drawers", categories: ["bedrooms", "furniture"], town: "Barnsley" },
  { src: `${WARDROBES}/cream-fitted-bedroom-furniture-wrap-doncaster-01.jpg`, alt: "Cream wrapped fitted over-bed wardrobes and bedside units, Doncaster", caption: "Cream fitted bedroom, Doncaster", projectLine: "Over-bed storage, wardrobes and bedsides in cream", categories: ["bedrooms"], town: "Doncaster", featured: true },
  { src: `${WARDROBES}/cream-fitted-bedroom-furniture-wrap-doncaster-02.jpg`, alt: "Cream wrapped fitted desk and drawers under a bedroom window, Doncaster", caption: "Fitted desk, Doncaster", projectLine: "Built-in desk and drawers wrapped to match", categories: ["bedrooms"], town: "Doncaster" },
  { src: `${WARDROBES}/cream-fitted-bedroom-furniture-wrap-doncaster-03.jpg`, alt: "Cream fitted bedroom furniture wrap with lit display shelf, Doncaster", caption: "Over-bed units, Doncaster", projectLine: "Fitted bedroom furniture in cream", categories: ["bedrooms"], town: "Doncaster" },
  { src: `${WARDROBES}/oak-loft-wardrobe-wrap-rotherham-01.jpg`, alt: "Oak-effect wrapped loft wardrobe and drawers under a sloping ceiling, Rotherham", caption: "Oak loft wardrobe, Rotherham", projectLine: "Eaves wardrobe and drawers in oak woodgrain", categories: ["bedrooms"], town: "Rotherham" },
  { src: `${WARDROBES}/oak-loft-wardrobe-wrap-rotherham-02.jpg`, alt: "Oak vinyl wrapped loft wardrobe door, Rotherham", caption: "Loft wardrobe door, Rotherham", projectLine: "Oak-effect wrap on a sloped-ceiling wardrobe", categories: ["bedrooms"], town: "Rotherham" },
  { src: `${WARDROBES}/white-loft-wardrobe-wrap-chesterfield-01.jpg`, alt: "White wrapped loft wardrobes and drawers under the eaves, Chesterfield", caption: "White loft wardrobes, Chesterfield", projectLine: "Bright white finish for a loft bedroom", categories: ["bedrooms"], town: "Chesterfield" },
  { src: `${WARDROBES}/white-loft-wardrobe-wrap-chesterfield-02.jpg`, alt: "White vinyl wrapped double wardrobe in a loft bedroom, Chesterfield", caption: "Double wardrobe, Chesterfield", projectLine: "White wardrobe doors with long bar handles", categories: ["bedrooms"], town: "Chesterfield" },
  { src: `${WARDROBES}/white-loft-wardrobe-wrap-chesterfield-03.jpg`, alt: "White wrapped drawer unit and wardrobe beside a bed, Chesterfield", caption: "Drawers and wardrobe, Chesterfield", projectLine: "White loft bedroom furniture wrap", categories: ["bedrooms"], town: "Chesterfield" },
  { src: `${WARDROBES}/white-fitted-wardrobe-wrap-sheffield-01.jpg`, alt: "White floor-to-ceiling fitted wardrobe in a child's bedroom, Sheffield", caption: "White fitted wardrobe, Sheffield", projectLine: "Floor-to-ceiling white wardrobe", categories: ["bedrooms"], town: "Sheffield" },

  // Dressing table
  { src: `${DRESSING}/dressing-table-wrap-doncaster-after-01.jpg`, alt: "Dressing table top wrapped in white stone-effect vinyl with sage drawers, Doncaster", caption: "Dressing table wrap, Doncaster", projectLine: "Oak top re-wrapped in a light stone finish", categories: ["bedrooms", "furniture"], town: "Doncaster", featured: true },
  { src: `${DRESSING}/dressing-table-wrap-doncaster-after-02.jpg`, alt: "Wrapped dressing table with Hollywood mirror, Doncaster", caption: "Dressing table and mirror, Doncaster", projectLine: "Stone-effect top with matching mirror base", categories: ["bedrooms", "furniture"], town: "Doncaster" },
  { src: `${DRESSING}/dressing-table-wrap-doncaster-after-03.jpg`, alt: "Close-up of stone-effect vinyl on a dressing table top, Doncaster", caption: "Stone finish detail, Doncaster", projectLine: "Close-up of the wrapped surface", categories: ["bedrooms", "furniture"], town: "Doncaster" },
  { src: `${DRESSING}/dressing-table-wrap-doncaster-before-01.jpg`, alt: "Dressing table with oak top before vinyl wrapping, Doncaster", caption: "Before — oak top, Doncaster", projectLine: "Original oak-effect dressing table", categories: ["bedrooms", "furniture"], town: "Doncaster" },
  { src: `${DRESSING}/dressing-table-wrap-doncaster-in-progress-01.jpg`, alt: "Vinyl being applied to a dressing table top, Doncaster", caption: "During — applying the wrap, Doncaster", projectLine: "New finish going on over the old oak top", categories: ["bedrooms", "furniture"], town: "Doncaster" },

  // Bath panel
  { src: `${BATH}/oak-effect-bath-panel-wrap-chesterfield-01.jpg`, alt: "Shaker bath panel wrapped in oak-effect vinyl, Chesterfield bathroom", caption: "Oak bath panel wrap, Chesterfield", projectLine: "Shaker-style panel wrapped in light oak woodgrain", categories: ["bathrooms"], town: "Chesterfield", featured: true },
  { src: `${BATH}/oak-effect-bath-panel-wrap-chesterfield-02.jpg`, alt: "Oak-effect wrapped bath panel fitted beside tiled wall, Chesterfield", caption: "Fitted bath panel, Chesterfield", projectLine: "Wrapped panel refitted in the bathroom", categories: ["bathrooms"], town: "Chesterfield" },
  { src: `${BATH}/oak-effect-bath-panel-wrap-chesterfield-03.jpg`, alt: "Shaker bath panel being wrapped in oak-effect vinyl, Chesterfield", caption: "During — panel on the bench, Chesterfield", projectLine: "Panel wrapped off the wall for a clean finish", categories: ["bathrooms"], town: "Chesterfield" },

  // Kitchens
  { src: `${KITCHENS}/grey-stone-worktop-wrap-sheffield-01.jpg`, alt: "Kitchen with grey stone-effect worktop wrap and white units, Sheffield", caption: "Grey stone worktop wrap, Sheffield", projectLine: "Worktops and breakfast bar wrapped in grey stone effect", categories: ["kitchens"], town: "Sheffield", featured: true },
  { src: `${KITCHENS}/grey-stone-worktop-wrap-sheffield-02.jpg`, alt: "Breakfast bar wrapped in grey stone-effect vinyl with rounded end, Sheffield", caption: "Breakfast bar, Sheffield", projectLine: "Rounded end wrapped in one piece", categories: ["kitchens"], town: "Sheffield" },
  { src: `${KITCHENS}/grey-stone-worktop-wrap-sheffield-03.jpg`, alt: "Grey stone-effect wrapped peninsula worktop, Sheffield kitchen", caption: "Peninsula worktop, Sheffield", projectLine: "Grey stone worktop wrap, no replacement needed", categories: ["kitchens"], town: "Sheffield" },
  { src: `${KITCHENS}/white-gloss-kitchen-wrap-doncaster-01.jpg`, alt: "White gloss wrapped tall kitchen units with built-in ovens, Doncaster", caption: "White gloss tall units, Doncaster", projectLine: "Tall oven housing and larder units in white gloss", categories: ["kitchens"], town: "Doncaster" },

  // Residential and gym window film
  { src: `${WINDOWS}/solar-control-film-garden-room-rotherham-01.jpg`, alt: "Garden room glazing fitted with solar control window film, Rotherham", caption: "Garden room solar film, Rotherham", projectLine: "Solar control film to cut heat and glare", categories: ["window-film"], town: "Rotherham", featured: true },
  { src: `${WINDOWS}/solar-control-film-garden-room-rotherham-02.jpg`, alt: "Solar window film on garden room doors and windows, Rotherham", caption: "Garden room glazing, Rotherham", projectLine: "Reflective film for daytime privacy", categories: ["window-film"], town: "Rotherham" },
  { src: `${WINDOWS}/solar-control-film-garden-room-rotherham-03.jpg`, alt: "Corner of a garden room with solar control film on the glass, Rotherham", caption: "Corner glazing, Rotherham", projectLine: "Solar film on every pane", categories: ["window-film"], town: "Rotherham" },
  { src: `${WINDOWS}/frosted-privacy-film-garden-room-rotherham-01.jpg`, alt: "Frosted privacy film on a garden room side panel, Rotherham", caption: "Frosted side panel, Rotherham", projectLine: "Frosted film on the neighbour-facing glass", categories: ["window-film"], town: "Rotherham" },
  { src: `${WINDOWS}/frosted-bathroom-window-film-barnsley-01.jpg`, alt: "Frosted privacy film on a white uPVC bathroom window, Barnsley", caption: "Frosted bathroom window, Barnsley", projectLine: "Frosted film instead of replacing the glass", categories: ["window-film"], town: "Barnsley" },
  { src: `${WINDOWS}/frosted-bathroom-window-film-barnsley-02.jpg`, alt: "Bathroom window with frosted window film, outside view, Barnsley", caption: "Outside view, Barnsley", projectLine: "Privacy without blocking daylight", categories: ["window-film"], town: "Barnsley" },
  { src: `${WINDOWS}/frosted-window-film-barnsley-01.jpg`, alt: "Frosted window film on a four-pane window, inside view, Barnsley", caption: "Frosted window, Barnsley", projectLine: "Soft, even light with full privacy", categories: ["window-film"], town: "Barnsley" },
  { src: `${WINDOWS}/frosted-window-film-barnsley-02.jpg`, alt: "Close-up of frosted window film on uPVC window panes, Barnsley", caption: "Frosted panes close-up, Barnsley", projectLine: "Frosted film cut neatly to each pane", categories: ["window-film"], town: "Barnsley" },
  { src: `${WINDOWS}/solar-window-film-stone-cottage-sheffield-01.jpg`, alt: "Solar window film on a stone cottage window, Sheffield", caption: "Stone cottage window film, Sheffield", projectLine: "Solar film on a street-facing window", categories: ["window-film"], town: "Sheffield" },
  { src: `${WINDOWS}/gym-window-film-doncaster-01.jpg`, alt: "Gym entrance with privacy window film on the glazing, Doncaster", caption: "Gym entrance window film, Doncaster", projectLine: "Privacy film for a gym frontage", categories: ["window-film", "commercial"], town: "Doncaster" },
  { src: `${WINDOWS}/gym-window-film-doncaster-02.jpg`, alt: "Mirror-effect window film on a gym shop front, Doncaster", caption: "Gym shop front film, Doncaster", projectLine: "Mirror effect for privacy during training", categories: ["window-film", "commercial"], town: "Doncaster" },
  { src: `${WINDOWS}/gym-window-film-doncaster-03.jpg`, alt: "Treadmills in front of gym windows fitted with privacy film, Doncaster", caption: "Inside the gym, Doncaster", projectLine: "Members keep their privacy, light still comes in", categories: ["window-film", "commercial"], town: "Doncaster" },
  { src: `${WINDOWS}/gym-window-film-doncaster-04.jpg`, alt: "Gym glass door with tinted window film, Doncaster", caption: "Gym door film, Doncaster", projectLine: "Tinted film on the entrance doors", categories: ["window-film", "commercial"], town: "Doncaster" },

  // Trident Gym, Liverpool — solar control film
  { src: `${TRIDENT}/solar-control-window-film-gym-liverpool-01.jpg`, alt: "Solar control window film on floor-to-ceiling gym windows, Trident Gym Liverpool", caption: "Trident Gym solar film, Liverpool", projectLine: "Solar control film to keep the gym floor cool", categories: ["window-film", "commercial"], town: "Liverpool", featured: true },
  { src: `${TRIDENT}/solar-control-window-film-gym-liverpool-02.jpg`, alt: "Gym training area with solar film on large windows, Trident Gym Liverpool", caption: "Training floor, Liverpool", projectLine: "Less glare and heat across the whole floor", categories: ["window-film", "commercial"], town: "Liverpool" },
  { src: `${TRIDENT}/solar-control-window-film-gym-liverpool-03.jpg`, alt: "Gym equipment beside solar control filmed windows, Trident Gym Liverpool", caption: "Weights area, Liverpool", projectLine: "Clear views out with reduced solar heat", categories: ["window-film", "commercial"], town: "Liverpool" },
  { src: `${TRIDENT}/solar-control-window-film-gym-liverpool-04.jpg`, alt: "Large gym window with solar control film, Trident Gym Liverpool", caption: "Window close-up, Liverpool", projectLine: "Solar film on full-height glazing", categories: ["window-film", "commercial"], town: "Liverpool" },
  { src: `${TRIDENT}/solar-control-window-film-gym-liverpool-05.jpg`, alt: "Corner gym windows fitted with solar film, Trident Gym Liverpool", caption: "Corner glazing, Liverpool", projectLine: "Commercial solar control film installation", categories: ["window-film", "commercial"], town: "Liverpool" },
  { src: `${TRIDENT}/solar-control-window-film-gym-liverpool-06.jpg`, alt: "Solar control film on upper floor gym windows, Trident Gym Liverpool", caption: "Upper floor glazing, Liverpool", projectLine: "Solar film fitted across the upper floor", categories: ["window-film", "commercial"], town: "Liverpool" },
];

// Leicester lift interior — warm wood-effect wrap, Leicester
const LIFT_LEICESTER = "/images/lift-interior-wrap-wood-effect-leicester";
// Rotherham worktop — light marble-effect wrap, Rotherham
const WORKTOP_ROTHERHAM = "/images/worktop-wrap-light-marble-rotherham";

const decemberWeeklyProjects: PortfolioPhoto[] = [
  // Leicester lift interior — warm wood-effect wrap, Leicester
  { src: `${LIFT_LEICESTER}/lift-interior-wrap-wood-effect-leicester-01.jpg`, alt: "Lift interior with wall panels wrapped in a wood effect with brass trims, beside the control panel, Leicester", caption: "Wood-effect lift interior, Leicester", projectLine: "Lift interior panels wrapped in a warm wood-effect vinyl, supplied and fitted by WRPX.", categories: ["commercial"], town: "Leicester" },
  { src: `${LIFT_LEICESTER}/lift-interior-wrap-wood-effect-leicester-02.jpg`, alt: "Wood-effect wrapped lift walls with a mirror panel and brass handrail, Leicester", caption: "Mirror wall and handrail", projectLine: "Wood-effect panels sit between the mirror panels and brass trims.", categories: ["commercial"], town: "Leicester" },
  { src: `${LIFT_LEICESTER}/lift-interior-wrap-wood-effect-leicester-03.jpg`, alt: "Lift control panel set between wood-effect wrapped wall panels", caption: "Control panel wall", projectLine: "The wood-effect finish frames the lift control panel.", categories: ["commercial"], town: "Leicester" },
  { src: `${LIFT_LEICESTER}/lift-interior-wrap-wood-effect-leicester-04.jpg`, alt: "Looking down at wood-effect wrapped lift wall panels with brass corner trims", caption: "Back wall detail", projectLine: "A closer view of the wood-effect panels and brass corner trims.", categories: ["commercial"], town: "Leicester" },
  // Rotherham worktop — light marble-effect wrap, Rotherham
  { src: `${WORKTOP_ROTHERHAM}/worktop-wrap-light-marble-rotherham-01.jpg`, alt: "Cream kitchen with worktops and matching upstands wrapped in a light marble effect, Rotherham", caption: "Light marble-effect worktops, Rotherham", projectLine: "Worktops and upstands wrapped in a light marble-effect vinyl, supplied and fitted by WRPX.", categories: ["kitchens"], town: "Rotherham" },
  { src: `${WORKTOP_ROTHERHAM}/worktop-wrap-light-marble-rotherham-02.jpg`, alt: "Angled view along a light marble-effect wrapped worktop beside an induction hob, with a matching wrapped upstand", caption: "Hob run and upstand", projectLine: "The light marble-effect finish runs across the worktop and up the matching upstand.", categories: ["kitchens"], town: "Rotherham" },
  { src: `${WORKTOP_ROTHERHAM}/worktop-wrap-light-marble-rotherham-03.jpg`, alt: "Stainless steel sink set into a worktop wrapped in a light marble effect, with a matching upstand behind", caption: "Sink run", projectLine: "Film trimmed neatly around the sink and along the upstand.", categories: ["kitchens"], town: "Rotherham" },
  { src: `${WORKTOP_ROTHERHAM}/worktop-wrap-light-marble-rotherham-04.jpg`, alt: "Close view of a worktop corner and upstand wrapped in a light marble-effect vinyl above cream drawers", caption: "Corner detail", projectLine: "A closer look at the soft veining in the light marble-effect finish.", categories: ["kitchens"], town: "Rotherham" },
];

const earlierProjects: PortfolioPhoto[] = [
  // Navy wood-effect + white marble kitchen wrap — Doncaster
  { src: "/images/Kitchen-navy-marble-doncaster/navy-marble-kitchen-wrap-doncaster-after-01.jpeg", alt: "Navy wood-effect kitchen wrap Doncaster — full kitchen with white marble worktop after", caption: "Navy marble kitchen wrap, Doncaster", projectLine: "Navy wood-effect wrap with white marble high-gloss worktop, Doncaster", categories: ["kitchens"], town: "Doncaster" },
  { src: "/images/Kitchen-navy-marble-doncaster/navy-marble-kitchen-wrap-doncaster-after-02.jpeg", alt: "Navy wood-effect kitchen wrap Doncaster — L-shaped kitchen with marble splashback after", caption: "Full kitchen view, Doncaster", projectLine: "Completed navy and marble kitchen wrap, Doncaster", categories: ["kitchens"], town: "Doncaster" },
  { src: "/images/Kitchen-navy-marble-doncaster/navy-marble-kitchen-wrap-doncaster-after-03.jpeg", alt: "Navy kitchen wrap Doncaster — sink run with brass tap and white marble worktop after", caption: "Sink run, Doncaster", projectLine: "Navy cabinets with white marble worktop and splashback, Doncaster", categories: ["kitchens"], town: "Doncaster" },
  { src: "/images/Kitchen-navy-marble-doncaster/navy-marble-kitchen-wrap-doncaster-after-04.jpeg", alt: "Navy wood-effect kitchen wrap Doncaster — worktop and oven area after", caption: "Worktop and oven, Doncaster", projectLine: "White marble worktop wrap with navy wood-effect doors, Doncaster", categories: ["kitchens"], town: "Doncaster" },
  { src: "/images/Kitchen-navy-marble-doncaster/navy-marble-kitchen-wrap-doncaster-after-05.jpeg", alt: "Navy kitchen wrap Doncaster — angled view of marble worktop and navy cabinets after", caption: "Angled kitchen view, Doncaster", projectLine: "Navy wood-effect and marble kitchen transformation, Doncaster", categories: ["kitchens"], town: "Doncaster" },
  { src: "/images/Kitchen-navy-marble-doncaster/navy-marble-kitchen-wrap-doncaster-worktop-detail-01.jpeg", alt: "White marble high-gloss worktop wrap Doncaster — close-up surface detail", caption: "Marble worktop detail, Doncaster", projectLine: "High-gloss white marble-effect vinyl worktop close-up, Doncaster", categories: ["kitchens"], town: "Doncaster" },
  { src: "/images/Kitchen-navy-marble-doncaster/navy-marble-kitchen-wrap-doncaster-splashback-detail-01.jpeg", alt: "White marble splashback and upstand wrap Doncaster — finish detail", caption: "Marble splashback detail, Doncaster", projectLine: "Marble-effect upstand and splashback wrap finish, Doncaster", categories: ["kitchens"], town: "Doncaster" },
  { src: "/images/Kitchen-navy-marble-doncaster/navy-marble-kitchen-wrap-doncaster-before-01.jpeg", alt: "Kitchen wrap Doncaster before — grey gloss kitchen before navy marble transformation", caption: "Before — grey kitchen, Doncaster", projectLine: "Original grey gloss kitchen before navy wood-effect wrap, Doncaster", categories: ["kitchens"], town: "Doncaster" },
  { src: "/images/Kitchen-navy-marble-doncaster/navy-marble-kitchen-wrap-doncaster-before-02.jpeg", alt: "Kitchen wrap Doncaster before — grey base cabinets and dark worktop", caption: "Before — base cabinets, Doncaster", projectLine: "Original kitchen cabinets before vinyl wrap, Doncaster", categories: ["kitchens"], town: "Doncaster" },
  { src: "/images/Kitchen-navy-marble-doncaster/navy-marble-kitchen-wrap-doncaster-before-03.jpeg", alt: "Kitchen wrap Doncaster before — grey drawer fronts and dark marble worktop", caption: "Before — drawer detail, Doncaster", projectLine: "Original grey kitchen before transformation, Doncaster", categories: ["kitchens"], town: "Doncaster" },
  // Built-in wardrobes — Chesterfield
  { src: "/images/Built-in-wardrobes-Chesterfield/built-in-wardrobe-chesterfield-after-01.jpeg", alt: "Built-in wardrobe Chesterfield — white floor-to-ceiling fitted wardrobe after", caption: "Built-in wardrobe, Chesterfield", projectLine: "White fitted wardrobe, floor-to-ceiling, Chesterfield", categories: ["bedrooms"], town: "Chesterfield" },
  { src: "/images/Built-in-wardrobes-Chesterfield/built-in-wardrobe-chesterfield-after-02.jpeg", alt: "Built-in dressing table Chesterfield — white top with teal base after", caption: "Dressing table, Chesterfield", projectLine: "Custom built-in dressing table with drawers, Chesterfield", categories: ["bedrooms"], town: "Chesterfield" },
  { src: "/images/Built-in-wardrobes-Chesterfield/built-in-wardrobe-chesterfield-after-03.jpeg", alt: "Built-in wardrobe Chesterfield — fitted wardrobe with bedside drawers after", caption: "Wardrobe and bedside unit, Chesterfield", projectLine: "Integrated wardrobe and bedside drawers, Chesterfield", categories: ["bedrooms"], town: "Chesterfield" },
  { src: "/images/Built-in-wardrobes-Chesterfield/built-in-wardrobe-chesterfield-after-04.jpeg", alt: "Built-in wardrobe Chesterfield — full bedroom storage wall after", caption: "Bedroom storage wall, Chesterfield", projectLine: "Full wall fitted wardrobe installation, Chesterfield", categories: ["bedrooms"], town: "Chesterfield" },
  { src: "/images/Built-in-wardrobes-Chesterfield/built-in-wardrobe-chesterfield-after-05.jpeg", alt: "Built-in wardrobe Chesterfield — white wardrobe with bedside unit after", caption: "Wardrobe with bedside unit, Chesterfield", projectLine: "Floor-to-ceiling wardrobe with integrated bedside, Chesterfield", categories: ["bedrooms"], town: "Chesterfield" },
  { src: "/images/Built-in-wardrobes-Chesterfield/built-in-wardrobe-chesterfield-after-06.jpeg", alt: "Built-in wardrobe Chesterfield — fitted wardrobe door detail after", caption: "Wardrobe door detail, Chesterfield", projectLine: "Flush-panel wardrobe doors with knob handles, Chesterfield", categories: ["bedrooms"], town: "Chesterfield" },
  { src: "/images/Built-in-wardrobes-Chesterfield/built-in-wardrobe-chesterfield-after-07.jpeg", alt: "Built-in wardrobe Chesterfield — completed fitted bedroom furniture after", caption: "Fitted bedroom furniture, Chesterfield", projectLine: "Custom built-in wardrobe and storage, Chesterfield", categories: ["bedrooms"], town: "Chesterfield" },
  { src: "/images/Built-in-wardrobes-Chesterfield/built-in-wardrobe-chesterfield-after-08.jpeg", alt: "Built-in wardrobe Chesterfield — wardrobe interior and finish after", caption: "Wardrobe finish, Chesterfield", projectLine: "Professional fitted wardrobe finish, Chesterfield", categories: ["bedrooms"], town: "Chesterfield" },
  { src: "/images/Built-in-wardrobes-Chesterfield/built-in-wardrobe-chesterfield-after-09.jpeg", alt: "Built-in wardrobe Chesterfield — full height wardrobe installation after", caption: "Full height wardrobe, Chesterfield", projectLine: "Ceiling-to-floor built-in wardrobe, Chesterfield", categories: ["bedrooms"], town: "Chesterfield" },
  { src: "/images/Built-in-wardrobes-Chesterfield/built-in-wardrobe-chesterfield-after-10.jpeg", alt: "Built-in wardrobe Chesterfield — bedroom fitted storage after", caption: "Bedroom fitted storage, Chesterfield", projectLine: "Bespoke bedroom storage solution, Chesterfield", categories: ["bedrooms"], town: "Chesterfield" },
  { src: "/images/Built-in-wardrobes-Chesterfield/built-in-wardrobe-chesterfield-after-11.jpeg", alt: "Built-in wardrobe Chesterfield — custom wardrobe and drawers after", caption: "Custom wardrobe, Chesterfield", projectLine: "Bespoke fitted wardrobe with drawer units, Chesterfield", categories: ["bedrooms"], town: "Chesterfield" },
  { src: "/images/Built-in-wardrobes-Chesterfield/built-in-wardrobe-chesterfield-after-12.jpeg", alt: "Built-in wardrobe Chesterfield — completed bedroom makeover after", caption: "Bedroom makeover, Chesterfield", projectLine: "Full bedroom fitted furniture project, Chesterfield", categories: ["bedrooms"], town: "Chesterfield" },
  { src: "/images/Built-in-wardrobes-Chesterfield/built-in-wardrobe-chesterfield-before-01.jpeg", alt: "Built-in wardrobe Chesterfield — blue painted wardrobe before", caption: "Before — blue wardrobe, Chesterfield", projectLine: "Original blue painted wardrobe before transformation", categories: ["bedrooms"], town: "Chesterfield" },
  { src: "/images/Built-in-wardrobes-Chesterfield/built-in-wardrobe-chesterfield-before-02.jpeg", alt: "Built-in wardrobe Chesterfield — existing bedroom furniture before", caption: "Before — bedroom furniture, Chesterfield", projectLine: "Original bedroom storage before new installation", categories: ["bedrooms"], town: "Chesterfield" },
  { src: "/images/Built-in-wardrobes-Chesterfield/built-in-wardrobe-chesterfield-before-03.jpeg", alt: "Built-in wardrobe Chesterfield — old wardrobe unit before", caption: "Before — old wardrobe, Chesterfield", projectLine: "Existing wardrobe before bespoke replacement", categories: ["bedrooms"], town: "Chesterfield" },
  { src: "/images/Built-in-wardrobes-Chesterfield/built-in-wardrobe-chesterfield-in-progress-01.jpeg", alt: "Built-in wardrobe Chesterfield — wardrobe installation in progress", caption: "During — installation, Chesterfield", projectLine: "Wardrobe unit being fitted on site, Chesterfield", categories: ["bedrooms"], town: "Chesterfield" },
  { src: "/images/Built-in-wardrobes-Chesterfield/built-in-wardrobe-chesterfield-in-progress-02.jpeg", alt: "Built-in wardrobe Chesterfield — drawer unit assembly in progress", caption: "During — drawer unit, Chesterfield", projectLine: "Custom drawer unit being assembled, Chesterfield", categories: ["bedrooms"], town: "Chesterfield" },
  { src: "/images/Built-in-wardrobes-Chesterfield/built-in-wardrobe-chesterfield-in-progress-03.jpeg", alt: "Built-in wardrobe Chesterfield — fitted furniture work in progress", caption: "During — fitting work, Chesterfield", projectLine: "On-site fitting and assembly, Chesterfield", categories: ["bedrooms"], town: "Chesterfield" },
  { src: "/images/Built-in-wardrobes-Chesterfield/built-in-wardrobe-chesterfield-in-progress-04.jpeg", alt: "Built-in wardrobe Chesterfield — wardrobe panels being installed", caption: "During — panel install, Chesterfield", projectLine: "Wardrobe panels and carcass installation, Chesterfield", categories: ["bedrooms"], town: "Chesterfield" },
  { src: "/images/Built-in-wardrobes-Chesterfield/built-in-wardrobe-chesterfield-in-progress-05.jpeg", alt: "Built-in wardrobe Chesterfield — bedroom furniture installation in progress", caption: "During — bedroom install, Chesterfield", projectLine: "Full bedroom furniture installation underway, Chesterfield", categories: ["bedrooms"], town: "Chesterfield" },
  // Marble worktop wrap — Pontefract
  { src: "/images/Marble-worktop-potefract/marble-effect-worktop-wrap-pontefract-01.jpeg", alt: "Marble worktop wrap Pontefract — full kitchen with marble-effect worktop after", caption: "Marble worktop wrap, Pontefract", projectLine: "White marble-effect vinyl worktop and splashback, Pontefract", categories: ["kitchens"], town: "Pontefract" },
  { src: "/images/Marble-worktop-potefract/marble-effect-worktop-wrap-pontefract-02.jpeg", alt: "Marble worktop wrap Pontefract — hob area with marble splashback after", caption: "Hob and splashback, Pontefract", projectLine: "Marble-effect worktop wrap around hob and splashback, Pontefract", categories: ["kitchens"], town: "Pontefract" },
  { src: "/images/Marble-worktop-potefract/marble-effect-worktop-wrap-pontefract-03.jpeg", alt: "Marble worktop wrap Pontefract — worktop and herringbone tile detail after", caption: "Worktop detail, Pontefract", projectLine: "Marble vinyl worktop with herringbone tile backsplash, Pontefract", categories: ["kitchens"], town: "Pontefract" },
  { src: "/images/Marble-worktop-potefract/marble-effect-worktop-wrap-pontefract-04.jpeg", alt: "Marble worktop wrap Pontefract — sink run with marble worktop after", caption: "Sink run, Pontefract", projectLine: "Marble-effect worktop wrap at sink area, Pontefract", categories: ["kitchens"], town: "Pontefract" },
  // Black kitchen wrap — Sheffield
  { src: "/images/Kitchen-wrap-sheffield-black/black-kitchen-wrap-sheffield-before-01.jpeg", alt: "Black kitchen wrap Sheffield — cream kitchen before transformation", caption: "Before — cream kitchen, Sheffield", projectLine: "Original cream kitchen before black vinyl wrap, Sheffield", categories: ["kitchens"], town: "Sheffield" },
  { src: "/images/Kitchen-wrap-sheffield-black/black-kitchen-wrap-sheffield-after-01.jpeg", alt: "Black kitchen wrap Sheffield — full matte black kitchen after", caption: "Black kitchen wrap, Sheffield", projectLine: "Full kitchen vinyl wrap, matte black finish, Sheffield", categories: ["kitchens"], town: "Sheffield" },
  { src: "/images/Kitchen-wrap-sheffield-black/black-kitchen-wrap-sheffield-after-02.jpeg", alt: "Black kitchen wrap Sheffield — black cabinets with marble worktop after", caption: "Black cabinets and worktop, Sheffield", projectLine: "Matte black wrap with marble-effect worktop, Sheffield", categories: ["kitchens"], town: "Sheffield" },
  { src: "/images/Kitchen-wrap-sheffield-black/black-kitchen-wrap-sheffield-after-03.jpeg", alt: "Black kitchen wrap Sheffield — wide kitchen view after", caption: "Wide kitchen view, Sheffield", projectLine: "Completed black kitchen wrap project, Sheffield", categories: ["kitchens"], town: "Sheffield" },
  { src: "/images/Kitchen-wrap-sheffield-black/black-kitchen-wrap-sheffield-after-04.jpeg", alt: "Black kitchen wrap Sheffield — cabinet and appliance detail after", caption: "Cabinet detail, Sheffield", projectLine: "Black vinyl wrap on doors, drawers and frames, Sheffield", categories: ["kitchens"], town: "Sheffield" },
  { src: "/images/Kitchen-wrap-sheffield-black/black-kitchen-wrap-sheffield-after-05.jpeg", alt: "Black kitchen wrap Sheffield — lower cabinet and hob area after", caption: "Hob area, Sheffield", projectLine: "Black wrap finish around cooking zone, Sheffield", categories: ["kitchens"], town: "Sheffield" },
  { src: "/images/Kitchen-wrap-sheffield-black/black-kitchen-wrap-sheffield-after-06.jpeg", alt: "Black kitchen wrap Sheffield — completed kitchen transformation after", caption: "Kitchen transformation, Sheffield", projectLine: "Full before and after kitchen wrap, Sheffield", categories: ["kitchens"], town: "Sheffield" },
  // Kitchen wrap — Titanic Spa, Huddersfield
  { src: "/images/Kitchen-titanic-spa-huddersfield/kitchen-wrap-titanic-spa-huddersfield-01.jpeg", alt: "Kitchen wrap Titanic Spa Huddersfield — commercial kitchen during installation", caption: "Kitchen wrap, Titanic Spa", projectLine: "Commercial grey kitchen wrap, Titanic Spa, Huddersfield", categories: ["kitchens", "commercial"], town: "Huddersfield" },
  { src: "/images/Kitchen-titanic-spa-huddersfield/kitchen-wrap-titanic-spa-huddersfield-02.jpeg", alt: "Kitchen wrap Titanic Spa Huddersfield — grey kitchen cabinets during fit", caption: "During — cabinet fit, Huddersfield", projectLine: "Grey kitchen wrap installation in progress, Huddersfield", categories: ["kitchens", "commercial"], town: "Huddersfield" },
  { src: "/images/Kitchen-titanic-spa-huddersfield/kitchen-wrap-titanic-spa-huddersfield-03.jpeg", alt: "Kitchen wrap Titanic Spa Huddersfield — modern grey kitchen after", caption: "Grey kitchen wrap, Huddersfield", projectLine: "Completed commercial kitchen wrap, Titanic Spa, Huddersfield", categories: ["kitchens", "commercial"], town: "Huddersfield" },
  // Grey kitchen wrap — Rotherham
  { src: "/images/gallery/kitchen-wrap-grey-rotherham-01.png", alt: "Grey kitchen wrap in Rotherham — full kitchen view with wrapped cabinet doors", caption: "Grey kitchen wrap, Rotherham", projectLine: "Full kitchen vinyl wrap, matte grey finish, Rotherham", categories: ["kitchens"], town: "Rotherham" },
  { src: "/images/gallery/kitchen-wrap-grey-rotherham-07.png", alt: "Grey kitchen wrap project Rotherham — wide view of wrapped cabinets and worktops", caption: "Wide kitchen view, Rotherham", projectLine: "Completed grey kitchen wrap", categories: ["kitchens"], town: "Rotherham" },
  { src: "/images/gallery/kitchen-wrap-grey-rotherham-10.png", alt: "Grey wrapped kitchen in Rotherham — full fitted kitchen angle", caption: "Completed kitchen angle, Rotherham", projectLine: "Finished kitchen wrapping project, Rotherham", categories: ["kitchens"], town: "Rotherham" },
  { src: "/images/gallery/kitchen-wrap-grey-rotherham-03.png", alt: "Grey wrapped kitchen cabinets in Rotherham — upper cabinet close-up", caption: "Upper cabinet detail, Rotherham", projectLine: "Upper units wrapped in grey vinyl", categories: ["kitchens"], town: "Rotherham" },
  { src: "/images/gallery/kitchen-wrap-grey-rotherham-02.png", alt: "Grey kitchen wrap Rotherham — close-up of wrapped cabinet doors and worktop edge", caption: "Worktop and cabinet detail, Rotherham", projectLine: "Detail finish, wrapped doors and worktop edge", categories: ["kitchens"], town: "Rotherham" },
  { src: "/images/gallery/kitchen-wrap-grey-rotherham-04.png", alt: "Grey kitchen cabinet wrap Rotherham — drawer and handle close-up", caption: "Drawer detail, Rotherham", projectLine: "Close-up finish quality on wrapped drawer fronts", categories: ["kitchens"], town: "Rotherham" },
  { src: "/images/gallery/kitchen-wrap-grey-rotherham-05.png", alt: "Grey kitchen wrap Rotherham — wrapped cabinet doors with handle detail", caption: "Cabinet door detail, Rotherham", projectLine: "Grey vinyl wrap detail around hardware", categories: ["kitchens"], town: "Rotherham" },
  { src: "/images/gallery/kitchen-wrap-grey-rotherham-06.png", alt: "Grey kitchen wrapping in Rotherham — side angle of wrapped base units", caption: "Side angle finish, Rotherham", projectLine: "Wrapped base units and drawer fronts", categories: ["kitchens"], town: "Rotherham" },
  { src: "/images/gallery/kitchen-wrap-grey-rotherham-08.png", alt: "Rotherham grey kitchen wrap — long worktop and cabinet run detail", caption: "Long run detail, Rotherham", projectLine: "Worktop and cabinet line finish", categories: ["kitchens"], town: "Rotherham" },
  { src: "/images/gallery/kitchen-wrap-grey-rotherham-09.png", alt: "Grey kitchen vinyl wrap Rotherham — lower cabinets and drawers close-up", caption: "Lower cabinet detail, Rotherham", projectLine: "Lower cabinet and drawer wrap detail", categories: ["kitchens"], town: "Rotherham" },
  // Other kitchen work
  { src: "/images/gallery/IMG_8145.webp", alt: "Light grey matt vinyl kitchen wrap, Sheffield — after", caption: "Light grey matt finish, Sheffield", projectLine: "Matt grey vinyl, South Yorkshire, full kitchen, 2 days", categories: ["kitchens"], town: "Sheffield" },
  { src: "/images/gallery/kitchen-cabinet-wrap-south-yorkshire.jpg", alt: "Kitchen cabinet vinyl wrap South Yorkshire — after", caption: "Cabinet wrap, South Yorkshire", projectLine: "Cabinet doors and frames, 1–2 days", categories: ["kitchens"] },
  { src: "/images/gallery/wrapped-kitchen-doors-worktop-south-yorkshire.jpg", alt: "Wrapped kitchen doors and worktop, South Yorkshire — after", caption: "Doors and worktop, full wrap", projectLine: "Doors + worktop wrap, marble-effect worktop, 2 days", categories: ["kitchens"] },
  { src: "/images/gallery/feature-vinyl-kitchen-door-wrapping-costs.jpeg", alt: "Vinyl kitchen door wrapping South Yorkshire — after", caption: "Door wrap project", projectLine: "Door wrap, branded film, South Yorkshire", categories: ["kitchens"] },
  { src: "/images/gallery/kitchen-wrap-before-after-south-yorkshire.jpg", alt: "Kitchen wrap before and after South Yorkshire", caption: "Before and after", projectLine: "Full kitchen transformation, South Yorkshire", categories: ["kitchens"] },
  { src: "/images/gallery/kitchen-wrap-full-kitchen-south-yorkshire.jpg", alt: "Wrapped kitchen South Yorkshire — after", caption: "Full kitchen wrap", projectLine: "Full kitchen wrap, multiple doors, 2–3 days", categories: ["kitchens"] },
  { src: "/images/gallery/IMG-20230204-WA0011.webp", alt: "Kitchen vinyl wrap project South Yorkshire — after", caption: "Vinyl wrap, South Yorkshire", projectLine: "Vinyl wrap project, South Yorkshire", categories: ["kitchens"] },
  { src: "/images/gallery/Kitchen_Wrapping_Vinyl_Inspiration_700x.progressive.webp", alt: "Kitchen wrapping vinyl inspiration — finishes and colours South Yorkshire", caption: "Vinyl wrap inspiration", projectLine: "Finishes and colour options", categories: ["kitchens"] },
  // White wood-effect worktop wrap — Chesterfield
  { src: "/images/gallery/worktop-wrap-white-wood-effect-chesterfield-01.png", alt: "White wood-effect worktop wrap in Chesterfield — full counter run view", caption: "Worktop wrap, Chesterfield", projectLine: "White wood-effect vinyl worktop wrap, Chesterfield", categories: ["kitchens"], town: "Chesterfield" },
  { src: "/images/gallery/worktop-wrap-white-wood-effect-chesterfield-02.png", alt: "White wood-effect wrapped kitchen worktop Chesterfield — close-up texture detail", caption: "Texture detail, Chesterfield", projectLine: "Close-up of white wood-effect vinyl finish", categories: ["kitchens"], town: "Chesterfield" },
  { src: "/images/gallery/worktop-wrap-white-wood-effect-chesterfield-03.png", alt: "Worktop wrapping Chesterfield — white wood-effect worktop edge and surface detail", caption: "Surface detail, Chesterfield", projectLine: "Worktop edge and surface finish", categories: ["kitchens"], town: "Chesterfield" },
  { src: "/images/gallery/worktop-wrap-white-wood-effect-chesterfield-04.png", alt: "Chesterfield worktop wrap project — white wood-effect vinyl close-up", caption: "Close-up finish, Chesterfield", projectLine: "White wood-effect wrap close-up", categories: ["kitchens"], town: "Chesterfield" },
  { src: "/images/gallery/worktop-wrap-white-wood-effect-chesterfield-05.png", alt: "Kitchen worktop wrap in Chesterfield — completed white wood-effect installation", caption: "Completed worktop view, Chesterfield", projectLine: "Finished white wood-effect worktop wrap", categories: ["kitchens"], town: "Chesterfield" },
  // Butcher block-style worktop wrap — Barnsley
  { src: "/images/gallery/worktop-wrap-butcher-block-barnsley-01.png", alt: "Butcher block style kitchen worktop wrap in Barnsley — completed corner view", caption: "Butcher block worktop wrap, Barnsley", projectLine: "Wood-effect butcher block style vinyl worktop wrap", categories: ["kitchens"], town: "Barnsley" },
  { src: "/images/gallery/worktop-wrap-butcher-block-barnsley-02.png", alt: "Barnsley kitchen wrap project — butcher block style worktop and sage cabinet view", caption: "Wide kitchen view, Barnsley", projectLine: "Worktop and cabinet wrap finish in Barnsley", categories: ["kitchens"], town: "Barnsley" },
  { src: "/images/gallery/worktop-wrap-butcher-block-barnsley-03.png", alt: "Kitchen worktop wrapping Barnsley — butcher block style around hob and splashback", caption: "Hob area detail, Barnsley", projectLine: "Butcher block style worktop detail around cooking zone", categories: ["kitchens"], town: "Barnsley" },
  { src: "/images/gallery/worktop-wrap-butcher-block-barnsley-04.png", alt: "Barnsley butcher block style worktop wrap — sink area and long run finish", caption: "Sink and long run detail, Barnsley", projectLine: "Wood-effect worktop wrap detail at sink run", categories: ["kitchens"], town: "Barnsley" },
  // Mirror window film — Rotherham
  { src: "/images/gallery/mirror-window-film-rotherham-1.png", alt: "Mirror window film Rotherham — reflective gym window interior", caption: "Mirror window film, Rotherham", projectLine: "One-way mirror film, commercial gym, Rotherham", categories: ["window-film", "commercial"], town: "Rotherham" },
  { src: "/images/gallery/mirror-window-film-rotherham-2.png", alt: "Mirror window film Rotherham — reflective storefront with street reflection", caption: "Mirror film storefront, Rotherham", projectLine: "Reflective window film, Rotherham", categories: ["window-film", "commercial"], town: "Rotherham" },
  { src: "/images/gallery/mirror-window-film-rotherham-3.png", alt: "Mirror window film Rotherham — commercial window reflection", caption: "Mirror window film installation, Rotherham", projectLine: "One-way mirror film, Rotherham", categories: ["window-film", "commercial"], town: "Rotherham" },
  { src: "/images/gallery/mirror-window-film-rotherham-4.png", alt: "Mirror window film Rotherham — gym interior reflective glass", caption: "Mirror film gym, Rotherham", projectLine: "Privacy mirror film, commercial, Rotherham", categories: ["window-film", "commercial"], town: "Rotherham" },
  { src: "/images/gallery/mirror-window-film-rotherham-5.png", alt: "Mirror window film Rotherham — reflective gym window street view", caption: "Mirror film, Rotherham", projectLine: "One-way mirror film installation, Rotherham", categories: ["window-film", "commercial"], town: "Rotherham" },
  { src: "/images/gallery/mirror-window-film-rotherham-6.png", alt: "Mirror window film Rotherham — reflective commercial window exterior", caption: "Mirror window film, Rotherham", projectLine: "Reflective privacy film, Rotherham", categories: ["window-film", "commercial"], town: "Rotherham" },
  { src: "/images/gallery/mirror-window-film-rotherham-7.png", alt: "Mirror window film Rotherham — gym window with hexagonal lights reflection", caption: "Mirror film commercial, Rotherham", projectLine: "Mirror window film, Rotherham", categories: ["window-film", "commercial"], town: "Rotherham" },
  // Glass and partition film
  { src: "/images/gallery/IMG_7106.png", alt: "Glass partition vinyl film South Yorkshire", caption: "Glass partition film", projectLine: "Frosted decorative film", categories: ["window-film", "commercial"] },
  { src: "/images/gallery/IMG_7107.png", alt: "Decorative glass film South Yorkshire", caption: "Glass film project", projectLine: "Privacy / decorative film", categories: ["window-film", "commercial"] },
  { src: "/images/gallery/IMG_7108.png", alt: "Window film installation South Yorkshire", caption: "Window film", projectLine: "Professional application", categories: ["window-film"] },
  { src: "/images/gallery/IMG_7109.png", alt: "Vinyl glass film South Yorkshire", caption: "Glass film", projectLine: "Decorative wrap", categories: ["window-film"] },
  { src: "/images/gallery/IMG_7177.png", alt: "Hexagonal privacy film on glass South Yorkshire", caption: "Hexagonal privacy film", projectLine: "Window film installation", categories: ["window-film"] },
  { src: "/images/gallery/IMG_7178.png", alt: "Decorative window film South Yorkshire", caption: "Window film project", projectLine: "Privacy film", categories: ["window-film"] },
  { src: "/images/gallery/IMG_8416.png", alt: "Decorative vinyl film South Yorkshire", caption: "Decorative film", projectLine: "Vinyl application", categories: ["window-film"] },
  { src: "/images/gallery/IMG_8418.png", alt: "Glass partition film South Yorkshire", caption: "Partition film", projectLine: "Frosted / decorative", categories: ["window-film", "commercial"] },
  { src: "/images/gallery/IMG_8615.png", alt: "Office glass film South Yorkshire", caption: "Office glass film", projectLine: "Frosted / decorative partition", categories: ["window-film", "commercial"] },
  { src: "/images/gallery/IMG_8771.png", alt: "Decorative vinyl film South Yorkshire", caption: "Decorative film", projectLine: "Professional wrap", categories: ["window-film"] },
  // Primark Manchester — totem pole directional signage wrap
  { src: "/images/gallery/primark-manchester-totem-pole-wrap-1.png", alt: "Primark Manchester totem pole wrap — directional signage vinyl", caption: "Totem pole wrap, Primark Manchester", projectLine: "Directional totem pole signage, Primark Manchester", categories: ["commercial"], town: "Manchester" },
  { src: "/images/gallery/primark-manchester-totem-pole-wrap-2.png", alt: "Primark Manchester store totem pole directional wrap — retail wayfinding", caption: "Totem pole signage, Primark Manchester", projectLine: "Vinyl wrap totem poles, customer directions, Manchester", categories: ["commercial"], town: "Manchester" },
  { src: "/images/gallery/primark-manchester-totem-pole-wrap-3.png", alt: "Primark Manchester totem pole vinyl wrap — floor directions", caption: "Totem pole wrap, Primark Manchester", projectLine: "Commercial totem pole wrap, Manchester", categories: ["commercial"], town: "Manchester" },
  { src: "/images/gallery/primark-manchester-totem-pole-wrap-4.png", alt: "Primark Manchester directional totem pole — wrapped signage", caption: "Directional totem pole, Primark Manchester", projectLine: "Retail wayfinding wrap, Primark Manchester", categories: ["commercial"], town: "Manchester" },
  // Commercial vinyl and sign work
  { src: "/images/gallery/IMG_6109.png", alt: "Vinyl wrap project South Yorkshire", caption: "Vinyl wrap project", projectLine: "Professional vinyl application", categories: ["commercial"] },
  { src: "/images/gallery/IMG_6110.png", alt: "Vinyl and sign wrapping South Yorkshire", caption: "Sign wrap project", projectLine: "Commercial vinyl work", categories: ["commercial"] },
  { src: "/images/gallery/IMG_6111.png", alt: "Vinyl wrap finish South Yorkshire", caption: "Vinyl wrap", projectLine: "Quality finish", categories: ["commercial"] },
  { src: "/images/gallery/IMG_6112.png", alt: "Vinyl wrap project — South Yorkshire", caption: "Wrap project", projectLine: "Vinyl application", categories: ["commercial"] },
  { src: "/images/gallery/IMG_6127.png", alt: "Commercial vinyl wrap South Yorkshire", caption: "Commercial wrap", projectLine: "Professional installation", categories: ["commercial"] },
  { src: "/images/gallery/IMG_6128.png", alt: "Vinyl sign wrap South Yorkshire", caption: "Sign wrap", projectLine: "Vinyl signage", categories: ["commercial"] },
  { src: "/images/gallery/IMG_6129.png", alt: "Vinyl wrap project South Yorkshire", caption: "Vinyl project", projectLine: "Wrap installation", categories: ["commercial"] },
  { src: "/images/gallery/IMG_6137.png", alt: "Vinyl and sign work South Yorkshire", caption: "Sign work", projectLine: "Professional wrap", categories: ["commercial"] },
  { src: "/images/gallery/IMG_6138.png", alt: "Vinyl wrap South Yorkshire", caption: "Wrap project", projectLine: "Vinyl application", categories: ["commercial"] },
  { src: "/images/gallery/IMG_7186.png", alt: "Commercial vinyl wrap South Yorkshire", caption: "Commercial wrap", projectLine: "Sign / vinyl work", categories: ["commercial"] },
  { src: "/images/gallery/IMG_7187.png", alt: "Vinyl wrap installation South Yorkshire", caption: "Vinyl installation", projectLine: "Professional wrap", categories: ["commercial"] },
  { src: "/images/gallery/IMG_7195.png", alt: "Vinyl sign wrap South Yorkshire", caption: "Sign wrap", projectLine: "Commercial vinyl", categories: ["commercial"] },
  { src: "/images/gallery/IMG_7196.png", alt: "Vinyl wrap project South Yorkshire", caption: "Wrap project", projectLine: "Vinyl application", categories: ["commercial"] },
  { src: "/images/gallery/IMG_7197.png", alt: "Commercial vinyl and sign work South Yorkshire", caption: "Commercial project", projectLine: "Vinyl wrap", categories: ["commercial"] },
  { src: "/images/gallery/IMG_8265.png", alt: "Promotional vinyl wrap South Yorkshire", caption: "Promotional wrap", projectLine: "Large-format vinyl", categories: ["commercial"] },
  { src: "/images/gallery/IMG_8266.png", alt: "Vinyl signage South Yorkshire", caption: "Signage project", projectLine: "Sign wrap", categories: ["commercial"] },
  { src: "/images/gallery/IMG_8267.png", alt: "Vinyl wrap and sign work South Yorkshire", caption: "Sign wrap", projectLine: "Commercial installation", categories: ["commercial"] },
  { src: "/images/gallery/IMG_8397.png", alt: "Retail vinyl display South Yorkshire", caption: "Retail display", projectLine: "Vinyl wrap", categories: ["commercial"] },
  { src: "/images/gallery/IMG_8399.png", alt: "Vinyl wrap project South Yorkshire", caption: "Wrap project", projectLine: "Professional vinyl", categories: ["commercial"] },
  { src: "/images/gallery/IMG_8401.png", alt: "Commercial vinyl wrap South Yorkshire", caption: "Commercial wrap", projectLine: "Vinyl application", categories: ["commercial"] },
  { src: "/images/gallery/IMG_8403.png", alt: "Vinyl sign wrap South Yorkshire", caption: "Sign wrap", projectLine: "Professional installation", categories: ["commercial"] },
  { src: "/images/gallery/IMG_8406.png", alt: "Vinyl wrap project South Yorkshire", caption: "Vinyl project", projectLine: "Wrap installation", categories: ["commercial"] },
  { src: "/images/gallery/IMG_8419.png", alt: "Vinyl wrap South Yorkshire", caption: "Wrap project", projectLine: "Professional vinyl", categories: ["commercial"] },
  { src: "/images/gallery/IMG_8422.png", alt: "Commercial vinyl wrap South Yorkshire", caption: "Commercial wrap", projectLine: "Sign and vinyl work", categories: ["commercial"] },
  { src: "/images/gallery/IMG_8600.png", alt: "Vinyl signage installation South Yorkshire", caption: "Signage installation", projectLine: "Vinyl wrap", categories: ["commercial"] },
  { src: "/images/gallery/IMG_8603.png", alt: "Vinyl wrap project South Yorkshire", caption: "Wrap project", projectLine: "Professional application", categories: ["commercial"] },
  { src: "/images/gallery/IMG_8610.png", alt: "Large-format vinyl wrap South Yorkshire", caption: "Large-format wrap", projectLine: "Commercial vinyl", categories: ["commercial"] },
  { src: "/images/gallery/IMG_8705.png", alt: "Vinyl wrap project South Yorkshire", caption: "Vinyl project", projectLine: "Professional wrap", categories: ["commercial"] },
  { src: "/images/gallery/IMG_8717.png", alt: "Promotional vinyl South Yorkshire", caption: "Promotional vinyl", projectLine: "Sign wrap", categories: ["commercial"] },
  { src: "/images/gallery/IMG_8718.png", alt: "Vinyl wrap installation South Yorkshire", caption: "Installation", projectLine: "Vinyl application", categories: ["commercial"] },
  { src: "/images/gallery/IMG_8719.png", alt: "Commercial vinyl wrap South Yorkshire", caption: "Commercial wrap", projectLine: "Professional installation", categories: ["commercial"] },
  { src: "/images/gallery/IMG_8720.png", alt: "Vinyl sign wrap South Yorkshire", caption: "Sign wrap", projectLine: "Vinyl signage", categories: ["commercial"] },
  { src: "/images/gallery/IMG_8767.png", alt: "Vinyl wrap project South Yorkshire", caption: "Wrap project", projectLine: "Vinyl application", categories: ["commercial"] },
  { src: "/images/gallery/IMG_8776.png", alt: "Vinyl wrap South Yorkshire", caption: "Vinyl project", projectLine: "Wrap installation", categories: ["commercial"] },
  { src: "/images/gallery/IMG_8778.png", alt: "Commercial vinyl wrap South Yorkshire", caption: "Commercial wrap", projectLine: "Professional vinyl", categories: ["commercial"] },
];

/** Every portfolio photo, newest projects first */
export const portfolioPhotos: PortfolioPhoto[] = [...decemberWeeklyProjects, ...recentProjects, ...earlierProjects];

export const featuredPhotos = portfolioPhotos.filter((p) => p.featured);

/**
 * Look up photos by file name (without folder or extension), in the order given.
 * Throws at build time if a name is mistyped, so broken images never ship.
 */
export function photosByName(...names: string[]): PortfolioPhoto[] {
  return names.map((name) => {
    const photo = portfolioPhotos.find((p) => p.src.split("/").pop()?.replace(/\.[^.]+$/, "") === name);
    if (!photo) throw new Error(`Portfolio photo not found: ${name}`);
    return photo;
  });
}
