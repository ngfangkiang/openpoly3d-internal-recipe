// Asset: open_neon_sign | Pack: signage_billboard | OpenPoly3D V1.0 Recipe
export const meta = {
  id: 'open_neon_sign',
  name: 'Open Neon Sign',
  pack: 'signage_billboard',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'wall-back',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'wall',
    clearanceRadius: 0.68,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_wall', 'emissive_signage', 'day_night_switch', 'customizable_colorway'],
  sceneTags: ['neon', 'sign', 'open', 'shop', 'cafe', 'diner', 'street', 'lighting', 'billboard'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    wall_mount: 'Rear wall anchor point flush against storefront wall or window frame',
    top_stack: 'Top center of sign casing for mounting status beacons or small decorative props'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'classic_diner',
      options: ['classic_diner', 'cyber_tokyo', 'retro_emerald']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    signWidth: {
      type: 'number',
      group: 'proportion',
      default: 1.08,
      min: 0.84,
      max: 1.36,
      step: 0.04
    },
    mountStyle: {
      type: 'select',
      group: 'structure',
      default: 'hanging_chains',
      options: ['hanging_chains', 'wall_brackets']
    },
    hasBorderFrame: {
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
      label: 'Classic Diner Neon',
      values: { colorway: 'classic_diner', accentColor: '', signWidth: 1.08, mountStyle: 'hanging_chains', hasBorderFrame: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Wall Shop Sign',
      values: { colorway: 'retro_emerald', accentColor: '', signWidth: 0.84, mountStyle: 'wall_brackets', hasBorderFrame: false, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Grand Cyber Arcade Sign',
      values: { colorway: 'cyber_tokyo', accentColor: '', signWidth: 1.36, mountStyle: 'hanging_chains', hasBorderFrame: true, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Midnight Diner Glow',
      values: { colorway: 'classic_diner', accentColor: '#FF3B6B', signWidth: 1.12, mountStyle: 'wall_brackets', hasBorderFrame: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Frameless Cyber Hanging',
      values: { colorway: 'cyber_tokyo', accentColor: '#00E5FF', signWidth: 1.24, mountStyle: 'hanging_chains', hasBorderFrame: false, nightMode: true, scale: 1.05 }
    }
  },
  relatedAssets: [
    'closed_neon_sign',
    'coffee_cup_neon_sign',
    'vintage_hanging_shop_sign',
    'street_menu_aframe_board'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeTaperedTube, makeLatheProfile, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, registerMaterialEffect, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['classic_diner', 'cyber_tokyo', 'retro_emerald'], 'classic_diner');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const signWidth = clamp(options.signWidth, 0.84, 1.36, 1.08);
  const mountStyle = pick(options.mountStyle, ['hanging_chains', 'wall_brackets'], 'hanging_chains');
  const hasBorderFrame = options.hasBorderFrame !== undefined ? Boolean(options.hasBorderFrame) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, signWidth, mountStyle, hasBorderFrame, nightMode, scale: scaleVal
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
    classic_diner: {
      casing: '#2B303A',
      baffle: '#1C2028',
      metal: '#B8C4D0',
      brass: '#D4A24C',
      neonMain: '#FF3B6B',
      neonBorder: '#00E5FF',
      led: '#FF9E2C'
    },
    cyber_tokyo: {
      casing: '#232436',
      baffle: '#151624',
      metal: '#9AA8BC',
      brass: '#C99648',
      neonMain: '#00E5FF',
      neonBorder: '#FF3B6B',
      led: '#A855F7'
    },
    retro_emerald: {
      casing: '#2A3531',
      baffle: '#19221F',
      metal: '#B2C0B8',
      brass: '#DFAA4E',
      neonMain: '#FF9E2C',
      neonBorder: '#34D399',
      led: '#FDE047'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.classic_diner;
  const mainNeonHex = resolveHex(accentColor, pal.neonMain);

  const S = scaleVal;
  const signW = signWidth * S;
  const signH = 0.56 * S;
  const caseD = 0.092 * S;
  const frameBorder = 0.044 * S;
  const recessD = 0.044 * S;
  const recessBackZ = caseD * 0.5 - recessD;
  const tubeZ = recessBackZ + 0.036 * S;
  const borderZ = recessBackZ + 0.032 * S;
  const glassZ = caseD * 0.5 + 0.018 * S;
  const rTube = 0.0135 * S;
  const rBorder = 0.0105 * S;
  const rRivet = 0.010 * S;
  const rimH = 0.022 * S;
  const transW = Math.min(signW * 0.36, 0.34 * S);
  const transH = 0.19 * S;
  const transD = 0.056 * S;
  const backMountZ = caseD * 0.5 + (mountStyle === 'wall_brackets' ? 0.072 * S : 0.056 * S);

  const L = strictLayout({
    S, signW, signH, caseD, frameBorder, recessD, recessBackZ,
    tubeZ, borderZ, glassZ, rTube, rBorder, rRivet, rimH,
    transW, transH, transD, backMountZ
  });

  const matCase = makeMat('mat_neon_casing', 'primary_surface', {
    color: pal.casing,
    roughness: 0.72,
    metalness: 0.08,
    microTexture: true,
    microKind: 'panel_lines'
  });
  const matBaffle = makeMat('mat_neon_baffle', 'secondary_trim', {
    color: pal.baffle,
    roughness: 0.86,
    metalness: 0.04
  });
  const matRubber = makeMat('mat_neon_rubber', 'secondary_trim', {
    color: '#20242B',
    roughness: 0.82,
    metalness: 0.02,
    microTexture: true,
    microKind: 'rubber'
  });
  const matMetal = makeMat('mat_neon_metal', 'metal_hardware', {
    color: pal.metal,
    roughness: 0.28,
    metalness: 0.56,
    hdrMetalness: 0.90
  });
  const matBrass = makeMat('mat_neon_brass', 'metal_hardware', {
    color: pal.brass,
    roughness: 0.22,
    metalness: 0.58,
    hdrMetalness: 0.92
  });
  const matGlass = makeMat('mat_neon_glass', 'glass_clear', {
    color: '#D8F3FF',
    roughness: 0.10,
    metalness: 0.12,
    transparent: true,
    opacity: 0.16,
    depthWrite: false,
    side: THREE.FrontSide,
    renderOrder: 6
  });
  const matNeonMain = makeMat('mat_neon_main', 'emissive_core', {
    color: mainNeonHex,
    roughness: 0.14,
    metalness: 0.08,
    emissive: mainNeonHex,
    emissiveIntensity: nightMode ? 1.65 : 0.48,
    dayEmissive: mainNeonHex,
    dayEmissiveIntensity: 0.48,
    nightEmissive: mainNeonHex,
    nightEmissiveIntensity: 1.65,
    nightUseAccent: true
  });
  const matNeonBorder = makeMat('mat_neon_border', 'emissive_core', {
    color: pal.neonBorder,
    roughness: 0.14,
    metalness: 0.08,
    emissive: pal.neonBorder,
    emissiveIntensity: nightMode ? 1.35 : 0.36,
    dayEmissive: pal.neonBorder,
    dayEmissiveIntensity: 0.36,
    nightEmissive: pal.neonBorder,
    nightEmissiveIntensity: 1.35
  });
  const matIndicatorLed = makeMat('mat_neon_led', 'emissive_core', {
    color: pal.led,
    roughness: 0.14,
    metalness: 0.10,
    emissive: pal.led,
    emissiveIntensity: nightMode ? 1.40 : 0.30,
    dayEmissive: pal.led,
    dayEmissiveIntensity: 0.30,
    nightEmissive: pal.led,
    nightEmissiveIntensity: 1.40
  });

  registerMaterialEffect(matNeonMain, { pulseHz: 0.65, pulseAmpRange: [0.92, 1.08] });
  registerMaterialEffect(matNeonBorder, { pulseHz: 0.45, pulseAmpRange: [0.94, 1.06] });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.classic_diner;
    const mHex = rHex(applied.accentColor, p.neonMain);
    if (matByName.mat_neon_casing) matByName.mat_neon_casing.color.set(p.casing);
    if (matByName.mat_neon_baffle) matByName.mat_neon_baffle.color.set(p.baffle);
    if (matByName.mat_neon_metal) matByName.mat_neon_metal.color.set(p.metal);
    if (matByName.mat_neon_brass) matByName.mat_neon_brass.color.set(p.brass);
    if (matByName.mat_neon_main) {
      matByName.mat_neon_main.color.set(mHex);
      setDayEmissive(matByName.mat_neon_main, mHex, 0.48);
      setNightEmissive(matByName.mat_neon_main, mHex, 1.65);
    }
    if (matByName.mat_neon_border) {
      matByName.mat_neon_border.color.set(p.neonBorder);
      setDayEmissive(matByName.mat_neon_border, p.neonBorder, 0.36);
      setNightEmissive(matByName.mat_neon_border, p.neonBorder, 1.35);
    }
    if (matByName.mat_neon_led) {
      matByName.mat_neon_led.color.set(p.led);
      setDayEmissive(matByName.mat_neon_led, p.led, 0.30);
      setNightEmissive(matByName.mat_neon_led, p.led, 1.40);
    }
  });

  const caseGeo = makeRecessedPanel(L.signW, L.signH, L.caseD, L.frameBorder, L.recessD, 0.014 * S, { upAxis: '+z' });
  const caseMesh = markNamedPart(makeMesh('sign_casing', caseGeo, matCase));
  animGroup.add(caseMesh);
  caseGeo.dispose();

  const trimRailGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.signW + 0.022 * S, L.rimH, L.caseD + 0.014 * S, 0.007 * S, {
    segments: 2, smoothness: roleProfile.smoothness
  }));
  for (const [tag, sy] of [['top', 1], ['bot', -1]]) {
    const rail = markNamedPart(makeMesh(`sign_trim_rail_${tag}`, trimRailGeo, matMetal));
    rail.position.set(0, sy * (L.signH * 0.5 + L.rimH * 0.32), 0);
    animGroup.add(rail);
  }
  trimRailGeo.dispose();

  const rivetGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);
  for (const sx of [-1, 1]) {
    for (const sy of [-1, 1]) {
      const rivet = makeMesh(`casing_rivet_${sx > 0 ? 'l' : 'r'}_${sy > 0 ? 't' : 'b'}`, rivetGeo, matBrass);
      rivet.position.set(sx * (L.signW * 0.5 - 0.022 * S), sy * (L.signH * 0.5 - 0.022 * S), L.caseD * 0.5 + 0.004 * S);
      animGroup.add(rivet);
    }
  }
  rivetGeo.dispose();

  const subPlateW = L.signW * 0.44;
  const subPlateH = 0.048 * S;
  const subPlateD = 0.012 * S;
  const subPlateGeo = makeRoundedBox(subPlateW, subPlateH, subPlateD, 0.004 * S, 1, 2.4);
  const subPlate = markNamedPart(makeMesh('subtitle_plaque', subPlateGeo, matBaffle));
  subPlate.position.set(0, -L.signH * 0.5 + L.frameBorder + 0.044 * S, L.recessBackZ + subPlateD * 0.5 + 0.002 * S);
  animGroup.add(subPlate);
  subPlateGeo.dispose();

  const matSubDecal = makeCanvasDecal('mat_subtitle_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#151820';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(5, 5, w - 10, h - 10);
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 28px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('WELCOME  ·  24 HRS', w * 0.5, h * 0.5 + 1, w - 28);
  }, { width: 256, height: 64, roughness: 0.36, metalness: 0.15, transparent: false });
  mountSurfaceDecal('subtitle_plaque_decal', subPlate, matSubDecal, [subPlateW * 0.92, subPlateH * 0.84], {
    face: '+z',
    surfaceOffset: 0.004 * S,
    parent: animGroup
  });

  const innerW = L.signW - L.frameBorder * 2 - (hasBorderFrame ? 0.11 * S : 0.05 * S);
  const letterYCenter = 0.028 * S;
  const letterHalfH = 0.125 * S;
  const letterSpan = innerW * 0.88;
  const slotW = letterSpan / 4;
  const charHalfW = Math.min(slotW * 0.38, 0.088 * S);
  const cxO = -slotW * 1.5;
  const cxP = -slotW * 0.5;
  const cxE = slotW * 0.5;
  const cxN = slotW * 1.5;

  const oPts = [];
  const oSegs = 16;
  for (let i = 0; i < oSegs; i++) {
    const a = (i / oSegs) * Math.PI * 2;
    const ca = Math.cos(a);
    const sa = Math.sin(a);
    const sx = Math.sign(ca) * Math.pow(Math.abs(ca), 0.78) * charHalfW;
    const sy = Math.sign(sa) * Math.pow(Math.abs(sa), 0.78) * letterHalfH;
    oPts.push([cxO + sx, letterYCenter + sy, L.tubeZ]);
  }
  const geoO = makeTaperedTube(oPts, L.rTube, 28, 8, { closed: true });
  animGroup.add(markNamedPart(makeMesh('neon_letter_o', geoO, matNeonMain, false)));
  geoO.dispose();

  const pLeft = cxP - charHalfW * 0.78;
  const pMidY = letterYCenter + letterHalfH * 0.04;
  const pTopY = letterYCenter + letterHalfH;
  const pBotY = letterYCenter - letterHalfH;
  const pStemPts = [
    [pLeft, pBotY, L.recessBackZ - 0.006 * S],
    [pLeft, pBotY, L.tubeZ],
    [pLeft, pMidY, L.tubeZ],
    [pLeft, pTopY, L.tubeZ],
    [pLeft, pTopY, L.recessBackZ - 0.006 * S]
  ];
  const geoPStem = makeTaperedTube(pStemPts, L.rTube, 18, 8, { capEnds: true });
  animGroup.add(markNamedPart(makeMesh('neon_letter_p_stem', geoPStem, matNeonMain, false)));
  geoPStem.dispose();

  const pBowlPts = [
    [pLeft, pTopY, L.tubeZ],
    [cxP + charHalfW * 0.42, pTopY, L.tubeZ],
    [cxP + charHalfW * 0.86, letterYCenter + letterHalfH * 0.76, L.tubeZ],
    [cxP + charHalfW * 0.90, letterYCenter + letterHalfH * 0.52, L.tubeZ],
    [cxP + charHalfW * 0.84, letterYCenter + letterHalfH * 0.24, L.tubeZ],
    [cxP + charHalfW * 0.40, pMidY, L.tubeZ],
    [pLeft, pMidY, L.tubeZ]
  ];
  const geoPBowl = makeTaperedTube(pBowlPts, L.rTube, 20, 8, { capEnds: true });
  animGroup.add(makeMesh('neon_letter_p_bowl', geoPBowl, matNeonMain, false));
  geoPBowl.dispose();

  const eLeft = cxE - charHalfW * 0.78;
  const eRight = cxE + charHalfW * 0.84;
  const eTopY = letterYCenter + letterHalfH;
  const eBotY = letterYCenter - letterHalfH;
  const eSpinePts = [
    [eRight, eTopY, L.recessBackZ - 0.006 * S],
    [eRight, eTopY, L.tubeZ],
    [eLeft + 0.012 * S, eTopY, L.tubeZ],
    [eLeft, eTopY - 0.016 * S, L.tubeZ],
    [eLeft, letterYCenter, L.tubeZ],
    [eLeft, eBotY + 0.016 * S, L.tubeZ],
    [eLeft + 0.012 * S, eBotY, L.tubeZ],
    [eRight, eBotY, L.tubeZ],
    [eRight, eBotY, L.recessBackZ - 0.006 * S]
  ];
  const geoESpine = makeTaperedTube(eSpinePts, L.rTube, 26, 8, { capEnds: true });
  animGroup.add(markNamedPart(makeMesh('neon_letter_e_spine', geoESpine, matNeonMain, false)));
  geoESpine.dispose();

  const eMidPts = [
    [eLeft, letterYCenter, L.tubeZ],
    [cxE + charHalfW * 0.58, letterYCenter, L.tubeZ],
    [cxE + charHalfW * 0.58, letterYCenter, L.recessBackZ - 0.006 * S]
  ];
  const geoEMid = makeTaperedTube(eMidPts, L.rTube, 12, 8, { capEnds: true });
  animGroup.add(makeMesh('neon_letter_e_bar', geoEMid, matNeonMain, false));
  geoEMid.dispose();

  const nLeft = cxN - charHalfW * 0.82;
  const nRight = cxN + charHalfW * 0.82;
  const nTopY = letterYCenter + letterHalfH;
  const nBotY = letterYCenter - letterHalfH;
  const nPts = [
    [nLeft, nBotY, L.recessBackZ - 0.006 * S],
    [nLeft, nBotY, L.tubeZ],
    [nLeft, nTopY - 0.014 * S, L.tubeZ],
    [nLeft + 0.018 * S, nTopY, L.tubeZ],
    [nRight - 0.018 * S, nBotY, L.tubeZ],
    [nRight, nBotY + 0.014 * S, L.tubeZ],
    [nRight, nTopY, L.tubeZ],
    [nRight, nTopY, L.recessBackZ - 0.006 * S]
  ];
  const geoN = makeTaperedTube(nPts, L.rTube, 28, 8, { capEnds: true });
  animGroup.add(markNamedPart(makeMesh('neon_letter_n', geoN, matNeonMain, false)));
  geoN.dispose();

  const standoffCoords = [
    [cxO, letterYCenter + letterHalfH],
    [cxO, letterYCenter - letterHalfH],
    [cxP + charHalfW * 0.82, letterYCenter + letterHalfH * 0.52],
    [pLeft, pBotY + 0.04 * S],
    [eLeft, letterYCenter],
    [eRight - 0.03 * S, eTopY],
    [nLeft, letterYCenter + 0.04 * S],
    [nRight, letterYCenter - 0.04 * S]
  ];
  for (let i = 0; i < standoffCoords.length; i++) {
    const [sx, sy] = standoffCoords[i];
    makeStrutBetween(
      `tube_standoff_${i + 1}`,
      [sx, sy, L.recessBackZ - 0.008 * S],
      [sx, sy, L.tubeZ - L.rTube * 0.3],
      0.0065 * S,
      matBrass,
      { embed: 0.004 * S, radialSeg: 6, parent: animGroup }
    );
  }

  const bootGeo = new THREE.CylinderGeometry(L.rTube * 1.38, L.rTube * 1.55, 0.024 * S, 8);
  bootGeo.rotateX(Math.PI / 2);
  const bootCoords = [
    [pLeft, pBotY],
    [pLeft, pTopY],
    [eRight, eTopY],
    [eRight, eBotY],
    [nLeft, nBotY],
    [nRight, nTopY]
  ];
  for (let i = 0; i < bootCoords.length; i++) {
    const [bx, by] = bootCoords[i];
    const boot = makeMesh(`electrode_boot_${i + 1}`, bootGeo, matRubber);
    boot.position.set(bx, by, L.recessBackZ + 0.011 * S);
    animGroup.add(boot);
  }
  bootGeo.dispose();

  if (hasBorderFrame) {
    const bw = L.signW * 0.5 - L.frameBorder - 0.024 * S;
    const bh = L.signH * 0.5 - L.frameBorder - 0.024 * S;
    const br = 0.038 * S;
    const borderPts = [];
    const corners = [
      [bw - br, bh - br, 0, Math.PI * 0.5],
      [-bw + br, bh - br, Math.PI * 0.5, Math.PI],
      [-bw + br, -bh + br, Math.PI, Math.PI * 1.5],
      [bw - br, -bh + br, Math.PI * 1.5, Math.PI * 2]
    ];
    for (const [ccx, ccy, a0, a1] of corners) {
      for (let k = 0; k <= 3; k++) {
        const ang = a0 + (a1 - a0) * (k / 3);
        borderPts.push([ccx + Math.cos(ang) * br, ccy + Math.sin(ang) * br, L.borderZ]);
      }
    }
    const borderGeo = makeTaperedTube(borderPts, L.rBorder, 48, 8, { closed: true });
    animGroup.add(markNamedPart(makeMesh('neon_border_tube', borderGeo, matNeonBorder, false)));
    borderGeo.dispose();

    for (const [idx, bx, by] of [[1, -bw, 0], [2, bw, 0], [3, 0, bh], [4, 0, -bh]]) {
      makeStrutBetween(
        `border_clip_${idx}`,
        [bx, by, L.recessBackZ - 0.008 * S],
        [bx, by, L.borderZ - L.rBorder * 0.3],
        0.0055 * S,
        matMetal,
        { embed: 0.004 * S, radialSeg: 6, parent: animGroup }
      );
    }

    const shieldGeo = makeRoundedBox(L.signW - 0.036 * S, L.signH - 0.036 * S, 0.006 * S, 0.012 * S, 1, 2.4);
    const shieldMesh = markNamedPart(makeMesh('front_acrylic_shield', shieldGeo, matGlass, false));
    shieldMesh.position.set(0, 0, L.glassZ);
    animGroup.add(shieldMesh);
    shieldGeo.dispose();

    const capNutGeo = new THREE.CylinderGeometry(0.013 * S, 0.013 * S, 0.012 * S, 8);
    capNutGeo.rotateX(Math.PI / 2);
    for (const sx of [-1, 1]) {
      for (const sy of [-1, 1]) {
        const px = sx * (L.signW * 0.5 - 0.056 * S);
        const py = sy * (L.signH * 0.5 - 0.056 * S);
        makeStrutBetween(
          `shield_post_${sx > 0 ? 'l' : 'r'}_${sy > 0 ? 't' : 'b'}`,
          [px, py, L.caseD * 0.5 - 0.010 * S],
          [px, py, L.glassZ + 0.004 * S],
          0.0075 * S,
          matBrass,
          { embed: 0.003 * S, radialSeg: 8, parent: animGroup }
        );
        const capNut = makeMesh(`shield_cap_${sx > 0 ? 'l' : 'r'}_${sy > 0 ? 't' : 'b'}`, capNutGeo, matBrass);
        capNut.position.set(px, py, L.glassZ + 0.007 * S);
        animGroup.add(capNut);
      }
    }
    capNutGeo.dispose();
  }

  const transGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.transW, L.transH, L.transD, 0.010 * S, 1, 2.6));
  const transMesh = markNamedPart(makeMesh('rear_transformer_box', transGeo, matBaffle));
  transMesh.position.set(0, 0, -L.caseD * 0.5 - L.transD * 0.5 + 0.010 * S);
  animGroup.add(transMesh);
  transGeo.dispose();

  const finGeo = makeRoundedBox(L.transW * 0.84, 0.010 * S, 0.012 * S, 0.002 * S, 1, 2.2);
  for (let i = 0; i < 4; i++) {
    const fin = makeMesh(`transformer_fin_${i + 1}`, finGeo, matMetal);
    fin.position.set(0, -L.transH * 0.34 + i * (L.transH * 0.22), -L.caseD * 0.5 - L.transD + 0.008 * S);
    animGroup.add(fin);
  }
  finGeo.dispose();

  const matRearDecal = makeCanvasDecal('mat_rear_spec_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#E8C547';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = '#1A1E24';
    ctx2d.fillRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#E8C547';
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('CAUTION 12KV NEON', w * 0.5, h * 0.36, w - 32);
    ctx2d.fillStyle = '#DCE4EE';
    ctx2d.font = 'bold 20px sans-serif';
    ctx2d.fillText('OPENPOLY3D · 240V AC', w * 0.5, h * 0.68, w - 32);
  }, { width: 256, height: 128, roughness: 0.42, metalness: 0.12, transparent: false });
  mountSurfaceDecal('rear_warning_label', caseMesh, matRearDecal, [0.22 * S, 0.11 * S], {
    face: '-z',
    offsetUV: [L.signW * 0.30, 0],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  if (mountStyle === 'hanging_chains') {
    const chainTopY = L.signH * 0.5 + 0.24 * S;
    const chainX = L.signW * 0.32;
    const headerGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.signW * 0.78, 0.036 * S, 0.044 * S, 0.008 * S, 1, 2.6));
    const headerMesh = markNamedPart(makeMesh('hanging_header_bar', headerGeo, matMetal));
    headerMesh.position.set(0, chainTopY + 0.018 * S, -0.018 * S);
    animGroup.add(headerMesh);
    headerGeo.dispose();

    const eyeGeo = new THREE.TorusGeometry(0.016 * S, 0.005 * S, 8, 12);
    const linkGeo = new THREE.TorusGeometry(0.014 * S, 0.0045 * S, 6, 10);
    const linkCount = 7;

    for (const [sideTag, sx] of [['l', 1], ['r', -1]]) {
      const cx = sx * chainX;
      const eyeBot = makeMesh(`chain_eye_bot_${sideTag}`, eyeGeo, matBrass);
      eyeBot.position.set(cx, L.signH * 0.5 + L.rimH * 0.72, 0);
      animGroup.add(eyeBot);

      const eyeTop = makeMesh(`chain_eye_top_${sideTag}`, eyeGeo, matBrass);
      eyeTop.position.set(cx, chainTopY - 0.004 * S, -0.008 * S);
      animGroup.add(eyeTop);

      for (let k = 0; k < linkCount; k++) {
        const t = (k + 0.5) / linkCount;
        const ly = (L.signH * 0.5 + L.rimH * 0.72) + t * (chainTopY - (L.signH * 0.5 + L.rimH * 0.72));
        const lz = -0.008 * S * t;
        const link = makeMesh(`chain_link_${sideTag}_${k + 1}`, linkGeo, matMetal);
        link.position.set(cx, ly, lz);
        link.rotation.y = (k % 2 === 0) ? 0 : Math.PI * 0.5;
        animGroup.add(link);
      }
    }
    eyeGeo.dispose();
    linkGeo.dispose();

    const pullX = L.signW * 0.36;
    const pullTopY = -L.signH * 0.5 - L.rimH * 0.5;
    const pullBotY = pullTopY - 0.14 * S;
    makeStrutBetween('pull_chain_cord', [pullX, pullTopY + 0.01 * S, 0.010 * S], [pullX, pullBotY, 0.010 * S], 0.004 * S, matBrass, {
      embed: 0.004 * S, radialSeg: 6, parent: animGroup
    });
    const bobGeo = makeLatheProfile([
      [0, -0.026 * S], [0.014 * S, -0.020 * S], [0.017 * S, -0.004 * S], [0.010 * S, 0.016 * S], [0, 0.022 * S]
    ], 12);
    const bobMesh = markNamedPart(makeMesh('pull_switch_bob', bobGeo, matBrass));
    bobMesh.position.set(pullX, pullBotY - 0.014 * S, 0.010 * S);
    animGroup.add(bobMesh);
    bobGeo.dispose();
  } else {
    const brkX = L.signW * 0.34;
    const flangeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.088 * S, L.signH * 0.62, 0.018 * S, 0.006 * S, 1, 2.5));
    for (const [sideTag, sx] of [['l', 1], ['r', -1]]) {
      const bx = sx * brkX;
      const flange = markNamedPart(makeMesh(`wall_bracket_flange_${sideTag}`, flangeGeo, matMetal));
      flange.position.set(bx, 0, -L.backMountZ + 0.009 * S);
      animGroup.add(flange);

      for (const sy of [-1, 1]) {
        makeStrutBetween(
          `wall_standoff_${sideTag}_${sy > 0 ? 't' : 'b'}`,
          [bx, sy * L.signH * 0.22, -L.backMountZ + 0.014 * S],
          [bx, sy * L.signH * 0.22, -L.caseD * 0.5 + 0.012 * S],
          0.016 * S,
          matMetal,
          { embed: 0.006 * S, radialSeg: 8, parent: animGroup }
        );
      }
    }
    flangeGeo.dispose();

    const swBoxGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.11 * S, 0.064 * S, 0.008 * S, 1, 2.5));
    const swBox = markNamedPart(makeMesh('side_switch_box', swBoxGeo, matCase));
    swBox.position.set(-L.signW * 0.5 - 0.028 * S, -L.signH * 0.18, -0.010 * S);
    animGroup.add(swBox);
    swBoxGeo.dispose();

    const conduitPts = [
      [-L.signW * 0.5 - 0.028 * S, -L.signH * 0.18 - 0.045 * S, -0.010 * S],
      [-L.signW * 0.5 - 0.028 * S, -L.signH * 0.36, -0.016 * S],
      [-L.signW * 0.5 - 0.028 * S, -L.signH * 0.42, -L.backMountZ + 0.010 * S]
    ];
    const conduitGeo = makeTaperedTube(conduitPts, 0.010 * S, 16, 8, { capEnds: true });
    animGroup.add(makeMesh('power_conduit_pipe', conduitGeo, matRubber));
    conduitGeo.dispose();

    const toggleGeo = new THREE.CylinderGeometry(0.007 * S, 0.009 * S, 0.032 * S, 8);
    const toggle = makeMesh('power_toggle_lever', toggleGeo, matBrass);
    toggle.position.set(-L.signW * 0.5 - 0.068 * S, -L.signH * 0.18, -0.010 * S);
    toggle.rotation.z = Math.PI * 0.35;
    animGroup.add(toggle);
    toggleGeo.dispose();
  }

  const ledGeo = new THREE.SphereGeometry(0.010 * S, 8, 6);
  const ledMesh = markNamedPart(makeMesh('power_indicator_led', ledGeo, matIndicatorLed, false));
  ledMesh.position.set(L.signW * 0.5 - 0.052 * S, -L.signH * 0.5 + 0.022 * S, L.caseD * 0.5 + 0.006 * S);
  animGroup.add(ledMesh);
  ledGeo.dispose();

  addSocket('wall_mount', animGroup, [0, 0, -L.backMountZ], [0, 0, 0], {
    provides: 'prop_small',
    accepts: ['vfx_status']
  });
  addSocket('top_stack', animGroup, [0, L.signH * 0.5 + L.rimH, 0], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });

  addAutoCollider(animGroup, {
    name: 'col_open_neon_sign',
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