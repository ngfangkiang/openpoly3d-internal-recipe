// Asset: rts_drop_pod | Pack: rts_base | OpenPoly3D V1.0 Recipe
// Tactical orbital insertion capsule with scorched impact crater plinth, recessed troop bay,
// hinged deployment blast ramp, quad retro-thrusters, and asymmetric comms/supply rig.

export const meta = {
  id: 'rts_drop_pod',
  name: 'RTS Orbital Drop Pod',
  pack: 'rts_base',
  archetype: 'nature_structure',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 2.1,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_container', 'night_beacon', 'equippable_sockets', 'customizable_colorway'],
  sceneTags: ['rts', 'sci_fi', 'drop_pod', 'orbital', 'military', 'base', 'structure', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    front_entry: 'Front deployment threshold outside the drop ramp for disembarking units',
    roof_mount: 'Top nose cap hardpoint for radar beacons, flags, or status VFX',
    interior_socket: 'Inside recessed troop bay for squad crates, gear, or status VFX',
    thruster_fx_1: 'Front-left retro-thruster exhaust nozzle for descent flame VFX',
    thruster_fx_2: 'Front-right retro-thruster exhaust nozzle for descent flame VFX',
    thruster_fx_3: 'Rear-left retro-thruster exhaust nozzle for descent flame VFX',
    thruster_fx_4: 'Rear-right retro-thruster exhaust nozzle for descent flame VFX'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'vanguard_blue',
      options: ['vanguard_blue', 'terran_olive', 'crimson_assault']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    podHeight: {
      type: 'number',
      group: 'proportion',
      default: 3.6,
      min: 3.0,
      max: 4.4,
      step: 0.2
    },
    hasCommsAndSupply: {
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
      min: 0.8,
      max: 1.25,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Vanguard Orbital Pod',
      values: { colorway: 'vanguard_blue', accentColor: '', podHeight: 3.6, hasCommsAndSupply: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Recon Capsule',
      values: { colorway: 'terran_olive', accentColor: '', podHeight: 3.0, hasCommsAndSupply: false, openAmount: 0.0, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Heavy Assault Lander',
      values: { colorway: 'crimson_assault', accentColor: '', podHeight: 4.4, hasCommsAndSupply: true, openAmount: 0.85, nightMode: false, scale: 1.2 }
    },
    night_or_state: {
      label: 'Night Drop Deployed',
      values: { colorway: 'vanguard_blue', accentColor: '#00E5FF', podHeight: 3.8, hasCommsAndSupply: true, openAmount: 1.0, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Stripped Terran Pod',
      values: { colorway: 'terran_olive', accentColor: '#FF9E2C', podHeight: 3.4, hasCommsAndSupply: false, openAmount: 0.6, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'rts_command_bunker',
    'rts_supply_depot',
    'rts_defense_turret',
    'rts_orbital_beacon'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout,
    inferWorldTerrainRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeLatheProfile,
    makeBeveledExtrude, makeTaperedTube, makeSmoothBlob, makeFaceted,
    makeStrutBetween, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['vanguard_blue', 'terran_olive', 'crimson_assault'], 'vanguard_blue');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const podHeight = clamp(options.podHeight, 3.0, 4.4, 3.6);
  const hasCommsAndSupply = options.hasCommsAndSupply !== undefined ? Boolean(options.hasCommsAndSupply) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.8, 1.25, 1.0);

  setAppliedOptions({
    colorway, accentColor, podHeight, hasCommsAndSupply, openAmount, nightMode, scale: scaleVal
  });

  const roleProfile = inferWorldTerrainRoleProfile({
    id: meta.id,
    name: meta.name,
    pack: meta.pack,
    archetype: meta.archetype,
    sceneTags: meta.sceneTags,
    colorway
  });

  const PALETTES = {
    vanguard_blue: {
      hull: '#3568B8',
      panel: '#DCE4EE',
      heatShield: '#4B505A',
      frame: '#343B46',
      trim: '#C6CED8',
      crater: '#6B6660',
      glow: '#00E5FF',
      stripe: '#FF9E2C'
    },
    terran_olive: {
      hull: '#516B48',
      panel: '#D6D2C4',
      heatShield: '#4A4640',
      frame: '#363A38',
      trim: '#D4A24C',
      crater: '#756858',
      glow: '#FF9E2C',
      stripe: '#E8B84B'
    },
    crimson_assault: {
      hull: '#B23A42',
      panel: '#E6DFD6',
      heatShield: '#423E42',
      frame: '#313640',
      trim: '#D4A24C',
      crater: '#645E5C',
      glow: '#FF9E2C',
      stripe: '#F2C14E'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.vanguard_blue;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const rPlinth = 1.82 * S;
  const plinthH = 0.24 * S;
  const shieldH = 0.42 * S;
  const shieldBotY = plinthH - 0.04 * S;
  const hullBotY = shieldBotY + shieldH - 0.04 * S;
  const hullH = (podHeight - 1.38) * S;
  const hullW = 1.62 * S;
  const hullD = 1.62 * S;
  const hullTaper = 0.84;
  const collarY = hullBotY + hullH - 0.04 * S;
  const collarH = 0.34 * S;
  const noseBotY = collarY + collarH - 0.04 * S;
  const noseH = 0.56 * S;
  const noseTopY = noseBotY + noseH;
  const bayW = 1.04 * S;
  const bayH = Math.min(hullH * 0.78, 1.56 * S);
  const bayD = 0.42 * S;
  const bayBotY = hullBotY + 0.14 * S;
  const bayTaperAtBot = 1 - (1 - hullTaper) * ((bayBotY - hullBotY) / hullH);
  const bayWallZ = hullD * 0.5 * bayTaperAtBot;
  const bayCenterZ = bayWallZ + 0.10 * S;
  const rampHingeZ = bayCenterZ + bayD * 0.5 + 0.02 * S;

  const L = strictLayout({
    S,
    rPlinth,
    plinthH,
    shieldH,
    shieldBotY,
    hullBotY,
    hullH,
    hullW,
    hullD,
    hullTaper,
    collarY,
    collarH,
    noseBotY,
    noseH,
    noseTopY,
    bayW,
    bayH,
    bayD,
    bayBotY,
    bayWallZ,
    bayCenterZ,
    rampHingeZ,
    smoothness: Math.min(2.55, Math.max(2.25, roleProfile.smoothness || 2.38))
  });

  const matCrater = makeMat('mat_pod_crater', 'stone_mineral', {
    color: pal.crater, roughness: 0.90, metalness: 0.02, weathering: 'subtle'
  });
  const matHeatShield = makeMat('mat_pod_heatshield', 'secondary_trim', {
    color: pal.heatShield, roughness: 0.76, metalness: 0.14, microKind: 'panel_lines', weathering: 'subtle'
  });
  const matHull = makeMat('mat_pod_hull', 'primary_surface', {
    color: pal.hull, roughness: 0.44, metalness: 0.22, hdrMetalness: 0.45, microKind: 'panel_lines', weathering: 'subtle'
  });
  const matPanel = makeMat('mat_pod_panel', 'secondary_trim', {
    color: pal.panel, roughness: 0.48, metalness: 0.12, microKind: 'panel_lines'
  });
  const matFrame = makeMat('mat_pod_frame', 'metal_hardware', {
    color: pal.frame, roughness: 0.30, metalness: 0.56, hdrMetalness: 0.88
  });
  const matTrim = makeMat('mat_pod_trim', 'metal_hardware', {
    color: pal.trim, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.90
  });
  const matGlass = makeMat('mat_pod_glass', 'glass_clear', {
    color: '#8FD3F4', roughness: 0.12, metalness: 0.20, transparent: true, opacity: 0.72, depthWrite: false
  });
  const matGlow = makeMat('mat_pod_glow', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.10,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.5 : 0.28,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.5,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.vanguard_blue;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_pod_hull) matByName.mat_pod_hull.color.set(p.hull);
    if (matByName.mat_pod_panel) matByName.mat_pod_panel.color.set(p.panel);
    if (matByName.mat_pod_heatshield) matByName.mat_pod_heatshield.color.set(p.heatShield);
    if (matByName.mat_pod_frame) matByName.mat_pod_frame.color.set(p.frame);
    if (matByName.mat_pod_trim) matByName.mat_pod_trim.color.set(p.trim);
    if (matByName.mat_pod_crater) matByName.mat_pod_crater.color.set(p.crater);
    if (matByName.mat_pod_glow) {
      matByName.mat_pod_glow.color.set(gHex);
      setDayEmissive(matByName.mat_pod_glow, gHex, 0.28);
      setNightEmissive(matByName.mat_pod_glow, gHex, 1.5);
    }
  });

  // 1. Impact crater plinth & radial blast rubble
  const craterGeo = makeLatheProfile([
    [0, 0],
    [L.rPlinth, 0],
    [L.rPlinth * 0.96, L.plinthH * 0.78],
    [L.rPlinth * 0.84, L.plinthH * 1.18],
    [L.rPlinth * 0.70, L.plinthH * 0.96],
    [L.rPlinth * 0.56, L.plinthH * 0.92],
    [0, L.plinthH * 0.92]
  ], 16);
  const plinthMesh = markNamedPart(makeMesh('pod_crater_plinth', craterGeo, matCrater));
  animGroup.add(plinthMesh);
  craterGeo.dispose();

  const scorchPadGeo = makeLatheProfile([
    [0, 0],
    [L.rPlinth * 0.62, 0],
    [L.rPlinth * 0.58, 0.045 * S],
    [0, 0.045 * S]
  ], 14);
  const scorchPad = makeMesh('pod_scorch_pad', scorchPadGeo, matHeatShield);
  scorchPad.position.set(0, L.plinthH * 0.92 - 0.01 * S, 0);
  animGroup.add(scorchPad);
  scorchPadGeo.dispose();

  const rockGeo = bakeConvexEdgeHighlight(makeFaceted(makeSmoothBlob(0.18 * S, {
    wSeg: 8, hSeg: 6, amp: 0.16, freq: 2.6, scaleX: 1.25, scaleY: 0.68, scaleZ: 1.05, seed: 19
  })));
  const rockAngles = [0.68, 2.38, -2.25, -0.78, 3.05];
  for (let i = 0; i < rockAngles.length; i++) {
    const ang = rockAngles[i];
    const rDist = L.rPlinth * (0.76 + (i % 2) * 0.07);
    const rock = makeMesh(`crater_rock_${i + 1}`, rockGeo, matCrater);
    const sc = 0.78 + (i % 3) * 0.22;
    rock.scale.set(sc, sc * 0.85, sc);
    rock.position.set(Math.sin(ang) * rDist, L.plinthH * 0.96, Math.cos(ang) * rDist);
    rock.rotation.set((rand() - 0.5) * 0.12, ang + 0.4, (rand() - 0.5) * 0.12);
    animGroup.add(rock);
  }
  rockGeo.dispose();

  // 2. Lower ablative heat shield & main armored fuselage
  const shieldGeo = makeLatheProfile([
    [0, 0],
    [0.92 * S, 0],
    [1.06 * S, L.shieldH * 0.35],
    [1.02 * S, L.shieldH * 0.85],
    [0.90 * S, L.shieldH],
    [0, L.shieldH]
  ], 12);
  const shieldMesh = markNamedPart(makeMesh('pod_heat_shield', shieldGeo, matHeatShield));
  shieldMesh.position.set(0, L.shieldBotY, 0);
  animGroup.add(shieldMesh);
  shieldGeo.dispose();

  const hullGeo = makeRoundedBox(L.hullW, L.hullH, L.hullD, 0.14 * S, 2, L.smoothness, L.hullTaper);
  const hullMesh = markNamedPart(makeMesh('pod_armored_hull', hullGeo, matHull));
  hullMesh.position.set(0, L.hullBotY + L.hullH * 0.5, 0);
  animGroup.add(hullMesh);
  hullGeo.dispose();

  // Four diagonal corner armor buttresses for chunky octagonal silhouette
  const ribH = L.hullH * 0.94;
  const ribGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.32 * S, ribH, 0.36 * S, 0.055 * S, 2, 2.45, 0.82));
  for (let i = 0; i < 4; i++) {
    const ang = Math.PI * 0.25 + i * Math.PI * 0.5;
    const rDist = L.hullW * 0.52;
    const rib = makeMesh(`pod_corner_rib_${i + 1}`, ribGeo, matPanel);
    rib.position.set(Math.sin(ang) * rDist, L.hullBotY + ribH * 0.5 + 0.02 * S, Math.cos(ang) * rDist);
    rib.rotation.y = ang;
    animGroup.add(rib);
  }
  ribGeo.dispose();

  // Side recessed armor plates (+X and -X)
  const sidePlateGeo = makeRecessedPanel(0.18 * S, L.hullH * 0.62, 0.78 * S, 0.09 * S, 0.08 * S, 0.022 * S, { upAxis: '+x' });
  const sidePlateL = markNamedPart(makeMesh('pod_side_plate_l', sidePlateGeo, matPanel));
  const sideMidTaper = 1 - (1 - L.hullTaper) * 0.5;
  sidePlateL.position.set(L.hullW * 0.5 * sideMidTaper + 0.02 * S, L.hullBotY + L.hullH * 0.52, 0);
  animGroup.add(sidePlateL);
  sidePlateGeo.dispose();

  const sidePlateGeoR = makeRecessedPanel(0.18 * S, L.hullH * 0.62, 0.78 * S, 0.09 * S, 0.08 * S, 0.022 * S, { upAxis: '-x' });
  const sidePlateR = markNamedPart(makeMesh('pod_side_plate_r', sidePlateGeoR, matPanel));
  sidePlateR.position.set(-(L.hullW * 0.5 * sideMidTaper + 0.02 * S), L.hullBotY + L.hullH * 0.52, 0);
  animGroup.add(sidePlateR);
  sidePlateGeoR.dispose();

  // Rear (-Z) radiator heat-sink bay & louver fins for strong back_34 detail
  const rearBayGeo = makeRecessedPanel(0.92 * S, L.hullH * 0.58, 0.22 * S, 0.09 * S, 0.12 * S, 0.024 * S, { face: '-z' });
  const rearBay = markNamedPart(makeMesh('pod_rear_radiator_bay', rearBayGeo, matFrame));
  rearBay.position.set(0, L.hullBotY + L.hullH * 0.50, -(L.hullD * 0.5 * sideMidTaper + 0.04 * S));
  animGroup.add(rearBay);
  rearBayGeo.dispose();

  const louverGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.66 * S, 0.055 * S, 0.12 * S, 0.012 * S, 1, 2.6));
  for (let li = 0; li < 4; li++) {
    const louver = makeMesh(`pod_rear_louver_${li + 1}`, louverGeo, matTrim);
    louver.position.set(
      0,
      L.hullBotY + L.hullH * 0.32 + li * (L.hullH * 0.12),
      -(L.hullD * 0.5 * sideMidTaper + 0.07 * S)
    );
    louver.rotation.x = 0.28;
    animGroup.add(louver);
  }
  louverGeo.dispose();

  // 3. Upper retro-thruster collar, nose cap & top hoist lugs
  const collarGeo = makeLatheProfile([
    [0, 0],
    [0.86 * S, 0],
    [0.92 * S, L.collarH * 0.28],
    [0.88 * S, L.collarH * 0.85],
    [0.74 * S, L.collarH],
    [0, L.collarH]
  ], 12);
  const collarMesh = markNamedPart(makeMesh('pod_thruster_collar', collarGeo, matFrame));
  collarMesh.position.set(0, L.collarY, 0);
  animGroup.add(collarMesh);
  collarGeo.dispose();

  const noseCapGeo = makeLatheProfile([
    [0, 0],
    [0.74 * S, 0],
    [0.64 * S, L.noseH * 0.45],
    [0.42 * S, L.noseH * 0.88],
    [0.32 * S, L.noseH],
    [0, L.noseH]
  ], 14);
  const noseCapMesh = markNamedPart(makeMesh('pod_nose_cap', noseCapGeo, matHull));
  noseCapMesh.position.set(0, L.noseBotY, 0);
  animGroup.add(noseCapMesh);
  noseCapGeo.dispose();

  const noseCrownGeo = makeLatheProfile([
    [0, 0],
    [0.35 * S, 0],
    [0.32 * S, 0.09 * S],
    [0.24 * S, 0.11 * S],
    [0, 0.11 * S]
  ], 12);
  const noseCrown = makeMesh('pod_nose_crown', noseCrownGeo, matTrim);
  noseCrown.position.set(0, L.noseTopY - 0.02 * S, 0);
  animGroup.add(noseCrown);
  noseCrownGeo.dispose();

  const lugGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.08 * S, 0], [0.08 * S, 0], [0.055 * S, 0.14 * S], [-0.055 * S, 0.14 * S]],
    0.045 * S, 0.01 * S, { axis: 'z', cornerRadius: 0.014 * S }
  ));
  for (let i = 0; i < 3; i++) {
    const ang = i * (Math.PI * 2 / 3) + Math.PI / 6;
    const lug = makeMesh(`pod_hoist_lug_${i + 1}`, lugGeo, matTrim);
    lug.position.set(Math.sin(ang) * 0.44 * S, L.noseBotY + L.noseH * 0.62, Math.cos(ang) * 0.44 * S);
    lug.rotation.y = ang;
    animGroup.add(lug);
  }
  lugGeo.dispose();

  // 4. Quad radial retro-thruster pods (45° diagonals)
  const podHousingGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.32 * S, 0.48 * S, 0.38 * S, 0.055 * S, 2, 2.45));
  const nozzleGeo = makeLatheProfile([
    [0, 0],
    [0.14 * S, 0],
    [0.10 * S, 0.14 * S],
    [0.085 * S, 0.24 * S],
    [0, 0.24 * S]
  ], 10);
  const glowThroatGeo = new THREE.CylinderGeometry(0.082 * S, 0.082 * S, 0.025 * S, 10);
  const thrusterAngles = [Math.PI * 0.25, -Math.PI * 0.25, Math.PI * 0.75, -Math.PI * 0.75];
  for (let i = 0; i < thrusterAngles.length; i++) {
    const ang = thrusterAngles[i];
    const rDist = 0.88 * S;
    const tx = Math.sin(ang) * rDist;
    const tz = Math.cos(ang) * rDist;
    const housing = makeMesh(`pod_thruster_housing_${i + 1}`, podHousingGeo, matFrame);
    housing.position.set(tx, L.collarY + L.collarH * 0.35, tz);
    housing.rotation.y = ang;
    animGroup.add(housing);

    const nozzle = makeMesh(`pod_thruster_nozzle_${i + 1}`, nozzleGeo, matTrim);
    nozzle.position.set(tx * 1.08, L.collarY - 0.14 * S, tz * 1.08);
    nozzle.rotation.set(Math.cos(ang) * 0.16, 0, -Math.sin(ang) * 0.16);
    animGroup.add(nozzle);

    const throat = makeMesh(`pod_thruster_glow_${i + 1}`, glowThroatGeo, matGlow, false);
    throat.position.set(tx * 1.09, L.collarY - 0.135 * S, tz * 1.09);
    animGroup.add(throat);

    addSocket(`thruster_fx_${i + 1}`, animGroup, [tx * 1.10, L.collarY - 0.16 * S, tz * 1.10], [Math.PI, 0, 0], {
      accepts: ['vfx_thruster']
    });
  }
  podHousingGeo.dispose();
  nozzleGeo.dispose();
  glowThroatGeo.dispose();

  // 5. Four heavy shock-absorber landing struts (clamped inside plinth radius)
  const padGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.36 * S, 0.10 * S, 0.44 * S, 0.028 * S, 2, 2.45));
  const kneeCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.18 * S, 0.18 * S, 0.18 * S, 0.03 * S, 1, 2.5));
  for (let i = 0; i < 4; i++) {
    const ang = Math.PI * 0.25 + i * Math.PI * 0.5;
    const rFoot = L.rPlinth * 0.72;
    const fx = Math.sin(ang) * rFoot;
    const fz = Math.cos(ang) * rFoot;
    const fy = L.plinthH * 0.96;

    const pad = makeMesh(`pod_landing_pad_${i + 1}`, padGeo, matFrame);
    pad.position.set(fx, fy + 0.04 * S, fz);
    pad.rotation.y = ang;
    animGroup.add(pad);

    const anchorUpper = [Math.sin(ang) * 0.88 * S, L.hullBotY + 0.52 * S, Math.cos(ang) * 0.88 * S];
    const anchorLower = [Math.sin(ang) * 0.86 * S, L.shieldBotY + 0.20 * S, Math.cos(ang) * 0.86 * S];
    const footTop = [fx, fy + 0.08 * S, fz];

    makeStrutBetween(`pod_strut_upper_${i + 1}`, anchorUpper, footTop, [0.068 * S, 0.052 * S], matTrim, {
      parent: animGroup, embed: 0.04 * S
    });
    makeStrutBetween(`pod_strut_lower_${i + 1}`, anchorLower, footTop, [0.048 * S, 0.042 * S], matFrame, {
      parent: animGroup, embed: 0.035 * S
    });

    const knee = makeMesh(`pod_strut_joint_${i + 1}`, kneeCapGeo, matFrame);
    knee.position.set(anchorUpper[0], anchorUpper[1], anchorUpper[2]);
    knee.rotation.y = ang;
    animGroup.add(knee);
  }
  padGeo.dispose();
  kneeCapGeo.dispose();

  // 6. Front recessed troop deployment bay (+Z) & interior tactical gear
  const bayGeo = makeRecessedPanel(L.bayW, L.bayH, L.bayD, 0.10 * S, L.bayD * 0.76, 0.025 * S, { face: '+z' });
  const bayMesh = markNamedPart(makeMesh('pod_troop_bay', bayGeo, matFrame));
  bayMesh.position.set(0, L.bayBotY + L.bayH * 0.5, L.bayCenterZ);
  animGroup.add(bayMesh);
  bayGeo.dispose();

  // Interior crash-seat harness & illuminated bay light strip
  const seatBack = makeMesh('pod_interior_seat_back', makeRoundedBox(0.46 * S, 0.78 * S, 0.10 * S, 0.025 * S, 2, 2.4), matHeatShield);
  seatBack.position.set(0, L.bayBotY + 0.62 * S, L.bayCenterZ - 0.04 * S);
  const seatCushion = makeMesh('pod_interior_seat_pad', makeRoundedBox(0.48 * S, 0.12 * S, 0.24 * S, 0.025 * S, 2, 2.4), matHeatShield);
  seatCushion.position.set(0, L.bayBotY + 0.24 * S, L.bayCenterZ + 0.02 * S);
  const harnessGeo = makeRoundedBox(0.065 * S, 0.46 * S, 0.045 * S, 0.012 * S, 1, 2.5);
  for (const sx of [-0.12 * S, 0.12 * S]) {
    const strap = makeMesh(`pod_harness_${sx > 0 ? 'l' : 'r'}`, harnessGeo, matTrim);
    strap.position.set(sx, L.bayBotY + 0.66 * S, L.bayCenterZ + 0.02 * S);
    animGroup.add(strap);
  }
  harnessGeo.dispose();

  const bayLightBar = makeMesh('pod_bay_light_bar', makeRoundedBox(0.64 * S, 0.06 * S, 0.05 * S, 0.014 * S, 1, 2.6), matGlow, false);
  bayLightBar.position.set(0, L.bayBotY + L.bayH - 0.16 * S, L.bayCenterZ + 0.04 * S);
  animGroup.add(seatBack, seatCushion, bayLightBar);

  // 7. Hinged front armored blast ramp (Zeroed Rest Pose + makeOffsetGroup)
  const doorPivot = markNamedPart(mountPivotAtLocal('door_front_pivot', animGroup, [0, L.bayBotY, L.rampHingeZ], {
    role: 'door_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [0, 82] },
    defaultOpenRatio: openAmount
  }));
  const doorOffset = makeOffsetGroup(doorPivot, 'door_front_offset', {
    rot: [openAmount * (80 * Math.PI / 180), 0, 0]
  });

  const rampThick = 0.11 * S;
  const rampMesh = markNamedPart(makeMesh(
    'pod_blast_ramp',
    bakeConvexEdgeHighlight(makeRoundedBox(L.bayW + 0.04 * S, L.bayH + 0.04 * S, rampThick, 0.026 * S, 2, 2.45)),
    matPanel
  ));
  rampMesh.position.set(0, L.bayH * 0.5, rampThick * 0.5);
  doorOffset.add(rampMesh);

  // Reinforced door ribs & top viewport slit
  const doorRibGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bayW * 0.86, 0.095 * S, 0.045 * S, 0.014 * S, 1, 2.6));
  for (const [ri, ry] of [[1, L.bayH * 0.18], [2, L.bayH * 0.84]]) {
    const dr = makeMesh(`pod_ramp_rib_${ri}`, doorRibGeo, matFrame);
    dr.position.set(0, ry, rampThick + 0.012 * S);
    doorOffset.add(dr);
  }
  doorRibGeo.dispose();

  const visorSlit = makeMesh('pod_ramp_visor_glow', makeRoundedBox(0.36 * S, 0.055 * S, 0.03 * S, 0.01 * S, 1, 2.6), matGlow, false);
  visorSlit.position.set(0, L.bayH * 0.72, rampThick + 0.014 * S);
  doorOffset.add(visorSlit);

  // Twin bottom hinge knuckles bridging bay sill to door
  const knuckleGeo = new THREE.CylinderGeometry(0.042 * S, 0.042 * S, 0.14 * S, 10);
  for (const sx of [-0.34 * S, 0.34 * S]) {
    const kn = makeMesh(`pod_hinge_knuckle_${sx > 0 ? 'l' : 'r'}`, knuckleGeo, matTrim);
    kn.rotation.z = Math.PI * 0.5;
    kn.position.set(sx, L.bayBotY, L.rampHingeZ);
    animGroup.add(kn);
  }
  knuckleGeo.dispose();

  // Chunky 1.5x domed rivets along the front bay frame
  const rivetGeo = new THREE.SphereGeometry(0.024 * S, 8, 6);
  for (const sx of [-1, 1]) {
    for (const fy of [0.22, 0.50, 0.78]) {
      const rv = makeMesh(`pod_bay_rivet_${sx > 0 ? 'l' : 'r'}_${Math.round(fy * 100)}`, rivetGeo, matTrim);
      rv.position.set(sx * (L.bayW * 0.47), L.bayBotY + L.bayH * fy, L.rampHingeZ - 0.025 * S);
      animGroup.add(rv);
    }
  }
  rivetGeo.dispose();

  // 8. 512px tactical stencil decals on front blast ramp and left side plate
  const matRampDecal = makeCanvasDecal('mat_pod_ramp_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#2B313B';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = pal.stripe;
    ctx2d.lineWidth = 14;
    ctx2d.strokeRect(18, 18, w - 36, h - 36);
    // Hazard stripes at bottom
    ctx2d.fillStyle = pal.stripe;
    for (let x = -h; x < w + h; x += 64) {
      ctx2d.beginPath();
      ctx2d.moveTo(x, h - 86);
      ctx2d.lineTo(x + 32, h - 86);
      ctx2d.lineTo(x + 8, h - 28);
      ctx2d.lineTo(x - 24, h - 28);
      ctx2d.closePath();
      ctx2d.fill();
    }
    ctx2d.fillStyle = '#F2F5F8';
    ctx2d.font = 'bold 104px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('DROP 07', w * 0.5, h * 0.36, w - 84);
    ctx2d.fillStyle = pal.stripe;
    ctx2d.font = 'bold 42px sans-serif';
    ctx2d.fillText('ORBITAL INSERTION', w * 0.5, h * 0.60, w - 84);
  }, { width: 512, height: 512, roughness: 0.42, metalness: 0.14 });

  mountSurfaceDecal('pod_ramp_stencil', rampMesh, matRampDecal, [L.bayW * 0.72, L.bayH * 0.44], {
    face: '+z',
    offsetUV: [0, -0.06 * S],
    surfaceOffset: 0.005 * S,
    parent: doorOffset
  });

  const matUnitBadge = makeCanvasDecal('mat_pod_unit_badge', (ctx2d, w, h) => {
    ctx2d.fillStyle = pal.hull;
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#F2F5F8';
    ctx2d.lineWidth = 14;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, w * 0.42, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.fillStyle = '#F2F5F8';
    ctx2d.font = 'bold 124px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('V-07', w * 0.5, h * 0.52, w * 0.70);
  }, { width: 256, height: 256, roughness: 0.36, metalness: 0.18, clipCircle: true });

  mountSurfaceDecal('pod_side_badge_l', sidePlateL, matUnitBadge, [0.46 * S, 0.46 * S], {
    face: '+x',
    shape: 'circle',
    insideRecess: true,
    surfaceOffset: 0.005 * S,
    parent: animGroup
  });

  // 9. Structure knob: Asymmetric Comms/Beacon Mast (+X/-Z) & External Cryo-Supply Pod (-X)
  if (hasCommsAndSupply) {
    // Left-rear tactical comms pod & spinning transponder beacon
    const commsX = 0.54 * S;
    const commsZ = -0.36 * S;
    const commsBox = markNamedPart(makeMesh(
      'pod_comms_module',
      bakeConvexEdgeHighlight(makeRoundedBox(0.38 * S, 0.46 * S, 0.32 * S, 0.045 * S, 2, 2.45)),
      matFrame
    ));
    commsBox.position.set(commsX, L.collarY + L.collarH + 0.16 * S, commsZ);
    animGroup.add(commsBox);

    const commsLens = makeMesh('pod_comms_lens', new THREE.CylinderGeometry(0.08 * S, 0.08 * S, 0.05 * S, 12), matGlass);
    commsLens.rotation.x = Math.PI * 0.5;
    commsLens.position.set(commsX, L.collarY + L.collarH + 0.20 * S, commsZ + 0.16 * S);
    animGroup.add(commsLens);

    const mastTopY = L.noseTopY + 0.72 * S;
    makeStrutBetween('pod_comms_mast', [commsX, L.collarY + L.collarH + 0.34 * S, commsZ], [commsX, mastTopY, commsZ], [0.032 * S, 0.022 * S], matTrim, {
      parent: animGroup, embed: 0.03 * S
    });
    makeStrutBetween('pod_comms_whip', [commsX - 0.10 * S, L.collarY + L.collarH + 0.34 * S, commsZ - 0.06 * S], [commsX - 0.16 * S, mastTopY - 0.16 * S, commsZ - 0.10 * S], [0.016 * S, 0.009 * S], matTrim, {
      parent: animGroup, embed: 0.025 * S
    });

    const beaconPivot = markNamedPart(mountPivotAtLocal('beacon_core_pivot', animGroup, [commsX, mastTopY + 0.05 * S, commsZ], {
      role: 'energy_core',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['y'],
      idleMotion: { spinRpm: 24, spinAxis: 'y' }
    }));
    const beaconCore = makeMesh('pod_beacon_crystal', bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.11 * S, 0))), matGlow, false);
    beaconPivot.add(beaconCore);

    const beaconRingGeo = new THREE.TorusGeometry(0.15 * S, 0.018 * S, 8, 16);
    const beaconRing = makeMesh('pod_beacon_ring', beaconRingGeo, matTrim);
    beaconRing.rotation.x = Math.PI * 0.35;
    beaconPivot.add(beaconRing);
    beaconRingGeo.dispose();

    // Right-side (-X) external cryo-supply canister & twin curved coolant hoses
    const supplyX = -(L.hullW * 0.5 * sideMidTaper + 0.22 * S);
    const supplyY = L.hullBotY + L.hullH * 0.48;
    const supplyGeo = makeLatheProfile([
      [0, -0.34 * S],
      [0.14 * S, -0.34 * S],
      [0.17 * S, -0.26 * S],
      [0.17 * S, 0.26 * S],
      [0.14 * S, 0.34 * S],
      [0, 0.34 * S]
    ], 12);
    const supplyTank = markNamedPart(makeMesh('pod_cryo_canister', supplyGeo, matTrim));
    supplyTank.position.set(supplyX, supplyY, 0.12 * S);
    animGroup.add(supplyTank);
    supplyGeo.dispose();

    for (const dy of [-0.18 * S, 0.18 * S]) {
      makeStrutBetween(`pod_supply_clamp_${dy > 0 ? 't' : 'b'}`, [supplyX + 0.22 * S, supplyY + dy, 0.12 * S], [supplyX, supplyY + dy, 0.12 * S], 0.036 * S, matFrame, {
        parent: animGroup, embed: 0.03 * S
      });
    }

    const hoseGeo = makeTaperedTube([
      [supplyX, supplyY + 0.30 * S, 0.12 * S],
      [supplyX - 0.08 * S, supplyY + 0.50 * S, 0.02 * S],
      [supplyX + 0.24 * S, supplyY + 0.56 * S, -0.10 * S]
    ], [0.032 * S, 0.028 * S, 0.030 * S], 10, 8);
    const hoseMesh = makeMesh('pod_coolant_hose', hoseGeo, matFrame);
    animGroup.add(hoseMesh);
    hoseGeo.dispose();

    // Three aerodynamic stabilizer fins on upper nose shoulder
    const finGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
      [[0, 0], [0.34 * S, 0.06 * S], [0.22 * S, 0.52 * S], [0, 0.44 * S]],
      0.06 * S, 0.012 * S, { axis: 'z', cornerRadius: 0.018 * S }
    ));
    for (let fi = 0; fi < 3; fi++) {
      const ang = fi * (Math.PI * 2 / 3) - Math.PI * 0.5;
      const fin = makeMesh(`pod_aero_fin_${fi + 1}`, finGeo, matHull);
      fin.position.set(Math.sin(ang) * 0.62 * S, L.noseBotY - 0.04 * S, Math.cos(ang) * 0.62 * S);
      fin.rotation.y = ang + Math.PI * 0.5;
      animGroup.add(fin);
    }
    finGeo.dispose();
  }

  // 10. Mandatory sockets & analytical colliders
  addSocket('front_entry', animGroup, [0, L.plinthH, L.rPlinth * 0.85], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('roof_mount', animGroup, [0, L.noseTopY + 0.09 * S, 0], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });
  addSocket('interior_socket', animGroup, [0, L.bayBotY + 0.36 * S, L.bayCenterZ + 0.04 * S], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });

  addAutoCollider([plinthMesh, hullMesh, noseCapMesh], {
    name: 'col_drop_pod_body',
    type: 'box',
    parentNode: animGroup,
    layer: 'architecture'
  });
  addAutoCollider(rampMesh, {
    name: 'col_drop_pod_ramp',
    type: 'box',
    parentNode: doorOffset,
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