// IDs refer to the Information Visualization glossary. Repeated terms share one example.
const diagramExamples = new Map();

function registerExample(ids, example) {
  for (const id of ids.split(' ')) diagramExamples.set(id, example);
}

function gallery(ids, file, caption) {
  const name = file.split('.')[0];
  registerExample(ids, { image: 'diagram-images/' + file, caption,
    source: 'Vega-Lite', link: 'https://vega.github.io/vega-lite/examples/' + name + '.html' });
}

gallery('iv-04-010', 'bar.svg', 'Compare categories by the lengths of bars measured from the same baseline.');
gallery('iv-04-011', 'line.svg', 'Follow the connected values in order along the horizontal axis.');
gallery('t5 iv-09-001 iv-09-003', 'line_color.svg', 'Each line follows one series through time.');
gallery('t10 iv-04-015', 'point_2d.svg', 'Each point places one observation at its two measured values.');
gallery('iv-04-016', 'point_bubble.svg', 'Position shows two variables. The size of each circle shows a third.');
gallery('t11 iv-04-018', 'interactive_splom.png', 'Each panel plots a different pair of variables for the same observations.');
gallery('t12 iv-05-001', 'parallel_coordinate.svg', 'Follow one line across the axes to read one observation.');
gallery('iv-04-013 iv-04-014 iv-06-008', 'rect_heatmap.svg', 'Each row–column combination has a cell. Its colour represents the value.');
gallery('t22', 'geo_choropleth.png', 'The fill colour encodes a value for each geographic area.');
gallery('t6 iv-09-004', 'interactive_index_chart.svg', 'The series share a reference value, so their relative changes can be compared.');
gallery('t7 iv-09-007', 'stacked_area.svg', 'The thickness of each band shows its contribution. The upper boundary shows the total.');
gallery('iv-09-008', 'stacked_area_stream.svg', 'Stacked bands flow around a changing baseline.');
gallery('t8 t121 t124 iv-09-011', 'trellis_area.svg', 'Separate panels repeat the same chart design so groups can be compared.');
gallery('t9 iv-09-013', 'area_horizon.svg', 'Value bands are folded into the same space and distinguished by colour.');
registerExample('iv-06-022', { image: 'diagram-images/upset.png', caption: 'Read one column of dots to identify a set intersection, then read the bar above it for its size.', source: 'UpSetPlot', link: 'https://upsetplot.readthedocs.io/en/stable/auto_examples/plot_discrete.html' });

registerExample('iv-07-001', { image: 'diagram-images/org-chart.png',
  caption: 'An organisation chart is a tree. Each connecting line shows who reports to whom.',
  source: 'Google Charts (CC BY 4.0)', link: 'https://developers.google.com/chart/interactive/docs/gallery' });

// Crops are [left, top, width, height] in percentages of the original lecture slide.
function lecture(ids, slide, caption, crop) {
  const [number, page] = slide.split('-').map(Number);
  const image = 'slides/' + slide + '.webp';
  registerExample(ids, { image, caption, crop, link: image, source: 'Lecture ' + number + ', slide ' + page });
}
lecture('t13', '00-019', 'Nodes represent entities. Links connect related entities.', [0,2,49,47]);
lecture('t14', '00-019', 'Rows and columns identify nodes. A marked cell indicates a connection.', [0,51,49,46]);
lecture('t15', '00-019', 'Nodes lie along one line, with arcs connecting pairs.', [54,2,45,47]);
lecture('t16', '00-019', 'The width of a flow band represents its quantity.', [55,50,44,47]);
lecture('t23', '00-023', 'Compare the sizes of the symbols at their geographic locations.', [52,0,47,50]);
lecture('t24', '00-023', 'Circles replace geographic regions. Their areas represent a numeric value.', [22,52,55,43]);
lecture('t17 iv-07-018 iv-07-026 iv-07-027', '07-040', 'Each company occupies a rectangle. Companies are grouped by sector.', [0,0,99,95]);
lecture('t18 iv-06-001 iv-06-002', '06-003', 'The labelled outlines show which elements belong to overlapping sets.', [49,16,49,77]);
registerExample('iv-06-003', { image: 'diagram-images/venn.svg',
  caption: 'Three sets divide the diagram into regions for every possible membership combination.',
  source: 'Verycurve · Wikimedia Commons (CC BY-SA 3.0)', link: 'https://commons.wikimedia.org/wiki/File:Venn_diagram_cmyk.svg' });
lecture('iv-06-004', '06-004', 'Horizontal segments show set membership across aligned positions.', [0,17,52,67]);
lecture('t21 iv-06-006', '06-007', 'Small offsets reveal individual observations that would otherwise overlap.');
lecture('iv-06-010', '06-012', 'The width of each violin shows the density of observations at that value.', [11,21,80,54]);
lecture('iv-06-011 iv-05-022', '05-037', 'Extended areas on categorical axes show the distribution of records.', [9,13,83,78]);
lecture('iv-06-013', '06-018', 'Follow branches to see which memberships are combined.');
lecture('iv-06-014', '06-020', 'Successive splits subdivide rectangles by category.', [17,13,72,72]);
lecture('t20 iv-06-015 iv-06-016', '06-026', 'Ribbon widths show how many records share categories across the axes.', [35,11,57,79]);
lecture('t19 iv-06-018', '06-029', 'Rectangle areas show category combinations. The width and height carry the two splits.', [50,10,49,79]);
lecture('iv-06-020', '06-032', 'Each panel is a mosaic for a pair of categorical attributes.', [26,10,53,83]);
lecture('iv-04-012', '04-008', 'Compare the discrete bars with the connected line in the lecture example.');
lecture('iv-04-019', '04-016', 'A selection is linked across different projections of the same observations.');
lecture('iv-04-020', '04-017', 'Three spatial axes locate each observation.', [30,12,42,77]);
lecture('iv-04-021', '04-018', 'Multiple three-dimensional projections are arranged together.', [23,11,54,81]);
lecture('iv-04-027', '04-025', 'Local flow patterns add sensitivity information to the scatterplots.', [3,20,91,42]);
lecture('iv-05-016 iv-05-017', '05-026', 'Variables radiate from a centre. Compare one profile with a collection of glyphs.');
lecture('iv-05-018', '05-028', 'Compare the straight-edged star profile with the curved polycurve version.', [13,12,79,80]);
lecture('iv-05-019', '05-031', 'In this lecture variant, spokes represent records and connected shapes represent attributes.', [0,18,53,63]);
lecture('iv-05-020', '05-032', 'The same attributes can be arranged as parallel axes, pairwise plots or radial axes.');
lecture('iv-05-021', '05-035', 'The Product Explorer compares product attributes using parallel coordinates.');
lecture('iv-05-023', '05-039', 'Curved connections replace straight segments between axes.');
lecture('iv-05-027', '05-053', 'Parallel-coordinate axes extend into a three-dimensional arrangement.', [13,12,67,66]);
lecture('iv-05-028', '05-054', 'The lecture shows related parallel glyph designs side by side.');
lecture('iv-05-029', '05-056', 'Grouped records appear as bands in these hierarchical parallel-coordinate views.', [6,12,87,56]);
lecture('iv-05-030', '05-057', 'The matrix arranges multiple parallel-coordinate views for comparison.');
lecture('iv-07-004 iv-07-005', '07-007', 'Branches connect parent and child nodes in tidy tree layouts.', [3,14,94,58]);
lecture('iv-07-006', '07-008', 'Indentation places descendants beneath their parents.');
lecture('iv-07-007', '07-009', 'The branching hierarchy shows clusters merging.', [23,15,51,72]);
lecture('iv-07-008', '07-011', 'Branches extend outward from a central root.', [37,12,60,79]);
lecture('iv-07-009 iv-07-010', '07-014', 'Each level is a row. A child occupies part of its parent’s horizontal span.', [0,14,99,76]);
lecture('iv-07-011', '07-015', 'Depth becomes distance from the centre. Children subdivide their parent’s arc.', [48,10,51,82]);
lecture('iv-07-012', '07-016', 'DaisyDisk uses nested rings to show disk usage.');
lecture('iv-07-013 iv-07-014', '07-020', 'The outer rings show deeper levels of the hierarchy.');
lecture('iv-07-015', '07-023', 'A selected sector gains angular space for its detail.');
lecture('iv-07-016', '07-024', 'Detail appears outside the overview.');
lecture('iv-07-017', '07-025', 'Detail appears inside the overview.');
lecture('iv-07-019', '07-030', 'Successive levels alternate horizontal and vertical subdivisions.');
lecture('iv-07-021', '07-031', 'A historical example uses nested rectangular areas.');
lecture('iv-07-022', '07-032', 'Compare how the two layouts show the parent boundary.');
lecture('iv-07-025', '07-037', 'Offset outlines expose the nesting of the rectangles.', [17,0,82,94]);
lecture('iv-09-005', '09-006', 'Filled areas overlap on one shared baseline.', [1,17,88,60]);
lecture('iv-09-006', '09-007', 'The display changes which area is drawn on top to reveal crossings.');
lecture('iv-09-014', '09-017', 'The diagram follows the successive steps used to construct a horizon graph.');
lecture('iv-09-017', '09-023', 'The circular display allocates a segment to each dimension.', [45,10,52,81]);
lecture('iv-09-019', '09-026', 'A field of coloured cells represents successive time values.', [3,12,79,80]);
lecture('iv-09-020 iv-09-021', '09-028', 'A recurring phase lines up along the same direction on successive turns.');
lecture('iv-09-022 iv-09-023', '09-031', 'The clock-like arrangement maps cyclic time to angle.');
lecture('iv-09-025', '09-035', 'Each train traces a path across time and station position.', [0,16,82,76]);
lecture('iv-09-026', '09-038', 'Wakame’s design combines time-dependent values in one view.');
lecture('iv-09-027', '09-039', 'The surface shows how values vary over the other two dimensions.');
lecture('iv-09-028', '09-040', 'One frame of the animation shows each bubble at the indicated time.');
lecture('iv-09-029', '09-042', 'A trail records the earlier positions of a moving bubble.');
lecture('iv-09-030', '09-043', 'The lecture adapts parallel coordinates to time-dependent data.');
lecture('iv-09-031', '09-044', 'Time and variable axes are arranged around a wheel.', [5,14,89,76]);
lecture('iv-09-032', '09-046', 'The example arranges simulation data in a multivariate cube.');
lecture('iv-09-033', '09-047', 'Linked views show different aspects of the simulation.');
lecture('iv-09-034', '09-048', 'Stages in the beetle’s life cycle are aligned to a common timeline.');
lecture('t25 t96 iv-10-001 iv-10-003', '10-005', 'Visual properties of each glyph carry information about an observation.');
lecture('t26 iv-10-019 iv-10-020', '10-020', 'Different facial features encode different variables.');
lecture('iv-10-021', '10-021', 'Face glyphs encode attributes at geographic locations.');
lecture('iv-10-022', '10-023', 'Recognizable objects encode data through their visual features.');
lecture('iv-10-023', '10-025', 'Character features represent different food ingredients.');
lecture('iv-10-024', '10-027', 'The MetaGlyph interface shows how graphical components form a glyph.');
lecture('iv-10-025', '10-028', 'Limb positions and angles encode variables in a stick figure.');
lecture('iv-10-026', '10-030', 'Compare the attribute profiles within the individual glyphs.');
lecture('iv-10-027', '10-031', 'Radial lengths encode the variables of a single observation.');
lecture('iv-10-028', '10-032', 'Each small panel displays a separate star glyph.');
lecture('iv-10-029', '10-033', 'Changing shape parameters produces the family of glyphs.', [48,12,49,78]);
lecture('iv-10-030', '10-035', 'Small shapes form a dense display of multivariate records.');
lecture('iv-10-031 iv-10-032', '10-037', 'Coloured cells form small icons arranged in the larger display.');
lecture('iv-10-033', '10-038', 'The ink in each numeral varies with the value it represents.');
lecture('iv-10-034', '10-039', 'Smaller numerals are nested inside larger ones.');
lecture('iv-10-035', '10-041', 'Numerals with varying ink coverage form a map of a scalar field.');

function diagramFigure(term) {
  const example = diagramExamples.get(term.id);
  if (!example) return '';
  const {image, caption, crop, link, source} = example;
  let picture = `<img loading="lazy" decoding="async" src="${E(image)}" alt="${E(caption)}">`;
  if (crop) {
    const [x,y,w,h] = crop;
    picture = `<span class="diagram-crop" style="aspect-ratio:${16*w}/${9*h}"><img loading="lazy" decoding="async" src="${E(image)}" alt="${E(caption)}" style="width:${10000/w}%;left:-${100*x/w}%;top:-${100*y/h}%"></span>`;
  }
  return `<figure class="diagram-figure"><a class="diagram-picture" href="${E(image)}" target="_blank" rel="noopener" aria-label="Open full image for ${E(term.term)}">${picture}</a><figcaption>${E(caption)} <a href="${E(link)}" target="_blank" rel="noopener">${E(source)}</a></figcaption></figure>`;
}
