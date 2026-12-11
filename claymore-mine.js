// Asset: claymore_mine | Pack: gameplay_trigger | OpenPoly3D V1.0 Recipe
// Tactical directional claymore mine with curved chassis, folding scissor legs, hinged arming cover & laser pod

export const meta = {
  id: 'claymore_mine',
  name: 'Tactical Claymore Mine',
  pack: 'gameplay_trigger',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.45,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'kinetic_trap_trigger', 'hinged_arming_cover', 'customizable_colorway'],
  sceneTags: ['tactical', 'mine', 'trap', 'trigger', 'military', 'prop', 'gameplay'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside top recessed arming bay for detonator fuse module or status VFX',
    top_stack: 'Top center of hinged arming cover for small tactical tags or beacons',
    slot_1: 'Front directional emitter anchor facing +Z for laser tripwire or trigger VFX'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'olive_drab',
      options: ['olive_drab', 'desert_tan', 'urban_stealth']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    bodyWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.48,
      min: 0.38,
      max: 0.62,
      step: 0.02
    },
    hasLaserModule: {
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
      max: 1.5,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Olive Drab Armed',
      values: { colorway: 'olive_drab', accentColor: '', bodyWidth: 0.48, hasLaserModule: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Field Classic',
      values: { colorway: 'desert_tan', accentColor: '', bodyWidth: 0.38, hasLaserModule: false, openAmount: 0.0, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Heavy Stealth Sensor',
      values: { colorway: 'urban_stealth', accentColor: '', bodyWidth: 0.62, hasLaserModule: true, openAmount: 0.6, nightMode: false, scale: 1.35 }
    },
    night_or_state: {
      label: 'Night Tripwire Active',
      values: { colorway: 'urban_stealth', accentColor: '#FF2A55', bodyWidth: 0.50, hasLaserModule: true, openAmount: 0.8, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Wide Desert Classic',
      values: { colorway: 'desert_tan', accentColor: '#FF9E2C', bodyWidth: 0.54, hasLaserModule: false, openAmount: 0.4, nightMode: false, scale: 1.15 }
    }
  },
  relatedAssets: [
    'tactical_clacker_detonator',
    'laser_tripwire_beacon',
    'ammo_supply_crate',
    'foldable_barricade_barrier'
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
    makeLatheProfile, makeLoftSurface, makeTaperedTube,
    makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['olive_drab', 'desert_tan', 'urban_stealth'], 'olive_drab');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const bodyWidth = clamp(options.bodyWidth, 0.38, 0.62, 0.48);
  const hasLaserModule = options.hasLaserModule !== undefined ? Boolean(options.hasLaserModule) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.7, 1.5, 1.0);

  setAppliedOptions({
    colorway, accentColor, bodyWidth, hasLaserModule, openAmount, nightMode, scale: scaleVal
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
    olive_drab:    { body: '#4D5D3B', rubber: '#2B3036', steel: '#3D444E', brass: '#D4A24C', led: '#FF3B4E', stencil: '#E6D8A8' },
    desert_tan:    { body: '#B59B72', rubber: '#3A342D', steel: '#4A4640', brass: '#D9A74A', led: '#FF9E2C', stencil: '#2D271E' },
    urban_stealth: { body: '#3B424D', rubber: '#20242A', steel: '#525B68', brass: '#B8C4D0', led: '#00E5FF', stencil: '#D7E0EA' }
  };
  const pal = PALETTES[colorway] || PALETTES.olive_drab;
  const ledHex = resolveHex(accentColor, pal.led);

  const S = scaleVal;
  const bodyW = bodyWidth * S;
  const bodyH = 0.22 * S;
  const bodyD = 0.082 * S;
  const curveDepth = 0.044 * S;
  const legH = 0.145 * S;
  const bodyBottomY = legH;
  const bodyCenterY = bodyBottomY + bodyH * 0.5;
  const bodyTopY = bodyBottomY + bodyH;
  const legMountX = bodyW * 0.32;
  const legMountZ = -curveDepth * (0.32 / 0.5) * (0.32 / 0.5);
  const bayW = 0.135 * S;
  const bayH = 0.042 * S;
  const bayD = 0.072 * S;
  const bayCenterZ = -0.004 * S;
  const lidHingeY = bodyTopY + bayH * 0.82;
  const lidHingeZ = bayCenterZ - bayD * 0.5;
  const rPlug = 0.022 * S;
  const rLeg = 0.0095 * S;
  const rRivet = 0.0085 * S;
  const rLens = 0.011 * S;
  const rWire = 0.0065 * S;

  const L = strictLayout({
    S, bodyW, bodyH, bodyD, curveDepth, legH,
    bodyBottomY, bodyCenterY, bodyTopY,
    legMountX, legMountZ,
    bayW, bayH, bayD, bayCenterZ,
    lidHingeY, lidHingeZ,
    rPlug, rLeg, rRivet, rLens, rWire
  });

  const evalBodyZ = (x) => {
    const u = x / (L.bodyW * 0.5);
    return -L.curveDepth * u * u;
  };

  const makeRoundedRect2D = (halfU, halfV, cornerR) => {
    const cr = Math.min(cornerR, halfU * 0.45, halfV * 0.45);
    const pts = [];
    const corners = [
      [halfU - cr, halfV - cr, 0],
      [-(halfU - cr), halfV - cr, Math.PI * 0.5],
      [-(halfU - cr), -(halfV - cr), Math.PI],
      [halfU - cr, -(halfV - cr), Math.PI * 1.5]
    ];
    for (const [cx, cy, a0] of corners) {
      for (let i = 0; i <= 3; i++) {
        const a = a0 + (i / 3) * (Math.PI * 0.5);
        pts.push([cx + Math.cos(a) * cr, cy + Math.sin(a) * cr]);
      }
    }
    return pts;
  };

  const matBody = makeMat('mat_claymore_body', 'primary_surface', {
    color: pal.body,
    roughness: 0.70,
    metalness: 0.04,
    microTexture: true,
    microKind: 'panel_lines',
    weathering: roleProfile.weatheringPreset || 'subtle'
  });
  const matRubber = makeMat('mat_claymore_rubber', 'secondary_trim', {
    color: pal.rubber,
    roughness: 0.88,
    metalness: 0.02,
    microTexture: true,
    microKind: 'rubber'
  });
  const matSteel = makeMat('mat_claymore_steel', 'metal_hardware', {
    color: pal.steel,
    roughness: 0.32,
    metalness: 0.54,
    hdrMetalness: 0.86
  });
  const matBrass = makeMat('mat_claymore_brass', 'metal_hardware', {
    color: pal.brass,
    roughness: 0.24,
    metalness: 0.58,
    hdrMetalness: 0.92
  });
  const matLens = makeMat('mat_claymore_lens', 'glass_clear', {
    color: '#A8DCFF',
    roughness: 0.10,
    metalness: 0.14,
    transparent: true,
    opacity: 0.42,
    depthWrite: false
  });
  const matLed = makeMat('mat_claymore_led', 'emissive_core', {
    color: ledHex,
    roughness: 0.14,
    metalness: 0.12,
    emissive: ledHex,
    emissiveIntensity: nightMode ? 1.45 : 0.24,
    dayEmissive: ledHex,
    dayEmissiveIntensity: 0.24,
    nightEmissive: ledHex,
    nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.olive_drab;
    const lHex = rHex(applied.accentColor, p.led);
    if (matByName.mat_claymore_body) matByName.mat_claymore_body.color.set(p.body);
    if (matByName.mat_claymore_rubber) matByName.mat_claymore_rubber.color.set(p.rubber);
    if (matByName.mat_claymore_steel) matByName.mat_claymore_steel.color.set(p.steel);
    if (matByName.mat_claymore_brass) matByName.mat_claymore_brass.color.set(p.brass);
    if (matByName.mat_claymore_led) {
      matByName.mat_claymore_led.color.set(lHex);
      setDayEmissive(matByName.mat_claymore_led, lHex, 0.24);
      setNightEmissive(matByName.mat_claymore_led, lHex, 1.45);
    }
  });

  // 1. Primary Curved Directional Chassis (Lofted along X-arc)
  const bodyPath = [];
  const pathSteps = 8;
  for (let i = 0; i <= pathSteps; i++) {
    const u = -1 + (2 * i) / pathSteps;
    const x = u * (L.bodyW * 0.5);
    bodyPath.push([x, L.bodyCenterY, evalBodyZ(x)]);
  }
  const sEnd = makeRoundedRect2D(L.bodyH * 0.45, L.bodyD * 0.45, 0.014 * S);
  const sMid = makeRoundedRect2D(L.bodyH * 0.50, L.bodyD * 0.50, 0.016 * S);
  const sCenter = makeRoundedRect2D(L.bodyH * 0.515, L.bodyD * 0.52, 0.016 * S);
  const bodyGeo = makeLoftSurface(bodyPath, [
    { t: 0.0, profile: sEnd },
    { t: 0.06, profile: sMid },
    { t: 0.5, profile: sCenter },
    { t: 0.94, profile: sMid },
    { t: 1.0, profile: sEnd }
  ], {
    tubularSeg: 18,
    radialSeg: 16,
    normalHint: [0, 1, 0],
    binormalHint: [0, 0, 1],
    smoothCapNormals: true
  });
  const bodyMesh = markNamedPart(makeMesh('claymore_body', bodyGeo, matBody));
  animGroup.add(bodyMesh);
  bodyGeo.dispose();

  // Top & Bottom Molded Rubber Bumper Strips following exact X-arc
  for (const [bTag, yPos] of [['top', L.bodyTopY - 0.008 * S], ['bot', L.bodyBottomY + 0.008 * S]]) {
    const ribPts = [];
    for (let i = 0; i <= 8; i++) {
      const u = -1 + (2 * i) / 8;
      const x = u * (L.bodyW * 0.49);
      ribPts.push([x, yPos, evalBodyZ(x)]);
    }
    const ribGeo = makeTaperedTube(ribPts, 0.013 * S, 14, 8, {
      profile: 'strap',
      aspect: 3.4,
      normalHint: [0, 0, 1],
      capEnds: true
    });
    const rib = makeMesh(`claymore_bumper_${bTag}`, ribGeo, matRubber);
    animGroup.add(rib);
    ribGeo.dispose();
  }

  // Front & Rear Corner Reinforcement Brackets & Rivets
  const bracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, L.bodyH * 0.78, 0.022 * S, 0.006 * S, 1, 2.8));
  const rivetGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);
  for (const sx of [-1, 1]) {
    const bx = sx * (L.bodyW * 0.44);
    const bz = evalBodyZ(bx);
    const yaw = -sx * Math.atan2(2 * L.curveDepth * 0.88, L.bodyW * 0.5);
    const sideClamp = makeMesh(`claymore_side_clamp_${sx > 0 ? 'l' : 'r'}`, bracketGeo, matSteel);
    sideClamp.position.set(bx, L.bodyCenterY, bz - L.bodyD * 0.42);
    sideClamp.rotation.y = yaw;
    animGroup.add(sideClamp);

    for (const sy of [-1, 1]) {
      const rivFront = makeMesh(`claymore_rivet_f_${sx > 0 ? 'l' : 'r'}_${sy > 0 ? 't' : 'b'}`, rivetGeo, matBrass);
      rivFront.position.set(bx, L.bodyCenterY + sy * (L.bodyH * 0.32), bz + L.bodyD * 0.49);
      animGroup.add(rivFront);

      const rivBack = makeMesh(`claymore_rivet_b_${sx > 0 ? 'l' : 'r'}_${sy > 0 ? 't' : 'b'}`, rivetGeo, matBrass);
      rivBack.position.set(bx, L.bodyCenterY + sy * (L.bodyH * 0.30), bz - L.bodyD * 0.53);
      animGroup.add(rivBack);
    }
  }
  bracketGeo.dispose();
  rivetGeo.dispose();

  // 2. Front Embossed Tactical Stencil Decal ("FRONT TOWARD ENEMY") & Rear Spec Plate
  const matFrontDecal = makeCanvasDecal('mat_claymore_front_decal', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.strokeStyle = pal.stencil;
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(14, 14, w - 28, h - 28);
    ctx2d.fillStyle = pal.stencil;
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.font = 'bold 54px monospace';
    ctx2d.fillText('FRONT TOWARD', w * 0.5, h * 0.36, w - 56);
    ctx2d.font = 'bold 62px monospace';
    ctx2d.fillText('ENEMY', w * 0.5, h * 0.69, w - 56);
  }, { width: 512, height: 256, roughness: 0.72, metalness: 0.04 });

  mountSurfaceDecal('claymore_front_stencil', bodyMesh, matFrontDecal, [L.bodyW * 0.68, L.bodyH * 0.54], {
    face: '+z',
    offsetUV: [0, -0.004 * S],
    surfaceOffset: 0.0045 * S,
    conformToSurface: 'auto',
    parent: animGroup
  });

  const matRearDecal = makeCanvasDecal('mat_claymore_rear_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#1E2228';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = '#E6D8A8';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.font = 'bold 34px monospace';
    ctx2d.fillText('M18-OP3D · ARM SAFE', w * 0.5, h * 0.38, w - 40);
    ctx2d.font = 'bold 26px monospace';
    ctx2d.fillText('LOT 042-TACTICAL', w * 0.5, h * 0.70, w - 40);
  }, { width: 384, height: 128, roughness: 0.42, metalness: 0.18 });

  // Rear Recessed Inspection Plate (Back-3/4 Polish)
  const rearPlateGeo = makeRecessedPanel(L.bodyW * 0.44, L.bodyH * 0.46, 0.024 * S, 0.012 * S, 0.012 * S, 0.004 * S, { upAxis: '-z' });
  const rearPlate = markNamedPart(makeMesh('claymore_rear_panel', rearPlateGeo, matSteel));
  rearPlate.position.set(0, L.bodyCenterY, -L.bodyD * 0.52);
  animGroup.add(rearPlate);
  rearPlateGeo.dispose();

  mountSurfaceDecal('claymore_rear_stencil', rearPlate, matRearDecal, [L.bodyW * 0.36, L.bodyH * 0.28], {
    face: '-z',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // 3. Twin Angled Top Detonator Fuse Wells (Watertight Lathe Plugs)
  const collarGeo = makeLatheProfile([
    [0, 0], [L.rPlug * 1.38, 0], [L.rPlug * 1.28, 0.022 * S],
    [L.rPlug * 1.15, 0.032 * S], [0, 0.032 * S]
  ], 12);
  const plugGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0], [L.rPlug * 0.92, 0], [L.rPlug * 0.92, 0.026 * S],
    [L.rPlug * 1.18, 0.030 * S], [L.rPlug * 1.18, 0.048 * S],
    [L.rPlug * 0.96, 0.056 * S], [0, 0.056 * S]
  ], 10));
  const ringGeo = new THREE.TorusGeometry(0.016 * S, 0.0038 * S, 8, 12);

  for (const sx of [-1, 1]) {
    const px = sx * (L.bodyW * 0.30);
    const pz = evalBodyZ(px);
    const wellGroup = K.makeGroup(`fuse_well_${sx > 0 ? 'l' : 'r'}`);
    wellGroup.position.set(px, L.bodyTopY - 0.010 * S, pz);
    wellGroup.rotation.z = -sx * 0.30;
    animGroup.add(wellGroup);

    const collar = markNamedPart(makeMesh(`claymore_fuse_collar_${sx > 0 ? 'l' : 'r'}`, collarGeo, matSteel));
    wellGroup.add(collar);

    const plug = markNamedPart(makeMesh(`claymore_fuse_plug_${sx > 0 ? 'l' : 'r'}`, plugGeo, matBrass));
    plug.position.set(0, 0.022 * S, 0);
    wellGroup.add(plug);

    const ring = makeMesh(`claymore_fuse_ring_${sx > 0 ? 'l' : 'r'}`, ringGeo, matSteel);
    ring.position.set(sx * 0.018 * S, 0.054 * S, 0);
    ring.rotation.y = Math.PI * 0.5;
    wellGroup.add(ring);
  }
  collarGeo.dispose();
  plugGeo.dispose();
  ringGeo.dispose();

  // 4. Recessed Top Arming Bay, Energy Core Pivot & Hinged Armored Cover (lid_pivot)
  const bayGeo = makeRecessedPanel(L.bayW, L.bayH, L.bayD, 0.014 * S, L.bayH * 0.68, 0.005 * S, { upAxis: '+y' });
  const bayMesh = markNamedPart(makeMesh('claymore_arming_bay', bayGeo, matSteel));
  bayMesh.position.set(0, L.bodyTopY + L.bayH * 0.32, L.bayCenterZ);
  animGroup.add(bayMesh);
  bayGeo.dispose();

  const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.bodyTopY + L.bayH * 0.42, L.bayCenterZ], {
    role: 'energy_core',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-180, 180] }
  }));
  const coreGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.018 * S, 0)));
  const coreMesh = makeMesh('claymore_arming_core', coreGeo, matLed, false);
  corePivot.add(coreMesh);
  coreGeo.dispose();

  const pinGeo = makeLatheProfile([[0, 0], [0.006 * S, 0], [0.006 * S, 0.022 * S], [0, 0.022 * S]], 8);
  for (const sx of [-1, 1]) {
    const termPin = makeMesh(`claymore_terminal_${sx > 0 ? 'l' : 'r'}`, pinGeo, matBrass);
    termPin.position.set(sx * 0.036 * S, L.bodyTopY + L.bayH * 0.28, L.bayCenterZ);
    animGroup.add(termPin);
  }
  pinGeo.dispose();

  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.lidHingeY, L.lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-110, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.48, 0, 0] });

  const lidGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bayW + 0.014 * S, 0.022 * S, L.bayD + 0.012 * S, 0.006 * S, 1, 2.6));
  const lidMesh = markNamedPart(makeMesh('claymore_arming_lid', lidGeo, matBody));
  lidMesh.position.set(0, 0.011 * S, L.bayD * 0.5);
  lidOffset.add(lidMesh);
  lidGeo.dispose();

  // Iconic Center Peep Sight mounted atop the Hinged Cover
  const sightPts = [
    [-0.032 * S, 0], [0.032 * S, 0], [0.024 * S, 0.034 * S],
    [0.010 * S, 0.034 * S], [0, 0.016 * S], [-0.010 * S, 0.034 * S],
    [-0.024 * S, 0.034 * S]
  ];
  const sightGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(sightPts, 0.024 * S, 0.003 * S, {
    axis: 'z',
    cornerRadius: 0.003 * S,
    bevelSegments: 1
  }));
  const sightMesh = markNamedPart(makeMesh('claymore_peep_sight', sightGeo, matSteel));
  sightMesh.position.set(0, 0.018 * S, L.bayD * 0.52);
  lidOffset.add(sightMesh);
  sightGeo.dispose();

  const latchGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.014 * S, 0.016 * S, 0.004 * S, 1, 2.6));
  const latch = makeMesh('claymore_lid_latch', latchGeo, matBrass);
  latch.position.set(0, 0.004 * S, L.bayD + 0.008 * S);
  lidOffset.add(latch);
  latchGeo.dispose();

  // 5. Side Arming Safety Lever (lever_pivot) — Hero Asymmetric Accent on Left Flank (+X)
  const leverX = L.bodyW * 0.50;
  const leverZ = evalBodyZ(leverX);
  const leverHousingGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.034 * S, 0.072 * S, 0.056 * S, 0.008 * S, 1, 2.6));
  const leverHousing = markNamedPart(makeMesh('claymore_safety_housing', leverHousingGeo, matSteel));
  leverHousing.position.set(leverX + 0.008 * S, L.bodyCenterY + 0.012 * S, leverZ);
  animGroup.add(leverHousing);
  leverHousingGeo.dispose();

  const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [leverX + 0.022 * S, L.bodyCenterY + 0.012 * S, leverZ], {
    role: 'safety_lever',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-60, 0] },
    defaultOpenRatio: openAmount
  }));
  const leverOffset = makeOffsetGroup(leverPivot, 'lever_open_offset', { rot: [-openAmount * 0.85, 0, 0] });
  const leverStemGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.016 * S, 0.054 * S, 0.016 * S, 0.004 * S, 1, 2.6));
  const leverStem = makeMesh('claymore_safety_lever', leverStemGeo, matBrass);
  leverStem.position.set(0.006 * S, 0.022 * S, 0);
  leverOffset.add(leverStem);
  leverStemGeo.dispose();

  const leverTipGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.022 * S, 0.022 * S, 0.024 * S, 0.005 * S, 1, 2.6));
  const leverTip = makeMesh('claymore_safety_tip', leverTipGeo, matLed, false);
  leverTip.position.set(0.008 * S, 0.048 * S, 0);
  leverOffset.add(leverTip);
  leverTipGeo.dispose();

  // 6. Optional Tactical Laser Tripwire Pod & Coiled Firing Wire (Structure Knob)
  if (hasLaserModule) {
    const podGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.155 * S, 0.046 * S, 0.054 * S, 0.010 * S, 2, 2.4));
    const podMesh = markNamedPart(makeMesh('claymore_laser_pod', podGeo, matRubber));
    podMesh.position.set(0, L.bodyBottomY + 0.032 * S, L.bodyD * 0.48 + 0.016 * S);
    animGroup.add(podMesh);
    podGeo.dispose();

    const bezelGeo = makeLatheProfile([
      [0, 0], [L.rLens * 1.45, 0], [L.rLens * 1.45, 0.012 * S],
      [L.rLens * 1.15, 0.016 * S], [0, 0.016 * S]
    ], 10);
    const diodeGeo = new THREE.SphereGeometry(L.rLens * 0.72, 10, 8);
    const lensGeo = new THREE.SphereGeometry(L.rLens * 1.05, 10, 8);

    for (const [li, lx] of [[1, -0.046 * S], [2, 0], [3, 0.046 * S]]) {
      const bezel = makeMesh(`claymore_laser_bezel_${li}`, bezelGeo, matSteel);
      bezel.rotation.x = Math.PI * 0.5;
      bezel.position.set(lx, L.bodyBottomY + 0.032 * S, L.bodyD * 0.48 + 0.036 * S);
      animGroup.add(bezel);

      const diode = makeMesh(`claymore_laser_diode_${li}`, diodeGeo, matLed, false);
      diode.position.set(lx, L.bodyBottomY + 0.032 * S, L.bodyD * 0.48 + 0.044 * S);
      animGroup.add(diode);

      const glassCap = makeMesh(`claymore_laser_lens_${li}`, lensGeo, matLens, false);
      glassCap.scale.set(1, 1, 0.45);
      glassCap.position.set(lx, L.bodyBottomY + 0.032 * S, L.bodyD * 0.48 + 0.050 * S);
      animGroup.add(glassCap);
    }
    bezelGeo.dispose();
    diodeGeo.dispose();
    lensGeo.dispose();

    // Coiled Rear Firing Wire leading to Grounded Anchor Stake (Hero Back-3/4 Asymmetry)
    const wireStartX = -L.bodyW * 0.30;
    const wireStartZ = evalBodyZ(wireStartX);
    const stakeX = -L.bodyW * 0.54;
    const stakeZ = -0.115 * S;
    const wirePts = [
      [wireStartX, L.bodyTopY + 0.036 * S, wireStartZ],
      [wireStartX - 0.055 * S, L.bodyTopY + 0.025 * S, wireStartZ - 0.045 * S],
      [wireStartX - 0.085 * S, L.bodyCenterY, wireStartZ - 0.075 * S],
      [stakeX + 0.030 * S, 0.045 * S, stakeZ + 0.025 * S],
      [stakeX, 0.042 * S, stakeZ]
    ];
    const wireGeo = makeTaperedTube(wirePts, L.rWire, 16, 8, { profile: 'round', capEnds: true });
    const wireMesh = markNamedPart(makeMesh('claymore_trigger_wire', wireGeo, matRubber));
    animGroup.add(wireMesh);
    wireGeo.dispose();

    const stakeGeo = makeLatheProfile([
      [0, 0], [0.026 * S, 0], [0.026 * S, 0.012 * S],
      [0.014 * S, 0.016 * S], [0.014 * S, 0.056 * S],
      [0.022 * S, 0.062 * S], [0.018 * S, 0.072 * S], [0, 0.072 * S]
    ], 10);
    const stakeMesh = markNamedPart(makeMesh('claymore_wire_stake', stakeGeo, matSteel));
    stakeMesh.position.set(stakeX, 0, stakeZ);
    animGroup.add(stakeMesh);
    stakeGeo.dispose();
  }

  // 7. Twin Folding Scissor Legs (leg_l_pivot & leg_r_pivot) — Planted Flat at y = 0
  const knuckleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.052 * S, 0.032 * S, 0.048 * S, 0.008 * S, 1, 2.6));
  const footPadGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.038 * S, 0.016 * S, 0.046 * S, 0.006 * S, 1, 2.6));

  for (const [side, sx] of [['l', 1], ['r', -1]]) {
    const legPivot = markNamedPart(mountPivotAtLocal(`leg_${side}_pivot`, animGroup, [sx * L.legMountX, L.bodyBottomY, L.legMountZ], {
      role: 'folding_leg',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['x'],
      limitsDeg: { x: [-75, 15] }
    }));

    const knuckle = makeMesh(`claymore_leg_knuckle_${side}`, knuckleGeo, matSteel);
    knuckle.position.set(0, 0.006 * S, 0);
    legPivot.add(knuckle);

    for (const [fzTag, sz] of [['f', 1], ['b', -1]]) {
      const footX = sx * 0.034 * S;
      const footY = -L.legH + 0.008 * S;
      const footZ = sz * 0.092 * S;
      makeStrutBetween(`claymore_leg_${side}_${fzTag}`, [0, 0.006 * S, 0], [footX, footY, footZ], L.rLeg, matSteel, {
        embedA: 0.012 * S,
        embedB: 0.006 * S,
        radialSeg: 8,
        parent: legPivot
      });

      const footPad = makeMesh(`claymore_foot_${side}_${fzTag}`, footPadGeo, matRubber);
      footPad.position.set(footX, footY, footZ);
      legPivot.add(footPad);
    }

    // Scissor Cross-Brace Connecting Front & Rear Struts
    makeStrutBetween(
      `claymore_leg_brace_${side}`,
      [sx * 0.018 * S, -L.legH * 0.52, 0.048 * S],
      [sx * 0.018 * S, -L.legH * 0.52, -0.048 * S],
      L.rLeg * 0.72,
      matBrass,
      { embed: 0.008 * S, radialSeg: 6, parent: legPivot }
    );
  }
  knuckleGeo.dispose();
  footPadGeo.dispose();

  // 8. Standard Sockets & Analytical Physics Collider
  addSocket('interior_socket', animGroup, [0, L.bodyTopY + L.bayH * 0.45, L.bayCenterZ], [0, 0, 0], {
    accepts: ['pickup', 'vfx_status']
  });
  addSocket('top_stack', lidOffset, [0, 0.054 * S, L.bayD * 0.5], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', animGroup, [0, L.bodyBottomY + 0.032 * S, L.bodyD * 0.5 + 0.052 * S], [0, 0, 0], {
    accepts: ['vfx_muzzle', 'vfx_status']
  });

  addAutoCollider(animGroup, {
    name: 'col_claymore_body',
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