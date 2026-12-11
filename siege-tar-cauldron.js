// Asset: siege_tar_cauldron | Pack: gameplay_trigger | OpenPoly3D V1.0 Recipe
// Boiling medieval siege tar cauldron on a riveted iron trunnion yoke and stone hearth brazier.

export const meta = {
  id: 'siege_tar_cauldron',
  name: 'Siege Tar Cauldron',
  pack: 'gameplay_trigger',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.92,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'kinetic_trap', 'pourable_cauldron', 'customizable_colorway'],
  sceneTags: ['siege', 'medieval', 'cauldron', 'tar', 'trap', 'castle', 'brazier', 'fire'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Center of boiling tar surface for steam, smoke, or flame VFX',
    top_stack: 'Top crown of lid or cauldron rim for status markers or small props',
    slot_1: 'Front pouring spout tip for boiling tar stream or fiery discharge VFX'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'iron_fortress',
      options: ['iron_fortress', 'royal_brass', 'alchemist_wildfire']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    cauldronWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.78,
      min: 0.62,
      max: 0.98,
      step: 0.04
    },
    hasIronLid: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasSideKit: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    pourTilt: {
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
      label: 'Iron Fortress Cauldron',
      values: { colorway: 'iron_fortress', accentColor: '', cauldronWidth: 0.78, hasIronLid: true, hasSideKit: true, pourTilt: 0.0, nightMode: false }
    },
    compact_min: {
      label: 'Compact Rampart Kettle',
      values: { colorway: 'iron_fortress', accentColor: '', cauldronWidth: 0.62, hasIronLid: false, hasSideKit: false, pourTilt: 0.0, nightMode: false }
    },
    grand_max: {
      label: 'Grand Siege Pourer',
      values: { colorway: 'royal_brass', accentColor: '', cauldronWidth: 0.98, hasIronLid: true, hasSideKit: true, pourTilt: 0.45, nightMode: false }
    },
    night_or_state: {
      label: 'Wildfire Night Siege',
      values: { colorway: 'alchemist_wildfire', accentColor: '#3FB950', cauldronWidth: 0.82, hasIronLid: false, hasSideKit: true, pourTilt: 0.3, nightMode: true }
    },
    alt_silhouette: {
      label: 'Tilted Brass Pour',
      values: { colorway: 'royal_brass', accentColor: '#FF9E2C', cauldronWidth: 0.86, hasIronLid: true, hasSideKit: false, pourTilt: 0.7, nightMode: false }
    }
  },
  relatedAssets: [
    'medieval_battlement_brazier',
    'wooden_pitch_barrel',
    'siege_boiling_oil_ladle',
    'castle_portcullis_winch'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, lodSeg, strictLayout,
    inferSpatialPropRoleProfile,
    makeGroup, makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeBeveledExtrude, makeRecessedPanel, makeLatheProfile,
    makeTaperedTube, makeSmoothBlob, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['iron_fortress', 'royal_brass', 'alchemist_wildfire'], 'iron_fortress');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const cauldronWidth = clamp(options.cauldronWidth, 0.62, 0.98, 0.78);
  const hasIronLid = options.hasIronLid !== undefined ? Boolean(options.hasIronLid) : true;
  const hasSideKit = options.hasSideKit !== undefined ? Boolean(options.hasSideKit) : true;
  const pourTilt = clamp(options.pourTilt, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);

  setAppliedOptions({
    colorway, accentColor, cauldronWidth, hasIronLid, hasSideKit, pourTilt, nightMode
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
    iron_fortress:      { iron: '#3A414A', trim: '#C99642', stone: '#6E7580', wood: '#7A4F2C', leather: '#8C2D36', tar: '#1C1E24', ember: '#FF6B1A' },
    royal_brass:        { iron: '#343A46', trim: '#E0B24C', stone: '#7C818A', wood: '#8B5A32', leather: '#A6323E', tar: '#181B22', ember: '#FF9E2C' },
    alchemist_wildfire: { iron: '#2F3640', trim: '#8F9AA8', stone: '#5A616C', wood: '#5C4028', leather: '#4D3B6E', tar: '#14221E', ember: '#3FB950' }
  };
  const pal = PALETTES[colorway] || PALETTES.iron_fortress;
  const emberHex = resolveHex(accentColor, pal.ember);

  const S = cauldronWidth / 0.78;
  const rBelly = cauldronWidth * 0.5;
  const rRim = rBelly * 0.88;
  const plinthH = 0.17 * S;
  const rPlinth = rBelly * 1.48;
  const pitRimH = 0.095 * S;
  const rPitOuter = rBelly * 1.12;
  const rPitInner = rBelly * 0.84;
  const caulBotDrop = 0.34 * S;
  const caulTopRise = 0.24 * S;
  const trunnionY = plinthH + pitRimH + caulBotDrop + 0.14 * S;
  const yokeHalfX = rBelly + 0.095 * S;
  const stanW = 0.088 * S;
  const stanD = 0.105 * S;
  const rKeg = 0.165 * S;
  const kegH = 0.44 * S;
  const kegX = Math.max(yokeHalfX + stanW * 0.5 + rKeg + 0.06 * S, rPlinth + rKeg + 0.03 * S);
  const kegZ = 0.06 * S;
  const rearBarY = plinthH + 0.11 * S;
  const rearBarZ = -(rBelly + 0.14 * S);
  const L = strictLayout({
    S, rBelly, rRim, plinthH, rPlinth, pitRimH, rPitOuter, rPitInner,
    caulBotDrop, caulTopRise, trunnionY, yokeHalfX, stanW, stanD,
    rKeg, kegH, kegX, kegZ, rearBarY, rearBarZ
  });

  const smoothVal = roleProfile.smoothness || 2.45;
  const matIron = makeMat('mat_cauldron_iron', 'primary_surface', {
    color: pal.iron, roughness: 0.36, metalness: 0.54, hdrMetalness: 0.86,
    microTexture: true, microKind: 'metal', weathering: 'subtle'
  });
  const matTrim = makeMat('mat_cauldron_trim', 'metal_hardware', {
    color: pal.trim, roughness: 0.26, metalness: 0.58, hdrMetalness: 0.90
  });
  const matStone = makeMat('mat_hearth_stone', 'stone_mineral', {
    color: pal.stone, roughness: 0.88, metalness: 0.02,
    microTexture: true, microKind: 'stone', weathering: 'subtle'
  });
  const matWood = makeMat('mat_siege_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.76, metalness: 0.03,
    microTexture: true, microKind: 'wood'
  });
  const matLeather = makeMat('mat_lever_leather', 'cloth_accent', {
    color: pal.leather, roughness: 0.70, metalness: 0.04,
    microTexture: true, microKind: 'leather'
  });
  const matTar = makeMat('mat_boiling_tar', 'secondary_trim', {
    color: pal.tar, roughness: 0.14, metalness: 0.12,
    clearcoat: 0.65, clearcoatRoughness: 0.12
  });
  const matEmber = makeMat('mat_hearth_ember', 'emissive_core', {
    color: emberHex, roughness: 0.42, metalness: 0.04,
    emissive: emberHex, emissiveIntensity: nightMode ? 1.55 : 0.36,
    dayEmissive: emberHex, dayEmissiveIntensity: 0.36,
    nightEmissive: emberHex, nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.iron_fortress;
    const eHex = rHex(applied.accentColor, p.ember);
    if (matByName.mat_cauldron_iron) matByName.mat_cauldron_iron.color.set(p.iron);
    if (matByName.mat_cauldron_trim) matByName.mat_cauldron_trim.color.set(p.trim);
    if (matByName.mat_hearth_stone) matByName.mat_hearth_stone.color.set(p.stone);
    if (matByName.mat_siege_wood) matByName.mat_siege_wood.color.set(p.wood);
    if (matByName.mat_lever_leather) matByName.mat_lever_leather.color.set(p.leather);
    if (matByName.mat_boiling_tar) matByName.mat_boiling_tar.color.set(p.tar);
    if (matByName.mat_hearth_ember) {
      matByName.mat_hearth_ember.color.set(eHex);
      setDayEmissive(matByName.mat_hearth_ember, eHex, 0.36);
      setNightEmissive(matByName.mat_hearth_ember, eHex, 1.55);
    }
  });

  // ---- 1. Stone Hearth Plinth & Fire Pit ----
  const hearthGroup = makeGroup('hearth_base_group');
  animGroup.add(hearthGroup);

  const octPts = [];
  for (let i = 0; i < 8; i++) {
    const ang = (i + 0.5) * (Math.PI / 4);
    octPts.push([Math.cos(ang) * L.rPlinth, Math.sin(ang) * L.rPlinth]);
  }
  const plinthGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(octPts, L.plinthH, 0.015 * S, {
    axis: 'y', cornerRadius: 0.022 * S, bevelSegments: 2
  }));
  const plinthMesh = markNamedPart(makeMesh('hearth_plinth', plinthGeo, matStone));
  plinthMesh.position.set(0, L.plinthH * 0.5, 0);
  hearthGroup.add(plinthMesh);
  plinthGeo.dispose();

  const pitWallProfile = [
    [0, L.plinthH * 0.55],
    [L.rPitOuter, L.plinthH * 0.55],
    [L.rPitOuter * 0.96, L.plinthH + L.pitRimH],
    [L.rPitInner, L.plinthH + L.pitRimH],
    [L.rPitInner * 0.94, L.plinthH * 0.72],
    [0, L.plinthH * 0.72]
  ];
  const pitGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile(pitWallProfile, 8)));
  const pitMesh = markNamedPart(makeMesh('hearth_fire_rim', pitGeo, matStone));
  hearthGroup.add(pitMesh);
  pitGeo.dispose();

  const ironCurbGeo = makeLatheProfile([
    [L.rPitOuter * 0.95, L.plinthH + L.pitRimH - 0.022 * S],
    [L.rPitOuter * 0.99, L.plinthH + L.pitRimH - 0.022 * S],
    [L.rPitOuter * 0.99, L.plinthH + L.pitRimH + 0.012 * S],
    [L.rPitInner * 0.99, L.plinthH + L.pitRimH + 0.012 * S],
    [L.rPitInner * 0.99, L.plinthH + L.pitRimH - 0.022 * S],
    [L.rPitOuter * 0.95, L.plinthH + L.pitRimH - 0.022 * S]
  ], 8);
  const ironCurb = makeMesh('hearth_iron_curb', ironCurbGeo, matIron);
  hearthGroup.add(ironCurb);
  ironCurbGeo.dispose();

  const emberGeo = makeSmoothBlob(L.rPitInner * 0.86, {
    wSeg: lodSeg(14, 10), hSeg: lodSeg(10, 6), amp: 0.09, freq: 3.4,
    scaleX: 1.0, scaleY: 0.24, scaleZ: 1.0, seed: 11
  });
  const emberBed = markNamedPart(makeMesh('hearth_ember_bed', emberGeo, matEmber, false));
  emberBed.position.set(0, L.plinthH * 0.86, 0);
  hearthGroup.add(emberBed);
  emberGeo.dispose();

  const logGeo = makeRoundedBox(0.068 * S, 0.062 * S, L.rPitInner * 1.45, 0.018 * S, 1, 2.3);
  for (let i = 0; i < 3; i++) {
    const log = makeMesh(`hearth_firewood_${i + 1}`, logGeo, matWood);
    const a = i * (Math.PI / 3) + (rand() - 0.5) * 0.22;
    log.position.set((i - 1) * 0.04 * S, L.plinthH + 0.028 * S + i * 0.018 * S, (rand() - 0.5) * 0.04 * S);
    log.rotation.set((rand() - 0.5) * 0.16, a, (rand() - 0.5) * 0.12);
    hearthGroup.add(log);
  }
  logGeo.dispose();

  // Front & rear draft-vent grates on plinth flats
  const plinthFlatZ = L.rPlinth * Math.cos(Math.PI / 8);
  const ventW = 0.28 * S;
  const ventH = L.plinthH * 0.66;
  const ventD = 0.036 * S;
  const frontVentGeo = bakeConvexEdgeHighlight(makeRecessedPanel(ventW, ventH, ventD, 0.026 * S, 0.022 * S, 0.006 * S, { upAxis: '+z' }));
  const frontVent = markNamedPart(makeMesh('hearth_front_vent', frontVentGeo, matIron));
  frontVent.position.set(0, L.plinthH * 0.48, plinthFlatZ + ventD * 0.35);
  hearthGroup.add(frontVent);
  frontVentGeo.dispose();

  const ventGlowGeo = makeRoundedBox(ventW - 0.056 * S, ventH - 0.056 * S, 0.012 * S, 0.004 * S, 1, 2.4);
  const frontVentGlow = makeMesh('hearth_front_vent_glow', ventGlowGeo, matEmber, false);
  frontVentGlow.position.set(0, L.plinthH * 0.48, plinthFlatZ + 0.008 * S);
  hearthGroup.add(frontVentGlow);

  const rearVentGeo = bakeConvexEdgeHighlight(makeRecessedPanel(ventW * 0.82, ventH * 0.85, ventD, 0.024 * S, 0.020 * S, 0.006 * S, { upAxis: '-z' }));
  const rearVent = makeMesh('hearth_rear_vent', rearVentGeo, matIron);
  rearVent.position.set(0, L.plinthH * 0.48, -(plinthFlatZ + ventD * 0.35));
  hearthGroup.add(rearVent);
  rearVentGeo.dispose();

  const rearVentGlow = makeMesh('hearth_rear_vent_glow', ventGlowGeo, matEmber, false);
  rearVentGlow.scale.set(0.8, 0.8, 1);
  rearVentGlow.position.set(0, L.plinthH * 0.48, -(plinthFlatZ + 0.008 * S));
  hearthGroup.add(rearVentGlow);
  ventGlowGeo.dispose();

  const grateBarGeo = makeRoundedBox(0.014 * S, ventH - 0.044 * S, 0.014 * S, 0.004 * S, 1, 2.4);
  for (const gx of [-0.068 * S, 0, 0.068 * S]) {
    const barF = makeMesh(`hearth_grate_f_${gx > 0 ? 'l' : gx < 0 ? 'r' : 'c'}`, grateBarGeo, matIron);
    barF.position.set(gx, L.plinthH * 0.48, plinthFlatZ + 0.020 * S);
    hearthGroup.add(barF);
  }
  grateBarGeo.dispose();

  // ---- 2. Forged-Iron A-Frame Trunnion Yoke ----
  const yokeGroup = makeGroup('trunnion_yoke_group');
  animGroup.add(yokeGroup);

  const stanFootGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.stanW * 1.55, 0.048 * S, L.stanD * 2.2, 0.010 * S, 1, smoothVal));
  const stanColGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.stanW, L.trunnionY - 0.04 * S, L.stanD, 0.014 * S, 2, smoothVal, 0.82));
  const cradlePts = [
    [-0.068 * S, -0.055 * S], [0.068 * S, -0.055 * S],
    [0.068 * S, 0.048 * S], [0.042 * S, 0.048 * S],
    [0.036 * S, -0.010 * S], [-0.036 * S, -0.010 * S],
    [-0.042 * S, 0.048 * S], [-0.068 * S, 0.048 * S]
  ];
  const cradleGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(cradlePts, L.stanW * 1.12, 0.008 * S, {
    axis: 'x', cornerRadius: 0.006 * S, bevelSegments: 1
  }));
  const capGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.stanW * 1.18, 0.028 * S, 0.145 * S, 0.008 * S, 1, 2.5));
  const rivetGeo = new THREE.SphereGeometry(0.012 * S, 8, 6);

  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const xPos = sx * L.yokeHalfX;

    const foot = makeMesh(`yoke_foot_${tag}`, stanFootGeo, matIron);
    foot.position.set(xPos, 0.024 * S, 0);
    yokeGroup.add(foot);

    const col = markNamedPart(makeMesh(`yoke_stanchion_${tag}`, stanColGeo, matIron));
    col.position.set(xPos, (L.trunnionY - 0.04 * S) * 0.5 + 0.02 * S, 0);
    yokeGroup.add(col);

    const cradle = makeMesh(`yoke_cradle_${tag}`, cradleGeo, matIron);
    cradle.position.set(xPos, L.trunnionY, 0);
    yokeGroup.add(cradle);

    const cap = makeMesh(`yoke_bearing_cap_${tag}`, capGeo, matTrim);
    cap.position.set(xPos, L.trunnionY + 0.058 * S, 0);
    yokeGroup.add(cap);

    for (const sz of [-1, 1]) {
      makeStrutBetween(
        `yoke_brace_${tag}_${sz > 0 ? 'f' : 'b'}`,
        [xPos, L.plinthH * 0.42, sz * 0.24 * S],
        [xPos, L.trunnionY * 0.64, sz * 0.02 * S],
        [0.024 * S, 0.020 * S],
        matIron,
        { embed: 0.022 * S, radialSeg: 8, parent: yokeGroup }
      );
      const bolt = makeMesh(`yoke_cap_bolt_${tag}_${sz > 0 ? 'f' : 'b'}`, rivetGeo, matIron);
      bolt.position.set(xPos, L.trunnionY + 0.074 * S, sz * 0.052 * S);
      yokeGroup.add(bolt);
    }

    makeStrutBetween(
      `yoke_plinth_tie_${tag}`,
      [sx * (L.rPlinth * 0.85), L.plinthH * 0.55, 0],
      [xPos, L.plinthH * 0.55, 0],
      0.028 * S,
      matIron,
      { embed: 0.025 * S, radialSeg: 8, parent: yokeGroup }
    );
  }

  // Rear tie-beam & siege crest plaque (back_34 detail)
  const rearBeamGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.yokeHalfX * 2 + L.stanW * 0.6, 0.076 * S, 0.054 * S, 0.010 * S, 1, smoothVal));
  const rearBeam = markNamedPart(makeMesh('yoke_rear_tie_beam', rearBeamGeo, matIron));
  rearBeam.position.set(0, L.rearBarY, L.rearBarZ);
  yokeGroup.add(rearBeam);
  rearBeamGeo.dispose();

  for (const sx of [-1, 1]) {
    makeStrutBetween(
      `yoke_rear_gusset_${sx > 0 ? 'l' : 'r'}`,
      [sx * L.yokeHalfX, L.rearBarY, 0],
      [sx * L.yokeHalfX, L.rearBarY, L.rearBarZ],
      0.026 * S,
      matIron,
      { embed: 0.020 * S, radialSeg: 8, parent: yokeGroup }
    );
  }

  const plaquePlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.28 * S, 0.11 * S, 0.022 * S, 0.006 * S, 1, 2.5));
  const rearPlaque = makeMesh('yoke_rear_plaque', plaquePlateGeo, matTrim);
  rearPlaque.position.set(0, L.rearBarY, L.rearBarZ - 0.032 * S);
  yokeGroup.add(rearPlaque);
  plaquePlateGeo.dispose();

  const matSiegeDecal = makeCanvasDecal('mat_siege_crest_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#2A2F38';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#FF9E2C';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('BOILING TAR', w * 0.5, h * 0.5, w - 32);
  }, { width: 256, height: 96, roughness: 0.36, metalness: 0.25 });

  mountSurfaceDecal('rear_warning_decal', rearPlaque, matSiegeDecal, [0.24 * S, 0.088 * S], {
    face: '-z',
    surfaceOffset: 0.0045 * S,
    parent: yokeGroup
  });

  // Right-side notched ratchet quadrant for lever locking
  const quadrantPts = [
    [0, -0.02 * S], [0.16 * S, -0.02 * S],
    [0.14 * S, 0.11 * S], [0.06 * S, 0.16 * S],
    [0, 0.15 * S]
  ];
  const quadrantGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(quadrantPts, 0.022 * S, 0.005 * S, {
    axis: 'x', cornerRadius: 0.006 * S, bevelSegments: 1
  }));
  const quadrantMesh = makeMesh('lever_ratchet_quadrant', quadrantGeo, matTrim);
  quadrantMesh.position.set(-(L.yokeHalfX + L.stanW * 0.62), L.trunnionY - 0.02 * S, -0.02 * S);
  yokeGroup.add(quadrantMesh);
  quadrantGeo.dispose();

  stanFootGeo.dispose(); stanColGeo.dispose(); cradleGeo.dispose(); capGeo.dispose();

  // ---- 3. Tilting Cauldron Assembly (lever_pivot -> cauldron_tilt_offset) ----
  const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [0, L.trunnionY, 0], {
    role: 'pour_lever_trunnion',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [0, 52] },
    defaultOpenRatio: pourTilt
  }));
  const tiltOffset = makeOffsetGroup(leverPivot, 'cauldron_tilt_offset', { rot: [pourTilt * 0.82, 0, 0] });

  const caulProfile = [
    [0, -L.caulBotDrop],
    [L.rBelly * 0.48, -L.caulBotDrop + 0.025 * S],
    [L.rBelly * 0.84, -L.caulBotDrop * 0.56],
    [L.rBelly, -0.06 * S],
    [L.rBelly * 0.96, 0.08 * S],
    [L.rRim * 0.91, L.caulTopRise - 0.055 * S],
    [L.rRim + 0.024 * S, L.caulTopRise],
    [L.rRim + 0.024 * S, L.caulTopRise + 0.026 * S],
    [L.rRim - 0.032 * S, L.caulTopRise + 0.026 * S],
    [L.rRim * 0.84, L.caulTopRise - 0.055 * S],
    [L.rBelly * 0.84, -0.06 * S],
    [L.rBelly * 0.62, -L.caulBotDrop + 0.08 * S],
    [0, -L.caulBotDrop + 0.06 * S]
  ];
  const caulGeo = makeLatheProfile(caulProfile, lodSeg(24, 16));
  const caulMesh = markNamedPart(makeMesh('cauldron_kettle', caulGeo, matIron));
  tiltOffset.add(caulMesh);
  caulGeo.dispose();

  // Belly bands & chunky brass rivets
  const bandBellyGeo = makeLatheProfile([
    [L.rBelly - 0.005 * S, -0.095 * S],
    [L.rBelly + 0.020 * S, -0.095 * S],
    [L.rBelly + 0.020 * S, -0.025 * S],
    [L.rBelly - 0.005 * S, -0.025 * S],
    [L.rBelly - 0.005 * S, -0.095 * S]
  ], lodSeg(24, 16));
  const bandBelly = makeMesh('cauldron_belly_band', bandBellyGeo, matTrim);
  tiltOffset.add(bandBelly);
  bandBellyGeo.dispose();

  const bandNeckGeo = makeLatheProfile([
    [L.rRim * 0.90, L.caulTopRise - 0.082 * S],
    [L.rRim * 0.95 + 0.014 * S, L.caulTopRise - 0.082 * S],
    [L.rRim * 0.95 + 0.014 * S, L.caulTopRise - 0.036 * S],
    [L.rRim * 0.90, L.caulTopRise - 0.036 * S],
    [L.rRim * 0.90, L.caulTopRise - 0.082 * S]
  ], lodSeg(24, 16));
  const bandNeck = makeMesh('cauldron_neck_band', bandNeckGeo, matTrim);
  tiltOffset.add(bandNeck);
  bandNeckGeo.dispose();

  for (let i = 0; i < 8; i++) {
    const a = (i + 0.5) * (Math.PI / 4);
    const rv = makeMesh(`cauldron_rivet_${i + 1}`, rivetGeo, matTrim);
    rv.position.set(Math.cos(a) * (L.rBelly + 0.022 * S), -0.06 * S, Math.sin(a) * (L.rBelly + 0.022 * S));
    tiltOffset.add(rv);
  }

  // Front pouring spout (+Z)
  const spoutFloorGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.15 * S, 0.028 * S, 0.20 * S, 0.008 * S, 1, smoothVal));
  const spoutCheekGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.026 * S, 0.095 * S, 0.19 * S, 0.006 * S, 1, smoothVal));
  const spoutGroup = makeGroup('cauldron_pouring_spout');
  spoutGroup.position.set(0, L.caulTopRise - 0.024 * S, L.rRim + 0.055 * S);
  spoutGroup.rotation.x = 0.16;
  tiltOffset.add(spoutGroup);

  const spoutFloor = markNamedPart(makeMesh('spout_trough_floor', spoutFloorGeo, matIron));
  spoutFloor.position.set(0, -0.026 * S, 0);
  spoutGroup.add(spoutFloor);

  for (const sx of [-1, 1]) {
    const cheek = makeMesh(`spout_cheek_${sx > 0 ? 'l' : 'r'}`, spoutCheekGeo, matIron);
    cheek.position.set(sx * 0.068 * S, 0.012 * S, -0.005 * S);
    cheek.rotation.z = -sx * 0.12;
    spoutGroup.add(cheek);
  }
  const spoutCollarGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.18 * S, 0.042 * S, 0.032 * S, 0.008 * S, 1, 2.4));
  const spoutCollar = makeMesh('spout_brass_collar', spoutCollarGeo, matTrim);
  spoutCollar.position.set(0, -0.010 * S, -0.055 * S);
  spoutGroup.add(spoutCollar);
  spoutFloorGeo.dispose(); spoutCheekGeo.dispose(); spoutCollarGeo.dispose();

  // Trunnion axle pins bridging cauldron into yoke bearings
  const pinLen = (L.yokeHalfX - L.rBelly * 0.85) + 0.065 * S;
  const pinGeo = new THREE.CylinderGeometry(0.032 * S, 0.032 * S, pinLen, 10);
  pinGeo.rotateZ(Math.PI / 2);
  for (const sx of [-1, 1]) {
    const pin = makeMesh(`cauldron_trunnion_pin_${sx > 0 ? 'l' : 'r'}`, pinGeo, matTrim);
    pin.position.set(sx * (L.rBelly * 0.85 + pinLen * 0.5), 0, 0);
    tiltOffset.add(pin);
  }
  pinGeo.dispose();

  // Right-side forged tipping lever arm (-X)
  const leverOriginX = -(L.yokeHalfX + 0.055 * S);
  const leverPts = [
    [leverOriginX, 0, 0],
    [leverOriginX - 0.025 * S, 0.06 * S, -0.22 * S],
    [leverOriginX - 0.035 * S, 0.18 * S, -0.44 * S],
    [leverOriginX - 0.035 * S, 0.24 * S, -0.56 * S]
  ];
  const leverArmGeo = makeTaperedTube(leverPts, [0.022 * S, 0.019 * S, 0.017 * S, 0.016 * S], 14, 8);
  const leverArm = markNamedPart(makeMesh('pour_lever_arm', leverArmGeo, matIron));
  tiltOffset.add(leverArm);
  leverArmGeo.dispose();

  const gripGeo = makeTaperedTube(
    [[leverOriginX - 0.035 * S, 0.16 * S, -0.40 * S], [leverOriginX - 0.035 * S, 0.24 * S, -0.56 * S]],
    [0.026 * S, 0.028 * S], 8, 10
  );
  const leverGrip = markNamedPart(makeMesh('pour_lever_grip', gripGeo, matLeather));
  tiltOffset.add(leverGrip);
  gripGeo.dispose();

  const pommelGeo = new THREE.SphereGeometry(0.034 * S, 10, 8);
  const leverPommel = makeMesh('pour_lever_pommel', pommelGeo, matTrim);
  leverPommel.position.set(leverOriginX - 0.035 * S, 0.245 * S, -0.57 * S);
  tiltOffset.add(leverPommel);
  pommelGeo.dispose();

  // Boiling tar pool & molten bubbles
  const tarY = L.caulTopRise - 0.052 * S;
  const tarGeo = makeLatheProfile([
    [0, tarY - 0.025 * S],
    [L.rRim * 0.85, tarY - 0.025 * S],
    [L.rRim * 0.86, tarY],
    [L.rRim * 0.45, tarY + 0.014 * S],
    [0, tarY + 0.018 * S]
  ], lodSeg(20, 14));
  const tarPool = markNamedPart(makeMesh('boiling_tar_pool', tarGeo, matTar));
  tiltOffset.add(tarPool);
  tarGeo.dispose();

  const bubbleCoords = [
    [0.10, 0.08, 0.052], [-0.12, -0.05, 0.046], [0.02, -0.14, 0.038],
    [-0.08, 0.13, 0.042], [0.15, -0.06, 0.032]
  ];
  for (let i = 0; i < bubbleCoords.length; i++) {
    const [bx, bz, rBub] = bubbleCoords[i];
    const bGeo = makeSmoothBlob(rBub * S, { wSeg: 10, hSeg: 8, amp: 0.06, freq: 2.5, scaleY: 0.62, seed: 30 + i });
    const bMesh = makeMesh(`tar_bubble_${i + 1}`, bGeo, matTar);
    bMesh.position.set(bx * S, tarY + 0.008 * S, bz * S);
    tiltOffset.add(bMesh);
    bGeo.dispose();
  }

  const blisterGeo = makeSmoothBlob(0.026 * S, { wSeg: 8, hSeg: 6, amp: 0.08, freq: 3.0, scaleY: 0.55, seed: 51 });
  for (const [idx, gx, gz] of [[1, -0.04, 0.03], [2, 0.09, -0.08], [3, -0.11, -0.10]]) {
    const blister = makeMesh(`tar_molten_blister_${idx}`, blisterGeo, matEmber, false);
    blister.position.set(gx * S, tarY + 0.012 * S, gz * S);
    tiltOffset.add(blister);
  }
  blisterGeo.dispose();

  // ---- 4. Optional Hinged Vented Iron Lid (lid_pivot at upper-rear rim) ----
  let lidOffset = null;
  if (hasIronLid) {
    const lidHingeZ = -(L.rRim - 0.008 * S);
    const lidOpenRad = pourTilt > 0.05 ? Math.min(1.42, pourTilt * 1.55) : 0;
    const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', tiltOffset, [0, L.caulTopRise + 0.026 * S, lidHingeZ], {
      role: 'lid_hinge',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['x'],
      limitsDeg: { x: [-95, 0] },
      defaultOpenRatio: lidOpenRad / 1.42
    }));
    lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-lidOpenRad, 0, 0] });

    const lidCenterZ = L.rRim - 0.008 * S;
    const rLid = L.rRim * 0.96;
    const lidGeo = makeLatheProfile([
      [0, 0.014 * S],
      [rLid, 0.0],
      [rLid, 0.024 * S],
      [rLid * 0.72, 0.072 * S],
      [rLid * 0.34, 0.102 * S],
      [0, 0.112 * S]
    ], lodSeg(22, 14));
    const lidMesh = markNamedPart(makeMesh('cauldron_iron_lid', lidGeo, matIron));
    lidMesh.position.set(0, 0, lidCenterZ);
    lidOffset.add(lidMesh);
    lidGeo.dispose();

    const lidStrapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.048 * S, 0.022 * S, rLid * 1.88, 0.006 * S, 1, 2.4));
    const lidStrap1 = makeMesh('lid_strap_fb', lidStrapGeo, matTrim);
    lidStrap1.position.set(0, 0.068 * S, lidCenterZ);
    lidOffset.add(lidStrap1);
    const lidStrap2 = makeMesh('lid_strap_lr', lidStrapGeo, matTrim);
    lidStrap2.rotation.y = Math.PI / 2;
    lidStrap2.position.set(0, 0.068 * S, lidCenterZ);
    lidOffset.add(lidStrap2);
    lidStrapGeo.dispose();

    const lidRingGeo = new THREE.TorusGeometry(0.046 * S, 0.011 * S, 8, 14);
    const lidRing = makeMesh('lid_handle_ring', lidRingGeo, matTrim);
    lidRing.position.set(0, 0.145 * S, lidCenterZ);
    lidOffset.add(lidRing);
    lidRingGeo.dispose();

    const hingeKnuckleGeo = new THREE.CylinderGeometry(0.018 * S, 0.018 * S, 0.12 * S, 8);
    hingeKnuckleGeo.rotateZ(Math.PI / 2);
    const hingeKnuckle = makeMesh('lid_hinge_knuckle', hingeKnuckleGeo, matTrim);
    hingeKnuckle.position.set(0, 0.008 * S, 0);
    lidOffset.add(hingeKnuckle);
    hingeKnuckleGeo.dispose();
  }

  // ---- 5. Optional Left-Side Pitch Keg & Iron Ladle (Sum-of-Radii Spaced) ----
  let kegGroup = null;
  if (hasSideKit) {
    kegGroup = makeGroup('side_pitch_kit_group');
    animGroup.add(kegGroup);

    const kegProfile = [
      [0, 0],
      [L.rKeg * 0.84, 0],
      [L.rKeg, L.kegH * 0.38],
      [L.rKeg, L.kegH * 0.62],
      [L.rKeg * 0.86, L.kegH],
      [L.rKeg * 0.74, L.kegH],
      [L.rKeg * 0.74, L.kegH - 0.025 * S],
      [0, L.kegH - 0.025 * S]
    ];
    const kegGeo = makeLatheProfile(kegProfile, lodSeg(16, 12));
    const kegMesh = markNamedPart(makeMesh('side_pitch_keg', kegGeo, matWood));
    kegMesh.position.set(L.kegX, 0, L.kegZ);
    kegGroup.add(kegMesh);
    kegGeo.dispose();

    const hoopGeo = new THREE.TorusGeometry(L.rKeg * 0.96, 0.011 * S, 8, 16);
    hoopGeo.rotateX(Math.PI / 2);
    for (const [hIdx, hy] of [[1, L.kegH * 0.22], [2, L.kegH * 0.78]]) {
      const hoop = makeMesh(`keg_hoop_${hIdx}`, hoopGeo, matIron);
      hoop.position.set(L.kegX, hy, L.kegZ);
      kegGroup.add(hoop);
    }
    hoopGeo.dispose();

    const kegTarGeo = makeLatheProfile([
      [0, L.kegH - 0.024 * S],
      [L.rKeg * 0.72, L.kegH - 0.024 * S],
      [L.rKeg * 0.72, L.kegH - 0.008 * S],
      [0, L.kegH - 0.004 * S]
    ], 14);
    const kegTar = makeMesh('keg_pitch_fill', kegTarGeo, matTar);
    kegTar.position.set(L.kegX, 0, L.kegZ);
    kegGroup.add(kegTar);
    kegTarGeo.dispose();

    // Long-handled iron ladle leaning cleanly against left stanchion
    const ladleTopPos = [L.yokeHalfX + L.stanW * 0.62, L.trunnionY * 0.84, -0.05 * S];
    const ladleBotPos = [L.kegX - L.rKeg * 0.2, 0.055 * S, L.kegZ - L.rKeg - 0.07 * S];
    makeStrutBetween('siege_ladle_shaft', ladleBotPos, ladleTopPos, [0.014 * S, 0.016 * S], matIron, {
      embed: 0.012 * S, radialSeg: 8, parent: kegGroup
    });

    const ladleCupGeo = makeLatheProfile([
      [0, -0.048 * S],
      [0.058 * S, -0.036 * S],
      [0.074 * S, 0.012 * S],
      [0.062 * S, 0.012 * S],
      [0.046 * S, -0.024 * S],
      [0, -0.034 * S]
    ], 12);
    const ladleCup = markNamedPart(makeMesh('siege_ladle_bowl', ladleCupGeo, matIron));
    ladleCup.position.set(ladleBotPos[0], 0.052 * S, ladleBotPos[2]);
    kegGroup.add(ladleCup);
    ladleCupGeo.dispose();

    const ladleFerrule = makeMesh('siege_ladle_ferrule', rivetGeo, matTrim);
    ladleFerrule.scale.set(1.4, 1.4, 1.4);
    ladleFerrule.position.set(ladleTopPos[0], ladleTopPos[1], ladleTopPos[2]);
    kegGroup.add(ladleFerrule);
  }
  rivetGeo.dispose();

  // ---- 6. Sockets & Analytical Colliders ----
  addSocket('interior_socket', tiltOffset, [0, tarY + 0.03 * S, 0], [0, 0, 0], {
    accepts: ['vfx_status', 'pickup']
  });
  addSocket('top_stack', lidOffset || tiltOffset, lidOffset ? [0, 0.16 * S, L.rRim - 0.008 * S] : [0, L.caulTopRise + 0.03 * S, 0], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });
  addSocket('slot_1', tiltOffset, [0, L.caulTopRise - 0.035 * S, L.rRim + 0.15 * S], [0, 0, 0], {
    accepts: ['vfx_status', 'projectile']
  });

  addAutoCollider([hearthGroup, yokeGroup], {
    name: 'col_hearth_yoke',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(tiltOffset, {
    name: 'col_cauldron_kettle',
    type: 'sphere',
    parentNode: tiltOffset,
    layer: 'mechanism'
  });
  if (kegGroup) {
    addAutoCollider(kegGroup, {
      name: 'col_side_pitch_keg',
      type: 'capsule',
      parentNode: animGroup,
      axis: 'y',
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