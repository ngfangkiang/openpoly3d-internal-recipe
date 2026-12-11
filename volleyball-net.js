// Asset: volleyball_net | Pack: casual_minigame_pack | OpenPoly3D V1.0 Recipe
// Stylized vinyl-chibi tournament volleyball net with padded telescopic posts, tension winch, antennas & court kit.
// Rig: static_diorama | Pivot: bottom-center | Align: bottom-only

export const meta = {
  id: 'volleyball_net',
  name: 'Volleyball Net',
  pack: 'casual_minigame_pack',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 2.75,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'sports_barrier', 'night_illuminated', 'customizable_colorway'],
  sceneTags: ['volleyball', 'net', 'sports', 'beach', 'court', 'minigame', 'outdoor', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    front_entry: 'Court centerline floor anchor in front of the net',
    top_stack: 'Center crest of the top canvas tape for score/status signifiers',
    slot_1: 'Left post cap mount for flags, cameras, or match beacons',
    slot_2: 'Right post cap mount for flags, cameras, or match beacons'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'pro_beach',
      options: ['pro_beach', 'indoor_arena', 'sunset_resort']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    netWidth: {
      type: 'number',
      group: 'proportion',
      default: 4.8,
      min: 3.6,
      max: 6.0,
      step: 0.2
    },
    netHeight: {
      type: 'number',
      group: 'proportion',
      default: 2.25,
      min: 1.95,
      max: 2.55,
      step: 0.05
    },
    hasAntennas: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasCourtKit: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    nightMode: {
      type: 'boolean',
      group: 'state',
      default: false
    }
  },
  presets: {
    default_hero: {
      label: 'Pro Beach Tournament',
      values: { colorway: 'pro_beach', accentColor: '', netWidth: 4.8, netHeight: 2.25, hasAntennas: true, hasCourtKit: true, nightMode: false }
    },
    compact_min: {
      label: 'Compact Practice Net',
      values: { colorway: 'indoor_arena', accentColor: '', netWidth: 3.6, netHeight: 1.95, hasAntennas: false, hasCourtKit: false, nightMode: false }
    },
    grand_max: {
      label: 'Championship Wide Court',
      values: { colorway: 'pro_beach', accentColor: '#FF9E2C', netWidth: 6.0, netHeight: 2.55, hasAntennas: true, hasCourtKit: true, nightMode: false }
    },
    night_or_state: {
      label: 'Night Beach Finals',
      values: { colorway: 'sunset_resort', accentColor: '#00E5FF', netWidth: 4.8, netHeight: 2.30, hasAntennas: true, hasCourtKit: true, nightMode: true }
    },
    alt_silhouette: {
      label: 'Indoor Match Minimal',
      values: { colorway: 'indoor_arena', accentColor: '#FF3B6B', netWidth: 5.2, netHeight: 2.15, hasAntennas: true, hasCourtKit: false, nightMode: false }
    }
  },
  relatedAssets: [
    'beach_volleyball',
    'referee_umpire_chair',
    'beach_parasol_umbrella',
    'court_ball_cart'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeMat, makeMesh, makeStrutBetween, makeRoundedBox, makeLatheProfile,
    makeBeveledExtrude, makeSmoothBlob, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['pro_beach', 'indoor_arena', 'sunset_resort'], 'pro_beach');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const netWidth = clamp(options.netWidth, 3.6, 6.0, 4.8);
  const netHeight = clamp(options.netHeight, 1.95, 2.55, 2.25);
  const hasAntennas = options.hasAntennas !== undefined ? Boolean(options.hasAntennas) : true;
  const hasCourtKit = options.hasCourtKit !== undefined ? Boolean(options.hasCourtKit) : true;
  const nightMode = Boolean(options.nightMode);

  setAppliedOptions({
    colorway, accentColor, netWidth, netHeight, hasAntennas, hasCourtKit, nightMode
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
    pro_beach: {
      pad: '#2F6FD6',
      tape: '#FFF6E5',
      cord: '#2B313B',
      metal: '#B8C4D0',
      iron: '#3A414A',
      brass: '#D4A24C',
      stripe: '#E0443E',
      ballA: '#F5C443',
      ballB: '#2F6FD6',
      glow: '#FF9E2C',
      bannerText: 'BEACH PRO'
    },
    indoor_arena: {
      pad: '#C93B4B',
      tape: '#F4F7FA',
      cord: '#262B33',
      metal: '#C4CFD9',
      iron: '#323842',
      brass: '#D8AB54',
      stripe: '#D9383A',
      ballA: '#2F6FD6',
      ballB: '#F2C14E',
      glow: '#00E5FF',
      bannerText: 'ARENA PRO'
    },
    sunset_resort: {
      pad: '#3B8C5A',
      tape: '#FFF4DE',
      cord: '#362F2A',
      metal: '#C9C0B1',
      iron: '#423A36',
      brass: '#E2A84B',
      stripe: '#FF6B4A',
      ballA: '#FF7B54',
      ballB: '#4ECDC4',
      glow: '#00E5FF',
      bannerText: 'SUNSET CUP'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.pro_beach;
  const glowHex = resolveHex(accentColor, pal.glow);

  const smoothVal = Math.min(2.55, Math.max(2.15, roleProfile.smoothness || 2.35));
  const netBandH = 0.96;
  const topTapeH = 0.092;
  const botTapeH = 0.068;
  const tapeD = 0.036;
  const sideBandW = 0.072;
  const sideBandD = 0.042;
  const postGap = 0.24;
  const netInnerW = netWidth - postGap * 2;
  const postX = netWidth * 0.5;
  const netTopY = netHeight;
  const netBotY = netHeight - netBandH;
  const postTopY = netHeight + 0.14;
  const rPost = 0.046;
  const rPostUpper = 0.036;
  const rPad = 0.082;
  const padBotY = 0.14;
  const padTopY = Math.min(netBotY + 0.16, 1.48);
  const basePlateH = 0.052;
  const rBase = 0.185;
  const rCordH = 0.0085;
  const rCordV = 0.0075;
  const rAntenna = 0.014;
  const antennaTopY = netTopY + 0.68;
  const rStake = 0.022;
  const guyAnchorX = postX + 0.64;
  const guyAnchorZ = 0.42;
  const rBall = 0.135;
  const ballX = postX - 0.34;
  const ballZ = 0.36;

  const L = strictLayout({
    smoothVal, netWidth, netHeight, netBandH, topTapeH, botTapeH, tapeD,
    sideBandW, sideBandD, postGap, netInnerW, postX, netTopY, netBotY, postTopY,
    rPost, rPostUpper, rPad, padBotY, padTopY, basePlateH, rBase,
    rCordH, rCordV, rAntenna, antennaTopY, rStake, guyAnchorX, guyAnchorZ,
    rBall, ballX, ballZ
  });

  const matPad = makeMat('mat_vnet_pad', 'primary_surface', {
    color: pal.pad, roughness: 0.44, metalness: 0.04, microTexture: true, microKind: 'leather'
  });
  const matTape = makeMat('mat_vnet_tape', 'cloth_accent', {
    color: pal.tape, roughness: 0.84, metalness: 0.02, microTexture: true, microKind: 'cloth_fold'
  });
  const matCord = makeMat('mat_vnet_cord', 'cloth_accent', {
    color: pal.cord, roughness: 0.88, metalness: 0.02, microTexture: true, microKind: 'woven_basket'
  });
  const matMetal = makeMat('mat_vnet_metal', 'metal_hardware', {
    color: pal.metal, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
  });
  const matIron = makeMat('mat_vnet_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86
  });
  const matBrass = makeMat('mat_vnet_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matStripe = makeMat('mat_vnet_stripe', 'secondary_trim', {
    color: pal.stripe, roughness: 0.42, metalness: 0.06
  });
  const matBallA = makeMat('mat_vnet_ball_a', 'primary_surface', {
    color: pal.ballA, roughness: 0.46, metalness: 0.03, microTexture: true, microKind: 'leather'
  });
  const matBallB = makeMat('mat_vnet_ball_b', 'secondary_trim', {
    color: pal.ballB, roughness: 0.46, metalness: 0.03, microTexture: true, microKind: 'leather'
  });
  const matGlow = makeMat('mat_vnet_glow', 'emissive_core', {
    color: glowHex, roughness: 0.12, metalness: 0.14,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.16,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.16,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.pro_beach;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_vnet_pad) matByName.mat_vnet_pad.color.set(p.pad);
    if (matByName.mat_vnet_tape) matByName.mat_vnet_tape.color.set(p.tape);
    if (matByName.mat_vnet_cord) matByName.mat_vnet_cord.color.set(p.cord);
    if (matByName.mat_vnet_metal) matByName.mat_vnet_metal.color.set(p.metal);
    if (matByName.mat_vnet_iron) matByName.mat_vnet_iron.color.set(p.iron);
    if (matByName.mat_vnet_brass) matByName.mat_vnet_brass.color.set(p.brass);
    if (matByName.mat_vnet_stripe) matByName.mat_vnet_stripe.color.set(p.stripe);
    if (matByName.mat_vnet_ball_a) matByName.mat_vnet_ball_a.color.set(p.ballA);
    if (matByName.mat_vnet_ball_b) matByName.mat_vnet_ball_b.color.set(p.ballB);
    if (matByName.mat_vnet_glow) {
      matByName.mat_vnet_glow.color.set(gHex);
      setDayEmissive(matByName.mat_vnet_glow, gHex, 0.16);
      setNightEmissive(matByName.mat_vnet_glow, gHex, 1.45);
    }
  });

  // ---- Primary: Twin Telescopic Posts, Weighted Bases & Protective Foam Pads ----
  const basePlateGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [L.rBase, 0],
    [L.rBase, L.basePlateH * 0.52],
    [L.rBase * 0.88, L.basePlateH],
    [L.rPost * 1.45, L.basePlateH + 0.036],
    [L.rPost * 1.15, L.basePlateH + 0.088],
    [0, L.basePlateH + 0.088]
  ], 16));

  const lowerShaftTopY = L.padTopY + 0.18;
  const lowerPostGeo = makeLatheProfile([
    [0, L.basePlateH * 0.6],
    [L.rPost, L.basePlateH * 0.6],
    [L.rPost, lowerShaftTopY],
    [L.rPost * 1.24, lowerShaftTopY + 0.012],
    [L.rPost * 1.24, lowerShaftTopY + 0.056],
    [L.rPostUpper * 1.08, lowerShaftTopY + 0.068],
    [0, lowerShaftTopY + 0.068]
  ], 14);

  const upperPostGeo = makeLatheProfile([
    [0, lowerShaftTopY + 0.02],
    [L.rPostUpper, lowerShaftTopY + 0.02],
    [L.rPostUpper, L.postTopY - 0.06],
    [L.rPostUpper * 1.32, L.postTopY - 0.048],
    [L.rPostUpper * 1.32, L.postTopY - 0.012],
    [L.rPostUpper * 0.92, L.postTopY],
    [0, L.postTopY]
  ], 14);

  const padH = L.padTopY - L.padBotY;
  const padGeo = makeLatheProfile([
    [0, 0],
    [L.rPad * 0.88, 0],
    [L.rPad, 0.028],
    [L.rPad * 1.02, padH * 0.5],
    [L.rPad, padH - 0.028],
    [L.rPad * 0.88, padH],
    [0, padH]
  ], 16);

  const strapRingGeo = makeLatheProfile([
    [0, -0.022],
    [L.rPad + 0.012, -0.022],
    [L.rPad + 0.014, 0],
    [L.rPad + 0.012, 0.022],
    [0, 0.022]
  ], 14);

  const beaconGeo = makeLatheProfile([
    [0, 0],
    [L.rPostUpper * 0.86, 0],
    [L.rPostUpper * 0.82, 0.036],
    [L.rPostUpper * 0.42, 0.056],
    [0, 0.060]
  ], 12);

  const boltGeo = new THREE.CylinderGeometry(0.015, 0.015, 0.028, 6);
  const pulleyWheelGeo = new THREE.CylinderGeometry(0.032, 0.032, 0.024, 10);
  pulleyWheelGeo.rotateX(Math.PI * 0.5);

  for (const side of ['l', 'r']) {
    const sgn = side === 'l' ? -1 : 1;
    const px = sgn * L.postX;

    const basePlate = markNamedPart(makeMesh(`post_base_${side}`, basePlateGeo, matIron));
    basePlate.position.set(px, 0, 0);
    animGroup.add(basePlate);

    for (let bi = 0; bi < 4; bi++) {
      const ang = (bi * Math.PI * 0.5) + Math.PI * 0.25;
      const bolt = makeMesh(`base_bolt_${side}_${bi + 1}`, boltGeo, matBrass);
      bolt.position.set(px + Math.cos(ang) * (L.rBase * 0.72), L.basePlateH + 0.008, Math.sin(ang) * (L.rBase * 0.72));
      animGroup.add(bolt);
    }

    const lowerPost = markNamedPart(makeMesh(`post_lower_${side}`, lowerPostGeo, matIron));
    lowerPost.position.set(px, 0, 0);
    animGroup.add(lowerPost);

    const upperPost = markNamedPart(makeMesh(`post_upper_${side}`, upperPostGeo, matMetal));
    upperPost.position.set(px, 0, 0);
    animGroup.add(upperPost);

    const padMesh = markNamedPart(makeMesh(`post_pad_${side}`, padGeo, matPad));
    padMesh.position.set(px, L.padBotY, 0);
    animGroup.add(padMesh);

    for (const [si, frac] of [[1, 0.16], [2, 0.50], [3, 0.84]]) {
      const strap = makeMesh(`post_strap_${side}_${si}`, strapRingGeo, matIron);
      strap.position.set(px, L.padBotY + padH * frac, 0);
      animGroup.add(strap);
    }

    const pulley = makeMesh(`post_pulley_${side}`, pulleyWheelGeo, matBrass);
    pulley.position.set(px - sgn * (L.rPostUpper + 0.016), L.netTopY - L.topTapeH * 0.4, 0);
    animGroup.add(pulley);

    const beacon = makeMesh(`post_beacon_${side}`, beaconGeo, matGlow, false);
    beacon.position.set(px, L.postTopY - 0.006, 0);
    animGroup.add(beacon);
  }
  basePlateGeo.dispose(); lowerPostGeo.dispose(); upperPostGeo.dispose();
  padGeo.dispose(); strapRingGeo.dispose(); beaconGeo.dispose();
  boltGeo.dispose(); pulleyWheelGeo.dispose();

  // ---- Primary: Reinforced Canvas Top/Bottom Tapes, Side Sleeves & Tension Straps ----
  const topTapeGeo = makeRoundedBox(L.netInnerW + 0.02, L.topTapeH, L.tapeD, 0.012, 2, L.smoothVal);
  const topTape = markNamedPart(makeMesh('net_top_tape', topTapeGeo, matTape));
  topTape.position.set(0, L.netTopY - L.topTapeH * 0.5, 0);
  animGroup.add(topTape);
  topTapeGeo.dispose();

  const botTapeGeo = makeRoundedBox(L.netInnerW + 0.02, L.botTapeH, L.tapeD * 0.92, 0.010, 2, L.smoothVal);
  const botTape = markNamedPart(makeMesh('net_bottom_tape', botTapeGeo, matTape));
  botTape.position.set(0, L.netBotY + L.botTapeH * 0.5, 0);
  animGroup.add(botTape);
  botTapeGeo.dispose();

  const sideBandGeo = makeRoundedBox(L.sideBandW, L.netBandH + 0.012, L.sideBandD, 0.011, 2, L.smoothVal);
  for (const side of ['l', 'r']) {
    const sgn = side === 'l' ? -1 : 1;
    const bandX = sgn * (L.netInnerW * 0.5);
    const band = markNamedPart(makeMesh(`net_side_band_${side}`, sideBandGeo, matTape));
    band.position.set(bandX, L.netBotY + L.netBandH * 0.5, 0);
    animGroup.add(band);

    const cableTop = makeStrutBetween(
      `tension_cable_top_${side}`,
      [bandX, L.netTopY - L.topTapeH * 0.45, 0],
      [sgn * L.postX, L.netTopY - L.topTapeH * 0.45, 0],
      0.011, matMetal, { embed: 0.02, radialSeg: 8, parent: animGroup }
    );
    markNamedPart(cableTop);

    makeStrutBetween(
      `tension_strap_mid_${side}`,
      [bandX, L.netBotY + L.netBandH * 0.5, 0],
      [sgn * L.postX, L.netBotY + L.netBandH * 0.5, 0],
      0.009, matIron, { embed: 0.02, radialSeg: 6, parent: animGroup }
    );

    makeStrutBetween(
      `tension_cable_bot_${side}`,
      [bandX, L.netBotY + L.botTapeH * 0.5, 0],
      [sgn * L.postX, L.netBotY + L.botTapeH * 0.5, 0],
      0.010, matMetal, { embed: 0.02, radialSeg: 8, parent: animGroup }
    );
  }
  sideBandGeo.dispose();

  // ---- Primary: 3D Woven Net Mesh Grid (Non-Coplanar Z-Offset Cords) ----
  const innerSpanY = L.netBandH - L.topTapeH - L.botTapeH + 0.032;
  const innerSpanX = L.netInnerW - L.sideBandW + 0.032;
  const netMidY = L.netBotY + L.netBandH * 0.5 - (L.topTapeH - L.botTapeH) * 0.5;

  const hRows = 5;
  const hCordGeo = new THREE.CylinderGeometry(L.rCordH, L.rCordH, innerSpanX, 6, 1);
  hCordGeo.rotateZ(Math.PI * 0.5);
  for (let ri = 0; ri < hRows; ri++) {
    const t = (ri + 1) / (hRows + 1);
    const cy = (L.netBotY + L.botTapeH) + (L.netBandH - L.topTapeH - L.botTapeH) * t;
    const cord = makeMesh(`net_cord_h_${ri + 1}`, hCordGeo, matCord);
    cord.position.set(0, cy, -0.0065);
    animGroup.add(cord);
  }
  hCordGeo.dispose();

  const vCols = Math.max(12, Math.round(L.netInnerW / 0.24));
  const vCordGeo = new THREE.CylinderGeometry(L.rCordV, L.rCordV, innerSpanY, 6, 1);
  for (let ci = 0; ci < vCols; ci++) {
    const t = (ci + 1) / (vCols + 1);
    const cx = -innerSpanX * 0.5 + innerSpanX * t;
    const cord = makeMesh(`net_cord_v_${ci + 1}`, vCordGeo, matCord);
    cord.position.set(cx, netMidY, 0.0065);
    animGroup.add(cord);
  }
  vCordGeo.dispose();

  // ---- Secondary: Top Tape Tournament Banner Decals (Front +Z & Back -Z) ----
  const matBannerDecal = makeCanvasDecal('mat_vnet_banner_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = pal.pad;
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = pal.tape;
    ctx2d.fillRect(0, 6, w, h - 12);
    ctx2d.fillStyle = pal.stripe;
    ctx2d.fillRect(14, 14, 22, h - 28);
    ctx2d.fillRect(w - 36, 14, 22, h - 28);
    ctx2d.fillStyle = pal.pad;
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText(pal.bannerText, w * 0.5, h * 0.52, w - 96);
  }, { width: 512, height: 64, roughness: 0.78, metalness: 0.02 });

  const bannerW = Math.min(L.netInnerW * 0.56, 2.25);
  mountSurfaceDecal('net_banner_front', topTape, matBannerDecal, [bannerW, L.topTapeH * 0.78], {
    face: '+z', surfaceOffset: 0.0045, parent: animGroup
  });
  mountSurfaceDecal('net_banner_back', topTape, matBannerDecal, [bannerW, L.topTapeH * 0.78], {
    face: '-z', surfaceOffset: 0.0045, parent: animGroup
  });

  // ---- Secondary: Right-Post Mechanical Tension Winch Assembly (Asymmetric Hero Detail) ----
  const winchY = L.padTopY + 0.09;
  const winchX = L.postX + L.rPost + 0.048;
  const winchBoxGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.096, 0.125, 0.092, 0.014, 2, 2.4));
  const winchBox = markNamedPart(makeMesh('winch_housing', winchBoxGeo, matIron));
  winchBox.position.set(winchX, winchY, 0);
  animGroup.add(winchBox);
  winchBoxGeo.dispose();

  const winchDrumGeo = makeLatheProfile([
    [0, -0.052], [0.044, -0.052], [0.044, -0.038], [0.028, -0.034],
    [0.028, 0.034], [0.044, 0.038], [0.044, 0.052], [0, 0.052]
  ], 12);
  winchDrumGeo.rotateX(Math.PI * 0.5);
  const winchDrum = makeMesh('winch_drum', winchDrumGeo, matBrass);
  winchDrum.position.set(winchX + 0.012, winchY, 0);
  animGroup.add(winchDrum);
  winchDrumGeo.dispose();

  makeStrutBetween('winch_crank_arm', [winchX + 0.02, winchY, 0.046], [winchX + 0.02, winchY + 0.115, 0.072], 0.011, matMetal, { embed: 0.015, radialSeg: 8, parent: animGroup });
  const crankHandleGeo = makeLatheProfile([
    [0, 0], [0.015, 0], [0.019, 0.018], [0.018, 0.072], [0.014, 0.088], [0, 0.088]
  ], 10);
  crankHandleGeo.rotateX(Math.PI * 0.5);
  const crankHandle = makeMesh('winch_crank_handle', crankHandleGeo, matStripe);
  crankHandle.position.set(winchX + 0.02, winchY + 0.115, 0.068);
  animGroup.add(crankHandle);
  crankHandleGeo.dispose();

  makeStrutBetween('winch_cable_up', [winchX, winchY + 0.05, 0], [L.postX + L.rPostUpper * 0.9, L.netTopY - L.topTapeH * 0.4, 0], 0.008, matMetal, { embed: 0.018, radialSeg: 6, parent: animGroup });

  // ---- Structure Knob 1: Striped Fiberglass Boundary Antennas ----
  if (hasAntennas) {
    const antSpan = L.antennaTopY - L.netBotY;
    const stripeCount = 8;
    const segH = antSpan / stripeCount;
    const antSegGeo = new THREE.CylinderGeometry(L.rAntenna, L.rAntenna, segH + 0.004, 8, 1);
    const tipGeo = new THREE.SphereGeometry(L.rAntenna * 1.28, 10, 8);
    const pocketGeo = makeRoundedBox(0.044, L.netBandH * 0.92, L.sideBandD + 0.016, 0.009, 1, 2.3);

    for (const side of ['l', 'r']) {
      const sgn = side === 'l' ? -1 : 1;
      const ax = sgn * (L.netInnerW * 0.5 - L.sideBandW * 0.65);

      const pocket = makeMesh(`antenna_pocket_${side}`, pocketGeo, matPad);
      pocket.position.set(ax, L.netBotY + L.netBandH * 0.5, 0);
      animGroup.add(pocket);

      for (let si = 0; si < stripeCount; si++) {
        const seg = makeMesh(`antenna_${side}_seg_${si + 1}`, antSegGeo, si % 2 === 0 ? matStripe : matTape);
        seg.position.set(ax, L.netBotY + segH * (si + 0.5), 0);
        animGroup.add(seg);
      }

      const tip = markNamedPart(makeMesh(`antenna_tip_${side}`, tipGeo, matGlow, false));
      tip.position.set(ax, L.antennaTopY + 0.006, 0);
      animGroup.add(tip);
    }
    antSegGeo.dispose(); tipGeo.dispose(); pocketGeo.dispose();
  }

  // ---- Structure Knob 2: Court Kit (Guy Wires, Stakes, Flip Scoreboard & Volleyball) ----
  if (hasCourtKit) {
    const stakeGeo = makeLatheProfile([
      [0, 0], [L.rStake * 0.55, 0], [L.rStake, 0.08], [L.rStake, 0.17],
      [L.rStake * 1.45, 0.19], [L.rStake * 1.35, 0.22], [0, 0.22]
    ], 8);

    for (const side of ['l', 'r']) {
      const sgn = side === 'l' ? -1 : 1;
      for (const sz of [-1, 1]) {
        const sx = sgn * L.guyAnchorX;
        const gz = sz * L.guyAnchorZ;
        const stake = makeMesh(`guy_stake_${side}_${sz > 0 ? 'f' : 'b'}`, stakeGeo, matBrass);
        stake.position.set(sx, 0, gz);
        animGroup.add(stake);

        makeStrutBetween(
          `guy_rope_${side}_${sz > 0 ? 'f' : 'b'}`,
          [sgn * L.postX, L.postTopY - 0.05, sz * 0.02],
          [sx, 0.16, gz],
          0.008, matTape, { embed: 0.02, radialSeg: 6, parent: animGroup }
        );
      }
    }
    stakeGeo.dispose();

    // Left-post Flip Scoreboard (Asymmetric Hero Counterweight to Right Winch)
    const sbY = L.padTopY + 0.16;
    const sbX = -L.postX - 0.26;
    makeStrutBetween('scoreboard_arm', [-L.postX, sbY, 0], [sbX + 0.14, sbY, 0], 0.018, matIron, { embed: 0.025, radialSeg: 8, parent: animGroup });

    const sbFrameGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.38, 0.24, 0.064, 0.016, 2, 2.35));
    const sbFrame = markNamedPart(makeMesh('scoreboard_frame', sbFrameGeo, matIron));
    sbFrame.position.set(sbX, sbY, 0);
    animGroup.add(sbFrame);
    sbFrameGeo.dispose();

    const sbLedBarGeo = makeRoundedBox(0.30, 0.022, 0.072, 0.006, 1, 2.2);
    const sbLedBar = makeMesh('scoreboard_led_bar', sbLedBarGeo, matGlow, false);
    sbLedBar.position.set(sbX, sbY + 0.118, 0);
    animGroup.add(sbLedBar);
    sbLedBarGeo.dispose();

    const matScoreDecal = makeCanvasDecal('mat_vnet_score_decal', (ctx2d, w, h) => {
      ctx2d.fillStyle = '#222831';
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.fillStyle = '#FFF6E5';
      ctx2d.fillRect(10, 14, w * 0.44, h - 28);
      ctx2d.fillRect(w * 0.52, 14, w * 0.44, h - 28);
      ctx2d.fillStyle = pal.pad;
      ctx2d.font = 'bold 74px sans-serif';
      ctx2d.textAlign = 'center';
      ctx2d.textBaseline = 'middle';
      ctx2d.fillText('21', w * 0.28, h * 0.54, w * 0.38);
      ctx2d.fillStyle = pal.stripe;
      ctx2d.fillText('18', w * 0.74, h * 0.54, w * 0.38);
    }, { width: 256, height: 128, roughness: 0.38, metalness: 0.04, transparent: false });

    mountSurfaceDecal('scoreboard_face_front', sbFrame, matScoreDecal, [0.33, 0.18], {
      face: '+z', surfaceOffset: 0.0045, parent: animGroup
    });
    mountSurfaceDecal('scoreboard_face_back', sbFrame, matScoreDecal, [0.33, 0.18], {
      face: '-z', surfaceOffset: 0.0045, parent: animGroup
    });

    // Stylized Volleyball Resting in Low Court Ring beside Right Post
    const ringGeo = makeLatheProfile([
      [0, 0], [L.rBall * 0.84, 0], [L.rBall * 0.88, 0.022], [L.rBall * 0.72, 0.034],
      [L.rBall * 0.62, 0.016], [0, 0.016]
    ], 16);
    const ballStand = makeMesh('volleyball_ring_stand', ringGeo, matIron);
    ballStand.position.set(L.ballX, 0, L.ballZ);
    animGroup.add(ballStand);
    ringGeo.dispose();

    const ballCoreGeo = makeSmoothBlob(L.rBall, { wSeg: 16, hSeg: 12, amp: 0.008, freq: 2.0, seed: 11 });
    const ballCore = markNamedPart(makeMesh('court_volleyball', ballCoreGeo, matTape));
    ballCore.position.set(L.ballX, L.rBall + 0.014, L.ballZ);
    animGroup.add(ballCore);
    ballCoreGeo.dispose();

    const ballBandGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
      [[-L.rBall * 0.42, -L.rBall * 0.92], [L.rBall * 0.42, -L.rBall * 0.92], [L.rBall * 0.52, L.rBall * 0.92], [-L.rBall * 0.52, L.rBall * 0.92]],
      L.rBall * 1.92, 0.014, { axis: 'z', cornerRadius: 0.024, bevelSegments: 1 }
    ));
    const bandA = makeMesh('volleyball_panel_a', ballBandGeo, matBallA);
    bandA.scale.set(0.76, 0.76, 0.76);
    bandA.position.set(L.ballX, L.rBall + 0.014, L.ballZ);
    bandA.rotation.set(0.35, 0.42, 0.24);
    animGroup.add(bandA);

    const bandB = makeMesh('volleyball_panel_b', ballBandGeo, matBallB);
    bandB.scale.set(0.76, 0.76, 0.76);
    bandB.position.set(L.ballX, L.rBall + 0.014, L.ballZ);
    bandB.rotation.set(-0.62, 1.48, 0.78);
    animGroup.add(bandB);
    ballBandGeo.dispose();
  }

  // ---- Sockets & Analytical Colliders ----
  addSocket('front_entry', animGroup, [0, 0, 1.15], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('top_stack', animGroup, [0, L.netTopY + 0.01, 0], [0, 0, 0], {
    accepts: ['vfx_status', 'prop_small']
  });
  addSocket('slot_1', animGroup, [-L.postX, L.postTopY + 0.06, 0], [0, 0, 0], {
    accepts: ['vfx_status', 'prop_small']
  });
  addSocket('slot_2', animGroup, [L.postX, L.postTopY + 0.06, 0], [0, 0, 0], {
    accepts: ['vfx_status', 'prop_small']
  });

  addCollider({
    name: 'col_post_l',
    type: 'box',
    parentNode: animGroup,
    center: [-L.postX, L.postTopY * 0.5, 0],
    halfExtents: [L.rBase, L.postTopY * 0.5, L.rBase],
    layer: 'prop'
  });
  addCollider({
    name: 'col_post_r',
    type: 'box',
    parentNode: animGroup,
    center: [L.postX, L.postTopY * 0.5, 0],
    halfExtents: [L.rBase, L.postTopY * 0.5, L.rBase],
    layer: 'prop'
  });
  addCollider({
    name: 'col_net_barrier',
    type: 'box',
    parentNode: animGroup,
    center: [0, L.netBotY + L.netBandH * 0.5, 0],
    halfExtents: [L.netInnerW * 0.5, L.netBandH * 0.5, 0.05],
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