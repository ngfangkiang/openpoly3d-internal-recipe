// Asset: urban_mailbox | Pack: signage_billboard | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: hinge_mechanism | Pivot: bottom-center

export const meta = {
  id: 'urban_mailbox',
  name: 'Urban Street Mailbox',
  pack: 'signage_billboard',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.52,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_container', 'street_fixture', 'customizable_colorway'],
  sceneTags: ['urban', 'city', 'mailbox', 'postal', 'street', 'signage', 'prop', 'civic'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 20, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside lower collection compartment for mailbags or parcel pickups',
    slot_1: 'Inside upper mail-drop chute bay for outgoing letters or small pickups',
    top_stack: 'Crown apex of barrel roof for pigeons, snow caps, or small street props'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'metro_blue',
      options: ['metro_blue', 'royal_red', 'postal_yellow']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    bodyHeight: {
      type: 'number',
      group: 'proportion',
      default: 0.86,
      min: 0.72,
      max: 1.05,
      step: 0.03
    },
    hasSideDropBox: {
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
      label: 'Metro Blue Street Box',
      values: { colorway: 'metro_blue', accentColor: '', bodyHeight: 0.86, hasSideDropBox: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Postal Yellow',
      values: { colorway: 'postal_yellow', accentColor: '', bodyHeight: 0.72, hasSideDropBox: false, openAmount: 0.0, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Grand Royal Red Box',
      values: { colorway: 'royal_red', accentColor: '', bodyHeight: 1.02, hasSideDropBox: true, openAmount: 0.6, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Night Beacon Service',
      values: { colorway: 'metro_blue', accentColor: '#00E5FF', bodyHeight: 0.90, hasSideDropBox: true, openAmount: 0.4, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Solo Express Pillar',
      values: { colorway: 'royal_red', accentColor: '#FF9E2C', bodyHeight: 0.96, hasSideDropBox: false, openAmount: 0.3, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'urban_fire_hydrant',
    'street_lamp_post',
    'sidewalk_trash_bin',
    'newspaper_vending_box'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween, makeRoundedBox, makeRecessedPanel,
    makeBeveledExtrude, makeSmoothBlob, makeLatheProfile, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['metro_blue', 'royal_red', 'postal_yellow'], 'metro_blue');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const bodyHeight = clamp(options.bodyHeight, 0.72, 1.05, 0.86);
  const hasSideDropBox = options.hasSideDropBox !== undefined ? Boolean(options.hasSideDropBox) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, bodyHeight, hasSideDropBox, openAmount, nightMode, scale: scaleVal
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
    metro_blue:    { primary: '#2F6FD6', trim: '#E8EEF5', iron: '#343C46', brass: '#D4A24C', plinth: '#727984', beacon: '#FF9E2C', decalBg: '#1D3E78', decalFg: '#F4F7FB' },
    royal_red:     { primary: '#C93B4B', trim: '#F6E8CC', iron: '#2E333B', brass: '#E2B34B', plinth: '#6E747E', beacon: '#FFD166', decalBg: '#6E1E28', decalFg: '#FFF6E5' },
    postal_yellow: { primary: '#E0A82E', trim: '#253247', iron: '#353D47', brass: '#C9933B', plinth: '#767D87', beacon: '#00E5FF', decalBg: '#1E2A3B', decalFg: '#FFE082' }
  };
  const pal = PALETTES[colorway] || PALETTES.metro_blue;
  const beaconHex = resolveHex(accentColor, pal.beacon);

  const S = scaleVal;
  const plinthW = 0.58 * S;
  const plinthH = 0.044 * S;
  const plinthD = 0.56 * S;
  const legH = 0.24 * S;
  const legW = 0.068 * S;
  const bodyBotY = plinthH + legH;
  const bodyW = 0.48 * S;
  const bodyH = bodyHeight * S;
  const bodyD = 0.46 * S;
  const bodyTopY = bodyBotY + bodyH;
  const domeH = 0.175 * S;
  const domeTopY = bodyTopY + domeH;

  const chuteW = bodyW * 0.72;
  const chuteH = bodyH * 0.25;
  const chuteD = 0.12 * S;
  const chuteY = bodyBotY + bodyH * 0.78;
  const chuteZ = bodyD * 0.5 + 0.030 * S;
  const chuteFrontZ = chuteZ + chuteD * 0.5;
  const chuteRecessZ = chuteFrontZ - 0.048 * S;

  const placardW = bodyW * 0.70;
  const placardH = bodyH * 0.14;
  const placardY = bodyBotY + bodyH * 0.51;

  const doorW = bodyW * 0.68;
  const doorH = bodyH * 0.34;
  const doorFrameD = 0.070 * S;
  const doorY = bodyBotY + bodyH * 0.23;
  const doorFrameZ = bodyD * 0.5 + 0.022 * S;
  const doorFrontZ = doorFrameZ + doorFrameD * 0.5;
  const doorRecessZ = doorFrontZ - 0.032 * S;

  const sideBoxW = 0.17 * S;
  const sideBoxH = bodyH * 0.42;
  const sideBoxD = bodyD * 0.60;
  const sideBoxX = bodyW * 0.5 + sideBoxW * 0.5 + 0.028 * S;
  const sideBoxY = bodyBotY + bodyH * 0.46;

  const rBeacon = 0.034 * S;
  const rRivet = 0.0095 * S;
  const rHinge = 0.012 * S;
  const rHandle = 0.011 * S;

  const L = strictLayout({
    S, plinthW, plinthH, plinthD, legH, legW,
    bodyBotY, bodyW, bodyH, bodyD, bodyTopY, domeH, domeTopY,
    chuteW, chuteH, chuteD, chuteY, chuteZ, chuteFrontZ, chuteRecessZ,
    placardW, placardH, placardY,
    doorW, doorH, doorFrameD, doorY, doorFrameZ, doorFrontZ, doorRecessZ,
    sideBoxW, sideBoxH, sideBoxD, sideBoxX, sideBoxY,
    rBeacon, rRivet, rHinge, rHandle, hasSideDropBox
  });

  const smoothVal = roleProfile.smoothness || 2.35;
  const matPrimary = makeMat('mat_mb_primary', 'primary_surface', {
    color: pal.primary, roughness: 0.42, metalness: 0.22, hdrMetalness: 0.45,
    microTexture: true, microKind: 'panel_lines', normalScale: 0.18, weathering: 'subtle'
  });
  const matTrim = makeMat('mat_mb_trim', 'secondary_trim', {
    color: pal.trim, roughness: 0.48, metalness: 0.08, weathering: 'subtle'
  });
  const matIron = makeMat('mat_mb_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.32, metalness: 0.56, hdrMetalness: 0.88,
    microTexture: true, microKind: 'metal', normalScale: 0.22
  });
  const matBrass = makeMat('mat_mb_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.25, metalness: 0.56, hdrMetalness: 0.90
  });
  const matPlinth = makeMat('mat_mb_plinth', 'stone_mineral', {
    color: pal.plinth, roughness: 0.88, metalness: 0.02,
    microTexture: true, microKind: 'stone', normalScale: 0.35
  });
  const matPaper = makeMat('mat_mb_paper', 'cloth_accent', {
    color: '#F4EDE0', roughness: 0.84, metalness: 0.02
  });
  const matStamp = makeMat('mat_mb_stamp', 'cloth_accent', {
    color: '#D94B4B', roughness: 0.72, metalness: 0.02
  });
  const matGlass = makeMat('mat_mb_glass', 'glass_clear', {
    color: '#8FD3F4', roughness: 0.12, metalness: 0.14,
    transparent: true, opacity: 0.42, depthWrite: false
  });
  const matBeacon = makeMat('mat_mb_beacon', 'emissive_core', {
    color: beaconHex, roughness: 0.14, metalness: 0.12,
    emissive: beaconHex, emissiveIntensity: nightMode ? 1.45 : 0.16,
    dayEmissive: beaconHex, dayEmissiveIntensity: 0.16,
    nightEmissive: beaconHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.metro_blue;
    const bHex = rHex(applied.accentColor, p.beacon);
    if (matByName.mat_mb_primary) matByName.mat_mb_primary.color.set(p.primary);
    if (matByName.mat_mb_trim) matByName.mat_mb_trim.color.set(p.trim);
    if (matByName.mat_mb_iron) matByName.mat_mb_iron.color.set(p.iron);
    if (matByName.mat_mb_brass) matByName.mat_mb_brass.color.set(p.brass);
    if (matByName.mat_mb_plinth) matByName.mat_mb_plinth.color.set(p.plinth);
    if (matByName.mat_mb_beacon) {
      matByName.mat_mb_beacon.color.set(bHex);
      setDayEmissive(matByName.mat_mb_beacon, bHex, 0.16);
      setNightEmissive(matByName.mat_mb_beacon, bHex, 1.45);
    }
  });

  // 1. Sidewalk Anchor Plinth & 4 Cast-Iron Corner Legs + Cross Braces
  const plinthGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.014 * S, { segments: 2, smoothness: 2.5, taper: 0.96 }));
  const plinthMesh = markNamedPart(makeMesh('mailbox_plinth', plinthGeo, matPlinth));
  plinthMesh.position.set(0, L.plinthH * 0.5, 0);
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  const legGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.legW, L.legH + 0.032 * S, L.legW, 0.012 * S, { segments: 2, smoothness: 2.4, taper: 0.88 }));
  const footPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.legW * 1.45, 0.018 * S, L.legW * 1.45, 0.006 * S, 1, 2.8));
  const boltGeo = new THREE.CylinderGeometry(0.009 * S, 0.009 * S, 0.016 * S, 6);
  const legOffX = L.bodyW * 0.5 - L.legW * 0.65;
  const legOffZ = L.bodyD * 0.5 - L.legW * 0.65;

  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
      const lx = sx * legOffX;
      const lz = sz * legOffZ;
      const footPlate = makeMesh(`mailbox_footplate_${tag}`, footPlateGeo, matIron);
      footPlate.position.set(lx, L.plinthH + 0.006 * S, lz);
      animGroup.add(footPlate);

      const leg = makeMesh(`mailbox_leg_${tag}`, legGeo, matIron);
      leg.position.set(lx, L.plinthH + L.legH * 0.5 + 0.004 * S, lz);
      animGroup.add(leg);

      const bolt = makeMesh(`mailbox_anchor_bolt_${tag}`, boltGeo, matBrass);
      bolt.position.set(lx + sx * L.legW * 0.48, L.plinthH + 0.016 * S, lz + sz * L.legW * 0.48);
      animGroup.add(bolt);
    }
  }
  legGeo.dispose(); footPlateGeo.dispose(); boltGeo.dispose();

  const braceY = L.plinthH + L.legH * 0.42;
  makeStrutBetween('mailbox_brace_front', [-legOffX, braceY, legOffZ], [legOffX, braceY, legOffZ], 0.013 * S, matIron, { embed: 0.018 * S, radialSeg: 8, parent: animGroup });
  makeStrutBetween('mailbox_brace_rear', [-legOffX, braceY, -legOffZ], [legOffX, braceY, -legOffZ], 0.013 * S, matIron, { embed: 0.018 * S, radialSeg: 8, parent: animGroup });
  makeStrutBetween('mailbox_brace_left', [legOffX, braceY + 0.014 * S, -legOffZ], [legOffX, braceY + 0.014 * S, legOffZ], 0.012 * S, matIron, { embed: 0.018 * S, radialSeg: 8, parent: animGroup });
  makeStrutBetween('mailbox_brace_right', [-legOffX, braceY + 0.014 * S, -legOffZ], [-legOffX, braceY + 0.014 * S, legOffZ], 0.012 * S, matIron, { embed: 0.018 * S, radialSeg: 8, parent: animGroup });

  // 2. Main Cabinet Body + Perimeter Trim Belt + Corner Bumper Ribs
  const bodyGeo = makeRoundedBox(L.bodyW, L.bodyH, L.bodyD, 0.032 * S, { segments: 2, smoothness: smoothVal, taper: 0.97 });
  const bodyMesh = markNamedPart(makeMesh('mailbox_body', bodyGeo, matPrimary));
  bodyMesh.position.set(0, L.bodyBotY + L.bodyH * 0.5, 0);
  animGroup.add(bodyMesh);
  bodyGeo.dispose();

  const baseSkirtGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bodyW + 0.022 * S, 0.038 * S, L.bodyD + 0.022 * S, 0.012 * S, { segments: 2, smoothness: 2.5 }));
  const baseSkirt = markNamedPart(makeMesh('mailbox_base_skirt', baseSkirtGeo, matIron));
  baseSkirt.position.set(0, L.bodyBotY + 0.016 * S, 0);
  animGroup.add(baseSkirt);
  baseSkirtGeo.dispose();

  const beltGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bodyW + 0.018 * S, 0.034 * S, L.bodyD + 0.018 * S, 0.010 * S, { segments: 2, smoothness: 2.5 }));
  const trimBelt = markNamedPart(makeMesh('mailbox_trim_belt', beltGeo, matTrim));
  trimBelt.position.set(0, L.placardY, 0);
  animGroup.add(trimBelt);
  beltGeo.dispose();

  // 3. Vaulted Barrel-Arch Crown Roof + Reinforcement Ribs + Solar Status Beacon
  const domePts = [];
  const halfRoofD = L.bodyD * 0.5 + 0.018 * S;
  const domeSegs = 12;
  domePts.push([-halfRoofD, 0]);
  for (let i = 0; i <= domeSegs; i++) {
    const t = i / domeSegs;
    const ang = Math.PI * (1 - t);
    domePts.push([Math.cos(ang) * halfRoofD, Math.sin(ang) * L.domeH]);
  }
  domePts.push([halfRoofD, 0]);

  const domeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(domePts, L.bodyW + 0.026 * S, 0.014 * S, {
    axis: 'x', cornerRadius: 0.008 * S, bevelSegments: 2
  }));
  const domeMesh = markNamedPart(makeMesh('mailbox_barrel_roof', domeGeo, matPrimary));
  domeMesh.position.set(0, L.bodyTopY - 0.014 * S, 0);
  animGroup.add(domeMesh);
  domeGeo.dispose();

  const ribPts = [];
  const halfRibD = halfRoofD + 0.009 * S;
  ribPts.push([-halfRibD, 0]);
  for (let i = 0; i <= domeSegs; i++) {
    const t = i / domeSegs;
    const ang = Math.PI * (1 - t);
    ribPts.push([Math.cos(ang) * halfRibD, Math.sin(ang) * (L.domeH + 0.009 * S)]);
  }
  ribPts.push([halfRibD, 0]);
  const roofRibGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(ribPts, 0.030 * S, 0.006 * S, {
    axis: 'x', cornerRadius: 0.004 * S, bevelSegments: 1
  }));
  for (const [rIdx, rx] of [[1, -L.bodyW * 0.30], [2, L.bodyW * 0.30]]) {
    const rib = makeMesh(`mailbox_roof_rib_${rIdx}`, roofRibGeo, matTrim);
    rib.position.set(rx, L.bodyTopY - 0.012 * S, 0);
    animGroup.add(rib);
  }
  roofRibGeo.dispose();

  const beaconCollarGeo = makeLatheProfile([
    [0, 0], [L.rBeacon * 1.42, 0], [L.rBeacon * 1.48, 0.012 * S],
    [L.rBeacon * 1.18, 0.026 * S], [0, 0.026 * S]
  ], 14);
  const beaconCollar = markNamedPart(makeMesh('mailbox_beacon_collar', beaconCollarGeo, matIron));
  beaconCollar.position.set(0, L.domeTopY - 0.022 * S, 0);
  animGroup.add(beaconCollar);
  beaconCollarGeo.dispose();

  const beaconCoreGeo = makeLatheProfile([
    [0, 0], [L.rBeacon * 0.72, 0], [L.rBeacon * 0.72, 0.032 * S],
    [L.rBeacon * 0.42, 0.046 * S], [0, 0.048 * S]
  ], 12);
  const beaconCore = markNamedPart(makeMesh('mailbox_beacon_core', beaconCoreGeo, matBeacon, false));
  beaconCore.position.set(0, L.domeTopY - 0.004 * S, 0);
  animGroup.add(beaconCore);
  beaconCoreGeo.dispose();

  const beaconLensGeo = makeLatheProfile([
    [0, 0], [L.rBeacon * 1.05, 0], [L.rBeacon * 1.06, 0.034 * S],
    [L.rBeacon * 0.72, 0.058 * S], [0, 0.064 * S]
  ], 14);
  const beaconLens = makeMesh('mailbox_beacon_lens', beaconLensGeo, matGlass, false);
  beaconLens.position.set(0, L.domeTopY - 0.004 * S, 0);
  animGroup.add(beaconLens);
  beaconLensGeo.dispose();

  // 4. Upper Front Mail-Drop Chute Bay, Rain Visor Hood, Envelopes & Articulated Flap
  const chuteBayGeo = makeRecessedPanel(L.chuteW, L.chuteH, L.chuteD, 0.028 * S, 0.075 * S, 0.008 * S, { face: '+z' });
  const chuteBay = markNamedPart(makeMesh('mailbox_chute_bay', chuteBayGeo, matPrimary));
  chuteBay.position.set(0, L.chuteY, L.chuteZ);
  animGroup.add(chuteBay);
  chuteBayGeo.dispose();

  const hoodGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.chuteW + 0.036 * S, 0.026 * S, 0.14 * S, 0.009 * S, { segments: 2, smoothness: 2.5 }));
  const rainHood = markNamedPart(makeMesh('mailbox_rain_hood', hoodGeo, matPrimary));
  rainHood.position.set(0, L.chuteY + L.chuteH * 0.5 + 0.010 * S, L.chuteZ + 0.016 * S);
  rainHood.rotation.x = 0.22;
  animGroup.add(rainHood);
  hoodGeo.dispose();

  const envGeo = makeRoundedBox(L.chuteW * 0.56, 0.014 * S, 0.085 * S, 0.003 * S, 1, 2.8);
  const stampGeo = makeRoundedBox(0.022 * S, 0.004 * S, 0.024 * S, 0.001 * S, 1, 2.8);
  for (const [eIdx, ex, ey, er] of [[1, -0.018 * S, 0, 0.08], [2, 0.022 * S, 0.016 * S, -0.14]]) {
    const env = makeMesh(`mailbox_letter_${eIdx}`, envGeo, matPaper);
    env.position.set(ex, L.chuteY - L.chuteH * 0.22 + ey, L.chuteRecessZ);
    env.rotation.y = er;
    animGroup.add(env);
  }
  const stamp = makeMesh('mailbox_letter_stamp', stampGeo, matStamp);
  stamp.position.set(0.056 * S, L.chuteY - L.chuteH * 0.22 + 0.024 * S, L.chuteRecessZ + 0.016 * S);
  stamp.rotation.y = -0.14;
  animGroup.add(stamp);
  envGeo.dispose(); stampGeo.dispose();

  const flapH = L.chuteH * 0.72;
  const flapW = L.chuteW - 0.052 * S;
  const chuteFlapPivot = markNamedPart(mountPivotAtLocal('chute_flap_pivot', animGroup, [0, L.chuteY - L.chuteH * 0.36, L.chuteFrontZ], {
    role: 'chute_flap_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [0, 75] },
    defaultOpenRatio: openAmount
  }));
  const chuteFlapOffset = makeOffsetGroup(chuteFlapPivot, 'chute_flap_offset', { rot: [openAmount * 0.95, 0, 0] });

  const flapGeo = bakeConvexEdgeHighlight(makeRoundedBox(flapW, flapH, 0.020 * S, 0.007 * S, { segments: 2, smoothness: 2.5 }));
  const flapMesh = markNamedPart(makeMesh('mailbox_chute_flap', flapGeo, matTrim));
  flapMesh.position.set(0, flapH * 0.5, 0.008 * S);
  chuteFlapOffset.add(flapMesh);
  flapGeo.dispose();

  const barGeo = new THREE.CylinderGeometry(L.rHandle, L.rHandle, flapW * 0.54, 10);
  barGeo.rotateZ(Math.PI * 0.5);
  const flapHandle = markNamedPart(makeMesh('mailbox_chute_handle', barGeo, matBrass));
  flapHandle.position.set(0, flapH * 0.78, 0.036 * S);
  chuteFlapOffset.add(flapHandle);
  barGeo.dispose();

  const standOffGeo = new THREE.CylinderGeometry(0.008 * S, 0.009 * S, 0.030 * S, 8);
  standOffGeo.rotateX(Math.PI * 0.5);
  for (const sx of [-1, 1]) {
    const st = makeMesh(`mailbox_chute_standoff_${sx > 0 ? 'l' : 'r'}`, standOffGeo, matBrass);
    st.position.set(sx * flapW * 0.22, flapH * 0.78, 0.022 * S);
    chuteFlapOffset.add(st);
  }
  standOffGeo.dispose();

  // 5. Front Schedule Placard Plate + 512x256 Canvas Decal
  const placardGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.placardW, L.placardH, 0.022 * S, 0.007 * S, { segments: 2, smoothness: 2.5 }));
  const placardMesh = markNamedPart(makeMesh('mailbox_front_placard', placardGeo, matTrim));
  placardMesh.position.set(0, L.placardY, L.bodyD * 0.5 + 0.008 * S);
  animGroup.add(placardMesh);
  placardGeo.dispose();

  const matScheduleDecal = makeCanvasDecal('mat_mb_schedule_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = pal.decalBg;
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 10;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = pal.decalFg;
    ctx2d.font = 'bold 54px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('EXPRESS MAIL', w * 0.5, h * 0.44, w - 64);
    ctx2d.fillStyle = '#FFD166';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.fillText('PICKUP  09:00  ·  17:30', w * 0.5, h * 0.78, w - 64);
  }, { width: 512, height: 256, roughness: 0.36, metalness: 0.12 });
  mountSurfaceDecal('mailbox_schedule_sign', placardMesh, matScheduleDecal, [L.placardW * 0.90, L.placardH * 0.84], {
    face: '+z',
    surfaceOffset: 0.0045 * S,
    conformToSurface: 'auto',
    parent: animGroup
  });

  // 6. Lower Front Collection Compartment & Hinged Retrieval Door (door_l_pivot)
  const doorFrameGeo = makeRecessedPanel(L.doorW, L.doorH, L.doorFrameD, 0.026 * S, 0.044 * S, 0.007 * S, { face: '+z' });
  const doorFrame = markNamedPart(makeMesh('mailbox_door_frame', doorFrameGeo, matIron));
  doorFrame.position.set(0, L.doorY, L.doorFrameZ);
  animGroup.add(doorFrame);
  doorFrameGeo.dispose();

  const mailSackGeo = makeSmoothBlob(L.doorW * 0.24, {
    wSeg: 10, hSeg: 8, amp: 0.07, freq: 2.8, scaleX: 1.25, scaleY: 0.95, scaleZ: 0.34, seed: 11
  });
  const mailSack = markNamedPart(makeMesh('mailbox_interior_sack', mailSackGeo, matPaper));
  mailSack.position.set(0, L.doorY - L.doorH * 0.10, L.doorRecessZ);
  animGroup.add(mailSack);
  mailSackGeo.dispose();

  const doorPanelW = L.doorW - 0.046 * S;
  const doorPanelH = L.doorH - 0.046 * S;
  const doorLPivot = markNamedPart(mountPivotAtLocal('door_l_pivot', animGroup, [-doorPanelW * 0.5, L.doorY, L.doorFrontZ], {
    role: 'collection_door_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-110, 0] },
    defaultOpenRatio: openAmount
  }));
  const doorLOffset = makeOffsetGroup(doorLPivot, 'door_l_offset', { rot: [0, -openAmount * 1.15, 0] });

  const doorPanelGeo = bakeConvexEdgeHighlight(makeRoundedBox(doorPanelW, doorPanelH, 0.020 * S, 0.007 * S, { segments: 2, smoothness: 2.5 }));
  const doorPanel = markNamedPart(makeMesh('mailbox_collection_door', doorPanelGeo, matPrimary));
  doorPanel.position.set(doorPanelW * 0.5, 0, 0.008 * S);
  doorLOffset.add(doorPanel);
  doorPanelGeo.dispose();

  const lockBodyGeo = new THREE.CylinderGeometry(0.018 * S, 0.020 * S, 0.018 * S, 10);
  lockBodyGeo.rotateX(Math.PI * 0.5);
  const doorLock = markNamedPart(makeMesh('mailbox_door_lock', lockBodyGeo, matBrass));
  doorLock.position.set(doorPanelW - 0.040 * S, 0.026 * S, 0.020 * S);
  doorLOffset.add(doorLock);
  lockBodyGeo.dispose();

  const doorPullGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.018 * S, 0.056 * S, 0.022 * S, 0.005 * S, 1, 2.8));
  const doorPull = makeMesh('mailbox_door_pull', doorPullGeo, matIron);
  doorPull.position.set(doorPanelW - 0.040 * S, -0.028 * S, 0.024 * S);
  doorLOffset.add(doorPull);
  doorPullGeo.dispose();

  const hingeGeo = new THREE.CylinderGeometry(L.rHinge, L.rHinge, 0.036 * S, 8);
  for (const [hIdx, hy] of [[1, doorPanelH * 0.28], [2, -doorPanelH * 0.28]]) {
    const knuckle = makeMesh(`mailbox_door_hinge_${hIdx}`, hingeGeo, matBrass);
    knuckle.position.set(-doorPanelW * 0.5 - 0.006 * S, L.doorY + hy, L.doorFrontZ + 0.006 * S);
    animGroup.add(knuckle);
  }
  hingeGeo.dispose();

  // 7. Side Newspaper / Parcel Drop Box (+X Macro Asymmetry, Toggled by hasSideDropBox)
  let sideBoxMesh = null;
  if (hasSideDropBox) {
    const sBoxGeo = makeRoundedBox(L.sideBoxW, L.sideBoxH, L.sideBoxD, 0.020 * S, { segments: 2, smoothness: 2.4 });
    sideBoxMesh = markNamedPart(makeMesh('mailbox_side_dropbox', sBoxGeo, matPrimary));
    sideBoxMesh.position.set(L.sideBoxX, L.sideBoxY, 0);
    animGroup.add(sideBoxMesh);
    sBoxGeo.dispose();

    const sLidGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.sideBoxW + 0.024 * S, 0.026 * S, L.sideBoxD + 0.028 * S, 0.009 * S, { segments: 2, smoothness: 2.5 }));
    const sLid = markNamedPart(makeMesh('mailbox_side_dropbox_lid', sLidGeo, matTrim));
    sLid.position.set(L.sideBoxX + 0.006 * S, L.sideBoxY + L.sideBoxH * 0.5 + 0.008 * S, 0);
    sLid.rotation.z = -0.16;
    animGroup.add(sLid);
    sLidGeo.dispose();

    const sSlotGeo = makeRecessedPanel(L.sideBoxW * 0.68, 0.068 * S, 0.044 * S, 0.012 * S, 0.026 * S, 0.004 * S, { face: '+z' });
    const sSlot = makeMesh('mailbox_side_dropbox_slot', sSlotGeo, matIron);
    sSlot.position.set(L.sideBoxX, L.sideBoxY + L.sideBoxH * 0.24, L.sideBoxD * 0.5 + 0.012 * S);
    animGroup.add(sSlot);
    sSlotGeo.dispose();

    const paperRollGeo = new THREE.CylinderGeometry(0.018 * S, 0.018 * S, 0.075 * S, 10);
    paperRollGeo.rotateX(Math.PI * 0.5);
    const paperRoll = makeMesh('mailbox_side_newspaper', paperRollGeo, matPaper);
    paperRoll.position.set(L.sideBoxX - 0.012 * S, L.sideBoxY + L.sideBoxH * 0.24, L.sideBoxD * 0.5 + 0.028 * S);
    paperRoll.rotation.y = 0.12;
    animGroup.add(paperRoll);
    paperRollGeo.dispose();

    const brkGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.064 * S, 0.032 * S, L.sideBoxD * 0.62, 0.007 * S, 1, 2.8));
    for (const [bIdx, by] of [[1, L.sideBoxH * 0.28], [2, -L.sideBoxH * 0.28]]) {
      const brk = makeMesh(`mailbox_side_bracket_${bIdx}`, brkGeo, matIron);
      brk.position.set(L.bodyW * 0.5 + 0.014 * S, L.sideBoxY + by, 0);
      animGroup.add(brk);
    }
    brkGeo.dispose();
  }

  // 8. Back 3/4 Maintenance Panel, Rear ID Decal & Left (-X) Side Crest Rail
  const rearHatchW = L.bodyW * 0.66;
  const rearHatchH = L.bodyH * 0.44;
  const rearHatchGeo = bakeConvexEdgeHighlight(makeRoundedBox(rearHatchW, rearHatchH, 0.022 * S, 0.008 * S, { segments: 2, smoothness: 2.5 }));
  const rearHatch = markNamedPart(makeMesh('mailbox_rear_hatch', rearHatchGeo, matIron));
  rearHatch.position.set(0, L.bodyBotY + L.bodyH * 0.42, -L.bodyD * 0.5 - 0.006 * S);
  animGroup.add(rearHatch);
  rearHatchGeo.dispose();

  const rivetGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);
  for (const sx of [-1, 1]) {
    for (const sy of [-1, 1]) {
      const rv = makeMesh(`mailbox_rear_rivet_${sx > 0 ? 'l' : 'r'}_${sy > 0 ? 't' : 'b'}`, rivetGeo, matBrass);
      rv.position.set(sx * (rearHatchW * 0.5 - 0.026 * S), L.bodyBotY + L.bodyH * 0.42 + sy * (rearHatchH * 0.5 - 0.026 * S), -L.bodyD * 0.5 - 0.016 * S);
      animGroup.add(rv);
    }
  }
  rivetGeo.dispose();

  const rearTagPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bodyW * 0.52, 0.095 * S, 0.018 * S, 0.005 * S, 1, 2.8));
  const rearTagPlate = markNamedPart(makeMesh('mailbox_rear_id_plate', rearTagPlateGeo, matTrim));
  rearTagPlate.position.set(0, L.bodyBotY + L.bodyH * 0.78, -L.bodyD * 0.5 - 0.006 * S);
  animGroup.add(rearTagPlate);
  rearTagPlateGeo.dispose();

  const matRearIdDecal = makeCanvasDecal('mat_mb_rear_id_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#2B333E';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#F2F5F9';
    ctx2d.font = 'bold 42px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('METRO POST · 042', w * 0.5, h * 0.62, w - 48);
  }, { width: 384, height: 128, roughness: 0.40, metalness: 0.16 });
  mountSurfaceDecal('mailbox_rear_id_sign', rearTagPlate, matRearIdDecal, [L.bodyW * 0.46, 0.076 * S], {
    face: '-z',
    surfaceOffset: 0.0045 * S,
    conformToSurface: 'auto',
    parent: animGroup
  });

  const leftRailGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.022 * S, L.bodyH * 0.54, 0.044 * S, 0.007 * S, 1, 2.8));
  for (const [bIdx, bz] of [[1, -L.bodyD * 0.24], [2, L.bodyD * 0.24]]) {
    const rail = makeMesh(`mailbox_side_bumper_${bIdx}`, leftRailGeo, matIron);
    rail.position.set(-L.bodyW * 0.5 - 0.006 * S, L.bodyBotY + L.bodyH * 0.48, bz);
    animGroup.add(rail);
  }
  leftRailGeo.dispose();

  const badgeGeo = new THREE.CylinderGeometry(0.048 * S, 0.052 * S, 0.016 * S, 14);
  badgeGeo.rotateZ(Math.PI * 0.5);
  const sideBadge = markNamedPart(makeMesh('mailbox_side_crest_badge', badgeGeo, matBrass));
  sideBadge.position.set(-L.bodyW * 0.5 - 0.006 * S, L.bodyBotY + L.bodyH * 0.72, 0);
  animGroup.add(sideBadge);
  badgeGeo.dispose();

  // 9. Sockets & Analytical Colliders
  addSocket('interior_socket', animGroup, [0, L.doorY, L.doorRecessZ], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('slot_1', animGroup, [0, L.chuteY, L.chuteRecessZ], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });
  addSocket('top_stack', animGroup, [0, L.domeTopY + 0.062 * S, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup', 'vfx_status']
  });

  addAutoCollider([plinthMesh, bodyMesh, domeMesh, chuteBay], {
    name: 'col_mailbox_body',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  if (sideBoxMesh) {
    addAutoCollider(sideBoxMesh, {
      name: 'col_side_dropbox',
      type: 'box',
      parentNode: animGroup,
      layer: 'prop'
    });
  }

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