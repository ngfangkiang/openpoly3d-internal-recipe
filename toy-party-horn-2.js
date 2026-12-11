// Asset: toy_party_horn | Pack: holiday | OpenPoly3D V1.0 Recipe
// Vinyl-chibi festive toy party horn with spiral ribbons, 3-valve saddle, hinged squeaker lever & sliding blower tongue.
// Archetype: interactive_prop | Rig: hinge_mechanism | Pivot: bottom-center

export const meta = {
  id: 'toy_party_horn',
  name: 'Toy Party Horn',
  pack: 'holiday',
  archetype: 'interactive_prop',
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
  affordances: ['placeable_floor', 'interactive_trigger', 'celebration_prop', 'customizable_colorway'],
  sceneTags: ['holiday', 'party', 'horn', 'toy', 'celebration', 'confetti', 'birthday'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 24, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside flared horn bell for confetti burst VFX or mini pickup props',
    top_stack: 'Top center of valve bridge for stacking small badges or festive toppers'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'carnival_red',
      options: ['carnival_red', 'birthday_sky', 'newyear_gold']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    hornLength: {
      type: 'number',
      group: 'proportion',
      default: 0.56,
      min: 0.44,
      max: 0.72,
      step: 0.04
    },
    hasFringeTassels: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    blowAmount: {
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
      max: 1.35,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Carnival Party Horn',
      values: { colorway: 'carnival_red', accentColor: '', hornLength: 0.56, hasFringeTassels: true, blowAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Mini Pocket Kazoo Horn',
      values: { colorway: 'birthday_sky', accentColor: '', hornLength: 0.44, hasFringeTassels: false, blowAmount: 0.0, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Grand New Year Blower',
      values: { colorway: 'newyear_gold', accentColor: '', hornLength: 0.72, hasFringeTassels: true, blowAmount: 0.8, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Neon Glow Party Blast',
      values: { colorway: 'birthday_sky', accentColor: '#00E5FF', hornLength: 0.60, hasFringeTassels: true, blowAmount: 1.0, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Sleek Brass Fanfare Horn',
      values: { colorway: 'newyear_gold', accentColor: '#FF3B6B', hornLength: 0.64, hasFringeTassels: false, blowAmount: 0.4, nightMode: false, scale: 0.95 }
    }
  },
  relatedAssets: [
    'festive_party_hat',
    'confetti_popper_cannon',
    'birthday_cake_stand',
    'balloon_bouquet_weight'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, lodSeg,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeLatheProfile, makeBeveledExtrude,
    makeTaperedTube, makeFaceted, bakeConvexEdgeHighlight, wrapRibbonOnSurface,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['carnival_red', 'birthday_sky', 'newyear_gold'], 'carnival_red');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const hornLength = clamp(options.hornLength, 0.44, 0.72, 0.56);
  const hasFringeTassels = options.hasFringeTassels !== undefined ? Boolean(options.hasFringeTassels) : true;
  const blowAmount = clamp(options.blowAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, hornLength, hasFringeTassels, blowAmount, nightMode, scale: scaleVal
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
    carnival_red: {
      body: '#E03E52',
      stripeA: '#FFF6E5',
      stripeB: '#FFB72B',
      grip: '#2F4878',
      mouth: '#FFF6E5',
      brass: '#E2AE46',
      glow: '#FF9E2C'
    },
    birthday_sky: {
      body: '#2F88E6',
      stripeA: '#FFF6E5',
      stripeB: '#FF5E8E',
      grip: '#363C5C',
      mouth: '#FFE26A',
      brass: '#DCE4EE',
      glow: '#00E5FF'
    },
    newyear_gold: {
      body: '#2A2F45',
      stripeA: '#F2C14E',
      stripeB: '#FFF6E5',
      grip: '#1E2233',
      mouth: '#F2C14E',
      brass: '#E8B84A',
      glow: '#FF3B6B'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.carnival_red;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const len = hornLength * S;
  const zNeck = -len * 0.34;
  const zBellLip = len * 0.46;
  const coneLen = zBellLip - zNeck;
  const rNeck = 0.032 * S;
  const rBell = 0.118 * S;
  const rLip = 0.130 * S;
  const axisY = rLip + 0.036 * S;
  const baseH = 0.034 * S;
  const rMedallion = 0.034 * S;
  const slideMax = 0.22 * S;
  const smoothness = roleProfile.smoothness || 2.35;

  const L = strictLayout({
    S, len, zNeck, zBellLip, coneLen, rNeck, rBell, rLip,
    axisY, baseH, rMedallion, slideMax, smoothness
  });

  const evalConeRadius = (z) => {
    const t = Math.max(0, Math.min(1, (z - L.zNeck) / L.coneLen));
    return L.rNeck + (L.rBell - L.rNeck) * (0.44 * t + 0.56 * Math.pow(t, 2.35));
  };

  const matBody = makeMat('mat_horn_body', 'primary_surface', {
    color: pal.body, roughness: 0.40, metalness: 0.04, surfaceFinish: 'satin', aoMode: 'warm'
  });
  const matStripeA = makeMat('mat_horn_stripe_a', 'cloth_accent', {
    color: pal.stripeA, roughness: 0.78, metalness: 0.02, microKind: 'cloth_fold'
  });
  const matStripeB = makeMat('mat_horn_stripe_b', 'cloth_accent', {
    color: pal.stripeB, roughness: 0.76, metalness: 0.02, microKind: 'cloth_fold'
  });
  const matGrip = makeMat('mat_horn_grip', 'secondary_trim', {
    color: pal.grip, roughness: 0.84, metalness: 0.02, microKind: 'rubber'
  });
  const matMouth = makeMat('mat_horn_mouth', 'primary_surface', {
    color: pal.mouth, roughness: 0.16, metalness: 0.06, surfaceFinish: 'glossy'
  });
  const matBrass = makeMat('mat_horn_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
  });
  const matGlow = makeMat('mat_horn_glow', 'emissive_core', {
    color: glowHex, roughness: 0.12, metalness: 0.14,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.35 : 0.16,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.16,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.35,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.carnival_red;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_horn_body) matByName.mat_horn_body.color.set(p.body);
    if (matByName.mat_horn_stripe_a) matByName.mat_horn_stripe_a.color.set(p.stripeA);
    if (matByName.mat_horn_stripe_b) matByName.mat_horn_stripe_b.color.set(p.stripeB);
    if (matByName.mat_horn_grip) matByName.mat_horn_grip.color.set(p.grip);
    if (matByName.mat_horn_mouth) matByName.mat_horn_mouth.color.set(p.mouth);
    if (matByName.mat_horn_brass) matByName.mat_horn_brass.color.set(p.brass);
    if (matByName.mat_horn_glow) {
      matByName.mat_horn_glow.color.set(gHex);
      setDayEmissive(matByName.mat_horn_glow, gHex, 0.16);
      setNightEmissive(matByName.mat_horn_glow, gHex, 1.35);
    }
  });

  // 1. Primary Conical Flared Horn Body (watertight outer flare + deep hollow inner throat)
  const conePts = [[0, L.zNeck]];
  const coneSteps = 14;
  for (let i = 0; i <= coneSteps; i++) {
    const t = i / coneSteps;
    const z = L.zNeck + L.coneLen * t;
    conePts.push([evalConeRadius(z), z]);
  }
  conePts.push(
    [L.rLip, L.zBellLip + 0.012 * S],
    [L.rLip - 0.005 * S, L.zBellLip + 0.024 * S],
    [L.rBell - 0.010 * S, L.zBellLip + 0.022 * S],
    [L.rBell - 0.022 * S, L.zBellLip - 0.008 * S],
    [L.rNeck + 0.028 * S, L.zNeck + L.coneLen * 0.56],
    [0, L.zNeck + L.coneLen * 0.54]
  );
  const coneGeo = makeLatheProfile(conePts, lodSeg(24, 14), null, 45);
  const coneMesh = markNamedPart(makeMesh('horn_cone_body', coneGeo, matBody));
  coneMesh.rotation.x = Math.PI * 0.5;
  coneMesh.position.set(0, L.axisY, 0);
  animGroup.add(coneMesh);
  coneGeo.dispose();

  // 2. Interleaved Spiral Festive Ribbons wrapped conformally around cone
  const yRibbon0 = L.zNeck + 0.024 * S;
  const yRibbon1 = L.zBellLip - 0.032 * S;
  const ribbonGeoA = wrapRibbonOnSurface((y) => evalConeRadius(y), yRibbon0, yRibbon1, {
    turns: 2.15, samples: lodSeg(48, 28), thickness: 0.009 * S, width: 0.024 * S, embed: 0.003 * S, startDeg: 0, profile: 'strap'
  });
  const ribbonA = markNamedPart(makeMesh('horn_stripe_a', ribbonGeoA, matStripeA));
  ribbonA.rotation.x = Math.PI * 0.5;
  ribbonA.position.set(0, L.axisY, 0);
  animGroup.add(ribbonA);
  ribbonGeoA.dispose();

  const ribbonGeoB = wrapRibbonOnSurface((y) => evalConeRadius(y), yRibbon0, yRibbon1, {
    turns: 2.15, samples: lodSeg(48, 28), thickness: 0.009 * S, width: 0.024 * S, embed: 0.003 * S, startDeg: 180, profile: 'strap'
  });
  const ribbonB = markNamedPart(makeMesh('horn_stripe_b', ribbonGeoB, matStripeB));
  ribbonB.rotation.x = Math.PI * 0.5;
  ribbonB.position.set(0, L.axisY, 0);
  animGroup.add(ribbonB);
  ribbonGeoB.dispose();

  // 3. Rear Mouthpiece & Brass Ferrule Collar + Rivets (Back-3/4 Polish)
  const zMouthTip = -L.len * 0.52;
  const mouthGeo = makeLatheProfile([
    [0, zMouthTip + 0.012 * S],
    [0.012 * S, zMouthTip + 0.012 * S],
    [0.014 * S, zMouthTip],
    [0.028 * S, zMouthTip + 0.004 * S],
    [0.026 * S, zMouthTip + 0.022 * S],
    [0.018 * S, zMouthTip + 0.044 * S],
    [0.024 * S, L.zNeck - 0.022 * S],
    [0.030 * S, L.zNeck + 0.018 * S],
    [0, L.zNeck + 0.018 * S]
  ], lodSeg(18, 12), null, 40);
  const mouthMesh = markNamedPart(makeMesh('horn_mouthpiece', mouthGeo, matMouth));
  mouthMesh.rotation.x = Math.PI * 0.5;
  mouthMesh.position.set(0, L.axisY, 0);
  animGroup.add(mouthMesh);
  mouthGeo.dispose();

  const ferruleGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, L.zNeck - 0.018 * S],
    [L.rNeck + 0.009 * S, L.zNeck - 0.018 * S],
    [L.rNeck + 0.012 * S, L.zNeck],
    [L.rNeck + 0.009 * S, L.zNeck + 0.024 * S],
    [0, L.zNeck + 0.024 * S]
  ], lodSeg(18, 12), null, 35));
  const ferruleMesh = markNamedPart(makeMesh('horn_ferrule_rear', ferruleGeo, matBrass));
  ferruleMesh.rotation.x = Math.PI * 0.5;
  ferruleMesh.position.set(0, L.axisY, 0);
  animGroup.add(ferruleMesh);
  ferruleGeo.dispose();

  const rivetGeo = new THREE.SphereGeometry(0.0075 * S, 8, 6);
  for (let i = 0; i < 6; i++) {
    const ang = (i / 6) * Math.PI * 2;
    const rRivet = L.rNeck + 0.011 * S;
    const rv = makeMesh(`horn_rivet_${i + 1}`, rivetGeo, matBrass);
    rv.position.set(Math.cos(ang) * rRivet, L.axisY + Math.sin(ang) * rRivet, L.zNeck + 0.002 * S);
    animGroup.add(rv);
  }
  rivetGeo.dispose();

  // 4. Bell Collar Brass Band & Recessed LED Party Ring
  const zBand = L.zBellLip - 0.026 * S;
  const rBand = evalConeRadius(zBand);
  const bellBandGeo = bakeConvexEdgeHighlight(new THREE.TorusGeometry(rBand + 0.004 * S, 0.012 * S, 8, lodSeg(24, 14)));
  const bellBand = markNamedPart(makeMesh('horn_bell_band', bellBandGeo, matBrass));
  bellBand.position.set(0, L.axisY, zBand);
  animGroup.add(bellBand);
  bellBandGeo.dispose();

  const ledRingGeo = new THREE.TorusGeometry(L.rBell - 0.014 * S, 0.0065 * S, 8, lodSeg(24, 14));
  const ledRing = markNamedPart(makeMesh('horn_led_ring', ledRingGeo, matGlow, false));
  ledRing.position.set(0, L.axisY, L.zBellLip + 0.006 * S);
  animGroup.add(ledRing);
  ledRingGeo.dispose();

  // 5. Ergonomic Toy Cradle Base, Grip Saddle & Bell Bumper Foot (Grounded at y = 0)
  const basePadGeo = makeRoundedBox(0.14 * S, L.baseH, 0.28 * S, 0.014 * S, { segments: 2, smoothness: L.smoothness, taper: 0.92 });
  const basePad = markNamedPart(makeMesh('horn_base_pad', basePadGeo, matGrip));
  basePad.position.set(0, L.baseH * 0.5, -0.02 * S);
  animGroup.add(basePad);
  basePadGeo.dispose();

  const rMidBot = evalConeRadius(-0.02 * S);
  const saddleH = Math.max(0.04 * S, (L.axisY - rMidBot) - L.baseH + 0.032 * S);
  const saddleGeo = makeRoundedBox(0.088 * S, saddleH, 0.18 * S, 0.016 * S, { segments: 2, smoothness: L.smoothness, taper: 1.08 });
  const saddleMesh = markNamedPart(makeMesh('horn_grip_saddle', saddleGeo, matGrip));
  saddleMesh.position.set(0, L.baseH - 0.008 * S + saddleH * 0.5, -0.02 * S);
  animGroup.add(saddleMesh);
  saddleGeo.dispose();

  const zFrontFoot = L.zBellLip - 0.045 * S;
  const rFrontFootCone = evalConeRadius(zFrontFoot);
  const frontFootH = Math.max(0.036 * S, (L.axisY - rFrontFootCone) + 0.022 * S);
  const frontFootGeo = makeRoundedBox(0.095 * S, frontFootH, 0.072 * S, 0.014 * S, { segments: 2, smoothness: L.smoothness, taper: 0.88 });
  const frontFoot = markNamedPart(makeMesh('horn_front_foot', frontFootGeo, matGrip));
  frontFoot.position.set(0, frontFootH * 0.5, zFrontFoot);
  animGroup.add(frontFoot);
  frontFootGeo.dispose();

  // 6. Top 3-Valve Toy Trumpet Bridge & Side Medallions (with Circular Party Star Decal)
  const zValveCenter = -0.02 * S;
  const yValveBridge = L.axisY + evalConeRadius(zValveCenter) + 0.014 * S;
  const bridgeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.038 * S, 0.165 * S, 0.010 * S, { segments: 2, smoothness: L.smoothness }));
  const bridgeMesh = markNamedPart(makeMesh('horn_valve_bridge', bridgeGeo, matBrass));
  bridgeMesh.position.set(0, yValveBridge, zValveCenter);
  animGroup.add(bridgeMesh);
  bridgeGeo.dispose();

  const valveStemGeo = new THREE.CylinderGeometry(0.012 * S, 0.014 * S, 0.044 * S, 10);
  const valveCapGeo = makeLatheProfile([
    [0, 0],
    [0.018 * S, 0],
    [0.020 * S, 0.008 * S],
    [0.015 * S, 0.016 * S],
    [0, 0.018 * S]
  ], 12, null, 35);
  const valveMats = [matStripeB, matMouth, matStripeA];
  for (let i = 0; i < 3; i++) {
    const vz = zValveCenter + (i - 1) * 0.048 * S;
    const stem = makeMesh(`horn_valve_stem_${i + 1}`, valveStemGeo, matBrass);
    stem.position.set(0, yValveBridge + 0.032 * S, vz);
    animGroup.add(stem);

    const cap = makeMesh(`horn_valve_cap_${i + 1}`, valveCapGeo, valveMats[i]);
    cap.position.set(0, yValveBridge + 0.050 * S, vz);
    animGroup.add(cap);
  }
  valveStemGeo.dispose();
  valveCapGeo.dispose();

  // Circular Brass Side Medallions on the Grip Saddle (+X gets crisp circular Party Star decal)
  const medGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, -0.010 * S],
    [L.rMedallion, -0.010 * S],
    [L.rMedallion + 0.003 * S, 0.002 * S],
    [L.rMedallion - 0.002 * S, 0.010 * S],
    [0, 0.010 * S]
  ], 16, null, 35));
  const medL = markNamedPart(makeMesh('horn_side_medallion_l', medGeo, matBrass));
  medL.rotation.z = -Math.PI * 0.5;
  medL.position.set(0.044 * S, L.baseH + saddleH * 0.45, -0.02 * S);
  animGroup.add(medL);

  const medR = markNamedPart(makeMesh('horn_side_medallion_r', medGeo, matBrass));
  medR.rotation.z = Math.PI * 0.5;
  medR.position.set(-0.044 * S, L.baseH + saddleH * 0.45, -0.02 * S);
  animGroup.add(medR);
  medGeo.dispose();

  const matStarBadge = makeCanvasDecal('mat_party_star_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#2B3252';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#FFD15C';
    ctx2d.lineWidth = 10;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, w * 0.44, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.fillStyle = '#FFB72B';
    ctx2d.beginPath();
    for (let k = 0; k < 10; k++) {
      const r = k % 2 === 0 ? w * 0.28 : w * 0.12;
      const a = (k * Math.PI) / 5 - Math.PI * 0.5;
      const px = w * 0.5 + Math.cos(a) * r;
      const py = h * 0.46 + Math.sin(a) * r;
      if (k === 0) ctx2d.moveTo(px, py);
      else ctx2d.lineTo(px, py);
    }
    ctx2d.closePath();
    ctx2d.fill();
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 28px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('PARTY', w * 0.5, h * 0.84, w * 0.72);
  }, { size: 256, clipCircle: true, roughness: 0.30, metalness: 0.18 });
  const decalDiam = L.rMedallion * 1.72;
  mountSurfaceDecal('horn_star_badge_decal', medL, matStarBadge, [decalDiam, decalDiam], {
    face: '+x',
    shape: 'circle',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // 7. Articulated Squeaker Trigger Lever (hinge_mechanism: lever_pivot)
  const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [0, yValveBridge + 0.012 * S, zValveCenter - 0.075 * S], {
    role: 'trigger_lever',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [0, 28] },
    defaultOpenRatio: blowAmount
  }));
  const leverOffset = makeOffsetGroup(leverPivot, 'lever_press_offset', { rot: [blowAmount * 0.36, 0, 0] });

  const leverArmGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.022 * S, 0.020 * S, 0.082 * S, 0.006 * S, { segments: 1, smoothness: 2.6 }));
  const leverArm = makeMesh('horn_lever_arm', leverArmGeo, matBrass);
  leverArm.position.set(0, 0.008 * S, -0.036 * S);
  leverOffset.add(leverArm);
  leverArmGeo.dispose();

  const leverPadGeo = makeRoundedBox(0.044 * S, 0.016 * S, 0.036 * S, 0.007 * S, { segments: 2, smoothness: L.smoothness });
  const leverPad = makeMesh('horn_lever_pad', leverPadGeo, matMouth);
  leverPad.position.set(0, 0.016 * S, -0.074 * S);
  leverOffset.add(leverPad);
  leverPadGeo.dispose();

  const leverGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.014 * S, 0)));
  const leverGem = makeMesh('horn_lever_gem', leverGemGeo, matGlow, false);
  leverGem.position.set(0, 0.026 * S, -0.074 * S);
  leverOffset.add(leverGem);
  leverGemGeo.dispose();

  // 8. Articulated Sliding Party Blower Tongue & Confetti Star (prismatic_slide: drawer_blower_pivot)
  const blowerPivot = markNamedPart(mountPivotAtLocal('drawer_blower_pivot', animGroup, [0, L.axisY, L.zBellLip - 0.075 * S], {
    role: 'blower_slide',
    kind: 'prismatic_slide',
    axes: ['z'],
    limitsMeters: { z: [0, L.slideMax] },
    defaultOpenRatio: blowAmount
  }));
  const blowerOffset = makeOffsetGroup(blowerPivot, 'blower_slide_offset', {
    rot: [0, 0, 0],
    pos: [0, 0, blowAmount * L.slideMax]
  });

  const reedGeo = makeTaperedTube(
    [[0, 0, -0.05 * S], [0, 0.004 * S, 0.06 * S], [0, 0.012 * S, 0.115 * S]],
    [0.016 * S, 0.018 * S, 0.014 * S],
    14, 10, { profile: 'ribbon', aspect: 0.42, normalHint: [0, 1, 0] }
  );
  const reedMesh = markNamedPart(makeMesh('blower_reed_tongue', reedGeo, matStripeB));
  blowerOffset.add(reedMesh);
  reedGeo.dispose();

  const coilPts = [];
  for (let i = 0; i <= 14; i++) {
    const t = i / 14;
    const ang = t * Math.PI * 2.15;
    const rad = (0.036 - 0.018 * t) * S;
    coilPts.push([0, 0.012 * S + (1 - Math.cos(ang)) * rad, 0.112 * S + Math.sin(ang) * rad]);
  }
  const coilGeo = makeTaperedTube(coilPts, 0.012 * S, 18, 8, { profile: 'ribbon', aspect: 0.35, normalHint: [1, 0, 0] });
  const coilMesh = markNamedPart(makeMesh('blower_curl_coil', coilGeo, matStripeA));
  blowerOffset.add(coilMesh);
  coilGeo.dispose();

  const starPts = [];
  for (let k = 0; k < 10; k++) {
    const r = (k % 2 === 0 ? 0.036 : 0.016) * S;
    const a = (k * Math.PI) / 5 + Math.PI * 0.5;
    starPts.push([Math.cos(a) * r, Math.sin(a) * r]);
  }
  const starGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(starPts, 0.014 * S, 0.004 * S, { axis: 'z', bevelSegments: 1 }));
  const starMesh = markNamedPart(makeMesh('blower_star_tip', starGeo, matGlow, false));
  starMesh.position.set(0, 0.044 * S, 0.132 * S);
  blowerOffset.add(starMesh);
  starGeo.dispose();

  for (const sx of [-1, 1]) {
    const sPts = [
      [sx * 0.014 * S, 0, 0.03 * S],
      [sx * 0.046 * S, 0.022 * S, 0.075 * S],
      [sx * 0.032 * S, -0.014 * S, 0.125 * S]
    ];
    const sGeo = makeTaperedTube(sPts, [0.007 * S, 0.006 * S, 0.004 * S], 12, 6, { profile: 'ribbon', aspect: 0.35, normalHint: [0, 1, 0] });
    const sMesh = makeMesh(`blower_streamer_${sx > 0 ? 'l' : 'r'}`, sGeo, sx > 0 ? matStripeA : matBody);
    blowerOffset.add(sMesh);
    sGeo.dispose();
  }

  // 9. Optional Festive Bell Fringe Petals & Asymmetric Side Pom-Pom Cord (`hasFringeTassels`)
  if (hasFringeTassels) {
    const petalPts = [
      [-0.014 * S, 0],
      [0.014 * S, 0],
      [0.018 * S, 0.036 * S],
      [0, 0.052 * S],
      [-0.018 * S, 0.036 * S]
    ];
    const petalGeo = makeBeveledExtrude(petalPts, 0.009 * S, 0.003 * S, { axis: 'z', cornerRadius: 0.004 * S, bevelSegments: 1 });
    const petalCount = 10;
    for (let i = 0; i < petalCount; i++) {
      const ang = (i / petalCount) * Math.PI * 2;
      const pMat = i % 2 === 0 ? matStripeB : matStripeA;
      const petal = makeMesh(`horn_fringe_petal_${i + 1}`, petalGeo, pMat);
      const rAttach = rBand + 0.002 * S;
      petal.position.set(Math.cos(ang) * rAttach, L.axisY + Math.sin(ang) * rAttach, zBand - 0.004 * S);
      petal.rotation.z = ang - Math.PI * 0.5;
      petal.rotateX(-0.55);
      animGroup.add(petal);
    }
    petalGeo.dispose();

    const cordPts = [
      [-0.048 * S, L.baseH + saddleH * 0.45, -0.02 * S],
      [-0.095 * S, L.baseH + saddleH * 0.25, -0.055 * S],
      [-0.105 * S, L.baseH + 0.028 * S, -0.02 * S],
      [-0.088 * S, L.baseH + 0.026 * S, 0.028 * S],
      [-0.048 * S, L.baseH + saddleH * 0.45, -0.02 * S]
    ];
    const cordGeo = makeTaperedTube(cordPts, 0.0065 * S, 18, 8, { profile: 'round' });
    const cordMesh = markNamedPart(makeMesh('horn_side_cord', cordGeo, matStripeB));
    animGroup.add(cordMesh);
    cordGeo.dispose();

    const pomGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.IcosahedronGeometry(0.022 * S, 1)));
    const pomMesh = markNamedPart(makeMesh('horn_cord_pom', pomGeo, matBody));
    pomMesh.position.set(-0.098 * S, L.baseH + 0.024 * S, -0.015 * S);
    animGroup.add(pomMesh);
    pomGeo.dispose();
  }

  // 10. Standard Sockets & Physics Collider
  addSocket('interior_socket', animGroup, [0, L.axisY, L.zBellLip - 0.02 * S], [0, 0, 0], {
    accepts: ['vfx_status', 'pickup']
  });
  addSocket('top_stack', animGroup, [0, yValveBridge + 0.068 * S, zValveCenter], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addAutoCollider(animGroup, {
    name: 'col_toy_party_horn',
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