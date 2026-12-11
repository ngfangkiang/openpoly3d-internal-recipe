// Asset: electromagnetic_pulse_mine | Pack: gameplay_trigger | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: hinge_mechanism (lid_pivot + prismatic core_pivot)
// Stylized tactical EMP mine with recessed Tesla coil core, hinged emitter cap, and optional stabilizer claws.

export const meta = {
  id: 'electromagnetic_pulse_mine',
  name: 'Electromagnetic Pulse Mine',
  pack: 'gameplay_trigger',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.56,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'kinetic_trap', 'deployable_trigger', 'customizable_colorway'],
  sceneTags: ['emp', 'mine', 'trap', 'scifi', 'tactical', 'electromagnetic', 'trigger', 'hazard'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Center of the rising EMP plasma core for electric arc or pulse VFX emitters',
    top_stack: 'Top center of the hinged emitter cap for status icons or beacon attachments',
    slot_1: 'Front tactical diagnostic port for disarm kits or signal modules'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'tactical_cobalt',
      options: ['tactical_cobalt', 'hazard_amber', 'stealth_obsidian']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    mineDiameter: {
      type: 'number',
      group: 'proportion',
      default: 0.76,
      min: 0.58,
      max: 0.98,
      step: 0.04
    },
    hasStabilizerClaws: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    armAmount: {
      type: 'number',
      group: 'state',
      default: 0.35,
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
      min: 0.7,
      max: 1.4,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Armed Tactical EMP Mine',
      values: { colorway: 'tactical_cobalt', accentColor: '', mineDiameter: 0.76, hasStabilizerClaws: true, armAmount: 0.35, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Dormant Disc',
      values: { colorway: 'stealth_obsidian', accentColor: '', mineDiameter: 0.58, hasStabilizerClaws: false, armAmount: 0.0, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Heavy Area-Denial Mine',
      values: { colorway: 'hazard_amber', accentColor: '', mineDiameter: 0.98, hasStabilizerClaws: true, armAmount: 0.9, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Overcharged Night Pulse',
      values: { colorway: 'stealth_obsidian', accentColor: '#00E5FF', mineDiameter: 0.80, hasStabilizerClaws: true, armAmount: 1.0, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Clawless Industrial Mine',
      values: { colorway: 'hazard_amber', accentColor: '#FF3B6B', mineDiameter: 0.88, hasStabilizerClaws: false, armAmount: 0.6, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'proximity_laser_tripwire',
    'tactical_sensor_beacon',
    'shock_turret_pod',
    'emp_capacitor_crate'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeLatheProfile, makeRecessedPanel, makeBeveledExtrude,
    makeTaperedTube, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['tactical_cobalt', 'hazard_amber', 'stealth_obsidian'], 'tactical_cobalt');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const mineDiameter = clamp(options.mineDiameter, 0.58, 0.98, 0.76);
  const hasStabilizerClaws = options.hasStabilizerClaws !== undefined ? Boolean(options.hasStabilizerClaws) : true;
  const armAmount = clamp(options.armAmount, 0.0, 1.0, 0.35);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.7, 1.4, 1.0);

  setAppliedOptions({
    colorway, accentColor, mineDiameter, hasStabilizerClaws, armAmount, nightMode, scale: scaleVal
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
    tactical_cobalt:  { hull: '#3B5678', dark: '#2E3440', rubber: '#22262E', copper: '#D49A48', steel: '#8B98A8', glow: '#00E5FF' },
    hazard_amber:     { hull: '#C98A2B', dark: '#353A42', rubber: '#23262B', copper: '#C77A3A', steel: '#9AA5B1', glow: '#FF9E2C' },
    stealth_obsidian: { hull: '#38404B', dark: '#222730', rubber: '#1A1D22', copper: '#B8894A', steel: '#6E7987', glow: '#00E5FF' }
  };
  const pal = PALETTES[colorway] || PALETTES.tactical_cobalt;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const rBody = mineDiameter * 0.5 * S;
  const footH = 0.022 * S;
  const baseH = 0.155 * S;
  const wellFloorY = footH + baseH * 0.34;
  const lidHingeY = footH + baseH;
  const rWell = rBody * 0.52;
  const rCap = rBody * 0.58;
  const lidCapH = 0.058 * S;
  const lidHingeZ = -rCap * 0.88;
  const coreRestY = wellFloorY;
  const coreH = lidHingeY - wellFloorY - 0.010 * S;
  const coreStroke = 0.098 * S;
  const rCore = rWell * 0.44;
  const rCoil = rWell * 0.68;
  const smoothness = clamp(roleProfile.smoothness, 2.15, 2.65, 2.42);
  const L = strictLayout({
    S, rBody, footH, baseH, wellFloorY, lidHingeY, rWell, rCap, lidCapH,
    lidHingeZ, coreRestY, coreH, coreStroke, rCore, rCoil, smoothness
  });

  const matHull = makeMat('mat_mine_hull', 'primary_surface', {
    color: pal.hull, roughness: 0.44, metalness: 0.22, hdrMetalness: 0.38,
    microTexture: true, microKind: 'panel_lines', weathering: 'subtle'
  });
  const matDarkSteel = makeMat('mat_mine_dark_steel', 'metal_hardware', {
    color: pal.dark, roughness: 0.30, metalness: 0.54, hdrMetalness: 0.86,
    microTexture: true, microKind: 'metal', weathering: 'subtle'
  });
  const matSteel = makeMat('mat_mine_steel', 'metal_hardware', {
    color: pal.steel, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90,
    microTexture: true, microKind: 'metal'
  });
  const matCopper = makeMat('mat_mine_copper', 'metal_hardware', {
    color: pal.copper, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92,
    microTexture: true, microKind: 'metal'
  });
  const matRubber = makeMat('mat_mine_rubber', 'secondary_trim', {
    color: pal.rubber, roughness: 0.86, metalness: 0.02,
    microTexture: true, microKind: 'rubber'
  });
  const matGlass = makeMat('mat_mine_glass', 'glass_clear', {
    color: '#AEE8FF', roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.34, depthWrite: false
  });
  const matGlow = makeMat('mat_mine_emissive', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.15,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.24,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.24,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.tactical_cobalt;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_mine_hull) matByName.mat_mine_hull.color.set(p.hull);
    if (matByName.mat_mine_dark_steel) matByName.mat_mine_dark_steel.color.set(p.dark);
    if (matByName.mat_mine_steel) matByName.mat_mine_steel.color.set(p.steel);
    if (matByName.mat_mine_copper) matByName.mat_mine_copper.color.set(p.copper);
    if (matByName.mat_mine_rubber) matByName.mat_mine_rubber.color.set(p.rubber);
    if (matByName.mat_mine_emissive) {
      matByName.mat_mine_emissive.color.set(gHex);
      setDayEmissive(matByName.mat_mine_emissive, gHex, 0.24);
      setNightEmissive(matByName.mat_mine_emissive, gHex, 1.45);
    }
  });

  // 1. Primary Lower Chassis (Watertight Lathe with True Recessed Central Cavity)
  const chassisProfile = [
    [0, L.footH],
    [L.rBody * 0.88, L.footH],
    [L.rBody * 0.96, L.footH + L.baseH * 0.14],
    [L.rBody, L.footH + L.baseH * 0.38],
    [L.rBody * 0.97, L.footH + L.baseH * 0.68],
    [L.rBody * 0.84, L.footH + L.baseH * 0.94],
    [L.rCap * 1.04, L.lidHingeY],
    [L.rWell * 1.02, L.lidHingeY],
    [L.rWell * 0.96, L.wellFloorY + 0.012 * S],
    [L.rWell * 0.86, L.wellFloorY],
    [0, L.wellFloorY]
  ];
  const chassisGeo = bakeConvexEdgeHighlight(makeLatheProfile(chassisProfile, 24, null, 34));
  const chassisMesh = markNamedPart(makeMesh('mine_base_chassis', chassisGeo, matHull));
  animGroup.add(chassisMesh);
  chassisGeo.dispose();

  // Rubberized Anti-Slip Base Ring & 4 Ground Pads (Flush at y = 0)
  const basePadProfile = [
    [0, 0],
    [L.rBody * 0.84, 0],
    [L.rBody * 0.89, L.footH * 0.65],
    [L.rBody * 0.86, L.footH + 0.008 * S],
    [0, L.footH + 0.008 * S]
  ];
  const basePadGeo = makeLatheProfile(basePadProfile, 20, null, 36);
  const basePadMesh = markNamedPart(makeMesh('mine_rubber_base', basePadGeo, matRubber));
  animGroup.add(basePadMesh);
  basePadGeo.dispose();

  const rubberFootGeo = makeRoundedBox(0.11 * S, L.footH + 0.012 * S, 0.08 * S, 0.012 * S, 1, L.smoothness);
  for (let i = 0; i < 4; i++) {
    const ang = (i * Math.PI * 0.5) + Math.PI * 0.25;
    const footPad = makeMesh(`mine_foot_pad_${i + 1}`, rubberFootGeo, matRubber);
    footPad.position.set(Math.sin(ang) * L.rBody * 0.78, (L.footH + 0.012 * S) * 0.5, Math.cos(ang) * L.rBody * 0.78);
    footPad.rotation.y = ang;
    animGroup.add(footPad);
  }
  rubberFootGeo.dispose();

  // 2. Secondary Perimeter Armor Bumpers, Heat-Sink Vents & Chunky Hex Bolts
  const bumperW = 0.16 * S;
  const bumperH = L.baseH * 0.68;
  const bumperD = 0.10 * S;
  const bumperGeo = bakeConvexEdgeHighlight(makeRoundedBox(bumperW, bumperH, bumperD, 0.016 * S, 2, L.smoothness, 0.90));
  const ventGeo = makeRecessedPanel(bumperW * 0.64, bumperH * 0.42, 0.024 * S, 0.012 * S, 0.014 * S, 0.005 * S, { upAxis: '+z' });
  const boltGeo = makeFaceted(new THREE.CylinderGeometry(0.014 * S, 0.016 * S, 0.016 * S, 6));
  const rimCollarGeo = new THREE.TorusGeometry(L.rCap * 1.01, 0.015 * S, 8, 24);

  const rimCollar = markNamedPart(makeMesh('mine_well_collar', rimCollarGeo, matDarkSteel));
  rimCollar.rotation.x = Math.PI * 0.5;
  rimCollar.position.set(0, L.lidHingeY - 0.004 * S, 0);
  animGroup.add(rimCollar);
  rimCollarGeo.dispose();

  for (let i = 0; i < 4; i++) {
    const ang = (i * Math.PI * 0.5) + Math.PI * 0.25;
    const rad = L.rBody * 0.88;
    const bx = Math.sin(ang) * rad;
    const bz = Math.cos(ang) * rad;
    const by = L.footH + L.baseH * 0.44;

    const bumper = markNamedPart(makeMesh(`mine_armor_bumper_${i + 1}`, bumperGeo, matDarkSteel));
    bumper.position.set(bx, by, bz);
    bumper.rotation.y = ang;
    animGroup.add(bumper);

    const vent = makeMesh(`mine_bumper_vent_${i + 1}`, ventGeo, matSteel);
    vent.position.set(
      Math.sin(ang) * (rad + bumperD * 0.44),
      by - 0.004 * S,
      Math.cos(ang) * (rad + bumperD * 0.44)
    );
    vent.rotation.y = ang;
    animGroup.add(vent);

    for (const sSide of [-1, 1]) {
      const sideAng = ang + sSide * 0.14;
      const bolt = makeMesh(`mine_deck_bolt_${i + 1}_${sSide > 0 ? 'l' : 'r'}`, boltGeo, matCopper);
      bolt.position.set(
        Math.sin(sideAng) * (L.rBody * 0.74),
        L.lidHingeY - 0.010 * S,
        Math.cos(sideAng) * (L.rBody * 0.74)
      );
      animGroup.add(bolt);
    }
  }
  bumperGeo.dispose();
  ventGeo.dispose();
  boltGeo.dispose();

  // 3. Front Tactical Diagnostic Bay (+Z) with High-Contrast 256x128 Telemetry Decal
  const bayW = 0.20 * S;
  const bayH = 0.095 * S;
  const bayD = 0.075 * S;
  const bayGeo = bakeConvexEdgeHighlight(makeRecessedPanel(bayW, bayH, bayD, 0.018 * S, 0.016 * S, 0.008 * S, { upAxis: '+z' }));
  const bayMesh = markNamedPart(makeMesh('mine_front_diagnostic_bay', bayGeo, matDarkSteel));
  bayMesh.position.set(0, L.footH + L.baseH * 0.50, L.rBody * 0.90);
  animGroup.add(bayMesh);
  bayGeo.dispose();

  const matTelemetryDecal = makeCanvasDecal('mat_mine_telemetry_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#0B1622';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#00E5FF';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(6, 6, w - 12, h - 12);
    ctx2d.fillStyle = '#FF9E2C';
    ctx2d.fillRect(14, 14, w - 28, 22);
    ctx2d.fillStyle = '#0B1622';
    ctx2d.font = 'bold 16px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('EMP-MK4 ARMED', w * 0.5, 25, w - 36);
    ctx2d.strokeStyle = '#00E5FF';
    ctx2d.lineWidth = 3;
    ctx2d.beginPath();
    ctx2d.moveTo(18, 80);
    ctx2d.lineTo(54, 80);
    ctx2d.lineTo(74, 52);
    ctx2d.lineTo(96, 102);
    ctx2d.lineTo(122, 62);
    ctx2d.lineTo(148, 80);
    ctx2d.lineTo(238, 80);
    ctx2d.stroke();
    ctx2d.fillStyle = '#8FD3F4';
    ctx2d.font = 'bold 13px monospace';
    ctx2d.fillText('420 kV PULSE', w * 0.5, 110, w - 36);
  }, {
    width: 256,
    height: 128,
    transparent: false,
    roughness: 0.22,
    metalness: 0.10,
    dayEmissive: '#00E5FF',
    dayEmissiveIntensity: 0.16,
    nightEmissive: '#00E5FF',
    nightEmissiveIntensity: 0.85,
    nightUseAccent: true
  });
  mountSurfaceDecal('mine_telemetry_screen', bayMesh, matTelemetryDecal, [bayW * 0.78, bayH * 0.68], {
    face: '+z',
    insideRecess: true,
    recessDepth: 0.012 * S,
    surfaceOffset: 0.004 * S,
    parent: animGroup
  });

  const ledGeo = new THREE.SphereGeometry(0.012 * S, 8, 6);
  for (const sx of [-1, 1]) {
    const led = makeMesh(`mine_status_led_${sx > 0 ? 'l' : 'r'}`, ledGeo, matGlow, false);
    led.position.set(sx * (bayW * 0.58), L.footH + L.baseH * 0.56, L.rBody * 0.94);
    animGroup.add(led);
  }
  ledGeo.dispose();

  // 4. Rear Battery Cartridge & Power Conduits (-Z for Back-3/4 Polish)
  const cellW = 0.22 * S;
  const cellH = 0.092 * S;
  const cellD = 0.088 * S;
  const cellGeo = bakeConvexEdgeHighlight(makeRoundedBox(cellW, cellH, cellD, 0.014 * S, 2, L.smoothness));
  const cellMesh = markNamedPart(makeMesh('mine_rear_battery_pack', cellGeo, matDarkSteel));
  cellMesh.position.set(0, L.footH + L.baseH * 0.48, -L.rBody * 0.91);
  animGroup.add(cellMesh);
  cellGeo.dispose();

  for (const sx of [-1, 1]) {
    const cablePts = [
      [sx * cellW * 0.34, L.footH + L.baseH * 0.62, -L.rBody * 0.92],
      [sx * cellW * 0.52, L.footH + L.baseH * 0.76, -L.rBody * 0.86],
      [sx * cellW * 0.42, L.footH + L.baseH * 0.68, -L.rBody * 0.72]
    ];
    const cableGeo = makeTaperedTube(cablePts, 0.011 * S, 10, 8, { capEnds: true });
    const cableMesh = makeMesh(`mine_rear_conduit_${sx > 0 ? 'l' : 'r'}`, cableGeo, matCopper);
    animGroup.add(cableMesh);
    cableGeo.dispose();
  }

  const pinRingGeo = new THREE.TorusGeometry(0.026 * S, 0.0065 * S, 8, 16);
  const pinRing = makeMesh('mine_safety_pull_ring', pinRingGeo, matCopper);
  pinRing.position.set(0, L.footH + L.baseH * 0.48, -L.rBody * 0.91 - cellD * 0.56);
  pinRing.rotation.x = Math.PI * 0.22;
  animGroup.add(pinRing);
  pinRingGeo.dispose();

  // 5. Optional Ground-Anchoring Stabilizer Claws (Structure Knob)
  if (hasStabilizerClaws) {
    const bracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.062 * S, 0.064 * S, 0.010 * S, 1, L.smoothness));
    const clawPts = [
      [-0.016 * S, 0.0],
      [0.088 * S, -0.010 * S],
      [0.145 * S, -0.068 * S],
      [0.165 * S, -L.footH - L.baseH * 0.34],
      [0.115 * S, -L.footH - L.baseH * 0.34],
      [0.072 * S, -0.044 * S],
      [-0.016 * S, -0.032 * S]
    ];
    const clawGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(clawPts, 0.042 * S, 0.006 * S, {
      axis: 'x',
      cornerRadius: 0.006 * S,
      bevelSegments: 1
    }));
    const clawPadGeo = makeRoundedBox(0.072 * S, 0.020 * S, 0.076 * S, 0.008 * S, 1, L.smoothness);

    for (let i = 0; i < 4; i++) {
      const ang = (i * Math.PI * 0.5) + Math.PI * 0.25;
      const mountR = L.rBody * 0.94;
      const anchorY = L.footH + L.baseH * 0.34;
      const sinA = Math.sin(ang);
      const cosA = Math.cos(ang);

      const bracket = makeMesh(`mine_claw_bracket_${i + 1}`, bracketGeo, matSteel);
      bracket.position.set(sinA * mountR, anchorY, cosA * mountR);
      bracket.rotation.y = ang;
      animGroup.add(bracket);

      const clawLeg = markNamedPart(makeMesh(`mine_stabilizer_claw_${i + 1}`, clawGeo, matDarkSteel));
      clawLeg.position.set(sinA * (mountR + 0.012 * S), anchorY + 0.010 * S, cosA * (mountR + 0.012 * S));
      clawLeg.rotation.y = ang;
      animGroup.add(clawLeg);

      const tipR = mountR + 0.152 * S;
      const clawPad = makeMesh(`mine_claw_pad_${i + 1}`, clawPadGeo, matRubber);
      clawPad.position.set(sinA * tipR, 0.010 * S, cosA * tipR);
      clawPad.rotation.y = ang;
      animGroup.add(clawPad);

      const strutA = [sinA * (L.rBody * 0.84), L.footH + L.baseH * 0.68, cosA * (L.rBody * 0.84)];
      const strutB = [sinA * (mountR + 0.088 * S), anchorY - 0.022 * S, cosA * (mountR + 0.088 * S)];
      makeStrutBetween(`mine_claw_strut_${i + 1}`, strutA, strutB, [0.012 * S, 0.010 * S], matSteel, {
        embed: 0.014 * S,
        radialSeg: 8,
        parent: animGroup
      });
    }
    bracketGeo.dispose();
    clawGeo.dispose();
    clawPadGeo.dispose();
  }

  // 6. Standard Energy Core Node (`core_pivot` Prismatic Slide Pop-Up Tesla Core)
  const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.coreRestY, 0], {
    role: 'energy_core',
    kind: 'prismatic_slide',
    order: 'XYZ',
    axes: ['y'],
    limitsMeters: { y: [0, L.coreStroke] },
    defaultOpenRatio: armAmount
  }));
  const coreSlideOffset = makeOffsetGroup(corePivot, 'core_slide_offset', {
    rot: [0, 0, 0],
    pos: [0, armAmount * L.coreStroke, 0]
  });

  const coreBaseProfile = [
    [0, -0.008 * S],
    [L.rCoil * 1.06, -0.008 * S],
    [L.rCoil * 1.06, 0.020 * S],
    [L.rCore * 1.25, 0.028 * S],
    [L.rCore * 1.25, L.coreH * 0.84],
    [L.rCoil * 0.92, L.coreH * 0.92],
    [L.rCoil * 0.92, L.coreH],
    [0, L.coreH]
  ];
  const coreBobbinGeo = makeLatheProfile(coreBaseProfile, 18, null, 36);
  const coreBobbin = markNamedPart(makeMesh('mine_tesla_bobbin', coreBobbinGeo, matDarkSteel));
  coreSlideOffset.add(coreBobbin);
  coreBobbinGeo.dispose();

  const crystalGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.CylinderGeometry(L.rCore * 0.88, L.rCore * 0.88, L.coreH * 0.72, 8)));
  const crystalCore = markNamedPart(makeMesh('mine_emp_plasma_core', crystalGeo, matGlow, false));
  crystalCore.position.set(0, L.coreH * 0.52, 0);
  coreSlideOffset.add(crystalCore);
  crystalGeo.dispose();

  const sleeveGeo = new THREE.CylinderGeometry(L.rCore * 1.18, L.rCore * 1.18, L.coreH * 0.68, 16, 1, true);
  const sleeveMesh = makeMesh('mine_core_glass_sleeve', sleeveGeo, matGlass, false);
  sleeveMesh.position.set(0, L.coreH * 0.52, 0);
  coreSlideOffset.add(sleeveMesh);
  sleeveGeo.dispose();

  const coilRingGeo = new THREE.TorusGeometry(L.rCoil * 0.84, 0.011 * S, 8, 20);
  for (let c = 0; c < 3; c++) {
    const coilRing = makeMesh(`mine_induction_coil_${c + 1}`, coilRingGeo, matCopper);
    coilRing.rotation.x = Math.PI * 0.5;
    coilRing.position.set(0, L.coreH * (0.28 + c * 0.24), 0);
    coreSlideOffset.add(coilRing);
  }
  coilRingGeo.dispose();

  const crownRingGeo = new THREE.TorusGeometry(L.rCoil * 0.96, 0.013 * S, 8, 22);
  const crownRing = markNamedPart(makeMesh('mine_crown_collector', crownRingGeo, matSteel));
  crownRing.rotation.x = Math.PI * 0.5;
  crownRing.position.set(0, L.coreH * 0.95, 0);
  coreSlideOffset.add(crownRing);
  crownRingGeo.dispose();

  const prongPts = [
    [0, 0],
    [0.022 * S, 0.012 * S],
    [0.032 * S, L.coreH * 0.58],
    [0.016 * S, L.coreH * 0.78],
    [0.002 * S, L.coreH * 0.74],
    [0.012 * S, L.coreH * 0.52],
    [0, 0.014 * S]
  ];
  const prongGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(prongPts, 0.014 * S, 0.003 * S, {
    axis: 'x',
    cornerRadius: 0.003 * S,
    bevelSegments: 1
  }));
  const tipGeo = new THREE.OctahedronGeometry(0.013 * S, 0);
  for (let p = 0; p < 4; p++) {
    const ang = p * Math.PI * 0.5;
    const sinA = Math.sin(ang);
    const cosA = Math.cos(ang);
    const prong = makeMesh(`mine_discharge_prong_${p + 1}`, prongGeo, matSteel);
    prong.position.set(sinA * L.rCoil * 0.94, L.coreH * 0.16, cosA * L.rCoil * 0.94);
    prong.rotation.y = ang;
    coreSlideOffset.add(prong);

    const tip = makeMesh(`mine_prong_emitter_${p + 1}`, tipGeo, matGlow, false);
    tip.position.set(sinA * (L.rCoil * 0.94 + 0.016 * S), L.coreH * 0.92, cosA * (L.rCoil * 0.94 + 0.016 * S));
    coreSlideOffset.add(tip);
  }
  prongGeo.dispose();
  tipGeo.dispose();

  // 7. Hinged Upper Emitter Lid (`lid_pivot` at Upper-Rear Rim, Opens Around -X)
  const knuckleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.038 * S, 0.044 * S, 0.008 * S, 1, L.smoothness));
  for (const sx of [-1, 1]) {
    const knuckle = makeMesh(`mine_hinge_knuckle_${sx > 0 ? 'l' : 'r'}`, knuckleGeo, matSteel);
    knuckle.position.set(sx * 0.056 * S, L.lidHingeY + 0.004 * S, L.lidHingeZ - 0.006 * S);
    animGroup.add(knuckle);
  }
  knuckleGeo.dispose();

  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.lidHingeY, L.lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-78, 0] },
    defaultOpenRatio: armAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', {
    rot: [-armAmount * 1.32, 0, 0]
  });

  const capLocalZ = -L.lidHingeZ;
  const lidProfile = [
    [0, 0.002 * S],
    [L.rCap * 0.96, 0.002 * S],
    [L.rCap * 1.02, L.lidCapH * 0.28],
    [L.rCap * 0.92, L.lidCapH * 0.78],
    [L.rCap * 0.72, L.lidCapH],
    [0, L.lidCapH]
  ];
  const lidGeo = bakeConvexEdgeHighlight(makeLatheProfile(lidProfile, 24, null, 34));
  const lidMesh = markNamedPart(makeMesh('mine_emitter_lid', lidGeo, matHull));
  lidMesh.position.set(0, 0, capLocalZ);
  lidOffset.add(lidMesh);
  lidGeo.dispose();

  const finGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.022 * S, 0.028 * S, L.rCap * 0.34, 0.006 * S, 1, L.smoothness));
  for (let f = 0; f < 4; f++) {
    const ang = (f * Math.PI * 0.5) + Math.PI * 0.25;
    const fin = makeMesh(`mine_lid_fin_${f + 1}`, finGeo, matDarkSteel);
    fin.position.set(
      Math.sin(ang) * L.rCap * 0.76,
      L.lidCapH * 0.62,
      capLocalZ + Math.cos(ang) * L.rCap * 0.76
    );
    fin.rotation.y = ang;
    lidOffset.add(fin);
  }
  finGeo.dispose();

  const latchGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.064 * S, 0.036 * S, 0.028 * S, 0.007 * S, 1, L.smoothness));
  const latchMesh = makeMesh('mine_lid_front_latch', latchGeo, matCopper);
  latchMesh.position.set(0, 0.012 * S, capLocalZ + L.rCap * 0.98);
  lidOffset.add(latchMesh);
  latchGeo.dispose();

  // Top-Down Circular EMP Warning Stencil Decal (clipCircle + shape: 'circle')
  const flatTopDiam = L.rCap * 1.44;
  const decalSize = flatTopDiam * 0.86;
  const matTopStencil = makeCanvasDecal('mat_mine_top_stencil', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    const rad = w * 0.46;
    ctx2d.fillStyle = '#1E2530';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rad, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.strokeStyle = '#FF9E2C';
    ctx2d.lineWidth = 10;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rad - 10, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.strokeStyle = '#00E5FF';
    ctx2d.lineWidth = 4;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rad * 0.62, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.fillStyle = '#00E5FF';
    ctx2d.beginPath();
    ctx2d.moveTo(cx + 12, cy - 58);
    ctx2d.lineTo(cx - 26, cy + 4);
    ctx2d.lineTo(cx + 2, cy + 4);
    ctx2d.lineTo(cx - 14, cy + 58);
    ctx2d.lineTo(cx + 28, cy - 8);
    ctx2d.lineTo(cx - 2, cy - 8);
    ctx2d.closePath();
    ctx2d.fill();
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 20px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('EMP', cx, cy + 78, w * 0.52);
  }, {
    width: 256,
    height: 256,
    clipCircle: true,
    roughness: 0.36,
    metalness: 0.18,
    dayEmissive: '#00E5FF',
    dayEmissiveIntensity: 0.12,
    nightEmissive: '#00E5FF',
    nightEmissiveIntensity: 0.72,
    nightUseAccent: true
  });
  mountSurfaceDecal('mine_top_emp_stencil', lidMesh, matTopStencil, [decalSize, decalSize], {
    face: '+y',
    shape: 'circle',
    surfaceOffset: 0.0045 * S,
    parent: lidOffset
  });

  // 8. Standard Hardware Sockets & Analytical Colliders
  addSocket('interior_socket', coreSlideOffset, [0, L.coreH + 0.018 * S, 0], [0, 0, 0], {
    accepts: ['vfx_status', 'vfx_impact', 'pickup']
  });
  addSocket('top_stack', lidOffset, [0, L.lidCapH + 0.010 * S, capLocalZ], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });
  addSocket('slot_1', animGroup, [0, L.footH + L.baseH * 0.50, L.rBody + 0.025 * S], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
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