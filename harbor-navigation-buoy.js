// Asset: harbor_navigation_buoy | Pack: lighting_lamps | OpenPoly3D V1.0 Recipe
// Sculpted maritime navigation buoy with watertight lathe float hull, 4-leg lattice tower,
// rotating Fresnel beacon core, optional fog bell + solar wings, and radar reflector.

export const meta = {
  id: 'harbor_navigation_buoy',
  name: 'Harbor Navigation Buoy',
  pack: 'lighting_lamps',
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
  affordances: ['placeable_floor', 'navigational_beacon', 'night_luminaire', 'customizable_colorway'],
  sceneTags: ['harbor', 'buoy', 'maritime', 'beacon', 'lantern', 'port', 'nautical', 'lamp'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    vfx_beacon: 'Center of the rotating Fresnel lantern core for beacon flare or fog halo VFX',
    top_stack: 'Apex finial mount for perched seabirds or weather sensors',
    mooring_port: 'Lower hull mooring shackle anchor for chains or tether ropes'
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
      default: 2.85,
      min: 2.20,
      max: 3.60,
      step: 0.15
    },
    hasSolarAndBell: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasRadarReflector: {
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
      min: 0.8,
      max: 1.25,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Port Red Channel Buoy',
      values: { colorway: 'port_red', accentColor: '', towerHeight: 2.85, hasSolarAndBell: true, hasRadarReflector: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Starboard Marker',
      values: { colorway: 'starboard_green', accentColor: '', towerHeight: 2.20, hasSolarAndBell: false, hasRadarReflector: false, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Grand Offshore Hazard Buoy',
      values: { colorway: 'safe_water_yellow', accentColor: '', towerHeight: 3.55, hasSolarAndBell: true, hasRadarReflector: true, nightMode: false, scale: 1.18 }
    },
    night_or_state: {
      label: 'Night Harbor Beacon',
      values: { colorway: 'port_red', accentColor: '#FF9E2C', towerHeight: 3.00, hasSolarAndBell: true, hasRadarReflector: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Tall Starboard Radar Buoy',
      values: { colorway: 'starboard_green', accentColor: '#00E5FF', towerHeight: 2.65, hasSolarAndBell: false, hasRadarReflector: true, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'harbor_mooring_bollard',
    'coastal_dock_lantern',
    'wooden_pier_piling',
    'maritime_life_ring_post'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['port_red', 'starboard_green', 'safe_water_yellow'], 'port_red');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const towerHeight = clamp(options.towerHeight, 2.20, 3.60, 2.85);
  const hasSolarAndBell = options.hasSolarAndBell !== undefined ? Boolean(options.hasSolarAndBell) : true;
  const hasRadarReflector = options.hasRadarReflector !== undefined ? Boolean(options.hasRadarReflector) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.8, 1.25, 1.0);

  setAppliedOptions({
    colorway, accentColor, towerHeight, hasSolarAndBell, hasRadarReflector, nightMode, scale: scaleVal
  });

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
  });

  const PALETTES = {
    port_red:          { hull: '#C93B4B', stripe: '#FFF6E5', iron: '#353C46', rubber: '#262A30', brass: '#D4A24C', glow: '#FF4B4B', code: 'CH-04' },
    starboard_green:   { hull: '#2E7D52', stripe: '#F4EFE0', iron: '#343C44', rubber: '#24292E', brass: '#D9AA52', glow: '#38E892', code: 'SB-12' },
    safe_water_yellow: { hull: '#E5AE2C', stripe: '#2D333D', iron: '#303640', rubber: '#23272D', brass: '#B8C4D0', glow: '#FF9E2C', code: 'HZ-07' }
  };
  const pal = PALETTES[colorway] || PALETTES.port_red;
  const beaconHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const totalH = towerHeight * S;
  const keelH = 0.24 * S;
  const hullH = 0.62 * S;
  const hullTopY = keelH + hullH;
  const rKeel = 0.44 * S;
  const rHull = 0.68 * S;
  const rDeck = 0.56 * S;
  const rLegBot = 0.40 * S;
  const rLegTop = 0.24 * S;
  const galleryH = 0.08 * S;
  const lanternBaseH = 0.14 * S;
  const lanternGlassH = 0.34 * S;
  const lanternCapH = 0.14 * S;
  const radarH = hasRadarReflector ? 0.34 * S : 0.10 * S;
  const galleryY = Math.max(hullTopY + 0.65 * S, totalH - lanternBaseH - lanternGlassH - lanternCapH - radarH);
  const rGallery = 0.36 * S;
  const lanternBaseY = galleryY + galleryH;
  const lanternMidY = lanternBaseY + lanternBaseH + lanternGlassH * 0.5;
  const lanternTopY = lanternBaseY + lanternBaseH + lanternGlassH;
  const rLantern = 0.17 * S;
  const rBeacon = 0.095 * S;
  const rBell = 0.15 * S;
  const topSocketY = lanternTopY + lanternCapH + radarH;

  const L = strictLayout({
    S, totalH, keelH, hullH, hullTopY, rKeel, rHull, rDeck,
    rLegBot, rLegTop, galleryY, galleryH, rGallery,
    lanternBaseY, lanternBaseH, lanternGlassH, lanternMidY, lanternTopY, lanternCapH,
    rLantern, rBeacon, rBell, radarH, topSocketY, hasSolarAndBell, hasRadarReflector
  });

  const matHull = makeMat('mat_buoy_hull', 'primary_surface', {
    color: pal.hull, roughness: 0.44, metalness: 0.08,
    microKind: 'panel_lines', weathering: roleProfile.weatheringPreset || 'subtle'
  });
  const matStripe = makeMat('mat_buoy_trim', 'secondary_trim', {
    color: pal.stripe, roughness: 0.48, metalness: 0.04
  });
  const matIron = makeMat('mat_buoy_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.52, metalness: 0.46, hdrMetalness: 0.78, weathering: 'subtle'
  });
  const matRubber = makeMat('mat_buoy_rubber', 'stone_mineral', {
    color: pal.rubber, roughness: 0.88, metalness: 0.02, microKind: 'rubber'
  });
  const matBrass = makeMat('mat_buoy_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
  });
  const matReflector = makeMat('mat_buoy_reflector', 'metal_hardware', {
    color: '#D4DCE6', roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92, aoAxis: 'radial_y'
  });
  const matGlass = makeMat('mat_buoy_glass', 'glass_clear', {
    color: '#AEE4FA', roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.38, depthWrite: false, side: THREE.FrontSide
  });
  const matBeacon = makeMat('mat_buoy_beacon', 'emissive_core', {
    color: beaconHex, roughness: 0.14, metalness: 0.10,
    emissive: beaconHex, emissiveIntensity: nightMode ? 1.65 : 0.28,
    dayEmissive: beaconHex, dayEmissiveIntensity: 0.28,
    nightEmissive: beaconHex, nightEmissiveIntensity: 1.65,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.port_red;
    const bHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_buoy_hull) matByName.mat_buoy_hull.color.set(p.hull);
    if (matByName.mat_buoy_trim) matByName.mat_buoy_trim.color.set(p.stripe);
    if (matByName.mat_buoy_iron) matByName.mat_buoy_iron.color.set(p.iron);
    if (matByName.mat_buoy_rubber) matByName.mat_buoy_rubber.color.set(p.rubber);
    if (matByName.mat_buoy_brass) matByName.mat_buoy_brass.color.set(p.brass);
    if (matByName.mat_buoy_beacon) {
      matByName.mat_buoy_beacon.color.set(bHex);
      setDayEmissive(matByName.mat_buoy_beacon, bHex, 0.28);
      setNightEmissive(matByName.mat_buoy_beacon, bHex, 1.65);
    }
  });

  // 1. Watertight Keel Plinth & Sculpted Buoy Float Hull
  const keelGeo = makeLatheProfile([
    [0, 0],
    [L.rKeel * 0.92, 0],
    [L.rKeel, 0.04 * S],
    [L.rKeel * 0.98, L.keelH * 0.72],
    [L.rHull * 0.82, L.keelH + 0.03 * S],
    [0, L.keelH + 0.03 * S]
  ], 20);
  const keelMesh = markNamedPart(makeMesh('buoy_keel_skirt', keelGeo, matIron));
  animGroup.add(keelMesh);
  keelGeo.dispose();

  const hullGeo = makeLatheProfile([
    [0, L.keelH],
    [L.rHull * 0.78, L.keelH],
    [L.rHull * 0.96, L.keelH + L.hullH * 0.24],
    [L.rHull, L.keelH + L.hullH * 0.52],
    [L.rHull * 0.96, L.keelH + L.hullH * 0.78],
    [L.rDeck + 0.05 * S, L.hullTopY - 0.04 * S],
    [L.rDeck, L.hullTopY],
    [0, L.hullTopY]
  ], 24);
  const hullMesh = markNamedPart(makeMesh('buoy_float_hull', hullGeo, matHull));
  animGroup.add(hullMesh);
  hullGeo.dispose();

  // Heavy rubber bumper ring around hull equator
  const fenderGeo = new THREE.TorusGeometry(L.rHull + 0.015 * S, 0.058 * S, 10, 24);
  fenderGeo.rotateX(Math.PI * 0.5);
  const fenderMesh = markNamedPart(makeMesh('buoy_fender_ring', fenderGeo, matRubber));
  fenderMesh.position.set(0, L.keelH + L.hullH * 0.50, 0);
  animGroup.add(fenderMesh);
  fenderGeo.dispose();

  // Contrasting upper visibility stripe ring
  const stripeGeo = new THREE.TorusGeometry(L.rHull * 0.945, 0.024 * S, 8, 24);
  stripeGeo.rotateX(Math.PI * 0.5);
  const stripeMesh = makeMesh('buoy_stripe_band', stripeGeo, matStripe);
  stripeMesh.position.set(0, L.keelH + L.hullH * 0.80, 0);
  animGroup.add(stripeMesh);
  stripeGeo.dispose();

  // Upper anti-slip deck plate
  const deckGeo = makeLatheProfile([
    [0, L.hullTopY - 0.015 * S],
    [L.rDeck - 0.02 * S, L.hullTopY - 0.015 * S],
    [L.rDeck - 0.02 * S, L.hullTopY + 0.032 * S],
    [L.rDeck - 0.055 * S, L.hullTopY + 0.048 * S],
    [0, L.hullTopY + 0.048 * S]
  ], 20);
  const deckMesh = markNamedPart(makeMesh('buoy_deck_plate', deckGeo, matIron));
  animGroup.add(deckMesh);
  deckGeo.dispose();

  // Chunky 1.5x domed brass hull rivets + 4 deck lifting padeyes
  const rivetGeo = new THREE.SphereGeometry(0.018 * S, 8, 6);
  for (let i = 0; i < 8; i++) {
    const ang = (i / 8) * Math.PI * 2 + Math.PI / 8;
    const rv = makeMesh(`buoy_hull_rivet_${i + 1}`, rivetGeo, matBrass);
    rv.position.set(Math.cos(ang) * (L.rDeck - 0.008 * S), L.hullTopY + 0.012 * S, Math.sin(ang) * (L.rDeck - 0.008 * S));
    animGroup.add(rv);
  }
  rivetGeo.dispose();

  const padeyeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.095 * S, 0.065 * S, 0.095 * S, 0.014 * S, 1, 2.6));
  const legAngles = [Math.PI * 0.25, Math.PI * 0.75, Math.PI * 1.25, Math.PI * 1.75];
  for (let i = 0; i < 4; i++) {
    const ang = legAngles[i];
    const pad = makeMesh(`buoy_padeye_${i + 1}`, padeyeGeo, matIron);
    pad.position.set(Math.cos(ang) * L.rLegBot, L.hullTopY + 0.055 * S, Math.sin(ang) * L.rLegBot);
    pad.rotation.y = -ang;
    animGroup.add(pad);
  }
  padeyeGeo.dispose();

  // Asymmetric mooring shackle & ring on front-right keel skirt
  const shackleLug = makeMesh('buoy_mooring_lug', bakeConvexEdgeHighlight(makeRoundedBox(0.075 * S, 0.095 * S, 0.095 * S, 0.014 * S, 1, 2.5)), matIron);
  shackleLug.position.set(-L.rKeel * 0.22, L.keelH * 0.56, L.rKeel * 0.94);
  animGroup.add(shackleLug);
  const shackleRing = makeMesh('buoy_mooring_ring', new THREE.TorusGeometry(0.068 * S, 0.018 * S, 8, 16), matBrass);
  shackleRing.position.set(-L.rKeel * 0.22, L.keelH * 0.44, L.rKeel * 1.02);
  shackleRing.rotation.x = 0.24;
  animGroup.add(shackleRing);

  // 2. 4-Leg Tapered Lattice Tower & Cross-Braces
  const towerBotY = L.hullTopY + 0.06 * S;
  const towerTopY = L.galleryY + 0.02 * S;
  const towerMidY = (towerBotY + towerTopY) * 0.5;
  const rLegMid = (L.rLegBot + L.rLegTop) * 0.5;

  const botPts = [];
  const midPts = [];
  const topPts = [];
  for (let i = 0; i < 4; i++) {
    const ang = legAngles[i];
    const bp = [Math.cos(ang) * L.rLegBot, towerBotY, Math.sin(ang) * L.rLegBot];
    const mp = [Math.cos(ang) * rLegMid, towerMidY, Math.sin(ang) * rLegMid];
    const tp = [Math.cos(ang) * L.rLegTop, towerTopY, Math.sin(ang) * L.rLegTop];
    botPts.push(bp);
    midPts.push(mp);
    topPts.push(tp);
    makeStrutBetween(`buoy_tower_leg_${i + 1}`, bp, tp, [0.036 * S, 0.028 * S], matHull, {
      embed: 0.025 * S, radialSeg: 8, parent: animGroup
    });
  }

  // Horizontal mid-tower collar ring
  const midRingGeo = new THREE.TorusGeometry(rLegMid * 0.96, 0.022 * S, 8, 20);
  midRingGeo.rotateX(Math.PI * 0.5);
  const midRing = makeMesh('buoy_mid_ring', midRingGeo, matStripe);
  midRing.position.set(0, towerMidY, 0);
  animGroup.add(midRing);
  midRingGeo.dispose();

  // Diagonal X-braces on all 4 faces (radially offset by ±0.010*S to prevent crossing Z-fighting)
  for (let i = 0; i < 4; i++) {
    const j = (i + 1) % 4;
    const nx = (botPts[i][0] + botPts[j][0]) * 0.5;
    const nz = (botPts[i][2] + botPts[j][2]) * 0.5;
    const nLen = Math.hypot(nx, nz) || 1;
    const ox = (nx / nLen) * 0.010 * S;
    const oz = (nz / nLen) * 0.010 * S;

    const a1 = [botPts[i][0] + ox, botPts[i][1] + 0.05 * S, botPts[i][2] + oz];
    const b1 = [midPts[j][0] + ox, midPts[j][1], midPts[j][2] + oz];
    makeStrutBetween(`buoy_brace_low_a_${i + 1}`, a1, b1, 0.015 * S, matHull, { embed: 0.015 * S, radialSeg: 6, parent: animGroup });

    const a2 = [botPts[j][0] - ox, botPts[j][1] + 0.05 * S, botPts[j][2] - oz];
    const b2 = [midPts[i][0] - ox, midPts[i][1], midPts[i][2] - oz];
    makeStrutBetween(`buoy_brace_low_b_${i + 1}`, a2, b2, 0.015 * S, matHull, { embed: 0.015 * S, radialSeg: 6, parent: animGroup });

    const c1 = [midPts[i][0] + ox, midPts[i][1], midPts[i][2] + oz];
    const d1 = [topPts[j][0] + ox, topPts[j][1] - 0.03 * S, topPts[j][2] + oz];
    makeStrutBetween(`buoy_brace_up_${i + 1}`, c1, d1, 0.014 * S, matHull, { embed: 0.015 * S, radialSeg: 6, parent: animGroup });
  }

  // Front & Rear Number Plates with 256x128 Canvas Decals
  const matNumberDecal = makeCanvasDecal('mat_buoy_number_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = pal.hull;
    ctx2d.lineWidth = 14;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#1E242D';
    ctx2d.font = 'bold 58px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText(pal.code, w * 0.5, h * 0.53, w - 44);
  }, { width: 256, height: 128, roughness: 0.36, metalness: 0.06, transparent: false });

  const plateW = 0.34 * S;
  const plateH = 0.18 * S;
  const plateD = 0.026 * S;
  const plateGeo = bakeConvexEdgeHighlight(makeRoundedBox(plateW, plateH, plateD, 0.008 * S, 1, 2.6));
  const plateY = towerMidY + (towerTopY - towerMidY) * 0.22;
  const plateR = rLegMid * 0.86;
  for (const [tag, sz] of [['f', 1], ['b', -1]]) {
    const pMesh = markNamedPart(makeMesh(`buoy_number_plate_${tag}`, plateGeo, matIron));
    pMesh.position.set(0, plateY, sz * plateR);
    animGroup.add(pMesh);
    mountSurfaceDecal(`buoy_number_decal_${tag}`, pMesh, matNumberDecal, [plateW * 0.88, plateH * 0.84], {
      face: sz > 0 ? '+z' : '-z',
      surfaceOffset: 0.0045 * S,
      parent: animGroup
    });
  }
  plateGeo.dispose();

  // Asymmetric Side Boarding Ladder (+X face)
  const ladderRailOffset = 0.095 * S;
  const ladderBotX = L.rLegBot * 0.86;
  const ladderTopX = L.rGallery * 0.92;
  for (const [lTag, lz] of [['f', ladderRailOffset], ['b', -ladderRailOffset]]) {
    makeStrutBetween(
      `buoy_ladder_rail_${lTag}`,
      [ladderBotX, towerBotY + 0.02 * S, lz],
      [ladderTopX, L.galleryY + 0.04 * S, lz],
      0.015 * S, matIron, { embed: 0.02 * S, radialSeg: 6, parent: animGroup }
    );
  }
  const rungCount = 4;
  for (let r = 0; r < rungCount; r++) {
    const t = (r + 0.6) / (rungCount + 0.3);
    const rx = ladderBotX + (ladderTopX - ladderBotX) * t;
    const ry = towerBotY + (L.galleryY - towerBotY) * t;
    makeStrutBetween(
      `buoy_ladder_rung_${r + 1}`,
      [rx, ry, -ladderRailOffset],
      [rx, ry, ladderRailOffset],
      0.012 * S, matBrass, { embed: 0.012 * S, radialSeg: 6, parent: animGroup }
    );
  }

  // 3. Optional Structure: Maritime Fog Bell & Twin Angled Solar Panels
  if (hasSolarAndBell) {
    const bellYokeY = towerMidY - 0.04 * S;
    makeStrutBetween(
      'buoy_bell_yoke',
      [-rLegMid * 0.72, bellYokeY, 0],
      [rLegMid * 0.72, bellYokeY, 0],
      0.018 * S, matIron, { embed: 0.025 * S, radialSeg: 6, parent: animGroup }
    );
    const bellGeo = makeLatheProfile([
      [0, 0],
      [L.rBell, 0],
      [L.rBell * 0.96, 0.035 * S],
      [L.rBell * 0.62, 0.11 * S],
      [L.rBell * 0.54, 0.21 * S],
      [L.rBell * 0.32, 0.25 * S],
      [0, 0.26 * S]
    ], 16);
    const bellMesh = markNamedPart(makeMesh('buoy_fog_bell', bellGeo, matBrass));
    bellMesh.position.set(0, bellYokeY - 0.27 * S, 0);
    animGroup.add(bellMesh);
    bellGeo.dispose();

    const clapper = makeMesh('buoy_bell_clapper', new THREE.SphereGeometry(0.036 * S, 8, 6), matIron);
    clapper.position.set(0, bellYokeY - 0.275 * S, 0);
    animGroup.add(clapper);

    const matSolarDecal = makeCanvasDecal('mat_buoy_solar_cells', (ctx2d, w, h) => {
      ctx2d.fillStyle = '#142B52';
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.strokeStyle = '#6FA8DC';
      ctx2d.lineWidth = 3;
      const cols = 4;
      const rows = 3;
      for (let c = 1; c < cols; c++) {
        ctx2d.beginPath(); ctx2d.moveTo((w / cols) * c, 0); ctx2d.lineTo((w / cols) * c, h); ctx2d.stroke();
      }
      for (let r = 1; r < rows; r++) {
        ctx2d.beginPath(); ctx2d.moveTo(0, (h / rows) * r); ctx2d.lineTo(w, (h / rows) * r); ctx2d.stroke();
      }
      ctx2d.strokeStyle = '#DCE8F5';
      ctx2d.lineWidth = 5;
      ctx2d.strokeRect(4, 4, w - 8, h - 8);
    }, { width: 256, height: 192, roughness: 0.16, metalness: 0.35, transparent: false });

    const pW = 0.38 * S;
    const pH = 0.26 * S;
    const pD = 0.038 * S;
    const solarFrameGeo = bakeConvexEdgeHighlight(makeRecessedPanel(pW, pH, pD, 0.024 * S, 0.014 * S, 0.006 * S, { upAxis: '+z' }));
    const solarY = towerMidY + 0.08 * S;
    for (const [sTag, sx] of [['l', 1], ['r', -1]]) {
      const mountPos = [sx * (rLegMid * 0.92 + 0.15 * S), solarY, -0.06 * S];
      makeStrutBetween(
        `buoy_solar_strut_${sTag}`,
        [sx * rLegMid * 0.68, solarY - 0.06 * S, -0.06 * S],
        mountPos,
        0.018 * S, matIron, { embed: 0.02 * S, radialSeg: 6, parent: animGroup }
      );
      const sGroup = makeGroup(`buoy_solar_group_${sTag}`);
      sGroup.position.set(mountPos[0], mountPos[1], mountPos[2]);
      sGroup.rotation.set(-0.42, sx * 0.65, 0);
      animGroup.add(sGroup);

      const sFrame = markNamedPart(makeMesh(`buoy_solar_panel_${sTag}`, solarFrameGeo, matIron));
      sGroup.add(sFrame);
      mountSurfaceDecal(`buoy_solar_cells_${sTag}`, sFrame, matSolarDecal, [pW - 0.056 * S, pH - 0.056 * S], {
        face: '+z',
        insideRecess: true,
        recessDepth: 0.014 * S,
        surfaceOffset: 0.003 * S,
        parent: sGroup
      });
    }
    solarFrameGeo.dispose();
  }

  // 4. Service Gallery Platform, Handrail & Rear Battery Box
  const galleryGeo = makeLatheProfile([
    [0, L.galleryY - 0.02 * S],
    [L.rGallery * 0.86, L.galleryY - 0.02 * S],
    [L.rGallery, L.galleryY],
    [L.rGallery, L.galleryY + L.galleryH],
    [L.rGallery * 0.94, L.galleryY + L.galleryH + 0.015 * S],
    [0, L.galleryY + L.galleryH + 0.015 * S]
  ], 20);
  const galleryMesh = markNamedPart(makeMesh('buoy_gallery_deck', galleryGeo, matIron));
  animGroup.add(galleryMesh);
  galleryGeo.dispose();

  const railY = L.galleryY + L.galleryH + 0.24 * S;
  const railRingGeo = new THREE.TorusGeometry(L.rGallery * 0.94, 0.016 * S, 8, 24);
  railRingGeo.rotateX(Math.PI * 0.5);
  const railRing = makeMesh('buoy_handrail_ring', railRingGeo, matStripe);
  railRing.position.set(0, railY, 0);
  animGroup.add(railRing);
  railRingGeo.dispose();

  for (let i = 0; i < 4; i++) {
    const ang = legAngles[i];
    const px = Math.cos(ang) * L.rGallery * 0.94;
    const pz = Math.sin(ang) * L.rGallery * 0.94;
    makeStrutBetween(
      `buoy_handrail_post_${i + 1}`,
      [px, L.galleryY + L.galleryH * 0.5, pz],
      [px, railY, pz],
      0.015 * S, matIron, { embed: 0.015 * S, radialSeg: 6, parent: animGroup }
    );
  }

  // Rear junction / battery box on gallery (-Z side for back_34 detail)
  const battBox = makeMesh('buoy_battery_box', bakeConvexEdgeHighlight(makeRoundedBox(0.18 * S, 0.14 * S, 0.11 * S, 0.014 * S, 1, 2.6)), matIron);
  battBox.position.set(0, L.galleryY + L.galleryH + 0.075 * S, -L.rGallery * 0.62);
  animGroup.add(battBox);

  // 5. Fresnel Lantern Housing & Rotating Beacon Pivot
  const lBaseGeo = makeLatheProfile([
    [0, L.lanternBaseY - 0.02 * S],
    [L.rLantern * 1.18, L.lanternBaseY - 0.02 * S],
    [L.rLantern * 1.18, L.lanternBaseY + L.lanternBaseH * 0.55],
    [L.rLantern * 1.06, L.lanternBaseY + L.lanternBaseH],
    [0, L.lanternBaseY + L.lanternBaseH]
  ], 18);
  const lBaseMesh = markNamedPart(makeMesh('buoy_lantern_base', lBaseGeo, matIron));
  animGroup.add(lBaseMesh);
  lBaseGeo.dispose();

  // Rotating beacon core centered cleanly at [0, L.lanternMidY, 0]
  const beaconPivot = markNamedPart(mountPivotAtLocal('beacon_pivot', animGroup, [0, L.lanternMidY, 0], {
    role: 'beacon_spinner',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-360, 360] },
    idleMotion: { spinRpm: 12, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
  }));

  const coreGeo = makeLatheProfile([
    [0, -L.lanternGlassH * 0.36],
    [L.rBeacon * 0.72, -L.lanternGlassH * 0.34],
    [L.rBeacon, -L.lanternGlassH * 0.10],
    [L.rBeacon, L.lanternGlassH * 0.14],
    [L.rBeacon * 0.65, L.lanternGlassH * 0.36],
    [0, L.lanternGlassH * 0.38]
  ], 14);
  const coreMesh = markNamedPart(makeMesh('buoy_beacon_core', coreGeo, matBeacon, false));
  beaconPivot.add(coreMesh);
  coreGeo.dispose();

  // Parabolic reflector baffle rotating around core
  const reflGeo = makeLatheProfile([
    [0, -L.lanternGlassH * 0.42],
    [L.rBeacon * 1.16, -L.lanternGlassH * 0.42],
    [L.rBeacon * 1.16, -L.lanternGlassH * 0.30],
    [L.rBeacon * 0.80, -L.lanternGlassH * 0.28],
    [0, -L.lanternGlassH * 0.28]
  ], 14);
  beaconPivot.add(makeMesh('buoy_beacon_reflector', reflGeo, matReflector));
  reflGeo.dispose();

  // Clear Fresnel Glass Cylinder (closed watertight shell, FrontSide, depthWrite: false)
  const glassGeo = makeLatheProfile([
    [0, L.lanternBaseY + L.lanternBaseH - 0.01 * S],
    [L.rLantern, L.lanternBaseY + L.lanternBaseH - 0.01 * S],
    [L.rLantern * 1.03, L.lanternMidY],
    [L.rLantern, L.lanternTopY + 0.01 * S],
    [0, L.lanternTopY + 0.01 * S]
  ], 20);
  const glassMesh = markNamedPart(makeMesh('buoy_lantern_glass', glassGeo, matGlass, false));
  animGroup.add(glassMesh);
  glassGeo.dispose();

  // Protective Brass Cage Bars + Horizontal Fresnel Guard Ring
  for (let i = 0; i < 4; i++) {
    const ang = (i / 4) * Math.PI * 2;
    const cx = Math.cos(ang) * (L.rLantern + 0.022 * S);
    const cz = Math.sin(ang) * (L.rLantern + 0.022 * S);
    makeStrutBetween(
      `buoy_cage_bar_${i + 1}`,
      [cx, L.lanternBaseY + L.lanternBaseH * 0.7, cz],
      [cx, L.lanternTopY + 0.03 * S, cz],
      0.012 * S, matBrass, { embed: 0.015 * S, radialSeg: 6, parent: animGroup }
    );
  }
  const cageMidRingGeo = new THREE.TorusGeometry(L.rLantern + 0.022 * S, 0.011 * S, 8, 20);
  cageMidRingGeo.rotateX(Math.PI * 0.5);
  const cageMidRing = makeMesh('buoy_cage_ring', cageMidRingGeo, matBrass);
  cageMidRing.position.set(0, L.lanternMidY, 0);
  animGroup.add(cageMidRing);
  cageMidRingGeo.dispose();

  // Weatherproof Domed Lantern Cap
  const capGeo = makeLatheProfile([
    [0, L.lanternTopY - 0.015 * S],
    [L.rLantern * 1.24, L.lanternTopY - 0.015 * S],
    [L.rLantern * 1.24, L.lanternTopY + 0.028 * S],
    [L.rLantern * 0.92, L.lanternTopY + L.lanternCapH * 0.65],
    [L.rLantern * 0.36, L.lanternTopY + L.lanternCapH],
    [0, L.lanternTopY + L.lanternCapH]
  ], 20);
  const capMesh = markNamedPart(makeMesh('buoy_lantern_cap', capGeo, matHull));
  animGroup.add(capMesh);
  capGeo.dispose();

  // 6. Optional Structure: Octahedral Radar Reflector & Lightning Finial
  const finialBaseY = L.lanternTopY + L.lanternCapH - 0.015 * S;
  if (hasRadarReflector) {
    const mastTopY = finialBaseY + L.radarH;
    makeStrutBetween(
      'buoy_radar_mast',
      [0, finialBaseY, 0],
      [0, mastTopY, 0],
      [0.024 * S, 0.014 * S], matIron, { embed: 0.02 * S, radialSeg: 8, parent: animGroup }
    );
    const rPlateSize = 0.22 * S;
    const radarCenterY = finialBaseY + L.radarH * 0.52;
    const p1 = makeMesh('buoy_radar_plate_xy', bakeConvexEdgeHighlight(makeRoundedBox(rPlateSize, rPlateSize, 0.018 * S, 0.004 * S, 1, 2.8)), matReflector);
    p1.position.set(0, radarCenterY, 0);
    p1.rotation.z = Math.PI * 0.25;
    const p2 = makeMesh('buoy_radar_plate_zy', bakeConvexEdgeHighlight(makeRoundedBox(0.016 * S, rPlateSize, rPlateSize, 0.004 * S, 1, 2.8)), matReflector);
    p2.position.set(0, radarCenterY, 0);
    p2.rotation.x = Math.PI * 0.25;
    const p3 = makeMesh('buoy_radar_plate_xz', bakeConvexEdgeHighlight(makeRoundedBox(rPlateSize, 0.014 * S, rPlateSize, 0.004 * S, 1, 2.8)), matReflector);
    p3.position.set(0, radarCenterY, 0);
    p3.rotation.y = Math.PI * 0.25;
    animGroup.add(p1, p2, p3);

    const spireTip = makeMesh('buoy_lightning_finial', bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.036 * S, 0))), matBrass);
    spireTip.position.set(0, mastTopY + 0.012 * S, 0);
    animGroup.add(spireTip);
  } else {
    const capKnob = makeMesh('buoy_cap_finial', bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.045 * S, 0))), matBrass);
    capKnob.position.set(0, finialBaseY + 0.045 * S, 0);
    animGroup.add(capKnob);
  }

  // 7. Sockets & Analytical Colliders
  addSocket('vfx_beacon', beaconPivot, [0, 0, 0], [0, 0, 0], { accepts: ['vfx_status'] });
  addSocket('top_stack', animGroup, [0, L.topSocketY, 0], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
  addSocket('mooring_port', animGroup, [-L.rKeel * 0.22, L.keelH * 0.44, L.rKeel * 1.06], [0, 0, 0], { accepts: ['prop_small', 'pipe_port'] });

  addAutoCollider([keelMesh, hullMesh, fenderMesh], {
    name: 'col_buoy_hull',
    type: 'capsule',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider([galleryMesh, lBaseMesh, capMesh], {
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
    alignMode: 'bottom-only',
    rigMetrics: {}
  });
}