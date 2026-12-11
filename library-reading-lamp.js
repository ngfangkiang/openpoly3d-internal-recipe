// Asset: library_reading_lamp | Pack: lighting_lamps | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: hinge_mechanism | Pivot: bottom-center

export const meta = {
  id: 'library_reading_lamp',
  name: 'Library Reading Lamp',
  pack: 'lighting_lamps',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'tabletop',
    clearanceRadius: 0.24,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_tabletop', 'light_source', 'articulated_shade', 'toggle_switch', 'customizable_colorway'],
  sceneTags: ['library', 'lamp', 'banker_lamp', 'reading', 'desk', 'lighting', 'study', 'vintage'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    slot_1: 'Front recessed pen tray on the lamp plinth for pens, bookmarks, or small desk props',
    interior_socket: 'Inside the arched reading shade at the Edison bulb for dynamic light or glow VFX',
    top_stack: 'Top crown ridge of the lamp shade for optional status indicators or tiny accents'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'emerald_banker',
      options: ['emerald_banker', 'amber_library', 'cobalt_study']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    lampHeight: {
      type: 'number',
      group: 'proportion',
      default: 0.46,
      min: 0.36,
      max: 0.58,
      step: 0.02
    },
    hasTwinArm: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    shadeTilt: {
      type: 'number',
      group: 'state',
      default: 0.0,
      min: -0.5,
      max: 0.5,
      step: 0.1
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
      label: 'Emerald Banker Lamp',
      values: { colorway: 'emerald_banker', accentColor: '', lampHeight: 0.46, hasTwinArm: true, shadeTilt: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Single-Stem Amber',
      values: { colorway: 'amber_library', accentColor: '', lampHeight: 0.36, hasTwinArm: false, shadeTilt: -0.2, nightMode: false, scale: 0.8 }
    },
    grand_max: {
      label: 'Tall Cobalt Reading Lamp',
      values: { colorway: 'cobalt_study', accentColor: '', lampHeight: 0.58, hasTwinArm: true, shadeTilt: 0.2, nightMode: false, scale: 1.3 }
    },
    night_or_state: {
      label: 'Late-Night Study Glow',
      values: { colorway: 'emerald_banker', accentColor: '#FFB347', lampHeight: 0.48, hasTwinArm: true, shadeTilt: 0.1, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Minimalist Amber Study',
      values: { colorway: 'amber_library', accentColor: '#00E5FF', lampHeight: 0.42, hasTwinArm: false, shadeTilt: 0.3, nightMode: false, scale: 1.1 }
    }
  },
  relatedAssets: [
    'vintage_brass_desk_clock',
    'leather_bound_book_stack',
    'ornate_floor_candelabra',
    'wall_mounted_library_sconce'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, lodSeg,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel,
    makeBeveledExtrude, makeLatheProfile, makeTaperedTube,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['emerald_banker', 'amber_library', 'cobalt_study'], 'emerald_banker');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const lampHeight = clamp(options.lampHeight, 0.36, 0.58, 0.46);
  const hasTwinArm = options.hasTwinArm !== undefined ? Boolean(options.hasTwinArm) : true;
  const shadeTilt = clamp(options.shadeTilt, -0.5, 0.5, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.7, 1.4, 1.0);

  setAppliedOptions({
    colorway, accentColor, lampHeight, hasTwinArm, shadeTilt, nightMode, scale: scaleVal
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
    emerald_banker: {
      wood: '#6E3F24',
      felt: '#234232',
      brass: '#D4A24C',
      iron: '#363C45',
      shade: '#1E7A4B',
      liner: '#FFF4DC',
      bulb: '#FFB84D',
      cord: '#4A3528'
    },
    amber_library: {
      wood: '#854E2A',
      felt: '#4D2B22',
      brass: '#CFA052',
      iron: '#3E3835',
      shade: '#D97B29',
      liner: '#FFF7E6',
      bulb: '#FFC46B',
      cord: '#543A2A'
    },
    cobalt_study: {
      wood: '#4B362A',
      felt: '#1F2D45',
      brass: '#C9B27C',
      iron: '#2E3440',
      shade: '#235BA8',
      liner: '#F4F7FC',
      bulb: '#FFE0A3',
      cord: '#2F3642'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.emerald_banker;
  const bulbHex = resolveHex(accentColor, pal.bulb);

  const S = scaleVal;
  const baseW = 0.24 * S;
  const baseD = 0.18 * S;
  const footH = 0.008 * S;
  const baseLowerH = 0.024 * S;
  const baseUpperH = 0.022 * S;
  const baseTopY = footH + baseLowerH + baseUpperH;
  const totalH = lampHeight * S;
  const zStem = -baseD * 0.16;
  const pedestalH = 0.044 * S;
  const armSplitY = baseTopY + pedestalH + (totalH - baseTopY - 0.16 * S) * 0.42;
  const shadeW = 0.27 * S;
  const shadeHalfD = 0.088 * S;
  const shadeArchH = 0.072 * S;
  const shadeLipDrop = 0.022 * S;
  const shadeWallT = 0.009 * S;
  const shadePivotY = totalH - shadeArchH - 0.008 * S;
  const shadePivotZ = 0.036 * S;
  const yokeHubY = shadePivotY + 0.028 * S;
  const switchX = -baseW * 0.34;
  const switchZ = baseD * 0.04;
  const trayZ = baseD * 0.27;

  const L = strictLayout({
    S, baseW, baseD, footH, baseLowerH, baseUpperH, baseTopY, totalH,
    zStem, pedestalH, armSplitY, shadeW, shadeHalfD, shadeArchH, shadeLipDrop,
    shadeWallT, shadePivotY, shadePivotZ, yokeHubY, switchX, switchZ, trayZ,
    hasTwinArm
  });

  const matWood = makeMat('mat_lamp_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.72, metalness: 0.03, microTexture: true, microKind: 'wood',
    weathering: roleProfile.weatheringPreset
  });
  const matFelt = makeMat('mat_lamp_felt', 'cloth_accent', {
    color: pal.felt, roughness: 0.88, metalness: 0.01, microTexture: true, microKind: 'cloth'
  });
  const matBrass = makeMat('mat_lamp_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90,
    weathering: 'subtle'
  });
  const matIron = makeMat('mat_lamp_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.38, metalness: 0.50, hdrMetalness: 0.82
  });
  const matShade = makeMat('mat_lamp_shade', 'primary_surface', {
    color: pal.shade, roughness: 0.14, metalness: 0.08,
    clearcoat: 0.65, clearcoatRoughness: 0.12, surfaceFinish: 'glossy'
  });
  const matLiner = makeMat('mat_lamp_liner', 'secondary_trim', {
    color: pal.liner, roughness: 0.36, metalness: 0.02
  });
  const matBulb = makeMat('mat_lamp_bulb', 'emissive_core', {
    color: bulbHex, roughness: 0.10, metalness: 0.05,
    emissive: bulbHex, emissiveIntensity: nightMode ? 1.85 : 0.28,
    dayEmissive: bulbHex, dayEmissiveIntensity: 0.28,
    nightEmissive: bulbHex, nightEmissiveIntensity: 1.85,
    nightUseAccent: true
  });
  const matCord = makeMat('mat_lamp_cord', 'secondary_trim', {
    color: pal.cord, roughness: 0.84, metalness: 0.02, microTexture: true, microKind: 'cloth_fold'
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.emerald_banker;
    const bHex = rHex(applied.accentColor, p.bulb);
    if (matByName.mat_lamp_wood) matByName.mat_lamp_wood.color.set(p.wood);
    if (matByName.mat_lamp_felt) matByName.mat_lamp_felt.color.set(p.felt);
    if (matByName.mat_lamp_brass) matByName.mat_lamp_brass.color.set(p.brass);
    if (matByName.mat_lamp_iron) matByName.mat_lamp_iron.color.set(p.iron);
    if (matByName.mat_lamp_shade) matByName.mat_lamp_shade.color.set(p.shade);
    if (matByName.mat_lamp_liner) matByName.mat_lamp_liner.color.set(p.liner);
    if (matByName.mat_lamp_cord) matByName.mat_lamp_cord.color.set(p.cord);
    if (matByName.mat_lamp_bulb) {
      matByName.mat_lamp_bulb.color.set(bHex);
      setDayEmissive(matByName.mat_lamp_bulb, bHex, 0.28);
      setNightEmissive(matByName.mat_lamp_bulb, bHex, 1.85);
    }
  });

  // 1. Stepped Plinth, Feet, Pen Tray, Nameplate & Rear Power Cord
  const rFoot = 0.015 * S;
  const footGeo = makeLatheProfile(
    [[0, 0], [rFoot * 0.88, 0], [rFoot, L.footH * 0.45], [rFoot * 0.92, L.footH], [0, L.footH]],
    lodSeg(12, 8)
  );
  for (const [fxIdx, sx] of [-1, 1].entries()) {
    for (const [fzIdx, sz] of [-1, 1].entries()) {
      const foot = makeMesh(`lamp_foot_${fxIdx}_${fzIdx}`, footGeo, matFelt);
      foot.position.set(sx * (L.baseW * 0.5 - 0.024 * S), 0, sz * (L.baseD * 0.5 - 0.022 * S));
      animGroup.add(foot);
    }
  }
  footGeo.dispose();

  const lowerGeo = makeRoundedBox(L.baseW, L.baseLowerH, L.baseD, 0.008 * S, 2, 2.35, 0.97);
  const baseLower = markNamedPart(makeMesh('lamp_base_lower', lowerGeo, matWood));
  baseLower.position.set(0, L.footH + L.baseLowerH * 0.5, 0);
  animGroup.add(baseLower);
  lowerGeo.dispose();

  const trimBandGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.baseW + 0.006 * S, 0.007 * S, L.baseD + 0.006 * S, 0.003 * S, 1, 2.6));
  const trimBand = makeMesh('lamp_base_trim_band', trimBandGeo, matBrass);
  trimBand.position.set(0, L.footH + L.baseLowerH, 0);
  animGroup.add(trimBand);
  trimBandGeo.dispose();

  const upperGeo = makeRoundedBox(L.baseW - 0.018 * S, L.baseUpperH, L.baseD - 0.018 * S, 0.007 * S, 2, 2.35, 0.96);
  const baseUpper = markNamedPart(makeMesh('lamp_base_upper', upperGeo, matWood));
  baseUpper.position.set(0, L.footH + L.baseLowerH + L.baseUpperH * 0.5, 0);
  animGroup.add(baseUpper);
  upperGeo.dispose();

  const trayGeo = bakeConvexEdgeHighlight(
    makeRecessedPanel(0.146 * S, 0.013 * S, 0.044 * S, 0.008 * S, 0.008 * S, 0.0025 * S, { upAxis: '+y' })
  );
  const penTray = markNamedPart(makeMesh('lamp_pen_tray', trayGeo, matBrass));
  penTray.position.set(0.012 * S, L.baseTopY + 0.003 * S, L.trayZ);
  animGroup.add(penTray);
  trayGeo.dispose();

  const trayFeltGeo = makeRoundedBox(0.126 * S, 0.003 * S, 0.025 * S, 0.0012 * S, 1, 2.4);
  const trayFelt = makeMesh('lamp_tray_felt', trayFeltGeo, matFelt);
  trayFelt.position.set(0.012 * S, L.baseTopY + 0.0025 * S, L.trayZ);
  animGroup.add(trayFelt);
  trayFeltGeo.dispose();

  const matPlaque = makeCanvasDecal('mat_lamp_plaque', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#B88934';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#3B2810';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(6, 6, w - 12, h - 12);
    ctx2d.fillStyle = '#2B1B0A';
    ctx2d.font = 'bold 34px Georgia, serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('EX LIBRIS · 04', w * 0.5, h * 0.52, w - 36);
  }, { width: 256, height: 64, roughness: 0.30, metalness: 0.45 });
  mountSurfaceDecal('lamp_front_plaque', baseLower, matPlaque, [0.094 * S, 0.016 * S], {
    face: '+z',
    offsetUV: [0, 0],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // Rear power cord grommet + coiled braided cord (back_34 & top_down detail)
  const grommetGeo = makeLatheProfile(
    [[0, 0], [0.012 * S, 0], [0.012 * S, 0.006 * S], [0.0085 * S, 0.018 * S], [0, 0.018 * S]],
    lodSeg(12, 8)
  );
  const grommet = makeMesh('lamp_cord_grommet', grommetGeo, matIron);
  grommet.rotation.x = -Math.PI * 0.5;
  grommet.position.set(0.032 * S, L.footH + L.baseLowerH * 0.52, -L.baseD * 0.5 + 0.004 * S);
  animGroup.add(grommet);
  grommetGeo.dispose();

  const rCord = 0.0048 * S;
  const cordPts = [
    [0.032 * S, L.footH + L.baseLowerH * 0.52, -L.baseD * 0.5 - 0.008 * S],
    [0.034 * S, L.footH + 0.007 * S, -L.baseD * 0.5 - 0.034 * S],
    [0.010 * S, rCord + 0.001 * S, -L.baseD * 0.5 - 0.052 * S],
    [-0.036 * S, rCord + 0.001 * S, -L.baseD * 0.5 - 0.044 * S],
    [-0.056 * S, rCord + 0.001 * S, -L.baseD * 0.5 - 0.018 * S]
  ];
  const cordGeo = makeTaperedTube(cordPts, rCord, lodSeg(16, 10), lodSeg(8, 6));
  const cordMesh = markNamedPart(makeMesh('lamp_power_cord', cordGeo, matCord));
  animGroup.add(cordMesh);
  cordGeo.dispose();

  // 2. Tactile Toggle Switch (lever_pivot) & Status Jewel
  const bezelGeo = bakeConvexEdgeHighlight(makeLatheProfile(
    [[0, 0], [0.016 * S, 0], [0.015 * S, 0.007 * S], [0.011 * S, 0.011 * S], [0, 0.011 * S]],
    lodSeg(14, 10)
  ));
  const switchBezel = makeMesh('lamp_switch_bezel', bezelGeo, matBrass);
  switchBezel.position.set(L.switchX, L.baseTopY - 0.002 * S, L.switchZ);
  animGroup.add(switchBezel);
  bezelGeo.dispose();

  const rJewel = 0.0062 * S;
  const jewelRingGeo = new THREE.TorusGeometry(rJewel * 1.15, 0.0022 * S, 6, 12);
  const jewelRing = makeMesh('lamp_indicator_ring', jewelRingGeo, matIron);
  jewelRing.rotation.x = Math.PI * 0.5;
  jewelRing.position.set(L.switchX, L.baseTopY + 0.0015 * S, L.switchZ + 0.034 * S);
  animGroup.add(jewelRing);
  jewelRingGeo.dispose();

  const jewelGeo = new THREE.SphereGeometry(rJewel, 10, 8);
  const indicatorJewel = makeMesh('lamp_power_jewel', jewelGeo, matBulb, false);
  indicatorJewel.position.set(L.switchX, L.baseTopY + 0.002 * S, L.switchZ + 0.034 * S);
  animGroup.add(indicatorJewel);
  jewelGeo.dispose();

  const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [L.switchX, L.baseTopY + 0.008 * S, L.switchZ], {
    role: 'toggle_switch',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-35, 35] },
    defaultOpenRatio: nightMode ? 1.0 : 0.0
  }));
  const leverOffset = makeOffsetGroup(leverPivot, 'lever_toggle_offset', { rot: [nightMode ? -0.45 : 0.45, 0, 0] });
  const toggleGeo = bakeConvexEdgeHighlight(makeLatheProfile(
    [[0, -0.004 * S], [0.0038 * S, -0.004 * S], [0.0042 * S, 0.012 * S], [0.0072 * S, 0.022 * S], [0.0052 * S, 0.027 * S], [0, 0.028 * S]],
    lodSeg(12, 8)
  ));
  const toggleMesh = makeMesh('lamp_toggle_bat', toggleGeo, matBrass);
  leverOffset.add(toggleMesh);
  toggleGeo.dispose();

  // 3. Turned Pedestal, Central Column & Arched Swan-Neck Arm
  const pedGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0], [0.044 * S, 0], [0.042 * S, 0.010 * S], [0.030 * S, 0.018 * S],
    [0.034 * S, 0.026 * S], [0.022 * S, 0.036 * S], [0.018 * S, L.pedestalH], [0, L.pedestalH]
  ], lodSeg(18, 12)));
  const pedMesh = markNamedPart(makeMesh('lamp_pedestal', pedGeo, matBrass));
  pedMesh.position.set(0, L.baseTopY - 0.004 * S, L.zStem);
  animGroup.add(pedMesh);
  pedGeo.dispose();

  const colH = L.armSplitY - (L.baseTopY + L.pedestalH) + 0.014 * S;
  const colGeo = makeLatheProfile([
    [0, 0], [0.013 * S, 0], [0.015 * S, colH * 0.25], [0.012 * S, colH * 0.65],
    [0.016 * S, colH * 0.88], [0.013 * S, colH], [0, colH]
  ], lodSeg(16, 10));
  const colMesh = markNamedPart(makeMesh('lamp_column_sleeve', colGeo, matWood));
  colMesh.position.set(0, L.baseTopY + L.pedestalH - 0.006 * S, L.zStem);
  animGroup.add(colMesh);
  colGeo.dispose();

  const collarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0], [0.020 * S, 0], [0.023 * S, 0.009 * S], [0.018 * S, 0.020 * S], [0, 0.020 * S]
  ], lodSeg(16, 10)));
  const midCollar = makeMesh('lamp_mid_collar', collarGeo, matBrass);
  midCollar.position.set(0, L.armSplitY - 0.004 * S, L.zStem);
  animGroup.add(midCollar);
  collarGeo.dispose();

  const rStem = 0.0105 * S;
  const swanPts = [
    [0, L.armSplitY + 0.004 * S, L.zStem],
    [0, L.armSplitY + (L.yokeHubY - L.armSplitY) * 0.42, L.zStem - 0.024 * S],
    [0, L.yokeHubY + 0.036 * S, L.zStem * 0.35],
    [0, L.yokeHubY + 0.044 * S, L.shadePivotZ - 0.024 * S],
    [0, L.yokeHubY + 0.004 * S, L.shadePivotZ]
  ];
  const swanGeo = makeTaperedTube(swanPts, [rStem * 1.15, rStem, rStem * 0.96, rStem * 0.92, rStem * 0.95], lodSeg(20, 14), lodSeg(10, 8));
  const swanArm = markNamedPart(makeMesh('lamp_swan_arm', swanGeo, matBrass));
  animGroup.add(swanArm);
  swanGeo.dispose();

  const hubGeo = new THREE.SphereGeometry(0.017 * S, lodSeg(14, 10), lodSeg(10, 8));
  const yokeHub = markNamedPart(makeMesh('lamp_yoke_hub', hubGeo, matBrass));
  yokeHub.position.set(0, L.yokeHubY, L.shadePivotZ);
  animGroup.add(yokeHub);
  hubGeo.dispose();

  const finialGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0], [0.008 * S, 0], [0.012 * S, 0.010 * S], [0.006 * S, 0.020 * S], [0.009 * S, 0.028 * S], [0, 0.034 * S]
  ], lodSeg(12, 8)));
  const topFinial = makeMesh('lamp_yoke_finial', finialGeo, matBrass);
  topFinial.position.set(0, L.yokeHubY + 0.011 * S, L.shadePivotZ);
  animGroup.add(topFinial);
  finialGeo.dispose();

  // Yoke clevis arms bridging to both shade trunnions
  const trunnionX = L.shadeW * 0.5 + 0.015 * S;
  const rYoke = 0.0062 * S;
  const knobGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0], [0.012 * S, 0], [0.012 * S, 0.006 * S], [0.007 * S, 0.010 * S],
    [0.014 * S, 0.014 * S], [0.014 * S, 0.022 * S], [0.008 * S, 0.026 * S], [0, 0.027 * S]
  ], lodSeg(14, 10)));

  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const yokePts = [
      [sx * 0.008 * S, L.yokeHubY, L.shadePivotZ],
      [sx * (L.shadeW * 0.34), L.yokeHubY + 0.005 * S, L.shadePivotZ],
      [sx * (trunnionX + 0.004 * S), L.yokeHubY - 0.008 * S, L.shadePivotZ],
      [sx * (trunnionX + 0.003 * S), L.shadePivotY, L.shadePivotZ],
      [sx * (L.shadeW * 0.5 - 0.006 * S), L.shadePivotY, L.shadePivotZ]
    ];
    const yokeGeo = makeTaperedTube(yokePts, rYoke, lodSeg(16, 10), lodSeg(8, 6));
    const yokeArm = makeMesh(`lamp_yoke_arm_${tag}`, yokeGeo, matBrass);
    animGroup.add(yokeArm);
    yokeGeo.dispose();

    const thumbKnob = makeMesh(`lamp_trunnion_knob_${tag}`, knobGeo, matBrass);
    thumbKnob.rotation.z = sx > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
    thumbKnob.position.set(sx * (trunnionX - 0.002 * S), L.shadePivotY, L.shadePivotZ);
    animGroup.add(thumbKnob);
  }
  knobGeo.dispose();

  // Optional Twin-Arm Structural Upgrade: twin side rods, center clamp bridge & desk fountain pen
  if (L.hasTwinArm) {
    const rodX = 0.028 * S;
    const bridgeGeo = bakeConvexEdgeHighlight(makeRoundedBox(rodX * 2 + 0.020 * S, 0.016 * S, 0.022 * S, 0.005 * S, 1, 2.6));
    const bridge = markNamedPart(makeMesh('lamp_twin_bridge', bridgeGeo, matBrass));
    bridge.position.set(0, L.armSplitY + 0.004 * S, L.zStem);
    animGroup.add(bridge);
    bridgeGeo.dispose();

    const rivetGeo = new THREE.SphereGeometry(0.0055 * S, 8, 6);
    for (const sx of [-1, 1]) {
      const tag = sx > 0 ? 'l' : 'r';
      const rodPts = [
        [sx * rodX, L.baseTopY - 0.004 * S, L.zStem],
        [sx * (rodX + 0.004 * S), L.baseTopY + (L.armSplitY - L.baseTopY) * 0.5, L.zStem],
        [sx * rodX, L.armSplitY + 0.008 * S, L.zStem]
      ];
      const rodGeo = makeTaperedTube(rodPts, 0.0052 * S, lodSeg(10, 8), lodSeg(8, 6));
      const rodMesh = makeMesh(`lamp_twin_rod_${tag}`, rodGeo, matBrass);
      animGroup.add(rodMesh);
      rodGeo.dispose();

      const rivet = makeMesh(`lamp_bridge_rivet_${tag}`, rivetGeo, matIron);
      rivet.position.set(sx * rodX, L.armSplitY + 0.004 * S, L.zStem + 0.011 * S);
      animGroup.add(rivet);
    }
    rivetGeo.dispose();

    // Miniature vintage brass fountain pen resting in the front pen tray
    const rPen = 0.0048 * S;
    const penLen = 0.105 * S;
    const penGeo = makeLatheProfile([
      [0, 0], [rPen * 0.25, 0.008 * S], [rPen * 0.85, 0.024 * S], [rPen, penLen * 0.45],
      [rPen * 0.92, penLen * 0.88], [rPen * 0.55, penLen], [0, penLen]
    ], lodSeg(10, 8));
    const penMesh = markNamedPart(makeMesh('lamp_tray_pen', penGeo, matIron));
    penMesh.rotation.set(0, 0.08, -Math.PI * 0.5);
    penMesh.position.set(-0.042 * S, L.baseTopY + 0.0085 * S, L.trayZ);
    animGroup.add(penMesh);
    penGeo.dispose();

    const penRingGeo = new THREE.TorusGeometry(rPen * 1.12, 0.0014 * S, 6, 10);
    const penRing = makeMesh('lamp_tray_pen_ring', penRingGeo, matBrass);
    penRing.rotation.y = Math.PI * 0.5 + 0.08;
    penRing.position.set(0.006 * S, L.baseTopY + 0.0085 * S, L.trayZ - 0.003 * S);
    animGroup.add(penRing);
    penRingGeo.dispose();
  }

  // 4. Articulated Tilting Banker's Shade (shade_pivot -> shade_tilt_offset)
  const shadePivot = markNamedPart(mountPivotAtLocal('shade_pivot', animGroup, [0, L.shadePivotY, L.shadePivotZ], {
    role: 'shade_tilt',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-38, 32] },
    defaultOpenRatio: shadeTilt + 0.5
  }));
  const shadeOffset = makeOffsetGroup(shadePivot, 'shade_tilt_offset', { rot: [shadeTilt * 0.65, 0, 0] });

  // Build watertight hollow C-arch cross-section in 2D (u -> +Z, v -> +Y) extruded along X
  const archSegs = lodSeg(12, 8);
  const outerArchPts = [];
  const innerArchPts = [];
  for (let i = 0; i <= archSegs; i++) {
    const t = i / archSegs;
    const ang = -0.18 * Math.PI + t * 1.32 * Math.PI;
    const uOut = Math.cos(ang) * L.shadeHalfD;
    const vOut = Math.sin(ang) * L.shadeArchH;
    const uIn = Math.cos(ang) * (L.shadeHalfD - L.shadeWallT);
    const vIn = Math.sin(ang) * (L.shadeArchH - L.shadeWallT);
    outerArchPts.push([uOut, vOut]);
    innerArchPts.unshift([uIn, vIn]);
  }
  const hollowShadePts = [...outerArchPts, ...innerArchPts];

  const shadeGeo = makeBeveledExtrude(hollowShadePts, L.shadeW, 0.003 * S, {
    axis: 'x',
    cornerRadius: 0.002 * S,
    bevelSegments: 2
  });
  const shadeMesh = markNamedPart(makeMesh('lamp_glass_shade', shadeGeo, matShade));
  shadeOffset.add(shadeMesh);
  shadeGeo.dispose();

  // Cream enamel inner reflector liner (inset cleanly inside glass wall)
  const linerOuter = [];
  const linerInner = [];
  for (let i = 0; i <= archSegs; i++) {
    const t = i / archSegs;
    const ang = -0.12 * Math.PI + t * 1.20 * Math.PI;
    linerOuter.push([Math.cos(ang) * (L.shadeHalfD - L.shadeWallT - 0.0025 * S), Math.sin(ang) * (L.shadeArchH - L.shadeWallT - 0.0025 * S)]);
    linerInner.unshift([Math.cos(ang) * (L.shadeHalfD - L.shadeWallT - 0.006 * S), Math.sin(ang) * (L.shadeArchH - L.shadeWallT - 0.006 * S)]);
  }
  const linerGeo = makeBeveledExtrude([...linerOuter, ...linerInner], L.shadeW - 0.014 * S, 0.001 * S, {
    axis: 'x',
    bevelSegments: 1
  });
  const linerMesh = makeMesh('lamp_shade_liner', linerGeo, matLiner);
  shadeOffset.add(linerMesh);
  linerGeo.dispose();

  // Sculpted brass end caps sealing left & right shade sides
  const capPts = [...outerArchPts, [0, -L.shadeLipDrop * 0.25]];
  const capGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(capPts, 0.007 * S, 0.0025 * S, {
    axis: 'x',
    cornerRadius: 0.002 * S,
    bevelSegments: 1
  }));
  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const endCap = makeMesh(`lamp_shade_cap_${tag}`, capGeo, matBrass);
    endCap.position.set(sx * (L.shadeW * 0.5 + 0.002 * S), 0, 0);
    shadeOffset.add(endCap);
  }
  capGeo.dispose();

  const ridgeGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.shadeW + 0.010 * S, 0.010 * S, 0.018 * S, 0.0035 * S, 1, 2.5));
  const shadeRidge = makeMesh('lamp_shade_crown_ridge', ridgeGeo, matBrass);
  shadeRidge.position.set(0, L.shadeArchH + 0.002 * S, 0);
  shadeOffset.add(shadeRidge);
  ridgeGeo.dispose();

  // Brass Edison bulb socket + warm glowing filament bulb inside the shade cavity
  const sockGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0], [0.016 * S, 0], [0.017 * S, 0.012 * S], [0.014 * S, 0.022 * S],
    [0.015 * S, 0.032 * S], [0.012 * S, 0.038 * S], [0, 0.038 * S]
  ], lodSeg(14, 10)));
  const bulbSocket = markNamedPart(makeMesh('lamp_bulb_socket', sockGeo, matBrass));
  bulbSocket.position.set(0, L.shadeArchH - L.shadeWallT - 0.042 * S, 0);
  shadeOffset.add(bulbSocket);
  sockGeo.dispose();

  const bulbGeo = makeLatheProfile([
    [0, 0], [0.013 * S, 0.004 * S], [0.023 * S, 0.018 * S], [0.024 * S, 0.034 * S],
    [0.017 * S, 0.048 * S], [0.012 * S, 0.058 * S], [0, 0.060 * S]
  ], lodSeg(16, 10));
  const bulbMesh = markNamedPart(makeMesh('lamp_edison_bulb', bulbGeo, matBulb, false));
  bulbMesh.position.set(0, L.shadeArchH - L.shadeWallT - 0.094 * S, 0);
  shadeOffset.add(bulbMesh);
  bulbGeo.dispose();

  // Hanging beaded brass pull-chain with acorn finial when Twin-Arm deluxe is active
  if (L.hasTwinArm) {
    const chainX = -0.024 * S;
    const chainZ = -0.010 * S;
    const chainTopY = L.shadeArchH - L.shadeWallT - 0.030 * S;
    const chainBotY = -0.088 * S;
    const chainPts = [
      [chainX, chainTopY, chainZ],
      [chainX - 0.002 * S, (chainTopY + chainBotY) * 0.5, chainZ],
      [chainX, chainBotY, chainZ]
    ];
    const chainGeo = makeTaperedTube(chainPts, 0.0018 * S, lodSeg(8, 6), 6);
    const chainMesh = markNamedPart(makeMesh('lamp_pull_chain', chainGeo, matBrass));
    shadeOffset.add(chainMesh);
    chainGeo.dispose();

    const rBead = 0.0032 * S;
    const beadGeo = new THREE.SphereGeometry(rBead, 8, 6);
    for (let b = 1; b <= 3; b++) {
      const f = b / 4;
      const bead = makeMesh(`lamp_chain_bead_${b}`, beadGeo, matBrass);
      bead.position.set(chainX, chainTopY + (chainBotY - chainTopY) * f, chainZ);
      shadeOffset.add(bead);
    }
    beadGeo.dispose();

    const acornGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, 0], [0.004 * S, 0.004 * S], [0.0075 * S, 0.012 * S], [0.0065 * S, 0.020 * S],
      [0.004 * S, 0.024 * S], [0, 0.026 * S]
    ], lodSeg(10, 8)));
    const acornFinial = makeMesh('lamp_pull_acorn', acornGeo, matBrass);
    acornFinial.position.set(chainX, chainBotY - 0.024 * S, chainZ);
    shadeOffset.add(acornFinial);
    acornGeo.dispose();
  }

  // 5. Standard Sockets & Analytical Colliders
  addSocket('slot_1', animGroup, [0.012 * S, L.baseTopY + 0.005 * S, L.trayZ], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('interior_socket', shadeOffset, [0, L.shadeArchH - L.shadeWallT - 0.068 * S, 0], [0, 0, 0], {
    accepts: ['vfx_status']
  });
  addSocket('top_stack', shadeOffset, [0, L.shadeArchH + 0.008 * S, 0], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });

  addAutoCollider([baseLower, baseUpper, penTray], {
    name: 'col_lamp_base',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(shadeOffset, {
    name: 'col_lamp_shade',
    type: 'box',
    parentNode: shadeOffset,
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