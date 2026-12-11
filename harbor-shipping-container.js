// Asset: harbor_shipping_container | Pack: destructible_debris | OpenPoly3D V1.0 Recipe
// Openable ISO harbor shipping container with corrugated steel walls, hinged double cargo doors, and interior freight.
// Rig: hinge_mechanism (door_l_pivot, door_r_pivot) | Alignment: bottom-only (+Z doors)

export const meta = {
  id: 'harbor_shipping_container',
  name: 'Harbor Shipping Container',
  pack: 'destructible_debris',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 2.35,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_container', 'stackable_cargo', 'customizable_colorway'],
  sceneTags: ['harbor', 'port', 'shipping', 'container', 'cargo', 'industrial', 'logistics', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Center of container cargo bay floor for loot crates or props',
    top_stack: 'Top roof center for stacking another shipping container or crane spreader',
    slot_1: 'Front-left interior cargo deck slot',
    slot_2: 'Rear interior cargo deck slot'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'maersk_blue',
      options: ['maersk_blue', 'rust_crimson', 'port_ochre', 'evergreen_teal']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    containerLength: {
      type: 'number',
      group: 'proportion',
      default: 3.80,
      min: 2.80,
      max: 4.80,
      step: 0.20
    },
    hasInteriorCargo: {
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
      max: 1.3,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Harbor Blue 20ft Unit',
      values: { colorway: 'maersk_blue', accentColor: '', containerLength: 3.80, hasInteriorCargo: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Empty Yard Box',
      values: { colorway: 'port_ochre', accentColor: '', containerLength: 2.80, hasInteriorCargo: false, openAmount: 0.0, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Heavy Crimson Freight',
      values: { colorway: 'rust_crimson', accentColor: '', containerLength: 4.80, hasInteriorCargo: true, openAmount: 0.7, nightMode: false, scale: 1.20 }
    },
    night_or_state: {
      label: 'Night Dock Inspection',
      values: { colorway: 'evergreen_teal', accentColor: '#FF9E2C', containerLength: 4.00, hasInteriorCargo: true, openAmount: 0.5, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Open Empty Red Shell',
      values: { colorway: 'rust_crimson', accentColor: '#00E5FF', containerLength: 3.20, hasInteriorCargo: false, openAmount: 0.85, nightMode: false, scale: 0.90 }
    }
  },
  relatedAssets: [
    'harbor_wooden_cargo_pallet',
    'industrial_hazmat_drum_cluster',
    'port_safety_bollard_lamp',
    'dockside_cargo_crate'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeLatheProfile,
    makeBeveledExtrude, bakeConvexEdgeHighlight, makeStrutBetween,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['maersk_blue', 'rust_crimson', 'port_ochre', 'evergreen_teal'], 'maersk_blue');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const containerLength = clamp(options.containerLength, 2.80, 4.80, 3.80);
  const hasInteriorCargo = options.hasInteriorCargo !== undefined ? Boolean(options.hasInteriorCargo) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.7, 1.3, 1.0);

  setAppliedOptions({
    colorway, accentColor, containerLength, hasInteriorCargo, openAmount, nightMode, scale: scaleVal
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
    maersk_blue:    { body: '#2C6FA3', frame: '#214F75', hazard: '#F2B83B', drum: '#D9534F', beacon: '#FF9E2C', code: 'MAEU 482190' },
    rust_crimson:   { body: '#A8383B', frame: '#7A2729', hazard: '#E8A838', drum: '#2F6FD6', beacon: '#FF9E2C', code: 'HLCU 771042' },
    port_ochre:     { body: '#C98A2E', frame: '#8F5F1D', hazard: '#3A414A', drum: '#3B8C5A', beacon: '#00E5FF', code: 'MSCU 309518' },
    evergreen_teal: { body: '#287A68', frame: '#1B574A', hazard: '#F2B83B', drum: '#D46A32', beacon: '#FF9E2C', code: 'EGHU 615824' }
  };
  const pal = PALETTES[colorway] || PALETTES.maersk_blue;
  const beaconHex = resolveHex(accentColor, pal.beacon);

  const S = scaleVal;
  const contW = 2.04 * S;
  const contH = 2.12 * S;
  const contD = containerLength * S;
  const castSize = 0.145 * S;
  const skidH = 0.024 * S;
  const shellH = contH - skidH;
  const wallThick = 0.075 * S;
  const innerW = contW - wallThick * 2;
  const innerH = shellH - wallThick * 2;
  const cavityFloorY = skidH + wallThick;
  const deckH = 0.026 * S;
  const deckTopY = cavityFloorY + deckH;
  const cavityCeilY = contH - wallThick;
  const cavityBackZ = -contD * 0.5 + wallThick * 1.45;
  const innerD = contD * 0.5 - cavityBackZ;
  const doorThick = 0.062 * S;
  const doorW = innerW * 0.5 - 0.006 * S;
  const doorH = innerH - 0.012 * S;
  const doorCenterY = skidH + shellH * 0.5;
  const doorHingeX = contW * 0.5 - wallThick * 0.55;
  const doorHingeZ = contD * 0.5 - 0.008 * S;
  const sideRibCount = clamp(Math.round(containerLength * 2.4), 6, 12, 9);
  const roofRibCount = clamp(Math.round(containerLength * 2.1), 5, 11, 8);
  const rRod = 0.014 * S;
  const rDrum = 0.21 * S;
  const rBeacon = 0.055 * S;

  const L = strictLayout({
    S, contW, contH, contD, castSize, skidH, shellH, wallThick,
    innerW, innerH, innerD, cavityFloorY, deckH, deckTopY, cavityCeilY, cavityBackZ,
    doorThick, doorW, doorH, doorCenterY, doorHingeX, doorHingeZ,
    sideRibCount, roofRibCount, rRod, rDrum, rBeacon
  });

  const smoothVal = roleProfile ? roleProfile.smoothness : 2.55;
  const matBody = makeMat('mat_container_body', 'primary_surface', {
    color: pal.body, roughness: 0.46, metalness: 0.26, hdrMetalness: 0.50,
    microTexture: true, microKind: 'panel_lines', weathering: 'subtle'
  });
  const matFrame = makeMat('mat_container_frame', 'secondary_trim', {
    color: pal.frame, roughness: 0.54, metalness: 0.34, hdrMetalness: 0.62,
    weathering: 'subtle'
  });
  const matSteel = makeMat('mat_container_steel', 'metal_hardware', {
    color: '#BAC6D2', roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
  });
  const matDarkIron = makeMat('mat_container_iron', 'metal_hardware', {
    color: '#3A414A', roughness: 0.40, metalness: 0.52, hdrMetalness: 0.82
  });
  const matRubber = makeMat('mat_container_rubber', 'secondary_trim', {
    color: '#252930', roughness: 0.88, metalness: 0.02,
    microTexture: true, microKind: 'rubber'
  });
  const matWood = makeMat('mat_container_wood', 'wood_natural', {
    color: '#9C6B3F', roughness: 0.78, metalness: 0.02,
    microTexture: true, microKind: 'wood'
  });
  const matWoodDark = makeMat('mat_container_wood_dark', 'wood_natural', {
    color: '#6E4726', roughness: 0.82, metalness: 0.02,
    microTexture: true, microKind: 'wood'
  });
  const matHazard = makeMat('mat_container_hazard', 'secondary_trim', {
    color: pal.hazard, roughness: 0.38, metalness: 0.18
  });
  const matDrum = makeMat('mat_cargo_drum', 'secondary_trim', {
    color: pal.drum, roughness: 0.36, metalness: 0.32, hdrMetalness: 0.58
  });
  const matBeacon = makeMat('mat_container_beacon', 'emissive_core', {
    color: beaconHex, roughness: 0.14, metalness: 0.12,
    emissive: beaconHex, emissiveIntensity: nightMode ? 1.45 : 0.15,
    dayEmissive: beaconHex, dayEmissiveIntensity: 0.15,
    nightEmissive: beaconHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });
  const matInteriorLed = makeMat('mat_interior_led', 'emissive_core', {
    color: '#FFF6E5', roughness: 0.16, metalness: 0.05,
    emissive: '#FFF6E5', emissiveIntensity: nightMode ? 1.25 : 0.05,
    dayEmissive: '#FFF6E5', dayEmissiveIntensity: 0.05,
    nightEmissive: '#FFF6E5', nightEmissiveIntensity: 1.25
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.maersk_blue;
    const bHex = rHex(applied.accentColor, p.beacon);
    if (matByName.mat_container_body) matByName.mat_container_body.color.set(p.body);
    if (matByName.mat_container_frame) matByName.mat_container_frame.color.set(p.frame);
    if (matByName.mat_container_hazard) matByName.mat_container_hazard.color.set(p.hazard);
    if (matByName.mat_cargo_drum) matByName.mat_cargo_drum.color.set(p.drum);
    if (matByName.mat_container_beacon) {
      matByName.mat_container_beacon.color.set(bHex);
      setDayEmissive(matByName.mat_container_beacon, bHex, 0.15);
      setNightEmissive(matByName.mat_container_beacon, bHex, 1.45);
    }
    if (matByName.mat_interior_led) {
      setDayEmissive(matByName.mat_interior_led, '#FFF6E5', 0.05);
      setNightEmissive(matByName.mat_interior_led, '#FFF6E5', 1.25);
    }
  });

  // 1. Hollow Steel Container Shell (opens toward +Z)
  const shellGeo = makeRecessedPanel(L.contW, L.shellH, L.contD, L.wallThick, L.contD - L.wallThick * 1.45, 0.016 * S, { upAxis: '+z' });
  const shellMesh = markNamedPart(makeMesh('container_shell', shellGeo, matBody));
  shellMesh.position.set(0, L.skidH + L.shellH * 0.5, 0);
  animGroup.add(shellMesh);
  shellGeo.dispose();

  // Marine plywood interior floor deck
  const deckGeo = makeRoundedBox(L.innerW - 0.024 * S, L.deckH, L.innerD - 0.03 * S, 0.006 * S, 1, 3.0);
  const deckMesh = markNamedPart(makeMesh('container_floor_deck', deckGeo, matWood));
  deckMesh.position.set(0, L.cavityFloorY + L.deckH * 0.5, L.cavityBackZ + L.innerD * 0.5 - 0.012 * S);
  animGroup.add(deckMesh);
  deckGeo.dispose();

  // Interior ceiling LED work-light bar
  const ledHousingGeo = makeRoundedBox(0.14 * S, 0.032 * S, L.innerD * 0.62, 0.008 * S, 1, 2.8);
  const ledHousing = makeMesh('interior_led_housing', ledHousingGeo, matDarkIron);
  ledHousing.position.set(0, L.cavityCeilY - 0.014 * S, 0);
  animGroup.add(ledHousing);
  ledHousingGeo.dispose();

  const ledStripGeo = makeRoundedBox(0.08 * S, 0.014 * S, L.innerD * 0.56, 0.004 * S, 1, 2.6);
  const ledStrip = makeMesh('interior_led_strip', ledStripGeo, matInteriorLed, false);
  ledStrip.position.set(0, L.cavityCeilY - 0.032 * S, 0);
  animGroup.add(ledStrip);
  ledStripGeo.dispose();

  // 2. ISO Corner Castings (8 corners, bottom 4 rest flush on y = 0) & Frame Rails
  const castGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.castSize, L.castSize, L.castSize, 0.014 * S, 2, smoothVal));
  const twistSlotGeo = makeRoundedBox(0.046 * S, 0.022 * S, 0.016 * S, 0.005 * S, 1, 2.8);
  for (const sx of [-1, 1]) {
    for (const sy of [0, 1]) {
      for (const sz of [-1, 1]) {
        const cy = sy === 0 ? L.castSize * 0.5 : L.contH - L.castSize * 0.42;
        const cx = sx * (L.contW * 0.5 - L.castSize * 0.40);
        const cz = sz * (L.contD * 0.5 - L.castSize * 0.40);
        const tag = `${sx > 0 ? 'l' : 'r'}_${sy === 0 ? 'b' : 't'}_${sz > 0 ? 'f' : 'b'}`;
        const cast = makeMesh(`iso_casting_${tag}`, castGeo, matFrame);
        cast.position.set(cx, cy, cz);
        animGroup.add(cast);

        const slot = makeMesh(`iso_slot_${tag}`, twistSlotGeo, matDarkIron);
        slot.rotation.y = Math.PI * 0.5;
        slot.position.set(cx + sx * (L.castSize * 0.5 + 0.002 * S), cy, cz);
        animGroup.add(slot);
      }
    }
  }
  castGeo.dispose();
  twistSlotGeo.dispose();

  // Top & bottom longitudinal side header beams (inset between corner castings)
  const sideBeamLen = L.contD - L.castSize * 1.92;
  const sideBeamGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.095 * S, sideBeamLen, 0.010 * S, 1, 2.8));
  for (const sx of [-1, 1]) {
    const botBeam = makeMesh(`side_rail_bot_${sx > 0 ? 'l' : 'r'}`, sideBeamGeo, matFrame);
    botBeam.position.set(sx * (L.contW * 0.5 - 0.012 * S), L.skidH + 0.058 * S, 0);
    animGroup.add(botBeam);

    const topBeam = makeMesh(`side_rail_top_${sx > 0 ? 'l' : 'r'}`, sideBeamGeo, matFrame);
    topBeam.position.set(sx * (L.contW * 0.5 - 0.012 * S), L.contH - 0.056 * S, 0);
    animGroup.add(topBeam);
  }
  sideBeamGeo.dispose();

  // Front & rear transverse header/sill beams
  const endBeamW = L.contW - L.castSize * 1.92;
  const endBeamGeo = bakeConvexEdgeHighlight(makeRoundedBox(endBeamW, 0.088 * S, 0.056 * S, 0.010 * S, 1, 2.8));
  for (const sz of [-1, 1]) {
    const endTop = makeMesh(`end_rail_top_${sz > 0 ? 'f' : 'b'}`, endBeamGeo, matFrame);
    endTop.position.set(0, L.contH - 0.054 * S, sz * (L.contD * 0.5 - 0.012 * S));
    animGroup.add(endTop);

    const endBot = makeMesh(`end_rail_bot_${sz > 0 ? 'f' : 'b'}`, endBeamGeo, matFrame);
    endBot.position.set(0, L.skidH + 0.052 * S, sz * (L.contD * 0.5 - 0.012 * S));
    animGroup.add(endBot);
  }
  endBeamGeo.dispose();

  // Forklift pockets along bottom side rails (both +X and -X)
  for (const sx of [-1, 1]) {
    const pocketFace = sx > 0 ? '+x' : '-x';
    const pocketGeo = makeRecessedPanel(0.072 * S, 0.082 * S, 0.28 * S, 0.016 * S, 0.052 * S, 0.006 * S, { upAxis: pocketFace });
    for (const [pIdx, pz] of [[-0.52 * S], [0.52 * S]].map((arr, idx) => [idx + 1, arr[0]])) {
      const pocket = makeMesh(`forklift_pocket_${sx > 0 ? 'l' : 'r'}_${pIdx}`, pocketGeo, matDarkIron);
      pocket.position.set(sx * (L.contW * 0.5 + 0.004 * S), L.skidH + 0.058 * S, pz);
      animGroup.add(pocket);
    }
    pocketGeo.dispose();
  }

  // 3. Corrugated Steel Side Ribs (+X, -X), Rear Wall Ribs (-Z), and Roof Ribs (+Y)
  const sideRibH = L.shellH - 0.24 * S;
  const sideRibGeo = makeRoundedBox(0.044 * S, sideRibH, 0.145 * S, 0.012 * S, 1, smoothVal);
  const sideSpan = L.contD - L.castSize * 2.4;
  for (let i = 0; i < L.sideRibCount; i++) {
    const t = L.sideRibCount > 1 ? i / (L.sideRibCount - 1) : 0.5;
    const rz = -sideSpan * 0.5 + t * sideSpan;
    for (const sx of [-1, 1]) {
      const rib = makeMesh(`side_rib_${sx > 0 ? 'l' : 'r'}_${i + 1}`, sideRibGeo, matBody);
      rib.position.set(sx * (L.contW * 0.5 + 0.008 * S), L.skidH + L.shellH * 0.5, rz);
      animGroup.add(rib);
    }
  }
  sideRibGeo.dispose();

  // Rear wall (-Z) vertical corrugation ribs (back_34 detail)
  const backRibGeo = makeRoundedBox(0.14 * S, sideRibH, 0.044 * S, 0.012 * S, 1, smoothVal);
  const backRibCount = 5;
  const backSpan = L.contW - L.castSize * 2.5;
  for (let i = 0; i < backRibCount; i++) {
    const rx = -backSpan * 0.5 + (i / (backRibCount - 1)) * backSpan;
    const rib = makeMesh(`back_rib_${i + 1}`, backRibGeo, matBody);
    rib.position.set(rx, L.skidH + L.shellH * 0.5, -L.contD * 0.5 - 0.008 * S);
    animGroup.add(rib);
  }
  backRibGeo.dispose();

  // Rear asymmetric customs vent hood & utility junction box (-Z)
  const ventGeo = makeBeveledExtrude(
    [[-0.14 * S, -0.09 * S], [0.14 * S, -0.09 * S], [0.11 * S, 0.09 * S], [-0.11 * S, 0.09 * S]],
    0.055 * S, 0.008 * S, { axis: 'z', cornerRadius: 0.012 * S, bevelSegments: 1 }
  );
  const rearVent = markNamedPart(makeMesh('rear_vent_hood', ventGeo, matDarkIron));
  rearVent.position.set(L.contW * 0.28, L.contH - 0.34 * S, -L.contD * 0.5 - 0.042 * S);
  animGroup.add(rearVent);
  ventGeo.dispose();

  // Roof (+Y) transverse corrugation ribs (top_down detail)
  const roofRibGeo = makeRoundedBox(L.contW - L.castSize * 2.2, 0.036 * S, 0.16 * S, 0.010 * S, 1, smoothVal);
  const roofSpan = L.contD - L.castSize * 2.5;
  for (let i = 0; i < L.roofRibCount; i++) {
    const t = L.roofRibCount > 1 ? i / (L.roofRibCount - 1) : 0.5;
    const rz = -roofSpan * 0.5 + t * roofSpan;
    const rib = makeMesh(`roof_rib_${i + 1}`, roofRibGeo, matBody);
    rib.position.set(0, L.contH + 0.008 * S, rz);
    animGroup.add(rib);
  }
  roofRibGeo.dispose();

  // Asymmetric roof harbor solar beacon & RFID tracker pod (front-right roof)
  const podBaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.28 * S, 0.065 * S, 0.24 * S, 0.014 * S, 2, 2.6));
  const beaconPod = markNamedPart(makeMesh('roof_beacon_pod', podBaseGeo, matDarkIron));
  beaconPod.position.set(-L.contW * 0.28, L.contH + 0.042 * S, L.contD * 0.32);
  animGroup.add(beaconPod);
  podBaseGeo.dispose();

  const beaconDomeGeo = makeLatheProfile(
    [[0, 0], [L.rBeacon, 0], [L.rBeacon * 0.96, 0.048 * S], [L.rBeacon * 0.65, 0.088 * S], [0, 0.098 * S]],
    14
  );
  const beaconDome = markNamedPart(makeMesh('roof_beacon_dome', beaconDomeGeo, matBeacon, false));
  beaconDome.position.set(-L.contW * 0.28, L.contH + 0.072 * S, L.contD * 0.32);
  animGroup.add(beaconDome);
  beaconDomeGeo.dispose();

  const antennaMast = makeStrutBetween(
    'roof_rfid_antenna',
    [-L.contW * 0.28 + 0.09 * S, L.contH + 0.05 * S, L.contD * 0.32 - 0.06 * S],
    [-L.contW * 0.28 + 0.09 * S, L.contH + 0.36 * S, L.contD * 0.32 - 0.06 * S],
    [0.012 * S, 0.007 * S],
    matSteel,
    { embed: 0.012 * S, parent: animGroup }
  );
  markNamedPart(antennaMast);

  // 4. Side & Rear Raised Placards with Crisp Canvas Decals (unobstructed outer faces)
  const sidePlacardGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.022 * S, 0.62 * S, 1.48 * S, 0.008 * S, 1, 2.8));
  const matSideDecal = makeCanvasDecal('mat_container_side_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#1D2733';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#F2B83B';
    ctx2d.lineWidth = 10;
    ctx2d.strokeRect(12, 12, w - 24, h - 24);
    ctx2d.fillStyle = '#F2B83B';
    ctx2d.fillRect(28, 28, 72, h - 56);
    ctx2d.fillStyle = '#1D2733';
    ctx2d.font = 'bold 46px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('22G1', 64, h * 0.5, 64);
    ctx2d.fillStyle = '#F4F7FA';
    ctx2d.font = 'bold 58px sans-serif';
    ctx2d.textAlign = 'left';
    ctx2d.fillText('HARBOR LINE', 124, h * 0.38, w - 152);
    ctx2d.fillStyle = '#D4E2F0';
    ctx2d.font = 'bold 34px monospace';
    ctx2d.fillText(pal.code, 124, h * 0.72, w - 152);
  }, { width: 512, height: 224, roughness: 0.42, metalness: 0.12 });

  for (const sx of [-1, 1]) {
    const placard = makeMesh(`side_placard_${sx > 0 ? 'l' : 'r'}`, sidePlacardGeo, matFrame);
    placard.position.set(sx * (L.contW * 0.5 + 0.028 * S), L.skidH + L.shellH * 0.56, 0);
    animGroup.add(placard);

    mountSurfaceDecal(`side_decal_${sx > 0 ? 'l' : 'r'}`, placard, matSideDecal, [1.40 * S, 0.55 * S], {
      face: sx > 0 ? '+x' : '-x',
      surfaceOffset: 0.0045 * S,
      parent: animGroup
    });
  }
  sidePlacardGeo.dispose();

  const rearPlacardGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.76 * S, 0.36 * S, 0.022 * S, 0.008 * S, 1, 2.8));
  const rearPlacard = makeMesh('rear_tare_placard', rearPlacardGeo, matFrame);
  rearPlacard.position.set(-L.contW * 0.16, L.skidH + L.shellH * 0.54, -L.contD * 0.5 - 0.028 * S);
  animGroup.add(rearPlacard);
  rearPlacardGeo.dispose();

  const matRearDecal = makeCanvasDecal('mat_container_rear_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#F2B83B';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#1E242B';
    ctx2d.lineWidth = 10;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = '#1E242B';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('MAX GROSS 30,480 KG', w * 0.5, h * 0.34, w - 36);
    ctx2d.font = 'bold 28px monospace';
    ctx2d.fillText('TARE 2,250 KG | ISO', w * 0.5, h * 0.68, w - 36);
  }, { width: 320, height: 160, roughness: 0.45, metalness: 0.08 });
  mountSurfaceDecal('rear_tare_decal', rearPlacard, matRearDecal, [0.70 * S, 0.31 * S], {
    face: '-z',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // 5. Articulated Double Cargo Doors (door_l_pivot on +X, door_r_pivot on -X)
  const openAng = openAmount * 2.15;
  const doorSlabGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.doorW, L.doorH, L.doorThick, 0.012 * S, 2, smoothVal));
  const doorGasketGeo = makeRoundedBox(L.doorW + 0.012 * S, L.doorH + 0.012 * S, 0.018 * S, 0.006 * S, 1, 2.8);
  const doorRibGeo = makeRoundedBox(L.doorW * 0.78, 0.075 * S, 0.024 * S, 0.008 * S, 1, 2.6);
  const hingeKnuckleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.082 * S, 0.056 * S, 0.010 * S, 1, 2.8));
  const camBracketGeo = makeRoundedBox(0.052 * S, 0.058 * S, 0.048 * S, 0.008 * S, 1, 2.6);
  const handleGripGeo = makeRoundedBox(0.16 * S, 0.032 * S, 0.028 * S, 0.008 * S, 1, 2.6);

  const matDoorDecal = makeCanvasDecal('mat_door_manifest_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#F7F9FC';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = '#C93B4B';
    ctx2d.fillRect(0, 0, w, 54);
    ctx2d.fillStyle = '#FFFFFF';
    ctx2d.font = 'bold 28px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('CAUTION HEAVY', w * 0.5, 28, w - 20);
    ctx2d.fillStyle = '#1F262E';
    ctx2d.font = 'bold 24px monospace';
    ctx2d.fillText(pal.code, w * 0.5, 92, w - 24);
    ctx2d.font = 'bold 20px sans-serif';
    ctx2d.fillText('PORT CARGO BAY', w * 0.5, 134, w - 24);
    ctx2d.strokeStyle = '#1F262E';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(6, 6, w - 12, h - 12);
  }, { width: 256, height: 176, roughness: 0.44, metalness: 0.08 });

  const doorSides = [
    { side: 'l', sx: 1, pivotName: 'door_l_pivot', offsetName: 'door_l_open_offset', limits: [0, 135], rotY: openAng },
    { side: 'r', sx: -1, pivotName: 'door_r_pivot', offsetName: 'door_r_open_offset', limits: [-135, 0], rotY: -openAng }
  ];

  for (const cfg of doorSides) {
    const pivot = markNamedPart(mountPivotAtLocal(cfg.pivotName, animGroup, [cfg.sx * L.doorHingeX, L.doorCenterY, L.doorHingeZ], {
      role: 'door_hinge',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['y'],
      limitsDeg: { y: cfg.limits },
      defaultOpenRatio: openAmount
    }));
    const doorOffset = makeOffsetGroup(pivot, cfg.offsetName, { rot: [0, cfg.rotY, 0] });

    const centerX = -cfg.sx * (L.doorW * 0.5 + 0.004 * S);
    const doorSlab = markNamedPart(makeMesh(`container_door_${cfg.side}`, doorSlabGeo, matBody));
    doorSlab.position.set(centerX, 0, L.doorThick * 0.5);
    doorOffset.add(doorSlab);

    const gasket = makeMesh(`door_gasket_${cfg.side}`, doorGasketGeo, matRubber);
    gasket.position.set(centerX, 0, 0.006 * S);
    doorOffset.add(gasket);

    for (const [rIdx, ry] of [-0.52 * S, 0, 0.52 * S].entries()) {
      const drib = makeMesh(`door_rib_${cfg.side}_${rIdx + 1}`, doorRibGeo, matFrame);
      drib.position.set(centerX, ry, L.doorThick + 0.006 * S);
      doorOffset.add(drib);
    }

    // 3 heavy hinge knuckles along hinge edge
    for (const [hIdx, hy] of [-L.doorH * 0.36, 0, L.doorH * 0.36].entries()) {
      const knuckle = makeMesh(`door_hinge_${cfg.side}_${hIdx + 1}`, hingeKnuckleGeo, matDarkIron);
      knuckle.position.set(-cfg.sx * 0.012 * S, hy, L.doorThick * 0.55);
      doorOffset.add(knuckle);
    }

    // 2 vertical galvanized cam-locking rods + keepers + lever handles
    for (const [bIdx, frac] of [0.30, 0.68].entries()) {
      const rx = -cfg.sx * (L.doorW * frac);
      makeStrutBetween(
        `door_lock_rod_${cfg.side}_${bIdx + 1}`,
        [rx, -L.doorH * 0.48, L.doorThick + 0.026 * S],
        [rx, L.doorH * 0.48, L.doorThick + 0.026 * S],
        L.rRod,
        matSteel,
        { embed: 0.010 * S, parent: doorOffset }
      );
      for (const [kIdx, ky] of [-L.doorH * 0.44, L.doorH * 0.44].entries()) {
        const keeper = makeMesh(`door_cam_${cfg.side}_${bIdx + 1}_${kIdx + 1}`, camBracketGeo, matDarkIron);
        keeper.position.set(rx, ky, L.doorThick + 0.022 * S);
        doorOffset.add(keeper);
      }
      const handle = makeMesh(`door_handle_${cfg.side}_${bIdx + 1}`, handleGripGeo, matHazard);
      handle.position.set(rx - cfg.sx * 0.065 * S, -L.doorH * 0.14, L.doorThick + 0.044 * S);
      doorOffset.add(handle);
    }

    if (cfg.side === 'r') {
      mountSurfaceDecal('door_manifest_decal', doorSlab, matDoorDecal, [0.42 * S, 0.28 * S], {
        face: '+z',
        offsetUV: [0, 0.26 * S],
        surfaceOffset: 0.005 * S,
        parent: doorOffset
      });
    } else {
      // Focal interactive affordance: customs lock housing + glowing electronic seal
      const lockBoxGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.14 * S, 0.055 * S, 0.010 * S, 1, 2.8));
      const lockBox = markNamedPart(makeMesh('door_customs_lock', lockBoxGeo, matDarkIron));
      lockBox.position.set(-L.doorW + 0.08 * S, -L.doorH * 0.04, L.doorThick + 0.024 * S);
      doorOffset.add(lockBox);
      lockBoxGeo.dispose();

      const sealLedGeo = makeRoundedBox(0.048 * S, 0.026 * S, 0.016 * S, 0.005 * S, 1, 2.6);
      const sealLed = makeMesh('door_seal_indicator', sealLedGeo, matBeacon, false);
      sealLed.position.set(-L.doorW + 0.08 * S, -L.doorH * 0.04 + 0.028 * S, L.doorThick + 0.052 * S);
      doorOffset.add(sealLed);
      sealLedGeo.dispose();
    }
  }
  doorSlabGeo.dispose();
  doorGasketGeo.dispose();
  doorRibGeo.dispose();
  hingeKnuckleGeo.dispose();
  camBracketGeo.dispose();
  handleGripGeo.dispose();

  // 6. Optional Interior Freight (Wooden Pallets, Cargo Crates & Ribbed Steel Drums)
  if (hasInteriorCargo) {
    const palletW = 0.72 * S;
    const palletD = 0.72 * S;
    const palletH = 0.095 * S;
    const palletDeckGeo = makeRoundedBox(palletW, 0.032 * S, palletD, 0.006 * S, 1, 2.8);
    const palletRunnerGeo = makeRoundedBox(0.075 * S, palletH - 0.032 * S, palletD - 0.02 * S, 0.005 * S, 1, 2.8);

    const buildPalletWithCrate = (tag, px, pz, crateW, crateH, crateD) => {
      const pDeck = makeMesh(`cargo_pallet_deck_${tag}`, palletDeckGeo, matWoodDark);
      pDeck.position.set(px, L.deckTopY + palletH - 0.016 * S, pz);
      animGroup.add(pDeck);

      for (const [rIdx, rx] of [-palletW * 0.38, 0, palletW * 0.38].entries()) {
        const runner = makeMesh(`cargo_pallet_runner_${tag}_${rIdx + 1}`, palletRunnerGeo, matWoodDark);
        runner.position.set(px + rx, L.deckTopY + (palletH - 0.032 * S) * 0.5, pz);
        animGroup.add(runner);
      }

      const cGeo = bakeConvexEdgeHighlight(makeRoundedBox(crateW, crateH, crateD, 0.014 * S, 1, 2.8));
      const crate = markNamedPart(makeMesh(`cargo_crate_${tag}`, cGeo, matWood));
      crate.position.set(px, L.deckTopY + palletH + crateH * 0.5 - 0.004 * S, pz);
      animGroup.add(crate);
      cGeo.dispose();

      const strapGeo = makeRoundedBox(crateW + 0.016 * S, 0.038 * S, crateD + 0.016 * S, 0.006 * S, 1, 2.6);
      const strap = makeMesh(`cargo_crate_strap_${tag}`, strapGeo, matDarkIron);
      strap.position.set(px, L.deckTopY + palletH + crateH * 0.5, pz);
      animGroup.add(strap);
      strapGeo.dispose();
    };

    buildPalletWithCrate('front', -L.innerW * 0.22, L.cavityBackZ + L.innerD * 0.72, 0.62 * S, 0.58 * S, 0.62 * S);
    buildPalletWithCrate('rear', -L.innerW * 0.14, L.cavityBackZ + L.innerD * 0.26, 0.70 * S, 0.78 * S, 0.68 * S);
    palletDeckGeo.dispose();
    palletRunnerGeo.dispose();

    // Ribbed 55-gallon steel cargo drums (closed watertight lathe, sum-of-radii spaced)
    const drumH = 0.74 * S;
    const drumGeo = makeLatheProfile([
      [0, 0],
      [L.rDrum * 0.96, 0],
      [L.rDrum, 0.04 * S],
      [L.rDrum, 0.22 * S],
      [L.rDrum * 1.06, 0.25 * S],
      [L.rDrum, 0.28 * S],
      [L.rDrum, 0.46 * S],
      [L.rDrum * 1.06, 0.49 * S],
      [L.rDrum, 0.52 * S],
      [L.rDrum, drumH - 0.03 * S],
      [L.rDrum * 0.96, drumH],
      [0, drumH]
    ], 16);
    const drumBandGeo = new THREE.CylinderGeometry(L.rDrum * 1.02, L.rDrum * 1.02, 0.11 * S, 16);

    const drumSpots = [
      [1, L.innerW * 0.24, L.cavityBackZ + L.innerD * 0.74],
      [2, L.innerW * 0.22, L.cavityBackZ + L.innerD * 0.74 - (L.rDrum * 2 + 0.08 * S)]
    ];
    for (const [dIdx, dx, dz] of drumSpots) {
      const drum = markNamedPart(makeMesh(`cargo_drum_${dIdx}`, drumGeo, matDrum));
      drum.position.set(dx, L.deckTopY, dz);
      animGroup.add(drum);

      const band = makeMesh(`cargo_drum_band_${dIdx}`, drumBandGeo, matHazard);
      band.position.set(dx, L.deckTopY + drumH * 0.5, dz);
      animGroup.add(band);
    }
    drumGeo.dispose();
    drumBandGeo.dispose();
  }

  // 7. Strongly-Bound Sockets & Analytical Collider
  addSocket('interior_socket', animGroup, [0, L.deckTopY, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('slot_1', animGroup, [-L.innerW * 0.22, L.deckTopY, L.cavityBackZ + L.innerD * 0.72], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });
  addSocket('slot_2', animGroup, [-L.innerW * 0.14, L.deckTopY, L.cavityBackZ + L.innerD * 0.26], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });
  addSocket('top_stack', animGroup, [0, L.contH + 0.026 * S, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(animGroup, {
    name: 'col_container_body',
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