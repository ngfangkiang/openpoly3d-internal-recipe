// Asset: tactical_trip_mine | Pack: gameplay_trigger | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop (#11) | Rig: hinge_mechanism | Pivot: bottom-center (bottom-only)
// Silhouette: Armored tactical trip mine with 4 stabilizer legs, front laser optic recess, hinged blast cover, arming core & optional tripwire spool rig.

export const meta = {
  id: 'tactical_trip_mine',
  name: 'Tactical Trip Mine',
  pack: 'gameplay_trigger',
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
  affordances: ['placeable_floor', 'kinetic_trap_trigger', 'hinged_safety_cover', 'customizable_colorway'],
  sceneTags: ['tactical', 'mine', 'trap', 'tripwire', 'laser', 'trigger', 'military', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside top arming bay for trigger module or status VFX',
    top_stack: 'Top center of closed blast cover for stacking compact tactical gear',
    vfx_muzzle: 'Front laser optic emitter aperture (+Z) for tripwire beam VFX'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'olive_tactical',
      options: ['olive_tactical', 'urban_stealth', 'hazard_orange']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    bodyWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.46,
      min: 0.38,
      max: 0.58,
      step: 0.02
    },
    hasLaserRig: {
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
      min: 0.7,
      max: 1.4,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Olive Tactical Mine',
      values: { colorway: 'olive_tactical', accentColor: '', bodyWidth: 0.46, hasLaserRig: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Stealth Mine',
      values: { colorway: 'urban_stealth', accentColor: '', bodyWidth: 0.38, hasLaserRig: false, openAmount: 0.0, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Heavy Hazard Mine',
      values: { colorway: 'hazard_orange', accentColor: '', bodyWidth: 0.58, hasLaserRig: true, openAmount: 0.7, nightMode: false, scale: 1.3 }
    },
    night_or_state: {
      label: 'Armed Night Trip Mine',
      values: { colorway: 'urban_stealth', accentColor: '#FF3B30', bodyWidth: 0.48, hasLaserRig: true, openAmount: 0.6, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Wide Stripped Mine',
      values: { colorway: 'hazard_orange', accentColor: '#FF9E2C', bodyWidth: 0.54, hasLaserRig: false, openAmount: 0.35, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'remote_detonator_box',
    'proximity_sensor_beacon',
    'deployable_laser_pylon',
    'tactical_ammo_case'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeLatheProfile,
    makeTaperedTube, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['olive_tactical', 'urban_stealth', 'hazard_orange'], 'olive_tactical');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const bodyWidth = clamp(options.bodyWidth, 0.38, 0.58, 0.46);
  const hasLaserRig = options.hasLaserRig !== undefined ? Boolean(options.hasLaserRig) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.7, 1.4, 1.0);

  setAppliedOptions({
    colorway, accentColor, bodyWidth, hasLaserRig, openAmount, nightMode, scale: scaleVal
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
    olive_tactical: { body: '#4A5D3F', rubber: '#272B30', steel: '#525B66', brass: '#D4A24C', led: '#FF3B30' },
    urban_stealth:  { body: '#3B424D', rubber: '#1F2329', steel: '#7A8594', brass: '#C49A45', led: '#00E5FF' },
    hazard_orange:  { body: '#D96B27', rubber: '#2A2D33', steel: '#4A525C', brass: '#E2B44B', led: '#FF9E2C' }
  };
  const pal = PALETTES[colorway] || PALETTES.olive_tactical;
  const ledHex = resolveHex(accentColor, pal.led);

  const S = scaleVal;
  const footH = 0.026 * S;
  const baseW = bodyWidth * 0.86 * S;
  const baseH = 0.068 * S;
  const baseD = 0.28 * S;
  const collarH = 0.042 * S;
  const bodyW = bodyWidth * S;
  const bodyH = 0.21 * S;
  const bodyD = 0.24 * S;
  const topBayH = 0.056 * S;
  const lidW = bodyW * 0.76;
  const lidH = 0.042 * S;
  const lidD = bodyD * 0.78;
  const baseY = footH + 0.028 * S;
  const collarY = baseY + baseH * 0.5;
  const bodyY = collarY + collarH + bodyH * 0.5 - 0.012 * S;
  const topBayY = bodyY + bodyH * 0.5 + topBayH * 0.5 - 0.010 * S;
  const topBayFloorY = topBayY - topBayH * 0.16;
  const lidHingeY = topBayY + topBayH * 0.5 - 0.004 * S;
  const lidHingeZ = -lidD * 0.5;
  const legSpreadX = bodyW * 0.56;
  const legSpreadZ = baseD * 0.62;
  const rCollar = Math.min(baseW, baseD) * 0.34;
  const rLens = 0.044 * S;
  const rCore = 0.028 * S;
  const rSpool = 0.048 * S;
  const rRivet = 0.009 * S;

  const L = strictLayout({
    S, footH, baseW, baseH, baseD, collarH, bodyW, bodyH, bodyD,
    topBayH, lidW, lidH, lidD, baseY, collarY, bodyY, topBayY, topBayFloorY,
    lidHingeY, lidHingeZ, legSpreadX, legSpreadZ,
    rCollar, rLens, rCore, rSpool, rRivet
  });

  const smooth = clamp(roleProfile.smoothness, 2.2, 2.6, 2.45);
  const matBody = makeMat('mat_mine_body', 'primary_surface', {
    color: pal.body, roughness: 0.62, metalness: 0.08,
    microTexture: true, microKind: 'panel_lines', weathering: roleProfile.weatheringPreset
  });
  const matRubber = makeMat('mat_mine_rubber', 'secondary_trim', {
    color: pal.rubber, roughness: 0.88, metalness: 0.02,
    microTexture: true, microKind: 'rubber'
  });
  const matSteel = makeMat('mat_mine_steel', 'metal_hardware', {
    color: pal.steel, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88,
    weathering: roleProfile.weatheringPreset
  });
  const matBrass = makeMat('mat_mine_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
  });
  const matGlass = makeMat('mat_mine_glass', 'glass_clear', {
    color: '#A8E4FF', roughness: 0.10, metalness: 0.14,
    transparent: true, opacity: 0.58, depthWrite: false
  });
  const matLed = makeMat('mat_mine_emissive', 'emissive_core', {
    color: ledHex, roughness: 0.14, metalness: 0.12,
    emissive: ledHex, emissiveIntensity: nightMode ? 1.55 : 0.24,
    dayEmissive: ledHex, dayEmissiveIntensity: 0.24,
    nightEmissive: ledHex, nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.olive_tactical;
    const eHex = rHex(applied.accentColor, p.led);
    if (matByName.mat_mine_body) matByName.mat_mine_body.color.set(p.body);
    if (matByName.mat_mine_rubber) matByName.mat_mine_rubber.color.set(p.rubber);
    if (matByName.mat_mine_steel) matByName.mat_mine_steel.color.set(p.steel);
    if (matByName.mat_mine_brass) matByName.mat_mine_brass.color.set(p.brass);
    if (matByName.mat_mine_emissive) {
      matByName.mat_mine_emissive.color.set(eHex);
      setDayEmissive(matByName.mat_mine_emissive, eHex, 0.24);
      setNightEmissive(matByName.mat_mine_emissive, eHex, 1.55);
    }
  });

  // 1. Anchor Base Plinth & 4 Stabilizer Tripod Legs (grounded at y = 0)
  const baseGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.baseW, L.baseH, L.baseD, 0.014 * S, 2, smooth, 0.92));
  const anchorBase = markNamedPart(makeMesh('mine_anchor_base', baseGeo, matSteel));
  anchorBase.position.set(0, L.baseY, 0);
  animGroup.add(anchorBase);
  baseGeo.dispose();

  const footPadGeo = makeRoundedBox(0.072 * S, L.footH, 0.072 * S, 0.010 * S, 2, smooth, 0.88);
  const knuckleGeo = new THREE.SphereGeometry(0.020 * S, 10, 8);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
      const fx = sx * L.legSpreadX;
      const fz = sz * L.legSpreadZ;
      const foot = makeMesh(`mine_foot_${tag}`, footPadGeo, matRubber);
      foot.position.set(fx, L.footH * 0.5, fz);
      animGroup.add(foot);

      const hipX = sx * (L.baseW * 0.44);
      const hipZ = sz * (L.baseD * 0.40);
      const knuckle = makeMesh(`mine_leg_knuckle_${tag}`, knuckleGeo, matBrass);
      knuckle.position.set(hipX, L.baseY, hipZ);
      animGroup.add(knuckle);

      makeStrutBetween(`mine_leg_strut_${tag}`, [hipX, L.baseY, hipZ], [fx, L.footH * 0.72, fz], [0.015 * S, 0.012 * S], matSteel, {
        embed: 0.012 * S, radialSeg: 8, parent: animGroup
      });
    }
  }
  footPadGeo.dispose();
  knuckleGeo.dispose();

  // 2. Watertight Lathe Elevation Collar
  const collarGeo = makeLatheProfile([
    [0, 0],
    [L.rCollar * 1.06, 0],
    [L.rCollar * 1.02, L.collarH * 0.35],
    [L.rCollar * 0.86, L.collarH * 0.72],
    [L.rCollar * 0.94, L.collarH],
    [0, L.collarH]
  ], 16, null, 28);
  const collarMesh = markNamedPart(makeMesh('mine_elevation_collar', collarGeo, matRubber));
  collarMesh.position.set(0, L.collarY - 0.008 * S, 0);
  animGroup.add(collarMesh);
  collarGeo.dispose();

  // 3. Main Armored Mine Housing (front +Z recessed sensor/blast face)
  const bodyGeo = makeRecessedPanel(L.bodyW, L.bodyH, L.bodyD, 0.042 * S, 0.036 * S, 0.016 * S, { upAxis: '+z' });
  const bodyMesh = markNamedPart(makeMesh('mine_body', bodyGeo, matBody));
  bodyMesh.position.set(0, L.bodyY, 0);
  animGroup.add(bodyMesh);
  bodyGeo.dispose();

  // Side rubber bumper guards & steel corner armor brackets
  const bumperGeo = makeRoundedBox(0.034 * S, L.bodyH * 0.86, L.bodyD * 0.90, 0.012 * S, 2, smooth);
  const bracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.038 * S, 0.044 * S, 0.038 * S, 0.008 * S, 1, 2.8));
  const rivetGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);
  for (const sx of [-1, 1]) {
    const sTag = sx > 0 ? 'l' : 'r';
    const bumper = makeMesh(`mine_bumper_${sTag}`, bumperGeo, matRubber);
    bumper.position.set(sx * (L.bodyW * 0.5 + 0.008 * S), L.bodyY, 0);
    animGroup.add(bumper);

    for (const sy of [-1, 1]) {
      const br = makeMesh(`mine_bracket_${sTag}_${sy > 0 ? 't' : 'b'}`, bracketGeo, matSteel);
      br.position.set(sx * (L.bodyW * 0.5 - 0.008 * S), L.bodyY + sy * (L.bodyH * 0.42), L.bodyD * 0.5 - 0.012 * S);
      animGroup.add(br);

      const rv = makeMesh(`mine_rivet_${sTag}_${sy > 0 ? 't' : 'b'}`, rivetGeo, matBrass);
      rv.position.set(sx * (L.bodyW * 0.5 - 0.008 * S), L.bodyY + sy * (L.bodyH * 0.42), L.bodyD * 0.5 + 0.008 * S);
      animGroup.add(rv);
    }
  }
  bumperGeo.dispose();
  bracketGeo.dispose();

  // 4. Front (+Z) Laser Optic Emitter & Fragmentation Plates inside recess
  const fragPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bodyW * 0.24, L.bodyH * 0.46, 0.022 * S, 0.006 * S, 1, 2.6));
  const podGeo = makeLatheProfile([
    [0, 0], [0.020 * S, 0], [0.020 * S, 0.018 * S], [0.015 * S, 0.026 * S], [0, 0.026 * S]
  ], 12, null, 28);
  for (const sx of [-1, 1]) {
    const sTag = sx > 0 ? 'l' : 'r';
    const fp = makeMesh(`mine_frag_plate_${sTag}`, fragPlateGeo, matSteel);
    fp.position.set(sx * (L.bodyW * 0.27), L.bodyY, L.bodyD * 0.5 - 0.026 * S);
    animGroup.add(fp);

    const pod = makeMesh(`mine_sensor_pod_${sTag}`, podGeo, matBrass);
    pod.rotation.x = Math.PI * 0.5;
    pod.position.set(sx * (L.bodyW * 0.27), L.bodyY, L.bodyD * 0.5 - 0.020 * S);
    animGroup.add(pod);
  }
  fragPlateGeo.dispose();
  podGeo.dispose();

  const bezelGeo = makeLatheProfile([
    [0, 0],
    [L.rLens * 1.15, 0],
    [L.rLens * 1.10, 0.022 * S],
    [L.rLens * 0.88, 0.036 * S],
    [L.rLens * 0.65, 0.036 * S],
    [0, 0.022 * S]
  ], 16, null, 26);
  const laserBezel = markNamedPart(makeMesh('mine_laser_bezel', bezelGeo, matSteel));
  laserBezel.rotation.x = Math.PI * 0.5;
  laserBezel.position.set(0, L.bodyY, L.bodyD * 0.5 - 0.034 * S);
  animGroup.add(laserBezel);
  bezelGeo.dispose();

  const diodeGeo = new THREE.SphereGeometry(L.rLens * 0.42, 12, 10);
  const laserDiode = markNamedPart(makeMesh('mine_laser_diode', diodeGeo, matLed, false));
  laserDiode.position.set(0, L.bodyY, L.bodyD * 0.5 - 0.008 * S);
  animGroup.add(laserDiode);
  diodeGeo.dispose();

  const lensGeo = new THREE.SphereGeometry(L.rLens * 0.72, 14, 10);
  lensGeo.scale(1, 1, 0.42);
  const laserLens = markNamedPart(makeMesh('mine_laser_lens', lensGeo, matGlass, false));
  laserLens.position.set(0, L.bodyY, L.bodyD * 0.5 + 0.002 * S);
  animGroup.add(laserLens);
  lensGeo.dispose();

  // 5. Rear (-Z) Back-3/4 Polish: Battery Pack, Heatsink Fins, Carry Handle & Arming Cable
  const batGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bodyW * 0.48, L.bodyH * 0.62, 0.056 * S, 0.012 * S, 2, smooth));
  const batteryPack = markNamedPart(makeMesh('mine_battery_pack', batGeo, matRubber));
  batteryPack.position.set(-L.bodyW * 0.14, L.bodyY - 0.010 * S, -L.bodyD * 0.5 - 0.018 * S);
  animGroup.add(batteryPack);
  batGeo.dispose();

  const finGeo = makeRoundedBox(L.bodyW * 0.24, 0.014 * S, 0.036 * S, 0.004 * S, 1, 2.6);
  for (let i = 0; i < 4; i++) {
    const fin = makeMesh(`mine_heatsink_fin_${i + 1}`, finGeo, matSteel);
    fin.position.set(L.bodyW * 0.24, L.bodyY - 0.045 * S + i * 0.030 * S, -L.bodyD * 0.5 - 0.012 * S);
    animGroup.add(fin);
  }
  finGeo.dispose();

  const cableGeo = makeTaperedTube([
    [-L.bodyW * 0.14, L.bodyY + 0.048 * S, -L.bodyD * 0.5 - 0.022 * S],
    [-L.bodyW * 0.02, L.bodyY + 0.068 * S, -L.bodyD * 0.5 - 0.048 * S],
    [L.bodyW * 0.12, L.bodyY + 0.042 * S, -L.bodyD * 0.5 - 0.026 * S],
    [L.bodyW * 0.18, L.bodyY + 0.012 * S, -L.bodyD * 0.5 - 0.004 * S]
  ], 0.009 * S, 14, 8);
  const rearCable = makeMesh('mine_rear_cable', cableGeo, matBrass);
  animGroup.add(rearCable);
  cableGeo.dispose();

  const handleBarGeo = makeTaperedTube([
    [-L.bodyW * 0.22, L.bodyY - L.bodyH * 0.36, -L.bodyD * 0.5 + 0.005 * S],
    [-L.bodyW * 0.22, L.bodyY - L.bodyH * 0.36, -L.bodyD * 0.5 - 0.062 * S],
    [L.bodyW * 0.22, L.bodyY - L.bodyH * 0.36, -L.bodyD * 0.5 - 0.062 * S],
    [L.bodyW * 0.22, L.bodyY - L.bodyH * 0.36, -L.bodyD * 0.5 + 0.005 * S]
  ], 0.011 * S, 16, 8);
  const rearHandle = markNamedPart(makeMesh('mine_rear_handle', handleBarGeo, matSteel));
  animGroup.add(rearHandle);
  handleBarGeo.dispose();

  // 6. Top Recessed Arming Bay (+Y), Energy Core Pivot & Arming Lever Pivot
  const topBayGeo = makeRecessedPanel(L.lidW, L.topBayH, L.lidD, 0.032 * S, L.topBayH * 0.70, 0.010 * S, { upAxis: '+y' });
  const topBay = markNamedPart(makeMesh('mine_top_bay', topBayGeo, matSteel));
  topBay.position.set(0, L.topBayY, 0);
  animGroup.add(topBay);
  topBayGeo.dispose();

  const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.topBayFloorY + 0.016 * S, 0], {
    role: 'energy_core',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-360, 360] },
    idleMotion: { spinRpm: 14, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
  }));
  const coreGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rCore, 0)));
  const coreMesh = markNamedPart(makeMesh('mine_arming_core', coreGeo, matLed, false));
  corePivot.add(coreMesh);
  coreGeo.dispose();

  const coreCage = makeMesh('mine_core_cage', new THREE.TorusGeometry(L.rCore * 1.38, 0.007 * S, 8, 16), matBrass);
  coreCage.rotation.x = Math.PI * 0.5;
  coreCage.position.set(0, L.topBayFloorY + 0.012 * S, 0);
  animGroup.add(coreCage);

  const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [-L.lidW * 0.28, L.topBayFloorY, 0], {
    role: 'arming_lever',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-40, 40] },
    defaultOpenRatio: openAmount
  }));
  const leverOffset = makeOffsetGroup(leverPivot, 'lever_pose_offset', { rot: [(-0.35 + openAmount * 0.70), 0, 0] });
  const leverStemGeo = makeRoundedBox(0.014 * S, 0.044 * S, 0.014 * S, 0.004 * S, 1, 2.4);
  const leverStem = makeMesh('mine_lever_stem', leverStemGeo, matSteel);
  leverStem.position.set(0, 0.018 * S, 0);
  leverOffset.add(leverStem);
  leverStemGeo.dispose();
  const leverKnobGeo = makeRoundedBox(0.036 * S, 0.018 * S, 0.022 * S, 0.006 * S, 2, smooth);
  const leverKnob = markNamedPart(makeMesh('mine_lever_knob', leverKnobGeo, matBrass));
  leverKnob.position.set(0, 0.042 * S, 0);
  leverOffset.add(leverKnob);
  leverKnobGeo.dispose();

  // 7. Hinged Blast Cover (lid_pivot at upper-rear rim Z <= baseCenter.z, zero sweep obstruction)
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.lidHingeY, L.lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-105, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.52, 0, 0] });

  const lidGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.lidW + 0.016 * S, L.lidH, L.lidD + 0.016 * S, 0.012 * S, 2, smooth, 0.94));
  const lidMesh = markNamedPart(makeMesh('mine_blast_lid', lidGeo, matBody));
  lidMesh.position.set(0, L.lidH * 0.5, L.lidD * 0.5);
  lidOffset.add(lidMesh);
  lidGeo.dispose();

  const hingePinGeo = makeRoundedBox(0.034 * S, 0.022 * S, 0.024 * S, 0.006 * S, 1, 2.6);
  for (const sx of [-1, 1]) {
    const hPin = makeMesh(`mine_lid_hinge_${sx > 0 ? 'l' : 'r'}`, hingePinGeo, matBrass);
    hPin.position.set(sx * (L.lidW * 0.32), 0.006 * S, 0);
    lidOffset.add(hPin);
  }
  hingePinGeo.dispose();

  const latchGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.032 * S, 0.024 * S], [0.032 * S, 0.024 * S], [0.024 * S, -0.028 * S], [-0.024 * S, -0.028 * S]],
    0.016 * S, 0.004 * S, { axis: 'z', cornerRadius: 0.005 * S, bevelSegments: 1 }
  ));
  const lidLatch = markNamedPart(makeMesh('mine_lid_latch', latchGeo, matBrass));
  lidLatch.position.set(0, 0.008 * S, L.lidD + 0.012 * S);
  lidOffset.add(lidLatch);
  latchGeo.dispose();

  // 8. Optional Structural Knob: Side Tripwire Spool Reel & Telemetry Antenna (outside lid sweep envelope)
  if (hasLaserRig) {
    const spoolX = -(L.bodyW * 0.5 + 0.052 * S);
    const spoolBracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, 0.092 * S, 0.064 * S, 0.008 * S, 1, 2.6));
    const spoolBracket = markNamedPart(makeMesh('mine_spool_bracket', spoolBracketGeo, matSteel));
    spoolBracket.position.set(-(L.bodyW * 0.5 + 0.022 * S), L.bodyY, 0);
    animGroup.add(spoolBracket);
    spoolBracketGeo.dispose();

    const spoolGeo = makeLatheProfile([
      [0, -0.032 * S],
      [L.rSpool, -0.032 * S],
      [L.rSpool, -0.022 * S],
      [L.rSpool * 0.62, -0.020 * S],
      [L.rSpool * 0.62, 0.020 * S],
      [L.rSpool, 0.022 * S],
      [L.rSpool, 0.032 * S],
      [0, 0.032 * S]
    ], 16, null, 28);
    const spoolDrum = markNamedPart(makeMesh('mine_tripwire_spool', spoolGeo, matBrass));
    spoolDrum.rotation.z = Math.PI * 0.5;
    spoolDrum.position.set(spoolX, L.bodyY, 0);
    animGroup.add(spoolDrum);
    spoolGeo.dispose();

    const antX = L.bodyW * 0.5 + 0.036 * S;
    const antMountGeo = makeRoundedBox(0.044 * S, 0.068 * S, 0.056 * S, 0.008 * S, 1, 2.6);
    const antMount = markNamedPart(makeMesh('mine_antenna_mount', antMountGeo, matSteel));
    antMount.position.set(antX, L.bodyY + 0.012 * S, -0.024 * S);
    animGroup.add(antMount);
    antMountGeo.dispose();

    makeStrutBetween(
      'mine_antenna_mast',
      [antX, L.bodyY + 0.040 * S, -0.024 * S],
      [antX + 0.012 * S, L.lidHingeY + 0.16 * S, -0.032 * S],
      [0.010 * S, 0.005 * S],
      matRubber,
      { embed: 0.012 * S, radialSeg: 8, parent: animGroup }
    );
    const antTip = makeMesh('mine_antenna_beacon', new THREE.SphereGeometry(0.014 * S, 10, 8), matLed, false);
    antTip.position.set(antX + 0.012 * S, L.lidHingeY + 0.164 * S, -0.032 * S);
    animGroup.add(antTip);
  }
  rivetGeo.dispose();

  // 9. Crisp Tactical Decals (Top Blast Cover Stencil & Front Base Hazard Strip)
  const matTopStencil = makeCanvasDecal('mat_mine_top_stencil', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#1E2329';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#E5B24C';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#E5B24C';
    ctx2d.fillRect(16, 16, w - 32, 18);
    ctx2d.fillStyle = '#1E2329';
    ctx2d.font = 'bold 14px monospace';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('CAUTION // TRIP MINE', w * 0.5, 25, w - 40);
    ctx2d.fillStyle = '#F2F5F8';
    ctx2d.font = 'bold 26px monospace';
    ctx2d.fillText('FRONT +Z', w * 0.5, h * 0.64, w - 36);
  }, { width: 256, height: 128, roughness: 0.42, metalness: 0.12 });

  mountSurfaceDecal('mine_top_stencil_decal', lidMesh, matTopStencil, [L.lidW * 0.72, L.lidD * 0.56], {
    face: '+y',
    surfaceOffset: 0.0045 * S,
    parent: lidOffset
  });

  const matHazardStrip = makeCanvasDecal('mat_mine_hazard_strip', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#F2B83B';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = '#1D2126';
    for (let x = -h; x < w + h; x += 36) {
      ctx2d.beginPath();
      ctx2d.moveTo(x, 0);
      ctx2d.lineTo(x + 18, 0);
      ctx2d.lineTo(x + 18 - h, h);
      ctx2d.lineTo(x - h, h);
      ctx2d.closePath();
      ctx2d.fill();
    }
  }, { width: 256, height: 64, roughness: 0.50, metalness: 0.06 });

  mountSurfaceDecal('mine_front_hazard_decal', anchorBase, matHazardStrip, [L.baseW * 0.62, L.baseH * 0.56], {
    face: '+z',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // 10. Standard Sockets & Analytical Colliders
  addSocket('interior_socket', animGroup, [0, L.topBayFloorY + 0.018 * S, 0], [0, 0, 0], {
    accepts: ['pickup', 'vfx_status']
  });
  addSocket('top_stack', lidOffset, [0, L.lidH, L.lidD * 0.5], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('vfx_muzzle', animGroup, [0, L.bodyY, L.bodyD * 0.5 + 0.016 * S], [0, 0, 0], {
    accepts: ['vfx_muzzle', 'vfx_trail', 'vfx_status']
  });

  addAutoCollider(animGroup, {
    name: 'col_mine_body',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(lidOffset, {
    name: 'col_mine_lid',
    type: 'box',
    parentNode: lidOffset,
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