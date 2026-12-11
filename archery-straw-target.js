// Asset: archery_straw_target | Pack: camping_outdoor | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: static_diorama | Pivot: bottom-center
// Chunky vinyl-chibi A-frame archery range target with coiled straw boss, bullseye decal, stuck arrows, wind pennant & camp lantern.

export const meta = {
  id: 'archery_straw_target',
  name: 'Archery Straw Target',
  pack: 'camping_outdoor',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.78,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'destructible_target', 'night_light_source', 'customizable_colorway'],
  sceneTags: ['archery', 'target', 'straw', 'camping', 'outdoor', 'training', 'medieval', 'range'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    bullseye_impact: 'Center of front bullseye target face for projectile impact or hit VFX',
    top_stack: 'Apex of wooden tripod frame for hanging trophies or status signifiers',
    slot_1: 'Shelf ledge on front crossbar for resting extra arrows or small camp props'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'royal_tourney',
      options: ['royal_tourney', 'ranger_camp', 'gilded_festival']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    targetRadius: {
      type: 'number',
      group: 'proportion',
      default: 0.52,
      min: 0.42,
      max: 0.66,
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
    hasWindFlag: {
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
      max: 1.4,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Royal Tourney Target',
      values: { colorway: 'royal_tourney', accentColor: '', targetRadius: 0.52, arrowCount: 3, hasWindFlag: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Fresh Camp Practice Target',
      values: { colorway: 'ranger_camp', accentColor: '', targetRadius: 0.42, arrowCount: 0, hasWindFlag: false, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Grand Festival Bullseye',
      values: { colorway: 'gilded_festival', accentColor: '', targetRadius: 0.66, arrowCount: 5, hasWindFlag: true, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Night Watch Lantern Target',
      values: { colorway: 'ranger_camp', accentColor: '#FF9E2C', targetRadius: 0.56, arrowCount: 4, hasWindFlag: true, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Wide Bannerless Range Target',
      values: { colorway: 'gilded_festival', accentColor: '#00E5FF', targetRadius: 0.60, arrowCount: 2, hasWindFlag: false, nightMode: false, scale: 0.95 }
    }
  },
  relatedAssets: [
    'wooden_arrow_quiver_stand',
    'archery_range_rack',
    'camp_weapon_dummy',
    'wooden_range_barrier'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, clampInt, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeLatheProfile, makeBeveledExtrude, makeSubdividedSheet,
    makeTaperedTube, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal, bindAutoSkinByAxis,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['royal_tourney', 'ranger_camp', 'gilded_festival'], 'royal_tourney');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const targetRadius = clamp(options.targetRadius, 0.42, 0.66, 0.52);
  const arrowCount = clampInt(options.arrowCount, 0, 5, 3);
  const hasWindFlag = options.hasWindFlag !== undefined ? Boolean(options.hasWindFlag) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.7, 1.4, 1.0);

  setAppliedOptions({
    colorway, accentColor, targetRadius, arrowCount, hasWindFlag, nightMode, scale: scaleVal
  });

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id,
    name: meta.name,
    pack: meta.pack,
    archetype: 'interactive_prop',
    sceneTags: meta.sceneTags,
    colorway
  });

  const PALETTES = {
    royal_tourney:   { straw: '#DFBA63', wood: '#8E5E36', leather: '#5A3A22', iron: '#3A414A', brass: '#D4A24C', cloth: '#C93B4B', fletchAlt: '#FFF6E5', flame: '#FF9E2C' },
    ranger_camp:     { straw: '#CFA85A', wood: '#6E4726', leather: '#4B321E', iron: '#343B44', brass: '#C29345', cloth: '#3B8C5A', fletchAlt: '#F2E5C6', flame: '#FF9E2C' },
    gilded_festival: { straw: '#E8C772', wood: '#9C6B3F', leather: '#633822', iron: '#3E4652', brass: '#E6B84C', cloth: '#2F6FD6', fletchAlt: '#FFF6E5', flame: '#FFB347' }
  };
  const pal = PALETTES[colorway] || PALETTES.royal_tourney;
  const flameHex = resolveHex(accentColor, pal.flame);

  const S = scaleVal;
  const rTarget = targetRadius * S;
  const bossDepth = 0.21 * S;
  const footH = 0.056 * S;
  const standTopY = (0.94 + targetRadius * 1.18) * S;
  const frontFootX = rTarget * 0.86;
  const frontFootZ = 0.24 * S;
  const apexX = 0.055 * S;
  const apexZ = -0.07 * S;
  const rearFootZ = -(0.60 * S + rTarget * 0.65);
  const shelfY = (0.48 + targetRadius * 0.14) * S;
  const tShelf = (shelfY - footH * 0.5) / (standTopY - footH * 0.5);
  const shelfLegX = frontFootX * (1 - tShelf) + apexX * tShelf;
  const shelfLegZ = frontFootZ * (1 - tShelf) + apexZ * tShelf;
  const leanRad = Math.atan2(frontFootZ - apexZ, standTopY - footH * 0.5);
  const rLegBot = 0.044 * S;
  const rLegTop = 0.036 * S;
  const braceY = 0.27 * S;
  const tBrace = (braceY - footH * 0.5) / (standTopY - footH * 0.5);
  const braceFrontX = frontFootX * (1 - tBrace) + apexX * tBrace;
  const braceFrontZ = frontFootZ * (1 - tBrace) + apexZ * tBrace;
  const braceRearZ = rearFootZ * (1 - tBrace) + (apexZ - 0.03 * S) * tBrace;

  const L = strictLayout({
    S, rTarget, bossDepth, footH, standTopY, frontFootX, frontFootZ,
    apexX, apexZ, rearFootZ, shelfY, tShelf, shelfLegX, shelfLegZ,
    leanRad, rLegBot, rLegTop, braceY, braceFrontX, braceFrontZ, braceRearZ,
    arrowCount, hasWindFlag: hasWindFlag ? 1 : 0
  });

  const matStraw = makeMat('mat_straw_boss', 'primary_surface', {
    color: pal.straw,
    roughness: 0.88,
    metalness: 0.0,
    microTexture: true,
    microKind: 'woven_basket',
    weathering: roleProfile.weatheringPreset
  });
  const matWood = makeMat('mat_stand_wood', 'wood_natural', {
    color: pal.wood,
    roughness: 0.74,
    metalness: 0.02,
    microTexture: true,
    microKind: 'wood',
    weathering: roleProfile.weatheringPreset
  });
  const matLeather = makeMat('mat_leather_strap', 'secondary_trim', {
    color: pal.leather,
    roughness: 0.66,
    metalness: 0.04,
    microTexture: true,
    microKind: 'leather'
  });
  const matIron = makeMat('mat_iron_hardware', 'metal_hardware', {
    color: pal.iron,
    roughness: 0.34,
    metalness: 0.54,
    hdrMetalness: 0.86
  });
  const matBrass = makeMat('mat_brass_accent', 'metal_hardware', {
    color: pal.brass,
    roughness: 0.26,
    metalness: 0.56,
    hdrMetalness: 0.90
  });
  const matCloth = makeMat('mat_flag_cloth', 'cloth_accent', {
    color: pal.cloth,
    roughness: 0.78,
    metalness: 0.0,
    side: THREE.DoubleSide,
    microTexture: true,
    microKind: 'cloth_fold'
  });
  const matFletchAlt = makeMat('mat_fletching_alt', 'cloth_accent', {
    color: pal.fletchAlt,
    roughness: 0.72,
    metalness: 0.0,
    side: THREE.DoubleSide
  });
  const matGlass = makeMat('mat_lantern_glass', 'glass_clear', {
    color: '#D8EEFA',
    roughness: 0.10,
    metalness: 0.12,
    transparent: true,
    opacity: 0.36,
    depthWrite: false,
    side: THREE.FrontSide
  });
  const matFlame = makeMat('mat_lantern_core', 'emissive_core', {
    color: flameHex,
    roughness: 0.18,
    metalness: 0.05,
    emissive: flameHex,
    emissiveIntensity: nightMode ? 1.45 : 0.16,
    dayEmissive: flameHex,
    dayEmissiveIntensity: 0.16,
    nightEmissive: flameHex,
    nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.royal_tourney;
    const fHex = rHex(applied.accentColor, p.flame);
    if (matByName.mat_straw_boss) matByName.mat_straw_boss.color.set(p.straw);
    if (matByName.mat_stand_wood) matByName.mat_stand_wood.color.set(p.wood);
    if (matByName.mat_leather_strap) matByName.mat_leather_strap.color.set(p.leather);
    if (matByName.mat_iron_hardware) matByName.mat_iron_hardware.color.set(p.iron);
    if (matByName.mat_brass_accent) matByName.mat_brass_accent.color.set(p.brass);
    if (matByName.mat_flag_cloth) matByName.mat_flag_cloth.color.set(p.cloth);
    if (matByName.mat_fletching_alt) matByName.mat_fletching_alt.color.set(p.fletchAlt);
    if (matByName.mat_lantern_core) {
      matByName.mat_lantern_core.color.set(fHex);
      setDayEmissive(matByName.mat_lantern_core, fHex, 0.16);
      setNightEmissive(matByName.mat_lantern_core, fHex, 1.45);
    }
  });

  // 1. Tripod Stand Ground Shoes & Main Timber Legs
  const footShoeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.115 * S, L.footH, 0.125 * S, 0.014 * S, 2, 2.4, 0.90));
  const footCoords = [
    ['l', L.frontFootX, L.frontFootZ],
    ['r', -L.frontFootX, L.frontFootZ],
    ['rear', 0, L.rearFootZ]
  ];
  for (const [tag, fx, fz] of footCoords) {
    const shoe = makeMesh(`stand_foot_${tag}`, footShoeGeo, matIron);
    shoe.position.set(fx, L.footH * 0.5, fz);
    animGroup.add(shoe);
  }
  footShoeGeo.dispose();

  markNamedPart(makeStrutBetween('stand_leg_l', [L.frontFootX, L.footH * 0.5, L.frontFootZ], [L.apexX, L.standTopY, L.apexZ], [L.rLegBot, L.rLegTop], matWood, { embedA: 0, embedB: 0.02 * S, radialSeg: 10, parent: animGroup }));
  markNamedPart(makeStrutBetween('stand_leg_r', [-L.frontFootX, L.footH * 0.5, L.frontFootZ], [-L.apexX, L.standTopY, L.apexZ], [L.rLegBot, L.rLegTop], matWood, { embedA: 0, embedB: 0.02 * S, radialSeg: 10, parent: animGroup }));
  markNamedPart(makeStrutBetween('stand_leg_rear', [0, L.footH * 0.5, L.rearFootZ], [0, L.standTopY - 0.04 * S, L.apexZ - 0.03 * S], [L.rLegBot * 0.96, L.rLegTop * 0.94], matWood, { embedA: 0, embedB: 0.025 * S, radialSeg: 10, parent: animGroup }));

  // Rear structural spreader braces for back_34 depth
  makeStrutBetween('stand_brace_l', [L.braceFrontX, L.braceY, L.braceFrontZ], [0, L.braceY, L.braceRearZ], [0.024 * S, 0.022 * S], matWood, { embed: 0.02 * S, radialSeg: 8, parent: animGroup });
  makeStrutBetween('stand_brace_r', [-L.braceFrontX, L.braceY, L.braceFrontZ], [0, L.braceY, L.braceRearZ], [0.024 * S, 0.022 * S], matWood, { embed: 0.02 * S, radialSeg: 8, parent: animGroup });

  // Horizontal front support crossbar + iron brackets + rivets
  const shelfW = L.shelfLegX * 2 + 0.24 * S;
  const shelfH = 0.078 * S;
  const shelfD = 0.072 * S;
  const shelfGeo = makeRoundedBox(shelfW, shelfH, shelfD, 0.012 * S, 2, 2.3);
  const shelfMesh = markNamedPart(makeMesh('stand_crossbar', shelfGeo, matWood));
  shelfMesh.position.set(0, L.shelfY, L.shelfLegZ + 0.052 * S);
  shelfMesh.rotation.z = (rand() - 0.5) * 0.014;
  animGroup.add(shelfMesh);
  shelfGeo.dispose();

  const bracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, shelfH + 0.016 * S, shelfD + 0.022 * S, 0.008 * S, 1, 2.6));
  const rivetGeo = new THREE.SphereGeometry(0.011 * S, 8, 6);
  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const br = makeMesh(`shelf_bracket_${tag}`, bracketGeo, matIron);
    br.position.set(sx * L.shelfLegX, L.shelfY, L.shelfLegZ + 0.048 * S);
    animGroup.add(br);

    for (const sy of [-1, 1]) {
      const rv = makeMesh(`shelf_rivet_${tag}_${sy > 0 ? 't' : 'b'}`, rivetGeo, matBrass);
      rv.position.set(sx * L.shelfLegX, L.shelfY + sy * 0.022 * S, L.shelfLegZ + 0.052 * S + shelfD * 0.5 + 0.010 * S);
      animGroup.add(rv);
    }
  }
  bracketGeo.dispose();

  // Apex iron hinge collar, bolts & braided rope lashing
  const apexCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.19 * S, 0.095 * S, 0.145 * S, 0.018 * S, 2, 2.4));
  const apexCap = markNamedPart(makeMesh('stand_apex_cap', apexCapGeo, matIron));
  apexCap.position.set(0, L.standTopY - 0.02 * S, L.apexZ - 0.012 * S);
  animGroup.add(apexCap);
  apexCapGeo.dispose();

  const boltGeo = new THREE.CylinderGeometry(0.016 * S, 0.016 * S, 0.026 * S, 8);
  boltGeo.rotateZ(Math.PI / 2);
  for (const sx of [-1, 1]) {
    const bolt = makeMesh(`apex_bolt_${sx > 0 ? 'l' : 'r'}`, boltGeo, matBrass);
    bolt.position.set(sx * 0.098 * S, L.standTopY - 0.02 * S, L.apexZ - 0.012 * S);
    animGroup.add(bolt);
  }
  boltGeo.dispose();

  const lashPts = [];
  for (let i = 0; i <= 16; i++) {
    const a = (i / 16) * Math.PI * 4;
    const rx = 0.112 * S;
    const rz = 0.085 * S;
    lashPts.push([Math.cos(a) * rx, L.standTopY - 0.088 * S + (i / 16) * 0.048 * S, L.apexZ - 0.01 * S + Math.sin(a) * rz]);
  }
  const lashGeo = makeTaperedTube(lashPts, 0.014 * S, 28, 6, { profile: 'round' });
  const lashMesh = makeMesh('apex_rope_lashing', lashGeo, matLeather);
  animGroup.add(lashMesh);
  lashGeo.dispose();

  // 2. Coiled Straw Target Boss (Zeroed Pivot + Lean Offset Group)
  const targetPivot = markNamedPart(mountPivotAtLocal('target_pivot', animGroup, [0, L.shelfY + shelfH * 0.48, L.shelfLegZ + 0.056 * S], {
    role: 'target_tilt',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-18, 12] }
  }));
  const targetOffset = makeOffsetGroup(targetPivot, 'target_lean_offset', { rot: [-L.leanRad, 0, 0] });

  const halfD = L.bossDepth * 0.5;
  const bossCenterY = L.rTarget + 0.010 * S;
  const bossCenterZ = halfD + 0.008 * S;

  const bossProfile = [
    [0, -halfD],
    [L.rTarget * 0.87, -halfD],
    [L.rTarget * 0.95, -halfD * 0.90],
    [L.rTarget * 0.99, -halfD * 0.62],
    [L.rTarget * 0.975, -halfD * 0.30],
    [L.rTarget * 1.005, 0],
    [L.rTarget * 0.975, halfD * 0.30],
    [L.rTarget * 0.99, halfD * 0.62],
    [L.rTarget * 0.95, halfD * 0.90],
    [L.rTarget * 0.87, halfD],
    [0, halfD]
  ];
  const bossGeo = makeLatheProfile(bossProfile, 36);
  bossGeo.rotateX(Math.PI / 2);
  const bossMesh = markNamedPart(makeMesh('straw_target_boss', bossGeo, matStraw));
  bossMesh.position.set(0, bossCenterY, bossCenterZ);
  targetOffset.add(bossMesh);
  bossGeo.dispose();

  // Twin perimeter braided binding bands around straw drum
  const bandGeo = new THREE.TorusGeometry(L.rTarget * 0.996, 0.015 * S, 8, 32);
  for (const [bIdx, bz] of [[1, -halfD * 0.44], [2, halfD * 0.44]]) {
    const band = makeMesh(`straw_rope_band_${bIdx}`, bandGeo, matLeather);
    band.position.set(0, bossCenterY, bossCenterZ + bz);
    targetOffset.add(band);
  }
  bandGeo.dispose();

  // 4 leather edge cinch straps wrapping straw rim
  const strapGeo = makeRoundedBox(0.052 * S, 0.022 * S, L.bossDepth + 0.024 * S, 0.006 * S, 1, 2.4);
  for (let i = 0; i < 4; i++) {
    const ang = (i * Math.PI) / 2 + Math.PI / 4;
    const strap = makeMesh(`straw_edge_strap_${i + 1}`, strapGeo, matLeather);
    strap.position.set(Math.cos(ang) * (L.rTarget * 0.99), bossCenterY + Math.sin(ang) * (L.rTarget * 0.99), bossCenterZ);
    strap.rotation.z = ang - Math.PI / 2;
    targetOffset.add(strap);
  }
  strapGeo.dispose();

  // Rear wooden reinforcement cross-battens & iron hanging ring (back_34 detail)
  const battenLen = L.rTarget * 1.48;
  const battenHGeo = makeRoundedBox(battenLen, 0.068 * S, 0.028 * S, 0.008 * S, 1, 2.3);
  const battenH = makeMesh('boss_back_batten_h', battenHGeo, matWood);
  battenH.position.set(0, bossCenterY, bossCenterZ - halfD - 0.010 * S);
  targetOffset.add(battenH);
  battenHGeo.dispose();

  const battenVGeo = makeRoundedBox(0.068 * S, battenLen, 0.028 * S, 0.008 * S, 1, 2.3);
  const battenV = makeMesh('boss_back_batten_v', battenVGeo, matWood);
  battenV.position.set(0, bossCenterY, bossCenterZ - halfD - 0.022 * S);
  targetOffset.add(battenV);
  battenVGeo.dispose();

  const rearRing = makeMesh('boss_back_ring', new THREE.TorusGeometry(0.048 * S, 0.011 * S, 8, 16), matIron);
  rearRing.position.set(0, bossCenterY, bossCenterZ - halfD - 0.036 * S);
  targetOffset.add(rearRing);

  // 3. Crisp 512x512 Circular Bullseye Canvas Decal
  const matTargetFace = makeCanvasDecal('mat_target_face_decal', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    const maxR = w * 0.485;
    const rings = [
      { r: 1.00, fill: '#F5E9CE' },
      { r: 0.94, fill: '#EAE0C8' },
      { r: 0.78, fill: '#2B313B' },
      { r: 0.60, fill: '#2D6CDF' },
      { r: 0.41, fill: '#D63845' },
      { r: 0.21, fill: '#F2B83B' },
      { r: 0.07, fill: '#FFD966' }
    ];
    for (const ring of rings) {
      ctx2d.beginPath();
      ctx2d.arc(cx, cy, maxR * ring.r, 0, Math.PI * 2);
      ctx2d.fillStyle = ring.fill;
      ctx2d.fill();
      ctx2d.lineWidth = 4;
      ctx2d.strokeStyle = 'rgba(42, 30, 18, 0.35)';
      ctx2d.stroke();
    }
    // Stitched outer canvas border
    ctx2d.save();
    ctx2d.setLineDash([12, 10]);
    ctx2d.lineWidth = 5;
    ctx2d.strokeStyle = '#6E4726';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, maxR * 0.965, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.restore();
    // Crosshair center tick
    ctx2d.strokeStyle = 'rgba(70, 35, 10, 0.55)';
    ctx2d.lineWidth = 3;
    ctx2d.beginPath();
    ctx2d.moveTo(cx - 14, cy); ctx2d.lineTo(cx + 14, cy);
    ctx2d.moveTo(cx, cy - 14); ctx2d.lineTo(cx, cy + 14);
    ctx2d.stroke();
  }, { width: 512, height: 512, clipCircle: true, roughness: 0.82, metalness: 0.0 });

  const decalDiam = L.rTarget * 2 * 0.78;
  mountSurfaceDecal('target_bullseye_decal', bossMesh, matTargetFace, [decalDiam, decalDiam], {
    face: '+z',
    shape: 'circle',
    surfaceOffset: 0.005 * S,
    parent: targetOffset
  });

  // 4. Stuck Stylized Arrows (Structure Knob: 0..5)
  if (L.arrowCount > 0) {
    const arrowSpecs = [
      { x: 0.02, y: 0.01, rx: 0.06, ry: -0.05, len: 0.44, alt: false },
      { x: -0.26, y: 0.22, rx: 0.11, ry: 0.08, len: 0.42, alt: true },
      { x: 0.28, y: -0.18, rx: 0.04, ry: -0.10, len: 0.43, alt: false },
      { x: 0.34, y: 0.30, rx: 0.13, ry: -0.07, len: 0.40, alt: true },
      { x: -0.36, y: -0.28, rx: 0.07, ry: 0.12, len: 0.41, alt: false }
    ];
    const shaftLenBase = 0.42 * S;
    const shaftGeo = makeLatheProfile([
      [0, -0.06 * S],
      [0.009 * S, -0.055 * S],
      [0.010 * S, shaftLenBase - 0.02 * S],
      [0.012 * S, shaftLenBase],
      [0, shaftLenBase + 0.006 * S]
    ], 8);
    shaftGeo.rotateX(Math.PI / 2);

    const collarGeo = new THREE.CylinderGeometry(0.016 * S, 0.014 * S, 0.018 * S, 8);
    collarGeo.rotateX(Math.PI / 2);

    const vaneGeo = makeBeveledExtrude(
      [[0, 0], [0.095 * S, 0.005 * S], [0.11 * S, 0.036 * S], [0.025 * S, 0.032 * S]],
      0.005 * S, 0.0015 * S, { axis: 'x', bevelSegments: 1 }
    );

    for (let i = 0; i < L.arrowCount; i++) {
      const sp = arrowSpecs[i];
      const arrowGrp = new THREE.Group();
      arrowGrp.name = `stuck_arrow_${i + 1}`;
      arrowGrp.position.set(sp.x * L.rTarget, bossCenterY + sp.y * L.rTarget, bossCenterZ + halfD);
      arrowGrp.rotation.set(sp.rx, sp.ry, 0);
      targetOffset.add(arrowGrp);

      const shaft = makeMesh(`arrow_shaft_${i + 1}`, shaftGeo, matWood);
      arrowGrp.add(shaft);

      const collar = makeMesh(`arrow_ferrule_${i + 1}`, collarGeo, matBrass);
      collar.position.set(0, 0, 0.004 * S);
      arrowGrp.add(collar);

      const vaneMat = sp.alt ? matFletchAlt : matCloth;
      for (let v = 0; v < 3; v++) {
        const vane = makeMesh(`arrow_vane_${i + 1}_${v + 1}`, vaneGeo, vaneMat);
        vane.position.set(0, 0, shaftLenBase - 0.125 * S);
        vane.rotation.z = (v * Math.PI * 2) / 3 + 0.35;
        arrowGrp.add(vane);
      }
    }
    shaftGeo.dispose();
    collarGeo.dispose();
    vaneGeo.dispose();
  }

  // 5. Asymmetric Side Camp Lantern on Forged-Iron Bracket (Localized Night Emissive)
  const tLantern = 0.78;
  const lanternLegX = -(L.frontFootX * (1 - tLantern) + L.apexX * tLantern);
  const lanternLegY = L.footH * 0.5 + (L.standTopY - L.footH * 0.5) * tLantern;
  const lanternLegZ = L.frontFootZ * (1 - tLantern) + L.apexZ * tLantern;
  const lanternHookX = lanternLegX - 0.22 * S;
  const lanternHookY = lanternLegY + 0.04 * S;

  const hookArm = makeStrutBetween('lantern_hook_arm', [lanternLegX, lanternLegY, lanternLegZ], [lanternHookX, lanternHookY, lanternLegZ + 0.03 * S], [0.016 * S, 0.012 * S], matIron, { embedA: 0.025 * S, embedB: 0.008 * S, radialSeg: 8, parent: animGroup });
  markNamedPart(hookArm);
  makeStrutBetween('lantern_hook_brace', [lanternLegX, lanternLegY - 0.11 * S, lanternLegZ], [lanternLegX - 0.11 * S, lanternLegY + 0.015 * S, lanternLegZ + 0.015 * S], [0.012 * S, 0.010 * S], matIron, { embed: 0.015 * S, radialSeg: 6, parent: animGroup });

  const lanternTopY = lanternHookY - 0.055 * S;
  const lanternZ = lanternLegZ + 0.03 * S;
  makeStrutBetween('lantern_chain', [lanternHookX, lanternHookY, lanternZ], [lanternHookX, lanternTopY, lanternZ], [0.008 * S, 0.008 * S], matIron, { embed: 0.01 * S, radialSeg: 6, parent: animGroup });

  const lanternCapGeo = makeLatheProfile([
    [0, 0], [0.022 * S, 0.01 * S], [0.088 * S, -0.028 * S], [0.092 * S, -0.044 * S], [0, -0.044 * S]
  ], 14);
  const lanternCap = markNamedPart(makeMesh('camp_lantern_cap', lanternCapGeo, matBrass));
  lanternCap.position.set(lanternHookX, lanternTopY, lanternZ);
  animGroup.add(lanternCap);
  lanternCapGeo.dispose();

  const lanternBaseGeo = makeLatheProfile([
    [0, 0], [0.076 * S, 0], [0.082 * S, 0.024 * S], [0.068 * S, 0.034 * S], [0, 0.034 * S]
  ], 14);
  const lanternBaseY = lanternTopY - 0.21 * S;
  const lanternBase = makeMesh('camp_lantern_base', lanternBaseGeo, matBrass);
  lanternBase.position.set(lanternHookX, lanternBaseY, lanternZ);
  animGroup.add(lanternBase);
  lanternBaseGeo.dispose();

  const lanternGlassGeo = new THREE.CylinderGeometry(0.058 * S, 0.052 * S, 0.142 * S, 14);
  const lanternGlass = makeMesh('camp_lantern_glass', lanternGlassGeo, matGlass, false);
  lanternGlass.position.set(lanternHookX, lanternBaseY + 0.102 * S, lanternZ);
  animGroup.add(lanternGlass);
  lanternGlassGeo.dispose();

  const flameCoreGeo = makeLatheProfile([
    [0, 0], [0.024 * S, 0.018 * S], [0.022 * S, 0.048 * S], [0.008 * S, 0.078 * S], [0, 0.088 * S]
  ], 10);
  const flameCore = markNamedPart(makeMesh('camp_lantern_core', flameCoreGeo, matFlame, false));
  flameCore.position.set(lanternHookX, lanternBaseY + 0.046 * S, lanternZ);
  animGroup.add(flameCore);
  flameCoreGeo.dispose();

  for (let c = 0; c < 4; c++) {
    const ca = (c * Math.PI) / 2 + Math.PI / 4;
    const rCage = 0.068 * S;
    makeStrutBetween(
      `lantern_cage_${c + 1}`,
      [lanternHookX + Math.cos(ca) * rCage, lanternBaseY + 0.026 * S, lanternZ + Math.sin(ca) * rCage],
      [lanternHookX + Math.cos(ca) * rCage, lanternTopY - 0.038 * S, lanternZ + Math.sin(ca) * rCage],
      [0.006 * S, 0.006 * S],
      matIron,
      { embed: 0.008 * S, radialSeg: 6, parent: animGroup }
    );
  }

  // 6. Optional Top Wind-Vane Pennant Flag (Structure Knob + Skinned Cloth)
  if (hasWindFlag) {
    const poleH = 0.38 * S;
    const poleGeo = makeLatheProfile([
      [0, -0.03 * S], [0.020 * S, -0.02 * S], [0.015 * S, poleH - 0.02 * S], [0.024 * S, poleH], [0, poleH + 0.01 * S]
    ], 10);
    const poleMesh = markNamedPart(makeMesh('wind_flag_pole', poleGeo, matWood));
    poleMesh.position.set(0, L.standTopY + 0.02 * S, L.apexZ - 0.012 * S);
    animGroup.add(poleMesh);
    poleGeo.dispose();

    const finialOrb = makeMesh('wind_flag_finial', new THREE.SphereGeometry(0.030 * S, 10, 8), matBrass);
    finialOrb.position.set(0, L.standTopY + 0.02 * S + poleH + 0.018 * S, L.apexZ - 0.012 * S);
    animGroup.add(finialOrb);

    const flagPivot = markNamedPart(mountPivotAtLocal('flag_pivot', animGroup, [0.012 * S, L.standTopY + poleH - 0.075 * S, L.apexZ - 0.012 * S], {
      role: 'cloth_flag',
      kind: 'rigid_pivot',
      order: 'YXZ',
      axes: ['y', 'z'],
      limitsDeg: { y: [-45, 45], z: [-15, 15] }
    }));

    const flagW = 0.36 * S;
    const flagH = 0.155 * S;
    const flagGeo = makeSubdividedSheet(flagW, flagH, 0.008 * S, {
      segX: 9,
      segY: 3,
      topWidthRatio: 1.0,
      bottomWidthRatio: 0.88,
      curveZ: 0.024 * S,
      pleatAmp: 0.012 * S,
      pleatCount: 2,
      centered: true
    });
    flagGeo.translate(flagW * 0.5, 0, 0);
    const flagRig = bindAutoSkinByAxis('wind_pennant_flag', flagGeo, matCloth, {
      boneCount: 3,
      bonePrefix: 'flag',
      axis: 'x',
      pinRoot: true,
      parent: flagPivot
    });
    if (flagRig && flagRig.mesh) {
      flagRig.mesh.receiveShadow = false;
      markNamedPart(flagRig.mesh);
    }
    flagGeo.dispose();
  }

  rivetGeo.dispose();

  // 7. Standard Sockets & Analytical Colliders
  addSocket('bullseye_impact', targetOffset, [0, bossCenterY, bossCenterZ + halfD + 0.008 * S], [0, 0, 0], {
    accepts: ['projectile', 'vfx_impact']
  });
  addSocket('top_stack', animGroup, [0, L.standTopY + 0.03 * S, L.apexZ - 0.012 * S], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });
  addSocket('slot_1', animGroup, [L.shelfLegX * 0.72, L.shelfY + shelfH * 0.5, L.shelfLegZ + 0.052 * S], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(animGroup, {
    name: 'col_target_stand',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(bossMesh, {
    name: 'col_target_boss',
    type: 'box',
    parentNode: targetOffset,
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