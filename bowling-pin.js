// Asset: bowling_pin | Pack: casual_minigame_pack | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: static_diorama | Stylized Vinyl Alley Pin

export const meta = {
  id: 'bowling_pin',
  name: 'Stylized Bowling Pin',
  pack: 'casual_minigame_pack',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.22,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'knockdown_target', 'customizable_colorway', 'cosmic_night_glow'],
  sceneTags: ['bowling', 'pin', 'arcade', 'minigame', 'sports', 'alley', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Top crown center of the bowling pin for status markers or stackable mini-props',
    slot_1: 'Front belly impact point for strike hit-spark VFX'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'classic_alley',
      options: ['classic_alley', 'cosmic_neon', 'golden_trophy']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    pinHeight: {
      type: 'number',
      group: 'proportion',
      default: 0.48,
      min: 0.38,
      max: 0.62,
      step: 0.02
    },
    hasBasePlinth: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasNeonCollar: {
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
      min: 0.8,
      max: 1.4,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Classic Alley Pin',
      values: { colorway: 'classic_alley', accentColor: '', pinHeight: 0.48, hasBasePlinth: true, hasNeonCollar: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Practice Pin',
      values: { colorway: 'classic_alley', accentColor: '', pinHeight: 0.38, hasBasePlinth: false, hasNeonCollar: false, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Grand Trophy Pin',
      values: { colorway: 'golden_trophy', accentColor: '', pinHeight: 0.62, hasBasePlinth: true, hasNeonCollar: true, nightMode: false, scale: 1.3 }
    },
    night_or_state: {
      label: 'Cosmic Neon Pin',
      values: { colorway: 'cosmic_neon', accentColor: '#00E5FF', pinHeight: 0.50, hasBasePlinth: true, hasNeonCollar: true, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Standalone Championship Pin',
      values: { colorway: 'golden_trophy', accentColor: '#FF9E2C', pinHeight: 0.54, hasBasePlinth: false, hasNeonCollar: true, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'bowling_ball',
    'bowling_lane_track',
    'bowling_ball_rack',
    'arcade_score_monitor'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, lodSeg, strictLayout,
    inferSpatialPropRoleProfile,
    makeGroup, makeMat, makeMesh, makeRoundedBox, makeLatheProfile,
    makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['classic_alley', 'cosmic_neon', 'golden_trophy'], 'classic_alley');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const pinHeight = clamp(options.pinHeight, 0.38, 0.62, 0.48);
  const hasBasePlinth = options.hasBasePlinth !== undefined ? Boolean(options.hasBasePlinth) : true;
  const hasNeonCollar = options.hasNeonCollar !== undefined ? Boolean(options.hasNeonCollar) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.8, 1.4, 1.0);

  setAppliedOptions({
    colorway, accentColor, pinHeight, hasBasePlinth, hasNeonCollar, nightMode, scale: scaleVal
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
    classic_alley: {
      body: '#FAF5EB',
      stripe: '#D6303E',
      rubber: '#2E343D',
      wood: '#A97542',
      metal: '#D4A24C',
      neon: '#00E5FF',
      crestBg: '#B82534',
      crestInk: '#FFF6E5'
    },
    cosmic_neon: {
      body: '#252B3B',
      stripe: '#FF3B6B',
      rubber: '#1A1E28',
      wood: '#3E4658',
      metal: '#B8C4D0',
      neon: '#00E5FF',
      crestBg: '#1E2434',
      crestInk: '#00E5FF'
    },
    golden_trophy: {
      body: '#FFF2CC',
      stripe: '#2F6FD6',
      rubber: '#3C322A',
      wood: '#7A4E2A',
      metal: '#E6B84C',
      neon: '#FF9E2C',
      crestBg: '#244F9E',
      crestInk: '#FFE38A'
    }
  };

  const pal = PALETTES[colorway] || PALETTES.classic_alley;
  const neonHex = resolveHex(accentColor, pal.neon);

  const S = scaleVal;
  const pinH = pinHeight * S;
  const rBase = pinH * 0.098;
  const rBelly = pinH * 0.176;
  const rNeck = pinH * 0.070;
  const rHead = pinH * 0.108;
  const plinthH = hasBasePlinth ? 0.038 * S : 0;
  const rPlinth = rBelly * 1.48;
  const pinBaseY = hasBasePlinth ? plinthH - 0.004 * S : 0;

  const L = strictLayout({
    S,
    pinH,
    rBase,
    rBelly,
    rNeck,
    rHead,
    plinthH,
    rPlinth,
    pinBaseY,
    hasBasePlinth,
    hasNeonCollar
  });

  const profileStops = [
    [0.000, L.rBase * 0.92],
    [0.018, L.rBase],
    [0.075, L.rBase * 1.18],
    [0.165, L.rBelly * 0.80],
    [0.275, L.rBelly * 0.97],
    [0.355, L.rBelly],
    [0.435, L.rBelly * 0.94],
    [0.535, L.rBelly * 0.72],
    [0.630, L.rNeck * 1.16],
    [0.715, L.rNeck],
    [0.785, L.rNeck * 1.10],
    [0.855, L.rHead * 0.96],
    [0.905, L.rHead],
    [0.952, L.rHead * 0.84],
    [0.984, L.rHead * 0.46],
    [1.000, 0]
  ];

  const evalPinRadius = (t) => {
    const u = Math.max(0, Math.min(1, t));
    for (let i = 0; i < profileStops.length - 1; i += 1) {
      const [t0, r0] = profileStops[i];
      const [t1, r1] = profileStops[i + 1];
      if (u >= t0 && u <= t1) {
        const f = t1 > t0 ? (u - t0) / (t1 - t0) : 0;
        return r0 + (r1 - r0) * f;
      }
    }
    return 0;
  };

  const makeConformedBandGeo = (tStart, tEnd, radialOffset, steps = 5, radialSeg = 26) => {
    const pts = [];
    const rBotInner = Math.max(0.002 * S, evalPinRadius(tStart) - 0.0015 * S);
    const rTopInner = Math.max(0.002 * S, evalPinRadius(tEnd) - 0.0015 * S);
    pts.push([rBotInner, tStart * L.pinH]);
    for (let i = 0; i <= steps; i += 1) {
      const f = i / steps;
      const t = tStart + (tEnd - tStart) * f;
      const lip = Math.sin(f * Math.PI) * 0.0012 * S;
      pts.push([evalPinRadius(t) + radialOffset + lip, t * L.pinH]);
    }
    pts.push([rTopInner, tEnd * L.pinH]);
    return makeLatheProfile(pts, lodSeg(radialSeg, 14), null, 40);
  };

  const matBody = makeMat('mat_pin_body', 'primary_surface', {
    color: pal.body,
    roughness: 0.24,
    metalness: 0.04,
    clearcoat: 0.65,
    clearcoatRoughness: 0.14,
    weathering: roleProfile.weatheringPreset
  });

  const matStripe = makeMat('mat_pin_stripe', 'cloth_accent', {
    color: pal.stripe,
    roughness: 0.28,
    metalness: 0.06,
    clearcoat: 0.45,
    clearcoatRoughness: 0.18
  });

  const matRubber = makeMat('mat_pin_rubber', 'secondary_trim', {
    color: pal.rubber,
    roughness: 0.84,
    metalness: 0.02,
    microTexture: true,
    microKind: 'rubber'
  });

  const matWood = makeMat('mat_plinth_wood', 'wood_natural', {
    color: pal.wood,
    roughness: 0.68,
    metalness: 0.02,
    weathering: 'subtle'
  });

  const matMetal = makeMat('mat_pin_metal', 'metal_hardware', {
    color: pal.metal,
    roughness: 0.28,
    metalness: 0.56,
    hdrMetalness: 0.90
  });

  const matNeon = makeMat('mat_pin_neon', 'emissive_core', {
    color: neonHex,
    roughness: 0.14,
    metalness: 0.12,
    emissive: neonHex,
    emissiveIntensity: nightMode ? 1.45 : 0.16,
    dayEmissive: neonHex,
    dayEmissiveIntensity: 0.16,
    nightEmissive: neonHex,
    nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.classic_alley;
    const nHex = rHex(applied.accentColor, p.neon);
    if (matByName.mat_pin_body) matByName.mat_pin_body.color.set(p.body);
    if (matByName.mat_pin_stripe) matByName.mat_pin_stripe.color.set(p.stripe);
    if (matByName.mat_pin_rubber) matByName.mat_pin_rubber.color.set(p.rubber);
    if (matByName.mat_plinth_wood) matByName.mat_plinth_wood.color.set(p.wood);
    if (matByName.mat_pin_metal) matByName.mat_pin_metal.color.set(p.metal);
    if (matByName.mat_pin_neon) {
      matByName.mat_pin_neon.color.set(nHex);
      setDayEmissive(matByName.mat_pin_neon, nHex, 0.16);
      setNightEmissive(matByName.mat_pin_neon, nHex, 1.45);
    }
  });

  const pinGroup = markNamedPart(makeGroup('pin_assembly'));
  pinGroup.position.set(0, L.pinBaseY, 0);
  animGroup.add(pinGroup);

  const bodyPairs = [[0, 0]];
  for (const [t, r] of profileStops) {
    bodyPairs.push([r, t * L.pinH]);
  }
  const bodyGeo = makeLatheProfile(bodyPairs, lodSeg(28, 16), null, 48);
  const bodyMesh = markNamedPart(makeMesh('pin_body', bodyGeo, matBody));
  pinGroup.add(bodyMesh);
  bodyGeo.dispose();

  const bumperGeo = makeConformedBandGeo(0.008, 0.072, 0.0045 * S, 4, 24);
  const bumperMesh = markNamedPart(makeMesh('pin_base_bumper', bumperGeo, matRubber));
  pinGroup.add(bumperMesh);
  bumperGeo.dispose();

  const baseTrimGeo = makeConformedBandGeo(0.070, 0.092, 0.0032 * S, 3, 24);
  const baseTrimMesh = makeMesh('pin_base_trim_ring', baseTrimGeo, matMetal);
  pinGroup.add(baseTrimMesh);
  baseTrimGeo.dispose();

  const lugGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.012 * S, 0.022 * S, 0.014 * S, 0.003 * S, 1, 2.4));
  const rLugOrbit = evalPinRadius(0.04) + 0.003 * S;
  for (let i = 0; i < 6; i += 1) {
    const ang = (i / 6) * Math.PI * 2;
    const lug = makeMesh(`pin_base_lug_${i + 1}`, lugGeo, matRubber);
    lug.position.set(Math.sin(ang) * rLugOrbit, 0.040 * L.pinH, Math.cos(ang) * rLugOrbit);
    lug.rotation.y = ang;
    pinGroup.add(lug);
  }
  lugGeo.dispose();

  const lowerStripeGeo = makeConformedBandGeo(0.650, 0.692, 0.0028 * S, 4, 24);
  const lowerStripe = markNamedPart(makeMesh('pin_neck_band_lower', lowerStripeGeo, matStripe));
  pinGroup.add(lowerStripe);
  lowerStripeGeo.dispose();

  const upperStripeGeo = makeConformedBandGeo(0.735, 0.778, 0.0028 * S, 4, 24);
  const upperStripe = markNamedPart(makeMesh('pin_neck_band_upper', upperStripeGeo, matStripe));
  pinGroup.add(upperStripe);
  upperStripeGeo.dispose();

  const lowerTrimGeo = makeConformedBandGeo(0.642, 0.652, 0.0036 * S, 2, 24);
  const lowerTrim = makeMesh('pin_neck_trim_lower', lowerTrimGeo, matMetal);
  pinGroup.add(lowerTrim);
  lowerTrimGeo.dispose();

  const upperTrimGeo = makeConformedBandGeo(0.776, 0.786, 0.0036 * S, 2, 24);
  const upperTrim = makeMesh('pin_neck_trim_upper', upperTrimGeo, matMetal);
  pinGroup.add(upperTrim);
  upperTrimGeo.dispose();

  const bellyBandGeo = makeConformedBandGeo(0.515, 0.542, 0.0025 * S, 3, 24);
  const bellyBand = makeMesh('pin_shoulder_band', bellyBandGeo, matMetal);
  pinGroup.add(bellyBand);
  bellyBandGeo.dispose();

  const crownBezelGeo = makeLatheProfile([
    [0, 0],
    [L.rHead * 0.42, 0],
    [L.rHead * 0.42, 0.008 * S],
    [L.rHead * 0.34, 0.013 * S],
    [L.rHead * 0.22, 0.013 * S],
    [L.rHead * 0.20, 0.006 * S],
    [0, 0.006 * S]
  ], lodSeg(20, 12), null, 36);
  const crownBezel = markNamedPart(makeMesh('pin_crown_bezel', crownBezelGeo, matMetal));
  crownBezel.position.set(0, L.pinH - 0.006 * S, 0);
  pinGroup.add(crownBezel);
  crownBezelGeo.dispose();

  const crownGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.011 * S, 0)));
  const crownGem = makeMesh('pin_crown_gem', crownGemGeo, matNeon, false);
  crownGem.position.set(0, L.pinH + 0.006 * S, 0);
  crownGem.scale.set(1.0, 0.72, 1.0);
  pinGroup.add(crownGem);
  crownGemGeo.dispose();

  const matFrontCrest = makeCanvasDecal('mat_pin_front_crest', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    const rad = w * 0.46;
    ctx2d.fillStyle = pal.crestBg;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rad, 0, Math.PI * 2);
    ctx2d.fill();

    ctx2d.strokeStyle = pal.metal;
    ctx2d.lineWidth = 14;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rad - 10, 0, Math.PI * 2);
    ctx2d.stroke();

    ctx2d.fillStyle = pal.crestInk;
    ctx2d.beginPath();
    for (let i = 0; i < 10; i += 1) {
      const rStar = i % 2 === 0 ? 48 : 20;
      const a = -Math.PI * 0.5 + (i * Math.PI) / 5;
      const sx = cx + Math.cos(a) * rStar;
      const sy = cy - 42 + Math.sin(a) * rStar;
      if (i === 0) ctx2d.moveTo(sx, sy);
      else ctx2d.lineTo(sx, sy);
    }
    ctx2d.closePath();
    ctx2d.fill();

    ctx2d.fillStyle = pal.crestInk;
    ctx2d.font = 'bold 42px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('STRIKE', cx, cy + 42, w * 0.68);
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.fillText('PRO 10', cx, cy + 84, w * 0.55);
  }, { width: 256, height: 256, clipCircle: true, roughness: 0.28, metalness: 0.15 });

  mountSurfaceDecal('pin_front_emblem', bodyMesh, matFrontCrest, [L.rBelly * 1.18, L.rBelly * 1.18], {
    face: '+z',
    shape: 'circle',
    offsetUV: [0, -0.145 * L.pinH],
    surfaceOffset: 0.0045 * S,
    conformToSurface: 'auto',
    parent: pinGroup
  });

  const matBackStamp = makeCanvasDecal('mat_pin_back_stamp', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    const rad = w * 0.44;
    ctx2d.fillStyle = pal.rubber;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rad, 0, Math.PI * 2);
    ctx2d.fill();

    ctx2d.strokeStyle = pal.metal;
    ctx2d.lineWidth = 8;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rad - 8, 0, Math.PI * 2);
    ctx2d.stroke();

    ctx2d.fillStyle = pal.crestInk;
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('ALLEY', cx, cy - 18, w * 0.64);
    ctx2d.font = 'bold 28px sans-serif';
    ctx2d.fillText('NO. 10', cx, cy + 24, w * 0.60);
  }, { width: 192, height: 192, clipCircle: true, roughness: 0.42, metalness: 0.18 });

  mountSurfaceDecal('pin_back_stamp', bodyMesh, matBackStamp, [L.rBelly * 0.78, L.rBelly * 0.78], {
    face: '-z',
    shape: 'circle',
    offsetUV: [0, -0.145 * L.pinH],
    surfaceOffset: 0.0045 * S,
    conformToSurface: 'auto',
    parent: pinGroup
  });

  if (L.hasNeonCollar) {
    const rCollar = evalPinRadius(0.714) + 0.0055 * S;
    const neonCollarGeo = new THREE.TorusGeometry(rCollar, 0.0048 * S, 8, lodSeg(24, 14));
    const neonCollar = markNamedPart(makeMesh('pin_neon_collar', neonCollarGeo, matNeon, false));
    neonCollar.rotation.x = Math.PI * 0.5;
    neonCollar.position.set(0, 0.714 * L.pinH, 0);
    pinGroup.add(neonCollar);
    neonCollarGeo.dispose();

    const clipGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.010 * S, 0.015 * S, 0.010 * S, 0.0025 * S, 1, 2.5));
    for (let i = 0; i < 4; i += 1) {
      const ang = (i / 4) * Math.PI * 2 + Math.PI * 0.25;
      const clip = makeMesh(`pin_collar_clip_${i + 1}`, clipGeo, matMetal);
      clip.position.set(Math.sin(ang) * rCollar, 0.714 * L.pinH, Math.cos(ang) * rCollar);
      clip.rotation.y = ang;
      pinGroup.add(clip);
    }
    clipGeo.dispose();
  }

  if (L.hasBasePlinth) {
    const plinthGroup = markNamedPart(makeGroup('pin_plinth_assembly'));
    animGroup.add(plinthGroup);

    const plinthGeo = makeLatheProfile([
      [0, 0],
      [L.rPlinth * 0.96, 0],
      [L.rPlinth, 0.006 * S],
      [L.rPlinth, L.plinthH - 0.007 * S],
      [L.rPlinth * 0.94, L.plinthH],
      [0, L.plinthH]
    ], lodSeg(28, 16), null, 40);
    const plinthMesh = markNamedPart(makeMesh('pin_spotter_plinth', plinthGeo, matWood));
    plinthGroup.add(plinthMesh);
    plinthGeo.dispose();

    const rimGeo = makeLatheProfile([
      [L.rPlinth * 0.95, 0.005 * S],
      [L.rPlinth + 0.005 * S, 0.007 * S],
      [L.rPlinth + 0.005 * S, L.plinthH - 0.008 * S],
      [L.rPlinth * 0.95, L.plinthH - 0.005 * S]
    ], lodSeg(28, 16), null, 36);
    const rimMesh = makeMesh('pin_plinth_rim', rimGeo, matMetal);
    plinthGroup.add(rimMesh);
    rimGeo.dispose();

    const rPlinthNeon = L.rPlinth * 0.78;
    const plinthNeonGeo = new THREE.TorusGeometry(rPlinthNeon, 0.0042 * S, 8, lodSeg(28, 16));
    const plinthNeon = makeMesh('pin_plinth_neon_ring', plinthNeonGeo, matNeon, false);
    plinthNeon.rotation.x = Math.PI * 0.5;
    plinthNeon.position.set(0, L.plinthH + 0.001 * S, 0);
    plinthGroup.add(plinthNeon);
    plinthNeonGeo.dispose();

    const bracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.024 * S, L.plinthH * 0.72, 0.018 * S, 0.004 * S, 1, 2.6));
    const rivetGeo = new THREE.SphereGeometry(0.0045 * S, 8, 6);
    for (let i = 0; i < 4; i += 1) {
      const ang = (i / 4) * Math.PI * 2;
      const brk = makeMesh(`pin_plinth_bracket_${i + 1}`, bracketGeo, matMetal);
      brk.position.set(Math.sin(ang) * (L.rPlinth + 0.001 * S), L.plinthH * 0.48, Math.cos(ang) * (L.rPlinth + 0.001 * S));
      brk.rotation.y = ang;
      plinthGroup.add(brk);

      const riv = makeMesh(`pin_plinth_rivet_${i + 1}`, rivetGeo, matRubber);
      riv.position.set(Math.sin(ang) * (L.rPlinth * 0.88), L.plinthH + 0.002 * S, Math.cos(ang) * (L.rPlinth * 0.88));
      plinthGroup.add(riv);
    }
    bracketGeo.dispose();
    rivetGeo.dispose();

    addAutoCollider(plinthGroup, {
      name: 'col_pin_plinth',
      type: 'box',
      parentNode: plinthGroup,
      layer: 'prop'
    });
  }

  addSocket('top_stack', pinGroup, [0, L.pinH + 0.012 * S, 0], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });
  addSocket('slot_1', pinGroup, [0, L.pinH * 0.355, L.rBelly + 0.006 * S], [0, 0, 0], {
    accepts: ['vfx_impact', 'vfx_status']
  });

  addAutoCollider(pinGroup, {
    name: 'col_bowling_pin',
    type: 'capsule',
    axis: 'y',
    parentNode: pinGroup,
    layer: 'prop'
  });

  return finalizeAsset({
    id: meta.id,
    pack: meta.pack,
    archetype: meta.archetype,
    rigClass: meta.rigClass,
    pivot: meta.pivot,
    shading: meta.shading,
    alignMode: 'auto-bottom',
    rigMetrics: {}
  });
}