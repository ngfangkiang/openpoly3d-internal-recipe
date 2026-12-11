// Asset: space_plant_bay | Pack: space_pack | OpenPoly3D V1.0 Recipe
// Archetype: hero_vehicle_mech (16C_precision_machinery) | Rig: rotary_mechanism
// Features: Recessed hydroponic trough, orbital misting rotor, hinged bio-dome shield, telemetry console, side nutrient pump

export const meta = {
  id: 'space_plant_bay',
  name: 'Space Plant Bay',
  pack: 'space_pack',
  archetype: 'hero_vehicle_mech',
  subArchetype: '16C_precision_machinery',
  rigClass: 'rotary_mechanism',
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
  affordances: ['rotary_machinery', 'pipe_ports', 'interactive_canopy', 'customizable_colorway'],
  sceneTags: ['space', 'hydroponics', 'plant', 'bay', 'scifi', 'botany', 'machinery'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    port_a: 'Left rear coolant and nutrient manifold flange for station piping',
    port_b: 'Right rear coolant and nutrient manifold flange for station piping',
    interior_socket: 'Center hydroponic bed anchor for specimen pods or status VFX'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'orbital_white',
      options: ['orbital_white', 'mars_colony', 'deep_void']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    podCount: {
      type: 'number',
      group: 'structure',
      default: 3,
      min: 2,
      max: 4,
      step: 1
    },
    hasNutrientPump: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    canopyOpen: {
      type: 'number',
      group: 'state',
      default: 0.2,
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
      min: 0.85,
      max: 1.2,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Orbital White Bio-Bay',
      values: { colorway: 'orbital_white', accentColor: '', podCount: 3, hasNutrientPump: true, canopyOpen: 0.2, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Mars Pod',
      values: { colorway: 'mars_colony', accentColor: '', podCount: 2, hasNutrientPump: false, canopyOpen: 0.0, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Grand 4-Pod Hydro-Bay',
      values: { colorway: 'deep_void', accentColor: '', podCount: 4, hasNutrientPump: true, canopyOpen: 0.7, nightMode: false, scale: 1.2 }
    },
    night_or_state: {
      label: 'Night UV Grow Cycle',
      values: { colorway: 'deep_void', accentColor: '#00E5FF', podCount: 3, hasNutrientPump: true, canopyOpen: 0.5, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Open Mars Nursery',
      values: { colorway: 'mars_colony', accentColor: '#FF9E2C', podCount: 4, hasNutrientPump: false, canopyOpen: 0.9, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'orbital_oxygen_scrubber',
    'lunar_cargo_rover',
    'space_cryo_pod',
    'solar_array_pylon'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, clampInt, pick, resolveHex, rand, strictLayout,
    inferHeroMechVehicleRoleProfile,
    makeMat, makeMesh, makeOffsetGroup, mountPivotAtLocal, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeCogPoints, makeBeveledExtrude,
    makeLatheProfile, makeTaperedTube, makeCurvedPatch, makeSmoothBlob,
    makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['orbital_white', 'mars_colony', 'deep_void'], 'orbital_white');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const podCount = clampInt(options.podCount, 2, 4, 3);
  const hasNutrientPump = options.hasNutrientPump !== undefined ? Boolean(options.hasNutrientPump) : true;
  const canopyOpen = clamp(options.canopyOpen, 0.0, 1.0, 0.2);
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.85, 1.2, 1.0);

  setAppliedOptions({ colorway, accentColor, podCount, hasNutrientPump, canopyOpen, nightMode, scale: S });

  const roleProfile = inferHeroMechVehicleRoleProfile({
    id: meta.id,
    name: meta.name,
    pack: meta.pack,
    subArchetype: meta.subArchetype,
    rigClass: meta.rigClass,
    sceneTags: meta.sceneTags,
    colorway
  });

  const PALETTES = {
    orbital_white: {
      hull: '#DCE4EC', frame: '#3A414A', metal: '#B8C4D0', brass: '#D4A24C',
      base: '#252A32', foliage: '#45A852', stem: '#2E6F40', glow: '#00E5FF', glass: '#8FD3F4'
    },
    mars_colony: {
      hull: '#D47B4A', frame: '#3C3532', metal: '#C4B7A6', brass: '#E2A94B',
      base: '#2A2524', foliage: '#58B34C', stem: '#36753B', glow: '#FF9E2C', glass: '#A8E0F0'
    },
    deep_void: {
      hull: '#38465C', frame: '#222834', metal: '#98AABF', brass: '#D4A24C',
      base: '#1B1F27', foliage: '#3BC48A', stem: '#226E5A', glow: '#FF3B6B', glass: '#7CC6F2'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.orbital_white;
  const glowHex = resolveHex(accentColor, pal.glow);

  const bayW = (1.16 + (podCount - 2) * 0.16) * S;
  const bayD = 0.78 * S;
  const plinthH = 0.16 * S;
  const troughH = 0.44 * S;
  const gantryH = 1.48 * S;
  const gantryTopY = plinthH + gantryH;
  const rearSpineZ = -bayD * 0.5 - 0.09 * S;
  const portY = plinthH + 0.54 * S;
  const rRotor = 0.24 * S;
  const rotorY = gantryTopY - 0.11 * S;
  const canopyHingeY = gantryTopY - 0.03 * S;
  const canopyHingeZ = 0.18 * S;
  const rCog = 0.11 * S;
  const rTank = 0.125 * S;
  const rDial = 0.056 * S;

  const L = strictLayout({
    S, bayW, bayD, plinthH, troughH, gantryH, gantryTopY, rearSpineZ,
    portY, rRotor, rotorY, canopyHingeY, canopyHingeZ, rCog, rTank, rDial,
    podCount, hasNutrientPump
  });

  const smoothVal = roleProfile ? roleProfile.smoothness : 2.5;
  const matBase = makeMat('mat_bay_base', 'stone_mineral', { color: pal.base, roughness: 0.88, metalness: 0.04 });
  const matSoil = makeMat('mat_bay_soil', 'stone_mineral', { color: '#2E2622', roughness: 0.91, metalness: 0.02 });
  const matHull = makeMat('mat_bay_hull', 'primary_surface', {
    color: pal.hull, roughness: 0.44, metalness: 0.14, microKind: 'panel_lines'
  });
  const matFrame = makeMat('mat_bay_frame', 'secondary_trim', {
    color: pal.frame, roughness: 0.36, metalness: 0.50, hdrMetalness: 0.84
  });
  const matMetal = makeMat('mat_bay_metal', 'metal_hardware', {
    color: pal.metal, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
  });
  const matRotor = makeMat('mat_bay_rotor', 'metal_hardware', {
    color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90, aoAxis: 'radial_y'
  });
  const matGear = makeMat('mat_bay_gear', 'metal_hardware', {
    color: pal.brass, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92, aoAxis: 'radial_z'
  });
  const matFoliage = makeMat('mat_bay_foliage', 'organic_skin', {
    color: pal.foliage, roughness: 0.56, metalness: 0.02
  });
  const matStem = makeMat('mat_bay_stem', 'wood_natural', {
    color: pal.stem, roughness: 0.72, metalness: 0.02
  });
  const matGlass = makeMat('mat_bay_glass', 'glass_clear', {
    color: pal.glass, roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.34, depthWrite: false, side: THREE.FrontSide
  });
  const matGlow = makeMat('mat_bay_glow', 'emissive_core', {
    color: glowHex, roughness: 0.12, metalness: 0.08,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.28,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.orbital_white;
    const g = rHex(applied.accentColor, p.glow);
    if (matByName.mat_bay_hull) matByName.mat_bay_hull.color.set(p.hull);
    if (matByName.mat_bay_frame) matByName.mat_bay_frame.color.set(p.frame);
    if (matByName.mat_bay_metal) matByName.mat_bay_metal.color.set(p.metal);
    if (matByName.mat_bay_rotor) matByName.mat_bay_rotor.color.set(p.brass);
    if (matByName.mat_bay_gear) matByName.mat_bay_gear.color.set(p.brass);
    if (matByName.mat_bay_base) matByName.mat_bay_base.color.set(p.base);
    if (matByName.mat_bay_foliage) matByName.mat_bay_foliage.color.set(p.foliage);
    if (matByName.mat_bay_stem) matByName.mat_bay_stem.color.set(p.stem);
    if (matByName.mat_bay_glass) matByName.mat_bay_glass.color.set(p.glass);
    if (matByName.mat_bay_glow) {
      matByName.mat_bay_glow.color.set(g);
      setDayEmissive(matByName.mat_bay_glow, g, 0.28);
      setNightEmissive(matByName.mat_bay_glow, g, 1.45);
    }
  });

  const plinthGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bayW + 0.18 * S, L.plinthH, L.bayD + 0.14 * S, 0.028 * S, 2, smoothVal));
  const plinthMesh = markNamedPart(makeMesh('bay_plinth', plinthGeo, matBase));
  plinthMesh.position.set(0, L.plinthH * 0.5, -0.02 * S);
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  const footGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, 0.042 * S, 0.14 * S, 0.010 * S, 1, 2.6));
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const foot = makeMesh(`bay_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matFrame);
      foot.position.set(sx * (L.bayW * 0.5 + 0.03 * S), L.plinthH + 0.012 * S, sz * (L.bayD * 0.5 - 0.01 * S));
      animGroup.add(foot);
    }
  }
  footGeo.dispose();

  const chassisGeo = makeRecessedPanel(L.bayW, L.troughH, L.bayD, 0.068 * S, L.troughH * 0.68, 0.018 * S, { upAxis: '+y' });
  const chassisMesh = markNamedPart(makeMesh('bay_chassis', chassisGeo, matHull));
  chassisMesh.position.set(0, L.plinthH + L.troughH * 0.5 - 0.008 * S, 0);
  animGroup.add(chassisMesh);
  chassisGeo.dispose();

  const soilGeo = makeRoundedBox(L.bayW - 0.15 * S, 0.08 * S, L.bayD - 0.15 * S, 0.014 * S, 1, 2.4);
  const soilMesh = markNamedPart(makeMesh('bay_substrate', soilGeo, matSoil));
  soilMesh.position.set(0, L.plinthH + L.troughH * 0.38, 0);
  animGroup.add(soilMesh);
  soilGeo.dispose();

  const matFrontStencil = makeCanvasDecal('mat_bay_front_stencil', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#222834';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = '#FF9E2C';
    for (let i = -2; i < 10; i++) {
      ctx2d.beginPath();
      ctx2d.moveTo(i * 40, h);
      ctx2d.lineTo(i * 40 + 20, h);
      ctx2d.lineTo(i * 40 + 36, h - 18);
      ctx2d.lineTo(i * 40 + 16, h - 18);
      ctx2d.closePath();
      ctx2d.fill();
    }
    ctx2d.fillStyle = '#DCE4EC';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('BIO-HYDRO BAY 04', w * 0.5, 48, w - 28);
  }, { width: 320, height: 96, roughness: 0.42, metalness: 0.18 });
  mountSurfaceDecal('bay_front_stencil', chassisMesh, matFrontStencil, [0.46 * S, 0.135 * S], {
    face: '+z', offsetUV: [0, -0.02 * S], surfaceOffset: 0.005 * S, parent: animGroup
  });

  const spineW = L.bayW * 0.82;
  const spineGeo = bakeConvexEdgeHighlight(makeRoundedBox(spineW, L.gantryH - 0.06 * S, 0.22 * S, 0.03 * S, 2, smoothVal));
  const spineMesh = markNamedPart(makeMesh('bay_rear_spine', spineGeo, matFrame));
  spineMesh.position.set(0, L.plinthH + (L.gantryH - 0.06 * S) * 0.5 - 0.01 * S, L.rearSpineZ);
  animGroup.add(spineMesh);
  spineGeo.dispose();

  const finGeo = makeRoundedBox(spineW * 0.72, 0.032 * S, 0.06 * S, 0.008 * S, 1, 2.5);
  for (let f = 0; f < 4; f++) {
    const fin = makeMesh(`bay_cooling_fin_${f + 1}`, finGeo, matMetal);
    fin.position.set(0, L.plinthH + 0.34 * S + f * 0.24 * S, L.rearSpineZ - 0.125 * S);
    animGroup.add(fin);
  }
  finGeo.dispose();

  const tankGeo = makeLatheProfile([
    [0, 0], [L.rTank * 0.72, 0], [L.rTank, 0.05 * S],
    [L.rTank, 0.62 * S], [L.rTank * 0.72, 0.68 * S], [0.04 * S, 0.68 * S], [0.04 * S, 0.74 * S], [0, 0.74 * S]
  ], 14);
  const tankX = spineW * 0.28;
  const tankMesh = markNamedPart(makeMesh('bay_o2_tank', tankGeo, matHull));
  tankMesh.position.set(tankX, L.plinthH + 0.18 * S, L.rearSpineZ - 0.16 * S);
  animGroup.add(tankMesh);
  tankGeo.dispose();

  const strapGeo = new THREE.TorusGeometry(L.rTank + 0.008 * S, 0.012 * S, 8, 16);
  strapGeo.rotateX(Math.PI * 0.5);
  for (const [si, sy] of [[1, 0.34 * S], [2, 0.66 * S]]) {
    const strap = makeMesh(`bay_tank_strap_${si}`, strapGeo, matMetal);
    strap.position.set(tankX, L.plinthH + sy, L.rearSpineZ - 0.16 * S);
    animGroup.add(strap);
  }
  strapGeo.dispose();

  const matRearStencil = makeCanvasDecal('mat_bay_rear_stencil', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#1B2029';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#E8EEF5';
    ctx2d.font = 'bold 28px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('O2 MANIFOLD', w * 0.5, 48, w - 24);
    ctx2d.fillStyle = '#FF9E2C';
    ctx2d.font = 'bold 22px sans-serif';
    ctx2d.fillText('PRESSURIZED', w * 0.5, 82, w - 24);
  }, { width: 256, height: 112, roughness: 0.44, metalness: 0.16 });
  mountSurfaceDecal('bay_rear_stencil', spineMesh, matRearStencil, [0.34 * S, 0.15 * S], {
    face: '-z', offsetUV: [-0.20 * S, 0.24 * S], surfaceOffset: 0.005 * S, parent: animGroup
  });

  const flangeGeo = makeLatheProfile([
    [0, 0], [0.065 * S, 0], [0.115 * S, 0], [0.115 * S, 0.032 * S],
    [0.088 * S, 0.032 * S], [0.088 * S, 0.15 * S], [0, 0.15 * S]
  ], 14);
  const portX = spineW * 0.5 + 0.14 * S;
  for (const sgn of [-1, 1]) {
    const flange = makeMesh(`bay_pipe_flange_${sgn > 0 ? 'l' : 'r'}`, flangeGeo, matMetal);
    flange.rotation.z = -sgn * Math.PI * 0.5;
    flange.position.set(sgn * (spineW * 0.5 - 0.01 * S), L.portY, L.rearSpineZ);
    animGroup.add(flange);
  }
  flangeGeo.dispose();

  const pillarGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, L.gantryH, 0.18 * S, 0.022 * S, 2, smoothVal));
  for (const sgn of [-1, 1]) {
    const pillar = markNamedPart(makeMesh(`bay_pillar_${sgn > 0 ? 'l' : 'r'}`, pillarGeo, matHull));
    pillar.position.set(sgn * (L.bayW * 0.5 + 0.045 * S), L.plinthH + L.gantryH * 0.5 - 0.01 * S, -0.02 * S);
    animGroup.add(pillar);
  }
  pillarGeo.dispose();

  const crownGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bayW + 0.22 * S, 0.15 * S, 0.46 * S, 0.032 * S, 2, smoothVal));
  const crownMesh = markNamedPart(makeMesh('bay_gantry_crown', crownGeo, matHull));
  crownMesh.position.set(0, L.gantryTopY, -0.02 * S);
  animGroup.add(crownMesh);
  crownGeo.dispose();

  const louverGeo = makeRoundedBox(L.bayW * 0.72, 0.028 * S, 0.068 * S, 0.008 * S, 1, 2.6);
  for (let i = 0; i < 3; i++) {
    const louver = makeMesh(`bay_crown_louver_${i + 1}`, louverGeo, matFrame);
    louver.position.set(0, L.gantryTopY + 0.082 * S, (-0.12 + i * 0.10) * S);
    animGroup.add(louver);
  }
  louverGeo.dispose();

  const growBarGeo = makeRoundedBox(L.bayW * 0.34, 0.026 * S, 0.07 * S, 0.008 * S, 1, 2.4);
  for (const sgn of [-1, 1]) {
    const growBar = makeMesh(`bay_grow_light_${sgn > 0 ? 'l' : 'r'}`, growBarGeo, matGlow, false);
    growBar.position.set(sgn * (L.bayW * 0.28), L.gantryTopY - 0.082 * S, 0.04 * S);
    animGroup.add(growBar);
  }
  growBarGeo.dispose();

  const beaconBaseGeo = makeLatheProfile([[0, 0], [0.065 * S, 0], [0.065 * S, 0.032 * S], [0.048 * S, 0.052 * S], [0, 0.052 * S]], 12);
  const beaconBase = makeMesh('bay_beacon_base', beaconBaseGeo, matFrame);
  beaconBase.position.set(-L.bayW * 0.36, L.gantryTopY + 0.072 * S, 0.06 * S);
  const beaconOrb = makeMesh('bay_status_beacon', new THREE.SphereGeometry(0.048 * S, 10, 8), matGlow, false);
  beaconOrb.position.set(-L.bayW * 0.36, L.gantryTopY + 0.132 * S, 0.06 * S);
  animGroup.add(beaconBase, beaconOrb);
  beaconBaseGeo.dispose();

  const rotorPivot = markNamedPart(mountPivotAtLocal('rotor_pivot', animGroup, [0, L.rotorY, 0.04 * S], {
    role: 'vfx_spinner',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-360, 360] },
    idleMotion: { spinRpm: 20, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
  }));

  const rotorHubGeo = makeLatheProfile([
    [0, -0.055 * S], [0.055 * S, -0.055 * S], [0.072 * S, -0.02 * S],
    [0.072 * S, 0.04 * S], [0.042 * S, 0.065 * S], [0, 0.065 * S]
  ], 14);
  rotorPivot.add(markNamedPart(makeMesh('bay_rotor_hub', rotorHubGeo, matRotor)));
  rotorHubGeo.dispose();

  const rotorRingGeo = new THREE.TorusGeometry(L.rRotor, 0.014 * S, 8, 22);
  rotorRingGeo.rotateX(Math.PI * 0.5);
  rotorPivot.add(makeMesh('bay_rotor_ring', rotorRingGeo, matRotor));
  rotorRingGeo.dispose();

  const armGeo = makeRoundedBox(0.036 * S, 0.022 * S, L.rRotor * 0.94, 0.006 * S, 1, 2.5);
  for (let a = 0; a < 3; a++) {
    const ang = (a * Math.PI * 2) / 3;
    const arm = makeMesh(`bay_rotor_arm_${a + 1}`, armGeo, matRotor);
    arm.position.set(Math.sin(ang) * L.rRotor * 0.48, 0, Math.cos(ang) * L.rRotor * 0.48);
    arm.rotation.y = ang;
    rotorPivot.add(arm);
  }
  armGeo.dispose();

  const canopyPivot = markNamedPart(mountPivotAtLocal('canopy_pivot', animGroup, [0, L.canopyHingeY, L.canopyHingeZ], {
    role: 'canopy_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-68, 0] },
    defaultOpenRatio: canopyOpen
  }));
  const canopyOffset = makeOffsetGroup(canopyPivot, 'canopy_open_offset', { rot: [-canopyOpen * 1.15, 0, 0] });

  const shieldW = L.bayW - 0.08 * S;
  const shieldH = 0.88 * S;
  const shieldGlassGeo = makeCurvedPatch(shieldW, shieldH, 0.016 * S, 0.14, 0.22, { segX: 14, segY: 12 });
  const shieldGlass = markNamedPart(makeMesh('bay_canopy_glass', shieldGlassGeo, matGlass, false));
  shieldGlass.position.set(0, -shieldH * 0.52, 0.19 * S);
  canopyOffset.add(shieldGlass);
  shieldGlassGeo.dispose();

  const railGeo = makeRoundedBox(0.032 * S, shieldH * 0.96, 0.036 * S, 0.008 * S, 1, 2.5);
  for (const sgn of [-1, 1]) {
    const rail = makeMesh(`bay_canopy_rail_${sgn > 0 ? 'l' : 'r'}`, railGeo, matFrame);
    rail.position.set(sgn * (shieldW * 0.5), -shieldH * 0.52, 0.17 * S);
    canopyOffset.add(rail);
  }
  railGeo.dispose();

  const handleGeo = makeRoundedBox(0.24 * S, 0.032 * S, 0.044 * S, 0.010 * S, 1, 2.6);
  const handleMesh = makeMesh('bay_canopy_handle', handleGeo, matMetal);
  handleMesh.position.set(0, -shieldH * 0.94, 0.22 * S);
  canopyOffset.add(handleMesh);
  handleGeo.dispose();

  const consoleX = L.bayW * 0.5 + 0.16 * S;
  const consoleY = L.plinthH + 0.72 * S;
  const consoleArm = makeStrutBetween(
    'bay_console_arm',
    [L.bayW * 0.5 + 0.06 * S, consoleY, 0.02 * S],
    [consoleX, consoleY, 0.09 * S],
    0.026 * S, matFrame, { embed: 0.02 * S, parent: animGroup }
  );
  const consoleGeo = makeRecessedPanel(0.24 * S, 0.20 * S, 0.075 * S, 0.022 * S, 0.018 * S, 0.010 * S, { upAxis: '+z' });
  const consoleMesh = markNamedPart(makeMesh('bay_console_housing', consoleGeo, matFrame));
  consoleMesh.position.set(consoleX, consoleY, 0.10 * S);
  animGroup.add(consoleMesh);
  consoleGeo.dispose();

  const matScreenDecal = makeCanvasDecal('mat_bay_screen_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#0D1824';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = glowHex;
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = glowHex;
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.fillText('O2  98.4%', 26, 62, w - 52);
    ctx2d.fillStyle = '#7CE89A';
    ctx2d.font = 'bold 28px sans-serif';
    ctx2d.fillText('H2O NOMINAL', 26, 112, w - 52);
    ctx2d.fillStyle = '#FF9E2C';
    ctx2d.fillRect(26, 140, w * 0.62, 22);
    ctx2d.strokeStyle = '#DCE4EC';
    ctx2d.lineWidth = 3;
    ctx2d.strokeRect(26, 140, w - 52, 22);
  }, {
    width: 256, height: 200, transparent: false, roughness: 0.18, metalness: 0.05,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.32,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.35, nightUseAccent: true
  });
  mountSurfaceDecal('bay_console_screen', consoleMesh, matScreenDecal, [0.185 * S, 0.145 * S], {
    face: '+z', insideRecess: true, recessDepth: 0.016 * S, surfaceOffset: 0.004 * S, parent: animGroup
  });

  const dialBezelGeo = makeLatheProfile([
    [0, 0], [L.rDial, 0], [L.rDial, 0.032 * S], [L.rDial * 0.86, 0.036 * S], [0, 0.036 * S]
  ], 16);
  dialBezelGeo.rotateX(Math.PI * 0.5);
  const dialBezel = makeMesh('bay_dial_bezel', dialBezelGeo, matMetal);
  dialBezel.position.set(consoleX, consoleY - 0.16 * S, 0.08 * S);
  animGroup.add(dialBezel);
  dialBezelGeo.dispose();

  const matDialDecal = makeCanvasDecal('mat_bay_dial_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#141A24';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#DCE4EC';
    ctx2d.lineWidth = 10;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, w * 0.40, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.strokeStyle = '#FF9E2C';
    ctx2d.lineWidth = 12;
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.5, h * 0.5);
    ctx2d.lineTo(w * 0.74, h * 0.28);
    ctx2d.stroke();
  }, { width: 256, height: 256, clipCircle: true, roughness: 0.22, metalness: 0.10 });
  mountSurfaceDecal('bay_dial_face', dialBezel, matDialDecal, [L.rDial * 1.56, L.rDial * 1.56], {
    face: '+z', shape: 'circle', surfaceOffset: 0.0045 * S, parent: animGroup
  });

  const podCupGeo = makeLatheProfile([
    [0, 0], [0.095 * S, 0], [0.118 * S, 0.12 * S], [0.128 * S, 0.145 * S], [0.092 * S, 0.145 * S], [0, 0.12 * S]
  ], 14);
  const leafGeo = makeCurvedPatch(0.11 * S, 0.20 * S, 0.012 * S, 0.35, 0.55, { segX: 6, segY: 8, oval: 0.85 });
  const budGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.032 * S, 0)));

  const usableSpan = L.bayW - 0.38 * S;
  const bedY = L.plinthH + L.troughH * 0.42;
  for (let i = 0; i < L.podCount; i++) {
    const t = L.podCount === 1 ? 0.5 : i / (L.podCount - 1);
    const px = (-0.5 + t) * usableSpan;
    const pz = (i % 2 === 0 ? 0.04 : -0.05) * S;

    const cup = makeMesh(`bay_plant_cup_${i + 1}`, podCupGeo, matHull);
    cup.position.set(px, bedY, pz);
    animGroup.add(cup);

    const stemH = (0.28 + (i % 2) * 0.06) * S;
    const stemGeo = makeTaperedTube(
      [[0, 0, 0], [(rand() - 0.5) * 0.03 * S, stemH * 0.5, (rand() - 0.5) * 0.03 * S], [0, stemH, 0]],
      [0.028 * S, 0.022 * S, 0.015 * S], 6, 8
    );
    const stem = makeMesh(`bay_plant_stem_${i + 1}`, stemGeo, matStem);
    stem.position.set(px, bedY + 0.11 * S, pz);
    animGroup.add(stem);
    stemGeo.dispose();

    for (let lf = 0; lf < 4; lf++) {
      const ang = (lf * Math.PI * 0.5) + i * 0.45 + (rand() - 0.5) * 0.2;
      const leaf = makeMesh(`bay_plant_leaf_${i + 1}_${lf + 1}`, leafGeo, matFoliage);
      leaf.position.set(px + Math.sin(ang) * 0.07 * S, bedY + 0.11 * S + stemH * 0.72, pz + Math.cos(ang) * 0.07 * S);
      leaf.rotation.set(0.65 + (rand() - 0.5) * 0.14, ang, (rand() - 0.5) * 0.12);
      animGroup.add(leaf);
    }

    const bud = makeMesh(`bay_plant_bud_${i + 1}`, budGeo, matGlow, false);
    bud.position.set(px, bedY + 0.12 * S + stemH, pz);
    animGroup.add(bud);
  }
  podCupGeo.dispose();
  leafGeo.dispose();
  budGeo.dispose();

  if (L.hasNutrientPump) {
    const pumpX = -(L.bayW * 0.5 + 0.20 * S);
    const pumpY = L.plinthH + 0.25 * S;
    const pumpGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.22 * S, 0.36 * S, 0.28 * S, 0.026 * S, 2, smoothVal));
    const pumpBody = markNamedPart(makeMesh('bay_pump_housing', pumpGeo, matFrame));
    pumpBody.position.set(pumpX, pumpY, -0.02 * S);
    animGroup.add(pumpBody);
    pumpGeo.dispose();

    const gearPivot = markNamedPart(mountPivotAtLocal('gear_pivot', animGroup, [pumpX, pumpY + 0.02 * S, 0.15 * S], {
      role: 'pump_impeller',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['z'],
      limitsDeg: { z: [-360, 360] },
      idleMotion: { spinRpm: 14, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
    }));
    const cogGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(makeCogPoints(10, L.rCog, L.rCog * 0.76, 0.46), 0.055 * S, 0.008 * S, { axis: 'z', bevelSegments: 1 }));
    gearPivot.add(markNamedPart(makeMesh('bay_pump_cog', cogGeo, matGear)));
    cogGeo.dispose();

    const sightGlassGeo = makeLatheProfile([
      [0, 0], [0.068 * S, 0], [0.068 * S, 0.26 * S], [0, 0.26 * S]
    ], 14);
    const sightGlass = makeMesh('bay_pump_sight_glass', sightGlassGeo, matGlass, false);
    sightGlass.position.set(pumpX, pumpY + 0.17 * S, -0.02 * S);
    animGroup.add(sightGlass);
    sightGlassGeo.dispose();

    const fluidGeo = makeSmoothBlob(0.044 * S, { wSeg: 10, hSeg: 8, amp: 0.05, freq: 2.5, scaleX: 1.0, scaleY: 2.2, scaleZ: 1.0, seed: 11 });
    const fluidCore = makeMesh('bay_pump_fluid_core', fluidGeo, matGlow, false);
    fluidCore.position.set(pumpX, pumpY + 0.29 * S, -0.02 * S);
    animGroup.add(fluidCore);
    fluidGeo.dispose();

    const feedPipeGeo = makeTaperedTube([
      [pumpX, pumpY + 0.42 * S, -0.02 * S],
      [pumpX + 0.05 * S, pumpY + 0.50 * S, -0.02 * S],
      [-(L.bayW * 0.5 - 0.04 * S), pumpY + 0.42 * S, -0.02 * S],
      [-(L.bayW * 0.5 - 0.04 * S), L.plinthH + L.troughH * 0.65, -0.02 * S]
    ], 0.022 * S, 12, 8);
    animGroup.add(makeMesh('bay_pump_feed_pipe', feedPipeGeo, matMetal));
    feedPipeGeo.dispose();
  }

  addSocket('port_a', animGroup, [-portX, L.portY, L.rearSpineZ], [0, -Math.PI * 0.5, 0], {
    accepts: ['pipe_port']
  });
  addSocket('port_b', animGroup, [portX, L.portY, L.rearSpineZ], [0, Math.PI * 0.5, 0], {
    accepts: ['pipe_port']
  });
  addSocket('interior_socket', animGroup, [0, L.plinthH + L.troughH * 0.85, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup', 'vfx_status']
  });

  addAutoCollider(chassisMesh, { name: 'col_bay_base', type: 'box', parentNode: animGroup, layer: 'mechanism' });
  addAutoCollider(crownMesh, { name: 'col_bay_gantry', type: 'box', parentNode: animGroup, layer: 'mechanism' });

  return finalizeAsset({
    id: meta.id,
    pack: meta.pack,
    archetype: meta.archetype,
    subArchetype: meta.subArchetype,
    rigClass: meta.rigClass,
    pivot: meta.pivot,
    shading: meta.shading,
    alignMode: 'bottom-only',
    rigMetrics: {}
  });
}