// Asset: archery_butt_target | Pack: camping_outdoor | OpenPoly3D V1.0 Recipe
// Coiled-straw archery butt target on a tilted timber A-frame tripod stand with embedded arrows,
// optional side leather quiver, brass range lantern, and wind pennant.

export const meta = {
  id: 'archery_butt_target',
  name: 'Archery Butt Target',
  pack: 'camping_outdoor',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.85,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'range_target', 'customizable_colorway', 'night_lantern'],
  sceneTags: ['archery', 'target', 'camp', 'outdoor', 'range', 'straw', 'medieval', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    bullseye_impact: 'Center of the front target bullseye for stuck arrows or impact VFX',
    quiver_slot: 'Left tripod leg side mount for an arrow quiver or small range gear',
    top_stack: 'Tripod apex mount for wind pennants, markers, or status VFX'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'tournament_straw',
      options: ['tournament_straw', 'ranger_forest', 'royal_guild']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    targetRadius: {
      type: 'number',
      group: 'proportion',
      default: 0.56,
      min: 0.42,
      max: 0.72,
      step: 0.04
    },
    arrowCount: {
      type: 'number',
      group: 'structure',
      default: 3,
      min: 0,
      max: 5,
      step: 1
    },
    hasQuiverAndLantern: {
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
      min: 0.75,
      max: 1.35,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Tournament Straw Butt',
      values: { colorway: 'tournament_straw', accentColor: '', targetRadius: 0.56, arrowCount: 3, hasQuiverAndLantern: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Fresh Practice Target',
      values: { colorway: 'ranger_forest', accentColor: '', targetRadius: 0.44, arrowCount: 0, hasQuiverAndLantern: false, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Grand Guild Champion Butt',
      values: { colorway: 'royal_guild', accentColor: '', targetRadius: 0.68, arrowCount: 5, hasQuiverAndLantern: true, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Night Range Lantern Butt',
      values: { colorway: 'ranger_forest', accentColor: '#FF9E2C', targetRadius: 0.56, arrowCount: 2, hasQuiverAndLantern: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Stripped Field Target',
      values: { colorway: 'tournament_straw', accentColor: '#C93B4B', targetRadius: 0.60, arrowCount: 4, hasQuiverAndLantern: false, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'wooden_bow_rack',
    'archery_quiver_stand',
    'camp_range_lantern_post',
    'hay_bale_stack'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, clampInt, pick, resolveHex, strictLayout, lodSeg,
    inferSpatialPropRoleProfile,
    makeGroup, makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeLatheProfile, makeTaperedTube, makeBeveledExtrude,
    makeSubdividedSheet, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['tournament_straw', 'ranger_forest', 'royal_guild'], 'tournament_straw');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const targetRadius = clamp(options.targetRadius, 0.42, 0.72, 0.56);
  const arrowCount = clampInt(options.arrowCount, 0, 5, 3);
  const hasQuiverAndLantern = options.hasQuiverAndLantern !== undefined ? Boolean(options.hasQuiverAndLantern) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, targetRadius, arrowCount, hasQuiverAndLantern, nightMode, scale: scaleVal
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
    tournament_straw: {
      straw: '#D8B76E', wood: '#915F35', woodDark: '#6B4323', leather: '#5E3B23',
      rope: '#B28F58', iron: '#3B424C', brass: '#D6A44B',
      cloth: '#C93B4B', fletch: '#F5EFE2', glow: '#FF9E2C'
    },
    ranger_forest: {
      straw: '#CEAE65', wood: '#7C5432', woodDark: '#563921', leather: '#4B3220',
      rope: '#9F8050', iron: '#353C45', brass: '#C99B48',
      cloth: '#347A50', fletch: '#E6D4A8', glow: '#FFAD42'
    },
    royal_guild: {
      straw: '#DFC179', wood: '#6F4428', woodDark: '#4D2E1B', leather: '#4E2C1E',
      rope: '#BA9862', iron: '#343B47', brass: '#E2B352',
      cloth: '#2F63B8', fletch: '#F2C14E', glow: '#FFB13B'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.tournament_straw;
  const clothHex = resolveHex(accentColor, pal.cloth);
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const rButt = targetRadius * S;
  const buttThick = 0.24 * S;
  const rLegBase = 0.038 * S;
  const rLegTop = 0.031 * S;
  const footH = 0.045 * S;
  const standApexY = (0.58 + targetRadius * 2.18) * S;
  const apexZ = -0.14 * S;
  const frontFootX = (targetRadius * 0.90 + 0.14) * S;
  const frontFootZ = 0.25 * S;
  const rearFootZ = -0.78 * S;
  const apexSpreadX = 0.052 * S;
  const planeTiltRad = Math.atan2(frontFootZ - apexZ, standApexY);
  const buttCenterY = (0.46 + targetRadius * 1.02) * S;
  const planeZAtButt = frontFootZ + (apexZ - frontFootZ) * (buttCenterY / standApexY);
  const buttCenterZ = planeZAtButt + (rLegBase * 0.85 + buttThick * 0.44) / Math.cos(planeTiltRad);
  const ledgeY = buttCenterY - rButt * 0.94;
  const rArrow = 0.0075 * S;
  const rQuiver = 0.068 * S;
  const rLantern = 0.072 * S;

  const L = strictLayout({
    S, rButt, buttThick, rLegBase, rLegTop, footH,
    standApexY, apexZ, frontFootX, frontFootZ, rearFootZ, apexSpreadX,
    planeTiltRad, buttCenterY, planeZAtButt, buttCenterZ, ledgeY,
    rArrow, rQuiver, rLantern, arrowCount, hasQuiverAndLantern
  });

  const planeZAtY = (y) => L.frontFootZ + (L.apexZ - L.frontFootZ) * (y / L.standApexY);
  const legXAtY = (y) => L.frontFootX + (L.apexSpreadX - L.frontFootX) * (y / L.standApexY);
  const rearZAtY = (y) => L.rearFootZ + (L.apexZ - L.rearFootZ) * (y / L.standApexY);

  const matStraw = makeMat('mat_target_straw', 'cloth_accent', {
    color: pal.straw, roughness: 0.88, metalness: 0.0,
    microKind: 'woven_basket', normalScale: 1.15, weathering: roleProfile.weatheringPreset
  });
  const matRope = makeMat('mat_target_rope', 'cloth_accent', {
    color: pal.rope, roughness: 0.86, metalness: 0.0, microKind: 'woven_basket', normalScale: 0.95
  });
  const matWood = makeMat('mat_stand_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.74, metalness: 0.02, weathering: roleProfile.weatheringPreset
  });
  const matWoodDark = makeMat('mat_stand_wood_dark', 'wood_natural', {
    color: pal.woodDark, roughness: 0.78, metalness: 0.02
  });
  const matLeather = makeMat('mat_target_leather', 'secondary_trim', {
    color: pal.leather, roughness: 0.68, metalness: 0.04, microKind: 'leather', normalScale: 0.85
  });
  const matCloth = makeMat('mat_target_cloth', 'cloth_accent', {
    color: clothHex, roughness: 0.80, metalness: 0.0, microKind: 'cloth_fold', normalScale: 0.80
  });
  const matFletch = makeMat('mat_arrow_fletch', 'cloth_accent', {
    color: pal.fletch, roughness: 0.76, metalness: 0.0, microKind: 'cloth_fold'
  });
  const matIron = makeMat('mat_target_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.30, metalness: 0.56, hdrMetalness: 0.88
  });
  const matBrass = makeMat('mat_target_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
  });
  const matGlass = makeMat('mat_lantern_glass', 'glass_clear', {
    color: '#DDF0FA', roughness: 0.12, metalness: 0.10,
    transparent: true, opacity: 0.34, depthWrite: false
  });
  const matLanternCore = makeMat('mat_lantern_core', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.10,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.22,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.65,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.tournament_straw;
    const cHex = rHex(applied.accentColor, p.cloth);
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_target_straw) matByName.mat_target_straw.color.set(p.straw);
    if (matByName.mat_target_rope) matByName.mat_target_rope.color.set(p.rope);
    if (matByName.mat_stand_wood) matByName.mat_stand_wood.color.set(p.wood);
    if (matByName.mat_stand_wood_dark) matByName.mat_stand_wood_dark.color.set(p.woodDark);
    if (matByName.mat_target_leather) matByName.mat_target_leather.color.set(p.leather);
    if (matByName.mat_target_cloth) matByName.mat_target_cloth.color.set(cHex);
    if (matByName.mat_arrow_fletch) matByName.mat_arrow_fletch.color.set(p.fletch);
    if (matByName.mat_target_iron) matByName.mat_target_iron.color.set(p.iron);
    if (matByName.mat_target_brass) matByName.mat_target_brass.color.set(p.brass);
    if (matByName.mat_lantern_core) {
      matByName.mat_lantern_core.color.set(gHex);
      setDayEmissive(matByName.mat_lantern_core, gHex, 0.22);
      setNightEmissive(matByName.mat_lantern_core, gHex, 1.65);
    }
  });

  // 1. Timber A-Frame Tripod Stand & Grounded Foot Shoes
  const standGroup = markNamedPart(makeGroup('stand_tripod_frame'));
  animGroup.add(standGroup);

  const footShoeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, L.footH, 0.11 * S, 0.014 * S, 2, 2.5));
  const footCoords = [
    ['l', L.frontFootX, L.frontFootZ],
    ['r', -L.frontFootX, L.frontFootZ],
    ['rear', 0, L.rearFootZ]
  ];
  for (const [tag, fx, fz] of footCoords) {
    const shoe = makeMesh(`stand_foot_${tag}`, footShoeGeo, matIron);
    shoe.position.set(fx, L.footH * 0.5, fz);
    standGroup.add(shoe);
  }
  footShoeGeo.dispose();

  const legL = markNamedPart(makeStrutBetween(
    'stand_leg_l',
    [L.frontFootX, L.footH * 0.65, L.frontFootZ],
    [L.apexSpreadX, L.standApexY, L.apexZ],
    [L.rLegBase, L.rLegTop], matWood,
    { embedA: 0.02 * S, embedB: 0.025 * S, radialSeg: 8, parent: standGroup }
  ));
  const legR = markNamedPart(makeStrutBetween(
    'stand_leg_r',
    [-L.frontFootX, L.footH * 0.65, L.frontFootZ],
    [-L.apexSpreadX, L.standApexY, L.apexZ],
    [L.rLegBase, L.rLegTop], matWood,
    { embedA: 0.02 * S, embedB: 0.025 * S, radialSeg: 8, parent: standGroup }
  ));
  const legRear = markNamedPart(makeStrutBetween(
    'stand_leg_rear',
    [0, L.footH * 0.65, L.rearFootZ],
    [0, L.standApexY - 0.018 * S, L.apexZ - 0.032 * S],
    [L.rLegBase * 0.96, L.rLegTop * 0.96], matWoodDark,
    { embedA: 0.02 * S, embedB: 0.03 * S, radialSeg: 8, parent: standGroup }
  ));
  void legL; void legR; void legRear;

  // Apex forged iron yoke collar & hinge bolt
  const apexCollarGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.19 * S, 0.095 * S, 0.13 * S, 0.018 * S, 2, 2.4));
  const apexCollar = markNamedPart(makeMesh('stand_apex_collar', apexCollarGeo, matIron));
  apexCollar.position.set(0, L.standApexY - 0.015 * S, L.apexZ - 0.012 * S);
  standGroup.add(apexCollar);
  apexCollarGeo.dispose();

  const apexBoltGeo = new THREE.CylinderGeometry(0.016 * S, 0.016 * S, 0.23 * S, 8);
  const apexBolt = makeMesh('stand_apex_bolt', apexBoltGeo, matBrass);
  apexBolt.rotation.z = Math.PI * 0.5;
  apexBolt.position.set(0, L.standApexY - 0.015 * S, L.apexZ - 0.012 * S);
  standGroup.add(apexBolt);
  apexBoltGeo.dispose();

  // Horizontal target support ledge & twin carved stop-pegs
  const ledgeHalfW = legXAtY(L.ledgeY) + 0.09 * S;
  const ledgeZ = planeZAtY(L.ledgeY) + L.rLegBase * 0.95;
  const ledgeGeo = bakeConvexEdgeHighlight(makeRoundedBox(ledgeHalfW * 2, 0.068 * S, 0.088 * S, 0.012 * S, 2, 2.4));
  const ledgeMesh = markNamedPart(makeMesh('stand_ledge_beam', ledgeGeo, matWoodDark));
  ledgeMesh.position.set(0, L.ledgeY, ledgeZ);
  ledgeMesh.rotation.x = -L.planeTiltRad;
  standGroup.add(ledgeMesh);
  ledgeGeo.dispose();

  const pegGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, 0.056 * S, 0.17 * S, 0.010 * S, 2, 2.4));
  for (const [sideTag, sx] of [['l', 1], ['r', -1]]) {
    const peg = makeMesh(`stand_stop_peg_${sideTag}`, pegGeo, matWood);
    peg.position.set(sx * L.rButt * 0.44, L.ledgeY + 0.022 * S, ledgeZ + 0.085 * S);
    peg.rotation.x = -L.planeTiltRad;
    standGroup.add(peg);
  }
  pegGeo.dispose();

  // Lower front spreader bar & rear diagonal tension braces (back_34 engineering detail)
  const lowBarY = L.ledgeY * 0.46;
  const lowBarX = legXAtY(lowBarY);
  const lowBarZ = planeZAtY(lowBarY);
  const rearMidZ = rearZAtY(lowBarY);
  makeStrutBetween(
    'stand_spreader_front',
    [lowBarX, lowBarY, lowBarZ],
    [-lowBarX, lowBarY, lowBarZ],
    [0.022 * S, 0.022 * S], matWoodDark,
    { embedA: 0.025 * S, embedB: 0.025 * S, radialSeg: 8, parent: standGroup }
  );
  makeStrutBetween(
    'stand_brace_rear_l',
    [lowBarX * 0.85, lowBarY, lowBarZ],
    [0, lowBarY + 0.05 * S, rearMidZ],
    [0.018 * S, 0.018 * S], matWoodDark,
    { embedA: 0.02 * S, embedB: 0.025 * S, radialSeg: 8, parent: standGroup }
  );
  makeStrutBetween(
    'stand_brace_rear_r',
    [-lowBarX * 0.85, lowBarY, lowBarZ],
    [0, lowBarY + 0.05 * S, rearMidZ],
    [0.018 * S, 0.018 * S], matWoodDark,
    { embedA: 0.02 * S, embedB: 0.025 * S, radialSeg: 8, parent: standGroup }
  );

  // 2. Tilted Coiled-Straw Target Butt Assembly
  const targetAssembly = markNamedPart(makeGroup('target_butt_assembly'));
  targetAssembly.position.set(0, L.buttCenterY, L.buttCenterZ);
  targetAssembly.rotation.x = -L.planeTiltRad;
  animGroup.add(targetAssembly);

  const halfT = L.buttThick * 0.5;
  const rCap = L.rButt * 0.90;
  const strawProfile = [
    [0, -halfT],
    [rCap, -halfT],
    [L.rButt * 0.97, -halfT * 0.86],
    [L.rButt * 1.005, -halfT * 0.56],
    [L.rButt * 0.978, -halfT * 0.34],
    [L.rButt * 1.015, 0],
    [L.rButt * 0.978, halfT * 0.34],
    [L.rButt * 1.005, halfT * 0.56],
    [L.rButt * 0.97, halfT * 0.86],
    [rCap, halfT],
    [0, halfT]
  ];
  const buttGeo = makeLatheProfile(strawProfile, lodSeg(28, 16), null, 42);
  const buttMesh = markNamedPart(makeMesh('target_straw_butt', buttGeo, matStraw));
  buttMesh.rotation.x = Math.PI * 0.5;
  targetAssembly.add(buttMesh);
  buttGeo.dispose();

  // Perimeter braided hemp rope bands around the straw cylinder
  const ropeGeo = new THREE.TorusGeometry(L.rButt * 0.992, 0.018 * S, 8, lodSeg(28, 16));
  for (const [ri, rz] of [[1, -halfT * 0.35], [2, halfT * 0.35]]) {
    const rope = makeMesh(`target_rope_band_${ri}`, ropeGeo, matRope);
    rope.position.set(0, 0, rz);
    targetAssembly.add(rope);
  }
  ropeGeo.dispose();

  // Rear timber cross-slats behind the straw butt for strong back_34 readability
  const backSlatGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.rButt * 1.38, 0.062 * S, 0.026 * S, 0.006 * S, 1, 2.6));
  for (const [si, sy] of [[1, L.rButt * 0.38], [2, -L.rButt * 0.38]]) {
    const slat = makeMesh(`target_back_slat_${si}`, backSlatGeo, matWoodDark);
    slat.position.set(0, sy, -halfT - 0.008 * S);
    targetAssembly.add(slat);
  }
  backSlatGeo.dispose();

  // Twin leather binding straps + brass buckles securing the butt to the stand
  const buckleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.046 * S, 0.036 * S, 0.018 * S, 0.006 * S, 1, 2.8));
  for (const [sideTag, sx] of [['l', 1], ['r', -1]]) {
    const strapX = sx * L.rButt * 0.50;
    const strapYMax = Math.sqrt(Math.max(0.01, L.rButt * L.rButt - strapX * strapX)) * 0.99;
    const strapPts = [
      [strapX, -strapYMax - 0.012 * S, -halfT - 0.022 * S],
      [strapX, 0, -halfT - 0.026 * S],
      [strapX, strapYMax + 0.012 * S, -halfT - 0.022 * S],
      [strapX, strapYMax + 0.016 * S, 0],
      [strapX, strapYMax + 0.012 * S, halfT + 0.012 * S],
      [strapX, strapYMax * 0.78, halfT + 0.010 * S]
    ];
    const strapGeo = makeTaperedTube(strapPts, 0.022 * S, 14, 6, {
      profile: 'strap', aspect: 0.34, normalHint: [0, 0, 1]
    });
    const strap = makeMesh(`target_leather_strap_${sideTag}`, strapGeo, matLeather);
    targetAssembly.add(strap);
    strapGeo.dispose();

    const buckle = makeMesh(`target_strap_buckle_${sideTag}`, buckleGeo, matBrass);
    buckle.position.set(strapX, strapYMax * 0.86, halfT + 0.010 * S);
    targetAssembly.add(buckle);
  }
  buckleGeo.dispose();

  // 3. 512px Circular Archery Target Face Decal (clipCircle: true, shape: 'circle')
  const matTargetFace = makeCanvasDecal('mat_target_face_decal', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    const rMax = w * 0.485;
    const rings = [
      [1.00, '#F4ECE0'],
      [0.82, '#2B3038'],
      [0.64, '#2F6FD6'],
      [0.45, '#C93B4B'],
      [0.25, '#F2C14E'],
      [0.10, '#FFD966']
    ];
    for (const [frac, col] of rings) {
      ctx2d.beginPath();
      ctx2d.arc(cx, cy, rMax * frac, 0, Math.PI * 2);
      ctx2d.fillStyle = col;
      ctx2d.fill();
      ctx2d.lineWidth = 3;
      ctx2d.strokeStyle = 'rgba(30,24,18,0.42)';
      ctx2d.stroke();
    }
    // Inner bullseye crosshair & subtle canvas weave grain
    ctx2d.strokeStyle = 'rgba(42,32,20,0.55)';
    ctx2d.lineWidth = 2.5;
    ctx2d.beginPath();
    ctx2d.moveTo(cx - 10, cy);
    ctx2d.lineTo(cx + 10, cy);
    ctx2d.moveTo(cx, cy - 10);
    ctx2d.lineTo(cx, cy + 10);
    ctx2d.stroke();

    ctx2d.strokeStyle = 'rgba(90,70,45,0.09)';
    ctx2d.lineWidth = 1;
    for (let i = 16; i < w; i += 14) {
      ctx2d.beginPath();
      ctx2d.moveTo(i, 0);
      ctx2d.lineTo(i, h);
      ctx2d.stroke();
      ctx2d.beginPath();
      ctx2d.moveTo(0, i);
      ctx2d.lineTo(w, i);
      ctx2d.stroke();
    }
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rMax * 0.96, 0, Math.PI * 2);
    ctx2d.setLineDash([10, 8]);
    ctx2d.strokeStyle = 'rgba(92,64,36,0.48)';
    ctx2d.lineWidth = 3;
    ctx2d.stroke();
    ctx2d.setLineDash([]);
  }, { width: 512, height: 512, clipCircle: true, transparent: true, roughness: 0.84, metalness: 0.0 });

  const faceDiam = L.rButt * 1.62;
  mountSurfaceDecal('target_face_decal', buttMesh, matTargetFace, [faceDiam, faceDiam], {
    face: '+z',
    shape: 'circle',
    surfaceOffset: 0.0045 * S,
    parent: targetAssembly
  });

  // 4 chunky brass corner target-pins holding the target face onto the straw
  const pinGeo = new THREE.SphereGeometry(0.015 * S, 8, 6);
  const pinR = faceDiam * 0.455;
  for (let pi = 0; pi < 4; pi++) {
    const ang = Math.PI * 0.25 + pi * Math.PI * 0.5;
    const pin = makeMesh(`target_face_pin_${pi + 1}`, pinGeo, matBrass);
    pin.position.set(Math.cos(ang) * pinR, Math.sin(ang) * pinR, halfT + 0.005 * S);
    targetAssembly.add(pin);
  }
  pinGeo.dispose();

  // 4. Embedded Arrows (structure knob: arrowCount 0..5)
  const vaneGeo = makeBeveledExtrude(
    [[0, 0], [0.095 * S, 0.028 * S], [0.115 * S, 0.004 * S], [0.015 * S, -0.003 * S]],
    0.004 * S, 0.0012 * S, { axis: 'z', bevelSegments: 1 }
  );
  const ferruleGeo = new THREE.CylinderGeometry(L.rArrow * 1.35, L.rArrow * 1.20, 0.026 * S, 8);
  const nockGeo = new THREE.CylinderGeometry(L.rArrow * 1.18, L.rArrow * 0.92, 0.022 * S, 8);

  const arrowSpecs = [
    [0.03, 0.04, 0.05, -0.04, 0.50],
    [-0.18, 0.14, -0.06, 0.07, 0.48],
    [0.24, -0.15, 0.08, 0.05, 0.52],
    [-0.12, -0.26, -0.04, -0.07, 0.49],
    [0.32, 0.22, 0.09, -0.05, 0.47]
  ];

  for (let ai = 0; ai < L.arrowCount; ai++) {
    const [nx, ny, tiltX, tiltY, lenBase] = arrowSpecs[ai];
    const arrowLen = lenBase * S;
    const arrowGroup = markNamedPart(makeGroup(`embedded_arrow_${ai + 1}`));
    arrowGroup.position.set(nx * L.rButt, ny * L.rButt, halfT - 0.055 * S);
    arrowGroup.rotation.set(
      tiltX + (rand() - 0.5) * 0.04,
      tiltY + (rand() - 0.5) * 0.04,
      rand() * Math.PI * 2
    );
    targetAssembly.add(arrowGroup);

    makeStrutBetween(
      `arrow_shaft_${ai + 1}`,
      [0, 0, 0],
      [0, 0, arrowLen],
      [L.rArrow, L.rArrow * 0.88], matWood,
      { embedA: 0.01 * S, embedB: 0.0, radialSeg: 7, parent: arrowGroup }
    );

    const ferrule = makeMesh(`arrow_ferrule_${ai + 1}`, ferruleGeo, matIron);
    ferrule.rotation.x = Math.PI * 0.5;
    ferrule.position.set(0, 0, 0.062 * S);
    arrowGroup.add(ferrule);

    const nock = makeMesh(`arrow_nock_${ai + 1}`, nockGeo, matBrass);
    nock.rotation.x = Math.PI * 0.5;
    nock.position.set(0, 0, arrowLen + 0.004 * S);
    arrowGroup.add(nock);

    for (let vi = 0; vi < 3; vi++) {
      const vane = makeMesh(`arrow_${ai + 1}_vane_${vi + 1}`, vaneGeo, vi === 0 ? matCloth : matFletch);
      const vAng = (vi * Math.PI * 2) / 3;
      vane.position.set(0, 0, arrowLen - 0.135 * S);
      vane.rotation.set(0, -Math.PI * 0.5, 0);
      const vaneHolder = makeGroup(`arrow_${ai + 1}_vane_holder_${vi + 1}`);
      vaneHolder.rotation.z = vAng;
      vaneHolder.add(vane);
      arrowGroup.add(vaneHolder);
    }
  }
  vaneGeo.dispose();
  ferruleGeo.dispose();
  nockGeo.dispose();

  // 5. Hero Asymmetric Accessories (structure knob: hasQuiverAndLantern)
  if (L.hasQuiverAndLantern) {
    // A. Left-side slung leather arrow quiver with 3 spare arrows
    const quiverY = L.buttCenterY * 0.72;
    const quiverX = legXAtY(quiverY) + L.rLegBase + L.rQuiver * 0.72;
    const quiverZ = planeZAtY(quiverY) + 0.02 * S;
    const quiverGroup = markNamedPart(makeGroup('side_arrow_quiver'));
    quiverGroup.position.set(quiverX, quiverY, quiverZ);
    quiverGroup.rotation.set(-L.planeTiltRad * 0.65, 0, -0.22);
    standGroup.add(quiverGroup);

    const quiverProfile = [
      [0, -0.22 * S],
      [L.rQuiver * 0.72, -0.22 * S],
      [L.rQuiver * 0.82, -0.16 * S],
      [L.rQuiver * 0.94, 0.08 * S],
      [L.rQuiver * 1.04, 0.21 * S],
      [L.rQuiver * 0.88, 0.21 * S],
      [L.rQuiver * 0.76, 0.12 * S],
      [0, 0.10 * S]
    ];
    const quiverGeo = makeLatheProfile(quiverProfile, lodSeg(18, 12), null, 38);
    const quiverMesh = makeMesh('quiver_body', quiverGeo, matLeather);
    quiverGroup.add(quiverMesh);
    quiverGeo.dispose();

    const qRimGeo = new THREE.TorusGeometry(L.rQuiver * 1.02, 0.011 * S, 8, 18);
    const qRim = makeMesh('quiver_brass_rim', qRimGeo, matBrass);
    qRim.rotation.x = Math.PI * 0.5;
    qRim.position.set(0, 0.195 * S, 0);
    quiverGroup.add(qRim);
    qRimGeo.dispose();

    // Leather hanger bridge anchoring quiver solidly to the left tripod leg
    makeStrutBetween(
      'quiver_mount_strap',
      [legXAtY(quiverY + 0.12 * S), quiverY + 0.12 * S, planeZAtY(quiverY + 0.12 * S)],
      [quiverX - 0.02 * S, quiverY + 0.10 * S, quiverZ],
      [0.014 * S, 0.014 * S], matLeather,
      { embedA: 0.02 * S, embedB: 0.02 * S, radialSeg: 6, parent: standGroup }
    );

    // 3 spare arrows protruding from the quiver mouth
    const spareFletchGeo = makeRoundedBox(0.028 * S, 0.085 * S, 0.008 * S, 0.003 * S, 1, 2.4);
    const spareOffsets = [
      [-0.020 * S, 0.015 * S, 0.08, -0.05],
      [0.022 * S, -0.012 * S, -0.06, 0.07],
      [0.002 * S, 0.024 * S, 0.03, 0.06]
    ];
    for (let si = 0; si < spareOffsets.length; si++) {
      const [sx, sz, rx, rz] = spareOffsets[si];
      const spGroup = makeGroup(`quiver_spare_arrow_${si + 1}`);
      spGroup.position.set(sx, 0.11 * S, sz);
      spGroup.rotation.set(rx, si * 1.1, rz);
      quiverGroup.add(spGroup);
      makeStrutBetween(
        `spare_shaft_${si + 1}`,
        [0, 0, 0],
        [0, 0.25 * S, 0],
        [L.rArrow * 0.95, L.rArrow * 0.85], matWood,
        { embedA: 0.04 * S, embedB: 0.0, radialSeg: 6, parent: spGroup }
      );
      const spFletch = makeMesh(`spare_fletch_${si + 1}`, spareFletchGeo, si === 0 ? matCloth : matFletch);
      spFletch.position.set(0, 0.21 * S, 0);
      spGroup.add(spFletch);
    }
    spareFletchGeo.dispose();

    // B. Right-side forged iron hook & hanging brass range lantern
    const hookY = L.standApexY * 0.78;
    const hookLegX = -legXAtY(hookY);
    const hookLegZ = planeZAtY(hookY);
    const lanternX = hookLegX - 0.16 * S;
    const lanternTopY = hookY + 0.035 * S;

    const hookPts = [
      [hookLegX + 0.015 * S, hookY - 0.02 * S, hookLegZ],
      [hookLegX - 0.07 * S, hookY + 0.045 * S, hookLegZ + 0.02 * S],
      [lanternX, lanternTopY + 0.035 * S, hookLegZ + 0.04 * S],
      [lanternX, lanternTopY, hookLegZ + 0.04 * S]
    ];
    const hookGeo = makeTaperedTube(hookPts, 0.011 * S, 12, 7);
    const hookMesh = markNamedPart(makeMesh('lantern_iron_hook', hookGeo, matIron));
    standGroup.add(hookMesh);
    hookGeo.dispose();

    const lanternGroup = markNamedPart(makeGroup('range_lantern'));
    lanternGroup.position.set(lanternX, lanternTopY - 0.13 * S, hookLegZ + 0.04 * S);
    standGroup.add(lanternGroup);

    const lanternBaseGeo = makeLatheProfile([
      [0, -0.095 * S], [L.rLantern * 0.82, -0.095 * S], [L.rLantern * 0.98, -0.072 * S],
      [L.rLantern * 0.86, -0.055 * S], [0, -0.055 * S]
    ], 12, null, 35);
    lanternGroup.add(makeMesh('lantern_base', lanternBaseGeo, matBrass));
    lanternBaseGeo.dispose();

    const lanternCapGeo = makeLatheProfile([
      [0, 0.055 * S], [L.rLantern * 1.08, 0.055 * S], [L.rLantern * 0.74, 0.095 * S],
      [L.rLantern * 0.34, 0.118 * S], [0, 0.125 * S]
    ], 12, null, 35);
    lanternGroup.add(makeMesh('lantern_cap', lanternCapGeo, matBrass));
    lanternCapGeo.dispose();

    const bailRing = makeMesh('lantern_bail_ring', new THREE.TorusGeometry(0.020 * S, 0.005 * S, 6, 12), matIron);
    bailRing.position.set(0, 0.132 * S, 0);
    lanternGroup.add(bailRing);

    const globeGeo = new THREE.CylinderGeometry(L.rLantern * 0.74, L.rLantern * 0.66, 0.118 * S, 10);
    lanternGroup.add(makeMesh('lantern_glass_globe', globeGeo, matGlass, false));
    globeGeo.dispose();

    const coreGeo = new THREE.OctahedronGeometry(L.rLantern * 0.34, 1);
    const coreMesh = markNamedPart(makeMesh('lantern_flame_core', coreGeo, matLanternCore, false));
    coreMesh.position.set(0, -0.004 * S, 0);
    lanternGroup.add(coreMesh);
    coreGeo.dispose();

    for (let ci = 0; ci < 4; ci++) {
      const cAng = ci * Math.PI * 0.5 + Math.PI * 0.25;
      const cx = Math.cos(cAng) * L.rLantern * 0.82;
      const cz = Math.sin(cAng) * L.rLantern * 0.82;
      makeStrutBetween(
        `lantern_guard_${ci + 1}`,
        [cx, -0.068 * S, cz],
        [cx, 0.064 * S, cz],
        [0.006 * S, 0.006 * S], matIron,
        { embedA: 0.01 * S, embedB: 0.01 * S, radialSeg: 6, parent: lanternGroup }
      );
    }

    // C. Apex wind-pennant finial & fluttering range flag
    const poleH = 0.28 * S;
    makeStrutBetween(
      'apex_pennant_pole',
      [0, L.standApexY + 0.01 * S, L.apexZ - 0.012 * S],
      [0, L.standApexY + poleH, L.apexZ - 0.012 * S],
      [0.012 * S, 0.009 * S], matIron,
      { embedA: 0.03 * S, embedB: 0.0, radialSeg: 8, parent: standGroup }
    );
    const finialBall = makeMesh('apex_finial_orb', new THREE.SphereGeometry(0.022 * S, 10, 8), matBrass);
    finialBall.position.set(0, L.standApexY + poleH + 0.012 * S, L.apexZ - 0.012 * S);
    standGroup.add(finialBall);

    const pennantGeo = makeSubdividedSheet(0.28 * S, 0.11 * S, 0.008 * S, {
      segX: 8, segY: 3, topWidthRatio: 1.0, bottomWidthRatio: 0.55,
      curveZ: 0.035 * S, pleatAmp: 0.009 * S, pleatCount: 2, centered: false
    });
    const pennantMesh = markNamedPart(makeMesh('apex_wind_pennant', pennantGeo, matCloth));
    pennantMesh.position.set(0.006 * S, L.standApexY + poleH - 0.018 * S, L.apexZ - 0.012 * S);
    pennantMesh.rotation.y = -0.35;
    standGroup.add(pennantMesh);
    pennantGeo.dispose();
  }

  // 6. Strongly-Bound Sockets & Analytical Colliders
  addSocket('bullseye_impact', targetAssembly, [0, 0, halfT + 0.008 * S], [0, 0, 0], {
    accepts: ['projectile', 'vfx_impact']
  });
  addSocket('quiver_slot', standGroup, [legXAtY(L.buttCenterY * 0.72) + L.rLegBase, L.buttCenterY * 0.72, planeZAtY(L.buttCenterY * 0.72)], [0, Math.PI * 0.5, 0], {
    accepts: ['ammo_quiver', 'prop_small']
  });
  addSocket('top_stack', standGroup, [0, L.standApexY + (L.hasQuiverAndLantern ? 0.31 * S : 0.04 * S), L.apexZ - 0.012 * S], [0, 0, 0], {
    accepts: ['vfx_status', 'prop_small']
  });

  addAutoCollider(targetAssembly, {
    name: 'col_target_butt',
    type: 'box',
    parentNode: targetAssembly,
    layer: 'prop'
  });
  addAutoCollider(standGroup, {
    name: 'col_stand_frame',
    type: 'box',
    parentNode: standGroup,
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