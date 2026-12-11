// Asset: cafe_hanging_lamp | Pack: lighting_lamps | OpenPoly3D V1.0 Recipe
// Cozy bistro pendant lamp with double-walled enamel dome, Edison filament bulb,
// optional brass wire cage, turned wood neck, and asymmetric pull-chain.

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
    clearanceRadius: 0.36,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['mountable_ceiling', 'emissive_light_source', 'customizable_colorway', 'swayable_pendant'],
  sceneTags: ['cafe', 'lamp', 'pendant', 'lighting', 'interior', 'cozy', 'vintage'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Top center of ceiling rose for mounting flush to beams or ceilings',
    interior_socket: 'Edison filament bulb core for runtime point light or warm glow VFX',
    slot_1: 'Bottom pendant anchor for hanging cafe menu tags, charms, or tassels'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'warm_brass',
      options: ['warm_brass', 'matte_espresso', 'sage_enamel']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    shadeWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.48,
      min: 0.34,
      max: 0.68,
      step: 0.02
    },
    cordLength: {
      type: 'number',
      group: 'proportion',
      default: 0.78,
      min: 0.40,
      max: 1.25,
      step: 0.05
    },
    hasWireCage: {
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
      max: 1.5,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Warm Brass Bistro Pendant',
      values: { colorway: 'warm_brass', accentColor: '', shadeWidth: 0.48, cordLength: 0.78, hasWireCage: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Espresso Shade',
      values: { colorway: 'matte_espresso', accentColor: '', shadeWidth: 0.34, cordLength: 0.45, hasWireCage: false, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Grand Sage Enamel Pendant',
      values: { colorway: 'sage_enamel', accentColor: '', shadeWidth: 0.66, cordLength: 1.15, hasWireCage: true, nightMode: false, scale: 1.35 }
    },
    night_or_state: {
      label: 'Evening Amber Edison Glow',
      values: { colorway: 'warm_brass', accentColor: '#FF9E2C', shadeWidth: 0.50, cordLength: 0.85, hasWireCage: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Wide Open Sage Cafe Dome',
      values: { colorway: 'sage_enamel', accentColor: '#FFD166', shadeWidth: 0.60, cordLength: 0.60, hasWireCage: false, nightMode: false, scale: 1.10 }
    }
  },
  relatedAssets: [
    'espresso_counter_machine',
    'bistro_marble_table',
    'wall_sconce_lantern',
    'cafe_chalkboard_sign'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, lodSeg, strictLayout,
    inferSpatialPropRoleProfile,
    mountPivotAtLocal,
    makeMat, makeMesh, makeLatheProfile, makeTaperedTube, makeRoundedBox,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['warm_brass', 'matte_espresso', 'sage_enamel'], 'warm_brass');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const shadeWidth = clamp(options.shadeWidth, 0.34, 0.68, 0.48);
  const cordLength = clamp(options.cordLength, 0.40, 1.25, 0.78);
  const hasWireCage = options.hasWireCage !== undefined ? Boolean(options.hasWireCage) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.7, 1.5, 1.0);

  setAppliedOptions({
    colorway, accentColor, shadeWidth, cordLength, hasWireCage, nightMode, scale: scaleVal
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
    warm_brass:     { shade: '#B57D3A', liner: '#FFF5E1', wood: '#6E4726', brass: '#D9A74A', iron: '#3A414A', cord: '#3D342E', filament: '#FF9E2C' },
    matte_espresso: { shade: '#3B2D26', liner: '#FFF3DC', wood: '#8B5A32', brass: '#D4A24C', iron: '#2A2F36', cord: '#2C2623', filament: '#FFB347' },
    sage_enamel:    { shade: '#4D7362', liner: '#FFF8EB', wood: '#7D522D', brass: '#E0B254', iron: '#384047', cord: '#423B35', filament: '#FFA93A' }
  };
  const pal = PALETTES[colorway] || PALETTES.warm_brass;
  const filamentHex = resolveHex(accentColor, pal.filament);

  const S = scaleVal;
  const rShade = shadeWidth * 0.5 * S;
  const shadeH = clamp(shadeWidth * 0.44, 0.16, 0.30, 0.21) * S;
  const cordLen = cordLength * S;
  const canopyH = 0.068 * S;
  const rCanopy = 0.074 * S;
  const colletH = 0.028 * S;
  const rCord = 0.0085 * S;
  const neckWoodH = 0.068 * S;
  const rNeckWood = 0.032 * S;
  const socketH = 0.058 * S;
  const rSocket = 0.040 * S;
  const bulbH = 0.128 * S;
  const rBulb = 0.044 * S;
  const cageDrop = hasWireCage ? 0.056 * S : 0.0;

  const totalH = canopyH + colletH + cordLen + neckWoodH + socketH + shadeH + cageDrop;
  const ceilingY = totalH;
  const canopyBotY = ceilingY - canopyH;
  const swayPivotY = canopyBotY - colletH * 0.5;
  const neckTopY = -cordLen;
  const neckBotY = neckTopY - neckWoodH;
  const socketTopY = neckBotY + 0.012 * S;
  const socketBotY = neckBotY - socketH;
  const shadeTopY = socketBotY + 0.014 * S;
  const shadeBotY = shadeTopY - shadeH;
  const bulbTopY = shadeTopY - 0.024 * S;
  const bulbCenterY = bulbTopY - bulbH * 0.58;
  const bulbBotY = bulbTopY - bulbH;
  const cageTopY = shadeTopY - 0.018 * S;
  const cageBotY = Math.min(shadeBotY, bulbBotY) - 0.040 * S;
  const rCage = Math.max(rBulb + 0.036 * S, rShade * 0.34);

  const L = strictLayout({
    S, rShade, shadeH, cordLen, canopyH, rCanopy, colletH, rCord,
    neckWoodH, rNeckWood, socketH, rSocket, bulbH, rBulb, cageDrop,
    totalH, ceilingY, canopyBotY, swayPivotY,
    neckTopY, neckBotY, socketTopY, socketBotY,
    shadeTopY, shadeBotY, bulbTopY, bulbCenterY, bulbBotY,
    cageTopY, cageBotY, rCage
  });

  const matShade = makeMat('mat_lamp_shade', 'primary_surface', {
    color: pal.shade,
    roughness: 0.42,
    metalness: 0.16,
    hdrMetalness: 0.36,
    clearcoat: 0.25,
    clearcoatRoughness: 0.28,
    weathering: roleProfile.weatheringPreset
  });
  const matLiner = makeMat('mat_lamp_liner', 'secondary_trim', {
    color: pal.liner,
    roughness: 0.46,
    metalness: 0.02,
    emissive: filamentHex,
    emissiveIntensity: nightMode ? 0.36 : 0.0,
    dayEmissive: '#000000',
    dayEmissiveIntensity: 0.0,
    nightEmissive: filamentHex,
    nightEmissiveIntensity: 0.36,
    nightUseAccent: true
  });
  const matWood = makeMat('mat_lamp_wood', 'wood_natural', {
    color: pal.wood,
    roughness: 0.76,
    metalness: 0.02,
    microTexture: true,
    microKind: 'wood'
  });
  const matCord = makeMat('mat_lamp_cord', 'cloth_accent', {
    color: pal.cord,
    roughness: 0.88,
    metalness: 0.0,
    microTexture: true,
    microKind: 'cloth_fold'
  });
  const matBrass = makeMat('mat_lamp_brass', 'metal_hardware', {
    color: pal.brass,
    roughness: 0.26,
    metalness: 0.56,
    hdrMetalness: 0.90
  });
  const matIron = makeMat('mat_lamp_iron', 'metal_hardware', {
    color: pal.iron,
    roughness: 0.36,
    metalness: 0.54,
    hdrMetalness: 0.86
  });
  const matGlass = makeMat('mat_lamp_glass', 'glass_clear', {
    color: '#FFF4DC',
    roughness: 0.10,
    metalness: 0.12,
    transparent: true,
    opacity: 0.34,
    depthWrite: false,
    side: THREE.FrontSide
  });
  const matFilament = makeMat('mat_lamp_filament', 'emissive_core', {
    color: filamentHex,
    roughness: 0.14,
    metalness: 0.10,
    emissive: filamentHex,
    emissiveIntensity: nightMode ? 1.85 : 0.30,
    dayEmissive: filamentHex,
    dayEmissiveIntensity: 0.30,
    nightEmissive: filamentHex,
    nightEmissiveIntensity: 1.85,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.warm_brass;
    const fHex = rHex(applied.accentColor, p.filament);
    if (matByName.mat_lamp_shade) matByName.mat_lamp_shade.color.set(p.shade);
    if (matByName.mat_lamp_wood) matByName.mat_lamp_wood.color.set(p.wood);
    if (matByName.mat_lamp_brass) matByName.mat_lamp_brass.color.set(p.brass);
    if (matByName.mat_lamp_iron) matByName.mat_lamp_iron.color.set(p.iron);
    if (matByName.mat_lamp_cord) matByName.mat_lamp_cord.color.set(p.cord);
    if (matByName.mat_lamp_liner) {
      matByName.mat_lamp_liner.color.set(p.liner);
      setDayEmissive(matByName.mat_lamp_liner, '#000000', 0.0);
      setNightEmissive(matByName.mat_lamp_liner, fHex, 0.36);
    }
    if (matByName.mat_lamp_filament) {
      matByName.mat_lamp_filament.color.set(fHex);
      setDayEmissive(matByName.mat_lamp_filament, fHex, 0.30);
      setNightEmissive(matByName.mat_lamp_filament, fHex, 1.85);
    }
  });

  const radialMain = lodSeg(32, 18);
  const radialSmall = lodSeg(16, 10);

  // 1. Ceiling Canopy Rose Assembly (static on animGroup)
  const canopyGeo = makeLatheProfile([
    [0, L.ceilingY],
    [L.rCanopy * 1.08, L.ceilingY],
    [L.rCanopy * 1.08, L.ceilingY - 0.012 * S],
    [L.rCanopy * 0.96, L.ceilingY - 0.016 * S],
    [L.rCanopy * 0.88, L.ceilingY - 0.036 * S],
    [L.rCanopy * 0.56, L.canopyBotY + 0.010 * S],
    [L.rCanopy * 0.34, L.canopyBotY],
    [0, L.canopyBotY]
  ], radialMain, null, 38);
  const canopyMesh = markNamedPart(makeMesh('ceiling_canopy', canopyGeo, matIron));
  animGroup.add(canopyMesh);
  canopyGeo.dispose();

  const canopyTrimGeo = makeLatheProfile([
    [0, L.ceilingY - 0.012 * S],
    [L.rCanopy * 1.02, L.ceilingY - 0.012 * S],
    [L.rCanopy * 1.02, L.ceilingY - 0.022 * S],
    [L.rCanopy * 0.90, L.ceilingY - 0.026 * S],
    [0, L.ceilingY - 0.026 * S]
  ], radialMain, null, 35);
  const canopyTrim = makeMesh('canopy_brass_collar', canopyTrimGeo, matBrass);
  animGroup.add(canopyTrim);
  canopyTrimGeo.dispose();

  const screwGeo = new THREE.SphereGeometry(0.0065 * S, 8, 6);
  for (let i = 0; i < 4; i++) {
    const ang = (i * Math.PI) / 2 + Math.PI / 4;
    const screw = makeMesh(`canopy_screw_${i + 1}`, screwGeo, matBrass);
    screw.position.set(
      Math.cos(ang) * L.rCanopy * 0.94,
      L.ceilingY - 0.015 * S,
      Math.sin(ang) * L.rCanopy * 0.94
    );
    animGroup.add(screw);
  }
  screwGeo.dispose();

  const colletGeo = makeLatheProfile([
    [0, L.canopyBotY + 0.008 * S],
    [0.022 * S, L.canopyBotY + 0.008 * S],
    [0.024 * S, L.canopyBotY - 0.008 * S],
    [0.016 * S, L.canopyBotY - L.colletH],
    [0, L.canopyBotY - L.colletH]
  ], radialSmall, null, 35);
  const colletMesh = markNamedPart(makeMesh('strain_relief_collet', colletGeo, matBrass));
  animGroup.add(colletMesh);
  colletGeo.dispose();

  // 2. Swayable Pendant Pivot (Zeroed Rest Pose)
  const swayPivot = markNamedPart(mountPivotAtLocal('pendant_sway_pivot', animGroup, [0, L.swayPivotY, 0], {
    role: 'pendant_sway',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x', 'z'],
    limitsDeg: { x: [-18, 18], z: [-18, 18] },
    idleMotion: { swayAmpDeg: 2.2, swayHz: 0.45 }
  }));

  // Braided textile cord with subtle top/bottom brass ferrules
  const cordGeo = makeTaperedTube([
    [0, 0.012 * S, 0],
    [0, -L.cordLen * 0.35, 0],
    [0, -L.cordLen * 0.70, 0],
    [0, -L.cordLen - 0.018 * S, 0]
  ], L.rCord, 12, 10, { capEnds: true });
  const cordMesh = markNamedPart(makeMesh('braided_power_cord', cordGeo, matCord));
  swayPivot.add(cordMesh);
  cordGeo.dispose();

  const ferruleGeo = makeLatheProfile([
    [0, 0.014 * S],
    [0.015 * S, 0.014 * S],
    [0.017 * S, 0.004 * S],
    [0.014 * S, -0.014 * S],
    [0, -0.014 * S]
  ], radialSmall, null, 35);
  const topFerrule = makeMesh('cord_ferrule_top', ferruleGeo, matBrass);
  topFerrule.position.set(0, -0.018 * S, 0);
  swayPivot.add(topFerrule);
  const botFerrule = makeMesh('cord_ferrule_bot', ferruleGeo, matBrass);
  botFerrule.position.set(0, L.neckTopY + 0.006 * S, 0);
  swayPivot.add(botFerrule);
  ferruleGeo.dispose();

  // 3. Turned Walnut Wood Neck & Brass Socket Housing
  const woodNeckGeo = makeLatheProfile([
    [0, L.neckTopY],
    [L.rNeckWood * 0.56, L.neckTopY],
    [L.rNeckWood * 0.72, L.neckTopY - L.neckWoodH * 0.16],
    [L.rNeckWood * 0.96, L.neckTopY - L.neckWoodH * 0.48],
    [L.rNeckWood * 1.05, L.neckTopY - L.neckWoodH * 0.78],
    [L.rNeckWood * 0.88, L.neckBotY],
    [0, L.neckBotY]
  ], radialMain, null, 40);
  const woodNeckMesh = markNamedPart(makeMesh('wood_neck_spindle', woodNeckGeo, matWood));
  swayPivot.add(woodNeckMesh);
  woodNeckGeo.dispose();

  const socketGeo = makeLatheProfile([
    [0, L.socketTopY],
    [L.rSocket * 0.76, L.socketTopY],
    [L.rSocket * 0.92, L.socketTopY - 0.012 * S],
    [L.rSocket * 1.02, L.socketTopY - L.socketH * 0.45],
    [L.rSocket * 1.12, L.socketBotY + 0.014 * S],
    [L.rSocket * 1.16, L.socketBotY],
    [0, L.socketBotY]
  ], radialMain, null, 36);
  const socketMesh = markNamedPart(makeMesh('brass_socket_housing', socketGeo, matBrass));
  swayPivot.add(socketMesh);
  socketGeo.dispose();

  // Ventilated gallery fins + 3 chunky thumb-screws around socket collar
  const finGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.010 * S, 0.032 * S, 0.022 * S, 0.003 * S, 1, 2.8));
  for (let i = 0; i < 6; i++) {
    const ang = (i * Math.PI * 2) / 6;
    const fin = makeMesh(`vent_gallery_fin_${i + 1}`, finGeo, matIron);
    fin.position.set(
      Math.cos(ang) * (L.rSocket * 0.96),
      L.socketBotY + 0.022 * S,
      Math.sin(ang) * (L.rSocket * 0.96)
    );
    fin.rotation.y = -ang + Math.PI / 2;
    swayPivot.add(fin);
  }
  finGeo.dispose();

  const thumbStemGeo = new THREE.CylinderGeometry(0.0045 * S, 0.0045 * S, 0.024 * S, 8);
  const thumbHeadGeo = new THREE.CylinderGeometry(0.010 * S, 0.010 * S, 0.008 * S, 10);
  for (let i = 0; i < 3; i++) {
    const ang = (i * Math.PI * 2) / 3 + Math.PI / 6;
    const stem = makeMesh(`thumb_screw_stem_${i + 1}`, thumbStemGeo, matBrass);
    stem.position.set(
      Math.cos(ang) * (L.rSocket * 1.12),
      L.socketBotY + 0.006 * S,
      Math.sin(ang) * (L.rSocket * 1.12)
    );
    stem.rotation.z = Math.PI / 2;
    stem.rotation.y = -ang;
    swayPivot.add(stem);

    const head = makeMesh(`thumb_screw_head_${i + 1}`, thumbHeadGeo, matBrass);
    head.position.set(
      Math.cos(ang) * (L.rSocket * 1.12 + 0.012 * S),
      L.socketBotY + 0.006 * S,
      Math.sin(ang) * (L.rSocket * 1.12 + 0.012 * S)
    );
    head.rotation.z = Math.PI / 2;
    head.rotation.y = -ang;
    swayPivot.add(head);
  }
  thumbStemGeo.dispose();
  thumbHeadGeo.dispose();

  // Asymmetric rotary dimmer key on +X side of socket housing
  const dimmerStemGeo = new THREE.CylinderGeometry(0.0055 * S, 0.0055 * S, 0.030 * S, 8);
  const dimmerStem = makeMesh('dimmer_key_stem', dimmerStemGeo, matIron);
  dimmerStem.rotation.z = Math.PI / 2;
  dimmerStem.position.set(L.rSocket * 1.05, L.socketTopY - L.socketH * 0.42, 0);
  swayPivot.add(dimmerStem);
  dimmerStemGeo.dispose();

  const dimmerPaddleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.010 * S, 0.032 * S, 0.016 * S, 0.0035 * S, 1, 2.5));
  const dimmerPaddle = markNamedPart(makeMesh('dimmer_key_paddle', dimmerPaddleGeo, matBrass));
  dimmerPaddle.position.set(L.rSocket * 1.05 + 0.017 * S, L.socketTopY - L.socketH * 0.42, 0);
  dimmerPaddle.rotation.x = 0.25;
  swayPivot.add(dimmerPaddle);
  dimmerPaddleGeo.dispose();

  // 4. Hero Double-Walled Enamel Dome Shade + Stepped Cream Reflector Liner
  const domeGeo = makeLatheProfile([
    [0, L.shadeTopY],
    [L.rSocket * 1.14, L.shadeTopY],
    [L.rShade * 0.36, L.shadeTopY - L.shadeH * 0.08],
    [L.rShade * 0.62, L.shadeTopY - L.shadeH * 0.28],
    [L.rShade * 0.84, L.shadeTopY - L.shadeH * 0.56],
    [L.rShade * 0.97, L.shadeTopY - L.shadeH * 0.84],
    [L.rShade * 1.02, L.shadeBotY + 0.010 * S],
    [L.rShade * 1.03, L.shadeBotY],
    [L.rShade * 0.98, L.shadeBotY - 0.006 * S],
    [L.rShade * 0.94, L.shadeBotY + 0.008 * S],
    [L.rShade * 0.78, L.shadeTopY - L.shadeH * 0.58],
    [L.rShade * 0.54, L.shadeTopY - L.shadeH * 0.30],
    [L.rSocket * 0.92, L.shadeTopY - 0.016 * S],
    [0, L.shadeTopY - 0.016 * S]
  ], radialMain, null, 34);
  const domeMesh = markNamedPart(makeMesh('lamp_shade_dome', domeGeo, matShade));
  swayPivot.add(domeMesh);
  domeGeo.dispose();

  const linerGeo = makeLatheProfile([
    [0, L.shadeTopY - 0.022 * S],
    [L.rSocket * 0.84, L.shadeTopY - 0.024 * S],
    [L.rShade * 0.49, L.shadeTopY - L.shadeH * 0.34],
    [L.rShade * 0.72, L.shadeTopY - L.shadeH * 0.62],
    [L.rShade * 0.88, L.shadeBotY + 0.018 * S],
    [L.rShade * 0.86, L.shadeBotY + 0.022 * S],
    [L.rShade * 0.70, L.shadeTopY - L.shadeH * 0.64],
    [L.rShade * 0.47, L.shadeTopY - L.shadeH * 0.36],
    [0, L.shadeTopY - 0.028 * S]
  ], radialMain, null, 34);
  const linerMesh = markNamedPart(makeMesh('lamp_shade_liner', linerGeo, matLiner));
  swayPivot.add(linerMesh);
  linerGeo.dispose();

  const rimBandGeo = new THREE.TorusGeometry(L.rShade * 1.015, 0.008 * S, 10, radialMain);
  const rimBandMesh = markNamedPart(makeMesh('shade_brass_rim', rimBandGeo, matBrass));
  rimBandMesh.rotation.x = Math.PI / 2;
  rimBandMesh.position.set(0, L.shadeBotY + 0.002 * S, 0);
  swayPivot.add(rimBandMesh);
  rimBandGeo.dispose();

  // Front +Z Cafe Brass Badge Plate & High-Contrast Decal
  const badgePlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.088 * S, 0.044 * S, 0.018 * S, 0.005 * S, 1, 2.8));
  const badgePlate = markNamedPart(makeMesh('cafe_badge_plate', badgePlateGeo, matBrass));
  badgePlate.position.set(0, L.shadeTopY - L.shadeH * 0.50, L.rShade * 0.78);
  badgePlate.rotation.x = -0.62;
  swayPivot.add(badgePlate);
  badgePlateGeo.dispose();

  const matCafeDecal = makeCanvasDecal('mat_cafe_badge_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#2A211B';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#E0B254';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#FFF5E1';
    ctx2d.font = 'bold 34px serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('CAFÉ · 04', w * 0.5, h * 0.52, w - 34);
  }, { width: 256, height: 128, roughness: 0.34, metalness: 0.22 });
  mountSurfaceDecal('cafe_badge_decal', badgePlate, matCafeDecal, [0.072 * S, 0.032 * S], {
    face: '+z',
    surfaceOffset: 0.004 * S,
    parent: swayPivot
  });

  // 5. Asymmetric Pull-Chain + Turned Walnut Drop Finial (offset -X/+Z inside shade)
  const pullX = -L.rShade * 0.34;
  const pullZ = L.rShade * 0.16;
  const pullTopY = L.shadeTopY - L.shadeH * 0.22;
  const pullBotY = L.shadeBotY - 0.115 * S;
  const pullCordGeo = makeTaperedTube([
    [pullX * 0.55, pullTopY, pullZ * 0.55],
    [pullX, L.shadeBotY + 0.010 * S, pullZ],
    [pullX, pullBotY + 0.022 * S, pullZ]
  ], 0.0032 * S, 10, 6, { capEnds: true });
  const pullCordMesh = markNamedPart(makeMesh('pull_chain_cord', pullCordGeo, matBrass));
  swayPivot.add(pullCordMesh);
  pullCordGeo.dispose();

  const beadGeo = new THREE.SphereGeometry(0.006 * S, 8, 6);
  for (let i = 0; i < 3; i++) {
    const bead = makeMesh(`pull_chain_bead_${i + 1}`, beadGeo, matBrass);
    bead.position.set(pullX, L.shadeBotY - (0.025 + i * 0.024) * S, pullZ);
    swayPivot.add(bead);
  }
  beadGeo.dispose();

  const finialGeo = makeLatheProfile([
    [0, 0.024 * S],
    [0.009 * S, 0.018 * S],
    [0.014 * S, 0.004 * S],
    [0.012 * S, -0.010 * S],
    [0.005 * S, -0.020 * S],
    [0, -0.022 * S]
  ], radialSmall, null, 36);
  const finialMesh = markNamedPart(makeMesh('pull_chain_finial', finialGeo, matWood));
  finialMesh.position.set(pullX, pullBotY, pullZ);
  swayPivot.add(finialMesh);
  finialGeo.dispose();

  // 6. Edison Filament Bulb & Standard core_pivot
  const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', swayPivot, [0, L.bulbCenterY, 0], {
    role: 'energy_core',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-180, 180] }
  }));

  const bulbLocalTopY = L.bulbTopY - L.bulbCenterY;
  const bulbLocalBotY = L.bulbBotY - L.bulbCenterY;

  const screwBaseGeo = makeLatheProfile([
    [0, bulbLocalTopY + 0.012 * S],
    [0.019 * S, bulbLocalTopY + 0.012 * S],
    [0.020 * S, bulbLocalTopY - 0.010 * S],
    [0.018 * S, bulbLocalTopY - 0.024 * S],
    [0, bulbLocalTopY - 0.024 * S]
  ], radialSmall, null, 35);
  const screwBaseMesh = markNamedPart(makeMesh('bulb_screw_base', screwBaseGeo, matBrass));
  corePivot.add(screwBaseMesh);
  screwBaseGeo.dispose();

  const stemGeo = makeLatheProfile([
    [0, bulbLocalTopY - 0.020 * S],
    [0.006 * S, bulbLocalTopY - 0.020 * S],
    [0.0045 * S, -0.016 * S],
    [0.007 * S, -0.024 * S],
    [0, -0.026 * S]
  ], 10, null, 35);
  const stemMesh = makeMesh('filament_glass_stem', stemGeo, matBrass, false);
  corePivot.add(stemMesh);
  stemGeo.dispose();

  for (let i = 0; i < 2; i++) {
    const ang = (i * Math.PI) / 2;
    const c = Math.cos(ang);
    const s = Math.sin(ang);
    const rF = 0.015 * S;
    const filGeo = makeTaperedTube([
      [c * rF * 0.45, bulbLocalTopY - 0.026 * S, s * rF * 0.45],
      [c * rF, 0.010 * S, s * rF],
      [c * rF * 0.85, -0.024 * S, s * rF * 0.85],
      [0, -0.032 * S, 0],
      [-c * rF * 0.85, -0.024 * S, -s * rF * 0.85],
      [-c * rF, 0.010 * S, -s * rF],
      [-c * rF * 0.45, bulbLocalTopY - 0.026 * S, -s * rF * 0.45]
    ], 0.0032 * S, 16, 6, { capEnds: true });
    const filMesh = markNamedPart(makeMesh(`edison_filament_loop_${i + 1}`, filGeo, matFilament, false));
    corePivot.add(filMesh);
    filGeo.dispose();
  }

  const glassGeo = makeLatheProfile([
    [0, bulbLocalTopY - 0.016 * S],
    [0.017 * S, bulbLocalTopY - 0.018 * S],
    [0.024 * S, bulbLocalTopY - 0.036 * S],
    [L.rBulb * 0.94, 0.008 * S],
    [L.rBulb, -0.014 * S],
    [L.rBulb * 0.84, -0.036 * S],
    [L.rBulb * 0.46, bulbLocalBotY + 0.008 * S],
    [0.008 * S, bulbLocalBotY + 0.002 * S],
    [0, bulbLocalBotY]
  ], radialMain, null, 45);
  const glassMesh = markNamedPart(makeMesh('edison_bulb_glass', glassGeo, matGlass, false));
  glassMesh.renderOrder = 4;
  corePivot.add(glassMesh);
  glassGeo.dispose();

  // 7. Optional Protective Brass Wire Cage (structure knob: hasWireCage)
  if (hasWireCage) {
    const upperRingGeo = new THREE.TorusGeometry(L.rSocket * 0.92, 0.0065 * S, 8, radialMain);
    const upperRing = markNamedPart(makeMesh('cage_upper_collar', upperRingGeo, matBrass));
    upperRing.rotation.x = Math.PI / 2;
    upperRing.position.set(0, L.cageTopY, 0);
    swayPivot.add(upperRing);
    upperRingGeo.dispose();

    const lowerRingGeo = new THREE.TorusGeometry(L.rCage * 0.72, 0.006 * S, 8, radialMain);
    const lowerRing = markNamedPart(makeMesh('cage_lower_ring', lowerRingGeo, matBrass));
    lowerRing.rotation.x = Math.PI / 2;
    lowerRing.position.set(0, L.cageBotY + 0.020 * S, 0);
    swayPivot.add(lowerRing);
    lowerRingGeo.dispose();

    const midY = (L.cageTopY + L.cageBotY) * 0.52;
    for (let i = 0; i < 6; i++) {
      const ang = (i * Math.PI * 2) / 6;
      const c = Math.cos(ang);
      const s = Math.sin(ang);
      const ribGeo = makeTaperedTube([
        [c * L.rSocket * 0.90, L.cageTopY + 0.008 * S, s * L.rSocket * 0.90],
        [c * L.rCage * 0.96, L.shadeBotY + 0.015 * S, s * L.rCage * 0.96],
        [c * L.rCage * 1.04, midY, s * L.rCage * 1.04],
        [c * L.rCage * 0.72, L.cageBotY + 0.020 * S, s * L.rCage * 0.72],
        [c * 0.010 * S, L.cageBotY, s * 0.010 * S]
      ], 0.0048 * S, 16, 6, { capEnds: true });
      const ribMesh = makeMesh(`cage_wire_rib_${i + 1}`, ribGeo, matBrass);
      swayPivot.add(ribMesh);
      ribGeo.dispose();
    }

    const cageCapGeo = makeLatheProfile([
      [0, L.cageBotY + 0.014 * S],
      [0.022 * S, L.cageBotY + 0.012 * S],
      [0.018 * S, L.cageBotY - 0.004 * S],
      [0.008 * S, L.cageBotY - 0.016 * S],
      [0, L.cageBotY - 0.018 * S]
    ], radialSmall, null, 35);
    const cageCapMesh = markNamedPart(makeMesh('cage_bottom_finial', cageCapGeo, matBrass));
    swayPivot.add(cageCapMesh);
    cageCapGeo.dispose();
  }

  // 8. Standard Sockets & Analytical Colliders
  addSocket('top_stack', animGroup, [0, L.ceilingY, 0], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });
  addSocket('interior_socket', corePivot, [0, 0, 0], [0, 0, 0], {
    accepts: ['vfx_status', 'vfx_muzzle']
  });
  const bottomSocketY = hasWireCage ? (L.cageBotY - 0.018 * S) : (L.bulbBotY - 0.006 * S);
  addSocket('slot_1', swayPivot, [0, bottomSocketY, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(canopyMesh, {
    name: 'col_ceiling_canopy',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(swayPivot, {
    name: 'col_pendant_body',
    type: 'box',
    parentNode: swayPivot,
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