// Asset: tactical_tank_trap | Pack: destructible_debris | OpenPoly3D V1.0 Recipe
// Sculpted 3-axis Czech hedgehog anti-tank obstacle with bolted gussets, hazard stencil, optional sandbag berm & concertina razor wire.

export const meta = {
  id: 'tactical_tank_trap',
  name: 'Tactical Tank Trap',
  pack: 'destructible_debris',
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
  affordances: ['placeable_floor', 'tactical_cover', 'anti_vehicle_barrier', 'destructible_prop', 'customizable_colorway'],
  sceneTags: ['tactical', 'military', 'tank_trap', 'hedgehog', 'barricade', 'obstacle', 'hazard', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 24, fillRatio: 0.72 },
  socketDescriptions: {
    front_entry: 'Front tactical approach anchor facing +Z for roadblock alignment or mine placement',
    top_stack: 'Upper central hub mount for tactical beacons, comms relays, or warning flags',
    slot_1: 'Side ground anchor for chaining adjacent barriers, ammo crates, or concertina wire'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'olive_hazard',
      options: ['olive_hazard', 'urban_steel', 'desert_sand']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    trapSpan: {
      type: 'number',
      group: 'proportion',
      default: 1.45,
      min: 1.10,
      max: 1.85,
      step: 0.05
    },
    hasSandbagBase: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasRazorWire: {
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
      label: 'Fortified Olive Hedgehog',
      values: { colorway: 'olive_hazard', accentColor: '', trapSpan: 1.45, hasSandbagBase: true, hasRazorWire: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Bare Urban Girder Trap',
      values: { colorway: 'urban_steel', accentColor: '', trapSpan: 1.10, hasSandbagBase: false, hasRazorWire: false, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Heavy Desert Roadblock',
      values: { colorway: 'desert_sand', accentColor: '', trapSpan: 1.85, hasSandbagBase: true, hasRazorWire: true, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Night Checkpoint Strobe',
      values: { colorway: 'urban_steel', accentColor: '#FF9E2C', trapSpan: 1.50, hasSandbagBase: true, hasRazorWire: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Wide Razor-Wire Barricade',
      values: { colorway: 'olive_hazard', accentColor: '#FF3B6B', trapSpan: 1.60, hasSandbagBase: false, hasRazorWire: true, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'concrete_jersey_barrier',
    'military_sandbag_wall',
    'tactical_ammo_crate',
    'roadblock_warning_beacon'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeBeveledExtrude, makeLatheProfile, makeTaperedTube,
    makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['olive_hazard', 'urban_steel', 'desert_sand'], 'olive_hazard');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const trapSpan = clamp(options.trapSpan, 1.10, 1.85, 1.45);
  const hasSandbagBase = options.hasSandbagBase !== undefined ? Boolean(options.hasSandbagBase) : true;
  const hasRazorWire = options.hasRazorWire !== undefined ? Boolean(options.hasRazorWire) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, trapSpan, hasSandbagBase, hasRazorWire, nightMode, scale: scaleVal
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
    olive_hazard: { steel: '#4D5A47', iron: '#353C44', hazard: '#E5A825', wire: '#AEB8C2', bag: '#9E8C6E', beacon: '#FF9E2C' },
    urban_steel:  { steel: '#535C66', iron: '#2F353D', hazard: '#E89226', wire: '#B8C4D0', bag: '#7A7B74', beacon: '#FF3B6B' },
    desert_sand:  { steel: '#8B795E', iron: '#443E37', hazard: '#D97B24', wire: '#B4B0A4', bag: '#C2AA80', beacon: '#FF9E2C' }
  };
  const pal = PALETTES[colorway] || PALETTES.olive_hazard;
  const beaconHex = resolveHex(accentColor, pal.beacon);

  const S = scaleVal;
  const halfBeam = trapSpan * 0.52 * S;
  const beamLen = halfBeam * 2.0;
  const beamFlangeW = 0.135 * S;
  const beamFlangeH = 0.135 * S;
  const footPadH = 0.044 * S;
  const footPadW = 0.23 * S;
  const invSqrt3 = 1 / Math.sqrt(3);
  const horizFactor = Math.sqrt(2 / 3);
  const hubY = halfBeam * invSqrt3 + footPadH * 0.65;
  const hubSize = 0.25 * S;
  const rBolt = 0.017 * S;
  const rTie = 0.022 * S;
  const rWire = 0.011 * S;
  const rStake = 0.018 * S;
  const rBeacon = 0.052 * S;
  const bagW = 0.34 * S;
  const bagH = 0.125 * S;
  const bagD = 0.19 * S;

  const L = strictLayout({
    S, halfBeam, beamLen, beamFlangeW, beamFlangeH, footPadH, footPadW,
    invSqrt3, horizFactor, hubY, hubSize, rBolt, rTie, rWire, rStake, rBeacon,
    bagW, bagH, bagD, hasSandbagBase, hasRazorWire
  });

  const matSteel = makeMat('mat_trap_steel', 'primary_surface', {
    color: pal.steel,
    roughness: 0.56,
    metalness: 0.34,
    hdrMetalness: 0.66,
    microTexture: true,
    microKind: 'panel_lines',
    weathering: roleProfile.weatheringPreset || 'subtle'
  });
  const matIron = makeMat('mat_trap_iron', 'metal_hardware', {
    color: pal.iron,
    roughness: 0.30,
    metalness: 0.56,
    hdrMetalness: 0.88,
    microTexture: true,
    microKind: 'metal',
    weathering: 'subtle'
  });
  const matHazard = makeMat('mat_trap_hazard', 'secondary_trim', {
    color: pal.hazard,
    roughness: 0.44,
    metalness: 0.14
  });
  const matWire = makeMat('mat_trap_wire', 'metal_hardware', {
    color: pal.wire,
    roughness: 0.22,
    metalness: 0.58,
    hdrMetalness: 0.92
  });
  const matSandbag = makeMat('mat_trap_sandbag', 'cloth_accent', {
    color: pal.bag,
    roughness: 0.88,
    metalness: 0.02,
    microTexture: true,
    microKind: 'woven_basket'
  });
  const matBeacon = makeMat('mat_trap_beacon', 'emissive_core', {
    color: beaconHex,
    roughness: 0.12,
    metalness: 0.14,
    emissive: beaconHex,
    emissiveIntensity: nightMode ? 1.55 : 0.20,
    dayEmissive: beaconHex,
    dayEmissiveIntensity: 0.20,
    nightEmissive: beaconHex,
    nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.olive_hazard;
    const bHex = rHex(applied.accentColor, p.beacon);
    if (matByName.mat_trap_steel) matByName.mat_trap_steel.color.set(p.steel);
    if (matByName.mat_trap_iron) matByName.mat_trap_iron.color.set(p.iron);
    if (matByName.mat_trap_hazard) matByName.mat_trap_hazard.color.set(p.hazard);
    if (matByName.mat_trap_wire) matByName.mat_trap_wire.color.set(p.wire);
    if (matByName.mat_trap_sandbag) matByName.mat_trap_sandbag.color.set(p.bag);
    if (matByName.mat_trap_beacon) {
      matByName.mat_trap_beacon.color.set(bHex);
      setDayEmissive(matByName.mat_trap_beacon, bHex, 0.20);
      setNightEmissive(matByName.mat_trap_beacon, bHex, 1.55);
    }
  });

  const makeIBeamPoints = (w, h) => {
    const hw = w * 0.5;
    const hh = h * 0.5;
    const ft = h * 0.24;
    const wt = w * 0.26;
    return [
      [-hw, hh], [hw, hh], [hw, hh - ft], [wt * 0.5, hh - ft],
      [wt * 0.5, -hh + ft], [hw, -hh + ft], [hw, -hh], [-hw, -hh],
      [-hw, -hh + ft], [-wt * 0.5, -hh + ft], [-wt * 0.5, hh - ft], [-hw, hh - ft]
    ];
  };

  const azimuths = [Math.PI / 6, (5 * Math.PI) / 6, (3 * Math.PI) / 2];
  const beamAxes = azimuths.map((az) => new THREE.Vector3(
    L.horizFactor * Math.cos(az),
    L.invSqrt3,
    L.horizFactor * Math.sin(az)
  ).normalize());

  const zRef = new THREE.Vector3(0, 0, 1);
  const footCenters = [];
  const topCenters = [];
  const tieAnchors = [];

  const footPadGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.footPadW, L.footPadH, L.footPadW, 0.012 * S, 2, 2.55, 0.90));
  const capGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.beamFlangeW * 1.18, L.beamFlangeH * 1.18, 0.075 * S, 0.012 * S, 2, 2.55));
  const stripeGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.beamFlangeW * 1.14, L.beamFlangeH * 1.14, 0.14 * S, 0.010 * S, 1, 2.6));
  const boltGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.CylinderGeometry(L.rBolt, L.rBolt, 0.026 * S, 6)));
  const footCollarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.beamFlangeW * 1.24, L.beamFlangeH * 1.24, 0.09 * S, 0.012 * S, 1, 2.55));

  for (let i = 0; i < 3; i++) {
    const dir = beamAxes[i];
    const sizeStep = (i - 1) * 0.007 * S;
    const beamGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
      makeIBeamPoints(L.beamFlangeW + sizeStep, L.beamFlangeH + sizeStep),
      L.beamLen,
      0.008 * S,
      { axis: 'z', cornerRadius: 0.005 * S, bevelSegments: 2 }
    ));
    const beamMesh = markNamedPart(makeMesh(`girder_beam_${i + 1}`, beamGeo, matSteel));
    beamMesh.position.set(0, L.hubY, 0);
    beamMesh.quaternion.setFromUnitVectors(zRef, dir);
    animGroup.add(beamMesh);
    beamGeo.dispose();

    const pBot = new THREE.Vector3(0, L.hubY, 0).addScaledVector(dir, -L.halfBeam);
    const pTop = new THREE.Vector3(0, L.hubY, 0).addScaledVector(dir, L.halfBeam);
    const pTie = new THREE.Vector3(0, L.hubY, 0).addScaledVector(dir, -L.halfBeam * 0.56);
    footCenters.push([pBot.x, L.footPadH * 0.5, pBot.z]);
    topCenters.push([pTop.x, pTop.y, pTop.z]);
    tieAnchors.push([pTie.x, pTie.y, pTie.z]);

    const footPad = markNamedPart(makeMesh(`girder_footpad_${i + 1}`, footPadGeo, matIron));
    footPad.position.set(pBot.x, L.footPadH * 0.5, pBot.z);
    footPad.rotation.y = -azimuths[i];
    animGroup.add(footPad);

    const pCollar = new THREE.Vector3(0, L.hubY, 0).addScaledVector(dir, -L.halfBeam * 0.84);
    const collar = makeMesh(`girder_foot_collar_${i + 1}`, footCollarGeo, matIron);
    collar.position.copy(pCollar);
    collar.quaternion.setFromUnitVectors(zRef, dir);
    animGroup.add(collar);

    for (const sgn of [-1, 1]) {
      const perpX = -Math.sin(azimuths[i]) * sgn * L.footPadW * 0.30;
      const perpZ = Math.cos(azimuths[i]) * sgn * L.footPadW * 0.30;
      const fBolt = makeMesh(`foot_anchor_bolt_${i + 1}_${sgn > 0 ? 'a' : 'b'}`, boltGeo, matWire);
      fBolt.position.set(pBot.x + perpX, L.footPadH + 0.008 * S, pBot.z + perpZ);
      animGroup.add(fBolt);
    }

    const pStripe = new THREE.Vector3(0, L.hubY, 0).addScaledVector(dir, L.halfBeam * 0.72);
    const stripe = makeMesh(`girder_hazard_band_${i + 1}`, stripeGeo, matHazard);
    stripe.position.copy(pStripe);
    stripe.quaternion.setFromUnitVectors(zRef, dir);
    animGroup.add(stripe);

    const cap = markNamedPart(makeMesh(`girder_strike_cap_${i + 1}`, capGeo, matIron));
    cap.position.copy(pTop);
    cap.quaternion.setFromUnitVectors(zRef, dir);
    animGroup.add(cap);
  }
  footPadGeo.dispose(); capGeo.dispose(); stripeGeo.dispose(); footCollarGeo.dispose();

  const hubGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.hubSize, L.hubSize * 0.94, L.hubSize, 0.022 * S, 2, 2.5));
  const hubMesh = markNamedPart(makeMesh('central_gusset_hub', hubGeo, matIron));
  hubMesh.position.set(0, L.hubY, 0);
  hubMesh.rotation.y = Math.PI / 6;
  animGroup.add(hubMesh);
  hubGeo.dispose();

  const gussetPts = [
    [-0.14 * S, -0.09 * S], [0.14 * S, -0.09 * S], [0.10 * S, 0.11 * S], [-0.10 * S, 0.11 * S]
  ];
  const gussetGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(gussetPts, 0.032 * S, 0.006 * S, {
    axis: 'z', cornerRadius: 0.010 * S, bevelSegments: 2
  }));
  for (let i = 0; i < 3; i++) {
    const az = azimuths[i] + Math.PI / 3;
    const gPlate = makeMesh(`hub_gusset_plate_${i + 1}`, gussetGeo, matSteel);
    gPlate.position.set(Math.cos(az) * L.hubSize * 0.48, L.hubY, Math.sin(az) * L.hubSize * 0.48);
    gPlate.rotation.y = -az + Math.PI / 2;
    animGroup.add(gPlate);

    for (const by of [-0.045 * S, 0.045 * S]) {
      const hBolt = makeMesh(`hub_bolt_${i + 1}_${by > 0 ? 't' : 'b'}`, boltGeo, matWire);
      hBolt.position.set(Math.cos(az) * (L.hubSize * 0.48 + 0.018 * S), L.hubY + by, Math.sin(az) * (L.hubSize * 0.48 + 0.018 * S));
      hBolt.rotation.z = Math.PI / 2;
      hBolt.rotation.y = -az;
      animGroup.add(hBolt);
    }
  }
  gussetGeo.dispose(); boltGeo.dispose();

  for (let i = 0; i < 3; i++) {
    const j = (i + 1) % 3;
    makeStrutBetween(`lower_tie_bar_${i + 1}`, tieAnchors[i], tieAnchors[j], L.rTie, matIron, {
      embed: 0.03 * S,
      radialSeg: 8,
      parent: animGroup
    });
  }

  const signW = 0.36 * S;
  const signH = 0.18 * S;
  const signD = 0.032 * S;
  const signGeo = bakeConvexEdgeHighlight(makeRoundedBox(signW, signH, signD, 0.008 * S, 2, 2.55));
  const frontSign = markNamedPart(makeMesh('hazard_stencil_plate', signGeo, matIron));
  frontSign.position.set(0, L.hubY - 0.02 * S, L.hubSize * 0.62);
  animGroup.add(frontSign);

  const rearSign = markNamedPart(makeMesh('rear_id_plate', signGeo, matIron));
  rearSign.position.set(0, L.hubY + 0.01 * S, -L.hubSize * 0.60);
  animGroup.add(rearSign);
  signGeo.dispose();

  makeStrutBetween('front_sign_mount_l', [-0.10 * S, L.hubY - 0.02 * S, L.hubSize * 0.40], [-0.10 * S, L.hubY - 0.02 * S, L.hubSize * 0.60], 0.014 * S, matIron, {
    embed: 0.018 * S, radialSeg: 6, parent: animGroup
  });
  makeStrutBetween('front_sign_mount_r', [0.10 * S, L.hubY - 0.02 * S, L.hubSize * 0.40], [0.10 * S, L.hubY - 0.02 * S, L.hubSize * 0.60], 0.014 * S, matIron, {
    embed: 0.018 * S, radialSeg: 6, parent: animGroup
  });
  makeStrutBetween('rear_sign_mount', [0, L.hubY + 0.01 * S, -L.hubSize * 0.38], [0, L.hubY + 0.01 * S, -L.hubSize * 0.58], 0.018 * S, matIron, {
    embed: 0.018 * S, radialSeg: 6, parent: animGroup
  });

  const matHazardDecal = makeCanvasDecal('mat_trap_stencil', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#E5A825';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = '#1E2228';
    for (let x = -h; x < w + h; x += 36) {
      ctx2d.beginPath();
      ctx2d.moveTo(x, 0);
      ctx2d.lineTo(x + 18, 0);
      ctx2d.lineTo(x + 18 - h * 0.55, h);
      ctx2d.lineTo(x - h * 0.55, h);
      ctx2d.closePath();
      ctx2d.fill();
    }
    ctx2d.fillStyle = '#1B1F24';
    ctx2d.fillRect(18, 28, w - 36, h - 56);
    ctx2d.strokeStyle = '#F5C13B';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(20, 30, w - 40, h - 60);
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 28px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('TANK TRAP', w * 0.5, h * 0.5 + 1, w - 52);
  }, { width: 256, height: 128, roughness: 0.42, metalness: 0.12 });

  mountSurfaceDecal('hazard_front_decal', frontSign, matHazardDecal, [signW * 0.88, signH * 0.82], {
    face: '+z',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  const matRearDecal = makeCanvasDecal('mat_trap_rear_stencil', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#2B3139';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#E5A825';
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('SEC-04 // A-T', w * 0.5, h * 0.5, w - 32);
  }, { width: 256, height: 128, roughness: 0.48, metalness: 0.15 });

  mountSurfaceDecal('hazard_rear_decal', rearSign, matRearDecal, [signW * 0.86, signH * 0.78], {
    face: '-z',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  const frontLedGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.018 * S, 0)));
  const frontLed = makeMesh('front_status_led', frontLedGeo, matBeacon, false);
  frontLed.position.set(signW * 0.38, L.hubY - 0.02 * S + signH * 0.34, L.hubSize * 0.62 + signD * 0.5 + 0.008 * S);
  animGroup.add(frontLed);
  frontLedGeo.dispose();

  if (L.hasSandbagBase) {
    const bagGeo = makeRoundedBox(L.bagW, L.bagH, L.bagD, 0.044 * S, 2, 2.25, 0.94);
    const bagRingR = L.halfBeam * L.horizFactor * 0.66;
    const bagCount = 7;
    for (let b = 0; b < bagCount; b++) {
      const ang = (b / bagCount) * Math.PI * 2 + 0.22;
      const jitterR = (rand() - 0.5) * 0.03 * S;
      const bag = makeMesh(`sandbag_base_${b + 1}`, bagGeo, matSandbag);
      bag.position.set(
        Math.cos(ang) * (bagRingR + jitterR),
        L.bagH * 0.48,
        Math.sin(ang) * (bagRingR + jitterR)
      );
      bag.rotation.y = -ang + Math.PI * 0.5 + (rand() - 0.5) * 0.12;
      animGroup.add(bag);
    }

    for (let t = 0; t < 2; t++) {
      const ang = t === 0 ? 1.12 : 2.02;
      const topBag = makeMesh(`sandbag_upper_${t + 1}`, bagGeo, matSandbag);
      topBag.position.set(
        Math.cos(ang) * (bagRingR * 0.96),
        L.bagH * 1.32,
        Math.sin(ang) * (bagRingR * 0.96)
      );
      topBag.rotation.y = -ang + Math.PI * 0.5 + (rand() - 0.5) * 0.10;
      animGroup.add(topBag);
    }
    bagGeo.dispose();

    const stakeGeo = makeLatheProfile([
      [0, 0], [L.rStake * 0.85, 0.02 * S], [L.rStake, 0.24 * S],
      [L.rStake * 1.35, 0.26 * S], [L.rStake * 1.35, 0.30 * S], [0, 0.30 * S]
    ], 8);
    for (let k = 0; k < 3; k++) {
      const ang = azimuths[k] + Math.PI / 3;
      const stake = makeMesh(`ground_anchor_stake_${k + 1}`, stakeGeo, matIron);
      stake.position.set(Math.cos(ang) * (bagRingR + 0.10 * S), 0, Math.sin(ang) * (bagRingR + 0.10 * S));
      animGroup.add(stake);
    }
    stakeGeo.dispose();
  }

  if (L.hasRazorWire) {
    const coilPts = [];
    const totalSamples = 56;
    const turns = 3.2;
    const baseCoilR = L.halfBeam * L.horizFactor * 0.52;
    for (let s = 0; s <= totalSamples; s++) {
      const u = s / totalSamples;
      const theta = u * Math.PI * 2 * turns;
      const wave = 1.0 + 0.12 * Math.sin(theta * 3.0);
      const rNow = baseCoilR * (0.94 + 0.16 * u) * wave;
      const yNow = L.hubY - 0.14 * S + u * 0.34 * S + Math.sin(theta * 2.0) * 0.03 * S;
      coilPts.push([Math.cos(theta) * rNow, yNow, Math.sin(theta) * rNow]);
    }
    const wireGeo = makeTaperedTube(coilPts, L.rWire, 52, 6, { profile: 'round' });
    const wireMesh = markNamedPart(makeMesh('concertina_razor_wire', wireGeo, matWire));
    animGroup.add(wireMesh);
    wireGeo.dispose();

    const barbGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.024 * S, 0)));
    for (let b = 0; b < 12; b++) {
      const idx = Math.min(totalSamples - 1, Math.floor(((b + 0.5) / 12) * totalSamples));
      const pt = coilPts[idx];
      const barb = makeMesh(`razor_barb_${b + 1}`, barbGeo, matWire);
      barb.position.set(pt[0], pt[1], pt[2]);
      barb.rotation.set(b * 0.7, b * 1.1, b * 0.5);
      barb.scale.set(1.4, 0.55, 0.55);
      animGroup.add(barb);
    }
    barbGeo.dispose();

    const beaconBaseY = L.hubY + L.hubSize * 0.45;
    const beaconPedGeo = makeLatheProfile([
      [0, 0], [L.rBeacon * 1.35, 0], [L.rBeacon * 1.35, 0.04 * S],
      [L.rBeacon * 1.12, 0.055 * S], [L.rBeacon * 1.12, 0.09 * S], [0, 0.09 * S]
    ], 12);
    const beaconPed = markNamedPart(makeMesh('tactical_beacon_base', beaconPedGeo, matIron));
    beaconPed.position.set(0, beaconBaseY, 0);
    animGroup.add(beaconPed);
    beaconPedGeo.dispose();

    const beaconDomeGeo = makeLatheProfile([
      [0, 0], [L.rBeacon, 0], [L.rBeacon * 0.96, 0.075 * S],
      [L.rBeacon * 0.72, 0.115 * S], [0, 0.13 * S]
    ], 12);
    const beaconDome = markNamedPart(makeMesh('tactical_beacon_lens', beaconDomeGeo, matBeacon, false));
    beaconDome.position.set(0, beaconBaseY + 0.082 * S, 0);
    animGroup.add(beaconDome);
    beaconDomeGeo.dispose();

    const cagePtsA = [
      [-L.rBeacon * 1.15, beaconBaseY + 0.07 * S, 0],
      [-L.rBeacon * 1.05, beaconBaseY + 0.21 * S, 0],
      [0, beaconBaseY + 0.235 * S, 0],
      [L.rBeacon * 1.05, beaconBaseY + 0.21 * S, 0],
      [L.rBeacon * 1.15, beaconBaseY + 0.07 * S, 0]
    ];
    const cagePtsB = [
      [0, beaconBaseY + 0.07 * S, -L.rBeacon * 1.15],
      [0, beaconBaseY + 0.21 * S, -L.rBeacon * 1.05],
      [0, beaconBaseY + 0.235 * S, 0],
      [0, beaconBaseY + 0.21 * S, L.rBeacon * 1.05],
      [0, beaconBaseY + 0.07 * S, L.rBeacon * 1.15]
    ];
    const cageGeoA = makeTaperedTube(cagePtsA, 0.0085 * S, 12, 6, { profile: 'round' });
    const cageGeoB = makeTaperedTube(cagePtsB, 0.0085 * S, 12, 6, { profile: 'round' });
    animGroup.add(makeMesh('beacon_cage_x', cageGeoA, matIron));
    animGroup.add(makeMesh('beacon_cage_z', cageGeoB, matIron));
    cageGeoA.dispose(); cageGeoB.dispose();
  }

  addSocket('front_entry', animGroup, [0, 0, L.halfBeam * L.horizFactor + 0.12 * S], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('top_stack', animGroup, [0, L.hubY + L.hubSize * 0.48 + (L.hasRazorWire ? 0.24 * S : 0.02 * S), 0], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });
  addSocket('slot_1', animGroup, [L.halfBeam * L.horizFactor + 0.14 * S, 0, 0], [0, Math.PI / 2, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(animGroup, {
    name: 'col_tank_trap_body',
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