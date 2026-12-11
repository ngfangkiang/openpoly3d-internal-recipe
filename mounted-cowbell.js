// Asset: mounted_cowbell | Pack: music_stage | OpenPoly3D V1.0 Recipe
// Stage-ready tripod-mounted percussion cowbell with articulated tilt clamp,
// hollow beveled mouth, hickory drumstick clip, and optional cha-cha bell.

export const meta = {
  id: 'mounted_cowbell',
  name: 'Mounted Cowbell',
  pack: 'music_stage',
  archetype: 'ergonomic_furniture',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.38,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'percussion_instrument', 'adjustable_tilt', 'customizable_colorway'],
  sceneTags: ['music', 'stage', 'percussion', 'cowbell', 'drumkit', 'stand', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Top striking surface of primary cowbell for impact VFX or clip-on damper',
    slot_1: 'Side percussion shaft clamp for extra chimes, tambourine, or mic clip',
    tabletop_center: 'Primary percussion play-zone anchor centered on the main bell mouth'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'stage_black',
      options: ['stage_black', 'brushed_brass', 'chrome_studio']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    standHeight: {
      type: 'number',
      group: 'proportion',
      default: 0.88,
      min: 0.72,
      max: 1.08,
      step: 0.04
    },
    hasSecondaryBell: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    tiltAmount: {
      type: 'number',
      group: 'state',
      default: 0.25,
      min: 0.0,
      max: 1.0,
      step: 0.15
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
      min: 0.85,
      max: 1.20,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Stage Dual Cowbell',
      values: { colorway: 'stage_black', accentColor: '', standHeight: 0.88, hasSecondaryBell: true, tiltAmount: 0.25, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Studio Single',
      values: { colorway: 'chrome_studio', accentColor: '', standHeight: 0.72, hasSecondaryBell: false, tiltAmount: 0.0, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Tall Brass Percussion Rig',
      values: { colorway: 'brushed_brass', accentColor: '', standHeight: 1.08, hasSecondaryBell: true, tiltAmount: 0.70, nightMode: false, scale: 1.15 }
    },
    night_or_state: {
      label: 'Night Concert Tempo Rig',
      values: { colorway: 'stage_black', accentColor: '#00E5FF', standHeight: 0.92, hasSecondaryBell: true, tiltAmount: 0.45, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Angled Brass Solo Bell',
      values: { colorway: 'brushed_brass', accentColor: '#FF9E2C', standHeight: 0.82, hasSecondaryBell: false, tiltAmount: 0.85, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'stage_snare_drum_stand',
    'studio_boom_mic_stand',
    'concert_cymbal_stand',
    'percussion_conga_pair'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup,
    makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeLatheProfile,
    makeLoftSurface, makeTaperedTube, makeStrutBetween, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal, registerStyleUpdater,
    markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['stage_black', 'brushed_brass', 'chrome_studio'], 'stage_black');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const standHeight = clamp(options.standHeight, 0.72, 1.08, 0.88);
  const hasSecondaryBell = options.hasSecondaryBell !== undefined ? Boolean(options.hasSecondaryBell) : true;
  const tiltAmount = clamp(options.tiltAmount, 0.0, 1.0, 0.25);
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.85, 1.20, 1.0);

  setAppliedOptions({
    colorway, accentColor, standHeight, hasSecondaryBell, tiltAmount, nightMode, scale: S
  });

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
    sceneTags: meta.sceneTags, colorway
  });

  const PALETTES = {
    stage_black:   { bell: '#2A3038', bellSec: '#3B424D', chrome: '#C6D1DC', clamp: '#363D48', rubber: '#22262C', wood: '#C89B65', accent: '#E04848', led: '#00E5FF' },
    brushed_brass: { bell: '#D4A24C', bellSec: '#B98734', chrome: '#B8C4D0', clamp: '#2E343E', rubber: '#25282E', wood: '#B9844E', accent: '#D4A24C', led: '#FF9E2C' },
    chrome_studio: { bell: '#B8C4D0', bellSec: '#9AA8B8', chrome: '#D4DDE6', clamp: '#424B58', rubber: '#272C34', wood: '#D2A874', accent: '#2F6FD6', led: '#00E5FF' }
  };
  const pal = PALETTES[colorway] || PALETTES.stage_black;
  const ledHex = resolveHex(accentColor, pal.led);
  const smooth = clamp(roleProfile.smoothness, 2.2, 2.6, 2.45);

  const topClampY = standHeight * S;
  const footH = 0.030 * S;
  const rSpread = 0.27 * S;
  const hubLowerY = 0.14 * S;
  const hubUpperY = 0.34 * S;
  const collarY = topClampY * 0.56;
  const rTubeLow = 0.017 * S;
  const rTubeUp = 0.012 * S;
  const rRod = 0.0065 * S;
  const bellLen = 0.22 * S;
  const bellW = 0.145 * S;
  const bellH = 0.072 * S;
  const bellCenterY = 0.088 * S;
  const bellZStart = 0.048 * S;
  const secLen = 0.155 * S;
  const secW = 0.105 * S;
  const secH = 0.056 * S;

  const L = strictLayout({
    S, topClampY, footH, rSpread, hubLowerY, hubUpperY, collarY,
    rTubeLow, rTubeUp, rRod, bellLen, bellW, bellH, bellCenterY, bellZStart,
    secLen, secW, secH, hasSecondaryBell, smooth
  });

  const matBell = makeMat('mat_cowbell_body', 'primary_surface', {
    color: pal.bell, roughness: 0.34, metalness: 0.52, hdrMetalness: 0.88,
    microKind: 'metal', weathering: roleProfile.weatheringPreset
  });
  const matBellSec = makeMat('mat_cowbell_sec', 'primary_surface', {
    color: pal.bellSec, roughness: 0.30, metalness: 0.54, hdrMetalness: 0.90,
    microKind: 'metal', weathering: roleProfile.weatheringPreset
  });
  const matChrome = makeMat('mat_stand_chrome', 'metal_hardware', {
    color: pal.chrome, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92
  });
  const matClamp = makeMat('mat_clamp_cast', 'metal_hardware', {
    color: pal.clamp, roughness: 0.40, metalness: 0.48, hdrMetalness: 0.82
  });
  const matRubber = makeMat('mat_rubber_grip', 'secondary_trim', {
    color: pal.rubber, roughness: 0.88, metalness: 0.02, microKind: 'rubber'
  });
  const matCavity = makeMat('mat_bell_cavity', 'secondary_trim', {
    color: '#14171D', roughness: 0.92, metalness: 0.02
  });
  const matWood = makeMat('mat_stick_hickory', 'wood_natural', {
    color: pal.wood, roughness: 0.72, metalness: 0.02
  });
  const matAccent = makeMat('mat_stage_accent', 'cloth_accent', {
    color: pal.accent, roughness: 0.52, metalness: 0.08
  });
  const matLed = makeMat('mat_tempo_led', 'emissive_core', {
    color: ledHex, roughness: 0.14, metalness: 0.10,
    emissive: ledHex, emissiveIntensity: nightMode ? 1.45 : 0.22,
    dayEmissive: ledHex, dayEmissiveIntensity: 0.22,
    nightEmissive: ledHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.stage_black;
    const gHex = rHex(applied.accentColor, p.led);
    if (matByName.mat_cowbell_body) matByName.mat_cowbell_body.color.set(p.bell);
    if (matByName.mat_cowbell_sec) matByName.mat_cowbell_sec.color.set(p.bellSec);
    if (matByName.mat_stand_chrome) matByName.mat_stand_chrome.color.set(p.chrome);
    if (matByName.mat_clamp_cast) matByName.mat_clamp_cast.color.set(p.clamp);
    if (matByName.mat_stage_accent) matByName.mat_stage_accent.color.set(p.accent);
    if (matByName.mat_tempo_led) {
      matByName.mat_tempo_led.color.set(gHex);
      setDayEmissive(matByName.mat_tempo_led, gHex, 0.22);
      setNightEmissive(matByName.mat_tempo_led, gHex, 1.45);
    }
  });

  const makeTrapezoidPts = (wBot, wTop, h, cornerR) => {
    const hb = wBot * 0.5;
    const ht = wTop * 0.5;
    const hh = h * 0.5;
    const cr = Math.min(cornerR, ht * 0.45, hh * 0.45);
    const pts = [];
    const corners = [
      [ht - cr, hh - cr, 0, Math.PI * 0.5],
      [-ht + cr, hh - cr, Math.PI * 0.5, Math.PI],
      [-hb + cr, -hh + cr, Math.PI, Math.PI * 1.5],
      [hb - cr, -hh + cr, Math.PI * 1.5, Math.PI * 2]
    ];
    for (const [cx, cy, a0, a1] of corners) {
      for (let k = 0; k <= 3; k++) {
        const a = a0 + (a1 - a0) * (k / 3);
        pts.push([cx + Math.cos(a) * cr, cy + Math.sin(a) * cr]);
      }
    }
    return pts;
  };

  const makeWingnutGeo = (wingSpan, wingH, thick) => bakeConvexEdgeHighlight(makeBeveledExtrude([
    [-wingSpan * 0.5, wingH * 0.45],
    [-wingSpan * 0.14, wingH * 0.18],
    [wingSpan * 0.14, wingH * 0.18],
    [wingSpan * 0.5, wingH * 0.45],
    [wingSpan * 0.44, -wingH * 0.25],
    [wingSpan * 0.14, -wingH * 0.45],
    [-wingSpan * 0.14, -wingH * 0.45],
    [-wingSpan * 0.44, -wingH * 0.25]
  ], thick, 0.0025 * S, { axis: 'z', cornerRadius: 0.003 * S, bevelSegments: 2 }));

  const buildCowbellUnit = (prefix, host, origin, bLen, bW, bH, bodyMat, includeDecal) => {
    const unitGroup = makeOffsetGroup(host, `${prefix}_unit_group`, { pos: origin });

    const clampBoxGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.040 * S, 0.038 * S, 0.006 * S, 2, L.smooth));
    const clampBox = makeMesh(`${prefix}_eyebolt_clamp`, clampBoxGeo, matClamp);
    clampBox.position.set(0, 0, -0.012 * S);
    unitGroup.add(clampBox);
    clampBoxGeo.dispose();

    const wingGeo = makeWingnutGeo(0.056 * S, 0.028 * S, 0.010 * S);
    const wing = makeMesh(`${prefix}_eyebolt_wingnut`, wingGeo, matChrome);
    wing.rotation.y = Math.PI * 0.5;
    wing.position.set(0, 0.030 * S, -0.012 * S);
    unitGroup.add(wing);
    wingGeo.dispose();

    const washerGeo = makeLatheProfile([[0, 0], [0.013 * S, 0], [0.013 * S, 0.007 * S], [0, 0.007 * S]], 10);
    const washer = makeMesh(`${prefix}_rubber_washer`, washerGeo, matRubber);
    washer.position.set(0, 0.017 * S, -0.012 * S);
    unitGroup.add(washer);
    washerGeo.dispose();

    const bodyLen = bLen - 0.016 * S;
    const bellGeo = makeLoftSurface(
      [[0, 0, 0], [0, 0, bodyLen * 0.2], [0, 0, bodyLen * 0.65], [0, 0, bodyLen]],
      [
        { t: 0.0, profile: makeTrapezoidPts(bW * 0.56, bW * 0.44, bH * 0.56, 0.008 * S) },
        { t: 0.2, profile: makeTrapezoidPts(bW * 0.68, bW * 0.54, bH * 0.68, 0.009 * S) },
        { t: 0.65, profile: makeTrapezoidPts(bW * 0.88, bW * 0.72, bH * 0.88, 0.010 * S) },
        { t: 1.0, profile: makeTrapezoidPts(bW * 1.00, bW * 0.84, bH * 1.00, 0.011 * S) }
      ],
      { tubularSeg: 14, radialSeg: 16, normalHint: [1, 0, 0], binormalHint: [0, 1, 0] }
    );
    const bellMesh = markNamedPart(makeMesh(`${prefix}_body`, bellGeo, bodyMat));
    unitGroup.add(bellMesh);
    bellGeo.dispose();

    const outerLipPts = makeTrapezoidPts(bW * 1.05, bW * 0.89, bH * 1.06, 0.012 * S);
    const innerLipPts = makeTrapezoidPts(bW * 0.82, bW * 0.68, bH * 0.78, 0.008 * S);
    const lipGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(outerLipPts, 0.036 * S, 0.004 * S, {
      axis: 'z', bevelSegments: 2, holes: [innerLipPts]
    }));
    const lipMesh = markNamedPart(makeMesh(`${prefix}_mouth_lip`, lipGeo, bodyMat));
    lipMesh.position.set(0, 0, bLen - 0.010 * S);
    unitGroup.add(lipMesh);
    lipGeo.dispose();

    const cavGeo = makeRoundedBox(bW * 0.76, bH * 0.70, 0.010 * S, 0.003 * S, 1, 2.4);
    const cavMesh = makeMesh(`${prefix}_cavity_liner`, cavGeo, matCavity, false);
    cavMesh.position.set(0, 0, bLen - 0.010 * S);
    unitGroup.add(cavMesh);
    cavGeo.dispose();

    for (const sgn of [-1, 1]) {
      makeStrutBetween(
        `${prefix}_weld_rib_${sgn > 0 ? 'l' : 'r'}`,
        [sgn * bW * 0.25, 0, 0.008 * S],
        [sgn * bW * 0.46, 0, bodyLen - 0.006 * S],
        0.0038 * S, bodyMat, { parent: unitGroup, embed: 0.004 * S, radialSeg: 6 }
      );
    }

    const muteGeo = makeRoundedBox(bW * 0.50, 0.008 * S, bLen * 0.24, 0.003 * S, 1, 2.4);
    const mutePad = makeMesh(`${prefix}_mute_pad`, muteGeo, matRubber);
    mutePad.position.set(0, bH * 0.36, bLen * 0.28);
    mutePad.rotation.x = -0.10;
    unitGroup.add(mutePad);
    muteGeo.dispose();

    if (includeDecal) {
      const matNameplate = makeCanvasDecal('mat_cowbell_nameplate', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#1D222B';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#D4A24C';
        ctx2d.lineWidth = 8;
        ctx2d.strokeRect(10, 10, w - 20, h - 20);
        ctx2d.fillStyle = '#F2F5F8';
        ctx2d.font = 'bold 44px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('PRO-BELL 8"', w * 0.5, h * 0.42, w - 48);
        ctx2d.fillStyle = '#D4A24C';
        ctx2d.font = 'bold 24px sans-serif';
        ctx2d.fillText('STAGE SERIES', w * 0.5, h * 0.76, w - 56);
      }, { width: 256, height: 128, roughness: 0.28, metalness: 0.35 });
      mountSurfaceDecal(`${prefix}_top_nameplate`, bellMesh, matNameplate, [bW * 0.54, bLen * 0.28], {
        face: '+y',
        offsetUV: [0, -bLen * 0.10],
        surfaceOffset: 0.0045 * S,
        conformToSurface: 'auto',
        parent: unitGroup
      });
    }

    return { unitGroup, bellMesh };
  };

  // --- 1. Tripod Base & Double-Braced Legs ---
  const hubUpGeo = makeLatheProfile([
    [0, 0], [0.028 * S, 0], [0.032 * S, 0.012 * S], [0.032 * S, 0.044 * S],
    [0.024 * S, 0.056 * S], [0, 0.056 * S]
  ], 12);
  const hubUpper = markNamedPart(makeMesh('stand_hub_upper', hubUpGeo, matClamp));
  hubUpper.position.set(0, L.hubUpperY - 0.028 * S, 0);
  animGroup.add(hubUpper);
  hubUpGeo.dispose();

  const hubLowGeo = makeLatheProfile([
    [0, 0], [0.026 * S, 0], [0.029 * S, 0.010 * S], [0.029 * S, 0.036 * S],
    [0.022 * S, 0.044 * S], [0, 0.044 * S]
  ], 12);
  const hubLower = markNamedPart(makeMesh('stand_hub_lower', hubLowGeo, matClamp));
  hubLower.position.set(0, L.hubLowerY - 0.022 * S, 0);
  animGroup.add(hubLower);
  hubLowGeo.dispose();

  const footGeo = makeLatheProfile([
    [0, 0], [0.028 * S, 0], [0.026 * S, L.footH * 0.55], [0.018 * S, L.footH], [0, L.footH]
  ], 10);
  const feetMeshes = [];
  for (let i = 0; i < 3; i++) {
    const ang = i * ((Math.PI * 2) / 3) + Math.PI / 6;
    const fx = Math.cos(ang) * L.rSpread;
    const fz = Math.sin(ang) * L.rSpread;
    const foot = markNamedPart(makeMesh(`stand_foot_${i + 1}`, footGeo, matRubber));
    foot.position.set(fx, 0, fz);
    animGroup.add(foot);
    feetMeshes.push(foot);

    const pTop = [Math.cos(ang) * 0.020 * S, L.hubUpperY, Math.sin(ang) * 0.020 * S];
    const pBot = [fx, L.footH * 0.72, fz];
    makeStrutBetween(`stand_leg_${i + 1}`, pTop, pBot, 0.0105 * S, matChrome, {
      parent: animGroup, embed: 0.012 * S, radialSeg: 8
    });

    const pMid = [
      pTop[0] + (pBot[0] - pTop[0]) * 0.56,
      pTop[1] + (pBot[1] - pTop[1]) * 0.56,
      pTop[2] + (pBot[2] - pTop[2]) * 0.56
    ];
    makeStrutBetween(
      `stand_brace_${i + 1}`,
      [Math.cos(ang) * 0.018 * S, L.hubLowerY, Math.sin(ang) * 0.018 * S],
      pMid, 0.0075 * S, matChrome, { parent: animGroup, embed: 0.012 * S, radialSeg: 8 }
    );
  }
  footGeo.dispose();

  // --- 2. Telescoping Center Shaft, Collar & Stage Tempo LED ---
  const lowTubeH = L.collarY - L.hubLowerY + 0.01 * S;
  const lowTubeGeo = makeLatheProfile([[0, 0], [L.rTubeLow, 0], [L.rTubeLow, lowTubeH], [0, lowTubeH]], 12);
  const lowTube = markNamedPart(makeMesh('stand_tube_lower', lowTubeGeo, matChrome));
  lowTube.position.set(0, L.hubLowerY, 0);
  animGroup.add(lowTube);
  lowTubeGeo.dispose();

  const collarGeo = makeLatheProfile([
    [0, 0], [0.024 * S, 0], [0.028 * S, 0.014 * S], [0.028 * S, 0.054 * S],
    [0.021 * S, 0.068 * S], [0, 0.068 * S]
  ], 12);
  const collarMesh = markNamedPart(makeMesh('stand_collar_housing', collarGeo, matClamp));
  collarMesh.position.set(0, L.collarY - 0.020 * S, 0);
  animGroup.add(collarMesh);
  collarGeo.dispose();

  const collarWingGeo = makeWingnutGeo(0.058 * S, 0.026 * S, 0.010 * S);
  const collarWing = makeMesh('stand_collar_wingnut', collarWingGeo, matChrome);
  collarWing.position.set(0, L.collarY + 0.015 * S, -0.032 * S);
  animGroup.add(collarWing);
  collarWingGeo.dispose();

  const ledBezelGeo = makeRecessedPanel(0.044 * S, 0.026 * S, 0.018 * S, 0.006 * S, 0.008 * S, 0.003 * S, { upAxis: '+z' });
  const ledBezel = makeMesh('stand_tempo_led_bezel', ledBezelGeo, matClamp);
  ledBezel.position.set(0, L.collarY + 0.014 * S, 0.026 * S);
  animGroup.add(ledBezel);
  ledBezelGeo.dispose();

  const ledStripGeo = makeRoundedBox(0.028 * S, 0.010 * S, 0.006 * S, 0.002 * S, 1, 2.2);
  const ledStrip = makeMesh('stand_tempo_led_strip', ledStripGeo, matLed, false);
  ledStrip.position.set(0, L.collarY + 0.014 * S, 0.033 * S);
  animGroup.add(ledStrip);
  ledStripGeo.dispose();

  const upTubeH = L.topClampY - L.collarY;
  const upTubeGeo = makeLatheProfile([[0, 0], [L.rTubeUp, 0], [L.rTubeUp, upTubeH], [0, upTubeH]], 12);
  const upTube = markNamedPart(makeMesh('stand_tube_upper', upTubeGeo, matChrome));
  upTube.position.set(0, L.collarY + 0.012 * S, 0);
  animGroup.add(upTube);
  upTubeGeo.dispose();

  const memLockGeo = makeLatheProfile([
    [0, 0], [0.018 * S, 0], [0.018 * S, 0.022 * S], [0, 0.022 * S]
  ], 10);
  const memLock = makeMesh('stand_memory_lock', memLockGeo, matAccent);
  memLock.position.set(0, L.collarY + 0.048 * S, 0);
  animGroup.add(memLock);
  memLockGeo.dispose();

  // --- 3. Asymmetric Side Drumstick Holder & Pair of Hickory Sticks ---
  const holderY = L.collarY - 0.10 * S;
  const holderClampGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.032 * S, 0.034 * S, 0.006 * S, 2, L.smooth));
  const holderClamp = makeMesh('stick_holder_clamp', holderClampGeo, matClamp);
  holderClamp.position.set(-0.028 * S, holderY, 0);
  animGroup.add(holderClamp);
  holderClampGeo.dispose();

  const cupGeo = makeLatheProfile([
    [0, 0], [0.028 * S, 0], [0.031 * S, 0.145 * S], [0.024 * S, 0.145 * S],
    [0.022 * S, 0.012 * S], [0, 0.012 * S]
  ], 12);
  const stickCup = markNamedPart(makeMesh('stick_holder_cup', cupGeo, matRubber));
  stickCup.position.set(-0.072 * S, holderY - 0.088 * S, 0.010 * S);
  stickCup.rotation.z = 0.12;
  animGroup.add(stickCup);
  cupGeo.dispose();

  const stickGeo = makeLatheProfile([
    [0, 0], [0.0075 * S, 0.006 * S], [0.0075 * S, 0.21 * S], [0.0046 * S, 0.30 * S],
    [0.0068 * S, 0.314 * S], [0.0045 * S, 0.326 * S], [0, 0.330 * S]
  ], 10);
  for (const [si, ox, oz, rx, rz] of [
    [1, -0.078 * S, 0.016 * S, 0.05, 0.16],
    [2, -0.064 * S, 0.004 * S, -0.06, 0.08]
  ]) {
    const stick = makeMesh(`drumstick_${si}`, stickGeo, matWood);
    stick.position.set(ox, holderY - 0.078 * S, oz);
    stick.rotation.set(rx, 0, rz);
    animGroup.add(stick);
  }
  stickGeo.dispose();

  // --- 4. Top Tilter Mechanism (hinge_mechanism: lever_pivot) & Primary Cowbell ---
  const topCollarGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, 0.048 * S, 0.046 * S, 0.008 * S, 2, L.smooth));
  const topCollar = markNamedPart(makeMesh('tilter_base_housing', topCollarGeo, matClamp));
  topCollar.position.set(0, L.topClampY, 0);
  animGroup.add(topCollar);
  topCollarGeo.dispose();

  const topWingGeo = makeWingnutGeo(0.056 * S, 0.026 * S, 0.010 * S);
  const topWing = makeMesh('tilter_base_wingnut', topWingGeo, matChrome);
  topWing.position.set(0, L.topClampY, -0.032 * S);
  animGroup.add(topWing);
  topWingGeo.dispose();

  const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [0, L.topClampY + 0.010 * S, 0.016 * S], {
    role: 'cowbell_tilter',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-30, 30] },
    defaultOpenRatio: tiltAmount
  }));
  const previewTiltRad = (tiltAmount - 0.25) * 0.56;
  const leverOff = makeOffsetGroup(leverPivot, 'lever_tilt_offset', { rot: [previewTiltRad, 0, 0] });

  const lRodGeo = makeTaperedTube([
    [0, -0.012 * S, -0.012 * S],
    [0, 0.072 * S, -0.006 * S],
    [0, L.bellCenterY, 0.010 * S],
    [0, L.bellCenterY, L.bellZStart + 0.008 * S]
  ], L.rRod, 14, 10, { capEnds: true });
  const lRodMesh = markNamedPart(makeMesh('tilter_l_rod', lRodGeo, matChrome));
  leverOff.add(lRodMesh);
  lRodGeo.dispose();

  buildCowbellUnit('cowbell_main', leverOff, [0, L.bellCenterY, L.bellZStart], L.bellLen, L.bellW, L.bellH, matBell, true);

  // --- 5. Optional Secondary Cha-Cha Cowbell & Side Z-Rod Clamp ---
  if (L.hasSecondaryBell) {
    const sideClampY = L.topClampY - 0.11 * S;
    const sideClampGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.052 * S, 0.036 * S, 0.042 * S, 0.006 * S, 2, L.smooth));
    const sideClamp = markNamedPart(makeMesh('sec_mount_clamp', sideClampGeo, matClamp));
    sideClamp.position.set(0.022 * S, sideClampY, 0);
    animGroup.add(sideClamp);
    sideClampGeo.dispose();

    const zRodGeo = makeTaperedTube([
      [0.016 * S, sideClampY, 0],
      [0.145 * S, sideClampY + 0.012 * S, 0.012 * S],
      [0.165 * S, sideClampY + 0.095 * S, 0.024 * S],
      [0.165 * S, sideClampY + 0.112 * S, 0.068 * S]
    ], L.rRod * 0.92, 14, 8, { capEnds: true });
    const zRod = markNamedPart(makeMesh('sec_mount_z_rod', zRodGeo, matChrome));
    animGroup.add(zRod);
    zRodGeo.dispose();

    const secPivot = markNamedPart(mountPivotAtLocal('bell_sec_pivot', animGroup, [0.165 * S, sideClampY + 0.112 * S, 0.062 * S], {
      role: 'secondary_bell_tilter',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['x'],
      limitsDeg: { x: [-25, 25] },
      defaultOpenRatio: tiltAmount
    }));
    const secOff = makeOffsetGroup(secPivot, 'bell_sec_offset', { rot: [previewTiltRad * 0.75, -0.18, 0] });
    buildCowbellUnit('cowbell_sec', secOff, [0, 0, 0.008 * S], L.secLen, L.secW, L.secH, matBellSec, false);
  }

  // --- 6. Standard Sockets & Analytical Colliders ---
  addSocket('top_stack', leverOff, [0, L.bellCenterY + L.bellH * 0.54, L.bellZStart + L.bellLen * 0.52], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_impact']
  });
  addSocket('slot_1', animGroup, [-0.072 * S, holderY + 0.06 * S, 0.010 * S], [0, 0, 0], {
    accepts: ['tool', 'prop_small', 'pickup']
  });
  addSocket('tabletop_center', animGroup, [0, L.topClampY + L.bellCenterY, L.bellZStart + L.bellLen], [0, 0, 0], {
    accepts: ['vfx_impact', 'vfx_status']
  });

  addAutoCollider([hubUpper, hubLower, ...feetMeshes], {
    name: 'col_stand_base',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(leverOff, {
    name: 'col_cowbell_head',
    type: 'box',
    parentNode: leverOff,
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