// Asset: toy_bowling_pin | Pack: casual_minigame_pack | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop (#11) | Rig: static_diorama | Style: vinyl_chibi

export const meta = {
  id: 'toy_bowling_pin',
  name: 'Toy Bowling Pin',
  pack: 'casual_minigame_pack',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.28,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'knockdown_target', 'minigame_obstacle', 'customizable_colorway'],
  sceneTags: ['toy', 'bowling', 'pin', 'arcade', 'minigame', 'casual', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Top crown anchor for stacking mini hats, trophies, or status VFX',
    front_entry: 'Front belly impact point for ball-strike hit sparks or status badges'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'classic_red',
      options: ['classic_red', 'arcade_neon', 'pastel_mint']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    pinHeight: {
      type: 'number',
      group: 'proportion',
      default: 0.62,
      min: 0.42,
      max: 0.88,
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
    hasCrownTopper: {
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
      min: 0.7,
      max: 1.4,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Classic Toy Pin',
      values: { colorway: 'classic_red', accentColor: '', pinHeight: 0.62, stripeCount: 2, hasCrownTopper: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Mini Practice Pin',
      values: { colorway: 'pastel_mint', accentColor: '', pinHeight: 0.44, stripeCount: 1, hasCrownTopper: false, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Jumbo Trophy Pin',
      values: { colorway: 'classic_red', accentColor: '#FFD166', pinHeight: 0.84, stripeCount: 3, hasCrownTopper: true, nightMode: false, scale: 1.30 }
    },
    night_or_state: {
      label: 'Cosmic Glow Pin',
      values: { colorway: 'arcade_neon', accentColor: '#00E5FF', pinHeight: 0.66, stripeCount: 2, hasCrownTopper: true, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Classic Smooth Pin',
      values: { colorway: 'arcade_neon', accentColor: '#FF3B6B', pinHeight: 0.72, stripeCount: 3, hasCrownTopper: false, nightMode: false, scale: 0.95 }
    }
  },
  relatedAssets: [
    'toy_bowling_ball',
    'arcade_lane_bumper',
    'mini_bowling_scoreboard',
    'toy_pin_setter_rack'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, clampInt, pick, resolveHex, lodSeg, strictLayout,
    inferSpatialPropRoleProfile,
    makeGroup, makeMat, makeMesh, makeLatheProfile, makeRoundedBox,
    makeBeveledExtrude, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['classic_red', 'arcade_neon', 'pastel_mint'], 'classic_red');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const pinHeight = clamp(options.pinHeight, 0.42, 0.88, 0.62);
  const stripeCount = clampInt(options.stripeCount, 1, 3, 2);
  const hasCrownTopper = options.hasCrownTopper !== undefined ? Boolean(options.hasCrownTopper) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.7, 1.4, 1.0);

  setAppliedOptions({
    colorway, accentColor, pinHeight, stripeCount, hasCrownTopper, nightMode, scale: scaleVal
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
    classic_red: { body: '#FFF6E8', stripe: '#D93848', rubber: '#323844', brass: '#E2B04A', darkMetal: '#3E4654', glow: '#FF9E2C' },
    arcade_neon: { body: '#262B3A', stripe: '#FF3B6B', rubber: '#1C202B', brass: '#57C7FF', darkMetal: '#353E52', glow: '#00E5FF' },
    pastel_mint: { body: '#F4FBF8', stripe: '#38B89A', rubber: '#4E5B6B', brass: '#F2B857', darkMetal: '#506072', glow: '#FF6B9D' }
  };
  const pal = PALETTES[colorway] || PALETTES.classic_red;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const H = pinHeight * S;
  const rBase = H * 0.145;
  const rBelly = H * 0.242;
  const rNeck = H * 0.096;
  const rHead = H * 0.130;
  const bumperH = H * 0.068;
  const bellyY = H * 0.34;
  const neckY = H * 0.70;
  const headY = H * 0.88;
  const crownH = hasCrownTopper ? H * 0.135 : H * 0.022;
  const topStackY = H + crownH;

  const L = strictLayout({
    S, H, rBase, rBelly, rNeck, rHead,
    bumperH, bellyY, neckY, headY, crownH, topStackY
  });

  const evalPinRadius = (t) => {
    const u = Math.max(0, Math.min(1, t));
    const knots = [
      [0.00, L.rBase * 0.94],
      [0.04, L.rBase * 1.04],
      [0.14, L.rBelly * 0.78],
      [0.26, L.rBelly * 0.97],
      [0.34, L.rBelly],
      [0.44, L.rBelly * 0.91],
      [0.54, L.rBelly * 0.65],
      [0.63, L.rNeck * 1.12],
      [0.71, L.rNeck],
      [0.78, L.rHead * 0.88],
      [0.86, L.rHead],
      [0.93, L.rHead * 0.82],
      [0.98, L.rHead * 0.42],
      [1.00, 0]
    ];
    for (let i = 0; i < knots.length - 1; i++) {
      const [t0, r0] = knots[i];
      const [t1, r1] = knots[i + 1];
      if (u >= t0 && u <= t1) {
        const f = (u - t0) / Math.max(1e-5, t1 - t0);
        const sm = f * f * (3 - 2 * f);
        return r0 + (r1 - r0) * sm;
      }
    }
    return 0;
  };

  const matBody = makeMat('mat_pin_vinyl', 'primary_surface', {
    color: pal.body,
    roughness: 0.36,
    metalness: 0.04,
    clearcoat: 0.35,
    clearcoatRoughness: 0.22,
    aoMode: 'warm',
    weathering: roleProfile.weatheringPreset
  });
  const matStripe = makeMat('mat_pin_stripe', 'secondary_trim', {
    color: pal.stripe,
    roughness: 0.28,
    metalness: 0.06,
    clearcoat: 0.45,
    clearcoatRoughness: 0.18
  });
  const matRubber = makeMat('mat_pin_rubber', 'cloth_accent', {
    color: pal.rubber,
    roughness: 0.88,
    metalness: 0.02,
    microTexture: true,
    microKind: 'rubber',
    normalScale: 0.55
  });
  const matBrass = makeMat('mat_pin_brass', 'metal_hardware', {
    color: pal.brass,
    roughness: 0.26,
    metalness: 0.56,
    hdrMetalness: 0.90
  });
  const matDarkMetal = makeMat('mat_pin_dark_metal', 'metal_hardware', {
    color: pal.darkMetal,
    roughness: 0.38,
    metalness: 0.50,
    hdrMetalness: 0.82
  });
  const matGlow = makeMat('mat_pin_emissive', 'emissive_core', {
    color: glowHex,
    roughness: 0.12,
    metalness: 0.15,
    emissive: glowHex,
    emissiveIntensity: nightMode ? 1.35 : 0.18,
    dayEmissive: glowHex,
    dayEmissiveIntensity: 0.18,
    nightEmissive: glowHex,
    nightEmissiveIntensity: 1.35,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.classic_red;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_pin_vinyl) matByName.mat_pin_vinyl.color.set(p.body);
    if (matByName.mat_pin_stripe) matByName.mat_pin_stripe.color.set(p.stripe);
    if (matByName.mat_pin_rubber) matByName.mat_pin_rubber.color.set(p.rubber);
    if (matByName.mat_pin_brass) matByName.mat_pin_brass.color.set(p.brass);
    if (matByName.mat_pin_dark_metal) matByName.mat_pin_dark_metal.color.set(p.darkMetal);
    if (matByName.mat_pin_emissive) {
      matByName.mat_pin_emissive.color.set(gHex);
      setDayEmissive(matByName.mat_pin_emissive, gHex, 0.18);
      setNightEmissive(matByName.mat_pin_emissive, gHex, 1.35);
    }
  });

  const radialSegs = lodSeg(28, 16);

  // 1. Primary Sculpted Vinyl Pin Body (watertight lathe)
  const bodyPairs = [[0, L.bumperH * 0.25]];
  const bodySteps = 34;
  for (let i = 0; i <= bodySteps; i++) {
    const t = 0.02 + (i / bodySteps) * 0.98;
    const r = evalPinRadius(t);
    bodyPairs.push([r, t * L.H]);
  }
  bodyPairs.push([0, L.H]);
  const bodyGeo = makeLatheProfile(bodyPairs, radialSegs, null, 40);
  const pinBody = markNamedPart(makeMesh('pin_body', bodyGeo, matBody));
  animGroup.add(pinBody);
  bodyGeo.dispose();

  // 2. Weighted Anti-Slip Rubber Base Bumper, Foot Pad & Brass Weight Ring
  const rBumpBot = L.rBase * 1.03;
  const rBumpMid = evalPinRadius(0.045) + 0.0085 * S;
  const rBumpTop = evalPinRadius(0.068) + 0.0065 * S;
  const bumperGeo = makeLatheProfile([
    [0, 0.004 * S],
    [rBumpBot * 0.94, 0.004 * S],
    [rBumpBot, 0.012 * S],
    [rBumpMid, L.bumperH * 0.56],
    [rBumpTop, L.bumperH],
    [evalPinRadius(0.068) * 0.85, L.bumperH],
    [0, L.bumperH]
  ], radialSegs, null, 36);
  const baseBumper = markNamedPart(makeMesh('pin_base_bumper', bumperGeo, matRubber));
  animGroup.add(baseBumper);
  bumperGeo.dispose();

  const footPadGeo = makeLatheProfile([
    [0, 0],
    [rBumpBot * 0.86, 0],
    [rBumpBot * 0.90, 0.006 * S],
    [0, 0.006 * S]
  ], lodSeg(20, 12), null, 35);
  const footPad = makeMesh('pin_base_foot_pad', footPadGeo, matDarkMetal);
  animGroup.add(footPad);
  footPadGeo.dispose();

  const brassRingY = L.bumperH + 0.004 * S;
  const rBrassRing = evalPinRadius(brassRingY / L.H) + 0.008 * S;
  const brassRingGeo = makeLatheProfile([
    [rBrassRing - 0.010 * S, brassRingY - 0.008 * S],
    [rBrassRing, brassRingY - 0.005 * S],
    [rBrassRing + 0.002 * S, brassRingY],
    [rBrassRing, brassRingY + 0.006 * S],
    [rBrassRing - 0.010 * S, brassRingY + 0.008 * S]
  ], radialSegs, null, 32);
  const brassRing = markNamedPart(makeMesh('pin_base_brass_ring', brassRingGeo, matBrass));
  animGroup.add(brassRing);
  brassRingGeo.dispose();

  // 3. Lower Belly Vinyl Trim Band + 4 Chunky Toy Studs
  const bellyBandT = 0.18;
  const bellyBandY = L.H * bellyBandT;
  const rBellyBand = evalPinRadius(bellyBandT) + 0.0055 * S;
  const bellyBandGeo = makeLatheProfile([
    [rBellyBand - 0.010 * S, bellyBandY - 0.008 * S],
    [rBellyBand, bellyBandY - 0.005 * S],
    [rBellyBand + 0.0015 * S, bellyBandY],
    [rBellyBand, bellyBandY + 0.005 * S],
    [rBellyBand - 0.010 * S, bellyBandY + 0.008 * S]
  ], radialSegs, null, 32);
  const bellyBand = makeMesh('pin_belly_band', bellyBandGeo, matStripe);
  animGroup.add(bellyBand);
  bellyBandGeo.dispose();

  const studGeo = new THREE.SphereGeometry(0.0105 * S, 8, 6);
  const studAngles = [Math.PI * 0.25, Math.PI * 0.75, -Math.PI * 0.75, -Math.PI * 0.25];
  for (let i = 0; i < studAngles.length; i++) {
    const ang = studAngles[i];
    const rPlace = evalPinRadius(0.045) + 0.007 * S;
    const stud = makeMesh(`pin_seam_stud_${i + 1}`, studGeo, matBrass);
    stud.position.set(Math.sin(ang) * rPlace, L.bumperH * 0.56, Math.cos(ang) * rPlace);
    animGroup.add(stud);
  }
  studGeo.dispose();

  // 4. Sculpted Raised Glossy Neck Stripes (1..3 controlled by stripeCount)
  const stripeCenters = stripeCount === 1
    ? [0.695]
    : stripeCount === 2
      ? [0.655, 0.735]
      : [0.625, 0.695, 0.765];
  const stripeHalfH = (stripeCount === 3 ? 0.018 : 0.023) * L.H;
  for (let i = 0; i < stripeCenters.length; i++) {
    const tc = stripeCenters[i];
    const y0 = L.H * tc - stripeHalfH;
    const y1 = L.H * tc + stripeHalfH;
    const t0 = y0 / L.H;
    const t1 = y1 / L.H;
    const r0 = evalPinRadius(t0) + 0.0065 * S;
    const rm = evalPinRadius(tc) + 0.0085 * S;
    const r1 = evalPinRadius(t1) + 0.0065 * S;
    const sGeo = makeLatheProfile([
      [evalPinRadius(t0) - 0.008 * S, y0],
      [r0, y0 + 0.002 * S],
      [rm, L.H * tc],
      [r1, y1 - 0.002 * S],
      [evalPinRadius(t1) - 0.008 * S, y1]
    ], radialSegs, null, 34);
    const stripeMesh = markNamedPart(makeMesh(`pin_neck_stripe_${i + 1}`, sGeo, matStripe));
    animGroup.add(stripeMesh);
    sGeo.dispose();
  }

  // 5. Front Hero Toy Medallion Bezel + Circular Canvas Decal (+Z)
  const rBezel = Math.min(L.rBelly * 0.44, 0.068 * S);
  const bezelDepth = 0.020 * S;
  const frontZ = evalPinRadius(0.35) - 0.007 * S;

  const bezelGeo = makeLatheProfile([
    [0, 0],
    [rBezel, 0],
    [rBezel * 1.04, bezelDepth * 0.55],
    [rBezel * 0.96, bezelDepth],
    [rBezel * 0.80, bezelDepth],
    [rBezel * 0.76, bezelDepth * 0.65],
    [0, bezelDepth * 0.65]
  ], lodSeg(24, 14), null, 30);
  const frontBezel = markNamedPart(makeMesh('pin_front_bezel', bezelGeo, matBrass));
  frontBezel.rotation.x = Math.PI * 0.5;
  frontBezel.position.set(0, L.bellyY, frontZ);
  animGroup.add(frontBezel);
  bezelGeo.dispose();

  const plateGeo = makeLatheProfile([
    [0, 0],
    [rBezel * 0.78, 0],
    [rBezel * 0.78, 0.008 * S],
    [0, 0.008 * S]
  ], lodSeg(20, 12), null, 30);
  const frontPlate = makeMesh('pin_front_medallion_plate', plateGeo, matDarkMetal);
  frontPlate.rotation.x = Math.PI * 0.5;
  frontPlate.position.set(0, L.bellyY, frontZ + bezelDepth * 0.55);
  animGroup.add(frontPlate);
  plateGeo.dispose();

  const matFrontDecal = makeCanvasDecal('mat_pin_front_decal', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    const rad = w * 0.46;
    ctx2d.fillStyle = '#252B38';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rad, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.strokeStyle = '#F2C14E';
    ctx2d.lineWidth = 10;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rad - 10, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.fillStyle = '#FF5266';
    ctx2d.beginPath();
    for (let i = 0; i < 10; i++) {
      const a = -Math.PI * 0.5 + (i * Math.PI) / 5;
      const rr = i % 2 === 0 ? rad * 0.64 : rad * 0.28;
      const px = cx + Math.cos(a) * rr;
      const py = cy + Math.sin(a) * rr - 14;
      if (i === 0) ctx2d.moveTo(px, py);
      else ctx2d.lineTo(px, py);
    }
    ctx2d.closePath();
    ctx2d.fill();
    ctx2d.fillStyle = '#FFF6E8';
    ctx2d.font = 'bold 46px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('10', cx, cy + 52, w * 0.58);
  }, { size: 256, clipCircle: true, roughness: 0.26, metalness: 0.12 });

  const decalDiam = rBezel * 1.44;
  mountSurfaceDecal('pin_front_medallion_decal', frontPlate, matFrontDecal, [decalDiam, decalDiam], {
    face: '+z',
    shape: 'circle',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  const frontPipGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.013 * S, 0)));
  const frontPip = markNamedPart(makeMesh('pin_front_glow_pip', frontPipGeo, matGlow, false));
  frontPip.position.set(0, L.bellyY + rBezel * 0.94, frontZ + bezelDepth * 0.88);
  animGroup.add(frontPip);
  frontPipGeo.dispose();

  // 6. Back 3/4 Detail: Toy Serial Plate, Corner Rivets, Decal & Rear LED Bar (-Z)
  const backW = Math.min(L.rBelly * 0.78, 0.115 * S);
  const backH = Math.min(L.H * 0.11, 0.068 * S);
  const backD = 0.022 * S;
  const backZ = -(evalPinRadius(0.35) - 0.008 * S);

  const backPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(backW, backH, backD, 0.008 * S, 2, 2.4));
  const backPlate = markNamedPart(makeMesh('pin_back_plate', backPlateGeo, matDarkMetal));
  backPlate.position.set(0, L.bellyY, backZ);
  animGroup.add(backPlate);
  backPlateGeo.dispose();

  const backRivetGeo = new THREE.SphereGeometry(0.0065 * S, 8, 6);
  for (const [sideTag, sx] of [['l', 1], ['r', -1]]) {
    const rv = makeMesh(`pin_back_rivet_${sideTag}`, backRivetGeo, matBrass);
    rv.position.set(sx * (backW * 0.39), L.bellyY + backH * 0.30, backZ - backD * 0.48);
    animGroup.add(rv);
  }
  backRivetGeo.dispose();

  const matBackDecal = makeCanvasDecal('mat_pin_back_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#1E2430';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#E2B04A';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#FFF6E8';
    ctx2d.font = 'bold 44px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('PIN-01', w * 0.5, h * 0.52, w - 36);
  }, { width: 256, height: 128, roughness: 0.34, metalness: 0.18 });

  mountSurfaceDecal('pin_back_decal', backPlate, matBackDecal, [backW * 0.78, backH * 0.64], {
    face: '-z',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  const rearLedGeo = makeRoundedBox(backW * 0.56, 0.011 * S, 0.012 * S, 0.004 * S, 1, 2.4);
  const rearLed = makeMesh('pin_back_led_bar', rearLedGeo, matGlow, false);
  rearLed.position.set(0, L.bellyY - backH * 0.66, backZ + 0.002 * S);
  animGroup.add(rearLed);
  rearLedGeo.dispose();

  // 7. Top-Down Crown Cap & Optional Sculpted King-Pin Crown Topper
  const rCap = L.rHead * 0.54;
  const capY = L.H * 0.968;
  const capGeo = makeLatheProfile([
    [0, capY - 0.008 * S],
    [rCap, capY - 0.004 * S],
    [rCap * 0.96, capY + 0.014 * S],
    [rCap * 0.72, capY + 0.022 * S],
    [0, capY + 0.024 * S]
  ], lodSeg(20, 12), null, 34);
  const crownCap = markNamedPart(makeMesh('pin_crown_cap', capGeo, matStripe));
  animGroup.add(crownCap);
  capGeo.dispose();

  const capTrimGeo = makeLatheProfile([
    [rCap * 0.82, capY - 0.002 * S],
    [rCap * 1.06, capY + 0.001 * S],
    [rCap * 1.06, capY + 0.011 * S],
    [rCap * 0.82, capY + 0.012 * S]
  ], lodSeg(20, 12), null, 30);
  const crownTrimRing = makeMesh('pin_crown_trim_ring', capTrimGeo, matBrass);
  animGroup.add(crownTrimRing);
  capTrimGeo.dispose();

  if (hasCrownTopper) {
    const crownGroup = makeGroup('pin_crown_group');
    crownGroup.position.set(0, L.H - 0.008 * S, 0);
    crownGroup.rotation.set(0.05, 0.12, -0.07);
    animGroup.add(crownGroup);

    const rCrownBase = L.rHead * 0.50;
    const crownBandH = 0.028 * S;
    const crownBandGeo = makeLatheProfile([
      [0, 0],
      [rCrownBase, 0],
      [rCrownBase * 1.12, crownBandH],
      [rCrownBase * 0.88, crownBandH],
      [0, crownBandH * 0.72]
    ], lodSeg(20, 12), null, 30);
    const crownBand = markNamedPart(makeMesh('pin_crown_band', crownBandGeo, matBrass));
    crownGroup.add(crownBand);
    crownBandGeo.dispose();

    const prongH = L.crownH * 0.62;
    const prongW = rCrownBase * 0.44;
    const prongGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
      [[-prongW * 0.5, 0], [prongW * 0.5, 0], [0, prongH]],
      0.013 * S, 0.003 * S, { axis: 'z', cornerRadius: 0.003 * S, bevelSegments: 1 }
    ));
    const orbGeo = new THREE.SphereGeometry(0.0095 * S, 8, 6);
    for (let i = 0; i < 5; i++) {
      const ang = (i / 5) * Math.PI * 2;
      const prong = makeMesh(`pin_crown_prong_${i + 1}`, prongGeo, matBrass);
      prong.position.set(Math.sin(ang) * rCrownBase * 0.94, crownBandH * 0.78, Math.cos(ang) * rCrownBase * 0.94);
      prong.rotation.order = 'YXZ';
      prong.rotation.y = ang;
      prong.rotation.x = 0.22;
      crownGroup.add(prong);

      const orb = makeMesh(`pin_crown_orb_${i + 1}`, orbGeo, matGlow, false);
      const rOrb = rCrownBase * 0.94 + Math.sin(0.22) * prongH;
      orb.position.set(Math.sin(ang) * rOrb, crownBandH * 0.78 + Math.cos(0.22) * prongH, Math.cos(ang) * rOrb);
      crownGroup.add(orb);
    }
    prongGeo.dispose();
    orbGeo.dispose();

    const starGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.022 * S, 0)));
    const starGem = markNamedPart(makeMesh('pin_crown_star_gem', starGemGeo, matGlow, false));
    starGem.position.set(0, crownBandH + 0.022 * S, 0);
    crownGroup.add(starGem);
    starGemGeo.dispose();
  }

  addSocket('top_stack', animGroup, [0, L.topStackY, 0], [0, 0, 0], {
    accepts: ['prop_small', 'hat', 'vfx_status']
  });
  addSocket('front_entry', animGroup, [0, L.bellyY, L.rBelly + 0.02 * S], [0, 0, 0], {
    accepts: ['vfx_impact', 'vfx_status']
  });

  addAutoCollider(pinBody, {
    name: 'col_pin_body',
    type: 'capsule',
    parentNode: animGroup,
    axis: 'y',
    layer: 'prop'
  });
  addAutoCollider(baseBumper, {
    name: 'col_pin_base',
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
    alignMode: 'auto-bottom',
    rigMetrics: {}
  });
}