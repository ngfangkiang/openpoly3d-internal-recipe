// Asset: guitar_wall_hanger | Pack: music_stage | OpenPoly3D V1.0 Recipe
// Sculpted luthier wall plaque with auto-grip gravity yoke, locking gates, and optional pick shelf.
// Rig: hinge_mechanism (yoke_swivel_pivot, yoke_carriage_pivot, gate_l_pivot, gate_r_pivot) | Align: wall-back

export const meta = {
  id: 'guitar_wall_hanger',
  name: 'Auto-Grip Guitar Wall Hanger',
  pack: 'music_stage',
  archetype: 'ergonomic_furniture',
  rigClass: 'hinge_mechanism',
  pivot: 'wall-back',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'wall',
    clearanceRadius: 0.25,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['wall_mounted_fixture', 'instrument_cradle', 'auto_grip_lock', 'customizable_colorway'],
  sceneTags: ['music', 'guitar', 'studio', 'wall_hanger', 'stage', 'wood', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 20, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Cushioned neck cradle center where a guitar headstock rests',
    tabletop_center: 'Accessory shelf top surface for picks, capo, or clip-on tuner'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'walnut_brass',
      options: ['walnut_brass', 'maple_chrome', 'obsidian_studio']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    plaqueWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.22,
      min: 0.18,
      max: 0.30,
      step: 0.02
    },
    hasAccessoryShelf: {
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
      step: 0.2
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
      label: 'Walnut Luthier Hanger',
      values: { colorway: 'walnut_brass', accentColor: '', plaqueWidth: 0.22, hasAccessoryShelf: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Minimal Maple Mount',
      values: { colorway: 'maple_chrome', accentColor: '', plaqueWidth: 0.18, hasAccessoryShelf: false, openAmount: 0.0, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Studio Wide Locked',
      values: { colorway: 'obsidian_studio', accentColor: '', plaqueWidth: 0.30, hasAccessoryShelf: true, openAmount: 1.0, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Backstage Night Glow',
      values: { colorway: 'obsidian_studio', accentColor: '#FF9E2C', plaqueWidth: 0.24, hasAccessoryShelf: true, openAmount: 0.6, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Wide Gallery Plaque',
      values: { colorway: 'walnut_brass', accentColor: '#00E5FF', plaqueWidth: 0.28, hasAccessoryShelf: false, openAmount: 0.4, nightMode: false, scale: 1.10 }
    }
  },
  relatedAssets: [
    'acoustic_stage_guitar',
    'studio_tube_amp',
    'guitar_pedalboard_rig',
    'foldable_music_stand'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup,
    makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeLatheProfile,
    makeTaperedTube, makeStrutBetween, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal, registerStyleUpdater,
    markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['walnut_brass', 'maple_chrome', 'obsidian_studio'], 'walnut_brass');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const plaqueWidth = clamp(options.plaqueWidth, 0.18, 0.30, 0.22);
  const hasAccessoryShelf = options.hasAccessoryShelf !== undefined ? Boolean(options.hasAccessoryShelf) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, plaqueWidth, hasAccessoryShelf, openAmount, nightMode, scale: scaleVal
  });

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id, name: meta.name, pack: meta.pack,
    archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
  });

  const PALETTES = {
    walnut_brass:    { wood: '#7C4D2B', woodDark: '#5A361C', metal: '#D4A24C', steel: '#3A414A', rubber: '#262A30', glow: '#FF9E2C', pickA: '#C93B4B', pickB: '#FFF6E5' },
    maple_chrome:    { wood: '#D8B484', woodDark: '#B88E58', metal: '#C2CDD8', steel: '#525964', rubber: '#2D323A', glow: '#00E5FF', pickA: '#2F6FD6', pickB: '#FF9E2C' },
    obsidian_studio: { wood: '#2F343D', woodDark: '#20242B', metal: '#B8C4D0', steel: '#454D59', rubber: '#1D2026', glow: '#00E5FF', pickA: '#FF3B6B', pickB: '#D4A24C' }
  };
  const pal = PALETTES[colorway] || PALETTES.walnut_brass;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const plaqueW = plaqueWidth * S;
  const plaqueH = 0.36 * S;
  const plateD = 0.032 * S;
  const plateBackZ = 0.010 * S;
  const plateFrontZ = plateBackZ + plateD;
  const stemY = 0.015 * S;
  const armLen = 0.135 * S;
  const yokePivotZ = plateFrontZ + armLen;
  const yokeHalfW = 0.056 * S;
  const yokeDropMax = 0.018 * S;
  const brandW = Math.min(plaqueW * 0.64, 0.145 * S);
  const brandH = 0.044 * S;
  const shelfW = plaqueW * 0.86;
  const shelfD = 0.092 * S;
  const shelfThick = 0.024 * S;
  const shelfY = -plaqueH * 0.31;
  const smoothVal = roleProfile ? clamp(roleProfile.smoothness, 2.2, 2.6, 2.45) : 2.45;

  const L = strictLayout({
    S, plaqueW, plaqueH, plateD, plateBackZ, plateFrontZ,
    stemY, armLen, yokePivotZ, yokeHalfW, yokeDropMax,
    brandW, brandH, shelfW, shelfD, shelfThick, shelfY, smoothVal
  });

  const matWood = makeMat('mat_hanger_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.72, metalness: 0.02, microKind: 'wood'
  });
  const matWoodDark = makeMat('mat_hanger_wood_dark', 'wood_natural', {
    color: pal.woodDark, roughness: 0.76, metalness: 0.02, microKind: 'wood'
  });
  const matBrass = makeMat('mat_hanger_brass', 'metal_hardware', {
    color: pal.metal, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92
  });
  const matSteel = makeMat('mat_hanger_steel', 'metal_hardware', {
    color: pal.steel, roughness: 0.32, metalness: 0.54, hdrMetalness: 0.86, microKind: 'knurled_grip'
  });
  const matRubber = makeMat('mat_hanger_rubber', 'secondary_trim', {
    color: pal.rubber, roughness: 0.88, metalness: 0.02, microKind: 'rubber'
  });
  const matPickA = makeMat('mat_hanger_pick_a', 'primary_surface', {
    color: pal.pickA, roughness: 0.42, metalness: 0.04
  });
  const matPickB = makeMat('mat_hanger_pick_b', 'cloth_accent', {
    color: pal.pickB, roughness: 0.44, metalness: 0.04
  });
  const matGlow = makeMat('mat_hanger_glow', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.10,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.18,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.18,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.walnut_brass;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_hanger_wood) matByName.mat_hanger_wood.color.set(p.wood);
    if (matByName.mat_hanger_wood_dark) matByName.mat_hanger_wood_dark.color.set(p.woodDark);
    if (matByName.mat_hanger_brass) matByName.mat_hanger_brass.color.set(p.metal);
    if (matByName.mat_hanger_steel) matByName.mat_hanger_steel.color.set(p.steel);
    if (matByName.mat_hanger_rubber) matByName.mat_hanger_rubber.color.set(p.rubber);
    if (matByName.mat_hanger_pick_a) matByName.mat_hanger_pick_a.color.set(p.pickA);
    if (matByName.mat_hanger_pick_b) matByName.mat_hanger_pick_b.color.set(p.pickB);
    if (matByName.mat_hanger_glow) {
      matByName.mat_hanger_glow.color.set(gHex);
      setDayEmissive(matByName.mat_hanger_glow, gHex, 0.18);
      setNightEmissive(matByName.mat_hanger_glow, gHex, 1.45);
    }
  });

  // 1. Rear Wall Isolator Pad, Recessed Keyhole Bracket & Bumpers (Back 3/4 Polish)
  const wallPadGeo = makeRoundedBox(L.plaqueW * 0.84, L.plaqueH * 0.88, 0.010 * S, 0.004 * S, 2, L.smoothVal);
  const wallPad = makeMesh('hanger_wall_pad', wallPadGeo, matRubber);
  wallPad.position.set(0, 0, 0.009 * S);
  animGroup.add(wallPad);
  wallPadGeo.dispose();

  const backBracketGeo = bakeConvexEdgeHighlight(
    makeRecessedPanel(L.plaqueW * 0.44, L.plaqueH * 0.34, 0.016 * S, 0.012 * S, 0.008 * S, 0.003 * S, { upAxis: '-z' })
  );
  const backBracket = markNamedPart(makeMesh('hanger_back_bracket', backBracketGeo, matSteel));
  backBracket.position.set(0, L.plaqueH * 0.14, 0.008 * S);
  animGroup.add(backBracket);
  backBracketGeo.dispose();

  const bumperGeo = makeLatheProfile([[0, 0], [0.014 * S, 0], [0.014 * S, 0.009 * S], [0.011 * S, 0.012 * S], [0, 0.012 * S]], 10);
  for (const sgn of [-1, 1]) {
    const tag = sgn > 0 ? 'l' : 'r';
    const bumper = makeMesh(`hanger_back_bumper_${tag}`, bumperGeo, matRubber);
    bumper.rotation.x = -Math.PI * 0.5;
    bumper.position.set(sgn * (L.plaqueW * 0.28), -L.plaqueH * 0.32, 0.012 * S);
    animGroup.add(bumper);
  }
  bumperGeo.dispose();

  // 2. Primary Sculpted Hardwood Shield Plaque & Front Beveled Inlay
  const hw = L.plaqueW * 0.5;
  const hh = L.plaqueH * 0.5;
  const plaquePts = [
    [-hw * 0.72,  hh],
    [ hw * 0.72,  hh],
    [ hw,         hh * 0.62],
    [ hw * 0.92,  0],
    [ hw * 0.98, -hh * 0.58],
    [ hw * 0.68, -hh],
    [-hw * 0.68, -hh],
    [-hw * 0.98, -hh * 0.58],
    [-hw * 0.92,  0],
    [-hw,         hh * 0.62]
  ];
  const plaqueGeo = bakeConvexEdgeHighlight(
    makeBeveledExtrude(plaquePts, L.plateD, 0.009 * S, { axis: 'z', cornerRadius: 0.022 * S, bevelSegments: 2 })
  );
  const plaqueMesh = markNamedPart(makeMesh('hanger_plaque_body', plaqueGeo, matWood));
  plaqueMesh.position.set(0, 0, L.plateBackZ + L.plateD * 0.5);
  animGroup.add(plaqueMesh);
  plaqueGeo.dispose();

  const inlayPts = plaquePts.map(([px, py]) => [px * 0.80, py * 0.84]);
  const inlayGeo = bakeConvexEdgeHighlight(
    makeBeveledExtrude(inlayPts, 0.010 * S, 0.004 * S, { axis: 'z', cornerRadius: 0.016 * S, bevelSegments: 2 })
  );
  const inlayMesh = makeMesh('hanger_plaque_inlay', inlayGeo, matWoodDark);
  inlayMesh.position.set(0, 0, L.plateFrontZ + 0.002 * S);
  animGroup.add(inlayMesh);
  inlayGeo.dispose();

  // 3. Domed Brass Mounting Screws & Washers
  const washerGeo = makeLatheProfile([[0, 0], [0.014 * S, 0], [0.014 * S, 0.005 * S], [0, 0.005 * S]], 12);
  const screwGeo = makeLatheProfile([[0, 0], [0.010 * S, 0], [0.010 * S, 0.005 * S], [0.007 * S, 0.010 * S], [0, 0.011 * S]], 12);
  for (const [tag, sy] of [['top', hh * 0.78], ['bot', -hh * 0.78]]) {
    const washer = makeMesh(`hanger_screw_washer_${tag}`, washerGeo, matSteel);
    washer.rotation.x = Math.PI * 0.5;
    washer.position.set(0, sy, L.plateFrontZ + 0.006 * S);
    const screw = makeMesh(`hanger_screw_${tag}`, screwGeo, matBrass);
    screw.rotation.x = Math.PI * 0.5;
    screw.position.set(0, sy, L.plateFrontZ + 0.009 * S);
    animGroup.add(washer, screw);
  }
  washerGeo.dispose();
  screwGeo.dispose();

  // 4. Luthier Brand Nameplate & Surface Decal + Studio Status LED Bar
  const brandPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.brandW, L.brandH, 0.012 * S, 0.004 * S, 2, L.smoothVal));
  const brandPlate = markNamedPart(makeMesh('hanger_brand_plate', brandPlateGeo, matBrass));
  brandPlate.position.set(0, hh * 0.52, L.plateFrontZ + 0.009 * S);
  animGroup.add(brandPlate);
  brandPlateGeo.dispose();

  const matBrandDecal = makeCanvasDecal('mat_hanger_brand_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#2B1D12';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#E6B84C';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#F2C96B';
    ctx2d.beginPath();
    ctx2d.arc(w * 0.16, h * 0.5, 16, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('LUTHIER PRO', w * 0.57, h * 0.52, w * 0.68);
  }, { width: 256, height: 96, roughness: 0.30, metalness: 0.25 });
  mountSurfaceDecal('hanger_brand_decal', brandPlate, matBrandDecal, [L.brandW * 0.88, L.brandH * 0.80], {
    face: '+z',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  const ledBezelGeo = makeRoundedBox(L.brandW * 0.72, 0.016 * S, 0.010 * S, 0.004 * S, 1, L.smoothVal);
  const ledBezel = makeMesh('hanger_led_bezel', ledBezelGeo, matSteel);
  ledBezel.position.set(0, hh * 0.30, L.plateFrontZ + 0.008 * S);
  const ledBarGeo = makeRoundedBox(L.brandW * 0.58, 0.008 * S, 0.008 * S, 0.003 * S, 1, L.smoothVal);
  const ledBar = markNamedPart(makeMesh('hanger_led_bar', ledBarGeo, matGlow, false));
  ledBar.position.set(0, hh * 0.30, L.plateFrontZ + 0.012 * S);
  animGroup.add(ledBezel, ledBar);
  ledBezelGeo.dispose();
  ledBarGeo.dispose();

  // 5. Stepped Wall Flange, Knurled Collar, Cantilever Stem & Gusset Strut
  const flangeGeo = makeLatheProfile([
    [0, 0], [0.044 * S, 0], [0.044 * S, 0.010 * S],
    [0.036 * S, 0.018 * S], [0.024 * S, 0.024 * S], [0.024 * S, 0.034 * S], [0, 0.034 * S]
  ], 16);
  const flangeMesh = markNamedPart(makeMesh('hanger_hub_flange', flangeGeo, matBrass));
  flangeMesh.rotation.x = Math.PI * 0.5;
  flangeMesh.position.set(0, L.stemY, L.plateFrontZ - 0.004 * S);
  animGroup.add(flangeMesh);
  flangeGeo.dispose();

  const collarGeo = makeLatheProfile([
    [0, 0], [0.020 * S, 0], [0.022 * S, 0.008 * S], [0.022 * S, 0.022 * S], [0.019 * S, 0.026 * S], [0, 0.026 * S]
  ], 14);
  const collarMesh = makeMesh('hanger_hub_collar', collarGeo, matSteel);
  collarMesh.rotation.x = Math.PI * 0.5;
  collarMesh.position.set(0, L.stemY, L.plateFrontZ + 0.024 * S);
  animGroup.add(collarMesh);
  collarGeo.dispose();

  const stemGeo = makeLatheProfile([
    [0, 0], [0.015 * S, 0], [0.014 * S, L.armLen * 0.65],
    [0.016 * S, L.armLen * 0.92], [0.013 * S, L.armLen], [0, L.armLen]
  ], 14);
  const stemMesh = markNamedPart(makeMesh('hanger_stem_shaft', stemGeo, matSteel));
  stemMesh.rotation.x = Math.PI * 0.5;
  stemMesh.position.set(0, L.stemY, L.plateFrontZ + 0.010 * S);
  animGroup.add(stemMesh);
  stemGeo.dispose();

  makeStrutBetween(
    'hanger_stem_gusset',
    [0, L.stemY - 0.056 * S, L.plateFrontZ + 0.002 * S],
    [0, L.stemY - 0.006 * S, L.plateFrontZ + L.armLen * 0.62],
    [0.010 * S, 0.008 * S],
    matBrass,
    { parent: animGroup, embed: 0.012 * S }
  );

  // 6. Articulated Swivel Yoke & Gravity Auto-Grip Carriage (Zeroed Rest Pose)
  const yokeSwivelPivot = markNamedPart(mountPivotAtLocal('yoke_swivel_pivot', animGroup, [0, L.stemY, L.yokePivotZ], {
    role: 'yoke_swivel',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['z'],
    limitsDeg: { z: [-35, 35] }
  }));

  const yokeCarriagePivot = markNamedPart(mountPivotAtLocal('yoke_carriage_pivot', yokeSwivelPivot, [0, 0, 0], {
    role: 'gravity_carriage',
    kind: 'prismatic_slide',
    axes: ['y'],
    limitsMeters: { y: [-L.yokeDropMax, 0] },
    defaultOpenRatio: openAmount
  }));
  const yokeCarriageOff = makeOffsetGroup(yokeCarriagePivot, 'yoke_carriage_offset', {
    pos: [0, -openAmount * L.yokeDropMax, 0]
  });

  const yokeHousingGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.058 * S, 0.054 * S, 0.012 * S, 2, L.smoothVal));
  const yokeHousing = markNamedPart(makeMesh('hanger_yoke_housing', yokeHousingGeo, matSteel));
  yokeHousing.position.set(0, 0, 0.012 * S);
  yokeCarriageOff.add(yokeHousing);
  yokeHousingGeo.dispose();

  const yokeCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, 0.036 * S, 0.016 * S, 0.007 * S, 2, L.smoothVal));
  const yokeCap = makeMesh('hanger_yoke_cap', yokeCapGeo, matBrass);
  yokeCap.position.set(0, 0, 0.038 * S);
  yokeCarriageOff.add(yokeCap);
  yokeCapGeo.dispose();

  const tipCapGeo = new THREE.SphereGeometry(0.0175 * S, 10, 8);
  const knuckleGeo = makeLatheProfile([[0, -0.014 * S], [0.011 * S, -0.014 * S], [0.011 * S, 0.014 * S], [0, 0.014 * S]], 10);
  const gateBarGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.012 * S, 0.020 * S, 0.038 * S, 0.005 * S, 2, L.smoothVal));
  const gatePadGeo = makeRoundedBox(0.015 * S, 0.022 * S, 0.022 * S, 0.006 * S, 2, L.smoothVal);

  for (const sgn of [1, -1]) {
    const tag = sgn > 0 ? 'l' : 'r';

    const corePts = [
      [sgn * 0.018 * S, 0, 0.016 * S],
      [sgn * (L.yokeHalfW * 0.72), -0.004 * S, 0.038 * S],
      [sgn * L.yokeHalfW, -0.003 * S, 0.072 * S],
      [sgn * L.yokeHalfW, 0.002 * S, 0.128 * S],
      [sgn * (L.yokeHalfW - 0.005 * S), 0.022 * S, 0.148 * S]
    ];
    const coreGeo = makeTaperedTube(corePts, 0.0085 * S, 16, 10, { capEnds: true });
    const coreMesh = makeMesh(`hanger_yoke_core_${tag}`, coreGeo, matSteel);
    yokeCarriageOff.add(coreMesh);
    coreGeo.dispose();

    const padPts = [
      [sgn * (L.yokeHalfW * 0.78), -0.004 * S, 0.044 * S],
      [sgn * L.yokeHalfW, -0.003 * S, 0.074 * S],
      [sgn * L.yokeHalfW, 0.002 * S, 0.126 * S],
      [sgn * (L.yokeHalfW - 0.005 * S), 0.020 * S, 0.146 * S]
    ];
    const padGeo = makeTaperedTube(padPts, [0.0155 * S, 0.0168 * S, 0.0168 * S, 0.0155 * S], 14, 10, { capEnds: true });
    const padMesh = markNamedPart(makeMesh(`hanger_yoke_pad_${tag}`, padGeo, matRubber));
    yokeCarriageOff.add(padMesh);
    padGeo.dispose();

    const tipCap = makeMesh(`hanger_yoke_tip_${tag}`, tipCapGeo, matBrass);
    tipCap.position.set(sgn * (L.yokeHalfW - 0.005 * S), 0.022 * S, 0.149 * S);
    yokeCarriageOff.add(tipCap);

    // Auto-Grip Locking Gate Pivot (swings inward around Y as openAmount -> 1.0)
    const gatePivot = markNamedPart(mountPivotAtLocal(
      `gate_${tag}_pivot`,
      yokeCarriageOff,
      [sgn * (L.yokeHalfW - 0.008 * S), 0.006 * S, 0.124 * S],
      {
        role: 'auto_grip_gate',
        kind: 'rigid_pivot',
        order: 'XYZ',
        axes: ['y'],
        limitsDeg: { y: sgn > 0 ? [-72, 0] : [0, 72] },
        defaultOpenRatio: openAmount
      }
    ));
    const gateOff = makeOffsetGroup(gatePivot, `gate_${tag}_offset`, {
      rot: [0, -sgn * openAmount * 1.12, 0]
    });

    const knuckle = makeMesh(`hanger_gate_hinge_${tag}`, knuckleGeo, matBrass);
    const gateBar = makeMesh(`hanger_gate_arm_${tag}`, gateBarGeo, matSteel);
    gateBar.position.set(0, 0, 0.018 * S);
    const gatePad = makeMesh(`hanger_gate_pad_${tag}`, gatePadGeo, matRubber);
    gatePad.position.set(-sgn * 0.003 * S, 0, 0.022 * S);
    gateOff.add(knuckle, gateBar, gatePad);
  }
  tipCapGeo.dispose();
  knuckleGeo.dispose();
  gateBarGeo.dispose();
  gatePadGeo.dispose();

  // 7. Optional Accessory Shelf, Recessed Pick Groove, Picks & Asymmetric Brass Peg
  if (hasAccessoryShelf) {
    const shelfGeo = bakeConvexEdgeHighlight(
      makeRecessedPanel(L.shelfW, L.shelfThick, L.shelfD, 0.014 * S, 0.010 * S, 0.004 * S, { upAxis: '+y' })
    );
    const shelfMesh = markNamedPart(makeMesh('hanger_accessory_shelf', shelfGeo, matWood));
    shelfMesh.position.set(0, L.shelfY, L.plateFrontZ + L.shelfD * 0.5 - 0.008 * S);
    animGroup.add(shelfMesh);
    shelfGeo.dispose();

    for (const sgn of [-1, 1]) {
      const tag = sgn > 0 ? 'l' : 'r';
      makeStrutBetween(
        `hanger_shelf_bracket_${tag}`,
        [sgn * (L.shelfW * 0.34), L.shelfY - 0.042 * S, L.plateFrontZ + 0.002 * S],
        [sgn * (L.shelfW * 0.34), L.shelfY - 0.006 * S, L.plateFrontZ + L.shelfD * 0.72],
        0.0075 * S,
        matBrass,
        { parent: animGroup, embed: 0.010 * S }
      );
    }

    const pickPts = [
      [0, 0.016 * S], [0.013 * S, 0.010 * S], [0.010 * S, -0.006 * S],
      [0, -0.018 * S], [-0.010 * S, -0.006 * S], [-0.013 * S, 0.010 * S]
    ];
    const pickGeo = makeBeveledExtrude(pickPts, 0.0035 * S, 0.0012 * S, { axis: 'z', cornerRadius: 0.003 * S, bevelSegments: 1 });
    const pickConfigs = [
      { id: 1, x: -L.shelfW * 0.24, zOff: 0.010 * S, mat: matPickA },
      { id: 2, x: -L.shelfW * 0.08, zOff: -0.006 * S, mat: matPickB },
      { id: 3, x:  L.shelfW * 0.10, zOff: 0.008 * S, mat: matPickA }
    ];
    for (const pc of pickConfigs) {
      const pMesh = makeMesh(`hanger_guitar_pick_${pc.id}`, pickGeo, pc.mat);
      pMesh.position.set(pc.x, L.shelfY + L.shelfThick * 0.5 + 0.006 * S, L.plateFrontZ + L.shelfD * 0.5 + pc.zOff);
      pMesh.rotation.set(-0.22 + (rand() - 0.5) * 0.10, (rand() - 0.5) * 0.32, (rand() - 0.5) * 0.12);
      animGroup.add(pMesh);
    }
    pickGeo.dispose();

    // Asymmetric Right-Side Brass Cable / Capo Hook Peg
    const pegGeo = makeLatheProfile([
      [0, 0], [0.008 * S, 0], [0.006 * S, 0.026 * S], [0.011 * S, 0.032 * S], [0, 0.036 * S]
    ], 10);
    const pegMesh = makeMesh('hanger_cable_peg', pegGeo, matBrass);
    pegMesh.rotation.x = Math.PI * 0.5;
    pegMesh.position.set(L.shelfW * 0.28, L.shelfY - 0.016 * S, L.plateFrontZ + L.shelfD * 0.55);
    animGroup.add(pegMesh);
    pegGeo.dispose();

    addSocket('tabletop_center', animGroup, [0, L.shelfY + L.shelfThick * 0.5, L.plateFrontZ + L.shelfD * 0.5], [0, 0, 0], {
      accepts: ['pickup', 'prop_small']
    });
  }

  // 8. Standard Sockets & Analytical Colliders
  addSocket('interior_socket', yokeCarriageOff, [0, 0.004 * S, 0.095 * S], [0, 0, 0], {
    accepts: ['prop_small', 'pickup', 'tool', 'vfx_status']
  });

  addAutoCollider(plaqueMesh, {
    name: 'col_hanger_plaque',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(yokeCarriageOff, {
    name: 'col_hanger_yoke',
    type: 'box',
    parentNode: yokeCarriageOff,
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