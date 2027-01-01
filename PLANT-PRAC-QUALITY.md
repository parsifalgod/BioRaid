# Plant practicum second native quality pass — v106
## Scope
25 previously unreviewed plant-cabinet stations anphoto01–18 and anphoto201–207. Viewed all 25 distinct original JPEGs h16–h33/h56–h62 at contact-sheet level and the five new-task images h16/h21/h29/h33/h58 at original resolution. Compared descriptions to visual content and keys. No fake microscopy or new image assets; original specimen credits, license, URL and photo IDs retained. This is a quality/design audit, not a guarantee of correct diagnosis of every pixel or of psychometric difficulty.

|Station / photo|Visual and educational audit|
|--|--|
|anphoto01 h16|Two pine needle bundle regions within single common endodermal boundary and peripheral resin ducts visible; stem/title give much of identification. New R1 tests upper bundle, right duct, 0.1mm scale measurement, radial relationships and chemistry limits.|
|anphoto02 h17|Concentric radial woody tissue and central pith visible. Title named wood before question about growth; neutralized. Specific conifer diagnosis no certainty from a transverse plane.|
|anphoto03 h18|Partial wood/protective tissue image; stem disclosed root then asked if fragment could distinguish root/stem; contradictory evidence framing. Separate given-root model from actual sample diagnostic strength.|
|anphoto04 h19|Distinct oval meristele among surrounding tissue, conducting elements. Existing identification of fern rhizome is given, not deduced from blind picture; distinguish general model from observed fragment.|
|anphoto05 h20|Stela and cortex given, picture critical only to point; honest about number of xylem poles being unclear. Do not score exact pole count on low-detail image.|
|anphoto06 h21|Real whole cross section; large central cavity and convex/ring geometry. Text previously names topology; new R2 requires finding separate cortex/central spaces, estimate area by relative geometry, and infer limits.|
|anphoto07 h22|Pale low-contrast Lycopodium stem photo; central lobed area visible but sector details uncertain. Specific organization should be likely, not certainty; point targets large areas, not tiny cell types. Good candidate for later better source.|
|anphoto08 h23|Wood/pith/rays visible; title disclosed wood and large lumens, adjusted. Tilia species in later explicit theoretical question, cannot score species from photo.|
|anphoto09 h24|Full small root image shows protrusions, broad cortex and central cylinder. Title gave xylem-pole clue before organ identification, neutralized.|
|anphoto10 h25|Broad regions between cortical cells plus central dense cylinder; point image essential. Title already named large cortical intercellular spaces, neutralized.|
|anphoto11 h26|Nerium leaf midrib; dense upper palisade and vascular area visible, but lower crypt/hair detail not consistently clear. Distinguish putative ecological adaptation from observed fine structures; do not require individual stomatal recognition at this magnification. Existing point target palisade is reasonable.|
|anphoto12 h27|Large lower lacunae and dense upper palisade obvious. Existing stem explicitly says floating leaf so question about side of stomata is modeled ecological recall, not blind stomatal map.|
|anphoto13 h28|Inverted-looking palisade along bottom of image, larger gas spaces above; stem explicitly says aquatic plant, question of light direction from asymmetric structure reasonable as probable, not proof.|
|anphoto14 h29|Large curled blade with multiple folds and long inward hairs unmistakable, original title describes the organ. New R3 requires precise localization and separation of visual topology from gas flux claims.|
|anphoto15 h30|Clear thin leaf section with repeated bundles of differing sizes. Zea given for C4 NADP-ME physiology; not proof of C4 from color, not an independent species diagnosis. Neutralized title.|
|anphoto16 h31|Large lacunae and septa, small tissue complexes in junctions. Existing status as aboveground coastal aquatic stem is supplied. Image supports air spaces; does not establish in vivo gas concentration or longitudinal continuity.|
|anphoto17 h32|Big lumens and sectors separated by broad radial bands; source Aristolochia supports known sample. Title and text gave liana before any reasoning, neutralized and separated model from lifestyle inference.|
|anphoto18 h33|Two contrasting leaf cross sections, large lower lacunae. Picture valuable, existing title neutral but target areas localized in wording; new R4 adds relative estimation and dimensionality limits.|
|anphoto201 h56|Tall longitudinal Selaginella image with structurally distinct large and small spores. Title explicitly named two types; neutralized. Image-dependent point; identification question constrained by supplied heterospory cue.|
|anphoto202 h57|Cross-section visible sporophyte axis and reproductive complexes; plant group explicitly supplied. Generic matching + V/N + water tissue can be solved without photo. Keep as reinforcement, should not count as blind specimen.|
|anphoto203 h58|Original image contains A–G labels. Important contradiction: Commons summary author says E=spore, F=sporangium, while structured caption calls E=sporangium/F=annulus. Use A–D and G only, visual match/point and calibrated measurement. New R5 scores neither E nor F. Existing title/stem changed to indirect anatomy.|
|anphoto204 h59|Real root-nodule section, side mass linked to root. Stem gave clover & nodule, functional items recall. Separated supplied model from actual appearance; nodule activity needs isotopic or equivalent functional evidence.|
|anphoto205 h60|Vicia root cross fragment, possible central tissue visible; given species, question on root vs stem marker is general theory. No inference of exact topology from poor visual details.|
|anphoto206 h61|Clear whole Smilax root, dark boundary, central parenchyma and surrounding many vessel profiles; point actual visual, supplied monocot/clade is recall.|
|anphoto207 h62|Whole woody radial root, strong growth visible. Title formerly gave oak + root; neutralized; do not infer species by radial pattern alone. Generic match still recall.|

## Five genuinely image-dependent stations (23 fields)
IDs final106plant01–05 correspond one-to-one to anphoto01,06,14,18,203. Different photos h16,21,29,33,58; all reuse their existing unique photo.id. Fields: 9 point actions on image (10 polygons including permitted alternative hair), 5 matching matrices, 4 measurement choices, 5 V/N matrices. New sections all plantLab:true, linked via qualityRevisionOf, revisionOf, visualFamily; no theory curation. Existing plantLabSelect source deduplicates by photo.id in selection; do not split photo into synthetic IDs or count repeat as fresh blind photo. Preserve historical attempts and existing stations. Suggested qualityUpgrade links to new station, if used, should not disable original practical. Labels and detailed rationale after submission only; attribution title URL may reveal taxon, defer opening in blind session, preserve credit and license.

Independent measurement:
- R1 100µm scale line roughly 140–145 px; target cavity lumen ~45–50 px, quotient ~31–35µm, nearest 30µm.
- R2 outer contour approx 1070 px; largest cavity ~690–730 px depending edge estimate; circular area ratio .42–.47; nearest 40%.
- R3 scope image only, no unmeasured rates, hair targets verified with enlarged pixel-coordinate crop; allow both adjacent elongated hairs meeting the wording.
- R4 lower lacuna height about 100–130 px relative to 190–220 px sheet thickness, approximately half or above; do not assume equal calibrated magnification or infer absolute or whole-organ volumetric porosity.
- R5 author-specified 0.35mm bar ~140 px, rightmost rounded profile ~80px, ratio ~0.2mm, order estimate. Avoid disputed letter E/F labels entirely.
- QA contact sheets and overlay are diagnostics, not inputs to game. Image files retain original ID, photo metadata unchanged.
- Runtime test node plant-prac-quality-v106-test.mjs PASS 23 fields, 10 polygon centers accepted and background rejected, 160 TF binary vectors, 216 match permutations, 16 choice submissions; partial grading checked. New fields keep regular practical scoring, not theory progressive scores.
- Same-key patch dry run 12 old stations, 14 edits, all fields, image metadata and other tasks unchanged (no user progress deletion). Script default is read-only, writes only with explicit --write.

## Evidence/references
Opened actual final grade 10 practical PDF: https://zsfond.ru/wp-content/uploads/2026/04/anatomiya-rastenij_10-klass.pdf . Real exam evaluates a prepared slide (thinness, perpendicularity, staining, integrity, no visually interfering inclusions), whole-section schematic sketch, actual observed tissue labels and multiple choice; the new tasks train observation, measurement, tissue topology and inference, **not** physical cutting, reagent handling or real slide drawing competency. Do not call them official tasks.
h58 Commons source https://commons.wikimedia.org/wiki/File:Cyrtomium_indusium_L.jpg (author description vs structured caption conflict on E/F, author scale 0.35mm), https://pubmed.ncbi.nlm.nih.gov/22422975/ (annulus mechanism, not figure source).
Pinus hydraulics primary study https://onlinelibrary.wiley.com/doi/full/10.1111/j.1365-3040.2005.01448.x .
Leaf rolling and gas exchange empirical study https://www.journals.uchicago.edu/doi/10.1086/337888 (caution against assuming sealed leaf).
