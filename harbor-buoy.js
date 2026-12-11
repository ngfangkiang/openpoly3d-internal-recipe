// Asset: harbor_buoy | Pack: fishing_cozy | OpenPoly3D V1.0 Recipe
// Maritime navigation buoy with G2 steel float hull, rubber fender, lattice tower,
// solar panel, access ladder, optional bronze fog bell + radar reflector, and Fresnel beacon.

export const meta = {
  id: 'harbor_buoy',
  name: 'Harbor Navigation Buoy',
  pack: 'fishing_cozy',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'water_or_floor',
    clearanceRadius: 0.95,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'navigation_beacon', 'night_luminaire', 'customizable_colorway'],
  sceneTags: ['harbor', 'buoy', 'maritime', 'navigation', 'beacon', 'coastal', 'lamp', 'fishing'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    beacon_fx: 'Center of the Fresnel lantern lens for pulsing light halos or fog VFX',
    top_stack: 'Top finial anchor for perched seabirds or signal pennants',
    slot_1: 'Front lower mooring shackle ring for anchor chains or tow lines'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'port_red',
      options: ['port_red', 'starboard_green', 'safe_water_yellow']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    towerHeight: {
      type: 'number',
      group: 'proportion',
      default: 1.65,
      min: 1.20,
      max: 2.20,
      step: 0.05
    },
    hasBellAndRadar: {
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
      label: 'Port Red Beacon Buoy',
      values: { colorway: 'port_red', accentColor: '', towerHeight: 1.65, hasBellAndRadar: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Channel Marker',
      values: { colorway: 'starboard_green', accentColor: '', towerHeight: 1.20, hasBellAndRadar: false, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Tall Offshore Warning Buoy',
      values: { colorway: 'safe_water_yellow', accentColor: '', towerHeight: 2.20, hasBellAndRadar: true, nightMode: false, scale: 1.30 }
    },
    night_or_state: {
      label: 'Night Fog Beacon Buoy',
      values: { colorway: 'port_red', accentColor: '#FF9E2C', towerHeight: 1.75, hasBellAndRadar: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Starboard Lighted Marker',
      values: { colorway: 'starboard_green', accentColor: '#00E5FF', towerHeight: 1.50, hasBellAndRadar: false, nightMode: false, scale: 1.10 }
    }
  },
  relatedAssets: [
    'wooden_harbor_dock_bollard',
    'coastal_life_ring_stand',
    'harbor_lantern_post',
    'weathered_wooden_rowboat'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, lodSeg,
    inferSpatialPropRoleProfile,
    makeGroup, makeMat, makeMesh, makeStrutBetween,
    makeLatheProfile, makeRoundedBox, makeBeveledExtrude, makeRecessedPanel,
    makeTaperedTube, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['port_red', 'starboard_green', 'safe_water_yellow'], 'port_red');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const towerHeight = clamp(options.towerHeight, 1.20, 2.20, 1.65);
  const hasBellAndRadar = options.hasBellAndRadar !== undefined ? Boolean(options.hasBellAndRadar) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, towerHeight, hasBellAndRadar, nightMode, scale: scaleVal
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
    port_red:          { hull: '#C93B4B', stripe: '#FFF6E5', iron: '#3A414A', brass: '#D4A24C', steel: '#B8C4D0', rubber: '#2B3038', beacon: '#FF5252', mark: '04' },
    starboard_green:   { hull: '#3B8C5A', stripe: '#FFF6E5', iron: '#363E47', brass: '#D4A24C', steel: '#C0CCD8', rubber: '#2B3038', beacon: '#3CE87A', mark: '07' },
    safe_water_yellow: { hull: '#E5A93B', stripe: '#3A414A', iron: '#2F3640', brass: '#C8963E', steel: '#B8C4D0', rubber: '#262B32', beacon: '#FF9E2C', mark: '12' }
  };
  const pal = PALETTES[colorway] || PALETTES.port_red;
  const beaconHex = resolveHex(accentColor, pal.beacon);

  const S = scaleVal;
  const skirtH = 0.18 * S;
  const hullBotY = skirtH;
  const hullH = 0.94 * S;
  const deckY = hullBotY + hullH;
  const rKeel = 0.56 * S;
  const rHull = 0.74 * S;
  const rDeck = 0.62 * S;
  const fenderY = hullBotY + hullH * 0.30;
  const rFender = rHull + 0.048 * S;
  const towerH = towerHeight * S;
  const galleryY = deckY + towerH;
  const rLegBot = 0.42 * S;
  const rLegTop = 0.25 * S;
  const rGallery = 0.36 * S;
  const galleryThick = 0.055 * S;
  const railH = 0.24 * S;
  const lanternBaseY = galleryY + galleryThick;
  const lanternCoreH = 0.26 * S;
  const rLantern = 0.145 * S;
  const lanternCapY = lanternBaseY + 0.08 * S + lanternCoreH;
  const radarCenterY = lanternCapY + 0.36 * S;
  const rBell = 0.14 * S;

  const L = strictLayout({
    S, skirtH, hullBotY, hullH, deckY, rKeel, rHull, rDeck,
    fenderY, rFender, towerH, galleryY, rLegBot, rLegTop,
    rGallery, galleryThick, railH, lanternBaseY, lanternCoreH,
    rLantern, lanternCapY, radarCenterY, rBell
  });

  const matHull = makeMat('mat_buoy_hull', 'primary_surface', {
    color: pal.hull, roughness: 0.46, metalness: 0.14,
    microTexture: true, microKind: 'panel_lines',
    weathering: roleProfile.weatheringPreset || 'subtle'
  });
  const matStripe = makeMat('mat_buoy_stripe', 'secondary_trim', {
    color: pal.stripe, roughness: 0.54, metalness: 0.06,
    weathering: 'subtle'
  });
  const matRubber = makeMat('mat_buoy_rubber', 'secondary_trim', {
    color: pal.rubber, roughness: 0.86, metalness: 0.02,
    microTexture: true, microKind: 'rubber'
  });
  const matIron = makeMat('mat_buoy_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.36, metalness: 0.54, hdrMetalness: 0.84,
    microTexture: true, microKind: 'metal'
  });
  const matBrass = makeMat('mat_buoy_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
  });
  const matSteel = makeMat('mat_buoy_steel', 'metal_hardware', {
    color: pal.steel, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.90
  });
  const matGlass = makeMat('mat_buoy_glass', 'glass_clear', {
    color: '#A8E2FF', roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.34, depthWrite: false, side: THREE.FrontSide
  });
  const matBeacon = makeMat('mat_buoy_beacon', 'emissive_core', {
    color: beaconHex, roughness: 0.14, metalness: 0.10,
    emissive: beaconHex, emissiveIntensity: nightMode ? 1.45 : 0.18,
    dayEmissive: beaconHex, dayEmissiveIntensity: 0.18,
    nightEmissive: beaconHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.port_red;
    const bHex = rHex(applied.accentColor, p.beacon);
    if (matByName.mat_buoy_hull) matByName.mat_buoy_hull.color.set(p.hull);
    if (matByName.mat_buoy_stripe) matByName.mat_buoy_stripe.color.set(p.stripe);
    if (matByName.mat_buoy_iron) matByName.mat_buoy_iron.color.set(p.iron);
    if (matByName.mat_buoy_brass) matByName.mat_buoy_brass.color.set(p.brass);
    if (matByName.mat_buoy_steel) matByName.mat_buoy_steel.color.set(p.steel);
    if (matByName.mat_buoy_beacon) {
      matByName.mat_buoy_beacon.color.set(bHex);
      setDayEmissive(matByName.mat_buoy_beacon, bHex, 0.18);
      setNightEmissive(matByName.mat_buoy_beacon, bHex, 1.45);
    }
  });

  const segMain = lodSeg(28, 16);
  const segSub = lodSeg(16, 10);

  // 1. Lower ballast keel skirt & mooring padeyes
  const keelGeo = makeLatheProfile([
    [0, 0],
    [L.rKeel * 0.94, 0],
    [L.rKeel, 0.025 * S],
    [L.rKeel * 0.96, L.skirtH * 0.65],
    [L.rHull * 0.90, L.skirtH + 0.02 * S],
    [0, L.skirtH + 0.02 * S]
  ], segMain);
  const keelMesh = markNamedPart(makeMesh('buoy_ballast_keel', keelGeo, matIron));
  animGroup.add(keelMesh);
  keelGeo.dispose();

  const gussetGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
    [0, 0], [0.16 * S, 0], [0.18 * S, 0.14 * S], [0.04 * S, 0.22 * S], [0, 0.20 * S]
  ], 0.036 * S, 0.006 * S, { axis: 'z', cornerRadius: 0.008 * S, bevelSegments: 1 }));
  for (let i = 0; i < 4; i++) {
    const ang = (i * Math.PI) / 2 + Math.PI / 4;
    const gusset = makeMesh(`keel_gusset_${i + 1}`, gussetGeo, matIron);
    gusset.position.set(Math.cos(ang) * (L.rKeel - 0.04 * S), 0.015 * S, Math.sin(ang) * (L.rKeel - 0.04 * S));
    gusset.rotation.y = -ang;
    animGroup.add(gusset);
  }
  gussetGeo.dispose();

  const shackleGeo = new THREE.TorusGeometry(0.068 * S, 0.018 * S, 8, 16);
  for (const [sIdx, sz] of [[1, 1], [2, -1]]) {
    const shackle = markNamedPart(makeMesh(`mooring_shackle_${sIdx}`, shackleGeo, matIron));
    shackle.rotation.y = Math.PI / 2;
    shackle.position.set(0, L.skirtH * 0.56, sz * (L.rKeel + 0.025 * S));
    animGroup.add(shackle);
  }
  shackleGeo.dispose();

  // 2. Primary G2 stylized steel float hull
  const hullGeo = makeLatheProfile([
    [0, L.hullBotY - 0.01 * S],
    [L.rHull * 0.86, L.hullBotY - 0.01 * S],
    [L.rHull * 0.98, L.hullBotY + L.hullH * 0.14],
    [L.rHull, L.hullBotY + L.hullH * 0.42],
    [L.rHull * 0.97, L.hullBotY + L.hullH * 0.72],
    [L.rDeck * 1.06, L.hullBotY + L.hullH * 0.90],
    [L.rDeck, L.deckY],
    [0, L.deckY]
  ], segMain);
  const hullMesh = markNamedPart(makeMesh('buoy_float_hull', hullGeo, matHull));
  animGroup.add(hullMesh);
  hullGeo.dispose();

  // Stepped contrasting stripe band (radially proud by +0.012*S to prevent Z-fighting)
  const stripeBotY = L.hullBotY + L.hullH * 0.54;
  const stripeTopY = L.hullBotY + L.hullH * 0.78;
  const stripeGeo = makeLatheProfile([
    [0, stripeBotY],
    [L.rHull * 0.985 + 0.012 * S, stripeBotY + 0.012 * S],
    [L.rHull * 0.968 + 0.014 * S, stripeTopY - 0.012 * S],
    [0, stripeTopY]
  ], segMain);
  const stripeMesh = markNamedPart(makeMesh('buoy_contrast_band', stripeGeo, matStripe));
  animGroup.add(stripeMesh);
  stripeGeo.dispose();

  // Rubber waterline fender bumper + steel clamp straps
  const fenderGeo = new THREE.TorusGeometry(L.rHull + 0.014 * S, 0.052 * S, 10, segMain);
  const fenderMesh = markNamedPart(makeMesh('buoy_rubber_fender', fenderGeo, matRubber));
  fenderMesh.rotation.x = Math.PI / 2;
  fenderMesh.position.y = L.fenderY;
  animGroup.add(fenderMesh);
  fenderGeo.dispose();

  const clampGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.052 * S, 0.135 * S, 0.055 * S, 0.008 * S, 1, 2.5));
  for (let i = 0; i < 8; i++) {
    const ang = (i * Math.PI * 2) / 8;
    const strap = makeMesh(`fender_clamp_${i + 1}`, clampGeo, matIron);
    strap.position.set(Math.sin(ang) * (L.rHull + 0.044 * S), L.fenderY, Math.cos(ang) * (L.rHull + 0.044 * S));
    strap.rotation.y = ang;
    animGroup.add(strap);
  }
  clampGeo.dispose();

  // Front & back stenciled maritime channel number decals
  const matNumberDecal = makeCanvasDecal('mat_buoy_number_decal', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.fillStyle = pal.hull;
    ctx2d.fillRect(8, 8, w - 16, h - 16);
    ctx2d.strokeStyle = pal.stripe;
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(14, 14, w - 28, h - 28);
    ctx2d.fillStyle = pal.stripe;
    ctx2d.font = 'bold 116px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText(pal.mark, w * 0.5, h * 0.53, w - 56);
  }, { width: 256, height: 192, roughness: 0.48, metalness: 0.08 });

  mountSurfaceDecal('buoy_number_front', stripeMesh, matNumberDecal, [0.30 * S, 0.20 * S], {
    face: '+z',
    surfaceOffset: 0.006 * S,
    conformToSurface: 'auto',
    parent: animGroup
  });
  mountSurfaceDecal('buoy_number_back', stripeMesh, matNumberDecal, [0.30 * S, 0.20 * S], {
    face: '-z',
    surfaceOffset: 0.006 * S,
    conformToSurface: 'auto',
    parent: animGroup
  });

  // 3. Upper deck coaming, bolted flange, asymmetric inspection hatch & lifting padeyes
  const deckRimGeo = makeLatheProfile([
    [0, L.deckY - 0.015 * S],
    [L.rDeck + 0.028 * S, L.deckY - 0.015 * S],
    [L.rDeck + 0.032 * S, L.deckY + 0.038 * S],
    [L.rDeck - 0.018 * S, L.deckY + 0.044 * S],
    [0, L.deckY + 0.032 * S]
  ], segMain);
  const deckRim = markNamedPart(makeMesh('buoy_deck_coaming', deckRimGeo, matIron));
  animGroup.add(deckRim);
  deckRimGeo.dispose();

  const rivetGeo = new THREE.SphereGeometry(0.014 * S, 8, 6);
  for (let i = 0; i < 12; i++) {
    const ang = (i * Math.PI * 2) / 12;
    const bolt = makeMesh(`deck_bolt_${i + 1}`, rivetGeo, matBrass);
    bolt.position.set(Math.cos(ang) * (L.rDeck - 0.025 * S), L.deckY + 0.044 * S, Math.sin(ang) * (L.rDeck - 0.025 * S));
    animGroup.add(bolt);
  }
  rivetGeo.dispose();

  // Asymmetric circular inspection hatch on rear-left deck
  const hatchX = 0.24 * S;
  const hatchZ = -0.22 * S;
  const hatchGeo = makeLatheProfile([
    [0, 0], [0.135 * S, 0], [0.140 * S, 0.032 * S], [0.115 * S, 0.052 * S], [0, 0.056 * S]
  ], segSub);
  const hatchMesh = markNamedPart(makeMesh('deck_inspection_hatch', hatchGeo, matBrass));
  hatchMesh.position.set(hatchX, L.deckY + 0.022 * S, hatchZ);
  animGroup.add(hatchMesh);
  hatchGeo.dispose();

  const wheelGeo = new THREE.TorusGeometry(0.055 * S, 0.011 * S, 8, 14);
  const hatchWheel = makeMesh('hatch_dog_wheel', wheelGeo, matIron);
  hatchWheel.rotation.x = Math.PI / 2;
  hatchWheel.position.set(hatchX, L.deckY + 0.088 * S, hatchZ);
  animGroup.add(hatchWheel);
  wheelGeo.dispose();
  makeStrutBetween('hatch_stem', [hatchX, L.deckY + 0.045 * S, hatchZ], [hatchX, L.deckY + 0.092 * S, hatchZ], 0.014 * S, matIron, { embed: 0.008 * S, parent: animGroup });

  // Deck lifting padeyes
  const padeyeGeo = new THREE.TorusGeometry(0.046 * S, 0.013 * S, 8, 14);
  for (const [pIdx, sx] of [[1, -1], [2, 1]]) {
    const eye = makeMesh(`deck_padeye_${pIdx}`, padeyeGeo, matIron);
    eye.position.set(sx * (L.rDeck - 0.05 * S), L.deckY + 0.068 * S, 0);
    animGroup.add(eye);
  }
  padeyeGeo.dispose();

  // 4. Lattice steel mast tower (4 corner legs, horizontal collar rings, offset X-braces)
  const legAngles = [Math.PI * 0.25, Math.PI * 0.75, Math.PI * 1.25, Math.PI * 1.75];
  const botPts = [];
  const midPts = [];
  const topPts = [];
  const midY = L.deckY + L.towerH * 0.48;
  const rLegMid = L.rLegBot * 0.52 + L.rLegTop * 0.48;

  for (let i = 0; i < 4; i++) {
    const a = legAngles[i];
    const pBot = [Math.cos(a) * L.rLegBot, L.deckY + 0.025 * S, Math.sin(a) * L.rLegBot];
    const pMid = [Math.cos(a) * rLegMid, midY, Math.sin(a) * rLegMid];
    const pTop = [Math.cos(a) * L.rLegTop, L.galleryY + 0.01 * S, Math.sin(a) * L.rLegTop];
    botPts.push(pBot);
    midPts.push(pMid);
    topPts.push(pTop);

    const leg = markNamedPart(makeStrutBetween(`tower_leg_${i + 1}`, pBot, pTop, [0.030 * S, 0.024 * S], matHull, {
      embed: 0.025 * S, radialSeg: 10, parent: animGroup
    }));
    const footFlange = makeMesh(`leg_flange_${i + 1}`, makeRoundedBox(0.11 * S, 0.032 * S, 0.11 * S, 0.008 * S, 1, 2.4), matIron);
    footFlange.position.set(pBot[0], L.deckY + 0.042 * S, pBot[2]);
    footFlange.rotation.y = -a;
    animGroup.add(footFlange);
    void leg;
  }

  // Horizontal mid-ring + offset diagonal X-braces (radial offset prevents coplanar Z-fighting)
  for (let i = 0; i < 4; i++) {
    const j = (i + 1) % 4;
    makeStrutBetween(`tower_mid_bar_${i + 1}`, midPts[i], midPts[j], 0.018 * S, matIron, {
      embed: 0.016 * S, radialSeg: 8, parent: animGroup
    });

    const outAng = (legAngles[i] + legAngles[j]) * 0.5 + (i === 3 ? Math.PI : 0);
    const ox = Math.cos(outAng) * 0.010 * S;
    const oz = Math.sin(outAng) * 0.010 * S;

    // Lower bay X-braces
    makeStrutBetween(`tower_xbrace_low_a_${i + 1}`,
      [botPts[i][0] + ox, botPts[i][1] + 0.04 * S, botPts[i][2] + oz],
      [midPts[j][0] + ox, midPts[j][1], midPts[j][2] + oz],
      0.012 * S, matIron, { embed: 0.014 * S, radialSeg: 8, parent: animGroup });
    makeStrutBetween(`tower_xbrace_low_b_${i + 1}`,
      [botPts[j][0] - ox, botPts[j][1] + 0.04 * S, botPts[j][2] - oz],
      [midPts[i][0] - ox, midPts[i][1], midPts[i][2] - oz],
      0.012 * S, matIron, { embed: 0.014 * S, radialSeg: 8, parent: animGroup });

    // Upper bay X-braces
    makeStrutBetween(`tower_xbrace_hi_a_${i + 1}`,
      [midPts[i][0] + ox, midPts[i][1], midPts[i][2] + oz],
      [topPts[j][0] + ox, topPts[j][1] - 0.02 * S, topPts[j][2] + oz],
      0.011 * S, matIron, { embed: 0.014 * S, radialSeg: 8, parent: animGroup });
    makeStrutBetween(`tower_xbrace_hi_b_${i + 1}`,
      [midPts[j][0] - ox, midPts[j][1], midPts[j][2] - oz],
      [topPts[i][0] - ox, topPts[i][1] - 0.02 * S, topPts[i][2] - oz],
      0.011 * S, matIron, { embed: 0.014 * S, radialSeg: 8, parent: animGroup });
  }

  // 5. Asymmetric climbing access ladder on -X side
  const ladBotX = -(L.rLegBot * 0.72 + 0.055 * S);
  const ladTopX = -(L.rLegTop * 0.72 + 0.055 * S);
  const ladHalfW = 0.105 * S;
  const ladBotY = L.deckY + 0.05 * S;
  const ladTopY = L.galleryY + 0.04 * S;

  for (const [rIdx, sz] of [[1, -1], [2, 1]]) {
    makeStrutBetween(`ladder_rail_${rIdx}`,
      [ladBotX, ladBotY, sz * ladHalfW],
      [ladTopX, ladTopY, sz * ladHalfW],
      0.013 * S, matSteel, { embed: 0.018 * S, radialSeg: 8, parent: animGroup });
    // Stand-off brackets tying ladder rails to tower frame
    for (const frac of [0.22, 0.76]) {
      const ly = ladBotY + (ladTopY - ladBotY) * frac;
      const lx = ladBotX + (ladTopX - ladBotX) * frac;
      makeStrutBetween(`ladder_bracket_${rIdx}_${frac > 0.5 ? 't' : 'b'}`,
        [lx, ly, sz * ladHalfW],
        [lx + 0.095 * S, ly, sz * ladHalfW],
        0.010 * S, matIron, { embed: 0.014 * S, radialSeg: 6, parent: animGroup });
    }
  }
  const rungCount = 5;
  for (let r = 0; r < rungCount; r++) {
    const t = (r + 0.5) / rungCount;
    const ry = ladBotY + (ladTopY - ladBotY) * t;
    const rx = ladBotX + (ladTopX - ladBotX) * t;
    makeStrutBetween(`ladder_rung_${r + 1}`,
      [rx, ry, -ladHalfW],
      [rx, ry, ladHalfW],
      0.010 * S, matSteel, { embed: 0.012 * S, radialSeg: 6, parent: animGroup });
  }

  // 6. Asymmetric tilted solar charging panel + conduit on +X side
  const solarY = L.deckY + L.towerH * 0.58;
  const solarX = (L.rLegBot * 0.42 + L.rLegTop * 0.58) * 0.72 + 0.145 * S;
  const solarGroup = markNamedPart(makeGroup('solar_panel_unit'));
  solarGroup.position.set(solarX, solarY, 0);
  solarGroup.rotation.z = -0.44;
  animGroup.add(solarGroup);

  const solarFrameGeo = makeRecessedPanel(0.036 * S, 0.36 * S, 0.42 * S, 0.024 * S, 0.014 * S, 0.006 * S, { upAxis: '+x' });
  const solarFrame = makeMesh('solar_panel_frame', solarFrameGeo, matSteel);
  solarGroup.add(solarFrame);
  solarFrameGeo.dispose();

  const matSolarDecal = makeCanvasDecal('mat_buoy_solar_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#182A4A';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#6FA8DC';
    ctx2d.lineWidth = 4;
    for (let cx = 1; cx < 4; cx++) {
      ctx2d.beginPath();
      ctx2d.moveTo((w * cx) / 4, 0);
      ctx2d.lineTo((w * cx) / 4, h);
      ctx2d.stroke();
    }
    for (let cy = 1; cy < 6; cy++) {
      ctx2d.beginPath();
      ctx2d.moveTo(0, (h * cy) / 6);
      ctx2d.lineTo(w, (h * cy) / 6);
      ctx2d.stroke();
    }
    ctx2d.strokeStyle = '#A8D0F0';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(4, 4, w - 8, h - 8);
  }, { width: 256, height: 256, roughness: 0.18, metalness: 0.28, transparent: false });

  mountSurfaceDecal('solar_cell_grid', solarFrame, matSolarDecal, [0.36 * S, 0.30 * S], {
    face: '+x',
    insideRecess: true,
    recessDepth: 0.010 * S,
    parent: solarGroup
  });

  // Solar mount struts + curved power conduit to lantern gallery
  for (const [mIdx, sz] of [[1, -0.10 * S], [2, 0.10 * S]]) {
    makeStrutBetween(`solar_mount_arm_${mIdx}`,
      [solarX - 0.16 * S, solarY - 0.04 * S, sz],
      [solarX - 0.01 * S, solarY, sz],
      0.012 * S, matIron, { embed: 0.018 * S, radialSeg: 8, parent: animGroup });
  }
  const conduitGeo = makeTaperedTube([
    [solarX - 0.02 * S, solarY + 0.05 * S, 0],
    [solarX - 0.07 * S, solarY + 0.24 * S, 0.03 * S],
    [L.rLegTop * 0.72, L.galleryY - 0.04 * S, 0.02 * S],
    [L.rLegTop * 0.55, L.galleryY + 0.02 * S, 0]
  ], 0.012 * S, 12, 8);
  const conduitMesh = makeMesh('solar_power_conduit', conduitGeo, matRubber);
  animGroup.add(conduitMesh);
  conduitGeo.dispose();

  // 7. Upper lantern gallery platform & safety handrail
  const galleryGeo = makeLatheProfile([
    [0, L.galleryY - 0.01 * S],
    [L.rGallery * 0.88, L.galleryY - 0.01 * S],
    [L.rGallery, L.galleryY + L.galleryThick * 0.45],
    [L.rGallery, L.galleryY + L.galleryThick],
    [0, L.galleryY + L.galleryThick]
  ], segMain);
  const galleryMesh = markNamedPart(makeMesh('buoy_lantern_gallery', galleryGeo, matIron));
  animGroup.add(galleryMesh);
  galleryGeo.dispose();

  const railGeo = new THREE.TorusGeometry(L.rGallery - 0.022 * S, 0.012 * S, 8, segMain);
  const railMesh = markNamedPart(makeMesh('gallery_handrail', railGeo, matSteel));
  railMesh.rotation.x = Math.PI / 2;
  railMesh.position.y = L.galleryY + L.galleryThick + L.railH;
  animGroup.add(railMesh);
  railGeo.dispose();

  for (let i = 0; i < 8; i++) {
    const ang = (i * Math.PI * 2) / 8;
    const px = Math.cos(ang) * (L.rGallery - 0.022 * S);
    const pz = Math.sin(ang) * (L.rGallery - 0.022 * S);
    makeStrutBetween(`gallery_stanchion_${i + 1}`,
      [px, L.galleryY + L.galleryThick - 0.008 * S, pz],
      [px, L.galleryY + L.galleryThick + L.railH, pz],
      0.010 * S, matSteel, { embed: 0.012 * S, radialSeg: 6, parent: animGroup });
  }

  // 8. Fresnel beacon lantern housing (beacon_core)
  const beaconCore = markNamedPart(makeGroup('beacon_core'));
  animGroup.add(beaconCore);

  const pedGeo = makeLatheProfile([
    [0, L.lanternBaseY - 0.01 * S],
    [L.rLantern * 1.24, L.lanternBaseY - 0.01 * S],
    [L.rLantern * 1.18, L.lanternBaseY + 0.045 * S],
    [L.rLantern * 1.04, L.lanternBaseY + 0.085 * S],
    [0, L.lanternBaseY + 0.085 * S]
  ], segSub);
  const pedMesh = makeMesh('lantern_pedestal', pedGeo, matIron);
  beaconCore.add(pedMesh);
  pedGeo.dispose();

  // Inner ribbed Fresnel emissive lens core
  const lensY0 = L.lanternBaseY + 0.075 * S;
  const lensY1 = L.lanternCapY + 0.01 * S;
  const lensMidY = (lensY0 + lensY1) * 0.5;
  const coreGeo = makeLatheProfile([
    [0, lensY0],
    [L.rLantern * 0.62, lensY0],
    [L.rLantern * 0.72, lensY0 + L.lanternCoreH * 0.25],
    [L.rLantern * 0.80, lensMidY],
    [L.rLantern * 0.72, lensY1 - L.lanternCoreH * 0.25],
    [L.rLantern * 0.60, lensY1],
    [0, lensY1]
  ], segSub);
  const coreMesh = markNamedPart(makeMesh('fresnel_lens_core', coreGeo, matBeacon, false));
  beaconCore.add(coreMesh);
  coreGeo.dispose();

  // Outer clear protective lantern glass cylinder
  const glassGeo = makeLatheProfile([
    [0, lensY0],
    [L.rLantern, lensY0],
    [L.rLantern, lensY1],
    [0, lensY1]
  ], segSub);
  const glassMesh = markNamedPart(makeMesh('lantern_glass_dome', glassGeo, matGlass, false));
  beaconCore.add(glassMesh);
  glassGeo.dispose();

  // 4 brass lantern cage bars
  for (let i = 0; i < 4; i++) {
    const ang = (i * Math.PI) / 2 + Math.PI / 4;
    const bx = Math.cos(ang) * (L.rLantern + 0.016 * S);
    const bz = Math.sin(ang) * (L.rLantern + 0.016 * S);
    makeStrutBetween(`lantern_cage_bar_${i + 1}`,
      [bx, L.lanternBaseY + 0.05 * S, bz],
      [bx, L.lanternCapY + 0.03 * S, bz],
      0.010 * S, matBrass, { embed: 0.014 * S, radialSeg: 6, parent: beaconCore });
  }

  // Domed ventilator hood cap + top finial
  const capGeo = makeLatheProfile([
    [0, L.lanternCapY - 0.01 * S],
    [L.rLantern * 1.26, L.lanternCapY - 0.01 * S],
    [L.rLantern * 1.20, L.lanternCapY + 0.045 * S],
    [L.rLantern * 0.82, L.lanternCapY + 0.115 * S],
    [L.rLantern * 0.36, L.lanternCapY + 0.145 * S],
    [0, L.lanternCapY + 0.165 * S]
  ], segSub);
  const capMesh = markNamedPart(makeMesh('lantern_hood_cap', capGeo, matHull));
  beaconCore.add(capMesh);
  capGeo.dispose();

  // 9. Optional bronze fog bell + octahedral radar reflector (structure knob)
  let topSocketY = L.lanternCapY + 0.18 * S;
  if (hasBellAndRadar) {
    // Suspended cast-brass fog bell inside upper tower bay
    const bellTopY = L.galleryY - 0.045 * S;
    makeStrutBetween('bell_yoke_bar',
      [-L.rLegTop * 0.88, bellTopY, 0],
      [L.rLegTop * 0.88, bellTopY, 0],
      0.014 * S, matIron, { embed: 0.02 * S, radialSeg: 8, parent: animGroup });

    const bellH = 0.24 * S;
    const bellGeo = makeLatheProfile([
      [0, bellTopY],
      [0.036 * S, bellTopY],
      [0.042 * S, bellTopY - 0.03 * S],
      [L.rBell * 0.56, bellTopY - 0.07 * S],
      [L.rBell * 0.72, bellTopY - 0.15 * S],
      [L.rBell, bellTopY - bellH],
      [L.rBell * 0.86, bellTopY - bellH],
      [L.rBell * 0.58, bellTopY - 0.14 * S],
      [0, bellTopY - 0.06 * S]
    ], segSub);
    const bellMesh = markNamedPart(makeMesh('fog_bell_bronze', bellGeo, matBrass));
    animGroup.add(bellMesh);
    bellGeo.dispose();

    const clapperBall = makeMesh('fog_bell_clapper', new THREE.SphereGeometry(0.034 * S, 10, 8), matIron);
    clapperBall.position.set(0, bellTopY - bellH - 0.012 * S, 0);
    animGroup.add(clapperBall);
    makeStrutBetween('bell_clapper_rod',
      [0, bellTopY - 0.04 * S, 0],
      [0, bellTopY - bellH - 0.012 * S, 0],
      0.008 * S, matIron, { embed: 0.01 * S, radialSeg: 6, parent: animGroup });

    // Octahedral radar reflector mounted above lantern cap
    const mastTopY = L.radarCenterY + 0.19 * S;
    makeStrutBetween('radar_mast_post',
      [0, L.lanternCapY + 0.12 * S, 0],
      [0, mastTopY, 0],
      0.018 * S, matIron, { embed: 0.02 * S, radialSeg: 8, parent: beaconCore });

    const rVane = 0.175 * S;
    const vaneGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
      [0, rVane], [rVane, 0], [0, -rVane], [-rVane, 0]
    ], 0.014 * S, 0.003 * S, { axis: 'z', cornerRadius: 0.008 * S, bevelSegments: 1 }));

    const vaneZ = markNamedPart(makeMesh('radar_reflector_z', vaneGeo, matSteel));
    vaneZ.position.set(0, L.radarCenterY, 0);
    beaconCore.add(vaneZ);

    const vaneX = makeMesh('radar_reflector_x', vaneGeo, matSteel);
    vaneX.rotation.y = Math.PI / 2;
    vaneX.position.set(0, L.radarCenterY, 0);
    beaconCore.add(vaneX);

    const vaneY = makeMesh('radar_reflector_y', vaneGeo, matSteel);
    vaneY.rotation.x = Math.PI / 2;
    vaneY.position.set(0, L.radarCenterY, 0);
    beaconCore.add(vaneY);
    vaneGeo.dispose();

    const hubCollar = makeMesh('radar_hub_collar', new THREE.SphereGeometry(0.036 * S, 10, 8), matBrass);
    hubCollar.position.set(0, L.radarCenterY, 0);
    beaconCore.add(hubCollar);

    topSocketY = mastTopY + 0.01 * S;
  } else {
    // Clean lightning spire finial when radar reflector is omitted
    const spireTopY = L.lanternCapY + 0.34 * S;
    makeStrutBetween('lantern_finial_spire',
      [0, L.lanternCapY + 0.12 * S, 0],
      [0, spireTopY, 0],
      [0.016 * S, 0.006 * S], matBrass, { embed: 0.016 * S, radialSeg: 8, parent: beaconCore });
    const finialOrb = makeMesh('lantern_finial_orb', new THREE.SphereGeometry(0.024 * S, 10, 8), matBrass);
    finialOrb.position.set(0, spireTopY, 0);
    beaconCore.add(finialOrb);
    topSocketY = spireTopY + 0.024 * S;
  }

  // 10. Sockets & analytical colliders
  addSocket('beacon_fx', beaconCore, [0, lensMidY, 0], [0, 0, 0], {
    accepts: ['vfx_status', 'vfx_impact']
  });
  addSocket('top_stack', beaconCore, [0, topSocketY, 0], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });
  addSocket('slot_1', animGroup, [0, L.skirtH * 0.56, L.rKeel + 0.095 * S], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider([keelMesh, hullMesh, fenderMesh], {
    name: 'col_buoy_hull',
    type: 'capsule',
    parentNode: animGroup,
    axis: 'y',
    layer: 'prop'
  });
  addAutoCollider([galleryMesh, beaconCore], {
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