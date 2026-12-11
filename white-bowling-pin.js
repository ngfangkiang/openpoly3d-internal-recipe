// Asset: white_bowling_pin | Pack: casual_minigame_pack | OpenPoly3D V1.0 Recipe
// Stylized vinyl-chibi white bowling pin with curved neck stripes, nylon base, decals & optional lane spot plinth.

export const meta = {
  id: 'white_bowling_pin',
  name: 'White Bowling Pin',
  pack: 'casual_minigame_pack',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.22,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'knockdown_target', 'physics_prop', 'customizable_colorway'],
  sceneTags: ['bowling', 'pin', 'arcade', 'minigame', 'sports', 'casual', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Crown apex of the bowling pin for party hats, status icons, or strike effects',
    impact_front: 'Front belly impact zone (+Z) for bowling ball collision VFX',
    base_mount: 'Bottom-center floor anchor for lane pinsetter spots or ground halos'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'classic_white',
      options: ['classic_white', 'cosmic_neon', 'retro_ivory']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    pinHeight: {
      type: 'number',
      group: 'proportion',
      default: 0.52,
      min: 0.38,
      max: 0.72,
      step: 0.02
    },
    stripeCount: {
      type: 'number',
      group: 'structure',
      default: 2,
      min: 1,
      max: 3,
      step: 1
    },
    hasLaneSpotBase: {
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
      max: 1.4,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Classic Alley Pin',
      values: { colorway: 'classic_white', accentColor: '', pinHeight: 0.52, stripeCount: 2, hasLaneSpotBase: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Standalone Pin',
      values: { colorway: 'retro_ivory', accentColor: '', pinHeight: 0.38, stripeCount: 1, hasLaneSpotBase: false, nightMode: false, scale: 0.8 }
    },
    grand_max: {
      label: 'Championship Gold Pin',
      values: { colorway: 'classic_white', accentColor: '#D4A24C', pinHeight: 0.72, stripeCount: 3, hasLaneSpotBase: true, nightMode: false, scale: 1.3 }
    },
    night_or_state: {
      label: 'Cosmic Glow Pin',
      values: { colorway: 'cosmic_neon', accentColor: '#00E5FF', pinHeight: 0.56, stripeCount: 2, hasLaneSpotBase: true, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Tall Vintage League Pin',
      values: { colorway: 'retro_ivory', accentColor: '#2F6FD6', pinHeight: 0.62, stripeCount: 3, hasLaneSpotBase: false, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'glossy_bowling_ball',
    'bowling_ball_return_rack',
    'arcade_lane_bumper_rail',
    'retro_bowling_scoreboard'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, clampInt, pick, resolveHex, lodSeg, strictLayout,
    inferSpatialPropRoleProfile,
    makeMat, makeMesh, makeLatheProfile, makeRoundedBox, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['classic_white', 'cosmic_neon', 'retro_ivory'], 'classic_white');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const pinHeight = clamp(options.pinHeight, 0.38, 0.72, 0.52);
  const stripeCount = clampInt(options.stripeCount, 1, 3, 2);
  const hasLaneSpotBase = options.hasLaneSpotBase !== undefined ? Boolean(options.hasLaneSpotBase) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.4, 1.0);

  setAppliedOptions({
    colorway, accentColor, pinHeight, stripeCount, hasLaneSpotBase, nightMode, scale: scaleVal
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
    classic_white: { body: '#F7F8FA', stripe: '#C93B4B', nylon: '#2D323A', brass: '#D4A24C', wood: '#C48D52', glow: '#FF3B6B' },
    cosmic_neon:   { body: '#F0F6FF', stripe: '#2F6FD6', nylon: '#232834', brass: '#B8C4D0', wood: '#525964', glow: '#00E5FF' },
    retro_ivory:   { body: '#FAF3E3', stripe: '#C93B4B', nylon: '#3D352E', brass: '#D4A24C', wood: '#9C6B3F', glow: '#FF9E2C' }
  };
  const pal = PALETTES[colorway] || PALETTES.classic_white;
  const stripeHex = resolveHex(accentColor, pal.stripe);
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const pinH = pinHeight * S;
  const plinthH = hasLaneSpotBase ? 0.032 * S : 0;
  const pinBaseY = hasLaneSpotBase ? plinthH - 0.004 * S : 0;
  const pinTopY = pinBaseY + pinH;
  const rBase = 0.092 * pinH;
  const rBelly = 0.180 * pinH;
  const rNeck = 0.068 * pinH;
  const rHead = 0.096 * pinH;
  const rPlinth = Math.max(rBelly * 1.48, 0.145 * S);
  const bellyY = pinBaseY + pinH * 0.34;
  const neckY = pinBaseY + pinH * 0.72;
  const headY = pinBaseY + pinH * 0.91;

  const L = strictLayout({
    S, pinH, plinthH, pinBaseY, pinTopY,
    rBase, rBelly, rNeck, rHead, rPlinth,
    bellyY, neckY, headY, stripeCount, hasLaneSpotBase
  });

  const matLacquer = makeMat('mat_pin_lacquer', 'primary_surface', {
    color: pal.body,
    roughness: 0.16,
    metalness: 0.04,
    clearcoat: 0.75,
    clearcoatRoughness: 0.12,
    surfaceFinish: 'glossy',
    weathering: roleProfile.weatheringPreset || 'none'
  });
  const matStripe = makeMat('mat_pin_stripe', 'secondary_trim', {
    color: stripeHex,
    roughness: 0.22,
    metalness: 0.06,
    clearcoat: 0.62,
    clearcoatRoughness: 0.16,
    surfaceFinish: 'glossy'
  });
  const matNylon = makeMat('mat_pin_nylon', 'secondary_trim', {
    color: pal.nylon,
    roughness: 0.84,
    metalness: 0.02,
    microTexture: true,
    microKind: 'rubber',
    normalScale: 0.45
  });
  const matBrass = makeMat('mat_pin_brass', 'metal_hardware', {
    color: pal.brass,
    roughness: 0.28,
    metalness: 0.56,
    hdrMetalness: 0.90
  });
  const matWood = makeMat('mat_lane_wood', 'wood_natural', {
    color: pal.wood,
    roughness: 0.72,
    metalness: 0.02,
    microTexture: true,
    microKind: 'wood',
    normalScale: 0.55
  });
  const matGlow = makeMat('mat_pin_glow', 'emissive_core', {
    color: glowHex,
    roughness: 0.14,
    metalness: 0.10,
    emissive: glowHex,
    emissiveIntensity: nightMode ? 1.45 : 0.14,
    dayEmissive: glowHex,
    dayEmissiveIntensity: 0.14,
    nightEmissive: glowHex,
    nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.classic_white;
    const sHex = rHex(applied.accentColor, p.stripe);
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_pin_lacquer) matByName.mat_pin_lacquer.color.set(p.body);
    if (matByName.mat_pin_stripe) matByName.mat_pin_stripe.color.set(sHex);
    if (matByName.mat_pin_nylon) matByName.mat_pin_nylon.color.set(p.nylon);
    if (matByName.mat_pin_brass) matByName.mat_pin_brass.color.set(p.brass);
    if (matByName.mat_lane_wood) matByName.mat_lane_wood.color.set(p.wood);
    if (matByName.mat_pin_glow) {
      matByName.mat_pin_glow.color.set(gHex);
      setDayEmissive(matByName.mat_pin_glow, gHex, 0.14);
      setNightEmissive(matByName.mat_pin_glow, gHex, 1.45);
    }
  });

  const PROFILE_STATIONS = [
    [0.00, 0.092],
    [0.04, 0.102],
    [0.10, 0.124],
    [0.18, 0.156],
    [0.26, 0.175],
    [0.34, 0.180],
    [0.42, 0.171],
    [0.50, 0.144],
    [0.58, 0.108],
    [0.65, 0.080],
    [0.72, 0.068],
    [0.78, 0.072],
    [0.84, 0.086],
    [0.90, 0.096],
    [0.95, 0.084],
    [0.985, 0.052],
    [1.00, 0.000]
  ];

  const evalPinRadius = (u) => {
    const t = Math.max(0, Math.min(1, u));
    for (let i = 0; i < PROFILE_STATIONS.length - 1; i++) {
      const [u0, r0] = PROFILE_STATIONS[i];
      const [u1, r1] = PROFILE_STATIONS[i + 1];
      if (t >= u0 && t <= u1) {
        const f = u1 > u0 ? (t - u0) / (u1 - u0) : 0;
        return (r0 + (r1 - r0) * f) * L.pinH;
      }
    }
    return 0;
  };

  const makeConformedBandGeo = (uBot, uTop, radialOffset, segs) => {
    const steps = 4;
    const pts = [];
    const rBotInner = Math.max(0.002 * L.S, evalPinRadius(uBot) - 0.004 * L.S);
    const rTopInner = Math.max(0.002 * L.S, evalPinRadius(uTop) - 0.004 * L.S);
    pts.push([0, L.pinBaseY + uBot * L.pinH]);
    pts.push([rBotInner, L.pinBaseY + uBot * L.pinH]);
    for (let i = 0; i <= steps; i++) {
      const u = uBot + (uTop - uBot) * (i / steps);
      const bevelScale = (i === 0 || i === steps) ? 0.65 : 1.0;
      pts.push([evalPinRadius(u) + radialOffset * bevelScale, L.pinBaseY + u * L.pinH]);
    }
    pts.push([rTopInner, L.pinBaseY + uTop * L.pinH]);
    pts.push([0, L.pinBaseY + uTop * L.pinH]);
    return makeLatheProfile(pts, segs);
  };

  const radialSeg = lodSeg(28, 16);
  const trimSeg = lodSeg(24, 14);

  // 1. Primary Watertight White Bowling Pin Body
  const bodyPairs = [[0, L.pinBaseY]];
  for (const [u, rFrac] of PROFILE_STATIONS) {
    bodyPairs.push([rFrac * L.pinH, L.pinBaseY + u * L.pinH]);
  }
  const bodyGeo = makeLatheProfile(bodyPairs, radialSeg);
  const bodyMesh = markNamedPart(makeMesh('pin_body_core', bodyGeo, matLacquer));
  animGroup.add(bodyMesh);
  bodyGeo.dispose();

  // 2. Base Nylon Shock-Absorber Ring & Underside Weight Plug
  const nylonGeo = makeConformedBandGeo(0.0, 0.055, 0.0042 * L.S, trimSeg);
  const nylonMesh = markNamedPart(makeMesh('pin_base_nylon_ring', nylonGeo, matNylon));
  animGroup.add(nylonMesh);
  nylonGeo.dispose();

  const plugGeo = makeLatheProfile([
    [0, L.pinBaseY + 0.001 * L.S],
    [L.rBase * 0.56, L.pinBaseY + 0.001 * L.S],
    [L.rBase * 0.52, L.pinBaseY + 0.012 * L.S],
    [0, L.pinBaseY + 0.012 * L.S]
  ], lodSeg(16, 10));
  const plugMesh = makeMesh('pin_base_weight_plug', plugGeo, matBrass, false);
  animGroup.add(plugMesh);
  plugGeo.dispose();

  // 3. Base Perimeter Bumper Studs (4 chunky micro-accents on nylon ring)
  const rStud = 0.0055 * L.S;
  const studGeo = new THREE.SphereGeometry(rStud, 8, 6);
  const studY = L.pinBaseY + 0.028 * L.pinH;
  const rStudOrbit = evalPinRadius(0.028) + 0.0038 * L.S;
  for (let i = 0; i < 4; i++) {
    const ang = (i * Math.PI * 0.5) + Math.PI * 0.25;
    const stud = makeMesh(`pin_base_stud_${i + 1}`, studGeo, matBrass, false);
    stud.position.set(Math.sin(ang) * rStudOrbit, studY, Math.cos(ang) * rStudOrbit);
    animGroup.add(stud);
  }
  studGeo.dispose();

  // 4. Secondary Belly Seam Accent Band & Shoulder Collar
  const bellyBandGeo = makeConformedBandGeo(0.325, 0.355, 0.0035 * L.S, trimSeg);
  const bellyBand = markNamedPart(makeMesh('pin_belly_seam_band', bellyBandGeo, matBrass));
  animGroup.add(bellyBand);
  bellyBandGeo.dispose();

  const shoulderCollarGeo = makeConformedBandGeo(0.595, 0.620, 0.0035 * L.S, trimSeg);
  const shoulderCollar = markNamedPart(makeMesh('pin_shoulder_collar', shoulderCollarGeo, matBrass));
  animGroup.add(shoulderCollar);
  shoulderCollarGeo.dispose();

  // 5. Configurable Glossy Neck Stripes (Structure Knob: 1..3 bands)
  const stripeSpans = L.stripeCount === 1
    ? [[0.695, 0.755]]
    : L.stripeCount === 2
      ? [[0.665, 0.708], [0.735, 0.778]]
      : [[0.648, 0.684], [0.706, 0.742], [0.764, 0.800]];

  for (const [idx, [uBot, uTop]] of stripeSpans.entries()) {
    const stripeGeo = makeConformedBandGeo(uBot, uTop, 0.0045 * L.S, trimSeg);
    const stripeMesh = markNamedPart(makeMesh(`pin_neck_stripe_${idx + 1}`, stripeGeo, matStripe));
    animGroup.add(stripeMesh);
    stripeGeo.dispose();
  }

  // 6. Localized Cosmic-Bowling Glow Ring at Neck Waist
  const glowBandGeo = makeConformedBandGeo(0.716, 0.730, 0.0052 * L.S, trimSeg);
  const glowBand = markNamedPart(makeMesh('pin_neck_glow_band', glowBandGeo, matGlow, false));
  animGroup.add(glowBand);
  glowBandGeo.dispose();

  // 7. Head Base Accent Ring & Top-Down Crown Medallion
  const rHeadCollar = evalPinRadius(0.835) + 0.0028 * L.S;
  const headRingGeo = new THREE.TorusGeometry(rHeadCollar, 0.0042 * L.S, 8, trimSeg);
  const headRing = markNamedPart(makeMesh('pin_head_accent_ring', headRingGeo, matBrass));
  headRing.rotation.x = Math.PI * 0.5;
  headRing.position.set(0, L.pinBaseY + 0.835 * L.pinH, 0);
  animGroup.add(headRing);
  headRingGeo.dispose();

  const crownCapGeo = makeLatheProfile([
    [0, L.pinTopY - 0.012 * L.pinH],
    [L.rHead * 0.54, L.pinTopY - 0.012 * L.pinH],
    [L.rHead * 0.50, L.pinTopY - 0.002 * L.pinH],
    [L.rHead * 0.36, L.pinTopY + 0.003 * L.S],
    [0, L.pinTopY + 0.003 * L.S]
  ], lodSeg(20, 12));
  const crownCap = markNamedPart(makeMesh('pin_crown_cap', crownCapGeo, matBrass));
  animGroup.add(crownCap);
  crownCapGeo.dispose();

  const crownRingGeo = new THREE.TorusGeometry(L.rHead * 0.48, 0.004 * L.S, 8, lodSeg(20, 12));
  const crownRing = makeMesh('pin_crown_ring', crownRingGeo, matStripe);
  crownRing.rotation.x = Math.PI * 0.5;
  crownRing.position.set(0, L.pinTopY - 0.005 * L.pinH, 0);
  animGroup.add(crownRing);
  crownRingGeo.dispose();

  const crownPipGeo = new THREE.SphereGeometry(0.0085 * L.S, 10, 8);
  const crownPip = markNamedPart(makeMesh('pin_crown_pip', crownPipGeo, matGlow, false));
  crownPip.scale.set(1, 0.55, 1);
  crownPip.position.set(0, L.pinTopY + 0.0035 * L.S, 0);
  animGroup.add(crownPip);
  crownPipGeo.dispose();

  // 8. Decals (Front League Crest, Back Weight Inspection Stamp, Top Crown Emblem)
  const matFrontCrest = makeCanvasDecal('mat_pin_front_crest', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.fillStyle = '#C93B4B';
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.5, h * 0.08);
    ctx2d.lineTo(w * 0.88, h * 0.24);
    ctx2d.lineTo(w * 0.82, h * 0.70);
    ctx2d.lineTo(w * 0.5, h * 0.92);
    ctx2d.lineTo(w * 0.18, h * 0.70);
    ctx2d.lineTo(w * 0.12, h * 0.24);
    ctx2d.closePath();
    ctx2d.fill();
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 10;
    ctx2d.stroke();
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 54px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('10', w * 0.5, h * 0.46, w * 0.55);
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.fillStyle = '#FFD166';
    ctx2d.fillText('PRO', w * 0.5, h * 0.72, w * 0.52);
  }, { width: 256, height: 256, roughness: 0.24, metalness: 0.15 });

  mountSurfaceDecal('pin_front_crest_decal', bodyMesh, matFrontCrest, [L.rBelly * 0.82, L.rBelly * 0.82], {
    face: '+z',
    offsetUV: [0, -L.pinH * 0.04],
    surfaceOffset: 0.0045 * L.S,
    conformToSurface: 'auto',
    parent: animGroup
  });

  const matBackStamp = makeCanvasDecal('mat_pin_back_stamp', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.strokeStyle = '#3A414A';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(18, 28, w - 36, h - 56);
    ctx2d.fillStyle = '#3A414A';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('USBC SPEC', w * 0.5, h * 0.40, w - 60);
    ctx2d.fillStyle = '#C93B4B';
    ctx2d.font = 'bold 28px sans-serif';
    ctx2d.fillText('3LB 6OZ', w * 0.5, h * 0.66, w - 60);
  }, { width: 256, height: 160, roughness: 0.34, metalness: 0.08 });

  mountSurfaceDecal('pin_back_serial_decal', bodyMesh, matBackStamp, [L.rBelly * 0.86, L.rBelly * 0.52], {
    face: '-z',
    offsetUV: [0, -L.pinH * 0.05],
    surfaceOffset: 0.0045 * L.S,
    conformToSurface: 'auto',
    parent: animGroup
  });

  const matCrownDecal = makeCanvasDecal('mat_pin_crown_emblem', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#2D323A';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 14;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, w * 0.42, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 64px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('★', w * 0.5, h * 0.52, w * 0.5);
  }, { width: 128, height: 128, clipCircle: true, roughness: 0.28, metalness: 0.25 });

  mountSurfaceDecal('pin_crown_emblem_decal', crownCap, matCrownDecal, [L.rHead * 0.62, L.rHead * 0.62], {
    face: '+y',
    shape: 'circle',
    surfaceOffset: 0.003 * L.S,
    parent: animGroup
  });

  // 9. Optional Maple Lane Spot Plinth (Structure Knob: hasLaneSpotBase)
  let plinthMesh = null;
  if (L.hasLaneSpotBase) {
    const plinthGeo = makeLatheProfile([
      [0, 0],
      [L.rPlinth, 0],
      [L.rPlinth, L.plinthH * 0.72],
      [L.rPlinth * 0.94, L.plinthH],
      [0, L.plinthH]
    ], radialSeg);
    plinthMesh = markNamedPart(makeMesh('lane_spot_plinth', plinthGeo, matWood));
    animGroup.add(plinthMesh);
    plinthGeo.dispose();

    const brassRimGeo = new THREE.TorusGeometry(L.rPlinth * 0.98, 0.0065 * L.S, 8, radialSeg);
    const brassRim = markNamedPart(makeMesh('lane_spot_brass_rim', brassRimGeo, matBrass));
    brassRim.rotation.x = Math.PI * 0.5;
    brassRim.position.set(0, L.plinthH * 0.46, 0);
    animGroup.add(brassRim);
    brassRimGeo.dispose();

    const ledRingGeo = new THREE.TorusGeometry(L.rPlinth * 0.86, 0.0042 * L.S, 8, radialSeg);
    const ledRing = markNamedPart(makeMesh('lane_spot_led_ring', ledRingGeo, matGlow, false));
    ledRing.rotation.x = Math.PI * 0.5;
    ledRing.position.set(0, L.plinthH + 0.001 * L.S, 0);
    animGroup.add(ledRing);
    ledRingGeo.dispose();

    const rivetGeo = new THREE.SphereGeometry(0.0068 * L.S, 8, 6);
    for (let i = 0; i < 4; i++) {
      const ang = (i * Math.PI * 0.5) + Math.PI * 0.25;
      const rivet = makeMesh(`lane_spot_rivet_${i + 1}`, rivetGeo, matBrass, false);
      rivet.scale.set(1, 0.65, 1);
      rivet.position.set(Math.sin(ang) * L.rPlinth * 0.78, L.plinthH + 0.002 * L.S, Math.cos(ang) * L.rPlinth * 0.78);
      animGroup.add(rivet);
    }
    rivetGeo.dispose();

    const frontTagGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * L.S, L.plinthH * 0.68, 0.016 * L.S, 0.004 * L.S, 1, 2.8));
    const frontTag = markNamedPart(makeMesh('lane_spot_front_tag', frontTagGeo, matBrass));
    frontTag.position.set(0, L.plinthH * 0.42, L.rPlinth + 0.003 * L.S);
    animGroup.add(frontTag);
    frontTagGeo.dispose();

    const matSpotDecal = makeCanvasDecal('mat_lane_spot_decal', (ctx2d, w, h) => {
      ctx2d.fillStyle = '#D6A468';
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.strokeStyle = '#6E4726';
      ctx2d.lineWidth = 10;
      ctx2d.beginPath();
      ctx2d.arc(w * 0.5, h * 0.5, w * 0.44, 0, Math.PI * 2);
      ctx2d.stroke();
      ctx2d.strokeStyle = '#C93B4B';
      ctx2d.lineWidth = 6;
      ctx2d.beginPath();
      ctx2d.arc(w * 0.5, h * 0.5, w * 0.34, 0, Math.PI * 2);
      ctx2d.stroke();
    }, { width: 256, height: 256, clipCircle: true, roughness: 0.62, metalness: 0.04 });

    mountSurfaceDecal('lane_spot_marker_decal', plinthMesh, matSpotDecal, [L.rPlinth * 1.56, L.rPlinth * 1.56], {
      face: '+y',
      shape: 'circle',
      surfaceOffset: 0.0025 * L.S,
      parent: animGroup
    });
  }

  // 10. Hardware Sockets & Colliders
  addSocket('top_stack', animGroup, [0, L.pinTopY + 0.006 * L.S, 0], [0, 0, 0], {
    accepts: ['hat', 'vfx_status', 'prop_small']
  });
  addSocket('impact_front', animGroup, [0, L.bellyY, L.rBelly], [0, 0, 0], {
    accepts: ['vfx_impact']
  });
  addSocket('base_mount', animGroup, [0, 0, 0], [0, 0, 0], {
    provides: 'prop_small',
    accepts: ['vfx_status']
  });

  addAutoCollider(bodyMesh, {
    name: 'col_pin_body',
    type: 'capsule',
    parentNode: animGroup,
    layer: 'prop'
  });
  if (plinthMesh) {
    addAutoCollider(plinthMesh, {
      name: 'col_lane_base',
      type: 'box',
      parentNode: animGroup,
      layer: 'prop'
    });
  }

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