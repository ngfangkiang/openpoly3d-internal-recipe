// Asset: combine_energy_barrier | Pack: gameplay_trigger | OpenPoly3D V1.0 Recipe
// Combine-style armored security energy barrier with twin emitter pylons, articulated blast shutters,
// recessed power-cell maintenance hatch, side security terminal, animated plasma field, and optional overhead arch.

export const meta = {
  id: 'combine_energy_barrier',
  name: 'Combine Energy Barrier',
  pack: 'gameplay_trigger',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 1.5,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'security_barrier', 'toggleable_field', 'power_cell_hatch', 'customizable_colorway'],
  sceneTags: ['scifi', 'combine', 'barrier', 'forcefield', 'checkpoint', 'security', 'trigger', 'industrial'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 36, elevationDeg: 20, fillRatio: 0.74 },
  socketDescriptions: {
    interior_socket: 'Inside rear power-cell bay for removable energy cores or trigger relays',
    top_stack: 'Top mounting pad on primary pylon or overhead arch for beacons or cameras',
    slot_1: 'Ground threshold emitter anchor at barrier center for floor VFX or sensor pads'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'citadel_slate',
      options: ['citadel_slate', 'overwatch_cobalt', 'hazard_amber']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    barrierSpan: {
      type: 'number',
      group: 'proportion',
      default: 2.2,
      min: 1.5,
      max: 3.0,
      step: 0.1
    },
    hasOverheadArch: {
      type: 'boolean',
      group: 'structure',
      default: false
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
      label: 'Citadel Checkpoint Barrier',
      values: { colorway: 'citadel_slate', accentColor: '', barrierSpan: 2.2, hasOverheadArch: false, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Corridor Blocker',
      values: { colorway: 'overwatch_cobalt', accentColor: '', barrierSpan: 1.5, hasOverheadArch: false, openAmount: 0.0, nightMode: false, scale: 0.8 }
    },
    grand_max: {
      label: 'Heavy Gantry Gate',
      values: { colorway: 'citadel_slate', accentColor: '', barrierSpan: 2.9, hasOverheadArch: true, openAmount: 0.0, nightMode: false, scale: 1.2 }
    },
    night_or_state: {
      label: 'Night Lockdown Arch',
      values: { colorway: 'overwatch_cobalt', accentColor: '#00E5FF', barrierSpan: 2.2, hasOverheadArch: true, openAmount: 0.0, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Maintenance Disengaged',
      values: { colorway: 'hazard_amber', accentColor: '#FF9E2C', barrierSpan: 2.5, hasOverheadArch: false, openAmount: 0.8, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'combine_security_console',
    'plasma_power_cell',
    'armored_checkpoint_bollard',
    'overhead_scanner_turret'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeLatheProfile, makeTaperedTube,
    makeFaceted, bakeConvexEdgeHighlight,
    makeVfxAlphaGradient, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, registerMaterialEffect, markNamedPart,
    addSocket, addCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['citadel_slate', 'overwatch_cobalt', 'hazard_amber'], 'citadel_slate');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const barrierSpan = clamp(options.barrierSpan, 1.5, 3.0, 2.2);
  const hasOverheadArch = Boolean(options.hasOverheadArch);
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, barrierSpan, hasOverheadArch, openAmount, nightMode, scale: scaleVal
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
    citadel_slate:    { armor: '#3B4654', trim: '#252C35', metal: '#7E8B99', copper: '#C78A47', plinth: '#545B64', glow: '#00D8FF' },
    overwatch_cobalt: { armor: '#2C3D58', trim: '#1D2636', metal: '#8C9BB0', copper: '#D4A24C', plinth: '#4B525C', glow: '#38B6FF' },
    hazard_amber:     { armor: '#474B52', trim: '#2A2D32', metal: '#8F969E', copper: '#D99B38', plinth: '#5A5854', glow: '#FF9E2C' }
  };
  const pal = PALETTES[colorway] || PALETTES.citadel_slate;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const span = barrierSpan * S;
  const halfSpan = span * 0.5;
  const plinthW = 0.56 * S;
  const plinthH = 0.14 * S;
  const plinthD = 0.74 * S;
  const pylonW = 0.36 * S;
  const pylonH = 1.92 * S;
  const pylonD = 0.44 * S;
  const pylonBaseY = plinthH;
  const pylonTopY = pylonBaseY + pylonH;
  const innerClearW = Math.max(0.60 * S, span - pylonW);
  const fieldH = pylonH * 0.76;
  const fieldCenterY = pylonBaseY + 0.16 * S + fieldH * 0.5;
  const fieldActive = openAmount < 0.65;
  const powerBoxW = 0.34 * S;
  const powerBoxH = 0.48 * S;
  const powerBoxD = 0.26 * S;
  const powerBoxX = halfSpan;
  const powerBoxY = plinthH + powerBoxH * 0.5 + 0.04 * S;
  const powerBoxZ = -(pylonD * 0.5 + powerBoxD * 0.5 - 0.02 * S);
  const hatchHingeY = powerBoxY + powerBoxH * 0.5 - 0.015 * S;
  const hatchHingeZ = powerBoxZ - powerBoxD * 0.5;
  const archH = 0.24 * S;
  const archY = pylonTopY + archH * 0.5 - 0.02 * S;
  const rNozzle = 0.056 * S;
  const rBolt = 0.018 * S;
  const rConduit = 0.024 * S;
  const rBeacon = 0.048 * S;
  const rCore = 0.055 * S;

  const L = strictLayout({
    S, span, halfSpan, plinthW, plinthH, plinthD,
    pylonW, pylonH, pylonD, pylonBaseY, pylonTopY,
    innerClearW, fieldH, fieldCenterY, fieldActive,
    powerBoxW, powerBoxH, powerBoxD, powerBoxX, powerBoxY, powerBoxZ,
    hatchHingeY, hatchHingeZ, archH, archY,
    rNozzle, rBolt, rConduit, rBeacon, rCore
  });

  const smooth = roleProfile.smoothness || 2.45;
  const matPlinth = makeMat('mat_barrier_plinth', 'stone_mineral', {
    color: pal.plinth, roughness: 0.88, metalness: 0.04, weathering: 'subtle'
  });
  const matArmor = makeMat('mat_barrier_armor', 'primary_surface', {
    color: pal.armor, roughness: 0.44, metalness: 0.48, hdrMetalness: 0.78,
    microTexture: true, microKind: 'panel_lines', weathering: 'subtle'
  });
  const matTrim = makeMat('mat_barrier_trim', 'secondary_trim', {
    color: pal.trim, roughness: 0.68, metalness: 0.14,
    microTexture: true, microKind: 'rubber'
  });
  const matMetal = makeMat('mat_barrier_metal', 'metal_hardware', {
    color: pal.metal, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.88
  });
  const matCopper = makeMat('mat_barrier_copper', 'metal_hardware', {
    color: pal.copper, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.90
  });
  const matGlass = makeMat('mat_barrier_glass', 'glass_clear', {
    color: '#A7E6FF', roughness: 0.10, metalness: 0.15,
    transparent: true, opacity: 0.34, depthWrite: false
  });
  const matEmissive = makeMat('mat_barrier_emissive', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.10,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.42,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.42,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  const fieldTex = makeVfxAlphaGradient('voronoi_caustics', {
    size: 256, wrap: 'repeat', steps: 4, seed: 17,
    colorRamp: [glowHex, '#D8F8FF']
  });
  const matField = makeMat('mat_barrier_field', 'emissive_core', {
    color: glowHex, map: fieldTex, roughness: 0.12, metalness: 0.05,
    transparent: true, opacity: 0.42, depthWrite: false, side: THREE.DoubleSide,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.30 : 0.68,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.68,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.30,
    nightUseAccent: true
  });
  registerMaterialEffect(matField, {
    scrollUV: [0.05, 0.24],
    pulseHz: 1.35,
    pulseAmpRange: [0.72, 1.0]
  });

  const matStencil = makeCanvasDecal('mat_barrier_stencil', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.fillStyle = '#1C222B';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = '#D99B38';
    for (let i = -h; i < w + h; i += 28) {
      ctx2d.beginPath();
      ctx2d.moveTo(i, 0);
      ctx2d.lineTo(i + 14, 0);
      ctx2d.lineTo(i + 14 - h * 0.4, h);
      ctx2d.lineTo(i - h * 0.4, h);
      ctx2d.closePath();
      ctx2d.fill();
    }
    ctx2d.fillStyle = '#1C222B';
    ctx2d.fillRect(8, 22, w - 16, h - 44);
    ctx2d.strokeStyle = '#7E8B99';
    ctx2d.lineWidth = 3;
    ctx2d.strokeRect(8, 22, w - 16, h - 44);
    ctx2d.fillStyle = '#E6F4FF';
    ctx2d.font = 'bold 26px monospace';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('SECTOR 17', w * 0.5, h * 0.5 - 10, w - 28);
    ctx2d.fillStyle = '#00D8FF';
    ctx2d.font = 'bold 16px monospace';
    ctx2d.fillText('RESTRICTED ACCESS', w * 0.5, h * 0.5 + 16, w - 28);
  }, { width: 256, height: 128, roughness: 0.42, metalness: 0.15 });

  const matTerminalScreen = makeCanvasDecal('mat_barrier_screen', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#0A1622';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#00D8FF';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#00D8FF';
    ctx2d.font = 'bold 28px monospace';
    ctx2d.textAlign = 'left';
    ctx2d.fillText('COMBINE GATE', 22, 46, w - 44);
    ctx2d.fillStyle = '#FF9E2C';
    ctx2d.font = 'bold 22px monospace';
    ctx2d.fillText('FIELD: LOCKED', 22, 82, w - 44);
    for (let i = 0; i < 6; i++) {
      const barH = 24 + ((i * 19) % 44);
      ctx2d.fillStyle = i < 4 ? '#00D8FF' : '#FF9E2C';
      ctx2d.fillRect(24 + i * 34, h - 22 - barH, 22, barH);
    }
  }, {
    width: 256, height: 192, roughness: 0.18, metalness: 0.05, transparent: false,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.35,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.10, nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.citadel_slate;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_barrier_plinth) matByName.mat_barrier_plinth.color.set(p.plinth);
    if (matByName.mat_barrier_armor) matByName.mat_barrier_armor.color.set(p.armor);
    if (matByName.mat_barrier_trim) matByName.mat_barrier_trim.color.set(p.trim);
    if (matByName.mat_barrier_metal) matByName.mat_barrier_metal.color.set(p.metal);
    if (matByName.mat_barrier_copper) matByName.mat_barrier_copper.color.set(p.copper);
    if (matByName.mat_barrier_emissive) {
      matByName.mat_barrier_emissive.color.set(gHex);
      setDayEmissive(matByName.mat_barrier_emissive, gHex, 0.42);
      setNightEmissive(matByName.mat_barrier_emissive, gHex, 1.45);
    }
    if (matByName.mat_barrier_field) {
      matByName.mat_barrier_field.color.set(gHex);
      setDayEmissive(matByName.mat_barrier_field, gHex, 0.68);
      setNightEmissive(matByName.mat_barrier_field, gHex, 1.30);
    }
    if (matByName.mat_barrier_screen) {
      setDayEmissive(matByName.mat_barrier_screen, gHex, 0.35);
      setNightEmissive(matByName.mat_barrier_screen, gHex, 1.10);
    }
  });

  const plinthGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.022 * S, 2, smooth, 0.90));
  const pylonBodyGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.pylonW, L.pylonH, L.pylonD, 0.024 * S, 2, smooth, 0.84));
  const shoulderFinGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.08 * S, 0], [0.10 * S, 0], [0.14 * S, L.pylonH * 0.56], [0.02 * S, L.pylonH * 0.86], [-0.08 * S, L.pylonH * 0.78]],
    0.055 * S, 0.010 * S, { axis: 'z', cornerRadius: 0.012 * S, bevelSegments: 1 }
  ));
  const ventBayGeo = makeRecessedPanel(L.pylonW * 0.68, 0.34 * S, 0.052 * S, 0.028 * S, 0.028 * S, 0.008 * S, { upAxis: '+z' });
  const capGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.pylonW * 0.94, 0.11 * S, L.pylonD * 0.94, 0.018 * S, 2, smooth, 0.86));
  const boltGeo = new THREE.CylinderGeometry(L.rBolt, L.rBolt * 1.12, 0.028 * S, 6);
  const nozzleGeo = makeLatheProfile([
    [0, 0], [L.rNozzle * 1.18, 0], [L.rNozzle * 1.18, 0.032 * S],
    [L.rNozzle * 0.88, 0.052 * S], [L.rNozzle * 0.96, 0.088 * S],
    [L.rNozzle * 0.72, 0.112 * S], [0, 0.112 * S]
  ], 14);
  const emitterRingGeo = new THREE.TorusGeometry(L.rNozzle * 0.74, 0.011 * S, 8, 16);
  const shutterGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, L.fieldH * 0.96, 0.18 * S, 0.008 * S, 1, 2.8));
  const beaconBaseGeo = makeLatheProfile([
    [0, 0], [L.rBeacon * 1.3, 0], [L.rBeacon * 1.15, 0.042 * S], [0, 0.042 * S]
  ], 12);
  const beaconDomeGeo = new THREE.SphereGeometry(L.rBeacon, 12, 8, 0, Math.PI * 2, 0, Math.PI * 0.58);

  const emitterYs = [
    L.pylonBaseY + 0.34 * S,
    L.pylonBaseY + 0.94 * S,
    L.pylonBaseY + 1.52 * S
  ];

  let leftPylonMesh = null;
  let rightPylonMesh = null;

  for (const side of ['l', 'r']) {
    const sgn = side === 'l' ? 1 : -1;
    const px = sgn * L.halfSpan;

    const plinth = markNamedPart(makeMesh(`pylon_plinth_${side}`, plinthGeo, matPlinth));
    plinth.position.set(px, L.plinthH * 0.5, 0);
    animGroup.add(plinth);

    for (const bx of [-1, 1]) {
      for (const bz of [-1, 1]) {
        const bolt = makeMesh(`plinth_bolt_${side}_${bx > 0 ? 'p' : 'n'}_${bz > 0 ? 'f' : 'b'}`, boltGeo, matMetal);
        bolt.position.set(px + bx * (L.plinthW * 0.38), L.plinthH + 0.008 * S, bz * (L.plinthD * 0.38));
        animGroup.add(bolt);
      }
    }

    const pylon = markNamedPart(makeMesh(`pylon_body_${side}`, pylonBodyGeo, matArmor));
    pylon.position.set(px, L.pylonBaseY + L.pylonH * 0.5, 0);
    animGroup.add(pylon);
    if (side === 'l') leftPylonMesh = pylon;
    else rightPylonMesh = pylon;

    const fin = makeMesh(`pylon_armor_fin_${side}`, shoulderFinGeo, matTrim);
    fin.position.set(px + sgn * (L.pylonW * 0.46), L.pylonBaseY + 0.10 * S, 0);
    if (sgn < 0) fin.rotation.y = Math.PI;
    animGroup.add(fin);

    const frontVent = makeMesh(`pylon_vent_front_${side}`, ventBayGeo, matTrim);
    frontVent.position.set(px, L.pylonBaseY + L.pylonH * 0.34, L.pylonD * 0.47);
    animGroup.add(frontVent);

    const rearVent = makeMesh(`pylon_vent_rear_${side}`, ventBayGeo, matTrim);
    rearVent.rotation.y = Math.PI;
    rearVent.position.set(px, L.pylonBaseY + L.pylonH * 0.68, -L.pylonD * 0.47);
    animGroup.add(rearVent);

    const cap = makeMesh(`pylon_cap_${side}`, capGeo, matTrim);
    cap.position.set(px, L.pylonTopY + 0.042 * S, 0);
    animGroup.add(cap);

    const beaconBase = makeMesh(`pylon_beacon_base_${side}`, beaconBaseGeo, matMetal);
    beaconBase.position.set(px, L.pylonTopY + 0.095 * S, 0);
    animGroup.add(beaconBase);

    const beaconCore = makeMesh(`pylon_beacon_core_${side}`, new THREE.SphereGeometry(L.rBeacon * 0.56, 10, 8), matEmissive, false);
    beaconCore.position.set(px, L.pylonTopY + 0.145 * S, 0);
    animGroup.add(beaconCore);

    const beaconDome = makeMesh(`pylon_beacon_dome_${side}`, beaconDomeGeo, matGlass, false);
    beaconDome.position.set(px, L.pylonTopY + 0.134 * S, 0);
    animGroup.add(beaconDome);

    const braceRear = makeStrutBetween(
      `pylon_rear_brace_${side}`,
      [px, L.plinthH * 0.65, -L.plinthD * 0.42],
      [px, L.pylonBaseY + L.pylonH * 0.44, -L.pylonD * 0.42],
      [0.032 * S, 0.026 * S], matMetal, { embed: 0.025 * S, parent: animGroup }
    );
    void braceRear;

    const cablePts = [
      [px + sgn * 0.10 * S, L.plinthH * 0.72, -L.plinthD * 0.32],
      [px + sgn * 0.16 * S, L.pylonBaseY + 0.42 * S, -L.pylonD * 0.56],
      [px + sgn * 0.14 * S, L.pylonBaseY + 0.96 * S, -L.pylonD * 0.54],
      [px + sgn * 0.08 * S, L.pylonBaseY + 1.38 * S, -L.pylonD * 0.42]
    ];
    const cableGeo = makeTaperedTube(cablePts, L.rConduit, 12, 8, { capEnds: true });
    const cable = makeMesh(`pylon_conduit_${side}`, cableGeo, matTrim);
    animGroup.add(cable);
    cableGeo.dispose();

    const innerFaceX = px - sgn * (L.pylonW * 0.46);
    for (const [idx, ey] of emitterYs.entries()) {
      const nozzle = makeMesh(`emitter_nozzle_${side}_${idx + 1}`, nozzleGeo, matMetal);
      nozzle.rotation.z = sgn > 0 ? Math.PI * 0.5 : -Math.PI * 0.5;
      nozzle.position.set(innerFaceX, ey, 0);
      animGroup.add(nozzle);

      const glowRing = makeMesh(`emitter_ring_${side}_${idx + 1}`, emitterRingGeo, matEmissive, false);
      glowRing.rotation.y = Math.PI * 0.5;
      glowRing.position.set(innerFaceX - sgn * 0.102 * S, ey, 0);
      animGroup.add(glowRing);
    }

    const shutterPivot = markNamedPart(mountPivotAtLocal(
      `door_${side}_pivot`,
      animGroup,
      [innerFaceX - sgn * 0.012 * S, L.fieldCenterY, 0.12 * S],
      {
        role: 'emitter_shutter',
        kind: 'rigid_pivot',
        order: 'XYZ',
        axes: ['y'],
        limitsDeg: { y: side === 'l' ? [-80, 0] : [0, 80] },
        defaultOpenRatio: openAmount
      }
    ));
    const shutterAng = (side === 'l' ? -1 : 1) * openAmount * 1.15;
    const shutterOffset = makeOffsetGroup(shutterPivot, `door_${side}_offset`, { rot: [0, shutterAng, 0] });
    const shutter = makeMesh(`emitter_shutter_${side}`, shutterGeo, matArmor);
    shutter.position.set(0, 0, -0.09 * S);
    shutterOffset.add(shutter);

    const shutterLip = makeMesh(`emitter_shutter_trim_${side}`, makeRoundedBox(0.044 * S, 0.08 * S, 0.16 * S, 0.008 * S, 1, 2.6), matCopper);
    shutterLip.position.set(0, L.fieldH * 0.36, -0.09 * S);
    shutterOffset.add(shutterLip);

    mountSurfaceDecal(`pylon_stencil_front_${side}`, pylon, matStencil, [L.pylonW * 0.72, 0.14 * S], {
      face: '+z', offsetUV: [0, 0.34 * S], surfaceOffset: 0.005 * S, parent: animGroup
    });
    mountSurfaceDecal(`pylon_stencil_rear_${side}`, pylon, matStencil, [L.pylonW * 0.72, 0.14 * S], {
      face: '-z', offsetUV: [0, -0.22 * S], surfaceOffset: 0.005 * S, parent: animGroup
    });
  }

  plinthGeo.dispose(); pylonBodyGeo.dispose(); shoulderFinGeo.dispose();
  ventBayGeo.dispose(); capGeo.dispose(); boltGeo.dispose();
  nozzleGeo.dispose(); emitterRingGeo.dispose(); shutterGeo.dispose();
  beaconBaseGeo.dispose(); beaconDomeGeo.dispose();

  // Rear recessed power-cell maintenance housing on left pylon (+X) with zeroed lid_pivot & spinning core_pivot
  const powerBoxGeo = makeRecessedPanel(L.powerBoxW, L.powerBoxH, L.powerBoxD, 0.036 * S, L.powerBoxD * 0.72, 0.012 * S, { upAxis: '-z' });
  const powerBox = markNamedPart(makeMesh('power_cell_bay', powerBoxGeo, matArmor));
  powerBox.position.set(L.powerBoxX, L.powerBoxY, L.powerBoxZ);
  animGroup.add(powerBox);
  powerBoxGeo.dispose();

  const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [L.powerBoxX, L.powerBoxY, L.powerBoxZ - 0.02 * S], {
    role: 'energy_core',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    idleMotion: { spinRpm: 14, spinAxis: 'y', bobAmpMeters: 0.008 * S, bobHz: 1.1 }
  }));
  const coreCrystalGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rCore, 0)));
  const coreCrystal = makeMesh('power_core_crystal', coreCrystalGeo, matEmissive, false);
  coreCrystal.scale.set(0.85, 1.45, 0.85);
  corePivot.add(coreCrystal);
  coreCrystalGeo.dispose();

  const coreCapGeo = makeLatheProfile([
    [0, 0], [L.rCore * 0.92, 0], [L.rCore * 0.82, 0.036 * S], [0, 0.036 * S]
  ], 10);
  for (const cy of [-1, 1]) {
    const capEnd = makeMesh(`power_core_cap_${cy > 0 ? 'top' : 'bot'}`, coreCapGeo, matCopper);
    capEnd.position.set(0, cy * (L.rCore * 1.42), 0);
    if (cy > 0) capEnd.rotation.z = Math.PI;
    corePivot.add(capEnd);
  }
  coreCapGeo.dispose();

  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [L.powerBoxX, L.hatchHingeY, L.hatchHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-100, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.32, 0, 0] });
  const hatchGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.powerBoxW * 0.94, L.powerBoxH * 0.94, 0.028 * S, 0.008 * S, 1, 2.8));
  const hatchMesh = markNamedPart(makeMesh('power_cell_hatch', hatchGeo, matTrim));
  hatchMesh.position.set(0, -L.powerBoxH * 0.47, -0.014 * S);
  lidOffset.add(hatchMesh);
  hatchGeo.dispose();

  const hatchLatch = makeMesh('power_cell_latch', makeRoundedBox(0.08 * S, 0.032 * S, 0.024 * S, 0.006 * S, 1, 2.6), matCopper);
  hatchLatch.position.set(0, -L.powerBoxH * 0.84, -0.030 * S);
  lidOffset.add(hatchLatch);

  // Hero asymmetric side security control console mounted to outer-right (-X) pylon flank
  const consoleX = -(L.halfSpan + L.pylonW * 0.5 + 0.15 * S);
  const consoleY = L.pylonBaseY + 1.02 * S;
  const consolePodGeo = makeRecessedPanel(0.28 * S, 0.36 * S, 0.24 * S, 0.028 * S, 0.042 * S, 0.012 * S, { upAxis: '+z' });
  const consolePod = markNamedPart(makeMesh('security_console_pod', consolePodGeo, matArmor));
  consolePod.position.set(consoleX, consoleY, 0.06 * S);
  animGroup.add(consolePod);
  consolePodGeo.dispose();

  makeStrutBetween(
    'console_mount_arm_top',
    [-(L.halfSpan + L.pylonW * 0.35), consoleY + 0.09 * S, 0.04 * S],
    [consoleX + 0.08 * S, consoleY + 0.09 * S, 0.04 * S],
    0.028 * S, matMetal, { embed: 0.025 * S, parent: animGroup }
  );
  makeStrutBetween(
    'console_mount_arm_bot',
    [-(L.halfSpan + L.pylonW * 0.35), consoleY - 0.14 * S, 0.04 * S],
    [consoleX + 0.04 * S, consoleY - 0.14 * S, 0.04 * S],
    0.026 * S, matMetal, { embed: 0.025 * S, parent: animGroup }
  );
  makeStrutBetween(
    'console_pedestal_leg',
    [consoleX, L.plinthH * 0.5, 0.04 * S],
    [consoleX, consoleY - 0.16 * S, 0.04 * S],
    [0.042 * S, 0.034 * S], matTrim, { embed: 0.025 * S, parent: animGroup }
  );

  const consoleFoot = makeMesh('console_pedestal_foot', makeRoundedBox(0.22 * S, 0.06 * S, 0.24 * S, 0.012 * S, 1, 2.8), matPlinth);
  consoleFoot.position.set(consoleX, 0.03 * S, 0.04 * S);
  animGroup.add(consoleFoot);

  mountSurfaceDecal('console_screen_decal', consolePod, matTerminalScreen, [0.21 * S, 0.16 * S], {
    face: '+z', insideRecess: true, recessDepth: 0.038 * S, offsetUV: [0, 0.045 * S], surfaceOffset: 0.004 * S, parent: animGroup
  });

  const consoleGlass = makeMesh('console_screen_glass', makeRoundedBox(0.22 * S, 0.17 * S, 0.010 * S, 0.003 * S, 1, 2.4), matGlass, false);
  consoleGlass.position.set(consoleX, consoleY + 0.045 * S, 0.172 * S);
  animGroup.add(consoleGlass);

  const keypadStrip = makeMesh('console_keypad_strip', makeRoundedBox(0.19 * S, 0.062 * S, 0.022 * S, 0.006 * S, 1, 2.6), matTrim);
  keypadStrip.position.set(consoleX, consoleY - 0.105 * S, 0.168 * S);
  animGroup.add(keypadStrip);

  const statusLed = makeMesh('console_status_led', makeRoundedBox(0.052 * S, 0.022 * S, 0.016 * S, 0.004 * S, 1, 2.4), matEmissive, false);
  statusLed.position.set(consoleX + 0.055 * S, consoleY - 0.105 * S, 0.178 * S);
  animGroup.add(statusLed);

  // Threshold floor induction rail bridging both plinths
  const railGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.span - L.plinthW * 0.55, 0.036 * S, 0.18 * S, 0.009 * S, 1, 2.6));
  const floorRail = markNamedPart(makeMesh('threshold_induction_rail', railGeo, matTrim));
  floorRail.position.set(0, 0.018 * S, 0);
  animGroup.add(floorRail);
  railGeo.dispose();

  const floorGlowStrip = makeMesh('threshold_glow_strip', makeRoundedBox(L.innerClearW * 0.92, 0.012 * S, 0.042 * S, 0.003 * S, 1, 2.2), matEmissive, false);
  floorGlowStrip.position.set(0, 0.038 * S, 0);
  animGroup.add(floorGlowStrip);

  // Active energy barrier plasma field + horizontal emitter beams
  if (L.fieldActive) {
    const fieldGeo = makeRoundedBox(L.innerClearW + 0.04 * S, L.fieldH, 0.018 * S, 0.004 * S, 1, 2.0);
    const fieldMesh = markNamedPart(makeMesh('energy_barrier_field', fieldGeo, matField, false));
    fieldMesh.receiveShadow = false;
    fieldMesh.position.set(0, L.fieldCenterY, 0);
    animGroup.add(fieldMesh);
    fieldGeo.dispose();

    for (const [idx, ey] of emitterYs.entries()) {
      const beamPts = [
        [-(L.halfSpan - L.pylonW * 0.52), ey, 0],
        [0, ey, 0],
        [L.halfSpan - L.pylonW * 0.52, ey, 0]
      ];
      const beamGeo = makeTaperedTube(beamPts, 0.014 * S, 8, 8, { capEnds: true });
      const beam = makeMesh(`plasma_containment_beam_${idx + 1}`, beamGeo, matEmissive, false);
      animGroup.add(beam);
      beamGeo.dispose();
    }
  }

  // Optional heavy overhead gantry arch + central scanner pod
  if (hasOverheadArch) {
    const archGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.span + L.pylonW * 0.72, L.archH, L.pylonD * 0.78, 0.022 * S, 2, smooth, 0.92));
    const archBeam = markNamedPart(makeMesh('overhead_gantry_beam', archGeo, matArmor));
    archBeam.position.set(0, L.archY, 0);
    animGroup.add(archBeam);
    archGeo.dispose();

    const archTrimGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.span * 0.76, 0.055 * S, L.pylonD * 0.86, 0.012 * S, 1, 2.8));
    const archTrim = makeMesh('overhead_gantry_trim', archTrimGeo, matTrim);
    archTrim.position.set(0, L.archY + L.archH * 0.5 + 0.018 * S, 0);
    animGroup.add(archTrim);
    archTrimGeo.dispose();

    for (const sgn of [-1, 1]) {
      makeStrutBetween(
        `arch_gusset_${sgn > 0 ? 'l' : 'r'}`,
        [sgn * (L.halfSpan - L.pylonW * 0.42), L.pylonTopY - 0.36 * S, 0],
        [sgn * (L.halfSpan - L.pylonW * 0.42 - 0.34 * S), L.archY - L.archH * 0.38, 0],
        0.032 * S, matMetal, { embed: 0.028 * S, parent: animGroup }
      );
    }

    const podGeo = makeLatheProfile([
      [0, 0], [0.11 * S, 0], [0.12 * S, 0.055 * S], [0.085 * S, 0.11 * S], [0, 0.11 * S]
    ], 14);
    const scannerPod = markNamedPart(makeMesh('overhead_scanner_pod', podGeo, matMetal));
    scannerPod.rotation.z = Math.PI;
    scannerPod.position.set(0, L.archY - L.archH * 0.46, 0);
    animGroup.add(scannerPod);
    podGeo.dispose();

    const scannerLens = makeMesh('overhead_scanner_lens', new THREE.SphereGeometry(0.052 * S, 12, 8), matEmissive, false);
    scannerLens.position.set(0, L.archY - L.archH * 0.46 - 0.095 * S, 0);
    animGroup.add(scannerLens);

    mountSurfaceDecal('arch_front_stencil', archBeam, matStencil, [0.56 * S, 0.14 * S], {
      face: '+z', surfaceOffset: 0.005 * S, parent: animGroup
    });
  }

  void leftPylonMesh;
  void rightPylonMesh;

  // Standard sockets
  addSocket('interior_socket', animGroup, [L.powerBoxX, L.powerBoxY, L.powerBoxZ - 0.02 * S], [0, Math.PI, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', animGroup, hasOverheadArch ? [0, L.archY + L.archH * 0.5 + 0.048 * S, 0] : [L.halfSpan, L.pylonTopY + 0.19 * S, 0], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });
  addSocket('slot_1', animGroup, [0, 0.042 * S, 0], [0, 0, 0], {
    accepts: ['vfx_status', 'prop_small']
  });

  // Analytical colliders (1–4 primitives)
  addCollider({
    name: 'col_pylon_l',
    type: 'box',
    parentNode: animGroup,
    center: [L.halfSpan, L.pylonTopY * 0.5, -0.04 * S],
    halfExtents: [L.plinthW * 0.52, L.pylonTopY * 0.52, L.plinthD * 0.56],
    layer: 'prop'
  });
  addCollider({
    name: 'col_pylon_r',
    type: 'box',
    parentNode: animGroup,
    center: [-(L.halfSpan + 0.08 * S), L.pylonTopY * 0.5, 0],
    halfExtents: [L.plinthW * 0.72, L.pylonTopY * 0.52, L.plinthD * 0.52],
    layer: 'prop'
  });
  if (L.fieldActive) {
    addCollider({
      name: 'col_energy_field',
      type: 'box',
      parentNode: animGroup,
      center: [0, L.fieldCenterY, 0],
      halfExtents: [L.innerClearW * 0.5, L.fieldH * 0.5, 0.05 * S],
      layer: 'mechanism'
    });
  }
  if (hasOverheadArch) {
    addCollider({
      name: 'col_overhead_arch',
      type: 'box',
      parentNode: animGroup,
      center: [0, L.archY, 0],
      halfExtents: [(L.span + L.pylonW * 0.72) * 0.5, L.archH * 0.55, L.pylonD * 0.45],
      layer: 'architecture'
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