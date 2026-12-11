// Asset: wheeled_wooden_mantlet | Pack: dungeon_pack | OpenPoly3D V1.0 Recipe
// Medieval wheeled wooden siege mantlet with recessed arrow-slit shutters, iron bands, spoked wheels, and optional deflector roof & quiver.
// Rig: hinge_mechanism (door_l_pivot, door_r_pivot, wheel_l_pivot, wheel_r_pivot) | Align: bottom-only

export const meta = {
  id: 'wheeled_wooden_mantlet',
  name: 'Wheeled Wooden Mantlet',
  pack: 'dungeon_pack',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 1.05,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'mobile_cover', 'openable_shutter', 'customizable_colorway'],
  sceneTags: ['medieval', 'siege', 'mantlet', 'barricade', 'shield', 'wheeled', 'wood', 'dungeon', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Rear archer cover bay behind the angled timber shield for quivers or supply crates',
    slot_1: 'Rear-left push frame hook for hanging lanterns, ropes, or small siege tools',
    top_stack: 'Top crown ridge of the mantlet shield or deflector roof for pennants or small props'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'royal_oak',
      options: ['royal_oak', 'iron_siege', 'crusader_ash']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    shieldWidth: {
      type: 'number',
      group: 'proportion',
      default: 1.42,
      min: 1.15,
      max: 1.75,
      step: 0.05
    },
    hasTopRoofAndQuiver: {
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
      label: 'Royal Oak Siege Mantlet',
      values: { colorway: 'royal_oak', accentColor: '', shieldWidth: 1.42, hasTopRoofAndQuiver: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Light Field Mantlet',
      values: { colorway: 'iron_siege', accentColor: '', shieldWidth: 1.15, hasTopRoofAndQuiver: false, openAmount: 0.0, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Grand Crusader Pavilion',
      values: { colorway: 'crusader_ash', accentColor: '', shieldWidth: 1.75, hasTopRoofAndQuiver: true, openAmount: 0.8, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Night Watch Siege Shield',
      values: { colorway: 'iron_siege', accentColor: '#FF9E2C', shieldWidth: 1.45, hasTopRoofAndQuiver: true, openAmount: 0.6, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Wide Open-Top Barricade',
      values: { colorway: 'crusader_ash', accentColor: '#C93B4B', shieldWidth: 1.60, hasTopRoofAndQuiver: false, openAmount: 0.5, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'medieval_battering_ram',
    'wooden_siege_ladder',
    'ironbound_arrow_barrel',
    'spiked_timber_cheval_de_frise'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeGroup, makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeLatheProfile,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
    registerStyleUpdater, markNamedPart, addSocket, addCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['royal_oak', 'iron_siege', 'crusader_ash'], 'royal_oak');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const shieldWidth = clamp(options.shieldWidth, 1.15, 1.75, 1.42);
  const hasTopRoofAndQuiver = options.hasTopRoofAndQuiver !== undefined ? Boolean(options.hasTopRoofAndQuiver) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, shieldWidth, hasTopRoofAndQuiver, openAmount, nightMode, scale: scaleVal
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
    royal_oak: {
      wood: '#946237',
      darkWood: '#633F21',
      iron: '#3A414A',
      brass: '#D4A24C',
      leather: '#5A3A22',
      fletch: '#C93B4B',
      heraldBg: '#2F4878',
      ember: '#FF9E2C'
    },
    iron_siege: {
      wood: '#6B523E',
      darkWood: '#473629',
      iron: '#313740',
      brass: '#B89456',
      leather: '#4A3425',
      fletch: '#D97B29',
      heraldBg: '#3D272B',
      ember: '#FF8A2B'
    },
    crusader_ash: {
      wood: '#A98258',
      darkWood: '#735436',
      iron: '#48505C',
      brass: '#E2B44F',
      leather: '#6A4428',
      fletch: '#2F6FD6',
      heraldBg: '#8A2A32',
      ember: '#FFB03B'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.royal_oak;
  const emberHex = resolveHex(accentColor, pal.ember);
  const heraldAccentHex = resolveHex(accentColor, pal.fletch);

  const S = scaleVal;
  const rWheel = 0.28 * S;
  const tireW = 0.095 * S;
  const axleY = rWheel;
  const axleZ = -0.04 * S;
  const shieldW = shieldWidth * S;
  const shieldH = 1.62 * S;
  const shieldThick = 0.105 * S;
  const shieldTiltRad = (13 * Math.PI) / 180;
  const shieldBaseY = 0.16 * S;
  const shieldBaseZ = 0.14 * S;
  const wheelTrackHalfX = shieldW * 0.5 + tireW * 0.5 + 0.045 * S;
  const runnerHalfX = shieldW * 0.35;
  const runnerRearZ = -0.82 * S;
  const portW = 0.44 * S;
  const portH = 0.30 * S;
  const portLocalY = 1.06 * S;
  const smooth = clamp(roleProfile.smoothness, 2.25, 2.55, 2.40);

  const L = strictLayout({
    S, rWheel, tireW, axleY, axleZ,
    shieldW, shieldH, shieldThick, shieldTiltRad, shieldBaseY, shieldBaseZ,
    wheelTrackHalfX, runnerHalfX, runnerRearZ,
    portW, portH, portLocalY, smooth
  });

  const matWood = makeMat('mat_mantlet_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.76, metalness: 0.02, microKind: 'wood'
  });
  const matDarkWood = makeMat('mat_mantlet_dark_wood', 'secondary_trim', {
    color: pal.darkWood, roughness: 0.80, metalness: 0.02, microKind: 'wood'
  });
  const matIron = makeMat('mat_mantlet_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.32, metalness: 0.56, hdrMetalness: 0.88
  });
  const matWheelWood = makeMat('mat_mantlet_wheel_wood', 'wood_natural', {
    color: pal.darkWood, roughness: 0.78, metalness: 0.02, microKind: 'wood', aoAxis: 'radial_x'
  });
  const matWheelIron = makeMat('mat_mantlet_wheel_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.30, metalness: 0.56, hdrMetalness: 0.88, aoAxis: 'radial_x'
  });
  const matBrass = makeMat('mat_mantlet_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
  });
  const matLeather = makeMat('mat_mantlet_leather', 'cloth_accent', {
    color: pal.leather, roughness: 0.68, metalness: 0.04, microKind: 'leather'
  });
  const matFletch = makeMat('mat_mantlet_fletch', 'cloth_accent', {
    color: heraldAccentHex, roughness: 0.72, metalness: 0.02, microKind: 'cloth_fold'
  });
  const matRope = makeMat('mat_mantlet_rope', 'cloth_accent', {
    color: '#C4A574', roughness: 0.86, metalness: 0.0, microKind: 'woven_basket'
  });
  const matGlass = makeMat('mat_mantlet_glass', 'glass_clear', {
    color: '#D8ECFA', roughness: 0.12, metalness: 0.14, transparent: true, opacity: 0.42, depthWrite: false
  });
  const matEmber = makeMat('mat_mantlet_ember', 'emissive_core', {
    color: emberHex, roughness: 0.14, metalness: 0.05,
    emissive: emberHex, emissiveIntensity: nightMode ? 1.65 : 0.22,
    dayEmissive: emberHex, dayEmissiveIntensity: 0.22,
    nightEmissive: emberHex, nightEmissiveIntensity: 1.65,
    nightUseAccent: true
  });

  const matHeraldryDecal = makeCanvasDecal('mat_mantlet_heraldry', (ctx2d, w, h) => {
    drawCivilizationMotif(ctx2d, w, h, 'medieval_heraldry', {
      bgColor: pal.heraldBg,
      primaryColor: pal.brass,
      accentColor: heraldAccentHex,
      transparentBg: true
    });
  }, { width: 512, height: 512, roughness: 0.52, metalness: 0.18 });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.royal_oak;
    const eHex = rHex(applied.accentColor, p.ember);
    const fHex = rHex(applied.accentColor, p.fletch);
    if (matByName.mat_mantlet_wood) matByName.mat_mantlet_wood.color.set(p.wood);
    if (matByName.mat_mantlet_dark_wood) matByName.mat_mantlet_dark_wood.color.set(p.darkWood);
    if (matByName.mat_mantlet_wheel_wood) matByName.mat_mantlet_wheel_wood.color.set(p.darkWood);
    if (matByName.mat_mantlet_iron) matByName.mat_mantlet_iron.color.set(p.iron);
    if (matByName.mat_mantlet_wheel_iron) matByName.mat_mantlet_wheel_iron.color.set(p.iron);
    if (matByName.mat_mantlet_brass) matByName.mat_mantlet_brass.color.set(p.brass);
    if (matByName.mat_mantlet_leather) matByName.mat_mantlet_leather.color.set(p.leather);
    if (matByName.mat_mantlet_fletch) matByName.mat_mantlet_fletch.color.set(fHex);
    if (matByName.mat_mantlet_ember) {
      matByName.mat_mantlet_ember.color.set(eHex);
      setDayEmissive(matByName.mat_mantlet_ember, eHex, 0.22);
      setNightEmissive(matByName.mat_mantlet_ember, eHex, 1.65);
    }
  });

  // ---- 1. Undercarriage, Axle, Runners & Ground Skids ----
  const axleGeo = makeRoundedBox(L.wheelTrackHalfX * 2 + 0.08 * S, 0.095 * S, 0.095 * S, 0.016 * S, 2, L.smooth);
  const axleMesh = markNamedPart(makeMesh('mantlet_axle_beam', axleGeo, matDarkWood));
  axleMesh.position.set(0, L.axleY, L.axleZ);
  animGroup.add(axleMesh);
  axleGeo.dispose();

  const spindleGeo = makeLatheProfile([
    [0, -(L.wheelTrackHalfX + 0.11 * S)],
    [0.032 * S, -(L.wheelTrackHalfX + 0.11 * S)],
    [0.032 * S, L.wheelTrackHalfX + 0.11 * S],
    [0, L.wheelTrackHalfX + 0.11 * S]
  ], 10);
  const spindleMesh = makeMesh('mantlet_axle_spindle', spindleGeo, matIron);
  spindleMesh.rotation.z = -Math.PI / 2;
  spindleMesh.position.set(0, L.axleY, L.axleZ);
  animGroup.add(spindleMesh);
  spindleGeo.dispose();

  const runnerLen = 1.04 * S;
  const runnerGeo = makeRoundedBox(0.088 * S, 0.092 * S, runnerLen, 0.014 * S, 2, L.smooth);
  const skidFootGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.115 * S, 0.065 * S, 0.19 * S, 0.014 * S, 2, L.smooth));
  const rearCrossGeo = makeRoundedBox(L.runnerHalfX * 2 + 0.14 * S, 0.075 * S, 0.082 * S, 0.012 * S, 2, L.smooth);

  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const runner = makeMesh(`mantlet_runner_${tag}`, runnerGeo, matDarkWood);
    runner.position.set(sx * L.runnerHalfX, L.axleY - 0.015 * S, L.runnerRearZ + runnerLen * 0.5);
    animGroup.add(runner);

    const skidLeg = makeStrutBetween(
      `mantlet_skid_leg_${tag}`,
      [sx * L.runnerHalfX, L.axleY - 0.03 * S, L.runnerRearZ + 0.12 * S],
      [sx * L.runnerHalfX, 0.045 * S, L.runnerRearZ + 0.06 * S],
      [0.042 * S, 0.038 * S],
      matDarkWood,
      { embed: 0.02 * S, radialSeg: 8, parent: animGroup }
    );
    skidLeg.castShadow = true;

    const skidFoot = makeMesh(`mantlet_skid_foot_${tag}`, skidFootGeo, matIron);
    skidFoot.position.set(sx * L.runnerHalfX, 0.0325 * S, L.runnerRearZ + 0.06 * S);
    animGroup.add(skidFoot);

    const axleStrap = makeMesh(`mantlet_axle_strap_${tag}`, makeRoundedBox(0.105 * S, 0.125 * S, 0.12 * S, 0.012 * S, 1, 2.8), matIron);
    axleStrap.position.set(sx * L.runnerHalfX, L.axleY, L.axleZ);
    animGroup.add(axleStrap);
  }
  runnerGeo.dispose();
  skidFootGeo.dispose();

  const rearCross = makeMesh('mantlet_rear_crossbeam', rearCrossGeo, matDarkWood);
  rearCross.position.set(0, L.axleY - 0.01 * S, L.runnerRearZ + 0.18 * S);
  animGroup.add(rearCross);
  rearCrossGeo.dispose();

  // ---- 2. Two Spoked Wooden Siege Wheels (wheel_l_pivot, wheel_r_pivot) ----
  const ringPts = (radius, segs, reverse) => {
    const pts = [];
    for (let i = 0; i < segs; i++) {
      const a = (i / segs) * Math.PI * 2 * (reverse ? -1 : 1);
      pts.push([Math.cos(a) * radius, Math.sin(a) * radius]);
    }
    return pts;
  };

  const rOuterIron = L.rWheel;
  const rOuterWood = L.rWheel - 0.024 * S;
  const rInnerWood = L.rWheel - 0.078 * S;
  const felloeGeo = makeBeveledExtrude(ringPts(rOuterWood, 20, false), L.tireW * 0.86, 0.010 * S, {
    axis: 'x',
    bevelSegments: 2,
    holes: [ringPts(rInnerWood, 20, true)]
  });
  const ironTireGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(ringPts(rOuterIron, 20, false), L.tireW, 0.008 * S, {
    axis: 'x',
    bevelSegments: 1,
    holes: [ringPts(rOuterWood - 0.004 * S, 20, true)]
  }));
  const hubGeo = makeLatheProfile([
    [0, -L.tireW * 0.68],
    [0.056 * S, -L.tireW * 0.68],
    [0.082 * S, -L.tireW * 0.36],
    [0.088 * S, 0],
    [0.082 * S, L.tireW * 0.36],
    [0.056 * S, L.tireW * 0.68],
    [0, L.tireW * 0.68]
  ], 14);
  const hubBandGeo = makeLatheProfile([
    [0, -0.018 * S],
    [0.076 * S, -0.018 * S],
    [0.076 * S, 0.018 * S],
    [0, 0.018 * S]
  ], 12);
  const spokeGeo = makeRoundedBox(L.tireW * 0.42, (rInnerWood - 0.045 * S) * 2, 0.042 * S, 0.008 * S, 1, L.smooth);
  const tireRivetGeo = new THREE.SphereGeometry(0.010 * S, 6, 5);

  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const wheelPivot = markNamedPart(mountPivotAtLocal(`wheel_${tag}_pivot`, animGroup, [sx * L.wheelTrackHalfX, L.axleY, L.axleZ], {
      role: 'wheel_roll',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['x'],
      limitsDeg: { x: [-360, 360] }
    }));

    const felloe = makeMesh(`wheel_${tag}_felloe`, felloeGeo, matWheelWood);
    wheelPivot.add(felloe);

    const ironTire = makeMesh(`wheel_${tag}_iron_tire`, ironTireGeo, matWheelIron);
    wheelPivot.add(ironTire);

    const hub = makeMesh(`wheel_${tag}_hub`, hubGeo, matWheelWood);
    hub.rotation.z = -Math.PI / 2;
    wheelPivot.add(hub);

    const hubBandOut = makeMesh(`wheel_${tag}_hub_band_out`, hubBandGeo, matWheelIron);
    hubBandOut.rotation.z = -Math.PI / 2;
    hubBandOut.position.set(sx * (L.tireW * 0.48), 0, 0);
    wheelPivot.add(hubBandOut);

    const linchpin = makeMesh(`wheel_${tag}_linchpin`, makeRoundedBox(0.018 * S, 0.078 * S, 0.022 * S, 0.004 * S, 1, 2.8), matBrass);
    linchpin.position.set(sx * (L.tireW * 0.78), 0, 0);
    wheelPivot.add(linchpin);

    for (let sp = 0; sp < 3; sp++) {
      const spoke = makeMesh(`wheel_${tag}_spoke_${sp + 1}`, spokeGeo, matWheelWood);
      spoke.rotation.x = (sp * Math.PI) / 3;
      wheelPivot.add(spoke);
    }

    for (let rv = 0; rv < 6; rv++) {
      const ang = (rv * Math.PI) / 3 + Math.PI / 6;
      const rvMesh = makeMesh(`wheel_${tag}_rivet_${rv + 1}`, tireRivetGeo, matBrass, false);
      rvMesh.position.set(sx * (L.tireW * 0.46), Math.sin(ang) * (rOuterWood - 0.018 * S), Math.cos(ang) * (rOuterWood - 0.018 * S));
      wheelPivot.add(rvMesh);
    }
  }
  felloeGeo.dispose();
  ironTireGeo.dispose();
  hubGeo.dispose();
  hubBandGeo.dispose();
  spokeGeo.dispose();
  tireRivetGeo.dispose();

  // ---- 3. Angled Heavy Timber Shield Wall (Primary Silhouette) ----
  const shieldGroup = makeGroup('mantlet_shield_assembly');
  shieldGroup.position.set(0, L.shieldBaseY, L.shieldBaseZ);
  shieldGroup.rotation.x = -L.shieldTiltRad;
  animGroup.add(shieldGroup);

  const portBotY = L.portLocalY - L.portH * 0.5;
  const portTopY = L.portLocalY + L.portH * 0.5;
  const plankCount = 5;
  const plankGap = 0.008 * S;
  const plankW = (L.shieldW - plankGap * (plankCount - 1)) / plankCount;

  let centerLowerPlank = null;
  for (let i = 0; i < plankCount; i++) {
    const px = -L.shieldW * 0.5 + plankW * 0.5 + i * (plankW + plankGap);
    const microTiltZ = (rand() - 0.5) * 0.018;
    const microDepth = (rand() - 0.5) * 0.006 * S;
    const isCenterBay = Math.abs(px) < L.portW * 0.46;

    if (isCenterBay) {
      const lowH = portBotY + 0.012 * S;
      const lowGeo = makeRoundedBox(plankW, lowH, L.shieldThick + microDepth, 0.014 * S, 2, L.smooth);
      const lowMesh = makeMesh(`shield_plank_low_${i + 1}`, lowGeo, matWood);
      lowMesh.position.set(px, lowH * 0.5, 0);
      lowMesh.rotation.z = microTiltZ * 0.4;
      shieldGroup.add(lowMesh);
      lowGeo.dispose();
      if (i === 2) centerLowerPlank = markNamedPart(lowMesh);

      const topH = L.shieldH - portTopY + 0.012 * S;
      const topGeo = makeRoundedBox(plankW, topH, L.shieldThick + microDepth, 0.014 * S, 2, L.smooth);
      const topMesh = makeMesh(`shield_plank_top_${i + 1}`, topGeo, matWood);
      topMesh.position.set(px, portTopY + topH * 0.5 - 0.012 * S, 0);
      shieldGroup.add(topMesh);
      topGeo.dispose();
    } else {
      const crownBonus = (i === 0 || i === plankCount - 1) ? 0.045 * S : 0.02 * S;
      const fullH = L.shieldH + crownBonus;
      const fullGeo = makeRoundedBox(plankW, fullH, L.shieldThick + microDepth, 0.014 * S, 2, L.smooth);
      const fullMesh = makeMesh(`shield_plank_full_${i + 1}`, fullGeo, matWood);
      fullMesh.position.set(px, fullH * 0.5, 0);
      fullMesh.rotation.z = microTiltZ;
      shieldGroup.add(fullMesh);
      fullGeo.dispose();
    }
  }

  // Front heraldic shield crest mounted cleanly on the lower-center plank face
  if (centerLowerPlank) {
    const crestSize = Math.min(L.shieldW * 0.34, 0.46 * S);
    mountSurfaceDecal('mantlet_heraldry_decal', centerLowerPlank, matHeraldryDecal, [crestSize, crestSize], {
      face: '+z',
      offsetUV: [0, 0.02 * S],
      surfaceOffset: 0.006 * S,
      parent: shieldGroup
    });
  }

  // Structural rear horizontal timber cross-ledgers + top crown beam + lower front bash-plate
  const ledgerGeo = makeRoundedBox(L.shieldW + 0.05 * S, 0.095 * S, 0.072 * S, 0.014 * S, 2, L.smooth);
  for (const [li, ly] of [[1, 0.14 * S], [2, 0.78 * S], [3, L.shieldH - 0.12 * S]]) {
    const ledger = makeMesh(`shield_rear_ledger_${li}`, ledgerGeo, matDarkWood);
    ledger.position.set(0, ly, -(L.shieldThick * 0.5 + 0.026 * S));
    shieldGroup.add(ledger);
  }
  ledgerGeo.dispose();

  const crownCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.shieldW + 0.07 * S, 0.072 * S, L.shieldThick + 0.045 * S, 0.016 * S, 2, L.smooth));
  const crownCap = markNamedPart(makeMesh('shield_crown_beam', crownCapGeo, matDarkWood));
  crownCap.position.set(0, L.shieldH + 0.02 * S, 0);
  shieldGroup.add(crownCap);
  crownCapGeo.dispose();

  // Horizontal forged iron front reinforcement bands + chunky rivets
  const bandGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.shieldW + 0.036 * S, 0.068 * S, 0.022 * S, 0.008 * S, 1, 2.8));
  const rivetGeo = new THREE.SphereGeometry(0.014 * S, 8, 6);
  for (const [bi, by] of [[1, 0.14 * S], [2, 0.78 * S], [3, L.shieldH - 0.12 * S]]) {
    const band = makeMesh(`shield_iron_band_${bi}`, bandGeo, matIron);
    band.position.set(0, by, L.shieldThick * 0.5 + 0.008 * S);
    shieldGroup.add(band);

    for (let rIdx = 0; rIdx < 5; rIdx++) {
      const rx = -L.shieldW * 0.44 + (rIdx / 4) * L.shieldW * 0.88;
      const rivet = makeMesh(`shield_band_${bi}_rivet_${rIdx + 1}`, rivetGeo, matBrass, false);
      rivet.position.set(rx, by, L.shieldThick * 0.5 + 0.020 * S);
      shieldGroup.add(rivet);
    }
  }
  bandGeo.dispose();

  // Bottom iron bash-skid & 3 beveled ground spikes on lower front face
  const spikeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.036 * S, 0.04 * S], [0.036 * S, 0.04 * S], [0, -0.09 * S]],
    0.024 * S, 0.006 * S, { axis: 'z', bevelSegments: 1 }
  ));
  for (const [si, sx] of [[1, -L.shieldW * 0.34], [2, 0], [3, L.shieldW * 0.34]]) {
    const spike = makeMesh(`shield_bottom_spike_${si}`, spikeGeo, matIron);
    spike.position.set(sx, 0.02 * S, L.shieldThick * 0.5 + 0.016 * S);
    shieldGroup.add(spike);
  }
  spikeGeo.dispose();

  // ---- 4. Recessed Arrow-Slit Firing Port & Twin Hinged Shutters (door_l_pivot, door_r_pivot) ----
  const portFrameGeo = makeRecessedPanel(L.portW + 0.07 * S, L.portH + 0.06 * S, L.shieldThick + 0.038 * S, 0.042 * S, 0.088 * S, 0.012 * S, { upAxis: '+z' });
  const portFrame = markNamedPart(makeMesh('mantlet_embrasure_frame', portFrameGeo, matIron));
  portFrame.position.set(0, L.portLocalY, 0.006 * S);
  shieldGroup.add(portFrame);
  portFrameGeo.dispose();

  // Small brass sight-ember stud on inner embrasure sill (keeps night_or_state glowing even without roof)
  const sightStud = makeMesh('embrasure_sight_ember', new THREE.OctahedronGeometry(0.016 * S, 0), matEmber, false);
  sightStud.position.set(0, L.portLocalY - L.portH * 0.5 + 0.022 * S, 0.015 * S);
  shieldGroup.add(sightStud);

  const shutterW = L.portW * 0.49;
  const shutterH = L.portH - 0.014 * S;
  const shutterThick = 0.034 * S;
  const shutterGeo = makeRoundedBox(shutterW, shutterH, shutterThick, 0.008 * S, 2, L.smooth);
  const strapGeo = bakeConvexEdgeHighlight(makeRoundedBox(shutterW * 0.84, 0.036 * S, 0.014 * S, 0.005 * S, 1, 2.8));
  const hingePinGeo = new THREE.CylinderGeometry(0.013 * S, 0.013 * S, 0.062 * S, 8);

  const shutterFrontZ = L.shieldThick * 0.5 + 0.026 * S;
  const openRad = openAmount * 1.65;

  for (const sx of [1, -1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const hingeX = sx * (L.portW * 0.5);
    const doorPivot = markNamedPart(mountPivotAtLocal(`door_${tag}_pivot`, shieldGroup, [hingeX, L.portLocalY, shutterFrontZ], {
      role: 'shutter_hinge',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['y'],
      limitsDeg: { y: sx > 0 ? [0, 115] : [-115, 0] },
      defaultOpenRatio: openAmount
    }));
    const doorOffset = makeOffsetGroup(doorPivot, `door_${tag}_open_offset`, { rot: [0, sx * openRad, 0] });

    const leaf = makeMesh(`shutter_leaf_${tag}`, shutterGeo, matDarkWood);
    leaf.position.set(-sx * (shutterW * 0.5 + 0.003 * S), 0, shutterThick * 0.5);
    doorOffset.add(leaf);

    for (const sy of [-0.075 * S, 0.075 * S]) {
      const strap = makeMesh(`shutter_strap_${tag}_${sy > 0 ? 'top' : 'bot'}`, strapGeo, matIron);
      strap.position.set(-sx * (shutterW * 0.46), sy, shutterThick + 0.005 * S);
      doorOffset.add(strap);

      const pin = makeMesh(`shutter_hinge_pin_${tag}_${sy > 0 ? 'top' : 'bot'}`, hingePinGeo, matBrass);
      pin.position.set(0, sy, shutterThick * 0.45);
      doorOffset.add(pin);
    }

    const latch = makeMesh(`shutter_latch_${tag}`, makeRoundedBox(0.024 * S, 0.048 * S, 0.022 * S, 0.005 * S, 1, 2.6), matBrass);
    latch.position.set(-sx * (shutterW - 0.025 * S), 0, shutterThick + 0.012 * S);
    doorOffset.add(latch);
  }
  shutterGeo.dispose();
  strapGeo.dispose();
  hingePinGeo.dispose();
  rivetGeo.dispose();

  // ---- 5. Rear Diagonal A-Frame Braces, Push Handles & Asymmetric Coiled Rope ----
  const shieldWorldPt = (lx, ly, lz) => {
    const c = Math.cos(-L.shieldTiltRad);
    const s = Math.sin(-L.shieldTiltRad);
    return [
      lx,
      L.shieldBaseY + ly * c - lz * s,
      L.shieldBaseZ + ly * s + lz * c
    ];
  };

  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const topAnchor = shieldWorldPt(sx * L.runnerHalfX, L.shieldH - 0.16 * S, -(L.shieldThick * 0.5 + 0.02 * S));
    const botAnchor = [sx * L.runnerHalfX, L.axleY + 0.01 * S, L.runnerRearZ + 0.16 * S];
    makeStrutBetween(`mantlet_diag_brace_${tag}`, botAnchor, topAnchor, [0.044 * S, 0.040 * S], matDarkWood, {
      embed: 0.025 * S, radialSeg: 8, parent: animGroup
    });

    const lowAnchor = shieldWorldPt(sx * L.runnerHalfX, 0.16 * S, -(L.shieldThick * 0.5 + 0.02 * S));
    makeStrutBetween(`mantlet_front_tie_${tag}`, [sx * L.runnerHalfX, L.axleY, L.axleZ + 0.04 * S], lowAnchor, [0.036 * S, 0.036 * S], matDarkWood, {
      embed: 0.025 * S, radialSeg: 8, parent: animGroup
    });

    // Rear push handle projecting back from mid-shield ledger
    const handleStart = shieldWorldPt(sx * L.runnerHalfX, 0.78 * S, -(L.shieldThick * 0.5 + 0.02 * S));
    const handleEnd = [sx * L.runnerHalfX, 0.90 * S, L.runnerRearZ - 0.08 * S];
    makeStrutBetween(`mantlet_push_handle_${tag}`, handleStart, handleEnd, [0.028 * S, 0.024 * S], matWood, {
      embed: 0.02 * S, radialSeg: 8, parent: animGroup
    });

    const gripWrap = makeMesh(`mantlet_handle_grip_${tag}`, makeLatheProfile([
      [0, -0.09 * S], [0.030 * S, -0.09 * S], [0.032 * S, 0], [0.030 * S, 0.09 * S], [0, 0.09 * S]
    ], 10), matLeather);
    gripWrap.rotation.x = Math.PI / 2;
    gripWrap.position.set(handleEnd[0], handleEnd[1], handleEnd[2] + 0.09 * S);
    animGroup.add(gripWrap);
  }

  // Rear push crossbar linking both handles
  makeStrutBetween(
    'mantlet_push_crossbar',
    [L.runnerHalfX, 0.90 * S, L.runnerRearZ + 0.10 * S],
    [-L.runnerHalfX, 0.90 * S, L.runnerRearZ + 0.10 * S],
    0.024 * S,
    matDarkWood,
    { embed: 0.02 * S, radialSeg: 8, parent: animGroup }
  );

  // Asymmetric coiled siege rope hung on rear-left brace peg (ensures rich back_34 view in all presets)
  const ropePegPos = shieldWorldPt(L.runnerHalfX * 0.92, 0.78 * S, -(L.shieldThick * 0.5 + 0.09 * S));
  const ropePeg = makeMesh('mantlet_rope_peg', makeRoundedBox(0.026 * S, 0.026 * S, 0.095 * S, 0.006 * S, 1, 2.8), matIron);
  ropePeg.position.set(ropePegPos[0], ropePegPos[1], ropePegPos[2]);
  animGroup.add(ropePeg);

  const ropeCoil = markNamedPart(makeMesh('mantlet_coiled_rope', new THREE.TorusGeometry(0.115 * S, 0.024 * S, 8, 18), matRope));
  ropeCoil.position.set(ropePegPos[0], ropePegPos[1] - 0.105 * S, ropePegPos[2] - 0.025 * S);
  ropeCoil.rotation.y = 0.12;
  animGroup.add(ropeCoil);

  // ---- 6. Optional Structure: Top Arrow-Deflector Roof, Side Siege Lantern & Rear Bolt Quiver ----
  let topSocketY = L.shieldBaseY + L.shieldH * Math.cos(L.shieldTiltRad) + 0.06 * S;
  let topSocketZ = L.shieldBaseZ - L.shieldH * Math.sin(L.shieldTiltRad);

  if (hasTopRoofAndQuiver) {
    const roofD = 0.78 * S;
    const roofW = L.shieldW + 0.16 * S;
    const roofGroup = makeGroup('mantlet_roof_canopy');
    const roofPivotPt = shieldWorldPt(0, L.shieldH + 0.02 * S, 0);
    roofGroup.position.set(roofPivotPt[0], roofPivotPt[1], roofPivotPt[2]);
    roofGroup.rotation.x = 0.24; // Tilts down toward -Z to shed arrows backward
    animGroup.add(roofGroup);

    const roofPlankGeo = makeRoundedBox(roofW, 0.062 * S, roofD, 0.014 * S, 2, L.smooth);
    const roofSlab = markNamedPart(makeMesh('mantlet_roof_slab', roofPlankGeo, matWood));
    roofSlab.position.set(0, 0.03 * S, -roofD * 0.42);
    roofGroup.add(roofSlab);
    roofPlankGeo.dispose();

    const roofTrimGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.078 * S, roofD + 0.03 * S, 0.012 * S, 1, 2.8));
    for (const sx of [-1, 1]) {
      const rTrim = makeMesh(`mantlet_roof_trim_${sx > 0 ? 'l' : 'r'}`, roofTrimGeo, matIron);
      rTrim.position.set(sx * (roofW * 0.44), 0.032 * S, -roofD * 0.42);
      roofGroup.add(rTrim);

      const braceBot = shieldWorldPt(sx * L.runnerHalfX, L.shieldH - 0.34 * S, -(L.shieldThick * 0.5 + 0.03 * S));
      const braceTop = [sx * L.runnerHalfX, roofPivotPt[1] - 0.11 * S, roofPivotPt[2] - roofD * 0.62];
      makeStrutBetween(`mantlet_roof_knee_${sx > 0 ? 'l' : 'r'}`, braceBot, braceTop, 0.032 * S, matDarkWood, {
        embed: 0.02 * S, radialSeg: 8, parent: animGroup
      });
    }
    roofTrimGeo.dispose();

    topSocketY = roofPivotPt[1] + 0.08 * S;
    topSocketZ = roofPivotPt[2] - roofD * 0.32;

    // Asymmetric Left-Side Siege Lantern (Hero Accent + Night Mode Glow)
    const lanternArmBase = shieldWorldPt(L.shieldW * 0.5, L.shieldH - 0.26 * S, 0.01 * S);
    const lanternHookPt = [lanternArmBase[0] + 0.16 * S, lanternArmBase[1] + 0.02 * S, lanternArmBase[2] + 0.04 * S];
    makeStrutBetween('mantlet_lantern_arm', lanternArmBase, lanternHookPt, 0.018 * S, matIron, {
      embed: 0.025 * S, radialSeg: 8, parent: animGroup
    });

    const lanternGroup = markNamedPart(makeGroup('mantlet_siege_lantern'));
    lanternGroup.position.set(lanternHookPt[0], lanternHookPt[1] - 0.14 * S, lanternHookPt[2]);
    animGroup.add(lanternGroup);

    const lanternCap = makeMesh('lantern_cap', makeLatheProfile([
      [0, 0.095 * S], [0.028 * S, 0.095 * S], [0.082 * S, 0.042 * S], [0.082 * S, 0.025 * S], [0, 0.025 * S]
    ], 6), matIron);
    lanternCap.position.set(0, 0.045 * S, 0);
    lanternGroup.add(lanternCap);

    const lanternBase = makeMesh('lantern_base', makeLatheProfile([
      [0, -0.095 * S], [0.072 * S, -0.095 * S], [0.078 * S, -0.062 * S], [0, -0.062 * S]
    ], 6), matIron);
    lanternGroup.add(lanternBase);

    const lanternGlass = makeMesh('lantern_glass', makeLatheProfile([
      [0, -0.064 * S], [0.062 * S, -0.064 * S], [0.066 * S, 0.068 * S], [0, 0.068 * S]
    ], 6), matGlass, false);
    lanternGroup.add(lanternGlass);

    const lanternCore = makeMesh('lantern_flame_core', new THREE.OctahedronGeometry(0.032 * S, 0), matEmber, false);
    lanternCore.scale.set(0.85, 1.35, 0.85);
    lanternCore.position.set(0, -0.005 * S, 0);
    lanternGroup.add(lanternCore);

    for (let p = 0; p < 4; p++) {
      const pa = (p * Math.PI) / 2 + Math.PI / 4;
      const bar = makeMesh(`lantern_bar_${p + 1}`, makeRoundedBox(0.011 * S, 0.145 * S, 0.011 * S, 0.003 * S, 1, 2.5), matBrass);
      bar.position.set(Math.cos(pa) * 0.068 * S, 0.002 * S, Math.sin(pa) * 0.068 * S);
      lanternGroup.add(bar);
    }

    // Asymmetric Rear-Right Crossbow Bolt Quiver with 5 Fletched Bolts
    const quiverPos = shieldWorldPt(-L.runnerHalfX * 0.82, 0.72 * S, -(L.shieldThick * 0.5 + 0.10 * S));
    const quiverGroup = markNamedPart(makeGroup('mantlet_bolt_quiver'));
    quiverGroup.position.set(quiverPos[0], quiverPos[1], quiverPos[2]);
    quiverGroup.rotation.set(0.18, 0, -0.14);
    animGroup.add(quiverGroup);

    const quiverBody = makeMesh('quiver_bucket', makeLatheProfile([
      [0, -0.18 * S], [0.062 * S, -0.18 * S], [0.082 * S, 0.16 * S], [0.088 * S, 0.18 * S], [0, 0.18 * S]
    ], 12), matLeather);
    quiverGroup.add(quiverBody);

    const quiverBand = makeMesh('quiver_iron_band', makeLatheProfile([
      [0, 0.11 * S], [0.086 * S, 0.11 * S], [0.086 * S, 0.145 * S], [0, 0.145 * S]
    ], 12), matBrass);
    quiverGroup.add(quiverBand);

    const shaftGeo = new THREE.CylinderGeometry(0.008 * S, 0.008 * S, 0.28 * S, 6);
    const fletchGeo = makeRoundedBox(0.036 * S, 0.065 * S, 0.007 * S, 0.002 * S, 1, 2.4);
    for (const [bi, bx, bz, rotY] of [
      [1, -0.028, 0.018, 0.4],
      [2, 0.026, 0.022, 1.2],
      [3, -0.022, -0.024, 2.1],
      [4, 0.028, -0.018, 0.8],
      [5, 0.0, 0.0, 1.7]
    ]) {
      const shaft = makeMesh(`quiver_bolt_shaft_${bi}`, shaftGeo, matWood, false);
      shaft.position.set(bx * S, 0.22 * S, bz * S);
      quiverGroup.add(shaft);

      const fletch = makeMesh(`quiver_bolt_fletch_${bi}`, fletchGeo, matFletch, false);
      fletch.position.set(bx * S, 0.32 * S, bz * S);
      fletch.rotation.y = rotY;
      quiverGroup.add(fletch);
    }
    shaftGeo.dispose();
    fletchGeo.dispose();
  }

  // ---- 7. Sockets & Analytical OBB Colliders ----
  addSocket('interior_socket', animGroup, [0, L.axleY + 0.08 * S, -0.46 * S], [0, Math.PI, 0], {
    accepts: ['prop_small', 'pickup', 'ammo_quiver']
  });
  addSocket('slot_1', animGroup, [L.runnerHalfX, 0.96 * S, L.runnerRearZ + 0.16 * S], [0, Math.PI, 0], {
    accepts: ['prop_small', 'pickup', 'vfx_status']
  });
  addSocket('top_stack', animGroup, [0, topSocketY, topSocketZ], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  const shieldMidWorld = shieldWorldPt(0, L.shieldH * 0.5, 0);
  addCollider({
    name: 'col_mantlet_shield',
    type: 'box',
    parentNode: animGroup,
    center: shieldMidWorld,
    rot: [-L.shieldTiltRad, 0, 0],
    halfExtents: [L.shieldW * 0.52, L.shieldH * 0.52, L.shieldThick * 0.85],
    layer: 'prop'
  });
  addCollider({
    name: 'col_mantlet_chassis',
    type: 'box',
    parentNode: animGroup,
    center: [0, L.rWheel, -0.28 * S],
    halfExtents: [L.wheelTrackHalfX + L.tireW * 0.5, L.rWheel, 0.62 * S],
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