// Asset: riveted_metal_crate | Pack: destructible_debris | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: hinge_mechanism | Pivot: bottom-center

export const meta = {
  id: 'riveted_metal_crate',
  name: 'Riveted Metal Crate',
  pack: 'destructible_debris',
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
  affordances: ['placeable_floor', 'openable_container', 'stackable_cargo', 'destructible_cover', 'customizable_colorway'],
  sceneTags: ['industrial', 'crate', 'metal', 'riveted', 'cargo', 'hazard', 'debris', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside hollow crate cavity for pickups, power cells, or mission loot',
    top_stack: 'Top center of the hinged lid for stacking smaller crates, tools, or beacons'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'gunmetal_hazard',
      options: ['gunmetal_hazard', 'olive_military', 'cobalt_cargo']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    crateWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.96,
      min: 0.75,
      max: 1.25,
      step: 0.05
    },
    hasCargoInsert: {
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
      label: 'Gunmetal Hazard Crate',
      values: { colorway: 'gunmetal_hazard', accentColor: '', crateWidth: 0.96, hasCargoInsert: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Empty Ammo Box',
      values: { colorway: 'olive_military', accentColor: '', crateWidth: 0.75, hasCargoInsert: false, openAmount: 0.0, nightMode: false, scale: 0.8 }
    },
    grand_max: {
      label: 'Heavy Cobalt Freight Case',
      values: { colorway: 'cobalt_cargo', accentColor: '', crateWidth: 1.25, hasCargoInsert: true, openAmount: 0.6, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Powered Cell Containment',
      values: { colorway: 'gunmetal_hazard', accentColor: '#00E5FF', crateWidth: 1.0, hasCargoInsert: true, openAmount: 0.5, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Wide Empty Supply Footlocker',
      values: { colorway: 'olive_military', accentColor: '#FF9E2C', crateWidth: 1.15, hasCargoInsert: false, openAmount: 0.3, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'hazard_steel_drum',
    'industrial_pallet_stack',
    'reinforced_tool_chest',
    'heavy_crowbar_prop'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
    makeLatheProfile, makeTaperedTube, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['gunmetal_hazard', 'olive_military', 'cobalt_cargo'], 'gunmetal_hazard');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const crateWidth = clamp(options.crateWidth, 0.75, 1.25, 0.96);
  const hasCargoInsert = options.hasCargoInsert !== undefined ? Boolean(options.hasCargoInsert) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, crateWidth, hasCargoInsert, openAmount, nightMode, scale: scaleVal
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
    gunmetal_hazard: { body: '#525B66', frame: '#343A42', hardware: '#B8C4D0', rubber: '#262A30', canister: '#D49B35', led: '#FF9E2C', stencilBg: '#2B3038', stencilFg: '#F2B83B' },
    olive_military:  { body: '#4D5C46', frame: '#323A2E', hardware: '#C4A66A', rubber: '#242724', canister: '#8A9678', led: '#3FB950', stencilBg: '#272E24', stencilFg: '#E2C285' },
    cobalt_cargo:    { body: '#3B5E8C', frame: '#29384D', hardware: '#C2CDD8', rubber: '#232830', canister: '#D95D39', led: '#00E5FF', stencilBg: '#1F2C3D', stencilFg: '#8FD3F4' }
  };
  const pal = PALETTES[colorway] || PALETTES.gunmetal_hazard;
  const ledHex = resolveHex(accentColor, pal.led);

  const S = scaleVal;
  const baseW = crateWidth * S;
  const baseH = 0.64 * S;
  const baseD = 0.76 * S;
  const footH = 0.048 * S;
  const wallThick = 0.058 * S;
  const cavityDepth = baseH * 0.76;
  const cavityFloorY = footH + baseH - cavityDepth;
  const innerW = baseW - wallThick * 2;
  const innerD = baseD - wallThick * 2;
  const lidH = 0.115 * S;
  const lidHingeY = footH + baseH;
  const lidHingeZ = -baseD * 0.5;
  const rRivet = 0.013 * S;
  const rCanister = Math.min(0.082 * S, (innerW - 0.09 * S) / 6.6);
  const smoothVal = roleProfile.smoothness || 2.5;

  const L = strictLayout({
    S, baseW, baseH, baseD, footH, wallThick, cavityDepth, cavityFloorY,
    innerW, innerD, lidH, lidHingeY, lidHingeZ, rRivet, rCanister, smoothVal
  });

  const matBody = makeMat('mat_crate_body', 'primary_surface', {
    color: pal.body, roughness: 0.44, metalness: 0.36, hdrMetalness: 0.64,
    microTexture: true, microKind: 'panel_lines', weathering: 'subtle'
  });
  const matFrame = makeMat('mat_crate_frame', 'secondary_trim', {
    color: pal.frame, roughness: 0.36, metalness: 0.52, hdrMetalness: 0.84,
    microTexture: true, microKind: 'metal', weathering: 'subtle'
  });
  const matHardware = makeMat('mat_crate_hardware', 'metal_hardware', {
    color: pal.hardware, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
  });
  const matRubber = makeMat('mat_crate_rubber', 'cloth_accent', {
    color: pal.rubber, roughness: 0.88, metalness: 0.02,
    microTexture: true, microKind: 'rubber'
  });
  const matCanister = makeMat('mat_crate_canister', 'secondary_trim', {
    color: pal.canister, roughness: 0.46, metalness: 0.30, hdrMetalness: 0.58
  });
  const matLed = makeMat('mat_crate_led', 'emissive_core', {
    color: ledHex, roughness: 0.14, metalness: 0.12,
    emissive: ledHex, emissiveIntensity: nightMode ? 1.40 : 0.22,
    dayEmissive: ledHex, dayEmissiveIntensity: 0.22,
    nightEmissive: ledHex, nightEmissiveIntensity: 1.40,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.gunmetal_hazard;
    const lHex = rHex(applied.accentColor, p.led);
    if (matByName.mat_crate_body) matByName.mat_crate_body.color.set(p.body);
    if (matByName.mat_crate_frame) matByName.mat_crate_frame.color.set(p.frame);
    if (matByName.mat_crate_hardware) matByName.mat_crate_hardware.color.set(p.hardware);
    if (matByName.mat_crate_rubber) matByName.mat_crate_rubber.color.set(p.rubber);
    if (matByName.mat_crate_canister) matByName.mat_crate_canister.color.set(p.canister);
    if (matByName.mat_crate_led) {
      matByName.mat_crate_led.color.set(lHex);
      setDayEmissive(matByName.mat_crate_led, lHex, 0.22);
      setNightEmissive(matByName.mat_crate_led, lHex, 1.40);
    }
  });

  const baseGeo = makeRecessedPanel(L.baseW, L.baseH, L.baseD, L.wallThick, L.cavityDepth, 0.018 * S, { upAxis: '+y' });
  const baseMesh = markNamedPart(makeMesh('crate_base', baseGeo, matBody));
  baseMesh.position.set(0, L.footH + L.baseH * 0.5, 0);
  animGroup.add(baseMesh);
  baseGeo.dispose();

  const footGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.13 * S, L.footH + 0.008 * S, 0.13 * S, 0.012 * S, 1, L.smoothVal));
  const skidGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.085 * S, L.footH * 0.65, L.baseD - 0.22 * S, 0.008 * S, 1, L.smoothVal));
  const cornerPostGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, L.baseH + 0.008 * S, 0.068 * S, 0.012 * S, 1, L.smoothVal));
  const rivetGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);

  for (const sx of [-1, 1]) {
    const skid = makeMesh(`crate_skid_${sx > 0 ? 'l' : 'r'}`, skidGeo, matFrame);
    skid.position.set(sx * (L.baseW * 0.5 - 0.075 * S), L.footH - L.footH * 0.30, 0);
    animGroup.add(skid);

    for (const sz of [-1, 1]) {
      const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
      const foot = makeMesh(`crate_foot_${tag}`, footGeo, matRubber);
      foot.position.set(sx * (L.baseW * 0.5 - 0.075 * S), (L.footH + 0.008 * S) * 0.5, sz * (L.baseD * 0.5 - 0.075 * S));
      animGroup.add(foot);

      const post = makeMesh(`crate_corner_${tag}`, cornerPostGeo, matFrame);
      post.position.set(sx * (L.baseW * 0.5 - 0.018 * S), L.footH + L.baseH * 0.5, sz * (L.baseD * 0.5 - 0.018 * S));
      animGroup.add(post);

      for (const [ri, ryFrac] of [0.16, 0.50, 0.84].entries()) {
        const ry = L.footH + L.baseH * ryFrac;
        const rivZ = makeMesh(`crate_rivet_z_${tag}_${ri}`, rivetGeo, matHardware);
        rivZ.position.set(sx * (L.baseW * 0.5 - 0.020 * S), ry, sz * (L.baseD * 0.5 + 0.014 * S));
        animGroup.add(rivZ);

        const rivX = makeMesh(`crate_rivet_x_${tag}_${ri}`, rivetGeo, matHardware);
        rivX.position.set(sx * (L.baseW * 0.5 + 0.014 * S), ry, sz * (L.baseD * 0.5 - 0.020 * S));
        animGroup.add(rivX);
      }
    }
  }
  footGeo.dispose(); skidGeo.dispose(); cornerPostGeo.dispose();

  const fbBandGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.baseW - 0.115 * S, 0.056 * S, 0.024 * S, 0.007 * S, 1, L.smoothVal));
  const sideBandGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.024 * S, 0.056 * S, L.baseD - 0.115 * S, 0.007 * S, 1, L.smoothVal));
  const vertRibGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, L.baseH - 0.125 * S, 0.020 * S, 0.006 * S, 1, L.smoothVal));
  const sideRibGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.020 * S, L.baseH - 0.125 * S, 0.036 * S, 0.006 * S, 1, L.smoothVal));

  for (const sz of [-1, 1]) {
    const fTag = sz > 0 ? 'f' : 'b';
    for (const [bi, by] of [[0, L.footH + 0.042 * S], [1, L.lidHingeY - 0.042 * S]]) {
      const band = makeMesh(`crate_band_${fTag}_${bi}`, fbBandGeo, matFrame);
      band.position.set(0, by, sz * (L.baseD * 0.5 + 0.004 * S));
      animGroup.add(band);

      for (const [ri, rxFrac] of [-0.30, 0, 0.30].entries()) {
        const riv = makeMesh(`crate_band_rivet_${fTag}_${bi}_${ri}`, rivetGeo, matHardware);
        riv.position.set(L.baseW * rxFrac, by, sz * (L.baseD * 0.5 + 0.014 * S));
        animGroup.add(riv);
      }
    }
    for (const sx of [-1, 1]) {
      const rib = makeMesh(`crate_rib_${fTag}_${sx > 0 ? 'l' : 'r'}`, vertRibGeo, matFrame);
      rib.position.set(sx * L.baseW * 0.28, L.footH + L.baseH * 0.5, sz * (L.baseD * 0.5 + 0.003 * S));
      animGroup.add(rib);
    }
  }

  for (const sx of [-1, 1]) {
    const sTag = sx > 0 ? 'l' : 'r';
    for (const [bi, by] of [[0, L.footH + 0.042 * S], [1, L.lidHingeY - 0.042 * S]]) {
      const band = makeMesh(`crate_band_${sTag}_${bi}`, sideBandGeo, matFrame);
      band.position.set(sx * (L.baseW * 0.5 + 0.004 * S), by, 0);
      animGroup.add(band);

      for (const [ri, rzFrac] of [-0.26, 0.26].entries()) {
        const riv = makeMesh(`crate_band_rivet_${sTag}_${bi}_${ri}`, rivetGeo, matHardware);
        riv.position.set(sx * (L.baseW * 0.5 + 0.014 * S), by, L.baseD * rzFrac);
        animGroup.add(riv);
      }
    }
    for (const sz of [-1, 1]) {
      const rib = makeMesh(`crate_rib_${sTag}_${sz > 0 ? 'f' : 'b'}`, sideRibGeo, matFrame);
      rib.position.set(sx * (L.baseW * 0.5 + 0.003 * S), L.footH + L.baseH * 0.5, sz * L.baseD * 0.22);
      animGroup.add(rib);
    }

    const bailPts = [
      [sx * (L.baseW * 0.5 - 0.006 * S), L.footH + L.baseH * 0.60, -0.10 * S],
      [sx * (L.baseW * 0.5 + 0.056 * S), L.footH + L.baseH * 0.56, -0.095 * S],
      [sx * (L.baseW * 0.5 + 0.062 * S), L.footH + L.baseH * 0.51, 0],
      [sx * (L.baseW * 0.5 + 0.056 * S), L.footH + L.baseH * 0.56, 0.095 * S],
      [sx * (L.baseW * 0.5 - 0.006 * S), L.footH + L.baseH * 0.60, 0.10 * S]
    ];
    const bailGeo = makeTaperedTube(bailPts, 0.013 * S, 14, 8, { profile: 'round' });
    const bailMesh = markNamedPart(makeMesh(`crate_handle_${sTag}`, bailGeo, matHardware));
    animGroup.add(bailMesh);
    bailGeo.dispose();

    const mountGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.028 * S, 0.052 * S, 0.044 * S, 0.007 * S, 1, L.smoothVal));
    for (const sz of [-1, 1]) {
      const mnt = makeMesh(`crate_handle_mount_${sTag}_${sz > 0 ? 'f' : 'b'}`, mountGeo, matFrame);
      mnt.position.set(sx * (L.baseW * 0.5 + 0.006 * S), L.footH + L.baseH * 0.60, sz * 0.10 * S);
      animGroup.add(mnt);
    }
    mountGeo.dispose();
  }
  fbBandGeo.dispose(); sideBandGeo.dispose(); vertRibGeo.dispose(); sideRibGeo.dispose();

  const lockPts = [
    [-0.088 * S, 0.058 * S], [0.088 * S, 0.058 * S],
    [0.072 * S, -0.052 * S], [0, -0.078 * S], [-0.072 * S, -0.052 * S]
  ];
  const lockHousingGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(lockPts, 0.032 * S, 0.007 * S, {
    axis: 'z', cornerRadius: 0.010 * S, bevelSegments: 1
  }));
  const lockHousing = markNamedPart(makeMesh('crate_lock_housing', lockHousingGeo, matFrame));
  lockHousing.position.set(0, L.lidHingeY - 0.072 * S, L.baseD * 0.5 + 0.010 * S);
  animGroup.add(lockHousing);
  lockHousingGeo.dispose();

  const beaconGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.024 * S, 0)));
  const statusBeacon = markNamedPart(makeMesh('crate_status_beacon', beaconGeo, matLed, false));
  statusBeacon.scale.set(1.25, 0.85, 0.65);
  statusBeacon.position.set(0, L.lidHingeY - 0.068 * S, L.baseD * 0.5 + 0.030 * S);
  animGroup.add(statusBeacon);
  beaconGeo.dispose();

  const latchGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, 0.11 * S, 0.026 * S, 0.007 * S, 1, L.smoothVal));
  for (const sx of [-1, 1]) {
    const latch = markNamedPart(makeMesh(`crate_front_latch_${sx > 0 ? 'l' : 'r'}`, latchGeo, matHardware));
    latch.position.set(sx * L.baseW * 0.28, L.lidHingeY - 0.048 * S, L.baseD * 0.5 + 0.018 * S);
    animGroup.add(latch);
  }
  latchGeo.dispose();

  const hingeBarrelGeo = new THREE.CylinderGeometry(0.022 * S, 0.022 * S, 0.095 * S, 10);
  const hingeLeafGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.072 * S, 0.095 * S, 0.018 * S, 0.005 * S, 1, L.smoothVal));
  for (const sx of [-1, 1]) {
    const hTag = sx > 0 ? 'l' : 'r';
    const barrel = markNamedPart(makeMesh(`crate_hinge_barrel_${hTag}`, hingeBarrelGeo, matHardware));
    barrel.rotation.z = Math.PI * 0.5;
    barrel.position.set(sx * L.baseW * 0.28, L.lidHingeY, L.lidHingeZ - 0.012 * S);
    animGroup.add(barrel);

    const leaf = makeMesh(`crate_hinge_leaf_${hTag}`, hingeLeafGeo, matFrame);
    leaf.position.set(sx * L.baseW * 0.28, L.lidHingeY - 0.056 * S, L.lidHingeZ - 0.008 * S);
    animGroup.add(leaf);
  }
  hingeBarrelGeo.dispose(); hingeLeafGeo.dispose();

  const rearPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.baseW * 0.34, 0.15 * S, 0.018 * S, 0.006 * S, 1, L.smoothVal));
  const rearPlate = markNamedPart(makeMesh('crate_rear_plate', rearPlateGeo, matFrame));
  rearPlate.position.set(0, L.footH + L.baseH * 0.50, -L.baseD * 0.5 - 0.006 * S);
  animGroup.add(rearPlate);
  rearPlateGeo.dispose();

  const matStencilDecal = makeCanvasDecal('mat_crate_stencil_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = pal.stencilBg;
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = pal.stencilFg;
    const stripeH = 18;
    for (let x = -h; x < w + h; x += 32) {
      ctx2d.beginPath();
      ctx2d.moveTo(x, 0); ctx2d.lineTo(x + 16, 0);
      ctx2d.lineTo(x + 4, stripeH); ctx2d.lineTo(x - 12, stripeH);
      ctx2d.closePath(); ctx2d.fill();
      ctx2d.beginPath();
      ctx2d.moveTo(x, h - stripeH); ctx2d.lineTo(x + 16, h - stripeH);
      ctx2d.lineTo(x + 4, h); ctx2d.lineTo(x - 12, h);
      ctx2d.closePath(); ctx2d.fill();
    }
    ctx2d.strokeStyle = pal.stencilFg;
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(6, 6, w - 12, h - 12);
    ctx2d.fillStyle = pal.stencilFg;
    ctx2d.font = 'bold 34px monospace';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('CARGO-04', w * 0.5, h * 0.52, w - 28);
  }, { width: 256, height: 128, roughness: 0.42, metalness: 0.18 });

  mountSurfaceDecal('crate_front_stencil', baseMesh, matStencilDecal, [Math.min(0.36 * S, L.baseW * 0.38), 0.15 * S], {
    face: '+z',
    offsetUV: [0, -0.065 * S],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  if (hasCargoInsert) {
    const foamH = 0.068 * S;
    const foamGeo = makeRoundedBox(L.innerW - 0.018 * S, foamH, L.innerD - 0.018 * S, 0.010 * S, 1, 2.2);
    const foamTray = markNamedPart(makeMesh('crate_cargo_foam', foamGeo, matRubber));
    foamTray.position.set(0, L.cavityFloorY + foamH * 0.5, 0);
    animGroup.add(foamTray);
    foamGeo.dispose();

    const canH = L.cavityDepth * 0.72;
    const canProfile = [
      [0, 0],
      [L.rCanister * 0.88, 0],
      [L.rCanister, 0.018 * S],
      [L.rCanister, canH * 0.78],
      [L.rCanister * 0.84, canH * 0.88],
      [L.rCanister * 0.62, canH * 0.92],
      [L.rCanister * 0.62, canH],
      [0, canH]
    ];
    const canGeo = makeLatheProfile(canProfile, 14, null, 35);
    const ringGeo = new THREE.TorusGeometry(L.rCanister * 0.95, 0.009 * S, 8, 16);
    const spacing = Math.min(L.rCanister * 2.35, (L.innerW - L.rCanister * 2.4) * 0.5);

    for (const [ci, cx] of [-spacing, 0, spacing].entries()) {
      const canMesh = markNamedPart(makeMesh(`crate_cargo_canister_${ci + 1}`, canGeo, matCanister));
      canMesh.position.set(cx, L.cavityFloorY + foamH * 0.68, 0);
      animGroup.add(canMesh);

      const ledRing = makeMesh(`crate_cargo_ring_${ci + 1}`, ringGeo, matLed, false);
      ledRing.rotation.x = Math.PI * 0.5;
      ledRing.position.set(cx, L.cavityFloorY + foamH * 0.68 + canH * 0.78, 0);
      animGroup.add(ledRing);
    }
    canGeo.dispose(); ringGeo.dispose();
  }

  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.lidHingeY, L.lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-100, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.45, 0, 0] });

  const lidGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.baseW + 0.024 * S, L.lidH, L.baseD + 0.024 * S, 0.018 * S, {
    segments: 2, smoothness: L.smoothVal, taper: 0.94
  }));
  const lidMesh = markNamedPart(makeMesh('crate_lid', lidGeo, matBody));
  lidMesh.position.set(0, L.lidH * 0.5, L.baseD * 0.5);
  lidOffset.add(lidMesh);
  lidGeo.dispose();

  const gasketGeo = makeRoundedBox(L.innerW - 0.016 * S, 0.022 * S, L.innerD - 0.016 * S, 0.008 * S, 1, 2.4);
  const gasketMesh = makeMesh('crate_lid_gasket', gasketGeo, matRubber);
  gasketMesh.position.set(0, -0.006 * S, L.baseD * 0.5);
  lidOffset.add(gasketMesh);
  gasketGeo.dispose();

  const lidRibGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.062 * S, 0.030 * S, L.baseD - 0.06 * S, 0.008 * S, 1, L.smoothVal));
  for (const [bi, bx] of [[-1, -L.baseW * 0.28], [1, L.baseW * 0.28]]) {
    const rib = makeMesh(`crate_lid_rib_${bi < 0 ? 'r' : 'l'}`, lidRibGeo, matFrame);
    rib.position.set(bx, L.lidH + 0.006 * S, L.baseD * 0.5);
    lidOffset.add(rib);

    for (const [ri, rz] of [0.16 * L.baseD, 0.50 * L.baseD, 0.84 * L.baseD].entries()) {
      const riv = makeMesh(`crate_lid_rivet_${bi < 0 ? 'r' : 'l'}_${ri}`, rivetGeo, matHardware);
      riv.position.set(bx, L.lidH + 0.020 * S, rz);
      lidOffset.add(riv);
    }
  }
  lidRibGeo.dispose();

  const stackPadGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.022 * S, 0.11 * S, 0.008 * S, 1, L.smoothVal));
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const pad = makeMesh(`crate_lid_pad_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, stackPadGeo, matRubber);
      pad.position.set(sx * (L.baseW * 0.5 - 0.075 * S), L.lidH + 0.004 * S, L.baseD * 0.5 + sz * (L.baseD * 0.5 - 0.075 * S));
      lidOffset.add(pad);
    }
  }
  stackPadGeo.dispose();

  const lidHaspGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.056 * S, 0.026 * S, 0.007 * S, 1, L.smoothVal));
  const lidHasp = makeMesh('crate_lid_hasp', lidHaspGeo, matHardware);
  lidHasp.position.set(0, 0.018 * S, L.baseD + 0.014 * S);
  lidOffset.add(lidHasp);
  lidHaspGeo.dispose();

  const topTiePts = [
    [-0.08 * S, L.lidH - 0.004 * S, L.baseD * 0.5],
    [-0.075 * S, L.lidH + 0.036 * S, L.baseD * 0.5],
    [0.075 * S, L.lidH + 0.036 * S, L.baseD * 0.5],
    [0.08 * S, L.lidH - 0.004 * S, L.baseD * 0.5]
  ];
  const topTieGeo = makeTaperedTube(topTiePts, 0.010 * S, 10, 8, { profile: 'round' });
  const topTieMesh = markNamedPart(makeMesh('crate_lid_handle', topTieGeo, matHardware));
  lidOffset.add(topTieMesh);
  topTieGeo.dispose();
  rivetGeo.dispose();

  addSocket('interior_socket', animGroup, [0, L.cavityFloorY + 0.09 * S, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', lidOffset, [0, L.lidH + 0.022 * S, L.baseD * 0.5], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addAutoCollider(animGroup, {
    name: 'col_crate_body',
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