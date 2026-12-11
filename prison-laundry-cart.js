// Asset: prison_laundry_cart | Pack: prison_escape | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: hinge_mechanism | Pivot: bottom-center

export const meta = {
  id: 'prison_laundry_cart',
  name: 'Prison Laundry Cart',
  pack: 'prison_escape',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.78,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_container', 'stealth_hiding_spot', 'customizable_colorway'],
  sceneTags: ['prison', 'laundry', 'cart', 'industrial', 'stealth', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside hollow laundry hamper cavity for contraband, disguises, or pickups',
    top_stack: 'Top center of the hinged lid for stacking folded uniforms or small props',
    slot_1: 'Push-handle end utility mount for hanging keys, radios, or small tools'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'penitentiary_steel',
      options: ['penitentiary_steel', 'vintage_canvas', 'max_security']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    cartLength: {
      type: 'number',
      group: 'proportion',
      default: 1.12,
      min: 0.88,
      max: 1.36,
      step: 0.06
    },
    hasLaundryLoad: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    openAmount: {
      type: 'number',
      group: 'state',
      default: 0.25,
      min: 0.0,
      max: 1.0,
      step: 0.05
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
      max: 1.30,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Cellblock D Laundry Cart',
      values: { colorway: 'penitentiary_steel', accentColor: '', cartLength: 1.12, hasLaundryLoad: true, openAmount: 0.25, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Empty Vintage Utility Bin',
      values: { colorway: 'vintage_canvas', accentColor: '', cartLength: 0.88, hasLaundryLoad: false, openAmount: 0.0, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Max-Sec Overflowing Cart',
      values: { colorway: 'max_security', accentColor: '', cartLength: 1.36, hasLaundryLoad: true, openAmount: 0.65, nightMode: false, scale: 1.20 }
    },
    night_or_state: {
      label: 'Night Shift Security Cart',
      values: { colorway: 'max_security', accentColor: '#00E5FF', cartLength: 1.18, hasLaundryLoad: true, openAmount: 0.45, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Wide Open Empty Canvas Cart',
      values: { colorway: 'vintage_canvas', accentColor: '#FF9E2C', cartLength: 1.24, hasLaundryLoad: false, openAmount: 0.80, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'prison_cell_bunk_bed',
    'prison_security_keycard',
    'industrial_washing_machine',
    'prison_guard_locker'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, rand,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeVaultedChestBox,
    makeBeveledExtrude, makeLatheProfile, makeTaperedTube, makeSmoothBlob,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['penitentiary_steel', 'vintage_canvas', 'max_security'], 'penitentiary_steel');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const cartLength = clamp(options.cartLength, 0.88, 1.36, 1.12);
  const hasLaundryLoad = options.hasLaundryLoad !== undefined ? Boolean(options.hasLaundryLoad) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.25);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.30, 1.0);

  setAppliedOptions({
    colorway, accentColor, cartLength, hasLaundryLoad, openAmount, nightMode, scale: scaleVal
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
    penitentiary_steel: {
      bin: '#6F7A84', steel: '#A8B4C0', iron: '#3A414A', rubber: '#2C3138',
      laundry: '#E66A24', laundryAlt: '#D85A18', sheet: '#DCE3EA',
      brass: '#D4A24C', beacon: '#FF9E2C', stencilBg: '#46505A', stencilInk: '#F0F4F8'
    },
    vintage_canvas: {
      bin: '#C8B898', steel: '#9EA8B0', iron: '#434952', rubber: '#33363C',
      laundry: '#4B6E8C', laundryAlt: '#E07A38', sheet: '#EFE7D6',
      brass: '#C99642', beacon: '#FF9E2C', stencilBg: '#8A7B62', stencilInk: '#FFF6E5'
    },
    max_security: {
      bin: '#4E5660', steel: '#7D8794', iron: '#2A3038', rubber: '#22262C',
      laundry: '#F25C19', laundryAlt: '#E5B526', sheet: '#CFD7E0',
      brass: '#E5B526', beacon: '#00E5FF', stencilBg: '#2F3640', stencilInk: '#F2C94C'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.penitentiary_steel;
  const beaconHex = resolveHex(accentColor, pal.beacon);
  const smoothVal = roleProfile.smoothness || 2.45;

  const S = scaleVal;
  const rWheel = 0.068 * S;
  const wheelW = 0.042 * S;
  const rHub = 0.028 * S;
  const casterClearH = 0.032 * S;
  const chassisBotY = rWheel * 2 + casterClearH;
  const chassisH = 0.052 * S;
  const chassisTopY = chassisBotY + chassisH;
  const binW = cartLength * S;
  const binH = 0.56 * S;
  const binD = 0.66 * S;
  const wallThick = 0.048 * S;
  const binCenterY = chassisTopY + binH * 0.5 - 0.010 * S;
  const cavityFloorY = chassisTopY - 0.010 * S + binH * 0.20;
  const lidHingeY = chassisTopY + binH - 0.010 * S;
  const lidHingeZ = -binD * 0.5;
  const lidH = 0.068 * S;
  const lidArchH = 0.062 * S;
  const rHandle = 0.016 * S;
  const rRivet = 0.010 * S;
  const rSheet = 0.062 * S;

  const L = strictLayout({
    S, rWheel, wheelW, rHub, casterClearH, chassisBotY, chassisH, chassisTopY,
    binW, binH, binD, wallThick, binCenterY, cavityFloorY,
    lidHingeY, lidHingeZ, lidH, lidArchH, rHandle, rRivet, rSheet
  });

  const matBin = makeMat('mat_cart_bin', 'cloth_accent', {
    color: pal.bin, roughness: 0.85, metalness: 0.03,
    microTexture: true, microKind: 'cloth_fold', weathering: 'subtle'
  });
  const matSteel = makeMat('mat_cart_steel', 'metal_hardware', {
    color: pal.steel, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.90,
    microTexture: true, microKind: 'metal', weathering: 'subtle'
  });
  const matIron = makeMat('mat_cart_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86,
    microTexture: true, microKind: 'metal'
  });
  const matRubber = makeMat('mat_cart_rubber', 'secondary_trim', {
    color: pal.rubber, roughness: 0.78, metalness: 0.04,
    microTexture: true, microKind: 'rubber', aoAxis: 'radial_y'
  });
  const matGrip = makeMat('mat_cart_grip', 'secondary_trim', {
    color: pal.rubber, roughness: 0.72, metalness: 0.05,
    microTexture: true, microKind: 'knurled_grip'
  });
  const matBrass = makeMat('mat_cart_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
  });
  const matLaundry = makeMat('mat_cart_laundry', 'cloth_accent', {
    color: pal.laundry, roughness: 0.84, metalness: 0.02,
    microTexture: true, microKind: 'cloth_fold'
  });
  const matLaundryAlt = makeMat('mat_cart_laundry_alt', 'cloth_accent', {
    color: pal.laundryAlt, roughness: 0.82, metalness: 0.02,
    microTexture: true, microKind: 'cloth_fold'
  });
  const matSheet = makeMat('mat_cart_sheet', 'cloth_accent', {
    color: pal.sheet, roughness: 0.80, metalness: 0.02,
    microTexture: true, microKind: 'cloth_fold'
  });
  const matBeacon = makeMat('mat_cart_beacon', 'emissive_core', {
    color: beaconHex, roughness: 0.14, metalness: 0.15,
    emissive: beaconHex, emissiveIntensity: nightMode ? 1.45 : 0.16,
    dayEmissive: beaconHex, dayEmissiveIntensity: 0.16,
    nightEmissive: beaconHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.penitentiary_steel;
    const bHex = rHex(applied.accentColor, p.beacon);
    if (matByName.mat_cart_bin) matByName.mat_cart_bin.color.set(p.bin);
    if (matByName.mat_cart_steel) matByName.mat_cart_steel.color.set(p.steel);
    if (matByName.mat_cart_iron) matByName.mat_cart_iron.color.set(p.iron);
    if (matByName.mat_cart_rubber) matByName.mat_cart_rubber.color.set(p.rubber);
    if (matByName.mat_cart_grip) matByName.mat_cart_grip.color.set(p.rubber);
    if (matByName.mat_cart_brass) matByName.mat_cart_brass.color.set(p.brass);
    if (matByName.mat_cart_laundry) matByName.mat_cart_laundry.color.set(p.laundry);
    if (matByName.mat_cart_laundry_alt) matByName.mat_cart_laundry_alt.color.set(p.laundryAlt);
    if (matByName.mat_cart_sheet) matByName.mat_cart_sheet.color.set(p.sheet);
    if (matByName.mat_cart_beacon) {
      matByName.mat_cart_beacon.color.set(bHex);
      setDayEmissive(matByName.mat_cart_beacon, bHex, 0.16);
      setNightEmissive(matByName.mat_cart_beacon, bHex, 1.45);
    }
  });

  // 1. Heavy Rolling Chassis Base & 4 Swivel Casters
  const chassisGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.binW + 0.044 * S, L.chassisH, L.binD + 0.044 * S, 0.014 * S, 2, smoothVal));
  const chassisMesh = markNamedPart(makeMesh('cart_chassis_base', chassisGeo, matIron));
  chassisMesh.position.set(0, L.chassisBotY + L.chassisH * 0.5, 0);
  animGroup.add(chassisMesh);
  chassisGeo.dispose();

  const bumperGeo = makeRoundedBox(L.binW + 0.068 * S, 0.028 * S, L.binD + 0.068 * S, 0.012 * S, 2, 2.3);
  const bumperMesh = makeMesh('cart_rubber_bumper', bumperGeo, matRubber);
  bumperMesh.position.set(0, L.chassisBotY + L.chassisH * 0.5, 0);
  animGroup.add(bumperMesh);
  bumperGeo.dispose();

  const wheelProfile = [
    [0, -L.wheelW * 0.5],
    [L.rWheel * 0.86, -L.wheelW * 0.5],
    [L.rWheel, -L.wheelW * 0.34],
    [L.rWheel, L.wheelW * 0.34],
    [L.rWheel * 0.86, L.wheelW * 0.5],
    [0, L.wheelW * 0.5]
  ];
  const wheelGeo = makeLatheProfile(wheelProfile, 18);
  const hubGeo = makeLatheProfile([
    [0, -L.wheelW * 0.56],
    [L.rHub, -L.wheelW * 0.56],
    [L.rHub, L.wheelW * 0.56],
    [0, L.wheelW * 0.56]
  ], 12);
  const plateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.018 * S, 0.11 * S, 0.005 * S, 1, 2.8));
  const forkLegGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, L.rWheel + L.casterClearH + 0.014 * S, 0.012 * S, 0.004 * S, 1, 2.8));

  const casterOffX = L.binW * 0.5 - 0.11 * S;
  const casterOffZ = L.binD * 0.5 - 0.10 * S;
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
      const cx = sx * casterOffX;
      const cz = sz * casterOffZ;

      const plate = makeMesh(`caster_plate_${tag}`, plateGeo, matSteel);
      plate.position.set(cx, L.chassisBotY - 0.004 * S, cz);
      animGroup.add(plate);

      for (const fz of [-1, 1]) {
        const fork = makeMesh(`caster_fork_${tag}_${fz > 0 ? 'o' : 'i'}`, forkLegGeo, matSteel);
        fork.position.set(cx, L.rWheel + (L.casterClearH + 0.014 * S) * 0.5 - 0.004 * S, cz + fz * (L.wheelW * 0.5 + 0.009 * S));
        animGroup.add(fork);
      }

      const wheel = makeMesh(`caster_wheel_${tag}`, wheelGeo, matRubber);
      wheel.rotation.x = Math.PI * 0.5;
      wheel.position.set(cx, L.rWheel, cz);
      animGroup.add(wheel);

      const hub = makeMesh(`caster_hub_${tag}`, hubGeo, matSteel);
      hub.rotation.x = Math.PI * 0.5;
      hub.position.set(cx, L.rWheel, cz);
      animGroup.add(hub);
    }
  }
  wheelGeo.dispose();
  hubGeo.dispose();
  plateGeo.dispose();
  forkLegGeo.dispose();

  // Asymmetric foot-operated caster brake pedal on rear-left (+X, -Z) caster
  const brakeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.072 * S, 0.016 * S, 0.044 * S, 0.005 * S, 1, 2.6));
  const brakePedal = markNamedPart(makeMesh('caster_brake_pedal', brakeGeo, matBrass));
  brakePedal.position.set(casterOffX + 0.052 * S, L.rWheel * 1.45, -casterOffZ);
  brakePedal.rotation.z = -0.28;
  animGroup.add(brakePedal);
  brakeGeo.dispose();

  // 2. Main Hollow Laundry Hamper Bin & External Steel Structural Cage
  const binGeo = makeRecessedPanel(L.binW, L.binH, L.binD, L.wallThick, L.binH * 0.80, 0.016 * S, { upAxis: '+y' });
  const binMesh = markNamedPart(makeMesh('cart_laundry_bin', binGeo, matBin));
  binMesh.position.set(0, L.binCenterY, 0);
  animGroup.add(binMesh);
  binGeo.dispose();

  // Top rolled steel rim collar (4 non-coplanar perimeter rails)
  const rimThick = 0.034 * S;
  const rimH = 0.036 * S;
  const rimFBGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.binW + 0.046 * S, rimH, rimThick, 0.010 * S, 2, 2.5));
  const rimLRGeo = bakeConvexEdgeHighlight(makeRoundedBox(rimThick, rimH, L.binD - 0.012 * S, 0.010 * S, 2, 2.5));
  for (const sz of [-1, 1]) {
    const rail = makeMesh(`cart_top_rim_${sz > 0 ? 'f' : 'b'}`, rimFBGeo, matSteel);
    rail.position.set(0, L.lidHingeY - rimH * 0.32, sz * (L.binD * 0.5 + 0.012 * S));
    animGroup.add(rail);
  }
  for (const sx of [-1, 1]) {
    const rail = makeMesh(`cart_top_rim_${sx > 0 ? 'l' : 'r'}`, rimLRGeo, matSteel);
    rail.position.set(sx * (L.binW * 0.5 + 0.012 * S), L.lidHingeY - rimH * 0.32, 0);
    animGroup.add(rail);
  }
  rimFBGeo.dispose();
  rimLRGeo.dispose();

  // Corner bumper posts, mid-belt guard rails, vertical cage ribs & domed rivets
  const cornerPostGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, L.binH + 0.014 * S, 0.044 * S, 0.010 * S, 1, 2.8));
  const ribVGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.024 * S, L.binH - 0.02 * S, 0.020 * S, 0.006 * S, 1, 2.8));
  const rivetGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);

  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
      const post = makeMesh(`cart_corner_post_${tag}`, cornerPostGeo, matSteel);
      post.position.set(sx * (L.binW * 0.5 - 0.008 * S), L.binCenterY, sz * (L.binD * 0.5 - 0.008 * S));
      animGroup.add(post);

      for (const ry of [0.22, 0.78]) {
        const rivet = makeMesh(`cart_rivet_${tag}_${ry > 0.5 ? 't' : 'b'}`, rivetGeo, matIron);
        rivet.position.set(sx * (L.binW * 0.5 - 0.006 * S), L.chassisTopY + L.binH * ry, sz * (L.binD * 0.5 + 0.015 * S));
        animGroup.add(rivet);
      }
    }

    // Side end mid-belt steel rail
    const endBeltGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.022 * S, 0.032 * S, L.binD - 0.04 * S, 0.006 * S, 1, 2.8));
    const endBelt = makeMesh(`cart_end_belt_${sx > 0 ? 'l' : 'r'}`, endBeltGeo, matIron);
    endBelt.position.set(sx * (L.binW * 0.5 + 0.010 * S), L.binCenterY, 0);
    animGroup.add(endBelt);
    endBeltGeo.dispose();
  }

  // Front & back vertical steel ribs (kept at ±0.37 * binW so center stencil bay is 100% clear)
  for (const sz of [-1, 1]) {
    for (const [rIdx, rx] of [-L.binW * 0.37, L.binW * 0.37].entries()) {
      const rib = makeMesh(`cart_rib_${sz > 0 ? 'f' : 'b'}_${rIdx + 1}`, ribVGeo, matSteel);
      rib.position.set(rx, L.binCenterY, sz * (L.binD * 0.5 + 0.009 * S));
      animGroup.add(rib);
    }
  }
  // Rear lower bumper bar for back_34 richness (below lid hinge)
  const rearBarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.binW - 0.06 * S, 0.028 * S, 0.022 * S, 0.007 * S, 1, 2.8));
  const rearBar = makeMesh('cart_rear_guard_bar', rearBarGeo, matIron);
  rearBar.position.set(0, L.chassisTopY + L.binH * 0.48, -L.binD * 0.5 - 0.012 * S);
  animGroup.add(rearBar);
  rearBarGeo.dispose();
  cornerPostGeo.dispose();
  ribVGeo.dispose();
  rivetGeo.dispose();

  // 3. Front Stencil Decal & Security RFID Lock Housing
  const matStencilDecal = makeCanvasDecal('mat_cart_stencil_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = pal.stencilBg;
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = pal.stencilInk;
    ctx2d.lineWidth = 10;
    ctx2d.strokeRect(14, 14, w - 28, h - 28);
    ctx2d.fillStyle = pal.laundry;
    ctx2d.fillRect(22, 22, w - 44, 34);
    ctx2d.fillStyle = '#1E232A';
    ctx2d.font = 'bold 24px monospace';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('DEPT. OF CORRECTIONS', w * 0.5, 39, w - 64);
    ctx2d.fillStyle = pal.stencilInk;
    ctx2d.font = 'bold 64px monospace';
    ctx2d.fillText('LAUNDRY', w * 0.5, h * 0.54, w - 56);
    ctx2d.font = 'bold 34px monospace';
    ctx2d.fillText('BLOCK D  •  UNIT #04', w * 0.5, h * 0.80, w - 56);
  }, { width: 512, height: 256, roughness: 0.76, metalness: 0.04 });

  mountSurfaceDecal('cart_front_stencil', binMesh, matStencilDecal, [L.binW * 0.56, L.binH * 0.44], {
    face: '+z',
    offsetUV: [0, -0.045 * S],
    surfaceOffset: 0.005 * S,
    conformToSurface: 'auto',
    parent: animGroup
  });

  const lockHousingGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.068 * S, 0.042 * S], [0.068 * S, 0.042 * S], [0.056 * S, -0.052 * S], [-0.056 * S, -0.052 * S]],
    0.026 * S, 0.005 * S, { axis: 'z', cornerRadius: 0.007 * S, bevelSegments: 1 }
  ));
  const lockHousing = markNamedPart(makeMesh('cart_lock_housing', lockHousingGeo, matIron));
  lockHousing.position.set(0, L.lidHingeY - 0.042 * S, L.binD * 0.5 + 0.014 * S);
  animGroup.add(lockHousing);
  lockHousingGeo.dispose();

  const beaconGeo = makeRoundedBox(0.052 * S, 0.018 * S, 0.016 * S, 0.005 * S, 1, 2.4);
  const beaconMesh = markNamedPart(makeMesh('cart_security_beacon', beaconGeo, matBeacon, false));
  beaconMesh.position.set(0, L.lidHingeY - 0.026 * S, L.binD * 0.5 + 0.036 * S);
  animGroup.add(beaconMesh);
  beaconGeo.dispose();

  const shackleGeo = new THREE.TorusGeometry(0.022 * S, 0.006 * S, 8, 12, Math.PI);
  const padlockBodyGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, 0.048 * S, 0.020 * S, 0.006 * S, 1, 2.8));
  const padlockShackle = makeMesh('cart_padlock_shackle', shackleGeo, matSteel);
  padlockShackle.position.set(0, L.lidHingeY - 0.064 * S, L.binD * 0.5 + 0.030 * S);
  animGroup.add(padlockShackle);
  const padlockBody = makeMesh('cart_padlock_body', padlockBodyGeo, matBrass);
  padlockBody.position.set(0, L.lidHingeY - 0.088 * S, L.binD * 0.5 + 0.030 * S);
  animGroup.add(padlockBody);
  shackleGeo.dispose();
  padlockBodyGeo.dispose();

  // 4. Ergonomic Push Handle (+X End) & Pull Bar + Clipboard (-X End)
  const handlePts = [
    [L.binW * 0.5 - 0.005 * S, L.lidHingeY - 0.06 * S, -L.binD * 0.34],
    [L.binW * 0.5 + 0.13 * S, L.lidHingeY + 0.05 * S, -L.binD * 0.34],
    [L.binW * 0.5 + 0.15 * S, L.lidHingeY + 0.06 * S, -L.binD * 0.24],
    [L.binW * 0.5 + 0.15 * S, L.lidHingeY + 0.06 * S, L.binD * 0.24],
    [L.binW * 0.5 + 0.13 * S, L.lidHingeY + 0.05 * S, L.binD * 0.34],
    [L.binW * 0.5 - 0.005 * S, L.lidHingeY - 0.06 * S, L.binD * 0.34]
  ];
  const pushHandleGeo = makeTaperedTube(handlePts, L.rHandle, 22, 10);
  const pushHandle = markNamedPart(makeMesh('cart_push_handle', pushHandleGeo, matSteel));
  animGroup.add(pushHandle);
  pushHandleGeo.dispose();

  const gripPts = [
    [L.binW * 0.5 + 0.15 * S, L.lidHingeY + 0.06 * S, -L.binD * 0.22],
    [L.binW * 0.5 + 0.15 * S, L.lidHingeY + 0.06 * S, L.binD * 0.22]
  ];
  const gripGeo = makeTaperedTube(gripPts, L.rHandle * 1.32, 8, 10);
  const gripMesh = makeMesh('cart_push_grip', gripGeo, matGrip);
  animGroup.add(gripMesh);
  gripGeo.dispose();

  const bracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.052 * S, 0.044 * S, 0.006 * S, 1, 2.6));
  for (const sz of [-1, 1]) {
    const br = makeMesh(`cart_handle_bracket_${sz > 0 ? 'f' : 'b'}`, bracketGeo, matIron);
    br.position.set(L.binW * 0.5 + 0.008 * S, L.lidHingeY - 0.058 * S, sz * L.binD * 0.34);
    animGroup.add(br);
  }
  bracketGeo.dispose();

  // Opposite (-X) narrow end: compact pull handle + hanging laundry log clipboard
  const pullPts = [
    [-L.binW * 0.5 + 0.005 * S, L.binCenterY + 0.12 * S, -L.binD * 0.20],
    [-L.binW * 0.5 - 0.062 * S, L.binCenterY + 0.12 * S, -L.binD * 0.18],
    [-L.binW * 0.5 - 0.062 * S, L.binCenterY + 0.12 * S, L.binD * 0.18],
    [-L.binW * 0.5 + 0.005 * S, L.binCenterY + 0.12 * S, L.binD * 0.20]
  ];
  const pullBarGeo = makeTaperedTube(pullPts, L.rHandle * 0.85, 14, 8);
  const pullBar = makeMesh('cart_pull_bar', pullBarGeo, matSteel);
  animGroup.add(pullBar);
  pullBarGeo.dispose();

  const clipBoardGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.018 * S, 0.23 * S, 0.17 * S, 0.004 * S, 1, 2.8));
  const clipBoard = markNamedPart(makeMesh('cart_manifest_clipboard', clipBoardGeo, matIron));
  clipBoard.position.set(-L.binW * 0.5 - 0.022 * S, L.binCenterY - 0.06 * S, 0.11 * S);
  clipBoard.rotation.z = 0.04;
  animGroup.add(clipBoard);
  clipBoardGeo.dispose();

  const clipClampGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.024 * S, 0.026 * S, 0.072 * S, 0.004 * S, 1, 2.8));
  const clipClamp = makeMesh('cart_clipboard_clamp', clipClampGeo, matBrass);
  clipClamp.position.set(-L.binW * 0.5 - 0.028 * S, L.binCenterY + 0.042 * S, 0.11 * S);
  animGroup.add(clipClamp);
  clipClampGeo.dispose();

  const matClipboardDecal = makeCanvasDecal('mat_cart_clipboard_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#F3EFE4';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = '#2B323B';
    ctx2d.font = 'bold 26px monospace';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('LAUNDRY LOG', w * 0.5, 42, w - 32);
    ctx2d.strokeStyle = '#5B6572';
    ctx2d.lineWidth = 3;
    for (let i = 0; i < 6; i++) {
      const ly = 78 + i * 34;
      ctx2d.strokeRect(24, ly - 12, 18, 18);
      ctx2d.beginPath();
      ctx2d.moveTo(56, ly);
      ctx2d.lineTo(w - 24, ly);
      ctx2d.stroke();
    }
    ctx2d.strokeStyle = '#C93B4B';
    ctx2d.lineWidth = 5;
    ctx2d.strokeRect(w * 0.34, h - 68, w * 0.54, 44);
    ctx2d.fillStyle = '#C93B4B';
    ctx2d.font = 'bold 22px monospace';
    ctx2d.fillText('INSPECTED', w * 0.61, h - 38, w * 0.48);
  }, { width: 256, height: 320, roughness: 0.82, metalness: 0.0 });

  mountSurfaceDecal('cart_clipboard_sheet', clipBoard, matClipboardDecal, [0.145 * S, 0.195 * S], {
    face: '-x',
    offsetUV: [0, -0.008 * S],
    surfaceOffset: 0.0035 * S,
    parent: animGroup
  });

  // 5. Interior Prison Laundry Load (Structure Toggle)
  if (hasLaundryLoad) {
    const innerW = L.binW - L.wallThick * 2 - 0.04 * S;
    const innerD = L.binD - L.wallThick * 2 - 0.04 * S;

    const moundGeo = makeSmoothBlob(Math.min(innerW, innerD) * 0.44, {
      wSeg: 14, hSeg: 10, amp: 0.09, freq: 2.8,
      scaleX: (innerW * 0.46) / (Math.min(innerW, innerD) * 0.44),
      scaleY: 0.62,
      scaleZ: (innerD * 0.44) / (Math.min(innerW, innerD) * 0.44),
      seed: 19
    });
    const mound = markNamedPart(makeMesh('cart_laundry_mound', moundGeo, matLaundry));
    mound.position.set(0, L.cavityFloorY + L.binH * 0.36, 0);
    animGroup.add(mound);
    moundGeo.dispose();

    const foldGeo = makeRoundedBox(innerW * 0.30, 0.088 * S, innerD * 0.42, 0.026 * S, 2, 2.2);
    const foldSpecs = [
      [-innerW * 0.24, L.lidHingeY - 0.065 * S, 0.05 * S, 0.08, matLaundryAlt],
      [innerW * 0.20, L.lidHingeY - 0.055 * S, -0.06 * S, -0.14, matLaundry],
      [-0.02 * S, L.lidHingeY - 0.042 * S, 0.02 * S, 0.18, matSheet]
    ];
    for (const [idx, [fx, fy, fz, frot, fmat]] of foldSpecs.entries()) {
      const folded = makeMesh(`cart_folded_uniform_${idx + 1}`, foldGeo, fmat);
      folded.position.set(fx, fy, fz);
      folded.rotation.set((rand() - 0.5) * 0.08, frot, (rand() - 0.5) * 0.08);
      animGroup.add(folded);
    }
    foldGeo.dispose();

    const rollGeo = makeLatheProfile([
      [0, -innerD * 0.34],
      [L.rSheet * 0.85, -innerD * 0.34],
      [L.rSheet, -innerD * 0.26],
      [L.rSheet, innerD * 0.26],
      [L.rSheet * 0.85, innerD * 0.34],
      [0, innerD * 0.34]
    ], 14);
    for (const [idx, rx, ry, rz] of [[1, innerW * 0.28, L.lidHingeY - 0.025 * S, 0.04 * S], [2, -innerW * 0.26, L.lidHingeY - 0.022 * S, -0.04 * S]]) {
      const roll = makeMesh(`cart_rolled_sheet_${idx}`, rollGeo, idx === 1 ? matSheet : matLaundryAlt);
      roll.rotation.set(Math.PI * 0.5, 0.15 * (idx === 1 ? 1 : -1), 0.08);
      roll.position.set(rx, ry, rz);
      animGroup.add(roll);
    }
    rollGeo.dispose();
  }

  // 6. Articulated Hinged Lid (Zeroed Rest Pose, Unobstructed -95 deg Sweep)
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.lidHingeY, L.lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-95, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.45, 0, 0] });

  const lidGeo = makeVaultedChestBox(
    L.binW + 0.024 * S, L.binW + 0.016 * S, L.lidH,
    L.binD + 0.024 * S, L.binD + 0.016 * S, L.lidArchH,
    { hollow: true, wallThickness: 0.030 * S }
  );
  const lidMesh = markNamedPart(makeMesh('cart_hinged_lid', lidGeo, matSteel));
  lidMesh.position.set(0, L.lidH * 0.5, L.binD * 0.5);
  lidOffset.add(lidMesh);
  lidGeo.dispose();

  const lidBandGeo = bakeConvexEdgeHighlight(makeVaultedChestBox(
    0.056 * S, 0.058 * S, L.lidH + 0.012 * S,
    L.binD + 0.038 * S, L.binD + 0.036 * S, L.lidArchH + 0.010 * S,
    { hollow: true, wallThickness: 0.022 * S }
  ));
  for (const [bIdx, bx] of [-L.binW * 0.32, L.binW * 0.32].entries()) {
    const band = makeMesh(`cart_lid_rib_${bIdx + 1}`, lidBandGeo, matIron);
    band.position.set(bx, L.lidH * 0.5, L.binD * 0.5);
    lidOffset.add(band);
  }
  lidBandGeo.dispose();

  // Rear barrel hinges on stationary rear rim
  const hingeBarrelGeo = makeLatheProfile([
    [0, -0.045 * S], [0.018 * S, -0.045 * S], [0.018 * S, 0.045 * S], [0, 0.045 * S]
  ], 10);
  for (const [hIdx, hx] of [-L.binW * 0.32, L.binW * 0.32].entries()) {
    const hinge = makeMesh(`cart_rear_hinge_${hIdx + 1}`, hingeBarrelGeo, matBrass);
    hinge.rotation.z = Math.PI * 0.5;
    hinge.position.set(hx, L.lidHingeY, L.lidHingeZ - 0.014 * S);
    animGroup.add(hinge);
  }
  hingeBarrelGeo.dispose();

  // Lid front pull handle & hasp
  const lidPullPts = [
    [-0.085 * S, L.lidH * 0.45, L.binD + 0.014 * S],
    [-0.075 * S, L.lidH * 0.45, L.binD + 0.054 * S],
    [0.075 * S, L.lidH * 0.45, L.binD + 0.054 * S],
    [0.085 * S, L.lidH * 0.45, L.binD + 0.014 * S]
  ];
  const lidPullGeo = makeTaperedTube(lidPullPts, 0.010 * S, 12, 8);
  const lidPull = makeMesh('cart_lid_handle', lidPullGeo, matIron);
  lidOffset.add(lidPull);
  lidPullGeo.dispose();

  const haspGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.048 * S, 0.078 * S, 0.020 * S, 0.006 * S, 1, 2.8));
  const hasp = makeMesh('cart_lid_hasp', haspGeo, matBrass);
  hasp.position.set(0, -0.010 * S, L.binD + 0.022 * S);
  lidOffset.add(hasp);
  haspGeo.dispose();

  // 7. Standard Sockets & Analytical Collider
  addSocket('interior_socket', animGroup, [0, L.cavityFloorY + 0.08 * S, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', lidOffset, [0, L.lidH + L.lidArchH, L.binD * 0.5], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', animGroup, [L.binW * 0.5 + 0.15 * S, L.lidHingeY + 0.075 * S, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addAutoCollider(animGroup, {
    name: 'col_prison_laundry_cart',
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