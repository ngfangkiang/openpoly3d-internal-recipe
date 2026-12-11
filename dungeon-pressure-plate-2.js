// Asset: dungeon_pressure_plate | Pack: dungeon_pack | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: hinge_mechanism | Pivot: bottom-center

export const meta = {
  id: 'dungeon_pressure_plate',
  name: 'Dungeon Pressure Plate',
  pack: 'dungeon_pack',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.75,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'pressure_trigger', 'kinetic_trap', 'customizable_colorway'],
  sceneTags: ['dungeon', 'trap', 'pressure_plate', 'trigger', 'mechanism', 'fantasy'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Center of movable pressure slab for weighted crates, statues, or trigger VFX',
    slot_1: 'Front bezel status emitter anchor for trap armed or triggered indicators'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'crypt_slate',
      options: ['crypt_slate', 'obsidian_rune', 'mossy_temple']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    plateWidth: {
      type: 'number',
      group: 'proportion',
      default: 1.10,
      min: 0.85,
      max: 1.45,
      step: 0.05
    },
    hasCornerClamps: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    triggered: {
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
      label: 'Crypt Slate Plate',
      values: { colorway: 'crypt_slate', accentColor: '', plateWidth: 1.10, hasCornerClamps: true, triggered: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Temple Pad',
      values: { colorway: 'mossy_temple', accentColor: '', plateWidth: 0.85, hasCornerClamps: false, triggered: 0.0, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Grand Obsidian Trigger',
      values: { colorway: 'obsidian_rune', accentColor: '#FF9E2C', plateWidth: 1.45, hasCornerClamps: true, triggered: 0.8, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Armed Arcane Trap',
      values: { colorway: 'obsidian_rune', accentColor: '#00E5FF', plateWidth: 1.15, hasCornerClamps: true, triggered: 1.0, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Unclamped Relic Pad',
      values: { colorway: 'mossy_temple', accentColor: '#FF3B6B', plateWidth: 1.30, hasCornerClamps: false, triggered: 0.4, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'dungeon_floor_spike_trap',
    'dungeon_wall_lever',
    'dungeon_dart_dispenser',
    'weighted_stone_cube'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, rand,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel,
    makeBeveledExtrude, makeLatheProfile, makeTaperedTube,
    makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['crypt_slate', 'obsidian_rune', 'mossy_temple'], 'crypt_slate');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const plateWidth = clamp(options.plateWidth, 0.85, 1.45, 1.10);
  const hasCornerClamps = options.hasCornerClamps !== undefined ? Boolean(options.hasCornerClamps) : true;
  const triggered = clamp(options.triggered, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, plateWidth, hasCornerClamps, triggered, nightMode, scale: scaleVal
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
    crypt_slate:   { frame: '#555E6B', slab: '#7A8391', iron: '#3A414A', brass: '#D4A24C', rune: '#FF9E2C', decalBg: '#4B5360' },
    obsidian_rune: { frame: '#323742', slab: '#4A5161', iron: '#2A2F38', brass: '#C99A4E', rune: '#00E5FF', decalBg: '#2A303C' },
    mossy_temple:  { frame: '#5E685A', slab: '#7E8878', iron: '#43483F', brass: '#CCA052', rune: '#FF3B6B', decalBg: '#4E574B' }
  };
  const pal = PALETTES[colorway] || PALETTES.crypt_slate;
  const runeHex = resolveHex(accentColor, pal.rune);

  const S = scaleVal;
  const frameW = plateWidth * S;
  const frameD = plateWidth * S;
  const frameH = 0.135 * S;
  const borderW = 0.135 * S;
  const recessDepth = 0.088 * S;
  const cavityFloorY = frameH - recessDepth;
  const plateGap = 0.014 * S;
  const plateW = frameW - borderW * 2 - plateGap * 2;
  const plateH = 0.072 * S;
  const pressTravel = 0.044 * S;
  const plateRestY = frameH + 0.016 * S;
  const rMedallion = plateW * 0.28;
  const medallionH = 0.016 * S;
  const rBezel = rMedallion * 0.42;
  const rCrystal = rBezel * 0.56;
  const leverZ = -frameD * 0.5 + borderW * 0.44;
  const leverY = frameH + 0.036 * S;

  const L = strictLayout({
    S, frameW, frameD, frameH, borderW, recessDepth, cavityFloorY,
    plateGap, plateW, plateH, pressTravel, plateRestY,
    rMedallion, medallionH, rBezel, rCrystal, leverZ, leverY,
    hasCornerClamps
  });

  const smoothVal = roleProfile.smoothness || 2.35;
  const dayRuneIntensity = triggered > 0.25 ? 0.55 : 0.22;

  const matFrame = makeMat('mat_plate_frame', 'primary_surface', {
    color: pal.frame, roughness: 0.90, metalness: 0.02,
    microTexture: true, microKind: 'stone', weathering: roleProfile.weatheringPreset || 'subtle'
  });
  const matSlab = makeMat('mat_plate_slab', 'stone_mineral', {
    color: pal.slab, roughness: 0.86, metalness: 0.03,
    microTexture: true, microKind: 'stone', weathering: roleProfile.weatheringPreset || 'subtle'
  });
  const matIron = makeMat('mat_plate_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.30, metalness: 0.55, hdrMetalness: 0.88,
    microTexture: true, microKind: 'metal'
  });
  const matBrass = makeMat('mat_plate_brass', 'secondary_trim', {
    color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
  });
  const matRune = makeMat('mat_plate_rune', 'emissive_core', {
    color: runeHex, roughness: 0.12, metalness: 0.14,
    emissive: runeHex, emissiveIntensity: nightMode ? 1.45 : dayRuneIntensity,
    dayEmissive: runeHex, dayEmissiveIntensity: dayRuneIntensity,
    nightEmissive: runeHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  const matRuneDecal = makeCanvasDecal('mat_plate_rune_decal', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    const rOuter = w * 0.44;
    ctx2d.fillStyle = pal.decalBg;
    ctx2d.fillRect(0, 0, w, h);

    ctx2d.strokeStyle = pal.brass;
    ctx2d.lineWidth = 8;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rOuter, 0, Math.PI * 2);
    ctx2d.stroke();

    ctx2d.strokeStyle = runeHex;
    ctx2d.lineWidth = 5;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rOuter * 0.78, 0, Math.PI * 2);
    ctx2d.stroke();

    for (let i = 0; i < 8; i++) {
      const ang = (i * Math.PI) / 4;
      const x0 = cx + Math.cos(ang) * (rOuter * 0.56);
      const y0 = cy + Math.sin(ang) * (rOuter * 0.56);
      const x1 = cx + Math.cos(ang) * (rOuter * 0.94);
      const y1 = cy + Math.sin(ang) * (rOuter * 0.94);
      ctx2d.beginPath();
      ctx2d.moveTo(x0, y0);
      ctx2d.lineTo(x1, y1);
      ctx2d.stroke();
    }

    ctx2d.strokeStyle = pal.brass;
    ctx2d.lineWidth = 4;
    ctx2d.beginPath();
    for (let i = 0; i < 4; i++) {
      const ang = (i * Math.PI) / 2 + Math.PI / 4;
      const px = cx + Math.cos(ang) * (rOuter * 0.66);
      const py = cy + Math.sin(ang) * (rOuter * 0.66);
      if (i === 0) ctx2d.moveTo(px, py);
      else ctx2d.lineTo(px, py);
    }
    ctx2d.closePath();
    ctx2d.stroke();
  }, {
    width: 256,
    height: 256,
    clipCircle: true,
    roughness: 0.42,
    metalness: 0.22,
    dayEmissive: runeHex,
    dayEmissiveIntensity: 0.14,
    nightEmissive: runeHex,
    nightEmissiveIntensity: 0.72,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.crypt_slate;
    const rColor = rHex(applied.accentColor, p.rune);
    const trig = Number(applied.triggered) || 0;
    const dayInt = trig > 0.25 ? 0.55 : 0.22;
    if (matByName.mat_plate_frame) matByName.mat_plate_frame.color.set(p.frame);
    if (matByName.mat_plate_slab) matByName.mat_plate_slab.color.set(p.slab);
    if (matByName.mat_plate_iron) matByName.mat_plate_iron.color.set(p.iron);
    if (matByName.mat_plate_brass) matByName.mat_plate_brass.color.set(p.brass);
    if (matByName.mat_plate_rune) {
      matByName.mat_plate_rune.color.set(rColor);
      setDayEmissive(matByName.mat_plate_rune, rColor, dayInt);
      setNightEmissive(matByName.mat_plate_rune, rColor, 1.45);
    }
    if (matByName.mat_plate_rune_decal) {
      setDayEmissive(matByName.mat_plate_rune_decal, rColor, 0.14);
      setNightEmissive(matByName.mat_plate_rune_decal, rColor, 0.72);
    }
  });

  // 1. Primary outer recessed stone housing + wider beveled skirt
  const skirtGeo = bakeConvexEdgeHighlight(makeRoundedBox(
    L.frameW + 0.056 * S, 0.044 * S, L.frameD + 0.056 * S, 0.014 * S,
    { segments: 2, smoothness: smoothVal, taper: 0.94 }
  ));
  const skirtMesh = markNamedPart(makeMesh('plate_plinth_skirt', skirtGeo, matFrame));
  skirtMesh.position.set(0, 0.022 * S, 0);
  animGroup.add(skirtMesh);
  skirtGeo.dispose();

  const frameGeo = bakeConvexEdgeHighlight(makeRecessedPanel(
    L.frameW, L.frameH, L.frameD, L.borderW, L.recessDepth, 0.018 * S, { upAxis: '+y' }
  ));
  const frameMesh = markNamedPart(makeMesh('plate_frame_base', frameGeo, matFrame));
  frameMesh.position.set(0, L.frameH * 0.5, 0);
  animGroup.add(frameMesh);
  frameGeo.dispose();

  // Internal dark iron pit floor liner + 4 compression spring posts
  const cavitySpan = L.frameW - L.borderW * 2 - 0.024 * S;
  const pitLinerGeo = makeRoundedBox(cavitySpan, 0.016 * S, cavitySpan, 0.005 * S, 1, 2.4);
  const pitLiner = markNamedPart(makeMesh('plate_pit_liner', pitLinerGeo, matIron));
  pitLiner.position.set(0, L.cavityFloorY + 0.008 * S, 0);
  animGroup.add(pitLiner);
  pitLinerGeo.dispose();

  const rSpring = 0.036 * S;
  const springH = (L.plateRestY - L.cavityFloorY) + 0.012 * S;
  const springProfile = [
    [0, 0],
    [rSpring * 1.15, 0],
    [rSpring * 1.15, springH * 0.12],
    [rSpring * 0.78, springH * 0.20],
    [rSpring * 1.02, springH * 0.34],
    [rSpring * 0.72, springH * 0.48],
    [rSpring * 1.02, springH * 0.62],
    [rSpring * 0.72, springH * 0.76],
    [rSpring * 0.96, springH * 0.90],
    [rSpring * 0.96, springH],
    [0, springH]
  ];
  const springGeo = makeLatheProfile(springProfile, 12);
  const springOff = L.plateW * 0.33;
  for (const [sx, sTag] of [[-1, 'r'], [1, 'l']]) {
    for (const [sz, zTag] of [[-1, 'b'], [1, 'f']]) {
      const springPost = makeMesh(`plate_spring_${sTag}_${zTag}`, springGeo, matIron);
      springPost.position.set(sx * springOff, L.cavityFloorY + 0.004 * S, sz * springOff);
      animGroup.add(springPost);
    }
  }
  springGeo.dispose();

  // Perimeter stone frame trim studs & front directional warning chevrons
  const studGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.018 * S, 0.038 * S, 0.006 * S, 1, 2.6));
  const rimMid = L.frameW * 0.5 - L.borderW * 0.5;
  for (const [idx, px, pz, ry] of [
    [1, 0, rimMid, 0],
    [2, rimMid, 0, Math.PI * 0.5],
    [3, -rimMid, 0, Math.PI * 0.5]
  ]) {
    const stud = makeMesh(`frame_trim_plate_${idx}`, studGeo, matBrass);
    stud.position.set(px, L.frameH + 0.004 * S, pz);
    stud.rotation.y = ry;
    animGroup.add(stud);
  }
  studGeo.dispose();

  const chevronGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.048 * S, 0], [0, 0.042 * S], [0.048 * S, 0], [0.026 * S, -0.026 * S], [0, 0.002 * S], [-0.026 * S, -0.026 * S]],
    0.018 * S, 0.004 * S, { axis: 'y', cornerRadius: 0.004 * S, bevelSegments: 1 }
  ));
  for (const [sx, tag] of [[-1, 'r'], [1, 'l']]) {
    const chev = makeMesh(`front_chevron_${tag}`, chevronGeo, matBrass);
    chev.position.set(sx * L.frameW * 0.24, L.frameH + 0.005 * S, rimMid);
    animGroup.add(chev);
  }
  chevronGeo.dispose();

  // 2. Movable Pressure Plate Assembly (Prismatic Slide Pivot)
  const platePivot = markNamedPart(mountPivotAtLocal('plate_pivot', animGroup, [0, L.plateRestY, 0], {
    role: 'pressure_plate_slide',
    kind: 'prismatic_slide',
    order: 'XYZ',
    axes: ['y'],
    slideAxis: [0, -1, 0],
    limitsMeters: { y: [-L.pressTravel, 0] },
    defaultOpenRatio: triggered
  }));
  const plateOffset = makeOffsetGroup(platePivot, 'plate_press_offset', {
    rot: [0, 0, 0],
    pos: [0, -triggered * L.pressTravel, 0]
  });

  const slabGeo = bakeConvexEdgeHighlight(makeRoundedBox(
    L.plateW, L.plateH, L.plateW, 0.016 * S,
    { segments: 2, smoothness: smoothVal, taper: 0.94 }
  ));
  const slabMesh = markNamedPart(makeMesh('pressure_plate_slab', slabGeo, matSlab));
  slabMesh.position.set(0, 0, 0);
  plateOffset.add(slabMesh);
  slabGeo.dispose();

  // Stepped octagonal inner stone medallion on top of the pressure slab
  const octPts = [];
  for (let i = 0; i < 8; i++) {
    const ang = (i * Math.PI) / 4 + Math.PI / 8;
    octPts.push([Math.cos(ang) * L.rMedallion, Math.sin(ang) * L.rMedallion]);
  }
  const medallionGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    octPts, L.medallionH, 0.005 * S, { axis: 'y', cornerRadius: 0.008 * S, bevelSegments: 1 }
  ));
  const medallionMesh = markNamedPart(makeMesh('pressure_plate_medallion', medallionGeo, matFrame));
  medallionMesh.position.set(0, L.plateH * 0.5 + L.medallionH * 0.35, 0);
  plateOffset.add(medallionMesh);
  medallionGeo.dispose();

  // Circular arcane rune decal cleanly fitted within octagonal medallion top
  const decalDiam = L.rMedallion * 1.66;
  mountSurfaceDecal('plate_rune_decal', medallionMesh, matRuneDecal, [decalDiam, decalDiam], {
    face: '+y',
    shape: 'circle',
    surfaceOffset: 0.0045 * S,
    parent: plateOffset
  });

  // 4 radial iron reinforcement ribs + domed brass rivets on slab top
  const ribLen = (L.plateW * 0.44 - L.rMedallion * 0.85);
  const ribGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.018 * S, ribLen, 0.005 * S, 1, 2.5));
  const rRivet = 0.012 * S;
  const rivetGeo = new THREE.SphereGeometry(rRivet, 8, 6);
  const ribDist = L.rMedallion * 0.88 + ribLen * 0.5;
  for (let i = 0; i < 4; i++) {
    const ang = (i * Math.PI) / 2;
    const rx = Math.sin(ang) * ribDist;
    const rz = Math.cos(ang) * ribDist;
    const rib = makeMesh(`plate_rib_${i + 1}`, ribGeo, matIron);
    rib.position.set(rx, L.plateH * 0.5 + 0.004 * S, rz);
    rib.rotation.y = ang;
    plateOffset.add(rib);

    const rivet = makeMesh(`plate_rib_rivet_${i + 1}`, rivetGeo, matBrass);
    rivet.position.set(Math.sin(ang) * (L.plateW * 0.41), L.plateH * 0.5 + 0.013 * S, Math.cos(ang) * (L.plateW * 0.41));
    plateOffset.add(rivet);
  }
  ribGeo.dispose();

  // 4 carved corner grip pads on slab with subtle organic micro-tilt
  const padGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.014 * S, 0.11 * S, 0.005 * S, 1, 2.4));
  const padOff = L.plateW * 0.34;
  for (const [sx, sTag] of [[-1, 'r'], [1, 'l']]) {
    for (const [sz, zTag] of [[-1, 'b'], [1, 'f']]) {
      const pad = makeMesh(`plate_grip_pad_${sTag}_${zTag}`, padGeo, matFrame);
      pad.position.set(sx * padOff, L.plateH * 0.5 + 0.003 * S, sz * padOff);
      pad.rotation.y = (rand() - 0.5) * 0.04;
      plateOffset.add(pad);
    }
  }
  padGeo.dispose();

  // Central brass containment bezel + spinning arcane core_pivot
  const bezelGeo = new THREE.TorusGeometry(L.rBezel, 0.016 * S, 8, 16);
  const bezelMesh = markNamedPart(makeMesh('plate_core_bezel', bezelGeo, matBrass));
  bezelMesh.rotation.x = Math.PI * 0.5;
  bezelMesh.position.set(0, L.plateH * 0.5 + L.medallionH + 0.005 * S, 0);
  plateOffset.add(bezelMesh);
  bezelGeo.dispose();

  const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', plateOffset, [0, L.plateH * 0.5 + L.medallionH + 0.014 * S, 0], {
    role: 'energy_core',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-360, 360] },
    idleMotion: { spinRpm: 14, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
  }));
  const crystalGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rCrystal, 0)));
  crystalGeo.scale(1.0, 0.42, 1.0);
  const crystalMesh = markNamedPart(makeMesh('plate_core_crystal', crystalGeo, matRune, false));
  crystalMesh.position.set(0, 0, 0);
  corePivot.add(crystalMesh);
  crystalGeo.dispose();

  // 3. Rear Mechanical Trip Gearbox & Articulated Lever (Back-3/4 Hero Focal)
  const gearboxGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 0.095 * S, 0.14 * S, 0.014 * S, 2, smoothVal));
  const gearbox = markNamedPart(makeMesh('trip_gearbox_housing', gearboxGeo, matIron));
  gearbox.position.set(0, L.frameH + 0.022 * S, L.leverZ);
  animGroup.add(gearbox);
  gearboxGeo.dispose();

  const bearingGeo = new THREE.TorusGeometry(0.028 * S, 0.009 * S, 8, 12);
  for (const [sx, tag] of [[-1, 'r'], [1, 'l']]) {
    const bearing = makeMesh(`trip_bearing_${tag}`, bearingGeo, matBrass);
    bearing.rotation.y = Math.PI * 0.5;
    bearing.position.set(sx * 0.122 * S, L.leverY, L.leverZ);
    animGroup.add(bearing);
  }
  bearingGeo.dispose();

  const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [0, L.leverY, L.leverZ], {
    role: 'trip_lever',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-40, 55] },
    defaultOpenRatio: triggered
  }));
  const leverOffset = makeOffsetGroup(leverPivot, 'lever_trip_offset', {
    rot: [triggered * 0.72, 0, 0]
  });

  const shaftGeo = makeLatheProfile([
    [0, -0.012 * S],
    [0.022 * S, -0.012 * S],
    [0.022 * S, 0.024 * S],
    [0.013 * S, 0.036 * S],
    [0.011 * S, 0.145 * S],
    [0.020 * S, 0.162 * S],
    [0.020 * S, 0.175 * S],
    [0, 0.175 * S]
  ], 10);
  const leverShaft = markNamedPart(makeMesh('trip_lever_shaft', shaftGeo, matIron));
  leverShaft.position.set(0, 0, 0);
  leverOffset.add(leverShaft);
  shaftGeo.dispose();

  const rKnob = 0.030 * S;
  const knobGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(rKnob, 0)));
  const leverKnob = markNamedPart(makeMesh('trip_lever_knob', knobGeo, matRune, false));
  leverKnob.position.set(0, 0.192 * S, 0);
  leverOffset.add(leverKnob);
  knobGeo.dispose();

  const knobCollarGeo = new THREE.TorusGeometry(0.024 * S, 0.007 * S, 8, 12);
  const knobCollar = makeMesh('trip_lever_collar', knobCollarGeo, matBrass);
  knobCollar.rotation.x = Math.PI * 0.5;
  knobCollar.position.set(0, 0.172 * S, 0);
  leverOffset.add(knobCollar);
  knobCollarGeo.dispose();

  // 4. Optional Structure Knob: Heavy Corner Clamp Brackets, Bolts & Rear Linkage Guard
  if (L.hasCornerClamps) {
    const clampGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.155 * S, L.frameH + 0.028 * S, 0.155 * S, 0.014 * S, 2, smoothVal));
    const boltGeo = makeLatheProfile([
      [0, 0],
      [0.026 * S, 0],
      [0.026 * S, 0.018 * S],
      [0.018 * S, 0.028 * S],
      [0, 0.028 * S]
    ], 6);
    const pipGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.018 * S, 0)));
    const clampOff = L.frameW * 0.5 - 0.056 * S;

    for (const [sx, sTag] of [[-1, 'r'], [1, 'l']]) {
      for (const [sz, zTag] of [[-1, 'b'], [1, 'f']]) {
        const clampMesh = makeMesh(`corner_clamp_${sTag}_${zTag}`, clampGeo, matIron);
        clampMesh.position.set(sx * clampOff, (L.frameH + 0.028 * S) * 0.5, sz * clampOff);
        animGroup.add(clampMesh);

        const bolt = makeMesh(`corner_bolt_${sTag}_${zTag}`, boltGeo, matBrass);
        bolt.position.set(sx * (clampOff + 0.012 * S), L.frameH + 0.022 * S, sz * (clampOff + 0.012 * S));
        animGroup.add(bolt);

        const pip = makeMesh(`corner_pip_${sTag}_${zTag}`, pipGeo, matRune, false);
        pip.position.set(sx * (clampOff - 0.036 * S), L.frameH + 0.028 * S, sz * (clampOff - 0.036 * S));
        animGroup.add(pip);
      }
    }
    clampGeo.dispose();
    boltGeo.dispose();
    pipGeo.dispose();

    // Side iron bumper rails bridging front & back clamps
    const bumperLen = L.frameD - 0.24 * S;
    const bumperGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.058 * S, bumperLen, 0.008 * S, 1, 2.5));
    for (const [sx, tag] of [[-1, 'r'], [1, 'l']]) {
      const bumper = makeMesh(`side_bumper_${tag}`, bumperGeo, matIron);
      bumper.position.set(sx * (L.frameW * 0.5 + 0.006 * S), L.frameH * 0.54, 0);
      animGroup.add(bumper);
    }
    bumperGeo.dispose();

    // Rear curved iron protective roll-bar framing the trip gearbox
    const guardPts = [
      [-0.17 * S, L.frameH - 0.012 * S, L.leverZ - 0.03 * S],
      [-0.16 * S, L.frameH + 0.095 * S, L.leverZ - 0.055 * S],
      [0, L.frameH + 0.125 * S, L.leverZ - 0.068 * S],
      [0.16 * S, L.frameH + 0.095 * S, L.leverZ - 0.055 * S],
      [0.17 * S, L.frameH - 0.012 * S, L.leverZ - 0.03 * S]
    ];
    const guardGeo = makeTaperedTube(guardPts, 0.015 * S, 16, 8, { profile: 'round', capEnds: true });
    const guardMesh = markNamedPart(makeMesh('rear_linkage_guard', guardGeo, matIron));
    animGroup.add(guardMesh);
    guardGeo.dispose();
  }
  rivetGeo.dispose();

  // 5. Sockets & Analytical Colliders
  addSocket('top_stack', plateOffset, [0, L.plateH * 0.5 + L.medallionH + 0.012 * S, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup', 'vfx_status']
  });
  addSocket('slot_1', animGroup, [0, L.frameH + 0.016 * S, rimMid], [0, 0, 0], {
    accepts: ['vfx_status', 'prop_small']
  });

  addAutoCollider(animGroup, {
    name: 'col_pressure_plate_body',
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