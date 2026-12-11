// Asset: razor_wire_roll | Pack: destructible_debris | OpenPoly3D V1.0 Recipe
// Blueprint: Helical concertina razor wire barricade with twin intertwined coils, stylized double-barb blades,
// bolted X-frame anchor stakes, dual-sided hazard warning stencil, and localized perimeter strobe beacon.

export const meta = {
  id: 'razor_wire_roll',
  name: 'Razor Wire Roll',
  pack: 'destructible_debris',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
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
  affordances: ['placeable_floor', 'destructible_obstacle', 'perimeter_barrier', 'customizable_colorway'],
  sceneTags: ['razor_wire', 'concertina', 'barricade', 'obstacle', 'tactical', 'industrial', 'hazard', 'debris'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    snap_left: 'Left end anchor loop for chaining adjacent razor wire rolls',
    snap_right: 'Right end anchor loop for chaining adjacent razor wire rolls',
    front_entry: 'Front center hazard zone anchor for warning beacons or VFX status'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'galvanized_steel',
      options: ['galvanized_steel', 'rusted_outpost', 'tactical_black']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    rollWidth: {
      type: 'number',
      group: 'proportion',
      default: 1.65,
      min: 1.10,
      max: 2.30,
      step: 0.15
    },
    coilCount: {
      type: 'integer',
      group: 'structure',
      default: 6,
      min: 4,
      max: 9,
      step: 1
    },
    hasStakesAndSign: {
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
      min: 0.75,
      max: 1.35,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Galvanized Perimeter Roll',
      values: { colorway: 'galvanized_steel', accentColor: '', rollWidth: 1.65, coilCount: 6, hasStakesAndSign: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Loose Coil',
      values: { colorway: 'tactical_black', accentColor: '', rollWidth: 1.10, coilCount: 4, hasStakesAndSign: false, nightMode: false, scale: 0.8 }
    },
    grand_max: {
      label: 'Heavy Outpost Barricade',
      values: { colorway: 'rusted_outpost', accentColor: '', rollWidth: 2.30, coilCount: 9, hasStakesAndSign: true, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Night Checkpoint Wire',
      values: { colorway: 'tactical_black', accentColor: '#FF9E2C', rollWidth: 1.80, coilCount: 7, hasStakesAndSign: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Weathered Field Coil',
      values: { colorway: 'rusted_outpost', accentColor: '#FF3B6B', rollWidth: 1.50, coilCount: 5, hasStakesAndSign: false, nightMode: false, scale: 1.1 }
    }
  },
  relatedAssets: [
    'concrete_jersey_barrier',
    'wooden_ammo_crate',
    'industrial_hazard_barrel',
    'portable_floodlight_stand'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, clampInt, pick, resolveHex, lodSeg, strictLayout,
    inferSpatialPropRoleProfile,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeBeveledExtrude, makeTaperedTube, makeLatheProfile,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['galvanized_steel', 'rusted_outpost', 'tactical_black'], 'galvanized_steel');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const rollWidth = clamp(options.rollWidth, 1.10, 2.30, 1.65);
  const coilCount = clampInt(options.coilCount, 4, 9, 6);
  const hasStakesAndSign = options.hasStakesAndSign !== undefined ? Boolean(options.hasStakesAndSign) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, rollWidth, coilCount, hasStakesAndSign, nightMode, scale: scaleVal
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
    galvanized_steel: {
      wire: '#AEB9C6', blade: '#D2DCE6', stake: '#4A525D',
      rubber: '#2B3038', bolt: '#D4A24C', signBg: '#F2B83B', beacon: '#FF9E2C'
    },
    rusted_outpost: {
      wire: '#7B6150', blade: '#9D8878', stake: '#4D3B32',
      rubber: '#2C2624', bolt: '#B97A42', signBg: '#D98C36', beacon: '#FF3B6B'
    },
    tactical_black: {
      wire: '#4D5561', blade: '#7C8796', stake: '#2D333C',
      rubber: '#1E2228', bolt: '#8F9AA8', signBg: '#E6B83E', beacon: '#00E5FF'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.galvanized_steel;
  const beaconHex = resolveHex(accentColor, pal.beacon);

  const S = scaleVal;
  const totalW = rollWidth * S;
  const halfW = totalW * 0.5;
  const rCoil = 0.34 * S;
  const rInner = 0.255 * S;
  const rWireOuter = 0.015 * S;
  const rWireInner = 0.011 * S;
  const rTie = 0.010 * S;
  const padH = 0.024 * S;
  const coilCenterY = padH + rCoil + rWireOuter;
  const stakeOffsetX = halfW + 0.055 * S;
  const stakeTopY = coilCenterY + rCoil + 0.14 * S;
  const stakeSpreadZ = rCoil * 0.86;
  const signW = 0.34 * S;
  const signH = 0.21 * S;
  const signD = 0.018 * S;
  const L = strictLayout({
    S, totalW, halfW, rCoil, rInner, rWireOuter, rWireInner, rTie,
    padH, coilCenterY, stakeOffsetX, stakeTopY, stakeSpreadZ,
    signW, signH, signD, coilCount
  });

  const matWire = makeMat('mat_wire_steel', 'metal_hardware', {
    color: pal.wire, roughness: 0.30, metalness: 0.56, hdrMetalness: 0.90,
    microTexture: true, microKind: 'metal', weathering: roleProfile.weatheringPreset
  });
  const matBlade = makeMat('mat_razor_blade', 'metal_hardware', {
    color: pal.blade, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92
  });
  const matStake = makeMat('mat_stake_iron', 'primary_surface', {
    color: pal.stake, roughness: 0.76, metalness: 0.10,
    microTexture: true, microKind: 'metal', weathering: 'subtle'
  });
  const matRubber = makeMat('mat_rubber_boot', 'secondary_trim', {
    color: pal.rubber, roughness: 0.88, metalness: 0.02,
    microTexture: true, microKind: 'rubber'
  });
  const matBolt = makeMat('mat_brass_bolt', 'metal_hardware', {
    color: pal.bolt, roughness: 0.30, metalness: 0.54, hdrMetalness: 0.88
  });
  const matGlass = makeMat('mat_beacon_glass', 'glass_clear', {
    color: '#DDEEFF', roughness: 0.10, metalness: 0.14,
    transparent: true, opacity: 0.42, depthWrite: false, side: THREE.FrontSide
  });
  const matBeacon = makeMat('mat_beacon_emissive', 'emissive_core', {
    color: beaconHex, roughness: 0.14, metalness: 0.12,
    emissive: beaconHex, emissiveIntensity: nightMode ? 1.55 : 0.22,
    dayEmissive: beaconHex, dayEmissiveIntensity: 0.22,
    nightEmissive: beaconHex, nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.galvanized_steel;
    const bHex = rHex(applied.accentColor, p.beacon);
    if (matByName.mat_wire_steel) matByName.mat_wire_steel.color.set(p.wire);
    if (matByName.mat_razor_blade) matByName.mat_razor_blade.color.set(p.blade);
    if (matByName.mat_stake_iron) matByName.mat_stake_iron.color.set(p.stake);
    if (matByName.mat_rubber_boot) matByName.mat_rubber_boot.color.set(p.rubber);
    if (matByName.mat_brass_bolt) matByName.mat_brass_bolt.color.set(p.bolt);
    if (matByName.mat_beacon_emissive) {
      matByName.mat_beacon_emissive.color.set(bHex);
      setDayEmissive(matByName.mat_beacon_emissive, bHex, 0.22);
      setNightEmissive(matByName.mat_beacon_emissive, bHex, 1.55);
    }
  });

  const evalOuterHelix = (u) => {
    const theta = u * L.coilCount * Math.PI * 2;
    const r = L.rCoil + Math.sin(theta * 1.7 + 0.4) * 0.010 * S;
    const x = -L.halfW + u * L.totalW + Math.sin(theta * 2.0) * 0.012 * S;
    const y = L.coilCenterY + Math.cos(theta) * r;
    const z = Math.sin(theta) * r;
    return [x, y, z];
  };

  const outerSamples = Math.max(48, L.coilCount * 14);
  const outerPts = [];
  for (let i = 0; i <= outerSamples; i++) {
    outerPts.push(evalOuterHelix(i / outerSamples));
  }
  const outerHelixGeo = makeTaperedTube(outerPts, L.rWireOuter, lodSeg(L.coilCount * 14, 48), lodSeg(6, 5), {
    profile: 'round', capEnds: true
  });
  const outerHelixMesh = markNamedPart(makeMesh('razor_helix_outer', outerHelixGeo, matWire));
  animGroup.add(outerHelixMesh);
  outerHelixGeo.dispose();

  const innerTurns = Math.max(3, L.coilCount - 1);
  const innerSamples = Math.max(36, innerTurns * 12);
  const innerPts = [];
  for (let i = 0; i <= innerSamples; i++) {
    const u = i / innerSamples;
    const theta = u * innerTurns * Math.PI * 2 + Math.PI;
    const r = L.rInner + Math.cos(theta * 1.5) * 0.010 * S;
    const x = -L.halfW * 0.94 + u * (L.totalW * 0.94);
    const y = L.coilCenterY - 0.015 * S + Math.cos(theta) * r;
    const z = Math.sin(theta) * r;
    innerPts.push([x, y, z]);
  }
  const innerHelixGeo = makeTaperedTube(innerPts, L.rWireInner, lodSeg(innerTurns * 12, 36), lodSeg(6, 5), {
    profile: 'round', capEnds: true
  });
  const innerHelixMesh = markNamedPart(makeMesh('razor_helix_inner', innerHelixGeo, matWire));
  animGroup.add(innerHelixMesh);
  innerHelixGeo.dispose();

  const tieAngles = [
    { name: 'tension_rail_top', ang: 0 },
    { name: 'tension_rail_front', ang: Math.PI * 0.62 },
    { name: 'tension_rail_back', ang: -Math.PI * 0.62 },
    { name: 'tension_rail_bottom', ang: Math.PI }
  ];
  for (const rail of tieAngles) {
    const ry = L.coilCenterY + Math.cos(rail.ang) * (L.rCoil - 0.004 * S);
    const rz = Math.sin(rail.ang) * (L.rCoil - 0.004 * S);
    const railPts = [
      [-L.halfW - 0.02 * S, ry, rz],
      [-L.halfW * 0.35, ry, rz],
      [L.halfW * 0.35, ry, rz],
      [L.halfW + 0.02 * S, ry, rz]
    ];
    const railGeo = makeTaperedTube(railPts, L.rTie, lodSeg(16, 10), 6, { profile: 'round', capEnds: true });
    const railMesh = markNamedPart(makeMesh(rail.name, railGeo, matStake));
    animGroup.add(railMesh);
    railGeo.dispose();
  }

  const bladePts = [
    [-0.044 * S, 0.022 * S],
    [-0.018 * S, 0.012 * S],
    [0.018 * S, 0.012 * S],
    [0.044 * S, 0.022 * S],
    [0.032 * S, 0.0],
    [0.044 * S, -0.022 * S],
    [0.018 * S, -0.012 * S],
    [-0.018 * S, -0.012 * S],
    [-0.044 * S, -0.022 * S],
    [-0.032 * S, 0.0]
  ];
  const bladeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(bladePts, 0.010 * S, 0.0025 * S, {
    axis: 'z', cornerRadius: 0.002 * S, bevelSegments: 1
  }));
  const bladesPerCoil = 5;
  const totalBlades = L.coilCount * bladesPerCoil;
  for (let i = 0; i < totalBlades; i++) {
    const u = (i + 0.35) / totalBlades;
    const p0 = evalOuterHelix(u);
    const p1 = evalOuterHelix(Math.min(1, u + 0.006));
    if (p0[1] < L.padH + 0.028 * S) continue;
    const blade = makeMesh(`razor_blade_${i + 1}`, bladeGeo, matBlade);
    blade.position.set(p0[0], p0[1], p0[2]);
    const dir = new THREE.Vector3(p1[0] - p0[0], p1[1] - p0[1], p1[2] - p0[2]).normalize();
    const q = new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(1, 0, 0), dir);
    blade.quaternion.copy(q);
    blade.rotateX((i % 2 === 0 ? 0.52 : -0.52) + (rand() - 0.5) * 0.14);
    animGroup.add(blade);
  }
  bladeGeo.dispose();

  const clipGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.034 * S, 0.034 * S, 0.006 * S, 1, 2.55));
  for (let c = 0; c < L.coilCount; c++) {
    const uLoop = (c + 0.5) / L.coilCount;
    const cx = -L.halfW + uLoop * L.totalW;
    for (const [ti, ang] of [[1, 0], [2, Math.PI * 0.62], [3, -Math.PI * 0.62]]) {
      const cy = L.coilCenterY + Math.cos(ang) * L.rCoil;
      const cz = Math.sin(ang) * L.rCoil;
      const clip = makeMesh(`coil_clip_${c + 1}_${ti}`, clipGeo, matBolt);
      clip.position.set(cx, cy, cz);
      clip.rotation.x = ang;
      animGroup.add(clip);
    }
  }
  clipGeo.dispose();

  const skidPadGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, L.padH, 0.16 * S, 0.008 * S, 1, 2.55));
  const cleatArchGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.055 * S, 0.052 * S, 0.068 * S, 0.008 * S, 1, 2.55));
  for (const sx of [-1, 1]) {
    const px = sx * (L.halfW * 0.72);
    const pad = markNamedPart(makeMesh(`ground_skid_${sx > 0 ? 'l' : 'r'}`, skidPadGeo, matRubber));
    pad.position.set(px, L.padH * 0.5, 0);
    animGroup.add(pad);

    const cleat = makeMesh(`ground_cleat_${sx > 0 ? 'l' : 'r'}`, cleatArchGeo, matStake);
    cleat.position.set(px, L.padH + 0.020 * S, 0);
    animGroup.add(cleat);
  }
  skidPadGeo.dispose();
  cleatArchGeo.dispose();

  if (hasStakesAndSign) {
    const footPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, L.padH, 0.12 * S, 0.007 * S, 1, 2.55));
    const hubGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.095 * S, 0.095 * S, 0.095 * S, 0.012 * S, 1, 2.55));
    const boltGeo = new THREE.SphereGeometry(0.014 * S, 8, 6);

    for (const sx of [-1, 1]) {
      const sideTag = sx > 0 ? 'l' : 'r';
      const xBase = sx * L.stakeOffsetX;
      const xFrontBar = xBase + sx * 0.016 * S;
      const xBackBar = xBase - sx * 0.016 * S;

      for (const sz of [-1, 1]) {
        const foot = makeMesh(`stake_foot_${sideTag}_${sz > 0 ? 'f' : 'b'}`, footPlateGeo, matRubber);
        foot.position.set(sz > 0 ? xFrontBar : xBackBar, L.padH * 0.5, sz * L.stakeSpreadZ);
        animGroup.add(foot);
      }

      makeStrutBetween(
        `stake_bar_${sideTag}_a`,
        [xFrontBar, L.padH * 0.8, L.stakeSpreadZ],
        [xFrontBar, L.stakeTopY, -L.stakeSpreadZ * 0.62],
        0.022 * S, matStake, { embed: 0.016 * S, radialSeg: 8, parent: animGroup }
      );
      makeStrutBetween(
        `stake_bar_${sideTag}_b`,
        [xBackBar, L.padH * 0.8, -L.stakeSpreadZ],
        [xBackBar, L.stakeTopY, L.stakeSpreadZ * 0.62],
        0.022 * S, matStake, { embed: 0.016 * S, radialSeg: 8, parent: animGroup }
      );

      const hub = markNamedPart(makeMesh(`stake_hub_${sideTag}`, hubGeo, matStake));
      hub.position.set(xBase, L.coilCenterY + 0.04 * S, 0);
      animGroup.add(hub);

      const bolt = makeMesh(`stake_bolt_${sideTag}`, boltGeo, matBolt);
      bolt.position.set(xBase + sx * 0.048 * S, L.coilCenterY + 0.04 * S, 0);
      animGroup.add(bolt);

      makeStrutBetween(
        `stake_tie_top_${sideTag}`,
        [xBase, L.coilCenterY + L.rCoil, 0],
        [sx * L.halfW, L.coilCenterY + L.rCoil, 0],
        0.014 * S, matBolt, { embed: 0.018 * S, radialSeg: 6, parent: animGroup }
      );
      makeStrutBetween(
        `stake_tie_low_${sideTag}`,
        [xBase, L.coilCenterY - L.rCoil * 0.55, 0],
        [sx * L.halfW, L.coilCenterY - L.rCoil * 0.55, 0],
        0.014 * S, matBolt, { embed: 0.018 * S, radialSeg: 6, parent: animGroup }
      );
    }
    footPlateGeo.dispose();
    hubGeo.dispose();
    boltGeo.dispose();

    const signX = L.halfW * 0.28;
    const signY = L.coilCenterY + 0.05 * S;
    const signZ = L.rCoil + 0.036 * S;
    const signGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.signW, L.signH, L.signD, 0.006 * S, 1, 2.55));
    const signPlate = markNamedPart(makeMesh('hazard_sign_plate', signGeo, matStake));
    signPlate.position.set(signX, signY, signZ);
    animGroup.add(signPlate);
    signGeo.dispose();

    for (const dx of [-L.signW * 0.34, L.signW * 0.34]) {
      makeStrutBetween(
        `sign_hanger_${dx > 0 ? 'l' : 'r'}`,
        [signX + dx, signY + L.signH * 0.45, signZ],
        [signX + dx, L.coilCenterY + L.rCoil * 0.72, L.rCoil * 0.68],
        0.009 * S, matBolt, { embed: 0.015 * S, radialSeg: 6, parent: animGroup }
      );
    }

    const matFrontSign = makeCanvasDecal('mat_hazard_sign_front', (ctx2d, w, h) => {
      ctx2d.fillStyle = pal.signBg;
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.fillStyle = '#1B1F24';
      const stripeW = 28;
      for (let sx = -h; sx < w + h; sx += stripeW * 2) {
        ctx2d.beginPath();
        ctx2d.moveTo(sx, 0);
        ctx2d.lineTo(sx + stripeW, 0);
        ctx2d.lineTo(sx + stripeW - 22, 26);
        ctx2d.lineTo(sx - 22, 26);
        ctx2d.closePath();
        ctx2d.fill();
        ctx2d.beginPath();
        ctx2d.moveTo(sx, h - 26);
        ctx2d.lineTo(sx + stripeW, h - 26);
        ctx2d.lineTo(sx + stripeW - 22, h);
        ctx2d.lineTo(sx - 22, h);
        ctx2d.closePath();
        ctx2d.fill();
      }
      ctx2d.fillStyle = '#1B1F24';
      ctx2d.fillRect(24, 34, w - 48, 52);
      ctx2d.fillStyle = '#FFF6E5';
      ctx2d.font = 'bold 34px sans-serif';
      ctx2d.textAlign = 'center';
      ctx2d.textBaseline = 'middle';
      ctx2d.fillText('DANGER', w * 0.5, 61, w - 72);

      ctx2d.fillStyle = '#1B1F24';
      ctx2d.font = 'bold 28px sans-serif';
      ctx2d.fillText('RAZOR WIRE', w * 0.5, 118, w - 56);
      ctx2d.font = 'bold 18px sans-serif';
      ctx2d.fillText('KEEP CLEAR', w * 0.5, 148, w - 56);
    }, { width: 256, height: 192, roughness: 0.42, metalness: 0.08 });

    mountSurfaceDecal('hazard_sign_front_decal', signPlate, matFrontSign, [L.signW * 0.90, L.signH * 0.88], {
      face: '+z',
      surfaceOffset: 0.0045 * S,
      parent: animGroup
    });

    const matBackSign = makeCanvasDecal('mat_hazard_sign_back', (ctx2d, w, h) => {
      ctx2d.fillStyle = '#363D47';
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.strokeStyle = '#9AA6B4';
      ctx2d.lineWidth = 6;
      ctx2d.strokeRect(10, 10, w - 20, h - 20);
      ctx2d.fillStyle = '#DDE5EE';
      ctx2d.font = 'bold 24px monospace';
      ctx2d.textAlign = 'center';
      ctx2d.textBaseline = 'middle';
      ctx2d.fillText('UNIT SEC-04', w * 0.5, 68, w - 48);
      ctx2d.font = 'bold 18px monospace';
      ctx2d.fillText('HIGH TENSION', w * 0.5, 118, w - 48);
    }, { width: 256, height: 192, roughness: 0.56, metalness: 0.15 });

    mountSurfaceDecal('hazard_sign_back_decal', signPlate, matBackSign, [L.signW * 0.88, L.signH * 0.86], {
      face: '-z',
      surfaceOffset: 0.0045 * S,
      parent: animGroup
    });

    const beaconX = -L.stakeOffsetX - 0.016 * S;
    const beaconY = L.stakeTopY;
    const beaconZ = -L.stakeSpreadZ * 0.62;
    const beaconBaseGeo = makeLatheProfile([
      [0, 0], [0.048 * S, 0], [0.048 * S, 0.024 * S], [0.040 * S, 0.036 * S], [0, 0.036 * S]
    ], lodSeg(14, 10));
    const beaconBase = markNamedPart(makeMesh('beacon_base', beaconBaseGeo, matRubber));
    beaconBase.position.set(beaconX, beaconY - 0.008 * S, beaconZ);
    animGroup.add(beaconBase);
    beaconBaseGeo.dispose();

    const beaconCoreGeo = makeLatheProfile([
      [0, 0], [0.022 * S, 0], [0.022 * S, 0.042 * S], [0.014 * S, 0.056 * S], [0, 0.060 * S]
    ], lodSeg(12, 8));
    const beaconCore = markNamedPart(makeMesh('beacon_core', beaconCoreGeo, matBeacon, false));
    beaconCore.position.set(beaconX, beaconY + 0.024 * S, beaconZ);
    animGroup.add(beaconCore);
    beaconCoreGeo.dispose();

    const beaconGlassGeo = makeLatheProfile([
      [0, 0], [0.038 * S, 0], [0.038 * S, 0.048 * S], [0.030 * S, 0.072 * S], [0.014 * S, 0.084 * S], [0, 0.088 * S]
    ], lodSeg(14, 10));
    const beaconGlass = makeMesh('beacon_dome', beaconGlassGeo, matGlass, false);
    beaconGlass.position.set(beaconX, beaconY + 0.022 * S, beaconZ);
    animGroup.add(beaconGlass);
    beaconGlassGeo.dispose();
  } else {
    const tagHousingGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.082 * S, 0.044 * S, 0.032 * S, 0.007 * S, 1, 2.55));
    const tagHousing = markNamedPart(makeMesh('coil_marker_housing', tagHousingGeo, matRubber));
    tagHousing.position.set(-L.halfW * 0.42, L.coilCenterY + L.rCoil, 0);
    animGroup.add(tagHousing);
    tagHousingGeo.dispose();

    const tagLedGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.052 * S, 0.018 * S, 0.038 * S, 0.004 * S, 1, 2.55));
    const tagLed = markNamedPart(makeMesh('beacon_core', tagLedGeo, matBeacon, false));
    tagLed.position.set(-L.halfW * 0.42, L.coilCenterY + L.rCoil, 0);
    animGroup.add(tagLed);
    tagLedGeo.dispose();
  }

  const endSocketX = hasStakesAndSign ? L.stakeOffsetX + 0.06 * S : L.halfW + 0.03 * S;
  addSocket('snap_left', animGroup, [-endSocketX, L.coilCenterY, 0], [0, -Math.PI / 2, 0], {
    accepts: ['prop_small', 'vfx_status']
  });
  addSocket('snap_right', animGroup, [endSocketX, L.coilCenterY, 0], [0, Math.PI / 2, 0], {
    accepts: ['prop_small', 'vfx_status']
  });
  addSocket('front_entry', animGroup, [0, L.coilCenterY * 0.5, L.rCoil + 0.08 * S], [0, 0, 0], {
    accepts: ['vfx_status', 'vfx_impact']
  });

  addAutoCollider(animGroup, {
    name: 'col_razor_wire_roll',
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