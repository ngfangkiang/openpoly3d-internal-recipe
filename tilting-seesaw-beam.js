// Asset: tilting_seesaw_beam | Pack: casual_minigame_pack | OpenPoly3D V1.0 Recipe
// Hero: Sculpted A-frame fulcrum pedestal + zeroed Z-roll tilting balance beam + arcade tread decals
// Knobs: colorway, accentColor, beamLength, hasSideBumpers, tiltRatio, nightMode, scale

export const meta = {
  id: 'tilting_seesaw_beam',
  name: 'Tilting Seesaw Beam',
  pack: 'casual_minigame_pack',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 2.35,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'kinetic_obstacle', 'tilting_platform', 'customizable_colorway'],
  sceneTags: ['casual', 'minigame', 'obstacle', 'seesaw', 'beam', 'platform', 'arcade', 'trap'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Center balance point on top of the tilting beam for trophies or bonus props',
    slot_1: 'Left deck landing zone on the tilting beam for pickups or hazard cones',
    slot_2: 'Right deck landing zone on the tilting beam for pickups or hazard cones'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'arcade_party',
      options: ['arcade_party', 'hazard_factory', 'candy_rush']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    beamLength: {
      type: 'number',
      group: 'proportion',
      default: 3.8,
      min: 2.8,
      max: 4.8,
      step: 0.2
    },
    hasSideBumpers: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    tiltRatio: {
      type: 'number',
      group: 'state',
      default: 0.0,
      min: -1.0,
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
      label: 'Arcade Party Seesaw',
      values: { colorway: 'arcade_party', accentColor: '', beamLength: 3.8, hasSideBumpers: true, tiltRatio: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Bare Balance Bar',
      values: { colorway: 'hazard_factory', accentColor: '', beamLength: 2.8, hasSideBumpers: false, tiltRatio: 0.0, nightMode: false, scale: 0.8 }
    },
    grand_max: {
      label: 'Grand Arena Tilt Bridge',
      values: { colorway: 'arcade_party', accentColor: '', beamLength: 4.8, hasSideBumpers: true, tiltRatio: 0.6, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Neon Hazard Seesaw',
      values: { colorway: 'hazard_factory', accentColor: '#00E5FF', beamLength: 4.0, hasSideBumpers: true, tiltRatio: -0.5, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Candy Rush Sleek Plank',
      values: { colorway: 'candy_rush', accentColor: '#FF3B6B', beamLength: 4.2, hasSideBumpers: false, tiltRatio: 0.4, nightMode: false, scale: 1.1 }
    }
  },
  relatedAssets: [
    'spinning_sweeper_bar',
    'spring_bumper_pad',
    'pendulum_wrecking_ball',
    'moving_push_wall'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeBeveledExtrude, makeLatheProfile, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['arcade_party', 'hazard_factory', 'candy_rush'], 'arcade_party');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const beamLength = clamp(options.beamLength, 2.8, 4.8, 3.8);
  const hasSideBumpers = options.hasSideBumpers !== undefined ? Boolean(options.hasSideBumpers) : true;
  const tiltRatio = clamp(options.tiltRatio, -1.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, beamLength, hasSideBumpers, tiltRatio, nightMode, scale: scaleVal
  });

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id,
    name: meta.name,
    pack: meta.pack,
    archetype: 'interactive_prop',
    sceneTags: meta.sceneTags,
    colorway
  });

  const PALETTES = {
    arcade_party: {
      primary: '#2F6FD6',
      stripe: '#FFF6E5',
      bumper: '#E84A5F',
      plinth: '#48515E',
      steel: '#B8C4D0',
      brass: '#E0AE46',
      glow: '#00E5FF'
    },
    hazard_factory: {
      primary: '#E6A82E',
      stripe: '#2E333B',
      bumper: '#D9483B',
      plinth: '#3A414A',
      steel: '#9AA6B4',
      brass: '#D49A3A',
      glow: '#FF9E2C'
    },
    candy_rush: {
      primary: '#E85D9E',
      stripe: '#FFF6E5',
      bumper: '#43B89C',
      plinth: '#635375',
      steel: '#C8D3E0',
      brass: '#F0BC4E',
      glow: '#FF3B6B'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.arcade_party;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const beamLen = beamLength * S;
  const halfLen = beamLen * 0.5;
  const beamH = 0.20 * S;
  const beamD = 0.92 * S;
  const maxTiltRad = (24 * Math.PI) / 180;
  const plinthH1 = 0.11 * S;
  const plinthH2 = 0.09 * S;
  const plinthTopY = plinthH1 + plinthH2;
  const plinthW = Math.min(beamLen * 0.44, 1.65 * S);
  const plinthD = beamD + 0.48 * S;
  const beamCenterLocalY = 0.05 * S;
  const beamTopLocalY = beamCenterLocalY + beamH * 0.5;
  const beamBotLocalY = beamCenterLocalY - beamH * 0.5;
  const fulcrumY = Math.max(0.92 * S, halfLen * Math.sin(maxTiltRad) + beamH * 0.5 + 0.16 * S);
  const stanchionThick = 0.11 * S;
  const stanchionZ = beamD * 0.5 + stanchionThick * 0.5 + 0.045 * S;
  const rAxle = 0.068 * S;
  const rHub = 0.135 * S;
  const rRivet = 0.015 * S;
  const rBeacon = 0.042 * S;
  const smoothness = clamp(roleProfile.smoothness, 2.2, 2.6, 2.4);

  const L = strictLayout({
    S, beamLen, halfLen, beamH, beamD, maxTiltRad,
    plinthH1, plinthH2, plinthTopY, plinthW, plinthD,
    beamCenterLocalY, beamTopLocalY, beamBotLocalY,
    fulcrumY, stanchionThick, stanchionZ,
    rAxle, rHub, rRivet, rBeacon, smoothness, hasSideBumpers
  });

  const matPrimary = makeMat('mat_beam_primary', 'primary_surface', {
    color: pal.primary, roughness: 0.44, metalness: 0.04, microTexture: true, microKind: 'rubber'
  });
  const matStripe = makeMat('mat_beam_stripe', 'secondary_trim', {
    color: pal.stripe, roughness: 0.48, metalness: 0.03
  });
  const matBumper = makeMat('mat_bumper_rubber', 'cloth_accent', {
    color: pal.bumper, roughness: 0.74, metalness: 0.02, microTexture: true, microKind: 'rubber'
  });
  const matPlinth = makeMat('mat_base_plinth', 'stone_mineral', {
    color: pal.plinth, roughness: 0.86, metalness: 0.03, microTexture: true, microKind: 'stone'
  });
  const matSteel = makeMat('mat_frame_steel', 'metal_hardware', {
    color: pal.steel, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88
  });
  const matBrass = makeMat('mat_brass_trim', 'metal_hardware', {
    color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.90
  });
  const matBeacon = makeMat('mat_beacon_glow', 'emissive_core', {
    color: glowHex, roughness: 0.12, metalness: 0.15,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.22,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.arcade_party;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_beam_primary) matByName.mat_beam_primary.color.set(p.primary);
    if (matByName.mat_beam_stripe) matByName.mat_beam_stripe.color.set(p.stripe);
    if (matByName.mat_bumper_rubber) matByName.mat_bumper_rubber.color.set(p.bumper);
    if (matByName.mat_base_plinth) matByName.mat_base_plinth.color.set(p.plinth);
    if (matByName.mat_frame_steel) matByName.mat_frame_steel.color.set(p.steel);
    if (matByName.mat_brass_trim) matByName.mat_brass_trim.color.set(p.brass);
    if (matByName.mat_beacon_glow) {
      matByName.mat_beacon_glow.color.set(gHex);
      setDayEmissive(matByName.mat_beacon_glow, gHex, 0.22);
      setNightEmissive(matByName.mat_beacon_glow, gHex, 1.45);
    }
  });

  // ---- 1. Stationary Fulcrum Pedestal & A-Frame Stanchions ----
  const plinthLowerGeo = makeRoundedBox(L.plinthW, L.plinthH1, L.plinthD, 0.024 * S, 2, L.smoothness, 0.96);
  const plinthLower = markNamedPart(makeMesh('fulcrum_base_lower', plinthLowerGeo, matPlinth));
  plinthLower.position.set(0, L.plinthH1 * 0.5, 0);
  animGroup.add(plinthLower);
  plinthLowerGeo.dispose();

  const plinthUpperGeo = makeRoundedBox(L.plinthW * 0.84, L.plinthH2, L.plinthD * 0.88, 0.020 * S, 2, L.smoothness, 0.94);
  const plinthUpper = markNamedPart(makeMesh('fulcrum_base_upper', plinthUpperGeo, matSteel));
  plinthUpper.position.set(0, L.plinthH1 + L.plinthH2 * 0.5 - 0.008 * S, 0);
  animGroup.add(plinthUpper);
  plinthUpperGeo.dispose();

  const footPadGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.18 * S, 0.055 * S, 0.18 * S, 0.014 * S, 1, 2.8));
  const boltGeo = new THREE.CylinderGeometry(0.022 * S, 0.022 * S, 0.032 * S, 6);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const fx = sx * (L.plinthW * 0.5 - 0.075 * S);
      const fz = sz * (L.plinthD * 0.5 - 0.075 * S);
      const pad = makeMesh(`anchor_pad_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footPadGeo, matSteel);
      pad.position.set(fx, 0.028 * S, fz);
      animGroup.add(pad);

      const bolt = makeMesh(`anchor_bolt_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, boltGeo, matBrass);
      bolt.position.set(fx, 0.062 * S, fz);
      animGroup.add(bolt);
    }
  }
  footPadGeo.dispose();
  boltGeo.dispose();

  const aFrameTopY = L.fulcrumY + L.rHub * 0.88;
  const aFrameBotY = L.plinthTopY - 0.025 * S;
  const aFrameBaseHalfW = Math.min(L.plinthW * 0.34, 0.44 * S);
  const aFrameTopHalfW = L.rHub * 0.92;
  const aFramePts = [
    [-aFrameBaseHalfW, aFrameBotY],
    [aFrameBaseHalfW, aFrameBotY],
    [aFrameTopHalfW, aFrameTopY - 0.06 * S],
    [aFrameTopHalfW * 0.45, aFrameTopY],
    [-aFrameTopHalfW * 0.45, aFrameTopY],
    [-aFrameTopHalfW, aFrameTopY - 0.06 * S]
  ];
  const aFrameHole = [
    [-aFrameBaseHalfW * 0.48, aFrameBotY + 0.12 * S],
    [aFrameBaseHalfW * 0.48, aFrameBotY + 0.12 * S],
    [aFrameTopHalfW * 0.42, L.fulcrumY - L.rHub * 1.15],
    [-aFrameTopHalfW * 0.42, L.fulcrumY - L.rHub * 1.15]
  ];
  const stanchionGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(aFramePts, L.stanchionThick, 0.014 * S, {
    axis: 'z', cornerRadius: 0.024 * S, bevelSegments: 2, holes: [aFrameHole]
  }));

  const hubCollarGeo = makeLatheProfile([
    [0, -0.045 * S],
    [L.rHub, -0.045 * S],
    [L.rHub, 0.018 * S],
    [L.rHub * 0.82, 0.042 * S],
    [L.rHub * 0.82, 0.058 * S],
    [0, 0.058 * S]
  ], 18);

  const matGaugeDecal = makeCanvasDecal('mat_fulcrum_gauge_decal', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    ctx2d.fillStyle = '#232832';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, w * 0.48, 0, Math.PI * 2);
    ctx2d.fill();

    ctx2d.strokeStyle = '#E0AE46';
    ctx2d.lineWidth = 10;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, w * 0.42, 0, Math.PI * 2);
    ctx2d.stroke();

    ctx2d.strokeStyle = '#00E5FF';
    ctx2d.lineWidth = 12;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, w * 0.30, Math.PI * 1.15, Math.PI * 1.85);
    ctx2d.stroke();

    ctx2d.strokeStyle = '#FFF6E5';
    ctx2d.lineWidth = 6;
    ctx2d.beginPath();
    ctx2d.moveTo(cx, cy);
    ctx2d.lineTo(cx, cy - w * 0.32);
    ctx2d.stroke();

    ctx2d.fillStyle = '#E84A5F';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, w * 0.08, 0, Math.PI * 2);
    ctx2d.fill();
  }, { width: 256, height: 256, clipCircle: true, roughness: 0.25, metalness: 0.18 });

  for (const sz of [-1, 1]) {
    const tag = sz > 0 ? 'f' : 'b';
    const stanchion = markNamedPart(makeMesh(`fulcrum_stanchion_${tag}`, stanchionGeo, matSteel));
    stanchion.position.set(0, 0, sz * L.stanchionZ);
    animGroup.add(stanchion);

    const hub = markNamedPart(makeMesh(`bearing_hub_${tag}`, hubCollarGeo, matBrass));
    hub.rotation.x = sz > 0 ? Math.PI * 0.5 : -Math.PI * 0.5;
    hub.position.set(0, L.fulcrumY, sz * (L.stanchionZ + L.stanchionThick * 0.46));
    animGroup.add(hub);

    mountSurfaceDecal(`fulcrum_gauge_${tag}`, hub, matGaugeDecal, [L.rHub * 1.42, L.rHub * 1.42], {
      face: sz > 0 ? '+z' : '-z',
      shape: 'circle',
      surfaceOffset: 0.0045 * S,
      parent: animGroup
    });
  }
  stanchionGeo.dispose();
  hubCollarGeo.dispose();

  const braceY = L.plinthTopY + 0.14 * S;
  for (const sx of [-1, 1]) {
    makeStrutBetween(
      `stanchion_tie_${sx > 0 ? 'l' : 'r'}`,
      [sx * aFrameBaseHalfW * 0.72, braceY, -L.stanchionZ],
      [sx * aFrameBaseHalfW * 0.72, braceY, L.stanchionZ],
      0.032 * S, matSteel, { embed: 0.025 * S, radialSeg: 10, parent: animGroup }
    );
  }

  const axleSpan = (L.stanchionZ + L.stanchionThick * 0.35) * 2;
  const axleGeo = makeLatheProfile([
    [0, -axleSpan * 0.5],
    [L.rAxle, -axleSpan * 0.5],
    [L.rAxle, axleSpan * 0.5],
    [0, axleSpan * 0.5]
  ], 16);
  const axleMesh = markNamedPart(makeMesh('fulcrum_axle', axleGeo, matSteel));
  axleMesh.rotation.x = Math.PI * 0.5;
  axleMesh.position.set(0, L.fulcrumY, 0);
  animGroup.add(axleMesh);
  axleGeo.dispose();

  if (L.hasSideBumpers) {
    const stopH = 0.20 * S;
    const stopGeo = makeLatheProfile([
      [0, 0],
      [0.088 * S, 0],
      [0.088 * S, 0.035 * S],
      [0.056 * S, 0.048 * S],
      [0.072 * S, 0.078 * S],
      [0.052 * S, 0.108 * S],
      [0.072 * S, 0.138 * S],
      [0.085 * S, 0.155 * S],
      [0.082 * S, stopH],
      [0, stopH]
    ], 14);
    const capGeo = makeRoundedBox(0.18 * S, 0.055 * S, 0.24 * S, 0.018 * S, 2, 2.4);
    for (const sx of [-1, 1]) {
      const stopX = sx * (L.plinthW * 0.38);
      const stopper = makeMesh(`bump_stop_col_${sx > 0 ? 'l' : 'r'}`, stopGeo, matBrass);
      stopper.position.set(stopX, L.plinthTopY - 0.012 * S, 0);
      animGroup.add(stopper);

      const stopCap = makeMesh(`bump_stop_pad_${sx > 0 ? 'l' : 'r'}`, capGeo, matBumper);
      stopCap.position.set(stopX, L.plinthTopY + stopH + 0.015 * S, 0);
      animGroup.add(stopCap);
    }
    stopGeo.dispose();
    capGeo.dispose();
  }

  // ---- 2. Zeroed Tilting Hinge Pivot & Seesaw Beam Assembly ----
  const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [0, L.fulcrumY, 0], {
    role: 'seesaw_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['z'],
    limitsDeg: { z: [-24, 24] },
    defaultOpenRatio: (tiltRatio + 1) * 0.5
  }));
  const leverOffset = makeOffsetGroup(leverPivot, 'lever_tilt_offset', {
    rot: [0, 0, -tiltRatio * L.maxTiltRad]
  });

  const deckGeo = makeRoundedBox(L.beamLen, L.beamH, L.beamD, 0.040 * S, 2, L.smoothness);
  const deckMesh = markNamedPart(makeMesh('seesaw_beam_deck', deckGeo, matPrimary));
  deckMesh.position.set(0, L.beamCenterLocalY, 0);
  leverOffset.add(deckMesh);
  deckGeo.dispose();

  const runnerGeo = makeRoundedBox(L.beamLen - 0.28 * S, 0.022 * S, L.beamD * 0.62, 0.008 * S, 1, 2.4);
  const runnerMesh = markNamedPart(makeMesh('seesaw_grip_track', runnerGeo, matStripe));
  runnerMesh.position.set(0, L.beamTopLocalY + 0.005 * S, 0);
  leverOffset.add(runnerMesh);
  runnerGeo.dispose();

  const matDeckDecal = makeCanvasDecal('mat_seesaw_deck_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.fillRect(0, 0, w, h);

    ctx2d.fillStyle = '#2E333B';
    ctx2d.fillRect(0, 0, w, 18);
    ctx2d.fillRect(0, h - 18, w, 18);

    ctx2d.fillStyle = '#E84A5F';
    ctx2d.fillRect(w * 0.5 - 10, 18, 20, h - 36);

    ctx2d.fillStyle = '#2F6FD6';
    for (const dir of [-1, 1]) {
      for (const step of [0.16, 0.29, 0.42]) {
        const cx = w * 0.5 + dir * w * step;
        ctx2d.beginPath();
        ctx2d.moveTo(cx - dir * 18, h * 0.5);
        ctx2d.lineTo(cx + dir * 10, h * 0.22);
        ctx2d.lineTo(cx + dir * 24, h * 0.22);
        ctx2d.lineTo(cx - dir * 4, h * 0.5);
        ctx2d.lineTo(cx + dir * 24, h * 0.78);
        ctx2d.lineTo(cx + dir * 10, h * 0.78);
        ctx2d.closePath();
        ctx2d.fill();
      }
    }

    ctx2d.fillStyle = '#2E333B';
    ctx2d.font = 'bold 28px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('BALANCE', w * 0.5, h * 0.5, w * 0.36);
  }, { width: 512, height: 192, roughness: 0.46, metalness: 0.04 });

  mountSurfaceDecal('seesaw_deck_chevron', runnerMesh, matDeckDecal, [L.beamLen * 0.76, L.beamD * 0.50], {
    face: '+y',
    surfaceOffset: 0.0045 * S,
    parent: leverOffset
  });

  const treadGeo = makeRoundedBox(0.055 * S, 0.022 * S, L.beamD * 0.76, 0.008 * S, 1, 2.4);
  const treadOffsets = [-0.42, -0.28, 0.28, 0.42];
  for (const [ti, frac] of treadOffsets.entries()) {
    const tread = makeMesh(`deck_tread_rib_${ti + 1}`, treadGeo, matBumper);
    tread.position.set(L.beamLen * frac, L.beamTopLocalY + 0.012 * S, 0);
    leverOffset.add(tread);
  }
  treadGeo.dispose();

  const railGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.beamLen - 0.14 * S, 0.058 * S, 0.036 * S, 0.010 * S, 1, 2.8));
  const beaconBarGeo = makeRoundedBox(0.28 * S, 0.042 * S, 0.026 * S, 0.009 * S, 1, 2.4);
  const rivetGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);
  for (const sz of [-1, 1]) {
    const tag = sz > 0 ? 'f' : 'b';
    const rail = markNamedPart(makeMesh(`beam_side_rail_${tag}`, railGeo, matSteel));
    rail.position.set(0, L.beamCenterLocalY, sz * (L.beamD * 0.5 + 0.010 * S));
    leverOffset.add(rail);

    const centerBar = makeMesh(`beam_center_beacon_${tag}`, beaconBarGeo, matBeacon, false);
    centerBar.position.set(0, L.beamCenterLocalY, sz * (L.beamD * 0.5 + 0.024 * S));
    leverOffset.add(centerBar);

    for (const [ri, rx] of [-0.40, -0.20, 0.20, 0.40].entries()) {
      const rivet = makeMesh(`beam_rivet_${tag}_${ri + 1}`, rivetGeo, matBrass);
      rivet.position.set(L.beamLen * rx, L.beamCenterLocalY, sz * (L.beamD * 0.5 + 0.026 * S));
      leverOffset.add(rivet);
    }
  }
  railGeo.dispose();
  beaconBarGeo.dispose();
  rivetGeo.dispose();

  const underSpineGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.beamLen * 0.78, 0.082 * S, L.beamD * 0.34, 0.016 * S, 1, 2.6, 0.88));
  const underSpine = markNamedPart(makeMesh('beam_under_spine', underSpineGeo, matSteel));
  underSpine.position.set(0, L.beamBotLocalY - 0.026 * S, 0);
  leverOffset.add(underSpine);
  underSpineGeo.dispose();

  const saddleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 0.22 * S, 0.085 * S, 0.016 * S, 1, 2.6));
  for (const sz of [-1, 1]) {
    const saddle = makeMesh(`axle_saddle_${sz > 0 ? 'f' : 'b'}`, saddleGeo, matBrass);
    saddle.position.set(0, -0.015 * S, sz * (L.beamD * 0.34));
    leverOffset.add(saddle);
  }
  saddleGeo.dispose();

  if (L.hasSideBumpers) {
    const bumperGeo = makeRoundedBox(0.13 * S, L.beamH + 0.052 * S, L.beamD + 0.068 * S, 0.044 * S, 2, 2.2);
    const guardGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.055 * S, L.beamH + 0.072 * S, L.beamD * 0.36, 0.012 * S, 1, 2.8));
    const domeGeo = new THREE.SphereGeometry(L.rBeacon, 12, 8);
    for (const sx of [-1, 1]) {
      const sideTag = sx > 0 ? 'l' : 'r';
      const bumper = markNamedPart(makeMesh(`end_bumper_${sideTag}`, bumperGeo, matBumper));
      bumper.position.set(sx * (L.halfLen + 0.025 * S), L.beamCenterLocalY, 0);
      leverOffset.add(bumper);

      const guard = makeMesh(`end_guard_${sideTag}`, guardGeo, matSteel);
      guard.position.set(sx * (L.halfLen - 0.055 * S), L.beamCenterLocalY, 0);
      leverOffset.add(guard);

      for (const sz of [-1, 1]) {
        const dome = makeMesh(`corner_beacon_${sideTag}_${sz > 0 ? 'f' : 'b'}`, domeGeo, matBeacon, false);
        dome.scale.set(1, 0.65, 1);
        dome.position.set(sx * (L.halfLen + 0.020 * S), L.beamTopLocalY + 0.032 * S, sz * (L.beamD * 0.38));
        leverOffset.add(dome);
      }
    }
    bumperGeo.dispose();
    guardGeo.dispose();
    domeGeo.dispose();
  }

  // ---- 3. Sockets & Colliders ----
  addSocket('top_stack', leverOffset, [0, L.beamTopLocalY + 0.018 * S, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', leverOffset, [-L.halfLen * 0.72, L.beamTopLocalY + 0.018 * S, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('slot_2', leverOffset, [L.halfLen * 0.72, L.beamTopLocalY + 0.018 * S, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });

  addAutoCollider([plinthLower, plinthUpper, axleMesh], {
    name: 'col_fulcrum_base',
    type: 'box',
    parentNode: animGroup,
    layer: 'mechanism'
  });
  addAutoCollider(leverOffset, {
    name: 'col_seesaw_beam',
    type: 'box',
    parentNode: leverOffset,
    layer: 'mechanism'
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