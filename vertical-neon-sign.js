// Asset: vertical_neon_sign | Pack: signage_billboard | OpenPoly3D V1.0 Recipe
// Wall-mounted stylized vertical neon sign with recessed illuminated marquee, 3D neon tubes, and rear transformer conduit.
export const meta = {
  id: 'vertical_neon_sign',
  name: 'Vertical Neon Sign',
  pack: 'signage_billboard',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'wall-back',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'wall',
    clearanceRadius: 0.65,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_wall', 'illuminated_signage', 'night_emissive', 'customizable_colorway'],
  sceneTags: ['sign', 'neon', 'billboard', 'urban', 'cyberpunk', 'nightlife', 'street', 'lighting'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Top crown anchor for mounting small security cameras, perched birds, or status beacons',
    vfx_emitter: 'Front neon marquee center for ambient glow sparks or rain-sizzle VFX'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'cyber_cyan',
      options: ['cyber_cyan', 'shibuya_magenta', 'retro_amber']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    signHeight: {
      type: 'number',
      group: 'proportion',
      default: 2.8,
      min: 2.0,
      max: 3.8,
      step: 0.2
    },
    hasTopCrown: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasSideArrow: {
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
      label: 'Cyber Arcade Marquee',
      values: { colorway: 'cyber_cyan', accentColor: '', signHeight: 2.8, hasTopCrown: true, hasSideArrow: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Alley Sign',
      values: { colorway: 'retro_amber', accentColor: '', signHeight: 2.0, hasTopCrown: false, hasSideArrow: false, nightMode: false, scale: 0.8 }
    },
    grand_max: {
      label: 'Grand Shibuya Tower Sign',
      values: { colorway: 'shibuya_magenta', accentColor: '', signHeight: 3.6, hasTopCrown: true, hasSideArrow: true, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Midnight Neon Glow',
      values: { colorway: 'cyber_cyan', accentColor: '#FF3B6B', signHeight: 3.0, hasTopCrown: true, hasSideArrow: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Pointer Blade Sign',
      values: { colorway: 'shibuya_magenta', accentColor: '#FF9E2C', signHeight: 2.6, hasTopCrown: false, hasSideArrow: true, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'street_neon_billboard',
    'cyber_vending_machine',
    'alley_ac_condenser_unit',
    'wall_mounted_street_lamp'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeGroup, makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeTaperedTube,
    makeLatheProfile, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['cyber_cyan', 'shibuya_magenta', 'retro_amber'], 'cyber_cyan');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const signHeight = clamp(options.signHeight, 2.0, 3.8, 2.8);
  const hasTopCrown = options.hasTopCrown !== undefined ? Boolean(options.hasTopCrown) : true;
  const hasSideArrow = options.hasSideArrow !== undefined ? Boolean(options.hasSideArrow) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, signHeight, hasTopCrown, hasSideArrow, nightMode, scale: scaleVal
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
    cyber_cyan: {
      housing: '#2B3340',
      trim: '#465468',
      metal: '#96A4B5',
      darkIron: '#252B33',
      neonMain: '#00E5FF',
      neonSub: '#FF3B6B',
      panelBg: '#121C2B',
      label: 'ARCADE'
    },
    shibuya_magenta: {
      housing: '#32293B',
      trim: '#564366',
      metal: '#A6A2B5',
      darkIron: '#26222E',
      neonMain: '#FF3B6B',
      neonSub: '#00E5FF',
      panelBg: '#1E1326',
      label: 'RAMEN'
    },
    retro_amber: {
      housing: '#38302A',
      trim: '#6B523E',
      metal: '#BFA98A',
      darkIron: '#2A2521',
      neonMain: '#FF9E2C',
      neonSub: '#3FD8D0',
      panelBg: '#211812',
      label: 'DINER'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.cyber_cyan;
  const neonMainHex = resolveHex(accentColor, pal.neonMain);
  const neonSubHex = pal.neonSub;

  const S = scaleVal;
  const cabW = 0.68 * S;
  const cabH = signHeight * S;
  const cabD = 0.22 * S;
  const borderW = 0.056 * S;
  const recessDepth = 0.062 * S;
  const wallPlateD = 0.044 * S;
  const wallPlateW = 0.28 * S;
  const wallPlateH = 0.34 * S;
  const bracketReach = 0.30 * S;
  const cabCenterZ = bracketReach + cabD * 0.5;
  const cabFrontZ = cabCenterZ + cabD * 0.5;
  const cabBackZ = cabCenterZ - cabD * 0.5;
  const recessFloorZ = cabFrontZ - recessDepth;
  const cabCenterY = cabH * 0.5;
  const capH = 0.072 * S;
  const crownH = hasTopCrown ? 0.32 * S : 0;
  const rTube = 0.011 * S;
  const rRivet = 0.012 * S;
  const rBolt = 0.014 * S;
  const rStrut = 0.017 * S;
  const rConduit = 0.015 * S;
  const rBeacon = 0.036 * S;
  const chevronCount = Math.max(2, Math.min(4, Math.round(signHeight)));

  const L = strictLayout({
    S, cabW, cabH, cabD, borderW, recessDepth,
    wallPlateD, wallPlateW, wallPlateH, bracketReach,
    cabCenterZ, cabFrontZ, cabBackZ, recessFloorZ, cabCenterY,
    capH, crownH, rTube, rRivet, rBolt, rStrut, rConduit, rBeacon,
    chevronCount, hasTopCrown, hasSideArrow
  });

  const smoothVal = roleProfile.smoothness || 2.35;
  const matHousing = makeMat('mat_sign_housing', 'primary_surface', {
    color: pal.housing,
    roughness: 0.72,
    metalness: 0.14,
    microTexture: true,
    microKind: 'panel_lines',
    weathering: roleProfile.weatheringPreset
  });
  const matTrim = makeMat('mat_sign_trim', 'secondary_trim', {
    color: pal.trim,
    roughness: 0.44,
    metalness: 0.30,
    hdrMetalness: 0.65
  });
  const matMetal = makeMat('mat_sign_metal', 'metal_hardware', {
    color: pal.metal,
    roughness: 0.28,
    metalness: 0.56,
    hdrMetalness: 0.88
  });
  const matDarkIron = makeMat('mat_sign_dark_iron', 'metal_hardware', {
    color: pal.darkIron,
    roughness: 0.36,
    metalness: 0.52,
    hdrMetalness: 0.82
  });
  const matCeramic = makeMat('mat_sign_ceramic', 'stone_mineral', {
    color: '#D8DDE4',
    roughness: 0.88,
    metalness: 0.02
  });
  const matGlass = makeMat('mat_sign_glass', 'glass_clear', {
    color: '#AEE8FF',
    roughness: 0.10,
    metalness: 0.12,
    transparent: true,
    opacity: 0.20,
    depthWrite: false
  });
  const matNeonMain = makeMat('mat_neon_main', 'emissive_core', {
    color: neonMainHex,
    roughness: 0.14,
    metalness: 0.08,
    emissive: neonMainHex,
    emissiveIntensity: nightMode ? 1.65 : 0.38,
    dayEmissive: neonMainHex,
    dayEmissiveIntensity: 0.38,
    nightEmissive: neonMainHex,
    nightEmissiveIntensity: 1.65,
    nightUseAccent: true
  });
  const matNeonSub = makeMat('mat_neon_sub', 'emissive_core', {
    color: neonSubHex,
    roughness: 0.14,
    metalness: 0.08,
    emissive: neonSubHex,
    emissiveIntensity: nightMode ? 1.45 : 0.30,
    dayEmissive: neonSubHex,
    dayEmissiveIntensity: 0.30,
    nightEmissive: neonSubHex,
    nightEmissiveIntensity: 1.45
  });

  const matFaceDecal = makeCanvasDecal('mat_sign_face_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = pal.panelBg;
    ctx2d.fillRect(0, 0, w, h);

    ctx2d.strokeStyle = neonMainHex;
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(14, 14, w - 28, h - 28);

    ctx2d.strokeStyle = neonSubHex;
    ctx2d.lineWidth = 3;
    ctx2d.strokeRect(26, 26, w - 52, h - 52);

    ctx2d.fillStyle = 'rgba(255,255,255,0.06)';
    for (let y = 40; y < h - 40; y += 22) {
      ctx2d.fillRect(32, y, w - 64, 4);
    }

    ctx2d.fillStyle = '#EAF6FF';
    ctx2d.font = 'bold 54px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    const letters = pal.label.split('');
    const topPad = 82;
    const botPad = 110;
    const stepY = (h - topPad - botPad) / Math.max(1, letters.length - 1);
    for (let i = 0; i < letters.length; i++) {
      ctx2d.fillText(letters[i], w * 0.5, topPad + i * stepY, w - 84);
    }

    ctx2d.fillStyle = neonSubHex;
    ctx2d.fillRect(42, h - 82, w - 84, 40);
    ctx2d.fillStyle = '#111622';
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.fillText('OPEN 24H', w * 0.5, h - 62, w - 96);
  }, {
    width: 256,
    height: 512,
    roughness: 0.36,
    metalness: 0.12,
    transparent: false,
    dayEmissive: pal.panelBg,
    dayEmissiveIntensity: 0.12,
    nightEmissive: neonMainHex,
    nightEmissiveIntensity: 0.28
  });

  const matHazardDecal = makeCanvasDecal('mat_sign_hazard_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#F2C12E';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = '#1E2229';
    ctx2d.fillRect(0, 0, w, 24);
    ctx2d.fillRect(0, h - 24, w, 24);
    ctx2d.fillStyle = '#1E2229';
    ctx2d.font = 'bold 20px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('HIGH VOLT', w * 0.5, h * 0.44, w - 16);
    ctx2d.font = 'bold 16px sans-serif';
    ctx2d.fillText('240V AC', w * 0.5, h * 0.66, w - 16);
  }, {
    width: 128,
    height: 128,
    roughness: 0.48,
    metalness: 0.08,
    transparent: false
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.cyber_cyan;
    const nMain = rHex(applied.accentColor, p.neonMain);
    if (matByName.mat_sign_housing) matByName.mat_sign_housing.color.set(p.housing);
    if (matByName.mat_sign_trim) matByName.mat_sign_trim.color.set(p.trim);
    if (matByName.mat_sign_metal) matByName.mat_sign_metal.color.set(p.metal);
    if (matByName.mat_sign_dark_iron) matByName.mat_sign_dark_iron.color.set(p.darkIron);
    if (matByName.mat_neon_main) {
      matByName.mat_neon_main.color.set(nMain);
      setDayEmissive(matByName.mat_neon_main, nMain, 0.38);
      setNightEmissive(matByName.mat_neon_main, nMain, 1.65);
    }
    if (matByName.mat_neon_sub) {
      matByName.mat_neon_sub.color.set(p.neonSub);
      setDayEmissive(matByName.mat_neon_sub, p.neonSub, 0.30);
      setNightEmissive(matByName.mat_neon_sub, p.neonSub, 1.45);
    }
    if (matByName.mat_sign_face_decal) {
      setDayEmissive(matByName.mat_sign_face_decal, p.panelBg, 0.12);
      setNightEmissive(matByName.mat_sign_face_decal, nMain, 0.28);
    }
  });

  const cabinetGroup = makeGroup('sign_cabinet_group');
  animGroup.add(cabinetGroup);

  const cabGeo = makeRecessedPanel(L.cabW, L.cabH, L.cabD, L.borderW, L.recessDepth, 0.018 * S, { face: '+z' });
  const cabMesh = markNamedPart(makeMesh('sign_cabinet', cabGeo, matHousing));
  cabMesh.position.set(0, L.cabCenterY, L.cabCenterZ);
  cabinetGroup.add(cabMesh);
  cabGeo.dispose();

  const plateW = L.cabW - L.borderW * 2.15;
  const plateH = L.cabH - L.borderW * 2.15;
  const plateD = 0.014 * S;
  const plateGeo = makeRoundedBox(plateW, plateH, plateD, 0.004 * S, 1, 2.8);
  const displayPlate = markNamedPart(makeMesh('sign_display_plate', plateGeo, matDarkIron));
  displayPlate.position.set(0, L.cabCenterY, L.recessFloorZ + plateD * 0.5);
  cabinetGroup.add(displayPlate);
  plateGeo.dispose();

  mountSurfaceDecal('sign_face_decal', displayPlate, matFaceDecal, [plateW * 0.94, plateH * 0.94], {
    face: '+z',
    surfaceOffset: 0.0045 * S,
    parent: cabinetGroup
  });

  const glassGeo = makeRoundedBox(plateW + 0.012 * S, plateH + 0.012 * S, 0.008 * S, 0.003 * S, 1, 2.8);
  const glassPane = markNamedPart(makeMesh('sign_acrylic_cover', glassGeo, matGlass, false));
  glassPane.position.set(0, L.cabCenterY, L.cabFrontZ - 0.006 * S);
  cabinetGroup.add(glassPane);
  glassGeo.dispose();

  const capGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.cabW + 0.056 * S, L.capH, L.cabD + 0.056 * S, 0.016 * S, 2, smoothVal));
  const topCap = markNamedPart(makeMesh('sign_top_cap', capGeo, matTrim));
  topCap.position.set(0, L.cabH + L.capH * 0.36, L.cabCenterZ);
  cabinetGroup.add(topCap);

  const botCap = markNamedPart(makeMesh('sign_bottom_cap', capGeo, matTrim));
  botCap.position.set(0, -L.capH * 0.36, L.cabCenterZ);
  cabinetGroup.add(botCap);
  capGeo.dispose();

  const sideRailGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.028 * S, L.cabH - 0.04 * S, 0.044 * S, 0.008 * S, 1, smoothVal));
  const rivetGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);
  const rivetRows = Math.max(4, Math.round(signHeight * 2));
  for (const sx of [-1, 1]) {
    const rail = makeMesh(`sign_side_rail_${sx > 0 ? 'l' : 'r'}`, sideRailGeo, matTrim);
    rail.position.set(sx * (L.cabW * 0.5 + 0.008 * S), L.cabCenterY, L.cabCenterZ);
    cabinetGroup.add(rail);

    for (let i = 0; i < rivetRows; i++) {
      const t = (i + 0.5) / rivetRows;
      const ry = L.cabH * (0.08 + t * 0.84);
      const rivet = makeMesh(`sign_rivet_${sx > 0 ? 'l' : 'r'}_${i + 1}`, rivetGeo, matMetal);
      rivet.position.set(sx * (L.cabW * 0.5 + 0.021 * S), ry, L.cabCenterZ);
      cabinetGroup.add(rivet);
    }
  }
  sideRailGeo.dispose();
  rivetGeo.dispose();

  const neonZ = L.recessFloorZ + 0.036 * S;
  const neonHalfW = plateW * 0.45;
  const neonHalfH = plateH * 0.46;
  const cRad = 0.036 * S;
  const borderPts = [
    [-neonHalfW + cRad, L.cabCenterY + neonHalfH, neonZ],
    [neonHalfW - cRad, L.cabCenterY + neonHalfH, neonZ],
    [neonHalfW, L.cabCenterY + neonHalfH - cRad, neonZ],
    [neonHalfW, L.cabCenterY - neonHalfH + cRad, neonZ],
    [neonHalfW - cRad, L.cabCenterY - neonHalfH, neonZ],
    [-neonHalfW + cRad, L.cabCenterY - neonHalfH, neonZ],
    [-neonHalfW, L.cabCenterY - neonHalfH + cRad, neonZ],
    [-neonHalfW, L.cabCenterY + neonHalfH - cRad, neonZ]
  ];
  const borderTubeGeo = makeTaperedTube(borderPts, L.rTube, 44, 8, { closed: true, profile: 'round' });
  const borderTube = markNamedPart(makeMesh('neon_border_tube', borderTubeGeo, matNeonMain, false));
  cabinetGroup.add(borderTube);
  borderTubeGeo.dispose();

  for (const [idx, [sx, sy]] of [[-1, 1], [1, 1], [-1, 0], [1, 0], [-1, -1], [1, -1]].entries()) {
    const px = sx * neonHalfW;
    const py = L.cabCenterY + sy * (neonHalfH * 0.72);
    makeStrutBetween(
      `neon_standoff_${idx + 1}`,
      [px, py, L.recessFloorZ + 0.008 * S],
      [px, py, neonZ],
      0.007 * S,
      matCeramic,
      { embedA: 0.008 * S, embedB: 0.004 * S, radialSeg: 6, parent: cabinetGroup }
    );
  }

  for (let i = 0; i < L.chevronCount; i++) {
    const t = (i + 1) / (L.chevronCount + 1);
    const cy = L.cabH * (0.14 + t * 0.72);
    const spanX = plateW * 0.24;
    const chevH = 0.055 * S;
    const chevPts = [
      [-spanX, cy + chevH, neonZ],
      [0, cy - chevH, neonZ],
      [spanX, cy + chevH, neonZ]
    ];
    const chevGeo = makeTaperedTube(chevPts, L.rTube * 0.85, 16, 8, { profile: 'round' });
    const chevMesh = makeMesh(`neon_chevron_${i + 1}`, chevGeo, matNeonSub, false);
    cabinetGroup.add(chevMesh);
    chevGeo.dispose();

    makeStrutBetween(
      `neon_chev_pin_${i + 1}`,
      [0, cy - chevH, L.recessFloorZ + 0.008 * S],
      [0, cy - chevH, neonZ],
      0.006 * S,
      matCeramic,
      { embedA: 0.008 * S, embedB: 0.004 * S, radialSeg: 6, parent: cabinetGroup }
    );
  }

  const rearPanelW = L.cabW * 0.76;
  const rearPanelH = L.cabH * 0.66;
  const rearPanelD = 0.022 * S;
  const rearPanelGeo = bakeConvexEdgeHighlight(makeRoundedBox(rearPanelW, rearPanelH, rearPanelD, 0.008 * S, 1, smoothVal));
  const rearPanel = markNamedPart(makeMesh('rear_service_panel', rearPanelGeo, matTrim));
  rearPanel.position.set(0, L.cabCenterY, L.cabBackZ - rearPanelD * 0.35);
  cabinetGroup.add(rearPanel);
  rearPanelGeo.dispose();

  const louverGeo = bakeConvexEdgeHighlight(makeRoundedBox(rearPanelW * 0.74, 0.026 * S, 0.024 * S, 0.005 * S, 1, 2.8));
  for (let i = 0; i < 4; i++) {
    const ly = L.cabCenterY + rearPanelH * (0.18 + i * 0.08);
    const louver = makeMesh(`rear_louver_${i + 1}`, louverGeo, matDarkIron);
    louver.position.set(0, ly, L.cabBackZ - rearPanelD * 0.85);
    louver.rotation.x = 0.28;
    cabinetGroup.add(louver);
  }
  louverGeo.dispose();

  const txW = 0.24 * S;
  const txH = 0.30 * S;
  const txD = 0.11 * S;
  const txX = -L.cabW * 0.16;
  const txY = L.cabCenterY - L.cabH * 0.18;
  const txZ = L.cabBackZ - txD * 0.45;
  const txGeo = bakeConvexEdgeHighlight(makeRoundedBox(txW, txH, txD, 0.014 * S, 2, smoothVal));
  const transformerBox = markNamedPart(makeMesh('transformer_box', txGeo, matDarkIron));
  transformerBox.position.set(txX, txY, txZ);
  cabinetGroup.add(transformerBox);
  txGeo.dispose();

  mountSurfaceDecal('transformer_hazard_decal', transformerBox, matHazardDecal, [txW * 0.64, txH * 0.48], {
    face: '-z',
    surfaceOffset: 0.0045 * S,
    parent: cabinetGroup
  });

  const bracketGroup = makeGroup('wall_bracket_group');
  animGroup.add(bracketGroup);

  const wallPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.wallPlateW, L.wallPlateH, L.wallPlateD, 0.012 * S, 2, smoothVal));
  const boltGeo = new THREE.CylinderGeometry(L.rBolt, L.rBolt, 0.022 * S, 6);
  boltGeo.rotateX(Math.PI / 2);

  const mountYs = [L.cabH * 0.22, L.cabH * 0.78];
  for (const [mIdx, my] of mountYs.entries()) {
    const tag = mIdx === 0 ? 'bot' : 'top';
    const plate = markNamedPart(makeMesh(`wall_plate_${tag}`, wallPlateGeo, matMetal));
    plate.position.set(0, my, L.wallPlateD * 0.5);
    bracketGroup.add(plate);

    for (const bx of [-L.wallPlateW * 0.32, L.wallPlateW * 0.32]) {
      for (const by of [-L.wallPlateH * 0.34, L.wallPlateH * 0.34]) {
        const bolt = makeMesh(`wall_bolt_${tag}_${bx > 0 ? 'l' : 'r'}_${by > 0 ? 't' : 'b'}`, boltGeo, matDarkIron);
        bolt.position.set(bx, my + by, L.wallPlateD + 0.004 * S);
        bracketGroup.add(bolt);
      }
    }

    for (const sx of [-1, 1]) {
      const armX = sx * 0.088 * S;
      makeStrutBetween(
        `wall_arm_${tag}_${sx > 0 ? 'l' : 'r'}`,
        [armX, my, L.wallPlateD * 0.6],
        [armX, my, L.cabBackZ + 0.02 * S],
        L.rStrut,
        matMetal,
        { embedA: 0.018 * S, embedB: 0.024 * S, radialSeg: 8, parent: bracketGroup }
      );
    }

    const braceStartY = mIdx === 0 ? my - L.wallPlateH * 0.32 : my + L.wallPlateH * 0.32;
    const braceEndY = mIdx === 0 ? my + 0.14 * S : my - 0.14 * S;
    makeStrutBetween(
      `wall_diag_brace_${tag}`,
      [0, braceStartY, L.wallPlateD * 0.6],
      [0, braceEndY, L.cabBackZ + 0.02 * S],
      L.rStrut * 0.85,
      matDarkIron,
      { embedA: 0.018 * S, embedB: 0.024 * S, radialSeg: 8, parent: bracketGroup }
    );
  }
  wallPlateGeo.dispose();
  boltGeo.dispose();

  const conduitPts = [
    [txX, txY + txH * 0.42, txZ],
    [txX - 0.04 * S, txY + txH * 0.72, txZ - 0.04 * S],
    [txX - 0.05 * S, mountYs[1] - 0.12 * S, L.wallPlateD + 0.06 * S],
    [-0.04 * S, mountYs[1], L.wallPlateD * 0.65]
  ];
  const conduitGeo = makeTaperedTube(conduitPts, L.rConduit, 24, 8, { profile: 'round' });
  const conduitMesh = markNamedPart(makeMesh('power_conduit_cable', conduitGeo, matDarkIron));
  cabinetGroup.add(conduitMesh);
  conduitGeo.dispose();

  let topSocketY = L.cabH + L.capH * 0.72;
  if (L.hasTopCrown) {
    const crownBaseY = L.cabH + L.capH * 0.65;
    const crownGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.cabW * 0.64, 0.11 * S, L.cabD * 0.76, 0.016 * S, 2, smoothVal, 0.84));
    const crownBase = markNamedPart(makeMesh('crown_pedestal', crownGeo, matHousing));
    crownBase.position.set(0, crownBaseY + 0.045 * S, L.cabCenterZ);
    cabinetGroup.add(crownBase);
    crownGeo.dispose();

    const finShape = [
      [0, 0],
      [0.14 * S, 0.02 * S],
      [0.09 * S, 0.16 * S],
      [0, 0.12 * S]
    ];
    const finGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(finShape, 0.026 * S, 0.006 * S, { axis: 'z', cornerRadius: 0.008 * S, bevelSegments: 1 }));
    for (const sx of [-1, 1]) {
      const fin = makeMesh(`crown_fin_${sx > 0 ? 'l' : 'r'}`, finGeo, matTrim);
      fin.position.set(sx * (L.cabW * 0.22), crownBaseY + 0.04 * S, L.cabCenterZ);
      fin.scale.x = sx > 0 ? 1 : 1;
      if (sx < 0) fin.rotation.y = Math.PI;
      cabinetGroup.add(fin);
    }
    finGeo.dispose();

    const spireProfile = [
      [0, 0],
      [0.036 * S, 0],
      [0.024 * S, 0.06 * S],
      [0.014 * S, 0.18 * S],
      [0, 0.19 * S]
    ];
    const spireGeo = makeLatheProfile(spireProfile, 12);
    const spire = markNamedPart(makeMesh('crown_spire', spireGeo, matMetal));
    spire.position.set(0, crownBaseY + 0.08 * S, L.cabCenterZ);
    cabinetGroup.add(spire);
    spireGeo.dispose();

    const beaconGeo = new THREE.SphereGeometry(L.rBeacon, 12, 10);
    const beacon = markNamedPart(makeMesh('crown_beacon', beaconGeo, matNeonSub, false));
    beacon.position.set(0, crownBaseY + 0.27 * S, L.cabCenterZ);
    cabinetGroup.add(beacon);
    beaconGeo.dispose();

    topSocketY = crownBaseY + 0.27 * S + L.rBeacon;
  }

  if (L.hasSideArrow) {
    const arrowY = L.cabH * 0.64;
    const arrowStartX = L.cabW * 0.5 + 0.075 * S;
    const arrowPts = [
      [0, 0.13 * S],
      [0.24 * S, 0.13 * S],
      [0.24 * S, 0.21 * S],
      [0.44 * S, 0],
      [0.24 * S, -0.21 * S],
      [0.24 * S, -0.13 * S],
      [0, -0.13 * S]
    ];
    const arrowGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(arrowPts, 0.078 * S, 0.012 * S, { axis: 'z', cornerRadius: 0.012 * S, bevelSegments: 1 }));
    const arrowBody = markNamedPart(makeMesh('side_arrow_plaque', arrowGeo, matHousing));
    arrowBody.position.set(arrowStartX, arrowY, L.cabCenterZ);
    cabinetGroup.add(arrowBody);
    arrowGeo.dispose();

    for (const sy of [-0.07 * S, 0.07 * S]) {
      makeStrutBetween(
        `side_arrow_strut_${sy > 0 ? 'top' : 'bot'}`,
        [L.cabW * 0.5 - 0.02 * S, arrowY + sy, L.cabCenterZ],
        [arrowStartX + 0.03 * S, arrowY + sy, L.cabCenterZ],
        0.014 * S,
        matMetal,
        { embedA: 0.015 * S, embedB: 0.015 * S, radialSeg: 8, parent: cabinetGroup }
      );
    }

    const arrowNeonZ = L.cabCenterZ + 0.056 * S;
    const arrowTubePts = [
      [arrowStartX + 0.05 * S, arrowY, arrowNeonZ],
      [arrowStartX + 0.34 * S, arrowY, arrowNeonZ]
    ];
    const arrowShaftGeo = makeTaperedTube(arrowTubePts, L.rTube * 0.9, 10, 8, { profile: 'round' });
    const arrowShaft = makeMesh('side_arrow_neon_shaft', arrowShaftGeo, matNeonSub, false);
    cabinetGroup.add(arrowShaft);
    arrowShaftGeo.dispose();

    const arrowTipPts = [
      [arrowStartX + 0.24 * S, arrowY + 0.11 * S, arrowNeonZ],
      [arrowStartX + 0.36 * S, arrowY, arrowNeonZ],
      [arrowStartX + 0.24 * S, arrowY - 0.11 * S, arrowNeonZ]
    ];
    const arrowTipGeo = makeTaperedTube(arrowTipPts, L.rTube * 0.9, 14, 8, { profile: 'round' });
    const arrowTip = makeMesh('side_arrow_neon_tip', arrowTipGeo, matNeonSub, false);
    cabinetGroup.add(arrowTip);
    arrowTipGeo.dispose();

    for (const [sIdx, [px, py]] of [[arrowStartX + 0.08 * S, arrowY], [arrowStartX + 0.32 * S, arrowY]].entries()) {
      makeStrutBetween(
        `side_arrow_pin_${sIdx + 1}`,
        [px, py, L.cabCenterZ + 0.034 * S],
        [px, py, arrowNeonZ],
        0.006 * S,
        matCeramic,
        { embedA: 0.006 * S, embedB: 0.004 * S, radialSeg: 6, parent: cabinetGroup }
      );
    }
  }

  addSocket('top_stack', animGroup, [0, topSocketY, L.cabCenterZ], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });
  addSocket('vfx_emitter', animGroup, [0, L.cabCenterY, L.cabFrontZ + 0.02 * S], [0, 0, 0], {
    accepts: ['vfx_status']
  });

  addAutoCollider(cabinetGroup, {
    name: 'col_sign_cabinet',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(bracketGroup, {
    name: 'col_wall_brackets',
    type: 'box',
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
    alignMode: 'wall-back',
    rigMetrics: {}
  });
}