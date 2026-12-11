// Asset: toy_bowling_pin | Pack: casual_minigame_pack | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: static_diorama | Vinyl Chibi Arcade Prop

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
    clearanceRadius: 0.24,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'knockable_target', 'customizable_colorway'],
  sceneTags: ['casual', 'minigame', 'bowling', 'toy', 'pin', 'arcade', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Top crown anchor for stacking party hats, crowns, or star VFX signifiers',
    slot_1: 'Front belly badge mount for custom stickers or powerup emblems'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'classic_arcade',
      options: ['classic_arcade', 'pastel_vinyl', 'neon_cosmic']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    pinHeight: {
      type: 'number',
      group: 'proportion',
      default: 0.42,
      min: 0.32,
      max: 0.56,
      step: 0.02
    },
    hasDisplayPlinth: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasCrownFinial: {
      type: 'boolean',
      group: 'structure',
      default: false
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
      label: 'Classic Arcade Pin',
      values: { colorway: 'classic_arcade', accentColor: '', pinHeight: 0.42, hasDisplayPlinth: true, hasCrownFinial: false, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Mini Tabletop Pin',
      values: { colorway: 'pastel_vinyl', accentColor: '', pinHeight: 0.34, hasDisplayPlinth: false, hasCrownFinial: false, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Grand King Pin Trophy',
      values: { colorway: 'classic_arcade', accentColor: '', pinHeight: 0.54, hasDisplayPlinth: true, hasCrownFinial: true, nightMode: false, scale: 1.30 }
    },
    night_or_state: {
      label: 'Cosmic Glow Pin',
      values: { colorway: 'neon_cosmic', accentColor: '#00E5FF', pinHeight: 0.46, hasDisplayPlinth: true, hasCrownFinial: true, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Pastel Crowned Pin',
      values: { colorway: 'pastel_vinyl', accentColor: '#FF9E2C', pinHeight: 0.48, hasDisplayPlinth: false, hasCrownFinial: true, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'toy_bowling_ball',
    'arcade_lane_bumper',
    'bowling_score_sign',
    'mini_trophy_cup'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, lodSeg,
    inferSpatialPropRoleProfile,
    makeMat, makeMesh, makeLatheProfile, makeRoundedBox, makeBeveledExtrude,
    makeSmoothBlob, makeFaceted, bakeConvexEdgeHighlight, buildStylizedEye,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['classic_arcade', 'pastel_vinyl', 'neon_cosmic'], 'classic_arcade');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const pinHeight = clamp(options.pinHeight, 0.32, 0.56, 0.42);
  const hasDisplayPlinth = options.hasDisplayPlinth !== undefined ? Boolean(options.hasDisplayPlinth) : true;
  const hasCrownFinial = options.hasCrownFinial !== undefined ? Boolean(options.hasCrownFinial) : false;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.7, 1.4, 1.0);

  setAppliedOptions({
    colorway, accentColor, pinHeight, hasDisplayPlinth, hasCrownFinial, nightMode, scale: scaleVal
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
    classic_arcade: {
      body: '#FFF6E5',
      stripe: '#C93B4B',
      rubber: '#343A44',
      wood: '#C28A4E',
      woodTrim: '#6E4726',
      brass: '#D4A24C',
      blush: '#FF8A80',
      iris: '#2F6FD6',
      glow: '#FF9E2C'
    },
    pastel_vinyl: {
      body: '#FFF8F0',
      stripe: '#4DA6FF',
      rubber: '#4A5060',
      wood: '#D6A874',
      woodTrim: '#8A5E3B',
      brass: '#E0B45A',
      blush: '#FF9EAA',
      iris: '#3B8C5A',
      glow: '#FF3B6B'
    },
    neon_cosmic: {
      body: '#E8EDF5',
      stripe: '#7A3BFF',
      rubber: '#232833',
      wood: '#4B5263',
      woodTrim: '#2A2F3A',
      brass: '#B8C4D0',
      blush: '#FF6EC7',
      iris: '#00B8D4',
      glow: '#00E5FF'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.classic_arcade;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const pinH = pinHeight * S;
  const rBelly = pinH * 0.195;
  const plinthFootH = 0.012 * S;
  const plinthH = 0.036 * S;
  const plinthW = Math.max(rBelly * 2.55, 0.21 * S);
  const plinthTopY = hasDisplayPlinth ? (plinthFootH + plinthH) : 0;
  const pinBaseY = hasDisplayPlinth ? (plinthTopY - 0.004 * S) : 0;
  const bellyY = pinH * 0.36;
  const neckY = pinH * 0.73;
  const headCenterY = pinH * 0.90;
  const rHead = rBelly * 0.60;
  const rEye = Math.max(0.013 * S, pinH * 0.034);
  const crownBaseY = pinBaseY + pinH - 0.010 * S;
  const crownTotalH = 0.068 * S;
  const L = strictLayout({
    S, pinH, rBelly, plinthFootH, plinthH, plinthW, plinthTopY,
    pinBaseY, bellyY, neckY, headCenterY, rHead, rEye, crownBaseY, crownTotalH
  });

  const profileStops = [
    [0.00, 0.56],
    [0.06, 0.62],
    [0.16, 0.84],
    [0.28, 0.98],
    [0.36, 1.00],
    [0.46, 0.92],
    [0.56, 0.72],
    [0.66, 0.48],
    [0.73, 0.41],
    [0.80, 0.45],
    [0.87, 0.58],
    [0.93, 0.61],
    [0.97, 0.50],
    [0.995, 0.24],
    [1.00, 0.00]
  ];

  const evalPinRadius = (u) => {
    const cu = Math.max(0, Math.min(1, u));
    for (let i = 0; i < profileStops.length - 1; i++) {
      const [u0, r0] = profileStops[i];
      const [u1, r1] = profileStops[i + 1];
      if (cu >= u0 && cu <= u1) {
        const t = (cu - u0) / Math.max(1e-6, u1 - u0);
        return (r0 + (r1 - r0) * t) * L.rBelly;
      }
    }
    return 0;
  };

  const makeCollarBandGeo = (uBot, uTop, inset, outset, segs) => {
    const uMid = (uBot + uTop) * 0.5;
    const yBot = uBot * L.pinH;
    const yMid = uMid * L.pinH;
    const yTop = uTop * L.pinH;
    const rInBot = Math.max(0.004 * S, evalPinRadius(uBot) - inset);
    const rOutBot = evalPinRadius(uBot) + outset;
    const rOutMid = evalPinRadius(uMid) + outset + 0.0018 * S;
    const rOutTop = evalPinRadius(uTop) + outset;
    const rInTop = Math.max(0.004 * S, evalPinRadius(uTop) - inset);
    return makeLatheProfile([
      [rInBot, yBot],
      [rOutBot, yBot],
      [rOutMid, yMid],
      [rOutTop, yTop],
      [rInTop, yTop],
      [rInBot, yBot]
    ], segs, null, 40);
  };

  const makeCirclePts = (r, count) => {
    const pts = [];
    for (let i = 0; i < count; i++) {
      const a = (i / count) * Math.PI * 2;
      pts.push([Math.cos(a) * r, Math.sin(a) * r]);
    }
    return pts;
  };

  const matBody = makeMat('mat_pin_body', 'primary_surface', {
    color: pal.body, roughness: 0.42, metalness: 0.04, surfaceFinish: 'satin'
  });
  const matStripe = makeMat('mat_pin_stripe', 'cloth_accent', {
    color: pal.stripe, roughness: 0.36, metalness: 0.06
  });
  const matRubber = makeMat('mat_pin_rubber', 'secondary_trim', {
    color: pal.rubber, roughness: 0.88, metalness: 0.02,
    microTexture: true, microKind: 'rubber'
  });
  const matBrass = makeMat('mat_pin_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matBlush = makeMat('mat_pin_blush', 'organic_skin', {
    color: pal.blush, roughness: 0.46, metalness: 0.02
  });
  const matWood = makeMat('mat_plinth_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.74, metalness: 0.02
  });
  const matWoodTrim = makeMat('mat_plinth_trim', 'wood_natural', {
    color: pal.woodTrim, roughness: 0.78, metalness: 0.02
  });
  const matGlow = makeMat('mat_pin_glow', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.15,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.16,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.16,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.classic_arcade;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_pin_body) matByName.mat_pin_body.color.set(p.body);
    if (matByName.mat_pin_stripe) matByName.mat_pin_stripe.color.set(p.stripe);
    if (matByName.mat_pin_rubber) matByName.mat_pin_rubber.color.set(p.rubber);
    if (matByName.mat_pin_brass) matByName.mat_pin_brass.color.set(p.brass);
    if (matByName.mat_pin_blush) matByName.mat_pin_blush.color.set(p.blush);
    if (matByName.mat_plinth_wood) matByName.mat_plinth_wood.color.set(p.wood);
    if (matByName.mat_plinth_trim) matByName.mat_plinth_trim.color.set(p.woodTrim);
    if (matByName.mat_pin_glow) {
      matByName.mat_pin_glow.color.set(gHex);
      setDayEmissive(matByName.mat_pin_glow, gHex, 0.16);
      setNightEmissive(matByName.mat_pin_glow, gHex, 1.45);
    }
  });

  const latheSeg = lodSeg(24, 14);
  const bodyPairs = [[0, 0]];
  for (const [u, rFrac] of profileStops) {
    bodyPairs.push([rFrac * L.rBelly, u * L.pinH]);
  }
  const pinBodyGeo = makeLatheProfile(bodyPairs, latheSeg, null, 45);
  const pinBody = markNamedPart(makeMesh('pin_body', pinBodyGeo, matBody));
  pinBody.position.set(0, L.pinBaseY, 0);
  animGroup.add(pinBody);
  pinBodyGeo.dispose();

  const rubberBaseGeo = bakeConvexEdgeHighlight(makeCollarBandGeo(0.002, 0.068, 0.008 * S, 0.007 * S, latheSeg));
  const rubberBase = markNamedPart(makeMesh('pin_rubber_base', rubberBaseGeo, matRubber));
  rubberBase.position.set(0, L.pinBaseY, 0);
  animGroup.add(rubberBase);
  rubberBaseGeo.dispose();

  const baseTrimGeo = bakeConvexEdgeHighlight(makeCollarBandGeo(0.068, 0.092, 0.007 * S, 0.005 * S, latheSeg));
  const baseTrim = makeMesh('pin_base_brass_trim', baseTrimGeo, matBrass);
  baseTrim.position.set(0, L.pinBaseY, 0);
  animGroup.add(baseTrim);
  baseTrimGeo.dispose();

  const rRivet = 0.007 * S;
  const rivetGeo = new THREE.SphereGeometry(rRivet, 8, 6);
  const rBaseRing = evalPinRadius(0.080) + 0.004 * S;
  for (let i = 0; i < 4; i++) {
    const ang = (i * Math.PI * 0.5) + Math.PI * 0.25;
    const rivet = makeMesh(`pin_base_rivet_${i + 1}`, rivetGeo, matBrass);
    rivet.position.set(Math.sin(ang) * rBaseRing, L.pinBaseY + L.pinH * 0.080, Math.cos(ang) * rBaseRing);
    animGroup.add(rivet);
  }

  const stripeLowerGeo = bakeConvexEdgeHighlight(makeCollarBandGeo(0.672, 0.714, 0.007 * S, 0.0065 * S, latheSeg));
  const stripeLower = markNamedPart(makeMesh('pin_neck_stripe_lower', stripeLowerGeo, matStripe));
  stripeLower.position.set(0, L.pinBaseY, 0);
  animGroup.add(stripeLower);
  stripeLowerGeo.dispose();

  const glowRingGeo = makeCollarBandGeo(0.720, 0.742, 0.007 * S, 0.0055 * S, latheSeg);
  const glowRing = markNamedPart(makeMesh('pin_neck_glow_ring', glowRingGeo, matGlow, false));
  glowRing.position.set(0, L.pinBaseY, 0);
  animGroup.add(glowRing);
  glowRingGeo.dispose();

  const stripeUpperGeo = bakeConvexEdgeHighlight(makeCollarBandGeo(0.748, 0.788, 0.007 * S, 0.0065 * S, latheSeg));
  const stripeUpper = markNamedPart(makeMesh('pin_neck_stripe_upper', stripeUpperGeo, matStripe));
  stripeUpper.position.set(0, L.pinBaseY, 0);
  animGroup.add(stripeUpper);
  stripeUpperGeo.dispose();

  const rCapButton = L.rHead * 0.34;
  const capButtonGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, -0.006 * S],
    [rCapButton, -0.006 * S],
    [rCapButton, 0.006 * S],
    [rCapButton * 0.72, 0.011 * S],
    [0, 0.012 * S]
  ], 16, null, 40));
  const capButton = makeMesh('pin_head_cap_button', capButtonGeo, matStripe);
  capButton.position.set(0, L.pinBaseY + L.pinH - 0.002 * S, 0);
  animGroup.add(capButton);
  capButtonGeo.dispose();

  const rEyeRing = evalPinRadius(0.905);
  const eyeAz = 0.44;
  for (const [sideTag, sx] of [['l', 1], ['r', -1]]) {
    const eye = buildStylizedEye(`pin_eye_${sideTag}`, {
      radius: L.rEye,
      irisColor: pal.iris,
      pupilShape: 'round',
      highlightStyle: 'anime_dual',
      showLash: false
    });
    eye.group.position.set(
      sx * rEyeRing * Math.sin(eyeAz) * 0.94,
      L.pinBaseY + L.pinH * 0.905,
      rEyeRing * Math.cos(eyeAz) * 0.93
    );
    eye.group.rotation.y = sx * eyeAz * 0.85;
    animGroup.add(eye.group);
  }

  const cheekGeo = makeSmoothBlob(L.rEye * 0.68, {
    wSeg: 10, hSeg: 8, amp: 0.04, freq: 2.0, scaleX: 1.28, scaleY: 0.72, scaleZ: 0.42, seed: 3
  });
  const rCheekRing = evalPinRadius(0.865);
  const cheekAz = 0.68;
  for (const [sideTag, sx] of [['l', 1], ['r', -1]]) {
    const cheek = makeMesh(`pin_cheek_${sideTag}`, cheekGeo, matBlush, false);
    cheek.position.set(
      sx * rCheekRing * Math.sin(cheekAz) * 0.95,
      L.pinBaseY + L.pinH * 0.865,
      rCheekRing * Math.cos(cheekAz) * 0.95
    );
    cheek.rotation.y = sx * cheekAz;
    animGroup.add(cheek);
  }
  cheekGeo.dispose();

  const rBadge = L.rBelly * 0.46;
  const badgeDiscGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    makeCirclePts(rBadge, 20), 0.016 * S, 0.003 * S, { axis: 'z', bevelSegments: 1 }
  ));
  const badgeDisc = markNamedPart(makeMesh('pin_belly_badge', badgeDiscGeo, matBrass));
  badgeDisc.position.set(0, L.pinBaseY + L.bellyY, L.rBelly - 0.004 * S);
  animGroup.add(badgeDisc);
  badgeDiscGeo.dispose();

  const matBadgeDecal = makeCanvasDecal('mat_pin_badge_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#C93B4B';
    ctx2d.lineWidth = 14;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, w * 0.43, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.fillStyle = '#2F6FD6';
    ctx2d.font = 'bold 110px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('10', w * 0.5, h * 0.53, w * 0.62);
  }, { width: 256, height: 256, roughness: 0.34, metalness: 0.12, clipCircle: true });
  mountSurfaceDecal('pin_belly_decal', badgeDisc, matBadgeDecal, [rBadge * 1.72, rBadge * 1.72], {
    face: '+z',
    shape: 'circle',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  const rSideCap = L.rBelly * 0.22;
  const sideCapGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, -0.008 * S],
    [rSideCap, -0.008 * S],
    [rSideCap, 0.005 * S],
    [rSideCap * 0.72, 0.010 * S],
    [0, 0.011 * S]
  ], 14, null, 40));
  for (const [sideTag, sx] of [['l', 1], ['r', -1]]) {
    const cap = makeMesh(`pin_side_cap_${sideTag}`, sideCapGeo, matBrass);
    cap.position.set(sx * (L.rBelly - 0.003 * S), L.pinBaseY + L.bellyY, 0);
    cap.rotation.z = -sx * Math.PI * 0.5;
    animGroup.add(cap);
  }
  sideCapGeo.dispose();

  const backPlateW = L.rBelly * 0.92;
  const backPlateH = L.rBelly * 0.56;
  const backPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(backPlateW, backPlateH, 0.018 * S, 0.004 * S, 1, 2.4));
  const backPlate = markNamedPart(makeMesh('pin_back_plate', backPlateGeo, matRubber));
  backPlate.position.set(0, L.pinBaseY + L.bellyY, -(L.rBelly - 0.004 * S));
  animGroup.add(backPlate);
  backPlateGeo.dispose();

  for (const [sideTag, sx] of [['l', 1], ['r', -1]]) {
    const bRivet = makeMesh(`pin_back_rivet_${sideTag}`, rivetGeo, matBrass);
    bRivet.position.set(sx * (backPlateW * 0.38), L.pinBaseY + L.bellyY, -(L.rBelly + 0.006 * S));
    animGroup.add(bRivet);
  }
  rivetGeo.dispose();

  const matBackDecal = makeCanvasDecal('mat_pin_back_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#2B303A';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 42px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('TOY NO.01', w * 0.5, h * 0.52, w - 44);
  }, { width: 256, height: 128, roughness: 0.44, metalness: 0.10 });
  mountSurfaceDecal('pin_back_decal', backPlate, matBackDecal, [backPlateW * 0.68, backPlateH * 0.72], {
    face: '-z',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  let plinthMesh = null;
  if (hasDisplayPlinth) {
    const plinthGeo = bakeConvexEdgeHighlight(makeRoundedBox(
      L.plinthW, L.plinthH, L.plinthW, 0.010 * S, 2, roleProfile.smoothness, 0.94
    ));
    plinthMesh = markNamedPart(makeMesh('pin_display_plinth', plinthGeo, matWood));
    plinthMesh.position.set(0, L.plinthFootH + L.plinthH * 0.5, 0);
    animGroup.add(plinthMesh);
    plinthGeo.dispose();

    const trimRingGeo = bakeConvexEdgeHighlight(makeRoundedBox(
      L.plinthW + 0.010 * S, 0.012 * S, L.plinthW + 0.010 * S, 0.005 * S, 1, 2.5
    ));
    const trimRing = makeMesh('pin_plinth_trim', trimRingGeo, matWoodTrim);
    trimRing.position.set(0, L.plinthFootH + 0.008 * S, 0);
    animGroup.add(trimRing);
    trimRingGeo.dispose();

    const footPadGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, L.plinthFootH + 0.004 * S, 0.036 * S, 0.005 * S, 1, 2.6));
    const footOff = L.plinthW * 0.5 - 0.028 * S;
    for (const sx of [-1, 1]) {
      for (const sz of [-1, 1]) {
        const pad = makeMesh(`plinth_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footPadGeo, matRubber);
        pad.position.set(sx * footOff, L.plinthFootH * 0.5, sz * footOff);
        animGroup.add(pad);
      }
    }
    footPadGeo.dispose();

    const arrowGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
      [[0, 0.016 * S], [0.010 * S, -0.010 * S], [0, -0.004 * S], [-0.010 * S, -0.010 * S]],
      0.006 * S, 0.0015 * S, { axis: 'y', bevelSegments: 1 }
    ));
    for (const [idx, ax, az] of [[1, -0.044 * S, 0.068 * S], [2, 0, 0.080 * S], [3, 0.044 * S, 0.068 * S]]) {
      const arrow = makeMesh(`plinth_lane_arrow_${idx}`, arrowGeo, matBrass);
      arrow.position.set(ax, L.plinthTopY + 0.001 * S, az);
      animGroup.add(arrow);
    }
    arrowGeo.dispose();
  }

  if (hasCrownFinial) {
    const rCrown = L.rHead * 0.52;
    const crownBandGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [rCrown * 0.72, 0],
      [rCrown, 0],
      [rCrown * 1.12, 0.024 * S],
      [rCrown * 0.84, 0.024 * S],
      [rCrown * 0.72, 0]
    ], 16, null, 38));
    const crownBand = markNamedPart(makeMesh('pin_crown_band', crownBandGeo, matBrass));
    crownBand.position.set(0, L.crownBaseY, 0);
    animGroup.add(crownBand);
    crownBandGeo.dispose();

    const prongGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
      [[-0.011 * S, 0], [0.011 * S, 0], [0, 0.028 * S]],
      0.007 * S, 0.002 * S, { axis: 'z', bevelSegments: 1 }
    ));
    for (let i = 0; i < 4; i++) {
      const ang = i * Math.PI * 0.5;
      const prong = makeMesh(`pin_crown_prong_${i + 1}`, prongGeo, matBrass);
      prong.position.set(
        Math.sin(ang) * (rCrown * 0.96),
        L.crownBaseY + 0.020 * S,
        Math.cos(ang) * (rCrown * 0.96)
      );
      prong.rotation.y = ang;
      animGroup.add(prong);
    }
    prongGeo.dispose();

    const crownGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.016 * S, 0)));
    const crownGem = markNamedPart(makeMesh('pin_crown_gem', crownGemGeo, matGlow, false));
    crownGem.position.set(0, L.crownBaseY + 0.044 * S, 0);
    animGroup.add(crownGem);
    crownGemGeo.dispose();
  }

  addSocket('top_stack', animGroup, [0, L.pinBaseY + L.pinH + (hasCrownFinial ? L.crownTotalH : 0.012 * S), 0], [0, 0, 0], {
    accepts: ['hat', 'prop_small', 'vfx_status']
  });
  addSocket('slot_1', animGroup, [0, L.pinBaseY + L.bellyY, L.rBelly + 0.016 * S], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(pinBody, {
    name: 'col_bowling_pin',
    type: 'capsule',
    parentNode: animGroup,
    layer: 'prop'
  });
  if (plinthMesh) {
    addAutoCollider(plinthMesh, {
      name: 'col_display_plinth',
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
    alignMode: 'bottom-only',
    rigMetrics: {}
  });
}