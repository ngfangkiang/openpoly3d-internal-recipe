// Asset: urban_lifeguard_chair | Pack: camping_outdoor | OpenPoly3D V1.0 Recipe
// Urban elevated lifeguard lookout chair with front ladder, slatted deck, side rescue locker (hinge_mechanism),
// asymmetric rescue buoy & life ring, rear transport wheels, and optional cantilevered sun canopy with night beacon.

export const meta = {
  id: 'urban_lifeguard_chair',
  name: 'Urban Lifeguard Chair',
  pack: 'camping_outdoor',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.95,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'elevated_lookout', 'openable_container', 'rescue_station', 'customizable_colorway'],
  sceneTags: ['urban', 'lifeguard', 'chair', 'pool', 'rescue', 'outdoor', 'prop', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 20, fillRatio: 0.72 },
  socketDescriptions: {
    seat_point: 'Elevated lookout seat surface for a lifeguard character',
    interior_socket: 'Inside the side-mounted rescue equipment locker',
    top_stack: 'Top surface of the closed rescue locker lid',
    slot_1: 'Right armrest utility cup and whistle holder'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'metro_red',
      options: ['metro_red', 'civic_cobalt', 'coastal_slate']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    towerHeight: {
      type: 'number',
      group: 'proportion',
      default: 1.55,
      min: 1.25,
      max: 1.85,
      step: 0.10
    },
    hasSunCanopy: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    openAmount: {
      type: 'number',
      group: 'state',
      default: 0.0,
      min: 0.0,
      max: 1.0,
      step: 0.2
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
      max: 1.15,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Metro Pool Lifeguard',
      values: { colorway: 'metro_red', accentColor: '', towerHeight: 1.55, hasSunCanopy: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Open Chair',
      values: { colorway: 'coastal_slate', accentColor: '', towerHeight: 1.25, hasSunCanopy: false, openAmount: 0.0, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'High Waterfront Tower',
      values: { colorway: 'civic_cobalt', accentColor: '', towerHeight: 1.85, hasSunCanopy: true, openAmount: 0.8, nightMode: false, scale: 1.15 }
    },
    night_or_state: {
      label: 'Night Watch Station',
      values: { colorway: 'metro_red', accentColor: '#FF9E2C', towerHeight: 1.65, hasSunCanopy: true, openAmount: 0.5, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Open Civic Lookout',
      values: { colorway: 'civic_cobalt', accentColor: '#00E5FF', towerHeight: 1.55, hasSunCanopy: false, openAmount: 0.3, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'urban_pool_lane_reel',
    'rescue_life_ring_stand',
    'outdoor_pool_shower_post',
    'municipal_pool_warning_sign'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup, mountOnBounds,
    makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube,
    makeStrutBetween, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['metro_red', 'civic_cobalt', 'coastal_slate'], 'metro_red');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const towerHeight = clamp(options.towerHeight, 1.25, 1.85, 1.55);
  const hasSunCanopy = options.hasSunCanopy !== undefined ? Boolean(options.hasSunCanopy) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.85, 1.15, 1.0);

  setAppliedOptions({ colorway, accentColor, towerHeight, hasSunCanopy, openAmount, nightMode, scale: S });

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id, name: meta.name, pack: meta.pack,
    archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
  });

  const PALETTES = {
    metro_red: {
      frame: '#DDE4EC', seat: '#C93B4B', wood: '#9C6B3F', metal: '#3A414A',
      rubber: '#262B33', canopy: '#D63D49', canopyStripe: '#FFF6E5', buoy: '#E84A27', glow: '#FF9E2C'
    },
    civic_cobalt: {
      frame: '#E4EAF0', seat: '#2F6FD6', wood: '#8B623D', metal: '#343C48',
      rubber: '#242930', canopy: '#2B62BE', canopyStripe: '#F4F8FC', buoy: '#F25C2A', glow: '#00E5FF'
    },
    coastal_slate: {
      frame: '#B8C4D0', seat: '#3D4856', wood: '#7D5836', metal: '#2E343C',
      rubber: '#22262C', canopy: '#3B8C5A', canopyStripe: '#FFF6E5', buoy: '#E04438', glow: '#FFD166'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.metro_red;
  const glowHex = resolveHex(accentColor, pal.glow);

  const seatY = towerHeight * S;
  const footDeckY = seatY - 0.44 * S;
  const footH = 0.045 * S;
  const botHalfW = 0.42 * S;
  const topHalfW = 0.31 * S;
  const botFrontZ = 0.56 * S;
  const botRearZ = -0.50 * S;
  const topFrontZ = 0.28 * S;
  const topRearZ = -0.30 * S;
  const legTopY = seatY - 0.04 * S;
  const seatW = 0.56 * S;
  const seatD = 0.50 * S;
  const armX = topHalfW + 0.015 * S;
  const armY = seatY + 0.24 * S;
  const lockerW = 0.26 * S;
  const lockerH = 0.21 * S;
  const lockerD = 0.34 * S;
  const lockerX = topHalfW + 0.19 * S;
  const lockerY = seatY - 0.08 * S;
  const lockerZ = -0.01 * S;
  const lidThick = 0.032 * S;
  const rungCount = Math.max(3, Math.round((footDeckY - 0.14 * S) / (0.27 * S)));

  const L = strictLayout({
    S, seatY, footDeckY, footH, botHalfW, topHalfW,
    botFrontZ, botRearZ, topFrontZ, topRearZ, legTopY,
    seatW, seatD, armX, armY,
    lockerW, lockerH, lockerD, lockerX, lockerY, lockerZ, lidThick,
    rungCount,
    rLeg: 0.026 * S,
    rWheel: 0.075 * S,
    rCanopy: 0.86 * S,
    smooth: clamp(roleProfile.smoothness, 2.2, 2.55, 2.4)
  });

  const matFrame = makeMat('mat_chair_frame', 'primary_surface', {
    color: pal.frame, roughness: 0.34, metalness: 0.48, hdrMetalness: 0.82
  });
  const matSeat = makeMat('mat_chair_seat', 'secondary_trim', {
    color: pal.seat, roughness: 0.44, metalness: 0.04
  });
  const matWood = makeMat('mat_chair_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.76, metalness: 0.02, microKind: 'wood'
  });
  const matMetal = makeMat('mat_chair_metal', 'metal_hardware', {
    color: pal.metal, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matRubber = makeMat('mat_chair_rubber', 'secondary_trim', {
    color: pal.rubber, roughness: 0.88, metalness: 0.02, microKind: 'rubber'
  });
  const matCanopy = makeMat('mat_chair_canopy', 'cloth_accent', {
    color: pal.canopy, roughness: 0.84, metalness: 0.02, microKind: 'cloth_fold'
  });
  const matWhite = makeMat('mat_chair_white', 'primary_surface', {
    color: pal.canopyStripe, roughness: 0.48, metalness: 0.03
  });
  const matBuoy = makeMat('mat_chair_buoy', 'cloth_accent', {
    color: pal.buoy, roughness: 0.40, metalness: 0.04
  });
  const matGlow = makeMat('mat_chair_glow', 'emissive_core', {
    color: glowHex, roughness: 0.12, metalness: 0.08,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.20,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.20,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.metro_red;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_chair_frame) matByName.mat_chair_frame.color.set(p.frame);
    if (matByName.mat_chair_seat) matByName.mat_chair_seat.color.set(p.seat);
    if (matByName.mat_chair_wood) matByName.mat_chair_wood.color.set(p.wood);
    if (matByName.mat_chair_metal) matByName.mat_chair_metal.color.set(p.metal);
    if (matByName.mat_chair_canopy) matByName.mat_chair_canopy.color.set(p.canopy);
    if (matByName.mat_chair_white) matByName.mat_chair_white.color.set(p.canopyStripe);
    if (matByName.mat_chair_buoy) matByName.mat_chair_buoy.color.set(p.buoy);
    if (matByName.mat_chair_glow) {
      matByName.mat_chair_glow.color.set(gHex);
      setDayEmissive(matByName.mat_chair_glow, gHex, 0.20);
      setNightEmissive(matByName.mat_chair_glow, gHex, 1.45);
    }
  });

  const lerpLeg = (sx, isFront, yVal) => {
    const t = clamp((yVal - L.footH) / (L.legTopY - L.footH), 0, 1, 0);
    const x = sx * (L.botHalfW + (L.topHalfW - L.botHalfW) * t);
    const z0 = isFront ? L.botFrontZ : L.botRearZ;
    const z1 = isFront ? L.topFrontZ : L.topRearZ;
    const z = z0 + (z1 - z0) * t;
    return [x, yVal, z];
  };

  // 1. Base Footpads, Splayed A-Frame Legs & Rear Transport Wheels
  const padGeo = makeRoundedBox(0.11 * S, L.footH, 0.11 * S, 0.014 * S, 2, L.smooth);
  const collarGeo = makeLatheProfile([
    [0, 0], [0.042 * S, 0], [0.042 * S, 0.022 * S], [0.032 * S, 0.052 * S], [0, 0.052 * S]
  ], 10);
  const rivetGeo = new THREE.SphereGeometry(0.011 * S, 8, 6);

  for (const sx of [-1, 1]) {
    const sTag = sx > 0 ? 'l' : 'r';
    for (const isFront of [true, false]) {
      const fTag = isFront ? 'f' : 'b';
      const pBot = lerpLeg(sx, isFront, L.footH);
      const pTop = lerpLeg(sx, isFront, L.legTopY);

      const pad = makeMesh(`chair_footpad_${sTag}_${fTag}`, padGeo, matRubber);
      pad.position.set(pBot[0], L.footH * 0.5, pBot[2]);
      const collar = makeMesh(`chair_leg_collar_${sTag}_${fTag}`, collarGeo, matMetal);
      collar.position.set(pBot[0], L.footH - 0.004 * S, pBot[2]);
      animGroup.add(pad, collar);

      const leg = markNamedPart(makeStrutBetween(
        `chair_leg_${sTag}_${fTag}`,
        [pBot[0], L.footH + 0.01 * S, pBot[2]],
        [pTop[0], L.legTopY + 0.01 * S, pTop[2]],
        L.rLeg, matFrame, { parent: animGroup, embed: 0.018 * S, radialSeg: 10 }
      ));
      void leg;
    }

    // Side structural ties
    makeStrutBetween(`chair_tie_low_${sTag}`, lerpLeg(sx, true, 0.24 * S), lerpLeg(sx, false, 0.24 * S), 0.019 * S, matFrame, { parent: animGroup, embed: 0.015 * S, radialSeg: 8 });
    makeStrutBetween(`chair_tie_mid_${sTag}`, lerpLeg(sx, true, L.footDeckY - 0.028 * S), lerpLeg(sx, false, L.footDeckY - 0.028 * S), 0.021 * S, matFrame, { parent: animGroup, embed: 0.015 * S, radialSeg: 8 });
    makeStrutBetween(`chair_tie_top_${sTag}`, lerpLeg(sx, true, L.legTopY - 0.02 * S), lerpLeg(sx, false, L.legTopY - 0.02 * S), 0.022 * S, matFrame, { parent: animGroup, embed: 0.015 * S, radialSeg: 8 });
  }
  padGeo.dispose();
  collarGeo.dispose();

  // Rear lower & upper crossbars + offset X-bracing (zero Z-fighting)
  makeStrutBetween('chair_rear_bar_low', lerpLeg(-1, false, 0.24 * S), lerpLeg(1, false, 0.24 * S), 0.019 * S, matFrame, { parent: animGroup, embed: 0.015 * S, radialSeg: 8 });
  makeStrutBetween('chair_rear_bar_high', lerpLeg(-1, false, L.legTopY - 0.08 * S), lerpLeg(1, false, L.legTopY - 0.08 * S), 0.019 * S, matFrame, { parent: animGroup, embed: 0.015 * S, radialSeg: 8 });

  const xBotL = lerpLeg(1, false, 0.26 * S);
  const xBotR = lerpLeg(-1, false, 0.26 * S);
  const xTopL = lerpLeg(1, false, L.legTopY - 0.12 * S);
  const xTopR = lerpLeg(-1, false, L.legTopY - 0.12 * S);
  makeStrutBetween('chair_rear_xbrace_1', [xBotL[0], xBotL[1], xBotL[2] + 0.006 * S], [xTopR[0], xTopR[1], xTopR[2] + 0.006 * S], 0.014 * S, matMetal, { parent: animGroup, embed: 0.014 * S, radialSeg: 8 });
  makeStrutBetween('chair_rear_xbrace_2', [xBotR[0], xBotR[1], xBotR[2] - 0.010 * S], [xTopL[0], xTopL[1], xTopL[2] - 0.010 * S], 0.014 * S, matMetal, { parent: animGroup, embed: 0.014 * S, radialSeg: 8 });

  const gussetY = (xBotL[1] + xTopL[1]) * 0.5;
  const gussetZ = (xBotL[2] + xTopL[2]) * 0.5 - 0.002 * S;
  const rearGusset = makeMesh('chair_rear_x_gusset', bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.11 * S, 0.032 * S, 0.008 * S, 1, 2.6)), matMetal);
  rearGusset.position.set(0, gussetY, gussetZ);
  animGroup.add(rearGusset);

  // Rear tilt-and-roll transport wheels (hover 0.008*S above y=0 so footpads sit flat)
  const wheelY = L.rWheel + 0.008 * S;
  const wheelZ = L.botRearZ - 0.085 * S;
  const tireGeo = makeLatheProfile([
    [0, -0.022 * S], [L.rWheel * 0.88, -0.022 * S], [L.rWheel, -0.014 * S],
    [L.rWheel, 0.014 * S], [L.rWheel * 0.88, 0.022 * S], [0, 0.022 * S]
  ], 14);
  const hubGeo = makeLatheProfile([
    [0, -0.026 * S], [L.rWheel * 0.48, -0.026 * S], [L.rWheel * 0.48, 0.026 * S], [0, 0.026 * S]
  ], 10);
  for (const sx of [-1, 1]) {
    const sTag = sx > 0 ? 'l' : 'r';
    const wx = sx * (L.botHalfW + 0.045 * S);
    const pLegW = lerpLeg(sx, false, wheelY + 0.05 * S);
    makeStrutBetween(`chair_wheel_bracket_${sTag}`, pLegW, [wx - sx * 0.025 * S, wheelY, wheelZ], 0.015 * S, matMetal, { parent: animGroup, embed: 0.014 * S, radialSeg: 8 });

    const tire = makeMesh(`chair_transport_tire_${sTag}`, tireGeo, matRubber);
    tire.rotation.z = Math.PI * 0.5;
    tire.position.set(wx, wheelY, wheelZ);
    const hub = makeMesh(`chair_transport_hub_${sTag}`, hubGeo, matMetal);
    hub.rotation.z = Math.PI * 0.5;
    hub.position.set(wx, wheelY, wheelZ);
    animGroup.add(tire, hub);
  }
  tireGeo.dispose();
  hubGeo.dispose();

  // 2. Front Climbing Ladder Rungs (interpolated along front leg slope)
  for (let i = 0; i < L.rungCount; i++) {
    const frac = (i + 1) / (L.rungCount + 1);
    const ry = L.footH + 0.08 * S + frac * (L.footDeckY - L.footH - 0.14 * S);
    const pL = lerpLeg(1, true, ry);
    const pR = lerpLeg(-1, true, ry);
    const rungSpan = Math.abs(pL[0] - pR[0]) + 0.02 * S;
    const rung = markNamedPart(makeMesh(`chair_ladder_rung_${i + 1}`, makeRoundedBox(rungSpan, 0.032 * S, 0.072 * S, 0.008 * S, 2, L.smooth), matWood));
    rung.position.set(0, ry, pL[2]);
    const grip = makeMesh(`chair_ladder_grip_${i + 1}`, makeRoundedBox(rungSpan - 0.08 * S, 0.008 * S, 0.036 * S, 0.003 * S, 1, 2.6), matRubber);
    grip.position.set(0, ry + 0.018 * S, pL[2] + 0.006 * S);
    animGroup.add(rung, grip);
  }

  // 3. Elevated Slatted Footrest Deck
  const deckLegL = lerpLeg(1, true, L.footDeckY);
  const deckW = deckLegL[0] * 2 + 0.06 * S;
  const deckD = 0.42 * S;
  const deckCenterZ = deckLegL[2] + 0.04 * S;
  const deckFrame = markNamedPart(makeMesh('chair_footdeck_frame', makeRoundedBox(deckW, 0.038 * S, deckD, 0.010 * S, 2, L.smooth), matFrame));
  deckFrame.position.set(0, L.footDeckY - 0.014 * S, deckCenterZ);
  animGroup.add(deckFrame);

  const slatCount = 4;
  const slatD = (deckD - 0.06 * S) / slatCount - 0.012 * S;
  for (let i = 0; i < slatCount; i++) {
    const sz = deckCenterZ - deckD * 0.5 + 0.04 * S + (i + 0.5) * ((deckD - 0.08 * S) / slatCount);
    const slat = makeMesh(`chair_footdeck_slat_${i + 1}`, makeRoundedBox(deckW - 0.05 * S, 0.018 * S, slatD, 0.005 * S, 1, 2.5), matWood);
    slat.position.set(0, L.footDeckY + 0.012 * S, sz);
    animGroup.add(slat);
  }
  const kickLip = makeMesh('chair_footdeck_lip', bakeConvexEdgeHighlight(makeRoundedBox(deckW - 0.04 * S, 0.022 * S, 0.024 * S, 0.006 * S, 1, 2.6)), matMetal);
  kickLip.position.set(0, L.footDeckY + 0.018 * S, deckCenterZ + deckD * 0.5 - 0.016 * S);
  animGroup.add(kickLip);

  // 4. Sculpted Lookout Seat, Backrest, Armrests & Rear Signboard Plaque
  const seatSub = makeMesh('chair_seat_subframe', makeRoundedBox(L.topHalfW * 2 + 0.04 * S, 0.042 * S, L.seatD + 0.06 * S, 0.012 * S, 2, L.smooth), matMetal);
  seatSub.position.set(0, L.seatY - 0.032 * S, -0.01 * S);
  const seatPan = markNamedPart(makeMesh('chair_seat_pan', makeRoundedBox(L.seatW, 0.062 * S, L.seatD, 0.024 * S, 3, 2.25), matSeat));
  seatPan.position.set(0, L.seatY + 0.014 * S, 0.01 * S);
  const seatBolsterF = makeMesh('chair_seat_lip_front', makeRoundedBox(L.seatW - 0.04 * S, 0.048 * S, 0.056 * S, 0.022 * S, 2, 2.2), matSeat);
  seatBolsterF.position.set(0, L.seatY + 0.006 * S, 0.01 * S + L.seatD * 0.5 - 0.012 * S);
  animGroup.add(seatSub, seatPan, seatBolsterF);

  // Twin rear backrest stanchions
  for (const sx of [-1, 1]) {
    const sTag = sx > 0 ? 'l' : 'r';
    makeStrutBetween(
      `chair_back_post_${sTag}`,
      [sx * 0.19 * S, L.seatY - 0.02 * S, -0.22 * S],
      [sx * 0.19 * S, L.seatY + 0.56 * S, -0.30 * S],
      0.020 * S, matFrame, { parent: animGroup, embed: 0.016 * S, radialSeg: 8 }
    );
  }
  const backLower = markNamedPart(makeMesh('chair_backrest_lower', makeRoundedBox(L.seatW - 0.04 * S, 0.17 * S, 0.054 * S, 0.020 * S, 2, 2.3), matSeat));
  backLower.position.set(0, L.seatY + 0.24 * S, -0.24 * S);
  backLower.rotation.x = -0.14;
  const backUpper = markNamedPart(makeMesh('chair_backrest_upper', makeRoundedBox(L.seatW, 0.22 * S, 0.056 * S, 0.022 * S, 2, 2.25), matSeat));
  backUpper.position.set(0, L.seatY + 0.48 * S, -0.275 * S);
  backUpper.rotation.x = -0.14;
  animGroup.add(backLower, backUpper);

  // Rear Signboard Plaque + LIFEGUARD Decal (Back 3/4 focal detail)
  const signPlaque = markNamedPart(makeMesh('chair_rear_sign_plaque', bakeConvexEdgeHighlight(makeRoundedBox(0.44 * S, 0.19 * S, 0.022 * S, 0.006 * S, 2, 2.6)), matWhite));
  signPlaque.rotation.x = -0.14;
  mountOnBounds(signPlaque, backUpper, '-z', -0.004 * S, [0, 0, 0], animGroup);

  const matSignDecal = makeCanvasDecal('mat_lifeguard_sign_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#FFF8EE';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#C93B4B';
    ctx2d.lineWidth = 14;
    ctx2d.strokeRect(12, 12, w - 24, h - 24);
    ctx2d.fillStyle = '#C93B4B';
    ctx2d.fillRect(46, h * 0.5 - 48, 32, 96);
    ctx2d.fillRect(14, h * 0.5 - 16, 96, 32);
    ctx2d.fillStyle = '#222831';
    ctx2d.font = 'bold 58px sans-serif';
    ctx2d.textAlign = 'left';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('LIFEGUARD', 132, h * 0.40, w - 154);
    ctx2d.fillStyle = '#C93B4B';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.fillText('RESCUE STATION', 132, h * 0.72, w - 154);
  }, { width: 512, height: 256, roughness: 0.36, metalness: 0.05 });

  mountSurfaceDecal('chair_rear_sign_decal', signPlaque, matSignDecal, [0.40 * S, 0.16 * S], {
    face: '-z',
    surfaceOffset: 0.0045 * S,
    conformToSurface: 'auto',
    parent: animGroup
  });

  // Dual Armrests + Cup/Whistle Holder on Right Armrest
  for (const sx of [-1, 1]) {
    const sTag = sx > 0 ? 'l' : 'r';
    const ax = sx * L.armX;
    makeStrutBetween(`chair_arm_post_f_${sTag}`, [ax, L.seatY - 0.02 * S, 0.16 * S], [ax, L.armY - 0.01 * S, 0.16 * S], 0.017 * S, matFrame, { parent: animGroup, embed: 0.014 * S, radialSeg: 8 });
    makeStrutBetween(`chair_arm_post_b_${sTag}`, [ax, L.seatY - 0.02 * S, -0.20 * S], [ax, L.armY - 0.01 * S, -0.20 * S], 0.017 * S, matFrame, { parent: animGroup, embed: 0.014 * S, radialSeg: 8 });
    const armPad = markNamedPart(makeMesh(`chair_arm_pad_${sTag}`, makeRoundedBox(0.072 * S, 0.036 * S, 0.46 * S, 0.014 * S, 2, 2.3), matSeat));
    armPad.position.set(ax, L.armY + 0.008 * S, -0.01 * S);
    animGroup.add(armPad);
  }
  const cupRing = makeMesh('chair_arm_cup_holder', new THREE.TorusGeometry(0.044 * S, 0.009 * S, 8, 16), matMetal);
  cupRing.rotation.x = Math.PI * 0.5;
  cupRing.position.set(-L.armX - 0.055 * S, L.armY + 0.006 * S, 0.14 * S);
  animGroup.add(cupRing);

  // 5. Side-Mounted Rescue Gear Locker (hinge_mechanism: lid_pivot opens cleanly into open sky)
  makeStrutBetween('chair_locker_brace_f', [L.topHalfW - 0.01 * S, L.seatY - 0.24 * S, 0.10 * S], [L.lockerX, L.lockerY - L.lockerH * 0.45, 0.10 * S], 0.015 * S, matMetal, { parent: animGroup, embed: 0.015 * S, radialSeg: 8 });
  makeStrutBetween('chair_locker_brace_b', [L.topHalfW - 0.01 * S, L.seatY - 0.24 * S, -0.12 * S], [L.lockerX, L.lockerY - L.lockerH * 0.45, -0.12 * S], 0.015 * S, matMetal, { parent: animGroup, embed: 0.015 * S, radialSeg: 8 });
  makeStrutBetween('chair_locker_tie_top', [L.topHalfW - 0.01 * S, L.lockerY, 0], [L.lockerX - L.lockerW * 0.42, L.lockerY, 0], 0.018 * S, matMetal, { parent: animGroup, embed: 0.016 * S, radialSeg: 8 });

  const lockerGeo = makeRecessedPanel(L.lockerW, L.lockerH, L.lockerD, 0.024 * S, L.lockerH * 0.78, 0.008 * S, { upAxis: '+y' });
  const lockerBox = markNamedPart(makeMesh('rescue_locker_base', lockerGeo, matWhite));
  lockerBox.position.set(L.lockerX, L.lockerY, L.lockerZ);
  animGroup.add(lockerBox);
  lockerGeo.dispose();

  // Locker interior rescue contents (First-Aid Kit + Compact Radio)
  const medKit = markNamedPart(makeMesh('rescue_first_aid_kit', makeRoundedBox(0.14 * S, 0.08 * S, 0.16 * S, 0.012 * S, 2, 2.4), matSeat));
  medKit.position.set(L.lockerX, L.lockerY - 0.02 * S, L.lockerZ + 0.04 * S);
  const medCrossV = makeMesh('rescue_med_cross_v', makeRoundedBox(0.022 * S, 0.012 * S, 0.068 * S, 0.003 * S, 1, 2.5), matWhite);
  medCrossV.position.set(L.lockerX, L.lockerY + 0.024 * S, L.lockerZ + 0.04 * S);
  const medCrossH = makeMesh('rescue_med_cross_h', makeRoundedBox(0.068 * S, 0.012 * S, 0.022 * S, 0.003 * S, 1, 2.5), matWhite);
  medCrossH.position.set(L.lockerX, L.lockerY + 0.026 * S, L.lockerZ + 0.04 * S);
  const radioBody = makeMesh('rescue_handheld_radio', makeRoundedBox(0.056 * S, 0.095 * S, 0.044 * S, 0.009 * S, 1, 2.5), matRubber);
  radioBody.position.set(L.lockerX - 0.02 * S, L.lockerY - 0.01 * S, L.lockerZ - 0.09 * S);
  radioBody.rotation.y = 0.22;
  const radioAnt = makeStrutBetween('rescue_radio_ant', [L.lockerX - 0.03 * S, L.lockerY + 0.03 * S, L.lockerZ - 0.09 * S], [L.lockerX - 0.03 * S, L.lockerY + 0.085 * S, L.lockerZ - 0.09 * S], 0.005 * S, matMetal, { parent: animGroup, embed: 0.008 * S, radialSeg: 6 });
  void radioAnt;
  animGroup.add(medKit, medCrossV, medCrossH, radioBody);

  // Locker front status LED & latch
  const lockerLed = makeMesh('rescue_locker_led', makeRoundedBox(0.095 * S, 0.016 * S, 0.014 * S, 0.004 * S, 1, 2.5), matGlow, false);
  lockerLed.position.set(L.lockerX, L.lockerY + L.lockerH * 0.30, L.lockerZ + L.lockerD * 0.5 + 0.006 * S);
  const lockerLatch = makeMesh('rescue_locker_latch', bakeConvexEdgeHighlight(makeRoundedBox(0.046 * S, 0.052 * S, 0.018 * S, 0.005 * S, 1, 2.6)), matMetal);
  lockerLatch.position.set(L.lockerX, L.lockerY + L.lockerH * 0.04, L.lockerZ + L.lockerD * 0.5 + 0.008 * S);
  animGroup.add(lockerLed, lockerLatch);

  // Locker Hinged Lid (zeroed rest pose on lid_pivot, preview openAmount sunk into lidOffset)
  const lidHingeY = L.lockerY + L.lockerH * 0.5;
  const lidHingeZ = L.lockerZ - L.lockerD * 0.5;
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [L.lockerX, lidHingeY, lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-95, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.48, 0, 0] });

  const lidMesh = markNamedPart(makeMesh('rescue_locker_lid', bakeConvexEdgeHighlight(makeRoundedBox(L.lockerW + 0.018 * S, L.lidThick, L.lockerD + 0.018 * S, 0.010 * S, 2, L.smooth)), matSeat));
  lidMesh.position.set(0, L.lidThick * 0.5, L.lockerD * 0.5);
  const lidHandle = makeMesh('rescue_locker_handle', makeRoundedBox(0.11 * S, 0.018 * S, 0.026 * S, 0.006 * S, 1, 2.6), matMetal);
  lidHandle.position.set(0, L.lidThick + 0.008 * S, L.lockerD - 0.036 * S);
  lidOffset.add(lidMesh, lidHandle);

  // 6. Hero Asymmetric Rescue Props: Torpedo Buoy (-X side) & Life Ring (-Z rear)
  const buoyX = -L.topHalfW - 0.095 * S;
  const buoyTopY = L.seatY - 0.06 * S;
  const buoyZ = 0.02 * S;
  makeStrutBetween('chair_buoy_hook', [-L.topHalfW + 0.01 * S, buoyTopY + 0.02 * S, buoyZ], [buoyX, buoyTopY + 0.02 * S, buoyZ], 0.013 * S, matMetal, { parent: animGroup, embed: 0.014 * S, radialSeg: 8 });

  const buoyGeo = makeLatheProfile([
    [0, -0.52 * S], [0.026 * S, -0.49 * S], [0.068 * S, -0.34 * S],
    [0.074 * S, -0.10 * S], [0.058 * S, -0.02 * S], [0, 0]
  ], 12, [0.78, 1.0, 1.15]);
  const buoyMesh = markNamedPart(makeMesh('rescue_torpedo_buoy', buoyGeo, matBuoy));
  buoyMesh.position.set(buoyX, buoyTopY, buoyZ);
  buoyMesh.rotation.z = 0.06;
  const buoyStrap = makeMesh('rescue_buoy_strap', new THREE.TorusGeometry(0.062 * S, 0.009 * S, 6, 14), matRubber);
  buoyStrap.rotation.y = Math.PI * 0.5;
  buoyStrap.position.set(buoyX - 0.03 * S, buoyTopY - 0.24 * S, buoyZ + 0.055 * S);
  animGroup.add(buoyMesh, buoyStrap);
  buoyGeo.dispose();

  // Rear Life Ring mounted on rear-left frame hook (adds back_34 silhouette)
  const ringX = 0.16 * S;
  const ringY = L.footDeckY + 0.10 * S;
  const ringLeg = lerpLeg(1, false, ringY);
  const ringZ = ringLeg[2] - 0.068 * S;
  makeStrutBetween('chair_lifering_hook', [ringX, ringY + 0.15 * S, ringLeg[2] + 0.01 * S], [ringX, ringY + 0.17 * S, ringZ - 0.02 * S], 0.013 * S, matMetal, { parent: animGroup, embed: 0.014 * S, radialSeg: 8 });

  const lifeRing = markNamedPart(makeMesh('rescue_life_ring', new THREE.TorusGeometry(0.21 * S, 0.052 * S, 10, 20), matWhite));
  lifeRing.position.set(ringX, ringY, ringZ);
  animGroup.add(lifeRing);

  const bandGeo = makeRoundedBox(0.068 * S, 0.112 * S, 0.112 * S, 0.014 * S, 1, 2.5);
  for (let bi = 0; bi < 4; bi++) {
    const ang = bi * Math.PI * 0.5 + Math.PI * 0.25;
    const band = makeMesh(`rescue_ring_band_${bi + 1}`, bandGeo, matBuoy);
    band.position.set(ringX + Math.cos(ang) * 0.21 * S, ringY + Math.sin(ang) * 0.21 * S, ringZ);
    band.rotation.z = ang;
    animGroup.add(band);
  }
  bandGeo.dispose();

  // 7. Optional Cantilevered Urban Sun Shade Canopy & Night Beacon (structure knob)
  if (hasSunCanopy) {
    const mastX = -L.topHalfW - 0.03 * S;
    const mastZ = -0.26 * S;
    const mastBotY = L.seatY - 0.18 * S;
    const mastTopY = L.seatY + 1.12 * S;

    for (const [ci, cy] of [[1, L.seatY - 0.04 * S], [2, L.seatY + 0.26 * S]]) {
      const clampBracket = makeMesh(`canopy_mast_clamp_${ci}`, bakeConvexEdgeHighlight(makeRoundedBox(0.095 * S, 0.056 * S, 0.072 * S, 0.010 * S, 1, 2.6)), matMetal);
      clampBracket.position.set(mastX + 0.035 * S, cy, mastZ);
      animGroup.add(clampBracket);
    }

    makeStrutBetween('canopy_mast_pole', [mastX, mastBotY, mastZ], [mastX, mastTopY, mastZ], 0.024 * S, matFrame, { parent: animGroup, embed: 0.015 * S, radialSeg: 10 });
    const canopyCenter = [0, mastTopY + 0.06 * S, -0.02 * S];
    makeStrutBetween('canopy_cantilever_arm', [mastX, mastTopY - 0.08 * S, mastZ], [canopyCenter[0], canopyCenter[1] - 0.06 * S, canopyCenter[2]], 0.021 * S, matMetal, { parent: animGroup, embed: 0.016 * S, radialSeg: 8 });

    const canopyHub = markNamedPart(makeMesh('canopy_hub', makeRoundedBox(0.11 * S, 0.075 * S, 0.11 * S, 0.016 * S, 2, 2.5), matMetal));
    canopyHub.position.set(canopyCenter[0], canopyCenter[1] - 0.05 * S, canopyCenter[2]);
    animGroup.add(canopyHub);

    const canopyGeo = makeLatheProfile([
      [0, 0.24 * S], [0.16 * S, 0.22 * S], [0.46 * S, 0.15 * S],
      [L.rCanopy, 0.0], [L.rCanopy, -0.075 * S], [L.rCanopy * 0.96, -0.075 * S],
      [L.rCanopy * 0.96, -0.012 * S], [0.44 * S, 0.125 * S], [0, 0.20 * S]
    ], 8);
    const canopyMesh = markNamedPart(makeMesh('canopy_shade_dome', canopyGeo, matCanopy));
    canopyMesh.position.set(canopyCenter[0], canopyCenter[1], canopyCenter[2]);
    canopyMesh.rotation.x = 0.08;
    animGroup.add(canopyMesh);
    canopyGeo.dispose();

    // 8 underside radial ribs for architectural realism
    for (let ri = 0; ri < 8; ri++) {
      const a = (ri / 8) * Math.PI * 2;
      const tipX = canopyCenter[0] + Math.cos(a) * L.rCanopy * 0.92;
      const tipZ = canopyCenter[2] + Math.sin(a) * L.rCanopy * 0.92;
      const tipY = canopyCenter[1] - 0.02 * S - Math.sin(a) * L.rCanopy * 0.07;
      makeStrutBetween(`canopy_rib_${ri + 1}`, [canopyCenter[0], canopyCenter[1] - 0.04 * S, canopyCenter[2]], [tipX, tipY, tipZ], 0.008 * S, matMetal, { parent: animGroup, embed: 0.012 * S, radialSeg: 6 });
    }

    // Top finial + compact night-watch safety beacon (localized <= 10% emissive accent)
    const finialGeo = makeLatheProfile([
      [0, 0], [0.055 * S, 0], [0.048 * S, 0.045 * S], [0.022 * S, 0.095 * S], [0, 0.11 * S]
    ], 10);
    const finial = makeMesh('canopy_finial_cap', finialGeo, matMetal);
    finial.position.set(canopyCenter[0], canopyCenter[1] + 0.22 * S, canopyCenter[2] + 0.015 * S);
    const beaconLens = markNamedPart(makeMesh('canopy_night_beacon', new THREE.SphereGeometry(0.042 * S, 10, 8), matGlow, false));
    beaconLens.position.set(canopyCenter[0], canopyCenter[1] - 0.095 * S, canopyCenter[2]);
    animGroup.add(finial, beaconLens);
    finialGeo.dispose();
  }

  // Accent bolts on rear gusset
  for (const [ri, rx, ry] of [[1, -0.032, 0.032], [2, 0.032, 0.032], [3, -0.032, -0.032], [4, 0.032, -0.032]]) {
    const rv = makeMesh(`chair_gusset_rivet_${ri}`, rivetGeo, matFrame);
    rv.position.set(rx * S, gussetY + ry * S, gussetZ - 0.016 * S);
    animGroup.add(rv);
  }
  rivetGeo.dispose();

  // Sockets & Colliders
  addSocket('seat_point', animGroup, [0, L.seatY + 0.045 * S, 0.02 * S], [0, 0, 0], {
    accepts: ['character_rider', 'character_driver']
  });
  addSocket('interior_socket', animGroup, [L.lockerX, L.lockerY + 0.01 * S, L.lockerZ], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });
  addSocket('top_stack', lidOffset, [0, L.lidThick + 0.01 * S, L.lockerD * 0.5], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', animGroup, [-L.armX - 0.055 * S, L.armY + 0.01 * S, 0.14 * S], [0, 0, 0], {
    accepts: ['prop_small', 'tool']
  });

  addAutoCollider(animGroup, { name: 'col_lifeguard_chair_main', type: 'box', parentNode: animGroup, layer: 'prop' });
  addAutoCollider(lockerBox, { name: 'col_rescue_locker', type: 'box', parentNode: animGroup, layer: 'prop' });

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