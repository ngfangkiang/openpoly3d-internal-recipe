// Asset: green_glass_bankers_lamp | Pack: lighting_lamps | OpenPoly3D V1.0 Recipe
// Iconic articulated emerald cased-glass bankers desk lamp with aged brass yoke, Edison bulb core, pull-chain & pen tray.
export const meta = {
  id: 'green_glass_bankers_lamp',
  name: 'Green Glass Bankers Lamp',
  pack: 'lighting_lamps',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'tabletop',
    clearanceRadius: 0.22,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_surface', 'light_source', 'articulated_shade', 'customizable_colorway'],
  sceneTags: ['lamp', 'bankers_lamp', 'lighting', 'desk', 'vintage', 'library', 'office', 'brass', 'glass'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside the cased glass shade at the Edison bulb core for warm light or glow VFX',
    top_stack: 'Front base deck or pen tray for resting small desk props like coins, keys, or notes'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'emerald_brass',
      options: ['emerald_brass', 'cobalt_pewter', 'amber_bronze']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    lampHeight: {
      type: 'number',
      group: 'proportion',
      default: 0.42,
      min: 0.34,
      max: 0.50,
      step: 0.02
    },
    hasPenTray: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    shadeTilt: {
      type: 'number',
      group: 'state',
      default: 0.25,
      min: 0.0,
      max: 1.0,
      step: 0.05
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
      label: 'Classic Emerald Bankers Lamp',
      values: { colorway: 'emerald_brass', accentColor: '', lampHeight: 0.42, hasPenTray: true, shadeTilt: 0.25, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Pewter Desk Lamp',
      values: { colorway: 'cobalt_pewter', accentColor: '', lampHeight: 0.34, hasPenTray: false, shadeTilt: 0.0, nightMode: false, scale: 0.8 }
    },
    grand_max: {
      label: 'Grand Library Bankers Lamp',
      values: { colorway: 'amber_bronze', accentColor: '', lampHeight: 0.50, hasPenTray: true, shadeTilt: 0.65, nightMode: false, scale: 1.3 }
    },
    night_or_state: {
      label: 'Midnight Study Glow',
      values: { colorway: 'emerald_brass', accentColor: '#FFB347', lampHeight: 0.44, hasPenTray: true, shadeTilt: 0.35, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Tall Minimal Bronze Lamp',
      values: { colorway: 'amber_bronze', accentColor: '#FFE082', lampHeight: 0.48, hasPenTray: false, shadeTilt: 0.85, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'brass_desk_inkwell',
    'vintage_rotary_telephone',
    'leather_desk_blotter',
    'brass_library_globe'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeVaultedChestBox,
    makeLatheProfile, makeTaperedTube, makeBeveledExtrude, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['emerald_brass', 'cobalt_pewter', 'amber_bronze'], 'emerald_brass');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const lampHeight = clamp(options.lampHeight, 0.34, 0.50, 0.42);
  const hasPenTray = options.hasPenTray !== undefined ? Boolean(options.hasPenTray) : true;
  const shadeTilt = clamp(options.shadeTilt, 0.0, 1.0, 0.25);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.7, 1.4, 1.0);

  setAppliedOptions({
    colorway, accentColor, lampHeight, hasPenTray, shadeTilt, nightMode, scale: scaleVal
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
    emerald_brass: {
      glass: '#147A42', glassDayGlow: '#0B4D29', glassNightGlow: '#20B862',
      brass: '#D4A24C', brassDark: '#7A5A28', wood: '#6E4726',
      felt: '#1F422D', cord: '#3A3028', inner: '#F7F1DC', bulb: '#FF9E2C'
    },
    cobalt_pewter: {
      glass: '#1E54A8', glassDayGlow: '#103166', glassNightGlow: '#367AE8',
      brass: '#B8C4D0', brassDark: '#55606E', wood: '#4A3933',
      felt: '#223142', cord: '#2E333B', inner: '#EEF4FA', bulb: '#FFD180'
    },
    amber_bronze: {
      glass: '#C96F1A', glassDayGlow: '#7A3E0A', glassNightGlow: '#F29A2E',
      brass: '#A67542', brassDark: '#4F3620', wood: '#57331C',
      felt: '#3E2B1E', cord: '#33261E', inner: '#FAF0D7', bulb: '#FFAE42'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.emerald_brass;
  const bulbHex = resolveHex(accentColor, pal.bulb);

  const S = scaleVal;
  const totalH = lampHeight * S;
  const feltH = 0.005 * S;
  const plinthW = 0.178 * S;
  const plinthH = 0.022 * S;
  const plinthD = (hasPenTray ? 0.172 : 0.136) * S;
  const walnutW = plinthW - 0.020 * S;
  const walnutH = 0.016 * S;
  const walnutD = 0.114 * S;
  const crownW = walnutW - 0.024 * S;
  const crownH = 0.015 * S;
  const crownD = walnutD - 0.022 * S;
  const stemBaseZ = hasPenTray ? -0.026 * S : -0.008 * S;
  const baseTopY = feltH + plinthH + walnutH + crownH;
  const stemTopY = totalH - 0.072 * S;
  const yokePivotY = stemTopY + 0.014 * S;
  const yokePivotZ = stemBaseZ + 0.036 * S;
  const shadeW = 0.238 * S;
  const shadeWallH = 0.056 * S;
  const shadeArchH = 0.046 * S;
  const shadeD = 0.128 * S;
  const penTrayZ = plinthD * 0.5 - 0.032 * S;
  const rStem = 0.0105 * S;
  const rYoke = 0.0062 * S;
  const rCord = 0.0044 * S;
  const rBead = 0.0040 * S;
  const rFoot = 0.010 * S;
  const smooth = roleProfile.smoothness || 2.35;

  const L = strictLayout({
    S, totalH, feltH, plinthW, plinthH, plinthD,
    walnutW, walnutH, walnutD, crownW, crownH, crownD,
    stemBaseZ, baseTopY, stemTopY, yokePivotY, yokePivotZ,
    shadeW, shadeWallH, shadeArchH, shadeD, penTrayZ,
    rStem, rYoke, rCord, rBead, rFoot, smooth
  });

  const matFelt = makeMat('mat_lamp_felt', 'cloth_accent', {
    color: pal.felt, roughness: 0.90, metalness: 0.0, microKind: 'cloth_fold'
  });
  const matBrass = makeMat('mat_lamp_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.25, metalness: 0.56, hdrMetalness: 0.92, microKind: 'metal'
  });
  const matBrassDark = makeMat('mat_lamp_brass_dark', 'secondary_trim', {
    color: pal.brassDark, roughness: 0.38, metalness: 0.52, hdrMetalness: 0.84, microKind: 'metal'
  });
  const matWood = makeMat('mat_lamp_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.72, metalness: 0.03, microKind: 'wood'
  });
  const matCord = makeMat('mat_lamp_cord', 'cloth_accent', {
    color: pal.cord, roughness: 0.84, metalness: 0.02, microKind: 'cloth'
  });
  const matShadeGlass = makeMat('mat_lamp_shade_glass', 'glass_clear', {
    color: pal.glass, roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.88, depthWrite: false, side: THREE.FrontSide,
    transparentLayer: 'outer', renderOrder: 6,
    emissive: nightMode ? pal.glassNightGlow : pal.glassDayGlow,
    emissiveIntensity: nightMode ? 0.62 : 0.08,
    dayEmissive: pal.glassDayGlow, dayEmissiveIntensity: 0.08,
    nightEmissive: pal.glassNightGlow, nightEmissiveIntensity: 0.62
  });
  const matShadeInner = makeMat('mat_lamp_shade_inner', 'primary_surface', {
    color: pal.inner, roughness: 0.30, metalness: 0.02,
    emissive: nightMode ? '#FFE099' : '#FFF4D6',
    emissiveIntensity: nightMode ? 0.85 : 0.10,
    dayEmissive: '#FFF4D6', dayEmissiveIntensity: 0.10,
    nightEmissive: '#FFE099', nightEmissiveIntensity: 0.85
  });
  const matBulb = makeMat('mat_lamp_bulb', 'emissive_core', {
    color: '#FFF6DE', roughness: 0.12, metalness: 0.10,
    emissive: bulbHex, emissiveIntensity: nightMode ? 1.85 : 0.24,
    dayEmissive: bulbHex, dayEmissiveIntensity: 0.24,
    nightEmissive: bulbHex, nightEmissiveIntensity: 1.85,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.emerald_brass;
    const bHex = rHex(applied.accentColor, p.bulb);
    if (matByName.mat_lamp_felt) matByName.mat_lamp_felt.color.set(p.felt);
    if (matByName.mat_lamp_brass) matByName.mat_lamp_brass.color.set(p.brass);
    if (matByName.mat_lamp_brass_dark) matByName.mat_lamp_brass_dark.color.set(p.brassDark);
    if (matByName.mat_lamp_wood) matByName.mat_lamp_wood.color.set(p.wood);
    if (matByName.mat_lamp_cord) matByName.mat_lamp_cord.color.set(p.cord);
    if (matByName.mat_lamp_shade_glass) {
      matByName.mat_lamp_shade_glass.color.set(p.glass);
      setDayEmissive(matByName.mat_lamp_shade_glass, p.glassDayGlow, 0.08);
      setNightEmissive(matByName.mat_lamp_shade_glass, p.glassNightGlow, 0.62);
    }
    if (matByName.mat_lamp_shade_inner) {
      matByName.mat_lamp_shade_inner.color.set(p.inner);
      setDayEmissive(matByName.mat_lamp_shade_inner, '#FFF4D6', 0.10);
      setNightEmissive(matByName.mat_lamp_shade_inner, '#FFE099', 0.85);
    }
    if (matByName.mat_lamp_bulb) {
      setDayEmissive(matByName.mat_lamp_bulb, bHex, 0.24);
      setNightEmissive(matByName.mat_lamp_bulb, bHex, 1.85);
    }
  });

  const baseNodes = [];

  const feltGeo = makeRoundedBox(L.plinthW - 0.014 * S, L.feltH, L.plinthD - 0.014 * S, 0.002 * S, 1, L.smooth);
  const feltMesh = makeMesh('lamp_felt_pad', feltGeo, matFelt);
  feltMesh.position.set(0, L.feltH * 0.5, 0);
  animGroup.add(feltMesh);
  baseNodes.push(feltMesh);
  feltGeo.dispose();

  const plinthGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.007 * S, 2, L.smooth, 0.94));
  const plinthMesh = markNamedPart(makeMesh('lamp_base_plinth', plinthGeo, matBrass));
  plinthMesh.position.set(0, L.feltH + L.plinthH * 0.5, 0);
  animGroup.add(plinthMesh);
  baseNodes.push(plinthMesh);
  plinthGeo.dispose();

  const walnutGeo = makeRoundedBox(L.walnutW, L.walnutH, L.walnutD, 0.005 * S, 2, L.smooth, 0.96);
  const walnutMesh = markNamedPart(makeMesh('lamp_base_walnut_tier', walnutGeo, matWood));
  walnutMesh.position.set(0, L.feltH + L.plinthH + L.walnutH * 0.5 - 0.001 * S, L.stemBaseZ);
  animGroup.add(walnutMesh);
  baseNodes.push(walnutMesh);
  walnutGeo.dispose();

  const crownGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.crownW, L.crownH, L.crownD, 0.005 * S, 2, L.smooth, 0.88));
  const crownMesh = markNamedPart(makeMesh('lamp_base_crown', crownGeo, matBrass));
  crownMesh.position.set(0, L.feltH + L.plinthH + L.walnutH + L.crownH * 0.5 - 0.002 * S, L.stemBaseZ);
  animGroup.add(crownMesh);
  baseNodes.push(crownMesh);
  crownGeo.dispose();

  const footGeo = new THREE.SphereGeometry(L.rFoot, 8, 6);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const foot = makeMesh(`lamp_base_rivet_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matBrassDark);
      foot.scale.set(1.0, 0.45, 1.0);
      foot.position.set(sx * (L.plinthW * 0.5 - 0.018 * S), L.feltH + L.plinthH - 0.001 * S, sz * (L.plinthD * 0.5 - 0.018 * S));
      animGroup.add(foot);
    }
  }
  footGeo.dispose();

  const plaqueDecal = makeCanvasDecal('mat_lamp_plaque_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#5C431C';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#E6C275';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#F7DF9C';
    ctx2d.font = 'bold 26px Georgia, serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('BANKERS · 1909', w * 0.5, h * 0.52, w - 34);
  }, { width: 256, height: 64, roughness: 0.30, metalness: 0.35 });
  mountSurfaceDecal('lamp_front_plaque', plinthMesh, plaqueDecal, [0.088 * S, 0.015 * S], {
    face: '+z',
    offsetUV: [0, 0],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  if (hasPenTray) {
    const trayW = L.plinthW - 0.032 * S;
    const trayH = 0.014 * S;
    const trayD = 0.034 * S;
    const trayGeo = makeRecessedPanel(trayW, trayH, trayD, 0.0055 * S, 0.0085 * S, 0.002 * S, { upAxis: '+y' });
    const trayMesh = markNamedPart(makeMesh('lamp_pen_tray', trayGeo, matBrassDark));
    trayMesh.position.set(0, L.feltH + L.plinthH + trayH * 0.5 - 0.003 * S, L.penTrayZ);
    animGroup.add(trayMesh);
    baseNodes.push(trayMesh);
    trayGeo.dispose();

    const penY = L.feltH + L.plinthH + 0.0068 * S;
    const penBodyGeo = makeLatheProfile([
      [0, -0.056 * S], [0.0028 * S, -0.054 * S], [0.0048 * S, -0.018 * S],
      [0.0046 * S, 0.032 * S], [0.0032 * S, 0.044 * S], [0, 0.046 * S]
    ], 12);
    const penBody = markNamedPart(makeMesh('lamp_fountain_pen', penBodyGeo, matWood));
    penBody.rotation.z = -Math.PI * 0.5;
    penBody.rotation.y = 0.04;
    penBody.position.set(-0.004 * S, penY, L.penTrayZ);
    animGroup.add(penBody);
    penBodyGeo.dispose();

    const penBandGeo = makeLatheProfile([
      [0, -0.005 * S], [0.0052 * S, -0.005 * S], [0.0052 * S, 0.005 * S], [0, 0.005 * S]
    ], 12);
    const penBand = makeMesh('lamp_pen_band', penBandGeo, matBrass);
    penBand.rotation.z = -Math.PI * 0.5;
    penBand.position.set(0.006 * S, penY, L.penTrayZ);
    animGroup.add(penBand);
    penBandGeo.dispose();

    const penNibGeo = makeLatheProfile([
      [0, 0], [0.0030 * S, 0.001 * S], [0.0016 * S, 0.012 * S], [0, 0.017 * S]
    ], 8);
    const penNib = makeMesh('lamp_pen_nib', penNibGeo, matBrass);
    penNib.rotation.z = -Math.PI * 0.5;
    penNib.position.set(0.039 * S, penY, L.penTrayZ - 0.0015 * S);
    animGroup.add(penNib);
    penNibGeo.dispose();

    const clipGeo = makeRoundedBox(0.032 * S, 0.0024 * S, 0.0028 * S, 0.0008 * S, 1, 2.2);
    const penClip = makeMesh('lamp_pen_clip', clipGeo, matBrass);
    penClip.position.set(-0.022 * S, penY + 0.0052 * S, L.penTrayZ + 0.001 * S);
    animGroup.add(penClip);
    clipGeo.dispose();
  }

  const grommetGeo = makeLatheProfile([
    [0, 0], [0.009 * S, 0], [0.009 * S, 0.006 * S], [0.0065 * S, 0.012 * S], [0, 0.012 * S]
  ], 10);
  const grommet = makeMesh('lamp_cord_grommet', grommetGeo, matBrassDark);
  grommet.rotation.x = -Math.PI * 0.5;
  grommet.position.set(0, L.feltH + L.plinthH * 0.52, -L.plinthD * 0.5 + 0.002 * S);
  animGroup.add(grommet);
  grommetGeo.dispose();

  const cordPts = [
    [0, L.feltH + L.plinthH * 0.52, -L.plinthD * 0.5 - 0.004 * S],
    [0, L.rCord + 0.004 * S, -L.plinthD * 0.5 - 0.032 * S],
    [0.024 * S, L.rCord + 0.0005 * S, -L.plinthD * 0.5 - 0.062 * S],
    [0.056 * S, L.rCord + 0.0005 * S, -L.plinthD * 0.5 - 0.048 * S],
    [0.072 * S, L.rCord + 0.0005 * S, -L.plinthD * 0.5 - 0.018 * S]
  ];
  const cordGeo = makeTaperedTube(cordPts, L.rCord, 18, 8, { capEnds: true });
  const cordMesh = makeMesh('lamp_power_cord', cordGeo, matCord);
  animGroup.add(cordMesh);
  cordGeo.dispose();

  const collarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0], [0.034 * S, 0], [0.032 * S, 0.010 * S], [0.022 * S, 0.018 * S],
    [0.025 * S, 0.026 * S], [0.016 * S, 0.036 * S], [0.014 * S, 0.046 * S], [0, 0.046 * S]
  ], 16));
  const collarMesh = markNamedPart(makeMesh('lamp_stem_collar', collarGeo, matBrass));
  collarMesh.position.set(0, L.baseTopY - 0.004 * S, L.stemBaseZ);
  animGroup.add(collarMesh);
  collarGeo.dispose();

  const stemSpanH = L.stemTopY - (L.baseTopY + 0.026 * S);
  const stemPts = [
    [0, L.baseTopY + 0.026 * S, L.stemBaseZ],
    [0, L.baseTopY + 0.026 * S + stemSpanH * 0.34, L.stemBaseZ - 0.024 * S],
    [0, L.baseTopY + 0.026 * S + stemSpanH * 0.72, L.stemBaseZ - 0.018 * S],
    [0, L.stemTopY, L.stemBaseZ + 0.008 * S]
  ];
  const stemGeo = makeTaperedTube(stemPts, [L.rStem * 1.18, L.rStem, L.rStem * 0.94, L.rStem * 0.90], 20, 12, { capEnds: true });
  const stemMesh = markNamedPart(makeMesh('lamp_curved_stem', stemGeo, matBrass));
  animGroup.add(stemMesh);
  stemGeo.dispose();

  const midBeadGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, -0.011 * S], [0.014 * S, -0.008 * S], [0.0185 * S, 0], [0.014 * S, 0.008 * S], [0, 0.011 * S]
  ], 14));
  const midBead = makeMesh('lamp_stem_mid_bead', midBeadGeo, matBrassDark);
  midBead.position.set(0, L.baseTopY + 0.026 * S + stemSpanH * 0.42, L.stemBaseZ - 0.023 * S);
  animGroup.add(midBead);
  midBeadGeo.dispose();

  const knuckleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.024 * S, 0.028 * S, 0.007 * S, 2, L.smooth));
  const knuckleMesh = markNamedPart(makeMesh('lamp_yoke_knuckle', knuckleGeo, matBrassDark));
  knuckleMesh.position.set(0, L.stemTopY, L.stemBaseZ + 0.008 * S);
  animGroup.add(knuckleMesh);
  knuckleGeo.dispose();

  const yokeHalfW = L.shadeW * 0.5 + 0.012 * S;
  const thumbGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0], [0.008 * S, 0], [0.012 * S, 0.007 * S], [0.014 * S, 0.014 * S],
    [0.010 * S, 0.019 * S], [0, 0.020 * S]
  ], 12));

  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const armPts = [
      [sx * 0.010 * S, L.stemTopY, L.stemBaseZ + 0.008 * S],
      [sx * (yokeHalfW * 0.62), L.stemTopY + 0.004 * S, L.stemBaseZ + 0.006 * S],
      [sx * (yokeHalfW + 0.004 * S), L.yokePivotY, L.yokePivotZ - 0.016 * S],
      [sx * yokeHalfW, L.yokePivotY, L.yokePivotZ]
    ];
    const armGeo = makeTaperedTube(armPts, L.rYoke, 16, 10, { capEnds: true });
    const armMesh = makeMesh(`lamp_yoke_arm_${tag}`, armGeo, matBrass);
    animGroup.add(armMesh);
    armGeo.dispose();

    const thumb = makeMesh(`lamp_thumbscrew_${tag}`, thumbGeo, matBrass);
    thumb.rotation.z = sx > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
    thumb.position.set(sx * (yokeHalfW - 0.002 * S), L.yokePivotY, L.yokePivotZ);
    animGroup.add(thumb);
  }
  thumbGeo.dispose();

  const shadePivot = markNamedPart(mountPivotAtLocal('shade_pivot', animGroup, [0, L.yokePivotY, L.yokePivotZ], {
    role: 'shade_tilt',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-25, 45] },
    defaultOpenRatio: shadeTilt
  }));
  const tiltRad = (-0.28 + shadeTilt * 0.84);
  const shadeTiltOffset = makeOffsetGroup(shadePivot, 'shade_tilt_offset', { rot: [tiltRad, 0, 0] });

  const shadeOuterGeo = makeVaultedChestBox(L.shadeW, L.shadeW * 0.92, L.shadeWallH, L.shadeD, L.shadeD * 0.88, L.shadeArchH, {
    hollow: true, wallThickness: 0.007 * S
  });
  const shadeOuterMesh = markNamedPart(makeMesh('lamp_emerald_shade', shadeOuterGeo, matShadeGlass));
  shadeOuterMesh.position.set(0, 0.004 * S, 0);
  shadeTiltOffset.add(shadeOuterMesh);
  shadeOuterGeo.dispose();

  const shadeInnerGeo = makeVaultedChestBox(
    L.shadeW - 0.018 * S, L.shadeW * 0.92 - 0.018 * S,
    L.shadeWallH - 0.006 * S, L.shadeD - 0.018 * S, L.shadeD * 0.88 - 0.018 * S,
    L.shadeArchH - 0.008 * S, { hollow: true, wallThickness: 0.005 * S }
  );
  const shadeInnerMesh = makeMesh('lamp_shade_white_liner', shadeInnerGeo, matShadeInner, false);
  shadeInnerMesh.position.set(0, 0.002 * S, 0);
  shadeTiltOffset.add(shadeInnerMesh);
  shadeInnerGeo.dispose();

  const endCapPts = [
    [-L.shadeD * 0.46, -L.shadeWallH * 0.48],
    [L.shadeD * 0.46, -L.shadeWallH * 0.48],
    [L.shadeD * 0.42, L.shadeWallH * 0.46],
    [0, L.shadeWallH * 0.48 + L.shadeArchH * 0.88],
    [-L.shadeD * 0.42, L.shadeWallH * 0.46]
  ];
  const endCapGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(endCapPts, 0.009 * S, 0.0025 * S, {
    axis: 'x', cornerRadius: 0.010 * S, bevelSegments: 1
  }));
  for (const sx of [-1, 1]) {
    const cap = makeMesh(`lamp_shade_endcap_${sx > 0 ? 'l' : 'r'}`, endCapGeo, matBrass);
    cap.position.set(sx * (L.shadeW * 0.5 + 0.001 * S), 0.004 * S, 0);
    shadeTiltOffset.add(cap);
  }
  endCapGeo.dispose();

  const spineGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.shadeW * 0.94, 0.009 * S, 0.016 * S, 0.003 * S, 1, L.smooth));
  const spineMesh = makeMesh('lamp_shade_top_spine', spineGeo, matBrass);
  spineMesh.position.set(0, L.shadeWallH * 0.5 + L.shadeArchH + 0.004 * S, 0);
  shadeTiltOffset.add(spineMesh);
  spineGeo.dispose();

  const studGeo = new THREE.SphereGeometry(0.0042 * S, 7, 5);
  for (const [si, sx] of [[1, -L.shadeW * 0.34], [2, 0], [3, L.shadeW * 0.34]]) {
    const stud = makeMesh(`lamp_spine_stud_${si}`, studGeo, matBrassDark);
    stud.position.set(sx, L.shadeWallH * 0.5 + L.shadeArchH + 0.0095 * S, 0);
    shadeTiltOffset.add(stud);
  }
  studGeo.dispose();

  const socketCupGeo = makeLatheProfile([
    [0, 0], [0.015 * S, 0], [0.017 * S, 0.012 * S], [0.015 * S, 0.030 * S],
    [0.012 * S, 0.036 * S], [0, 0.036 * S]
  ], 14);
  const socketCup = markNamedPart(makeMesh('lamp_bulb_socket', socketCupGeo, matBrassDark));
  socketCup.rotation.z = Math.PI * 0.5;
  socketCup.position.set(0.056 * S, 0.006 * S, 0);
  shadeTiltOffset.add(socketCup);
  socketCupGeo.dispose();

  const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', shadeTiltOffset, [0, 0.006 * S, 0], {
    role: 'energy_core',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-15, 15] }
  }));

  const bulbGeo = makeLatheProfile([
    [0, -0.022 * S], [0.012 * S, -0.021 * S], [0.014 * S, -0.012 * S],
    [0.022 * S, 0.006 * S], [0.024 * S, 0.022 * S], [0.016 * S, 0.034 * S], [0, 0.038 * S]
  ], 14);
  const bulbMesh = markNamedPart(makeMesh('lamp_edison_bulb', bulbGeo, matBulb, false));
  bulbMesh.rotation.z = Math.PI * 0.5;
  bulbMesh.position.set(0.004 * S, 0, 0);
  corePivot.add(bulbMesh);
  bulbGeo.dispose();

  const filamentGeo = new THREE.TorusGeometry(0.009 * S, 0.0016 * S, 6, 12);
  const filamentMesh = makeMesh('lamp_bulb_filament', filamentGeo, matBulb, false);
  filamentMesh.position.set(-0.006 * S, 0, 0);
  corePivot.add(filamentMesh);
  filamentGeo.dispose();

  const chainX = 0.058 * S;
  const chainTopY = L.yokePivotY - 0.012 * S;
  const chainLen = Math.min(0.115 * S, (L.yokePivotY - L.baseTopY) * 0.44);
  const chainZ = L.yokePivotZ - 0.006 * S;
  const chainStemGeo = makeTaperedTube([
    [chainX, chainTopY, chainZ],
    [chainX + 0.002 * S, chainTopY - chainLen, chainZ]
  ], 0.0015 * S, 6, 6, { capEnds: true });
  const chainStem = makeMesh('lamp_pull_chain_wire', chainStemGeo, matBrass);
  animGroup.add(chainStem);
  chainStemGeo.dispose();

  const beadGeo = new THREE.SphereGeometry(L.rBead, 7, 5);
  const beadCount = 6;
  for (let i = 0; i < beadCount; i++) {
    const t = (i + 1) / (beadCount + 1);
    const bead = makeMesh(`lamp_chain_bead_${i + 1}`, beadGeo, matBrass);
    bead.position.set(chainX + 0.002 * S * t, chainTopY - chainLen * t, chainZ);
    animGroup.add(bead);
  }
  beadGeo.dispose();

  const acornGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, -0.020 * S], [0.0045 * S, -0.016 * S], [0.0072 * S, -0.008 * S],
    [0.0068 * S, 0.001 * S], [0.0038 * S, 0.006 * S], [0, 0.008 * S]
  ], 10));
  const acornMesh = markNamedPart(makeMesh('lamp_pull_chain_acorn', acornGeo, matBrass));
  acornMesh.position.set(chainX + 0.002 * S, chainTopY - chainLen - 0.004 * S, chainZ);
  animGroup.add(acornMesh);
  acornGeo.dispose();

  addSocket('interior_socket', corePivot, [0, -0.018 * S, 0], [0, 0, 0], {
    accepts: ['vfx_status']
  });
  addSocket('top_stack', animGroup, [0, L.feltH + L.plinthH + 0.004 * S, L.penTrayZ], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(baseNodes, {
    name: 'col_lamp_base',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(shadeTiltOffset, {
    name: 'col_lamp_shade',
    type: 'box',
    parentNode: shadeTiltOffset,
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