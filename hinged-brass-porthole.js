// Asset: hinged_brass_porthole | Pack: fishing_cozy | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: hinge_mechanism | Pivot: wall-back

export const meta = {
  id: 'hinged_brass_porthole',
  name: 'Hinged Brass Porthole',
  pack: 'fishing_cozy',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'wall-back',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'wall',
    clearanceRadius: 0.45,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_wall', 'openable_window', 'interactive_latch', 'customizable_colorway'],
  sceneTags: ['nautical', 'porthole', 'brass', 'ship', 'cabin', 'maritime', 'wall'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 20, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside recessed porthole bore for cabin glow VFX or hanging charm',
    top_stack: 'Top crown of outer brass flange for small nautical props or lanterns',
    slot_1: 'Front center of hinged bezel door moving with open/close swing'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'polished_brass',
      options: ['polished_brass', 'verdigris_hull', 'deep_submersible']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    diameter: {
      type: 'number',
      group: 'proportion',
      default: 0.56,
      min: 0.42,
      max: 0.76,
      step: 0.02
    },
    dogCount: {
      type: 'number',
      group: 'structure',
      default: 2,
      min: 2,
      max: 4,
      step: 1
    },
    hasProtectiveGrille: {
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
    }
  },
  presets: {
    default_hero: {
      label: 'Polished Cabin Porthole',
      values: { colorway: 'polished_brass', accentColor: '', diameter: 0.56, dogCount: 2, hasProtectiveGrille: true, openAmount: 0.0, nightMode: false }
    },
    compact_min: {
      label: 'Compact Berth Porthole',
      values: { colorway: 'verdigris_hull', accentColor: '', diameter: 0.42, dogCount: 2, hasProtectiveGrille: false, openAmount: 0.0, nightMode: false }
    },
    grand_max: {
      label: 'Grand Bridge Porthole',
      values: { colorway: 'polished_brass', accentColor: '', diameter: 0.76, dogCount: 4, hasProtectiveGrille: true, openAmount: 0.6, nightMode: false }
    },
    night_or_state: {
      label: 'Night Watch Lantern Glow',
      values: { colorway: 'deep_submersible', accentColor: '#FF9E2C', diameter: 0.60, dogCount: 3, hasProtectiveGrille: true, openAmount: 0.2, nightMode: true }
    },
    alt_silhouette: {
      label: 'Wide Open Verdigris Hull',
      values: { colorway: 'verdigris_hull', accentColor: '#00E5FF', diameter: 0.66, dogCount: 4, hasProtectiveGrille: false, openAmount: 0.8, nightMode: false }
    }
  },
  relatedAssets: [
    'brass_ships_wheel',
    'wall_mounted_oil_lantern',
    'nautical_compass_binnacle',
    'weathered_oak_sea_chest'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, clampInt, pick, resolveHex, strictLayout, lodSeg,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeLatheProfile, makeStrutBetween,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['polished_brass', 'verdigris_hull', 'deep_submersible'], 'polished_brass');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const diameter = clamp(options.diameter, 0.42, 0.76, 0.56);
  const dogCount = clampInt(options.dogCount, 2, 4, 2);
  const hasProtectiveGrille = options.hasProtectiveGrille !== undefined ? Boolean(options.hasProtectiveGrille) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);

  setAppliedOptions({
    colorway, accentColor, diameter, dogCount, hasProtectiveGrille, openAmount, nightMode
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
    polished_brass: {
      brass: '#D4A24C',
      brassDark: '#9A6E2A',
      iron: '#3E4652',
      wood: '#7A4E2D',
      rubber: '#2B3038',
      glass: '#8FD3F4',
      glow: '#FF9E2C'
    },
    verdigris_hull: {
      brass: '#B89A58',
      brassDark: '#4D7D6E',
      iron: '#36444A',
      wood: '#5E4230',
      rubber: '#283033',
      glass: '#7EC8C8',
      glow: '#FFB347'
    },
    deep_submersible: {
      brass: '#C98A3C',
      brassDark: '#4B5563',
      iron: '#2C3440',
      wood: '#4B3A2C',
      rubber: '#22262C',
      glass: '#74C0E8',
      glow: '#00E5FF'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.polished_brass;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = diameter / 0.56;
  const rOuter = diameter * 0.5;
  const rSpigotOut = rOuter * 0.78;
  const rInner = rOuter * 0.61;
  const rBoltRing = (rOuter + rSpigotOut) * 0.50;
  const rBezelOut = rSpigotOut * 1.01;
  const rBezelIn = rInner * 0.96;
  const rGlass = rInner * 1.01;
  const flangeD = 0.036 * S;
  const collarD = 0.044 * S;
  const frameTotalD = flangeD + collarD;
  const bezelD = 0.040 * S;
  const bezelZ0 = frameTotalD + 0.004 * S;
  const bezelFrontZ = bezelZ0 + bezelD;
  const hingeX = rBezelOut + 0.036 * S;
  const hingeZ = bezelZ0 + bezelD * 0.45;
  const recessMidZ = flangeD + collarD * 0.45;

  const L = strictLayout({
    S,
    rOuter,
    rSpigotOut,
    rInner,
    rBoltRing,
    rBezelOut,
    rBezelIn,
    rGlass,
    flangeD,
    collarD,
    frameTotalD,
    bezelD,
    bezelZ0,
    bezelFrontZ,
    hingeX,
    hingeZ,
    recessMidZ,
    dogCount,
    hasProtectiveGrille
  });

  const matBrass = makeMat('mat_porthole_brass', 'metal_hardware', {
    color: pal.brass,
    roughness: 0.24,
    metalness: 0.58,
    hdrMetalness: 0.92,
    weathering: roleProfile.weatheringPreset
  });
  const matBrassDark = makeMat('mat_porthole_trim', 'secondary_trim', {
    color: pal.brassDark,
    roughness: 0.34,
    metalness: 0.54,
    hdrMetalness: 0.86,
    weathering: roleProfile.weatheringPreset
  });
  const matIron = makeMat('mat_porthole_iron', 'metal_hardware', {
    color: pal.iron,
    roughness: 0.38,
    metalness: 0.52,
    hdrMetalness: 0.82
  });
  const matWood = makeMat('mat_porthole_wood', 'wood_natural', {
    color: pal.wood,
    roughness: 0.74,
    metalness: 0.02
  });
  const matRubber = makeMat('mat_porthole_rubber', 'primary_surface', {
    color: pal.rubber,
    roughness: 0.86,
    metalness: 0.02,
    microTexture: true,
    microKind: 'rubber'
  });
  const matGlass = makeMat('mat_porthole_glass', 'glass_clear', {
    color: pal.glass,
    roughness: 0.10,
    metalness: 0.12,
    transparent: true,
    opacity: 0.38,
    depthWrite: false
  });
  const matLantern = makeMat('mat_porthole_lantern', 'emissive_core', {
    color: glowHex,
    roughness: 0.22,
    metalness: 0.06,
    emissive: glowHex,
    emissiveIntensity: nightMode ? 1.45 : 0.14,
    dayEmissive: glowHex,
    dayEmissiveIntensity: 0.14,
    nightEmissive: glowHex,
    nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.polished_brass;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_porthole_brass) matByName.mat_porthole_brass.color.set(p.brass);
    if (matByName.mat_porthole_trim) matByName.mat_porthole_trim.color.set(p.brassDark);
    if (matByName.mat_porthole_iron) matByName.mat_porthole_iron.color.set(p.iron);
    if (matByName.mat_porthole_wood) matByName.mat_porthole_wood.color.set(p.wood);
    if (matByName.mat_porthole_rubber) matByName.mat_porthole_rubber.color.set(p.rubber);
    if (matByName.mat_porthole_glass) matByName.mat_porthole_glass.color.set(p.glass);
    if (matByName.mat_porthole_lantern) {
      matByName.mat_porthole_lantern.color.set(gHex);
      setDayEmissive(matByName.mat_porthole_lantern, gHex, 0.14);
      setNightEmissive(matByName.mat_porthole_lantern, gHex, 1.45);
    }
  });

  const ringSeg = lodSeg(32, 18);
  const bev = 0.008 * S;

  // 1. Fixed Outer Brass Mounting Flange + Raised Collar (hollow annular lathe)
  const flangeGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [L.rInner, 0],
    [L.rOuter - bev * 0.5, 0],
    [L.rOuter, bev * 0.5],
    [L.rOuter, L.flangeD - bev],
    [L.rOuter - bev, L.flangeD],
    [L.rSpigotOut + bev * 0.4, L.flangeD],
    [L.rSpigotOut, L.flangeD + bev * 0.6],
    [L.rSpigotOut, L.frameTotalD - bev * 0.7],
    [L.rSpigotOut - bev * 0.7, L.frameTotalD],
    [L.rInner + bev * 0.5, L.frameTotalD],
    [L.rInner, L.frameTotalD - bev * 0.5],
    [L.rInner, 0]
  ], ringSeg, null, 38));
  const flangeMesh = markNamedPart(makeMesh('porthole_outer_flange', flangeGeo, matBrass));
  flangeMesh.rotation.x = Math.PI * 0.5;
  animGroup.add(flangeMesh);
  flangeGeo.dispose();

  // 2. Interior Recessed Bulkhead Wood Backing + Rear Clamp Ring (360-degree back_34 polish)
  const cabinBackGeo = makeLatheProfile([
    [0, 0.004 * S],
    [L.rInner + 0.012 * S, 0.004 * S],
    [L.rInner + 0.012 * S, 0.022 * S],
    [L.rInner * 0.92, 0.024 * S],
    [0, 0.024 * S]
  ], ringSeg, null, 45);
  const cabinBackMesh = markNamedPart(makeMesh('porthole_cabin_backing', cabinBackGeo, matWood));
  cabinBackMesh.rotation.x = Math.PI * 0.5;
  animGroup.add(cabinBackMesh);
  cabinBackGeo.dispose();

  const rearClampGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [L.rInner * 0.78, 0],
    [L.rSpigotOut * 0.96, 0],
    [L.rSpigotOut * 0.96, 0.012 * S],
    [L.rInner * 0.78, 0.012 * S],
    [L.rInner * 0.78, 0]
  ], ringSeg, null, 42));
  const rearClampMesh = makeMesh('porthole_rear_clamp_ring', rearClampGeo, matBrassDark);
  rearClampMesh.rotation.x = Math.PI * 0.5;
  animGroup.add(rearClampMesh);
  rearClampGeo.dispose();

  // Interior warm cabin lantern core (localized <= 10% emissive accent)
  const lanternGeo = makeLatheProfile([
    [0, 0.020 * S],
    [L.rInner * 0.34, 0.020 * S],
    [L.rInner * 0.36, 0.032 * S],
    [L.rInner * 0.24, 0.044 * S],
    [0, 0.046 * S]
  ], lodSeg(18, 12), null, 45);
  const lanternMesh = markNamedPart(makeMesh('porthole_lantern_core', lanternGeo, matLantern, false));
  lanternMesh.rotation.x = Math.PI * 0.5;
  animGroup.add(lanternMesh);
  lanternGeo.dispose();

  const lanternCollarGeo = new THREE.TorusGeometry(L.rInner * 0.35, 0.009 * S, 8, lodSeg(18, 12));
  const lanternCollar = makeMesh('porthole_lantern_collar', lanternCollarGeo, matBrassDark);
  lanternCollar.position.set(0, 0, 0.028 * S);
  animGroup.add(lanternCollar);
  lanternCollarGeo.dispose();

  // Circular maritime compass motif decal on interior wood backing
  const matCompassDecal = makeCanvasDecal('mat_porthole_compass_decal', (ctx2d, w, h) => {
    drawCivilizationMotif(ctx2d, w, h, 'maritime_compass', {
      bgColor: '#3A2618',
      primaryColor: '#D4A24C',
      accentColor: '#FFE08A',
      transparentBg: false
    });
  }, {
    width: 256,
    height: 256,
    roughness: 0.42,
    metalness: 0.22,
    clipCircle: true
  });
  mountSurfaceDecal('porthole_interior_compass', cabinBackMesh, matCompassDecal, [L.rInner * 1.68, L.rInner * 1.68], {
    face: '+z',
    shape: 'circle',
    surfaceOffset: 0.003 * S,
    parent: animGroup
  });

  // 3. Vulcanized Rubber Waterproof Gasket seated on front collar rim
  const gasketGeo = new THREE.TorusGeometry((L.rSpigotOut + L.rInner) * 0.5, 0.011 * S, 8, ringSeg);
  const gasketMesh = markNamedPart(makeMesh('porthole_rubber_gasket', gasketGeo, matRubber));
  gasketMesh.position.set(0, 0, L.frameTotalD - 0.002 * S);
  animGroup.add(gasketMesh);
  gasketGeo.dispose();

  // 4. 8 Chunky Hex Flange Mounting Bolts + Washers + Rear Nuts
  const boltCount = 8;
  const boltHeadGeo = bakeConvexEdgeHighlight(new THREE.CylinderGeometry(0.016 * S, 0.017 * S, 0.016 * S, 6));
  const boltWasherGeo = new THREE.CylinderGeometry(0.022 * S, 0.023 * S, 0.007 * S, 10);
  const rearNutGeo = new THREE.CylinderGeometry(0.013 * S, 0.013 * S, 0.012 * S, 6);
  for (let i = 0; i < boltCount; i++) {
    const ang = (i + 0.5) * (Math.PI * 2 / boltCount);
    const bx = Math.cos(ang) * L.rBoltRing;
    const by = Math.sin(ang) * L.rBoltRing;

    const washer = makeMesh(`porthole_washer_${i + 1}`, boltWasherGeo, matBrassDark);
    washer.rotation.x = Math.PI * 0.5;
    washer.position.set(bx, by, L.flangeD + 0.001 * S);
    animGroup.add(washer);

    const bolt = makeMesh(`porthole_flange_bolt_${i + 1}`, boltHeadGeo, matIron);
    bolt.rotation.x = Math.PI * 0.5;
    bolt.rotation.y = ang;
    bolt.position.set(bx, by, L.flangeD + 0.009 * S);
    animGroup.add(bolt);

    const rNut = makeMesh(`porthole_rear_nut_${i + 1}`, rearNutGeo, matIron);
    rNut.rotation.x = Math.PI * 0.5;
    rNut.position.set(Math.cos(ang) * (L.rSpigotOut * 0.87), Math.sin(ang) * (L.rSpigotOut * 0.87), 0.008 * S);
    animGroup.add(rNut);
  }
  boltHeadGeo.dispose();
  boltWasherGeo.dispose();
  rearNutGeo.dispose();

  // 5. Top Maker's Nameplate Plaque + Crisp Decal (12 o'clock on outer flange)
  const plaqueGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.115 * S, 0.038 * S, 0.014 * S, 0.005 * S, 2, 2.5));
  const plaqueMesh = markNamedPart(makeMesh('porthole_maker_plaque', plaqueGeo, matBrassDark));
  plaqueMesh.position.set(0, L.rOuter - 0.026 * S, L.flangeD + 0.005 * S);
  animGroup.add(plaqueMesh);
  plaqueGeo.dispose();

  const matPlaqueDecal = makeCanvasDecal('mat_porthole_plaque_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#2E2416';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(6, 6, w - 12, h - 12);
    ctx2d.fillStyle = '#F2CA6E';
    ctx2d.font = 'bold 40px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('PORT 04', w * 0.5, h * 0.52, w - 32);
  }, { width: 256, height: 96, roughness: 0.34, metalness: 0.32 });
  mountSurfaceDecal('porthole_plaque_label', plaqueMesh, matPlaqueDecal, [0.102 * S, 0.030 * S], {
    face: '+z',
    surfaceOffset: 0.003 * S,
    parent: animGroup
  });

  // 6. Fixed Hinge Bracket & Knuckles on -X Side (embedded cleanly into outer flange)
  const hingeEarGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.028 * S, L.hingeZ + 0.018 * S, 0.007 * S, 2, 2.4));
  const knuckleGeo = new THREE.CylinderGeometry(0.019 * S, 0.030 * S, lodSeg(14, 10));
  for (const [kIdx, ky] of [[1, 0.042 * S], [2, -0.042 * S]]) {
    const ear = makeMesh(`porthole_hinge_lug_${kIdx}`, hingeEarGeo, matBrassDark);
    ear.position.set(-L.hingeX + 0.022 * S, ky, (L.hingeZ + 0.010 * S) * 0.5);
    animGroup.add(ear);

    const knuckle = makeMesh(`porthole_hinge_knuckle_${kIdx}`, knuckleGeo, matBrass);
    knuckle.position.set(-L.hingeX, ky, L.hingeZ);
    animGroup.add(knuckle);
  }
  hingeEarGeo.dispose();
  knuckleGeo.dispose();

  const hingePinGeo = makeLatheProfile([
    [0, -0.072 * S],
    [0.014 * S, -0.070 * S],
    [0.015 * S, -0.060 * S],
    [0.011 * S, -0.056 * S],
    [0.011 * S, 0.056 * S],
    [0.015 * S, 0.060 * S],
    [0.014 * S, 0.070 * S],
    [0, 0.072 * S]
  ], lodSeg(14, 10), null, 45);
  const hingePin = markNamedPart(makeMesh('porthole_hinge_pin', hingePinGeo, matIron));
  hingePin.position.set(-L.hingeX, 0, L.hingeZ);
  animGroup.add(hingePin);
  hingePinGeo.dispose();

  // 7. Dynamic Dog-Bolt Clamping Lugs & Butterfly Wing-Nuts (controlled by dogCount: 2..4)
  const dogAnglesMap = {
    2: [-0.52, 0.52],
    3: [-0.85, 0.0, 0.85],
    4: [-1.15, -0.38, 0.38, 1.15]
  };
  const dogAngles = dogAnglesMap[L.dogCount] || dogAnglesMap[2];
  const dogBaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, 0.042 * S, 0.036 * S, 0.008 * S, 2, 2.4));
  const dogStudGeo = new THREE.CylinderGeometry(0.009 * S, 0.009 * S, 0.072 * S, 8);
  const dogBarGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.076 * S, 0.018 * S, 0.020 * S, 0.007 * S, 2, 2.3));
  const dogKnobGeo = new THREE.SphereGeometry(0.013 * S, 10, 8);

  const unlatchTilt = openAmount > 0.02 ? Math.min(1.0, openAmount * 2.2) * 1.05 : 0;

  for (let dIdx = 0; dIdx < dogAngles.length; dIdx++) {
    const ang = dogAngles[dIdx];
    const rLug = L.rBezelOut + 0.022 * S;
    const lx = Math.cos(ang) * rLug;
    const ly = Math.sin(ang) * rLug;

    const dogBase = makeMesh(`porthole_dog_lug_${dIdx + 1}`, dogBaseGeo, matBrassDark);
    dogBase.position.set(lx, ly, L.flangeD + 0.010 * S);
    dogBase.rotation.z = ang;
    animGroup.add(dogBase);

    // Swivel dog-bolt group hinged at the outer lug so it tilts clear outward when unlatched
    const dogSwivel = new THREE.Group();
    dogSwivel.name = `porthole_dog_assembly_${dIdx + 1}`;
    dogSwivel.position.set(lx, ly, L.flangeD + 0.022 * S);
    dogSwivel.rotation.z = ang;
    dogSwivel.rotation.y = unlatchTilt;
    animGroup.add(dogSwivel);

    const stud = makeMesh(`porthole_dog_stud_${dIdx + 1}`, dogStudGeo, matIron);
    stud.rotation.x = Math.PI * 0.5;
    stud.position.set(0, 0, 0.032 * S);
    dogSwivel.add(stud);

    const handleBar = makeMesh(`porthole_dog_handle_${dIdx + 1}`, dogBarGeo, matBrass);
    handleBar.position.set(0, 0, 0.064 * S);
    handleBar.rotation.z = Math.PI * 0.5;
    dogSwivel.add(handleBar);

    for (const [kSide, kyOff] of [['a', -0.036 * S], ['b', 0.036 * S]]) {
      const knob = makeMesh(`porthole_dog_knob_${dIdx + 1}_${kSide}`, dogKnobGeo, matBrass);
      knob.position.set(0, kyOff, 0.064 * S);
      dogSwivel.add(knob);
    }
  }
  dogBaseGeo.dispose();
  dogStudGeo.dispose();
  dogBarGeo.dispose();
  dogKnobGeo.dispose();

  // 8. Hinged Brass Bezel Door Pivot (Zeroed Rest Pose, opens outward around -Y)
  const doorPivot = markNamedPart(mountPivotAtLocal('door_l_pivot', animGroup, [-L.hingeX, 0, L.hingeZ], {
    role: 'door_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-115, 0] },
    defaultOpenRatio: openAmount
  }));
  const doorOffset = makeOffsetGroup(doorPivot, 'door_open_offset', { rot: [0, -openAmount * 1.65, 0] });

  // Center knuckle + hinge bridge arm linking hinge pin solidly into the bezel rim
  const doorKnuckleGeo = new THREE.CylinderGeometry(0.020 * S, 0.020 * S, 0.048 * S, lodSeg(14, 10));
  const doorKnuckle = makeMesh('porthole_door_knuckle', doorKnuckleGeo, matBrass);
  doorOffset.add(doorKnuckle);
  doorKnuckleGeo.dispose();

  const armLen = (L.hingeX - L.rBezelOut) + 0.032 * S;
  const doorArmGeo = bakeConvexEdgeHighlight(makeRoundedBox(armLen, 0.044 * S, 0.028 * S, 0.008 * S, 2, 2.4));
  const doorArm = markNamedPart(makeMesh('porthole_door_hinge_arm', doorArmGeo, matBrass));
  doorArm.position.set(armLen * 0.5, 0, 0.002 * S);
  doorOffset.add(doorArm);
  doorArmGeo.dispose();

  // Main Hinged Brass Bezel Ring (hollow annular lathe centered at x = +L.hingeX)
  const bezelZLocal0 = L.bezelZ0 - L.hingeZ;
  const bezelZLocal1 = L.bezelFrontZ - L.hingeZ;
  const bezelMidZ = (bezelZLocal0 + bezelZLocal1) * 0.5;
  const bezelGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [L.rBezelIn, bezelZLocal0],
    [L.rBezelOut - bev * 0.6, bezelZLocal0],
    [L.rBezelOut, bezelZLocal0 + bev * 0.6],
    [L.rBezelOut, bezelZLocal1 - bev],
    [L.rBezelOut - bev, bezelZLocal1],
    [L.rBezelIn + bev * 1.4, bezelZLocal1],
    [L.rBezelIn + bev * 0.5, bezelZLocal1 - bev * 0.6],
    [L.rBezelIn, bezelZLocal1 - bev * 1.0],
    [L.rBezelIn, bezelZLocal0]
  ], ringSeg, null, 38));
  const bezelMesh = markNamedPart(makeMesh('porthole_door_bezel', bezelGeo, matBrass));
  bezelMesh.rotation.x = Math.PI * 0.5;
  bezelMesh.position.set(L.hingeX, 0, 0);
  doorOffset.add(bezelMesh);
  bezelGeo.dispose();

  // Slotted Clamp Ears on the Hinged Bezel matching each dog-bolt
  const earSlotGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.036 * S, L.bezelD * 0.82, 0.007 * S, 2, 2.4));
  for (let eIdx = 0; eIdx < dogAngles.length; eIdx++) {
    const ang = dogAngles[eIdx];
    const rEar = L.rBezelOut + 0.010 * S;
    const ear = makeMesh(`porthole_door_ear_${eIdx + 1}`, earSlotGeo, matBrassDark);
    ear.position.set(L.hingeX + Math.cos(ang) * rEar, Math.sin(ang) * rEar, bezelMidZ);
    ear.rotation.z = ang;
    doorOffset.add(ear);
  }
  earSlotGeo.dispose();

  // Thick Domed Nautical Porthole Glass Lens (watertight lathe seated inside bezel)
  const glassGeo = makeLatheProfile([
    [0, bezelMidZ - 0.008 * S],
    [L.rGlass * 0.88, bezelMidZ - 0.008 * S],
    [L.rGlass, bezelMidZ - 0.004 * S],
    [L.rGlass, bezelMidZ + 0.006 * S],
    [L.rGlass * 0.72, bezelMidZ + 0.016 * S],
    [L.rGlass * 0.35, bezelMidZ + 0.022 * S],
    [0, bezelMidZ + 0.024 * S]
  ], ringSeg, null, 55);
  const glassMesh = markNamedPart(makeMesh('porthole_glass_pane', glassGeo, matGlass, false));
  glassMesh.rotation.x = Math.PI * 0.5;
  glassMesh.position.set(L.hingeX, 0, 0);
  doorOffset.add(glassMesh);
  glassGeo.dispose();

  // 9. Optional Protective Brass Spider Grille (structure toggle)
  if (L.hasProtectiveGrille) {
    const grilleZ = bezelZLocal1 - 0.002 * S;
    const hubGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, grilleZ - 0.004 * S],
      [0.034 * S, grilleZ - 0.004 * S],
      [0.034 * S, grilleZ + 0.008 * S],
      [0.022 * S, grilleZ + 0.018 * S],
      [0, grilleZ + 0.021 * S]
    ], lodSeg(16, 10), null, 45));
    const grilleHub = markNamedPart(makeMesh('porthole_grille_hub', hubGeo, matBrassDark));
    grilleHub.rotation.x = Math.PI * 0.5;
    grilleHub.position.set(L.hingeX, 0, 0);
    doorOffset.add(grilleHub);
    hubGeo.dispose();

    const guardRingGeo = new THREE.TorusGeometry(L.rBezelIn * 0.58, 0.0085 * S, 8, ringSeg);
    const guardRing = makeMesh('porthole_grille_ring', guardRingGeo, matBrass);
    guardRing.position.set(L.hingeX, 0, grilleZ + 0.005 * S);
    doorOffset.add(guardRing);
    guardRingGeo.dispose();

    for (let gIdx = 0; gIdx < 4; gIdx++) {
      const ang = gIdx * (Math.PI * 0.5) + Math.PI * 0.25;
      const pA = [L.hingeX + Math.cos(ang) * 0.022 * S, Math.sin(ang) * 0.022 * S, grilleZ + 0.005 * S];
      const pB = [L.hingeX + Math.cos(ang) * (L.rBezelIn + 0.016 * S), Math.sin(ang) * (L.rBezelIn + 0.016 * S), grilleZ - 0.004 * S];
      makeStrutBetween(`porthole_grille_bar_${gIdx + 1}`, pA, pB, [0.009 * S, 0.008 * S], matBrass, {
        embed: 0.008 * S,
        radialSeg: 8,
        parent: doorOffset
      });
    }
  }

  // 10. Standard Sockets & Analytical Colliders
  addSocket('interior_socket', animGroup, [0, 0, L.recessMidZ], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', animGroup, [0, L.rOuter, L.flangeD * 0.5], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', doorOffset, [L.hingeX, 0, bezelZLocal1 + 0.004 * S], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });

  addAutoCollider([flangeMesh, cabinBackMesh], {
    name: 'col_porthole_frame',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider([bezelMesh, doorArm], {
    name: 'col_porthole_door',
    type: 'box',
    parentNode: doorOffset,
    layer: 'prop'
  });

  return finalizeAsset({
    id: meta.id,
    pack: meta.pack,
    archetype: meta.archetype,
    rigClass: meta.rigClass,
    pivot: meta.pivot,
    shading: meta.shading,
    alignMode: 'wall-back',
    rigMetrics: {}
  });
}