// Asset: lobster_trap_cage | Pack: fishing_cozy | OpenPoly3D V1.0 Recipe
// Blueprint: Vinyl-chibi slatted wooden lobster trap with hinged top hatch, woven funnel net, ballast stones, corner beacon & optional buoy/lobster catch.
export const meta = {
  id: 'lobster_trap_cage',
  name: 'Lobster Trap Cage',
  pack: 'fishing_cozy',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.72,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_container', 'fishing_catch', 'customizable_colorway'],
  sceneTags: ['fishing', 'maritime', 'harbor', 'lobster', 'trap', 'cage', 'cozy', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside trap parlor deck for catch, bait, or glowing sea loot',
    top_stack: 'Top center of hinged wooden hatch for stacking buckets, ropes, or small props',
    slot_1: 'Side deck spot beside the trap for buoys, tackle, or coiled lines'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'weathered_cedar',
      options: ['weathered_cedar', 'coastal_teal', 'harbor_red']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    trapLength: {
      type: 'number',
      group: 'proportion',
      default: 1.05,
      min: 0.85,
      max: 1.30,
      step: 0.05
    },
    hasBuoyAndCatch: {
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
      label: 'Weathered Cedar Trap',
      values: { colorway: 'weathered_cedar', accentColor: '', trapLength: 1.05, hasBuoyAndCatch: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Empty Pot',
      values: { colorway: 'coastal_teal', accentColor: '', trapLength: 0.85, hasBuoyAndCatch: false, openAmount: 0.0, nightMode: false, scale: 0.8 }
    },
    grand_max: {
      label: 'Grand Harbor Catch',
      values: { colorway: 'harbor_red', accentColor: '', trapLength: 1.30, hasBuoyAndCatch: true, openAmount: 0.6, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Night Dock Beacon Trap',
      values: { colorway: 'coastal_teal', accentColor: '#FF9E2C', trapLength: 1.10, hasBuoyAndCatch: true, openAmount: 0.5, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Wide Open Empty Cage',
      values: { colorway: 'harbor_red', accentColor: '#00E5FF', trapLength: 1.15, hasBuoyAndCatch: false, openAmount: 0.4, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'wooden_fishing_pier_bollard',
    'coiled_harbor_rope_bucket',
    'brass_dock_storm_lantern',
    'wooden_fish_crate_stack'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeGroup, makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeLatheProfile, makeTaperedTube, makeSmoothBlob,
    makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['weathered_cedar', 'coastal_teal', 'harbor_red'], 'weathered_cedar');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const trapLength = clamp(options.trapLength, 0.85, 1.30, 1.05);
  const hasBuoyAndCatch = options.hasBuoyAndCatch !== undefined ? Boolean(options.hasBuoyAndCatch) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, trapLength, hasBuoyAndCatch, openAmount, nightMode, scale: scaleVal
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
    weathered_cedar: {
      wood: '#9A6F47',
      woodDark: '#6A492C',
      buoyBase: '#F2E7D3',
      buoyStripe: '#D94336',
      iron: '#3A414A',
      brass: '#D4A24C',
      rope: '#C9B182',
      net: '#B69F74',
      stone: '#737B84',
      lobster: '#D6422C',
      beacon: '#FF9E2C'
    },
    coastal_teal: {
      wood: '#5E8A8C',
      woodDark: '#3E5E63',
      buoyBase: '#F5EFE2',
      buoyStripe: '#E69A2E',
      iron: '#343D48',
      brass: '#CFA24E',
      rope: '#CDB88E',
      net: '#AE9D7C',
      stone: '#6D7882',
      lobster: '#E04B32',
      beacon: '#00E5FF'
    },
    harbor_red: {
      wood: '#9E463B',
      woodDark: '#682D26',
      buoyBase: '#F6F0E4',
      buoyStripe: '#2E6DA8',
      iron: '#373C44',
      brass: '#E0AE4E',
      rope: '#CBB284',
      net: '#B29B70',
      stone: '#777D86',
      lobster: '#C93824',
      beacon: '#FF9E2C'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.weathered_cedar;
  const beaconHex = resolveHex(accentColor, pal.beacon);
  const stripeHex = resolveHex(accentColor, pal.buoyStripe);

  const S = scaleVal;
  const trapW = trapLength * S;
  const trapD = 0.56 * S;
  const runnerH = 0.042 * S;
  const plankH = 0.022 * S;
  const deckTopY = runnerH + plankH;
  const sideWallH = 0.20 * S;
  const archR = trapD * 0.5 - 0.024 * S;
  const archCenterY = deckTopY + sideWallH;
  const topCrownY = archCenterY + archR;
  const bowThick = 0.026 * S;
  const slatThick = 0.016 * S;
  const slatW = 0.044 * S;
  const lidW = trapW * 0.56;
  const lidAngStart = -0.34;
  const lidAngEnd = 0.72;
  const hingeY = archCenterY + Math.cos(lidAngStart) * (archR + bowThick * 0.55);
  const hingeZ = Math.sin(lidAngStart) * (archR + bowThick * 0.55);
  const lidCenterZ = Math.sin((lidAngStart + lidAngEnd) * 0.5) * (archR + slatThick);
  const lidTopLocalY = topCrownY + slatThick * 1.4 - hingeY;
  const lidCenterLocalZ = lidCenterZ - hingeZ;
  const rBuoy = 0.072 * S;
  const rRivet = 0.009 * S;
  const rRope = 0.011 * S;
  const smooth = roleProfile.smoothness || 2.35;

  const L = strictLayout({
    S, trapW, trapD, runnerH, plankH, deckTopY, sideWallH, archR, archCenterY, topCrownY,
    bowThick, slatThick, slatW, lidW, lidAngStart, lidAngEnd, hingeY, hingeZ,
    lidTopLocalY, lidCenterLocalZ, rBuoy, rRivet, rRope, smooth
  });

  const matWood = makeMat('mat_trap_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.74, metalness: 0.02, weathering: 'subtle'
  });
  const matWoodDark = makeMat('mat_trap_wood_dark', 'wood_natural', {
    color: pal.woodDark, roughness: 0.78, metalness: 0.02, weathering: 'subtle'
  });
  const matIron = makeMat('mat_trap_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.32, metalness: 0.54, hdrMetalness: 0.86
  });
  const matBrass = makeMat('mat_trap_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.25, metalness: 0.58, hdrMetalness: 0.92
  });
  const matRope = makeMat('mat_trap_rope', 'cloth_accent', {
    color: pal.rope, roughness: 0.84, metalness: 0.0, microTexture: true, microKind: 'woven_basket'
  });
  const matNet = makeMat('mat_trap_net', 'cloth_accent', {
    color: pal.net, roughness: 0.86, metalness: 0.0, microTexture: true, microKind: 'cloth_fold'
  });
  const matStone = makeMat('mat_trap_stone', 'stone_mineral', {
    color: pal.stone, roughness: 0.90, metalness: 0.02
  });
  const matBuoyBase = makeMat('mat_buoy_base', 'primary_surface', {
    color: pal.buoyBase, roughness: 0.44, metalness: 0.03
  });
  const matBuoyStripe = makeMat('mat_buoy_stripe', 'secondary_trim', {
    color: stripeHex, roughness: 0.42, metalness: 0.04
  });
  const matLobster = makeMat('mat_lobster_shell', 'organic_skin', {
    color: pal.lobster, roughness: 0.38, metalness: 0.05
  });
  const matEye = makeMat('mat_lobster_eye', 'glass_clear', {
    color: '#181C22', roughness: 0.10, metalness: 0.12
  });
  const matBeacon = makeMat('mat_trap_beacon', 'emissive_core', {
    color: beaconHex, roughness: 0.14, metalness: 0.10,
    emissive: beaconHex, emissiveIntensity: nightMode ? 1.45 : 0.16,
    dayEmissive: beaconHex, dayEmissiveIntensity: 0.16,
    nightEmissive: beaconHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.weathered_cedar;
    const bHex = rHex(applied.accentColor, p.beacon);
    const sHex = rHex(applied.accentColor, p.buoyStripe);
    if (matByName.mat_trap_wood) matByName.mat_trap_wood.color.set(p.wood);
    if (matByName.mat_trap_wood_dark) matByName.mat_trap_wood_dark.color.set(p.woodDark);
    if (matByName.mat_trap_iron) matByName.mat_trap_iron.color.set(p.iron);
    if (matByName.mat_trap_brass) matByName.mat_trap_brass.color.set(p.brass);
    if (matByName.mat_trap_rope) matByName.mat_trap_rope.color.set(p.rope);
    if (matByName.mat_trap_net) matByName.mat_trap_net.color.set(p.net);
    if (matByName.mat_trap_stone) matByName.mat_trap_stone.color.set(p.stone);
    if (matByName.mat_buoy_base) matByName.mat_buoy_base.color.set(p.buoyBase);
    if (matByName.mat_buoy_stripe) matByName.mat_buoy_stripe.color.set(sHex);
    if (matByName.mat_lobster_shell) matByName.mat_lobster_shell.color.set(p.lobster);
    if (matByName.mat_trap_beacon) {
      matByName.mat_trap_beacon.color.set(bHex);
      setDayEmissive(matByName.mat_trap_beacon, bHex, 0.16);
      setNightEmissive(matByName.mat_trap_beacon, bHex, 1.45);
    }
  });

  // 1. Bottom runners & planked wooden deck
  const runnerGeo = makeRoundedBox(L.trapW + 0.036 * S, L.runnerH, 0.056 * S, 0.010 * S, 2, L.smooth);
  for (const [ri, sz] of [[-1], [1]].entries()) {
    const runner = markNamedPart(makeMesh(`trap_runner_${ri === 0 ? 'b' : 'f'}`, runnerGeo, matWoodDark));
    runner.position.set(0, L.runnerH * 0.5, sz[0] * (L.trapD * 0.5 - 0.044 * S));
    animGroup.add(runner);
  }
  runnerGeo.dispose();

  const plankCount = 5;
  const plankGeo = makeRoundedBox(L.trapW - 0.012 * S, L.plankH, 0.082 * S, 0.006 * S, 2, L.smooth);
  for (let i = 0; i < plankCount; i++) {
    const t = i / (plankCount - 1) - 0.5;
    const plank = makeMesh(`trap_deck_plank_${i + 1}`, plankGeo, i % 2 === 0 ? matWood : matWoodDark);
    plank.position.set(0, L.runnerH + L.plankH * 0.5, t * (L.trapD - 0.11 * S));
    plank.rotation.z = (rand() - 0.5) * 0.012;
    animGroup.add(plank);
  }
  plankGeo.dispose();

  // Twin ballast stones strapped to floor
  const stoneGeo = bakeConvexEdgeHighlight(makeFaceted(makeRoundedBox(0.16 * S, 0.048 * S, 0.10 * S, 0.012 * S, 1, 2.4)));
  const strapGeo = makeRoundedBox(0.026 * S, 0.056 * S, 0.112 * S, 0.005 * S, 1, 2.6);
  for (const [bi, bx] of [-L.trapW * 0.27, L.trapW * 0.27].entries()) {
    const brick = makeMesh(`trap_ballast_stone_${bi + 1}`, stoneGeo, matStone);
    brick.position.set(bx, L.deckTopY + 0.022 * S, -0.05 * S);
    brick.rotation.y = (bi === 0 ? 0.04 : -0.05);
    animGroup.add(brick);

    const strap = makeMesh(`trap_ballast_strap_${bi + 1}`, strapGeo, matIron);
    strap.position.set(bx, L.deckTopY + 0.024 * S, -0.05 * S);
    animGroup.add(strap);
  }
  stoneGeo.dispose();
  strapGeo.dispose();

  // 2. Three arched structural wooden bows (left, center, right)
  const bowPts = [];
  const zHalf = L.archR;
  bowPts.push([0, L.deckTopY - 0.014 * S, -zHalf]);
  bowPts.push([0, L.archCenterY - 0.04 * S, -zHalf]);
  const archSteps = 10;
  for (let i = 0; i <= archSteps; i++) {
    const ang = -Math.PI * 0.5 + (i / archSteps) * Math.PI;
    bowPts.push([0, L.archCenterY + Math.cos(ang) * L.archR, Math.sin(ang) * L.archR]);
  }
  bowPts.push([0, L.archCenterY - 0.04 * S, zHalf]);
  bowPts.push([0, L.deckTopY - 0.014 * S, zHalf]);

  const bowGeo = makeTaperedTube(bowPts, L.bowThick * 0.62, 22, 8, {
    profile: 'rect', aspect: 0.78, normalHint: [1, 0, 0]
  });
  const bowXs = [-L.trapW * 0.5 + 0.024 * S, 0, L.trapW * 0.5 - 0.024 * S];
  const bowNames = ['trap_bow_l', 'trap_bow_mid', 'trap_bow_r'];
  for (let i = 0; i < bowXs.length; i++) {
    const bow = markNamedPart(makeMesh(bowNames[i], bowGeo, matWoodDark));
    bow.position.set(bowXs[i], 0, 0);
    animGroup.add(bow);
  }
  bowGeo.dispose();

  // Corner iron gusset brackets + 1.5x domed rivets + bridle rings
  const bracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.058 * S, 0.072 * S, 0.058 * S, 0.008 * S, 1, 2.8));
  const rivetGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);
  const ringGeo = new THREE.TorusGeometry(0.028 * S, 0.007 * S, 8, 12);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const tag = `${sx < 0 ? 'l' : 'r'}_${sz < 0 ? 'b' : 'f'}`;
      const brk = makeMesh(`trap_corner_bracket_${tag}`, bracketGeo, matIron);
      brk.position.set(sx * (L.trapW * 0.5 - 0.014 * S), L.deckTopY + 0.022 * S, sz * (L.trapD * 0.5 - 0.022 * S));
      animGroup.add(brk);

      const riv = makeMesh(`trap_corner_rivet_${tag}`, rivetGeo, matBrass);
      riv.position.set(sx * (L.trapW * 0.5 + 0.006 * S), L.deckTopY + 0.036 * S, sz * (L.trapD * 0.5 - 0.008 * S));
      animGroup.add(riv);
    }
  }
  // Front-left bridle ring for buoy haul line
  const bridleRing = markNamedPart(makeMesh('trap_bridle_ring', ringGeo, matBrass));
  bridleRing.position.set(-L.trapW * 0.5 - 0.014 * S, L.deckTopY + 0.048 * S, L.trapD * 0.5 - 0.048 * S);
  bridleRing.rotation.y = Math.PI * 0.35;
  animGroup.add(bridleRing);
  bracketGeo.dispose();
  rivetGeo.dispose();
  ringGeo.dispose();

  // 3. Longitudinal wooden slats (front, back, and upper fixed shoulder slats)
  const fullSlatGeo = makeRoundedBox(L.trapW + 0.012 * S, L.slatW, L.slatThick, 0.004 * S, 1, L.smooth);
  const sideSlatYs = [L.deckTopY + 0.068 * S, L.deckTopY + 0.142 * S];
  let frontUpperSlat = null;
  for (const [si, sz] of [-1, 1].entries()) {
    for (let yi = 0; yi < sideSlatYs.length; yi++) {
      const slat = makeMesh(`trap_side_slat_${si === 0 ? 'b' : 'f'}_${yi + 1}`, fullSlatGeo, yi === 0 ? matWood : matWoodDark);
      slat.position.set(0, sideSlatYs[yi], sz * (L.archR + L.bowThick * 0.45 + L.slatThick * 0.5));
      slat.rotation.z = (rand() - 0.5) * 0.014;
      animGroup.add(slat);
      if (sz > 0 && yi === 1) frontUpperSlat = slat;
    }
  }

  // Arched slats outside the hinged lid opening (back arch + front lower arch + left/right top shoulders)
  const fixedArchAngles = [-1.22, -0.80, 1.15];
  for (let i = 0; i < fixedArchAngles.length; i++) {
    const ang = fixedArchAngles[i];
    const rOut = L.archR + L.bowThick * 0.45 + L.slatThick * 0.5;
    const slat = makeMesh(`trap_arch_slat_${i + 1}`, fullSlatGeo, i % 2 === 0 ? matWood : matWoodDark);
    slat.position.set(0, L.archCenterY + Math.cos(ang) * rOut, Math.sin(ang) * rOut);
    slat.rotation.x = ang;
    animGroup.add(slat);
  }
  fullSlatGeo.dispose();

  // Shoulder slats flanking the central hinged hatch on top
  const shoulderW = (L.trapW - L.lidW) * 0.5 - 0.014 * S;
  const shoulderGeo = makeRoundedBox(shoulderW, L.slatThick, L.slatW, 0.004 * S, 1, L.smooth);
  const topAngles = [-0.22, 0.22, 0.62];
  for (const sx of [-1, 1]) {
    const cx = sx * (L.lidW * 0.5 + shoulderW * 0.5 + 0.008 * S);
    for (let i = 0; i < topAngles.length; i++) {
      const ang = topAngles[i];
      const rOut = L.archR + L.bowThick * 0.45 + L.slatThick * 0.5;
      const shSlat = makeMesh(`trap_shoulder_slat_${sx < 0 ? 'l' : 'r'}_${i + 1}`, shoulderGeo, i === 1 ? matWoodDark : matWood);
      shSlat.position.set(cx, L.archCenterY + Math.cos(ang) * rOut, Math.sin(ang) * rOut);
      shSlat.rotation.x = ang;
      animGroup.add(shSlat);
    }
  }
  shoulderGeo.dispose();

  // End vertical slats on -X (parlor closed end)
  const endZOffsets = [-0.17 * S, -0.085 * S, 0, 0.085 * S, 0.17 * S];
  for (let i = 0; i < endZOffsets.length; i++) {
    const zOff = endZOffsets[i];
    const maxY = L.archCenterY + Math.sqrt(Math.max(0.01, L.archR * L.archR - zOff * zOff)) - 0.012 * S;
    const hSlat = Math.max(0.10 * S, maxY - L.deckTopY);
    const eGeo = makeRoundedBox(L.slatThick, hSlat, 0.036 * S, 0.004 * S, 1, L.smooth);
    const eSlat = makeMesh(`trap_end_slat_l_${i + 1}`, eGeo, i % 2 === 0 ? matWood : matWoodDark);
    eSlat.position.set(-L.trapW * 0.5 + 0.006 * S, L.deckTopY + hSlat * 0.5, zOff);
    animGroup.add(eSlat);
    eGeo.dispose();
  }

  // Woven entry funnel on +X (kitchen entrance) + internal parlor divider ring
  const entryCenterY = L.deckTopY + 0.16 * S;
  const entryRingGeo = new THREE.TorusGeometry(0.135 * S, 0.014 * S, 8, 18);
  const entryRing = markNamedPart(makeMesh('trap_entry_ring', entryRingGeo, matRope));
  entryRing.rotation.y = Math.PI * 0.5;
  entryRing.position.set(L.trapW * 0.5 - 0.012 * S, entryCenterY, 0);
  animGroup.add(entryRing);
  entryRingGeo.dispose();

  // Conical net funnel extending inward along -X (rotation.z = +Math.PI/2 maps +Y -> -X)
  const funnelGeo = makeLatheProfile([
    [0.135 * S, 0],
    [0.112 * S, 0.06 * S],
    [0.082 * S, 0.15 * S],
    [0.056 * S, 0.23 * S],
    [0.048 * S, 0.24 * S],
    [0.048 * S, 0.22 * S],
    [0.072 * S, 0.15 * S],
    [0.122 * S, 0]
  ], 16);
  const funnelMesh = markNamedPart(makeMesh('trap_entry_funnel', funnelGeo, matNet));
  funnelMesh.rotation.z = Math.PI * 0.5;
  funnelMesh.position.set(L.trapW * 0.5 - 0.012 * S, entryCenterY, 0);
  animGroup.add(funnelMesh);
  funnelGeo.dispose();

  // Four radial lashing cords anchoring the entry ring to the right bow
  for (const [ci, dz, dy] of [[1, 0.13, 0.0], [2, -0.13, 0.0], [3, 0.0, 0.13], [4, 0.0, -0.11]]) {
    const pA = [L.trapW * 0.5 - 0.012 * S, entryCenterY + dy * S, dz * S];
    const pB = [L.trapW * 0.5 - 0.022 * S, entryCenterY + dy * 1.65 * S, dz * 1.85 * S];
    makeStrutBetween(`trap_entry_cord_${ci}`, pA, pB, 0.0055 * S, matRope, { embed: 0.012 * S, parent: animGroup });
  }

  // Hanging woven bait bag inside the center arch
  const baitBagGeo = makeSmoothBlob(0.058 * S, {
    wSeg: 10, hSeg: 8, amp: 0.10, freq: 3.2, scaleX: 0.85, scaleY: 1.25, scaleZ: 0.85, seed: 19
  });
  const baitBag = markNamedPart(makeMesh('trap_bait_bag', baitBagGeo, matNet));
  baitBag.position.set(0.06 * S, L.topCrownY - 0.15 * S, -0.02 * S);
  animGroup.add(baitBag);
  baitBagGeo.dispose();
  makeStrutBetween(
    'trap_bait_cord',
    [0.06 * S, L.topCrownY - 0.01 * S, -0.02 * S],
    [0.06 * S, L.topCrownY - 0.10 * S, -0.02 * S],
    0.006 * S,
    matRope,
    { embed: 0.012 * S, parent: animGroup }
  );

  // Front painted wooden license plaque + crisp canvas decal
  const plaqueGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 0.088 * S, 0.018 * S, 0.005 * S, 1, 2.6));
  const plaqueMesh = markNamedPart(makeMesh('trap_license_plaque', plaqueGeo, matWoodDark));
  plaqueMesh.position.set(-L.trapW * 0.24, L.deckTopY + 0.11 * S, L.archR + L.bowThick * 0.45 + L.slatThick + 0.008 * S);
  animGroup.add(plaqueMesh);
  plaqueGeo.dispose();

  const matPlaqueDecal = makeCanvasDecal('mat_trap_license_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#F2E7D3';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#3A414A';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = '#2B3A4A';
    ctx2d.font = 'bold 42px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('POT #42', w * 0.5, h * 0.42, w - 48);
    ctx2d.fillStyle = '#C93B4B';
    ctx2d.font = 'bold 24px sans-serif';
    ctx2d.fillText('HARBOR COVE', w * 0.5, h * 0.74, w - 48);
  }, { width: 256, height: 128, roughness: 0.48, metalness: 0.04 });

  if (frontUpperSlat) {
    mountSurfaceDecal('trap_license_decal', plaqueMesh, matPlaqueDecal, [0.21 * S, 0.072 * S], {
      face: '+z',
      surfaceOffset: 0.0045 * S,
      parent: animGroup
    });
  }

  // Corner brass dock marker beacon (mounted on front-right outside lid width for zero sweep clip)
  const beaconX = L.trapW * 0.5 - 0.022 * S;
  const beaconZ = L.archR + 0.014 * S;
  const beaconBaseY = L.archCenterY + 0.045 * S;
  const beaconMountGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.022 * S, 0.056 * S, 0.005 * S, 1, 2.8));
  const beaconBase = markNamedPart(makeMesh('trap_beacon_base', beaconMountGeo, matBrass));
  beaconBase.position.set(beaconX, beaconBaseY, beaconZ);
  animGroup.add(beaconBase);

  const beaconCap = makeMesh('trap_beacon_cap', beaconMountGeo, matBrass);
  beaconCap.position.set(beaconX, beaconBaseY + 0.088 * S, beaconZ);
  animGroup.add(beaconCap);
  beaconMountGeo.dispose();

  const beaconCoreGeo = makeLatheProfile([
    [0, 0],
    [0.022 * S, 0],
    [0.026 * S, 0.036 * S],
    [0.022 * S, 0.072 * S],
    [0, 0.072 * S]
  ], 12);
  const beaconCore = markNamedPart(makeMesh('trap_beacon_core', beaconCoreGeo, matBeacon, false));
  beaconCore.position.set(beaconX, beaconBaseY + 0.008 * S, beaconZ);
  animGroup.add(beaconCore);
  beaconCoreGeo.dispose();

  for (const [gi, gx, gz] of [[1, 0.024, 0.024], [2, -0.024, 0.024], [3, 0.024, -0.024], [4, -0.024, -0.024]]) {
    makeStrutBetween(
      `trap_beacon_guard_${gi}`,
      [beaconX + gx * S, beaconBaseY + 0.004 * S, beaconZ + gz * S],
      [beaconX + gx * S, beaconBaseY + 0.084 * S, beaconZ + gz * S],
      0.0038 * S,
      matBrass,
      { embed: 0.006 * S, parent: animGroup }
    );
  }

  // 4. Articulated Hinged Top Hatch (Zeroed Rest Pose on lid_pivot)
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.hingeY, L.hingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-100, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.45, 0, 0] });

  // Curved hatch side rails
  const lidRailPts = [];
  const lidSteps = 6;
  for (let i = 0; i <= lidSteps; i++) {
    const ang = L.lidAngStart + (i / lidSteps) * (L.lidAngEnd - L.lidAngStart);
    const rRail = L.archR + L.bowThick * 0.55;
    lidRailPts.push([
      0,
      L.archCenterY + Math.cos(ang) * rRail - L.hingeY,
      Math.sin(ang) * rRail - L.hingeZ
    ]);
  }
  const lidRailGeo = makeTaperedTube(lidRailPts, 0.014 * S, 10, 6, {
    profile: 'rect', aspect: 0.75, normalHint: [1, 0, 0]
  });
  for (const sx of [-1, 1]) {
    const rail = makeMesh(`trap_lid_rail_${sx < 0 ? 'l' : 'r'}`, lidRailGeo, matWoodDark);
    rail.position.set(sx * (L.lidW * 0.5 - 0.024 * S), 0, 0);
    lidOffset.add(rail);
  }
  lidRailGeo.dispose();

  // Four curved hatch wooden slats
  const lidSlatGeo = makeRoundedBox(L.lidW, L.slatThick, L.slatW * 1.05, 0.004 * S, 1, L.smooth);
  const lidSlatAngles = [-0.22, 0.06, 0.34, 0.62];
  for (let i = 0; i < lidSlatAngles.length; i++) {
    const ang = lidSlatAngles[i];
    const rSlat = L.archR + L.bowThick * 0.55 + L.slatThick * 0.72;
    const slat = markNamedPart(makeMesh(`trap_lid_slat_${i + 1}`, lidSlatGeo, i % 2 === 0 ? matWood : matWoodDark));
    slat.position.set(0, L.archCenterY + Math.cos(ang) * rSlat - L.hingeY, Math.sin(ang) * rSlat - L.hingeZ);
    slat.rotation.x = ang;
    lidOffset.add(slat);
  }
  lidSlatGeo.dispose();

  // Twin forged iron strap hinges at lid pivot
  const hingeStrapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.038 * S, 0.014 * S, 0.088 * S, 0.004 * S, 1, 2.8));
  const hingePinGeo = new THREE.CylinderGeometry(0.011 * S, 0.011 * S, 0.056 * S, 8);
  for (const sx of [-1, 1]) {
    const hx = sx * (L.lidW * 0.34);
    const strap = makeMesh(`trap_lid_hinge_${sx < 0 ? 'l' : 'r'}`, hingeStrapGeo, matIron);
    strap.position.set(hx, 0.014 * S, 0.036 * S);
    strap.rotation.x = -0.18;
    lidOffset.add(strap);

    const pin = makeMesh(`trap_lid_pin_${sx < 0 ? 'l' : 'r'}`, hingePinGeo, matBrass);
    pin.rotation.z = Math.PI * 0.5;
    pin.position.set(hx, 0.004 * S, 0);
    lidOffset.add(pin);
  }
  hingeStrapGeo.dispose();
  hingePinGeo.dispose();

  // Front brass toggle latch on the leading edge of the lid
  const frontLipY = L.archCenterY + Math.cos(L.lidAngEnd) * (L.archR + L.bowThick * 0.55 + L.slatThick) - L.hingeY;
  const frontLipZ = Math.sin(L.lidAngEnd) * (L.archR + L.bowThick * 0.55 + L.slatThick) - L.hingeZ;
  const latchGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.064 * S, 0.052 * S, 0.022 * S, 0.006 * S, 1, 2.8));
  const latch = markNamedPart(makeMesh('trap_lid_latch', latchGeo, matBrass));
  latch.position.set(0, frontLipY - 0.012 * S, frontLipZ + 0.012 * S);
  latch.rotation.x = L.lidAngEnd;
  lidOffset.add(latch);
  latchGeo.dispose();

  const latchKnob = makeMesh('trap_lid_latch_gem', makeSmoothBlob(0.015 * S, { wSeg: 8, hSeg: 6, amp: 0.02 }), matBeacon, false);
  latchKnob.position.set(0, frontLipY - 0.010 * S, frontLipZ + 0.026 * S);
  lidOffset.add(latchKnob);

  // 5. Optional Structure: Stylized Lobster Catch + Painted Harbor Buoy & Coiled Haul Line
  if (hasBuoyAndCatch) {
    // Stylized vinyl-chibi red lobster resting on the interior deck
    const lobsterGroup = markNamedPart(makeGroup('trap_lobster_catch'));
    lobsterGroup.position.set(-0.08 * S, L.deckTopY + 0.034 * S, 0.03 * S);
    lobsterGroup.rotation.y = 0.42;
    animGroup.add(lobsterGroup);

    const carapaceGeo = makeSmoothBlob(0.056 * S, {
      wSeg: 10, hSeg: 8, amp: 0.05, freq: 2.5, scaleX: 1.55, scaleY: 0.68, scaleZ: 0.88, seed: 3
    });
    const carapace = makeMesh('lobster_carapace', carapaceGeo, matLobster);
    lobsterGroup.add(carapace);
    carapaceGeo.dispose();

    const segGeo = makeSmoothBlob(0.038 * S, {
      wSeg: 8, hSeg: 6, amp: 0.04, freq: 2.0, scaleX: 0.88, scaleY: 0.65, scaleZ: 0.92, seed: 5
    });
    for (let ti = 0; ti < 3; ti++) {
      const seg = makeMesh(`lobster_tail_${ti + 1}`, segGeo, matLobster);
      seg.position.set(-(0.082 + ti * 0.042) * S, -0.004 * ti * S, 0);
      seg.scale.setScalar(1.0 - ti * 0.14);
      lobsterGroup.add(seg);
    }
    segGeo.dispose();

    const tailFanGeo = makeRoundedBox(0.042 * S, 0.012 * S, 0.082 * S, 0.005 * S, 1, 2.4);
    const tailFan = makeMesh('lobster_tail_fan', tailFanGeo, matLobster);
    tailFan.position.set(-0.205 * S, -0.012 * S, 0);
    tailFan.rotation.z = 0.18;
    lobsterGroup.add(tailFan);
    tailFanGeo.dispose();

    const clawGeo = makeSmoothBlob(0.042 * S, {
      wSeg: 8, hSeg: 6, amp: 0.06, freq: 2.2, scaleX: 1.45, scaleY: 0.58, scaleZ: 0.82, seed: 11
    });
    const eyeGeo = new THREE.SphereGeometry(0.009 * S, 8, 6);
    for (const sz of [-1, 1]) {
      const tag = sz < 0 ? 'r' : 'l';
      makeStrutBetween(
        `lobster_arm_${tag}`,
        [0.055 * S, 0, sz * 0.032 * S],
        [0.125 * S, 0.006 * S, sz * 0.072 * S],
        0.011 * S,
        matLobster,
        { embed: 0.008 * S, parent: lobsterGroup }
      );
      const claw = makeMesh(`lobster_claw_${tag}`, clawGeo, matLobster);
      claw.position.set(0.155 * S, 0.008 * S, sz * 0.076 * S);
      claw.rotation.y = -sz * 0.28;
      lobsterGroup.add(claw);

      const eye = makeMesh(`lobster_eye_${tag}`, eyeGeo, matEye);
      eye.position.set(0.082 * S, 0.022 * S, sz * 0.022 * S);
      lobsterGroup.add(eye);

      const antGeo = makeTaperedTube(
        [[0.078 * S, 0.014 * S, sz * 0.016 * S], [0.14 * S, 0.038 * S, sz * 0.052 * S], [0.21 * S, 0.032 * S, sz * 0.095 * S]],
        [0.005 * S, 0.0035 * S, 0.002 * S],
        8,
        5
      );
      const ant = makeMesh(`lobster_antenna_${tag}`, antGeo, matLobster);
      lobsterGroup.add(ant);
      antGeo.dispose();
    }
    clawGeo.dispose();
    eyeGeo.dispose();

    // Painted wooden harbor buoy resting upright beside -X end (spaced cleanly outside trap bounds)
    const buoyX = -L.trapW * 0.5 - L.rBuoy - 0.068 * S;
    const buoyZ = 0.09 * S;
    const buoyGeo = makeLatheProfile([
      [0, 0],
      [0.032 * S, 0.006 * S],
      [0.068 * S, 0.068 * S],
      [L.rBuoy, 0.14 * S],
      [0.064 * S, 0.22 * S],
      [0.028 * S, 0.275 * S],
      [0.016 * S, 0.325 * S],
      [0, 0.335 * S]
    ], 16);
    const buoyMesh = markNamedPart(makeMesh('trap_harbor_buoy', buoyGeo, matBuoyBase));
    buoyMesh.position.set(buoyX, 0, buoyZ);
    animGroup.add(buoyMesh);
    buoyGeo.dispose();

    const stripeGeo = makeLatheProfile([
      [0, 0.105 * S],
      [L.rBuoy + 0.004 * S, 0.108 * S],
      [L.rBuoy + 0.005 * S, 0.175 * S],
      [0.068 * S, 0.180 * S],
      [0, 0.180 * S]
    ], 16);
    const buoyStripe = makeMesh('trap_buoy_stripe', stripeGeo, matBuoyStripe);
    buoyStripe.position.set(buoyX, 0, buoyZ);
    animGroup.add(buoyStripe);
    stripeGeo.dispose();

    const buoyEyeGeo = new THREE.TorusGeometry(0.016 * S, 0.0045 * S, 6, 12);
    const buoyEye = makeMesh('trap_buoy_eyebolt', buoyEyeGeo, matBrass);
    buoyEye.position.set(buoyX, 0.342 * S, buoyZ);
    animGroup.add(buoyEye);
    buoyEyeGeo.dispose();

    // Coiled haul rope on the floor beside the buoy + connecting line to trap bridle ring
    const coilX = buoyX + 0.01 * S;
    const coilZ = -0.10 * S;
    const coilGeo = new THREE.TorusGeometry(0.072 * S, L.rRope, 8, 18);
    for (let ci = 0; ci < 2; ci++) {
      const coil = makeMesh(`trap_rope_coil_${ci + 1}`, coilGeo, matRope);
      coil.rotation.x = Math.PI * 0.5;
      coil.position.set(coilX, L.rRope + ci * L.rRope * 1.65, coilZ);
      coil.scale.setScalar(1.0 - ci * 0.16);
      animGroup.add(coil);
    }
    coilGeo.dispose();

    const haulLineGeo = makeTaperedTube([
      [-L.trapW * 0.5 - 0.014 * S, L.deckTopY + 0.048 * S, L.trapD * 0.5 - 0.048 * S],
      [buoyX + 0.04 * S, 0.025 * S, buoyZ + 0.09 * S],
      [buoyX, 0.026 * S, buoyZ - 0.02 * S],
      [coilX, L.rRope * 1.4, coilZ + 0.05 * S]
    ], L.rRope * 0.85, 16, 6);
    const haulLine = markNamedPart(makeMesh('trap_haul_rope', haulLineGeo, matRope));
    animGroup.add(haulLine);
    haulLineGeo.dispose();
  }

  // 6. Standard Sockets & Analytical Collider
  addSocket('interior_socket', animGroup, [0, L.deckTopY + 0.04 * S, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', lidOffset, [0, L.lidTopLocalY, L.lidCenterLocalZ], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', animGroup, [-L.trapW * 0.5 - 0.18 * S, 0.02 * S, 0.08 * S], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(animGroup, {
    name: 'col_trap_cage',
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