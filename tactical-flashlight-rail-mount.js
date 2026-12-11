// Asset: tactical_flashlight_rail_mount | Pack: lighting_lamps | OpenPoly3D V1.0 Recipe
// Blueprint: MIL-1913 offset cantilever rail mount + knurled tactical flashlight, QD cam lever & flip diffuser cap
// Rig: hinge_mechanism (lever_pivot QD cam + lid_pivot flip-up diffuser cap) | Grounded bottom-only

export const meta = {
  id: 'tactical_flashlight_rail_mount',
  name: 'Tactical Flashlight Rail Mount',
  pack: 'lighting_lamps',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.36,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'interactive_mechanism', 'emissive_light_source', 'customizable_colorway'],
  sceneTags: ['tactical', 'flashlight', 'rail_mount', 'picatinny', 'lamp', 'hardware', 'lighting'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    slot_1: 'Underside MIL-1913 rail clamp interface for mounting onto rails or display bases',
    top_stack: 'Top center of flashlight cradle for stacking compact laser or status accessories',
    muzzle_fx: 'Front optical bezel emitter origin facing +Z for beam cone or lens flare VFX'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'matte_black',
      options: ['matte_black', 'fde_tan', 'od_ranger']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    bodyLength: {
      type: 'number',
      group: 'proportion',
      default: 0.48,
      min: 0.38,
      max: 0.62,
      step: 0.04
    },
    hasDiffuserCap: {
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
      min: 0.80,
      max: 1.30,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Anodized Black Tactical Mount',
      values: { colorway: 'matte_black', accentColor: '', bodyLength: 0.48, hasDiffuserCap: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact FDE Scout Light',
      values: { colorway: 'fde_tan', accentColor: '', bodyLength: 0.38, hasDiffuserCap: false, openAmount: 0.0, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Extended Ranger Recon Light',
      values: { colorway: 'od_ranger', accentColor: '', bodyLength: 0.62, hasDiffuserCap: true, openAmount: 0.6, nightMode: false, scale: 1.20 }
    },
    night_or_state: {
      label: 'Night High-Lumen Active',
      values: { colorway: 'matte_black', accentColor: '#00E5FF', bodyLength: 0.52, hasDiffuserCap: true, openAmount: 0.8, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Open Bezel Desert Mount',
      values: { colorway: 'fde_tan', accentColor: '#FF9E2C', bodyLength: 0.56, hasDiffuserCap: false, openAmount: 0.3, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'tactical_reflex_rail_optic',
    'angled_foregrip_rail_module',
    'rechargeable_field_lantern',
    'hardcase_tactical_gear_box'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeGroup, makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel,
    makeBeveledExtrude, makeLatheProfile, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['matte_black', 'fde_tan', 'od_ranger'], 'matte_black');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const bodyLength = clamp(options.bodyLength, 0.38, 0.62, 0.48);
  const hasDiffuserCap = options.hasDiffuserCap !== undefined ? Boolean(options.hasDiffuserCap) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.80, 1.30, 1.0);

  setAppliedOptions({
    colorway, accentColor, bodyLength, hasDiffuserCap, openAmount, nightMode, scale: scaleVal
  });

  const PALETTES = {
    matte_black: { body: '#2E343E', knurl: '#242932', steel: '#8B96A4', brass: '#D4A24C', rubber: '#1F232A', led: '#E8F7FF', status: '#3FB950' },
    fde_tan:     { body: '#A88E68', knurl: '#826C4E', steel: '#5A616C', brass: '#D4A24C', rubber: '#332C24', led: '#FFF2D6', status: '#FF9E2C' },
    od_ranger:   { body: '#495A46', knurl: '#354333', steel: '#7D8792', brass: '#C99846', rubber: '#222723', led: '#E6FAFF', status: '#00E5FF' }
  };
  const pal = PALETTES[colorway] || PALETTES.matte_black;
  const ledHex = resolveHex(accentColor, pal.led);
  const statusHex = resolveHex(accentColor, pal.status);

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
  });

  const S = scaleVal;
  const bodyLen = bodyLength * S;
  const clampW = 0.148 * S;
  const clampH = 0.072 * S;
  const clampL = bodyLen * 0.56;
  const rTube = 0.052 * S;
  const rHead = 0.074 * S;
  const rLens = 0.058 * S;
  const lightX = 0.026 * S;
  const lightY = clampH + 0.118 * S;
  const ringSpan = clampL * 0.34;
  const tailZ = -bodyLen * 0.50;
  const headStartZ = bodyLen * 0.20;
  const bezelFrontZ = bodyLen * 0.50;

  const L = strictLayout({
    S, bodyLen, clampW, clampH, clampL,
    rTube, rHead, rLens, lightX, lightY,
    ringSpan, tailZ, headStartZ, bezelFrontZ
  });

  const matBody = makeMat('mat_tac_body', 'primary_surface', {
    color: pal.body, roughness: 0.36, metalness: 0.52, hdrMetalness: 0.84,
    microKind: 'panel_lines', weathering: 'subtle'
  });
  const matKnurl = makeMat('mat_tac_knurl', 'secondary_trim', {
    color: pal.knurl, roughness: 0.58, metalness: 0.36, hdrMetalness: 0.72,
    microKind: 'knurled_grip'
  });
  const matSteel = makeMat('mat_tac_steel', 'metal_hardware', {
    color: pal.steel, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
  });
  const matBrass = makeMat('mat_tac_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matRubber = makeMat('mat_tac_rubber', 'secondary_trim', {
    color: pal.rubber, roughness: 0.86, metalness: 0.02, microKind: 'rubber'
  });
  const matGlass = makeMat('mat_tac_glass', 'glass_clear', {
    color: '#A8E2FF', roughness: 0.08, metalness: 0.12,
    transparent: true, opacity: 0.34, depthWrite: false
  });
  const matDiffuser = makeMat('mat_tac_diffuser', 'glass_clear', {
    color: '#D8ECFF', roughness: 0.28, metalness: 0.06,
    transparent: true, opacity: 0.56, depthWrite: false
  });
  const matLed = makeMat('mat_tac_led', 'emissive_core', {
    color: ledHex, roughness: 0.10, metalness: 0.08,
    emissive: ledHex, emissiveIntensity: nightMode ? 1.75 : 0.28,
    dayEmissive: ledHex, dayEmissiveIntensity: 0.28,
    nightEmissive: ledHex, nightEmissiveIntensity: 1.75,
    nightUseAccent: true
  });
  const matStatus = makeMat('mat_tac_status', 'emissive_core', {
    color: statusHex, roughness: 0.12, metalness: 0.06,
    emissive: statusHex, emissiveIntensity: nightMode ? 1.40 : 0.22,
    dayEmissive: statusHex, dayEmissiveIntensity: 0.22,
    nightEmissive: statusHex, nightEmissiveIntensity: 1.40,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.matte_black;
    const lHex = rHex(applied.accentColor, p.led);
    const sHex = rHex(applied.accentColor, p.status);
    if (matByName.mat_tac_body) matByName.mat_tac_body.color.set(p.body);
    if (matByName.mat_tac_knurl) matByName.mat_tac_knurl.color.set(p.knurl);
    if (matByName.mat_tac_steel) matByName.mat_tac_steel.color.set(p.steel);
    if (matByName.mat_tac_brass) matByName.mat_tac_brass.color.set(p.brass);
    if (matByName.mat_tac_rubber) matByName.mat_tac_rubber.color.set(p.rubber);
    if (matByName.mat_tac_led) {
      matByName.mat_tac_led.color.set(lHex);
      setDayEmissive(matByName.mat_tac_led, lHex, 0.28);
      setNightEmissive(matByName.mat_tac_led, lHex, 1.75);
    }
    if (matByName.mat_tac_status) {
      matByName.mat_tac_status.color.set(sHex);
      setDayEmissive(matByName.mat_tac_status, sHex, 0.22);
      setNightEmissive(matByName.mat_tac_status, sHex, 1.40);
    }
  });

  // 1. Picatinny / MIL-1913 Rail Clamp Base (grounded at y = 0)
  const clampGroup = makeGroup('rail_clamp_group');
  animGroup.add(clampGroup);

  const clampBodyGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.clampW, L.clampH, L.clampL, 0.012 * S, 2, roleProfile.smoothness));
  const clampBody = markNamedPart(makeMesh('rail_clamp_body', clampBodyGeo, matBody));
  clampBody.position.set(0, L.clampH * 0.5 + 0.008 * S, 0);
  clampGroup.add(clampBody);
  clampBodyGeo.dispose();

  const railFootGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-L.clampW * 0.44, 0], [L.clampW * 0.44, 0], [L.clampW * 0.50, 0.014 * S], [L.clampW * 0.36, 0.026 * S], [-L.clampW * 0.36, 0.026 * S], [-L.clampW * 0.50, 0.014 * S]],
    L.clampL * 0.94, 0.004 * S, { axis: 'z', cornerRadius: 0.003 * S, bevelSegments: 2 }
  ));
  const railFoot = markNamedPart(makeMesh('rail_dovetail_base', railFootGeo, matSteel));
  railFoot.position.set(0, 0, 0);
  clampGroup.add(railFoot);
  railFootGeo.dispose();

  // Picatinny recoil cross-lugs along top shoulder of clamp base
  const lugGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.clampW * 0.88, 0.014 * S, 0.020 * S, 0.004 * S, 2, 2.5));
  for (let i = -2; i <= 2; i++) {
    const lug = makeMesh(`rail_cross_lug_${i + 3}`, lugGeo, matKnurl);
    lug.position.set(0, L.clampH + 0.011 * S, i * (L.clampL * 0.18));
    clampGroup.add(lug);
  }
  lugGeo.dispose();

  // Right-side (-X) clamping jaw bar + twin hex cross-bolts
  const jawGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.024 * S, L.clampH * 0.72, L.clampL * 0.86, 0.006 * S, 2, 2.5));
  const clampJaw = markNamedPart(makeMesh('rail_clamp_jaw_r', jawGeo, matSteel));
  clampJaw.position.set(-L.clampW * 0.5 - 0.006 * S, L.clampH * 0.48 + 0.008 * S, 0);
  clampGroup.add(clampJaw);
  jawGeo.dispose();

  const boltProfile = [
    [0, 0], [0.012 * S, 0], [0.015 * S, 0.004 * S], [0.015 * S, 0.014 * S],
    [0.012 * S, 0.018 * S], [0, 0.018 * S]
  ];
  const boltGeo = bakeConvexEdgeHighlight(makeLatheProfile(boltProfile, 8));
  for (const [bIdx, bz] of [[1, -L.clampL * 0.28], [2, L.clampL * 0.28]]) {
    const bolt = makeMesh(`rail_clamp_bolt_${bIdx}`, boltGeo, matBrass);
    bolt.rotation.z = Math.PI * 0.5;
    bolt.position.set(-L.clampW * 0.5 - 0.014 * S, L.clampH * 0.48 + 0.008 * S, bz);
    clampGroup.add(bolt);
  }
  boltGeo.dispose();

  // Laser-etched MIL-1913 serial & lumen rating decal on outer clamp jaw face (-X)
  const matSpecDecal = makeCanvasDecal('mat_tac_spec_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#1B2028';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#EEF5FB';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('OP3D-1800LM', w * 0.5, h * 0.36, w - 36);
    ctx2d.fillStyle = '#D4A24C';
    ctx2d.font = 'bold 22px monospace';
    ctx2d.fillText('MIL-STD-1913 QD', w * 0.5, h * 0.72, w - 36);
  }, { width: 512, height: 160, roughness: 0.38, metalness: 0.20 });
  mountSurfaceDecal('rail_spec_plate', clampJaw, matSpecDecal, [L.clampL * 0.44, L.clampH * 0.44], {
    face: '-x',
    surfaceOffset: 0.0045 * S,
    parent: clampGroup
  });

  // 2. Articulated Quick-Detach (QD) Cam Throw Lever (lever_pivot on +X)
  const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [L.clampW * 0.5 + 0.006 * S, L.clampH * 0.54 + 0.008 * S, -L.clampL * 0.14], {
    role: 'lever_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [0, 92] },
    defaultOpenRatio: openAmount
  }));
  const leverOffset = makeOffsetGroup(leverPivot, 'lever_open_offset', { rot: [0, openAmount * 1.38, 0] });

  const camGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, -0.022 * S], [0.017 * S, -0.022 * S], [0.019 * S, -0.016 * S],
    [0.019 * S, 0.016 * S], [0.017 * S, 0.022 * S], [0, 0.022 * S]
  ], 14));
  const camBarrel = markNamedPart(makeMesh('qd_cam_barrel', camGeo, matSteel));
  leverOffset.add(camBarrel);
  camGeo.dispose();

  const leverArmGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.010 * S, -0.015 * S], [0.118 * S, -0.019 * S], [0.128 * S, 0.0], [0.118 * S, 0.019 * S], [-0.010 * S, 0.015 * S]],
    0.018 * S, 0.005 * S, { axis: 'x', cornerRadius: 0.006 * S, bevelSegments: 2 }
  ));
  const leverArm = markNamedPart(makeMesh('qd_throw_lever_arm', leverArmGeo, matBody));
  leverArm.position.set(0.012 * S, 0, 0);
  leverOffset.add(leverArm);
  leverArmGeo.dispose();

  const detentGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.016 * S, 0.020 * S, 0.028 * S, 0.004 * S, 2, 2.5));
  const detentTab = makeMesh('qd_lever_detent', detentGeo, matBrass);
  detentTab.position.set(0.020 * S, 0, 0.044 * S);
  leverOffset.add(detentTab);
  detentGeo.dispose();

  const thumbPadGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.022 * S, 0.036 * S, 0.030 * S, 0.006 * S, 2, 2.4));
  const thumbPad = makeMesh('qd_lever_thumb_pad', thumbPadGeo, matRubber);
  thumbPad.position.set(0.022 * S, 0, 0.106 * S);
  leverOffset.add(thumbPad);
  thumbPadGeo.dispose();

  // 3. Offset Cantilever Bridge Strut + CNC Lightening Pockets
  const bridgeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [
      [-0.032 * S, L.clampH - 0.006 * S],
      [0.044 * S, L.clampH - 0.006 * S],
      [L.lightX + 0.042 * S, L.lightY - L.rTube * 0.72],
      [L.lightX - 0.038 * S, L.lightY - L.rTube * 0.72]
    ],
    L.clampL * 0.84, 0.007 * S, { axis: 'z', cornerRadius: 0.008 * S, bevelSegments: 2 }
  ));
  const bridgeStrut = markNamedPart(makeMesh('mount_cantilever_bridge', bridgeGeo, matBody));
  animGroup.add(bridgeStrut);
  bridgeGeo.dispose();

  const pocketGeo = makeRecessedPanel(0.022 * S, 0.042 * S, L.clampL * 0.56, 0.008 * S, 0.012 * S, 0.003 * S, { upAxis: '+x' });
  const pocketL = makeMesh('bridge_pocket_l', pocketGeo, matKnurl);
  pocketL.position.set(L.lightX * 0.5 + 0.034 * S, L.clampH + 0.034 * S, 0);
  const pocketR = makeMesh('bridge_pocket_r', makeRecessedPanel(0.022 * S, 0.042 * S, L.clampL * 0.56, 0.008 * S, 0.012 * S, 0.003 * S, { upAxis: '-x' }), matKnurl);
  pocketR.position.set(L.lightX * 0.5 - 0.026 * S, L.clampH + 0.034 * S, 0);
  animGroup.add(pocketL, pocketR);
  pocketGeo.dispose();

  // 4. Dual Split-Ring Flashlight Cradle + 4 Oversized Cap Screws
  const ringProfile = [
    [L.rTube - 0.002 * S, -0.026 * S], [L.rTube + 0.018 * S, -0.026 * S],
    [L.rTube + 0.021 * S, -0.020 * S], [L.rTube + 0.021 * S, 0.020 * S],
    [L.rTube + 0.018 * S, 0.026 * S], [L.rTube - 0.002 * S, 0.026 * S],
    [L.rTube - 0.002 * S, -0.026 * S]
  ];
  const ringGeo = bakeConvexEdgeHighlight(makeLatheProfile(ringProfile, 22));
  const lugEarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.rTube * 2.75, 0.024 * S, 0.042 * S, 0.006 * S, 2, 2.5));
  const screwGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0], [0.010 * S, 0], [0.012 * S, 0.004 * S], [0.012 * S, 0.014 * S], [0.009 * S, 0.017 * S], [0, 0.017 * S]
  ], 8));

  for (const [rIdx, rz] of [[1, -L.ringSpan], [2, L.ringSpan]]) {
    const ring = markNamedPart(makeMesh(`mount_cradle_ring_${rIdx}`, ringGeo, matSteel));
    ring.rotation.x = Math.PI * 0.5;
    ring.position.set(L.lightX, L.lightY, rz);
    animGroup.add(ring);

    const ear = makeMesh(`mount_ring_ears_${rIdx}`, lugEarGeo, matBody);
    ear.position.set(L.lightX, L.lightY + 0.004 * S, rz);
    animGroup.add(ear);

    for (const [sIdx, sx] of [[1, -1], [2, 1]]) {
      const screw = makeMesh(`mount_ring_screw_${rIdx}_${sIdx}`, screwGeo, matBrass);
      screw.position.set(L.lightX + sx * (L.rTube + 0.016 * S), L.lightY + 0.015 * S, rz);
      animGroup.add(screw);
    }
  }
  ringGeo.dispose(); lugEarGeo.dispose(); screwGeo.dispose();

  // 5. Tactical Flashlight Chassis (along +Z at [L.lightX, L.lightY, 0])
  const lightGroup = makeGroup('flashlight_chassis_group');
  lightGroup.position.set(L.lightX, L.lightY, 0);
  animGroup.add(lightGroup);

  // Main knurled battery barrel (closed watertight LatheProfile, +Y -> +Z via rot.x = +PI/2)
  const tubeProfile = [
    [0, L.tailZ + 0.032 * S],
    [L.rTube * 0.94, L.tailZ + 0.032 * S],
    [L.rTube * 1.04, L.tailZ + 0.048 * S],
    [L.rTube * 1.04, L.tailZ + 0.095 * S],
    [L.rTube * 0.98, L.tailZ + 0.108 * S],
    [L.rTube * 0.98, L.headStartZ - 0.015 * S],
    [L.rTube * 1.08, L.headStartZ],
    [0, L.headStartZ]
  ];
  const tubeGeo = bakeConvexEdgeHighlight(makeLatheProfile(tubeProfile, 24));
  const tubeMesh = markNamedPart(makeMesh('flashlight_battery_tube', tubeGeo, matKnurl));
  tubeMesh.rotation.x = Math.PI * 0.5;
  lightGroup.add(tubeMesh);
  tubeGeo.dispose();

  // Stepped heatsink head + flared bezel housing
  const headProfile = [
    [0, L.headStartZ - 0.012 * S],
    [L.rTube * 1.06, L.headStartZ - 0.012 * S],
    [L.rHead * 0.92, L.headStartZ + 0.025 * S],
    [L.rHead * 0.92, L.headStartZ + 0.045 * S],
    [L.rHead * 1.04, L.headStartZ + 0.062 * S],
    [L.rHead * 1.04, L.bezelFrontZ - 0.032 * S],
    [L.rHead * 0.96, L.bezelFrontZ - 0.016 * S],
    [L.rHead * 0.96, L.bezelFrontZ],
    [L.rLens, L.bezelFrontZ],
    [L.rLens * 0.88, L.bezelFrontZ - 0.052 * S],
    [0, L.bezelFrontZ - 0.056 * S]
  ];
  const headGeo = bakeConvexEdgeHighlight(makeLatheProfile(headProfile, 24));
  const headMesh = markNamedPart(makeMesh('flashlight_heatsink_head', headGeo, matBody));
  headMesh.rotation.x = Math.PI * 0.5;
  lightGroup.add(headMesh);
  headGeo.dispose();

  // 4 CNC cooling fins around head collar
  const finGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [L.rHead * 0.88, -0.005 * S], [L.rHead * 1.08, -0.004 * S],
    [L.rHead * 1.08, 0.004 * S], [L.rHead * 0.88, 0.005 * S], [L.rHead * 0.88, -0.005 * S]
  ], 20));
  for (let fi = 0; fi < 4; fi++) {
    const fin = makeMesh(`flashlight_cooling_fin_${fi + 1}`, finGeo, matSteel);
    fin.rotation.x = Math.PI * 0.5;
    fin.position.set(0, 0, L.headStartZ + (0.048 + fi * 0.018) * S);
    lightGroup.add(fin);
  }
  finGeo.dispose();

  // 6 Crenulated tactical strike bezel teeth on front rim (+Z)
  const toothGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.024 * S, 0.014 * S, 0.022 * S, 0.004 * S, 2, 2.5));
  for (let ti = 0; ti < 6; ti++) {
    const ang = (ti / 6) * Math.PI * 2 + Math.PI / 6;
    const tooth = makeMesh(`bezel_strike_tooth_${ti + 1}`, toothGeo, matSteel);
    tooth.position.set(Math.cos(ang) * (L.rHead * 0.86), Math.sin(ang) * (L.rHead * 0.86), L.bezelFrontZ + 0.006 * S);
    tooth.rotation.z = ang + Math.PI * 0.5;
    lightGroup.add(tooth);
  }
  toothGeo.dispose();

  // Parabolic reflector cup, central high-lumen LED emitter core & coated optical glass lens
  const reflectorGeo = makeLatheProfile([
    [0, 0], [L.rLens * 0.34, 0.004 * S], [L.rLens * 0.68, 0.022 * S],
    [L.rLens * 0.94, 0.042 * S], [L.rLens * 0.96, 0.044 * S], [0, 0.002 * S]
  ], 22);
  const reflector = markNamedPart(makeMesh('flashlight_reflector', reflectorGeo, matSteel, false));
  reflector.rotation.x = Math.PI * 0.5;
  reflector.position.set(0, 0, L.bezelFrontZ - 0.052 * S);
  lightGroup.add(reflector);
  reflectorGeo.dispose();

  const ledGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.020 * S, 1)));
  const ledCore = markNamedPart(makeMesh('flashlight_led_emitter', ledGeo, matLed, false));
  ledCore.scale.set(1.0, 1.0, 0.45);
  ledCore.position.set(0, 0, L.bezelFrontZ - 0.036 * S);
  lightGroup.add(ledCore);
  ledGeo.dispose();

  const lensGeo = makeLatheProfile([
    [0, 0], [L.rLens * 0.96, 0], [L.rLens * 0.96, 0.008 * S], [L.rLens * 0.45, 0.013 * S], [0, 0.015 * S]
  ], 24);
  const lensMesh = markNamedPart(makeMesh('flashlight_optical_lens', lensGeo, matGlass, false));
  lensMesh.rotation.x = Math.PI * 0.5;
  lensMesh.position.set(0, 0, L.bezelFrontZ - 0.012 * S);
  lightGroup.add(lensMesh);
  lensGeo.dispose();

  // Battery status micro-LED indicator on top of head collar (visible in top-down & front_34)
  const statusBezelGeo = makeRoundedBox(0.022 * S, 0.012 * S, 0.028 * S, 0.004 * S, 2, 2.5);
  const statusBezel = makeMesh('status_led_bezel', statusBezelGeo, matSteel);
  statusBezel.position.set(0, L.rHead * 0.98, L.headStartZ + 0.020 * S);
  const statusLed = makeMesh('status_led_indicator', new THREE.SphereGeometry(0.0065 * S, 8, 6), matStatus, false);
  statusLed.position.set(0, L.rHead * 1.04, L.headStartZ + 0.020 * S);
  lightGroup.add(statusBezel, statusLed);
  statusBezelGeo.dispose();

  // 6. Back-3/4 Shrouded Tactical Tailcap, Rubber Click Switch & Remote Plug Port (-Z)
  const tailProfile = [
    [0, L.tailZ - 0.022 * S],
    [L.rTube * 0.78, L.tailZ - 0.022 * S],
    [L.rTube * 1.06, L.tailZ - 0.008 * S],
    [L.rTube * 1.08, L.tailZ + 0.036 * S],
    [0, L.tailZ + 0.036 * S]
  ];
  const tailGeo = bakeConvexEdgeHighlight(makeLatheProfile(tailProfile, 20));
  const tailCap = markNamedPart(makeMesh('flashlight_tailcap', tailGeo, matBody));
  tailCap.rotation.x = Math.PI * 0.5;
  lightGroup.add(tailCap);
  tailGeo.dispose();

  const tailSwitchGeo = makeLatheProfile([
    [0, 0], [L.rTube * 0.46, 0], [L.rTube * 0.48, 0.016 * S], [L.rTube * 0.36, 0.024 * S], [0, 0.026 * S]
  ], 16);
  const tailSwitch = markNamedPart(makeMesh('tailcap_click_switch', tailSwitchGeo, matRubber));
  tailSwitch.rotation.x = -Math.PI * 0.5;
  tailSwitch.position.set(0, 0, L.tailZ - 0.016 * S);
  lightGroup.add(tailSwitch);
  tailSwitchGeo.dispose();

  // Dual tailcap shroud ears + lanyard loop + remote pressure-switch brass port
  const shroudEarGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.018 * S, 0.044 * S, 0.032 * S, 0.005 * S, 2, 2.5));
  for (const [eIdx, sx] of [[1, -1], [2, 1]]) {
    const ear = makeMesh(`tailcap_shroud_ear_${eIdx}`, shroudEarGeo, matBody);
    ear.position.set(sx * (L.rTube * 0.86), 0, L.tailZ - 0.022 * S);
    lightGroup.add(ear);
  }
  shroudEarGeo.dispose();

  const lanyardLoop = makeMesh('tailcap_lanyard_loop', new THREE.TorusGeometry(0.018 * S, 0.0045 * S, 8, 14), matSteel);
  lanyardLoop.position.set(0, -L.rTube * 0.92, L.tailZ - 0.014 * S);
  lightGroup.add(lanyardLoop);

  const remotePortGeo = makeLatheProfile([
    [0, 0], [0.013 * S, 0], [0.015 * S, 0.005 * S], [0.015 * S, 0.014 * S], [0.010 * S, 0.016 * S], [0, 0.016 * S]
  ], 12);
  const remotePort = makeMesh('tailcap_remote_port', remotePortGeo, matBrass);
  remotePort.rotation.z = -Math.PI * 0.5;
  remotePort.position.set(L.rTube * 0.96, 0.014 * S, L.tailZ + 0.012 * S);
  lightGroup.add(remotePort);
  remotePortGeo.dispose();

  // 7. Optional Articulated Flip-Up Lens Diffuser Cap (lid_pivot, opens upward around -X)
  let capTopSocketHost = animGroup;
  let capTopSocketPos = [L.lightX, L.lightY + L.rHead + 0.018 * S, 0];

  if (hasDiffuserCap) {
    const capCollarGeo = makeLatheProfile([
      [L.rHead * 0.94, -0.014 * S], [L.rHead * 1.07, -0.014 * S],
      [L.rHead * 1.07, 0.014 * S], [L.rHead * 0.94, 0.014 * S], [L.rHead * 0.94, -0.014 * S]
    ], 22);
    const capCollar = makeMesh('diffuser_cap_collar', capCollarGeo, matRubber);
    capCollar.rotation.x = Math.PI * 0.5;
    capCollar.position.set(0, 0, L.bezelFrontZ - 0.010 * S);
    lightGroup.add(capCollar);
    capCollarGeo.dispose();

    const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [L.lightX, L.lightY + L.rHead * 1.08, L.bezelFrontZ + 0.002 * S], {
      role: 'lid_hinge',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['x'],
      limitsDeg: { x: [-115, 0] },
      defaultOpenRatio: openAmount
    }));
    const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.65, 0, 0] });

    const hingeKnuckleGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, -0.022 * S], [0.011 * S, -0.022 * S], [0.011 * S, 0.022 * S], [0, 0.022 * S]
    ], 12));
    const hingeKnuckle = makeMesh('diffuser_hinge_knuckle', hingeKnuckleGeo, matSteel);
    hingeKnuckle.rotation.z = Math.PI * 0.5;
    lidOffset.add(hingeKnuckle);
    hingeKnuckleGeo.dispose();

    const capRimGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [L.rLens * 0.92, 0], [L.rHead * 1.04, 0], [L.rHead * 1.04, 0.018 * S],
      [L.rLens * 0.92, 0.018 * S], [L.rLens * 0.92, 0]
    ], 22));
    const capRim = markNamedPart(makeMesh('diffuser_cap_rim', capRimGeo, matRubber));
    capRim.rotation.x = Math.PI * 0.5;
    capRim.position.set(0, -L.rHead * 1.08, 0.006 * S);
    lidOffset.add(capRim);
    capRimGeo.dispose();

    const capLensGeo = makeLatheProfile([
      [0, 0], [L.rLens * 0.94, 0], [L.rLens * 0.94, 0.007 * S], [0, 0.010 * S]
    ], 20);
    const capLens = makeMesh('diffuser_cap_lens', capLensGeo, matDiffuser, false);
    capLens.rotation.x = Math.PI * 0.5;
    capLens.position.set(0, -L.rHead * 1.08, 0.012 * S);
    lidOffset.add(capLens);
    capLensGeo.dispose();

    const liftTabGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.016 * S, 0.016 * S, 0.004 * S, 2, 2.4));
    const liftTab = makeMesh('diffuser_cap_lift_tab', liftTabGeo, matBrass);
    liftTab.position.set(0, -L.rHead * 2.14, 0.014 * S);
    lidOffset.add(liftTab);
    liftTabGeo.dispose();

    capTopSocketHost = animGroup;
    capTopSocketPos = [L.lightX, L.lightY + L.rHead + 0.022 * S, 0];
  }

  // Sockets & Analytical Colliders
  addSocket('slot_1', animGroup, [0, 0.008 * S, 0], [0, 0, 0], {
    provides: 'prop_small',
    accepts: ['prop_small', 'tool']
  });
  addSocket('top_stack', capTopSocketHost, capTopSocketPos, [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('muzzle_fx', animGroup, [L.lightX, L.lightY, L.bezelFrontZ + 0.024 * S], [0, 0, 0], {
    accepts: ['vfx_muzzle', 'vfx_status']
  });

  addAutoCollider(clampGroup, {
    name: 'col_rail_clamp',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(lightGroup, {
    name: 'col_flashlight_body',
    type: 'box',
    parentNode: animGroup,
    layer: 'equipment'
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