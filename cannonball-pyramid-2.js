// Asset: cannonball_pyramid | Pack: destructible_debris | OpenPoly3D V1.0 Recipe
// Stacked cast-iron cannonball pyramid in a riveted oak shot garland with optional powder keg & brass deck lantern.

export const meta = {
  id: 'cannonball_pyramid',
  name: 'Cannonball Pyramid',
  pack: 'destructible_debris',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.68,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'ammo_supply', 'destructible_prop', 'customizable_colorway'],
  sceneTags: ['cannonball', 'pyramid', 'ordnance', 'pirate', 'naval', 'fortress', 'ammo', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Apex of the cannonball pyramid for status VFX, sparks, or a marker pennant',
    slot_1: 'Front-left deck clearance for a small pickup, powder horn, or fuse bundle',
    slot_2: 'Rear-right deck clearance for a rammer, swab, or spare tool pickup'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'naval_iron',
      options: ['naval_iron', 'corsair_brass', 'arcane_obsidian']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    tiers: {
      type: 'integer',
      group: 'structure',
      default: 3,
      min: 2,
      max: 4,
      step: 1
    },
    ballRadius: {
      type: 'number',
      group: 'proportion',
      default: 0.11,
      min: 0.08,
      max: 0.14,
      step: 0.01
    },
    hasSideGear: {
      type: 'boolean',
      group: 'structure',
      default: true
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
      min: 0.7,
      max: 1.35,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Naval 18-Pdr Shot Stack',
      values: { colorway: 'naval_iron', accentColor: '', tiers: 3, ballRadius: 0.11, hasSideGear: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Deck Rack',
      values: { colorway: 'naval_iron', accentColor: '', tiers: 2, ballRadius: 0.08, hasSideGear: false, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Grand Corsair Battery',
      values: { colorway: 'corsair_brass', accentColor: '', tiers: 4, ballRadius: 0.14, hasSideGear: true, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Night Watch Arcane Shot',
      values: { colorway: 'arcane_obsidian', accentColor: '#00E5FF', tiers: 3, ballRadius: 0.11, hasSideGear: true, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Tall Brass Siege Stack',
      values: { colorway: 'corsair_brass', accentColor: '#FF9E2C', tiers: 4, ballRadius: 0.10, hasSideGear: false, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'wooden_powder_keg',
    'naval_deck_cannon',
    'ironbound_ammo_crate',
    'brass_ship_lantern'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, clampInt, pick, resolveHex, rand, strictLayout,
    inferSpatialPropRoleProfile,
    makeGroup, makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube,
    makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['naval_iron', 'corsair_brass', 'arcane_obsidian'], 'naval_iron');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const tiers = clampInt(options.tiers, 2, 4, 3);
  const ballRadiusOpt = clamp(options.ballRadius, 0.08, 0.14, 0.11);
  const hasSideGear = options.hasSideGear !== undefined ? Boolean(options.hasSideGear) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.7, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, tiers, ballRadius: ballRadiusOpt, hasSideGear, nightMode, scale: scaleVal
  });

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id,
    name: meta.name,
    pack: meta.pack,
    archetype: meta.archetype,
    sceneTags: meta.sceneTags,
    colorway
  });

  const PALETTES = {
    naval_iron:      { iron: '#3A424D', wood: '#8C5D34', brass: '#D4A24C', darkIron: '#2A3038', rope: '#C9A978', ember: '#FF9E2C' },
    corsair_brass:   { iron: '#433C38', wood: '#6E4325', brass: '#E3B652', darkIron: '#362D28', rope: '#D4B788', ember: '#FF7A2F' },
    arcane_obsidian: { iron: '#2B2B3A', wood: '#4D454E', brass: '#98A8BC', darkIron: '#212430', rope: '#9E96A8', ember: '#00E5FF' }
  };
  const pal = PALETTES[colorway] || PALETTES.naval_iron;
  const emberHex = resolveHex(accentColor, pal.ember);

  const S = scaleVal;
  const rBall = ballRadiusOpt * S;
  const ballStep = rBall * 1.98;
  const dHoriz = ballStep * Math.SQRT1_2;
  const layerDy = Math.sqrt(Math.max(0.0004, (rBall * 1.97) ** 2 - dHoriz ** 2));

  const innerW = (tiers - 1) * ballStep + rBall * 2.02;
  const railW = 0.072 * S;
  const cribW = innerW + railW * 2;
  const cribD = cribW;
  const footH = 0.032 * S;
  const cribH = 0.118 * S;
  const recessDepth = cribH * 0.56;
  const floorY = footH + cribH - recessDepth;
  const ballBaseY = floorY + rBall - 0.010 * S;
  const apexCenterY = ballBaseY + (tiers - 1) * layerDy;
  const apexTopY = apexCenterY + rBall;

  const rKeg = 0.138 * S;
  const kegH = 0.33 * S;
  const cribOuterHalfW = cribW * 0.5 + 0.022 * S;
  const kegX = -(cribOuterHalfW + rKeg + 0.034 * S);
  const kegZ = cribD * 0.22;

  const rLantern = 0.092 * S;
  const lanternH = 0.27 * S;
  const lanternX = cribOuterHalfW + rLantern + 0.036 * S;
  const lanternZ = cribD * 0.26;

  const L = strictLayout({
    S, tiers, rBall, ballStep, layerDy,
    innerW, railW, cribW, cribD, footH, cribH, recessDepth, floorY,
    ballBaseY, apexCenterY, apexTopY,
    rKeg, kegH, cribOuterHalfW, kegX, kegZ,
    rLantern, lanternH, lanternX, lanternZ
  });

  const smooth = roleProfile.smoothness || 2.45;
  const weather = roleProfile.weatheringPreset || 'subtle';

  const matIron = makeMat('mat_iron_ball', 'primary_surface', {
    color: pal.iron, roughness: 0.42, metalness: 0.54, hdrMetalness: 0.86,
    microKind: 'metal', weathering: weather
  });
  const matWood = makeMat('mat_crib_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.78, metalness: 0.02,
    microKind: 'wood', weathering: weather
  });
  const matBrass = makeMat('mat_brass_trim', 'metal_hardware', {
    color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matDarkIron = makeMat('mat_dark_iron', 'secondary_trim', {
    color: pal.darkIron, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.84,
    microKind: 'metal', weathering: weather
  });
  const matRope = makeMat('mat_hemp_rope', 'cloth_accent', {
    color: pal.rope, roughness: 0.88, metalness: 0.01,
    microKind: 'woven_basket'
  });
  const matGlass = makeMat('mat_lantern_glass', 'glass_clear', {
    color: '#BCE6FF', roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.36, depthWrite: false, side: THREE.FrontSide
  });
  const matEmissive = makeMat('mat_ember_core', 'emissive_core', {
    color: emberHex, roughness: 0.14, metalness: 0.10,
    emissive: emberHex, emissiveIntensity: nightMode ? 1.45 : 0.20,
    dayEmissive: emberHex, dayEmissiveIntensity: 0.20,
    nightEmissive: emberHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.naval_iron;
    const eHex = rHex(applied.accentColor, p.ember);
    if (matByName.mat_iron_ball) matByName.mat_iron_ball.color.set(p.iron);
    if (matByName.mat_crib_wood) matByName.mat_crib_wood.color.set(p.wood);
    if (matByName.mat_brass_trim) matByName.mat_brass_trim.color.set(p.brass);
    if (matByName.mat_dark_iron) matByName.mat_dark_iron.color.set(p.darkIron);
    if (matByName.mat_hemp_rope) matByName.mat_hemp_rope.color.set(p.rope);
    if (matByName.mat_ember_core) {
      matByName.mat_ember_core.color.set(eHex);
      setDayEmissive(matByName.mat_ember_core, eHex, 0.20);
      setNightEmissive(matByName.mat_ember_core, eHex, 1.45);
    }
  });

  // 1. Primary Timber Shot Garland (Hollow Recessed Crib + Corner Skids)
  const cribGroup = markNamedPart(makeGroup('shot_garland_crib'));
  animGroup.add(cribGroup);

  const cribGeo = makeRecessedPanel(L.cribW, L.cribH, L.cribD, L.railW, L.recessDepth, 0.014 * S, { upAxis: '+y' });
  const cribMesh = markNamedPart(makeMesh('crib_body', cribGeo, matWood));
  cribMesh.position.set(0, L.footH + L.cribH * 0.5, 0);
  cribGroup.add(cribMesh);
  cribGeo.dispose();

  const footGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.115 * S, L.footH, 0.115 * S, 0.010 * S, 1, smooth));
  const skidGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, L.footH * 0.86, L.cribD - 0.18 * S, 0.008 * S, 1, smooth));
  const bracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.062 * S, L.cribH + 0.010 * S, 0.062 * S, 0.010 * S, 1, smooth));
  const rivetGeo = new THREE.SphereGeometry(0.011 * S, 8, 6);

  for (const sx of [-1, 1]) {
    const skid = makeMesh(`crib_skid_${sx > 0 ? 'l' : 'r'}`, skidGeo, matDarkIron);
    skid.position.set(sx * (L.cribW * 0.5 - 0.058 * S), L.footH * 0.43, 0);
    cribGroup.add(skid);

    for (const sz of [-1, 1]) {
      const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
      const foot = makeMesh(`crib_foot_${tag}`, footGeo, matDarkIron);
      foot.position.set(sx * (L.cribW * 0.5 - 0.058 * S), L.footH * 0.5, sz * (L.cribD * 0.5 - 0.058 * S));
      cribGroup.add(foot);

      const bracket = makeMesh(`corner_bracket_${tag}`, bracketGeo, matDarkIron);
      bracket.position.set(sx * (L.cribW * 0.5 - 0.018 * S), L.footH + L.cribH * 0.5, sz * (L.cribD * 0.5 - 0.018 * S));
      cribGroup.add(bracket);

      const rivZ = makeMesh(`rivet_z_${tag}`, rivetGeo, matBrass);
      rivZ.position.set(sx * (L.cribW * 0.5 - 0.016 * S), L.footH + L.cribH * 0.66, sz * (L.cribD * 0.5 + 0.014 * S));
      cribGroup.add(rivZ);

      const rivX = makeMesh(`rivet_x_${tag}`, rivetGeo, matBrass);
      rivX.position.set(sx * (L.cribW * 0.5 + 0.014 * S), L.footH + L.cribH * 0.66, sz * (L.cribD * 0.5 - 0.016 * S));
      cribGroup.add(rivX);
    }
  }
  footGeo.dispose(); skidGeo.dispose(); bracketGeo.dispose();

  // Side Carrying Rings & Staple Plates
  const plateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.018 * S, 0.052 * S, 0.088 * S, 0.005 * S, 1, smooth));
  const ringGeo = new THREE.TorusGeometry(0.036 * S, 0.009 * S, 8, 14);
  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const staple = makeMesh(`carry_plate_${tag}`, plateGeo, matDarkIron);
    staple.position.set(sx * (L.cribW * 0.5 + 0.006 * S), L.footH + L.cribH * 0.52, 0);
    cribGroup.add(staple);

    const ring = makeMesh(`carry_ring_${tag}`, ringGeo, matBrass);
    ring.rotation.y = Math.PI * 0.5;
    ring.position.set(sx * (L.cribW * 0.5 + 0.018 * S), L.footH + L.cribH * 0.44, 0);
    cribGroup.add(ring);
  }
  plateGeo.dispose();

  // Front Brass Ordnance Plaque + Canvas Decal (+Z)
  const plaqueW = Math.min(L.cribW * 0.48, 0.28 * S);
  const plaqueH = L.cribH * 0.62;
  const plaqueGeo = bakeConvexEdgeHighlight(makeRoundedBox(plaqueW, plaqueH, 0.016 * S, 0.005 * S, 1, smooth));
  const frontPlaque = markNamedPart(makeMesh('front_ordnance_plaque', plaqueGeo, matBrass));
  frontPlaque.position.set(0, L.footH + L.cribH * 0.52, L.cribD * 0.5 + 0.006 * S);
  cribGroup.add(frontPlaque);
  plaqueGeo.dispose();

  for (const sx of [-1, 1]) {
    const pRiv = makeMesh(`plaque_rivet_${sx > 0 ? 'l' : 'r'}`, rivetGeo, matDarkIron);
    pRiv.position.set(sx * (plaqueW * 0.42), L.footH + L.cribH * 0.52, L.cribD * 0.5 + 0.015 * S);
    cribGroup.add(pRiv);
  }

  const caliberLabel = L.rBall / S >= 0.125 ? '24-PDR SHOT' : (L.rBall / S <= 0.095 ? '9-PDR SHOT' : '18-PDR SHOT');
  const matPlaqueDecal = makeCanvasDecal('mat_ordnance_plaque_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#2B2218';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#E3B652';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#F5D67B';
    ctx2d.font = 'bold 28px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText(caliberLabel, w * 0.5, h * 0.52, w - 36);
  }, { width: 256, height: 96, roughness: 0.34, metalness: 0.25 });
  mountSurfaceDecal('front_plaque_stencil', frontPlaque, matPlaqueDecal, [plaqueW * 0.86, plaqueH * 0.78], {
    face: '+z',
    surfaceOffset: 0.0045 * S,
    parent: cribGroup
  });

  // Back-3/4 Detail (-Z Rear Inspection Plate, Tie-Down Shackle & Lashing Rope)
  const rearPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(plaqueW * 0.72, plaqueH * 0.85, 0.016 * S, 0.005 * S, 1, smooth));
  const rearPlate = makeMesh('rear_inspection_plate', rearPlateGeo, matDarkIron);
  rearPlate.position.set(0, L.footH + L.cribH * 0.52, -(L.cribD * 0.5 + 0.006 * S));
  cribGroup.add(rearPlate);
  rearPlateGeo.dispose();

  const rearRing = makeMesh('rear_tiedown_shackle', ringGeo, matBrass);
  rearRing.position.set(0, L.footH + L.cribH * 0.44, -(L.cribD * 0.5 + 0.020 * S));
  cribGroup.add(rearRing);
  ringGeo.dispose();
  rivetGeo.dispose();

  // 2. Stacked Cast-Iron Cannonball Pyramid (Analytical Square Close-Packing)
  const pyramidGroup = markNamedPart(makeGroup('cannonball_stack'));
  animGroup.add(pyramidGroup);

  const ballGeo = new THREE.SphereGeometry(L.rBall, 14, 10);
  const seamGeo = new THREE.TorusGeometry(L.rBall * 0.995, 0.0045 * S, 6, 16);
  let ballIdx = 0;

  for (let layer = 0; layer < L.tiers; layer++) {
    const count = L.tiers - layer;
    const yCenter = L.ballBaseY + layer * L.layerDy;
    const offsetHalf = (count - 1) * 0.5 * L.ballStep;

    for (let ix = 0; ix < count; ix++) {
      for (let iz = 0; iz < count; iz++) {
        ballIdx++;
        const bx = ix * L.ballStep - offsetHalf;
        const bz = iz * L.ballStep - offsetHalf;
        const ball = makeMesh(`cannonball_t${layer + 1}_${ballIdx}`, ballGeo, matIron);
        ball.position.set(bx, yCenter, bz);
        ball.rotation.set((rand() - 0.5) * 0.6, rand() * Math.PI * 2, (rand() - 0.5) * 0.6);
        pyramidGroup.add(ball);

        if (layer === L.tiers - 1) {
          const apexSeam = makeMesh('apex_cast_seam', seamGeo, matDarkIron);
          apexSeam.position.set(bx, yCenter, bz);
          apexSeam.rotation.set(Math.PI * 0.5, 0, 0);
          pyramidGroup.add(apexSeam);
        }
      }
    }
  }
  ballGeo.dispose();
  seamGeo.dispose();

  // Apex Brass Fuse Plug & Glowing Ordnance Collar (Top-Down Focal Accent)
  const apexCollarGeo = new THREE.TorusGeometry(L.rBall * 0.34, 0.011 * S, 8, 16);
  const apexCollar = markNamedPart(makeMesh('apex_fuse_collar', apexCollarGeo, matBrass));
  apexCollar.rotation.x = Math.PI * 0.5;
  apexCollar.position.set(0, L.apexTopY - 0.006 * S, 0);
  pyramidGroup.add(apexCollar);
  apexCollarGeo.dispose();

  const apexRuneGeo = new THREE.TorusGeometry(L.rBall * 0.24, 0.007 * S, 6, 14);
  const apexRune = makeMesh('apex_ember_ring', apexRuneGeo, matEmissive, false);
  apexRune.rotation.x = Math.PI * 0.5;
  apexRune.position.set(0, L.apexTopY + 0.002 * S, 0);
  pyramidGroup.add(apexRune);
  apexRuneGeo.dispose();

  const apexPlugGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rBall * 0.19, 0)));
  const apexPlug = makeMesh('apex_brass_plug', apexPlugGeo, matBrass);
  apexPlug.position.set(0, L.apexTopY + 0.010 * S, 0);
  pyramidGroup.add(apexPlug);
  apexPlugGeo.dispose();

  // 3. Optional Side Deck Gear (Powder Keg + Brass Deck Lantern + Coiled Hemp Rope)
  const kegColliders = [];
  const lanternColliders = [];

  if (hasSideGear) {
    const kegGroup = markNamedPart(makeGroup('side_powder_keg'));
    animGroup.add(kegGroup);

    const kegProfile = [
      [0, 0],
      [L.rKeg * 0.80, 0],
      [L.rKeg * 0.85, 0.016 * S],
      [L.rKeg * 0.96, L.kegH * 0.26],
      [L.rKeg, L.kegH * 0.50],
      [L.rKeg * 0.96, L.kegH * 0.74],
      [L.rKeg * 0.85, L.kegH - 0.016 * S],
      [L.rKeg * 0.80, L.kegH],
      [L.rKeg * 0.72, L.kegH],
      [L.rKeg * 0.70, L.kegH - 0.022 * S],
      [0, L.kegH - 0.022 * S]
    ];
    const kegGeo = makeLatheProfile(kegProfile, 16);
    const kegMesh = markNamedPart(makeMesh('powder_keg_body', kegGeo, matWood));
    kegMesh.position.set(L.kegX, 0, L.kegZ);
    kegGroup.add(kegMesh);
    kegGeo.dispose();

    const hoopSpecs = [
      [1, L.kegH * 0.16, L.rKeg * 0.925],
      [2, L.kegH * 0.50, L.rKeg * 1.006],
      [3, L.kegH * 0.84, L.rKeg * 0.925]
    ];
    for (const [hi, hy, hr] of hoopSpecs) {
      const hoopGeo = new THREE.TorusGeometry(hr, 0.009 * S, 8, 18);
      const hoop = makeMesh(`keg_hoop_${hi}`, hoopGeo, matDarkIron);
      hoop.rotation.x = Math.PI * 0.5;
      hoop.position.set(L.kegX, hy, L.kegZ);
      kegGroup.add(hoop);
      hoopGeo.dispose();
    }

    const bungGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, 0], [0.022 * S, 0], [0.026 * S, 0.028 * S], [0, 0.028 * S]
    ], 10));
    const bung = makeMesh('keg_cork_bung', bungGeo, matRope);
    bung.position.set(L.kegX, L.kegH - 0.024 * S, L.kegZ);
    kegGroup.add(bung);
    bungGeo.dispose();

    const fusePts = [
      [L.kegX, L.kegH - 0.002 * S, L.kegZ],
      [L.kegX + 0.015 * S, L.kegH + 0.045 * S, L.kegZ + 0.018 * S],
      [L.kegX + 0.048 * S, L.kegH + 0.068 * S, L.kegZ + 0.042 * S],
      [L.kegX + 0.072 * S, L.kegH + 0.052 * S, L.kegZ + 0.058 * S]
    ];
    const fuseGeo = makeTaperedTube(fusePts, [0.008 * S, 0.0075 * S, 0.007 * S, 0.006 * S], 10, 6, { capEnds: true });
    const fuseMesh = makeMesh('keg_fuse_cord', fuseGeo, matRope);
    kegGroup.add(fuseMesh);
    fuseGeo.dispose();

    const sparkGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.016 * S, 0)));
    const spark = makeMesh('keg_fuse_ember', sparkGeo, matEmissive, false);
    spark.position.set(L.kegX + 0.074 * S, L.kegH + 0.051 * S, L.kegZ + 0.060 * S);
    kegGroup.add(spark);
    sparkGeo.dispose();

    const matKegDecal = makeCanvasDecal('mat_powder_keg_decal', (ctx2d, w, h) => {
      ctx2d.fillStyle = '#2B1F16';
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.strokeStyle = '#FF9E2C';
      ctx2d.lineWidth = 6;
      ctx2d.strokeRect(8, 8, w - 16, h - 16);
      ctx2d.fillStyle = '#FFE0A3';
      ctx2d.font = 'bold 26px sans-serif';
      ctx2d.textAlign = 'center';
      ctx2d.textBaseline = 'middle';
      ctx2d.fillText('POWDER', w * 0.5, h * 0.52, w - 32);
    }, { width: 192, height: 96, roughness: 0.52, metalness: 0.08 });
    mountSurfaceDecal('keg_front_stencil', kegMesh, matKegDecal, [L.rKeg * 1.12, L.kegH * 0.28], {
      face: '+z',
      offsetUV: [0, 0.048 * S],
      surfaceOffset: 0.0045 * S,
      conformToSurface: 'auto',
      parent: kegGroup
    });
    kegColliders.push(kegGroup);

    // Brass Deck Lantern (+X, +Z side)
    const lanternGroup = markNamedPart(makeGroup('side_deck_lantern'));
    animGroup.add(lanternGroup);

    const lBaseGeo = makeLatheProfile([
      [0, 0],
      [L.rLantern, 0],
      [L.rLantern * 0.95, 0.022 * S],
      [L.rLantern * 0.76, 0.048 * S],
      [L.rLantern * 0.70, 0.058 * S],
      [0, 0.058 * S]
    ], 14);
    const lBase = makeMesh('lantern_base', lBaseGeo, matBrass);
    lBase.position.set(L.lanternX, 0, L.lanternZ);
    lanternGroup.add(lBase);
    lBaseGeo.dispose();

    const glassH = L.lanternH * 0.48;
    const glassY = 0.056 * S + glassH * 0.5;
    const glassGeo = new THREE.CylinderGeometry(L.rLantern * 0.62, L.rLantern * 0.66, glassH, 12, 1, false);
    const glassMesh = makeMesh('lantern_glass', glassGeo, matGlass, false);
    glassMesh.position.set(L.lanternX, glassY, L.lanternZ);
    lanternGroup.add(glassMesh);
    glassGeo.dispose();

    const flameGeo = makeFaceted(new THREE.OctahedronGeometry(L.rLantern * 0.32, 1));
    const flameMesh = markNamedPart(makeMesh('lantern_ember_core', flameGeo, matEmissive, false));
    flameMesh.scale.set(0.85, 1.35, 0.85);
    flameMesh.position.set(L.lanternX, glassY, L.lanternZ);
    lanternGroup.add(flameMesh);
    flameGeo.dispose();

    const capY = 0.054 * S + glassH;
    const lCapGeo = makeLatheProfile([
      [0, 0],
      [L.rLantern * 0.86, 0],
      [L.rLantern * 0.92, 0.016 * S],
      [L.rLantern * 0.60, 0.054 * S],
      [L.rLantern * 0.30, 0.076 * S],
      [L.rLantern * 0.24, 0.092 * S],
      [0, 0.098 * S]
    ], 14);
    const lCap = makeMesh('lantern_cap', lCapGeo, matBrass);
    lCap.position.set(L.lanternX, capY, L.lanternZ);
    lanternGroup.add(lCap);
    lCapGeo.dispose();

    for (let gi = 0; gi < 4; gi++) {
      const ang = (gi * Math.PI) * 0.5 + Math.PI * 0.25;
      const gx = L.lanternX + Math.cos(ang) * L.rLantern * 0.74;
      const gz = L.lanternZ + Math.sin(ang) * L.rLantern * 0.74;
      makeStrutBetween(
        `lantern_guard_${gi + 1}`,
        [gx, 0.048 * S, gz],
        [gx, capY + 0.008 * S, gz],
        0.0065 * S,
        matDarkIron,
        { embed: 0.008 * S, radialSeg: 6, parent: lanternGroup }
      );
    }

    const bailGeo = new THREE.TorusGeometry(L.rLantern * 0.46, 0.007 * S, 6, 14, Math.PI);
    const bail = makeMesh('lantern_handle_bail', bailGeo, matDarkIron);
    bail.position.set(L.lanternX, capY + 0.088 * S, L.lanternZ);
    lanternGroup.add(bail);
    bailGeo.dispose();
    lanternColliders.push(lanternGroup);

    // Coiled Hemp Rope tucked cleanly behind rear-left corner (-Z)
    const ropeX = L.cribW * 0.28;
    const ropeZ = -(L.cribD * 0.5 + 0.085 * S);
    const rCoil = 0.064 * S;
    const coilGeo = new THREE.TorusGeometry(rCoil, 0.016 * S, 8, 16);
    for (let ci = 0; ci < 2; ci++) {
      const coil = makeMesh(`rear_rope_coil_${ci + 1}`, coilGeo, matRope);
      coil.rotation.x = Math.PI * 0.5;
      coil.position.set(ropeX, 0.016 * S + ci * 0.026 * S, ropeZ);
      animGroup.add(coil);
    }
    coilGeo.dispose();
  }

  // 4. Sockets & Colliders
  addSocket('top_stack', animGroup, [0, L.apexTopY + 0.018 * S, 0], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });
  addSocket('slot_1', animGroup, [L.cribOuterHalfW + 0.12 * S, 0, -L.cribD * 0.28], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });
  addSocket('slot_2', animGroup, [-(L.cribOuterHalfW + 0.12 * S), 0, -L.cribD * 0.28], [0, 0, 0], {
    accepts: ['tool', 'pickup']
  });

  addAutoCollider([cribGroup, pyramidGroup], {
    name: 'col_cannonball_pyramid',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  if (kegColliders.length > 0) {
    addAutoCollider(kegColliders, {
      name: 'col_powder_keg',
      type: 'box',
      parentNode: animGroup,
      layer: 'prop'
    });
  }
  if (lanternColliders.length > 0) {
    addAutoCollider(lanternColliders, {
      name: 'col_deck_lantern',
      type: 'box',
      parentNode: animGroup,
      layer: 'prop'
    });
  }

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