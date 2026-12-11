// Asset: felt_blackjack_layout | Pack: boardgame_pack | OpenPoly3D V1.0 Recipe
// Semicircular tabletop felt blackjack layout with padded rail, chip bank, card shoe, and dealt 21 hand.

export const meta = {
  id: 'felt_blackjack_layout',
  name: 'Felt Blackjack Layout',
  pack: 'boardgame_pack',
  archetype: 'loot_pickup',
  rigClass: 'handheld_showcase',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'tabletop',
    clearanceRadius: 0.36,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['collectible_pickup', 'tabletop_boardgame', 'customizable_colorway'],
  sceneTags: ['blackjack', 'casino', 'boardgame', 'felt', 'cards', 'chips', 'tabletop', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
  socketDescriptions: {
    pickup_center: 'Primary pickup anchor at the geometric center of the blackjack layout',
    tabletop_center: 'Center felt zone for placing extra card decks, dice, or chip stacks'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'emerald_classic',
      options: ['emerald_classic', 'royal_crimson', 'midnight_vip']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    layoutWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.60,
      min: 0.44,
      max: 0.72,
      step: 0.04
    },
    betSpots: {
      type: 'number',
      group: 'structure',
      default: 5,
      min: 3,
      max: 5,
      step: 1
    },
    hasDealerAccessories: {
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
      min: 0.80,
      max: 1.25,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Classic Emerald Layout',
      values: { colorway: 'emerald_classic', accentColor: '', layoutWidth: 0.60, betSpots: 5, hasDealerAccessories: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Travel Mat',
      values: { colorway: 'emerald_classic', accentColor: '', layoutWidth: 0.44, betSpots: 3, hasDealerAccessories: false, nightMode: false, scale: 0.82 }
    },
    grand_max: {
      label: 'Grand Crimson High-Roller',
      values: { colorway: 'royal_crimson', accentColor: '', layoutWidth: 0.72, betSpots: 5, hasDealerAccessories: true, nightMode: false, scale: 1.22 }
    },
    night_or_state: {
      label: 'Midnight VIP Lounge',
      values: { colorway: 'midnight_vip', accentColor: '#00E5FF', layoutWidth: 0.64, betSpots: 4, hasDealerAccessories: true, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Three-Spot Private Table',
      values: { colorway: 'royal_crimson', accentColor: '#FF9E2C', layoutWidth: 0.56, betSpots: 3, hasDealerAccessories: true, nightMode: false, scale: 0.95 }
    }
  },
  relatedAssets: [
    'casino_chip_caddy',
    'wooden_card_shuffler',
    'velvet_dice_tray',
    'vintage_playing_deck'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, clampInt, pick, resolveHex, strictLayout,
    inferPropVfxRoleProfile,
    makeMat, makeMesh, makeRoundedBox, makeBeveledExtrude, makeRecessedPanel,
    makeLatheProfile, makeTaperedTube, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['emerald_classic', 'royal_crimson', 'midnight_vip'], 'emerald_classic');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const layoutWidth = clamp(options.layoutWidth, 0.44, 0.72, 0.60);
  const betSpots = clampInt(options.betSpots, 3, 5, 5);
  const hasDealerAccessories = options.hasDealerAccessories !== undefined ? Boolean(options.hasDealerAccessories) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.80, 1.25, 1.0);

  setAppliedOptions({
    colorway, accentColor, layoutWidth, betSpots, hasDealerAccessories, nightMode, scale: scaleVal
  });

  const roleProfile = inferPropVfxRoleProfile({
    id: meta.id,
    name: meta.name,
    pack: meta.pack,
    archetype: meta.archetype,
    sceneTags: meta.sceneTags
  });

  const PALETTES = {
    emerald_classic: {
      felt: '#1F6B43',
      feltLine: '#E8C568',
      wood: '#6E4124',
      leather: '#3B2820',
      brass: '#D4A24C',
      glow: '#FF9E2C',
      chipA: '#C93B4B',
      chipB: '#2F6FD6',
      chipC: '#2E8B57',
      chipD: '#2B303A'
    },
    royal_crimson: {
      felt: '#7D2232',
      feltLine: '#F0D078',
      wood: '#542D1A',
      leather: '#2C2224',
      brass: '#E2B455',
      glow: '#FF9E2C',
      chipA: '#E8E2D0',
      chipB: '#2F6FD6',
      chipC: '#3B8C5A',
      chipD: '#2B303A'
    },
    midnight_vip: {
      felt: '#1D3557',
      feltLine: '#A8DADC',
      wood: '#3A3238',
      leather: '#232730',
      brass: '#B8C4D0',
      glow: '#00E5FF',
      chipA: '#C93B4B',
      chipB: '#E6B84C',
      chipC: '#3B8C5A',
      chipD: '#4A5568'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.emerald_classic;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const w = layoutWidth * S;
  const halfW = w * 0.5;
  const d = layoutWidth * 0.68 * S;
  const halfD = d * 0.5;
  const footH = 0.014 * S;
  const baseH = 0.026 * S;
  const feltH = 0.008 * S;
  const feltTopY = footH + baseH + feltH;
  const railInset = 0.036 * S;
  const innerHalfW = halfW - railInset;
  const innerHalfD = halfD - railInset;
  const rRail = 0.019 * S;
  const dealerZ = -halfD + 0.068 * S;
  const trayW = w * 0.28;
  const trayD = 0.064 * S;
  const trayH = 0.024 * S;
  const rChip = 0.0115 * S;
  const rBetRing = 0.021 * S;
  const rFoot = 0.016 * S;
  const rPuck = 0.015 * S;

  const L = strictLayout({
    S, w, halfW, d, halfD, footH, baseH, feltH, feltTopY,
    railInset, innerHalfW, innerHalfD, rRail, dealerZ,
    trayW, trayD, trayH, rChip, rBetRing, rFoot, rPuck,
    betSpots, hasDealerAccessories
  });

  const matFelt = makeMat('mat_blackjack_felt', 'cloth_accent', {
    color: pal.felt,
    roughness: 0.88,
    metalness: 0.0,
    microKind: 'cloth_fold',
    weathering: roleProfile.weatheringPreset
  });
  const matWood = makeMat('mat_blackjack_wood', 'wood_natural', {
    color: pal.wood,
    roughness: 0.68,
    metalness: 0.03
  });
  const matLeather = makeMat('mat_blackjack_leather', 'secondary_trim', {
    color: pal.leather,
    roughness: 0.54,
    metalness: 0.04,
    microKind: 'leather'
  });
  const matBrass = makeMat('mat_blackjack_brass', 'metal_hardware', {
    color: pal.brass,
    roughness: 0.24,
    metalness: 0.56,
    hdrMetalness: 0.90
  });
  const matDarkIron = makeMat('mat_blackjack_iron', 'metal_hardware', {
    color: '#2E333B',
    roughness: 0.36,
    metalness: 0.52,
    hdrMetalness: 0.82
  });
  const matCardStock = makeMat('mat_card_stock', 'primary_surface', {
    color: '#FFF6E5',
    roughness: 0.46,
    metalness: 0.02
  });
  const matCardBack = makeMat('mat_card_back', 'cloth_accent', {
    color: '#B83344',
    roughness: 0.48,
    metalness: 0.02
  });
  const matChipA = makeMat('mat_chip_a', 'primary_surface', { color: pal.chipA, roughness: 0.26, metalness: 0.08 });
  const matChipB = makeMat('mat_chip_b', 'primary_surface', { color: pal.chipB, roughness: 0.26, metalness: 0.08 });
  const matChipC = makeMat('mat_chip_c', 'primary_surface', { color: pal.chipC, roughness: 0.26, metalness: 0.08 });
  const matChipD = makeMat('mat_chip_d', 'primary_surface', { color: pal.chipD, roughness: 0.28, metalness: 0.10 });
  const matAcrylic = makeMat('mat_acrylic_clear', 'glass_clear', {
    color: '#D8F3FF',
    roughness: 0.10,
    metalness: 0.12,
    transparent: true,
    opacity: 0.36,
    side: THREE.FrontSide,
    depthWrite: false
  });
  const matGlow = makeMat('mat_blackjack_glow', 'emissive_core', {
    color: glowHex,
    roughness: 0.14,
    metalness: 0.10,
    emissive: glowHex,
    emissiveIntensity: nightMode ? 1.35 : 0.14,
    dayEmissive: glowHex,
    dayEmissiveIntensity: 0.14,
    nightEmissive: glowHex,
    nightEmissiveIntensity: 1.35,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.emerald_classic;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_blackjack_felt) matByName.mat_blackjack_felt.color.set(p.felt);
    if (matByName.mat_blackjack_wood) matByName.mat_blackjack_wood.color.set(p.wood);
    if (matByName.mat_blackjack_leather) matByName.mat_blackjack_leather.color.set(p.leather);
    if (matByName.mat_blackjack_brass) matByName.mat_blackjack_brass.color.set(p.brass);
    if (matByName.mat_chip_a) matByName.mat_chip_a.color.set(p.chipA);
    if (matByName.mat_chip_b) matByName.mat_chip_b.color.set(p.chipB);
    if (matByName.mat_chip_c) matByName.mat_chip_c.color.set(p.chipC);
    if (matByName.mat_chip_d) matByName.mat_chip_d.color.set(p.chipD);
    if (matByName.mat_blackjack_glow) {
      matByName.mat_blackjack_glow.color.set(gHex);
      setDayEmissive(matByName.mat_blackjack_glow, gHex, 0.14);
      setNightEmissive(matByName.mat_blackjack_glow, gHex, 1.35);
    }
  });

  const buildDShape2D = (rx, backY, arcSpanY, segs) => {
    const pts = [];
    const straightShoulderY = backY - arcSpanY * 0.28;
    pts.push([-rx, backY]);
    pts.push([rx, backY]);
    pts.push([rx, straightShoulderY]);
    for (let i = 1; i < segs; i++) {
      const a = (i / segs) * Math.PI;
      const x = Math.cos(a) * rx;
      const y = straightShoulderY - Math.sin(a) * (arcSpanY * 0.72);
      pts.push([x, y]);
    }
    pts.push([-rx, straightShoulderY]);
    return pts;
  };

  const framePts = buildDShape2D(L.halfW, L.halfD, L.d, 22);
  const frameGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(framePts, L.baseH, 0.004 * S, {
    axis: 'y', cornerRadius: 0.012 * S, bevelSegments: 2
  }));
  const frameMesh = markNamedPart(makeMesh('blackjack_wood_frame', frameGeo, matWood));
  frameMesh.position.set(0, L.footH + L.baseH * 0.5, 0);
  animGroup.add(frameMesh);
  frameGeo.dispose();

  const feltPts = buildDShape2D(L.innerHalfW, L.innerHalfD, L.d - L.railInset * 2, 22);
  const feltGeo = makeBeveledExtrude(feltPts, L.feltH, 0.0018 * S, {
    axis: 'y', cornerRadius: 0.008 * S, bevelSegments: 1
  });
  const feltMesh = markNamedPart(makeMesh('blackjack_felt_mat', feltGeo, matFelt));
  feltMesh.position.set(0, L.footH + L.baseH + L.feltH * 0.5, 0);
  animGroup.add(feltMesh);
  feltGeo.dispose();

  const matFeltDecal = makeCanvasDecal('mat_blackjack_felt_decal', (ctx2d, cw, ch) => {
    ctx2d.clearRect(0, 0, cw, ch);
    ctx2d.save();
    ctx2d.beginPath();
    const pad = 16;
    const rx = cw * 0.5 - pad;
    const shoulderY = ch * 0.30;
    const arcRY = ch - pad - shoulderY;
    ctx2d.moveTo(pad, pad);
    ctx2d.lineTo(cw - pad, pad);
    ctx2d.lineTo(cw - pad, shoulderY);
    ctx2d.ellipse(cw * 0.5, shoulderY, rx, arcRY, 0, 0, Math.PI, false);
    ctx2d.closePath();
    ctx2d.clip();

    ctx2d.strokeStyle = pal.feltLine;
    ctx2d.lineWidth = 4;
    ctx2d.beginPath();
    ctx2d.ellipse(cw * 0.5, shoulderY, rx - 14, arcRY - 14, 0, 0.08 * Math.PI, 0.92 * Math.PI, false);
    ctx2d.stroke();

    ctx2d.lineWidth = 2.5;
    ctx2d.beginPath();
    ctx2d.ellipse(cw * 0.5, shoulderY, rx * 0.68, arcRY * 0.64, 0, 0.12 * Math.PI, 0.88 * Math.PI, false);
    ctx2d.stroke();

    ctx2d.beginPath();
    ctx2d.ellipse(cw * 0.5, shoulderY, rx * 0.50, arcRY * 0.46, 0, 0.14 * Math.PI, 0.86 * Math.PI, false);
    ctx2d.stroke();

    ctx2d.fillStyle = pal.feltLine;
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.font = 'bold 24px serif';
    ctx2d.fillText('BLACKJACK PAYS 3 TO 2', cw * 0.5, ch * 0.38, cw * 0.68);
    ctx2d.font = 'bold 16px sans-serif';
    ctx2d.fillText('DEALER MUST STAND ON 17', cw * 0.5, ch * 0.47, cw * 0.58);
    ctx2d.font = 'bold 17px serif';
    ctx2d.fillText('INSURANCE PAYS 2 TO 1', cw * 0.5, ch * 0.58, cw * 0.52);

    ctx2d.globalAlpha = 0.20;
    ctx2d.font = 'bold 54px serif';
    ctx2d.fillText('\u2660  \u2665  \u2666  \u2663', cw * 0.5, ch * 0.25, cw * 0.62);
    ctx2d.globalAlpha = 1.0;

    for (let i = 0; i < L.betSpots; i++) {
      const t = L.betSpots === 1 ? 0.5 : i / (L.betSpots - 1);
      const ang = (0.18 + t * 0.64) * Math.PI;
      const bx = cw * 0.5 - Math.cos(ang) * (rx * 0.80);
      const by = shoulderY + Math.sin(ang) * (arcRY * 0.78);
      ctx2d.strokeStyle = pal.feltLine;
      ctx2d.lineWidth = 3.5;
      ctx2d.beginPath();
      ctx2d.arc(bx, by, 24, 0, Math.PI * 2);
      ctx2d.stroke();
      ctx2d.lineWidth = 1.5;
      ctx2d.beginPath();
      ctx2d.arc(bx, by, 18, 0, Math.PI * 2);
      ctx2d.stroke();
    }
    ctx2d.restore();
  }, { width: 512, height: 512, roughness: 0.84, metalness: 0.04, transparent: true });

  mountSurfaceDecal('blackjack_felt_layout_decal', feltMesh, matFeltDecal, [L.innerHalfW * 1.92, L.innerHalfD * 1.92], {
    face: '+y',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  const railPts = [];
  const railRX = L.halfW - L.rRail * 0.92;
  const railShoulderZ = -L.halfD + L.d * 0.28;
  const railArcRZ = L.d * 0.72 - L.rRail * 0.92;
  railPts.push([-railRX, L.feltTopY + L.rRail * 0.42, -L.halfD + 0.022 * S]);
  railPts.push([-railRX, L.feltTopY + L.rRail * 0.42, railShoulderZ]);
  for (let i = 1; i <= 18; i++) {
    const a = (i / 19) * Math.PI;
    railPts.push([
      -Math.cos(a) * railRX,
      L.feltTopY + L.rRail * 0.42,
      railShoulderZ + Math.sin(a) * railArcRZ
    ]);
  }
  railPts.push([railRX, L.feltTopY + L.rRail * 0.42, railShoulderZ]);
  railPts.push([railRX, L.feltTopY + L.rRail * 0.42, -L.halfD + 0.022 * S]);
  const railGeo = makeTaperedTube(railPts, L.rRail, 32, 10, {
    profile: 'd_trim', aspect: 0.86, normalHint: [0, 1, 0], capEnds: true
  });
  animGroup.add(markNamedPart(makeMesh('blackjack_padded_rail', railGeo, matLeather)));
  railGeo.dispose();

  const rearBarGeo = bakeConvexEdgeHighlight(makeRoundedBox(
    L.w - L.rRail * 2.2, 0.024 * S, 0.028 * S, 0.006 * S, 2, 2.4
  ));
  const rearBar = markNamedPart(makeMesh('dealer_rear_bumper', rearBarGeo, matWood));
  rearBar.position.set(0, L.feltTopY + 0.007 * S, -L.halfD + 0.019 * S);
  animGroup.add(rearBar);
  rearBarGeo.dispose();

  const capGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.032 * S, 0.030 * S, 0.034 * S, 0.006 * S, 1, 2.6));
  const rivetGeo = new THREE.SphereGeometry(0.0045 * S, 8, 6);
  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const cap = makeMesh(`rail_brass_cap_${tag}`, capGeo, matBrass);
    cap.position.set(sx * railRX, L.feltTopY + 0.008 * S, -L.halfD + 0.020 * S);
    animGroup.add(cap);

    const rev = makeMesh(`rail_cap_rivet_${tag}`, rivetGeo, matDarkIron);
    rev.position.set(sx * railRX, L.feltTopY + 0.024 * S, -L.halfD + 0.020 * S);
    animGroup.add(rev);

    const ledStripGeo = makeRoundedBox(0.008 * S, 0.006 * S, L.d * 0.18, 0.002 * S, 1, 2.2);
    const ledStrip = makeMesh(`rail_led_accent_${tag}`, ledStripGeo, matGlow, false);
    ledStrip.position.set(sx * (L.innerHalfW - 0.006 * S), L.feltTopY + 0.003 * S, -L.halfD + L.d * 0.22);
    animGroup.add(ledStrip);
    ledStripGeo.dispose();
  }
  capGeo.dispose();
  rivetGeo.dispose();

  const footGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0], [L.rFoot * 0.78, 0], [L.rFoot, L.footH * 0.45],
    [L.rFoot * 0.88, L.footH + 0.004 * S], [0, L.footH + 0.004 * S]
  ], 10));
  const footCoords = [
    [-L.halfW * 0.76, -L.halfD * 0.76, 'bl'],
    [L.halfW * 0.76, -L.halfD * 0.76, 'br'],
    [-L.halfW * 0.56, L.halfD * 0.46, 'fl'],
    [L.halfW * 0.56, L.halfD * 0.46, 'fr']
  ];
  for (const [fx, fz, fTag] of footCoords) {
    const foot = makeMesh(`layout_foot_${fTag}`, footGeo, matBrass);
    foot.position.set(fx, 0, fz);
    animGroup.add(foot);
  }
  footGeo.dispose();

  const trayGeo = bakeConvexEdgeHighlight(makeRecessedPanel(
    L.trayW, L.trayH, L.trayD, 0.007 * S, L.trayH * 0.62, 0.003 * S, { upAxis: '+y' }
  ));
  const trayMesh = markNamedPart(makeMesh('dealer_chip_tray', trayGeo, matDarkIron));
  trayMesh.position.set(0, L.feltTopY + L.trayH * 0.5 - 0.004 * S, L.dealerZ);
  animGroup.add(trayMesh);
  trayGeo.dispose();

  const trayTrimGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.trayW + 0.008 * S, 0.005 * S, 0.008 * S, 0.002 * S, 1, 2.4));
  const trayTrim = makeMesh('dealer_tray_brass_lip', trayTrimGeo, matBrass);
  trayTrim.position.set(0, L.feltTopY + L.trayH - 0.004 * S, L.dealerZ + L.trayD * 0.5);
  animGroup.add(trayTrim);
  trayTrimGeo.dispose();

  const bankChipGeo = makeLatheProfile([
    [0, -0.020 * S], [L.rChip * 0.92, -0.020 * S], [L.rChip, -0.017 * S],
    [L.rChip, 0.017 * S], [L.rChip * 0.92, 0.020 * S], [0, 0.020 * S]
  ], 12);
  const chipMats = [matChipA, matChipB, matChipC, matChipD];
  const innerTraySpan = L.trayW - 0.026 * S;
  for (let c = 0; c < 4; c++) {
    const cx = -innerTraySpan * 0.5 + ((c + 0.5) / 4) * innerTraySpan;
    const bankStack = makeMesh(`dealer_chip_bank_${c + 1}`, bankChipGeo, chipMats[c]);
    bankStack.rotation.x = Math.PI * 0.5;
    bankStack.position.set(cx, L.feltTopY + L.rChip + 0.004 * S, L.dealerZ);
    animGroup.add(bankStack);
  }
  bankChipGeo.dispose();

  const betRingGeo = bakeConvexEdgeHighlight(new THREE.TorusGeometry(L.rBetRing, 0.0026 * S, 6, 18));
  const stackChipGeo = makeLatheProfile([
    [0, 0], [L.rChip * 0.95, 0], [L.rChip, 0.002 * S],
    [L.rChip, 0.014 * S], [L.rChip * 0.92, 0.016 * S], [0, 0.016 * S]
  ], 12);
  const betShoulderZ = -L.halfD + L.d * 0.30;
  const betArcRX = L.innerHalfW * 0.78;
  const betArcRZ = (L.innerHalfD - betShoulderZ) * 0.78;

  for (let i = 0; i < L.betSpots; i++) {
    const t = L.betSpots === 1 ? 0.5 : i / (L.betSpots - 1);
    const ang = (0.18 + t * 0.64) * Math.PI;
    const bx = -Math.cos(ang) * betArcRX;
    const bz = betShoulderZ + Math.sin(ang) * betArcRZ;

    const ring = makeMesh(`bet_spot_ring_${i + 1}`, betRingGeo, matBrass);
    ring.rotation.x = Math.PI * 0.5;
    ring.position.set(bx, L.feltTopY + 0.0012 * S, bz);
    animGroup.add(ring);

    const stackHScale = 0.65 + (i % 3) * 0.35;
    const chipStack = makeMesh(`player_bet_stack_${i + 1}`, stackChipGeo, chipMats[i % chipMats.length]);
    chipStack.position.set(bx, L.feltTopY - 0.001 * S, bz);
    chipStack.scale.set(1, stackHScale, 1);
    animGroup.add(chipStack);
  }
  betRingGeo.dispose();
  stackChipGeo.dispose();

  if (L.hasDealerAccessories) {
    const shoeX = -L.w * 0.27;
    const shoeZ = L.dealerZ + 0.008 * S;
    const shoeYaw = 0.22;
    const shoeBodyGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.048 * S, 0.044 * S, 0.088 * S, 0.005 * S, 2, 2.4));
    const shoeBody = markNamedPart(makeMesh('dealer_card_shoe', shoeBodyGeo, matDarkIron));
    shoeBody.position.set(shoeX, L.feltTopY + 0.020 * S, shoeZ);
    shoeBody.rotation.y = shoeYaw;
    animGroup.add(shoeBody);
    shoeBodyGeo.dispose();

    const shoeCoverGeo = makeRoundedBox(0.042 * S, 0.006 * S, 0.076 * S, 0.002 * S, 1, 2.2);
    const shoeCover = makeMesh('dealer_shoe_acrylic_lid', shoeCoverGeo, matAcrylic, false);
    shoeCover.position.set(shoeX, L.feltTopY + 0.045 * S, shoeZ);
    shoeCover.rotation.y = shoeYaw;
    animGroup.add(shoeCover);
    shoeCoverGeo.dispose();

    const shoeDeckGeo = makeRoundedBox(0.036 * S, 0.032 * S, 0.056 * S, 0.002 * S, 1, 2.2);
    const shoeDeck = makeMesh('dealer_shoe_cards', shoeDeckGeo, matCardStock);
    shoeDeck.position.set(shoeX + Math.sin(shoeYaw) * 0.012 * S, L.feltTopY + 0.022 * S, shoeZ + Math.cos(shoeYaw) * 0.012 * S);
    shoeDeck.rotation.y = shoeYaw;
    animGroup.add(shoeDeck);
    shoeDeckGeo.dispose();

    const rollerGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, -0.018 * S], [0.006 * S, -0.018 * S], [0.006 * S, 0.018 * S], [0, 0.018 * S]
    ], 10));
    const roller = makeMesh('dealer_shoe_brass_roller', rollerGeo, matBrass);
    roller.position.set(shoeX + Math.sin(shoeYaw) * 0.040 * S, L.feltTopY + 0.016 * S, shoeZ + Math.cos(shoeYaw) * 0.040 * S);
    roller.rotation.set(0, shoeYaw, Math.PI * 0.5);
    animGroup.add(roller);
    rollerGeo.dispose();

    const discX = L.w * 0.27;
    const discZ = L.dealerZ + 0.008 * S;
    const discYaw = -0.22;
    const discBaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.046 * S, 0.008 * S, 0.064 * S, 0.002 * S, 1, 2.4));
    const discBase = markNamedPart(makeMesh('dealer_discard_base', discBaseGeo, matBrass));
    discBase.position.set(discX, L.feltTopY + 0.003 * S, discZ);
    discBase.rotation.y = discYaw;
    animGroup.add(discBase);
    discBaseGeo.dispose();

    const discWallGeo = makeRoundedBox(0.004 * S, 0.036 * S, 0.060 * S, 0.001 * S, 1, 2.2);
    for (const wx of [-1, 1]) {
      const wall = makeMesh(`discard_acrylic_wall_${wx > 0 ? 'l' : 'r'}`, discWallGeo, matAcrylic, false);
      wall.position.set(
        discX + Math.cos(discYaw) * wx * 0.020 * S,
        L.feltTopY + 0.023 * S,
        discZ - Math.sin(discYaw) * wx * 0.020 * S
      );
      wall.rotation.y = discYaw;
      animGroup.add(wall);
    }
    discWallGeo.dispose();

    const discCardsGeo = makeRoundedBox(0.034 * S, 0.018 * S, 0.050 * S, 0.002 * S, 1, 2.2);
    const discCards = makeMesh('dealer_discard_cards', discCardsGeo, matCardBack);
    discCards.position.set(discX, L.feltTopY + 0.016 * S, discZ);
    discCards.rotation.y = discYaw;
    animGroup.add(discCards);
    discCardsGeo.dispose();

    const puckGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, 0], [L.rPuck * 0.92, 0], [L.rPuck, 0.003 * S],
      [L.rPuck, 0.009 * S], [L.rPuck * 0.88, 0.011 * S], [0, 0.011 * S]
    ], 14));
    const puck = markNamedPart(makeMesh('dealer_button_puck', puckGeo, matBrass));
    puck.position.set(-L.w * 0.14, L.feltTopY - 0.001 * S, L.dealerZ + 0.064 * S);
    animGroup.add(puck);
    puckGeo.dispose();

    const makeCardFaceMat = (matName, rankText, suitText, suitHex) => makeCanvasDecal(matName, (ctx2d, cw, ch) => {
      ctx2d.fillStyle = '#FFFDF7';
      ctx2d.fillRect(0, 0, cw, ch);
      ctx2d.strokeStyle = '#D8CFC0';
      ctx2d.lineWidth = 6;
      ctx2d.strokeRect(4, 4, cw - 8, ch - 8);
      ctx2d.fillStyle = suitHex;
      ctx2d.font = 'bold 34px serif';
      ctx2d.textAlign = 'left';
      ctx2d.textBaseline = 'top';
      ctx2d.fillText(rankText, 14, 10, 48);
      ctx2d.font = 'bold 64px serif';
      ctx2d.textAlign = 'center';
      ctx2d.textBaseline = 'middle';
      ctx2d.fillText(suitText, cw * 0.5, ch * 0.54, cw * 0.72);
    }, { width: 128, height: 176, roughness: 0.42, metalness: 0.02, transparent: false });

    const matAceFace = makeCardFaceMat('mat_card_ace_spades', 'A', '\u2660', '#1D2228');
    const matKingFace = makeCardFaceMat('mat_card_king_hearts', 'K', '\u2665', '#C93B4B');

    const cardW = 0.036 * S;
    const cardD = 0.052 * S;
    const cardH = 0.0024 * S;
    const cardGeo = makeRoundedBox(cardW, cardH, cardD, 0.0008 * S, 1, 2.2);

    const dealerHole = makeMesh('dealt_card_dealer_hole', cardGeo, matCardBack);
    dealerHole.position.set(-0.018 * S, L.feltTopY + cardH * 0.5, L.dealerZ + 0.068 * S);
    dealerHole.rotation.y = -0.08 + (rand() - 0.5) * 0.06;
    animGroup.add(dealerHole);

    const dealerUp = makeMesh('dealt_card_dealer_up', cardGeo, matCardStock);
    dealerUp.position.set(0.016 * S, L.feltTopY + cardH * 1.6, L.dealerZ + 0.072 * S);
    dealerUp.rotation.y = 0.10 + (rand() - 0.5) * 0.06;
    animGroup.add(dealerUp);

    const playerAce = markNamedPart(makeMesh('dealt_card_player_ace', cardGeo, matCardStock));
    playerAce.position.set(-0.014 * S, L.feltTopY + cardH * 0.5, L.halfD * 0.14);
    playerAce.rotation.y = -0.14;
    animGroup.add(playerAce);

    const playerKing = markNamedPart(makeMesh('dealt_card_player_king', cardGeo, matCardStock));
    playerKing.position.set(0.016 * S, L.feltTopY + cardH * 1.8, L.halfD * 0.16);
    playerKing.rotation.y = 0.12;
    animGroup.add(playerKing);
    cardGeo.dispose();

    mountSurfaceDecal('card_ace_face_decal', playerAce, matAceFace, [cardW * 0.92, cardD * 0.92], {
      face: '+y', surfaceOffset: 0.0012 * S, parent: playerAce
    });
    mountSurfaceDecal('card_king_face_decal', playerKing, matKingFace, [cardW * 0.92, cardD * 0.92], {
      face: '+y', surfaceOffset: 0.0012 * S, parent: playerKing
    });
  }

  addSocket('pickup_center', animGroup, [0, L.feltTopY + 0.02 * S, 0], [0, 0, 0], {
    provides: 'pickup'
  });
  addSocket('tabletop_center', animGroup, [0, L.feltTopY, 0.02 * S], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(animGroup, {
    name: 'col_blackjack_layout',
    type: 'box',
    parentNode: animGroup,
    layer: 'pickup'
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