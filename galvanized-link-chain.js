// Asset: galvanized_link_chain | Pack: factory_pack | OpenPoly3D V1.0 Recipe
export const meta = {
  id: 'galvanized_link_chain',
  name: 'Galvanized Link Chain',
  pack: 'factory_pack',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.25,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'placeable_wall', 'hanging_bridging', 'customizable_colorway'],
  sceneTags: ['industrial', 'hardware', 'chain', 'galvanized', 'prop', 'factory'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 20, fillRatio: 0.72 },
  socketDescriptions: {
    top_hook: 'Top connector point of the link chain for hanging other weights, hooks, or pulleys',
    bottom_hook: 'Bottom terminal socket for suspending lanterns, signs, or cages'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'zinc_galvanized',
      options: ['zinc_galvanized', 'rusted_salvage', 'blackened_iron']
    },
    chainLength: {
      type: 'number',
      group: 'proportion',
      default: 1.0,
      min: 0.4,
      max: 2.0,
      step: 0.2
    },
    linkThickness: {
      type: 'number',
      group: 'proportion',
      default: 0.04,
      min: 0.02,
      max: 0.07,
      step: 0.01
    },
    linkCount: {
      type: 'integer',
      group: 'structure',
      default: 8,
      min: 4,
      max: 16,
      step: 1
    },
    nightMode: {
      type: 'boolean',
      group: 'state',
      default: false
    },
    scale: {
      type: 'number',
      group: 'proportion',
      default: 1.0,
      min: 0.6,
      max: 1.4,
      step: 0.1
    }
  },
  presets: {
    default_hero: {
      label: 'Zinc Galvanized Chain',
      values: { colorway: 'zinc_galvanized', chainLength: 1.0, linkThickness: 0.04, linkCount: 8, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Short Thick Shackles',
      values: { colorway: 'blackened_iron', chainLength: 0.4, linkThickness: 0.05, linkCount: 4, nightMode: false, scale: 0.7 }
    },
    grand_max: {
      label: 'Heavy Hoisting Rig',
      values: { colorway: 'zinc_galvanized', chainLength: 1.8, linkThickness: 0.06, linkCount: 14, nightMode: false, scale: 1.3 }
    },
    night_or_state: {
      label: 'Weathered Foundry Anchor',
      values: { colorway: 'rusted_salvage', chainLength: 1.2, linkThickness: 0.04, linkCount: 10, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Slender Utility Links',
      values: { colorway: 'zinc_galvanized', chainLength: 1.0, linkThickness: 0.03, linkCount: 12, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'factory_hoist_pulley',
    'industrial_cargo_crate',
    'heavy_duty_shackle',
    'safety_barrier_gate'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, clampInt, pick, strictLayout,
    makeMat, makeMesh, bakeConvexEdgeHighlight,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['zinc_galvanized', 'rusted_salvage', 'blackened_iron'], 'zinc_galvanized');
  const chainLength = clamp(options.chainLength, 0.4, 2.0, 1.0);
  const linkThickness = clamp(options.linkThickness, 0.02, 0.07, 0.04);
  const linkCount = clampInt(options.linkCount, 4, 16, 8);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.6, 1.4, 1.0);

  setAppliedOptions({
    colorway, chainLength, linkThickness, linkCount, nightMode, scale: scaleVal
  });

  const PALETTES = {
    zinc_galvanized: { primary: '#B0BCC6', secondary: '#7F8E9C', hardware: '#CCD5DE' },
    rusted_salvage:  { primary: '#8B5A3D', secondary: '#4E3120', hardware: '#A06E50' },
    blackened_iron:  { primary: '#2D3238', secondary: '#191C1E', hardware: '#434A54' }
  };
  const pal = PALETTES[colorway] || PALETTES.zinc_galvanized;

  const S = scaleVal;
  const totalH = chainLength * S;
  const lThickness = linkThickness * S;
  const numLinks = linkCount;
  const L = strictLayout({ S, totalH, lThickness, numLinks });

  // 5-Tier PBR Roughness settings. Galvanized iron should be satin/sought-brushed matte zinc (metalness ~0.55, roughness ~0.35)
  const matPrimary = makeMat('mat_chain_primary', 'metal_hardware', {
    color: pal.primary,
    roughness: colorway === 'rusted_salvage' ? 0.72 : 0.36,
    metalness: colorway === 'rusted_salvage' ? 0.28 : 0.55,
    hdrMetalness: 0.88,
    microTexture: true,
    microKind: 'metal'
  });

  const matHardware = makeMat('mat_chain_hardware', 'metal_hardware', {
    color: pal.hardware,
    roughness: 0.28,
    metalness: 0.58,
    hdrMetalness: 0.92
  });

  registerStyleUpdater((applied, { matByName }) => {
    const p = PALETTES[applied.colorway] || PALETTES.zinc_galvanized;
    if (matByName.mat_chain_primary) {
      matByName.mat_chain_primary.color.set(p.primary);
      matByName.mat_chain_primary.roughness = applied.colorway === 'rusted_salvage' ? 0.72 : 0.36;
      matByName.mat_chain_primary.metalness = applied.colorway === 'rusted_salvage' ? 0.28 : 0.55;
    }
    if (matByName.mat_chain_hardware) {
      matByName.mat_chain_hardware.color.set(p.hardware);
    }
  });

  // Calculate proportional dimensions of a single link
  const linkStepY = L.totalH / L.numLinks;
  const linkH = linkStepY * 1.35; // Slight overlap for realistic interlinking
  const linkW = linkH * 0.58;
  const innerR = (linkW - L.lThickness * 2) * 0.5;

  // Generate link geometry using a Tube/Torus style loop (procedurally drawn spline extruded as beveled shape)
  // We model a stylized stadium-shaped link
  const generateLinkGeometry = () => {
    const segments = 16;
    const curveRadius = innerR + L.lThickness * 0.5;
    const straightLen = Math.max(0.01 * S, (linkH - linkW) * 0.5);
    const pts = [];

    // Right straight side
    for (let i = 0; i <= segments; i++) {
      const t = i / segments;
      const y = -straightLen + t * (straightLen * 2);
      pts.push(new THREE.Vector3(curveRadius, y, 0));
    }
    // Top arc
    for (let i = 0; i <= segments; i++) {
      const angle = (i / segments) * Math.PI;
      const x = Math.cos(angle) * curveRadius;
      const y = straightLen + Math.sin(angle) * curveRadius;
      pts.push(new THREE.Vector3(x, y, 0));
    }
    // Left straight side
    for (let i = 0; i <= segments; i++) {
      const t = i / segments;
      const y = straightLen - t * (straightLen * 2);
      pts.push(new THREE.Vector3(-curveRadius, y, 0));
    }
    // Bottom arc
    for (let i = 0; i <= segments; i++) {
      const angle = Math.PI + (i / segments) * Math.PI;
      const x = Math.cos(angle) * curveRadius;
      const y = -straightLen + Math.sin(angle) * curveRadius;
      pts.push(new THREE.Vector3(x, y, 0));
    }

    const path = new THREE.CatmullRomCurve3(pts, true);
    // Extrude thick circular wire along the path
    const radialSegs = K.lodLevel === 0 ? 8 : 6;
    const tubularSegs = K.lodLevel === 0 ? 48 : 32;
    const geo = new THREE.TubeGeometry(path, tubularSegs, L.lThickness * 0.5, radialSegs, true);
    return bakeConvexEdgeHighlight(geo);
  };

  const linkGeo = generateLinkGeometry();

  // Instantiate and space the links, alternating rotation by 90 degrees around Y axis
  for (let i = 0; i < L.numLinks; i++) {
    const link = makeMesh(`chain_link_${i}`, linkGeo, matPrimary);
    const currentY = i * linkStepY + linkStepY * 0.5;
    link.position.set(0, currentY, 0);

    // Alternate orientation
    if (i % 2 === 1) {
      link.rotation.y = Math.PI / 2;
    }
    animGroup.add(link);
  }

  // Top heavy-duty industrial hanger mount block
  const topBracketGeo = bakeConvexEdgeHighlight(K.makeRoundedBox(
    linkW * 1.35, 0.08 * S, linkW * 0.85, 0.016 * S, 1, 2.5
  ));
  const topBracket = makeMesh('chain_top_bracket', topBracketGeo, matHardware);
  topBracket.position.set(0, L.totalH + 0.04 * S, 0);
  animGroup.add(topBracket);

  // Bottom heavy-duty lifting loop
  const bottomRingGeo = bakeConvexEdgeHighlight(
    new THREE.TorusGeometry(linkW * 0.55, L.lThickness * 0.65, 8, 16)
  );
  const bottomRing = makeMesh('chain_bottom_ring', bottomRingGeo, matHardware);
  bottomRing.position.set(0, -0.01 * S, 0);
  bottomRing.rotation.x = Math.PI / 2;
  animGroup.add(bottomRing);

  // Cleanup temporary heavy geometry templates
  linkGeo.dispose();
  topBracketGeo.dispose();
  bottomRingGeo.dispose();

  // Define logical sockets for mounting suspended elements
  addSocket('top_hook', animGroup, [0, L.totalH + 0.08 * S, 0], [0, 0, 0], {
    accepts: ['pickup', 'vfx_impact']
  });
  addSocket('bottom_hook', animGroup, [0, -0.05 * S, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });

  // Setup low-poly analytical dynamic collider bounds
  addAutoCollider(animGroup, {
    name: 'col_chain_body',
    type: 'capsule',
    axis: 'y',
    parentNode: animGroup,
    layer: 'prop'
  });

  return finalizeAsset({
    id: meta.id,
    pack: meta.pack,
    archetype: meta.archetype,
    rigClass: meta.rigClass,
    pivot: meta.pivot,
    shading: meta.shading,
    alignMode: 'bottom-only',
    rigMetrics: {}
  });
}