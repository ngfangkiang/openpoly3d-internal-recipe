// Asset: rosewood_concert_xylophone | Pack: music_stage | OpenPoly3D V1.0 Recipe
// Concert 3.5-octave Honduran rosewood xylophone with arched brass resonators, rolling stand, mallet drawer & music desk.
export const meta = {
  id: 'rosewood_concert_xylophone',
  name: 'Rosewood Concert Xylophone',
  pack: 'music_stage',
  archetype: 'ergonomic_furniture',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.95,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['music_instrument', 'openable_drawer', 'surface_placement', 'customizable_colorway'],
  sceneTags: ['music', 'stage', 'xylophone', 'percussion', 'rosewood', 'concert', 'instrument', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    tabletop_center: 'Center playing deck above the rosewood tone bars for resting mallets or small stage props',
    interior_socket: 'Inside the sliding treble-side mallet drawer for spare mallets, tuners, or pickups'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'honduran_rosewood',
      options: ['honduran_rosewood', 'ebony_brass', 'maple_studio']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    widthSpan: {
      type: 'number',
      group: 'proportion',
      default: 1.42,
      min: 1.18,
      max: 1.66,
      step: 0.06
    },
    hasMusicStand: {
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
      min: 0.88,
      max: 1.08,
      step: 0.04
    }
  },
  presets: {
    default_hero: {
      label: 'Honduran Rosewood Concert',
      values: { colorway: 'honduran_rosewood', accentColor: '', widthSpan: 1.42, hasMusicStand: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Studio Xylophone',
      values: { colorway: 'maple_studio', accentColor: '', widthSpan: 1.18, hasMusicStand: false, openAmount: 0.0, nightMode: false, scale: 0.88 }
    },
    grand_max: {
      label: 'Grand Symphony Ebony',
      values: { colorway: 'ebony_brass', accentColor: '', widthSpan: 1.66, hasMusicStand: true, openAmount: 0.8, nightMode: false, scale: 1.08 }
    },
    night_or_state: {
      label: 'Stage Spotlight Recital',
      values: { colorway: 'honduran_rosewood', accentColor: '#FF9E2C', widthSpan: 1.48, hasMusicStand: true, openAmount: 0.4, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Soloist Open-Deck',
      values: { colorway: 'ebony_brass', accentColor: '#00E5FF', widthSpan: 1.36, hasMusicStand: false, openAmount: 0.6, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'brass_orchestra_music_stand',
    'percussion_mallet_caddy',
    'concert_timpani_kettle_drum',
    'stage_acoustic_monitor_wedge'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, lodSeg, strictLayout,
    inferSpatialPropRoleProfile,
    makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup, mountOnBounds,
    makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeLatheProfile,
    makeStrutBetween, makeTaperedTube, makeSmoothBlob, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['honduran_rosewood', 'ebony_brass', 'maple_studio'], 'honduran_rosewood');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const widthSpan = clamp(options.widthSpan, 1.18, 1.66, 1.42);
  const hasMusicStand = options.hasMusicStand !== undefined ? Boolean(options.hasMusicStand) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.88, 1.08, 1.0);

  setAppliedOptions({ colorway, accentColor, widthSpan, hasMusicStand, openAmount, nightMode, scale: S });

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
  });

  const PALETTES = {
    honduran_rosewood: {
      rosewood: '#6E2B22', rosewoodAcc: '#5B211A', frameWood: '#4A281A',
      brass: '#D8AC58', steel: '#2D323B', felt: '#3A1E28',
      yarn: '#C93B4B', rubber: '#22252B', paper: '#F7F1E1', glow: '#FF9E2C'
    },
    ebony_brass: {
      rosewood: '#3A2320', rosewoodAcc: '#2B1917', frameWood: '#252226',
      brass: '#E0B45A', steel: '#3B424E', felt: '#5A1F2B',
      yarn: '#2F6FD6', rubber: '#1D2026', paper: '#F4F0E6', glow: '#00E5FF'
    },
    maple_studio: {
      rosewood: '#9A5434', rosewoodAcc: '#824328', frameWood: '#C9A274',
      brass: '#C6CDD6', steel: '#3D4652', felt: '#2E3A4A',
      yarn: '#3B8C5A', rubber: '#272B33', paper: '#FFFDF6', glow: '#FFE082'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.honduran_rosewood;
  const glowHex = resolveHex(accentColor, pal.glow);

  const totalW = widthSpan * S;
  const halfW = totalW * 0.5;
  const deckY = 0.78 * S;
  const depthLow = 0.60 * S;
  const depthHigh = 0.36 * S;
  const zRear = -0.22 * S;
  const frameY = deckY - 0.056 * S;
  const frameH = 0.082 * S;
  const cheekThick = 0.038 * S;
  const casterH = 0.092 * S;
  const rWheel = 0.034 * S;
  const stretcherY = 0.24 * S;
  const drawerW = 0.36 * S;
  const drawerH = 0.088 * S;
  const drawerD = 0.24 * S;
  const drawerStroke = 0.20 * S;
  const smooth = clamp(roleProfile.smoothness, 2.25, 2.65, 2.45);

  const L = strictLayout({
    S, totalW, halfW, deckY, depthLow, depthHigh, zRear,
    frameY, frameH, cheekThick, casterH, rWheel, stretcherY,
    drawerW, drawerH, drawerD, drawerStroke, smooth
  });

  const depthAt = (u) => L.depthLow + (L.depthHigh - L.depthLow) * u;
  const zFrontAt = (u) => L.zRear + depthAt(u);
  const zMidAt = (u) => (L.zRear + zFrontAt(u)) * 0.5;

  const matRosewood = makeMat('mat_xylo_rosewood', 'wood_natural', {
    color: pal.rosewood, roughness: 0.46, metalness: 0.03, microKind: 'wood', clearcoat: 0.22, clearcoatRoughness: 0.34
  });
  const matRosewoodAcc = makeMat('mat_xylo_rosewood_acc', 'wood_natural', {
    color: pal.rosewoodAcc, roughness: 0.48, metalness: 0.03, microKind: 'wood', clearcoat: 0.20, clearcoatRoughness: 0.36
  });
  const matFrameWood = makeMat('mat_xylo_frame', 'primary_surface', {
    color: pal.frameWood, roughness: 0.72, metalness: 0.02, microKind: 'wood'
  });
  const matBrass = makeMat('mat_xylo_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
  });
  const matSteel = makeMat('mat_xylo_steel', 'secondary_trim', {
    color: pal.steel, roughness: 0.36, metalness: 0.50, hdrMetalness: 0.84
  });
  const matFelt = makeMat('mat_xylo_felt', 'cloth_accent', {
    color: pal.felt, roughness: 0.88, metalness: 0.0, microKind: 'cloth_fold'
  });
  const matYarn = makeMat('mat_xylo_yarn', 'cloth_accent', {
    color: pal.yarn, roughness: 0.84, metalness: 0.0, microKind: 'cloth_fold'
  });
  const matRubber = makeMat('mat_xylo_rubber', 'secondary_trim', {
    color: pal.rubber, roughness: 0.86, metalness: 0.02, microKind: 'rubber'
  });
  const matGlow = makeMat('mat_xylo_glow', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.05,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.22,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.honduran_rosewood;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_xylo_rosewood) matByName.mat_xylo_rosewood.color.set(p.rosewood);
    if (matByName.mat_xylo_rosewood_acc) matByName.mat_xylo_rosewood_acc.color.set(p.rosewoodAcc);
    if (matByName.mat_xylo_frame) matByName.mat_xylo_frame.color.set(p.frameWood);
    if (matByName.mat_xylo_brass) matByName.mat_xylo_brass.color.set(p.brass);
    if (matByName.mat_xylo_steel) matByName.mat_xylo_steel.color.set(p.steel);
    if (matByName.mat_xylo_felt) matByName.mat_xylo_felt.color.set(p.felt);
    if (matByName.mat_xylo_yarn) matByName.mat_xylo_yarn.color.set(p.yarn);
    if (matByName.mat_xylo_rubber) matByName.mat_xylo_rubber.color.set(p.rubber);
    if (matByName.mat_xylo_glow) {
      matByName.mat_xylo_glow.color.set(gHex);
      setDayEmissive(matByName.mat_xylo_glow, gHex, 0.22);
      setNightEmissive(matByName.mat_xylo_glow, gHex, 1.45);
    }
  });

  // 1. Left & Right Sculpted Rosewood End-Cheeks + Brass Hardware
  const cheekSides = [
    { tag: 'l', u: 0, sgn: -1, x: -L.halfW + L.cheekThick * 0.5 },
    { tag: 'r', u: 1, sgn: 1, x: L.halfW - L.cheekThick * 0.5 }
  ];
  const rivetGeo = new THREE.SphereGeometry(0.0085 * S, 8, 6);
  for (const side of cheekSides) {
    const dSpan = depthAt(side.u) + 0.04 * S;
    const zMid = zMidAt(side.u);
    const cheekPts = [
      [-dSpan * 0.5, -0.052 * S],
      [dSpan * 0.5, -0.044 * S],
      [dSpan * 0.5, 0.048 * S],
      [-dSpan * 0.5, 0.062 * S]
    ];
    const cheekGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(cheekPts, L.cheekThick, 0.007 * S, {
      axis: 'x', cornerRadius: 0.012 * S, bevelSegments: 2
    }));
    const cheekMesh = markNamedPart(makeMesh(`xylo_cheek_${side.tag}`, cheekGeo, matFrameWood));
    cheekMesh.position.set(side.x, L.frameY, zMid);
    animGroup.add(cheekMesh);
    cheekGeo.dispose();

    const capGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.cheekThick + 0.010 * S, 0.032 * S, 0.046 * S, 0.006 * S, 1, L.smooth));
    for (const [endTag, zEnd] of [['f', zMid + dSpan * 0.5 - 0.016 * S], ['b', zMid - dSpan * 0.5 + 0.016 * S]]) {
      const cap = makeMesh(`xylo_cheek_cap_${side.tag}_${endTag}`, capGeo, matBrass);
      cap.position.set(side.x, L.frameY + 0.004 * S, zEnd);
      animGroup.add(cap);

      const riv = makeMesh(`xylo_cheek_rivet_${side.tag}_${endTag}`, rivetGeo, matBrass);
      riv.position.set(side.x + side.sgn * (L.cheekThick * 0.5 + 0.004 * S), L.frameY + 0.004 * S, zEnd);
      animGroup.add(riv);
    }
    capGeo.dispose();
  }

  // Right-cheek recessed digital tuner LED indicator (subtle localized glow for nightMode)
  const tunerHousing = makeMesh('xylo_tuner_housing', makeRoundedBox(0.018 * S, 0.034 * S, 0.068 * S, 0.005 * S, 1, 2.6), matSteel);
  tunerHousing.position.set(L.halfW + 0.006 * S, L.frameY + 0.005 * S, zMidAt(1));
  const tunerLed = makeMesh('xylo_tuner_led', makeRoundedBox(0.010 * S, 0.010 * S, 0.036 * S, 0.003 * S, 1, 2.4), matGlow, false);
  tunerLed.position.set(L.halfW + 0.013 * S, L.frameY + 0.005 * S, zMidAt(1));
  animGroup.add(tunerHousing, tunerLed);

  // 2. Trapezoidal Front & Rear Frame Rails + Back Service Panel Detail
  const innerSpan = L.totalW - L.cheekThick * 1.4;
  const rearApronGeo = makeRecessedPanel(innerSpan, L.frameH, 0.034 * S, 0.016 * S, 0.014 * S, 0.005 * S);
  const rearApron = markNamedPart(makeMesh('xylo_rear_apron', rearApronGeo, matFrameWood));
  rearApron.rotation.y = Math.PI;
  rearApron.position.set(0, L.frameY + 0.004 * S, L.zRear + 0.018 * S);
  animGroup.add(rearApron);
  rearApronGeo.dispose();

  for (const [hIdx, hx] of [[1, -L.halfW * 0.42], [2, L.halfW * 0.42]]) {
    const hook = makeMesh(`xylo_rear_bag_hook_${hIdx}`, makeRoundedBox(0.022 * S, 0.034 * S, 0.026 * S, 0.005 * S, 1, 2.4), matBrass);
    hook.position.set(hx, L.frameY - 0.006 * S, L.zRear - 0.008 * S);
    animGroup.add(hook);
  }

  const pFrontL = [-L.halfW + L.cheekThick * 0.5, L.frameY - 0.004 * S, zFrontAt(0) - 0.016 * S];
  const pFrontR = [L.halfW - L.cheekThick * 0.5, L.frameY - 0.004 * S, zFrontAt(1) - 0.016 * S];
  const dxFront = pFrontR[0] - pFrontL[0];
  const dzFront = pFrontR[2] - pFrontL[2];
  const frontRailLen = Math.hypot(dxFront, dzFront);
  const frontRailYaw = -Math.atan2(dzFront, dxFront);
  const frontRail = markNamedPart(makeMesh('xylo_front_rail', makeRoundedBox(frontRailLen + 0.02 * S, L.frameH * 0.92, 0.032 * S, 0.008 * S, 2, L.smooth), matFrameWood));
  frontRail.position.set((pFrontL[0] + pFrontR[0]) * 0.5, L.frameY - 0.004 * S, (pFrontL[2] + pFrontR[2]) * 0.5);
  frontRail.rotation.y = frontRailYaw;
  animGroup.add(frontRail);

  const brassTrimStrip = makeMesh('xylo_front_brass_trim', bakeConvexEdgeHighlight(makeRoundedBox(frontRailLen - 0.04 * S, 0.014 * S, 0.012 * S, 0.004 * S, 1, 2.6)), matBrass);
  brassTrimStrip.position.set(
    frontRail.position.x + Math.sin(frontRailYaw) * 0.014 * S,
    L.frameY - 0.004 * S,
    frontRail.position.z + Math.cos(frontRailYaw) * 0.014 * S
  );
  brassTrimStrip.rotation.y = frontRailYaw;
  animGroup.add(brassTrimStrip);

  // Front Maker's Plaque mounted cleanly on the front rail via mountOnBounds + mountSurfaceDecal
  const plaqueFrame = markNamedPart(makeMesh('xylo_brand_plaque', bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 0.052 * S, 0.012 * S, 0.004 * S, 1, 2.6)), matBrass));
  plaqueFrame.rotation.y = frontRailYaw;
  plaqueFrame.position.set(
    frontRail.position.x + Math.sin(frontRailYaw) * 0.020 * S,
    L.frameY - 0.004 * S,
    frontRail.position.z + Math.cos(frontRailYaw) * 0.020 * S
  );
  animGroup.add(plaqueFrame);

  const matPlaqueDecal = makeCanvasDecal('mat_xylo_plaque_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#241410';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#E0B45A';
    ctx2d.lineWidth = 5;
    ctx2d.strokeRect(7, 7, w - 14, h - 14);
    ctx2d.fillStyle = '#F6D98B';
    ctx2d.font = 'bold 28px Georgia, serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('ROSEWOOD · 3.5 OCT', w * 0.5, h * 0.52, w - 32);
  }, { width: 256, height: 64, roughness: 0.28, metalness: 0.30, transparent: false });
  mountSurfaceDecal('xylo_brand_decal', plaqueFrame, matPlaqueDecal, [0.215 * S, 0.038 * S], {
    face: '+z', surfaceOffset: 0.003 * S, parent: animGroup
  });

  // 3. Rolling Concert Trestle Legs, Locking Stage Casters & Stretcher Bracing
  const wheelGeo = makeLatheProfile([
    [0, -0.013 * S], [L.rWheel * 0.92, -0.013 * S], [L.rWheel, -0.008 * S],
    [L.rWheel, 0.008 * S], [L.rWheel * 0.92, 0.013 * S], [0, 0.013 * S]
  ], lodSeg(12, 8));
  const hubGeo = makeLatheProfile([[0, -0.015 * S], [L.rWheel * 0.42, -0.015 * S], [L.rWheel * 0.42, 0.015 * S], [0, 0.015 * S]], 8);
  const uprightH = (L.frameY - 0.02 * S) - (L.casterH + 0.022 * S);
  const uprightGeo = makeLatheProfile([
    [0, 0], [0.022 * S, 0], [0.024 * S, 0.05 * S],
    [0.018 * S, uprightH * 0.55], [0.022 * S, uprightH], [0, uprightH]
  ], lodSeg(10, 8));

  for (const side of cheekSides) {
    const legX = side.x - side.sgn * 0.016 * S;
    const dSpan = depthAt(side.u);
    const zF = zFrontAt(side.u) - 0.055 * S;
    const zB = L.zRear + 0.055 * S;
    const skidLen = zF - zB + 0.09 * S;

    const skid = markNamedPart(makeMesh(`xylo_foot_skid_${side.tag}`, makeRoundedBox(0.052 * S, 0.040 * S, skidLen, 0.010 * S, 2, L.smooth), matSteel));
    skid.position.set(legX, L.casterH + 0.020 * S, (zF + zB) * 0.5);
    animGroup.add(skid);

    for (const [czTag, cz] of [['f', zF], ['b', zB]]) {
      const wheel = makeMesh(`xylo_caster_wheel_${side.tag}_${czTag}`, wheelGeo, matRubber);
      wheel.rotation.z = Math.PI * 0.5;
      wheel.position.set(legX, L.rWheel, cz);
      const hub = makeMesh(`xylo_caster_hub_${side.tag}_${czTag}`, hubGeo, matBrass);
      hub.rotation.z = Math.PI * 0.5;
      hub.position.set(legX, L.rWheel, cz);
      const fork = makeMesh(`xylo_caster_fork_${side.tag}_${czTag}`, makeRoundedBox(0.036 * S, L.casterH - L.rWheel + 0.016 * S, 0.034 * S, 0.006 * S, 1, 2.5), matBrass);
      fork.position.set(legX, L.rWheel + (L.casterH - L.rWheel) * 0.5, cz);
      const brake = makeMesh(`xylo_caster_brake_${side.tag}_${czTag}`, makeRoundedBox(0.016 * S, 0.010 * S, 0.032 * S, 0.003 * S, 1, 2.4), matSteel);
      brake.position.set(legX, L.rWheel + 0.028 * S, cz + (czTag === 'f' ? 0.022 * S : -0.022 * S));
      animGroup.add(wheel, hub, fork, brake);

      const post = markNamedPart(makeMesh(`xylo_leg_post_${side.tag}_${czTag}`, uprightGeo, matSteel));
      post.position.set(legX, L.casterH + 0.022 * S, cz);
      const collar = makeMesh(`xylo_leg_collar_${side.tag}_${czTag}`, makeRoundedBox(0.050 * S, 0.026 * S, 0.050 * S, 0.006 * S, 1, 2.5), matBrass);
      collar.position.set(legX, L.frameY - 0.044 * S, cz);
      animGroup.add(post, collar);
    }

    makeStrutBetween(
      `xylo_side_brace_${side.tag}`,
      [legX, L.stretcherY, zB], [legX, L.stretcherY, zF],
      0.014 * S, matSteel, { parent: animGroup, embed: 0.016 * S }
    );
  }
  wheelGeo.dispose(); hubGeo.dispose(); uprightGeo.dispose();

  const legXL = -L.halfW + L.cheekThick * 0.5 + 0.016 * S;
  const legXR = L.halfW - L.cheekThick * 0.5 - 0.016 * S;
  const stretcherZ = L.zRear + 0.055 * S;
  const stretcherBar = markNamedPart(makeMesh('xylo_lower_stretcher', makeRoundedBox(legXR - legXL + 0.03 * S, 0.034 * S, 0.034 * S, 0.008 * S, 2, L.smooth), matSteel));
  stretcherBar.position.set(0, L.stretcherY, stretcherZ);
  animGroup.add(stretcherBar);

  makeStrutBetween('xylo_diag_brace_l', [legXL + 0.14 * S, L.stretcherY, stretcherZ], [-0.08 * S, L.frameY - 0.02 * S, L.zRear + 0.022 * S], 0.013 * S, matSteel, { parent: animGroup, embed: 0.015 * S });
  makeStrutBetween('xylo_diag_brace_r', [legXR - 0.14 * S, L.stretcherY, stretcherZ], [0.08 * S, L.frameY - 0.02 * S, L.zRear + 0.022 * S], 0.013 * S, matSteel, { parent: animGroup, embed: 0.015 * S });

  // 4. Felt-Lined Bar Support Rails + 14 Natural & 10 Accidental Rosewood Tone Bars
  const natCount = 14;
  const xBarStart = -L.halfW + 0.082 * S;
  const xBarEnd = L.halfW - 0.082 * S;
  const barStep = (xBarEnd - xBarStart) / (natCount - 1);
  const barW = barStep * 0.80;
  const barThick = 0.020 * S;

  const natRailFrontA = [xBarStart - 0.04 * S, L.deckY - barThick - 0.012 * S, zFrontAt(0) - 0.085 * S];
  const natRailFrontB = [xBarEnd + 0.04 * S, L.deckY - barThick - 0.012 * S, zFrontAt(1) - 0.068 * S];
  const natRailRearA = [xBarStart - 0.04 * S, L.deckY - barThick - 0.012 * S, zFrontAt(0) - 0.305 * S];
  const natRailRearB = [xBarEnd + 0.04 * S, L.deckY - barThick - 0.012 * S, zFrontAt(1) - 0.195 * S];
  makeStrutBetween('xylo_felt_rail_nat_f', natRailFrontA, natRailFrontB, 0.011 * S, matFelt, { parent: animGroup, embed: 0.02 * S });
  makeStrutBetween('xylo_felt_rail_nat_b', natRailRearA, natRailRearB, 0.011 * S, matFelt, { parent: animGroup, embed: 0.02 * S });

  const pinGeo = new THREE.CylinderGeometry(0.0038 * S, 0.0038 * S, 0.028 * S, 6);
  const resSeg = lodSeg(10, 8);
  const frontResAnchors = [];

  for (let i = 0; i < natCount; i++) {
    const u = i / (natCount - 1);
    const bx = xBarStart + i * barStep;
    const bLen = (0.335 - 0.165 * u) * S;
    const zFrontEdge = zFrontAt(u) - 0.036 * S;
    const bz = zFrontEdge - bLen * 0.5;

    const barGeo = bakeConvexEdgeHighlight(makeRoundedBox(barW, barThick, bLen, 0.0045 * S, 1, 2.35));
    const barMesh = makeMesh(`xylo_bar_nat_${i + 1}`, barGeo, matRosewood);
    barMesh.position.set(bx, L.deckY - barThick * 0.5, bz);
    barMesh.rotation.z = (rand() - 0.5) * 0.010;
    animGroup.add(barMesh);
    barGeo.dispose();

    for (const [pTag, pSign] of [['f', 1], ['b', -1]]) {
      const pin = makeMesh(`xylo_pin_nat_${i + 1}_${pTag}`, pinGeo, matBrass, false);
      pin.position.set(bx, L.deckY - 0.004 * S, bz + pSign * bLen * 0.27);
      animGroup.add(pin);
    }

    // Graduated Front Resonator Tube (arched musical curve)
    const archFactor = Math.pow(1 - u, 1.35);
    const resLen = (0.11 + 0.27 * archFactor) * S;
    const rTube = (0.0155 + 0.0065 * archFactor) * S;
    const resTopY = L.deckY - 0.044 * S;
    const resGeo = makeLatheProfile([
      [0, 0], [rTube * 0.72, 0.016 * S], [rTube, 0.032 * S],
      [rTube, resLen - 0.014 * S], [rTube * 1.14, resLen], [0, resLen]
    ], resSeg);
    const resMesh = makeMesh(`xylo_res_nat_${i + 1}`, resGeo, matBrass);
    resMesh.position.set(bx, resTopY - resLen, bz + 0.015 * S);
    animGroup.add(resMesh);
    resGeo.dispose();
    frontResAnchors.push([bx, resTopY - 0.055 * S, bz + 0.015 * S]);
  }

  // Continuous front resonator manifold bar connecting all 14 front tubes to cheeks
  makeStrutBetween(
    'xylo_res_manifold_f',
    [-L.halfW + L.cheekThick * 0.5, L.deckY - 0.099 * S, frontResAnchors[0][2]],
    [L.halfW - L.cheekThick * 0.5, L.deckY - 0.099 * S, frontResAnchors[frontResAnchors.length - 1][2]],
    0.011 * S, matSteel, { parent: animGroup, embed: 0.02 * S }
  );

  // Raised Accidental Row (10 bars in 2-3-2-3 grouping) + Rear Resonator Bank
  const accSlots = [0.5, 1.5, 3.5, 4.5, 5.5, 7.5, 8.5, 10.5, 11.5, 12.5];
  const accY = L.deckY + 0.026 * S;
  const accZ = L.zRear + 0.115 * S;

  makeStrutBetween('xylo_felt_rail_acc_f', [-L.halfW + 0.04 * S, accY - barThick - 0.010 * S, accZ + 0.045 * S], [L.halfW - 0.04 * S, accY - barThick - 0.010 * S, accZ + 0.045 * S], 0.010 * S, matFelt, { parent: animGroup, embed: 0.02 * S });
  makeStrutBetween('xylo_felt_rail_acc_b', [-L.halfW + 0.04 * S, accY - barThick - 0.010 * S, accZ - 0.045 * S], [L.halfW - 0.04 * S, accY - barThick - 0.010 * S, accZ - 0.045 * S], 0.010 * S, matFelt, { parent: animGroup, embed: 0.02 * S });

  for (const [rIdx, rx] of [[1, -L.halfW * 0.65], [2, 0], [3, L.halfW * 0.65]]) {
    makeStrutBetween(`xylo_acc_riser_${rIdx}`, [rx, L.frameY + 0.01 * S, L.zRear + 0.028 * S], [rx, accY - barThick - 0.010 * S, accZ - 0.045 * S], 0.009 * S, matBrass, { parent: animGroup, embed: 0.012 * S });
  }

  for (let a = 0; a < accSlots.length; a++) {
    const slot = accSlots[a];
    const u = slot / (natCount - 1);
    const ax = xBarStart + slot * barStep;
    const aLen = (0.215 - 0.085 * u) * S;

    const accGeo = bakeConvexEdgeHighlight(makeRoundedBox(barW * 0.94, barThick, aLen, 0.0045 * S, 1, 2.35));
    const accMesh = makeMesh(`xylo_bar_acc_${a + 1}`, accGeo, matRosewoodAcc);
    accMesh.position.set(ax, accY - barThick * 0.5, accZ);
    accMesh.rotation.z = (rand() - 0.5) * 0.010;
    animGroup.add(accMesh);
    accGeo.dispose();

    const pin = makeMesh(`xylo_pin_acc_${a + 1}`, pinGeo, matBrass, false);
    pin.position.set(ax, accY - 0.004 * S, accZ - aLen * 0.25);
    animGroup.add(pin);

    const archFactor = Math.pow(1 - u, 1.35);
    const resLen = (0.095 + 0.24 * archFactor) * S;
    const rTube = (0.014 + 0.0055 * archFactor) * S;
    const resTopY = accY - 0.056 * S;
    const resGeo = makeLatheProfile([
      [0, 0], [rTube * 0.72, 0.014 * S], [rTube, 0.028 * S],
      [rTube, resLen - 0.012 * S], [rTube * 1.14, resLen], [0, resLen]
    ], resSeg);
    const resMesh = makeMesh(`xylo_res_acc_${a + 1}`, resGeo, matBrass);
    resMesh.position.set(ax, resTopY - resLen, accZ - 0.012 * S);
    animGroup.add(resMesh);
    resGeo.dispose();
  }
  pinGeo.dispose();

  makeStrutBetween(
    'xylo_res_manifold_b',
    [-L.halfW + L.cheekThick * 0.5, accY - 0.105 * S, accZ - 0.012 * S],
    [L.halfW - L.cheekThick * 0.5, accY - 0.105 * S, accZ - 0.012 * S],
    0.010 * S, matSteel, { parent: animGroup, embed: 0.02 * S }
  );

  // 5. Sliding Mallet & Accessory Drawer (Under Treble Bay — Clear of Short Treble Resonators)
  const drawerX = L.halfW * 0.42;
  const drawerY = 0.44 * S;
  const drawerZ = L.zRear + 0.16 * S;

  const runnerHousing = markNamedPart(makeMesh('xylo_drawer_cradle', makeRoundedBox(L.drawerW + 0.036 * S, 0.022 * S, L.drawerD + 0.024 * S, 0.006 * S, 1, 2.5), matSteel));
  runnerHousing.position.set(drawerX, drawerY + L.drawerH * 0.5 + 0.014 * S, drawerZ);
  animGroup.add(runnerHousing);

  for (const sgn of [-1, 1]) {
    makeStrutBetween(
      `xylo_drawer_hanger_${sgn > 0 ? 'r' : 'l'}`,
      [drawerX + sgn * (L.drawerW * 0.48), drawerY + L.drawerH * 0.5 + 0.014 * S, drawerZ - L.drawerD * 0.32],
      [drawerX + sgn * (L.drawerW * 0.48), L.frameY - 0.010 * S, L.zRear + 0.024 * S],
      0.010 * S, matSteel, { parent: animGroup, embed: 0.014 * S }
    );
  }

  const drawerPivot = markNamedPart(mountPivotAtLocal('drawer_mallet_pivot', animGroup, [drawerX, drawerY, drawerZ + L.drawerD * 0.5], {
    role: 'drawer_slide',
    kind: 'prismatic_slide',
    axes: ['z'],
    limitsMeters: { z: [0, L.drawerStroke] },
    defaultOpenRatio: openAmount
  }));
  const drawerOff = makeOffsetGroup(drawerPivot, 'drawer_slide_offset', { pos: [0, 0, openAmount * L.drawerStroke] });

  const drawerBoxGeo = makeRecessedPanel(L.drawerW, L.drawerH, L.drawerD, 0.018 * S, L.drawerH * 0.78, 0.005 * S, { upAxis: '+y' });
  const drawerBox = markNamedPart(makeMesh('xylo_drawer_box', drawerBoxGeo, matFrameWood));
  drawerBox.position.set(0, 0, -L.drawerD * 0.5);
  drawerBoxGeo.dispose();

  const drawerFront = makeMesh('xylo_drawer_front', bakeConvexEdgeHighlight(makeRoundedBox(L.drawerW + 0.014 * S, L.drawerH + 0.008 * S, 0.018 * S, 0.006 * S, 2, L.smooth)), matFrameWood);
  drawerFront.position.set(0, 0, 0.008 * S);
  const drawerPull = makeMesh('xylo_drawer_pull', bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.018 * S, 0.020 * S, 0.005 * S, 1, 2.5)), matBrass);
  drawerPull.position.set(0, 0, 0.024 * S);
  drawerOff.add(drawerBox, drawerFront, drawerPull);

  // Spare mallets resting cleanly inside the sliding drawer
  const buildMallet = (prefix, parentNode, pos, rotEuler, headMat) => {
    const g = new THREE.Group();
    g.name = prefix;
    const shaftGeo = makeTaperedTube([[0, 0, -0.15 * S], [0, 0, 0.14 * S]], [0.0042 * S, 0.0036 * S], 6, 8);
    const shaft = makeMesh(`${prefix}_shaft`, shaftGeo, matFrameWood);
    const headGeo = makeSmoothBlob(0.0165 * S, { wSeg: 10, hSeg: 8, amp: 0.04, freq: 2.0, scaleX: 1.0, scaleY: 1.0, scaleZ: 1.12, seed: 3 });
    const head = makeMesh(`${prefix}_head`, headGeo, headMat);
    head.position.set(0, 0, 0.148 * S);
    const gripCap = makeMesh(`${prefix}_cap`, new THREE.SphereGeometry(0.0055 * S, 6, 6), matRubber, false);
    gripCap.position.set(0, 0, -0.15 * S);
    g.add(shaft, head, gripCap);
    g.position.set(pos[0], pos[1], pos[2]);
    g.rotation.set(rotEuler[0], rotEuler[1], rotEuler[2]);
    parentNode.add(g);
    shaftGeo.dispose(); headGeo.dispose();
  };

  buildMallet('xylo_spare_mallet_1', drawerOff, [0, -0.012 * S, -L.drawerD * 0.42], [0, Math.PI * 0.46, 0], matYarn);
  buildMallet('xylo_spare_mallet_2', drawerOff, [0, -0.012 * S, -L.drawerD * 0.62], [0, -Math.PI * 0.48, 0], matYarn);

  // Active performance mallets resting naturally on top of the rosewood bars
  buildMallet('xylo_hero_mallet_l', animGroup, [-L.halfW * 0.26, L.deckY + 0.014 * S, zMidAt(0.32) + 0.02 * S], [0.04, 0.36, 0], matYarn);
  buildMallet('xylo_hero_mallet_r', animGroup, [-L.halfW * 0.08, L.deckY + 0.014 * S, zMidAt(0.42) + 0.01 * S], [0.04, -0.28, 0], matYarn);

  // 6. Optional Concert Music Stand + Sheet Music Decal + Clip-On Stage Lamp
  if (hasMusicStand) {
    const msX = -0.06 * S;
    const msZ = L.zRear - 0.022 * S;
    const msTopY = L.deckY + 0.44 * S;

    const clampBlock = markNamedPart(makeMesh('xylo_music_clamp', makeRoundedBox(0.064 * S, 0.064 * S, 0.048 * S, 0.008 * S, 1, 2.5), matSteel));
    clampBlock.position.set(msX, L.frameY + 0.004 * S, msZ);
    const clampKnob = makeMesh('xylo_music_clamp_knob', makeLatheProfile([[0, 0], [0.014 * S, 0], [0.014 * S, 0.022 * S], [0, 0.022 * S]], 8), matBrass);
    clampKnob.rotation.x = -Math.PI * 0.5;
    clampKnob.position.set(msX, L.frameY + 0.004 * S, msZ - 0.024 * S);
    animGroup.add(clampBlock, clampKnob);

    makeStrutBetween('xylo_music_post', [msX, L.frameY + 0.01 * S, msZ], [msX, msTopY, msZ + 0.03 * S], 0.011 * S, matBrass, { parent: animGroup, embed: 0.016 * S });

    const deskGroup = new THREE.Group();
    deskGroup.name = 'xylo_music_desk_group';
    deskGroup.position.set(msX, msTopY, msZ + 0.042 * S);
    deskGroup.rotation.x = -0.34;
    animGroup.add(deskGroup);

    const deskBoard = markNamedPart(makeMesh('xylo_music_board', makeRoundedBox(0.46 * S, 0.30 * S, 0.016 * S, 0.006 * S, 2, L.smooth), matFrameWood));
    const deskLip = makeMesh('xylo_music_lip', bakeConvexEdgeHighlight(makeRoundedBox(0.46 * S, 0.018 * S, 0.044 * S, 0.004 * S, 1, 2.5)), matBrass);
    deskLip.position.set(0, -0.145 * S, 0.020 * S);
    deskGroup.add(deskBoard, deskLip);

    const matSheetDecal = makeCanvasDecal('mat_xylo_sheet_music', (ctx2d, w, h) => {
      ctx2d.fillStyle = pal.paper;
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.strokeStyle = '#C9BFA8';
      ctx2d.lineWidth = 4;
      ctx2d.strokeRect(4, 4, w - 8, h - 8);
      ctx2d.fillStyle = '#22201E';
      ctx2d.font = 'bold 20px Georgia, serif';
      ctx2d.textAlign = 'center';
      ctx2d.fillText('CONCERT ETUDE NO. 4', w * 0.5, 30, w - 32);
      ctx2d.strokeStyle = '#3A3530';
      ctx2d.lineWidth = 2;
      for (const staffY of [64, 126, 188]) {
        for (let ln = 0; ln < 5; ln++) {
          ctx2d.beginPath();
          ctx2d.moveTo(22, staffY + ln * 8);
          ctx2d.lineTo(w - 22, staffY + ln * 8);
          ctx2d.stroke();
        }
        ctx2d.fillStyle = '#1C1A18';
        for (let n = 0; n < 7; n++) {
          const nx = 44 + n * 28;
          const ny = staffY + ((n * 13 + staffY) % 32);
          ctx2d.beginPath();
          ctx2d.ellipse(nx, ny, 5.5, 4, -0.3, 0, Math.PI * 2);
          ctx2d.fill();
          ctx2d.fillRect(nx + 4, ny - 22, 2, 22);
        }
      }
    }, { width: 256, height: 256, roughness: 0.78, metalness: 0.0, transparent: false });
    mountSurfaceDecal('xylo_sheet_decal', deskBoard, matSheetDecal, [0.39 * S, 0.25 * S], {
      face: '+z', surfaceOffset: 0.004 * S, parent: deskGroup
    });

    // Clip-on brass stage stand lamp at top of music desk
    const lampArm = makeMesh('xylo_stand_lamp_clip', makeRoundedBox(0.044 * S, 0.036 * S, 0.036 * S, 0.005 * S, 1, 2.5), matSteel);
    lampArm.position.set(0, 0.160 * S, 0.010 * S);
    const lampHood = makeMesh('xylo_stand_lamp_hood', bakeConvexEdgeHighlight(makeRoundedBox(0.22 * S, 0.028 * S, 0.048 * S, 0.008 * S, 2, 2.5)), matBrass);
    lampHood.position.set(0, 0.184 * S, 0.048 * S);
    const lampBulb = makeMesh('xylo_stand_lamp_bulb', makeRoundedBox(0.18 * S, 0.012 * S, 0.020 * S, 0.004 * S, 1, 2.4), matGlow, false);
    lampBulb.position.set(0, 0.168 * S, 0.048 * S);
    deskGroup.add(lampArm, lampHood, lampBulb);
  }
  rivetGeo.dispose();

  // 7. Sockets & Colliders
  addSocket('tabletop_center', animGroup, [0, L.deckY, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('interior_socket', drawerOff, [0, -0.01 * S, -L.drawerD * 0.45], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });
  addAutoCollider(animGroup, {
    name: 'col_xylophone_main',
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