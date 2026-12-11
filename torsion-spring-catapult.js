// Asset: torsion_spring_catapult | Pack: gameplay_trigger | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: hinge_mechanism | Pivot: bottom-center

export const meta = {
  id: 'torsion_spring_catapult',
  name: 'Torsion Spring Catapult',
  pack: 'gameplay_trigger',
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
  affordances: ['placeable_floor', 'kinetic_launcher', 'interactive_trigger', 'customizable_colorway'],
  sceneTags: ['catapult', 'torsion', 'spring', 'siege', 'trap', 'launcher', 'medieval', 'mechanism'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    slot_1: 'Hollow catapult throwing cup for boulders, fire-pots, or launchable pickups',
    top_stack: 'Top center of the front stop crossbar for banners, lanterns, or small props',
    interior_socket: 'Mid-frame deck stowage bay for spare ammunition or status markers'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'royal_siege',
      options: ['royal_siege', 'iron_bastion', 'arcane_ballista']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    armLength: {
      type: 'number',
      group: 'proportion',
      default: 0.98,
      min: 0.78,
      max: 1.20,
      step: 0.04
    },
    hasSiegeWheels: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    cockAmount: {
      type: 'number',
      group: 'state',
      default: 0.45,
      min: 0.0,
      max: 1.0,
      step: 0.05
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
      label: 'Royal Oak Siege Catapult',
      values: { colorway: 'royal_siege', accentColor: '', armLength: 0.98, hasSiegeWheels: true, cockAmount: 0.45, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Sled Mangonel',
      values: { colorway: 'iron_bastion', accentColor: '', armLength: 0.78, hasSiegeWheels: false, cockAmount: 0.15, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Grand Heavy Onager',
      values: { colorway: 'royal_siege', accentColor: '#FF9E2C', armLength: 1.18, hasSiegeWheels: true, cockAmount: 0.85, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Arcane Night Launcher',
      values: { colorway: 'arcane_ballista', accentColor: '#00E5FF', armLength: 1.02, hasSiegeWheels: true, cockAmount: 0.90, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Fired Iron Skid Battery',
      values: { colorway: 'iron_bastion', accentColor: '#FF3B6B', armLength: 1.10, hasSiegeWheels: false, cockAmount: 0.0, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'siege_boulder_ammo_rack',
    'heavy_floor_pressure_plate',
    'wall_mounted_lever_switch',
    'ironbound_ammo_crate'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, rand, strictLayout,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeBeveledExtrude, makeCogPoints, makeLatheProfile,
    makeTaperedTube, makeSmoothBlob, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['royal_siege', 'iron_bastion', 'arcane_ballista'], 'royal_siege');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const armLength = clamp(options.armLength, 0.78, 1.20, 0.98);
  const hasSiegeWheels = options.hasSiegeWheels !== undefined ? Boolean(options.hasSiegeWheels) : true;
  const cockAmount = clamp(options.cockAmount, 0.0, 1.0, 0.45);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.80, 1.25, 1.0);

  setAppliedOptions({
    colorway, accentColor, armLength, hasSiegeWheels, cockAmount, nightMode, scale: scaleVal
  });

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id, name: meta.name, pack: meta.pack,
    archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
  });

  const PALETTES = {
    royal_siege:     { wood: '#8F5B32', darkWood: '#633D20', iron: '#3C434E', spring: '#D4A24C', leather: '#5C3720', rope: '#C9AE7E', stone: '#767E8A', glow: '#FF9E2C' },
    iron_bastion:    { wood: '#5A4638', darkWood: '#3D2F26', iron: '#2F3540', spring: '#B8C4D0', leather: '#473124', rope: '#A6967A', stone: '#68707C', glow: '#FF3B6B' },
    arcane_ballista: { wood: '#4D3D5C', darkWood: '#342840', iron: '#353E4F', spring: '#E0B454', leather: '#422B3D', rope: '#B8A99A', stone: '#6A7688', glow: '#00E5FF' }
  };
  const pal = PALETTES[colorway] || PALETTES.royal_siege;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const frameL = 1.46 * S;
  const halfL = frameL * 0.5;
  const railSpanHalf = 0.36 * S;
  const railW = 0.115 * S;
  const railH = 0.135 * S;
  const rWheel = 0.21 * S;
  const wheelTireW = 0.075 * S;
  const skidH = 0.085 * S;
  const railCenterY = hasSiegeWheels ? (rWheel + 0.02 * S) : (skidH + railH * 0.48);
  const axleY = railCenterY + 0.075 * S;
  const axleZ = 0.08 * S;
  const stanchionZ = 0.34 * S;
  const stanchionH = 0.68 * S;
  const stopBeamY = railCenterY + stanchionH;
  const winchZ = -0.56 * S;
  const winchY = railCenterY + 0.12 * S;
  const armLen = armLength * S;
  const rCoil = 0.095 * S;
  const rAxle = 0.042 * S;
  const rWinch = 0.068 * S;
  const rCup = 0.155 * S;
  const cupH = 0.115 * S;
  const rBoulder = 0.115 * S;
  const rRivet = 0.014 * S;
  const smooth = roleProfile.smoothness || 2.45;

  const L = strictLayout({
    S, frameL, halfL, railSpanHalf, railW, railH, rWheel, wheelTireW, skidH,
    railCenterY, axleY, axleZ, stanchionZ, stanchionH, stopBeamY,
    winchZ, winchY, armLen, rCoil, rAxle, rWinch, rCup, cupH, rBoulder, rRivet, smooth
  });

  const matWood = makeMat('mat_catapult_wood', 'wood_natural', { color: pal.wood, roughness: 0.74, metalness: 0.03 });
  const matDarkWood = makeMat('mat_catapult_dark_wood', 'wood_natural', { color: pal.darkWood, roughness: 0.78, metalness: 0.03 });
  const matIron = makeMat('mat_catapult_iron', 'metal_hardware', { color: pal.iron, roughness: 0.36, metalness: 0.54, hdrMetalness: 0.86 });
  const matSpring = makeMat('mat_catapult_spring', 'metal_hardware', { color: pal.spring, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92 });
  const matWheelWood = makeMat('mat_catapult_wheel_wood', 'wood_natural', { color: pal.wood, roughness: 0.74, metalness: 0.03, aoAxis: 'radial_y' });
  const matWheelRim = makeMat('mat_catapult_wheel_rim', 'metal_hardware', { color: pal.iron, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86, aoAxis: 'radial_y' });
  const matLeather = makeMat('mat_catapult_leather', 'cloth_accent', { color: pal.leather, roughness: 0.72, metalness: 0.04, microKind: 'leather' });
  const matRope = makeMat('mat_catapult_rope', 'cloth_accent', { color: pal.rope, roughness: 0.86, metalness: 0.02, microKind: 'woven_basket' });
  const matStone = makeMat('mat_catapult_boulder', 'stone_mineral', { color: pal.stone, roughness: 0.88, metalness: 0.03 });
  const matAccent = makeMat('mat_catapult_accent', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.12,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.26,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.26,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.royal_siege;
    const g = rHex(applied.accentColor, p.glow);
    if (matByName.mat_catapult_wood) matByName.mat_catapult_wood.color.set(p.wood);
    if (matByName.mat_catapult_wheel_wood) matByName.mat_catapult_wheel_wood.color.set(p.wood);
    if (matByName.mat_catapult_dark_wood) matByName.mat_catapult_dark_wood.color.set(p.darkWood);
    if (matByName.mat_catapult_iron) matByName.mat_catapult_iron.color.set(p.iron);
    if (matByName.mat_catapult_wheel_rim) matByName.mat_catapult_wheel_rim.color.set(p.iron);
    if (matByName.mat_catapult_spring) matByName.mat_catapult_spring.color.set(p.spring);
    if (matByName.mat_catapult_leather) matByName.mat_catapult_leather.color.set(p.leather);
    if (matByName.mat_catapult_rope) matByName.mat_catapult_rope.color.set(p.rope);
    if (matByName.mat_catapult_boulder) matByName.mat_catapult_boulder.color.set(p.stone);
    if (matByName.mat_catapult_accent) {
      matByName.mat_catapult_accent.color.set(g);
      setDayEmissive(matByName.mat_catapult_accent, g, 0.26);
      setNightEmissive(matByName.mat_catapult_accent, g, 1.45);
    }
  });

  const railGeo = makeRoundedBox(L.railW, L.railH, L.frameL, 0.018 * S, 2, L.smooth);
  const railL = markNamedPart(makeMesh('catapult_rail_l', railGeo, matWood));
  railL.position.set(L.railSpanHalf, L.railCenterY, 0);
  const railR = markNamedPart(makeMesh('catapult_rail_r', railGeo, matWood));
  railR.position.set(-L.railSpanHalf, L.railCenterY, 0);
  animGroup.add(railL, railR);
  railGeo.dispose();

  const crossSpan = L.railSpanHalf * 2 - L.railW + 0.04 * S;
  const crossGeo = makeRoundedBox(crossSpan, L.railH * 0.84, 0.125 * S, 0.016 * S, 2, L.smooth);
  for (const [tag, cz] of [['front', L.halfL - 0.12 * S], ['mid', -0.14 * S], ['rear', -L.halfL + 0.12 * S]]) {
    const beam = markNamedPart(makeMesh(`catapult_crossbeam_${tag}`, crossGeo, matDarkWood));
    beam.position.set(0, L.railCenterY - 0.008 * S, cz);
    animGroup.add(beam);
  }
  crossGeo.dispose();

  const bracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.railW + 0.022 * S, L.railH + 0.018 * S, 0.095 * S, 0.012 * S, 1, 2.8));
  const rivetGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const bz = sz * (L.halfL - 0.12 * S);
      const brk = makeMesh(`catapult_bracket_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, bracketGeo, matIron);
      brk.position.set(sx * L.railSpanHalf, L.railCenterY, bz);
      animGroup.add(brk);

      const riv = makeMesh(`catapult_rivet_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, rivetGeo, matSpring);
      riv.position.set(sx * (L.railSpanHalf + L.railW * 0.5 + 0.012 * S), L.railCenterY + 0.022 * S, bz);
      animGroup.add(riv);
    }
    const towRing = makeMesh(`catapult_tow_ring_${sx > 0 ? 'l' : 'r'}`, new THREE.TorusGeometry(0.042 * S, 0.010 * S, 8, 14), matIron);
    towRing.rotation.y = Math.PI * 0.5;
    towRing.position.set(sx * L.railSpanHalf, L.railCenterY, L.halfL + 0.022 * S);
    animGroup.add(towRing);
  }
  bracketGeo.dispose();

  if (hasSiegeWheels) {
    const halfTW = L.wheelTireW * 0.5;
    const wheelDiscGeo = makeLatheProfile([
      [0, -halfTW * 0.88],
      [L.rWheel * 0.84, -halfTW * 0.88],
      [L.rWheel * 0.84, halfTW * 0.88],
      [0, halfTW * 0.88]
    ], 16);
    const wheelRimGeo = makeLatheProfile([
      [L.rWheel * 0.80, -halfTW],
      [L.rWheel, -halfTW * 0.88],
      [L.rWheel, halfTW * 0.88],
      [L.rWheel * 0.80, halfTW],
      [L.rWheel * 0.80, -halfTW]
    ], 18);
    const hubGeo = makeLatheProfile([
      [0, -halfTW * 1.45],
      [0.056 * S, -halfTW * 1.45],
      [0.068 * S, -halfTW * 0.95],
      [0.068 * S, halfTW * 0.95],
      [0.045 * S, halfTW * 1.50],
      [0, halfTW * 1.50]
    ], 12);
    const spokeGeo = makeRoundedBox(0.032 * S, L.wheelTireW * 0.96, L.rWheel * 1.62, 0.008 * S, 1, 2.6);

    for (const [zTag, wz] of [['f', L.halfL - 0.25 * S], ['r', -L.halfL + 0.26 * S]]) {
      for (const sx of [-1, 1]) {
        const xTag = sx > 0 ? 'l' : 'r';
        const wx = sx * (L.railSpanHalf + L.railW * 0.5 + L.wheelTireW * 0.65);
        const wGroup = makeMesh(`catapult_wheel_${zTag}${xTag}`, wheelDiscGeo, matWheelWood);
        wGroup.rotation.z = -sx * Math.PI * 0.5;
        wGroup.position.set(wx, L.rWheel, wz);
        animGroup.add(wGroup);

        const wRim = makeMesh(`catapult_wheel_rim_${zTag}${xTag}`, wheelRimGeo, matWheelRim);
        wRim.rotation.z = -sx * Math.PI * 0.5;
        wRim.position.set(wx, L.rWheel, wz);
        animGroup.add(wRim);

        const wHub = makeMesh(`catapult_wheel_hub_${zTag}${xTag}`, hubGeo, matSpring);
        wHub.rotation.z = -sx * Math.PI * 0.5;
        wHub.position.set(wx, L.rWheel, wz);
        animGroup.add(wHub);

        for (let sp = 0; sp < 2; sp++) {
          const spoke = makeMesh(`catapult_wheel_spoke_${zTag}${xTag}_${sp + 1}`, spokeGeo, matDarkWood);
          spoke.rotation.z = -sx * Math.PI * 0.5;
          spoke.rotation.x = sp * Math.PI * 0.5;
          spoke.position.set(wx, L.rWheel, wz);
          animGroup.add(spoke);
        }

        makeStrutBetween(
          `catapult_stub_axle_${zTag}${xTag}`,
          [sx * (L.railSpanHalf - 0.01 * S), L.rWheel, wz],
          [wx, L.rWheel, wz],
          0.028 * S, matIron, { embed: 0.02 * S, radialSeg: 10, parent: animGroup }
        );
      }
    }
    wheelDiscGeo.dispose(); wheelRimGeo.dispose(); hubGeo.dispose(); spokeGeo.dispose();
  } else {
    const skidPts = [
      [-L.halfL - 0.08 * S, L.skidH * 1.15],
      [-L.halfL + 0.04 * S, 0],
      [L.halfL - 0.04 * S, 0],
      [L.halfL + 0.08 * S, L.skidH * 1.15],
      [L.halfL - 0.02 * S, L.skidH * 1.32],
      [L.halfL - 0.12 * S, L.skidH],
      [-L.halfL + 0.12 * S, L.skidH],
      [-L.halfL + 0.02 * S, L.skidH * 1.32]
    ];
    const skidGeo = makeBeveledExtrude(skidPts, L.railW * 1.18, 0.012 * S, { axis: 'x', cornerRadius: 0.012 * S, bevelSegments: 1 });
    const stakeGeo = makeLatheProfile([
      [0, 0], [0.026 * S, 0.01 * S], [0.032 * S, 0.14 * S],
      [0.042 * S, 0.15 * S], [0.042 * S, 0.18 * S], [0, 0.18 * S]
    ], 8);
    for (const sx of [-1, 1]) {
      const skid = markNamedPart(makeMesh(`catapult_skid_${sx > 0 ? 'l' : 'r'}`, skidGeo, matDarkWood));
      skid.position.set(sx * L.railSpanHalf, 0, 0);
      animGroup.add(skid);

      for (const sz of [-1, 1]) {
        const stake = makeMesh(`catapult_anchor_stake_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, stakeGeo, matIron);
        stake.position.set(sx * (L.railSpanHalf + L.railW * 0.52), 0.005 * S, sz * (L.halfL - 0.24 * S));
        stake.rotation.z = sx * 0.14;
        animGroup.add(stake);
      }
    }
    skidGeo.dispose(); stakeGeo.dispose();
  }

  const stanchionGeo = makeRoundedBox(0.105 * S, L.stanchionH, 0.115 * S, 0.016 * S, 2, L.smooth);
  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const post = markNamedPart(makeMesh(`catapult_stanchion_${tag}`, stanchionGeo, matWood));
    post.position.set(sx * L.railSpanHalf, L.railCenterY + L.stanchionH * 0.5, L.stanchionZ);
    animGroup.add(post);

    makeStrutBetween(
      `catapult_brace_fwd_${tag}`,
      [sx * L.railSpanHalf, L.railCenterY + 0.02 * S, L.halfL - 0.10 * S],
      [sx * L.railSpanHalf, L.railCenterY + L.stanchionH * 0.72, L.stanchionZ + 0.02 * S],
      [0.038 * S, 0.034 * S], matDarkWood, { embed: 0.025 * S, radialSeg: 8, parent: animGroup }
    );
    makeStrutBetween(
      `catapult_brace_aft_${tag}`,
      [sx * L.railSpanHalf, L.railCenterY + 0.02 * S, -0.14 * S],
      [sx * L.railSpanHalf, L.railCenterY + L.stanchionH * 0.80, L.stanchionZ - 0.02 * S],
      [0.040 * S, 0.035 * S], matDarkWood, { embed: 0.025 * S, radialSeg: 8, parent: animGroup }
    );
  }
  stanchionGeo.dispose();

  const stopBeamW = L.railSpanHalf * 2 + L.railW * 1.45;
  const stopBeamGeo = makeRoundedBox(stopBeamW, 0.125 * S, 0.125 * S, 0.018 * S, 2, L.smooth);
  const stopBeam = markNamedPart(makeMesh('catapult_stop_beam', stopBeamGeo, matWood));
  stopBeam.position.set(0, L.stopBeamY, L.stanchionZ);
  animGroup.add(stopBeam);
  stopBeamGeo.dispose();

  const stopStrapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.055 * S, 0.142 * S, 0.142 * S, 0.010 * S, 1, 2.8));
  for (const sx of [-1, 1]) {
    const strap = makeMesh(`catapult_stop_strap_${sx > 0 ? 'l' : 'r'}`, stopStrapGeo, matIron);
    strap.position.set(sx * L.railSpanHalf, L.stopBeamY, L.stanchionZ);
    animGroup.add(strap);
  }
  stopStrapGeo.dispose();

  const padGeo = makeRoundedBox(0.28 * S, 0.145 * S, 0.075 * S, 0.028 * S, 2, 2.3);
  const impactPad = markNamedPart(makeMesh('catapult_impact_pad', padGeo, matLeather));
  impactPad.position.set(0, L.stopBeamY, L.stanchionZ - 0.072 * S);
  animGroup.add(impactPad);
  padGeo.dispose();

  const padCordGeo = makeRoundedBox(0.026 * S, 0.155 * S, 0.086 * S, 0.008 * S, 1, 2.5);
  for (const cx of [-0.085 * S, 0.085 * S]) {
    const cord = makeMesh(`catapult_pad_strap_${cx > 0 ? 'l' : 'r'}`, padCordGeo, matRope);
    cord.position.set(cx, L.stopBeamY, L.stanchionZ - 0.070 * S);
    animGroup.add(cord);
  }
  padCordGeo.dispose();

  const beaconCap = makeMesh('catapult_beacon_cap', makeLatheProfile([
    [0, 0], [0.058 * S, 0], [0.058 * S, 0.032 * S], [0.040 * S, 0.052 * S], [0, 0.052 * S]
  ], 10), matSpring);
  beaconCap.position.set(L.railSpanHalf, L.stopBeamY + 0.060 * S, L.stanchionZ);
  const beaconGem = markNamedPart(makeMesh('catapult_status_gem', bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.044 * S, 0))), matAccent, false));
  beaconGem.position.set(L.railSpanHalf, L.stopBeamY + 0.132 * S, L.stanchionZ);
  animGroup.add(beaconCap, beaconGem);

  const dialCaseGeo = makeLatheProfile([
    [0, -0.022 * S], [0.068 * S, -0.022 * S], [0.072 * S, 0.012 * S], [0.062 * S, 0.024 * S], [0, 0.024 * S]
  ], 16);
  dialCaseGeo.rotateZ(-Math.PI * 0.5);
  const dialCase = markNamedPart(makeMesh('catapult_tension_dial_case', dialCaseGeo, matSpring));
  dialCase.position.set(L.railSpanHalf + 0.058 * S, L.railCenterY + L.stanchionH * 0.48, L.stanchionZ);
  animGroup.add(dialCase);
  dialCaseGeo.dispose();

  const matDialDecal = makeCanvasDecal('mat_catapult_dial_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#1E1A16';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 12;
    ctx2d.beginPath(); ctx2d.arc(w * 0.5, h * 0.5, w * 0.42, 0, Math.PI * 2); ctx2d.stroke();
    ctx2d.strokeStyle = '#E8DFC8';
    ctx2d.lineWidth = 6;
    for (let i = 0; i < 7; i++) {
      const a = Math.PI * 0.8 + (i / 6) * Math.PI * 1.4;
      ctx2d.beginPath();
      ctx2d.moveTo(w * 0.5 + Math.cos(a) * w * 0.27, h * 0.5 + Math.sin(a) * h * 0.27);
      ctx2d.lineTo(w * 0.5 + Math.cos(a) * w * 0.36, h * 0.5 + Math.sin(a) * h * 0.36);
      ctx2d.stroke();
    }
    const needleA = Math.PI * 0.8 + cockAmount * Math.PI * 1.4;
    ctx2d.strokeStyle = glowHex;
    ctx2d.lineWidth = 10;
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.5, h * 0.5);
    ctx2d.lineTo(w * 0.5 + Math.cos(needleA) * w * 0.32, h * 0.5 + Math.sin(needleA) * h * 0.32);
    ctx2d.stroke();
    ctx2d.fillStyle = '#D4A24C';
    ctx2d.beginPath(); ctx2d.arc(w * 0.5, h * 0.5, 16, 0, Math.PI * 2); ctx2d.fill();
  }, { width: 256, height: 256, clipCircle: true, roughness: 0.28, metalness: 0.20, dayEmissive: glowHex, dayEmissiveIntensity: 0.18, nightEmissive: glowHex, nightEmissiveIntensity: 0.95 });
  mountSurfaceDecal('catapult_tension_dial_face', dialCase, matDialDecal, [0.112 * S, 0.112 * S], {
    face: '+x', shape: 'circle', surfaceOffset: 0.0045 * S, parent: animGroup
  });

  const matPlaqueDecal = makeCanvasDecal('mat_catapult_plaque_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#2B2219';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#F2D69B';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('TORSION MK-IV', w * 0.5, h * 0.52, w - 36);
  }, { width: 256, height: 96, roughness: 0.38, metalness: 0.22 });
  mountSurfaceDecal('catapult_rail_plaque', railL, matPlaqueDecal, [0.34 * S, 0.095 * S], {
    face: '+x', offsetUV: [-0.26 * S, 0], surfaceOffset: 0.0045 * S, parent: animGroup
  });

  const axleSpan = L.railSpanHalf * 2 + L.railW + 0.16 * S;
  const torsionAxleGeo = makeLatheProfile([
    [0, -axleSpan * 0.5], [L.rAxle, -axleSpan * 0.5], [L.rAxle, axleSpan * 0.5], [0, axleSpan * 0.5]
  ], 14);
  torsionAxleGeo.rotateZ(Math.PI * 0.5);
  const torsionAxle = markNamedPart(makeMesh('catapult_torsion_axle', torsionAxleGeo, matIron));
  torsionAxle.position.set(0, L.axleY, L.axleZ);
  animGroup.add(torsionAxle);
  torsionAxleGeo.dispose();

  const skeinGeo = makeLatheProfile([
    [0, -(L.railSpanHalf - 0.04 * S)],
    [L.rCoil * 0.72, -(L.railSpanHalf - 0.04 * S)],
    [L.rCoil * 0.78, 0],
    [L.rCoil * 0.72, L.railSpanHalf - 0.04 * S],
    [0, L.railSpanHalf - 0.04 * S]
  ], 14);
  skeinGeo.rotateZ(Math.PI * 0.5);
  const skeinCore = markNamedPart(makeMesh('catapult_torsion_skein', skeinGeo, matRope));
  skeinCore.position.set(0, L.axleY, L.axleZ);
  animGroup.add(skeinCore);
  skeinGeo.dispose();

  const coilTurns = 5;
  const coilPtsCount = 44;
  for (const sx of [-1, 1]) {
    const pts = [];
    const xStart = sx * 0.072 * S;
    const xEnd = sx * (L.railSpanHalf - L.railW * 0.52);
    for (let i = 0; i <= coilPtsCount; i++) {
      const t = i / coilPtsCount;
      const ang = t * Math.PI * 2 * coilTurns;
      const cx = xStart + (xEnd - xStart) * t;
      const cy = L.axleY + Math.cos(ang) * L.rCoil;
      const cz = L.axleZ + Math.sin(ang) * L.rCoil;
      pts.push([cx, cy, cz]);
    }
    const coilGeo = makeTaperedTube(pts, 0.018 * S, 42, 8, { capEnds: true });
    const coilMesh = markNamedPart(makeMesh(`catapult_torsion_coil_${sx > 0 ? 'l' : 'r'}`, coilGeo, matSpring));
    animGroup.add(coilMesh);
    coilGeo.dispose();
  }

  const ratchetGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(makeCogPoints(12, 0.125 * S, 0.095 * S, 0.45), 0.042 * S, 0.008 * S, { axis: 'x', bevelSegments: 1 }));
  const pawlGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.032 * S, 0.042 * S, 0.115 * S, 0.007 * S, 1, 2.8));
  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const rx = sx * (L.railSpanHalf + L.railW * 0.5 + 0.026 * S);
    const ratchet = markNamedPart(makeMesh(`catapult_ratchet_${tag}`, ratchetGeo, matIron));
    ratchet.position.set(rx, L.axleY, L.axleZ);
    animGroup.add(ratchet);

    const pawl = makeMesh(`catapult_pawl_${tag}`, pawlGeo, matSpring);
    pawl.position.set(rx, L.axleY + 0.115 * S, L.axleZ - 0.055 * S);
    pawl.rotation.x = 0.28;
    animGroup.add(pawl);
  }
  ratchetGeo.dispose(); pawlGeo.dispose();

  const armPivot = markNamedPart(mountPivotAtLocal('arm_pivot', animGroup, [0, L.axleY, L.axleZ], {
    role: 'catapult_arm',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-65, 12] },
    defaultOpenRatio: cockAmount
  }));
  const armTiltX = 0.10 - cockAmount * 1.12;
  const armOffset = makeOffsetGroup(armPivot, 'arm_tension_offset', { rot: [armTiltX, 0, 0] });

  const armCollarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, -0.065 * S], [L.rCoil * 0.92, -0.065 * S], [L.rCoil * 0.92, 0.065 * S], [0, 0.065 * S]
  ], 14));
  armCollarGeo.rotateZ(Math.PI * 0.5);
  armOffset.add(makeMesh('catapult_arm_collar', armCollarGeo, matIron));
  armCollarGeo.dispose();

  const armGeo = makeRoundedBox(0.095 * S, L.armLen, 0.082 * S, 0.016 * S, 2, L.smooth, 0.78);
  const armMesh = markNamedPart(makeMesh('catapult_throwing_arm', armGeo, matWood));
  armMesh.position.set(0, L.armLen * 0.48, 0);
  armOffset.add(armMesh);
  armGeo.dispose();

  const bandGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.106 * S, 0.042 * S, 0.094 * S, 0.008 * S, 1, 2.8));
  for (const [bIdx, frac] of [[1, 0.28], [2, 0.62]]) {
    const band = makeMesh(`catapult_arm_band_${bIdx}`, bandGeo, matSpring);
    band.position.set(0, L.armLen * frac, 0);
    armOffset.add(band);
  }
  bandGeo.dispose();

  const cupProfile = [
    [0, 0],
    [L.rCup * 0.56, 0.010 * S],
    [L.rCup * 0.94, L.cupH * 0.44],
    [L.rCup, L.cupH * 0.92],
    [L.rCup * 0.95, L.cupH],
    [L.rCup * 0.80, L.cupH],
    [L.rCup * 0.74, L.cupH * 0.44],
    [L.rCup * 0.36, L.cupH * 0.16],
    [0, L.cupH * 0.14]
  ];
  const cupGeo = makeLatheProfile(cupProfile, 16);
  const cupMesh = markNamedPart(makeMesh('catapult_spoon_cup', cupGeo, matDarkWood));
  cupMesh.position.set(0, L.armLen - 0.02 * S, -0.025 * S);
  cupMesh.rotation.x = -0.18;
  armOffset.add(cupMesh);
  cupGeo.dispose();

  const cupRim = makeMesh('catapult_cup_rim', new THREE.TorusGeometry(L.rCup * 0.94, 0.014 * S, 8, 18), matIron);
  cupRim.rotation.x = Math.PI * 0.5 - 0.18;
  cupRim.position.set(0, L.armLen + L.cupH - 0.032 * S, -0.044 * S);
  armOffset.add(cupRim);

  const hookGeo = new THREE.TorusGeometry(0.032 * S, 0.010 * S, 8, 12, Math.PI * 1.35);
  const armHook = makeMesh('catapult_arm_hook', hookGeo, matIron);
  armHook.rotation.y = Math.PI * 0.5;
  armHook.position.set(0, L.armLen * 0.74, -0.056 * S);
  armOffset.add(armHook);
  hookGeo.dispose();

  const boulderGeo = bakeConvexEdgeHighlight(makeFaceted(makeSmoothBlob(L.rBoulder, {
    wSeg: 10, hSeg: 8, amp: 0.14, freq: 2.6, scaleX: 1.04, scaleY: 0.92, scaleZ: 0.98, seed: 19
  })));
  const boulderMesh = markNamedPart(makeMesh('catapult_boulder', boulderGeo, matStone));
  boulderMesh.position.set(0, L.armLen + L.cupH * 0.58, -0.038 * S);
  boulderMesh.rotation.set(rand() * 0.4, rand() * 0.8, rand() * 0.3);
  armOffset.add(boulderMesh);
  boulderGeo.dispose();

  const cheekGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.055 * S, 0.22 * S, 0.15 * S, 0.012 * S, 1, 2.7));
  for (const sx of [-1, 1]) {
    const cheek = makeMesh(`catapult_winch_cheek_${sx > 0 ? 'l' : 'r'}`, cheekGeo, matIron);
    cheek.position.set(sx * L.railSpanHalf, L.winchY - 0.01 * S, L.winchZ);
    animGroup.add(cheek);
  }
  cheekGeo.dispose();

  const winchPivot = markNamedPart(mountPivotAtLocal('winch_pivot', animGroup, [0, L.winchY, L.winchZ], {
    role: 'windlass_drum',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-360, 360] }
  }));
  const drumSpan = L.railSpanHalf * 2 + 0.10 * S;
  const drumGeo = makeLatheProfile([
    [0, -drumSpan * 0.5], [0.034 * S, -drumSpan * 0.5], [0.034 * S, -L.railSpanHalf * 0.75],
    [L.rWinch, -L.railSpanHalf * 0.72], [L.rWinch, L.railSpanHalf * 0.72],
    [0.034 * S, L.railSpanHalf * 0.75], [0.034 * S, drumSpan * 0.5], [0, drumSpan * 0.5]
  ], 14);
  drumGeo.rotateZ(Math.PI * 0.5);
  winchPivot.add(markNamedPart(makeMesh('catapult_winch_drum', drumGeo, matDarkWood)));
  drumGeo.dispose();

  const winchRopeGeo = makeLatheProfile([
    [0, -L.railSpanHalf * 0.56], [L.rWinch + 0.016 * S, -L.railSpanHalf * 0.54],
    [L.rWinch + 0.020 * S, 0], [L.rWinch + 0.016 * S, L.railSpanHalf * 0.54],
    [0, L.railSpanHalf * 0.56]
  ], 14);
  winchRopeGeo.rotateZ(Math.PI * 0.5);
  winchPivot.add(makeMesh('catapult_winch_rope_wrap', winchRopeGeo, matRope));
  winchRopeGeo.dispose();

  const crankArmGeo = makeRoundedBox(0.026 * S, 0.16 * S, 0.034 * S, 0.007 * S, 1, 2.6);
  const crankHandleGeo = makeLatheProfile([[0, 0], [0.018 * S, 0], [0.022 * S, 0.095 * S], [0, 0.095 * S]], 10);
  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const cArm = makeMesh(`catapult_crank_arm_${tag}`, crankArmGeo, matIron);
    cArm.position.set(sx * (drumSpan * 0.5 - 0.01 * S), 0.06 * S, 0);
    winchPivot.add(cArm);

    const cHandle = makeMesh(`catapult_crank_handle_${tag}`, crankHandleGeo, matLeather);
    cHandle.rotation.z = -sx * Math.PI * 0.5;
    cHandle.position.set(sx * (drumSpan * 0.5 + 0.002 * S), 0.125 * S, 0);
    winchPivot.add(cHandle);
  }
  crankArmGeo.dispose(); crankHandleGeo.dispose();

  const hookY = L.axleY + Math.cos(armTiltX) * (L.armLen * 0.74) + Math.sin(armTiltX) * (0.056 * S);
  const hookZ = L.axleZ + Math.sin(armTiltX) * (L.armLen * 0.74) - Math.cos(armTiltX) * (0.056 * S);
  makeStrutBetween(
    'catapult_tension_rope',
    [0, L.winchY + L.rWinch * 0.75, L.winchZ + 0.02 * S],
    [0, hookY, hookZ],
    0.014 * S, matRope, { embed: 0.015 * S, radialSeg: 8, parent: animGroup }
  );

  const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [
    -(L.railSpanHalf + L.railW * 0.5 + 0.042 * S),
    L.winchY + 0.02 * S,
    L.winchZ + 0.16 * S
  ], {
    role: 'trigger_lever',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-45, 35] },
    defaultOpenRatio: cockAmount
  }));
  const leverOffset = makeOffsetGroup(leverPivot, 'lever_pull_offset', { rot: [cockAmount > 0.5 ? -0.34 : 0.24, 0, 0] });

  const leverHub = makeMesh('catapult_lever_hub', makeRoundedBox(0.042 * S, 0.062 * S, 0.062 * S, 0.010 * S, 1, 2.6), matIron);
  const leverShaft = makeMesh('catapult_lever_shaft', makeRoundedBox(0.024 * S, 0.26 * S, 0.026 * S, 0.006 * S, 1, 2.6), matIron);
  leverShaft.position.set(-0.018 * S, 0.13 * S, 0);
  const leverPommel = markNamedPart(makeMesh('catapult_lever_grip', new THREE.SphereGeometry(0.036 * S, 10, 8), matAccent, false));
  leverPommel.position.set(-0.018 * S, 0.27 * S, 0);
  leverOffset.add(leverHub, leverShaft, leverPommel);

  const cradleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.16 * S, 0.045 * S, 0.16 * S, 0.010 * S, 1, 2.6));
  const spareCradle = makeMesh('catapult_spare_cradle', cradleGeo, matIron);
  spareCradle.position.set(L.railSpanHalf - 0.14 * S, L.railCenterY + L.railH * 0.5 + 0.018 * S, -0.34 * S);
  const spareShotGeo = bakeConvexEdgeHighlight(makeFaceted(makeSmoothBlob(0.072 * S, { wSeg: 8, hSeg: 6, amp: 0.12, freq: 2.8, seed: 31 })));
  const spareShot = makeMesh('catapult_spare_shot', spareShotGeo, matStone);
  spareShot.position.set(L.railSpanHalf - 0.14 * S, L.railCenterY + L.railH * 0.5 + 0.088 * S, -0.34 * S);
  animGroup.add(spareCradle, spareShot);
  cradleGeo.dispose(); spareShotGeo.dispose();

  rivetGeo.dispose();

  addSocket('slot_1', armOffset, [0, L.armLen + L.cupH * 0.55, -0.038 * S], [0, 0, 0], {
    accepts: ['projectile', 'prop_small', 'pickup']
  });
  addSocket('top_stack', animGroup, [0, L.stopBeamY + 0.065 * S, L.stanchionZ], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('interior_socket', animGroup, [0, L.railCenterY + L.railH * 0.5, -0.14 * S], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });

  addAutoCollider(animGroup, { name: 'col_catapult_chassis', type: 'box', parentNode: animGroup, layer: 'prop' });
  addAutoCollider(armOffset, { name: 'col_catapult_arm', type: 'box', parentNode: armOffset, layer: 'prop' });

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