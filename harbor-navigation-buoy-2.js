// Asset: harbor_navigation_buoy | Pack: fishing_cozy | OpenPoly3D V1.0 Recipe
// Maritime harbor channel beacon with buoyant float hull, lattice tower, fog bell, solar rig, and day/night Fresnel lantern.

export const meta = {
  id: 'harbor_navigation_buoy',
  name: 'Harbor Navigation Buoy',
  pack: 'fishing_cozy',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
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
  affordances: ['placeable_floor', 'navigation_beacon', 'light_source', 'customizable_colorway'],
  sceneTags: ['harbor', 'buoy', 'beacon', 'navigation', 'maritime', 'lamp', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Top crown of the Fresnel beacon lantern for bird perches or status VFX',
    slot_1: 'Front mooring shackle ring on the lower ballast skirt for anchor chains or buoys',
    slot_2: 'Upper service gallery deck point for maintenance tools or small marine props'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'port_crimson',
      options: ['port_crimson', 'starboard_emerald', 'hazard_amber']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    towerHeight: {
      type: 'number',
      group: 'proportion',
      default: 1.45,
      min: 1.05,
      max: 1.95,
      step: 0.10
    },
    hasWarningBell: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasSolarRig: {
      type: 'boolean',
      group: 'structure',
      default: true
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
      label: 'Port Channel Buoy',
      values: { colorway: 'port_crimson', accentColor: '', towerHeight: 1.45, hasWarningBell: true, hasSolarRig: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Harbor Marker',
      values: { colorway: 'starboard_emerald', accentColor: '', towerHeight: 1.05, hasWarningBell: false, hasSolarRig: false, nightMode: false, scale: 0.8 }
    },
    grand_max: {
      label: 'Grand Seaward Beacon',
      values: { colorway: 'hazard_amber', accentColor: '', towerHeight: 1.95, hasWarningBell: true, hasSolarRig: true, nightMode: false, scale: 1.3 }
    },
    night_or_state: {
      label: 'Night Fog Beacon',
      values: { colorway: 'port_crimson', accentColor: '#FF9E2C', towerHeight: 1.55, hasWarningBell: true, hasSolarRig: true, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Solar Starboard Buoy',
      values: { colorway: 'starboard_emerald', accentColor: '#00E5FF', towerHeight: 1.65, hasWarningBell: false, hasSolarRig: true, nightMode: false, scale: 1.1 }
    }
  },
  relatedAssets: [
    'wooden_harbor_bollard',
    'maritime_lifebuoy_post',
    'harbor_dock_lantern',
    'fishing_pier_crate_stack'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, rand,
    makeGroup, makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeBeveledExtrude,
    makeTaperedTube, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    inferSpatialPropRoleProfile, registerStyleUpdater, markNamedPart,
    addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['port_crimson', 'starboard_emerald', 'hazard_amber'], 'port_crimson');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const towerHeight = clamp(options.towerHeight, 1.05, 1.95, 1.45);
  const hasWarningBell = options.hasWarningBell !== undefined ? Boolean(options.hasWarningBell) : true;
  const hasSolarRig = options.hasSolarRig !== undefined ? Boolean(options.hasSolarRig) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, towerHeight, hasWarningBell, hasSolarRig, nightMode, scale: scaleVal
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
    port_crimson:      { hull: '#C93B4B', stripe: '#F4EFE6', iron: '#3A414A', brass: '#D4A24C', rubber: '#2C313A', beacon: '#FF5A4E', code: 'P-04' },
    starboard_emerald: { hull: '#2F8A57', stripe: '#F4EFE6', iron: '#36404A', brass: '#D6A852', rubber: '#2B3038', beacon: '#32E875', code: 'S-07' },
    hazard_amber:      { hull: '#DF9B24', stripe: '#2B313B', iron: '#39404A', brass: '#C89B42', rubber: '#282D35', beacon: '#FFAE2B', code: 'H-12' }
  };
  const pal = PALETTES[colorway] || PALETTES.port_crimson;
  const beaconHex = resolveHex(accentColor, pal.beacon);

  const S = scaleVal;
  const skirtH = 0.14 * S;
  const hullH = 0.58 * S;
  const deckY = skirtH + hullH;
  const rSkirtBot = 0.44 * S;
  const rHull = 0.64 * S;
  const rDeck = 0.50 * S;
  const towerH = towerHeight * S;
  const platY = deckY + towerH;
  const platH = 0.065 * S;
  const rTowerBot = 0.36 * S;
  const rTowerTop = 0.19 * S;
  const rPlat = 0.34 * S;
  const railH = 0.24 * S;
  const lanternBaseH = 0.10 * S;
  const lanternGlassH = 0.28 * S;
  const rLantern = 0.125 * S;
  const lanternTopY = platY + lanternBaseH + lanternGlassH;
  const capH = 0.11 * S;
  const finialH = 0.18 * S;

  const L = strictLayout({
    S, skirtH, hullH, deckY, rSkirtBot, rHull, rDeck,
    towerH, platY, platH, rTowerBot, rTowerTop, rPlat, railH,
    lanternBaseH, lanternGlassH, rLantern, lanternTopY, capH, finialH,
    hasWarningBell, hasSolarRig
  });

  const matHull = makeMat('mat_buoy_hull', 'primary_surface', {
    color: pal.hull, roughness: 0.44, metalness: 0.14,
    microKind: 'panel_lines', weathering: roleProfile.weatheringPreset || 'subtle'
  });
  const matStripe = makeMat('mat_buoy_stripe', 'secondary_trim', {
    color: pal.stripe, roughness: 0.52, metalness: 0.06, weathering: 'subtle'
  });
  const matRubber = makeMat('mat_buoy_rubber', 'secondary_trim', {
    color: pal.rubber, roughness: 0.88, metalness: 0.02, microKind: 'rubber'
  });
  const matIron = makeMat('mat_buoy_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86, weathering: 'subtle'
  });
  const matBrass = makeMat('mat_buoy_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matSolarFrame = makeMat('mat_buoy_solar_frame', 'metal_hardware', {
    color: '#A7B4C2', roughness: 0.28, metalness: 0.55, hdrMetalness: 0.88
  });
  const matGlass = makeMat('mat_buoy_glass', 'glass_clear', {
    color: '#8FD3F4', roughness: 0.10, metalness: 0.15,
    transparent: true, opacity: 0.44, depthWrite: false, side: THREE.FrontSide
  });
  const matBeacon = makeMat('mat_buoy_beacon', 'emissive_core', {
    color: beaconHex, roughness: 0.14, metalness: 0.10,
    emissive: beaconHex, emissiveIntensity: nightMode ? 1.65 : 0.22,
    dayEmissive: beaconHex, dayEmissiveIntensity: 0.22,
    nightEmissive: beaconHex, nightEmissiveIntensity: 1.65,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.port_crimson;
    const bHex = rHex(applied.accentColor, p.beacon);
    if (matByName.mat_buoy_hull) matByName.mat_buoy_hull.color.set(p.hull);
    if (matByName.mat_buoy_stripe) matByName.mat_buoy_stripe.color.set(p.stripe);
    if (matByName.mat_buoy_iron) matByName.mat_buoy_iron.color.set(p.iron);
    if (matByName.mat_buoy_brass) matByName.mat_buoy_brass.color.set(p.brass);
    if (matByName.mat_buoy_rubber) matByName.mat_buoy_rubber.color.set(p.rubber);
    if (matByName.mat_buoy_beacon) {
      matByName.mat_buoy_beacon.color.set(bHex);
      setDayEmissive(matByName.mat_buoy_beacon, bHex, 0.22);
      setNightEmissive(matByName.mat_buoy_beacon, bHex, 1.65);
    }
  });

  const baseGroup = makeGroup('buoy_hull_assembly');
  animGroup.add(baseGroup);

  const skirtGeo = makeLatheProfile([
    [0, 0],
    [L.rSkirtBot, 0],
    [L.rSkirtBot + 0.03 * S, 0.035 * S],
    [L.rSkirtBot + 0.06 * S, L.skirtH + 0.02 * S],
    [0, L.skirtH + 0.02 * S]
  ], 20);
  const skirtMesh = markNamedPart(makeMesh('buoy_ballast_skirt', skirtGeo, matIron));
  baseGroup.add(skirtMesh);
  skirtGeo.dispose();

  const hullGeo = makeLatheProfile([
    [0, L.skirtH - 0.015 * S],
    [L.rSkirtBot + 0.03 * S, L.skirtH - 0.015 * S],
    [L.rHull * 0.94, L.skirtH + L.hullH * 0.22],
    [L.rHull, L.skirtH + L.hullH * 0.48],
    [L.rHull * 0.96, L.skirtH + L.hullH * 0.72],
    [L.rDeck + 0.04 * S, L.deckY - 0.03 * S],
    [L.rDeck, L.deckY],
    [0, L.deckY]
  ], 24);
  const hullMesh = markNamedPart(makeMesh('buoy_float_hull', hullGeo, matHull));
  baseGroup.add(hullMesh);
  hullGeo.dispose();

  const bandY0 = L.skirtH + L.hullH * 0.40;
  const bandY1 = L.skirtH + L.hullH * 0.68;
  const rBand = L.rHull + 0.011 * S;
  const bandGeo = makeLatheProfile([
    [0, bandY0],
    [rBand - 0.008 * S, bandY0],
    [rBand, bandY0 + 0.014 * S],
    [rBand, bandY1 - 0.014 * S],
    [rBand - 0.016 * S, bandY1],
    [0, bandY1]
  ], 24);
  const bandMesh = markNamedPart(makeMesh('buoy_hull_band', bandGeo, matStripe));
  baseGroup.add(bandMesh);
  bandGeo.dispose();

  const fenderY0 = L.skirtH + L.hullH * 0.24;
  const fenderY1 = L.skirtH + L.hullH * 0.37;
  const rFender = L.rHull + 0.032 * S;
  const fenderGeo = makeLatheProfile([
    [0, fenderY0],
    [L.rHull * 0.96, fenderY0],
    [rFender, fenderY0 + 0.022 * S],
    [rFender, fenderY1 - 0.022 * S],
    [L.rHull * 0.98, fenderY1],
    [0, fenderY1]
  ], 24);
  const fenderMesh = markNamedPart(makeMesh('buoy_fender_ring', fenderGeo, matRubber));
  baseGroup.add(fenderMesh);
  fenderGeo.dispose();

  const cleatGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.042 * S, 0.095 * S, 0.048 * S, 0.009 * S, 1, 2.4));
  const rivetGeo = new THREE.SphereGeometry(0.013 * S, 8, 6);
  for (let i = 0; i < 8; i++) {
    const ang = (i / 8) * Math.PI * 2 + Math.PI / 8;
    const cx = Math.sin(ang) * (rFender - 0.006 * S);
    const cz = Math.cos(ang) * (rFender - 0.006 * S);
    const cleat = makeMesh(`buoy_fender_cleat_${i + 1}`, cleatGeo, matBrass);
    cleat.position.set(cx, (fenderY0 + fenderY1) * 0.5, cz);
    cleat.rotation.y = ang;
    baseGroup.add(cleat);

    const rimRiv = makeMesh(`buoy_deck_rivet_${i + 1}`, rivetGeo, matBrass);
    rimRiv.position.set(Math.sin(ang) * (L.rDeck - 0.035 * S), L.deckY + 0.004 * S, Math.cos(ang) * (L.rDeck - 0.035 * S));
    baseGroup.add(rimRiv);
  }
  cleatGeo.dispose();

  const lugGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.068 * S, 0.085 * S, 0.012 * S, 1, 2.4));
  const ringGeo = new THREE.TorusGeometry(0.048 * S, 0.013 * S, 8, 14);
  for (let i = 0; i < 4; i++) {
    const ang = (i / 4) * Math.PI * 2;
    const lug = makeMesh(`buoy_mooring_lug_${i + 1}`, lugGeo, matIron);
    lug.position.set(Math.sin(ang) * (L.rSkirtBot + 0.035 * S), L.skirtH * 0.58, Math.cos(ang) * (L.rSkirtBot + 0.035 * S));
    lug.rotation.y = ang;
    baseGroup.add(lug);

    const shackle = makeMesh(`buoy_mooring_ring_${i + 1}`, ringGeo, matBrass);
    shackle.position.set(Math.sin(ang) * (L.rSkirtBot + 0.088 * S), L.skirtH * 0.52, Math.cos(ang) * (L.rSkirtBot + 0.088 * S));
    shackle.rotation.y = ang;
    shackle.rotation.x = 0.35;
    baseGroup.add(shackle);
  }
  lugGeo.dispose();
  ringGeo.dispose();

  const hatchGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.18 * S, 0.045 * S, 0.18 * S, 0.014 * S, 2, 2.3));
  const hatchMesh = markNamedPart(makeMesh('buoy_deck_hatch', hatchGeo, matIron));
  hatchMesh.position.set(0.24 * S, L.deckY + 0.016 * S, 0.22 * S);
  hatchMesh.rotation.y = 0.42;
  baseGroup.add(hatchMesh);
  hatchGeo.dispose();

  const wheelGeo = new THREE.TorusGeometry(0.038 * S, 0.008 * S, 8, 12);
  const hatchWheel = makeMesh('buoy_hatch_wheel', wheelGeo, matBrass);
  hatchWheel.rotation.x = Math.PI / 2;
  hatchWheel.position.set(0.24 * S, L.deckY + 0.046 * S, 0.22 * S);
  baseGroup.add(hatchWheel);
  wheelGeo.dispose();

  const matStencilDecal = makeCanvasDecal('mat_buoy_stencil_decal', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.fillStyle = colorway === 'hazard_amber' ? '#F4EFE6' : '#1E242E';
    ctx2d.strokeStyle = colorway === 'hazard_amber' ? '#DF9B24' : '#C93B4B';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.font = 'bold 76px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText(pal.code, w * 0.5, h * 0.52, w - 42);
  }, { width: 256, height: 128, roughness: 0.48, metalness: 0.05 });

  mountSurfaceDecal('buoy_stencil_front', bandMesh, matStencilDecal, [0.28 * S, 0.125 * S], {
    face: '+z',
    surfaceOffset: 0.0055 * S,
    conformToSurface: 'auto',
    parent: baseGroup
  });
  mountSurfaceDecal('buoy_stencil_back', bandMesh, matStencilDecal, [0.28 * S, 0.125 * S], {
    face: '-z',
    surfaceOffset: 0.0055 * S,
    conformToSurface: 'auto',
    parent: baseGroup
  });

  const towerGroup = makeGroup('buoy_tower_assembly');
  animGroup.add(towerGroup);

  const legAngles = [Math.PI * 0.25, Math.PI * 0.75, Math.PI * 1.25, Math.PI * 1.75];
  const legBotPts = legAngles.map((a) => [Math.sin(a) * L.rTowerBot, L.deckY, Math.cos(a) * L.rTowerBot]);
  const legTopPts = legAngles.map((a) => [Math.sin(a) * L.rTowerTop, L.platY, Math.cos(a) * L.rTowerTop]);
  const midT = 0.50;
  const legMidPts = legAngles.map((a) => {
    const rMid = L.rTowerBot * (1 - midT) + L.rTowerTop * midT;
    return [Math.sin(a) * rMid, L.deckY + L.towerH * midT, Math.cos(a) * rMid];
  });

  const gussetGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.088 * S, 0.055 * S, 0.088 * S, 0.011 * S, 1, 2.5));
  for (let i = 0; i < 4; i++) {
    const gusset = makeMesh(`buoy_tower_foot_${i + 1}`, gussetGeo, matBrass);
    gusset.position.set(legBotPts[i][0], L.deckY + 0.018 * S, legBotPts[i][2]);
    gusset.rotation.y = legAngles[i];
    towerGroup.add(gusset);

    const legMesh = makeStrutBetween(`buoy_tower_leg_${i + 1}`, legBotPts[i], legTopPts[i], [0.028 * S, 0.022 * S], matIron, {
      embedA: 0.025 * S, embedB: 0.025 * S, radialSeg: 10, parent: towerGroup
    });
    if (i === 0) markNamedPart(legMesh);

    const j = (i + 1) % 4;
    makeStrutBetween(`buoy_mid_ring_${i + 1}`, legMidPts[i], legMidPts[j], 0.016 * S, matIron, {
      embed: 0.015 * S, radialSeg: 8, parent: towerGroup
    });

    const pBotA = [legBotPts[i][0], legBotPts[i][1] + 0.04 * S, legBotPts[i][2]];
    const pMidB = [legMidPts[j][0], legMidPts[j][1] - 0.02 * S, legMidPts[j][2]];
    makeStrutBetween(`buoy_xbrace_low_a_${i + 1}`, pBotA, pMidB, 0.011 * S, matIron, {
      embed: 0.014 * S, radialSeg: 7, parent: towerGroup
    });

    const shiftOut = 0.012 * S;
    const midAng = legAngles[i] + Math.PI * 0.25;
    const ox = Math.sin(midAng) * shiftOut;
    const oz = Math.cos(midAng) * shiftOut;
    const pBotB = [legBotPts[j][0] + ox, legBotPts[j][1] + 0.04 * S, legBotPts[j][2] + oz];
    const pMidA = [legMidPts[i][0] + ox, legMidPts[i][1] - 0.02 * S, legMidPts[i][2] + oz];
    makeStrutBetween(`buoy_xbrace_low_b_${i + 1}`, pBotB, pMidA, 0.011 * S, matIron, {
      embed: 0.014 * S, radialSeg: 7, parent: towerGroup
    });
  }
  gussetGeo.dispose();

  const ladderHalfW = 0.095 * S;
  const ladderBotZ = -(L.rTowerBot * 0.72 + 0.045 * S);
  const ladderTopZ = -(L.rTowerTop * 0.72 + 0.045 * S);
  for (const [idx, sx] of [[-1, -1], [1, 1]]) {
    const tag = idx < 0 ? 'r' : 'l';
    makeStrutBetween(
      `buoy_ladder_rail_${tag}`,
      [sx * ladderHalfW, L.deckY, ladderBotZ],
      [sx * ladderHalfW, L.platY + 0.04 * S, ladderTopZ],
      0.012 * S,
      matBrass,
      { embedA: 0.02 * S, embedB: 0.01 * S, radialSeg: 8, parent: towerGroup }
    );
  }
  const rungCount = Math.max(4, Math.round(towerHeight * 3.2));
  for (let r = 1; r <= rungCount; r++) {
    const t = r / (rungCount + 1);
    const ry = L.deckY + L.towerH * t;
    const rz = ladderBotZ * (1 - t) + ladderTopZ * t;
    makeStrutBetween(`buoy_ladder_rung_${r}`, [-ladderHalfW, ry, rz], [ladderHalfW, ry, rz], 0.009 * S, matIron, {
      embed: 0.01 * S, radialSeg: 6, parent: towerGroup
    });
  }

  if (L.hasWarningBell) {
    const bellBeamY = L.deckY + L.towerH * 0.78;
    const rBeam = L.rTowerBot * 0.22 + L.rTowerTop * 0.78;
    makeStrutBetween('buoy_bell_crossbeam', [-rBeam * 0.72, bellBeamY, 0], [rBeam * 0.72, bellBeamY, 0], 0.016 * S, matIron, {
      embed: 0.03 * S, radialSeg: 8, parent: towerGroup
    });

    const bellTopY = bellBeamY - 0.035 * S;
    const bellH = 0.21 * S;
    const rBellLip = 0.125 * S;
    const bellGeo = makeLatheProfile([
      [0, 0],
      [0.038 * S, 0],
      [0.052 * S, -bellH * 0.16],
      [0.072 * S, -bellH * 0.56],
      [rBellLip, -bellH * 0.90],
      [rBellLip + 0.010 * S, -bellH],
      [rBellLip - 0.016 * S, -bellH],
      [0.056 * S, -bellH * 0.58],
      [0.036 * S, -bellH * 0.18],
      [0, -bellH * 0.14]
    ], 20);
    const bellMesh = markNamedPart(makeMesh('buoy_fog_bell', bellGeo, matBrass));
    bellMesh.position.set(0, bellTopY, 0);
    bellMesh.rotation.z = (rand() - 0.5) * 0.06;
    towerGroup.add(bellMesh);
    bellGeo.dispose();

    const yokeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.058 * S, 0.052 * S, 0.048 * S, 0.010 * S, 1, 2.4));
    const yoke = makeMesh('buoy_bell_yoke', yokeGeo, matIron);
    yoke.position.set(0, bellBeamY - 0.012 * S, 0);
    towerGroup.add(yoke);
    yokeGeo.dispose();

    const clapperGeo = new THREE.SphereGeometry(0.026 * S, 10, 8);
    const clapper = makeMesh('buoy_bell_clapper', clapperGeo, matIron);
    clapper.position.set(0, bellTopY - bellH + 0.012 * S, 0);
    towerGroup.add(clapper);
    clapperGeo.dispose();
  }

  if (L.hasSolarRig) {
    const solarY = L.deckY + L.towerH * 0.56;
    const rSolarAttach = L.rTowerBot * 0.44 + L.rTowerTop * 0.56;

    const matSolarCellDecal = makeCanvasDecal('mat_buoy_solar_cell_decal', (ctx2d, w, h) => {
      ctx2d.fillStyle = '#173054';
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.strokeStyle = '#7FB4E8';
      ctx2d.lineWidth = 4;
      for (let gx = 1; gx < 4; gx++) {
        ctx2d.beginPath();
        ctx2d.moveTo((w / 4) * gx, 0);
        ctx2d.lineTo((w / 4) * gx, h);
        ctx2d.stroke();
      }
      for (let gy = 1; gy < 6; gy++) {
        ctx2d.beginPath();
        ctx2d.moveTo(0, (h / 6) * gy);
        ctx2d.lineTo(w, (h / 6) * gy);
        ctx2d.stroke();
      }
    }, { width: 256, height: 256, roughness: 0.20, metalness: 0.35, transparent: false });

    const panelW = 0.28 * S;
    const panelH = 0.22 * S;
    const panelD = 0.028 * S;
    const panelGeo = makeRecessedPanel(panelW, panelH, panelD, 0.018 * S, 0.012 * S, 0.005 * S, { upAxis: '+z' });

    for (const [sideTag, sx] of [['l', 1], ['r', -1]]) {
      const armStart = [sx * rSolarAttach * 0.68, solarY, 0];
      const armEnd = [sx * (rSolarAttach * 0.78 + 0.14 * S), solarY + 0.04 * S, 0.03 * S];
      makeStrutBetween(`buoy_solar_arm_${sideTag}`, armStart, armEnd, 0.014 * S, matIron, {
        embed: 0.02 * S, radialSeg: 8, parent: towerGroup
      });

      const panelGroup = makeGroup(`buoy_solar_panel_grp_${sideTag}`);
      panelGroup.position.set(armEnd[0], armEnd[1], armEnd[2]);
      towerGroup.add(panelGroup);

      const panelMesh = makeMesh(`buoy_solar_panel_${sideTag}`, panelGeo, matSolarFrame);
      if (sideTag === 'l') markNamedPart(panelMesh);
      panelGroup.add(panelMesh);

      mountSurfaceDecal(`buoy_solar_cells_${sideTag}`, panelMesh, matSolarCellDecal, [panelW - 0.044 * S, panelH - 0.044 * S], {
        face: '+z',
        insideRecess: true,
        recessDepth: 0.012 * S,
        surfaceOffset: 0.003 * S,
        parent: panelGroup
      });

      panelGroup.rotation.set(-0.52, sx * 0.45, 0);
    }
    panelGeo.dispose();

    const jboxGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, 0.16 * S, 0.085 * S, 0.012 * S, 1, 2.5));
    const jbox = markNamedPart(makeMesh('buoy_junction_box', jboxGeo, matIron));
    jbox.position.set(0, L.deckY + L.towerH * 0.34, L.rTowerBot * 0.62);
    towerGroup.add(jbox);
    jboxGeo.dispose();

    const cableGeo = makeTaperedTube([
      [0, L.deckY + L.towerH * 0.40, L.rTowerBot * 0.60],
      [0.06 * S, L.deckY + L.towerH * 0.68, L.rTowerTop * 0.85],
      [0.05 * S, L.platY - 0.01 * S, L.rTowerTop * 0.72]
    ], 0.010 * S, 14, 7);
    const cable = makeMesh('buoy_power_conduit', cableGeo, matRubber);
    towerGroup.add(cable);
    cableGeo.dispose();

    const radarAnchor = [L.rTowerTop * 0.72 + 0.14 * S, L.platY - 0.18 * S, 0.04 * S];
    makeStrutBetween('buoy_radar_arm', [L.rTowerTop * 0.68, L.platY - 0.18 * S, 0.04 * S], radarAnchor, 0.011 * S, matIron, {
      embed: 0.02 * S, radialSeg: 7, parent: towerGroup
    });

    const diamondPts = [[0, 0.11 * S], [0.095 * S, 0], [0, -0.11 * S], [-0.095 * S, 0]];
    const vaneGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(diamondPts, 0.010 * S, 0.0025 * S, { axis: 'z', bevelSegments: 1 }));
    const radarGroup = makeGroup('buoy_radar_reflector_grp');
    radarGroup.position.set(radarAnchor[0], radarAnchor[1] + 0.08 * S, radarAnchor[2]);
    towerGroup.add(radarGroup);

    const vaneA = markNamedPart(makeMesh('buoy_radar_vane_a', vaneGeo, matSolarFrame));
    const vaneB = makeMesh('buoy_radar_vane_b', vaneGeo, matSolarFrame);
    vaneB.rotation.y = Math.PI * 0.5;
    radarGroup.add(vaneA, vaneB);
    vaneGeo.dispose();
  }

  const galleryGeo = makeLatheProfile([
    [0, L.platY - L.platH],
    [L.rPlat - 0.02 * S, L.platY - L.platH],
    [L.rPlat, L.platY - L.platH * 0.45],
    [L.rPlat, L.platY],
    [0, L.platY]
  ], 20);
  const galleryMesh = markNamedPart(makeMesh('buoy_gallery_deck', galleryGeo, matIron));
  towerGroup.add(galleryMesh);
  galleryGeo.dispose();

  const railRingGeo = new THREE.TorusGeometry(L.rPlat - 0.025 * S, 0.012 * S, 8, 22);
  const railRing = makeMesh('buoy_gallery_rail', railRingGeo, matBrass);
  railRing.rotation.x = Math.PI / 2;
  railRing.position.set(0, L.platY + L.railH, 0);
  towerGroup.add(railRing);
  railRingGeo.dispose();

  for (let i = 0; i < 4; i++) {
    const a = legAngles[i];
    const rx = Math.sin(a) * (L.rPlat - 0.025 * S);
    const rz = Math.cos(a) * (L.rPlat - 0.025 * S);
    makeStrutBetween(`buoy_rail_post_${i + 1}`, [rx, L.platY, rz], [rx, L.platY + L.railH, rz], 0.011 * S, matIron, {
      embedA: 0.02 * S, embedB: 0.008 * S, radialSeg: 7, parent: towerGroup
    });
  }

  const lanternBaseGeo = makeLatheProfile([
    [0, L.platY - 0.015 * S],
    [L.rLantern * 1.28, L.platY - 0.015 * S],
    [L.rLantern * 1.22, L.platY + L.lanternBaseH * 0.55],
    [L.rLantern * 1.08, L.platY + L.lanternBaseH],
    [0, L.platY + L.lanternBaseH]
  ], 20);
  const lanternBase = markNamedPart(makeMesh('buoy_lantern_base', lanternBaseGeo, matBrass));
  towerGroup.add(lanternBase);
  lanternBaseGeo.dispose();

  const coreY0 = L.platY + L.lanternBaseH - 0.01 * S;
  const coreY1 = L.lanternTopY - 0.03 * S;
  const coreGeo = makeLatheProfile([
    [0, coreY0],
    [L.rLantern * 0.56, coreY0],
    [L.rLantern * 0.64, (coreY0 + coreY1) * 0.5],
    [L.rLantern * 0.48, coreY1],
    [0, coreY1]
  ], 16);
  const beaconCore = markNamedPart(makeMesh('beacon_core', coreGeo, matBeacon, false));
  towerGroup.add(beaconCore);
  coreGeo.dispose();

  const glassGeo = makeLatheProfile([
    [0, L.platY + L.lanternBaseH - 0.005 * S],
    [L.rLantern, L.platY + L.lanternBaseH - 0.005 * S],
    [L.rLantern * 1.04, L.platY + L.lanternBaseH + L.lanternGlassH * 0.5],
    [L.rLantern * 0.96, L.lanternTopY],
    [0, L.lanternTopY]
  ], 20);
  const lanternGlass = markNamedPart(makeMesh('buoy_lantern_glass', glassGeo, matGlass, false));
  towerGroup.add(lanternGlass);
  glassGeo.dispose();

  const cageRingGeo = new THREE.TorusGeometry(L.rLantern + 0.014 * S, 0.008 * S, 8, 18);
  for (const [idx, f] of [[1, 0.28], [2, 0.72]]) {
    const ring = makeMesh(`buoy_lantern_guard_ring_${idx}`, cageRingGeo, matBrass);
    ring.rotation.x = Math.PI / 2;
    ring.position.set(0, L.platY + L.lanternBaseH + L.lanternGlassH * f, 0);
    towerGroup.add(ring);
  }
  cageRingGeo.dispose();

  for (let i = 0; i < 4; i++) {
    const a = (i / 4) * Math.PI * 2 + Math.PI / 4;
    const gx = Math.sin(a) * (L.rLantern + 0.014 * S);
    const gz = Math.cos(a) * (L.rLantern + 0.014 * S);
    makeStrutBetween(
      `buoy_lantern_guard_rod_${i + 1}`,
      [gx, L.platY + L.lanternBaseH - 0.01 * S, gz],
      [gx, L.lanternTopY + 0.01 * S, gz],
      0.007 * S,
      matBrass,
      { embed: 0.01 * S, radialSeg: 6, parent: towerGroup }
    );
  }

  const capGeo = makeLatheProfile([
    [0, L.lanternTopY - 0.01 * S],
    [L.rLantern * 1.24, L.lanternTopY - 0.01 * S],
    [L.rLantern * 1.18, L.lanternTopY + L.capH * 0.35],
    [L.rLantern * 0.62, L.lanternTopY + L.capH * 0.88],
    [0.022 * S, L.lanternTopY + L.capH],
    [0.012 * S, L.lanternTopY + L.capH + L.finialH * 0.85],
    [0, L.lanternTopY + L.capH + L.finialH]
  ], 20);
  const lanternCap = markNamedPart(makeMesh('buoy_lantern_cap', capGeo, matBrass));
  towerGroup.add(lanternCap);
  capGeo.dispose();

  const crownFinialY = L.lanternTopY + L.capH + L.finialH;
  const finialBall = makeMesh('buoy_finial_tip', rivetGeo, matBeacon, false);
  finialBall.position.set(0, crownFinialY - 0.012 * S, 0);
  towerGroup.add(finialBall);
  rivetGeo.dispose();

  addSocket('top_stack', animGroup, [0, crownFinialY, 0], [0, 0, 0], {
    accepts: ['vfx_status', 'prop_small']
  });
  addSocket('slot_1', animGroup, [0, L.skirtH * 0.52, L.rSkirtBot + 0.11 * S], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_2', animGroup, [0, L.platY, L.rPlat * 0.62], [0, 0, 0], {
    accepts: ['prop_small', 'tool']
  });

  addAutoCollider(baseGroup, {
    name: 'col_buoy_hull',
    type: 'capsule',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(towerGroup, {
    name: 'col_buoy_tower',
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
    alignMode: 'auto-bottom',
    rigMetrics: {}
  });
}