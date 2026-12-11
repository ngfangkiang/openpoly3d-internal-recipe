// Asset: classic_bankers_lamp | Pack: lighting_lamps | OpenPoly3D V1.0 Recipe
// Classic emerald-glass & antique-brass banker's desk lamp with articulated tilting shade,
// Edison bulb core, beaded brass pull-chain switch, braided rear cord, and optional executive pen tray.

export const meta = {
  id: 'classic_bankers_lamp',
  name: 'Classic Bankers Lamp',
  pack: 'lighting_lamps',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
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
  affordances: ['placeable_tabletop', 'light_source', 'articulated_shade', 'customizable_colorway'],
  sceneTags: ['lamp', 'lighting', 'bankers_lamp', 'desk', 'vintage', 'brass', 'library', 'study'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Front plinth deck / pen tray surface for small desk items like keys or pocket watches',
    vfx_emitter: 'Under-shade bulb core anchor for warm light-cone or dust-mote VFX'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'emerald_brass',
      options: ['emerald_brass', 'amber_bronze', 'cobalt_chrome']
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
      max: 0.52,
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
      max: 1.5,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Classic Emerald Brass',
      values: { colorway: 'emerald_brass', accentColor: '', lampHeight: 0.42, hasPenTray: true, shadeTilt: 0.25, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Desk Lamp',
      values: { colorway: 'cobalt_chrome', accentColor: '', lampHeight: 0.34, hasPenTray: false, shadeTilt: 0.0, nightMode: false, scale: 0.8 }
    },
    grand_max: {
      label: 'Executive Tall Lamp',
      values: { colorway: 'amber_bronze', accentColor: '', lampHeight: 0.52, hasPenTray: true, shadeTilt: 0.5, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Midnight Study Glow',
      values: { colorway: 'emerald_brass', accentColor: '#FF9E2C', lampHeight: 0.44, hasPenTray: true, shadeTilt: 0.35, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Minimalist Library Lamp',
      values: { colorway: 'amber_bronze', accentColor: '#00E5FF', lampHeight: 0.46, hasPenTray: false, shadeTilt: 0.75, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'vintage_brass_desk_clock',
    'antique_inkwell_set',
    'leather_desk_blotter',
    'wall_mounted_brass_sconce'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
    makeLatheProfile, makeTaperedTube, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['emerald_brass', 'amber_bronze', 'cobalt_chrome'], 'emerald_brass');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const lampHeight = clamp(options.lampHeight, 0.34, 0.52, 0.42);
  const hasPenTray = options.hasPenTray !== undefined ? Boolean(options.hasPenTray) : true;
  const shadeTilt = clamp(options.shadeTilt, 0.0, 1.0, 0.25);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.7, 1.5, 1.0);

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
      shade: '#157A4B',
      shadeInner: '#FFF6E5',
      brass: '#D4A24C',
      darkMetal: '#463A2C',
      wood: '#6E4726',
      felt: '#1F3A2B',
      cord: '#5A3A22',
      pen: '#7A1F2B',
      bulb: '#FFE7B3',
      glow: '#FF9E2C'
    },
    amber_bronze: {
      shade: '#C87424',
      shadeInner: '#FFF3DC',
      brass: '#A8763E',
      darkMetal: '#382C24',
      wood: '#54321D',
      felt: '#2D2620',
      cord: '#3A2A1E',
      pen: '#234232',
      bulb: '#FFE0A3',
      glow: '#FFAE42'
    },
    cobalt_chrome: {
      shade: '#1E56A0',
      shadeInner: '#F4F8FF',
      brass: '#B8C4D0',
      darkMetal: '#3A414A',
      wood: '#3E4550',
      felt: '#1F252E',
      cord: '#2E333B',
      pen: '#1E3A5F',
      bulb: '#EBF5FF',
      glow: '#8FD3F4'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.emerald_brass;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const totalH = lampHeight * S;
  const feltH = 0.008 * S;
  const baseW = 0.168 * S;
  const baseD = (hasPenTray ? 0.196 : 0.162) * S;
  const baseH = 0.028 * S;
  const collarH = 0.014 * S;
  const baseTopY = feltH + baseH;
  const collarTopY = baseTopY + collarH;
  const stemZ = (hasPenTray ? -0.024 : -0.008) * S;
  const domeH = 0.026 * S;
  const knuckleY = collarTopY + domeH + (totalH - 0.165 * S) * 0.56;
  const shadeY = totalH - 0.056 * S;
  const shadeZ = stemZ + 0.052 * S;
  const shadeW = 0.236 * S;
  const shadeHalfW = shadeW * 0.5;
  const shadeD = 0.132 * S;
  const shadeHalfD = shadeD * 0.5;
  const shadeH = 0.088 * S;
  const rArm = 0.0075 * S;
  const rCord = 0.0055 * S;
  const rBulb = 0.023 * S;
  const rPen = 0.0062 * S;
  const shadeTiltRad = (-0.24 + shadeTilt * 0.68);
  const trayZ = baseD * 0.5 - 0.036 * S;
  const frontSocketZ = hasPenTray ? trayZ : baseD * 0.24;
  const chainX = 0.038 * S;
  const chainTopY = shadeY - 0.028 * S;
  const chainZ = shadeZ - 0.016 * S;
  const smoothness = roleProfile.smoothness || 2.35;
  const bevelSegs = roleProfile.bevelSegments || 2;
  const weatherMode = roleProfile.weatheringPreset === 'worn' ? 'subtle' : (roleProfile.weatheringPreset || 'subtle');

  const L = strictLayout({
    S, totalH, feltH, baseW, baseD, baseH, collarH, baseTopY, collarTopY,
    stemZ, domeH, knuckleY, shadeY, shadeZ, shadeW, shadeHalfW, shadeD, shadeHalfD, shadeH,
    rArm, rCord, rBulb, rPen, shadeTiltRad, trayZ, frontSocketZ,
    chainX, chainTopY, chainZ, smoothness, bevelSegs, hasPenTray
  });

  const matFelt = makeMat('mat_lamp_felt', 'cloth_accent', {
    color: pal.felt, roughness: 0.90, metalness: 0.0, microKind: 'cloth_fold'
  });
  const matWood = makeMat('mat_lamp_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.72, metalness: 0.03, weathering: weatherMode
  });
  const matBrass = makeMat('mat_lamp_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.25, metalness: 0.56, hdrMetalness: 0.92,
    microKind: 'metal', weathering: weatherMode
  });
  const matDarkMetal = makeMat('mat_lamp_dark_metal', 'secondary_trim', {
    color: pal.darkMetal, roughness: 0.36, metalness: 0.52, hdrMetalness: 0.84,
    microKind: 'knurled_grip'
  });
  const matShadeOuter = makeMat('mat_lamp_shade_outer', 'glass_clear', {
    color: pal.shade, roughness: 0.11, metalness: 0.12,
    clearcoat: 0.82, clearcoatRoughness: 0.08,
    transparent: true, opacity: 0.86, depthWrite: false, side: THREE.FrontSide
  });
  const matShadeInner = makeMat('mat_lamp_shade_inner', 'primary_surface', {
    color: pal.shadeInner, roughness: 0.38, metalness: 0.04,
    emissive: glowHex, emissiveIntensity: nightMode ? 0.28 : 0.02,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.02,
    nightEmissive: glowHex, nightEmissiveIntensity: 0.28,
    nightUseAccent: true
  });
  const matBulb = makeMat('mat_lamp_bulb', 'emissive_core', {
    color: pal.bulb, roughness: 0.14, metalness: 0.08,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.85 : 0.22,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.85,
    nightUseAccent: true
  });
  const matCord = makeMat('mat_lamp_cord', 'secondary_trim', {
    color: pal.cord, roughness: 0.82, metalness: 0.02, microKind: 'cloth'
  });
  const matPen = makeMat('mat_lamp_pen', 'primary_surface', {
    color: pal.pen, roughness: 0.18, metalness: 0.14, clearcoat: 0.65, clearcoatRoughness: 0.12
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.emerald_brass;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_lamp_felt) matByName.mat_lamp_felt.color.set(p.felt);
    if (matByName.mat_lamp_wood) matByName.mat_lamp_wood.color.set(p.wood);
    if (matByName.mat_lamp_brass) matByName.mat_lamp_brass.color.set(p.brass);
    if (matByName.mat_lamp_dark_metal) matByName.mat_lamp_dark_metal.color.set(p.darkMetal);
    if (matByName.mat_lamp_shade_outer) matByName.mat_lamp_shade_outer.color.set(p.shade);
    if (matByName.mat_lamp_cord) matByName.mat_lamp_cord.color.set(p.cord);
    if (matByName.mat_lamp_pen) matByName.mat_lamp_pen.color.set(p.pen);
    if (matByName.mat_lamp_shade_inner) {
      matByName.mat_lamp_shade_inner.color.set(p.shadeInner);
      setDayEmissive(matByName.mat_lamp_shade_inner, gHex, 0.02);
      setNightEmissive(matByName.mat_lamp_shade_inner, gHex, 0.28);
    }
    if (matByName.mat_lamp_bulb) {
      matByName.mat_lamp_bulb.color.set(p.bulb);
      setDayEmissive(matByName.mat_lamp_bulb, gHex, 0.22);
      setNightEmissive(matByName.mat_lamp_bulb, gHex, 1.85);
    }
  });

  // 1. Base Assembly (Felt Pad -> Wood Plinth -> Brass Step Collar -> Turned Cupola)
  const feltGeo = makeRoundedBox(L.baseW - 0.008 * S, L.feltH, L.baseD - 0.008 * S, 0.004 * S, 1, 2.4);
  const feltMesh = makeMesh('lamp_felt_pad', feltGeo, matFelt);
  feltMesh.position.set(0, L.feltH * 0.5, 0);
  animGroup.add(feltMesh);
  feltGeo.dispose();

  const plinthGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.baseW, L.baseH + 0.004 * S, L.baseD, 0.009 * S, {
    segments: L.bevelSegs, smoothness: L.smoothness, taper: 0.94, taperAnchor: 'bottom'
  }));
  const plinthMesh = markNamedPart(makeMesh('lamp_base_plinth', plinthGeo, matWood));
  plinthMesh.position.set(0, L.feltH + L.baseH * 0.5 - 0.002 * S, 0);
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  const collarW = L.baseW - 0.022 * S;
  const collarD = (L.hasPenTray ? 0.112 : 0.132) * S;
  const collarGeo = bakeConvexEdgeHighlight(makeRoundedBox(collarW, L.collarH + 0.006 * S, collarD, 0.006 * S, {
    segments: L.bevelSegs, smoothness: 2.5, taper: 0.90, taperAnchor: 'bottom'
  }));
  const collarMesh = markNamedPart(makeMesh('lamp_base_collar', collarGeo, matBrass));
  collarMesh.position.set(0, L.baseTopY + L.collarH * 0.5 - 0.003 * S, L.stemZ);
  animGroup.add(collarMesh);
  collarGeo.dispose();

  const domeGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, -0.005 * S], [0.044 * S, -0.005 * S], [0.044 * S, 0.004 * S],
    [0.038 * S, 0.009 * S], [0.032 * S, 0.017 * S], [0.020 * S, L.domeH], [0, L.domeH]
  ], 20, null, 38));
  const domeMesh = markNamedPart(makeMesh('lamp_pedestal_dome', domeGeo, matBrass));
  domeMesh.position.set(0, L.collarTopY, L.stemZ);
  animGroup.add(domeMesh);
  domeGeo.dispose();

  // Corner decorative brass plinth studs
  const studGeo = new THREE.SphereGeometry(0.0065 * S, 8, 6);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const stud = makeMesh(`lamp_base_stud_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, studGeo, matBrass);
      stud.position.set(sx * (L.baseW * 0.5 - 0.016 * S), L.baseTopY + 0.001 * S, sz * (L.baseD * 0.5 - 0.016 * S));
      animGroup.add(stud);
    }
  }
  studGeo.dispose();

  // Front engraved brass maker's plaque decal
  const matPlaqueDecal = makeCanvasDecal('mat_lamp_plaque_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#B8893A';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#4A3312';
    ctx2d.lineWidth = 5;
    ctx2d.strokeRect(7, 7, w - 14, h - 14);
    ctx2d.fillStyle = '#3B260C';
    ctx2d.beginPath();
    ctx2d.arc(18, h * 0.5, 4.5, 0, Math.PI * 2);
    ctx2d.arc(w - 18, h * 0.5, 4.5, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.font = 'bold 26px Georgia, serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('EMERALITE 1909', w * 0.5, h * 0.52, w - 52);
  }, { width: 256, height: 80, roughness: 0.28, metalness: 0.45 });
  mountSurfaceDecal('lamp_front_plaque', plinthMesh, matPlaqueDecal, [0.072 * S, 0.018 * S], {
    face: '+z',
    offsetUV: [0, 0],
    surfaceOffset: 0.0045 * S,
    conformToSurface: 'auto',
    parent: animGroup
  });

  // Back-3/4 Polish: Rear rotary dimmer cap, brass cord strain-relief bushing & coiled braided cord
  const rearCapGeo = makeLatheProfile([
    [0, -0.004 * S], [0.011 * S, -0.004 * S], [0.011 * S, 0.007 * S],
    [0.009 * S, 0.011 * S], [0, 0.011 * S]
  ], 14, null, 35);
  const rearCap = makeMesh('lamp_rear_dimmer_knob', rearCapGeo, matDarkMetal);
  rearCap.rotation.x = -Math.PI * 0.5;
  rearCap.position.set(0, L.collarTopY + L.domeH * 0.48, L.stemZ - 0.032 * S);
  animGroup.add(rearCap);
  rearCapGeo.dispose();

  const grommetGeo = makeLatheProfile([
    [0, -0.008 * S], [0.011 * S, -0.008 * S], [0.011 * S, 0.005 * S],
    [0.008 * S, 0.014 * S], [0, 0.014 * S]
  ], 12, null, 35);
  const grommet = makeMesh('lamp_cord_grommet', grommetGeo, matDarkMetal);
  grommet.rotation.x = -Math.PI * 0.5;
  grommet.position.set(0, L.feltH + L.baseH * 0.46, -L.baseD * 0.5 + 0.002 * S);
  animGroup.add(grommet);
  grommetGeo.dispose();

  const cordGeo = makeTaperedTube([
    [0, L.feltH + L.baseH * 0.46, -L.baseD * 0.5 + 0.002 * S],
    [0, L.feltH + L.baseH * 0.34, -L.baseD * 0.5 - 0.020 * S],
    [0.018 * S, L.rCord, -L.baseD * 0.5 - 0.044 * S],
    [0.056 * S, L.rCord, -L.baseD * 0.5 - 0.052 * S],
    [0.088 * S, L.rCord, -L.baseD * 0.5 - 0.022 * S],
    [0.096 * S, L.rCord, -L.baseD * 0.5 + 0.020 * S]
  ], L.rCord, 20, 8, { profile: 'round', capEnds: true });
  const cordMesh = markNamedPart(makeMesh('lamp_braided_cord', cordGeo, matCord));
  animGroup.add(cordMesh);
  cordGeo.dispose();

  // 2. Optional Integrated Executive Pen Tray + Fountain Pen (Structure Knob)
  if (L.hasPenTray) {
    const trayW = L.baseW - 0.036 * S;
    const trayD = 0.036 * S;
    const trayH = 0.013 * S;
    const trayGeo = makeRecessedPanel(trayW, trayH, trayD, 0.006 * S, 0.007 * S, 0.0025 * S, { upAxis: '+y' });
    const trayMesh = markNamedPart(makeMesh('lamp_pen_tray', trayGeo, matBrass));
    trayMesh.position.set(0, L.baseTopY + trayH * 0.5 - 0.003 * S, L.trayZ);
    animGroup.add(trayMesh);
    trayGeo.dispose();

    const cradleGeo = makeRoundedBox(0.010 * S, 0.011 * S, 0.022 * S, 0.003 * S, 1, 2.6);
    for (const sx of [-1, 1]) {
      const cradle = makeMesh(`lamp_pen_cradle_${sx > 0 ? 'l' : 'r'}`, cradleGeo, matDarkMetal);
      cradle.position.set(sx * 0.036 * S, L.baseTopY + 0.006 * S, L.trayZ);
      animGroup.add(cradle);
    }
    cradleGeo.dispose();

    const penY = L.baseTopY + 0.0125 * S;
    const penBodyGeo = makeLatheProfile([
      [0, -0.058 * S], [0.0042 * S, -0.055 * S], [L.rPen, -0.038 * S],
      [L.rPen, 0.028 * S], [0.0048 * S, 0.042 * S], [0, 0.042 * S]
    ], 14, null, 35);
    const penBody = markNamedPart(makeMesh('lamp_fountain_pen', penBodyGeo, matPen));
    penBody.rotation.z = -Math.PI * 0.5;
    penBody.position.set(-0.004 * S, penY, L.trayZ);
    animGroup.add(penBody);
    penBodyGeo.dispose();

    const penBandGeo = makeLatheProfile([
      [0, -0.004 * S], [L.rPen + 0.0012 * S, -0.004 * S],
      [L.rPen + 0.0012 * S, 0.004 * S], [0, 0.004 * S]
    ], 14, null, 35);
    const penBand = makeMesh('lamp_pen_gold_band', penBandGeo, matBrass);
    penBand.rotation.z = -Math.PI * 0.5;
    penBand.position.set(0.010 * S, penY, L.trayZ);
    animGroup.add(penBand);
    penBandGeo.dispose();

    const penNibGeo = makeLatheProfile([
      [0, 0], [0.0046 * S, 0], [0.0036 * S, 0.008 * S], [0.0012 * S, 0.018 * S], [0, 0.020 * S]
    ], 12, null, 35);
    const penNib = makeMesh('lamp_pen_nib', penNibGeo, matBrass);
    penNib.rotation.z = -Math.PI * 0.5;
    penNib.position.set(0.036 * S, penY, L.trayZ);
    animGroup.add(penNib);
    penNibGeo.dispose();
  }

  // 3. Turned Brass Upright Column, Hinged Knuckle & Curved Swan-Neck Arm
  const stemBaseY = L.collarTopY + L.domeH - 0.006 * S;
  const stemLen = L.knuckleY - stemBaseY;
  const columnGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0], [0.019 * S, 0], [0.016 * S, stemLen * 0.14], [0.012 * S, stemLen * 0.28],
    [0.017 * S, stemLen * 0.46], [0.012 * S, stemLen * 0.60],
    [0.0105 * S, stemLen * 0.88], [0.014 * S, stemLen], [0, stemLen]
  ], 18, null, 38));
  const columnMesh = markNamedPart(makeMesh('lamp_brass_column', columnGeo, matBrass));
  columnMesh.position.set(0, stemBaseY, L.stemZ);
  animGroup.add(columnMesh);
  columnGeo.dispose();

  const knuckleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.026 * S, 0.028 * S, 0.028 * S, 0.008 * S, 2, 2.4));
  const knuckleMesh = markNamedPart(makeMesh('lamp_knuckle_joint', knuckleGeo, matBrass));
  knuckleMesh.position.set(0, L.knuckleY, L.stemZ);
  animGroup.add(knuckleMesh);
  knuckleGeo.dispose();

  const knuckleCapGeo = makeLatheProfile([
    [0, -0.004 * S], [0.011 * S, -0.004 * S], [0.011 * S, 0.005 * S], [0.008 * S, 0.009 * S], [0, 0.009 * S]
  ], 14, null, 35);
  for (const sx of [-1, 1]) {
    const cap = makeMesh(`lamp_knuckle_cap_${sx > 0 ? 'l' : 'r'}`, knuckleCapGeo, matDarkMetal);
    cap.rotation.z = sx > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
    cap.position.set(sx * 0.013 * S, L.knuckleY, L.stemZ);
    animGroup.add(cap);
  }
  knuckleCapGeo.dispose();

  const armPeakY = L.shadeY + 0.068 * S;
  const swanArmGeo = makeTaperedTube([
    [0, L.knuckleY + 0.004 * S, L.stemZ],
    [0, L.knuckleY + (armPeakY - L.knuckleY) * 0.52, L.stemZ - 0.012 * S],
    [0, armPeakY, L.stemZ + (L.shadeZ - L.stemZ) * 0.36],
    [0, armPeakY - 0.006 * S, L.shadeZ],
    [0, L.shadeY + 0.036 * S, L.shadeZ]
  ], [L.rArm * 1.15, L.rArm * 1.05, L.rArm, L.rArm * 0.95, L.rArm], 22, 12, { profile: 'round', capEnds: true });
  const swanArmMesh = markNamedPart(makeMesh('lamp_swan_arm', swanArmGeo, matBrass));
  animGroup.add(swanArmMesh);
  swanArmGeo.dispose();

  // Yoke Crown & Twin Side Yoke Arms embracing the shade's trunnion pivots
  const yokeHubGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, -0.012 * S], [0.013 * S, -0.012 * S], [0.016 * S, 0],
    [0.014 * S, 0.012 * S], [0.009 * S, 0.020 * S], [0, 0.020 * S]
  ], 16, null, 38));
  const yokeHub = markNamedPart(makeMesh('lamp_yoke_hub', yokeHubGeo, matBrass));
  yokeHub.position.set(0, L.shadeY + 0.044 * S, L.shadeZ);
  animGroup.add(yokeHub);
  yokeHubGeo.dispose();

  const trunnionX = L.shadeHalfW + 0.011 * S;
  const knobGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, -0.014 * S], [0.007 * S, -0.014 * S], [0.007 * S, 0.004 * S],
    [0.013 * S, 0.006 * S], [0.013 * S, 0.014 * S], [0.009 * S, 0.017 * S], [0, 0.017 * S]
  ], 16, null, 35));

  for (const sx of [-1, 1]) {
    const yokeArmGeo = makeTaperedTube([
      [0, L.shadeY + 0.046 * S, L.shadeZ],
      [sx * (L.shadeHalfW * 0.56), L.shadeY + 0.056 * S, L.shadeZ],
      [sx * (trunnionX + 0.004 * S), L.shadeY + 0.038 * S, L.shadeZ],
      [sx * trunnionX, L.shadeY, L.shadeZ]
    ], [0.0065 * S, 0.006 * S, 0.0058 * S, 0.0068 * S], 18, 10, { profile: 'round', capEnds: true });
    const yokeArm = markNamedPart(makeMesh(`lamp_yoke_arm_${sx > 0 ? 'l' : 'r'}`, yokeArmGeo, matBrass));
    animGroup.add(yokeArm);
    yokeArmGeo.dispose();

    const knob = markNamedPart(makeMesh(`lamp_trunnion_knob_${sx > 0 ? 'l' : 'r'}`, knobGeo, matDarkMetal));
    knob.rotation.z = sx > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
    knob.position.set(sx * trunnionX, L.shadeY, L.shadeZ);
    animGroup.add(knob);
  }
  knobGeo.dispose();

  // 4. Articulated Tilting Banker's Shade (Zeroed Rest Pose + Offset Sink)
  const shadePivot = markNamedPart(mountPivotAtLocal('shade_pivot', animGroup, [0, L.shadeY, L.shadeZ], {
    role: 'shade_tilt',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-35, 45] },
    defaultOpenRatio: shadeTilt
  }));
  const shadeOffset = makeOffsetGroup(shadePivot, 'shade_tilt_offset', { rot: [L.shadeTiltRad, 0, 0] });

  // Outer emerald-cased glass hood (2D profile extruded along X; u -> +Z, v -> +Y)
  const outerHoodPts = [
    [-L.shadeHalfD, -0.022 * S],
    [-L.shadeHalfD * 0.96, 0.016 * S],
    [-L.shadeHalfD * 0.62, 0.044 * S],
    [0.0, 0.050 * S],
    [L.shadeHalfD * 0.64, 0.036 * S],
    [L.shadeHalfD, -0.010 * S],
    [L.shadeHalfD * 0.88, -0.014 * S],
    [L.shadeHalfD * 0.54, 0.024 * S],
    [0.0, 0.038 * S],
    [-L.shadeHalfD * 0.54, 0.032 * S],
    [-L.shadeHalfD * 0.84, 0.010 * S],
    [-L.shadeHalfD * 0.88, -0.020 * S]
  ];
  const outerHoodGeo = makeBeveledExtrude(outerHoodPts, L.shadeW, 0.004 * S, {
    axis: 'x', cornerRadius: 0.004 * S, cornerSegments: 2, bevelSegments: 2, smoothBevel: true
  });
  const outerHoodMesh = markNamedPart(makeMesh('lamp_shade_glass_outer', outerHoodGeo, matShadeOuter));
  shadeOffset.add(outerHoodMesh);
  outerHoodGeo.dispose();

  // Inner white milk-glass reflector liner (inset by >= 0.006 * S on all faces to guarantee zero Z-fighting)
  const innerHoodPts = [
    [-L.shadeHalfD * 0.84, -0.018 * S],
    [-L.shadeHalfD * 0.78, 0.008 * S],
    [-L.shadeHalfD * 0.50, 0.029 * S],
    [0.0, 0.034 * S],
    [L.shadeHalfD * 0.50, 0.021 * S],
    [L.shadeHalfD * 0.82, -0.012 * S],
    [L.shadeHalfD * 0.76, -0.014 * S],
    [L.shadeHalfD * 0.45, 0.015 * S],
    [0.0, 0.027 * S],
    [-L.shadeHalfD * 0.45, 0.022 * S],
    [-L.shadeHalfD * 0.72, 0.004 * S],
    [-L.shadeHalfD * 0.78, -0.017 * S]
  ];
  const innerHoodGeo = makeBeveledExtrude(innerHoodPts, L.shadeW - 0.014 * S, 0.002 * S, {
    axis: 'x', cornerRadius: 0.003 * S, cornerSegments: 2, bevelSegments: 1, smoothBevel: true
  });
  const innerHoodMesh = markNamedPart(makeMesh('lamp_shade_glass_inner', innerHoodGeo, matShadeInner));
  shadeOffset.add(innerHoodMesh);
  innerHoodGeo.dispose();

  // Twin solid brass end-cheek plates sealing the glass trough at ±shadeHalfW
  const cheekPts = [
    [-L.shadeHalfD * 0.94, -0.019 * S],
    [-L.shadeHalfD * 0.90, 0.014 * S],
    [-L.shadeHalfD * 0.58, 0.040 * S],
    [0.0, 0.046 * S],
    [L.shadeHalfD * 0.60, 0.032 * S],
    [L.shadeHalfD * 0.94, -0.009 * S],
    [0.0, -0.016 * S]
  ];
  const cheekGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(cheekPts, 0.008 * S, 0.0025 * S, {
    axis: 'x', cornerRadius: 0.004 * S, cornerSegments: 2, bevelSegments: 1
  }));
  for (const sx of [-1, 1]) {
    const cheek = markNamedPart(makeMesh(`lamp_shade_cheek_${sx > 0 ? 'l' : 'r'}`, cheekGeo, matBrass));
    cheek.position.set(sx * (L.shadeHalfW + 0.003 * S), 0, 0);
    shadeOffset.add(cheek);
  }
  cheekGeo.dispose();

  // Front brass brow lip trim along lower front edge of glass shade
  const browTrimGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.shadeW + 0.010 * S, 0.007 * S, 0.010 * S, 0.0025 * S, 1, 2.5));
  const browTrim = makeMesh('lamp_shade_brow_trim', browTrimGeo, matBrass);
  browTrim.position.set(0, -0.011 * S, L.shadeHalfD + 0.002 * S);
  shadeOffset.add(browTrim);
  browTrimGeo.dispose();

  // 5. Internal Brass Bulb Socket & Edison Bulb Core (core_pivot)
  const socketCupGeo = makeLatheProfile([
    [0, -0.018 * S], [0.016 * S, -0.018 * S], [0.018 * S, -0.006 * S],
    [0.017 * S, 0.014 * S], [0.013 * S, 0.022 * S], [0, 0.022 * S]
  ], 16, null, 38);
  const socketCup = markNamedPart(makeMesh('lamp_bulb_socket', socketCupGeo, matBrass));
  socketCup.rotation.z = Math.PI * 0.5;
  socketCup.position.set(-0.048 * S, 0.004 * S, -0.004 * S);
  shadeOffset.add(socketCup);
  socketCupGeo.dispose();

  const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', shadeOffset, [0.006 * S, 0.004 * S, -0.004 * S], {
    role: 'energy_core',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-180, 180] }
  }));

  const bulbGeo = makeLatheProfile([
    [0, -0.042 * S], [0.012 * S, -0.040 * S], [0.014 * S, -0.026 * S],
    [L.rBulb * 0.92, -0.006 * S], [L.rBulb, 0.012 * S],
    [L.rBulb * 0.72, 0.030 * S], [0, 0.036 * S]
  ], 16, null, 40);
  const bulbMesh = markNamedPart(makeMesh('lamp_edison_bulb', bulbGeo, matBulb, false));
  bulbMesh.rotation.z = -Math.PI * 0.5;
  corePivot.add(bulbMesh);
  bulbGeo.dispose();

  // 6. Iconic Brass Ball-Chain Pull Switch (hanging vertically from socket underside)
  const pullChainPivot = markNamedPart(mountPivotAtLocal('pull_chain_pivot', animGroup, [L.chainX, L.chainTopY, L.chainZ], {
    role: 'pull_chain',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x', 'z'],
    limitsDeg: { x: [-20, 20], z: [-20, 20] }
  }));

  const chainFerruleGeo = makeLatheProfile([
    [0, 0.024 * S], [0.006 * S, 0.024 * S], [0.005 * S, 0.004 * S], [0.003 * S, 0], [0, 0]
  ], 10, null, 35);
  const chainFerrule = makeMesh('lamp_chain_ferrule', chainFerruleGeo, matBrass);
  pullChainPivot.add(chainFerrule);
  chainFerruleGeo.dispose();

  const chainLen = Math.max(0.085 * S, (L.chainTopY - L.collarTopY) * 0.42);
  const beadPairs = [[0, 0]];
  const beadCount = 6;
  for (let i = 0; i < beadCount; i++) {
    const yTop = -(i / beadCount) * chainLen;
    const yMid = -((i + 0.5) / beadCount) * chainLen;
    const yBot = -((i + 1) / beadCount) * chainLen;
    beadPairs.push([0.0022 * S, yTop], [0.0044 * S, yMid], [0.0022 * S, yBot]);
  }
  beadPairs.push(
    [0.0055 * S, -chainLen - 0.004 * S],
    [0.0085 * S, -chainLen - 0.012 * S],
    [0.0072 * S, -chainLen - 0.022 * S],
    [0.0032 * S, -chainLen - 0.028 * S],
    [0, -chainLen - 0.030 * S]
  );
  const pullChainGeo = bakeConvexEdgeHighlight(makeLatheProfile(beadPairs, 12, null, 35));
  const pullChainMesh = markNamedPart(makeMesh('lamp_pull_chain', pullChainGeo, matBrass));
  pullChainPivot.add(pullChainMesh);
  pullChainGeo.dispose();

  // 7. Standard Sockets & Analytical Colliders
  addSocket('top_stack', animGroup, [0, L.baseTopY + (L.hasPenTray ? 0.012 * S : 0.002 * S), L.frontSocketZ], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('vfx_emitter', corePivot, [0, -0.020 * S, 0], [0, 0, 0], {
    accepts: ['vfx_status']
  });

  addAutoCollider([feltMesh, plinthMesh, collarMesh], {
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