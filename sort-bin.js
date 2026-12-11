// Asset: sort_bin | Pack: crafting_resource | OpenPoly3D V1.0 Recipe
// Multi-compartment stylized sort bin with hollow cavity, color-coded chutes, articulated lid & sorted contents.

export const meta = {
  id: 'sort_bin',
  name: 'Stylized Sort Bin',
  pack: 'crafting_resource',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.68,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_container', 'sorting_station', 'customizable_colorway'],
  sceneTags: ['sort', 'bin', 'recycling', 'workshop', 'container', 'storage', 'prop', 'industrial'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Center of hollow sort bin cavity for loose items or status effects',
    slot_1: 'Left sorting bay interior slot for recyclables or metal parts',
    slot_2: 'Right sorting bay interior slot for paper, wood, or packed parcels',
    top_stack: 'Top center of the closed sorting lid for small tools or clipboards'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'eco_civic',
      options: ['eco_civic', 'workshop_steel', 'hazard_amber']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    binWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.96,
      min: 0.72,
      max: 1.28,
      step: 0.04
    },
    hasDividerAndItems: {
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
      label: 'Civic Dual Sort Bin',
      values: { colorway: 'eco_civic', accentColor: '', binWidth: 0.96, hasDividerAndItems: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Empty Shop Bin',
      values: { colorway: 'workshop_steel', accentColor: '', binWidth: 0.72, hasDividerAndItems: false, openAmount: 0.0, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Heavy Hazard Sort Station',
      values: { colorway: 'hazard_amber', accentColor: '', binWidth: 1.28, hasDividerAndItems: true, openAmount: 0.6, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Night Shift Telemetry Bin',
      values: { colorway: 'workshop_steel', accentColor: '#00E5FF', binWidth: 1.00, hasDividerAndItems: true, openAmount: 0.5, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Wide Open-Bay Bin',
      values: { colorway: 'eco_civic', accentColor: '#FF9E2C', binWidth: 1.12, hasDividerAndItems: false, openAmount: 0.3, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'workshop_parts_crate',
    'rolling_utility_cart',
    'scrap_metal_bundle',
    'safety_floor_cone'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeVaultedChestBox,
    makeBeveledExtrude, makeLatheProfile, makeTaperedTube,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['eco_civic', 'workshop_steel', 'hazard_amber'], 'eco_civic');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const binWidth = clamp(options.binWidth, 0.72, 1.28, 0.96);
  const hasDividerAndItems = options.hasDividerAndItems !== undefined ? Boolean(options.hasDividerAndItems) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, binWidth, hasDividerAndItems, openAmount, nightMode, scale: scaleVal
  });

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id,
    name: meta.name,
    pack: meta.pack,
    archetype: 'interactive_prop',
    sceneTags: meta.sceneTags,
    colorway
  });

  const PALETTES = {
    eco_civic:      { body: '#D9E2EC', frame: '#3A414A', metal: '#B8C4D0', chuteA: '#2F6FD6', chuteB: '#3B8C5A', status: '#00E5FF', crate: '#9C6B3F' },
    workshop_steel: { body: '#636D7A', frame: '#2E333B', metal: '#B8C4D0', chuteA: '#D4A24C', chuteB: '#C93B4B', status: '#00E5FF', crate: '#8B5A32' },
    hazard_amber:   { body: '#D99B26', frame: '#2E333B', metal: '#9AA6B4', chuteA: '#3A414A', chuteB: '#C93B4B', status: '#FF9E2C', crate: '#6E4726' }
  };
  const pal = PALETTES[colorway] || PALETTES.eco_civic;
  const statusHex = resolveHex(accentColor, pal.status);

  const S = scaleVal;
  const bodyW = binWidth * S;
  const bodyH = 0.62 * S;
  const bodyD = 0.56 * S;
  const wallT = 0.048 * S;
  const cavityDepth = bodyH * 0.80;
  const plinthH = 0.068 * S;
  const footH = 0.028 * S;
  const lidH = 0.11 * S;
  const archH = 0.095 * S;
  const bodyBotY = footH + plinthH;
  const bodyCenterY = bodyBotY + bodyH * 0.5;
  const cavityFloorY = bodyBotY + (bodyH - cavityDepth);
  const lidHingeY = bodyBotY + bodyH;
  const lidHingeZ = -bodyD * 0.5;
  const innerW = bodyW - wallT * 2;
  const innerD = bodyD - wallT * 2;
  const rWheel = 0.056 * S;
  const rRivet = 0.0095 * S;
  const rCan = 0.046 * S;
  const smoothVal = clamp(roleProfile.smoothness, 2.25, 2.55, 2.4);

  const L = strictLayout({
    S, bodyW, bodyH, bodyD, wallT, cavityDepth, plinthH, footH, lidH, archH,
    bodyBotY, bodyCenterY, cavityFloorY, lidHingeY, lidHingeZ, innerW, innerD,
    rWheel, rRivet, rCan, smoothVal, hasDividerAndItems
  });

  const matBody = makeMat('mat_bin_body', 'primary_surface', {
    color: pal.body, roughness: 0.44, metalness: 0.08,
    microTexture: true, microKind: 'panel_lines', weathering: 'subtle'
  });
  const matFrame = makeMat('mat_bin_frame', 'secondary_trim', {
    color: pal.frame, roughness: 0.84, metalness: 0.04,
    microTexture: true, microKind: 'rubber', weathering: 'subtle'
  });
  const matMetal = makeMat('mat_bin_metal', 'metal_hardware', {
    color: pal.metal, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matChuteA = makeMat('mat_bin_chute_a', 'cloth_accent', {
    color: pal.chuteA, roughness: 0.46, metalness: 0.05
  });
  const matChuteB = makeMat('mat_bin_chute_b', 'wood_natural', {
    color: pal.chuteB, roughness: 0.68, metalness: 0.02
  });
  const matCrate = makeMat('mat_bin_parcel', 'wood_natural', {
    color: pal.crate, roughness: 0.74, metalness: 0.02
  });
  const matGlass = makeMat('mat_bin_glass', 'glass_clear', {
    color: '#8FD3F4', roughness: 0.10, metalness: 0.15,
    transparent: true, opacity: 0.52, depthWrite: false
  });
  const matStatus = makeMat('mat_bin_status', 'emissive_core', {
    color: statusHex, roughness: 0.14, metalness: 0.12,
    emissive: statusHex, emissiveIntensity: nightMode ? 1.35 : 0.18,
    dayEmissive: statusHex, dayEmissiveIntensity: 0.18,
    nightEmissive: statusHex, nightEmissiveIntensity: 1.35,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.eco_civic;
    const sHex = rHex(applied.accentColor, p.status);
    if (matByName.mat_bin_body) matByName.mat_bin_body.color.set(p.body);
    if (matByName.mat_bin_frame) matByName.mat_bin_frame.color.set(p.frame);
    if (matByName.mat_bin_metal) matByName.mat_bin_metal.color.set(p.metal);
    if (matByName.mat_bin_chute_a) matByName.mat_bin_chute_a.color.set(p.chuteA);
    if (matByName.mat_bin_chute_b) matByName.mat_bin_chute_b.color.set(p.chuteB);
    if (matByName.mat_bin_parcel) matByName.mat_bin_parcel.color.set(p.crate);
    if (matByName.mat_bin_status) {
      matByName.mat_bin_status.color.set(sHex);
      setDayEmissive(matByName.mat_bin_status, sHex, 0.18);
      setNightEmissive(matByName.mat_bin_status, sHex, 1.35);
    }
  });

  // 1. Plinth, anti-slip feet & rear transport wheels
  const plinthGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bodyW + 0.044 * S, L.plinthH, L.bodyD + 0.044 * S, 0.016 * S, 2, L.smoothVal, 0.96));
  const plinthMesh = markNamedPart(makeMesh('bin_plinth', plinthGeo, matFrame));
  plinthMesh.position.set(0, L.footH + L.plinthH * 0.5, 0);
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  const footGeo = makeRoundedBox(0.11 * S, L.footH + 0.012 * S, 0.11 * S, 0.012 * S, 1, 2.5);
  for (const sx of [-1, 1]) {
    const frontFoot = makeMesh(`bin_foot_f_${sx > 0 ? 'l' : 'r'}`, footGeo, matFrame);
    frontFoot.position.set(sx * (L.bodyW * 0.5 - 0.055 * S), (L.footH + 0.012 * S) * 0.5, L.bodyD * 0.5 - 0.055 * S);
    animGroup.add(frontFoot);
  }
  footGeo.dispose();

  const wheelProf = [
    [0, -0.022 * S], [L.rWheel * 0.85, -0.022 * S], [L.rWheel, -0.015 * S],
    [L.rWheel, 0.015 * S], [L.rWheel * 0.85, 0.022 * S], [0, 0.022 * S]
  ];
  const wheelGeo = makeLatheProfile(wheelProf, 16);
  const hubProf = [[0, -0.026 * S], [L.rWheel * 0.44, -0.026 * S], [L.rWheel * 0.44, 0.026 * S], [0, 0.026 * S]];
  const hubGeo = makeLatheProfile(hubProf, 12);

  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const wx = sx * (L.bodyW * 0.5 + 0.018 * S);
    const wz = -L.bodyD * 0.5 + 0.065 * S;
    const wheel = markNamedPart(makeMesh(`bin_rear_wheel_${tag}`, wheelGeo, matFrame));
    wheel.rotation.z = Math.PI * 0.5;
    wheel.position.set(wx, L.rWheel, wz);
    animGroup.add(wheel);

    const hub = makeMesh(`bin_rear_hub_${tag}`, hubGeo, matMetal);
    hub.rotation.z = Math.PI * 0.5;
    hub.position.set(wx, L.rWheel, wz);
    animGroup.add(hub);

    makeStrutBetween(
      `bin_axle_bracket_${tag}`,
      [sx * (L.bodyW * 0.5 - 0.04 * S), L.footH + L.plinthH * 0.55, wz],
      [wx - sx * 0.01 * S, L.rWheel, wz],
      0.016 * S, matMetal, { embed: 0.018 * S, parent: animGroup }
    );
  }
  wheelGeo.dispose();
  hubGeo.dispose();

  // 2. Hollow Bin Body & Stepped Rim Collar
  const bodyGeo = makeRecessedPanel(L.bodyW, L.bodyH, L.bodyD, L.wallT, L.cavityDepth, 0.016 * S, { upAxis: '+y' });
  const bodyMesh = markNamedPart(makeMesh('bin_body', bodyGeo, matBody));
  bodyMesh.position.set(0, L.bodyCenterY, 0);
  animGroup.add(bodyMesh);
  bodyGeo.dispose();

  const rimFBGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bodyW + 0.028 * S, 0.030 * S, 0.026 * S, 0.008 * S, 1, 2.5));
  const rimLRGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.026 * S, 0.030 * S, L.bodyD - 0.024 * S, 0.008 * S, 1, 2.5));
  for (const sz of [-1, 1]) {
    const rail = makeMesh(`bin_rim_${sz > 0 ? 'f' : 'b'}`, rimFBGeo, matFrame);
    rail.position.set(0, L.lidHingeY - 0.012 * S, sz * (L.bodyD * 0.5 + 0.004 * S));
    animGroup.add(rail);
  }
  for (const sx of [-1, 1]) {
    const rail = makeMesh(`bin_rim_${sx > 0 ? 'l' : 'r'}`, rimLRGeo, matFrame);
    rail.position.set(sx * (L.bodyW * 0.5 + 0.004 * S), L.lidHingeY - 0.012 * S, 0);
    animGroup.add(rail);
  }
  rimFBGeo.dispose();
  rimLRGeo.dispose();

  // 3. Corner Bumpers, Rivets, Side Handles & Rear Push-Bar
  const cornerGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, L.bodyH - 0.04 * S, 0.044 * S, 0.011 * S, 1, 2.6));
  const rivetGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const cTag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
      const corner = makeMesh(`bin_corner_${cTag}`, cornerGeo, matFrame);
      corner.position.set(sx * (L.bodyW * 0.5 - 0.010 * S), L.bodyCenterY, sz * (L.bodyD * 0.5 - 0.010 * S));
      animGroup.add(corner);

      for (const [ryIdx, ryFrac] of [0.22, 0.78].entries()) {
        const rivet = makeMesh(`bin_rivet_${cTag}_${ryIdx + 1}`, rivetGeo, matMetal);
        rivet.position.set(sx * (L.bodyW * 0.5 - 0.008 * S), L.bodyBotY + L.bodyH * ryFrac, sz * (L.bodyD * 0.5 + 0.012 * S));
        animGroup.add(rivet);
      }
    }

    const sTag = sx > 0 ? 'l' : 'r';
    const handlePts = [
      [0, 0, -0.095 * S], [sx * 0.044 * S, 0, -0.080 * S],
      [sx * 0.044 * S, 0, 0.080 * S], [0, 0, 0.095 * S]
    ];
    const sideHandleGeo = makeTaperedTube(handlePts, 0.013 * S, 14, 10, { profile: 'round' });
    const sideHandle = markNamedPart(makeMesh(`bin_side_handle_${sTag}`, sideHandleGeo, matMetal));
    sideHandle.position.set(sx * (L.bodyW * 0.5 - 0.008 * S), L.bodyBotY + L.bodyH * 0.68, 0);
    animGroup.add(sideHandle);
    sideHandleGeo.dispose();
  }
  cornerGeo.dispose();
  rivetGeo.dispose();

  // Rear push-bar & twin hinge knuckles (back_34 detail)
  const pushY = L.lidHingeY - 0.085 * S;
  const pushZ = -L.bodyD * 0.5 - 0.068 * S;
  const pushBarPts = [
    [-L.bodyW * 0.34, pushY, -L.bodyD * 0.5 + 0.012 * S],
    [-L.bodyW * 0.34, pushY, pushZ],
    [L.bodyW * 0.34, pushY, pushZ],
    [L.bodyW * 0.34, pushY, -L.bodyD * 0.5 + 0.012 * S]
  ];
  const pushBarGeo = makeTaperedTube(pushBarPts, 0.015 * S, 16, 10, { profile: 'round' });
  const pushBar = markNamedPart(makeMesh('bin_rear_pushbar', pushBarGeo, matMetal));
  animGroup.add(pushBar);
  pushBarGeo.dispose();

  const knuckleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.042 * S, 0.036 * S, 0.010 * S, 1, 2.4));
  for (const [hi, hx] of [-L.bodyW * 0.28, L.bodyW * 0.28].entries()) {
    const knuckle = makeMesh(`bin_hinge_knuckle_${hi + 1}`, knuckleGeo, matMetal);
    knuckle.position.set(hx, L.lidHingeY - 0.008 * S, L.lidHingeZ - 0.012 * S);
    animGroup.add(knuckle);
  }
  knuckleGeo.dispose();

  // 4. Front Foot Pedal, Status Console & Decals
  const pedalBaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 0.056 * S, 0.085 * S, 0.010 * S, 1, 2.4));
  const pedalBase = markNamedPart(makeMesh('bin_foot_pedal', pedalBaseGeo, matMetal));
  pedalBase.position.set(0, L.footH + 0.032 * S, L.bodyD * 0.5 + 0.042 * S);
  pedalBase.rotation.x = 0.14;
  animGroup.add(pedalBase);
  pedalBaseGeo.dispose();

  const consolePts = [
    [-0.14 * S, 0.038 * S], [0.14 * S, 0.038 * S],
    [0.125 * S, -0.038 * S], [-0.125 * S, -0.038 * S]
  ];
  const consoleGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(consolePts, 0.024 * S, 0.006 * S, { axis: 'z', cornerRadius: 0.008 * S, bevelSegments: 1 }));
  const consoleMesh = markNamedPart(makeMesh('bin_status_console', consoleGeo, matFrame));
  consoleMesh.position.set(0, L.lidHingeY - 0.072 * S, L.bodyD * 0.5 + 0.006 * S);
  animGroup.add(consoleMesh);
  consoleGeo.dispose();

  const ledGeo = makeRoundedBox(0.16 * S, 0.018 * S, 0.012 * S, 0.005 * S, 1, 2.2);
  const ledBar = markNamedPart(makeMesh('bin_status_led', ledGeo, matStatus, false));
  ledBar.position.set(0, L.lidHingeY - 0.072 * S, L.bodyD * 0.5 + 0.021 * S);
  animGroup.add(ledBar);
  ledGeo.dispose();

  const lensGeo = makeRoundedBox(0.18 * S, 0.028 * S, 0.008 * S, 0.004 * S, 1, 2.2);
  const lensMesh = makeMesh('bin_status_lens', lensGeo, matGlass, false);
  lensMesh.position.set(0, L.lidHingeY - 0.072 * S, L.bodyD * 0.5 + 0.028 * S);
  animGroup.add(lensMesh);
  lensGeo.dispose();

  const matFrontDecal = makeCanvasDecal('mat_sort_front_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#252B33';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#B8C4D0';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);

    ctx2d.fillStyle = '#2F6FD6';
    ctx2d.fillRect(28, 28, w * 0.44 - 24, h * 0.46);
    ctx2d.fillStyle = '#3B8C5A';
    ctx2d.fillRect(w * 0.56 - 4, 28, w * 0.44 - 24, h * 0.46);

    ctx2d.fillStyle = '#FFFFFF';
    ctx2d.font = 'bold 42px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('A', w * 0.27, 28 + h * 0.23, 120);
    ctx2d.fillText('B', w * 0.73, 28 + h * 0.23, 120);

    ctx2d.fillStyle = '#F2F6FA';
    ctx2d.font = 'bold 38px sans-serif';
    ctx2d.fillText('SORT STATION', w * 0.5, h * 0.77, w - 64);
  }, { width: 512, height: 256, roughness: 0.36, metalness: 0.12 });

  mountSurfaceDecal('bin_front_signage', bodyMesh, matFrontDecal, [L.bodyW * 0.62, L.bodyH * 0.42], {
    face: '+z',
    offsetUV: [0, -0.055 * S],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  const matRearDecal = makeCanvasDecal('mat_sort_rear_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#2E333B';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#D4A24C';
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('MAX LOAD 120 KG', w * 0.5, h * 0.36, w - 36);
    ctx2d.fillStyle = '#DCE4EC';
    ctx2d.font = 'bold 20px sans-serif';
    ctx2d.fillText('UNIT SB-02 · DUAL BAY', w * 0.5, h * 0.68, w - 36);
  }, { width: 256, height: 128, roughness: 0.42, metalness: 0.18 });

  mountSurfaceDecal('bin_rear_spec_plate', bodyMesh, matRearDecal, [L.bodyW * 0.46, L.bodyH * 0.24], {
    face: '-z',
    offsetUV: [0, -0.09 * S],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // 5. Interior Divider, Color-Coded Liners & Sorted Items (Structure Knob)
  if (L.hasDividerAndItems) {
    const divH = L.cavityDepth - 0.025 * S;
    const divGeo = makeRoundedBox(0.026 * S, divH, L.innerD - 0.020 * S, 0.006 * S, 1, 2.4);
    const divMesh = markNamedPart(makeMesh('bin_center_divider', divGeo, matFrame));
    divMesh.position.set(0, L.cavityFloorY + divH * 0.5, 0);
    animGroup.add(divMesh);
    divGeo.dispose();

    const bayW = (L.innerW - 0.044 * S) * 0.5;
    const linerGeo = makeRecessedPanel(bayW, 0.055 * S, L.innerD - 0.024 * S, 0.022 * S, 0.044 * S, 0.006 * S, { upAxis: '+y' });
    const linerL = makeMesh('bin_liner_bay_a', linerGeo, matChuteA);
    linerL.position.set(-L.innerW * 0.25 - 0.004 * S, L.lidHingeY - 0.042 * S, 0);
    animGroup.add(linerL);

    const linerR = makeMesh('bin_liner_bay_b', linerGeo, matChuteB);
    linerR.position.set(L.innerW * 0.25 + 0.004 * S, L.lidHingeY - 0.042 * S, 0);
    animGroup.add(linerR);
    linerGeo.dispose();

    // Bay A (-X): Sorted cylindrical canisters/bottles
    const canH = 0.22 * S;
    const canProf = [
      [0, 0], [L.rCan * 0.92, 0], [L.rCan, 0.015 * S], [L.rCan, canH * 0.72],
      [L.rCan * 0.62, canH * 0.86], [L.rCan * 0.56, canH], [0, canH]
    ];
    const canGeo = makeLatheProfile(canProf, 14);
    const canOffsets = [
      [-L.innerW * 0.30, -0.065 * S],
      [-L.innerW * 0.18, 0.055 * S],
      [-L.innerW * 0.32, 0.072 * S]
    ];
    for (const [ci, [cx, cz]] of canOffsets.entries()) {
      const can = makeMesh(`bin_sorted_can_${ci + 1}`, canGeo, ci === 1 ? matGlass : matMetal);
      can.position.set(cx, L.cavityFloorY + 0.002 * S, cz);
      can.rotation.set((rand() - 0.5) * 0.05, rand() * Math.PI * 2, (rand() - 0.5) * 0.05);
      animGroup.add(can);
    }
    canGeo.dispose();

    // Bay B (+X): Stacked sorted kraft parcels with perimeter strap
    const boxW = Math.min(bayW * 0.72, 0.24 * S);
    const boxH = 0.11 * S;
    const boxD = Math.min(L.innerD * 0.62, 0.24 * S);
    const parcelGeo = bakeConvexEdgeHighlight(makeRoundedBox(boxW, boxH, boxD, 0.012 * S, 1, 2.5, 0.97));
    const parcel1 = markNamedPart(makeMesh('bin_sorted_parcel_1', parcelGeo, matCrate));
    parcel1.position.set(L.innerW * 0.25, L.cavityFloorY + boxH * 0.5, -0.02 * S);
    parcel1.rotation.y = 0.08;
    animGroup.add(parcel1);

    const parcel2 = makeMesh('bin_sorted_parcel_2', parcelGeo, matCrate);
    parcel2.position.set(L.innerW * 0.24, L.cavityFloorY + boxH * 1.5 - 0.002 * S, 0.015 * S);
    parcel2.rotation.y = -0.14;
    animGroup.add(parcel2);
    parcelGeo.dispose();

    const strapPts = [
      [-boxW * 0.51, -boxH * 0.51, 0], [boxW * 0.51, -boxH * 0.51, 0],
      [boxW * 0.51, boxH * 0.51, 0], [-boxW * 0.51, boxH * 0.51, 0]
    ];
    const strapGeo = makeTaperedTube(strapPts, 0.007 * S, 16, 6, { closed: true, profile: 'strap' });
    const strap = makeMesh('bin_parcel_strap', strapGeo, matChuteB);
    strap.position.copy(parcel2.position);
    strap.rotation.copy(parcel2.rotation);
    animGroup.add(strap);
    strapGeo.dispose();
  }

  // 6. Articulated Hollow Vaulted Sorting Lid (Zeroed Rest Pose)
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.lidHingeY, L.lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-100, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.45, 0, 0] });

  const lidGeo = makeVaultedChestBox(L.bodyW + 0.024 * S, L.bodyW * 0.96, L.lidH, L.bodyD + 0.024 * S, L.bodyD * 0.94, L.archH, {
    hollow: true, wallThickness: 0.030 * S
  });
  const lidMesh = markNamedPart(makeMesh('bin_lid_shell', lidGeo, matBody));
  lidMesh.position.set(0, L.lidH * 0.5, L.bodyD * 0.5);
  lidOffset.add(lidMesh);
  lidGeo.dispose();

  const ribGeo = bakeConvexEdgeHighlight(makeVaultedChestBox(
    0.044 * S, 0.044 * S, L.lidH + 0.014 * S,
    L.bodyD + 0.036 * S, L.bodyD * 0.95 + 0.014 * S, L.archH + 0.012 * S,
    { hollow: true, wallThickness: 0.022 * S }
  ));
  for (const [ri, rx] of [-L.bodyW * 0.44, 0, L.bodyW * 0.44].entries()) {
    const rib = makeMesh(`bin_lid_rib_${ri + 1}`, ribGeo, matFrame);
    rib.position.set(rx, L.lidH * 0.5, L.bodyD * 0.5);
    lidOffset.add(rib);
  }
  ribGeo.dispose();

  // Top-down color-coded sorting drop-chute bezels
  const chuteW = L.bodyW * 0.34;
  const chuteD = L.bodyD * 0.44;
  const chuteGeo = bakeConvexEdgeHighlight(makeRecessedPanel(chuteW, 0.044 * S, chuteD, 0.032 * S, 0.032 * S, 0.008 * S, { upAxis: '+y' }));
  const slotPlateGeo = makeRoundedBox(chuteW - 0.072 * S, 0.010 * S, chuteD - 0.072 * S, 0.003 * S, 1, 2.2);

  for (const [ci, sx, matChute] of [[1, -1, matChuteA], [2, 1, matChuteB]]) {
    const cx = sx * L.bodyW * 0.22;
    const cy = L.lidH + L.archH - 0.010 * S;
    const cz = L.bodyD * 0.5;
    const chute = markNamedPart(makeMesh(`bin_top_chute_${ci}`, chuteGeo, matChute));
    chute.position.set(cx, cy, cz);
    lidOffset.add(chute);

    const slotPlate = makeMesh(`bin_top_slot_${ci}`, slotPlateGeo, matFrame);
    slotPlate.position.set(cx, cy - 0.006 * S, cz);
    lidOffset.add(slotPlate);
  }
  chuteGeo.dispose();
  slotPlateGeo.dispose();

  // Front lid lift lip handle
  const lipGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 0.028 * S, 0.048 * S, 0.009 * S, 1, 2.4));
  const lidHandle = markNamedPart(makeMesh('bin_lid_handle', lipGeo, matMetal));
  lidHandle.position.set(0, 0.032 * S, L.bodyD + 0.026 * S);
  lidOffset.add(lidHandle);
  lipGeo.dispose();

  // 7. Sockets & Analytical Collider
  addSocket('interior_socket', animGroup, [0, L.cavityFloorY + 0.08 * S, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('slot_1', animGroup, [-L.innerW * 0.25, L.cavityFloorY + 0.08 * S, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });
  addSocket('slot_2', animGroup, [L.innerW * 0.25, L.cavityFloorY + 0.08 * S, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });
  addSocket('top_stack', lidOffset, [0, L.lidH + L.archH + 0.012 * S, L.bodyD * 0.5], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(animGroup, {
    name: 'col_sort_bin_body',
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