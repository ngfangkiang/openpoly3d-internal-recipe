// Asset: gravity_inversion_pad | Pack: gameplay_trigger | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: hinge_mechanism | Pivot: bottom-center

export const meta = {
  id: 'gravity_inversion_pad',
  name: 'Gravity Inversion Pad',
  pack: 'gameplay_trigger',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.92,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: [
    'placeable_floor',
    'kinetic_trap_trigger',
    'gravity_inverter',
    'customizable_colorway'
  ],
  sceneTags: ['scifi', 'gravity', 'pad', 'trigger', 'platformer', 'mechanism', 'energy'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Center deck above emitter shutters for standing entities or floor props',
    interior_socket: 'Center of the levitating anti-gravity core for energy relics or status VFX',
    slot_1: 'Upper vertical gravity-field column anchor for inversion beam VFX'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'orbital_white',
      options: ['orbital_white', 'hazard_amber', 'void_obsidian']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    padRadius: {
      type: 'number',
      group: 'proportion',
      default: 0.68,
      min: 0.52,
      max: 0.88,
      step: 0.04
    },
    hasFieldPylons: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    openAmount: {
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
      min: 0.75,
      max: 1.35,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Orbital Inversion Pad',
      values: {
        colorway: 'orbital_white',
        accentColor: '',
        padRadius: 0.68,
        hasFieldPylons: true,
        openAmount: 0.35,
        nightMode: false,
        scale: 1.0
      }
    },
    compact_min: {
      label: 'Flush Floor Trigger',
      values: {
        colorway: 'hazard_amber',
        accentColor: '',
        padRadius: 0.52,
        hasFieldPylons: false,
        openAmount: 0.0,
        nightMode: false,
        scale: 0.8
      }
    },
    grand_max: {
      label: 'Heavy Gravity Beacon',
      values: {
        colorway: 'hazard_amber',
        accentColor: '',
        padRadius: 0.88,
        hasFieldPylons: true,
        openAmount: 0.85,
        nightMode: false,
        scale: 1.25
      }
    },
    night_or_state: {
      label: 'Active Zero-G Surge',
      values: {
        colorway: 'void_obsidian',
        accentColor: '#00E5FF',
        padRadius: 0.72,
        hasFieldPylons: true,
        openAmount: 1.0,
        nightMode: true,
        scale: 1.0
      }
    },
    alt_silhouette: {
      label: 'Low-Profile Cargo Pad',
      values: {
        colorway: 'void_obsidian',
        accentColor: '#FF3B6B',
        padRadius: 0.80,
        hasFieldPylons: false,
        openAmount: 0.65,
        nightMode: false,
        scale: 1.05
      }
    }
  },
  relatedAssets: [
    'kinetic_jump_pad',
    'energy_barrier_emitter',
    'floor_pressure_plate',
    'teleporter_beacon_pad'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeGroup, makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeBeveledExtrude, makeRecessedPanel,
    makeLatheProfile, makeTaperedTube, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, registerMaterialEffect,
    markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['orbital_white', 'hazard_amber', 'void_obsidian'], 'orbital_white');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const padRadius = clamp(options.padRadius, 0.52, 0.88, 0.68);
  const hasFieldPylons = options.hasFieldPylons !== undefined ? Boolean(options.hasFieldPylons) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.35);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, padRadius, hasFieldPylons, openAmount, nightMode, scale: scaleVal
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
    orbital_white: {
      primary: '#E4EAF2',
      trim: '#3B4454',
      rubber: '#282E38',
      metal: '#B4C0CE',
      accent: '#00E5FF',
      secondaryGlow: '#8B5CF6',
      leverGrip: '#E63946'
    },
    hazard_amber: {
      primary: '#D99B26',
      trim: '#343A44',
      rubber: '#232830',
      metal: '#A6B0BD',
      accent: '#FF9E2C',
      secondaryGlow: '#00E5FF',
      leverGrip: '#E63946'
    },
    void_obsidian: {
      primary: '#353D4D',
      trim: '#6A758A',
      rubber: '#1E222B',
      metal: '#D4A24C',
      accent: '#FF3B6B',
      secondaryGlow: '#00E5FF',
      leverGrip: '#00E5FF'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.orbital_white;
  const glowHex = resolveHex(accentColor, pal.accent);

  const S = scaleVal;
  const rPad = padRadius * S;
  const rCollarOut = rPad * 0.88;
  const rWell = rPad * 0.54;
  const rCore = rWell * 0.28;
  const footH = 0.028 * S;
  const baseH = 0.115 * S;
  const collarH = 0.056 * S;
  const baseTopY = footH + baseH;
  const deckTopY = baseTopY + collarH;
  const wellFloorY = baseTopY + 0.012 * S;
  const rDoorHinge = rWell + 0.022 * S;
  const doorThick = 0.026 * S;
  const doorHalfZ = rWell * 0.64;
  const consoleW = Math.min(0.42 * S, rPad * 0.64);
  const consoleH = 0.34 * S;
  const consoleD = 0.22 * S;
  const consoleZ = -(rPad + consoleD * 0.42);
  const pylonH = 0.38 * S;
  const smooth = clamp(roleProfile.smoothness, 2.2, 2.6, 2.4);

  const L = strictLayout({
    S,
    rPad,
    rCollarOut,
    rWell,
    rCore,
    footH,
    baseH,
    collarH,
    baseTopY,
    deckTopY,
    wellFloorY,
    rDoorHinge,
    doorThick,
    doorHalfZ,
    consoleW,
    consoleH,
    consoleD,
    consoleZ,
    pylonH,
    smooth,
    hasFieldPylons: hasFieldPylons ? 1 : 0
  });

  const matPrimary = makeMat('mat_pad_primary', 'primary_surface', {
    color: pal.primary,
    roughness: 0.44,
    metalness: 0.08,
    microTexture: true,
    microKind: 'panel_lines',
    weathering: roleProfile.weatheringPreset
  });
  const matTrim = makeMat('mat_pad_trim', 'secondary_trim', {
    color: pal.trim,
    roughness: 0.56,
    metalness: 0.24,
    weathering: roleProfile.weatheringPreset
  });
  const matRubber = makeMat('mat_pad_rubber', 'stone_mineral', {
    color: pal.rubber,
    roughness: 0.86,
    metalness: 0.02,
    microTexture: true,
    microKind: 'rubber'
  });
  const matMetal = makeMat('mat_pad_metal', 'metal_hardware', {
    color: pal.metal,
    roughness: 0.26,
    metalness: 0.56,
    hdrMetalness: 0.90
  });
  const matLeverGrip = makeMat('mat_lever_grip', 'cloth_accent', {
    color: pal.leverGrip,
    roughness: 0.42,
    metalness: 0.06,
    microTexture: true,
    microKind: 'knurled_grip'
  });
  const matLens = makeMat('mat_emitter_lens', 'glass_clear', {
    color: '#A7E8FF',
    roughness: 0.10,
    metalness: 0.12,
    transparent: true,
    opacity: 0.44,
    depthWrite: false
  });
  const matEnergy = makeMat('mat_gravity_energy', 'emissive_core', {
    color: glowHex,
    roughness: 0.14,
    metalness: 0.10,
    emissive: glowHex,
    emissiveIntensity: nightMode ? 1.55 : 0.34,
    dayEmissive: glowHex,
    dayEmissiveIntensity: 0.34,
    nightEmissive: glowHex,
    nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });
  const matFluxSecondary = makeMat('mat_flux_secondary', 'emissive_core', {
    color: pal.secondaryGlow,
    roughness: 0.16,
    metalness: 0.12,
    emissive: pal.secondaryGlow,
    emissiveIntensity: nightMode ? 1.25 : 0.22,
    dayEmissive: pal.secondaryGlow,
    dayEmissiveIntensity: 0.22,
    nightEmissive: pal.secondaryGlow,
    nightEmissiveIntensity: 1.25
  });

  registerMaterialEffect(matEnergy, {
    pulseHz: 1.15,
    pulseAmpRange: [0.75, 1.35]
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.orbital_white;
    const gHex = rHex(applied.accentColor, p.accent);
    if (matByName.mat_pad_primary) matByName.mat_pad_primary.color.set(p.primary);
    if (matByName.mat_pad_trim) matByName.mat_pad_trim.color.set(p.trim);
    if (matByName.mat_pad_rubber) matByName.mat_pad_rubber.color.set(p.rubber);
    if (matByName.mat_pad_metal) matByName.mat_pad_metal.color.set(p.metal);
    if (matByName.mat_lever_grip) matByName.mat_lever_grip.color.set(p.leverGrip);
    if (matByName.mat_gravity_energy) {
      matByName.mat_gravity_energy.color.set(gHex);
      setDayEmissive(matByName.mat_gravity_energy, gHex, 0.34);
      setNightEmissive(matByName.mat_gravity_energy, gHex, 1.55);
    }
    if (matByName.mat_flux_secondary) {
      matByName.mat_flux_secondary.color.set(p.secondaryGlow);
      setDayEmissive(matByName.mat_flux_secondary, p.secondaryGlow, 0.22);
      setNightEmissive(matByName.mat_flux_secondary, p.secondaryGlow, 1.25);
    }
  });

  const makeOctagonPts = (radius) => {
    const pts = [];
    for (let i = 0; i < 8; i++) {
      const a = Math.PI / 8 + (i * Math.PI) / 4;
      pts.push([Math.cos(a) * radius, Math.sin(a) * radius]);
    }
    return pts;
  };

  const makeCirclePts = (radius, segs) => {
    const pts = [];
    for (let i = 0; i < segs; i++) {
      const a = (i / segs) * Math.PI * 2;
      pts.push([Math.cos(a) * radius, Math.sin(a) * radius]);
    }
    return pts;
  };

  // 1. Primary Octagonal Plinth & Hollow Emitter Collar
  const baseGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    makeOctagonPts(L.rPad), L.baseH, 0.014 * S,
    { axis: 'y', cornerRadius: 0.032 * S, bevelSegments: 2 }
  ));
  const baseMesh = markNamedPart(makeMesh('pad_base_plinth', baseGeo, matPrimary));
  baseMesh.position.set(0, L.footH + L.baseH * 0.5, 0);
  animGroup.add(baseMesh);
  baseGeo.dispose();

  const collarGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    makeOctagonPts(L.rCollarOut), L.collarH, 0.010 * S,
    { axis: 'y', cornerRadius: 0.024 * S, bevelSegments: 2, holes: [makeCirclePts(L.rWell, 24)] }
  ));
  const collarMesh = markNamedPart(makeMesh('pad_emitter_collar', collarGeo, matTrim));
  collarMesh.position.set(0, L.baseTopY + L.collarH * 0.5, 0);
  animGroup.add(collarMesh);
  collarGeo.dispose();

  // Recessed coil floor plate (embedded into base, proud by +0.012*S inside hollow well)
  const wellBedGeo = makeLatheProfile([
    [0, 0],
    [L.rWell - 0.004 * S, 0],
    [L.rWell - 0.004 * S, 0.020 * S],
    [L.rWell * 0.62, 0.024 * S],
    [L.rWell * 0.42, 0.016 * S],
    [0, 0.016 * S]
  ], 24);
  const wellBedMesh = markNamedPart(makeMesh('emitter_well_bed', wellBedGeo, matRubber));
  wellBedMesh.position.set(0, L.baseTopY - 0.008 * S, 0);
  animGroup.add(wellBedMesh);
  wellBedGeo.dispose();

  // Concentric emitter coil ring seated inside the well
  const innerCoilGeo = new THREE.TorusGeometry(L.rWell * 0.74, 0.014 * S, 10, 28);
  const innerCoilMesh = makeMesh('emitter_coil_ring', innerCoilGeo, matEnergy, false);
  innerCoilMesh.rotation.x = Math.PI / 2;
  innerCoilMesh.position.set(0, L.wellFloorY + 0.016 * S, 0);
  animGroup.add(innerCoilMesh);
  innerCoilGeo.dispose();

  // Subtle recessed glass containment lens over the coil bed
  const lensGeo = makeLatheProfile([
    [0, 0],
    [L.rWell * 0.94, 0],
    [L.rWell * 0.94, 0.010 * S],
    [L.rWell * 0.65, 0.018 * S],
    [0, 0.022 * S]
  ], 24);
  const lensMesh = makeMesh('emitter_glass_lens', lensGeo, matLens, false);
  lensMesh.position.set(0, L.wellFloorY + 0.024 * S, 0);
  animGroup.add(lensMesh);
  lensGeo.dispose();

  // Circular gravity-inversion glyph decal on the emitter coil bed
  const matGlyphDecal = makeCanvasDecal('mat_gravity_glyph_decal', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.fillStyle = '#1E2430';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, w * 0.48, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.strokeStyle = glowHex;
    ctx2d.lineWidth = 8;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, w * 0.42, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.strokeStyle = '#E4EAF2';
    ctx2d.lineWidth = 5;
    ctx2d.setLineDash([14, 10]);
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, w * 0.30, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.setLineDash([]);
    ctx2d.fillStyle = glowHex;
    for (let i = 0; i < 3; i++) {
      const yOff = cy - 28 + i * 28;
      ctx2d.beginPath();
      ctx2d.moveTo(cx, yOff - 16);
      ctx2d.lineTo(cx + 26, yOff + 8);
      ctx2d.lineTo(cx + 14, yOff + 8);
      ctx2d.lineTo(cx, yOff - 5);
      ctx2d.lineTo(cx - 14, yOff + 8);
      ctx2d.lineTo(cx - 26, yOff + 8);
      ctx2d.closePath();
      ctx2d.fill();
    }
  }, {
    width: 256,
    height: 256,
    clipCircle: true,
    roughness: 0.32,
    metalness: 0.15,
    dayEmissive: glowHex,
    dayEmissiveIntensity: 0.25,
    nightEmissive: glowHex,
    nightEmissiveIntensity: 1.10,
    nightUseAccent: true
  });
  mountSurfaceDecal('emitter_glyph_decal', wellBedMesh, matGlyphDecal, [L.rWell * 1.12, L.rWell * 1.12], {
    face: '+y',
    shape: 'circle',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // 2. Standard Energy Core Node (`core_pivot`) — Elevates & spins when triggered
  const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.wellFloorY + 0.068 * S, 0], {
    role: 'energy_core',
    kind: 'prismatic_slide',
    order: 'XYZ',
    axes: ['y'],
    limitsMeters: { y: [0, 0.16 * S] },
    defaultOpenRatio: openAmount,
    idleMotion: { spinRpm: 24, spinAxis: 'y', bobAmpMeters: 0.024 * S, bobHz: 0.9 }
  }));
  const coreOffset = makeOffsetGroup(corePivot, 'core_lift_offset', { pos: [0, openAmount * 0.14 * S, 0] });

  const crystalGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rCore, 0)));
  const crystalMesh = markNamedPart(makeMesh('gravity_core_crystal', crystalGeo, matEnergy, false));
  crystalMesh.scale.set(1.0, 1.38, 1.0);
  crystalMesh.userData.allowFloat = true;
  coreOffset.add(crystalMesh);
  crystalGeo.dispose();

  const gimbalGeo = new THREE.TorusGeometry(L.rCore * 1.48, 0.012 * S, 8, 22);
  const gimbalMesh = makeMesh('gravity_core_gimbal', gimbalGeo, matMetal, false);
  gimbalMesh.rotation.x = Math.PI / 2;
  gimbalMesh.userData.allowFloat = true;
  coreOffset.add(gimbalMesh);
  gimbalGeo.dispose();

  const chevronPts = [
    [0, 0.045 * S],
    [0.048 * S, -0.010 * S],
    [0.026 * S, -0.024 * S],
    [0, 0.008 * S],
    [-0.026 * S, -0.024 * S],
    [-0.048 * S, -0.010 * S]
  ];
  const chevronGeo = makeBeveledExtrude(chevronPts, 0.014 * S, 0.003 * S, { axis: 'z', bevelSegments: 1 });
  const chevronMesh = makeMesh('gravity_up_chevron', chevronGeo, matFluxSecondary, false);
  chevronMesh.position.set(0, L.rCore * 1.72, 0);
  chevronMesh.userData.allowFloat = true;
  coreOffset.add(chevronMesh);
  chevronGeo.dispose();

  // 3. Twin Articulated Blast-Shutter Iris Doors (`door_l_pivot` & `door_r_pivot`)
  const doorSpan = L.rDoorHinge - 0.014 * S;
  const openRad = openAmount * 1.15;
  const knuckleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.042 * S, 0.034 * S, L.doorHalfZ * 1.05, 0.008 * S, 2, L.smooth));
  const doorHandleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.026 * S, 0.018 * S, L.doorHalfZ * 0.72, 0.005 * S, 2, L.smooth));

  for (const side of ['l', 'r']) {
    const sgn = side === 'l' ? 1 : -1;
    const doorPivot = markNamedPart(mountPivotAtLocal(`door_${side}_pivot`, animGroup, [sgn * L.rDoorHinge, L.deckTopY, 0], {
      role: 'containment_shutter',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['z'],
      limitsDeg: side === 'l' ? { z: [-72, 0] } : { z: [0, 72] },
      defaultOpenRatio: openAmount
    }));
    const doorOffset = makeOffsetGroup(doorPivot, `door_${side}_offset`, { rot: [0, 0, -sgn * openRad] });

    const dPts = side === 'l'
      ? [
          [0, -L.doorHalfZ * 0.76],
          [-doorSpan * 0.45, -L.doorHalfZ],
          [-doorSpan, -L.doorHalfZ * 0.72],
          [-doorSpan, L.doorHalfZ * 0.72],
          [-doorSpan * 0.45, L.doorHalfZ],
          [0, L.doorHalfZ * 0.76]
        ]
      : [
          [0, -L.doorHalfZ * 0.76],
          [doorSpan * 0.45, -L.doorHalfZ],
          [doorSpan, -L.doorHalfZ * 0.72],
          [doorSpan, L.doorHalfZ * 0.72],
          [doorSpan * 0.45, L.doorHalfZ],
          [0, L.doorHalfZ * 0.76]
        ];
    const leafGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(dPts, L.doorThick, 0.006 * S, {
      axis: 'y', cornerRadius: 0.014 * S, bevelSegments: 2
    }));
    const leafMesh = markNamedPart(makeMesh(`shutter_door_${side}`, leafGeo, matPrimary));
    leafMesh.position.set(0, L.doorThick * 0.5, 0);
    doorOffset.add(leafMesh);
    leafGeo.dispose();

    const rib = makeMesh(`shutter_rib_${side}`, doorHandleGeo, matMetal);
    rib.position.set(-sgn * doorSpan * 0.52, L.doorThick + 0.006 * S, 0);
    doorOffset.add(rib);

    const glowStripGeo = makeRoundedBox(0.014 * S, 0.010 * S, L.doorHalfZ * 0.95, 0.003 * S, 1, 2.2);
    const glowStrip = makeMesh(`shutter_glow_${side}`, glowStripGeo, matEnergy, false);
    glowStrip.position.set(-sgn * (doorSpan - 0.018 * S), L.doorThick + 0.002 * S, 0);
    doorOffset.add(glowStrip);
    glowStripGeo.dispose();

    // Stationary hinge knuckle embedded into collar rim
    const knuckle = makeMesh(`shutter_knuckle_${side}`, knuckleGeo, matMetal);
    knuckle.position.set(sgn * (L.rDoorHinge + 0.016 * S), L.deckTopY - 0.006 * S, 0);
    animGroup.add(knuckle);
  }
  knuckleGeo.dispose();
  doorHandleGeo.dispose();

  // 4. Four Diagonal Stabilizer Anchor Feet + Optional Field Emitter Pylons
  const footGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.16 * S, L.footH + 0.052 * S, 0.19 * S, 0.016 * S, 2, L.smooth, 0.88));
  const footPadGeo = makeRoundedBox(0.14 * S, 0.016 * S, 0.17 * S, 0.006 * S, 1, 2.2);
  const rivetGeo = new THREE.SphereGeometry(0.013 * S, 8, 6);

  for (let i = 0; i < 4; i++) {
    const ang = Math.PI / 4 + i * (Math.PI / 2);
    const ca = Math.cos(ang);
    const sa = Math.sin(ang);
    const footDist = L.rPad * 0.91;
    const fx = ca * footDist;
    const fz = sa * footDist;

    const foot = makeMesh(`pad_anchor_foot_${i + 1}`, footGeo, matTrim);
    foot.position.set(fx, (L.footH + 0.052 * S) * 0.5 + 0.010 * S, fz);
    foot.rotation.y = -ang + Math.PI / 2;
    animGroup.add(foot);

    const pad = makeMesh(`pad_rubber_shoe_${i + 1}`, footPadGeo, matRubber);
    pad.position.set(fx, 0.008 * S, fz);
    pad.rotation.y = -ang + Math.PI / 2;
    animGroup.add(pad);

    const rivet = makeMesh(`pad_corner_rivet_${i + 1}`, rivetGeo, matMetal);
    rivet.position.set(ca * (L.rPad * 0.78), L.deckTopY + 0.006 * S, sa * (L.rPad * 0.78));
    animGroup.add(rivet);

    if (hasFieldPylons) {
      const pylonGroup = makeGroup(`field_pylon_${i + 1}`);
      pylonGroup.position.set(ca * (L.rPad * 0.85), L.baseTopY - 0.012 * S, sa * (L.rPad * 0.85));
      pylonGroup.rotation.y = Math.atan2(-ca, -sa);
      animGroup.add(pylonGroup);

      const postGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.082 * S, L.pylonH, 0.096 * S, 0.014 * S, 2, L.smooth, 0.76));
      const post = makeMesh(`pylon_mast_${i + 1}`, postGeo, matPrimary);
      post.position.set(0, L.pylonH * 0.5, 0);
      post.rotation.x = 0.14;
      pylonGroup.add(post);
      postGeo.dispose();

      const capGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.098 * S, 0.056 * S, 0.125 * S, 0.012 * S, 2, L.smooth));
      const cap = makeMesh(`pylon_emitter_head_${i + 1}`, capGeo, matTrim);
      cap.position.set(0, L.pylonH * 0.96, 0.042 * S);
      cap.rotation.x = 0.28;
      pylonGroup.add(cap);
      capGeo.dispose();

      const finGeo = makeRoundedBox(0.022 * S, L.pylonH * 0.56, 0.022 * S, 0.005 * S, 1, 2.2);
      const fin = makeMesh(`pylon_flux_strip_${i + 1}`, finGeo, matEnergy, false);
      fin.position.set(0, L.pylonH * 0.58, 0.058 * S);
      fin.rotation.x = 0.14;
      pylonGroup.add(fin);
      finGeo.dispose();

      const nozzleGeo = makeLatheProfile([
        [0, 0], [0.028 * S, 0], [0.024 * S, 0.028 * S], [0, 0.028 * S]
      ], 12);
      const nozzle = makeMesh(`pylon_nozzle_${i + 1}`, nozzleGeo, matMetal);
      nozzle.position.set(0, L.pylonH * 0.93, 0.098 * S);
      nozzle.rotation.x = Math.PI / 2 + 0.28;
      pylonGroup.add(nozzle);
      nozzleGeo.dispose();

      makeStrutBetween(
        `pylon_brace_${i + 1}`,
        [0, L.pylonH * 0.34, 0.03 * S],
        [0, 0.012 * S, 0.125 * S],
        [0.016 * S, 0.020 * S],
        matMetal,
        { embed: 0.018 * S, radialSeg: 8, parent: pylonGroup }
      );
    }
  }
  footGeo.dispose();
  footPadGeo.dispose();
  rivetGeo.dispose();

  // 5. Front (+Z) Approach Threshold Ramp & Warning Chevron Decal
  const rampPts = [
    [-L.rPad * 0.36, 0],
    [L.rPad * 0.36, 0],
    [L.rPad * 0.30, 0.14 * S],
    [-L.rPad * 0.30, 0.14 * S]
  ];
  const rampGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(rampPts, 0.058 * S, 0.008 * S, {
    axis: 'y', cornerRadius: 0.012 * S, bevelSegments: 2
  }));
  const rampMesh = markNamedPart(makeMesh('front_entry_threshold', rampGeo, matTrim));
  rampMesh.position.set(0, 0.029 * S, L.rPad - 0.02 * S);
  animGroup.add(rampMesh);
  rampGeo.dispose();

  const treadGeo = makeRoundedBox(L.rPad * 0.48, 0.012 * S, 0.022 * S, 0.004 * S, 1, 2.2);
  for (const [ti, tz] of [0.025, 0.068].entries()) {
    const tread = makeMesh(`front_tread_${ti + 1}`, treadGeo, matRubber);
    tread.position.set(0, 0.058 * S + 0.003 * S, L.rPad + tz * S);
    animGroup.add(tread);
  }
  treadGeo.dispose();

  const matHazardDecal = makeCanvasDecal('mat_hazard_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#252B36';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = '#F2B83B';
    for (let x = -h; x < w + h; x += 42) {
      ctx2d.beginPath();
      ctx2d.moveTo(x, h);
      ctx2d.lineTo(x + 20, h);
      ctx2d.lineTo(x + 20 + h * 0.6, 0);
      ctx2d.lineTo(x + h * 0.6, 0);
      ctx2d.closePath();
      ctx2d.fill();
    }
    ctx2d.fillStyle = '#252B36';
    ctx2d.fillRect(w * 0.24, h * 0.18, w * 0.52, h * 0.64);
    ctx2d.fillStyle = '#FFFFFF';
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('G-INVERT', w * 0.5, h * 0.52, w * 0.46);
  }, { width: 256, height: 64, roughness: 0.42, metalness: 0.08 });
  mountSurfaceDecal('front_hazard_plate', baseMesh, matHazardDecal, [L.rPad * 0.56, 0.068 * S], {
    face: '+z',
    offsetUV: [0, 0.012 * S],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // 6. Rear (-Z) Diagnostic Control Console + Articulated Polarity Lever (`lever_pivot`) + Asymmetric Power Cell
  const consoleGroup = markNamedPart(makeGroup('rear_control_console'));
  animGroup.add(consoleGroup);

  const consoleBodyGeo = makeRecessedPanel(L.consoleW, L.consoleH, L.consoleD, 0.032 * S, 0.030 * S, 0.014 * S, {
    upAxis: '-z'
  });
  const consoleBody = markNamedPart(makeMesh('console_housing', consoleBodyGeo, matTrim));
  consoleBody.position.set(0, L.consoleH * 0.5, L.consoleZ);
  consoleGroup.add(consoleBody);
  consoleBodyGeo.dispose();

  const consoleCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.consoleW * 1.04, 0.036 * S, L.consoleD * 1.04, 0.010 * S, 2, L.smooth));
  const consoleCap = makeMesh('console_top_cap', consoleCapGeo, matPrimary);
  consoleCap.position.set(0, L.consoleH + 0.012 * S, L.consoleZ);
  consoleGroup.add(consoleCap);
  consoleCapGeo.dispose();

  // Dedicated screen backplate inside the -Z recessed bay
  const screenPlateGeo = makeRoundedBox(L.consoleW - 0.072 * S, L.consoleH * 0.48, 0.012 * S, 0.004 * S, 1, 2.2);
  const screenPlate = makeMesh('console_screen_plate', screenPlateGeo, matRubber);
  screenPlate.position.set(0, L.consoleH * 0.62, L.consoleZ - L.consoleD * 0.5 + 0.026 * S);
  consoleGroup.add(screenPlate);
  screenPlateGeo.dispose();

  const matConsoleScreen = makeCanvasDecal('mat_console_screen', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#0D1520';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = glowHex;
    ctx2d.lineWidth = 5;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = glowHex;
    ctx2d.font = 'bold 28px monospace';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText(openAmount > 0.25 ? 'FLUX: -1.0G' : 'STANDBY +1G', w * 0.5, h * 0.36, w - 36);
    ctx2d.fillStyle = '#94A3B8';
    ctx2d.font = 'bold 18px monospace';
    ctx2d.fillText('POLARITY LOCK', w * 0.5, h * 0.68, w - 36);
    ctx2d.fillStyle = '#38BDF8';
    ctx2d.fillRect(28, h * 0.80, (w - 56) * Math.max(0.18, openAmount), 10);
  }, {
    width: 256,
    height: 128,
    transparent: false,
    roughness: 0.18,
    metalness: 0.06,
    dayEmissive: glowHex,
    dayEmissiveIntensity: 0.28,
    nightEmissive: glowHex,
    nightEmissiveIntensity: 1.15,
    nightUseAccent: true
  });
  mountSurfaceDecal('console_telemetry_screen', screenPlate, matConsoleScreen, [L.consoleW - 0.088 * S, L.consoleH * 0.42], {
    face: '-z',
    surfaceOffset: 0.0045 * S,
    parent: consoleGroup
  });

  // Twin heavy structural conduits bridging console into the octagonal base
  for (const sx of [-1, 1]) {
    makeStrutBetween(
      `console_conduit_${sx > 0 ? 'l' : 'r'}`,
      [sx * L.consoleW * 0.32, 0.075 * S, L.consoleZ + L.consoleD * 0.35],
      [sx * L.consoleW * 0.36, 0.082 * S, -L.rPad * 0.78],
      [0.024 * S, 0.026 * S],
      matMetal,
      { embed: 0.022 * S, radialSeg: 10, parent: consoleGroup }
    );
  }

  // Articulated Polarity Override Lever on +X side of console (`lever_pivot`)
  const leverHubGeo = makeLatheProfile([
    [0, 0], [0.032 * S, 0], [0.032 * S, 0.028 * S], [0.022 * S, 0.038 * S], [0, 0.038 * S]
  ], 14);
  const leverHub = makeMesh('lever_mount_hub', leverHubGeo, matMetal);
  leverHub.rotation.z = -Math.PI / 2;
  leverHub.position.set(L.consoleW * 0.5 - 0.008 * S, L.consoleH * 0.62, L.consoleZ);
  consoleGroup.add(leverHub);
  leverHubGeo.dispose();

  const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', consoleGroup, [L.consoleW * 0.5 + 0.024 * S, L.consoleH * 0.62, L.consoleZ], {
    role: 'polarity_lever',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-40, 40] },
    defaultOpenRatio: openAmount
  }));
  const leverOffset = makeOffsetGroup(leverPivot, 'lever_state_offset', {
    rot: [(0.5 - openAmount) * 1.15, 0, 0]
  });

  const leverArmGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.018 * S, 0.145 * S, 0.022 * S, 0.006 * S, 2, L.smooth));
  const leverArm = makeMesh('polarity_lever_arm', leverArmGeo, matMetal);
  leverArm.position.set(0.008 * S, 0.068 * S, 0);
  leverOffset.add(leverArm);
  leverArmGeo.dispose();

  const leverHandleGeo = makeLatheProfile([
    [0, -0.044 * S],
    [0.018 * S, -0.044 * S],
    [0.022 * S, -0.030 * S],
    [0.022 * S, 0.030 * S],
    [0.018 * S, 0.044 * S],
    [0, 0.044 * S]
  ], 14);
  const leverHandle = markNamedPart(makeMesh('polarity_lever_grip', leverHandleGeo, matLeverGrip));
  leverHandle.rotation.z = -Math.PI / 2;
  leverHandle.position.set(0.032 * S, 0.136 * S, 0);
  leverOffset.add(leverHandle);
  leverHandleGeo.dispose();

  // Asymmetric Side Flux Capacitor Canister + Cable on -X side of rear console
  const capX = -(L.consoleW * 0.5 + 0.085 * S);
  const capZ = L.consoleZ + 0.02 * S;
  const canisterGeo = makeLatheProfile([
    [0, 0],
    [0.062 * S, 0],
    [0.066 * S, 0.025 * S],
    [0.058 * S, 0.036 * S],
    [0.058 * S, 0.21 * S],
    [0.066 * S, 0.22 * S],
    [0.060 * S, 0.255 * S],
    [0.034 * S, 0.275 * S],
    [0, 0.275 * S]
  ], 16);
  const canisterMesh = markNamedPart(makeMesh('flux_capacitor_canister', canisterGeo, matPrimary));
  canisterMesh.position.set(capX, 0, capZ);
  consoleGroup.add(canisterMesh);
  canisterGeo.dispose();

  const canisterRingGeo = new THREE.TorusGeometry(0.061 * S, 0.008 * S, 8, 18);
  const canisterRing = makeMesh('capacitor_glow_ring', canisterRingGeo, matFluxSecondary, false);
  canisterRing.rotation.x = Math.PI / 2;
  canisterRing.position.set(capX, 0.13 * S, capZ);
  consoleGroup.add(canisterRing);
  canisterRingGeo.dispose();

  const cableGeo = makeTaperedTube([
    [capX, 0.25 * S, capZ],
    [capX - 0.02 * S, 0.29 * S, capZ + 0.09 * S],
    [capX + 0.06 * S, 0.19 * S, -L.rPad * 0.88],
    [capX + 0.10 * S, 0.11 * S, -L.rPad * 0.78]
  ], 0.015 * S, 16, 8);
  const cableMesh = makeMesh('capacitor_power_cable', cableGeo, matRubber);
  consoleGroup.add(cableMesh);
  cableGeo.dispose();

  makeStrutBetween(
    'capacitor_clamp_brace',
    [capX + 0.045 * S, 0.12 * S, capZ],
    [-L.consoleW * 0.45, 0.12 * S, L.consoleZ],
    [0.016 * S, 0.016 * S],
    matMetal,
    { embed: 0.016 * S, radialSeg: 8, parent: consoleGroup }
  );

  // 7. Standard Sockets & Analytical Colliders
  addSocket('top_stack', animGroup, [0, L.deckTopY + 0.02 * S, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup', 'vfx_status']
  });
  addSocket('interior_socket', coreOffset, [0, 0, 0], [0, 0, 0], {
    accepts: ['pickup', 'vfx_status']
  });
  addSocket('slot_1', animGroup, [0, L.deckTopY + 0.36 * S, 0], [0, 0, 0], {
    accepts: ['vfx_status', 'vfx_thruster']
  });

  addAutoCollider([baseMesh, collarMesh, rampMesh], {
    name: 'col_gravity_pad_base',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(consoleGroup, {
    name: 'col_gravity_pad_console',
    type: 'box',
    parentNode: animGroup,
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