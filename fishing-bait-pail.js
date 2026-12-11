// Asset: fishing_bait_pail | Pack: fishing_cozy | OpenPoly3D V1.0 Recipe
// Blueprint: Hollow tapered bait pail with hinged domed lid, swinging wire-and-wood bail handle, clip-on aerator kit & live bait interior.

export const meta = {
  id: 'fishing_bait_pail',
  name: 'Fishing Bait Pail',
  pack: 'fishing_cozy',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.28,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_container', 'fishing_gear', 'customizable_colorway'],
  sceneTags: ['fishing', 'cozy', 'bait', 'pail', 'bucket', 'dock', 'outdoor', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside pail cavity above water line for bait pickups or bubble VFX',
    top_stack: 'Top center of hinged lid for stacking tackle tins or lanterns',
    slot_1: 'Left rim utility clip slot for fishing pliers or bait knife'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'harbor_enamel',
      options: ['harbor_enamel', 'galvanized_tin', 'cedar_cooper']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    pailHeight: {
      type: 'number',
      group: 'proportion',
      default: 0.36,
      min: 0.28,
      max: 0.48,
      step: 0.02
    },
    hasAeratorKit: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasLiveBait: {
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
      label: 'Harbor Enamel Pail',
      values: { colorway: 'harbor_enamel', accentColor: '', pailHeight: 0.36, hasAeratorKit: true, hasLiveBait: true, openAmount: 0.0, nightMode: false }
    },
    compact_min: {
      label: 'Compact Empty Tin Pail',
      values: { colorway: 'galvanized_tin', accentColor: '', pailHeight: 0.28, hasAeratorKit: false, hasLiveBait: false, openAmount: 0.0, nightMode: false }
    },
    grand_max: {
      label: 'Deep Offshore Bait Pail',
      values: { colorway: 'harbor_enamel', accentColor: '#FF9E2C', pailHeight: 0.48, hasAeratorKit: true, hasLiveBait: true, openAmount: 0.6, nightMode: false }
    },
    night_or_state: {
      label: 'Night Pier Aerated Pail',
      values: { colorway: 'galvanized_tin', accentColor: '#00E5FF', pailHeight: 0.38, hasAeratorKit: true, hasLiveBait: true, openAmount: 0.4, nightMode: true }
    },
    alt_silhouette: {
      label: 'Cedar Dockside Pail',
      values: { colorway: 'cedar_cooper', accentColor: '#FF6B4A', pailHeight: 0.34, hasAeratorKit: false, hasLiveBait: true, openAmount: 0.5, nightMode: false }
    }
  },
  relatedAssets: [
    'wooden_fishing_rod_rack',
    'cozy_tackle_box',
    'dockside_brass_lantern',
    'woven_fish_creel'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel,
    makeLatheProfile, makeBeveledExtrude, makeTaperedTube, makeSmoothBlob,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['harbor_enamel', 'galvanized_tin', 'cedar_cooper'], 'harbor_enamel');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const pailHeight = clamp(options.pailHeight, 0.28, 0.48, 0.36);
  const hasAeratorKit = options.hasAeratorKit !== undefined ? Boolean(options.hasAeratorKit) : true;
  const hasLiveBait = options.hasLiveBait !== undefined ? Boolean(options.hasLiveBait) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);

  setAppliedOptions({
    colorway, accentColor, pailHeight, hasAeratorKit, hasLiveBait, openAmount, nightMode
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
    harbor_enamel: {
      body: '#2E6F8E', lid: '#F2EAD7', hoop: '#C8D3DC', brass: '#D4A24C',
      wood: '#9C6B3F', rubber: '#333A42', aerator: '#E89B3C', led: '#2EE59D',
      bobber: '#D9433B', water: '#2A93A8', fish: '#8FBCD4'
    },
    galvanized_tin: {
      body: '#9AA8B5', lid: '#5E6C7A', hoop: '#C4CFD9', brass: '#CFA049',
      wood: '#855832', rubber: '#2C3138', aerator: '#2F6FD6', led: '#00E5FF',
      bobber: '#E04F3E', water: '#27879E', fish: '#A4C8DC'
    },
    cedar_cooper: {
      body: '#9A633A', lid: '#7C4D2B', hoop: '#4A525D', brass: '#D9A74A',
      wood: '#6E4424', rubber: '#322B26', aerator: '#3B8C5A', led: '#FF9E2C',
      bobber: '#C93B4B', water: '#2B8E9C', fish: '#9CC4D6'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.harbor_enamel;
  const ledHex = resolveHex(accentColor, pal.led);
  const bobberHex = resolveHex(accentColor, pal.bobber);

  const S = pailHeight / 0.36;
  const rScale = 0.88 + 0.12 * S;
  const pailH = pailHeight;
  const rBot = 0.132 * rScale;
  const rMid = 0.154 * rScale;
  const rTop = 0.172 * rScale;
  const wallThick = 0.012 * rScale;
  const rLip = rTop + 0.011 * rScale;
  const rLid = rLip + 0.004 * rScale;
  const interiorFloorY = 0.042 * S;
  const waterY = pailH * 0.66;
  const lidHingeY = pailH + 0.008 * S;
  const lidHingeZ = -rLid;
  const lidCrownH = 0.046 * S;
  const handlePivotY = pailH * 0.86;
  const handleArchH = rLip * 1.18 + 0.042 * S;
  const aerW = 0.092 * rScale;
  const aerH = 0.132 * S;
  const aerD = 0.062 * rScale;
  const aerY = pailH * 0.60;
  const aerX = rMid + (rTop - rMid) * 0.24 + aerD * 0.5 + 0.010 * rScale;

  const L = strictLayout({
    S, rScale, pailH, rBot, rMid, rTop, wallThick, rLip, rLid,
    interiorFloorY, waterY, lidHingeY, lidHingeZ, lidCrownH,
    handlePivotY, handleArchH, aerW, aerH, aerD, aerY, aerX,
    hasAeratorKit, hasLiveBait
  });

  const bodyRough = colorway === 'cedar_cooper' ? 0.72 : (colorway === 'galvanized_tin' ? 0.36 : 0.44);
  const bodyMetal = colorway === 'galvanized_tin' ? 0.46 : 0.06;
  const matBody = makeMat('mat_pail_body', 'primary_surface', {
    color: pal.body,
    roughness: bodyRough,
    metalness: bodyMetal,
    hdrMetalness: colorway === 'galvanized_tin' ? 0.78 : 0.12,
    microTexture: true,
    microKind: colorway === 'cedar_cooper' ? 'wood' : 'panel_lines',
    weathering: roleProfile.weatheringPreset
  });
  const matLid = makeMat('mat_pail_lid', 'secondary_trim', {
    color: pal.lid,
    roughness: colorway === 'cedar_cooper' ? 0.70 : 0.42,
    metalness: colorway === 'galvanized_tin' ? 0.42 : 0.06,
    weathering: roleProfile.weatheringPreset
  });
  const matHoop = makeMat('mat_pail_hoop', 'metal_hardware', {
    color: pal.hoop, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88
  });
  const matBrass = makeMat('mat_pail_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
  });
  const matWood = makeMat('mat_pail_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.74, metalness: 0.02, microTexture: true, microKind: 'wood'
  });
  const matRubber = makeMat('mat_pail_rubber', 'secondary_trim', {
    color: pal.rubber, roughness: 0.86, metalness: 0.02, microTexture: true, microKind: 'rubber'
  });
  const matAerator = makeMat('mat_pail_aerator', 'primary_surface', {
    color: pal.aerator, roughness: 0.40, metalness: 0.06
  });
  const matHose = makeMat('mat_pail_hose', 'glass_clear', {
    color: '#D8EEF5', roughness: 0.22, metalness: 0.04, transparent: true, opacity: 0.78, depthWrite: false
  });
  const matWater = makeMat('mat_pail_water', 'glass_clear', {
    color: pal.water, roughness: 0.10, metalness: 0.14
  });
  const matFish = makeMat('mat_pail_fish', 'organic_skin', {
    color: pal.fish, roughness: 0.26, metalness: 0.22
  });
  const matBobber = makeMat('mat_pail_bobber', 'cloth_accent', {
    color: bobberHex, roughness: 0.34, metalness: 0.04
  });
  const matCream = makeMat('mat_pail_cream', 'secondary_trim', {
    color: '#FFF6E5', roughness: 0.42, metalness: 0.02
  });
  const matLed = makeMat('mat_pail_led', 'emissive_core', {
    color: ledHex, roughness: 0.14, metalness: 0.10,
    emissive: ledHex, emissiveIntensity: nightMode ? 1.55 : 0.22,
    dayEmissive: ledHex, dayEmissiveIntensity: 0.22,
    nightEmissive: ledHex, nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive, setBasePbr }) => {
    const p = PALETTES[applied.colorway] || PALETTES.harbor_enamel;
    const lHex = rHex(applied.accentColor, p.led);
    const bHex = rHex(applied.accentColor, p.bobber);
    if (matByName.mat_pail_body) {
      matByName.mat_pail_body.color.set(p.body);
      const rVal = applied.colorway === 'cedar_cooper' ? 0.72 : (applied.colorway === 'galvanized_tin' ? 0.36 : 0.44);
      const mVal = applied.colorway === 'galvanized_tin' ? 0.46 : 0.06;
      setBasePbr(matByName.mat_pail_body, { roughness: rVal, metalness: mVal, hdrMetalness: applied.colorway === 'galvanized_tin' ? 0.78 : 0.12 });
    }
    if (matByName.mat_pail_lid) matByName.mat_pail_lid.color.set(p.lid);
    if (matByName.mat_pail_hoop) matByName.mat_pail_hoop.color.set(p.hoop);
    if (matByName.mat_pail_brass) matByName.mat_pail_brass.color.set(p.brass);
    if (matByName.mat_pail_wood) matByName.mat_pail_wood.color.set(p.wood);
    if (matByName.mat_pail_rubber) matByName.mat_pail_rubber.color.set(p.rubber);
    if (matByName.mat_pail_aerator) matByName.mat_pail_aerator.color.set(p.aerator);
    if (matByName.mat_pail_water) matByName.mat_pail_water.color.set(p.water);
    if (matByName.mat_pail_fish) matByName.mat_pail_fish.color.set(p.fish);
    if (matByName.mat_pail_bobber) matByName.mat_pail_bobber.color.set(bHex);
    if (matByName.mat_pail_led) {
      matByName.mat_pail_led.color.set(lHex);
      setDayEmissive(matByName.mat_pail_led, lHex, 0.22);
      setNightEmissive(matByName.mat_pail_led, lHex, 1.55);
    }
  });

  // 1. Primary Massing: Hollow Watertight Tapered Pail Body + Bottom Chime
  const pailPts = [
    [0, 0.008 * S],
    [L.rBot - 0.012 * L.rScale, 0.008 * S],
    [L.rBot, 0.022 * S],
    [L.rMid, L.pailH * 0.50],
    [L.rTop, L.pailH - 0.020 * S],
    [L.rLip, L.pailH - 0.008 * S],
    [L.rLip, L.pailH + 0.004 * S],
    [L.rTop - 0.002 * L.rScale, L.pailH + 0.008 * S],
    [L.rTop - L.wallThick, L.pailH - 0.006 * S],
    [L.rMid - L.wallThick, L.pailH * 0.50],
    [L.rBot - L.wallThick, L.interiorFloorY + 0.012 * S],
    [L.rBot - L.wallThick - 0.014 * L.rScale, L.interiorFloorY],
    [0, L.interiorFloorY]
  ];
  const pailGeo = makeLatheProfile(pailPts, 28, null, 28);
  const pailMesh = markNamedPart(makeMesh('pail_body', pailGeo, matBody));
  animGroup.add(pailMesh);
  pailGeo.dispose();

  const chimePts = [
    [0, 0],
    [L.rBot + 0.006 * L.rScale, 0],
    [L.rBot + 0.008 * L.rScale, 0.014 * S],
    [L.rBot + 0.003 * L.rScale, 0.024 * S],
    [L.rBot - 0.008 * L.rScale, 0.024 * S],
    [L.rBot - 0.010 * L.rScale, 0.006 * S],
    [0, 0.006 * S]
  ];
  const chimeGeo = makeLatheProfile(chimePts, 24, null, 25);
  const chimeMesh = markNamedPart(makeMesh('pail_base_chime', chimeGeo, matRubber));
  animGroup.add(chimeMesh);
  chimeGeo.dispose();

  // 2. Secondary Hardware: Reinforcing Hoops, Bail Lugs, Rear Hinge Base & Front Clasp Catch
  const hoopSpecs = [
    { name: 'pail_hoop_lower', y: L.pailH * 0.26, r: L.rBot + (L.rMid - L.rBot) * 0.52 },
    { name: 'pail_hoop_upper', y: L.pailH * 0.74, r: L.rMid + (L.rTop - L.rMid) * 0.48 }
  ];
  for (const hSpec of hoopSpecs) {
    const hoopGeo = new THREE.TorusGeometry(hSpec.r + 0.005 * L.rScale, 0.0065 * L.rScale, 8, 28);
    const hoopMesh = makeMesh(hSpec.name, hoopGeo, matHoop);
    hoopMesh.rotation.x = Math.PI / 2;
    hoopMesh.position.set(0, hSpec.y, 0);
    animGroup.add(hoopMesh);
    hoopGeo.dispose();
  }

  const lugPts = [
    [-0.020 * L.rScale, -0.024 * S],
    [0.020 * L.rScale, -0.024 * S],
    [0.016 * L.rScale, 0.018 * S],
    [0, 0.026 * S],
    [-0.016 * L.rScale, 0.018 * S]
  ];
  const lugGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(lugPts, 0.012 * L.rScale, 0.003 * L.rScale, {
    axis: 'x', cornerRadius: 0.004 * L.rScale, bevelSegments: 1
  }));
  const rivetGeo = new THREE.SphereGeometry(0.0055 * L.rScale, 8, 6);
  const rAtLug = L.rMid + (L.rTop - L.rMid) * 0.72;

  for (const sx of [-1, 1]) {
    const sideTag = sx > 0 ? 'l' : 'r';
    const lug = markNamedPart(makeMesh(`pail_bail_lug_${sideTag}`, lugGeo, matHoop));
    lug.position.set(sx * (rAtLug + 0.004 * L.rScale), L.handlePivotY, 0);
    animGroup.add(lug);

    for (const sz of [-1, 1]) {
      const riv = makeMesh(`pail_lug_rivet_${sideTag}_${sz > 0 ? 'f' : 'b'}`, rivetGeo, matBrass);
      riv.position.set(sx * (rAtLug + 0.010 * L.rScale), L.handlePivotY - 0.010 * S, sz * 0.010 * L.rScale);
      animGroup.add(riv);
    }
  }
  lugGeo.dispose();

  // Rear Hinge Mounting Plate & Front Latch Catch
  const rearPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * L.rScale, 0.044 * S, 0.014 * L.rScale, 0.004 * S, 1, 2.6));
  const rearPlate = markNamedPart(makeMesh('pail_rear_hinge_plate', rearPlateGeo, matBrass));
  rearPlate.position.set(0, L.pailH - 0.026 * S, -(L.rTop + 0.004 * L.rScale));
  animGroup.add(rearPlate);
  rearPlateGeo.dispose();

  const hingePinGeo = new THREE.CylinderGeometry(0.006 * L.rScale, 0.006 * L.rScale, 0.064 * L.rScale, 10);
  const hingePin = makeMesh('pail_hinge_knuckle', hingePinGeo, matHoop);
  hingePin.rotation.z = Math.PI / 2;
  hingePin.position.set(0, L.lidHingeY, L.lidHingeZ);
  animGroup.add(hingePin);
  hingePinGeo.dispose();

  const catchGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.046 * L.rScale, 0.036 * S, 0.018 * L.rScale, 0.005 * S, 1, 2.5));
  const frontCatch = markNamedPart(makeMesh('pail_front_clasp_catch', catchGeo, matBrass));
  frontCatch.position.set(0, L.pailH - 0.024 * S, L.rTop + 0.006 * L.rScale);
  animGroup.add(frontCatch);
  catchGeo.dispose();

  for (const sx of [-1, 1]) {
    const rRear = makeMesh(`pail_rear_rivet_${sx > 0 ? 'l' : 'r'}`, rivetGeo, matHoop);
    rRear.position.set(sx * 0.022 * L.rScale, L.pailH - 0.032 * S, -(L.rTop + 0.011 * L.rScale));
    animGroup.add(rRear);
  }

  // Rear Embossed Capacity Tag for Back-3/4 Polish
  const backBadgeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.072 * L.rScale, 0.034 * S, 0.009 * L.rScale, 0.003 * S, 1, 2.4));
  const backBadge = makeMesh('pail_back_capacity_plate', backBadgeGeo, matBrass);
  backBadge.position.set(0, L.pailH * 0.48, -(L.rMid + 0.003 * L.rScale));
  animGroup.add(backBadge);
  backBadgeGeo.dispose();
  rivetGeo.dispose();

  // 3. Front Nautical Stencil Decal
  const matFrontDecal = makeCanvasDecal('mat_pail_front_decal', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.strokeStyle = '#FFF6E5';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(18, 18, w - 36, h - 36);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(30, 30, w - 60, h - 60);

    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.beginPath();
    ctx2d.ellipse(w * 0.50, h * 0.37, 54, 22, 0, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.50 + 44, h * 0.37);
    ctx2d.lineTo(w * 0.50 + 78, h * 0.37 - 20);
    ctx2d.lineTo(w * 0.50 + 78, h * 0.37 + 20);
    ctx2d.closePath();
    ctx2d.fill();
    ctx2d.fillStyle = '#2E6F8E';
    ctx2d.beginPath();
    ctx2d.arc(w * 0.50 - 28, h * 0.35, 5, 0, Math.PI * 2);
    ctx2d.fill();

    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 54px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('LIVE BAIT', w * 0.50, h * 0.72, w - 96);
  }, { width: 512, height: 256, roughness: 0.45, metalness: 0.04 });

  mountSurfaceDecal('pail_front_stencil', pailMesh, matFrontDecal, [L.rMid * 1.12, L.pailH * 0.34], {
    face: '+z',
    offsetUV: [0, 0.012 * S],
    surfaceOffset: 0.0045 * S,
    conformToSurface: 'auto',
    parent: animGroup
  });

  // 4. Articulated Wire Bail Handle + Turned Wooden Grip (draped forward clear of lid arc)
  const handlePivot = markNamedPart(mountPivotAtLocal('handle_pivot', animGroup, [0, L.handlePivotY, 0], {
    role: 'bail_handle',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-75, 85] },
    defaultOpenRatio: 0.42
  }));
  const handleOffset = makeOffsetGroup(handlePivot, 'handle_drape_offset', { rot: [0.68, 0, 0] });

  const bailSpan = rAtLug + 0.012 * L.rScale;
  const bailPts = [
    [-bailSpan, 0, 0],
    [-bailSpan - 0.014 * L.rScale, L.handleArchH * 0.25, 0],
    [-bailSpan * 0.88, L.handleArchH * 0.68, 0],
    [-bailSpan * 0.42, L.handleArchH * 0.96, 0],
    [0, L.handleArchH, 0],
    [bailSpan * 0.42, L.handleArchH * 0.96, 0],
    [bailSpan * 0.88, L.handleArchH * 0.68, 0],
    [bailSpan + 0.014 * L.rScale, L.handleArchH * 0.25, 0],
    [bailSpan, 0, 0]
  ];
  const bailGeo = makeTaperedTube(bailPts, 0.0052 * L.rScale, 28, 8);
  const bailMesh = markNamedPart(makeMesh('pail_wire_bail', bailGeo, matHoop));
  handleOffset.add(bailMesh);
  bailGeo.dispose();

  const gripLen = 0.092 * L.rScale;
  const gripPts = [
    [0, -gripLen * 0.5],
    [0.011 * L.rScale, -gripLen * 0.48],
    [0.014 * L.rScale, -gripLen * 0.24],
    [0.016 * L.rScale, 0],
    [0.014 * L.rScale, gripLen * 0.24],
    [0.011 * L.rScale, gripLen * 0.48],
    [0, gripLen * 0.5]
  ];
  const gripGeo = makeLatheProfile(gripPts, 14, null, 24);
  const gripMesh = markNamedPart(makeMesh('pail_wood_grip', gripGeo, matWood));
  gripMesh.rotation.z = Math.PI / 2;
  gripMesh.position.set(0, L.handleArchH, 0);
  handleOffset.add(gripMesh);
  gripGeo.dispose();

  // 5. Hinged Domed Perforated Lid (lid_pivot at upper-rear rim Z <= 0, opens around -X)
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.lidHingeY, L.lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-105, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.48, 0, 0] });

  const lidCenterZ = L.rLid;
  const lidPts = [
    [0, L.lidCrownH - 0.014 * S],
    [L.rLid * 0.72, L.lidCrownH - 0.014 * S],
    [L.rLid - 0.014 * L.rScale, 0.002 * S],
    [L.rLid - 0.014 * L.rScale, -0.014 * S],
    [L.rLid, -0.014 * S],
    [L.rLid, 0.008 * S],
    [L.rLid * 0.90, 0.026 * S],
    [L.rLid * 0.74, L.lidCrownH - 0.003 * S],
    [L.rLid * 0.66, L.lidCrownH],
    [0, L.lidCrownH]
  ];
  const lidGeo = makeLatheProfile(lidPts, 28, null, 26);
  const lidMesh = markNamedPart(makeMesh('pail_lid_shell', lidGeo, matLid));
  lidMesh.position.set(0, 0, lidCenterZ);
  lidOffset.add(lidMesh);
  lidGeo.dispose();

  // Lid Hinge Leaf, Vent Rim & Front Spring Clasp Tongue
  const lidHingeLeafGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * L.rScale, 0.010 * S, 0.042 * L.rScale, 0.003 * S, 1, 2.5));
  const lidHingeLeaf = makeMesh('pail_lid_hinge_leaf', lidHingeLeafGeo, matBrass);
  lidHingeLeaf.position.set(0, 0.010 * S, 0.018 * L.rScale);
  lidOffset.add(lidHingeLeaf);
  lidHingeLeafGeo.dispose();

  const ventRingGeo = new THREE.TorusGeometry(L.rLid * 0.74, 0.006 * L.rScale, 8, 28);
  const ventRing = makeMesh('pail_lid_vent_ring', ventRingGeo, matHoop);
  ventRing.rotation.x = Math.PI / 2;
  ventRing.position.set(0, L.lidCrownH - 0.002 * S, lidCenterZ);
  lidOffset.add(ventRing);
  ventRingGeo.dispose();

  const ventSlotGeo = makeRoundedBox(0.022 * L.rScale, 0.008 * S, 0.010 * L.rScale, 0.002 * S, 1, 2.2);
  for (let vi = 0; vi < 6; vi++) {
    const ang = (vi / 6) * Math.PI * 2 + Math.PI / 6;
    const vSlot = makeMesh(`pail_lid_vent_${vi + 1}`, ventSlotGeo, matRubber);
    vSlot.position.set(
      Math.cos(ang) * L.rLid * 0.80,
      L.lidCrownH * 0.62,
      lidCenterZ + Math.sin(ang) * L.rLid * 0.80
    );
    vSlot.rotation.y = -ang + Math.PI / 2;
    lidOffset.add(vSlot);
  }
  ventSlotGeo.dispose();

  const claspTongueGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * L.rScale, 0.038 * S, 0.014 * L.rScale, 0.004 * S, 1, 2.6));
  const claspTongue = markNamedPart(makeMesh('pail_lid_clasp_tongue', claspTongueGeo, matBrass));
  claspTongue.position.set(0, -0.012 * S, lidCenterZ + L.rLid + 0.004 * L.rScale);
  lidOffset.add(claspTongue);
  claspTongueGeo.dispose();

  const thumbTabGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * L.rScale, 0.012 * S, 0.026 * L.rScale, 0.004 * S, 1, 2.4));
  const thumbTab = makeMesh('pail_lid_thumb_tab', thumbTabGeo, matLid);
  thumbTab.position.set(0, 0.006 * S, lidCenterZ + L.rLid + 0.012 * L.rScale);
  lidOffset.add(thumbTab);
  thumbTabGeo.dispose();

  // Circular Top Lid Emblem Decal (clipCircle + shape: 'circle', <= 92% flat crown)
  const matLidDecal = makeCanvasDecal('mat_pail_lid_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#1F4B63';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 12;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, w * 0.43, 0, Math.PI * 2);
    ctx2d.stroke();

    ctx2d.strokeStyle = '#FFF6E5';
    ctx2d.lineWidth = 4;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, w * 0.36, 0, Math.PI * 2);
    ctx2d.stroke();

    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 42px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('HARBOR', w * 0.5, h * 0.36, w * 0.62);
    ctx2d.fillStyle = '#D4A24C';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.fillText('FRESH BAIT', w * 0.5, h * 0.64, w * 0.64);
  }, { width: 256, height: 256, clipCircle: true, roughness: 0.38, metalness: 0.12 });

  const lidDecalDia = L.rLid * 1.12;
  mountSurfaceDecal('pail_lid_emblem', lidMesh, matLidDecal, [lidDecalDia, lidDecalDia], {
    face: '+y',
    shape: 'circle',
    surfaceOffset: 0.0045 * S,
    parent: lidOffset
  });

  // 6. Optional Structure: Live Bait Interior (Water, Inner Basket Rim, Minnows & Cork Bobber)
  if (hasLiveBait) {
    const rWater = L.rMid - L.wallThick + (L.rTop - L.rMid) * 0.32 - 0.003 * L.rScale;
    const waterPts = [
      [0, 0],
      [rWater, 0],
      [rWater, 0.012 * S],
      [rWater * 0.65, 0.015 * S],
      [rWater * 0.30, 0.013 * S],
      [0, 0.016 * S]
    ];
    const waterGeo = makeLatheProfile(waterPts, 24, null, 20);
    const waterMesh = markNamedPart(makeMesh('pail_water_surface', waterGeo, matWater));
    waterMesh.position.set(0, L.waterY, 0);
    animGroup.add(waterMesh);
    waterGeo.dispose();

    const basketRingGeo = new THREE.TorusGeometry(rWater - 0.006 * L.rScale, 0.0045 * L.rScale, 6, 24);
    const basketRing = makeMesh('pail_inner_basket_rim', basketRingGeo, matHoop);
    basketRing.rotation.x = Math.PI / 2;
    basketRing.position.set(0, L.waterY + 0.022 * S, 0);
    animGroup.add(basketRing);
    basketRingGeo.dispose();

    const fishBodyGeo = makeSmoothBlob(0.015 * L.rScale, {
      wSeg: 10, hSeg: 8, amp: 0.04, freq: 2.0, scaleX: 0.58, scaleY: 0.72, scaleZ: 2.15, seed: 11
    });
    const fishTailGeo = makeBeveledExtrude(
      [[0, 0], [0.018 * L.rScale, 0.012 * S], [0.014 * L.rScale, 0], [0.018 * L.rScale, -0.012 * S]],
      0.004 * L.rScale, 0.001 * L.rScale, { axis: 'x', bevelSegments: 1 }
    );
    const fishSpecs = [
      { id: 1, x: -0.042 * L.rScale, z: 0.028 * L.rScale, ry: 0.55 },
      { id: 2, x: 0.036 * L.rScale, z: -0.032 * L.rScale, ry: -2.15 },
      { id: 3, x: -0.008 * L.rScale, z: -0.052 * L.rScale, ry: 1.45 }
    ];
    for (const f of fishSpecs) {
      const fBody = makeMesh(`pail_minnow_body_${f.id}`, fishBodyGeo, matFish);
      fBody.position.set(f.x, L.waterY + 0.014 * S, f.z);
      fBody.rotation.set((rand() - 0.5) * 0.08, f.ry, (rand() - 0.5) * 0.06);
      animGroup.add(fBody);

      const fTail = makeMesh(`pail_minnow_tail_${f.id}`, fishTailGeo, matFish);
      fTail.position.set(
        f.x - Math.sin(f.ry) * 0.028 * L.rScale,
        L.waterY + 0.014 * S,
        f.z - Math.cos(f.ry) * 0.028 * L.rScale
      );
      fTail.rotation.y = f.ry + Math.PI / 2;
      animGroup.add(fTail);
    }
    fishBodyGeo.dispose();
    fishTailGeo.dispose();

    // Floating Red-and-White Cork Bobber
    const rBobber = 0.021 * L.rScale;
    const bobberTopGeo = new THREE.SphereGeometry(rBobber, 12, 8, 0, Math.PI * 2, 0, Math.PI * 0.52);
    const bobberBotGeo = new THREE.SphereGeometry(rBobber, 12, 8, 0, Math.PI * 2, Math.PI * 0.48, Math.PI * 0.52);
    const bobberPinGeo = new THREE.CylinderGeometry(0.003 * L.rScale, 0.003 * L.rScale, rBobber * 2.6, 6);
    const bobberX = 0.038 * L.rScale;
    const bobberZ = 0.036 * L.rScale;
    const bobberTiltX = 0.24;
    const bobberTiltZ = -0.18;

    const bobberTop = markNamedPart(makeMesh('pail_bobber_top', bobberTopGeo, matBobber));
    bobberTop.position.set(bobberX, L.waterY + 0.016 * S, bobberZ);
    bobberTop.rotation.set(bobberTiltX, 0, bobberTiltZ);
    animGroup.add(bobberTop);

    const bobberBot = makeMesh('pail_bobber_bot', bobberBotGeo, matCream);
    bobberBot.position.set(bobberX, L.waterY + 0.016 * S, bobberZ);
    bobberBot.rotation.set(bobberTiltX, 0, bobberTiltZ);
    animGroup.add(bobberBot);

    const bobberPin = makeMesh('pail_bobber_pin', bobberPinGeo, matBrass);
    bobberPin.position.set(bobberX, L.waterY + 0.018 * S, bobberZ);
    bobberPin.rotation.set(bobberTiltX, 0, bobberTiltZ);
    animGroup.add(bobberPin);

    bobberTopGeo.dispose();
    bobberBotGeo.dispose();
    bobberPinGeo.dispose();
  }

  // 7. Optional Structure: Hero Asymmetric Side Clip-On Aerator Kit + Silicone Air Hose
  if (hasAeratorKit) {
    const aerBodyGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.aerD, L.aerH, L.aerW, 0.010 * L.rScale, 2, 2.3));
    const aerBody = markNamedPart(makeMesh('pail_aerator_unit', aerBodyGeo, matAerator));
    aerBody.position.set(L.aerX, L.aerY, 0);
    animGroup.add(aerBody);
    aerBodyGeo.dispose();

    const aerFaceGeo = makeRecessedPanel(0.014 * L.rScale, L.aerH * 0.68, L.aerW * 0.74, 0.010 * L.rScale, 0.008 * L.rScale, 0.003 * L.rScale, { upAxis: '+x' });
    const aerFace = makeMesh('pail_aerator_panel', aerFaceGeo, matRubber);
    aerFace.position.set(L.aerX + L.aerD * 0.5 + 0.004 * L.rScale, L.aerY, 0);
    animGroup.add(aerFace);
    aerFaceGeo.dispose();

    const switchGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.016 * L.rScale, 0.022 * S, 0.016 * L.rScale, 0.003 * L.rScale, 1, 2.2));
    const powerSwitch = makeMesh('pail_aerator_switch', switchGeo, matBrass);
    powerSwitch.position.set(L.aerX + L.aerD * 0.5 + 0.008 * L.rScale, L.aerY - 0.016 * S, 0.012 * L.rScale);
    animGroup.add(powerSwitch);
    switchGeo.dispose();

    const ledGeo = new THREE.SphereGeometry(0.009 * L.rScale, 10, 8);
    const ledMesh = markNamedPart(makeMesh('pail_aerator_led', ledGeo, matLed, false));
    ledMesh.position.set(L.aerX + L.aerD * 0.5 + 0.007 * L.rScale, L.aerY + 0.024 * S, -0.010 * L.rScale);
    animGroup.add(ledMesh);
    ledGeo.dispose();

    // Belt-Clip Bracket Bridging Aerator to Pail Wall
    const clipPts = [
      [L.aerX - L.aerD * 0.35, L.aerY + L.aerH * 0.28, 0],
      [L.aerX - L.aerD * 0.52, L.pailH * 0.80, 0],
      [L.rTop + 0.004 * L.rScale, L.pailH * 0.84, 0],
      [L.rTop - 0.008 * L.rScale, L.pailH * 0.80, 0]
    ];
    const clipGeo = makeTaperedTube(clipPts, 0.006 * L.rScale, 14, 6, { profile: 'strap', aspect: 2.2, normalHint: [0, 0, 1] });
    const clipMesh = makeMesh('pail_aerator_clip', clipGeo, matHoop);
    animGroup.add(clipMesh);
    clipGeo.dispose();

    // Top Brass Hose Barb + Side Grommet + Silicone Air Hose (passes below lid rim for zero hinge clash)
    const barbGeo = new THREE.CylinderGeometry(0.006 * L.rScale, 0.008 * L.rScale, 0.020 * S, 8);
    const barbMesh = makeMesh('pail_aerator_barb', barbGeo, matBrass);
    barbMesh.position.set(L.aerX, L.aerY + L.aerH * 0.5 + 0.008 * S, 0.016 * L.rScale);
    animGroup.add(barbMesh);
    barbGeo.dispose();

    const grommetGeo = new THREE.TorusGeometry(0.009 * L.rScale, 0.004 * L.rScale, 6, 12);
    const grommet = makeMesh('pail_hose_grommet', grommetGeo, matRubber);
    grommet.rotation.y = Math.PI / 2;
    grommet.position.set(L.rTop - 0.002 * L.rScale, L.pailH - 0.032 * S, 0.022 * L.rScale);
    animGroup.add(grommet);
    grommetGeo.dispose();

    const hosePts = [
      [L.aerX, L.aerY + L.aerH * 0.5 + 0.014 * S, 0.016 * L.rScale],
      [L.aerX + 0.006 * L.rScale, L.pailH - 0.018 * S, 0.024 * L.rScale],
      [L.rTop + 0.016 * L.rScale, L.pailH - 0.024 * S, 0.024 * L.rScale],
      [L.rTop - L.wallThick - 0.012 * L.rScale, L.pailH - 0.034 * S, 0.020 * L.rScale],
      [L.rTop - L.wallThick - 0.024 * L.rScale, L.waterY - 0.018 * S, 0.016 * L.rScale]
    ];
    const hoseGeo = makeTaperedTube(hosePts, 0.0048 * L.rScale, 20, 8);
    const hoseMesh = markNamedPart(makeMesh('pail_air_hose', hoseGeo, matHose, false));
    animGroup.add(hoseMesh);
    hoseGeo.dispose();

    if (hasLiveBait) {
      const bubbleGeo = new THREE.SphereGeometry(0.0075 * L.rScale, 8, 6);
      const bubblePos = [
        [L.rTop - L.wallThick - 0.026 * L.rScale, L.waterY + 0.015 * S, 0.016 * L.rScale, 1.0],
        [L.rTop - L.wallThick - 0.036 * L.rScale, L.waterY + 0.018 * S, 0.008 * L.rScale, 0.72],
        [L.rTop - L.wallThick - 0.020 * L.rScale, L.waterY + 0.019 * S, 0.026 * L.rScale, 0.65]
      ];
      for (const [bi, [bx, by, bz, bs]] of bubblePos.entries()) {
        const bub = makeMesh(`pail_air_bubble_${bi + 1}`, bubbleGeo, matCream, false);
        bub.position.set(bx, by, bz);
        bub.scale.setScalar(bs);
        animGroup.add(bub);
      }
      bubbleGeo.dispose();
    }

    addAutoCollider(aerBody, {
      name: 'col_aerator_unit',
      type: 'box',
      parentNode: animGroup,
      layer: 'prop'
    });
  }

  // 8. Standard Sockets & Colliders
  addSocket('interior_socket', animGroup, [0, L.waterY + 0.025 * S, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', lidOffset, [0, L.lidCrownH, lidCenterZ], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', animGroup, [-(L.rTop + 0.012 * L.rScale), L.pailH * 0.76, 0], [0, -Math.PI / 2, 0], {
    accepts: ['prop_small', 'tool']
  });

  addAutoCollider(pailMesh, {
    name: 'col_pail_body',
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