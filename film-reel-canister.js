// Asset: film_reel_canister | Pack: retro_tech | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: hinge_mechanism | Pivot: bottom-center

export const meta = {
  id: 'film_reel_canister',
  name: 'Film Reel Canister',
  pack: 'retro_tech',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.42,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_container', 'loot_source', 'customizable_colorway'],
  sceneTags: ['retro_tech', 'cinema', 'film', 'reel', 'canister', 'archive', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Center hub inside the canister cavity for swapping film reels or small pickups',
    top_stack: 'Top center of the closed canister lid for stacking additional canisters or studio props',
    slot_1: 'Right side rim clip for an archival tag or status marker'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'brushed_tin',
      options: ['brushed_tin', 'cinema_crimson', 'archival_brass']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    canisterRadius: {
      type: 'number',
      group: 'proportion',
      default: 0.24,
      min: 0.18,
      max: 0.34,
      step: 0.02
    },
    hasFilmReel: {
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
      max: 1.4,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Brushed Tin 35mm Canister',
      values: { colorway: 'brushed_tin', accentColor: '', canisterRadius: 0.24, hasFilmReel: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Empty 16mm Tin',
      values: { colorway: 'archival_brass', accentColor: '', canisterRadius: 0.18, hasFilmReel: false, openAmount: 0.0, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Grand Crimson Feature Reel',
      values: { colorway: 'cinema_crimson', accentColor: '', canisterRadius: 0.34, hasFilmReel: true, openAmount: 0.6, nightMode: false, scale: 1.30 }
    },
    night_or_state: {
      label: 'Vault Inspect Open State',
      values: { colorway: 'brushed_tin', accentColor: '#00E5FF', canisterRadius: 0.26, hasFilmReel: true, openAmount: 0.5, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Wide Empty Studio Case',
      values: { colorway: 'cinema_crimson', accentColor: '#FF9E2C', canisterRadius: 0.30, hasFilmReel: false, openAmount: 0.3, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'vintage_film_projector',
    'director_clapperboard',
    'reel_to_reel_tape_deck',
    'cinema_spotlight_tripod'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, lodSeg, strictLayout,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeLatheProfile, makeBeveledExtrude,
    makeTaperedTube, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['brushed_tin', 'cinema_crimson', 'archival_brass'], 'brushed_tin');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const canisterRadius = clamp(options.canisterRadius, 0.18, 0.34, 0.24);
  const hasFilmReel = options.hasFilmReel !== undefined ? Boolean(options.hasFilmReel) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.7, 1.4, 1.0);

  setAppliedOptions({
    colorway, accentColor, canisterRadius, hasFilmReel, openAmount, nightMode, scale: scaleVal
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
    brushed_tin:    { shell: '#B6C1CC', trim: '#D4A24C', reel: '#8B97A6', felt: '#7A2832', rubber: '#333942', film: '#2A1D16', led: '#00E5FF', labelBg: '#F4EBD7', labelInk: '#262C36', labelAccent: '#C93B4B' },
    cinema_crimson: { shell: '#A8323E', trim: '#E0B256', reel: '#C5CED8', felt: '#2E3440', rubber: '#2B3038', film: '#241811', led: '#FF9E2C', labelBg: '#FFF6E5', labelInk: '#2B2220', labelAccent: '#A8323E' },
    archival_brass: { shell: '#B8924A', trim: '#464F5B', reel: '#C9B382', felt: '#2A4D3E', rubber: '#342B24', film: '#291B12', led: '#3FB950', labelBg: '#EFE5CE', labelInk: '#2F261C', labelAccent: '#2A4D3E' }
  };
  const pal = PALETTES[colorway] || PALETTES.brushed_tin;
  const ledHex = resolveHex(accentColor, pal.led);

  const S = scaleVal;
  const rCan = canisterRadius * S;
  const wallT = 0.013 * S;
  const rInner = rCan - wallT;
  const footH = 0.016 * S;
  const floorT = 0.014 * S;
  const baseH = 0.092 * S;
  const lidSkirtH = 0.026 * S;
  const lidDomeH = 0.018 * S;
  const lidH = lidSkirtH + lidDomeH;
  const rLid = rCan + 0.008 * S;
  const lidHingeY = footH + baseH;
  const lidHingeZ = -rCan;
  const rReel = rInner - 0.012 * S;
  const rHub = Math.max(0.036 * S, rReel * 0.24);
  const rSpool = rReel * 0.84;
  const reelH = baseH - floorT - 0.022 * S;
  const feltH = 0.006 * S;

  const L = strictLayout({
    S, rCan, wallT, rInner, footH, floorT, baseH,
    lidSkirtH, lidDomeH, lidH, rLid, lidHingeY, lidHingeZ,
    rReel, rHub, rSpool, reelH, feltH
  });

  const matShell = makeMat('mat_canister_shell', 'primary_surface', {
    color: pal.shell,
    roughness: 0.30,
    metalness: 0.54,
    hdrMetalness: 0.88,
    microTexture: true,
    microKind: 'metal',
    weathering: roleProfile.weatheringPreset
  });
  const matTrim = makeMat('mat_canister_trim', 'metal_hardware', {
    color: pal.trim,
    roughness: 0.24,
    metalness: 0.58,
    hdrMetalness: 0.92
  });
  const matReel = makeMat('mat_reel_metal', 'metal_hardware', {
    color: pal.reel,
    roughness: 0.26,
    metalness: 0.56,
    hdrMetalness: 0.90
  });
  const matFelt = makeMat('mat_felt_liner', 'cloth_accent', {
    color: pal.felt,
    roughness: 0.88,
    metalness: 0.02,
    microTexture: true,
    microKind: 'cloth'
  });
  const matRubber = makeMat('mat_rubber_trim', 'secondary_trim', {
    color: pal.rubber,
    roughness: 0.78,
    metalness: 0.03,
    microTexture: true,
    microKind: 'rubber'
  });
  const matFilm = makeMat('mat_film_celluloid', 'primary_surface', {
    color: pal.film,
    roughness: 0.16,
    metalness: 0.14,
    clearcoat: 0.35,
    clearcoatRoughness: 0.18
  });
  const matTape = makeMat('mat_splice_tape', 'secondary_trim', {
    color: '#E8D8B0',
    roughness: 0.46,
    metalness: 0.02
  });
  const matLed = makeMat('mat_vault_led', 'emissive_core', {
    color: ledHex,
    roughness: 0.12,
    metalness: 0.15,
    emissive: ledHex,
    emissiveIntensity: nightMode ? 1.35 : 0.22,
    dayEmissive: ledHex,
    dayEmissiveIntensity: 0.22,
    nightEmissive: ledHex,
    nightEmissiveIntensity: 1.35,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.brushed_tin;
    const gHex = rHex(applied.accentColor, p.led);
    if (matByName.mat_canister_shell) matByName.mat_canister_shell.color.set(p.shell);
    if (matByName.mat_canister_trim) matByName.mat_canister_trim.color.set(p.trim);
    if (matByName.mat_reel_metal) matByName.mat_reel_metal.color.set(p.reel);
    if (matByName.mat_felt_liner) matByName.mat_felt_liner.color.set(p.felt);
    if (matByName.mat_rubber_trim) matByName.mat_rubber_trim.color.set(p.rubber);
    if (matByName.mat_film_celluloid) matByName.mat_film_celluloid.color.set(p.film);
    if (matByName.mat_vault_led) {
      matByName.mat_vault_led.color.set(gHex);
      setDayEmissive(matByName.mat_vault_led, gHex, 0.22);
      setNightEmissive(matByName.mat_vault_led, gHex, 1.35);
    }
  });

  const cylSeg = lodSeg(32, 20);

  // Hollow canister base tub via watertight lathe profile
  const baseProfile = [
    [0, 0],
    [L.rCan - 0.012 * S, 0],
    [L.rCan - 0.002 * S, 0.006 * S],
    [L.rCan, 0.015 * S],
    [L.rCan, L.baseH * 0.42],
    [L.rCan + 0.007 * S, L.baseH * 0.50],
    [L.rCan, L.baseH * 0.58],
    [L.rCan, L.baseH - 0.012 * S],
    [L.rCan - 0.004 * S, L.baseH],
    [L.rInner + 0.003 * S, L.baseH],
    [L.rInner, L.baseH - 0.006 * S],
    [L.rInner, L.floorT + 0.004 * S],
    [L.rInner - 0.006 * S, L.floorT],
    [0, L.floorT]
  ];
  const baseGeo = makeLatheProfile(baseProfile, cylSeg, null, 34);
  const baseMesh = markNamedPart(makeMesh('canister_base_tub', baseGeo, matShell));
  baseMesh.position.set(0, L.footH, 0);
  baseMesh.userData._isConcave = true;
  animGroup.add(baseMesh);
  baseGeo.dispose();

  // Felt interior liner cushion
  const feltGeo = makeLatheProfile([
    [0, 0],
    [L.rInner - 0.005 * S, 0],
    [L.rInner - 0.003 * S, L.feltH],
    [0, L.feltH]
  ], lodSeg(24, 16), null, 35);
  const feltMesh = markNamedPart(makeMesh('canister_felt_liner', feltGeo, matFelt));
  feltMesh.position.set(0, L.footH + L.floorT + 0.001 * S, 0);
  animGroup.add(feltMesh);
  feltGeo.dispose();

  // Center spindle boss on inner floor
  const spindleGeo = makeLatheProfile([
    [0, 0],
    [L.rHub * 0.62, 0],
    [L.rHub * 0.58, 0.010 * S],
    [L.rHub * 0.36, 0.014 * S],
    [L.rHub * 0.34, L.reelH * 0.92],
    [L.rHub * 0.24, L.reelH * 0.98],
    [0, L.reelH * 0.98]
  ], lodSeg(18, 12), null, 35);
  const spindleMesh = markNamedPart(makeMesh('canister_center_spindle', spindleGeo, matTrim));
  spindleMesh.position.set(0, L.footH + L.floorT + L.feltH - 0.002 * S, 0);
  animGroup.add(spindleMesh);
  spindleGeo.dispose();

  // 4 rubberized bumper feet seated solidly on y = 0
  const rFoot = 0.024 * S;
  const footGeo = makeLatheProfile([
    [0, 0],
    [rFoot * 0.88, 0],
    [rFoot, 0.005 * S],
    [rFoot * 0.92, L.footH + 0.009 * S],
    [0, L.footH + 0.009 * S]
  ], lodSeg(14, 10), null, 35);
  const footRingR = L.rCan * 0.72;
  for (let i = 0; i < 4; i++) {
    const ang = (Math.PI * 0.25) + i * (Math.PI * 0.5);
    const foot = makeMesh(`canister_foot_${i + 1}`, footGeo, matRubber);
    foot.position.set(Math.cos(ang) * footRingR, 0, Math.sin(ang) * footRingR);
    animGroup.add(foot);
  }
  footGeo.dispose();

  // Rear riveted piano hinge base leaf & knuckles (-Z)
  const hingeLeafW = Math.min(0.11 * S, L.rCan * 0.52);
  const rearLeafGeo = bakeConvexEdgeHighlight(makeRoundedBox(hingeLeafW, 0.042 * S, 0.016 * S, 0.004 * S, 1, 2.8));
  const rearLeaf = markNamedPart(makeMesh('canister_hinge_base', rearLeafGeo, matTrim));
  rearLeaf.position.set(0, L.lidHingeY - 0.024 * S, -L.rCan - 0.003 * S);
  animGroup.add(rearLeaf);
  rearLeafGeo.dispose();

  const hingePinGeo = makeLatheProfile([
    [0, -hingeLeafW * 0.54],
    [0.011 * S, -hingeLeafW * 0.54],
    [0.011 * S, hingeLeafW * 0.54],
    [0, hingeLeafW * 0.54]
  ], lodSeg(12, 8), null, 35);
  const hingePin = markNamedPart(makeMesh('canister_hinge_barrel', hingePinGeo, matTrim));
  hingePin.rotation.z = Math.PI * 0.5;
  hingePin.position.set(0, L.lidHingeY, -L.rCan - 0.004 * S);
  animGroup.add(hingePin);
  hingePinGeo.dispose();

  // Dual side bumper guards & spring-clip latches (±X)
  const sideClipGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.018 * S, 0.056 * S, 0.042 * S, 0.005 * S, 1, 2.8));
  const sideGuardGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.012 * S, 0.032 * S, 0.068 * S, 0.004 * S, 1, 2.8));
  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const clip = markNamedPart(makeMesh(`canister_side_latch_${tag}`, sideClipGeo, matTrim));
    clip.position.set(sx * (L.rCan + 0.004 * S), L.footH + L.baseH * 0.64, 0);
    animGroup.add(clip);

    const guard = makeMesh(`canister_side_bumper_${tag}`, sideGuardGeo, matRubber);
    guard.position.set(sx * (L.rCan + 0.002 * S), L.footH + L.baseH * 0.28, 0);
    animGroup.add(guard);
  }
  sideClipGeo.dispose();
  sideGuardGeo.dispose();

  // Front latch escutcheon, vault status jewel & riveted carry handle (+Z)
  const escGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.036 * S, 0.028 * S], [0.036 * S, 0.028 * S], [0.028 * S, -0.028 * S], [-0.028 * S, -0.028 * S]],
    0.018 * S, 0.004 * S, { axis: 'z', cornerRadius: 0.006 * S, bevelSegments: 1 }
  ));
  const escMesh = markNamedPart(makeMesh('canister_front_escutcheon', escGeo, matTrim));
  escMesh.position.set(0, L.lidHingeY - 0.026 * S, L.rCan + 0.003 * S);
  animGroup.add(escMesh);
  escGeo.dispose();

  const ledGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.011 * S, 0)));
  const ledMesh = markNamedPart(makeMesh('canister_vault_led', ledGeo, matLed, false));
  ledMesh.position.set(0, L.lidHingeY - 0.026 * S, L.rCan + 0.014 * S);
  animGroup.add(ledMesh);
  ledGeo.dispose();

  const handleHalfW = Math.min(0.068 * S, L.rCan * 0.34);
  const handleY = L.footH + L.baseH * 0.30;
  const bracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.018 * S, 0.022 * S, 0.020 * S, 0.004 * S, 1, 2.8));
  for (const sx of [-1, 1]) {
    const bx = sx * handleHalfW;
    const bz = Math.sqrt(Math.max(0.001, L.rCan * L.rCan - bx * bx));
    const bracket = makeMesh(`canister_handle_bracket_${sx > 0 ? 'l' : 'r'}`, bracketGeo, matTrim);
    bracket.position.set(bx, handleY, bz + 0.002 * S);
    bracket.rotation.y = Math.atan2(bx, bz);
    animGroup.add(bracket);
  }
  bracketGeo.dispose();

  const bzAnchor = Math.sqrt(Math.max(0.001, L.rCan * L.rCan - handleHalfW * handleHalfW));
  const bailGeo = makeTaperedTube([
    [-handleHalfW, handleY, bzAnchor + 0.002 * S],
    [-handleHalfW * 1.04, handleY - 0.006 * S, L.rCan + 0.036 * S],
    [0, handleY - 0.010 * S, L.rCan + 0.044 * S],
    [handleHalfW * 1.04, handleY - 0.006 * S, L.rCan + 0.036 * S],
    [handleHalfW, handleY, bzAnchor + 0.002 * S]
  ], 0.0065 * S, lodSeg(18, 12), lodSeg(10, 8), { profile: 'round' });
  const bailMesh = markNamedPart(makeMesh('canister_carry_handle', bailGeo, matTrim));
  animGroup.add(bailMesh);
  bailGeo.dispose();

  const gripGeo = makeLatheProfile([
    [0, -handleHalfW * 0.56],
    [0.010 * S, -handleHalfW * 0.56],
    [0.0115 * S, -handleHalfW * 0.42],
    [0.0115 * S, handleHalfW * 0.42],
    [0.010 * S, handleHalfW * 0.56],
    [0, handleHalfW * 0.56]
  ], lodSeg(12, 8), null, 35);
  const gripMesh = makeMesh('canister_handle_grip', gripGeo, matRubber);
  gripMesh.rotation.z = Math.PI * 0.5;
  gripMesh.position.set(0, handleY - 0.009 * S, L.rCan + 0.042 * S);
  animGroup.add(gripMesh);
  gripGeo.dispose();

  // Chunky brass rivets around rim & hinge
  const rRivet = 0.0055 * S;
  const rivetGeo = new THREE.SphereGeometry(rRivet, 8, 6);
  for (const [rx, ry, rz] of [
    [-hingeLeafW * 0.34, L.lidHingeY - 0.028 * S, -L.rCan - 0.010 * S],
    [hingeLeafW * 0.34, L.lidHingeY - 0.028 * S, -L.rCan - 0.010 * S],
    [-0.024 * S, L.lidHingeY - 0.026 * S, L.rCan + 0.011 * S],
    [0.024 * S, L.lidHingeY - 0.026 * S, L.rCan + 0.011 * S]
  ]) {
    const rv = makeMesh('canister_rivet', rivetGeo, matTrim);
    rv.position.set(rx, ry, rz);
    animGroup.add(rv);
  }
  rivetGeo.dispose();

  // Optional 35mm perforated cinema film reel seated inside the hollow tub
  if (hasFilmReel) {
    const reelBaseY = L.footH + L.floorT + L.feltH + 0.003 * S;
    const flangeT = 0.0055 * S;
    const outerPts = [];
    const outerSeg = lodSeg(28, 20);
    for (let i = 0; i < outerSeg; i++) {
      const a = (i / outerSeg) * Math.PI * 2;
      outerPts.push([Math.cos(a) * L.rReel, Math.sin(a) * L.rReel]);
    }
    const spokeHoles = [];
    const rSpokeCenter = (L.rReel + L.rHub) * 0.52;
    const rSpokeHole = Math.min((L.rReel - L.rHub) * 0.27, rSpokeCenter * 0.36);
    for (let h = 0; h < 4; h++) {
      const ha = (h * Math.PI * 0.5) + Math.PI * 0.25;
      const cx = Math.cos(ha) * rSpokeCenter;
      const cy = Math.sin(ha) * rSpokeCenter;
      const holeLoop = [];
      for (let k = 0; k < 10; k++) {
        const ka = (k / 10) * Math.PI * 2;
        holeLoop.push([cx + Math.cos(ka) * rSpokeHole, cy + Math.sin(ka) * rSpokeHole]);
      }
      spokeHoles.push(holeLoop);
    }

    const flangeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(outerPts, flangeT, 0.0014 * S, {
      axis: 'y',
      bevelSegments: 1,
      holes: spokeHoles
    }));
    const lowerFlange = markNamedPart(makeMesh('film_reel_flange_lower', flangeGeo, matReel));
    lowerFlange.position.set(0, reelBaseY + flangeT * 0.5, 0);
    animGroup.add(lowerFlange);

    const upperFlange = markNamedPart(makeMesh('film_reel_flange_upper', flangeGeo, matReel));
    upperFlange.position.set(0, reelBaseY + L.reelH - flangeT * 0.5, 0);
    animGroup.add(upperFlange);
    flangeGeo.dispose();

    // Wound 35mm celluloid film coil between flanges
    const coilH = Math.max(0.018 * S, L.reelH - flangeT * 2.2);
    const coilGeo = makeLatheProfile([
      [0, 0],
      [L.rSpool, 0],
      [L.rSpool, coilH * 0.32],
      [L.rSpool - 0.002 * S, coilH * 0.50],
      [L.rSpool, coilH * 0.68],
      [L.rSpool, coilH],
      [0, coilH]
    ], lodSeg(26, 18), null, 35);
    const coilMesh = markNamedPart(makeMesh('film_celluloid_coil', coilGeo, matFilm));
    coilMesh.position.set(0, reelBaseY + flangeT, 0);
    animGroup.add(coilMesh);
    coilGeo.dispose();

    // Central slotted reel hub cap
    const hubCapGeo = makeLatheProfile([
      [0, 0],
      [L.rHub, 0],
      [L.rHub, L.reelH + 0.004 * S],
      [L.rHub * 0.72, L.reelH + 0.007 * S],
      [0, L.reelH + 0.007 * S]
    ], lodSeg(18, 12), null, 35);
    const hubCap = markNamedPart(makeMesh('film_reel_hub', hubCapGeo, matTrim));
    hubCap.position.set(0, reelBaseY, 0);
    animGroup.add(hubCap);
    hubCapGeo.dispose();

    // Film leader tail curving neatly along the inner rim with archival splice tape
    const tailY = reelBaseY + L.reelH * 0.52;
    const tailPts = [
      [L.rSpool * 0.96, tailY, 0.01 * S],
      [L.rSpool * 0.92, tailY, L.rSpool * 0.44],
      [L.rReel * 0.66, tailY, L.rReel * 0.72],
      [L.rReel * 0.24, tailY, L.rReel * 0.92]
    ];
    const tailGeo = makeTaperedTube(tailPts, 0.003 * S, lodSeg(14, 10), 6, {
      profile: 'ribbon',
      aspect: Math.max(2.6, (coilH * 0.78) / (0.006 * S)),
      normalHint: [0, 1, 0]
    });
    const tailMesh = markNamedPart(makeMesh('film_leader_tail', tailGeo, matFilm));
    animGroup.add(tailMesh);
    tailGeo.dispose();

    const tapeGeo = makeRoundedBox(0.022 * S, coilH * 0.65, 0.005 * S, 0.001 * S, 1, 2.5);
    const tapeMesh = makeMesh('film_splice_tape', tapeGeo, matTape);
    tapeMesh.position.set(L.rReel * 0.30, tailY, L.rReel * 0.89);
    tapeMesh.rotation.y = -0.32;
    animGroup.add(tapeMesh);
    tapeGeo.dispose();
  }

  // Zeroed rear lid_pivot -> lid_open_offset
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.lidHingeY, L.lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-105, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.48, 0, 0] });

  // Hollow retro ribbed lid cap (centered at z = +L.rCan in lidOffset space)
  const rFlatCap = L.rLid * 0.66;
  const lidProfile = [
    [0, L.lidH - 0.010 * S],
    [L.rCan + 0.001 * S, L.lidH - 0.010 * S],
    [L.rCan + 0.001 * S, -0.004 * S],
    [L.rLid, -0.004 * S],
    [L.rLid, L.lidSkirtH * 0.82],
    [L.rLid - 0.006 * S, L.lidSkirtH],
    [L.rLid * 0.86, L.lidSkirtH + L.lidDomeH * 0.55],
    [L.rLid * 0.78, L.lidH + 0.005 * S],
    [L.rLid * 0.72, L.lidH + 0.005 * S],
    [rFlatCap, L.lidH],
    [0, L.lidH]
  ];
  const lidGeo = makeLatheProfile(lidProfile, cylSeg, null, 34);
  const lidMesh = markNamedPart(makeMesh('canister_lid_shell', lidGeo, matShell));
  lidMesh.position.set(0, 0, L.rCan);
  lidMesh.userData._isConcave = true;
  lidOffset.add(lidMesh);
  lidGeo.dispose();

  // Concentric brass stiffening ring accent on lid crown
  const crownRingGeo = makeLatheProfile([
    [L.rLid * 0.725, L.lidH + 0.003 * S],
    [L.rLid * 0.775, L.lidH + 0.003 * S],
    [L.rLid * 0.775, L.lidH + 0.009 * S],
    [L.rLid * 0.725, L.lidH + 0.009 * S],
    [L.rLid * 0.725, L.lidH + 0.003 * S]
  ], cylSeg, null, 35);
  const crownRing = markNamedPart(makeMesh('canister_lid_ring', crownRingGeo, matTrim));
  crownRing.position.set(0, 0, L.rCan);
  lidOffset.add(crownRing);
  crownRingGeo.dispose();

  // Upper hinge leaf connecting lid to rear hinge barrel
  const upperLeafGeo = bakeConvexEdgeHighlight(makeRoundedBox(hingeLeafW * 0.92, 0.022 * S, 0.024 * S, 0.004 * S, 1, 2.8));
  const upperLeaf = markNamedPart(makeMesh('canister_lid_hinge_leaf', upperLeafGeo, matTrim));
  upperLeaf.position.set(0, 0.012 * S, 0.006 * S);
  lidOffset.add(upperLeaf);
  upperLeafGeo.dispose();

  // Front lid clasp tab overlapping the front escutcheon when closed
  const haspGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, 0.042 * S, 0.016 * S, 0.004 * S, 1, 2.8));
  const haspMesh = markNamedPart(makeMesh('canister_lid_clasp', haspGeo, matTrim));
  haspMesh.position.set(0, 0.002 * S, L.rCan * 2 + 0.007 * S);
  lidOffset.add(haspMesh);
  haspGeo.dispose();

  // Circular 512px archival film label decal on flat top lid cap
  const matLabelDecal = makeCanvasDecal('mat_canister_label_decal', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    const rad = w * 0.48;
    ctx2d.fillStyle = pal.labelBg;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rad, 0, Math.PI * 2);
    ctx2d.fill();

    ctx2d.strokeStyle = pal.labelAccent;
    ctx2d.lineWidth = 10;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rad - 14, 0, Math.PI * 2);
    ctx2d.stroke();

    ctx2d.strokeStyle = pal.labelInk;
    ctx2d.lineWidth = 3;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rad - 32, 0, Math.PI * 2);
    ctx2d.stroke();

    // Sprocket holes ring motif
    ctx2d.fillStyle = pal.labelInk;
    for (let i = 0; i < 16; i++) {
      const a = (i / 16) * Math.PI * 2;
      ctx2d.save();
      ctx2d.translate(cx + Math.cos(a) * (rad - 48), cy + Math.sin(a) * (rad - 48));
      ctx2d.rotate(a);
      ctx2d.fillRect(-5, -8, 10, 16);
      ctx2d.restore();
    }

    // Horizontal archival ledger rules
    ctx2d.fillStyle = pal.labelAccent;
    ctx2d.fillRect(cx - 120, cy - 58, 240, 34);
    ctx2d.fillStyle = '#FFFFFF';
    ctx2d.font = 'bold 24px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('35MM ARCHIVE', cx, cy - 41, 220);

    ctx2d.fillStyle = pal.labelInk;
    ctx2d.font = 'bold 42px sans-serif';
    ctx2d.fillText('REEL #04', cx, cy + 12, 240);

    ctx2d.strokeStyle = pal.labelInk;
    ctx2d.lineWidth = 2;
    ctx2d.beginPath();
    ctx2d.moveTo(cx - 110, cy + 48);
    ctx2d.lineTo(cx + 110, cy + 48);
    ctx2d.stroke();

    ctx2d.font = 'bold 18px monospace';
    ctx2d.fillText('24 FPS · SAFETY FILM', cx, cy + 74, 220);
  }, { width: 512, height: 512, clipCircle: true, roughness: 0.56, metalness: 0.04 });

  const decalDiam = rFlatCap * 2 * 0.88;
  mountSurfaceDecal('canister_top_label', lidMesh, matLabelDecal, [decalDiam, decalDiam], {
    face: '+y',
    shape: 'circle',
    surfaceOffset: 0.0045 * S,
    parent: lidOffset
  });

  // Sockets & physics collider
  addSocket('interior_socket', animGroup, [0, L.footH + L.floorT + L.feltH + 0.015 * S, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', lidOffset, [0, L.lidH + 0.006 * S, L.rCan], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', animGroup, [L.rCan + 0.014 * S, L.footH + L.baseH * 0.64, 0], [0, Math.PI * 0.5, 0], {
    accepts: ['prop_small', 'vfx_status']
  });
  addAutoCollider(animGroup, {
    name: 'col_canister_body',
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