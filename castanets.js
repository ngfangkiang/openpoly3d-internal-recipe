// Asset: castanets | Pack: music_stage | OpenPoly3D V1.0 Recipe
// Sculpted Spanish flamenco & concert castanets pair with hinged clapper shells,
// braided silk thumb cords, tassels, and toggleable acoustic velvet stage cradle.

export const meta = {
  id: 'castanets',
  name: 'Concert Flamenco Castanets',
  pack: 'music_stage',
  archetype: 'ergonomic_furniture',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.42,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'musical_instrument', 'percussion_clapper', 'customizable_colorway'],
  sceneTags: ['music', 'stage', 'castanets', 'percussion', 'flamenco', 'wood', 'instrument', 'vinyl_chibi'],
  region: ['spain', 'europe'],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Center acoustic tray between the castanet pair for tuning keys or small stage pickups',
    top_stack: 'Top crown of the left hembra clapper shell for small status markers or props',
    slot_1: 'Front stage rim accent slot for small percussion accessories'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'granadillo_crimson',
      options: ['granadillo_crimson', 'rosewood_gold', 'ebony_stage']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    shellSpan: {
      type: 'number',
      group: 'proportion',
      default: 0.56,
      min: 0.44,
      max: 0.72,
      step: 0.04
    },
    hasStageBase: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    openAmount: {
      type: 'number',
      group: 'state',
      default: 0.2,
      min: 0.0,
      max: 1.0,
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
      min: 0.75,
      max: 1.35,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Granadillo Concert Pair',
      values: { colorway: 'granadillo_crimson', accentColor: '', shellSpan: 0.56, hasStageBase: true, openAmount: 0.2, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Handheld Rosewood Pair',
      values: { colorway: 'rosewood_gold', accentColor: '', shellSpan: 0.44, hasStageBase: false, openAmount: 0.0, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Grand Ebony Stage Rig',
      values: { colorway: 'ebony_stage', accentColor: '', shellSpan: 0.72, hasStageBase: true, openAmount: 0.7, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Spotlight Stage Night',
      values: { colorway: 'ebony_stage', accentColor: '#FF9E2C', shellSpan: 0.58, hasStageBase: true, openAmount: 0.4, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Clapping Flamenco Pair',
      values: { colorway: 'rosewood_gold', accentColor: '#FF3B6B', shellSpan: 0.62, hasStageBase: false, openAmount: 0.5, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'flamenco_acoustic_guitar',
    'stage_tambourine_stand',
    'wooden_cajon_drum',
    'orchestra_music_stand'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeMat, makeMesh, makeGroup, mountPivotAtLocal, makeOffsetGroup,
    makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeLatheProfile,
    makeTaperedTube, makeSmoothBlob, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal, mountOnBounds,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['granadillo_crimson', 'rosewood_gold', 'ebony_stage'], 'granadillo_crimson');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const shellSpan = clamp(options.shellSpan, 0.44, 0.72, 0.56);
  const hasStageBase = options.hasStageBase !== undefined ? Boolean(options.hasStageBase) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.2);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, shellSpan, hasStageBase, openAmount, nightMode, scale: scaleVal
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
    granadillo_crimson: {
      shell: '#5A261B',
      inner: '#9E6842',
      cradle: '#6E4124',
      velvet: '#7E1D2C',
      cord: '#C93B4B',
      brass: '#D8A84E',
      rubber: '#2A2D34',
      glow: '#FF9E2C'
    },
    rosewood_gold: {
      shell: '#7B3A24',
      inner: '#B88154',
      cradle: '#8C5834',
      velvet: '#2D4A3E',
      cord: '#E0A63A',
      brass: '#E4BA5E',
      rubber: '#342F2C',
      glow: '#FF3B6B'
    },
    ebony_stage: {
      shell: '#2B2A30',
      inner: '#6A4E3B',
      cradle: '#3D373B',
      velvet: '#293B5F',
      cord: '#D64550',
      brass: '#C9D2DC',
      rubber: '#1E2128',
      glow: '#00E5FF'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.granadillo_crimson;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const totalW = shellSpan * S;
  const cradleW = totalW + 0.08 * S;
  const cradleD = 0.36 * S;
  const footH = 0.026 * S;
  const cradleH = 0.068 * S;
  const padH = 0.014 * S;
  const deckY = hasStageBase ? (footH + cradleH - 0.012 * S) : padH;
  const shellW = Math.min(totalW * 0.42, 0.22 * S);
  const shellLen = 0.255 * S;
  const shellRimH = 0.026 * S;
  const shellDomeH = 0.028 * S;
  const pairOffsetX = totalW * 0.265;
  const hingeY = deckY + shellRimH + 0.012 * S;
  const hingeZ = -shellLen * 0.44;
  const rFoot = 0.024 * S;
  const rEyelet = 0.013 * S;
  const rCord = 0.0085 * S;
  const rBead = 0.015 * S;
  const rKnob = 0.020 * S;
  const rGem = 0.014 * S;

  const L = strictLayout({
    S, totalW, cradleW, cradleD, footH, cradleH, padH, deckY,
    shellW, shellLen, shellRimH, shellDomeH, pairOffsetX,
    hingeY, hingeZ, rFoot, rEyelet, rCord, rBead, rKnob, rGem,
    hasStageBase: hasStageBase ? 1 : 0,
    smoothness: roleProfile ? roleProfile.smoothness : 2.4
  });

  const matShell = makeMat('mat_castanet_shell', 'wood_natural', {
    color: pal.shell, roughness: 0.42, metalness: 0.04,
    clearcoat: 0.38, clearcoatRoughness: 0.22, microKind: 'wood'
  });
  const matInner = makeMat('mat_castanet_inner', 'primary_surface', {
    color: pal.inner, roughness: 0.74, metalness: 0.02, microKind: 'wood'
  });
  const matCradle = makeMat('mat_castanet_cradle', 'wood_natural', {
    color: pal.cradle, roughness: 0.72, metalness: 0.02, microKind: 'wood'
  });
  const matVelvet = makeMat('mat_castanet_velvet', 'cloth_accent', {
    color: pal.velvet, roughness: 0.88, metalness: 0.0, microKind: 'cloth_fold'
  });
  const matCord = makeMat('mat_castanet_cord', 'cloth_accent', {
    color: pal.cord, roughness: 0.76, metalness: 0.04, microKind: 'cloth_fold'
  });
  const matBrass = makeMat('mat_castanet_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
  });
  const matRubber = makeMat('mat_castanet_rubber', 'secondary_trim', {
    color: pal.rubber, roughness: 0.86, metalness: 0.02, microKind: 'rubber'
  });
  const matGlow = makeMat('mat_castanet_glow', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.12,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.40 : 0.22,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.40,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.granadillo_crimson;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_castanet_shell) matByName.mat_castanet_shell.color.set(p.shell);
    if (matByName.mat_castanet_inner) matByName.mat_castanet_inner.color.set(p.inner);
    if (matByName.mat_castanet_cradle) matByName.mat_castanet_cradle.color.set(p.cradle);
    if (matByName.mat_castanet_velvet) matByName.mat_castanet_velvet.color.set(p.velvet);
    if (matByName.mat_castanet_cord) matByName.mat_castanet_cord.color.set(p.cord);
    if (matByName.mat_castanet_brass) matByName.mat_castanet_brass.color.set(p.brass);
    if (matByName.mat_castanet_rubber) matByName.mat_castanet_rubber.color.set(p.rubber);
    if (matByName.mat_castanet_glow) {
      matByName.mat_castanet_glow.color.set(gHex);
      setDayEmissive(matByName.mat_castanet_glow, gHex, 0.22);
      setNightEmissive(matByName.mat_castanet_glow, gHex, 1.40);
    }
  });

  const makeShellPoints = (halfW, len) => {
    const hw = halfW;
    const hl = len * 0.5;
    return [
      [0, -hl * 0.88],
      [hw * 0.34, -hl * 0.98],
      [hw * 0.56, -hl * 0.90],
      [hw * 0.64, -hl * 0.68],
      [hw * 0.84, -hl * 0.30],
      [hw * 1.00, hl * 0.08],
      [hw * 0.96, hl * 0.44],
      [hw * 0.74, hl * 0.76],
      [hw * 0.40, hl * 0.96],
      [0, hl * 1.02],
      [-hw * 0.40, hl * 0.96],
      [-hw * 0.74, hl * 0.76],
      [-hw * 0.96, hl * 0.44],
      [-hw * 1.00, hl * 0.08],
      [-hw * 0.84, -hl * 0.30],
      [-hw * 0.64, -hl * 0.68],
      [-hw * 0.56, -hl * 0.90],
      [-hw * 0.34, -hl * 0.98]
    ];
  };

  const buildShellUnit = (prefix, parentNode, isUpper, widthMult, yOrigin, zOffset, hasDoubleMark) => {
    const grp = makeGroup(`${prefix}_group`);
    grp.position.set(0, yOrigin, zOffset);
    parentNode.add(grp);

    const wHalf = L.shellW * 0.5 * widthMult;
    const len = L.shellLen * (0.97 + (widthMult - 1.0) * 0.4);
    const outerPts = makeShellPoints(wHalf, len);
    const innerPts = makeShellPoints(wHalf * 0.72, len * 0.72);

    const rimGeo = makeBeveledExtrude(outerPts, L.shellRimH, 0.007 * S, {
      axis: 'y', cornerRadius: 0.010 * S, bevelSegments: 2, smoothBevel: true
    });
    const rimMesh = markNamedPart(makeMesh(`${prefix}_rim`, rimGeo, matShell));
    rimMesh.position.set(0, isUpper ? L.shellRimH * 0.5 : -L.shellRimH * 0.5, 0);
    grp.add(rimMesh);
    rimGeo.dispose();

    const domeGeo = makeSmoothBlob(wHalf * 0.92, {
      wSeg: 14, hSeg: 10, amp: 0.018, freq: 2.2,
      scaleX: 0.96, scaleY: (L.shellDomeH / (wHalf * 0.92)) * 1.15, scaleZ: (len * 0.46) / (wHalf * 0.92), seed: isUpper ? 11 : 17
    });
    const domeMesh = makeMesh(`${prefix}_dome`, domeGeo, matShell);
    domeMesh.position.set(0, isUpper ? (L.shellRimH * 0.82) : (-L.shellRimH * 0.82), len * 0.07);
    grp.add(domeMesh);
    domeGeo.dispose();

    const bowlGeo = makeBeveledExtrude(innerPts, 0.010 * S, 0.003 * S, {
      axis: 'y', cornerRadius: 0.008 * S, bevelSegments: 1, smoothBevel: true
    });
    const bowlMesh = makeMesh(`${prefix}_cavity`, bowlGeo, matInner);
    bowlMesh.position.set(0, isUpper ? 0.003 * S : -0.003 * S, len * 0.05);
    grp.add(bowlMesh);
    bowlGeo.dispose();

    const eyeletGeo = new THREE.TorusGeometry(L.rEyelet, 0.0042 * S, 8, 12);
    for (const [ei, ex] of [[-1, -wHalf * 0.34], [1, wHalf * 0.34]]) {
      const eye = makeMesh(`${prefix}_eyelet_${ei < 0 ? 'r' : 'l'}`, eyeletGeo, matBrass);
      eye.rotation.x = Math.PI * 0.5;
      eye.position.set(ex, isUpper ? (L.shellRimH + 0.004 * S) : (-L.shellRimH - 0.004 * S), -len * 0.42);
      grp.add(eye);
    }
    eyeletGeo.dispose();

    if (isUpper) {
      const markCount = hasDoubleMark ? 2 : 1;
      const inlayGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.010 * S, 0.008 * S, 0.036 * S, 0.002 * S, 1, 2.8));
      for (let mi = 0; mi < markCount; mi++) {
        const mx = markCount === 2 ? (mi === 0 ? -0.012 * S : 0.012 * S) : 0;
        const inlay = makeMesh(`${prefix}_crown_inlay_${mi + 1}`, inlayGeo, matBrass);
        inlay.position.set(mx, L.shellRimH + 0.007 * S, -len * 0.32);
        grp.add(inlay);
      }
      inlayGeo.dispose();
    }

    return { grp, wHalf, len };
  };

  let cradleMesh = null;
  if (hasStageBase) {
    const cradleGeo = makeRecessedPanel(L.cradleW, L.cradleH, L.cradleD, 0.034 * S, L.cradleH * 0.44, 0.014 * S, { upAxis: '+y' });
    cradleMesh = markNamedPart(makeMesh('castanet_stage_cradle', cradleGeo, matCradle));
    cradleMesh.position.set(0, L.footH + L.cradleH * 0.5, 0);
    animGroup.add(cradleMesh);
    cradleGeo.dispose();

    const velvetGeo = makeRoundedBox(L.cradleW - 0.086 * S, 0.018 * S, L.cradleD - 0.086 * S, 0.006 * S, 2, 2.5);
    const velvetPad = markNamedPart(makeMesh('castanet_velvet_lining', velvetGeo, matVelvet));
    velvetPad.position.set(0, L.footH + L.cradleH * 0.62, 0);
    animGroup.add(velvetPad);
    velvetGeo.dispose();

    const footGeo = makeLatheProfile([
      [0, 0],
      [L.rFoot * 0.88, 0],
      [L.rFoot, 0.008 * S],
      [L.rFoot * 0.78, L.footH + 0.010 * S],
      [0, L.footH + 0.010 * S]
    ], 12);
    const footPadGeo = makeLatheProfile([
      [0, 0],
      [L.rFoot * 0.92, 0],
      [L.rFoot * 0.92, 0.006 * S],
      [0, 0.006 * S]
    ], 10);
    const cornerCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.032 * S, 0.012 * S, 0.032 * S, 0.004 * S, 1, 2.8));

    for (const sx of [-1, 1]) {
      for (const sz of [-1, 1]) {
        const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
        const fx = sx * (L.cradleW * 0.5 - 0.042 * S);
        const fz = sz * (L.cradleD * 0.5 - 0.042 * S);
        const foot = makeMesh(`cradle_foot_${tag}`, footGeo, matBrass);
        foot.position.set(fx, 0, fz);
        const fpad = makeMesh(`cradle_foot_pad_${tag}`, footPadGeo, matRubber);
        fpad.position.set(fx, 0, fz);
        const cap = makeMesh(`cradle_corner_cap_${tag}`, cornerCapGeo, matBrass);
        cap.position.set(sx * (L.cradleW * 0.5 - 0.020 * S), L.footH + L.cradleH + 0.002 * S, sz * (L.cradleD * 0.5 - 0.020 * S));
        animGroup.add(foot, fpad, cap);
      }
    }
    footGeo.dispose();
    footPadGeo.dispose();
    cornerCapGeo.dispose();

    const plaqueFrameGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.18 * S, 0.036 * S, 0.014 * S, 0.004 * S, 1, 2.8));
    const plaqueFrame = markNamedPart(makeMesh('stage_nameplate_frame', plaqueFrameGeo, matBrass));
    mountOnBounds(plaqueFrame, cradleMesh, '+z', 0.003 * S, [0, 0, 0], animGroup);
    plaqueFrameGeo.dispose();

    const matPlaqueDecal = makeCanvasDecal('mat_castanet_plaque_decal', (ctx2d, w, h) => {
      ctx2d.fillStyle = '#2A1B12';
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.strokeStyle = '#E4BA5E';
      ctx2d.lineWidth = 6;
      ctx2d.strokeRect(8, 8, w - 16, h - 16);
      ctx2d.fillStyle = '#F7E3B5';
      ctx2d.font = 'bold 34px Georgia, serif';
      ctx2d.textAlign = 'center';
      ctx2d.textBaseline = 'middle';
      ctx2d.fillText('SEVILLA · CONCERT', w * 0.5, h * 0.52, w - 44);
    }, { width: 512, height: 128, roughness: 0.30, metalness: 0.32 });
    mountSurfaceDecal('stage_nameplate_decal', plaqueFrame, matPlaqueDecal, [0.155 * S, 0.026 * S], {
      face: '+z',
      surfaceOffset: 0.0045 * S,
      parent: animGroup
    });

    const bezelGeo = makeLatheProfile([
      [0, 0], [L.rGem * 1.25, 0], [L.rGem * 1.15, 0.012 * S], [0, 0.012 * S]
    ], 12);
    const bezel = makeMesh('stage_gem_bezel', bezelGeo, matBrass);
    bezel.position.set(0, L.footH + L.cradleH - 0.002 * S, L.cradleD * 0.5 - 0.018 * S);
    const gemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rGem * 0.85, 0)));
    const gem = markNamedPart(makeMesh('stage_indicator_gem', gemGeo, matGlow, false));
    gem.position.set(0, L.footH + L.cradleH + 0.011 * S, L.cradleD * 0.5 - 0.018 * S);
    animGroup.add(bezel, gem);
    bezelGeo.dispose();
    gemGeo.dispose();

    const rearVentGeo = makeRecessedPanel(L.cradleW * 0.44, L.cradleH * 0.54, 0.016 * S, 0.012 * S, 0.010 * S, 0.004 * S, { upAxis: '-z' });
    const rearVent = markNamedPart(makeMesh('cradle_rear_sound_port', rearVentGeo, matRubber));
    rearVent.position.set(0, L.footH + L.cradleH * 0.5, -L.cradleD * 0.5 - 0.005 * S);
    animGroup.add(rearVent);
    rearVentGeo.dispose();

    const slatGeo = makeRoundedBox(L.cradleW * 0.38, 0.006 * S, 0.008 * S, 0.002 * S, 1, 2.5);
    for (const [si, sy] of [[1, -0.009 * S], [2, 0.009 * S]]) {
      const slat = makeMesh(`cradle_rear_louver_${si}`, slatGeo, matBrass);
      slat.position.set(0, L.footH + L.cradleH * 0.5 + sy, -L.cradleD * 0.5 - 0.010 * S);
      animGroup.add(slat);
    }
    slatGeo.dispose();

    const screwShaftGeo = makeLatheProfile([
      [0, 0], [0.008 * S, 0], [0.008 * S, 0.048 * S], [0, 0.048 * S]
    ], 10);
    const knobGeo = makeLatheProfile([
      [0, 0], [L.rKnob * 0.85, 0], [L.rKnob, 0.006 * S], [L.rKnob, 0.018 * S], [L.rKnob * 0.78, 0.022 * S], [0, 0.022 * S]
    ], 12);
    const matKnurlKnob = makeMat('mat_tension_knob', 'metal_hardware', {
      color: pal.brass, roughness: 0.30, metalness: 0.54, hdrMetalness: 0.88, microKind: 'knurled_grip'
    });
    for (const [ti, sx] of [[1, 1], [2, -1]]) {
      const tx = sx * L.pairOffsetX;
      const shaft = makeMesh(`tension_screw_shaft_${ti}`, screwShaftGeo, matBrass);
      shaft.position.set(tx, L.deckY - 0.010 * S, L.hingeZ - 0.026 * S);
      const knob = markNamedPart(makeMesh(`tension_thumb_knob_${ti}`, knobGeo, matKnurlKnob));
      knob.position.set(tx, L.deckY + 0.036 * S, L.hingeZ - 0.026 * S);
      animGroup.add(shaft, knob);
    }
    screwShaftGeo.dispose();
    knobGeo.dispose();
  } else {
    const restPadGeo = makeLatheProfile([
      [0, 0], [L.shellW * 0.58, 0], [L.shellW * 0.62, L.padH * 0.55], [L.shellW * 0.52, L.padH], [0, L.padH]
    ], 16);
    const coilMatGeo = new THREE.TorusGeometry(L.shellW * 0.56, 0.009 * S, 8, 20);
    for (const [ri, sx] of [[1, 1], [2, -1]]) {
      const rx = sx * L.pairOffsetX;
      const pad = makeMesh(`handheld_velvet_pad_${ri}`, restPadGeo, matVelvet);
      pad.position.set(rx, 0, 0.01 * S);
      const coil = makeMesh(`handheld_cord_ring_${ri}`, coilMatGeo, matCord);
      coil.rotation.x = Math.PI * 0.5;
      coil.position.set(rx, 0.009 * S, 0.01 * S);
      animGroup.add(pad, coil);
    }
    restPadGeo.dispose();
    coilMatGeo.dispose();

    const pinGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rGem * 0.72, 0)));
    const pin = makeMesh('handheld_center_gem', pinGeo, matGlow, false);
    pin.position.set(0, L.padH * 0.65, 0.02 * S);
    animGroup.add(pin);
    pinGeo.dispose();
  }

  const riserGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.034 * S, 0.044 * S, 0.008 * S, 1, 2.8));
  const knuckleGeo = makeLatheProfile([
    [0, -0.024 * S], [0.011 * S, -0.024 * S], [0.013 * S, 0], [0.011 * S, 0.024 * S], [0, 0.024 * S]
  ], 10);
  const beadGeo = makeLatheProfile([
    [0, -0.014 * S], [L.rBead * 0.68, -0.014 * S], [L.rBead, 0], [L.rBead * 0.68, 0.014 * S], [0, 0.014 * S]
  ], 12);
  const tasselGeo = makeLatheProfile([
    [0, 0], [0.017 * S, 0.004 * S], [0.014 * S, 0.032 * S], [0.008 * S, 0.048 * S], [0, 0.052 * S]
  ], 10);

  const openRadMax = 0.84;
  let lidOffsetRef = null;

  const pairConfigs = [
    { side: 'l', sgn: 1, pivotName: 'lid_pivot', offsetName: 'lid_open_offset', widthMult: 1.04, openScale: 1.0, doubleMark: true },
    { side: 'r', sgn: -1, pivotName: 'clapper_r_pivot', offsetName: 'clapper_r_open_offset', widthMult: 0.96, openScale: 0.84, doubleMark: false }
  ];

  for (const cfg of pairConfigs) {
    const px = cfg.sgn * L.pairOffsetX;
    const lowerBaseY = L.deckY + L.shellRimH + 0.004 * S;

    const lowerHost = makeGroup(`castanet_${cfg.side}_lower_host`);
    lowerHost.position.set(px, 0, 0);
    animGroup.add(lowerHost);

    buildShellUnit(`castanet_${cfg.side}_lower`, lowerHost, false, cfg.widthMult, lowerBaseY, 0, false);

    if (hasStageBase) {
      const riser = makeMesh(`castanet_${cfg.side}_riser`, riserGeo, matRubber);
      riser.position.set(px, L.deckY + 0.012 * S, L.hingeZ + 0.012 * S);
      animGroup.add(riser);
    }

    const knuckle = makeMesh(`castanet_${cfg.side}_hinge_knuckle`, knuckleGeo, matBrass);
    knuckle.rotation.z = Math.PI * 0.5;
    knuckle.position.set(px, L.hingeY, L.hingeZ);
    animGroup.add(knuckle);

    const clapperPivot = markNamedPart(mountPivotAtLocal(cfg.pivotName, animGroup, [px, L.hingeY, L.hingeZ], {
      role: 'lid_hinge',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['x'],
      limitsDeg: { x: [-52, 0] },
      defaultOpenRatio: openAmount
    }));
    const openAngle = openAmount * openRadMax * cfg.openScale;
    const clapperOffset = makeOffsetGroup(clapperPivot, cfg.offsetName, { rot: [-openAngle, 0, 0] });
    if (cfg.side === 'l') lidOffsetRef = clapperOffset;

    buildShellUnit(`castanet_${cfg.side}_upper`, clapperOffset, true, cfg.widthMult, 0.002 * S, -L.hingeZ, cfg.doubleMark);

    const cordPts = [
      [px - cfg.sgn * 0.036 * S, L.hingeY + 0.006 * S, L.hingeZ],
      [px - cfg.sgn * 0.048 * S, L.hingeY + 0.014 * S, L.hingeZ - 0.046 * S],
      [px + cfg.sgn * 0.018 * S, L.deckY + 0.026 * S, L.hingeZ - 0.068 * S],
      [px + cfg.sgn * 0.072 * S, L.deckY + 0.016 * S, L.hingeZ - 0.018 * S],
      [px + cfg.sgn * 0.046 * S, L.hingeY + 0.010 * S, L.hingeZ + 0.004 * S],
      [px + cfg.sgn * 0.036 * S, L.hingeY + 0.006 * S, L.hingeZ]
    ];
    const cordGeo = makeTaperedTube(cordPts, L.rCord, 18, 8, { profile: 'round', capEnds: true });
    const cordMesh = markNamedPart(makeMesh(`castanet_${cfg.side}_silk_cord`, cordGeo, matCord));
    animGroup.add(cordMesh);
    cordGeo.dispose();

    const bead = makeMesh(`castanet_${cfg.side}_cord_bead`, beadGeo, matBrass);
    bead.position.set(px + cfg.sgn * 0.018 * S, L.deckY + 0.026 * S, L.hingeZ - 0.066 * S);
    bead.rotation.set(0.4, cfg.sgn * 0.5, 0.9);
    animGroup.add(bead);

    for (const [ti, zOff, xOff] of [[1, -0.088 * S, 0.034 * S], [2, -0.076 * S, -0.008 * S]]) {
      const tas = makeMesh(`castanet_${cfg.side}_tassel_${ti}`, tasselGeo, matCord);
      tas.position.set(px + cfg.sgn * xOff, L.deckY + 0.014 * S, L.hingeZ + zOff);
      tas.rotation.set(Math.PI * 0.44, cfg.sgn * (0.25 + ti * 0.18), 0);
      animGroup.add(tas);
    }
  }

  riserGeo.dispose();
  knuckleGeo.dispose();
  beadGeo.dispose();
  tasselGeo.dispose();

  addSocket('interior_socket', animGroup, [0, L.deckY + 0.010 * S, 0.02 * S], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', lidOffsetRef || animGroup, [0, L.shellRimH + L.shellDomeH + 0.010 * S, -L.hingeZ + 0.02 * S], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', animGroup, [0, L.deckY + 0.008 * S, L.shellLen * 0.48], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(animGroup, {
    name: 'col_castanets_main',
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