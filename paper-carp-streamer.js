// Asset: paper_carp_streamer | Pack: holiday | OpenPoly3D V1.0 Recipe
// Traditional Koinobori festival pole with layered paper carp streamers, golden yaguruma pinwheel, and glowing chochin lantern.
// Hybrid vinyl-chibi silhouette with zeroed wind-sway pivots, sculpted paper fins, and hot-reloadable day/night emissives.

export const meta = {
  id: 'paper_carp_streamer',
  name: 'Paper Carp Streamer',
  pack: 'holiday',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.95,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'wind_reactive', 'festival_decoration', 'customizable_colorway', 'night_light'],
  sceneTags: ['holiday', 'festival', 'koinobori', 'carp', 'streamer', 'paper', 'lantern', 'prop'],
  region: ['east_asia', 'japan'],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Top pole finial anchor above the golden yaguruma pinwheel for banners or status VFX',
    slot_1: 'Side pole bracket hook for hanging lanterns, talismans, or small festival props'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'traditional_festival',
      options: ['traditional_festival', 'sakura_spring', 'indigo_gold']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    poleHeight: {
      type: 'number',
      group: 'proportion',
      default: 2.8,
      min: 2.2,
      max: 3.6,
      step: 0.2
    },
    carpCount: {
      type: 'integer',
      group: 'structure',
      default: 3,
      min: 1,
      max: 3,
      step: 1
    },
    hasLantern: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    windStrength: {
      type: 'number',
      group: 'state',
      default: 0.7,
      min: 0.0,
      max: 1.0,
      step: 0.1
    },
    nightMode: {
      type: 'boolean',
      group: 'state',
      default: false
    }
  },
  presets: {
    default_hero: {
      label: 'Traditional Festival Trio',
      values: { colorway: 'traditional_festival', accentColor: '', poleHeight: 2.8, carpCount: 3, hasLantern: true, windStrength: 0.7, nightMode: false }
    },
    compact_min: {
      label: 'Compact Solo Carp',
      values: { colorway: 'sakura_spring', accentColor: '', poleHeight: 2.2, carpCount: 1, hasLantern: false, windStrength: 0.4, nightMode: false }
    },
    grand_max: {
      label: 'Grand Indigo Banner Pole',
      values: { colorway: 'indigo_gold', accentColor: '', poleHeight: 3.6, carpCount: 3, hasLantern: true, windStrength: 1.0, nightMode: false }
    },
    night_or_state: {
      label: 'Evening Lantern Festival',
      values: { colorway: 'traditional_festival', accentColor: '#FF9E2C', poleHeight: 3.0, carpCount: 3, hasLantern: true, windStrength: 0.8, nightMode: true }
    },
    alt_silhouette: {
      label: 'Calm Spring Pair',
      values: { colorway: 'sakura_spring', accentColor: '#FF3B6B', poleHeight: 2.6, carpCount: 2, hasLantern: false, windStrength: 0.2, nightMode: false }
    }
  },
  relatedAssets: [
    'festival_paper_lantern',
    'wooden_wishing_ema_stand',
    'bamboo_wind_chime',
    'festival_drum_stand'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, clampInt, pick, resolveHex, strictLayout, lodSeg,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeLatheProfile, makeLoftSurface, makeTaperedTube, makeBeveledExtrude,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['traditional_festival', 'sakura_spring', 'indigo_gold'], 'traditional_festival');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const poleHeight = clamp(options.poleHeight, 2.2, 3.6, 2.8);
  const carpCount = clampInt(options.carpCount, 1, 3, 3);
  const hasLantern = options.hasLantern !== undefined ? Boolean(options.hasLantern) : true;
  const windStrength = clamp(options.windStrength, 0.0, 1.0, 0.7);
  const nightMode = Boolean(options.nightMode);

  setAppliedOptions({
    colorway, accentColor, poleHeight, carpCount, hasLantern, windStrength, nightMode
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
    traditional_festival: {
      pole: '#A67C46',
      stone: '#737A84',
      lacquer: '#342628',
      brass: '#D9A744',
      paper: '#FFF5E4',
      carp1: '#283447',
      carp2: '#D13B42',
      carp3: '#2E76C8',
      glow: '#FF9E2C'
    },
    sakura_spring: {
      pole: '#B38854',
      stone: '#838790',
      lacquer: '#4A2B36',
      brass: '#E2B456',
      paper: '#FFF7F0',
      carp1: '#C94468',
      carp2: '#F28AA4',
      carp3: '#4DA382',
      glow: '#FF6B9D'
    },
    indigo_gold: {
      pole: '#7E5A38',
      stone: '#5E6570',
      lacquer: '#1F2633',
      brass: '#E8BC4A',
      paper: '#F7EFE0',
      carp1: '#1E3A68',
      carp2: '#2D6C8A',
      carp3: '#C87D32',
      glow: '#FFBA42'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.traditional_festival;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = clamp(poleHeight / 2.8, 0.85, 1.22, 1.0);
  const plinthH = 0.14 * S;
  const rBase = 0.27 * S;
  const rPoleBase = 0.044 * S;
  const rPoleTop = 0.026 * S;
  const rOrb = 0.072 * S;
  const rWheel = 0.155 * S;
  const wheelY = poleHeight - 0.09 * S;
  const wheelZ = 0.068 * S;
  const lanternArmY = poleHeight * 0.44;
  const lanternArmX = -0.34 * S;
  const windTiltRad = -(1.0 - windStrength) * 0.42;

  const L = strictLayout({
    S,
    poleHeight,
    carpCount,
    hasLantern,
    plinthH,
    rBase,
    rPoleBase,
    rPoleTop,
    rOrb,
    rWheel,
    wheelY,
    wheelZ,
    lanternArmY,
    lanternArmX,
    windTiltRad
  });

  const matPole = makeMat('mat_pole_bamboo', 'wood_natural', {
    color: pal.pole, roughness: 0.66, metalness: 0.02, microTexture: true, microKind: 'wood'
  });
  const matStone = makeMat('mat_base_stone', 'stone_mineral', {
    color: pal.stone, roughness: 0.88, metalness: 0.02, microTexture: true, microKind: 'stone'
  });
  const matLacquer = makeMat('mat_lacquer_dark', 'secondary_trim', {
    color: pal.lacquer, roughness: 0.36, metalness: 0.08
  });
  const matBrass = makeMat('mat_brass_gold', 'metal_hardware', {
    color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matPaper = makeMat('mat_paper_cream', 'primary_surface', {
    color: pal.paper, roughness: 0.82, metalness: 0.0, microTexture: true, microKind: 'cloth_fold'
  });
  const matCarp1 = makeMat('mat_carp_1', 'cloth_accent', {
    color: pal.carp1, roughness: 0.76, metalness: 0.0, microTexture: true, microKind: 'cloth_fold'
  });
  const matCarp2 = makeMat('mat_carp_2', 'cloth_accent', {
    color: pal.carp2, roughness: 0.76, metalness: 0.0, microTexture: true, microKind: 'cloth_fold'
  });
  const matCarp3 = makeMat('mat_carp_3', 'cloth_accent', {
    color: pal.carp3, roughness: 0.76, metalness: 0.0, microTexture: true, microKind: 'cloth_fold'
  });
  const matEyeDark = makeMat('mat_eye_gloss', 'glass_clear', {
    color: '#171C24', roughness: 0.10, metalness: 0.12
  });
  const matGlow = makeMat('mat_lantern_glow', 'emissive_core', {
    color: '#FFF2D6',
    roughness: 0.42,
    metalness: 0.0,
    emissive: glowHex,
    emissiveIntensity: nightMode ? 1.45 : 0.18,
    dayEmissive: glowHex,
    dayEmissiveIntensity: 0.18,
    nightEmissive: glowHex,
    nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.traditional_festival;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_pole_bamboo) matByName.mat_pole_bamboo.color.set(p.pole);
    if (matByName.mat_base_stone) matByName.mat_base_stone.color.set(p.stone);
    if (matByName.mat_lacquer_dark) matByName.mat_lacquer_dark.color.set(p.lacquer);
    if (matByName.mat_brass_gold) matByName.mat_brass_gold.color.set(p.brass);
    if (matByName.mat_paper_cream) matByName.mat_paper_cream.color.set(p.paper);
    if (matByName.mat_carp_1) matByName.mat_carp_1.color.set(p.carp1);
    if (matByName.mat_carp_2) matByName.mat_carp_2.color.set(p.carp2);
    if (matByName.mat_carp_3) matByName.mat_carp_3.color.set(p.carp3);
    if (matByName.mat_lantern_glow) {
      setDayEmissive(matByName.mat_lantern_glow, gHex, 0.18);
      setNightEmissive(matByName.mat_lantern_glow, gHex, 1.45);
    }
  });

  // 1. Stepped Festival Plinth & Pole Socket
  const plinthGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [L.rBase, 0],
    [L.rBase * 0.96, L.plinthH * 0.55],
    [L.rBase * 0.78, L.plinthH * 0.62],
    [L.rBase * 0.72, L.plinthH],
    [0, L.plinthH]
  ], 8));
  const plinthMesh = markNamedPart(makeMesh('pole_stone_plinth', plinthGeo, matStone));
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  const collarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, L.plinthH - 0.01 * S],
    [L.rBase * 0.44, L.plinthH - 0.01 * S],
    [L.rBase * 0.40, L.plinthH + 0.09 * S],
    [L.rPoleBase * 1.42, L.plinthH + 0.13 * S],
    [L.rPoleBase * 1.32, L.plinthH + 0.22 * S],
    [0, L.plinthH + 0.22 * S]
  ], 12));
  const collarMesh = markNamedPart(makeMesh('pole_lacquer_collar', collarGeo, matLacquer));
  animGroup.add(collarMesh);
  collarGeo.dispose();

  const footGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.085 * S, 0.055 * S, 0.085 * S, 0.012 * S, 1, roleProfile.smoothness));
  const clampGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.042 * S, 0.085 * S, 0.026 * S, 0.006 * S, 1, 2.4));
  for (let i = 0; i < 4; i++) {
    const ang = (i * Math.PI * 0.5) + Math.PI * 0.25;
    const fx = Math.cos(ang) * (L.rBase * 0.84);
    const fz = Math.sin(ang) * (L.rBase * 0.84);
    const foot = makeMesh(`plinth_foot_${i + 1}`, footGeo, matLacquer);
    foot.position.set(fx, 0.028 * S, fz);
    foot.rotation.y = -ang;
    animGroup.add(foot);

    const clampBand = makeMesh(`plinth_bracket_${i + 1}`, clampGeo, matBrass);
    clampBand.position.set(Math.cos(ang) * (L.rBase * 0.36), L.plinthH + 0.06 * S, Math.sin(ang) * (L.rBase * 0.36));
    clampBand.rotation.y = -ang + Math.PI * 0.5;
    animGroup.add(clampBand);
  }
  footGeo.dispose();
  clampGeo.dispose();

  // 2. Segmented Bamboo Festival Pole
  const polePts = [[0, L.plinthH * 0.5]];
  const nodeCount = 5;
  for (let i = 0; i <= nodeCount; i++) {
    const t = i / nodeCount;
    const y = L.plinthH + t * (L.poleHeight - L.plinthH);
    const r = L.rPoleBase + (L.rPoleTop - L.rPoleBase) * t;
    if (i > 0 && i < nodeCount) {
      polePts.push([r, y - 0.016 * S]);
      polePts.push([r * 1.18, y]);
      polePts.push([r, y + 0.016 * S]);
    } else {
      polePts.push([r, y]);
    }
  }
  polePts.push([0, L.poleHeight]);
  const poleGeo = makeLatheProfile(polePts, lodSeg(14, 10));
  const poleMesh = markNamedPart(makeMesh('bamboo_pole', poleGeo, matPole));
  animGroup.add(poleMesh);
  poleGeo.dispose();

  // 3. Top Finial Orb (Kaiten-kyu) & Spinning Yaguruma Pinwheel
  const orbCapGeo = makeLatheProfile([
    [0, L.poleHeight - 0.03 * S],
    [L.rPoleTop * 1.45, L.poleHeight - 0.03 * S],
    [L.rPoleTop * 1.65, L.poleHeight + 0.025 * S],
    [L.rPoleTop * 0.95, L.poleHeight + 0.055 * S],
    [0, L.poleHeight + 0.055 * S]
  ], 12);
  const orbCap = makeMesh('finial_base_cap', orbCapGeo, matBrass);
  animGroup.add(orbCap);
  orbCapGeo.dispose();

  const orbCore = markNamedPart(makeMesh('finial_glow_core', new THREE.SphereGeometry(L.rOrb * 0.68, 12, 10), matGlow, false));
  orbCore.position.set(0, L.poleHeight + 0.055 * S + L.rOrb, 0);
  animGroup.add(orbCore);

  const orbBandGeo = new THREE.TorusGeometry(L.rOrb, 0.011 * S, 8, 18);
  for (let rIdx = 0; rIdx < 3; rIdx++) {
    const band = makeMesh(`finial_cage_ring_${rIdx + 1}`, orbBandGeo, matBrass);
    band.position.set(0, L.poleHeight + 0.055 * S + L.rOrb, 0);
    if (rIdx === 0) band.rotation.x = Math.PI * 0.5;
    else band.rotation.y = (rIdx - 1) * Math.PI * 0.5;
    animGroup.add(band);
  }
  orbBandGeo.dispose();

  const finialTipGeo = makeLatheProfile([
    [0, 0],
    [0.022 * S, 0],
    [0.008 * S, 0.065 * S],
    [0, 0.095 * S]
  ], 10);
  const finialTip = makeMesh('finial_spire', finialTipGeo, matBrass);
  finialTip.position.set(0, L.poleHeight + 0.055 * S + L.rOrb * 1.92, 0);
  animGroup.add(finialTip);
  finialTipGeo.dispose();

  const axleStrut = makeStrutBetween(
    'pinwheel_axle_bridge',
    [0, L.wheelY, -0.025 * S],
    [0, L.wheelY, L.wheelZ],
    0.012 * S,
    matBrass,
    { embedA: 0.012 * S, embedB: 0.012 * S, radialSeg: 8, parent: animGroup }
  );
  markNamedPart(axleStrut);

  const pinwheelPivot = markNamedPart(mountPivotAtLocal('pinwheel_pivot', animGroup, [0, L.wheelY, L.wheelZ], {
    role: 'yaguruma_spinner',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['z'],
    limitsDeg: { z: [-360, 360] },
    idleMotion: { spinRpm: 24, spinAxis: 'z' }
  }));

  const wheelHub = makeMesh('pinwheel_hub', new THREE.SphereGeometry(0.028 * S, 10, 8), matBrass);
  pinwheelPivot.add(wheelHub);

  const wheelRim = makeMesh('pinwheel_outer_rim', new THREE.TorusGeometry(L.rWheel * 0.72, 0.009 * S, 8, 20), matBrass);
  pinwheelPivot.add(wheelRim);

  const vaneGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.010 * S, 0.015 * S], [0.010 * S, 0.015 * S], [0.024 * S, L.rWheel * 0.84], [0, L.rWheel], [-0.024 * S, L.rWheel * 0.84]],
    0.010 * S,
    0.003 * S,
    { axis: 'z', cornerRadius: 0.003 * S, bevelSegments: 1 }
  ));
  for (let v = 0; v < 8; v++) {
    const vane = makeMesh(`pinwheel_vane_${v + 1}`, vaneGeo, matBrass);
    vane.rotation.z = (v * Math.PI * 2) / 8;
    pinwheelPivot.add(vane);
  }
  vaneGeo.dispose();

  // 4. Layered Paper Carp Streamers (Koinobori)
  const carpSpecs = [
    { idx: 1, yOff: 0.34, len: 1.16, ry: 0.148, rx: 0.102, mat: matCarp1, color: pal.carp1, accent: pal.brass, waveSign: 1 },
    { idx: 2, yOff: 0.74, len: 0.94, ry: 0.124, rx: 0.086, mat: matCarp2, color: pal.carp2, accent: pal.paper, waveSign: -1 },
    { idx: 3, yOff: 1.08, len: 0.74, ry: 0.102, rx: 0.072, mat: matCarp3, color: pal.carp3, accent: pal.paper, waveSign: 1 }
  ];

  const makeScaleDecalMat = (idx, bodyHex, accentHex) => makeCanvasDecal(`mat_carp_scales_${idx}`, (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    const cols = 6;
    const rows = 4;
    const cw = w / cols;
    const ch = h / rows;
    ctx2d.lineWidth = 5;
    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        const cx = (c + (r % 2 === 0 ? 0.5 : 0.0)) * cw;
        const cy = (r + 0.5) * ch;
        const rad = cw * 0.48;
        ctx2d.fillStyle = (r + c) % 2 === 0 ? bodyHex : accentHex;
        ctx2d.globalAlpha = (r + c) % 2 === 0 ? 0.22 : 0.72;
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, rad, -Math.PI * 0.5, Math.PI * 0.5, false);
        ctx2d.closePath();
        ctx2d.fill();
        ctx2d.globalAlpha = 0.92;
        ctx2d.strokeStyle = '#FFF5E4';
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, rad, -Math.PI * 0.48, Math.PI * 0.48, false);
        ctx2d.stroke();
      }
    }
  }, { width: 256, height: 128, roughness: 0.74, metalness: 0.0 });

  for (let i = 0; i < L.carpCount; i++) {
    const spec = carpSpecs[i];
    const cY = L.poleHeight - spec.yOff * S;
    const cLen = spec.len * S;
    const cRy = spec.ry * S;
    const cRx = spec.rx * S;
    const rMouth = cRy * 0.64;
    const mouthX = 0.13 * S;
    const poleFrac = clamp((cY - L.plinthH) / (L.poleHeight - L.plinthH), 0, 1, 0.5);
    const rPoleHere = L.rPoleBase + (L.rPoleTop - L.rPoleBase) * poleFrac;

    const poleRing = makeMesh(`carp_${spec.idx}_pole_ring`, new THREE.TorusGeometry(rPoleHere + 0.012 * S, 0.009 * S, 8, 14), matBrass);
    poleRing.rotation.x = Math.PI * 0.5;
    poleRing.position.set(0, cY, 0);
    animGroup.add(poleRing);

    const carpPivot = markNamedPart(mountPivotAtLocal(`carp_${spec.idx}_pivot`, animGroup, [rPoleHere + 0.016 * S, cY, 0], {
      role: 'carp_streamer',
      kind: 'rigid_pivot',
      order: 'YXZ',
      axes: ['y', 'z'],
      limitsDeg: { y: [-35, 35], z: [-28, 18] },
      idleMotion: { swayAmpDeg: 7 + i * 2, swayHz: 0.65 + i * 0.12 }
    }));

    const carpOffset = makeOffsetGroup(carpPivot, `carp_${spec.idx}_wind_offset`, {
      rot: [0, spec.waveSign * 0.06, L.windTiltRad - i * 0.03]
    });

    // Twin bridle strings linking pole ring to paper mouth hoop
    makeStrutBetween(`carp_${spec.idx}_bridle_top`, [0, 0.006 * S, 0], [mouthX, rMouth * 0.92, 0], 0.005 * S, matBrass, { embed: 0.008 * S, radialSeg: 6, parent: carpOffset });
    makeStrutBetween(`carp_${spec.idx}_bridle_bot`, [0, -0.006 * S, 0], [mouthX, -rMouth * 0.92, 0], 0.005 * S, matBrass, { embed: 0.008 * S, radialSeg: 6, parent: carpOffset });

    // Open circular mouth hoop + recessed throat core
    const mouthHoop = makeMesh(`carp_${spec.idx}_mouth_hoop`, new THREE.TorusGeometry(rMouth, 0.014 * S, 8, 16), matPaper);
    mouthHoop.rotation.y = Math.PI * 0.5;
    mouthHoop.position.set(mouthX, 0, 0);
    carpOffset.add(mouthHoop);

    const mouthRimGold = makeMesh(`carp_${spec.idx}_mouth_trim`, new THREE.TorusGeometry(rMouth * 1.03, 0.007 * S, 6, 16), matBrass);
    mouthRimGold.rotation.y = Math.PI * 0.5;
    mouthRimGold.position.set(mouthX - 0.006 * S, 0, 0);
    carpOffset.add(mouthRimGold);

    const throatGeo = makeLatheProfile([
      [0, 0],
      [rMouth * 0.82, 0],
      [rMouth * 0.56, 0.07 * S],
      [0, 0.07 * S]
    ], 12);
    const throatMesh = makeMesh(`carp_${spec.idx}_throat`, throatGeo, matLacquer);
    throatMesh.rotation.z = -Math.PI * 0.5;
    throatMesh.position.set(mouthX + 0.006 * S, 0, 0);
    carpOffset.add(throatMesh);
    throatGeo.dispose();

    // Flowing wind-billowed paper carp body (lofted along +X)
    const bodyPath = [];
    const bodyStations = [];
    const segCount = 6;
    const waveAmp = (0.045 + 0.025 * windStrength) * S * spec.waveSign;
    for (let s = 0; s <= segCount; s++) {
      const t = s / segCount;
      const px = mouthX + t * cLen;
      const py = Math.sin(t * Math.PI) * 0.024 * S - t * t * 0.032 * S;
      const pz = Math.sin(t * Math.PI * 1.65) * waveAmp * t;
      bodyPath.push([px, py, pz]);
      let sy = 1.0;
      let sx = 1.0;
      if (t < 0.22) {
        const k = t / 0.22;
        sy = (rMouth / cRy) + (1.05 - rMouth / cRy) * k;
        sx = (rMouth / cRx) + (1.02 - rMouth / cRx) * k;
      } else {
        const k = (t - 0.22) / 0.78;
        sy = 1.05 * (1.0 - 0.68 * Math.pow(k, 1.15));
        sx = 1.02 * (1.0 - 0.74 * Math.pow(k, 1.2));
      }
      bodyStations.push({ t, profile: 'circle', scaleX: cRy * sy, scaleY: cRx * sx });
    }
    const bodyGeo = makeLoftSurface(bodyPath, bodyStations, {
      tubularSeg: lodSeg(14, 10),
      radialSeg: lodSeg(12, 8),
      normalHint: [0, 1, 0],
      binormalHint: [0, 0, 1],
      smoothCapNormals: true
    });
    const bodyMesh = markNamedPart(makeMesh(`carp_${spec.idx}_body`, bodyGeo, spec.mat));
    carpOffset.add(bodyMesh);
    bodyGeo.dispose();

    // Cream paper head-gill collar band
    const gillX = mouthX + cLen * 0.22;
    const gillBandGeo = new THREE.TorusGeometry(cRy * 0.94, 0.014 * S, 8, 16);
    const gillBand = makeMesh(`carp_${spec.idx}_gill_collar`, gillBandGeo, matPaper);
    gillBand.rotation.y = Math.PI * 0.5;
    gillBand.scale.set(cRx / cRy, 1.0, 1.0);
    gillBand.position.set(gillX, 0.015 * S, Math.sin(0.22 * Math.PI * 1.65) * waveAmp * 0.22);
    carpOffset.add(gillBand);
    gillBandGeo.dispose();

    // Painted woodblock scale decals on both +Z and -Z flanks
    const scaleDecalMat = makeScaleDecalMat(spec.idx, spec.color, spec.accent);
    mountSurfaceDecal(`carp_${spec.idx}_scales_front`, bodyMesh, scaleDecalMat, [cLen * 0.52, cRy * 1.32], {
      face: '+z',
      offsetUV: [cLen * 0.08, 0],
      surfaceOffset: 0.005 * S,
      conformToSurface: 'auto',
      parent: carpOffset
    });
    mountSurfaceDecal(`carp_${spec.idx}_scales_back`, bodyMesh, scaleDecalMat, [cLen * 0.52, cRy * 1.32], {
      face: '-z',
      offsetUV: [-cLen * 0.08, 0],
      surfaceOffset: 0.005 * S,
      conformToSurface: 'auto',
      parent: carpOffset
    });

    // Stylized vinyl koi eyes & paper barbels on both sides
    const eyeX = mouthX + cLen * 0.11;
    const eyeY = cRy * 0.26;
    const eyeZ = cRx * 0.84;
    const rEye = cRy * 0.24;
    const scleraGeo = new THREE.SphereGeometry(rEye, 10, 8);
    const pupilGeo = new THREE.SphereGeometry(rEye * 0.62, 10, 8);
    const glintGeo = new THREE.SphereGeometry(rEye * 0.22, 6, 6);
    for (const sz of [-1, 1]) {
      const sideTag = sz > 0 ? 'f' : 'b';
      const sclera = makeMesh(`carp_${spec.idx}_eye_sclera_${sideTag}`, scleraGeo, matPaper);
      sclera.scale.set(1.0, 1.0, 0.42);
      sclera.position.set(eyeX, eyeY, sz * eyeZ);
      carpOffset.add(sclera);

      const pupil = makeMesh(`carp_${spec.idx}_eye_pupil_${sideTag}`, pupilGeo, matEyeDark);
      pupil.scale.set(1.0, 1.0, 0.48);
      pupil.position.set(eyeX - rEye * 0.10, eyeY + rEye * 0.04, sz * (eyeZ + rEye * 0.34));
      carpOffset.add(pupil);

      const glint = makeMesh(`carp_${spec.idx}_eye_glint_${sideTag}`, glintGeo, matPaper, false);
      glint.position.set(eyeX - rEye * 0.28, eyeY + rEye * 0.24, sz * (eyeZ + rEye * 0.54));
      carpOffset.add(glint);

      const barbelGeo = makeTaperedTube([
        [mouthX + 0.02 * S, -rMouth * 0.38, sz * rMouth * 0.72],
        [mouthX + 0.06 * S, -rMouth * 0.78, sz * (rMouth * 0.96)],
        [mouthX + 0.12 * S, -rMouth * 0.95, sz * (rMouth * 0.82)]
      ], [0.009 * S, 0.006 * S, 0.003 * S], 6, 6);
      const barbel = makeMesh(`carp_${spec.idx}_barbel_${sideTag}`, barbelGeo, matBrass);
      carpOffset.add(barbel);
      barbelGeo.dispose();
    }
    scleraGeo.dispose();
    pupilGeo.dispose();
    glintGeo.dispose();

    // Sculpted paper dorsal fin
    const dorsalGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
      [0, 0],
      [cLen * 0.34, -0.015 * S],
      [cLen * 0.28, cRy * 0.72],
      [cLen * 0.05, cRy * 0.58]
    ], 0.016 * S, 0.004 * S, { axis: 'z', cornerRadius: 0.012 * S, bevelSegments: 1 }));
    const dorsalFin = makeMesh(`carp_${spec.idx}_dorsal_fin`, dorsalGeo, matPaper);
    dorsalFin.position.set(mouthX + cLen * 0.28, cRy * 0.84, Math.sin(0.45 * Math.PI * 1.65) * waveAmp * 0.45);
    carpOffset.add(dorsalFin);
    dorsalGeo.dispose();

    // Sculpted paper pectoral fins (both sides)
    const pecGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
      [0, 0],
      [cLen * 0.20, -cRy * 0.14],
      [cLen * 0.16, -cRy * 0.62],
      [-0.01 * S, -cRy * 0.36]
    ], 0.012 * S, 0.003 * S, { axis: 'z', cornerRadius: 0.010 * S, bevelSegments: 1 }));
    for (const sz of [-1, 1]) {
      const pec = makeMesh(`carp_${spec.idx}_pec_fin_${sz > 0 ? 'f' : 'b'}`, pecGeo, matPaper);
      pec.position.set(mouthX + cLen * 0.26, -cRy * 0.35, sz * (cRx * 0.82));
      pec.rotation.x = sz * 0.48;
      carpOffset.add(pec);
    }
    pecGeo.dispose();

    // Forked swallowtail paper caudal fin
    const tailTip = bodyPath[bodyPath.length - 1];
    const tailLobeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
      [-0.02 * S, 0],
      [cLen * 0.28, cRy * 0.85],
      [cLen * 0.22, cRy * 0.12],
      [0, -0.01 * S]
    ], 0.014 * S, 0.004 * S, { axis: 'z', cornerRadius: 0.012 * S, bevelSegments: 1 }));
    const tailUpper = makeMesh(`carp_${spec.idx}_tail_upper`, tailLobeGeo, matPaper);
    tailUpper.position.set(tailTip[0] - 0.015 * S, tailTip[1] + 0.01 * S, tailTip[2]);
    tailUpper.rotation.y = 0.12 * spec.waveSign;
    carpOffset.add(tailUpper);

    const tailLower = makeMesh(`carp_${spec.idx}_tail_lower`, tailLobeGeo, matPaper);
    tailLower.position.set(tailTip[0] - 0.015 * S, tailTip[1] - 0.01 * S, tailTip[2]);
    tailLower.rotation.x = Math.PI;
    tailLower.rotation.y = -0.10 * spec.waveSign;
    carpOffset.add(tailLower);
    tailLobeGeo.dispose();
  }

  // 5. Asymmetric Hanging Chochin Paper Festival Lantern
  if (L.hasLantern) {
    const bracketArm = makeStrutBetween(
      'lantern_bracket_arm',
      [0, L.lanternArmY, 0],
      [L.lanternArmX, L.lanternArmY + 0.04 * S, 0],
      [0.016 * S, 0.012 * S],
      matLacquer,
      { embedA: 0.02 * S, embedB: 0.01 * S, radialSeg: 8, parent: animGroup }
    );
    markNamedPart(bracketArm);

    makeStrutBetween(
      'lantern_bracket_gusset',
      [0, L.lanternArmY - 0.16 * S, 0],
      [L.lanternArmX * 0.62, L.lanternArmY + 0.02 * S, 0],
      0.010 * S,
      matBrass,
      { embed: 0.014 * S, radialSeg: 6, parent: animGroup }
    );

    const lanternPivot = markNamedPart(mountPivotAtLocal('lantern_pivot', animGroup, [L.lanternArmX, L.lanternArmY + 0.03 * S, 0], {
      role: 'hanging_lantern',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['x', 'z'],
      limitsDeg: { x: [-16, 16], z: [-16, 16] },
      idleMotion: { swayAmpDeg: 5, swayHz: 0.55 }
    }));

    const lanternOffset = makeOffsetGroup(lanternPivot, 'lantern_wind_offset', {
      rot: [0, 0, windStrength * 0.16]
    });

    makeStrutBetween('lantern_hang_cord', [0, 0, 0], [0, -0.11 * S, 0], 0.006 * S, matBrass, { embed: 0.01 * S, radialSeg: 6, parent: lanternOffset });

    const rLantern = 0.125 * S;
    const lanternH = 0.28 * S;
    const lanternTopY = -0.11 * S;
    const lanternPts = [[0, lanternTopY]];
    const ribSegs = 8;
    for (let k = 0; k <= ribSegs; k++) {
      const u = k / ribSegs;
      const y = lanternTopY - u * lanternH;
      const env = Math.sin(u * Math.PI);
      const rib = 1.0 + Math.sin(u * Math.PI * 6) * 0.045;
      const rad = Math.max(0.042 * S, rLantern * (0.44 + 0.56 * Math.pow(env, 0.72)) * rib);
      lanternPts.push([rad, y]);
    }
    lanternPts.push([0, lanternTopY - lanternH]);

    const lanternGeo = makeLatheProfile(lanternPts, lodSeg(14, 10));
    const lanternBody = markNamedPart(makeMesh('festival_lantern_body', lanternGeo, matGlow, false));
    lanternOffset.add(lanternBody);
    lanternGeo.dispose();

    const capGeo = makeLatheProfile([
      [0, 0],
      [rLantern * 0.52, 0],
      [rLantern * 0.56, 0.024 * S],
      [0, 0.024 * S]
    ], 12);
    const topCap = makeMesh('lantern_top_cap', capGeo, matLacquer);
    topCap.position.set(0, lanternTopY - 0.012 * S, 0);
    lanternOffset.add(topCap);

    const botCap = makeMesh('lantern_bot_cap', capGeo, matLacquer);
    botCap.position.set(0, lanternTopY - lanternH - 0.012 * S, 0);
    lanternOffset.add(botCap);
    capGeo.dispose();

    const tasselGeo = makeTaperedTube([
      [0, lanternTopY - lanternH - 0.008 * S, 0],
      [0.012 * S * windStrength, lanternTopY - lanternH - 0.08 * S, 0],
      [0.028 * S * windStrength, lanternTopY - lanternH - 0.15 * S, 0]
    ], [0.008 * S, 0.016 * S, 0.020 * S], 6, 8);
    const tassel = makeMesh('lantern_tassel', tasselGeo, matCarp2);
    lanternOffset.add(tassel);
    tasselGeo.dispose();

    const matLanternEmblem = makeCanvasDecal('mat_lantern_emblem', (ctx2d, w, h) => {
      ctx2d.clearRect(0, 0, w, h);
      ctx2d.strokeStyle = '#C93B4B';
      ctx2d.lineWidth = 10;
      ctx2d.beginPath();
      ctx2d.arc(w * 0.5, h * 0.5, w * 0.40, 0, Math.PI * 2);
      ctx2d.stroke();
      ctx2d.fillStyle = '#342628';
      ctx2d.font = 'bold 58px sans-serif';
      ctx2d.textAlign = 'center';
      ctx2d.textBaseline = 'middle';
      ctx2d.fillText('祭', w * 0.5, h * 0.52, w * 0.62);
    }, { width: 128, height: 128, clipCircle: true, roughness: 0.52, metalness: 0.0 });
    mountSurfaceDecal('lantern_crest_front', lanternBody, matLanternEmblem, [rLantern * 1.15, rLantern * 1.15], {
      face: '+z',
      shape: 'circle',
      surfaceOffset: 0.0045 * S,
      conformToSurface: 'auto',
      parent: lanternOffset
    });
  }

  // 6. Standard Sockets & Analytical Colliders
  addSocket('top_stack', animGroup, [0, L.poleHeight + 0.055 * S + L.rOrb * 2.1, 0], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });
  addSocket('slot_1', animGroup, [L.lanternArmX, L.lanternArmY, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup', 'vfx_status']
  });

  addAutoCollider([plinthMesh, poleMesh], {
    name: 'col_carp_pole_main',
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
    alignMode: 'bottom-only',
    rigMetrics: {}
  });
}