// Asset: cafe_hanging_lamp | Pack: lighting_lamps | OpenPoly3D V1.0 Recipe
export const meta = {
  id: 'cafe_hanging_lamp',
  name: 'Cafe Hanging Lamp',
  pack: 'lighting_lamps',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'ceiling',
    clearanceRadius: 0.42,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['ceiling_luminaire', 'day_night_emissive', 'customizable_colorway'],
  sceneTags: ['cafe', 'coffee', 'lamp', 'pendant', 'lighting', 'cozy', 'artisan', 'interior'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Ceiling canopy anchor point for beam or ceiling attachment',
    interior_socket: 'Center of bulb chamber for warm light or floating moth VFX',
    slot_1: 'Underside center anchor for light cone VFX or hanging charm'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'bistro_cream',
      options: ['bistro_cream', 'espresso_bronze', 'sage_enamel']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    cordLength: {
      type: 'number',
      group: 'proportion',
      default: 0.62,
      min: 0.35,
      max: 1.05,
      step: 0.05
    },
    shadeStyle: {
      type: 'select',
      group: 'structure',
      default: 'dome_caged',
      options: ['dome_caged', 'pleated_bell', 'industrial_wide']
    },
    hasPullChain: {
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
      label: 'Bistro Cream Caged',
      values: { colorway: 'bistro_cream', accentColor: '', cordLength: 0.62, shadeStyle: 'dome_caged', hasPullChain: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Sage Bell',
      values: { colorway: 'sage_enamel', accentColor: '', cordLength: 0.35, shadeStyle: 'pleated_bell', hasPullChain: false, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Grand Espresso Wide',
      values: { colorway: 'espresso_bronze', accentColor: '', cordLength: 1.00, shadeStyle: 'industrial_wide', hasPullChain: true, nightMode: false, scale: 1.30 }
    },
    night_or_state: {
      label: 'Evening Cafe Glow',
      values: { colorway: 'bistro_cream', accentColor: '#FF9E2C', cordLength: 0.72, shadeStyle: 'dome_caged', hasPullChain: true, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Industrial Sage Hood',
      values: { colorway: 'sage_enamel', accentColor: '#FFD166', cordLength: 0.50, shadeStyle: 'industrial_wide', hasPullChain: false, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'cafe_espresso_machine',
    'cafe_bistro_table',
    'cafe_chalkboard_menu',
    'cafe_wall_sconce'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, lodSeg,
    inferSpatialPropRoleProfile, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeLatheProfile, makeTaperedTube,
    makeBeveledExtrude, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['bistro_cream', 'espresso_bronze', 'sage_enamel'], 'bistro_cream');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const cordLength = clamp(options.cordLength, 0.35, 1.05, 0.62);
  const shadeStyle = pick(options.shadeStyle, ['dome_caged', 'pleated_bell', 'industrial_wide'], 'dome_caged');
  const hasPullChain = options.hasPullChain !== undefined ? Boolean(options.hasPullChain) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, cordLength, shadeStyle, hasPullChain, nightMode, scale: scaleVal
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
    bistro_cream:    { shade: '#F2E7D3', inner: '#FFF7E8', wood: '#8A5630', brass: '#D4A24C', iron: '#3C424C', cord: '#4E3A2A', glow: '#FF9E2C' },
    espresso_bronze: { shade: '#4A3528', inner: '#F8E9D0', wood: '#6A4024', brass: '#DFA952', iron: '#2F333B', cord: '#382B22', glow: '#FFB347' },
    sage_enamel:     { shade: '#6E8F78', inner: '#F7F3E6', wood: '#96643A', brass: '#D8A64E', iron: '#3A414A', cord: '#574A3E', glow: '#FFD166' }
  };
  const pal = PALETTES[colorway] || PALETTES.bistro_cream;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const rShade = (shadeStyle === 'industrial_wide' ? 0.30 : shadeStyle === 'pleated_bell' ? 0.22 : 0.245) * S;
  const shadeH = (shadeStyle === 'industrial_wide' ? 0.175 : shadeStyle === 'pleated_bell' ? 0.255 : 0.215) * S;
  const rNeck = 0.044 * S;
  const neckH = 0.088 * S;
  const cordLen = cordLength * S;
  const rCanopy = 0.092 * S;
  const canopyH = 0.054 * S;
  const rCord = 0.010 * S;
  const rBulb = 0.048 * S;
  const rCage = rShade * 0.72;
  const cageDrop = shadeStyle === 'dome_caged' ? 0.095 * S : 0;
  const shadeRimY = 0.14 * S;
  const shadeTopY = shadeRimY + shadeH;
  const neckTopY = shadeTopY + neckH;
  const cordTopY = neckTopY + cordLen;
  const ceilingY = cordTopY + canopyH;
  const bulbCenterLocalY = (shadeRimY + shadeH * 0.30) - cordTopY;
  const shadeRimLocalY = shadeRimY - cordTopY;
  const shadeTopLocalY = shadeTopY - cordTopY;
  const neckTopLocalY = neckTopY - cordTopY;
  const rFinial = 0.017 * S;

  const L = strictLayout({
    S, rShade, shadeH, rNeck, neckH, cordLen, rCanopy, canopyH,
    rCord, rBulb, rCage, cageDrop, shadeRimY, shadeTopY, neckTopY,
    cordTopY, ceilingY, bulbCenterLocalY, shadeRimLocalY, shadeTopLocalY,
    neckTopLocalY, rFinial
  });

  const matShade = makeMat('mat_lamp_shade', 'primary_surface', {
    color: pal.shade,
    roughness: 0.42,
    metalness: 0.08,
    hdrClearcoat: 0.35,
    hdrClearcoatRoughness: 0.22
  });
  const matInner = makeMat('mat_lamp_inner', 'secondary_trim', {
    color: pal.inner,
    roughness: 0.36,
    metalness: 0.05,
    emissive: glowHex,
    emissiveIntensity: nightMode ? 0.32 : 0.0,
    dayEmissive: glowHex,
    dayEmissiveIntensity: 0.0,
    nightEmissive: glowHex,
    nightEmissiveIntensity: 0.32,
    nightUseAccent: true
  });
  const matWood = makeMat('mat_lamp_wood', 'wood_natural', {
    color: pal.wood,
    roughness: 0.72,
    metalness: 0.03
  });
  const matBrass = makeMat('mat_lamp_brass', 'metal_hardware', {
    color: pal.brass,
    roughness: 0.26,
    metalness: 0.56,
    hdrMetalness: 0.90
  });
  const matIron = makeMat('mat_lamp_iron', 'metal_hardware', {
    color: pal.iron,
    roughness: 0.34,
    metalness: 0.54,
    hdrMetalness: 0.86
  });
  const matCord = makeMat('mat_lamp_cord', 'cloth_accent', {
    color: pal.cord,
    roughness: 0.86,
    metalness: 0.02,
    microTexture: true,
    microKind: 'cloth_fold'
  });
  const matEmissive = makeMat('mat_lamp_filament', 'emissive_core', {
    color: glowHex,
    roughness: 0.16,
    metalness: 0.10,
    emissive: glowHex,
    emissiveIntensity: nightMode ? 1.65 : 0.24,
    dayEmissive: glowHex,
    dayEmissiveIntensity: 0.24,
    nightEmissive: glowHex,
    nightEmissiveIntensity: 1.65,
    nightUseAccent: true
  });
  const matGlass = makeMat('mat_lamp_glass', 'glass_clear', {
    color: '#FFF6E5',
    roughness: 0.10,
    metalness: 0.12,
    transparent: true,
    opacity: 0.30,
    depthWrite: false,
    side: THREE.FrontSide
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.bistro_cream;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_lamp_shade) matByName.mat_lamp_shade.color.set(p.shade);
    if (matByName.mat_lamp_inner) {
      matByName.mat_lamp_inner.color.set(p.inner);
      setDayEmissive(matByName.mat_lamp_inner, gHex, 0.0);
      setNightEmissive(matByName.mat_lamp_inner, gHex, 0.32);
    }
    if (matByName.mat_lamp_wood) matByName.mat_lamp_wood.color.set(p.wood);
    if (matByName.mat_lamp_brass) matByName.mat_lamp_brass.color.set(p.brass);
    if (matByName.mat_lamp_iron) matByName.mat_lamp_iron.color.set(p.iron);
    if (matByName.mat_lamp_cord) matByName.mat_lamp_cord.color.set(p.cord);
    if (matByName.mat_lamp_filament) {
      matByName.mat_lamp_filament.color.set(gHex);
      setDayEmissive(matByName.mat_lamp_filament, gHex, 0.24);
      setNightEmissive(matByName.mat_lamp_filament, gHex, 1.65);
    }
  });

  const segLathe = lodSeg(24, 14);
  const segSmall = lodSeg(14, 10);

  // 1. Ceiling Canopy & Mounting Hardware (static host on animGroup)
  const plateGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [L.rCanopy * 1.12, 0],
    [L.rCanopy * 1.12, 0.010 * S],
    [L.rCanopy * 1.04, 0.016 * S],
    [0, 0.016 * S]
  ], segLathe));
  const plateMesh = markNamedPart(makeMesh('ceiling_mount_plate', plateGeo, matIron));
  plateMesh.position.set(0, L.ceilingY - 0.016 * S, 0);
  animGroup.add(plateMesh);
  plateGeo.dispose();

  const canopyGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [L.rCord * 2.1, 0],
    [L.rCanopy * 0.42, L.canopyH * 0.22],
    [L.rCanopy * 0.86, L.canopyH * 0.56],
    [L.rCanopy, L.canopyH * 0.88],
    [L.rCanopy * 0.96, L.canopyH],
    [0, L.canopyH]
  ], segLathe));
  const canopyMesh = markNamedPart(makeMesh('ceiling_canopy_rose', canopyGeo, matBrass));
  canopyMesh.position.set(0, L.cordTopY, 0);
  animGroup.add(canopyMesh);
  canopyGeo.dispose();

  const screwGeo = new THREE.SphereGeometry(0.0085 * S, 8, 6);
  for (let i = 0; i < 3; i++) {
    const ang = (i / 3) * Math.PI * 2 + Math.PI / 6;
    const screw = makeMesh(`canopy_bolt_${i + 1}`, screwGeo, matBrass);
    screw.position.set(
      Math.cos(ang) * L.rCanopy * 0.96,
      L.ceilingY - 0.016 * S,
      Math.sin(ang) * L.rCanopy * 0.96
    );
    animGroup.add(screw);
  }
  screwGeo.dispose();

  const reliefGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, -0.022 * S],
    [L.rCord * 1.65, -0.022 * S],
    [L.rCord * 1.95, -0.012 * S],
    [L.rCord * 1.75, 0.0],
    [L.rCord * 2.25, 0.012 * S],
    [0, 0.012 * S]
  ], segSmall));
  const reliefMesh = makeMesh('strain_relief_collar', reliefGeo, matIron);
  reliefMesh.position.set(0, L.cordTopY, 0);
  animGroup.add(reliefMesh);
  reliefGeo.dispose();

  // 2. Pendulum Sway Pivot (Zeroed Rest Pose)
  const lampSwayPivot = markNamedPart(mountPivotAtLocal('lamp_sway_pivot', animGroup, [0, L.cordTopY, 0], {
    role: 'pendulum_sway',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x', 'z'],
    limitsDeg: { x: [-12, 12], z: [-12, 12] },
    idleMotion: { swayAmpDeg: 2.2, swayHz: 0.42 }
  }));

  // Braided cord spanning into both strain relief and wood neck collar
  const cordGeo = makeTaperedTube(
    [
      [0, 0.012 * S, 0],
      [0, -L.cordLen * 0.35, 0],
      [0, -L.cordLen * 0.70, 0],
      [0, -(L.cordLen + 0.022 * S), 0]
    ],
    L.rCord,
    lodSeg(12, 8),
    lodSeg(10, 8),
    { capEnds: true }
  );
  const cordMesh = markNamedPart(makeMesh('braided_suspension_cord', cordGeo, matCord));
  lampSwayPivot.add(cordMesh);
  cordGeo.dispose();

  const beadGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, -0.018 * S],
    [L.rCord * 1.7, -0.016 * S],
    [L.rCord * 2.2, 0],
    [L.rCord * 1.7, 0.016 * S],
    [0, 0.018 * S]
  ], segSmall));
  const cordBead = makeMesh('cord_adjuster_bead', beadGeo, matBrass);
  cordBead.position.set(0, -L.cordLen * 0.32, 0);
  lampSwayPivot.add(cordBead);
  beadGeo.dispose();

  // 3. Turned Walnut Wood Neck & Brass Socket Gallery
  const woodNeckGeo = makeLatheProfile([
    [0, 0],
    [L.rNeck * 1.15, 0],
    [L.rNeck * 1.28, L.neckH * 0.25],
    [L.rNeck * 1.05, L.neckH * 0.58],
    [L.rNeck * 0.72, L.neckH * 0.85],
    [L.rCord * 1.95, L.neckH],
    [0, L.neckH]
  ], segLathe);
  const woodNeck = markNamedPart(makeMesh('wood_neck_collar', woodNeckGeo, matWood));
  woodNeck.position.set(0, L.shadeTopLocalY - 0.010 * S, 0);
  lampSwayPivot.add(woodNeck);
  woodNeckGeo.dispose();

  const galleryGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, -0.028 * S],
    [L.rNeck * 1.62, -0.028 * S],
    [L.rNeck * 1.72, -0.012 * S],
    [L.rNeck * 1.48, 0.014 * S],
    [L.rNeck * 1.18, 0.024 * S],
    [0, 0.024 * S]
  ], segLathe));
  const galleryMesh = markNamedPart(makeMesh('brass_socket_gallery', galleryGeo, matBrass));
  galleryMesh.position.set(0, L.shadeTopLocalY, 0);
  lampSwayPivot.add(galleryMesh);
  galleryGeo.dispose();

  // 4. Sculpted Shade Outer Shell + Stepped Reflective Inner Liner
  let outerPts;
  let innerPts;
  let badgeR;
  let badgeYFrac;
  let badgeTiltX;

  if (shadeStyle === 'pleated_bell') {
    outerPts = [
      [0, L.shadeH],
      [L.rNeck * 1.55, L.shadeH],
      [L.rShade * 0.56, L.shadeH * 0.82],
      [L.rShade * 0.70, L.shadeH * 0.52],
      [L.rShade * 0.88, L.shadeH * 0.22],
      [L.rShade, 0.010 * S],
      [L.rShade * 0.97, 0],
      [L.rShade * 0.91, 0.008 * S],
      [L.rShade * 0.84, L.shadeH * 0.22],
      [L.rShade * 0.65, L.shadeH * 0.52],
      [L.rShade * 0.50, L.shadeH * 0.80],
      [0, L.shadeH * 0.92]
    ];
    innerPts = [
      [L.rShade * 0.89, 0.012 * S],
      [L.rShade * 0.81, L.shadeH * 0.23],
      [L.rShade * 0.62, L.shadeH * 0.52],
      [L.rShade * 0.46, L.shadeH * 0.80],
      [0, L.shadeH * 0.89]
    ];
    badgeR = L.rShade * 0.74;
    badgeYFrac = 0.44;
    badgeTiltX = -0.34;
  } else if (shadeStyle === 'industrial_wide') {
    outerPts = [
      [0, L.shadeH],
      [L.rNeck * 1.75, L.shadeH],
      [L.rShade * 0.44, L.shadeH * 0.88],
      [L.rShade * 0.76, L.shadeH * 0.54],
      [L.rShade * 0.96, L.shadeH * 0.18],
      [L.rShade, 0.012 * S],
      [L.rShade * 0.97, 0],
      [L.rShade * 0.92, 0.010 * S],
      [L.rShade * 0.88, L.shadeH * 0.18],
      [L.rShade * 0.70, L.shadeH * 0.52],
      [L.rShade * 0.39, L.shadeH * 0.84],
      [0, L.shadeH * 0.91]
    ];
    innerPts = [
      [L.rShade * 0.90, 0.014 * S],
      [L.rShade * 0.85, L.shadeH * 0.19],
      [L.rShade * 0.66, L.shadeH * 0.52],
      [L.rShade * 0.35, L.shadeH * 0.82],
      [0, L.shadeH * 0.88]
    ];
    badgeR = L.rShade * 0.78;
    badgeYFrac = 0.48;
    badgeTiltX = -0.62;
  } else {
    outerPts = [
      [0, L.shadeH],
      [L.rNeck * 1.58, L.shadeH],
      [L.rShade * 0.68, L.shadeH * 0.88],
      [L.rShade * 0.90, L.shadeH * 0.60],
      [L.rShade * 0.99, L.shadeH * 0.28],
      [L.rShade, 0.012 * S],
      [L.rShade * 0.96, 0],
      [L.rShade * 0.91, 0.010 * S],
      [L.rShade * 0.92, L.shadeH * 0.28],
      [L.rShade * 0.83, L.shadeH * 0.58],
      [L.rShade * 0.62, L.shadeH * 0.84],
      [0, L.shadeH * 0.92]
    ];
    innerPts = [
      [L.rShade * 0.88, 0.014 * S],
      [L.rShade * 0.89, L.shadeH * 0.28],
      [L.rShade * 0.80, L.shadeH * 0.58],
      [L.rShade * 0.58, L.shadeH * 0.82],
      [0, L.shadeH * 0.89]
    ];
    badgeR = L.rShade * 0.94;
    badgeYFrac = 0.44;
    badgeTiltX = -0.24;
  }

  const shadeGeo = makeLatheProfile(outerPts, segLathe);
  const shadeMesh = markNamedPart(makeMesh('lamp_shade_outer', shadeGeo, matShade));
  shadeMesh.position.set(0, L.shadeRimLocalY, 0);
  lampSwayPivot.add(shadeMesh);
  shadeGeo.dispose();

  const innerGeo = makeLatheProfile(innerPts, segLathe);
  const innerMesh = markNamedPart(makeMesh('lamp_shade_inner', innerGeo, matInner, false));
  innerMesh.position.set(0, L.shadeRimLocalY, 0);
  lampSwayPivot.add(innerMesh);
  innerGeo.dispose();

  // Rolled brass rim trim ring around shade lip
  const rimTorusGeo = new THREE.TorusGeometry(L.rShade * 0.985, 0.0095 * S, 8, segLathe);
  const rimRing = makeMesh('shade_lip_trim', rimTorusGeo, matBrass);
  rimRing.rotation.x = Math.PI / 2;
  rimRing.position.set(0, L.shadeRimLocalY + 0.006 * S, 0);
  lampSwayPivot.add(rimRing);
  rimTorusGeo.dispose();

  // 5. Structural Variant Attachments (adds/removes distinct meshes per shadeStyle)
  if (shadeStyle === 'dome_caged') {
    const cageRingMid = makeMesh(
      'wire_cage_ring_mid',
      new THREE.TorusGeometry(L.rCage * 0.95, 0.0065 * S, 8, segLathe),
      matBrass
    );
    cageRingMid.rotation.x = Math.PI / 2;
    cageRingMid.position.set(0, L.shadeRimLocalY - L.cageDrop * 0.44, 0);
    lampSwayPivot.add(cageRingMid);

    const cageRingBot = makeMesh(
      'wire_cage_ring_bot',
      new THREE.TorusGeometry(L.rCage * 0.58, 0.0065 * S, 8, segLathe),
      matBrass
    );
    cageRingBot.rotation.x = Math.PI / 2;
    cageRingBot.position.set(0, L.shadeRimLocalY - L.cageDrop * 0.88, 0);
    lampSwayPivot.add(cageRingBot);

    const cageCapGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, -0.012 * S],
      [0.018 * S, -0.008 * S],
      [0.024 * S, 0.006 * S],
      [0, 0.010 * S]
    ], segSmall));
    const cageCap = markNamedPart(makeMesh('wire_cage_bottom_cap', cageCapGeo, matBrass));
    cageCap.position.set(0, L.shadeRimLocalY - L.cageDrop, 0);
    lampSwayPivot.add(cageCap);
    cageCapGeo.dispose();

    for (let i = 0; i < 6; i++) {
      const ang = (i / 6) * Math.PI * 2;
      const ca = Math.cos(ang);
      const sa = Math.sin(ang);
      const ribPts = [
        [ca * L.rShade * 0.89, L.shadeRimLocalY + 0.018 * S, sa * L.rShade * 0.89],
        [ca * L.rCage * 0.97, L.shadeRimLocalY - L.cageDrop * 0.44, sa * L.rCage * 0.97],
        [ca * L.rCage * 0.58, L.shadeRimLocalY - L.cageDrop * 0.88, sa * L.rCage * 0.58],
        [ca * 0.012 * S, L.shadeRimLocalY - L.cageDrop + 0.004 * S, sa * 0.012 * S]
      ];
      const ribGeo = makeTaperedTube(ribPts, 0.0052 * S, 10, 6, { capEnds: true });
      const rib = makeMesh(`wire_cage_rib_${i + 1}`, ribGeo, matBrass);
      lampSwayPivot.add(rib);
      ribGeo.dispose();
    }
  } else if (shadeStyle === 'pleated_bell') {
    const crownRingGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, 0],
      [L.rShade * 0.62, 0],
      [L.rShade * 0.65, 0.014 * S],
      [L.rShade * 0.54, 0.026 * S],
      [0, 0.026 * S]
    ], segLathe));
    const crownRing = markNamedPart(makeMesh('bell_crown_collar', crownRingGeo, matBrass));
    crownRing.position.set(0, L.shadeRimLocalY + L.shadeH * 0.78, 0);
    lampSwayPivot.add(crownRing);
    crownRingGeo.dispose();

    for (let i = 0; i < 8; i++) {
      const ang = (i / 8) * Math.PI * 2 + Math.PI / 8;
      const ca = Math.cos(ang);
      const sa = Math.sin(ang);
      const pleatPts = [
        [ca * L.rShade * 0.57, L.shadeRimLocalY + L.shadeH * 0.82, sa * L.rShade * 0.57],
        [ca * L.rShade * 0.71, L.shadeRimLocalY + L.shadeH * 0.52, sa * L.rShade * 0.71],
        [ca * L.rShade * 0.89, L.shadeRimLocalY + L.shadeH * 0.22, sa * L.rShade * 0.89],
        [ca * L.rShade * 0.99, L.shadeRimLocalY + 0.010 * S, sa * L.rShade * 0.99]
      ];
      const pleatGeo = makeTaperedTube(pleatPts, 0.0055 * S, 10, 6, { capEnds: true });
      const pleat = makeMesh(`bell_accent_rib_${i + 1}`, pleatGeo, matBrass);
      lampSwayPivot.add(pleat);
      pleatGeo.dispose();
    }
  } else {
    const ventCapGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, 0],
      [L.rNeck * 2.15, 0],
      [L.rNeck * 2.05, 0.042 * S],
      [L.rNeck * 1.45, 0.056 * S],
      [0, 0.056 * S]
    ], segLathe));
    const ventCap = markNamedPart(makeMesh('industrial_vent_turret', ventCapGeo, matIron));
    ventCap.position.set(0, L.shadeTopLocalY - 0.014 * S, 0);
    lampSwayPivot.add(ventCap);
    ventCapGeo.dispose();

    const finGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.014 * S, 0.036 * S, 0.046 * S, 0.004 * S, 1, 2.4));
    for (let i = 0; i < 6; i++) {
      const ang = (i / 6) * Math.PI * 2;
      const fin = makeMesh(`industrial_vent_fin_${i + 1}`, finGeo, matBrass);
      fin.position.set(
        Math.cos(ang) * L.rNeck * 1.92,
        L.shadeTopLocalY + 0.012 * S,
        Math.sin(ang) * L.rNeck * 1.92
      );
      fin.rotation.y = -ang + Math.PI / 2;
      lampSwayPivot.add(fin);
    }
    finGeo.dispose();

    const wingGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
      [[-0.026 * S, 0.014 * S], [0.026 * S, 0.014 * S], [0.014 * S, -0.014 * S], [-0.014 * S, -0.014 * S]],
      0.010 * S, 0.003 * S, { axis: 'z', cornerRadius: 0.005 * S, bevelSegments: 1 }
    ));
    for (const [sideIdx, sx] of [[-1, -1], [1, 1]]) {
      const nut = makeMesh(`industrial_wingnut_${sideIdx > 0 ? 'l' : 'r'}`, wingGeo, matBrass);
      nut.position.set(sx * (L.rNeck * 2.15), L.shadeTopLocalY + 0.004 * S, 0);
      nut.rotation.y = Math.PI / 2;
      lampSwayPivot.add(nut);
    }
    wingGeo.dispose();
  }

  // 6. Front Cafe Medallion & 256px Circular Maker's Emblem Decal
  const medallionGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.068 * S, 0.016 * S, 0.030 * S, 2, 2.2));
  const medallion = markNamedPart(makeMesh('cafe_maker_medallion', medallionGeo, matBrass));
  medallion.position.set(0, L.shadeRimLocalY + L.shadeH * badgeYFrac, badgeR + 0.002 * S);
  medallion.rotation.x = badgeTiltX;
  lampSwayPivot.add(medallion);
  medallionGeo.dispose();

  const matBadgeDecal = makeCanvasDecal('mat_cafe_emblem_decal', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    ctx2d.fillStyle = '#2B1D14';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#E0B15A';
    ctx2d.lineWidth = 10;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, w * 0.44, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.fillStyle = '#F7E7CE';
    ctx2d.beginPath();
    ctx2d.roundRect(cx - 34, cy - 16, 68, 46, 14);
    ctx2d.fill();
    ctx2d.strokeStyle = '#F7E7CE';
    ctx2d.lineWidth = 9;
    ctx2d.beginPath();
    ctx2d.arc(cx + 36, cy + 4, 14, -Math.PI * 0.5, Math.PI * 0.5);
    ctx2d.stroke();
    ctx2d.fillStyle = '#E0B15A';
    ctx2d.font = 'bold 28px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('CAFE 07', cx, cy + 62, w * 0.72);
  }, { width: 256, height: 256, clipCircle: true, roughness: 0.34, metalness: 0.25 });

  mountSurfaceDecal('cafe_emblem_decal', medallion, matBadgeDecal, [0.054 * S, 0.054 * S], {
    face: '+z',
    shape: 'circle',
    surfaceOffset: 0.0045 * S,
    parent: lampSwayPivot
  });

  // 7. Bulb Socket, Edison Filament Core (`core_pivot`) & Teardrop Glass Globe
  const bulbBaseGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, -0.036 * S],
    [0.022 * S, -0.036 * S],
    [0.025 * S, -0.018 * S],
    [0.028 * S, 0.012 * S],
    [0, 0.012 * S]
  ], segSmall));
  const bulbBase = markNamedPart(makeMesh('bulb_e27_socket', bulbBaseGeo, matBrass));
  bulbBase.position.set(0, L.shadeTopLocalY - 0.032 * S, 0);
  lampSwayPivot.add(bulbBase);
  bulbBaseGeo.dispose();

  const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', lampSwayPivot, [0, L.bulbCenterLocalY, 0], {
    role: 'energy_core',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y']
  }));

  const stemGeo = makeTaperedTube(
    [[0, L.rBulb * 0.85, 0], [0, -L.rBulb * 0.15, 0]],
    0.005 * S, 6, 6, { capEnds: true }
  );
  const filamentStem = makeMesh('edison_filament_stem', stemGeo, matBrass, false);
  corePivot.add(filamentStem);
  stemGeo.dispose();

  const filPts = [
    [-0.012 * S, L.rBulb * 0.55, 0],
    [-0.018 * S, -L.rBulb * 0.25, 0.010 * S],
    [0, -L.rBulb * 0.50, 0],
    [0.018 * S, -L.rBulb * 0.25, -0.010 * S],
    [0.012 * S, L.rBulb * 0.55, 0]
  ];
  const filGeo = makeTaperedTube(filPts, 0.0048 * S, 14, 6, { capEnds: true });
  const filamentMesh = markNamedPart(makeMesh('edison_filament_loop', filGeo, matEmissive, false));
  corePivot.add(filamentMesh);
  filGeo.dispose();

  const coreGlowGeo = new THREE.SphereGeometry(0.016 * S, 10, 8);
  const coreGlowMesh = makeMesh('edison_core_glow', coreGlowGeo, matEmissive, false);
  coreGlowMesh.position.set(0, -L.rBulb * 0.12, 0);
  corePivot.add(coreGlowMesh);
  coreGlowGeo.dispose();

  const globeGeo = makeLatheProfile([
    [0, -L.rBulb * 1.05],
    [L.rBulb * 0.62, -L.rBulb * 0.92],
    [L.rBulb * 0.98, -L.rBulb * 0.42],
    [L.rBulb * 0.92, L.rBulb * 0.18],
    [L.rBulb * 0.54, L.rBulb * 0.72],
    [0.022 * S, L.rBulb * 1.12],
    [0, L.rBulb * 1.12]
  ], segLathe);
  const globeMesh = markNamedPart(makeMesh('edison_glass_globe', globeGeo, matGlass, false));
  corePivot.add(globeMesh);
  globeGeo.dispose();

  // 8. Asymmetric Pull-Chain Switch & Turned Walnut Acorn Finial (optional structure knob)
  if (hasPullChain) {
    const chainX = L.rShade * 0.52;
    const chainTopY = L.shadeRimLocalY + L.shadeH * 0.46;
    const chainBotY = L.shadeRimLocalY - 0.105 * S;

    const eyeletGeo = new THREE.TorusGeometry(0.010 * S, 0.0035 * S, 6, 10);
    const eyelet = makeMesh('pull_chain_eyelet', eyeletGeo, matBrass);
    eyelet.position.set(chainX, chainTopY, 0);
    lampSwayPivot.add(eyelet);
    eyeletGeo.dispose();

    const chainGeo = makeTaperedTube(
      [
        [chainX, chainTopY + 0.012 * S, 0],
        [chainX + 0.006 * S, (chainTopY + chainBotY) * 0.5, 0.004 * S],
        [chainX + 0.008 * S, chainBotY, 0.006 * S]
      ],
      0.0036 * S, 10, 6, { capEnds: true }
    );
    const chainMesh = markNamedPart(makeMesh('pull_chain_cord', chainGeo, matBrass));
    lampSwayPivot.add(chainMesh);
    chainGeo.dispose();

    const pullBeadGeo = new THREE.SphereGeometry(0.0062 * S, 8, 6);
    for (let b = 0; b < 5; b++) {
      const t = (b + 1) / 6;
      const bead = makeMesh(`pull_chain_bead_${b + 1}`, pullBeadGeo, matBrass);
      bead.position.set(
        chainX + 0.008 * S * t,
        chainTopY + (chainBotY - chainTopY) * t,
        0.006 * S * t
      );
      lampSwayPivot.add(bead);
    }
    pullBeadGeo.dispose();

    const finialGeo = makeLatheProfile([
      [0, -L.rFinial * 1.45],
      [L.rFinial * 0.72, -L.rFinial * 0.95],
      [L.rFinial, -L.rFinial * 0.20],
      [L.rFinial * 0.85, L.rFinial * 0.65],
      [L.rFinial * 0.42, L.rFinial * 1.05],
      [0, L.rFinial * 1.15]
    ], segSmall);
    const finial = markNamedPart(makeMesh('pull_chain_acorn_finial', finialGeo, matWood));
    finial.position.set(chainX + 0.008 * S, chainBotY - L.rFinial * 0.65, 0.006 * S);
    lampSwayPivot.add(finial);
    finialGeo.dispose();
  }

  // 9. Standard Sockets & Analytical Colliders
  addSocket('top_stack', animGroup, [0, L.ceilingY, 0], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });
  addSocket('interior_socket', lampSwayPivot, [0, L.bulbCenterLocalY, 0], [0, 0, 0], {
    accepts: ['vfx_status', 'pickup']
  });
  addSocket('slot_1', lampSwayPivot, [0, L.shadeRimLocalY - L.cageDrop - 0.01 * S, 0], [0, 0, 0], {
    accepts: ['vfx_status', 'prop_small']
  });

  addAutoCollider(animGroup, {
    name: 'col_lamp_assembly',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(shadeMesh, {
    name: 'col_lamp_shade',
    type: 'box',
    parentNode: lampSwayPivot,
    layer: 'prop'
  });

  return finalizeAsset({
    id: meta.id,
    pack: meta.pack,
    archetype: meta.archetype,
    rigClass: meta.rigClass,
    pivot: meta.pivot,
    shading: meta.shading,
    alignMode: 'auto-bottom',
    rigMetrics: {}
  });
}