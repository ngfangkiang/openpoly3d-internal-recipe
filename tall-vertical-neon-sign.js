// Asset: tall_vertical_neon_sign | Pack: signage_billboard | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop (luminaire_signage) | Rig: static_diorama
// Double-sided stylized vertical neon street pylon with segmented tiers, sculpted 3D neon tubes, and transformer detail.

export const meta = {
  id: 'tall_vertical_neon_sign',
  name: 'Tall Vertical Neon Sign',
  pack: 'signage_billboard',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.72,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'light_source', 'urban_signage', 'customizable_colorway'],
  sceneTags: ['neon', 'sign', 'billboard', 'street', 'cyberpunk', 'night', 'lamp', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Top center of the sign crown for small rooftop props or beacon VFX',
    wall_mount: 'Lower mast mounting bracket for small street flyers or utility props',
    slot_1: 'Crown neon arch focal point for ambient glow or spark status VFX'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'cyber_cyan_magenta',
      options: ['cyber_cyan_magenta', 'retro_diner_amber', 'arcade_jade_coral']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    signHeight: {
      type: 'number',
      group: 'proportion',
      default: 3.4,
      min: 2.5,
      max: 4.2,
      step: 0.1
    },
    panelTiers: {
      type: 'number',
      group: 'structure',
      default: 3,
      min: 2,
      max: 4,
      step: 1
    },
    hasSideBladeAndTransformer: {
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
      max: 1.3,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Cyber Neon Pylon',
      values: { colorway: 'cyber_cyan_magenta', accentColor: '', signHeight: 3.4, panelTiers: 3, hasSideBladeAndTransformer: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Diner Sign',
      values: { colorway: 'retro_diner_amber', accentColor: '', signHeight: 2.5, panelTiers: 2, hasSideBladeAndTransformer: false, nightMode: false, scale: 0.8 }
    },
    grand_max: {
      label: 'Grand Arcade Tower',
      values: { colorway: 'arcade_jade_coral', accentColor: '', signHeight: 4.2, panelTiers: 4, hasSideBladeAndTransformer: true, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Midnight Neon Glow',
      values: { colorway: 'cyber_cyan_magenta', accentColor: '#00E5FF', signHeight: 3.6, panelTiers: 3, hasSideBladeAndTransformer: true, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Slim 4-Tier Diner Pylon',
      values: { colorway: 'retro_diner_amber', accentColor: '#FF9E2C', signHeight: 3.1, panelTiers: 4, hasSideBladeAndTransformer: false, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'rooftop_neon_billboard',
    'street_menu_lightbox',
    'wall_mounted_neon_arrow',
    'cyberpunk_street_kiosk'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, clampInt, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeLatheProfile, makeTaperedTube,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['cyber_cyan_magenta', 'retro_diner_amber', 'arcade_jade_coral'], 'cyber_cyan_magenta');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const signHeight = clamp(options.signHeight, 2.5, 4.2, 3.4);
  const panelTiers = clampInt(options.panelTiers, 2, 4, 3);
  const hasSideBladeAndTransformer = options.hasSideBladeAndTransformer !== undefined ? Boolean(options.hasSideBladeAndTransformer) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.3, 1.0);

  setAppliedOptions({
    colorway, accentColor, signHeight, panelTiers, hasSideBladeAndTransformer, nightMode, scale: scaleVal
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
    cyber_cyan_magenta: {
      housing: '#273042',
      trim: '#46546E',
      iron: '#343B46',
      concrete: '#7A828E',
      brass: '#D4A24C',
      neonA: '#00E5FF',
      neonB: '#FF3B6B',
      panelBg: '#121826',
      title: 'NEON',
      sub: 'CYBER HUB',
      bladeText: '24H'
    },
    retro_diner_amber: {
      housing: '#8F2D36',
      trim: '#E8DFC8',
      iron: '#3A414A',
      concrete: '#8A8780',
      brass: '#D9A74A',
      neonA: '#FF9E2C',
      neonB: '#38E4FF',
      panelBg: '#1F1418',
      title: 'CAFE',
      sub: 'OPEN LATE',
      bladeText: 'HOT'
    },
    arcade_jade_coral: {
      housing: '#244A47',
      trim: '#5A7E78',
      iron: '#333C42',
      concrete: '#768085',
      brass: '#E2B454',
      neonA: '#3DF59E',
      neonB: '#FF5E7E',
      panelBg: '#102124',
      title: 'PLAY',
      sub: 'ARCADE 99',
      bladeText: 'WIN'
    }
  };

  const pal = PALETTES[colorway] || PALETTES.cyber_cyan_magenta;
  const neonAHex = resolveHex(accentColor, pal.neonA);
  const neonBHex = pal.neonB;

  const S = scaleVal;
  const totalH = signHeight * S;
  const plinthW = 0.98 * S;
  const plinthD = 0.62 * S;
  const plinthH1 = 0.16 * S;
  const plinthH2 = 0.08 * S;
  const plinthTopY = plinthH1 + plinthH2;

  const rMast = 0.056 * S;
  const mastX = -0.30 * S;
  const mastH = totalH - 0.14 * S;

  const cabW = 0.56 * S;
  const cabD = 0.16 * S;
  const cabX = 0.12 * S;
  const cabBotY = plinthTopY + 0.42 * S;
  const cabTopY = totalH - 0.28 * S;
  const cabH = cabTopY - cabBotY;
  const cabCenterY = (cabBotY + cabTopY) * 0.5;

  const frameW = cabW - 0.06 * S;
  const frameH = cabH - 0.08 * S;
  const frameD = 0.048 * S;
  const frameRecess = 0.024 * S;
  const plateW = frameW - 0.092 * S;
  const plateH = frameH - 0.092 * S;
  const plateD = 0.010 * S;

  const rTube = 0.014 * S;
  const rBolt = 0.018 * S;
  const rConduit = 0.015 * S;
  const rFinial = 0.048 * S;

  const bladeW = 0.28 * S;
  const bladeH = 0.44 * S;
  const bladeD = 0.08 * S;
  const bladeX = cabX + cabW * 0.5 + 0.09 * S + bladeW * 0.5;
  const bladeY = cabBotY + cabH * 0.72;

  const xfmrW = 0.20 * S;
  const xfmrH = 0.28 * S;
  const xfmrD = 0.18 * S;
  const xfmrX = mastX - rMast - xfmrW * 0.5 - 0.02 * S;
  const xfmrY = plinthTopY + 0.52 * S;

  const L = strictLayout({
    S, totalH, plinthW, plinthD, plinthH1, plinthH2, plinthTopY,
    rMast, mastX, mastH,
    cabW, cabD, cabX, cabBotY, cabTopY, cabH, cabCenterY,
    frameW, frameH, frameD, frameRecess, plateW, plateH, plateD,
    rTube, rBolt, rConduit, rFinial,
    bladeW, bladeH, bladeD, bladeX, bladeY,
    xfmrW, xfmrH, xfmrD, xfmrX, xfmrY,
    panelTiers, hasSideBladeAndTransformer
  });

  const smoothVal = roleProfile.smoothness || 2.35;

  const matConcrete = makeMat('mat_sign_concrete', 'stone_mineral', {
    color: pal.concrete, roughness: 0.88, metalness: 0.02,
    microTexture: true, microKind: 'stone', weathering: 'subtle'
  });
  const matHousing = makeMat('mat_sign_housing', 'primary_surface', {
    color: pal.housing, roughness: 0.42, metalness: 0.28, hdrMetalness: 0.62,
    microTexture: true, microKind: 'panel_lines', weathering: 'subtle'
  });
  const matTrim = makeMat('mat_sign_trim', 'secondary_trim', {
    color: pal.trim, roughness: 0.30, metalness: 0.54, hdrMetalness: 0.88
  });
  const matIron = makeMat('mat_sign_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.34, metalness: 0.56, hdrMetalness: 0.86
  });
  const matBrass = makeMat('mat_sign_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
  });
  const matBacking = makeMat('mat_sign_backing', 'secondary_trim', {
    color: pal.panelBg, roughness: 0.52, metalness: 0.12
  });
  const matNeonA = makeMat('mat_neon_primary', 'emissive_core', {
    color: neonAHex, roughness: 0.14, metalness: 0.08,
    emissive: neonAHex, emissiveIntensity: nightMode ? 1.85 : 0.28,
    dayEmissive: neonAHex, dayEmissiveIntensity: 0.28,
    nightEmissive: neonAHex, nightEmissiveIntensity: 1.85,
    nightUseAccent: true
  });
  const matNeonB = makeMat('mat_neon_secondary', 'emissive_core', {
    color: neonBHex, roughness: 0.14, metalness: 0.08,
    emissive: neonBHex, emissiveIntensity: nightMode ? 1.55 : 0.24,
    dayEmissive: neonBHex, dayEmissiveIntensity: 0.24,
    nightEmissive: neonBHex, nightEmissiveIntensity: 1.55
  });

  const drawVerticalSignFace = (ctx2d, w, h, p, nA, nB) => {
    ctx2d.fillStyle = p.panelBg;
    ctx2d.fillRect(0, 0, w, h);

    ctx2d.strokeStyle = nA;
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(14, 14, w - 28, h - 28);

    ctx2d.strokeStyle = nB;
    ctx2d.lineWidth = 3;
    ctx2d.strokeRect(26, 26, w - 52, h - 52);

    ctx2d.fillStyle = nB;
    ctx2d.fillRect(36, 42, w - 72, 34);
    ctx2d.fillStyle = p.panelBg;
    ctx2d.font = 'bold 22px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText(p.sub, w * 0.5, 59, w - 88);

    const letters = p.title.split('');
    const startY = 136;
    const stepY = (h - 210) / Math.max(1, letters.length);
    ctx2d.font = 'bold 74px sans-serif';
    for (let i = 0; i < letters.length; i++) {
      const cy = startY + i * stepY;
      ctx2d.strokeStyle = i % 2 === 0 ? nA : nB;
      ctx2d.lineWidth = 4;
      ctx2d.strokeText(letters[i], w * 0.5, cy, w - 76);
      ctx2d.fillStyle = '#FFFFFF';
      ctx2d.fillText(letters[i], w * 0.5, cy, w - 76);
    }

    ctx2d.strokeStyle = nA;
    ctx2d.lineWidth = 4;
    ctx2d.beginPath();
    ctx2d.moveTo(46, h - 66);
    ctx2d.lineTo(w * 0.5, h - 44);
    ctx2d.lineTo(w - 46, h - 66);
    ctx2d.stroke();
  };

  const matSignDecal = makeCanvasDecal('mat_sign_decal', (ctx2d, w, h) => {
    drawVerticalSignFace(ctx2d, w, h, pal, neonAHex, neonBHex);
  }, {
    width: 256, height: 512, roughness: 0.24, metalness: 0.06,
    transparent: false,
    dayEmissive: neonAHex, dayEmissiveIntensity: 0.10,
    nightEmissive: neonAHex, nightEmissiveIntensity: 0.75,
    nightUseAccent: true
  });

  const matBladeDecal = makeCanvasDecal('mat_blade_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = pal.panelBg;
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = neonBHex;
    ctx2d.lineWidth = 10;
    ctx2d.strokeRect(14, 14, w - 28, h - 28);
    ctx2d.fillStyle = '#FFFFFF';
    ctx2d.font = 'bold 84px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText(pal.bladeText, w * 0.5, h * 0.46, w - 56);
    ctx2d.fillStyle = neonAHex;
    ctx2d.fillRect(34, h * 0.72, w - 68, 16);
  }, {
    width: 256, height: 256, roughness: 0.26, metalness: 0.06,
    transparent: false,
    dayEmissive: neonBHex, dayEmissiveIntensity: 0.12,
    nightEmissive: neonBHex, nightEmissiveIntensity: 0.82
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.cyber_cyan_magenta;
    const nA = rHex(applied.accentColor, p.neonA);
    const nB = p.neonB;
    if (matByName.mat_sign_concrete) matByName.mat_sign_concrete.color.set(p.concrete);
    if (matByName.mat_sign_housing) matByName.mat_sign_housing.color.set(p.housing);
    if (matByName.mat_sign_trim) matByName.mat_sign_trim.color.set(p.trim);
    if (matByName.mat_sign_iron) matByName.mat_sign_iron.color.set(p.iron);
    if (matByName.mat_sign_brass) matByName.mat_sign_brass.color.set(p.brass);
    if (matByName.mat_sign_backing) matByName.mat_sign_backing.color.set(p.panelBg);
    if (matByName.mat_neon_primary) {
      matByName.mat_neon_primary.color.set(nA);
      setDayEmissive(matByName.mat_neon_primary, nA, 0.28);
      setNightEmissive(matByName.mat_neon_primary, nA, 1.85);
    }
    if (matByName.mat_neon_secondary) {
      matByName.mat_neon_secondary.color.set(nB);
      setDayEmissive(matByName.mat_neon_secondary, nB, 0.24);
      setNightEmissive(matByName.mat_neon_secondary, nB, 1.55);
    }
    if (matByName.mat_sign_decal) {
      setDayEmissive(matByName.mat_sign_decal, nA, 0.10);
      setNightEmissive(matByName.mat_sign_decal, nA, 0.75);
    }
    if (matByName.mat_blade_decal) {
      setDayEmissive(matByName.mat_blade_decal, nB, 0.12);
      setNightEmissive(matByName.mat_blade_decal, nB, 0.82);
    }
  });

  // 1. Stepped Street Plinth Base
  const plinthBaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.plinthW, L.plinthH1, L.plinthD, 0.026 * S, {
    segments: 2, smoothness: smoothVal, taper: 0.94
  }));
  const plinthBase = markNamedPart(makeMesh('sign_plinth_base', plinthBaseGeo, matConcrete));
  plinthBase.position.set(0, L.plinthH1 * 0.5, 0);
  animGroup.add(plinthBase);
  plinthBaseGeo.dispose();

  const plinthCollarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.plinthW - 0.14 * S, L.plinthH2 + 0.012 * S, L.plinthD - 0.14 * S, 0.018 * S, {
    segments: 2, smoothness: smoothVal, taper: 0.96
  }));
  const plinthCollar = markNamedPart(makeMesh('sign_plinth_collar', plinthCollarGeo, matIron));
  plinthCollar.position.set(0, L.plinthH1 + L.plinthH2 * 0.5 - 0.006 * S, 0);
  animGroup.add(plinthCollar);
  plinthCollarGeo.dispose();

  const boltGeo = makeLatheProfile([
    [0, 0], [L.rBolt * 1.15, 0], [L.rBolt * 1.15, 0.016 * S],
    [L.rBolt * 0.75, 0.024 * S], [L.rBolt * 0.75, 0.036 * S], [0, 0.036 * S]
  ], 8);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const bolt = makeMesh(`plinth_bolt_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, boltGeo, matBrass);
      bolt.position.set(sx * (L.plinthW * 0.5 - 0.14 * S), L.plinthTopY - 0.008 * S, sz * (L.plinthD * 0.5 - 0.14 * S));
      animGroup.add(bolt);
    }
  }
  boltGeo.dispose();

  // 2. Main Vertical Structural Mast & Base Flange
  const mastGeo = makeLatheProfile([
    [0, 0],
    [L.rMast * 1.75, 0],
    [L.rMast * 1.75, 0.045 * S],
    [L.rMast * 1.32, 0.095 * S],
    [L.rMast * 1.12, 0.16 * S],
    [L.rMast, 0.22 * S],
    [L.rMast, L.mastH - L.plinthTopY - 0.06 * S],
    [L.rMast * 1.24, L.mastH - L.plinthTopY - 0.03 * S],
    [L.rMast * 1.24, L.mastH - L.plinthTopY],
    [0, L.mastH - L.plinthTopY]
  ], 14);
  const mastMesh = markNamedPart(makeMesh('sign_main_mast', mastGeo, matIron));
  mastMesh.position.set(L.mastX, L.plinthTopY - 0.014 * S, 0);
  animGroup.add(mastMesh);
  mastGeo.dispose();

  const gussetGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[0, 0], [0.15 * S, 0], [0.02 * S, 0.22 * S], [0, 0.22 * S]],
    0.028 * S, 0.006 * S, { axis: 'z', cornerRadius: 0.008 * S, bevelSegments: 1 }
  ));
  const gussetRight = makeMesh('mast_gusset_inner', gussetGeo, matTrim);
  gussetRight.position.set(L.mastX + L.rMast * 0.72, L.plinthTopY - 0.008 * S, 0);
  animGroup.add(gussetRight);

  const gussetLeft = makeMesh('mast_gusset_outer', gussetGeo, matTrim);
  gussetLeft.rotation.y = Math.PI;
  gussetLeft.position.set(L.mastX - L.rMast * 0.72, L.plinthTopY - 0.008 * S, 0);
  animGroup.add(gussetLeft);
  gussetGeo.dispose();

  // Secondary vertical stabilizer riser from plinth into cabinet underside
  const riserMesh = markNamedPart(makeStrutBetween(
    'sign_under_riser',
    [L.cabX, L.plinthTopY - 0.012 * S, 0],
    [L.cabX, L.cabBotY + 0.024 * S, 0],
    [0.036 * S, 0.028 * S],
    matIron,
    { radialSeg: 10, parent: animGroup }
  ));
  const riserCollarGeo = makeLatheProfile([
    [0, 0], [0.062 * S, 0], [0.062 * S, 0.034 * S], [0.044 * S, 0.056 * S], [0, 0.056 * S]
  ], 10);
  const riserCollar = makeMesh('riser_base_collar', riserCollarGeo, matBrass);
  riserCollar.position.set(L.cabX, L.plinthTopY - 0.008 * S, 0);
  animGroup.add(riserCollar);
  riserCollarGeo.dispose();

  // Mast top finial beacon
  const finialCapGeo = makeLatheProfile([
    [0, 0], [L.rFinial * 1.15, 0], [L.rFinial * 1.15, 0.026 * S],
    [L.rFinial * 0.85, 0.056 * S], [L.rFinial * 0.85, 0.082 * S], [0, 0.082 * S]
  ], 12);
  const finialCap = markNamedPart(makeMesh('mast_finial_cap', finialCapGeo, matBrass));
  finialCap.position.set(L.mastX, L.mastH - 0.018 * S, 0);
  animGroup.add(finialCap);
  finialCapGeo.dispose();

  const finialBulbGeo = makeLatheProfile([
    [0, 0], [L.rFinial * 0.68, 0.012 * S], [L.rFinial * 0.72, 0.058 * S],
    [L.rFinial * 0.42, 0.098 * S], [0, 0.112 * S]
  ], 12);
  const finialBulb = makeMesh('mast_finial_bulb', finialBulbGeo, matNeonB, false);
  finialBulb.position.set(L.mastX, L.mastH + 0.056 * S, 0);
  animGroup.add(finialBulb);
  finialBulbGeo.dispose();

  // 3. Tall Vertical Double-Sided Neon Sign Cabinet
  const cabGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.cabW, L.cabH, L.cabD, 0.032 * S, {
    segments: 2, smoothness: smoothVal
  }));
  const cabMesh = markNamedPart(makeMesh('sign_cabinet_body', cabGeo, matHousing));
  cabMesh.position.set(L.cabX, L.cabCenterY, 0);
  animGroup.add(cabMesh);
  cabGeo.dispose();

  // Front (+Z) & Back (-Z) recessed display frames + graphic plates
  const frameFrontGeo = bakeConvexEdgeHighlight(makeRecessedPanel(
    L.frameW, L.frameH, L.frameD, 0.040 * S, L.frameRecess, 0.010 * S, { upAxis: '+z' }
  ));
  const frameFront = markNamedPart(makeMesh('sign_frame_front', frameFrontGeo, matTrim));
  frameFront.position.set(L.cabX, L.cabCenterY, L.cabD * 0.5 + 0.012 * S);
  animGroup.add(frameFront);
  frameFrontGeo.dispose();

  const frameBackGeo = bakeConvexEdgeHighlight(makeRecessedPanel(
    L.frameW, L.frameH, L.frameD, 0.040 * S, L.frameRecess, 0.010 * S, { upAxis: '-z' }
  ));
  const frameBack = markNamedPart(makeMesh('sign_frame_back', frameBackGeo, matTrim));
  frameBack.position.set(L.cabX, L.cabCenterY, -(L.cabD * 0.5 + 0.012 * S));
  animGroup.add(frameBack);
  frameBackGeo.dispose();

  const plateGeo = makeRoundedBox(L.plateW, L.plateH, L.plateD, 0.004 * S, 1, 2.2);
  const plateFront = markNamedPart(makeMesh('sign_face_plate_front', plateGeo, matBacking));
  plateFront.position.set(L.cabX, L.cabCenterY, L.cabD * 0.5 + 0.018 * S);
  animGroup.add(plateFront);

  const plateBack = markNamedPart(makeMesh('sign_face_plate_back', plateGeo, matBacking));
  plateBack.position.set(L.cabX, L.cabCenterY, -(L.cabD * 0.5 + 0.018 * S));
  animGroup.add(plateBack);
  plateGeo.dispose();

  mountSurfaceDecal('sign_graphic_front', plateFront, matSignDecal, [L.plateW * 0.96, L.plateH * 0.96], {
    face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup
  });
  mountSurfaceDecal('sign_graphic_back', plateBack, matSignDecal, [L.plateW * 0.96, L.plateH * 0.96], {
    face: '-z', surfaceOffset: 0.0045 * S, parent: animGroup
  });

  // 4. Segmented Horizontal Tier Dividers & Mast Mounting Arms (panelTiers = 2..4)
  const armLen = (L.cabX - L.cabW * 0.5) - L.mastX + 0.06 * S;
  const armCenterX = (L.mastX + (L.cabX - L.cabW * 0.5)) * 0.5;
  const armGeo = bakeConvexEdgeHighlight(makeRoundedBox(armLen, 0.056 * S, 0.072 * S, 0.012 * S, 1, 2.6));
  const clampCollarGeo = makeLatheProfile([
    [0, 0], [L.rMast * 1.42, 0], [L.rMast * 1.42, 0.078 * S], [0, 0.078 * S]
  ], 12);
  const ribGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.cabW + 0.032 * S, 0.040 * S, L.cabD + 0.034 * S, 0.010 * S, 1, 2.6));
  const rivetGeo = new THREE.SphereGeometry(0.012 * S, 8, 6);

  for (let i = 0; i < L.panelTiers; i++) {
    const frac = (i + 0.5) / L.panelTiers;
    const armY = L.cabBotY + L.cabH * (0.14 + 0.72 * (i / Math.max(1, L.panelTiers - 1)));

    const arm = makeMesh(`mast_support_arm_${i + 1}`, armGeo, matIron);
    arm.position.set(armCenterX, armY, 0);
    animGroup.add(arm);

    const clampRing = makeMesh(`mast_clamp_collar_${i + 1}`, clampCollarGeo, matBrass);
    clampRing.position.set(L.mastX, armY - 0.039 * S, 0);
    animGroup.add(clampRing);

    if (i === 0) {
      makeStrutBetween(
        'mast_lower_brace',
        [L.mastX + L.rMast * 0.4, armY - 0.24 * S, 0],
        [L.cabX - L.cabW * 0.5 + 0.01 * S, armY - 0.01 * S, 0],
        0.018 * S,
        matTrim,
        { embed: 0.016 * S, radialSeg: 8, parent: animGroup }
      );
    }

    if (i < L.panelTiers - 1) {
      const divY = L.cabBotY + L.cabH * ((i + 1) / L.panelTiers);
      const rib = makeMesh(`sign_tier_rib_${i + 1}`, ribGeo, matTrim);
      rib.position.set(L.cabX, divY, 0);
      animGroup.add(rib);

      for (const sz of [-1, 1]) {
        const rvL = makeMesh(`sign_rib_rivet_${i + 1}_${sz > 0 ? 'f' : 'b'}_l`, rivetGeo, matBrass);
        rvL.position.set(L.cabX - L.cabW * 0.5 - 0.012 * S, divY, sz * (L.cabD * 0.5 + 0.012 * S));
        animGroup.add(rvL);
        const rvR = makeMesh(`sign_rib_rivet_${i + 1}_${sz > 0 ? 'f' : 'b'}_r`, rivetGeo, matBrass);
        rvR.position.set(L.cabX + L.cabW * 0.5 + 0.012 * S, divY, sz * (L.cabD * 0.5 + 0.012 * S));
        animGroup.add(rvR);
      }
    }
    void frac;
  }
  armGeo.dispose();
  clampCollarGeo.dispose();
  ribGeo.dispose();
  rivetGeo.dispose();

  // 5. Sculpted 3D Neon Glass Tubes & Insulator Standoffs (Front & Back)
  const tubeHalfW = L.frameW * 0.5 - 0.012 * S;
  const tubeBotY = L.cabBotY + 0.06 * S;
  const tubeTopY = L.cabTopY - 0.06 * S;
  const tubeZ = L.cabD * 0.5 + L.frameD * 0.5 + 0.022 * S;

  for (const sz of [1, -1]) {
    const faceTag = sz > 0 ? 'front' : 'back';
    const zPos = sz * tubeZ;
    const zHost = sz * (L.cabD * 0.5 + 0.012 * S);

    const railPts = [
      [L.cabX - tubeHalfW, tubeBotY, zPos],
      [L.cabX - tubeHalfW, tubeTopY, zPos],
      [L.cabX, tubeTopY + 0.022 * S, zPos],
      [L.cabX + tubeHalfW, tubeTopY, zPos],
      [L.cabX + tubeHalfW, tubeBotY, zPos],
      [L.cabX, tubeBotY - 0.018 * S, zPos]
    ];
    const neonLoopGeo = makeTaperedTube(railPts, L.rTube, 36, 8, { closed: true });
    const neonLoop = markNamedPart(makeMesh(`sign_neon_loop_${faceTag}`, neonLoopGeo, matNeonA, false));
    animGroup.add(neonLoop);
    neonLoopGeo.dispose();

    for (const sx of [-1, 1]) {
      for (const sy of [tubeBotY + 0.14 * S, L.cabCenterY, tubeTopY - 0.14 * S]) {
        makeStrutBetween(
          `neon_standoff_${faceTag}_${sx > 0 ? 'r' : 'l'}_${Math.round(sy * 100)}`,
          [L.cabX + sx * tubeHalfW, sy, zHost],
          [L.cabX + sx * tubeHalfW, sy, zPos],
          0.008 * S,
          matBrass,
          { embed: 0.012 * S, radialSeg: 6, parent: animGroup }
        );
      }
    }
  }

  // 6. Stepped Art-Deco / Cyber Crown Cap & Neon Halo Arch
  const crownGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [
      [-L.cabW * 0.48, 0],
      [L.cabW * 0.48, 0],
      [L.cabW * 0.36, 0.11 * S],
      [L.cabW * 0.16, 0.16 * S],
      [-L.cabW * 0.16, 0.16 * S],
      [-L.cabW * 0.36, 0.11 * S]
    ],
    L.cabD * 0.86, 0.012 * S, { axis: 'z', cornerRadius: 0.012 * S, bevelSegments: 1 }
  ));
  const crownCap = markNamedPart(makeMesh('sign_crown_cap', crownGeo, matTrim));
  crownCap.position.set(L.cabX, L.cabTopY - 0.012 * S, 0);
  animGroup.add(crownCap);
  crownGeo.dispose();

  const crownArchPts = [
    [L.cabX - L.cabW * 0.38, L.cabTopY + 0.02 * S, 0],
    [L.cabX - L.cabW * 0.28, L.cabTopY + 0.19 * S, 0],
    [L.cabX, L.cabTopY + 0.25 * S, 0],
    [L.cabX + L.cabW * 0.28, L.cabTopY + 0.19 * S, 0],
    [L.cabX + L.cabW * 0.38, L.cabTopY + 0.02 * S, 0]
  ];
  const crownArchGeo = makeTaperedTube(crownArchPts, L.rTube * 1.15, 22, 8, { capEnds: true });
  const crownArch = markNamedPart(makeMesh('sign_crown_neon_arch', crownArchGeo, matNeonB, false));
  animGroup.add(crownArch);
  crownArchGeo.dispose();

  // 7. Optional Hero Asymmetric Side Blade Plaque & Mast Transformer Box
  if (L.hasSideBladeAndTransformer) {
    const bladeBodyGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bladeW, L.bladeH, L.bladeD, 0.016 * S, {
      segments: 2, smoothness: smoothVal
    }));
    const bladeBody = markNamedPart(makeMesh('sign_side_blade', bladeBodyGeo, matHousing));
    bladeBody.position.set(L.bladeX, L.bladeY, 0);
    animGroup.add(bladeBody);
    bladeBodyGeo.dispose();

    mountSurfaceDecal('sign_blade_decal_front', bladeBody, matBladeDecal, [L.bladeW * 0.80, L.bladeH * 0.78], {
      face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup
    });
    mountSurfaceDecal('sign_blade_decal_back', bladeBody, matBladeDecal, [L.bladeW * 0.80, L.bladeH * 0.78], {
      face: '-z', surfaceOffset: 0.0045 * S, parent: animGroup
    });

    for (const dy of [-L.bladeH * 0.30, L.bladeH * 0.30]) {
      makeStrutBetween(
        `blade_bracket_${dy > 0 ? 'top' : 'bot'}`,
        [L.cabX + L.cabW * 0.5 - 0.015 * S, L.bladeY + dy, 0],
        [L.bladeX - L.bladeW * 0.5 + 0.015 * S, L.bladeY + dy, 0],
        0.016 * S,
        matIron,
        { radialSeg: 8, parent: animGroup }
      );
    }

    const bladeRimPts = [
      [L.bladeX - L.bladeW * 0.44, L.bladeY - L.bladeH * 0.52, 0],
      [L.bladeX + L.bladeW * 0.52, L.bladeY - L.bladeH * 0.52, 0],
      [L.bladeX + L.bladeW * 0.52, L.bladeY + L.bladeH * 0.52, 0],
      [L.bladeX - L.bladeW * 0.44, L.bladeY + L.bladeH * 0.52, 0]
    ];
    const bladeNeonGeo = makeTaperedTube(bladeRimPts, L.rTube * 0.92, 22, 8, { capEnds: true });
    const bladeNeon = makeMesh('sign_blade_neon_trim', bladeNeonGeo, matNeonB, false);
    animGroup.add(bladeNeon);
    bladeNeonGeo.dispose();

    const xfmrGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.xfmrW, L.xfmrH, L.xfmrD, 0.016 * S, {
      segments: 2, smoothness: smoothVal
    }));
    const xfmrBox = markNamedPart(makeMesh('sign_transformer_box', xfmrGeo, matTrim));
    xfmrBox.position.set(L.xfmrX, L.xfmrY, 0);
    animGroup.add(xfmrBox);
    xfmrGeo.dispose();

    makeStrutBetween(
      'xfmr_mast_bridge',
      [L.xfmrX + L.xfmrW * 0.42, L.xfmrY, 0],
      [L.mastX, L.xfmrY, 0],
      0.024 * S,
      matIron,
      { radialSeg: 8, parent: animGroup }
    );

    const conduitPts = [
      [L.xfmrX + L.xfmrW * 0.12, L.xfmrY + L.xfmrH * 0.46, 0],
      [L.xfmrX + L.xfmrW * 0.18, L.xfmrY + L.xfmrH * 0.85, 0],
      [L.mastX - L.rMast * 0.25, L.cabBotY + 0.14 * S, 0],
      [L.cabX - L.cabW * 0.42, L.cabBotY + 0.14 * S, 0]
    ];
    const conduitGeo = makeTaperedTube(conduitPts, L.rConduit, 18, 8, { capEnds: true });
    const conduitMesh = makeMesh('sign_power_conduit', conduitGeo, matIron);
    animGroup.add(conduitMesh);
    conduitGeo.dispose();
  }

  // 8. Standard Sockets & Analytical Colliders
  addSocket('top_stack', animGroup, [L.cabX, L.cabTopY + 0.16 * S, 0], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });
  addSocket('wall_mount', animGroup, [L.mastX, L.plinthTopY + 0.85 * S, L.rMast + 0.01 * S], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', animGroup, [L.cabX, L.cabTopY + 0.25 * S, 0], [0, 0, 0], {
    accepts: ['vfx_status']
  });

  addAutoCollider([plinthBase, plinthCollar], {
    name: 'col_sign_plinth',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider([cabMesh, frameFront, frameBack, crownCap], {
    name: 'col_sign_cabinet',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider([mastMesh, riserMesh], {
    name: 'col_sign_mast',
    type: 'capsule',
    axis: 'y',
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