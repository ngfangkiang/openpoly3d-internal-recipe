// Asset: treble_hook_spoon_lure | Pack: fishing_cozy | OpenPoly3D V1.0 Recipe
// Sculpted S-curved metallic spoon lure with articulated barrel swivel, luminous attractor bead, and 3-prong barbed treble hook.

export const meta = {
  id: 'treble_hook_spoon_lure',
  name: 'Treble Hook Spoon Lure',
  pack: 'fishing_cozy',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.28,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['collectible_pickup', 'fishing_tackle', 'articulated_hook', 'customizable_colorway'],
  sceneTags: ['fishing', 'lure', 'spoon', 'treble_hook', 'tackle', 'cozy', 'outdoor', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 20, fillRatio: 0.72 },
  socketDescriptions: {
    line_tie: 'Top barrel swivel eye for attaching fishing line or leader clip',
    pickup_center: 'Center of spoon body for tackle box slots or hand pickup',
    hook_tip_fx: 'Treble hook crown for water splash or bite sparkle VFX'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'classic_red_white',
      options: ['classic_red_white', 'gold_hammered', 'firetiger_chartreuse', 'deep_cobalt_glow']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    spoonWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.19,
      min: 0.13,
      max: 0.26,
      step: 0.01
    },
    hasFeatherTeaser: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hookSwing: {
      type: 'number',
      group: 'state',
      default: 0.0,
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
      max: 1.30,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Classic Red-White Spoon',
      values: { colorway: 'classic_red_white', accentColor: '', spoonWidth: 0.19, hasFeatherTeaser: true, hookSwing: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Slim Gold Micro-Spoon',
      values: { colorway: 'gold_hammered', accentColor: '', spoonWidth: 0.13, hasFeatherTeaser: false, hookSwing: 0.0, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Grand Firetiger Trophy Lure',
      values: { colorway: 'firetiger_chartreuse', accentColor: '', spoonWidth: 0.26, hasFeatherTeaser: true, hookSwing: 0.3, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Luminous Deep-Sea Spoon',
      values: { colorway: 'deep_cobalt_glow', accentColor: '#00E5FF', spoonWidth: 0.21, hasFeatherTeaser: true, hookSwing: 0.5, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Bare Hammered Brass Spoon',
      values: { colorway: 'gold_hammered', accentColor: '#FF9E2C', spoonWidth: 0.23, hasFeatherTeaser: false, hookSwing: 0.2, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'cozy_tackle_box',
    'bamboo_fishing_rod',
    'bobber_float_set',
    'wooden_landing_net'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, rand, strictLayout,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeLatheProfile, makeLoftSurface, makeTaperedTube, makeFeatherGeo,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(
    options.colorway,
    ['classic_red_white', 'gold_hammered', 'firetiger_chartreuse', 'deep_cobalt_glow'],
    'classic_red_white'
  );
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const spoonWidth = clamp(options.spoonWidth, 0.13, 0.26, 0.19);
  const hasFeatherTeaser = options.hasFeatherTeaser !== undefined ? Boolean(options.hasFeatherTeaser) : true;
  const hookSwing = clamp(options.hookSwing, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.75, 1.30, 1.0);

  setAppliedOptions({
    colorway, accentColor, spoonWidth, hasFeatherTeaser, hookSwing, nightMode, scale: S
  });

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
  });

  const PALETTES = {
    classic_red_white:    { spoon: '#C93B4B', stripe: '#FFF6E5', brass: '#D4A24C', steel: '#4A5462', feather: '#C93B4B', tinsel: '#E6EEF7', glow: '#FF9E2C' },
    gold_hammered:        { spoon: '#E2B448', stripe: '#FFF1C2', brass: '#C89238', steel: '#3E4652', feather: '#E65C3B', tinsel: '#FFE17D', glow: '#FFCA3A' },
    firetiger_chartreuse: { spoon: '#8CD63B', stripe: '#223026', brass: '#D4A24C', steel: '#3A414A', feather: '#FF6B2B', tinsel: '#B8F25A', glow: '#9CFF2E' },
    deep_cobalt_glow:     { spoon: '#2F6FD6', stripe: '#D8F3FF', brass: '#B8C4D0', steel: '#354052', feather: '#2A4B8D', tinsel: '#8FD3F4', glow: '#00E5FF' }
  };
  const pal = PALETTES[colorway] || PALETTES.classic_red_white;
  const glowHex = resolveHex(accentColor, pal.glow);

  const L = strictLayout({
    S,
    spoonW: spoonWidth * S,
    spoonLen: 0.255 * S,
    spoonThick: 0.015 * S,
    spoonCup: 0.025 * S,
    hookPivotY: 0.184 * S,
    spoonBotY: 0.192 * S,
    spoonTopY: 0.447 * S,
    rSplitRing: 0.022 * S,
    rSplitWire: 0.0046 * S,
    rHookEye: 0.014 * S,
    rHookWire: 0.0056 * S,
    shankLen: 0.088 * S,
    rBead: 0.015 * S,
    rEye: 0.023 * S,
    rDimple: 0.012 * S
  });

  const matSpoon = makeMat('mat_spoon_body', 'primary_surface', {
    color: pal.spoon, roughness: 0.22, metalness: 0.54, hdrMetalness: 0.88, weathering: roleProfile.weatheringPreset
  });
  const matBrass = makeMat('mat_lure_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.90
  });
  const matSteel = makeMat('mat_lure_steel', 'metal_hardware', {
    color: pal.steel, roughness: 0.30, metalness: 0.58, hdrMetalness: 0.92
  });
  const matFeather = makeMat('mat_lure_feather', 'cloth_accent', {
    color: pal.feather, roughness: 0.78, metalness: 0.02, microKind: 'cloth_fold'
  });
  const matTinsel = makeMat('mat_lure_tinsel', 'secondary_trim', {
    color: pal.tinsel, roughness: 0.20, metalness: 0.55, hdrMetalness: 0.88
  });
  const matPupil = makeMat('mat_eye_pupil', 'secondary_trim', {
    color: '#1A1F28', roughness: 0.14, metalness: 0.08
  });
  const matEyeGlass = makeMat('mat_eye_glass', 'glass_clear', {
    color: '#E6F7FF', roughness: 0.08, metalness: 0.12,
    transparent: true, opacity: 0.40, side: THREE.FrontSide, depthWrite: false
  });
  const matGlow = makeMat('mat_lure_glow', 'emissive_core', {
    color: glowHex, roughness: 0.16, metalness: 0.06,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.35 : 0.18,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.18,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.35,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.classic_red_white;
    const g = rHex(applied.accentColor, p.glow);
    if (matByName.mat_spoon_body) matByName.mat_spoon_body.color.set(p.spoon);
    if (matByName.mat_lure_brass) matByName.mat_lure_brass.color.set(p.brass);
    if (matByName.mat_lure_steel) matByName.mat_lure_steel.color.set(p.steel);
    if (matByName.mat_lure_feather) matByName.mat_lure_feather.color.set(p.feather);
    if (matByName.mat_lure_tinsel) matByName.mat_lure_tinsel.color.set(p.tinsel);
    if (matByName.mat_lure_glow) {
      matByName.mat_lure_glow.color.set(g);
      setDayEmissive(matByName.mat_lure_glow, g, 0.18);
      setNightEmissive(matByName.mat_lure_glow, g, 1.35);
    }
  });

  const makeCupProfile = (halfW, thick, cupDepth) => {
    const pts = [];
    const nSide = 7;
    for (let i = 0; i <= nSide; i++) {
      const u = -1 + (2 * i) / nSide;
      const arch = 1 - u * u;
      pts.push([u * halfW, thick * 0.5 + cupDepth * arch]);
    }
    for (let i = nSide - 1; i >= 1; i--) {
      const u = -1 + (2 * i) / nSide;
      const arch = 1 - u * u;
      pts.push([u * halfW, -thick * 0.5 + cupDepth * 0.62 * arch]);
    }
    return pts;
  };

  const spoonPath = [];
  const spoonStations = [];
  const stationCount = 8;
  for (let i = 0; i <= stationCount; i++) {
    const t = i / stationCount;
    const y = L.spoonBotY + t * L.spoonLen;
    const zWave = Math.sin((t - 0.35) * Math.PI * 1.35) * 0.014 * S;
    spoonPath.push([0, y, zWave]);
    const widthShape = Math.max(0.24, Math.sin(Math.pow(t, 0.72) * Math.PI));
    const halfW = L.spoonW * 0.5 * widthShape;
    const cup = L.spoonCup * Math.sin(t * Math.PI);
    const thk = L.spoonThick * (0.78 + 0.30 * Math.sin(t * Math.PI));
    spoonStations.push({ t, profile: makeCupProfile(halfW, thk, cup), scale: 1.0 });
  }

  const spoonGeo = bakeConvexEdgeHighlight(makeLoftSurface(spoonPath, spoonStations, {
    tubularSeg: 18, radialSeg: 14, normalHint: [1, 0, 0], binormalHint: [0, 0, 1], smoothCapNormals: true
  }));
  const spoonMesh = markNamedPart(makeMesh('spoon_body', spoonGeo, matSpoon));
  animGroup.add(spoonMesh);
  spoonGeo.dispose();

  const eyeletGeo = bakeConvexEdgeHighlight(new THREE.TorusGeometry(0.015 * S, 0.0055 * S, 8, 14));
  const topEyelet = markNamedPart(makeMesh('spoon_top_eyelet', eyeletGeo, matBrass));
  topEyelet.position.set(0, L.spoonTopY + 0.002 * S, spoonPath[stationCount][2]);
  animGroup.add(topEyelet);

  const botEyelet = markNamedPart(makeMesh('spoon_bot_eyelet', eyeletGeo, matBrass));
  botEyelet.position.set(0, L.spoonBotY - 0.002 * S, spoonPath[0][2]);
  animGroup.add(botEyelet);
  eyeletGeo.dispose();

  for (const sx of [-1, 1]) {
    const ridgePts = [
      [sx * L.spoonW * 0.30, L.spoonBotY + L.spoonLen * 0.22, 0.006 * S],
      [sx * L.spoonW * 0.44, L.spoonBotY + L.spoonLen * 0.44, 0.012 * S],
      [sx * L.spoonW * 0.34, L.spoonBotY + L.spoonLen * 0.68, 0.010 * S]
    ];
    const ridgeGeo = bakeConvexEdgeHighlight(makeTaperedTube(ridgePts, [0.003 * S, 0.0065 * S, 0.003 * S], 10, 6, { profile: 'd_trim' }));
    animGroup.add(makeMesh(`spoon_edge_ridge_${sx > 0 ? 'l' : 'r'}`, ridgeGeo, matBrass));
    ridgeGeo.dispose();
  }

  const matFrontPattern = makeCanvasDecal('mat_spoon_front_decal', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.save();
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.5, h * 0.06);
    ctx2d.bezierCurveTo(w * 0.88, h * 0.14, w * 0.94, h * 0.68, w * 0.5, h * 0.94);
    ctx2d.bezierCurveTo(w * 0.06, h * 0.68, w * 0.12, h * 0.14, w * 0.5, h * 0.06);
    ctx2d.closePath();
    ctx2d.clip();

    if (colorway === 'classic_red_white') {
      ctx2d.fillStyle = pal.stripe;
      ctx2d.fillRect(w * 0.36, 0, w * 0.28, h);
      ctx2d.strokeStyle = '#FFD166';
      ctx2d.lineWidth = 6;
      ctx2d.strokeRect(w * 0.36, 0, w * 0.28, h);
    } else if (colorway === 'firetiger_chartreuse') {
      ctx2d.fillStyle = pal.stripe;
      for (let k = 0; k < 5; k++) {
        const y0 = h * (0.20 + k * 0.14);
        ctx2d.beginPath();
        ctx2d.moveTo(0, y0);
        ctx2d.lineTo(w * 0.5, y0 + 22);
        ctx2d.lineTo(w, y0);
        ctx2d.lineTo(w, y0 + 18);
        ctx2d.lineTo(w * 0.5, y0 + 40);
        ctx2d.lineTo(0, y0 + 18);
        ctx2d.closePath();
        ctx2d.fill();
      }
    } else if (colorway === 'deep_cobalt_glow') {
      ctx2d.strokeStyle = glowHex;
      ctx2d.lineWidth = 10;
      for (let k = 0; k < 4; k++) {
        const y0 = h * (0.24 + k * 0.16);
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.18, y0);
        ctx2d.lineTo(w * 0.5, y0 + 28);
        ctx2d.lineTo(w * 0.82, y0);
        ctx2d.stroke();
      }
    } else {
      ctx2d.strokeStyle = pal.stripe;
      ctx2d.lineWidth = 5;
      for (let row = 0; row < 7; row++) {
        for (let col = 0; col < 4; col++) {
          const cx = w * (0.18 + col * 0.22 + (row % 2) * 0.10);
          const cy = h * (0.18 + row * 0.11);
          ctx2d.beginPath();
          ctx2d.arc(cx, cy, 18, 0, Math.PI);
          ctx2d.stroke();
        }
      }
    }
    ctx2d.restore();
  }, { width: 256, height: 384, roughness: 0.26, metalness: 0.25 });

  mountSurfaceDecal('spoon_front_pattern', spoonMesh, matFrontPattern, [L.spoonW * 0.82, L.spoonLen * 0.84], {
    face: '+z',
    surfaceOffset: 0.0045 * S,
    conformToSurface: 'auto',
    parent: animGroup
  });

  const matBackStamp = makeCanvasDecal('mat_spoon_back_stamp', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#3E3326';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#E6B84C';
    ctx2d.lineWidth = 10;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, w * 0.42, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('3/4 OZ', w * 0.5, h * 0.42, w * 0.72);
    ctx2d.font = 'bold 20px sans-serif';
    ctx2d.fillText('COZY', w * 0.5, h * 0.68, w * 0.68);
  }, { width: 160, height: 160, clipCircle: true, roughness: 0.34, metalness: 0.42 });

  mountSurfaceDecal('spoon_back_stamp', spoonMesh, matBackStamp, [0.062 * S, 0.062 * S], {
    face: '-z',
    shape: 'circle',
    offsetUV: [0, -0.024 * S],
    surfaceOffset: 0.0045 * S,
    conformToSurface: 'auto',
    parent: animGroup
  });

  const dimpleGeo = new THREE.SphereGeometry(L.rDimple, 10, 6);
  for (const [di, dx, dy] of [
    [1, -0.22, 0.66], [2, 0.22, 0.66], [3, -0.26, 0.40], [4, 0.26, 0.40]
  ]) {
    const dimple = makeMesh(`spoon_back_dimple_${di}`, dimpleGeo, matBrass);
    dimple.position.set(dx * L.spoonW, L.spoonBotY + dy * L.spoonLen, -0.002 * S);
    dimple.scale.set(1.0, 1.25, 0.32);
    animGroup.add(dimple);
  }
  dimpleGeo.dispose();

  const eyeY = L.spoonBotY + L.spoonLen * 0.74;
  const eyeZ = 0.025 * S;
  const eyeBezelGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0], [L.rEye * 1.12, 0], [L.rEye * 1.12, 0.007 * S], [L.rEye * 0.90, 0.011 * S], [0, 0.009 * S]
  ], 14));
  const eyeBezel = markNamedPart(makeMesh('lure_eye_bezel', eyeBezelGeo, matBrass));
  eyeBezel.rotation.x = Math.PI * 0.5;
  eyeBezel.position.set(0, eyeY, eyeZ);
  animGroup.add(eyeBezel);
  eyeBezelGeo.dispose();

  const irisGeo = makeLatheProfile([
    [0, 0], [L.rEye * 0.86, 0], [L.rEye * 0.82, 0.007 * S], [0, 0.009 * S]
  ], 14);
  const eyeIris = makeMesh('lure_eye_iris', irisGeo, matGlow, false);
  eyeIris.rotation.x = Math.PI * 0.5;
  eyeIris.position.set(0, eyeY, eyeZ + 0.005 * S);
  animGroup.add(eyeIris);
  irisGeo.dispose();

  const pupilGeo = new THREE.SphereGeometry(L.rEye * 0.44, 10, 8);
  const eyePupil = makeMesh('lure_eye_pupil', pupilGeo, matPupil, false);
  eyePupil.scale.set(1.0, 1.0, 0.42);
  eyePupil.position.set(0, eyeY, eyeZ + 0.012 * S);
  animGroup.add(eyePupil);
  pupilGeo.dispose();

  const domeGeo = new THREE.SphereGeometry(L.rEye * 0.92, 12, 8, 0, Math.PI * 2, 0, Math.PI * 0.5);
  const eyeDome = makeMesh('lure_eye_dome', domeGeo, matEyeGlass, false);
  eyeDome.rotation.x = Math.PI * 0.5;
  eyeDome.scale.set(1.0, 0.65, 1.0);
  eyeDome.position.set(0, eyeY, eyeZ + 0.008 * S);
  animGroup.add(eyeDome);
  domeGeo.dispose();

  const swivelPivot = markNamedPart(mountPivotAtLocal('swivel_pivot', animGroup, [0, L.spoonTopY, spoonPath[stationCount][2]], {
    role: 'swivel_hinge',
    kind: 'rigid_pivot',
    order: 'YXZ',
    axes: ['x', 'y', 'z'],
    limitsDeg: { x: [-45, 45], y: [-180, 180], z: [-35, 35] },
    defaultOpenRatio: hookSwing
  }));
  const swivelOffset = makeOffsetGroup(swivelPivot, 'swivel_offset', {
    rot: [hookSwing * 0.22, 0, hookSwing * 0.14]
  });

  const splitRingGeo = bakeConvexEdgeHighlight(new THREE.TorusGeometry(L.rSplitRing, L.rSplitWire, 8, 16));
  const topSplitRing = markNamedPart(makeMesh('top_split_ring', splitRingGeo, matBrass));
  topSplitRing.rotation.y = Math.PI * 0.5;
  topSplitRing.position.set(0, 0.016 * S, 0);
  swivelOffset.add(topSplitRing);

  const beadGeo = new THREE.SphereGeometry(L.rBead, 12, 10);
  const attractorBead = markNamedPart(makeMesh('attractor_bead', beadGeo, matGlow, false));
  attractorBead.position.set(0, 0.044 * S, 0);
  swivelOffset.add(attractorBead);
  beadGeo.dispose();

  const swivelEyeGeo = bakeConvexEdgeHighlight(new THREE.TorusGeometry(0.012 * S, 0.004 * S, 8, 14));
  const swivelEyeBot = makeMesh('swivel_eye_bot', swivelEyeGeo, matBrass);
  swivelEyeBot.position.set(0, 0.036 * S, 0);
  swivelOffset.add(swivelEyeBot);

  const barrelGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0.055 * S], [0.008 * S, 0.055 * S], [0.013 * S, 0.064 * S],
    [0.015 * S, 0.080 * S], [0.013 * S, 0.096 * S], [0.008 * S, 0.104 * S], [0, 0.104 * S]
  ], 14));
  const barrelSwivel = markNamedPart(makeMesh('barrel_swivel_body', barrelGeo, matBrass));
  swivelOffset.add(barrelSwivel);
  barrelGeo.dispose();

  const swivelEyeTop = makeMesh('swivel_eye_top', swivelEyeGeo, matBrass);
  swivelEyeTop.rotation.y = Math.PI * 0.5;
  swivelEyeTop.position.set(0, 0.114 * S, 0);
  swivelOffset.add(swivelEyeTop);
  swivelEyeGeo.dispose();

  const hookPivot = markNamedPart(mountPivotAtLocal('hook_pivot', animGroup, [0, L.hookPivotY, spoonPath[0][2]], {
    role: 'hook_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x', 'z'],
    limitsDeg: { x: [-55, 55], z: [-45, 45] },
    defaultOpenRatio: hookSwing
  }));
  const hookOffset = makeOffsetGroup(hookPivot, 'hook_swing_offset', {
    rot: [hookSwing * 0.62, 0, hookSwing * 0.24]
  });

  const botSplitRing = markNamedPart(makeMesh('bot_split_ring', splitRingGeo, matBrass));
  botSplitRing.rotation.y = Math.PI * 0.5;
  botSplitRing.position.set(0, -0.016 * S, 0);
  hookOffset.add(botSplitRing);
  splitRingGeo.dispose();

  const hookEyeGeo = bakeConvexEdgeHighlight(new THREE.TorusGeometry(L.rHookEye, L.rHookWire * 0.85, 8, 14));
  const trebleEye = markNamedPart(makeMesh('treble_eye', hookEyeGeo, matSteel));
  trebleEye.position.set(0, -0.044 * S, 0);
  hookOffset.add(trebleEye);
  hookEyeGeo.dispose();

  const shankGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, -0.146 * S], [0.0115 * S, -0.140 * S], [0.0095 * S, -0.095 * S],
    [0.0085 * S, -0.054 * S], [0, -0.052 * S]
  ], 12));
  const trebleShank = markNamedPart(makeMesh('treble_shank', shankGeo, matSteel));
  hookOffset.add(trebleShank);
  shankGeo.dispose();

  const shankCollarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, -0.072 * S], [0.013 * S, -0.072 * S], [0.013 * S, -0.056 * S], [0, -0.056 * S]
  ], 12));
  hookOffset.add(makeMesh('treble_shank_collar', shankCollarGeo, matBrass));
  shankCollarGeo.dispose();

  for (let i = 0; i < 3; i++) {
    const ang = (i * 2 * Math.PI) / 3;
    const c = Math.sin(ang);
    const z = Math.cos(ang);
    const prongPts = [
      [0, -0.132 * S, 0],
      [c * 0.012 * S, -0.164 * S, z * 0.012 * S],
      [c * 0.032 * S, -0.178 * S, z * 0.032 * S],
      [c * 0.054 * S, -0.162 * S, z * 0.054 * S],
      [c * 0.060 * S, -0.130 * S, z * 0.060 * S],
      [c * 0.054 * S, -0.096 * S, z * 0.054 * S]
    ];
    const prongRadii = [L.rHookWire * 1.05, L.rHookWire, L.rHookWire, L.rHookWire * 0.92, L.rHookWire * 0.72, 0.0018 * S];
    const prongGeo = bakeConvexEdgeHighlight(makeTaperedTube(prongPts, prongRadii, 16, 8));
    hookOffset.add(markNamedPart(makeMesh(`treble_prong_${i + 1}`, prongGeo, matSteel)));
    prongGeo.dispose();

    const barbPts = [
      [c * 0.055 * S, -0.106 * S, z * 0.055 * S],
      [c * 0.044 * S, -0.118 * S, z * 0.044 * S],
      [c * 0.038 * S, -0.125 * S, z * 0.038 * S]
    ];
    const barbGeo = bakeConvexEdgeHighlight(makeTaperedTube(barbPts, [0.0042 * S, 0.0032 * S, 0.0014 * S], 6, 6));
    hookOffset.add(makeMesh(`treble_barb_${i + 1}`, barbGeo, matSteel));
    barbGeo.dispose();
  }

  if (hasFeatherTeaser) {
    const wrapGeo = makeLatheProfile([
      [0, -0.104 * S], [0.014 * S, -0.104 * S], [0.0165 * S, -0.088 * S],
      [0.0145 * S, -0.068 * S], [0, -0.068 * S]
    ], 12);
    hookOffset.add(markNamedPart(makeMesh('teaser_thread_wrap', wrapGeo, matFeather)));
    wrapGeo.dispose();

    for (let i = 0; i < 3; i++) {
      const ang = (i * 2 * Math.PI) / 3 + Math.PI / 3;
      const featherGeo = makeFeatherGeo(0.112 * S, 0.032 * S, 0.006 * S, {
        segL: 6, ringPts: 6, droop: 0.014 * S, side: i % 2 === 0 ? 'l' : 'r', style: 'avian_organic'
      });
      const feather = markNamedPart(makeMesh(`teaser_feather_${i + 1}`, featherGeo, matFeather));
      feather.position.set(0, -0.076 * S, 0);
      feather.rotation.set(Math.PI * 0.42 + (rand() - 0.5) * 0.06, ang, (rand() - 0.5) * 0.08);
      hookOffset.add(feather);
      featherGeo.dispose();

      const c = Math.sin(ang);
      const z = Math.cos(ang);
      const tinselPts = [
        [c * 0.008 * S, -0.080 * S, z * 0.008 * S],
        [c * 0.024 * S, -0.128 * S, z * 0.024 * S],
        [c * 0.034 * S, -0.172 * S, z * 0.034 * S]
      ];
      const tinselGeo = makeTaperedTube(tinselPts, [0.004 * S, 0.003 * S, 0.0015 * S], 10, 4, { profile: 'ribbon', aspect: 0.3 });
      hookOffset.add(makeMesh(`teaser_tinsel_${i + 1}`, tinselGeo, matTinsel));
      tinselGeo.dispose();
    }
  }

  addSocket('line_tie', swivelOffset, [0, 0.118 * S, 0], [0, 0, 0], {
    provides: 'pickup',
    accepts: ['vfx_trail', 'vfx_status']
  });
  addSocket('pickup_center', animGroup, [0, L.spoonBotY + L.spoonLen * 0.5, 0], [0, 0, 0], {
    provides: 'pickup'
  });
  addSocket('hook_tip_fx', hookOffset, [0, -0.145 * S, 0], [0, 0, 0], {
    accepts: ['vfx_status', 'vfx_impact']
  });
  addAutoCollider(animGroup, {
    name: 'col_spoon_lure',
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