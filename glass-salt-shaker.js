// Asset: glass_salt_shaker | Pack: food_pack | OpenPoly3D V1.0 Recipe
// Description: Procedural Glass Salt Shaker with beveled ridges, metal shaker lid, and internal salt mound.

export const meta = {
  id: 'glass_salt_shaker',
  name: 'Glass Salt Shaker',
  pack: 'food_pack',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.15,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'customizable_colorway', 'food_prop'],
  sceneTags: ['kitchen', 'tabletop', 'dining', 'seasoning', 'prop'],
  region: [],
  cameraPreset: { fov: 32, azimuthDeg: 42, elevationDeg: 20, fillRatio: 0.74 },
  socketDescriptions: {
    slot_1: 'Top of salt shaker shaker holes for tiny steam or seasoning particle VFX'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'clear_glass',
      options: ['clear_glass', 'amber_glass', 'cobalt_blue']
    },
    saltFillRatio: {
      type: 'number',
      group: 'proportion',
      default: 0.65,
      min: 0.10,
      max: 0.95,
      step: 0.05
    },
    heightVal: {
      type: 'number',
      group: 'proportion',
      default: 0.22,
      min: 0.16,
      max: 0.32,
      step: 0.02
    },
    ridgesCount: {
      type: 'number',
      group: 'structure',
      default: 8.0,
      min: 4.0,
      max: 12.0,
      step: 1.0
    },
    hasLid: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    scale: {
      type: 'number',
      group: 'proportion',
      default: 1.0,
      min: 0.8,
      max: 1.5,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Standard Clear Salt Shaker',
      values: { colorway: 'clear_glass', saltFillRatio: 0.65, heightVal: 0.22, ridgesCount: 8.0, hasLid: true, scale: 1.0 }
    },
    compact_min: {
      label: 'Tiny Empty Amber Shaker',
      values: { colorway: 'amber_glass', saltFillRatio: 0.10, heightVal: 0.16, ridgesCount: 6.0, hasLid: true, scale: 0.80 }
    },
    grand_max: {
      label: 'Tall Filled Cobalt Diner Shaker',
      values: { colorway: 'cobalt_blue', saltFillRatio: 0.90, heightVal: 0.32, ridgesCount: 10.0, hasLid: true, scale: 1.35 }
    },
    night_or_state: {
      label: 'Arcane Glowing Amber Shaker',
      values: { colorway: 'amber_glass', saltFillRatio: 0.75, heightVal: 0.24, ridgesCount: 8.0, hasLid: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Wide Flat Hexagonal Jar',
      values: { colorway: 'clear_glass', saltFillRatio: 0.50, heightVal: 0.18, ridgesCount: 6.0, hasLid: false, scale: 1.10 }
    }
  },
  relatedAssets: [
    'glass_pepper_shaker',
    'wooden_salt_cellar',
    'ceramic_dinner_plate',
    'dining_table_set'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout,
    makeOffsetGroup,
    makeMat, makeMesh, makeRoundedBox, makeLatheProfile, makeSmoothBlob, makeFaceted,
    bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['clear_glass', 'amber_glass', 'cobalt_blue'], 'clear_glass');
  const saltFillRatio = clamp(options.saltFillRatio, 0.10, 0.95, 0.65);
  const heightVal = clamp(options.heightVal, 0.16, 0.32, 0.22);
  const ridgesCount = clamp(options.ridgesCount, 4.0, 12.0, 8.0);
  const hasLid = options.hasLid !== undefined ? Boolean(options.hasLid) : true;
  const scaleVal = clamp(options.scale, 0.8, 1.5, 1.0);

  setAppliedOptions({
    colorway, saltFillRatio, heightVal, ridgesCount, hasLid, scale: scaleVal
  });

  const PALETTES = {
    clear_glass: { glass: '#E0F7FA', liquid: '#FFFFFF', metal: '#CFD8DC', accent: '#FFFFFF' },
    amber_glass: { glass: '#FFB74D', liquid: '#FFF3E0', metal: '#B0BEC5', accent: '#FFA000' },
    cobalt_blue: { glass: '#1E88E5', liquid: '#E3F2FD', metal: '#CFD8DC', accent: '#0D47A1' }
  };
  const pal = PALETTES[colorway] || PALETTES.clear_glass;

  const S = scaleVal;
  const baseRadius = 0.065 * S;
  const jarHeight = heightVal * S;
  const neckHeight = jarHeight * 0.82;
  const lidRadius = baseRadius * 0.84;
  const lidHeight = 0.024 * S;
  const L = strictLayout({ S, baseRadius, jarHeight, neckHeight, lidRadius, lidHeight });

  // PBR materials compliant with rules (Glass: FrontSide, transparent, depthWrite: false)
  const matGlass = makeMat('mat_shaker_glass', 'glass_clear', {
    color: pal.glass,
    roughness: 0.12,
    metalness: 0.15,
    transparent: true,
    opacity: 0.42,
    depthWrite: false,
    side: THREE.FrontSide
  });

  const matSalt = makeMat('mat_shaker_salt', 'stone_mineral', {
    color: pal.liquid,
    roughness: 0.86,
    metalness: 0.0,
    surfaceFinish: 'matte'
  });

  const matMetal = makeMat('mat_shaker_metal', 'metal_hardware', {
    color: pal.metal,
    roughness: 0.26,
    metalness: 0.55,
    hdrMetalness: 0.88
  });

  registerStyleUpdater((applied, { matByName }) => {
    const p = PALETTES[applied.colorway] || PALETTES.clear_glass;
    if (matByName.mat_shaker_glass) matByName.mat_shaker_glass.color.set(p.glass);
    if (matByName.mat_shaker_salt) matByName.mat_shaker_salt.color.set(p.liquid);
    if (matByName.mat_shaker_metal) matByName.mat_shaker_metal.color.set(p.metal);
  });

  // Glass Shaker Container Base Profile (watertight solid Lathe Profile)
  const segments = 24;
  const rB = L.baseRadius;
  const hJar = L.jarHeight;
  const rN = rB * 0.72; // Neck taper radius

  // Close base loop with [0, y] endpoints to stay watertight
  const jarProfile = [
    [0.0, 0.0],
    [rB * 0.82, 0.0],
    [rB, hJar * 0.10],
    [rB, hJar * 0.70],
    [rN, hJar * 0.85],
    [rN * 1.04, hJar * 0.90],
    [rN, hJar * 0.96],
    [0.0, hJar * 0.96]
  ];

  const glassGeo = bakeConvexEdgeHighlight(makeLatheProfile(jarProfile, segments));
  const glassMesh = markNamedPart(makeMesh('shaker_glass_body', glassGeo, matGlass));
  glassMesh.position.set(0, 0, 0);
  animGroup.add(glassMesh);

  // Procedural Ribs/Fluting (using rotated beveled rounded boxes aligned with ridgesCount)
  const ridgeGeo = bakeConvexEdgeHighlight(makeRoundedBox(
    0.012 * S,
    hJar * 0.58,
    0.008 * S,
    0.004 * S,
    1,
    2.2
  ));

  for (let i = 0; i < ridgesCount; i++) {
    const angle = (i / ridgesCount) * Math.PI * 2;
    const rOffset = rB * 0.94;
    const ridge = makeMesh(`shaker_glass_ridge_${i}`, ridgeGeo, matGlass);
    ridge.position.set(Math.cos(angle) * rOffset, hJar * 0.40, Math.sin(angle) * rOffset);
    ridge.rotation.y = -angle;
    animGroup.add(ridge);
  }
  ridgeGeo.dispose();

  // Internal Salt Mound
  const saltHeight = hJar * 0.80 * saltFillRatio;
  if (saltHeight > 0.01) {
    const saltGeo = makeSmoothBlob(L.baseRadius * 0.90, {
      wSeg: 12,
      hSeg: 8,
      amp: 0.008 * S,
      freq: 4.0,
      scaleX: 0.94,
      scaleY: (saltHeight / L.baseRadius) * 0.85,
      scaleZ: 0.94,
      seed: 42
    });
    const saltMesh = markNamedPart(makeMesh('shaker_salt_mound', saltGeo, matSalt));
    saltMesh.position.set(0, saltHeight * 0.45, 0);
    animGroup.add(saltMesh);
    saltGeo.dispose();
  }

  // Shaker Cap
  if (hasLid) {
    const lidGroup = makeOffsetGroup(animGroup, 'lid_offset');
    lidGroup.position.set(0, hJar * 0.94, 0);

    const lidProfile = [
      [0.0, 0.0],
      [L.lidRadius, 0.0],
      [L.lidRadius, L.lidHeight * 0.40],
      [L.lidRadius * 0.92, L.lidHeight * 0.65],
      [L.lidRadius * 0.82, L.lidHeight],
      [0.0, L.lidHeight]
    ];

    const lidGeo = bakeConvexEdgeHighlight(makeLatheProfile(lidProfile, segments));
    const lidMesh = markNamedPart(makeMesh('shaker_lid_cap', lidGeo, matMetal));
    lidGroup.add(lidMesh);

    // Shaker Dispenser Holes
    const holeGeo = new THREE.CylinderGeometry(0.0025 * S, 0.0025 * S, 0.001 * S, 6);
    const darkHoleMat = makeMat('mat_dispenser_holes', 'stone_mineral', {
      color: '#1A1A1A',
      roughness: 0.90,
      metalness: 0.0
    });

    for (let hIdx = 0; hIdx < 5; hIdx++) {
      let hx = 0, hz = 0;
      if (hIdx > 0) {
        const hAngle = (hIdx / 4) * Math.PI * 2;
        const hRadius = L.lidRadius * 0.42;
        hx = Math.cos(hAngle) * hRadius;
        hz = Math.sin(hAngle) * hRadius;
      }
      const hole = makeMesh(`shaker_dispenser_hole_${hIdx}`, holeGeo, darkHoleMat);
      hole.position.set(hx, L.lidHeight + 0.0005 * S, hz);
      lidGroup.add(hole);
    }
    holeGeo.dispose();
  }

  addSocket('slot_1', animGroup, [0, L.jarHeight + (hasLid ? L.lidHeight : 0), 0], [0, 0, 0], {
    accepts: ['vfx_status']
  });

  addAutoCollider(animGroup, {
    name: 'col_salt_shaker',
    type: 'capsule',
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