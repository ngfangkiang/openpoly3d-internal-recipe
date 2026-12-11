// Asset: laser_grid_hazard | Pack: gameplay_trigger | OpenPoly3D V1.0 Recipe
// Twin-pylon security laser barrier with recessed emitter bays, side override lever, and modular overhead capacitor gantry.
// Rig: hinge_mechanism (lever_pivot + core_pivot) | Align: bottom-only | Front: +Z

export const meta = {
  id: 'laser_grid_hazard',
  name: 'Laser Grid Hazard',
  pack: 'gameplay_trigger',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 1.25,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'kinetic_trap_trigger', 'hazard_barrier', 'customizable_colorway'],
  sceneTags: ['scifi', 'laser', 'hazard', 'trap', 'security', 'trigger', 'barrier'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Center of laser corridor floor for alarm beacon or bait pickup placement',
    slot_1: 'Security console override module slot on the left pylon outer flank',
    top_stack: 'Top mount on the overhead gantry or left emitter pylon cap'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'hazard_yellow',
      options: ['hazard_yellow', 'cyber_obsidian', 'clinical_white']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    gridWidth: {
      type: 'number',
      group: 'proportion',
      default: 2.0,
      min: 1.5,
      max: 2.6,
      step: 0.1
    },
    beamCount: {
      type: 'number',
      group: 'structure',
      default: 4,
      min: 2,
      max: 5,
      step: 1
    },
    hasOverheadGantry: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    armed: {
      type: 'boolean',
      group: 'state',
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
      label: 'Active Security Grid',
      values: { colorway: 'hazard_yellow', accentColor: '', gridWidth: 2.0, beamCount: 4, hasOverheadGantry: true, armed: true, nightMode: false }
    },
    compact_min: {
      label: 'Compact Bollard Barrier',
      values: { colorway: 'clinical_white', accentColor: '', gridWidth: 1.5, beamCount: 2, hasOverheadGantry: false, armed: true, nightMode: false }
    },
    grand_max: {
      label: 'Heavy Vault Laser Gate',
      values: { colorway: 'cyber_obsidian', accentColor: '#FF9E2C', gridWidth: 2.6, beamCount: 5, hasOverheadGantry: true, armed: true, nightMode: false }
    },
    night_or_state: {
      label: 'Night Lockdown Corridor',
      values: { colorway: 'cyber_obsidian', accentColor: '#00E5FF', gridWidth: 2.2, beamCount: 4, hasOverheadGantry: true, armed: true, nightMode: true }
    },
    alt_silhouette: {
      label: 'Disarmed Open-Top Gate',
      values: { colorway: 'hazard_yellow', accentColor: '#3FB950', gridWidth: 1.8, beamCount: 3, hasOverheadGantry: false, armed: false, nightMode: false }
    }
  },
  relatedAssets: [
    'security_keycard_terminal',
    'pressure_plate_trigger',
    'wall_mounted_alarm_beacon',
    'retractable_floor_spikes'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, clampInt, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
    makeLatheProfile, makeTaperedTube, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, registerMaterialEffect,
    markNamedPart, addSocket, addCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['hazard_yellow', 'cyber_obsidian', 'clinical_white'], 'hazard_yellow');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const gridWidth = clamp(options.gridWidth, 1.5, 2.6, 2.0);
  const beamCount = clampInt(options.beamCount, 2, 5, 4);
  const hasOverheadGantry = options.hasOverheadGantry !== undefined ? Boolean(options.hasOverheadGantry) : true;
  const armed = options.armed !== undefined ? Boolean(options.armed) : true;
  const nightMode = Boolean(options.nightMode);

  setAppliedOptions({
    colorway, accentColor, gridWidth, beamCount, hasOverheadGantry, armed, nightMode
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
    hazard_yellow:  { body: '#D99B26', trim: '#3B424D', rubber: '#262A31', metal: '#B4C0CC', grip: '#C93B4B', laser: '#FF3B4E', beacon: '#FF9E2C' },
    cyber_obsidian: { body: '#363E4A', trim: '#525D6E', rubber: '#20242B', metal: '#9AA8B8', grip: '#00B8D4', laser: '#FF3B6B', beacon: '#00E5FF' },
    clinical_white: { body: '#DCE3EC', trim: '#5A6472', rubber: '#2E343D', metal: '#B8C4D0', grip: '#E05246', laser: '#FF4757', beacon: '#FF9E2C' }
  };
  const pal = PALETTES[colorway] || PALETTES.hazard_yellow;
  const laserHex = resolveHex(accentColor, pal.laser);
  const beaconHex = resolveHex(accentColor, pal.beacon);

  const S = 1.0;
  const pylonW = 0.24 * S;
  const pylonD = 0.36 * S;
  const pylonH = 1.92 * S;
  const baseH = 0.095 * S;
  const baseD = 0.52 * S;
  const pylonX = gridWidth * 0.5;
  const baseW = gridWidth + pylonW + 0.22 * S;
  const pylonBotY = baseH - 0.016 * S;
  const pylonTopY = pylonBotY + pylonH;

  const bayDepth = 0.068 * S;
  const bayRecess = 0.036 * S;
  const bayH = pylonH * 0.78;
  const bayD = pylonD * 0.66;
  const bayCenterY = pylonBotY + pylonH * 0.50;
  const bayBackX = pylonX - pylonW * 0.5 - 0.016 * S;
  const lensLen = 0.056 * S;
  const lensTipX = bayBackX - lensLen + 0.008 * S;
  const beamYMin = baseH + 0.28 * S;
  const beamYMax = pylonTopY - 0.26 * S;

  const consoleW = 0.20 * S;
  const consoleH = 0.44 * S;
  const consoleD = 0.28 * S;
  const consoleX = pylonX + pylonW * 0.5 + consoleW * 0.5 - 0.018 * S;
  const consoleY = baseH + 1.04 * S;
  const consoleZ = 0.02 * S;
  const leverPivotX = consoleX + consoleW * 0.5 + 0.008 * S;
  const leverPivotY = consoleY - 0.04 * S;
  const leverPivotZ = consoleZ;

  const gantryH = 0.18 * S;
  const gantryD = 0.28 * S;
  const gantryY = pylonTopY + gantryH * 0.5 - 0.014 * S;
  const corePivotX = hasOverheadGantry ? 0 : -(pylonX + pylonW * 0.5 + 0.082 * S);
  const corePivotY = hasOverheadGantry ? pylonTopY + gantryH + 0.065 * S : baseH + 1.06 * S;
  const corePivotZ = 0;

  const L = strictLayout({
    S, gridWidth, beamCount, hasOverheadGantry, armed,
    pylonW, pylonD, pylonH, baseH, baseD, pylonX, baseW, pylonBotY, pylonTopY,
    bayDepth, bayRecess, bayH, bayD, bayCenterY, bayBackX, lensLen, lensTipX, beamYMin, beamYMax,
    consoleW, consoleH, consoleD, consoleX, consoleY, consoleZ,
    leverPivotX, leverPivotY, leverPivotZ,
    gantryH, gantryD, gantryY, corePivotX, corePivotY, corePivotZ
  });

  const smooth = roleProfile.smoothness || 2.45;
  const matBody = makeMat('mat_laser_body', 'primary_surface', {
    color: pal.body, roughness: 0.44, metalness: 0.12,
    microTexture: true, microKind: 'panel_lines', weathering: 'subtle'
  });
  const matTrim = makeMat('mat_laser_trim', 'secondary_trim', {
    color: pal.trim, roughness: 0.56, metalness: 0.22,
    microTexture: true, microKind: 'metal', weathering: 'subtle'
  });
  const matRubber = makeMat('mat_laser_rubber', 'secondary_trim', {
    color: pal.rubber, roughness: 0.86, metalness: 0.02,
    microTexture: true, microKind: 'rubber'
  });
  const matMetal = makeMat('mat_laser_metal', 'metal_hardware', {
    color: pal.metal, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.88,
    microTexture: true, microKind: 'metal'
  });
  const matGrip = makeMat('mat_laser_grip', 'cloth_accent', {
    color: pal.grip, roughness: 0.46, metalness: 0.06,
    microTexture: true, microKind: 'knurled_grip'
  });
  const matGlass = makeMat('mat_laser_glass', 'glass_clear', {
    color: '#A8E6FF', roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.34, depthWrite: false, side: THREE.FrontSide
  });

  const laserDayInt = armed ? 1.45 : 0.12;
  const laserNightInt = armed ? 2.20 : 0.35;
  const matLaserCore = makeMat('mat_laser_core', 'emissive_core', {
    color: laserHex, roughness: 0.14, metalness: 0.08,
    emissive: laserHex, emissiveIntensity: nightMode ? laserNightInt : laserDayInt,
    dayEmissive: laserHex, dayEmissiveIntensity: laserDayInt,
    nightEmissive: laserHex, nightEmissiveIntensity: laserNightInt,
    nightUseAccent: true
  });
  const matLaserHalo = makeMat('mat_laser_halo', 'emissive_core', {
    color: laserHex, roughness: 0.20, metalness: 0.04,
    transparent: true, opacity: 0.28, depthWrite: false, side: THREE.FrontSide,
    emissive: laserHex, emissiveIntensity: nightMode ? 1.40 : 0.85,
    dayEmissive: laserHex, dayEmissiveIntensity: 0.85,
    nightEmissive: laserHex, nightEmissiveIntensity: 1.40,
    nightUseAccent: true
  });
  const matBeacon = makeMat('mat_laser_beacon', 'emissive_core', {
    color: beaconHex, roughness: 0.14, metalness: 0.12,
    emissive: beaconHex, emissiveIntensity: nightMode ? 1.85 : (armed ? 0.65 : 0.16),
    dayEmissive: beaconHex, dayEmissiveIntensity: armed ? 0.65 : 0.16,
    nightEmissive: beaconHex, nightEmissiveIntensity: 1.85,
    nightUseAccent: true
  });

  registerMaterialEffect(matLaserCore, { pulseHz: 2.2, pulseAmpRange: [0.85, 1.25] });
  registerMaterialEffect(matBeacon, { pulseHz: 1.4, pulseAmpRange: [0.65, 1.35] });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.hazard_yellow;
    const lHex = rHex(applied.accentColor, p.laser);
    const bHex = rHex(applied.accentColor, p.beacon);
    const isArmed = applied.armed !== undefined ? Boolean(applied.armed) : armed;
    if (matByName.mat_laser_body) matByName.mat_laser_body.color.set(p.body);
    if (matByName.mat_laser_trim) matByName.mat_laser_trim.color.set(p.trim);
    if (matByName.mat_laser_rubber) matByName.mat_laser_rubber.color.set(p.rubber);
    if (matByName.mat_laser_metal) matByName.mat_laser_metal.color.set(p.metal);
    if (matByName.mat_laser_grip) matByName.mat_laser_grip.color.set(p.grip);
    if (matByName.mat_laser_core) {
      matByName.mat_laser_core.color.set(lHex);
      setDayEmissive(matByName.mat_laser_core, lHex, isArmed ? 1.45 : 0.12);
      setNightEmissive(matByName.mat_laser_core, lHex, isArmed ? 2.20 : 0.35);
    }
    if (matByName.mat_laser_halo) {
      matByName.mat_laser_halo.color.set(lHex);
      setDayEmissive(matByName.mat_laser_halo, lHex, 0.85);
      setNightEmissive(matByName.mat_laser_halo, lHex, 1.40);
    }
    if (matByName.mat_laser_beacon) {
      matByName.mat_laser_beacon.color.set(bHex);
      setDayEmissive(matByName.mat_laser_beacon, bHex, isArmed ? 0.65 : 0.16);
      setNightEmissive(matByName.mat_laser_beacon, bHex, 1.85);
    }
  });

  // 1. Primary Floor Threshold Deck & Recessed Cable Trench
  const baseGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.baseW, L.baseH, L.baseD, 0.018 * S, {
    segments: 2, smoothness: smooth, taper: 0.96
  }));
  const baseMesh = markNamedPart(makeMesh('hazard_base_deck', baseGeo, matTrim));
  baseMesh.position.set(0, L.baseH * 0.5, 0);
  animGroup.add(baseMesh);
  baseGeo.dispose();

  const trenchW = L.gridWidth - L.pylonW - 0.16 * S;
  const trenchGeo = makeRecessedPanel(trenchW, 0.026 * S, 0.24 * S, 0.026 * S, 0.016 * S, 0.006 * S, { upAxis: '+y' });
  const trenchMesh = makeMesh('hazard_cable_trench', trenchGeo, matRubber);
  trenchMesh.position.set(0, L.baseH + 0.004 * S, 0);
  animGroup.add(trenchMesh);
  trenchGeo.dispose();

  const padGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, 0.028 * S, 0.14 * S, 0.008 * S, { segments: 2, smoothness: 2.6 }));
  const boltGeo = new THREE.CylinderGeometry(0.014 * S, 0.016 * S, 0.018 * S, 6);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
      const px = sx * (L.baseW * 0.5 - 0.095 * S);
      const pz = sz * (L.baseD * 0.5 - 0.095 * S);
      const pad = makeMesh(`anchor_pad_${tag}`, padGeo, matRubber);
      pad.position.set(px, L.baseH + 0.008 * S, pz);
      animGroup.add(pad);

      const bolt = makeMesh(`anchor_bolt_${tag}`, boltGeo, matMetal);
      bolt.position.set(px, L.baseH + 0.026 * S, pz);
      animGroup.add(bolt);
    }
  }
  padGeo.dispose();
  boltGeo.dispose();

  const matHazardStripe = makeCanvasDecal('mat_hazard_stripe_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#EAB308';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = '#1E2229';
    const stripeW = 28;
    for (let x = -h; x < w + h; x += stripeW * 2) {
      ctx2d.beginPath();
      ctx2d.moveTo(x, 0);
      ctx2d.lineTo(x + stripeW, 0);
      ctx2d.lineTo(x + stripeW - h, h);
      ctx2d.lineTo(x - h, h);
      ctx2d.closePath();
      ctx2d.fill();
    }
    ctx2d.fillStyle = '#1E2229';
    ctx2d.fillRect(w * 0.28, h * 0.14, w * 0.44, h * 0.72);
    ctx2d.strokeStyle = '#EAB308';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(w * 0.28 + 3, h * 0.14 + 3, w * 0.44 - 6, h * 0.72 - 6);
    ctx2d.fillStyle = '#FACC15';
    ctx2d.font = 'bold 28px monospace';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('LASER HAZARD', w * 0.5, h * 0.52, w * 0.40);
  }, { width: 512, height: 64, roughness: 0.48, metalness: 0.08 });

  mountSurfaceDecal('hazard_front_stencil', baseMesh, matHazardStripe, [Math.min(1.15 * S, trenchW * 0.92), 0.062 * S], {
    face: '+z',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });
  mountSurfaceDecal('hazard_rear_stencil', baseMesh, matHazardStripe, [Math.min(1.15 * S, trenchW * 0.92), 0.062 * S], {
    face: '-z',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // 2. Twin Armored Emitter Pylons, Recessed Bays, Lenses & Rear Cooling/Cables
  const pylonGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.pylonW, L.pylonH, L.pylonD, 0.026 * S, {
    segments: 2, smoothness: smooth, taper: 0.92
  }));
  const buttressGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.08 * S, 0], [0.09 * S, 0], [0.06 * S, 0.48 * S], [-0.08 * S, 0.62 * S]],
    0.052 * S, 0.008 * S, { axis: 'z', cornerRadius: 0.012 * S, bevelSegments: 2 }
  ));
  const capGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.pylonW + 0.044 * S, 0.072 * S, L.pylonD + 0.044 * S, 0.016 * S, {
    segments: 2, smoothness: smooth, taper: 0.88
  }));
  const finGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.pylonW * 0.68, 0.022 * S, 0.056 * S, 0.005 * S, { segments: 1, smoothness: 2.8 }));

  const rLensBase = 0.042 * S;
  const rLensMid = 0.032 * S;
  const rLensTip = 0.022 * S;
  const lensCollarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [rLensBase, 0],
    [rLensBase, 0.014 * S],
    [rLensMid, 0.028 * S],
    [rLensTip, L.lensLen],
    [0, L.lensLen]
  ], 14));
  const lensTipGeo = new THREE.SphereGeometry(0.019 * S, 10, 8);

  const beamHeights = [];
  for (let i = 0; i < L.beamCount; i++) {
    const t = L.beamCount === 1 ? 0.5 : i / (L.beamCount - 1);
    beamHeights.push(L.beamYMin + t * (L.beamYMax - L.beamYMin));
  }

  for (const sx of [-1, 1]) {
    const side = sx > 0 ? 'l' : 'r';
    const px = sx * L.pylonX;

    const pylon = markNamedPart(makeMesh(`emitter_pylon_${side}`, pylonGeo, matBody));
    pylon.position.set(px, L.pylonBotY + L.pylonH * 0.5, 0);
    animGroup.add(pylon);

    const cap = makeMesh(`pylon_cap_${side}`, capGeo, matTrim);
    cap.position.set(px, L.pylonTopY + 0.020 * S, 0);
    animGroup.add(cap);

    // Side structural buttress
    const buttress = makeMesh(`pylon_buttress_${side}`, buttressGeo, matTrim);
    buttress.position.set(px + sx * (L.pylonW * 0.48), L.pylonBotY + 0.01 * S, 0);
    if (sx < 0) buttress.rotation.y = Math.PI;
    animGroup.add(buttress);

    // Inward-facing recessed emitter bay (back plane strictly proud of pylon inner wall)
    const bayGeo = makeRecessedPanel(L.bayDepth, L.bayH, L.bayD, 0.028 * S, L.bayRecess, 0.008 * S, {
      upAxis: sx > 0 ? '-x' : '+x'
    });
    const bayMesh = makeMesh(`emitter_bay_${side}`, bayGeo, matTrim);
    bayMesh.position.set(sx * (L.pylonX - L.pylonW * 0.5 - L.bayDepth * 0.5 + 0.016 * S), L.bayCenterY, 0);
    animGroup.add(bayMesh);
    bayGeo.dispose();

    // Focusing emitter lenses inside the recessed bay
    for (let i = 0; i < beamHeights.length; i++) {
      const by = beamHeights[i];
      const collar = makeMesh(`emitter_lens_${side}_${i + 1}`, lensCollarGeo, matMetal);
      collar.position.set(sx * L.bayBackX, by, 0);
      collar.rotation.z = sx > 0 ? Math.PI * 0.5 : -Math.PI * 0.5;
      animGroup.add(collar);

      const tip = makeMesh(`emitter_aperture_${side}_${i + 1}`, lensTipGeo, matLaserCore, false);
      tip.position.set(sx * L.lensTipX, by, 0);
      animGroup.add(tip);
    }

    // Back-3/4 Polish: Cooling fin stack + braided rear power conduit
    for (let f = 0; f < 5; f++) {
      const fin = makeMesh(`pylon_coolfin_${side}_${f + 1}`, finGeo, matMetal);
      fin.position.set(px, L.pylonBotY + 0.92 * S + f * 0.058 * S, -(L.pylonD * 0.5 + 0.012 * S));
      animGroup.add(fin);
    }
    const rCable = 0.018 * S;
    const cableGeo = makeTaperedTube([
      [px, L.baseH + 0.04 * S, -(L.pylonD * 0.44)],
      [px, L.baseH + 0.24 * S, -(L.pylonD * 0.5 + 0.072 * S)],
      [px, L.baseH + 0.62 * S, -(L.pylonD * 0.5 + 0.064 * S)],
      [px, L.baseH + 0.80 * S, -(L.pylonD * 0.44)]
    ], rCable, 12, 8);
    const cable = makeMesh(`pylon_power_cable_${side}`, cableGeo, matRubber);
    animGroup.add(cable);
    cableGeo.dispose();
  }
  pylonGeo.dispose();
  buttressGeo.dispose();
  capGeo.dispose();
  finGeo.dispose();
  lensCollarGeo.dispose();
  lensTipGeo.dispose();

  // 3. Asymmetric Side Security Control Console (+X Flank) & Articulated Override Lever
  const consoleGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.consoleW, L.consoleH, L.consoleD, 0.018 * S, {
    segments: 2, smoothness: smooth
  }));
  const consoleMesh = markNamedPart(makeMesh('security_control_console', consoleGeo, matTrim));
  consoleMesh.position.set(L.consoleX, L.consoleY, L.consoleZ);
  animGroup.add(consoleMesh);
  consoleGeo.dispose();

  makeStrutBetween(
    'console_support_brace',
    [L.pylonX + L.pylonW * 0.44, L.consoleY - L.consoleH * 0.85, L.consoleZ],
    [L.consoleX + 0.02 * S, L.consoleY - L.consoleH * 0.42, L.consoleZ],
    0.018 * S, matMetal, { embed: 0.016 * S, parent: animGroup }
  );

  const screenBayGeo = makeRecessedPanel(L.consoleW * 0.78, L.consoleH * 0.48, 0.036 * S, 0.016 * S, 0.018 * S, 0.005 * S, { upAxis: '+z' });
  const screenBay = makeMesh('console_screen_bezel', screenBayGeo, matRubber);
  screenBay.position.set(L.consoleX, L.consoleY + 0.075 * S, L.consoleZ + L.consoleD * 0.5 + 0.006 * S);
  animGroup.add(screenBay);
  screenBayGeo.dispose();

  const matConsoleScreen = makeCanvasDecal('mat_console_screen_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#0D1724';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = armed ? '#FF4757' : '#3FB950';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = armed ? '#FF4757' : '#3FB950';
    ctx2d.font = 'bold 46px monospace';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText(armed ? 'ARMED' : 'SAFE', w * 0.5, h * 0.38, w - 48);
    ctx2d.fillStyle = '#94A3B8';
    ctx2d.font = 'bold 26px monospace';
    ctx2d.fillText(`BEAMS: ${beamCount}`, w * 0.5, h * 0.72, w - 48);
  }, {
    width: 256, height: 192, transparent: false, roughness: 0.18, metalness: 0.05,
    emissive: armed ? '#FF4757' : '#3FB950',
    dayEmissive: armed ? '#FF4757' : '#3FB950', dayEmissiveIntensity: 0.45,
    nightEmissive: armed ? '#FF4757' : '#3FB950', nightEmissiveIntensity: 1.15
  });
  mountSurfaceDecal('console_status_screen', screenBay, matConsoleScreen, [L.consoleW * 0.58, L.consoleH * 0.34], {
    face: '+z',
    insideRecess: true,
    recessDepth: 0.014 * S,
    surfaceOffset: 0.004 * S,
    parent: animGroup
  });

  const glassGeo = makeRoundedBox(L.consoleW * 0.62, L.consoleH * 0.38, 0.006 * S, 0.002 * S, { segments: 1, smoothness: 2.2 });
  const glassPane = makeMesh('console_screen_glass', glassGeo, matGlass, false);
  glassPane.position.set(L.consoleX, L.consoleY + 0.075 * S, L.consoleZ + L.consoleD * 0.5 + 0.022 * S);
  animGroup.add(glassPane);
  glassGeo.dispose();

  // Articulated Override Lever (Zeroed Rest Pose + Offset Sink)
  const leverBossGeo = new THREE.CylinderGeometry(0.036 * S, 0.042 * S, 0.028 * S, 12);
  const leverBoss = makeMesh('console_lever_boss', leverBossGeo, matMetal);
  leverBoss.rotation.z = -Math.PI * 0.5;
  leverBoss.position.set(L.leverPivotX - 0.006 * S, L.leverPivotY, L.leverPivotZ);
  animGroup.add(leverBoss);
  leverBossGeo.dispose();

  const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [L.leverPivotX, L.leverPivotY, L.leverPivotZ], {
    role: 'trigger_lever',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-48, 48] },
    defaultOpenRatio: armed ? 0 : 1
  }));
  const leverOffset = makeOffsetGroup(leverPivot, 'lever_state_offset', {
    rot: [armed ? -0.58 : 0.62, 0, 0]
  });

  const leverArmGeo = new THREE.CylinderGeometry(0.011 * S, 0.013 * S, 0.19 * S, 10);
  const leverArm = makeMesh('override_lever_arm', leverArmGeo, matMetal);
  leverArm.position.set(0.022 * S, 0.095 * S, 0);
  leverOffset.add(leverArm);
  leverArmGeo.dispose();

  const leverHandleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.036 * S, 0.044 * S, 0.012 * S, { segments: 2, smoothness: 2.3 }));
  const leverHandle = markNamedPart(makeMesh('override_lever_handle', leverHandleGeo, matGrip));
  leverHandle.position.set(0.028 * S, 0.192 * S, 0);
  leverOffset.add(leverHandle);
  leverHandleGeo.dispose();

  // 4. Modular Overhead Gantry OR Open-Top Bollard Beacons + Core Pivot
  const beaconBaseGeo = new THREE.CylinderGeometry(0.056 * S, 0.068 * S, 0.036 * S, 12);
  const beaconCoreGeo = new THREE.CylinderGeometry(0.026 * S, 0.030 * S, 0.052 * S, 10);
  const beaconDomeGeo = makeLatheProfile([
    [0, 0],
    [0.048 * S, 0],
    [0.048 * S, 0.042 * S],
    [0.036 * S, 0.072 * S],
    [0.014 * S, 0.088 * S],
    [0, 0.092 * S]
  ], 14);

  if (L.hasOverheadGantry) {
    const gantryW = L.gridWidth + L.pylonW + 0.02 * S;
    const gantryGeo = bakeConvexEdgeHighlight(makeRoundedBox(gantryW, L.gantryH, L.gantryD, 0.022 * S, {
      segments: 2, smoothness: smooth, taper: 0.94
    }));
    const gantryMesh = markNamedPart(makeMesh('overhead_gantry_bridge', gantryGeo, matBody));
    gantryMesh.position.set(0, L.gantryY, 0);
    animGroup.add(gantryMesh);
    gantryGeo.dispose();

    const gantryRibGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.042 * S, L.gantryH + 0.018 * S, L.gantryD + 0.022 * S, 0.008 * S, {
      segments: 1, smoothness: 2.6
    }));
    for (const [rIdx, rx] of [-0.34, 0.34].entries()) {
      const rib = makeMesh(`gantry_rib_${rIdx + 1}`, gantryRibGeo, matTrim);
      rib.position.set(rx * L.gridWidth, L.gantryY, 0);
      animGroup.add(rib);
    }
    gantryRibGeo.dispose();

    for (const sx of [-1, 1]) {
      const side = sx > 0 ? 'l' : 'r';
      makeStrutBetween(
        `gantry_gusset_${side}`,
        [sx * (L.pylonX - L.pylonW * 0.42), L.pylonTopY - 0.24 * S, 0],
        [sx * (L.pylonX - L.pylonW * 0.42 - 0.24 * S), L.gantryY - L.gantryH * 0.38, 0],
        0.022 * S, matTrim, { embed: 0.018 * S, parent: animGroup }
      );

      const bx = sx * (L.pylonX - 0.02 * S);
      const by = L.gantryY + L.gantryH * 0.5;
      const bBase = makeMesh(`beacon_base_${side}`, beaconBaseGeo, matTrim);
      bBase.position.set(bx, by + 0.012 * S, 0);
      animGroup.add(bBase);

      const bCore = makeMesh(`beacon_emitter_${side}`, beaconCoreGeo, matBeacon, false);
      bCore.position.set(bx, by + 0.050 * S, 0);
      animGroup.add(bCore);

      const bDome = makeMesh(`beacon_dome_${side}`, beaconDomeGeo, matGlass, false);
      bDome.position.set(bx, by + 0.024 * S, 0);
      animGroup.add(bDome);
    }
  } else {
    for (const sx of [-1, 1]) {
      const side = sx > 0 ? 'l' : 'r';
      const bx = sx * L.pylonX;
      const by = L.pylonTopY + 0.052 * S;
      const bBase = makeMesh(`beacon_base_${side}`, beaconBaseGeo, matTrim);
      bBase.position.set(bx, by + 0.010 * S, 0);
      animGroup.add(bBase);

      const bCore = makeMesh(`beacon_emitter_${side}`, beaconCoreGeo, matBeacon, false);
      bCore.position.set(bx, by + 0.048 * S, 0);
      animGroup.add(bCore);

      const bDome = makeMesh(`beacon_dome_${side}`, beaconDomeGeo, matGlass, false);
      bDome.position.set(bx, by + 0.022 * S, 0);
      animGroup.add(bDome);
    }

    // Side capacitor cradle on -X pylon when gantry is removed
    const cradleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, 0.32 * S, 0.18 * S, 0.016 * S, { segments: 2, smoothness: smooth }));
    const cradle = makeMesh('side_capacitor_cradle', cradleGeo, matTrim);
    cradle.position.set(L.corePivotX + 0.036 * S, L.corePivotY, 0);
    animGroup.add(cradle);
    cradleGeo.dispose();
  }
  beaconBaseGeo.dispose();
  beaconCoreGeo.dispose();
  beaconDomeGeo.dispose();

  // Standard Energy Core Node (core_pivot)
  const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [L.corePivotX, L.corePivotY, L.corePivotZ], {
    role: 'energy_core',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    idleMotion: { spinRpm: 24, spinAxis: 'y', bobAmpMeters: 0.0, bobHz: 0 }
  }));
  const coreCrystalGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.064 * S, 0)));
  const coreCrystal = markNamedPart(makeMesh('capacitor_energy_core', coreCrystalGeo, matLaserCore, false));
  corePivot.add(coreCrystal);
  coreCrystalGeo.dispose();

  const coreCageGeo = new THREE.TorusGeometry(0.088 * S, 0.011 * S, 8, 16);
  const coreCage = makeMesh('capacitor_core_ring', coreCageGeo, matMetal);
  coreCage.rotation.x = Math.PI * 0.5;
  corePivot.add(coreCage);
  coreCageGeo.dispose();

  // 5. Active Laser Grid Beams (Horizontal + Z-Offset Crosshatch)
  if (L.armed) {
    const rBeam = 0.0085 * S;
    const rHalo = 0.020 * S;
    for (let i = 0; i < beamHeights.length; i++) {
      const by = beamHeights[i];
      const pL = [-L.lensTipX - 0.008 * S, by, 0];
      const pR = [L.lensTipX + 0.008 * S, by, 0];
      makeStrutBetween(`laser_beam_core_${i + 1}`, pL, pR, rBeam, matLaserCore, {
        embed: 0.004 * S, radialSeg: 8, shadow: false, parent: animGroup
      });
      makeStrutBetween(`laser_beam_halo_${i + 1}`, pL, pR, rHalo, matLaserHalo, {
        embed: 0.002 * S, radialSeg: 8, shadow: false, parent: animGroup
      });
    }

    if (beamHeights.length >= 3) {
      const yBot = beamHeights[0];
      const yTop = beamHeights[beamHeights.length - 1];
      makeStrutBetween(
        'laser_cross_beam_1',
        [-L.lensTipX - 0.006 * S, yBot, 0.026 * S],
        [L.lensTipX + 0.006 * S, yTop, 0.026 * S],
        rBeam * 0.85, matLaserCore, { embed: 0.004 * S, radialSeg: 8, shadow: false, parent: animGroup }
      );
      makeStrutBetween(
        'laser_cross_beam_2',
        [-L.lensTipX - 0.006 * S, yTop, -0.026 * S],
        [L.lensTipX + 0.006 * S, yBot, -0.026 * S],
        rBeam * 0.85, matLaserCore, { embed: 0.004 * S, radialSeg: 8, shadow: false, parent: animGroup }
      );
    }
  }

  // 6. Standard Sockets & Analytical Colliders
  addSocket('interior_socket', animGroup, [0, L.baseH + 0.01 * S, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('slot_1', animGroup, [L.consoleX, L.consoleY - 0.12 * S, L.consoleZ + L.consoleD * 0.5 + 0.01 * S], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket(
    'top_stack',
    animGroup,
    L.hasOverheadGantry ? [0, L.gantryY + L.gantryH * 0.5 + 0.14 * S, 0] : [L.pylonX, L.pylonTopY + 0.16 * S, 0],
    [0, 0, 0],
    { accepts: ['prop_small', 'pickup'] }
  );

  addCollider({
    name: 'col_base_deck',
    type: 'box',
    parentNode: animGroup,
    center: [0, L.baseH * 0.5, 0],
    halfExtents: [L.baseW * 0.5, L.baseH * 0.5, L.baseD * 0.5],
    layer: 'prop'
  });
  addCollider({
    name: 'col_pylon_l',
    type: 'box',
    parentNode: animGroup,
    center: [L.pylonX + 0.04 * S, L.pylonBotY + L.pylonH * 0.5, 0],
    halfExtents: [L.pylonW * 0.5 + 0.09 * S, L.pylonH * 0.5, L.pylonD * 0.5],
    layer: 'mechanism'
  });
  addCollider({
    name: 'col_pylon_r',
    type: 'box',
    parentNode: animGroup,
    center: [-L.pylonX, L.pylonBotY + L.pylonH * 0.5, 0],
    halfExtents: [L.pylonW * 0.5 + 0.04 * S, L.pylonH * 0.5, L.pylonD * 0.5],
    layer: 'mechanism'
  });
  if (L.hasOverheadGantry) {
    addCollider({
      name: 'col_gantry_top',
      type: 'box',
      parentNode: animGroup,
      center: [0, L.gantryY, 0],
      halfExtents: [(L.gridWidth + L.pylonW) * 0.5, L.gantryH * 0.5, L.gantryD * 0.5],
      layer: 'mechanism'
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