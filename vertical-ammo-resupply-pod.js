// Asset: vertical_ammo_resupply_pod | Pack: gameplay_trigger | OpenPoly3D V1.0 Recipe
// Tactical vertical drop-pod ammo resupply station with articulated clamshell doors,
// recessed two-tier ordnance bay, splayed shock-absorber landing pads, and orbital beacon.

export const meta = {
  id: 'vertical_ammo_resupply_pod',
  name: 'Vertical Ammo Resupply Pod',
  pack: 'gameplay_trigger',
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
  affordances: ['placeable_floor', 'openable_container', 'loot_source', 'interactable_trigger', 'customizable_colorway'],
  sceneTags: ['ammo', 'resupply', 'pod', 'tactical', 'scifi', 'military', 'trigger', 'industrial', 'hazard'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Center of lower ordnance bay for ammo pickups or status VFX',
    slot_1: 'Lower-left shelf slot for individual ammo packs or medkits',
    slot_2: 'Upper-left shelf slot for secondary ordnance or tactical gear',
    top_stack: 'Top crown of pod cap or beacon mast for signal VFX or small props'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'orbital_olive',
      options: ['orbital_olive', 'hazard_yellow', 'arctic_vanguard']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    podHeight: {
      type: 'number',
      group: 'proportion',
      default: 1.85,
      min: 1.50,
      max: 2.25,
      step: 0.05
    },
    hasAmmoLoad: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasBeaconMast: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    openAmount: {
      type: 'number',
      group: 'state',
      default: 0.35,
      min: 0.0,
      max: 1.0,
      step: 0.05
    },
    nightMode: {
      type: 'boolean',
      group: 'state',
      default: false
    }
  },
  presets: {
    default_hero: {
      label: 'Orbital Olive Resupply Pod',
      values: { colorway: 'orbital_olive', accentColor: '', podHeight: 1.85, hasAmmoLoad: true, hasBeaconMast: true, openAmount: 0.35, nightMode: false }
    },
    compact_min: {
      label: 'Compact Empty Drop Crate',
      values: { colorway: 'hazard_yellow', accentColor: '', podHeight: 1.50, hasAmmoLoad: false, hasBeaconMast: false, openAmount: 0.0, nightMode: false }
    },
    grand_max: {
      label: 'Grand Arctic Vanguard Pod',
      values: { colorway: 'arctic_vanguard', accentColor: '', podHeight: 2.25, hasAmmoLoad: true, hasBeaconMast: true, openAmount: 0.85, nightMode: false }
    },
    night_or_state: {
      label: 'Night Drop Beacon Active',
      values: { colorway: 'orbital_olive', accentColor: '#00E5FF', podHeight: 1.90, hasAmmoLoad: true, hasBeaconMast: true, openAmount: 0.65, nightMode: true }
    },
    alt_silhouette: {
      label: 'Low-Profile Hazard Dispenser',
      values: { colorway: 'hazard_yellow', accentColor: '#FF9E2C', podHeight: 1.70, hasAmmoLoad: true, hasBeaconMast: false, openAmount: 0.15, nightMode: false }
    }
  },
  relatedAssets: [
    'tactical_ammo_crate',
    'orbital_drop_beacon',
    'field_medkit_dispenser',
    'deployable_barricade_wall'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeLatheProfile, makeTaperedTube,
    makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['orbital_olive', 'hazard_yellow', 'arctic_vanguard'], 'orbital_olive');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const podHeight = clamp(options.podHeight, 1.50, 2.25, 1.85);
  const hasAmmoLoad = options.hasAmmoLoad !== undefined ? Boolean(options.hasAmmoLoad) : true;
  const hasBeaconMast = options.hasBeaconMast !== undefined ? Boolean(options.hasBeaconMast) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.35);
  const nightMode = Boolean(options.nightMode);

  setAppliedOptions({
    colorway, accentColor, podHeight, hasAmmoLoad, hasBeaconMast, openAmount, nightMode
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
    orbital_olive:   { armor: '#4E5D46', frame: '#323942', trim: '#D4A24C', rubber: '#262A30', ammo: '#3B6E4C', core: '#FF9E2C' },
    hazard_yellow:   { armor: '#D9A326', frame: '#2E343D', trim: '#B8C4D0', rubber: '#22262B', ammo: '#4A5942', core: '#00E5FF' },
    arctic_vanguard: { armor: '#C8D3DC', frame: '#3A434E', trim: '#D65A31', rubber: '#282D34', ammo: '#3D5A73', core: '#00E5FF' }
  };
  const pal = PALETTES[colorway] || PALETTES.orbital_olive;
  const coreHex = resolveHex(accentColor, pal.core);

  const S = podHeight / 1.85;
  const basePadH = 0.045 * S;
  const baseClearY = 0.14 * S;
  const plinthH = 0.16 * S;
  const bayW = 0.72 * S;
  const bayH = 0.96 * S;
  const bayD = 0.56 * S;
  const wallT = 0.068 * S;
  const recessD = 0.38 * S;
  const bayBotY = baseClearY + plinthH;
  const bayCenterY = bayBotY + bayH * 0.5;
  const bayTopY = bayBotY + bayH;
  const bayFrontZ = bayD * 0.5;
  const bayBackZ = -bayD * 0.5;
  const headerH = 0.17 * S;
  const headerY = bayTopY + headerH * 0.5;
  const capBotY = bayTopY + headerH;
  const capH = 0.22 * S;
  const mastH = hasBeaconMast ? 0.30 * S : 0.0;
  const doorW = (bayW - wallT * 1.1) * 0.5 - 0.008 * S;
  const doorH = bayH - wallT * 1.15;
  const doorThick = 0.042 * S;
  const footSpreadX = bayW * 0.5 + 0.14 * S;
  const footSpreadZ = bayD * 0.5 + 0.13 * S;
  const rCap = 0.26 * S;
  const rMast = 0.068 * S;
  const rBeacon = 0.062 * S;
  const rShell = 0.014 * S;
  const smooth = roleProfile.smoothness || 2.45;
  const wPreset = roleProfile.weatheringPreset || 'subtle';

  const L = strictLayout({
    S, podHeight, basePadH, baseClearY, plinthH,
    bayW, bayH, bayD, wallT, recessD,
    bayBotY, bayCenterY, bayTopY, bayFrontZ, bayBackZ,
    headerH, headerY, capBotY, capH, mastH,
    doorW, doorH, doorThick, footSpreadX, footSpreadZ,
    rCap, rMast, rBeacon, rShell, smooth,
    hasAmmoLoad, hasBeaconMast
  });

  const matArmor = makeMat('mat_pod_armor', 'primary_surface', {
    color: pal.armor, roughness: 0.44, metalness: 0.18, hdrMetalness: 0.42,
    microTexture: true, microKind: 'panel_lines', weathering: wPreset
  });
  const matFrame = makeMat('mat_pod_frame', 'metal_hardware', {
    color: pal.frame, roughness: 0.32, metalness: 0.54, hdrMetalness: 0.88,
    microTexture: true, microKind: 'metal', weathering: wPreset
  });
  const matTrim = makeMat('mat_pod_trim', 'metal_hardware', {
    color: pal.trim, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.92,
    microTexture: true, microKind: 'metal'
  });
  const matRubber = makeMat('mat_pod_rubber', 'secondary_trim', {
    color: pal.rubber, roughness: 0.86, metalness: 0.02,
    microTexture: true, microKind: 'rubber'
  });
  const matAmmo = makeMat('mat_ammo_case', 'cloth_accent', {
    color: pal.ammo, roughness: 0.72, metalness: 0.05,
    microTexture: true, microKind: 'knurled_grip'
  });
  const matGlass = makeMat('mat_beacon_glass', 'glass_clear', {
    color: '#AEE4FF', roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.42, depthWrite: false, side: THREE.FrontSide
  });
  const matCore = makeMat('mat_pod_emissive', 'emissive_core', {
    color: coreHex, roughness: 0.14, metalness: 0.10,
    emissive: coreHex, emissiveIntensity: nightMode ? 1.45 : 0.22,
    dayEmissive: coreHex, dayEmissiveIntensity: 0.22,
    nightEmissive: coreHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.orbital_olive;
    const cHex = rHex(applied.accentColor, p.core);
    if (matByName.mat_pod_armor) matByName.mat_pod_armor.color.set(p.armor);
    if (matByName.mat_pod_frame) matByName.mat_pod_frame.color.set(p.frame);
    if (matByName.mat_pod_trim) matByName.mat_pod_trim.color.set(p.trim);
    if (matByName.mat_pod_rubber) matByName.mat_pod_rubber.color.set(p.rubber);
    if (matByName.mat_ammo_case) matByName.mat_ammo_case.color.set(p.ammo);
    if (matByName.mat_pod_emissive) {
      matByName.mat_pod_emissive.color.set(cHex);
      setDayEmissive(matByName.mat_pod_emissive, cHex, 0.22);
      setNightEmissive(matByName.mat_pod_emissive, cHex, 1.45);
    }
  });

  const octPts = (rx, rz, cut) => [
    [-rx + cut, -rz], [rx - cut, -rz], [rx, -rz + cut], [rx, rz - cut],
    [rx - cut, rz], [-rx + cut, rz], [-rx, rz - cut], [-rx, -rz + cut]
  ];

  // --- Lower Impact Plinth & Splayed Shock-Absorber Landing Legs ---
  const plinthGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    octPts(L.bayW * 0.54, L.bayD * 0.56, 0.10 * S),
    L.plinthH, 0.016 * S, { axis: 'y', bevelSegments: 2 }
  ));
  const plinthMesh = markNamedPart(makeMesh('pod_impact_plinth', plinthGeo, matFrame));
  plinthMesh.position.set(0, L.baseClearY + L.plinthH * 0.5, 0);
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  const shockCoreGeo = makeLatheProfile([
    [0, 0], [0.16 * S, 0], [0.18 * S, 0.03 * S], [0.14 * S, 0.11 * S], [0.19 * S, L.baseClearY + 0.03 * S], [0, L.baseClearY + 0.03 * S]
  ], 16);
  const shockCore = makeMesh('pod_center_thruster_bell', shockCoreGeo, matRubber);
  shockCore.position.set(0, 0.018 * S, 0);
  animGroup.add(shockCore);
  shockCoreGeo.dispose();

  const footGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.18 * S, L.basePadH, 0.18 * S, 0.016 * S, 2, L.smooth));
  const collarGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.095 * S, 0.12 * S, 0.095 * S, 0.012 * S, 1, L.smooth));
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
      const fx = sx * L.footSpreadX;
      const fz = sz * L.footSpreadZ;
      const foot = makeMesh(`pod_foot_${tag}`, footGeo, matRubber);
      foot.position.set(fx, L.basePadH * 0.5, fz);
      animGroup.add(foot);

      const collar = makeMesh(`pod_leg_anchor_${tag}`, collarGeo, matTrim);
      collar.position.set(sx * (L.bayW * 0.45), L.baseClearY + L.plinthH * 0.55, sz * (L.bayD * 0.44));
      animGroup.add(collar);

      makeStrutBetween(
        `pod_leg_strut_${tag}`,
        [sx * (L.bayW * 0.42), L.baseClearY + L.plinthH * 0.55, sz * (L.bayD * 0.42)],
        [fx, L.basePadH * 0.85, fz],
        [0.032 * S, 0.026 * S],
        matFrame,
        { embed: 0.025 * S, radialSeg: 10, parent: animGroup }
      );
      makeStrutBetween(
        `pod_leg_piston_${tag}`,
        [sx * (L.bayW * 0.36), L.baseClearY + 0.03 * S, sz * (L.bayD * 0.34)],
        [fx * 0.88, L.basePadH + 0.02 * S, fz * 0.88],
        [0.016 * S, 0.014 * S],
        matTrim,
        { embed: 0.020 * S, radialSeg: 8, parent: animGroup }
      );
    }
  }
  footGeo.dispose();
  collarGeo.dispose();

  // --- Main Vertical Recessed Ordnance Bay (True Hollow +Z Cavity) ---
  const bayGeo = makeRecessedPanel(L.bayW, L.bayH, L.bayD, L.wallT, L.recessD, 0.018 * S, { face: '+z' });
  const bayMesh = markNamedPart(makeMesh('pod_chassis_bay', bayGeo, matArmor));
  bayMesh.position.set(0, L.bayCenterY, 0);
  animGroup.add(bayMesh);
  bayGeo.dispose();

  const innerLedGeo = makeRoundedBox(L.bayW - L.wallT * 2.4, 0.022 * S, 0.032 * S, 0.005 * S, 1, 2.5);
  const innerLed = makeMesh('pod_bay_led_strip', innerLedGeo, matCore, false);
  innerLed.position.set(0, L.bayTopY - L.wallT - 0.012 * S, L.bayFrontZ - 0.07 * S);
  animGroup.add(innerLed);
  innerLedGeo.dispose();

  // --- Side Armor Ribs, Rear Heatsink Fins & Conduit (4-View Detail) ---
  const sideRibGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.048 * S, L.bayH * 0.84, 0.16 * S, 0.012 * S, 1, L.smooth));
  const bumperGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.09 * S, L.bayD * 0.82, 0.014 * S, 1, L.smooth));
  for (const sx of [-1, 1]) {
    const sideTag = sx > 0 ? 'l' : 'r';
    const rib = makeMesh(`pod_side_rib_${sideTag}`, sideRibGeo, matFrame);
    rib.position.set(sx * (L.bayW * 0.5 + 0.016 * S), L.bayCenterY, -0.04 * S);
    animGroup.add(rib);

    const bumper = makeMesh(`pod_side_bumper_${sideTag}`, bumperGeo, matRubber);
    bumper.position.set(sx * (L.bayW * 0.5 + 0.022 * S), L.bayBotY + 0.07 * S, 0);
    animGroup.add(bumper);
  }
  sideRibGeo.dispose();
  bumperGeo.dispose();

  const finGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bayW * 0.62, 0.028 * S, 0.055 * S, 0.007 * S, 1, 2.8));
  for (let fi = 0; fi < 5; fi++) {
    const fin = makeMesh(`pod_rear_heatsink_${fi + 1}`, finGeo, matFrame);
    fin.position.set(0, L.bayBotY + 0.16 * S + fi * 0.075 * S, L.bayBackZ - 0.018 * S);
    animGroup.add(fin);
  }
  finGeo.dispose();

  const cableGeo = makeTaperedTube([
    [-L.bayW * 0.28, L.bayBotY + 0.10 * S, L.bayBackZ - 0.025 * S],
    [-L.bayW * 0.34, L.bayCenterY, L.bayBackZ - 0.065 * S],
    [-L.bayW * 0.24, L.bayTopY + 0.04 * S, L.bayBackZ - 0.030 * S]
  ], 0.018 * S, 12, 8);
  const cableMesh = makeMesh('pod_rear_conduit', cableGeo, matRubber);
  animGroup.add(cableMesh);
  cableGeo.dispose();

  // --- Upper Header Fascia, Octagonal Cap & Optional Beacon Mast ---
  const headerGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bayW * 1.04, L.headerH, L.bayD * 1.03, 0.022 * S, 2, L.smooth, 0.94));
  const headerMesh = markNamedPart(makeMesh('pod_upper_header', headerGeo, matArmor));
  headerMesh.position.set(0, L.headerY, 0);
  animGroup.add(headerMesh);
  headerGeo.dispose();

  const capGeo = makeLatheProfile([
    [0, 0], [L.rCap * 1.18, 0], [L.rCap * 1.12, L.capH * 0.42],
    [L.rCap * 0.78, L.capH * 0.88], [L.rCap * 0.58, L.capH], [0, L.capH]
  ], 8);
  const capMesh = markNamedPart(makeMesh('pod_nose_cap', capGeo, matFrame));
  capMesh.rotation.y = Math.PI / 8;
  capMesh.position.set(0, L.capBotY - 0.012 * S, 0);
  animGroup.add(capMesh);
  capGeo.dispose();

  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    makeStrutBetween(
      `pod_lift_bail_${tag}`,
      [sx * (L.bayW * 0.34), L.capBotY + 0.02 * S, -0.08 * S],
      [sx * (L.bayW * 0.34), L.capBotY + 0.02 * S, 0.08 * S],
      0.015 * S,
      matTrim,
      { embed: 0.018 * S, radialSeg: 8, parent: animGroup }
    );
  }

  // --- Core Pivot (Orbital Beacon Core) ---
  const beaconBaseY = L.capBotY + L.capH - 0.01 * S;
  let topStackY = beaconBaseY + 0.09 * S;

  if (L.hasBeaconMast) {
    const mastGeo = makeLatheProfile([
      [0, 0], [L.rMast * 1.35, 0], [L.rMast, L.mastH * 0.25],
      [L.rMast * 0.82, L.mastH * 0.88], [L.rMast * 1.15, L.mastH], [0, L.mastH]
    ], 12);
    const mastMesh = markNamedPart(makeMesh('pod_beacon_mast', mastGeo, matFrame));
    mastMesh.position.set(0, beaconBaseY, 0);
    animGroup.add(mastMesh);
    mastGeo.dispose();

    const finletGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
      [[0, 0], [0.11 * S, 0.02 * S], [0.09 * S, 0.14 * S], [0, 0.18 * S]],
      0.016 * S, 0.004 * S, { axis: 'z', bevelSegments: 1 }
    ));
    for (const sx of [-1, 1]) {
      const finlet = makeMesh(`pod_mast_finlet_${sx > 0 ? 'l' : 'r'}`, finletGeo, matTrim);
      finlet.position.set(sx * (L.rMast * 0.72), beaconBaseY + L.mastH * 0.20, 0);
      if (sx < 0) finlet.rotation.y = Math.PI;
      animGroup.add(finlet);
    }
    finletGeo.dispose();

    const whipGeo = makeTaperedTube([
      [L.rCap * 0.55, L.capBotY + L.capH * 0.55, -0.06 * S],
      [L.rCap * 0.68, L.capBotY + L.capH + L.mastH * 0.65, -0.10 * S],
      [L.rCap * 0.74, L.capBotY + L.capH + L.mastH * 1.12, -0.13 * S]
    ], [0.012 * S, 0.008 * S, 0.004 * S], 8, 6);
    const whipMesh = makeMesh('pod_comms_antenna', whipGeo, matFrame);
    animGroup.add(whipMesh);
    whipGeo.dispose();

    topStackY = beaconBaseY + L.mastH + L.rBeacon * 2.1;
  }

  const corePivotY = L.hasBeaconMast ? beaconBaseY + L.mastH + L.rBeacon * 0.85 : beaconBaseY + L.rBeacon * 0.72;
  const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, corePivotY, 0], {
    role: 'energy_core',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-360, 360] },
    idleMotion: { spinRpm: 16, spinAxis: 'y', bobAmpMeters: 0.0, bobHz: 0.0 }
  }));

  const beaconCoreGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rBeacon * 0.78, 0)));
  const beaconCore = makeMesh('pod_beacon_core', beaconCoreGeo, matCore, false);
  corePivot.add(beaconCore);
  beaconCoreGeo.dispose();

  const beaconDomeGeo = new THREE.SphereGeometry(L.rBeacon * 1.28, 16, 12);
  const beaconDome = makeMesh('pod_beacon_lens', beaconDomeGeo, matGlass, false);
  beaconDome.position.set(0, corePivotY, 0);
  animGroup.add(beaconDome);
  beaconDomeGeo.dispose();

  const beaconCapGeo = makeLatheProfile([
    [0, 0], [L.rBeacon * 1.05, 0], [L.rBeacon * 0.72, 0.028 * S], [0, 0.032 * S]
  ], 12);
  const beaconCap = makeMesh('pod_beacon_cap', beaconCapGeo, matTrim);
  beaconCap.position.set(0, corePivotY + L.rBeacon * 1.08, 0);
  animGroup.add(beaconCap);
  beaconCapGeo.dispose();

  // --- Stencil Decals (Front Unobstructed Header & Rear Service Plate) ---
  const matFrontDecal = makeCanvasDecal('mat_pod_front_stencil', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#1E2329';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = '#E6B232';
    for (let i = -2; i < 10; i++) {
      ctx2d.beginPath();
      ctx2d.moveTo(i * 36, 0);
      ctx2d.lineTo(i * 36 + 18, 0);
      ctx2d.lineTo(i * 36 + 4, 20);
      ctx2d.lineTo(i * 36 - 14, 20);
      ctx2d.closePath();
      ctx2d.fill();
    }
    ctx2d.strokeStyle = '#E6B232';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(8, 24, w - 16, h - 32);
    ctx2d.fillStyle = '#F4F7FA';
    ctx2d.font = 'bold 40px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('AMMO POD', w * 0.5, h * 0.62, w - 36);
  }, { width: 256, height: 96, roughness: 0.36, metalness: 0.15 });

  mountSurfaceDecal('pod_header_stencil', headerMesh, matFrontDecal, [L.bayW * 0.72, L.headerH * 0.68], {
    face: '+z',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  const matRearDecal = makeCanvasDecal('mat_pod_rear_stencil', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#252B33';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 5;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#E6B232';
    ctx2d.font = 'bold 28px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('DROP-04', w * 0.5, h * 0.38, w - 28);
    ctx2d.fillStyle = '#B8C4D0';
    ctx2d.font = 'bold 18px sans-serif';
    ctx2d.fillText('ORDNANCE', w * 0.5, h * 0.72, w - 28);
  }, { width: 192, height: 112, roughness: 0.42, metalness: 0.18 });

  mountSurfaceDecal('pod_rear_plate', bayMesh, matRearDecal, [L.bayW * 0.46, 0.18 * S], {
    face: '-z',
    offsetUV: [0, L.bayH * 0.24],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // --- Interior Shelves & Ammo Resupply Packs (Structure Knob) ---
  if (L.hasAmmoLoad) {
    const innerW = L.bayW - L.wallT * 2.15;
    const shelfD = L.recessD - 0.06 * S;
    const shelfZ = L.bayFrontZ - L.recessD + shelfD * 0.5 + 0.01 * S;
    const shelfGeo = bakeConvexEdgeHighlight(makeRoundedBox(innerW, 0.026 * S, shelfD, 0.006 * S, 1, 2.8));

    const shelfLowY = L.bayBotY + L.wallT + 0.018 * S;
    const shelfMidY = L.bayCenterY + 0.015 * S;
    for (const [si, sy] of [[1, shelfLowY], [2, shelfMidY]]) {
      const shelf = makeMesh(`pod_shelf_${si}`, shelfGeo, matFrame);
      shelf.position.set(0, sy, shelfZ);
      animGroup.add(shelf);
    }
    shelfGeo.dispose();

    const packW = innerW * 0.43;
    const packH = 0.21 * S;
    const packD = shelfD * 0.76;
    const packGeo = bakeConvexEdgeHighlight(makeRoundedBox(packW, packH, packD, 0.016 * S, 2, L.smooth));
    const latchGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.055 * S, 0.018 * S, 0.005 * S, 1, 2.8));
    const handleGeo = bakeConvexEdgeHighlight(makeRoundedBox(packW * 0.42, 0.024 * S, 0.024 * S, 0.006 * S, 1, 2.8));

    for (const [rowIdx, sy] of [[1, shelfLowY], [2, shelfMidY]]) {
      for (const sx of [-1, 1]) {
        const tag = `r${rowIdx}_${sx > 0 ? 'l' : 'r'}`;
        const px = sx * (packW * 0.54);
        const py = sy + 0.013 * S + packH * 0.5;
        const pack = markNamedPart(makeMesh(`ammo_pack_${tag}`, packGeo, matAmmo));
        pack.position.set(px, py, shelfZ + 0.01 * S);
        animGroup.add(pack);

        const latch = makeMesh(`ammo_latch_${tag}`, latchGeo, matTrim);
        latch.position.set(px, py + 0.01 * S, shelfZ + 0.01 * S + packD * 0.5 + 0.006 * S);
        animGroup.add(latch);

        const handle = makeMesh(`ammo_handle_${tag}`, handleGeo, matFrame);
        handle.position.set(px, py + packH * 0.5 + 0.008 * S, shelfZ + 0.01 * S);
        animGroup.add(handle);
      }
    }
    packGeo.dispose();
    latchGeo.dispose();
    handleGeo.dispose();

    const shellGeo = makeLatheProfile([
      [0, 0], [L.rShell, 0], [L.rShell, 0.058 * S],
      [L.rShell * 0.72, 0.072 * S], [L.rShell * 0.52, 0.095 * S], [0, 0.112 * S]
    ], 10);
    for (let ci = 0; ci < 3; ci++) {
      const shell = makeMesh(`ammo_shell_${ci + 1}`, shellGeo, matTrim);
      shell.position.set(-0.032 * S + ci * 0.032 * S, shelfMidY + 0.013 * S, shelfZ + packD * 0.36);
      animGroup.add(shell);
    }
    shellGeo.dispose();
  }

  // --- Articulated Clamshell Bay Doors (Zeroed Rest Pose + Full-Arc Clearance) ---
  const doorHingeZ = L.bayFrontZ + L.doorThick * 0.5 + 0.006 * S;
  const doorHingeX = L.bayW * 0.5 - L.wallT * 0.48;
  const doorOpenRad = openAmount * 1.65;

  const doorGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.doorW, L.doorH, L.doorThick, 0.014 * S, 2, L.smooth));
  const doorPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.doorW * 0.74, L.doorH * 0.22, 0.016 * S, 0.006 * S, 1, 2.8));
  const doorLedGeo = makeRoundedBox(L.doorW * 0.45, 0.022 * S, 0.014 * S, 0.004 * S, 1, 2.5);
  const hingeKnuckleGeo = new THREE.CylinderGeometry(0.018 * S, 0.018 * S, 0.075 * S, 10);

  const doorLPivot = markNamedPart(mountPivotAtLocal('door_l_pivot', animGroup, [doorHingeX, L.bayCenterY, doorHingeZ], {
    role: 'door_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [0, 110] },
    defaultOpenRatio: openAmount
  }));
  const doorLOffset = makeOffsetGroup(doorLPivot, 'door_l_open_offset', { rot: [0, doorOpenRad, 0] });

  const doorLMesh = markNamedPart(makeMesh('pod_door_l', doorGeo, matArmor));
  doorLMesh.position.set(-L.doorW * 0.5, 0, 0);
  doorLOffset.add(doorLMesh);

  const doorLPlate = makeMesh('pod_door_l_plate', doorPlateGeo, matFrame);
  doorLPlate.position.set(-L.doorW * 0.5, -L.doorH * 0.24, L.doorThick * 0.5 + 0.005 * S);
  doorLOffset.add(doorLPlate);

  const doorLLed = makeMesh('pod_door_l_led', doorLedGeo, matCore, false);
  doorLLed.position.set(-L.doorW * 0.5, L.doorH * 0.34, L.doorThick * 0.5 + 0.006 * S);
  doorLOffset.add(doorLLed);

  makeStrutBetween(
    'pod_door_l_handle',
    [-L.doorW + 0.048 * S, -0.09 * S, L.doorThick * 0.5 + 0.024 * S],
    [-L.doorW + 0.048 * S, 0.09 * S, L.doorThick * 0.5 + 0.024 * S],
    0.012 * S,
    matTrim,
    { embed: 0.014 * S, radialSeg: 8, parent: doorLOffset }
  );

  const doorRPivot = markNamedPart(mountPivotAtLocal('door_r_pivot', animGroup, [-doorHingeX, L.bayCenterY, doorHingeZ], {
    role: 'door_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-110, 0] },
    defaultOpenRatio: openAmount
  }));
  const doorROffset = makeOffsetGroup(doorRPivot, 'door_r_open_offset', { rot: [0, -doorOpenRad, 0] });

  const doorRMesh = markNamedPart(makeMesh('pod_door_r', doorGeo, matArmor));
  doorRMesh.position.set(L.doorW * 0.5, 0, 0);
  doorROffset.add(doorRMesh);

  const doorRPlate = makeMesh('pod_door_r_plate', doorPlateGeo, matFrame);
  doorRPlate.position.set(L.doorW * 0.5, -L.doorH * 0.24, L.doorThick * 0.5 + 0.005 * S);
  doorROffset.add(doorRPlate);

  const doorRLed = makeMesh('pod_door_r_led', doorLedGeo, matCore, false);
  doorRLed.position.set(L.doorW * 0.5, L.doorH * 0.34, L.doorThick * 0.5 + 0.006 * S);
  doorROffset.add(doorRLed);

  makeStrutBetween(
    'pod_door_r_handle',
    [L.doorW - 0.048 * S, -0.09 * S, L.doorThick * 0.5 + 0.024 * S],
    [L.doorW - 0.048 * S, 0.09 * S, L.doorThick * 0.5 + 0.024 * S],
    0.012 * S,
    matTrim,
    { embed: 0.014 * S, radialSeg: 8, parent: doorROffset }
  );

  for (const sx of [-1, 1]) {
    for (const sy of [-0.28 * S, 0.28 * S]) {
      const kn = makeMesh(`pod_hinge_${sx > 0 ? 'l' : 'r'}_${sy > 0 ? 'top' : 'bot'}`, hingeKnuckleGeo, matTrim);
      kn.position.set(sx * doorHingeX, L.bayCenterY + sy, doorHingeZ - 0.008 * S);
      animGroup.add(kn);
    }
  }
  doorGeo.dispose();
  doorPlateGeo.dispose();
  doorLedGeo.dispose();
  hingeKnuckleGeo.dispose();

  // --- Side Emergency Release Lever (Asymmetric Hero Accent & Secondary Joint) ---
  const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [-(L.bayW * 0.5 + 0.036 * S), L.bayCenterY + 0.08 * S, 0.08 * S], {
    role: 'trigger_lever',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-55, 25] },
    defaultOpenRatio: openAmount
  }));
  const leverOffset = makeOffsetGroup(leverPivot, 'lever_pull_offset', { rot: [-openAmount * 0.72, 0, 0] });

  makeStrutBetween(
    'pod_lever_arm',
    [0, 0, 0],
    [-0.028 * S, 0.14 * S, 0.04 * S],
    0.012 * S,
    matFrame,
    { embed: 0.012 * S, radialSeg: 8, parent: leverOffset }
  );
  const gripGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, 0.038 * S, 0.064 * S, 0.010 * S, 1, 2.8));
  const leverGrip = makeMesh('pod_lever_grip', gripGeo, matTrim);
  leverGrip.position.set(-0.028 * S, 0.15 * S, 0.045 * S);
  leverOffset.add(leverGrip);
  gripGeo.dispose();

  // --- Sockets & Colliders ---
  addSocket('interior_socket', animGroup, [0, L.bayBotY + L.wallT + 0.14 * S, L.bayFrontZ - L.recessD * 0.45], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('slot_1', animGroup, [L.bayW * 0.16, L.bayBotY + L.wallT + 0.04 * S, L.bayFrontZ - L.recessD * 0.45], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });
  addSocket('slot_2', animGroup, [L.bayW * 0.16, L.bayCenterY + 0.04 * S, L.bayFrontZ - L.recessD * 0.45], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });
  addSocket('top_stack', animGroup, [0, topStackY, 0], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });

  addAutoCollider([plinthMesh, bayMesh, headerMesh, capMesh], {
    name: 'col_pod_chassis',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(doorLMesh, {
    name: 'col_door_l',
    type: 'box',
    parentNode: doorLOffset,
    layer: 'mechanism'
  });
  addAutoCollider(doorRMesh, {
    name: 'col_door_r',
    type: 'box',
    parentNode: doorROffset,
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