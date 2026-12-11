// Asset: gothic_servant_pod | Pack: dungeon_pack | OpenPoly3D V1.0 Recipe
// Upright gothic stasis & servant alcove with twin lancet doors, hollow cradle, brass conduits, and arcane core.
// Rig: hinge_mechanism (door_l_pivot, door_r_pivot, lever_pivot, core_pivot) | Zeroed rest pose.

export const meta = {
  id: 'gothic_servant_pod',
  name: 'Gothic Servant Pod',
  pack: 'dungeon_pack',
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
  affordances: ['placeable_floor', 'openable_container', 'stasis_chamber', 'customizable_colorway'],
  sceneTags: ['gothic', 'dungeon', 'servant', 'pod', 'stasis', 'automaton', 'arcane', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside the recessed stasis alcove for a servant automaton, relic, or status VFX',
    top_stack: 'Crown plinth top for mounting a lantern, reliquary, or small prop',
    slot_1: 'Right-side brass manifold port for pipe_port or auxiliary alchemy canister'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'obsidian_brass',
      options: ['obsidian_brass', 'cathedral_stone', 'crimson_inquisitor']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    podHeight: {
      type: 'number',
      group: 'proportion',
      default: 2.35,
      min: 1.95,
      max: 2.75,
      step: 0.05
    },
    hasSpireAndPipes: {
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
      label: 'Obsidian Brass Pod',
      values: { colorway: 'obsidian_brass', accentColor: '', podHeight: 2.35, hasSpireAndPipes: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Crypt Alcove',
      values: { colorway: 'cathedral_stone', accentColor: '', podHeight: 1.95, hasSpireAndPipes: false, openAmount: 0.0, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Grand Inquisitor Chamber',
      values: { colorway: 'crimson_inquisitor', accentColor: '', podHeight: 2.75, hasSpireAndPipes: true, openAmount: 0.6, nightMode: false, scale: 1.20 }
    },
    night_or_state: {
      label: 'Awakened Stasis Pod',
      values: { colorway: 'obsidian_brass', accentColor: '#00E5FF', podHeight: 2.40, hasSpireAndPipes: true, openAmount: 0.5, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Flat-Crowned Reliquary Pod',
      values: { colorway: 'cathedral_stone', accentColor: '#FF9E2C', podHeight: 2.20, hasSpireAndPipes: false, openAmount: 0.3, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'gothic_clockwork_servant',
    'arcane_stasis_canister',
    'cathedral_wall_sconce',
    'iron_control_lectern'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
    makeLatheProfile, makeTaperedTube, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['obsidian_brass', 'cathedral_stone', 'crimson_inquisitor'], 'obsidian_brass');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const podHeight = clamp(options.podHeight, 1.95, 2.75, 2.35);
  const hasSpireAndPipes = options.hasSpireAndPipes !== undefined ? Boolean(options.hasSpireAndPipes) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, podHeight, hasSpireAndPipes, openAmount, nightMode, scale: scaleVal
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
    obsidian_brass: {
      stone: '#3D424D',
      iron: '#2B303A',
      brass: '#D4A24C',
      velvet: '#5C2232',
      glass: '#8FD3F4',
      grip: '#C93B4B',
      core: '#00E5FF'
    },
    cathedral_stone: {
      stone: '#7A828E',
      iron: '#3A414A',
      brass: '#C69C53',
      velvet: '#39465E',
      glass: '#A7D8F0',
      grip: '#D9822B',
      core: '#FF9E2C'
    },
    crimson_inquisitor: {
      stone: '#4B3B42',
      iron: '#2C272E',
      brass: '#E0B152',
      velvet: '#7E1E2B',
      glass: '#F0B6C2',
      grip: '#D93B4E',
      core: '#FF3B6B'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.obsidian_brass;
  const coreHex = resolveHex(accentColor, pal.core);

  const S = scaleVal;
  const podH = podHeight * S;
  const podW = 1.10 * S;
  const podD = 0.84 * S;
  const plinthH1 = 0.12 * S;
  const plinthH2 = 0.10 * S;
  const plinthH = plinthH1 + plinthH2;
  const crownH = 0.32 * S;
  const bodyH = Math.max(1.30 * S, podH - plinthH - crownH);
  const border = 0.11 * S;
  const recessDepth = podD * 0.72;
  const innerW = podW - border * 2;
  const innerH = bodyH - border * 2;
  const bodyCenterY = plinthH + bodyH * 0.5;
  const innerBackZ = podD * 0.5 - recessDepth;
  const doorHingeX = podW * 0.5 - 0.055 * S;
  const doorHingeZ = podD * 0.5 + 0.032 * S;
  const doorLeafW = doorHingeX - 0.006 * S;
  const doorLeafH = innerH + 0.06 * S;
  const doorThick = 0.040 * S;
  const crownBaseY = plinthH + bodyH;
  const rPipe = 0.026 * S;
  const rVial = 0.052 * S;
  const rValve = 0.078 * S;
  const L = strictLayout({
    S, podH, podW, podD, plinthH1, plinthH2, plinthH, crownH, bodyH,
    border, recessDepth, innerW, innerH, bodyCenterY, innerBackZ,
    doorHingeX, doorHingeZ, doorLeafW, doorLeafH, doorThick,
    crownBaseY, rPipe, rVial, rValve, hasSpireAndPipes
  });

  const smoothVal = clamp(roleProfile.smoothness, 2.2, 2.6, 2.45);
  const matStone = makeMat('mat_pod_stone', 'stone_mineral', {
    color: pal.stone,
    roughness: 0.88,
    metalness: 0.02,
    microTexture: true,
    microKind: 'stone',
    weathering: 'subtle'
  });
  const matIron = makeMat('mat_pod_iron', 'secondary_trim', {
    color: pal.iron,
    roughness: 0.42,
    metalness: 0.52,
    hdrMetalness: 0.84,
    microTexture: true,
    microKind: 'metal',
    weathering: 'subtle'
  });
  const matBrass = makeMat('mat_pod_brass', 'metal_hardware', {
    color: pal.brass,
    roughness: 0.26,
    metalness: 0.56,
    hdrMetalness: 0.90,
    weathering: 'subtle'
  });
  const matVelvet = makeMat('mat_pod_velvet', 'cloth_accent', {
    color: pal.velvet,
    roughness: 0.84,
    metalness: 0.02,
    microTexture: true,
    microKind: 'cloth_fold'
  });
  const matGlass = makeMat('mat_pod_glass', 'glass_clear', {
    color: pal.glass,
    roughness: 0.12,
    metalness: 0.12,
    transparent: true,
    opacity: 0.34,
    depthWrite: false,
    side: THREE.FrontSide
  });
  const matGrip = makeMat('mat_pod_grip', 'primary_surface', {
    color: pal.grip,
    roughness: 0.36,
    metalness: 0.06
  });
  const matCore = makeMat('mat_pod_core', 'emissive_core', {
    color: coreHex,
    roughness: 0.14,
    metalness: 0.15,
    emissive: coreHex,
    emissiveIntensity: nightMode ? 1.45 : 0.24,
    dayEmissive: coreHex,
    dayEmissiveIntensity: 0.24,
    nightEmissive: coreHex,
    nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.obsidian_brass;
    const cHex = rHex(applied.accentColor, p.core);
    if (matByName.mat_pod_stone) matByName.mat_pod_stone.color.set(p.stone);
    if (matByName.mat_pod_iron) matByName.mat_pod_iron.color.set(p.iron);
    if (matByName.mat_pod_brass) matByName.mat_pod_brass.color.set(p.brass);
    if (matByName.mat_pod_velvet) matByName.mat_pod_velvet.color.set(p.velvet);
    if (matByName.mat_pod_glass) matByName.mat_pod_glass.color.set(p.glass);
    if (matByName.mat_pod_grip) matByName.mat_pod_grip.color.set(p.grip);
    if (matByName.mat_pod_core) {
      matByName.mat_pod_core.color.set(cHex);
      setDayEmissive(matByName.mat_pod_core, cHex, 0.24);
      setNightEmissive(matByName.mat_pod_core, cHex, 1.45);
    }
  });

  // 1. Stepped Gothic Stone Plinth
  const plinth1Geo = bakeConvexEdgeHighlight(makeRoundedBox(L.podW + 0.18 * S, L.plinthH1, L.podD + 0.16 * S, 0.018 * S, 2, smoothVal, 0.96));
  const plinth1 = markNamedPart(makeMesh('pod_plinth_lower', plinth1Geo, matStone));
  plinth1.position.set(0, L.plinthH1 * 0.5, 0);
  animGroup.add(plinth1);
  plinth1Geo.dispose();

  const plinth2Geo = bakeConvexEdgeHighlight(makeRoundedBox(L.podW + 0.08 * S, L.plinthH2, L.podD + 0.06 * S, 0.016 * S, 2, smoothVal, 0.97));
  const plinth2 = markNamedPart(makeMesh('pod_plinth_upper', plinth2Geo, matIron));
  plinth2.position.set(0, L.plinthH1 + L.plinthH2 * 0.5, 0);
  animGroup.add(plinth2);
  plinth2Geo.dispose();

  const frontStepGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.innerW * 0.88, 0.055 * S, 0.16 * S, 0.010 * S, 2, smoothVal));
  const frontStep = makeMesh('pod_front_step', frontStepGeo, matBrass);
  frontStep.position.set(0, 0.0275 * S, L.podD * 0.5 + 0.10 * S);
  animGroup.add(frontStep);
  frontStepGeo.dispose();

  // 2. Hollow Stasis Chamber Body
  const bodyGeo = makeRecessedPanel(L.podW, L.bodyH, L.podD, L.border, L.recessDepth, 0.018 * S, { upAxis: '+z' });
  const bodyMesh = markNamedPart(makeMesh('pod_chamber_body', bodyGeo, matStone));
  bodyMesh.position.set(0, L.bodyCenterY, 0);
  animGroup.add(bodyMesh);
  bodyGeo.dispose();

  // Corner Gothic Buttresses & Brass Caps
  const buttressGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.105 * S, L.bodyH + 0.04 * S, 0.105 * S, 0.014 * S, 2, smoothVal, 0.88));
  const capGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.125 * S, 0.052 * S, 0.125 * S, 0.012 * S, 2, smoothVal));
  const rivetGeo = new THREE.SphereGeometry(0.012 * S, 8, 6);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
      const bx = sx * (L.podW * 0.5 - 0.012 * S);
      const bz = sz * (L.podD * 0.5 - 0.012 * S);
      const col = makeMesh(`pod_buttress_${tag}`, buttressGeo, matIron);
      col.position.set(bx, L.bodyCenterY, bz);
      animGroup.add(col);

      const cap = makeMesh(`pod_buttress_cap_${tag}`, capGeo, matBrass);
      cap.position.set(bx, L.crownBaseY - 0.015 * S, bz);
      animGroup.add(cap);

      const riv = makeMesh(`pod_buttress_rivet_${tag}`, rivetGeo, matBrass);
      riv.position.set(bx, L.plinthH + L.bodyH * 0.25, bz + sz * 0.052 * S);
      animGroup.add(riv);
    }
  }
  buttressGeo.dispose();
  capGeo.dispose();
  rivetGeo.dispose();

  // 3. Interior Servant Cradle, Floor Grate & Arcane Energy Core
  const backPadGeo = makeRoundedBox(L.innerW * 0.62, L.innerH * 0.78, 0.075 * S, 0.022 * S, 2, 2.2);
  const backPad = markNamedPart(makeMesh('pod_interior_cradle_pad', backPadGeo, matVelvet));
  backPad.position.set(0, L.bodyCenterY - 0.04 * S, L.innerBackZ + 0.026 * S);
  animGroup.add(backPad);
  backPadGeo.dispose();

  const floorGrateGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.innerW * 0.84, 0.036 * S, L.recessDepth * 0.78, 0.008 * S, 2, smoothVal));
  const floorGrate = makeMesh('pod_interior_floor_grate', floorGrateGeo, matIron);
  floorGrate.position.set(0, L.plinthH + L.border + 0.018 * S, L.innerBackZ + L.recessDepth * 0.44);
  animGroup.add(floorGrate);
  floorGrateGeo.dispose();

  const floorRuneRing = makeMesh('pod_interior_rune_ring', new THREE.TorusGeometry(L.innerW * 0.24, 0.012 * S, 8, 20), matCore, false);
  floorRuneRing.rotation.x = Math.PI * 0.5;
  floorRuneRing.position.set(0, L.plinthH + L.border + 0.040 * S, L.innerBackZ + L.recessDepth * 0.44);
  animGroup.add(floorRuneRing);

  for (const [rIdx, yFrac] of [0.34, 0.56, 0.74].entries()) {
    const ry = L.plinthH + L.border + L.innerH * yFrac;
    const ribPts = [
      [-L.innerW * 0.34, ry, L.innerBackZ + 0.22 * S],
      [-L.innerW * 0.26, ry, L.innerBackZ + 0.09 * S],
      [0, ry, L.innerBackZ + 0.04 * S],
      [L.innerW * 0.26, ry, L.innerBackZ + 0.09 * S],
      [L.innerW * 0.34, ry, L.innerBackZ + 0.22 * S]
    ];
    const ribGeo = makeTaperedTube(ribPts, 0.016 * S, 12, 6, { profile: 'strap', aspect: 1.5, normalHint: [0, 1, 0] });
    const rib = makeMesh(`pod_cradle_rib_${rIdx + 1}`, ribGeo, matBrass);
    animGroup.add(rib);
    ribGeo.dispose();
  }

  const haloY = L.plinthH + L.border + L.innerH * 0.84;
  const collarRing = makeMesh('pod_neural_halo', new THREE.TorusGeometry(0.14 * S, 0.014 * S, 8, 18, Math.PI * 1.15), matBrass);
  collarRing.rotation.x = Math.PI * 0.5;
  collarRing.rotation.z = -Math.PI * 0.075;
  collarRing.position.set(0, haloY, L.innerBackZ + 0.14 * S);
  animGroup.add(collarRing);

  const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.plinthH + L.border + L.innerH - 0.13 * S, L.innerBackZ + 0.16 * S], {
    role: 'energy_core',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-360, 360] },
    idleMotion: { spinRpm: 14, spinAxis: 'y' }
  }));
  const crystalGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.062 * S, 0)));
  const crystalMesh = makeMesh('pod_stasis_crystal', crystalGeo, matCore, false);
  crystalMesh.scale.set(0.85, 1.45, 0.85);
  corePivot.add(crystalMesh);
  crystalGeo.dispose();

  const cageRing = makeMesh('pod_crystal_cage', new THREE.TorusGeometry(0.078 * S, 0.010 * S, 8, 16), matBrass);
  corePivot.add(cageRing);

  makeStrutBetween(
    'pod_core_mount_strut',
    [0, L.plinthH + L.border + L.innerH - 0.01 * S, L.innerBackZ + 0.16 * S],
    [0, L.plinthH + L.border + L.innerH - 0.07 * S, L.innerBackZ + 0.16 * S],
    0.018 * S, matIron, { embed: 0.015 * S, parent: animGroup }
  );

  // 4. Gothic Pointed Arch Crown
  const archW = L.podW * 0.5 + 0.05 * S;
  const archPts = [
    [-archW, 0],
    [-archW * 0.88, L.crownH * 0.45],
    [-archW * 0.48, L.crownH * 0.82],
    [0, L.crownH],
    [archW * 0.48, L.crownH * 0.82],
    [archW * 0.88, L.crownH * 0.45],
    [archW, 0]
  ];
  const crownGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(archPts, L.podD + 0.06 * S, 0.018 * S, {
    axis: 'z',
    cornerRadius: 0.016 * S,
    bevelSegments: 2
  }));
  const crownMesh = markNamedPart(makeMesh('pod_gothic_crown', crownGeo, matStone));
  crownMesh.position.set(0, L.crownBaseY, 0);
  animGroup.add(crownMesh);
  crownGeo.dispose();

  const corniceGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.podW + 0.14 * S, 0.052 * S, L.podD + 0.12 * S, 0.012 * S, 2, smoothVal));
  const cornice = makeMesh('pod_crown_cornice', corniceGeo, matBrass);
  cornice.position.set(0, L.crownBaseY, 0);
  animGroup.add(cornice);
  corniceGeo.dispose();

  const crownMedallion = makeMesh('pod_crown_medallion', new THREE.TorusGeometry(0.082 * S, 0.016 * S, 8, 16), matBrass);
  crownMedallion.position.set(0, L.crownBaseY + L.crownH * 0.44, L.podD * 0.5 + 0.044 * S);
  animGroup.add(crownMedallion);

  const crownGem = makeMesh('pod_crown_gem', bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.044 * S, 0))), matCore, false);
  crownGem.position.set(0, L.crownBaseY + L.crownH * 0.44, L.podD * 0.5 + 0.056 * S);
  animGroup.add(crownGem);

  // 5. Structure Knob: Gothic Spire, Twin Pinnacles & Brass Pressure Conduits
  if (L.hasSpireAndPipes) {
    const spireProfile = [
      [0, 0],
      [0.105 * S, 0],
      [0.095 * S, 0.06 * S],
      [0.062 * S, 0.14 * S],
      [0.078 * S, 0.18 * S],
      [0.042 * S, 0.34 * S],
      [0.016 * S, 0.48 * S],
      [0.032 * S, 0.52 * S],
      [0, 0.58 * S]
    ];
    const spireGeo = makeLatheProfile(spireProfile, 10, null, 35);
    const spire = markNamedPart(makeMesh('pod_central_spire', spireGeo, matBrass));
    spire.position.set(0, L.crownBaseY + L.crownH - 0.025 * S, 0);
    animGroup.add(spire);
    spireGeo.dispose();

    const pinProfile = [
      [0, 0],
      [0.055 * S, 0],
      [0.048 * S, 0.08 * S],
      [0.022 * S, 0.24 * S],
      [0, 0.30 * S]
    ];
    const pinGeo = makeLatheProfile(pinProfile, 8, null, 35);
    for (const sx of [-1, 1]) {
      const pin = makeMesh(`pod_pinnacle_${sx > 0 ? 'l' : 'r'}`, pinGeo, matIron);
      pin.position.set(sx * (L.podW * 0.46), L.crownBaseY + 0.015 * S, L.podD * 0.36);
      animGroup.add(pin);
    }
    pinGeo.dispose();

    const collarGeo = new THREE.TorusGeometry(L.rPipe * 1.32, 0.009 * S, 8, 12);
    for (const sx of [-1, 1]) {
      const tag = sx > 0 ? 'l' : 'r';
      const pipePts = [
        [sx * (L.podW * 0.36), L.crownBaseY + L.crownH * 0.48, -L.podD * 0.18],
        [sx * (L.podW * 0.5 + 0.085 * S), L.crownBaseY - 0.02 * S, -L.podD * 0.22],
        [sx * (L.podW * 0.5 + 0.095 * S), L.bodyCenterY, -L.podD * 0.24],
        [sx * (L.podW * 0.5 + 0.085 * S), L.plinthH + 0.14 * S, -L.podD * 0.22],
        [sx * (L.podW * 0.42), L.plinthH + 0.04 * S, -L.podD * 0.18]
      ];
      const pipeGeo = makeTaperedTube(pipePts, L.rPipe, 18, 8);
      const pipe = markNamedPart(makeMesh(`pod_brass_pipe_${tag}`, pipeGeo, matBrass));
      animGroup.add(pipe);
      pipeGeo.dispose();

      for (const [cIdx, cy] of [L.plinthH + L.bodyH * 0.28, L.plinthH + L.bodyH * 0.72].entries()) {
        const col = makeMesh(`pod_pipe_collar_${tag}_${cIdx + 1}`, collarGeo, matIron);
        col.rotation.x = Math.PI * 0.5;
        col.position.set(sx * (L.podW * 0.5 + 0.092 * S), cy, -L.podD * 0.24);
        animGroup.add(col);
      }
    }
    collarGeo.dispose();

    const valveWheel = makeMesh('pod_pressure_valve', new THREE.TorusGeometry(L.rValve, 0.013 * S, 8, 16), matGrip);
    valveWheel.rotation.y = Math.PI * 0.5;
    valveWheel.position.set(-(L.podW * 0.5 + 0.135 * S), L.bodyCenterY + 0.22 * S, -L.podD * 0.24);
    animGroup.add(valveWheel);

    makeStrutBetween(
      'pod_valve_stem',
      [-(L.podW * 0.5 + 0.08 * S), L.bodyCenterY + 0.22 * S, -L.podD * 0.24],
      [-(L.podW * 0.5 + 0.14 * S), L.bodyCenterY + 0.22 * S, -L.podD * 0.24],
      0.016 * S, matBrass, { embed: 0.01 * S, parent: animGroup }
    );
  } else {
    const studGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, 0.055 * S, 0.14 * S, 0.012 * S, 2, smoothVal));
    const stud = makeMesh('pod_crown_flat_cap', studGeo, matBrass);
    stud.position.set(0, L.crownBaseY + L.crownH - 0.005 * S, 0);
    animGroup.add(stud);
    studGeo.dispose();
  }

  // 6. Asymmetric Side Details: Right (-X) Control Console + Lever, Left (+X) Stasis Vial Rack
  const consoleX = -(L.podW * 0.5 + 0.075 * S);
  const consoleY = L.plinthH + L.bodyH * 0.44;
  const consoleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.15 * S, 0.34 * S, 0.26 * S, 0.016 * S, 2, smoothVal));
  const consoleBox = markNamedPart(makeMesh('pod_side_console', consoleGeo, matIron));
  consoleBox.position.set(consoleX, consoleY, 0.08 * S);
  animGroup.add(consoleBox);
  consoleGeo.dispose();

  const dialBezelGeo = new THREE.CylinderGeometry(0.056 * S, 0.062 * S, 0.024 * S, 16);
  const dialBezel = makeMesh('pod_gauge_bezel', dialBezelGeo, matBrass);
  dialBezel.rotation.z = Math.PI * 0.5;
  dialBezel.position.set(consoleX - 0.076 * S, consoleY + 0.075 * S, 0.08 * S);
  animGroup.add(dialBezel);
  dialBezelGeo.dispose();

  const matGaugeDecal = makeCanvasDecal('mat_pod_gauge_decal', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    const rad = w * 0.46;
    ctx2d.fillStyle = '#F4E8D1';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rad, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.strokeStyle = '#3B2C1A';
    ctx2d.lineWidth = 8;
    ctx2d.stroke();
    for (let i = 0; i < 8; i++) {
      const a = -Math.PI * 0.75 + (i / 7) * Math.PI * 1.5;
      ctx2d.beginPath();
      ctx2d.moveTo(cx + Math.cos(a) * rad * 0.68, cy + Math.sin(a) * rad * 0.68);
      ctx2d.lineTo(cx + Math.cos(a) * rad * 0.88, cy + Math.sin(a) * rad * 0.88);
      ctx2d.stroke();
    }
    ctx2d.strokeStyle = '#C93B4B';
    ctx2d.lineWidth = 7;
    ctx2d.beginPath();
    ctx2d.moveTo(cx, cy);
    ctx2d.lineTo(cx + rad * 0.52, cy - rad * 0.36);
    ctx2d.stroke();
  }, { width: 128, height: 128, clipCircle: true, roughness: 0.25, metalness: 0.10 });
  mountSurfaceDecal('pod_gauge_face', dialBezel, matGaugeDecal, [0.095 * S, 0.095 * S], {
    face: '-x',
    shape: 'circle',
    surfaceOffset: 0.004 * S,
    parent: animGroup
  });

  const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [consoleX - 0.078 * S, consoleY - 0.065 * S, 0.08 * S], {
    role: 'lever_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-45, 45] },
    defaultOpenRatio: openAmount
  }));
  const leverOffset = makeOffsetGroup(leverPivot, 'lever_open_offset', { rot: [(openAmount - 0.5) * 0.65, 0, 0] });
  makeStrutBetween('pod_lever_arm', [0, 0, 0], [-0.045 * S, 0.14 * S, 0], 0.011 * S, matBrass, { embed: 0.01 * S, parent: leverOffset });
  const leverKnob = makeMesh('pod_lever_knob', new THREE.SphereGeometry(0.028 * S, 10, 8), matGrip);
  leverKnob.position.set(-0.045 * S, 0.148 * S, 0);
  leverOffset.add(leverKnob);

  // Left (+X) Alchemy Stasis Vial
  const vialX = L.podW * 0.5 + 0.088 * S;
  const vialY = L.plinthH + L.bodyH * 0.46;
  const vialCapGeo = new THREE.CylinderGeometry(L.rVial * 1.15, L.rVial * 1.15, 0.036 * S, 12);
  for (const [cIdx, cy] of [vialY - 0.19 * S, vialY + 0.19 * S].entries()) {
    const cap = makeMesh(`pod_vial_cap_${cIdx + 1}`, vialCapGeo, matBrass);
    cap.position.set(vialX, cy, 0.08 * S);
    animGroup.add(cap);
    makeStrutBetween(`pod_vial_bracket_${cIdx + 1}`, [L.podW * 0.5 - 0.02 * S, cy, 0.08 * S], [vialX, cy, 0.08 * S], 0.016 * S, matIron, { embed: 0.01 * S, parent: animGroup });
  }
  vialCapGeo.dispose();

  const vialFluid = makeMesh('pod_vial_fluid', new THREE.CylinderGeometry(L.rVial * 0.72, L.rVial * 0.72, 0.28 * S, 12), matCore, false);
  vialFluid.position.set(vialX, vialY - 0.02 * S, 0.08 * S);
  animGroup.add(vialFluid);

  const vialGlass = markNamedPart(makeMesh('pod_vial_glass', new THREE.CylinderGeometry(L.rVial, L.rVial, 0.35 * S, 14), matGlass, false));
  vialGlass.position.set(vialX, vialY, 0.08 * S);
  animGroup.add(vialGlass);

  // 7. Back-3/4 Polish: Rear Service Hatch, Ribs & Diagnostic Plaque
  const rearHatchGeo = makeRecessedPanel(L.podW * 0.56, L.bodyH * 0.48, 0.055 * S, 0.055 * S, 0.024 * S, 0.010 * S, { upAxis: '-z' });
  const rearHatch = markNamedPart(makeMesh('pod_rear_service_hatch', rearHatchGeo, matIron));
  rearHatch.position.set(0, L.bodyCenterY - 0.05 * S, -(L.podD * 0.5 + 0.028 * S));
  animGroup.add(rearHatch);
  rearHatchGeo.dispose();

  const rearRibGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.048 * S, L.bodyH * 0.82, 0.058 * S, 0.010 * S, 2, smoothVal));
  for (const sx of [-1, 1]) {
    const rib = makeMesh(`pod_rear_rib_${sx > 0 ? 'l' : 'r'}`, rearRibGeo, matBrass);
    rib.position.set(sx * (L.podW * 0.34), L.bodyCenterY, -(L.podD * 0.5 + 0.024 * S));
    animGroup.add(rib);
  }
  rearRibGeo.dispose();

  const matRearDecal = makeCanvasDecal('mat_pod_rear_plaque', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#2A231B';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = '#E6C27A';
    ctx2d.font = 'bold 28px serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('UNIT IV-G', w * 0.5, h * 0.46, w - 36);
    ctx2d.font = '20px serif';
    ctx2d.fillText('STASIS POD', w * 0.5, h * 0.74, w - 36);
  }, { width: 256, height: 128, roughness: 0.36, metalness: 0.25 });
  mountSurfaceDecal('pod_rear_plaque_decal', rearHatch, matRearDecal, [0.32 * S, 0.15 * S], {
    face: '-z',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  const matCrestDecal = makeCanvasDecal('mat_pod_front_crest', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#2B2118';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#F2C96B';
    ctx2d.font = 'bold 26px serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('SERVITOR', w * 0.5, h * 0.62, w - 32);
  }, { width: 256, height: 96, roughness: 0.34, metalness: 0.28 });
  mountSurfaceDecal('pod_plinth_crest', plinth2, matCrestDecal, [0.34 * S, 0.072 * S], {
    face: '+z',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // 8. Articulated Twin Gothic Lancet Doors (door_l_pivot & door_r_pivot)
  const frameBarW = 0.056 * S;
  const openRad = openAmount * 1.48;
  const hingeBarrelGeo = new THREE.CylinderGeometry(0.018 * S, 0.018 * S, 0.09 * S, 8);
  const doorNodes = [];

  for (const side of ['l', 'r']) {
    const sgn = side === 'l' ? 1 : -1;
    const pivotName = `door_${side}_pivot`;
    const limits = side === 'l' ? { y: [0, 95] } : { y: [-95, 0] };
    const doorPivot = markNamedPart(mountPivotAtLocal(pivotName, animGroup, [sgn * L.doorHingeX, L.bodyCenterY, L.doorHingeZ], {
      role: 'door_hinge',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['y'],
      limitsDeg: limits,
      defaultOpenRatio: openAmount
    }));
    const doorOffset = makeOffsetGroup(doorPivot, `door_${side}_open_offset`, { rot: [0, sgn * openRad, 0] });
    doorNodes.push({ side, pivot: doorPivot, offset: doorOffset });

    const leafCenterX = -sgn * (L.doorLeafW * 0.5);
    const outerStileX = -sgn * (frameBarW * 0.5);
    const innerStileX = -sgn * (L.doorLeafW - frameBarW * 0.5);

    const stileGeo = bakeConvexEdgeHighlight(makeRoundedBox(frameBarW, L.doorLeafH, L.doorThick, 0.008 * S, 2, smoothVal));
    const outerStile = makeMesh(`door_${side}_outer_stile`, stileGeo, matIron);
    outerStile.position.set(outerStileX, 0, 0);
    doorOffset.add(outerStile);

    const innerStile = makeMesh(`door_${side}_inner_stile`, stileGeo, matIron);
    innerStile.position.set(innerStileX, 0, 0);
    doorOffset.add(innerStile);
    stileGeo.dispose();

    const railW = L.doorLeafW - frameBarW * 1.85;
    const railGeo = bakeConvexEdgeHighlight(makeRoundedBox(railW, frameBarW * 1.15, L.doorThick * 0.96, 0.007 * S, 2, smoothVal));
    for (const [rIdx, ry] of [-L.doorLeafH * 0.5 + frameBarW * 0.55, L.doorLeafH * 0.5 - frameBarW * 0.55, -L.doorLeafH * 0.14].entries()) {
      const rail = makeMesh(`door_${side}_rail_${rIdx + 1}`, railGeo, matIron);
      rail.position.set(leafCenterX, ry, 0);
      doorOffset.add(rail);
    }
    railGeo.dispose();

    const mullionGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.022 * S, L.doorLeafH - frameBarW * 2, 0.022 * S, 0.005 * S, 1, smoothVal));
    const mullion = makeMesh(`door_${side}_mullion`, mullionGeo, matBrass);
    mullion.position.set(leafCenterX, 0, 0.008 * S);
    doorOffset.add(mullion);
    mullionGeo.dispose();

    const glassW = Math.max(0.08 * S, L.doorLeafW - frameBarW * 1.9);
    const glassH = L.doorLeafH - frameBarW * 2.1;
    const glassGeo = makeRoundedBox(glassW, glassH, 0.014 * S, 0.003 * S, 1, 2.0);
    const glassPane = markNamedPart(makeMesh(`door_${side}_glass`, glassGeo, matGlass, false));
    glassPane.position.set(leafCenterX, 0, -0.002 * S);
    doorOffset.add(glassPane);
    glassGeo.dispose();

    const handleRing = makeMesh(`door_${side}_handle`, new THREE.TorusGeometry(0.036 * S, 0.009 * S, 8, 14), matBrass);
    handleRing.position.set(innerStileX, -0.06 * S, L.doorThick * 0.5 + 0.016 * S);
    doorOffset.add(handleRing);

    for (const [hIdx, hy] of [-L.doorLeafH * 0.34, L.doorLeafH * 0.34].entries()) {
      const barrel = makeMesh(`door_${side}_hinge_barrel_${hIdx + 1}`, hingeBarrelGeo, matBrass);
      barrel.position.set(0, hy, 0);
      doorOffset.add(barrel);
    }

    if (side === 'l') {
      const claspGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.075 * S, 0.11 * S, 0.022 * S, 0.007 * S, 1, smoothVal));
      const clasp = makeMesh('door_l_lock_clasp', claspGeo, matBrass);
      clasp.position.set(-L.doorLeafW + 0.015 * S, 0.06 * S, L.doorThick * 0.5 + 0.012 * S);
      doorOffset.add(clasp);
      claspGeo.dispose();

      const claspGem = makeMesh('door_l_lock_gem', bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.022 * S, 0))), matCore, false);
      claspGem.position.set(-L.doorLeafW + 0.015 * S, 0.06 * S, L.doorThick * 0.5 + 0.028 * S);
      doorOffset.add(claspGem);
    }
  }
  hingeBarrelGeo.dispose();

  // 9. Standard Sockets & Analytical Colliders
  addSocket('interior_socket', animGroup, [0, L.plinthH + L.border + 0.04 * S, L.innerBackZ + L.recessDepth * 0.44], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', animGroup, [0, L.crownBaseY + L.crownH + (L.hasSpireAndPipes ? 0.56 * S : 0.025 * S), 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup', 'vfx_status']
  });
  addSocket('slot_1', animGroup, [-(L.podW * 0.5 + 0.10 * S), L.plinthH + 0.14 * S, -L.podD * 0.22], [0, -Math.PI * 0.5, 0], {
    accepts: ['pipe_port', 'prop_small']
  });

  addAutoCollider([plinth1, plinth2, bodyMesh, crownMesh], {
    name: 'col_pod_body',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  for (const dn of doorNodes) {
    addAutoCollider(dn.offset, {
      name: `col_door_${dn.side}`,
      type: 'box',
      parentNode: dn.pivot,
      layer: 'prop'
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