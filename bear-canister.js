// Asset: bear_canister | Pack: camping_outdoor | OpenPoly3D V1.0 Recipe

export const meta = {
  id: 'bear_canister',
  name: 'Bear-Resistant Food Canister',
  pack: 'camping_outdoor',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.28,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_container', 'loot_source', 'customizable_colorway'],
  sceneTags: ['camping', 'outdoor', 'survival', 'bear_canister', 'container', 'food_storage'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside hollow canister cavity for food rations or small camping gear',
    top_stack: 'Top center of closed lid for stacking camp mugs, lanterns, or small props'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'glacier_blue',
      options: ['glacier_blue', 'ranger_amber', 'alpine_olive']
    },
    canisterHeight: {
      type: 'number',
      group: 'proportion',
      default: 0.44,
      min: 0.36,
      max: 0.56,
      step: 0.02
    },
    scale: {
      type: 'number',
      group: 'proportion',
      default: 1.0,
      min: 0.75,
      max: 1.35,
      step: 0.05
    },
    hasCarryHarness: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasFoodSupplies: {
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
    }
  },
  presets: {
    default_hero: {
      label: 'Glacier Blue Backcountry Canister',
      values: { colorway: 'glacier_blue', canisterHeight: 0.44, scale: 1.0, hasCarryHarness: true, hasFoodSupplies: true, openAmount: 0.0, nightMode: false }
    },
    compact_min: {
      label: 'Compact Solo Bare Canister',
      values: { colorway: 'alpine_olive', canisterHeight: 0.36, scale: 0.8, hasCarryHarness: false, hasFoodSupplies: false, openAmount: 0.0, nightMode: false }
    },
    grand_max: {
      label: 'Expedition Amber Open Canister',
      values: { colorway: 'ranger_amber', canisterHeight: 0.56, scale: 1.25, hasCarryHarness: true, hasFoodSupplies: true, openAmount: 0.6, nightMode: false }
    },
    night_or_state: {
      label: 'Night Camp Reflective Canister',
      values: { colorway: 'glacier_blue', canisterHeight: 0.46, scale: 1.0, hasCarryHarness: true, hasFoodSupplies: true, openAmount: 0.5, nightMode: true }
    },
    alt_silhouette: {
      label: 'Tall Unharnessed Food Vault',
      values: { colorway: 'ranger_amber', canisterHeight: 0.50, scale: 1.05, hasCarryHarness: false, hasFoodSupplies: true, openAmount: 0.3, nightMode: false }
    }
  },
  relatedAssets: [
    'camping_lantern',
    'camp_stove_burner',
    'hiking_backpack',
    'folded_camp_chair'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, strictLayout, inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeLatheProfile, makeTaperedTube,
    makeBeveledExtrude, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['glacier_blue', 'ranger_amber', 'alpine_olive'], 'glacier_blue');
  const canisterHeight = clamp(options.canisterHeight, 0.36, 0.56, 0.44);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);
  const hasCarryHarness = options.hasCarryHarness !== undefined ? Boolean(options.hasCarryHarness) : true;
  const hasFoodSupplies = options.hasFoodSupplies !== undefined ? Boolean(options.hasFoodSupplies) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);

  setAppliedOptions({
    colorway, canisterHeight, scale: scaleVal, hasCarryHarness, hasFoodSupplies, openAmount, nightMode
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
    glacier_blue: { shell: '#3C7FB8', lid: '#27313D', rubber: '#2B3038', strap: '#D96B27', steel: '#B8C4D0', beacon: '#FF9E2C', pouch: '#E8D5B7', jar: '#E69F2C' },
    ranger_amber: { shell: '#C96A2B', lid: '#352B24', rubber: '#2A2724', strap: '#3B6E4C', steel: '#BFC6CE', beacon: '#00E5FF', pouch: '#D9C7A3', jar: '#D97B29' },
    alpine_olive: { shell: '#4E6E4A', lid: '#2C332B', rubber: '#262B26', strap: '#D4A24C', steel: '#B6C0C8', beacon: '#FF9E2C', pouch: '#E4D2B0', jar: '#E0A134' }
  };
  const pal = PALETTES[colorway] || PALETTES.glacier_blue;

  const S = scaleVal;
  const rBody = 0.165 * S;
  const wallThick = 0.018 * S;
  const rInner = rBody - wallThick;
  const footH = 0.024 * S;
  const bodyH = canisterHeight * S;
  const innerFloorY = footH + 0.022 * S;
  const lidH = 0.072 * S;
  const lidInnerCeilY = lidH - 0.018 * S;
  const rLidOuter = rBody + 0.010 * S;
  const rLidInner = rInner - 0.004 * S;
  const lidHingeY = footH + bodyH;
  const lidHingeZ = -rBody;
  const smoothVal = roleProfile.smoothness || 2.35;

  const L = strictLayout({
    S, rBody, wallThick, rInner, footH, bodyH, innerFloorY,
    lidH, lidInnerCeilY, rLidOuter, rLidInner, lidHingeY, lidHingeZ,
    smoothVal, hasCarryHarness, hasFoodSupplies
  });

  const matShell = makeMat('mat_canister_shell', 'primary_surface', {
    color: pal.shell, roughness: 0.34, metalness: 0.06, clearcoat: 0.32, clearcoatRoughness: 0.24,
    weathering: roleProfile.weatheringPreset
  });
  const matLid = makeMat('mat_canister_lid', 'secondary_trim', {
    color: pal.lid, roughness: 0.46, metalness: 0.05,
    weathering: roleProfile.weatheringPreset
  });
  const matRubber = makeMat('mat_canister_rubber', 'secondary_trim', {
    color: pal.rubber, roughness: 0.88, metalness: 0.02,
    microTexture: true, microKind: 'rubber'
  });
  const matStrap = makeMat('mat_harness_strap', 'cloth_accent', {
    color: pal.strap, roughness: 0.82, metalness: 0.02,
    microTexture: true, microKind: 'cloth_fold'
  });
  const matSteel = makeMat('mat_steel_hardware', 'metal_hardware', {
    color: pal.steel, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matBeacon = makeMat('mat_safety_beacon', 'emissive_core', {
    color: pal.beacon, roughness: 0.16, metalness: 0.10,
    emissive: pal.beacon, emissiveIntensity: nightMode ? 1.4 : 0.18,
    dayEmissive: pal.beacon, dayEmissiveIntensity: 0.18,
    nightEmissive: pal.beacon, nightEmissiveIntensity: 1.4
  });
  const matPouch = makeMat('mat_ration_pouch', 'cloth_accent', {
    color: pal.pouch, roughness: 0.64, metalness: 0.08
  });
  const matJar = makeMat('mat_honey_jar', 'primary_surface', {
    color: pal.jar, roughness: 0.16, metalness: 0.08, clearcoat: 0.45, clearcoatRoughness: 0.14
  });

  registerStyleUpdater((applied, { matByName, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.glacier_blue;
    if (matByName.mat_canister_shell) matByName.mat_canister_shell.color.set(p.shell);
    if (matByName.mat_canister_lid) matByName.mat_canister_lid.color.set(p.lid);
    if (matByName.mat_canister_rubber) matByName.mat_canister_rubber.color.set(p.rubber);
    if (matByName.mat_harness_strap) matByName.mat_harness_strap.color.set(p.strap);
    if (matByName.mat_steel_hardware) matByName.mat_steel_hardware.color.set(p.steel);
    if (matByName.mat_ration_pouch) matByName.mat_ration_pouch.color.set(p.pouch);
    if (matByName.mat_honey_jar) matByName.mat_honey_jar.color.set(p.jar);
    if (matByName.mat_safety_beacon) {
      matByName.mat_safety_beacon.color.set(p.beacon);
      setDayEmissive(matByName.mat_safety_beacon, p.beacon, 0.18);
      setNightEmissive(matByName.mat_safety_beacon, p.beacon, 1.4);
    }
  });

  // Hollow ribbed polycarbonate canister body
  const rib1Y = L.footH + L.bodyH * 0.28;
  const rib2Y = L.footH + L.bodyH * 0.72;
  const rRib = L.rBody + 0.008 * S;
  const bodyProfile = [
    [0, L.footH],
    [L.rBody - 0.016 * S, L.footH],
    [L.rBody, L.footH + 0.016 * S],
    [L.rBody, rib1Y - 0.016 * S],
    [rRib, rib1Y - 0.007 * S],
    [rRib, rib1Y + 0.007 * S],
    [L.rBody, rib1Y + 0.016 * S],
    [L.rBody, rib2Y - 0.016 * S],
    [rRib, rib2Y - 0.007 * S],
    [rRib, rib2Y + 0.007 * S],
    [L.rBody, rib2Y + 0.016 * S],
    [L.rBody, L.lidHingeY - 0.014 * S],
    [L.rBody + 0.005 * S, L.lidHingeY - 0.006 * S],
    [L.rBody + 0.005 * S, L.lidHingeY],
    [L.rInner, L.lidHingeY],
    [L.rInner, L.innerFloorY + 0.010 * S],
    [L.rInner - 0.012 * S, L.innerFloorY],
    [0, L.innerFloorY]
  ];
  const bodyGeo = makeLatheProfile(bodyProfile, 32, null, 34);
  const bodyMesh = markNamedPart(makeMesh('canister_body', bodyGeo, matShell));
  bodyMesh.userData.aoOccluder = false;
  animGroup.add(bodyMesh);
  bodyGeo.dispose();

  // Rubberized anti-slip base bumper ring + 4 molded grip lugs
  const footGeo = makeLatheProfile([
    [0, 0],
    [L.rBody - 0.006 * S, 0],
    [L.rBody + 0.008 * S, 0.008 * S],
    [L.rBody + 0.008 * S, L.footH + 0.012 * S],
    [L.rBody - 0.004 * S, L.footH + 0.012 * S],
    [L.rBody - 0.014 * S, L.footH],
    [0, L.footH]
  ], 28, null, 36);
  const footMesh = markNamedPart(makeMesh('base_bumper_ring', footGeo, matRubber));
  animGroup.add(footMesh);
  footGeo.dispose();

  const lugGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, 0.026 * S, 0.028 * S, 0.006 * S, 2, L.smoothVal));
  for (let i = 0; i < 4; i++) {
    const ang = (i * Math.PI) / 2 + Math.PI / 4;
    const lug = makeMesh(`base_lug_${i + 1}`, lugGeo, matRubber);
    lug.position.set(Math.sin(ang) * (L.rBody + 0.002 * S), L.footH * 0.65, Math.cos(ang) * (L.rBody + 0.002 * S));
    lug.rotation.y = ang;
    animGroup.add(lug);
  }
  lugGeo.dispose();

  // High-visibility safety reflective band (localized accent <= 10% surface area)
  const bandY0 = L.lidHingeY - 0.046 * S;
  const bandY1 = L.lidHingeY - 0.026 * S;
  const refBandGeo = makeLatheProfile([
    [L.rBody - 0.001 * S, bandY0],
    [L.rBody + 0.0045 * S, bandY0 + 0.002 * S],
    [L.rBody + 0.0045 * S, bandY1 - 0.002 * S],
    [L.rBody - 0.001 * S, bandY1],
    [L.rBody - 0.001 * S, bandY0]
  ], 32, null, 32);
  const refBandMesh = markNamedPart(makeMesh('reflective_safety_band', refBandGeo, matBeacon, false));
  animGroup.add(refBandMesh);
  refBandGeo.dispose();

  // Front bear-proof twin-cam latch housing + security screw + status beacon
  const latchY = L.lidHingeY - 0.056 * S;
  const latchHousingGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.046 * S, 0.036 * S], [0.046 * S, 0.036 * S], [0.038 * S, -0.042 * S], [0, -0.056 * S], [-0.038 * S, -0.042 * S]],
    0.024 * S, 0.005 * S, { axis: 'z', cornerRadius: 0.008 * S, bevelSegments: 2 }
  ));
  const latchHousing = markNamedPart(makeMesh('front_latch_housing', latchHousingGeo, matLid));
  latchHousing.position.set(0, latchY, L.rBody + 0.006 * S);
  animGroup.add(latchHousing);
  latchHousingGeo.dispose();

  const camGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.018 * S, 0.036 * S, 0.016 * S, 0.004 * S, 2, L.smoothVal));
  for (const [idx, sx] of [-1, 1].entries()) {
    const cam = makeMesh(`latch_thumb_cam_${idx === 0 ? 'r' : 'l'}`, camGeo, matRubber);
    cam.position.set(sx * 0.026 * S, latchY + 0.006 * S, L.rBody + 0.020 * S);
    animGroup.add(cam);
  }
  camGeo.dispose();

  const screwGeo = makeLatheProfile([
    [0, -0.005 * S], [0.012 * S, -0.005 * S], [0.014 * S, 0.004 * S], [0.008 * S, 0.008 * S], [0, 0.008 * S]
  ], 16, null, 30);
  const latchScrew = makeMesh('latch_security_screw', screwGeo, matSteel);
  latchScrew.rotation.x = Math.PI / 2;
  latchScrew.position.set(0, latchY - 0.022 * S, L.rBody + 0.020 * S);
  animGroup.add(latchScrew);
  screwGeo.dispose();

  const beaconGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.022 * S, 0.012 * S, 0.012 * S, 0.003 * S, 2, 2.2));
  const beaconMesh = markNamedPart(makeMesh('latch_status_beacon', beaconGeo, matBeacon, false));
  beaconMesh.position.set(0, latchY + 0.014 * S, L.rBody + 0.021 * S);
  animGroup.add(beaconMesh);
  beaconGeo.dispose();

  // Rear heavy-duty hinge base + knuckle + pin + tie-down D-ring (back-3/4 detail)
  const hingeBaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.088 * S, 0.056 * S, 0.020 * S, 0.005 * S, 2, L.smoothVal));
  const hingeBase = markNamedPart(makeMesh('rear_hinge_base', hingeBaseGeo, matSteel));
  hingeBase.position.set(0, L.lidHingeY - 0.028 * S, -L.rBody - 0.004 * S);
  animGroup.add(hingeBase);
  hingeBaseGeo.dispose();

  const knuckleGeo = new THREE.CylinderGeometry(0.014 * S, 0.014 * S, 0.094 * S, 14);
  const hingeKnuckle = makeMesh('rear_hinge_knuckle', knuckleGeo, matSteel);
  hingeKnuckle.rotation.z = Math.PI / 2;
  hingeKnuckle.position.set(0, L.lidHingeY, -L.rBody - 0.008 * S);
  animGroup.add(hingeKnuckle);
  knuckleGeo.dispose();

  const dRingGeo = new THREE.TorusGeometry(0.024 * S, 0.0055 * S, 8, 16);
  const rearDRing = markNamedPart(makeMesh('rear_tiedown_dring', dRingGeo, matSteel));
  rearDRing.position.set(0, L.footH + L.bodyH * 0.48, -L.rBody - 0.010 * S);
  rearDRing.rotation.x = 0.25;
  animGroup.add(rearDRing);
  dRingGeo.dispose();

  const dPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.042 * S, 0.032 * S, 0.014 * S, 0.004 * S, 2, L.smoothVal));
  const dPlate = makeMesh('rear_tiedown_plate', dPlateGeo, matRubber);
  dPlate.position.set(0, L.footH + L.bodyH * 0.50, -L.rBody - 0.002 * S);
  animGroup.add(dPlate);
  dPlateGeo.dispose();

  // Front curved warning & capacity decal
  const matFrontDecal = makeCanvasDecal('mat_bear_warning_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#1E242B';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#FF9E2C';
    ctx2d.lineWidth = 10;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);

    // Stylized bear paw emblem
    ctx2d.fillStyle = '#FF9E2C';
    ctx2d.beginPath();
    ctx2d.ellipse(94, 144, 34, 28, 0, 0, Math.PI * 2);
    ctx2d.fill();
    for (const [tx, ty] of [[60, 96], [84, 82], [112, 84], [134, 102]]) {
      ctx2d.beginPath();
      ctx2d.arc(tx, ty, 12, 0, Math.PI * 2);
      ctx2d.fill();
    }

    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 42px sans-serif';
    ctx2d.textAlign = 'left';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('BEAR VAULT', 164, 92, w - 196);
    ctx2d.fillStyle = '#FF9E2C';
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.fillText('IGBC CERTIFIED · 11.5L', 164, 144, w - 196);
    ctx2d.fillStyle = '#B8C4D0';
    ctx2d.font = 'bold 20px sans-serif';
    ctx2d.fillText('PRESS TABS & LIFT LID', 164, 186, w - 196);
  }, { width: 512, height: 256, roughness: 0.36, metalness: 0.08 });
  mountSurfaceDecal('canister_front_label', bodyMesh, matFrontDecal, [0.19 * S, 0.095 * S], {
    face: '+z',
    offsetUV: [0, -0.015 * S],
    surfaceOffset: 0.0045 * S,
    conformToSurface: 'auto',
    parent: animGroup
  });

  // Optional nylon carry harness + side buckles + carabiner
  if (L.hasCarryHarness) {
    const beltY = L.footH + L.bodyH * 0.50;
    const beltPts = [];
    for (let i = 0; i < 24; i++) {
      const a = (i / 24) * Math.PI * 2;
      beltPts.push([Math.sin(a) * (L.rBody + 0.007 * S), beltY, Math.cos(a) * (L.rBody + 0.007 * S)]);
    }
    const beltGeo = makeTaperedTube(beltPts, 0.014 * S, 28, 8, {
      closed: true, profile: 'strap', aspect: 0.38, normalHint: [0, 1, 0]
    });
    const beltMesh = markNamedPart(makeMesh('harness_cinch_belt', beltGeo, matStrap));
    animGroup.add(beltMesh);
    beltGeo.dispose();

    const buckleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.016 * S, 0.036 * S, 0.044 * S, 0.004 * S, 2, L.smoothVal));
    for (const [sIdx, sx] of [-1, 1].entries()) {
      const tag = sIdx === 0 ? 'r' : 'l';
      const strapPts = [
        [sx * (L.rBody - 0.012 * S), L.footH + 0.010 * S, 0],
        [sx * (L.rBody + 0.010 * S), L.footH + L.bodyH * 0.16, 0],
        [sx * (L.rBody + 0.011 * S), beltY, 0],
        [sx * (L.rBody + 0.010 * S), L.footH + L.bodyH * 0.84, 0],
        [sx * (L.rBody + 0.004 * S), L.lidHingeY - 0.022 * S, 0]
      ];
      const vStrapGeo = makeTaperedTube(strapPts, 0.013 * S, 18, 8, {
        profile: 'strap', aspect: 0.36, normalHint: [0, 0, 1]
      });
      const vStrap = markNamedPart(makeMesh(`harness_side_strap_${tag}`, vStrapGeo, matStrap));
      animGroup.add(vStrap);
      vStrapGeo.dispose();

      const buckle = makeMesh(`harness_buckle_${tag}`, buckleGeo, matRubber);
      buckle.position.set(sx * (L.rBody + 0.014 * S), beltY, 0);
      animGroup.add(buckle);
    }
    buckleGeo.dispose();

    // Asymmetric side carabiner clip on +X side
    const carabinerGeo = new THREE.TorusGeometry(0.026 * S, 0.0055 * S, 8, 16);
    const carabiner = markNamedPart(makeMesh('harness_carabiner_l', carabinerGeo, matSteel));
    carabiner.position.set(L.rBody + 0.026 * S, beltY - 0.028 * S, 0.024 * S);
    carabiner.rotation.set(0.18, 0.45, -0.22);
    animGroup.add(carabiner);
    carabinerGeo.dispose();
  }

  // Optional interior camping food rations (packed safely inside rInner & below lidHingeY)
  if (L.hasFoodSupplies) {
    const pouchGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.105 * S, 0.165 * S, 0.052 * S, 0.014 * S, 2, L.smoothVal, 0.92));
    const pouch1 = markNamedPart(makeMesh('ration_pouch_1', pouchGeo, matPouch));
    pouch1.position.set(-0.044 * S, L.innerFloorY + 0.083 * S, -0.026 * S);
    pouch1.rotation.y = 0.22;
    animGroup.add(pouch1);

    const pouch2 = makeMesh('ration_pouch_2', pouchGeo, matStrap);
    pouch2.position.set(0.048 * S, L.innerFloorY + 0.080 * S, -0.034 * S);
    pouch2.rotation.y = -0.34;
    animGroup.add(pouch2);
    pouchGeo.dispose();

    const jarH = 0.115 * S;
    const jarGeo = makeLatheProfile([
      [0, 0], [0.036 * S, 0], [0.044 * S, 0.014 * S], [0.044 * S, jarH - 0.024 * S],
      [0.032 * S, jarH - 0.010 * S], [0.032 * S, jarH], [0, jarH]
    ], 18, null, 32);
    const honeyJar = markNamedPart(makeMesh('trail_honey_jar', jarGeo, matJar));
    honeyJar.position.set(0.042 * S, L.innerFloorY, 0.048 * S);
    animGroup.add(honeyJar);
    jarGeo.dispose();

    const jarCapGeo = makeLatheProfile([
      [0, 0], [0.035 * S, 0], [0.035 * S, 0.018 * S], [0.031 * S, 0.022 * S], [0, 0.022 * S]
    ], 16, null, 30);
    const honeyCap = makeMesh('trail_honey_cap', jarCapGeo, matLid);
    honeyCap.position.set(0.042 * S, L.innerFloorY + jarH - 0.004 * S, 0.048 * S);
    animGroup.add(honeyCap);
    jarCapGeo.dispose();

    const tinH = 0.082 * S;
    const tinGeo = makeLatheProfile([
      [0, 0], [0.038 * S, 0], [0.042 * S, 0.006 * S], [0.042 * S, tinH - 0.006 * S],
      [0.038 * S, tinH], [0, tinH]
    ], 18, null, 30);
    const campTin = markNamedPart(makeMesh('camp_ration_tin', tinGeo, matSteel));
    campTin.position.set(-0.048 * S, L.innerFloorY, 0.052 * S);
    animGroup.add(campTin);
    tinGeo.dispose();

    const barGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.082 * S, 0.022 * S, 0.034 * S, 0.005 * S, 2, L.smoothVal));
    const bar1 = makeMesh('energy_bar_1', barGeo, matLid);
    bar1.position.set(-0.022 * S, L.innerFloorY + tinH + 0.012 * S, 0.048 * S);
    bar1.rotation.y = 0.42;
    animGroup.add(bar1);
    barGeo.dispose();
  }

  // Zeroed hinged lid_pivot at upper-rear rim (Z <= baseCenter.z, opens around -X)
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.lidHingeY, L.lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-105, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.52, 0, 0] });

  // Watertight hollow stepped lid cap + underside rubber gasket
  const lidProfile = [
    [0, L.lidInnerCeilY],
    [L.rLidInner, L.lidInnerCeilY],
    [L.rLidInner, 0],
    [L.rLidOuter, 0],
    [L.rLidOuter, L.lidH * 0.56],
    [L.rBody * 0.90, L.lidH * 0.84],
    [L.rBody * 0.74, L.lidH],
    [0, L.lidH]
  ];
  const lidGeo = makeLatheProfile(lidProfile, 32, null, 34);
  const lidMesh = markNamedPart(makeMesh('canister_lid', lidGeo, matLid));
  lidMesh.position.set(0, 0, L.rBody);
  lidOffset.add(lidMesh);
  lidGeo.dispose();

  const gasketGeo = makeLatheProfile([
    [L.rLidInner - 0.004 * S, -0.006 * S],
    [L.rLidInner + 0.008 * S, -0.006 * S],
    [L.rLidInner + 0.008 * S, 0.006 * S],
    [L.rLidInner - 0.004 * S, 0.006 * S],
    [L.rLidInner - 0.004 * S, -0.006 * S]
  ], 28, null, 30);
  const gasketMesh = makeMesh('lid_rubber_gasket', gasketGeo, matRubber);
  gasketMesh.position.set(0, 0.004 * S, L.rBody);
  lidOffset.add(gasketMesh);
  gasketGeo.dispose();

  // 8 chunky perimeter grip ribs around the lid skirt
  const gripGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.018 * S, L.lidH * 0.44, 0.016 * S, 0.004 * S, 2, L.smoothVal));
  for (let i = 0; i < 8; i++) {
    const ang = (i / 8) * Math.PI * 2 + Math.PI / 8;
    const grip = makeMesh(`lid_grip_rib_${i + 1}`, gripGeo, matRubber);
    grip.position.set(Math.sin(ang) * (L.rLidOuter + 0.002 * S), L.lidH * 0.30, L.rBody + Math.cos(ang) * (L.rLidOuter + 0.002 * S));
    grip.rotation.y = ang;
    lidOffset.add(grip);
  }
  gripGeo.dispose();

  // Lid front latch hasp + rear hinge strap
  const lidHaspGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, 0.036 * S, 0.016 * S, 0.004 * S, 2, L.smoothVal));
  const lidHasp = makeMesh('lid_front_hasp', lidHaspGeo, matSteel);
  lidHasp.position.set(0, -0.008 * S, L.rBody + L.rLidOuter + 0.002 * S);
  lidOffset.add(lidHasp);
  lidHaspGeo.dispose();

  const hingeStrapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.072 * S, 0.034 * S, 0.022 * S, 0.005 * S, 2, L.smoothVal));
  const hingeStrap = makeMesh('lid_rear_hinge_strap', hingeStrapGeo, matSteel);
  hingeStrap.position.set(0, 0.018 * S, -0.004 * S);
  lidOffset.add(hingeStrap);
  hingeStrapGeo.dispose();

  // Top carry bail handle + twin mounting posts
  const handlePts = [
    [-0.078 * S, L.lidH - 0.004 * S, L.rBody],
    [-0.072 * S, L.lidH + 0.030 * S, L.rBody],
    [0, L.lidH + 0.036 * S, L.rBody],
    [0.072 * S, L.lidH + 0.030 * S, L.rBody],
    [0.078 * S, L.lidH - 0.004 * S, L.rBody]
  ];
  const handleGeo = makeTaperedTube(handlePts, 0.011 * S, 18, 10, { profile: 'round' });
  const handleMesh = markNamedPart(makeMesh('lid_top_handle', handleGeo, matRubber));
  lidOffset.add(handleMesh);
  handleGeo.dispose();

  const postGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.024 * S, 0.022 * S, 0.026 * S, 0.005 * S, 2, L.smoothVal));
  for (const [pIdx, sx] of [-1, 1].entries()) {
    const post = makeMesh(`lid_handle_post_${pIdx === 0 ? 'r' : 'l'}`, postGeo, matSteel);
    post.position.set(sx * 0.078 * S, L.lidH + 0.002 * S, L.rBody);
    lidOffset.add(post);
  }
  postGeo.dispose();

  // Circular top cap safety dial decal (clipCircle: true, shape: 'circle', <= 0.90 * flatCapDiameter)
  const matTopDial = makeCanvasDecal('mat_lid_top_dial', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    const r = w * 0.46;
    ctx2d.fillStyle = '#20262E';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, r, 0, Math.PI * 2);
    ctx2d.fill();

    ctx2d.strokeStyle = '#FF9E2C';
    ctx2d.lineWidth = 10;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, r - 12, 0, Math.PI * 2);
    ctx2d.stroke();

    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 28px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('LOCK', cx, cy - 34, w * 0.56);
    ctx2d.fillStyle = '#FF9E2C';
    ctx2d.font = 'bold 22px sans-serif';
    ctx2d.fillText('BEAR SAFE', cx, cy + 36, w * 0.62);
  }, { width: 256, height: 256, clipCircle: true, roughness: 0.34, metalness: 0.12 });
  const dialDiam = L.rBody * 1.12;
  mountSurfaceDecal('lid_top_dial', lidMesh, matTopDial, [dialDiam, dialDiam], {
    face: '+y',
    shape: 'circle',
    surfaceOffset: 0.004 * S,
    parent: lidOffset
  });

  addSocket('interior_socket', animGroup, [0, L.innerFloorY + 0.02 * S, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', lidOffset, [0, L.lidH + 0.004 * S, L.rBody], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addAutoCollider(animGroup, {
    name: 'col_bear_canister',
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