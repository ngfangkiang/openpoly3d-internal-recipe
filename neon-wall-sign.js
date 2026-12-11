// Asset: neon_wall_sign | Pack: signage_billboard | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: static_diorama | Pivot: wall-back

export const meta = {
  id: 'neon_wall_sign',
  name: 'Neon Wall Sign',
  pack: 'signage_billboard',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'wall-back',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'wall',
    clearanceRadius: 0.95,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_wall', 'light_source', 'signage', 'customizable_colorway'],
  sceneTags: ['neon', 'sign', 'wall', 'billboard', 'street', 'cyberpunk', 'arcade', 'bistro'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    wall_mount: 'Rear wall-contact anchor flush with mounting brackets',
    top_stack: 'Top center ridge above cabinet or rain hood for small props or perched VFX',
    vfx_front: 'Front center of neon tubes for electric buzz, flicker, or spark VFX'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'cyber_cyan',
      options: ['cyber_cyan', 'retro_arcade', 'bistro_amber']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    signWidth: {
      type: 'number',
      group: 'proportion',
      default: 1.65,
      min: 1.15,
      max: 2.35,
      step: 0.10
    },
    hasRainHood: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasTransformerBox: {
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
      min: 0.70,
      max: 1.40,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Cyber Cyan Street Sign',
      values: { colorway: 'cyber_cyan', accentColor: '', signWidth: 1.65, hasRainHood: true, hasTransformerBox: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Bistro Plaque',
      values: { colorway: 'bistro_amber', accentColor: '', signWidth: 1.15, hasRainHood: false, hasTransformerBox: false, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Grand Arcade Marquee',
      values: { colorway: 'retro_arcade', accentColor: '', signWidth: 2.35, hasRainHood: true, hasTransformerBox: true, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Midnight Neon Glow',
      values: { colorway: 'cyber_cyan', accentColor: '#FF3B6B', signWidth: 1.75, hasRainHood: true, hasTransformerBox: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Exposed Retro Marquee',
      values: { colorway: 'retro_arcade', accentColor: '#FF9E2C', signWidth: 1.95, hasRainHood: false, hasTransformerBox: true, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'hanging_street_lantern',
    'rooftop_billboard_frame',
    'alleyway_junction_box',
    'retro_arcade_cabinet'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeTaperedTube,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['cyber_cyan', 'retro_arcade', 'bistro_amber'], 'cyber_cyan');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const signWidth = clamp(options.signWidth, 1.15, 2.35, 1.65);
  const hasRainHood = options.hasRainHood !== undefined ? Boolean(options.hasRainHood) : true;
  const hasTransformerBox = options.hasTransformerBox !== undefined ? Boolean(options.hasTransformerBox) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.70, 1.40, 1.0);

  setAppliedOptions({
    colorway, accentColor, signWidth, hasRainHood, hasTransformerBox, nightMode, scale: scaleVal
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
      cabinet: '#2C3545',
      backing: '#181E28',
      steel: '#8D9AA8',
      brass: '#D4A24C',
      ceramic: '#E8E3D8',
      neonPrimary: '#00E5FF',
      neonSecondary: '#FF3B6B',
      labelText: 'OPEN 24H',
      subText: 'CYBER SECTOR'
    },
    retro_arcade: {
      cabinet: '#39284C',
      backing: '#1B1426',
      steel: '#A5B1C2',
      brass: '#E6B84C',
      ceramic: '#ECE7DF',
      neonPrimary: '#FF3B6B',
      neonSecondary: '#FFD166',
      labelText: 'ARCADE',
      subText: 'INSERT COIN'
    },
    bistro_amber: {
      cabinet: '#4A3128',
      backing: '#221714',
      steel: '#7D8792',
      brass: '#D9A14A',
      ceramic: '#F2EAD9',
      neonPrimary: '#FF9E2C',
      neonSecondary: '#3CE6C8',
      labelText: 'BISTRO',
      subText: 'NIGHT CAFE'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.cyber_cyan;
  const neonPrimHex = resolveHex(accentColor, pal.neonPrimary);
  const neonSecHex = pal.neonSecondary;

  const S = scaleVal;
  const cabW = signWidth * S;
  const cabH = 0.78 * S;
  const cabD = 0.14 * S;
  const bezelW = 0.056 * S;
  const recessD = 0.048 * S;
  const wallPlateD = 0.022 * S;
  const standoffD = 0.088 * S;
  const cabZ = standoffD + cabD * 0.5;
  const cabBackZ = standoffD;
  const cabFrontZ = standoffD + cabD;
  const recessBackZ = cabFrontZ - recessD;
  const neonZ = recessBackZ + 0.042 * S;
  const rTube = 0.0135 * S;
  const rSubTube = 0.011 * S;
  const rStandoff = 0.0095 * S;
  const rBolt = 0.011 * S;
  const rConduit = 0.014 * S;
  const rLed = 0.012 * S;
  const hoodDepth = 0.24 * S;
  const hoodThick = 0.024 * S;
  const hoodTopY = cabH * 0.5 + 0.068 * S;
  const xfmrW = 0.19 * S;
  const xfmrH = 0.28 * S;
  const xfmrD = 0.11 * S;
  const xfmrX = -(cabW * 0.5 + xfmrW * 0.5 + 0.085 * S);
  const xfmrY = -cabH * 0.06;
  const xfmrZ = cabBackZ + xfmrD * 0.5 + 0.012 * S;
  const topSocketY = hasRainHood ? hoodTopY + 0.032 * S : cabH * 0.5 + 0.022 * S;

  const L = strictLayout({
    S, cabW, cabH, cabD, bezelW, recessD, wallPlateD, standoffD,
    cabZ, cabBackZ, cabFrontZ, recessBackZ, neonZ,
    rTube, rSubTube, rStandoff, rBolt, rConduit, rLed,
    hoodDepth, hoodThick, hoodTopY,
    xfmrW, xfmrH, xfmrD, xfmrX, xfmrY, xfmrZ, topSocketY,
    hasRainHood, hasTransformerBox
  });

  const smoothVal = roleProfile.smoothness || 2.45;
  const matCabinet = makeMat('mat_sign_cabinet', 'primary_surface', {
    color: pal.cabinet, roughness: 0.56, metalness: 0.16,
    microTexture: true, microKind: 'panel_lines'
  });
  const matBacking = makeMat('mat_sign_backing', 'secondary_trim', {
    color: pal.backing, roughness: 0.84, metalness: 0.04,
    microTexture: true, microKind: 'rubber'
  });
  const matSteel = makeMat('mat_sign_steel', 'metal_hardware', {
    color: pal.steel, roughness: 0.30, metalness: 0.56, hdrMetalness: 0.88
  });
  const matBrass = makeMat('mat_sign_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
  });
  const matCeramic = makeMat('mat_sign_ceramic', 'stone_mineral', {
    color: pal.ceramic, roughness: 0.44, metalness: 0.02
  });
  const matLeverGrip = makeMat('mat_lever_grip', 'cloth_accent', {
    color: '#C93B4B', roughness: 0.46, metalness: 0.04
  });
  const matNeonPrimary = makeMat('mat_neon_primary', 'emissive_core', {
    color: neonPrimHex, roughness: 0.12, metalness: 0.10,
    emissive: neonPrimHex, emissiveIntensity: nightMode ? 1.85 : 0.28,
    dayEmissive: neonPrimHex, dayEmissiveIntensity: 0.28,
    nightEmissive: neonPrimHex, nightEmissiveIntensity: 1.85,
    nightUseAccent: true
  });
  const matNeonSecondary = makeMat('mat_neon_secondary', 'emissive_core', {
    color: neonSecHex, roughness: 0.12, metalness: 0.10,
    emissive: neonSecHex, emissiveIntensity: nightMode ? 1.65 : 0.24,
    dayEmissive: neonSecHex, dayEmissiveIntensity: 0.24,
    nightEmissive: neonSecHex, nightEmissiveIntensity: 1.65
  });
  const matStatusLed = makeMat('mat_status_led', 'emissive_core', {
    color: '#3FB950', roughness: 0.14, metalness: 0.10,
    emissive: '#3FB950', emissiveIntensity: nightMode ? 1.40 : 0.22,
    dayEmissive: '#3FB950', dayEmissiveIntensity: 0.22,
    nightEmissive: '#3FB950', nightEmissiveIntensity: 1.40
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.cyber_cyan;
    const pHex = rHex(applied.accentColor, p.neonPrimary);
    if (matByName.mat_sign_cabinet) matByName.mat_sign_cabinet.color.set(p.cabinet);
    if (matByName.mat_sign_backing) matByName.mat_sign_backing.color.set(p.backing);
    if (matByName.mat_sign_steel) matByName.mat_sign_steel.color.set(p.steel);
    if (matByName.mat_sign_brass) matByName.mat_sign_brass.color.set(p.brass);
    if (matByName.mat_sign_ceramic) matByName.mat_sign_ceramic.color.set(p.ceramic);
    if (matByName.mat_neon_primary) {
      matByName.mat_neon_primary.color.set(pHex);
      setDayEmissive(matByName.mat_neon_primary, pHex, 0.28);
      setNightEmissive(matByName.mat_neon_primary, pHex, 1.85);
    }
    if (matByName.mat_neon_secondary) {
      matByName.mat_neon_secondary.color.set(p.neonSecondary);
      setDayEmissive(matByName.mat_neon_secondary, p.neonSecondary, 0.24);
      setNightEmissive(matByName.mat_neon_secondary, p.neonSecondary, 1.65);
    }
    if (matByName.mat_status_led) {
      setDayEmissive(matByName.mat_status_led, '#3FB950', 0.22);
      setNightEmissive(matByName.mat_status_led, '#3FB950', 1.40);
    }
  });

  const cabGeo = makeRecessedPanel(L.cabW, L.cabH, L.cabD, L.bezelW, L.recessD, 0.015 * S, { upAxis: '+z' });
  const cabMesh = markNamedPart(makeMesh('sign_cabinet', cabGeo, matCabinet));
  cabMesh.position.set(0, 0, L.cabZ);
  animGroup.add(cabMesh);
  cabGeo.dispose();

  const innerW = L.cabW - L.bezelW * 2.15;
  const innerH = L.cabH - L.bezelW * 2.15;
  const backplateGeo = makeRoundedBox(innerW, innerH, 0.012 * S, 0.004 * S, 1, 2.8);
  const backplateMesh = markNamedPart(makeMesh('sign_backplate', backplateGeo, matBacking));
  backplateMesh.position.set(0, 0, L.recessBackZ + 0.004 * S);
  animGroup.add(backplateMesh);
  backplateGeo.dispose();

  const matFaceDecal = makeCanvasDecal('mat_sign_face_decal', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.strokeStyle = pal.brass;
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(18, 18, w - 36, h - 36);
    ctx2d.strokeStyle = 'rgba(255,255,255,0.14)';
    ctx2d.lineWidth = 2;
    for (let gy = 48; gy < h - 32; gy += 28) {
      ctx2d.beginPath();
      ctx2d.moveTo(28, gy);
      ctx2d.lineTo(w - 28, gy);
      ctx2d.stroke();
    }
    ctx2d.fillStyle = pal.neonPrimary;
    ctx2d.font = 'bold 78px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText(pal.labelText, w * 0.5, h * 0.44, w - 96);
    ctx2d.fillStyle = pal.neonSecondary;
    ctx2d.font = 'bold 28px sans-serif';
    ctx2d.fillText(pal.subText, w * 0.5, h * 0.74, w - 120);
  }, {
    width: 512, height: 256, roughness: 0.48, metalness: 0.08,
    dayEmissive: pal.neonPrimary, dayEmissiveIntensity: 0.08,
    nightEmissive: pal.neonPrimary, nightEmissiveIntensity: 0.45
  });
  mountSurfaceDecal('sign_face_decal', backplateMesh, matFaceDecal, [innerW * 0.92, innerH * 0.88], {
    face: '+z',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  const cornerGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.068 * S, L.cabD + 0.016 * S, 0.012 * S, 2, smoothVal));
  const rivetGeo = new THREE.SphereGeometry(L.rBolt, 8, 6);
  for (const sx of [-1, 1]) {
    for (const sy of [-1, 1]) {
      const tag = `${sx > 0 ? 'l' : 'r'}_${sy > 0 ? 't' : 'b'}`;
      const cap = makeMesh(`cab_corner_${tag}`, cornerGeo, matBrass);
      cap.position.set(sx * (L.cabW * 0.5 - 0.018 * S), sy * (L.cabH * 0.5 - 0.018 * S), L.cabZ);
      animGroup.add(cap);

      const rv = makeMesh(`cab_rivet_${tag}`, rivetGeo, matSteel);
      rv.position.set(sx * (L.cabW * 0.5 - 0.018 * S), sy * (L.cabH * 0.5 - 0.018 * S), L.cabFrontZ + 0.009 * S);
      animGroup.add(rv);
    }
  }
  cornerGeo.dispose();

  const trimRailGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.cabW - 0.14 * S, 0.022 * S, 0.024 * S, 0.006 * S, 1, 2.8));
  for (const [tag, sy] of [['top', 1], ['bot', -1]]) {
    const rail = makeMesh(`trim_rail_${tag}`, trimRailGeo, matBrass);
    rail.position.set(0, sy * (L.cabH * 0.5 + 0.006 * S), L.cabZ + 0.022 * S);
    animGroup.add(rail);
  }
  trimRailGeo.dispose();

  const bracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.088 * S, L.cabH * 0.84, L.wallPlateD, 0.008 * S, 1, 2.6));
  const boltHeadGeo = new THREE.CylinderGeometry(L.rBolt * 1.15, L.rBolt * 1.15, 0.016 * S, 6);
  boltHeadGeo.rotateX(Math.PI * 0.5);
  const bracketX = L.cabW * 0.34;
  for (const [bTag, sx] of [['l', 1], ['r', -1]]) {
    const br = markNamedPart(makeMesh(`wall_bracket_${bTag}`, bracketGeo, matSteel));
    br.position.set(sx * bracketX, 0, L.wallPlateD * 0.5);
    animGroup.add(br);

    for (const [vTag, sy] of [['t', 1], ['b', -1]]) {
      const bolt = makeMesh(`wall_bolt_${bTag}_${vTag}`, boltHeadGeo, matBrass);
      bolt.position.set(sx * bracketX, sy * (L.cabH * 0.34), L.wallPlateD + 0.005 * S);
      animGroup.add(bolt);

      const strut = makeStrutBetween(
        `standoff_strut_${bTag}_${vTag}`,
        [sx * bracketX, sy * (L.cabH * 0.25), L.wallPlateD * 0.7],
        [sx * bracketX, sy * (L.cabH * 0.25), L.cabBackZ + 0.015 * S],
        [0.019 * S, 0.016 * S],
        matSteel,
        { embed: 0.012 * S, radialSeg: 8, parent: animGroup }
      );
      strut.castShadow = true;
    }
  }
  bracketGeo.dispose();
  boltHeadGeo.dispose();

  const crossbarGeo = bakeConvexEdgeHighlight(makeRoundedBox(bracketX * 2 + 0.06 * S, 0.032 * S, 0.022 * S, 0.005 * S, 1, 2.6));
  for (const [cTag, sy] of [['top', 1], ['bot', -1]]) {
    const bar = makeMesh(`rear_crossbar_${cTag}`, crossbarGeo, matSteel);
    bar.position.set(0, sy * (L.cabH * 0.25), L.wallPlateD + 0.024 * S);
    animGroup.add(bar);
  }
  crossbarGeo.dispose();

  const rearPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.cabW * 0.42, L.cabH * 0.58, 0.022 * S, 0.006 * S, 1, 2.6));
  const rearPlate = markNamedPart(makeMesh('rear_service_plate', rearPlateGeo, matCabinet));
  rearPlate.position.set(0, 0, L.cabBackZ - 0.006 * S);
  animGroup.add(rearPlate);
  rearPlateGeo.dispose();

  const finGeo = makeRoundedBox(L.cabW * 0.34, 0.016 * S, 0.018 * S, 0.004 * S, 1, 2.4);
  for (const [fi, fy] of [[1, -0.10], [2, 0.0], [3, 0.10]]) {
    const fin = makeMesh(`rear_fin_${fi}`, finGeo, matSteel);
    fin.position.set(0, fy * S, L.cabBackZ - 0.018 * S);
    animGroup.add(fin);
  }
  finGeo.dispose();

  const bHalfW = innerW * 0.455;
  const bHalfH = innerH * 0.42;
  const bCham = 0.055 * S;
  const borderPts = [
    [-bHalfW + bCham, bHalfH, L.neonZ],
    [bHalfW - bCham, bHalfH, L.neonZ],
    [bHalfW, bHalfH - bCham, L.neonZ],
    [bHalfW, -bHalfH + bCham, L.neonZ],
    [bHalfW - bCham, -bHalfH, L.neonZ],
    [-bHalfW + bCham, -bHalfH, L.neonZ],
    [-bHalfW, -bHalfH + bCham, L.neonZ],
    [-bHalfW, bHalfH - bCham, L.neonZ]
  ];
  const borderTubeGeo = makeTaperedTube(borderPts, L.rTube, 44, 8, { closed: true, profile: 'round' });
  const borderTube = markNamedPart(makeMesh('neon_border_tube', borderTubeGeo, matNeonPrimary, false));
  animGroup.add(borderTube);
  borderTubeGeo.dispose();

  const embW = innerW * 0.34;
  const embPts = [
    [-embW, 0.105 * S, L.neonZ + 0.006 * S],
    [-embW * 0.42, 0.165 * S, L.neonZ + 0.006 * S],
    [-embW * 0.10, 0.085 * S, L.neonZ + 0.006 * S],
    [embW * 0.22, 0.175 * S, L.neonZ + 0.006 * S],
    [embW * 0.62, 0.115 * S, L.neonZ + 0.006 * S],
    [embW, 0.155 * S, L.neonZ + 0.006 * S]
  ];
  const embGeo = makeTaperedTube(embPts, L.rSubTube, 28, 8, { profile: 'round', capEnds: true });
  const embMesh = markNamedPart(makeMesh('neon_emblem_main', embGeo, matNeonSecondary, false));
  animGroup.add(embMesh);
  embGeo.dispose();

  const underW = innerW * 0.36;
  const underPts = [
    [-underW, -0.145 * S, L.neonZ + 0.004 * S],
    [-underW * 0.35, -0.165 * S, L.neonZ + 0.004 * S],
    [underW * 0.35, -0.165 * S, L.neonZ + 0.004 * S],
    [underW, -0.145 * S, L.neonZ + 0.004 * S]
  ];
  const underGeo = makeTaperedTube(underPts, L.rSubTube, 20, 8, { profile: 'round', capEnds: true });
  const underMesh = markNamedPart(makeMesh('neon_underline_tube', underGeo, matNeonPrimary, false));
  animGroup.add(underMesh);
  underGeo.dispose();

  for (const [tTag, sx] of [['l', 1], ['r', -1]]) {
    const tickPts = [
      [sx * (innerW * 0.37), 0.055 * S, L.neonZ + 0.004 * S],
      [sx * (innerW * 0.41), 0.0, L.neonZ + 0.004 * S],
      [sx * (innerW * 0.37), -0.055 * S, L.neonZ + 0.004 * S]
    ];
    const tickGeo = makeTaperedTube(tickPts, L.rSubTube * 0.92, 12, 7, { profile: 'round', capEnds: true });
    const tickMesh = makeMesh(`neon_tick_${tTag}`, tickGeo, matNeonSecondary, false);
    animGroup.add(tickMesh);
    tickGeo.dispose();
  }

  const standoffAnchors = [
    [-bHalfW * 0.65, bHalfH, L.neonZ],
    [bHalfW * 0.65, bHalfH, L.neonZ],
    [-bHalfW * 0.65, -bHalfH, L.neonZ],
    [bHalfW * 0.65, -bHalfH, L.neonZ],
    [-bHalfW, 0, L.neonZ],
    [bHalfW, 0, L.neonZ],
    [-embW * 0.42, 0.165 * S, L.neonZ + 0.006 * S],
    [embW * 0.22, 0.175 * S, L.neonZ + 0.006 * S],
    [-underW * 0.55, -0.158 * S, L.neonZ + 0.004 * S],
    [underW * 0.55, -0.158 * S, L.neonZ + 0.004 * S]
  ];
  for (const [idx, pt] of standoffAnchors.entries()) {
    makeStrutBetween(
      `neon_standoff_${idx + 1}`,
      [pt[0], pt[1], L.recessBackZ - 0.006 * S],
      [pt[0], pt[1], pt[2] - 0.004 * S],
      [L.rStandoff, L.rStandoff * 0.78],
      matCeramic,
      { embed: 0.008 * S, radialSeg: 7, parent: animGroup }
    );
  }

  if (L.hasRainHood) {
    const hoodW = L.cabW + 0.09 * S;
    const hoodGeo = bakeConvexEdgeHighlight(makeRoundedBox(hoodW, L.hoodThick, L.hoodDepth, 0.008 * S, 2, smoothVal));
    const hoodMesh = markNamedPart(makeMesh('rain_hood_canopy', hoodGeo, matSteel));
    hoodMesh.position.set(0, L.cabH * 0.5 + 0.042 * S, L.cabZ + 0.075 * S);
    hoodMesh.rotation.x = 0.16;
    animGroup.add(hoodMesh);
    hoodGeo.dispose();

    const lipGeo = bakeConvexEdgeHighlight(makeRoundedBox(hoodW + 0.012 * S, 0.032 * S, 0.018 * S, 0.005 * S, 1, 2.6));
    const lipMesh = makeMesh('rain_hood_lip', lipGeo, matBrass);
    lipMesh.position.set(0, L.cabH * 0.5 + 0.018 * S, L.cabZ + 0.075 * S + L.hoodDepth * 0.48);
    animGroup.add(lipMesh);
    lipGeo.dispose();

    const gussetGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
      [[0, 0], [0.16 * S, 0], [0, -0.11 * S]],
      0.018 * S, 0.004 * S, { axis: 'x', cornerRadius: 0.006 * S, bevelSegments: 1 }
    ));
    for (const [gTag, sx] of [['l', 1], ['r', -1]]) {
      const gus = makeMesh(`rain_hood_gusset_${gTag}`, gussetGeo, matSteel);
      gus.position.set(sx * (L.cabW * 0.5 - 0.04 * S), L.cabH * 0.5 + 0.025 * S, L.cabFrontZ - 0.02 * S);
      animGroup.add(gus);
    }
    gussetGeo.dispose();

    const ribGeo = makeRoundedBox(0.026 * S, 0.016 * S, L.hoodDepth * 0.86, 0.004 * S, 1, 2.4);
    for (const [ri, rx] of [[1, -L.cabW * 0.28], [2, 0], [3, L.cabW * 0.28]]) {
      const rib = makeMesh(`hood_rib_${ri}`, ribGeo, matCabinet);
      rib.position.set(rx, L.cabH * 0.5 + 0.056 * S, L.cabZ + 0.075 * S);
      rib.rotation.x = 0.16;
      animGroup.add(rib);
    }
    ribGeo.dispose();

    const downlightGeo = makeRoundedBox(L.cabW * 0.62, 0.012 * S, 0.018 * S, 0.004 * S, 1, 2.4);
    const downlight = makeMesh('hood_downlight', downlightGeo, matNeonPrimary, false);
    downlight.position.set(0, L.cabH * 0.5 + 0.024 * S, L.cabFrontZ + 0.036 * S);
    animGroup.add(downlight);
    downlightGeo.dispose();
  }

  if (L.hasTransformerBox) {
    const xfmrGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.xfmrW, L.xfmrH, L.xfmrD, 0.014 * S, 2, smoothVal));
    const xfmrMesh = markNamedPart(makeMesh('transformer_box', xfmrGeo, matCabinet));
    xfmrMesh.position.set(L.xfmrX, L.xfmrY, L.xfmrZ);
    animGroup.add(xfmrMesh);
    xfmrGeo.dispose();

    const coverGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.xfmrW * 0.86, L.xfmrH * 0.84, 0.016 * S, 0.006 * S, 1, 2.6));
    const coverMesh = makeMesh('transformer_cover', coverGeo, matSteel);
    coverMesh.position.set(L.xfmrX, L.xfmrY, L.xfmrZ + L.xfmrD * 0.5 + 0.006 * S);
    animGroup.add(coverMesh);
    coverGeo.dispose();

    const matWarnDecal = makeCanvasDecal('mat_xfmr_warn_decal', (ctx2d, w, h) => {
      ctx2d.fillStyle = '#F2B83B';
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.strokeStyle = '#1E232A';
      ctx2d.lineWidth = 8;
      ctx2d.strokeRect(8, 8, w - 16, h - 16);
      ctx2d.fillStyle = '#1E232A';
      ctx2d.beginPath();
      ctx2d.moveTo(w * 0.54, h * 0.18);
      ctx2d.lineTo(w * 0.34, h * 0.54);
      ctx2d.lineTo(w * 0.50, h * 0.54);
      ctx2d.lineTo(w * 0.44, h * 0.82);
      ctx2d.lineTo(w * 0.66, h * 0.46);
      ctx2d.lineTo(w * 0.50, h * 0.46);
      ctx2d.closePath();
      ctx2d.fill();
      ctx2d.font = 'bold 18px sans-serif';
      ctx2d.textAlign = 'center';
      ctx2d.fillText('HV 12KV', w * 0.5, h * 0.93, w - 24);
    }, { width: 128, height: 128, roughness: 0.42, metalness: 0.05 });
    mountSurfaceDecal('transformer_warn_decal', coverMesh, matWarnDecal, [L.xfmrW * 0.62, L.xfmrW * 0.62], {
      face: '+z',
      offsetUV: [0, 0.02 * S],
      surfaceOffset: 0.0045 * S,
      parent: animGroup
    });

    const ledMesh = makeMesh('status_led', new THREE.SphereGeometry(L.rLed, 10, 8), matStatusLed, false);
    ledMesh.position.set(L.xfmrX + L.xfmrW * 0.24, L.xfmrY - L.xfmrH * 0.28, L.xfmrZ + L.xfmrD * 0.5 + 0.016 * S);
    animGroup.add(ledMesh);

    const leverArm = makeStrutBetween(
      'power_lever_arm',
      [L.xfmrX - L.xfmrW * 0.46, L.xfmrY + 0.015 * S, L.xfmrZ],
      [L.xfmrX - L.xfmrW * 0.5 - 0.052 * S, L.xfmrY + 0.068 * S, L.xfmrZ + 0.012 * S],
      [0.009 * S, 0.008 * S],
      matSteel,
      { embed: 0.012 * S, radialSeg: 8, parent: animGroup }
    );
    leverArm.castShadow = true;

    const gripGeo = makeRoundedBox(0.024 * S, 0.048 * S, 0.024 * S, 0.008 * S, 1, 2.6);
    const gripMesh = makeMesh('power_lever_grip', gripGeo, matLeverGrip);
    gripMesh.position.set(L.xfmrX - L.xfmrW * 0.5 - 0.056 * S, L.xfmrY + 0.072 * S, L.xfmrZ + 0.012 * S);
    animGroup.add(gripMesh);
    gripGeo.dispose();

    const xfmrWallPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.xfmrW + 0.04 * S, L.xfmrH + 0.04 * S, L.wallPlateD, 0.006 * S, 1, 2.6));
    const xfmrWallPlate = makeMesh('transformer_wall_plate', xfmrWallPlateGeo, matSteel);
    xfmrWallPlate.position.set(L.xfmrX, L.xfmrY, L.wallPlateD * 0.5);
    animGroup.add(xfmrWallPlate);
    xfmrWallPlateGeo.dispose();

    for (const [mTag, sy] of [['top', 1], ['bot', -1]]) {
      makeStrutBetween(
        `xfmr_mount_${mTag}`,
        [L.xfmrX, L.xfmrY + sy * (L.xfmrH * 0.30), L.wallPlateD * 0.6],
        [L.xfmrX, L.xfmrY + sy * (L.xfmrH * 0.30), L.xfmrZ - L.xfmrD * 0.4],
        [0.016 * S, 0.014 * S],
        matSteel,
        { embed: 0.012 * S, radialSeg: 8, parent: animGroup }
      );
    }

    const conduitTopPts = [
      [L.xfmrX, L.xfmrY + L.xfmrH * 0.46, L.xfmrZ],
      [L.xfmrX, L.xfmrY + L.xfmrH * 0.72, L.xfmrZ],
      [-L.cabW * 0.5 - 0.04 * S, L.xfmrY + L.xfmrH * 0.72, L.cabZ],
      [-L.cabW * 0.5 + 0.012 * S, L.xfmrY + L.xfmrH * 0.72, L.cabZ]
    ];
    const conduitTopGeo = makeTaperedTube(conduitTopPts, L.rConduit, 20, 8, { profile: 'round', capEnds: true });
    const conduitTop = markNamedPart(makeMesh('conduit_pipe_top', conduitTopGeo, matSteel));
    animGroup.add(conduitTop);
    conduitTopGeo.dispose();

    const conduitBotPts = [
      [L.xfmrX + L.xfmrW * 0.44, L.xfmrY - L.xfmrH * 0.14, L.xfmrZ],
      [-L.cabW * 0.5 - 0.04 * S, L.xfmrY - L.xfmrH * 0.14, L.cabZ],
      [-L.cabW * 0.5 + 0.012 * S, L.xfmrY - L.xfmrH * 0.14, L.cabZ]
    ];
    const conduitBotGeo = makeTaperedTube(conduitBotPts, L.rConduit * 0.88, 14, 8, { profile: 'round', capEnds: true });
    const conduitBot = markNamedPart(makeMesh('conduit_pipe_bot', conduitBotGeo, matBrass));
    animGroup.add(conduitBot);
    conduitBotGeo.dispose();

    const glandGeo = new THREE.CylinderGeometry(L.rConduit * 1.45, L.rConduit * 1.45, 0.024 * S, 8);
    glandGeo.rotateZ(Math.PI * 0.5);
    for (const [gi, gy] of [[1, L.xfmrY + L.xfmrH * 0.72], [2, L.xfmrY - L.xfmrH * 0.14]]) {
      const gland = makeMesh(`conduit_gland_${gi}`, glandGeo, matBrass);
      gland.position.set(-L.cabW * 0.5 - 0.008 * S, gy, L.cabZ);
      animGroup.add(gland);
    }
    glandGeo.dispose();
  }

  rivetGeo.dispose();

  addSocket('wall_mount', animGroup, [0, 0, 0], [0, Math.PI, 0], {
    provides: 'prop_small',
    accepts: ['pipe_port']
  });
  addSocket('top_stack', animGroup, [0, L.topSocketY, L.cabZ], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });
  addSocket('vfx_front', animGroup, [0, 0, L.neonZ + 0.04 * S], [0, 0, 0], {
    accepts: ['vfx_status', 'vfx_impact']
  });

  addAutoCollider(animGroup, {
    name: 'col_neon_sign_body',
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