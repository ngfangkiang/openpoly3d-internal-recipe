// Asset: prison_laundry_bin | Pack: destructible_debris | OpenPoly3D V1.0 Recipe
// Blueprint: Rolling industrial prison laundry cart with hollow steel tub, 4 swivel casters,
// hinged vaulted lid (zeroed lid_pivot), push-bar, RFID latch LED, stencil decals & laundry pile.

export const meta = {
  id: 'prison_laundry_bin',
  name: 'Prison Laundry Bin',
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
  affordances: ['placeable_floor', 'openable_container', 'hideable_cover', 'customizable_colorway'],
  sceneTags: ['prison', 'laundry', 'bin', 'cart', 'industrial', 'container', 'stealth', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside the laundry bin cavity for contraband pickups, folded uniforms, or hiding status VFX',
    top_stack: 'Top center of the hinged lid for stacking soap crates, clipboards, or folded linens',
    slot_1: 'Side push-bar clip mount for hanging laundry tags, keys, or small tools'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'cellblock_steel',
      options: ['cellblock_steel', 'institution_olive', 'yard_rust']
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
      min: 0.78,
      max: 1.18,
      step: 0.05
    },
    hasLaundryPile: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    openAmount: {
      type: 'number',
      group: 'state',
      default: 0.3,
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
      label: 'Cellblock Laundry Cart',
      values: { colorway: 'cellblock_steel', accentColor: '', binWidth: 0.96, hasLaundryPile: true, openAmount: 0.3, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Empty Bin',
      values: { colorway: 'institution_olive', accentColor: '', binWidth: 0.78, hasLaundryPile: false, openAmount: 0.0, nightMode: false, scale: 0.8 }
    },
    grand_max: {
      label: 'Oversized Yard Cart',
      values: { colorway: 'yard_rust', accentColor: '', binWidth: 1.18, hasLaundryPile: true, openAmount: 0.6, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Lockdown Night Cart',
      values: { colorway: 'cellblock_steel', accentColor: '#FF9E2C', binWidth: 1.0, hasLaundryPile: true, openAmount: 0.5, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Wide Empty Sorting Bin',
      values: { colorway: 'institution_olive', accentColor: '#00E5FF', binWidth: 1.1, hasLaundryPile: false, openAmount: 0.4, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'prison_soap_crate',
    'cellblock_key_ring',
    'industrial_washing_drum',
    'folding_laundry_trolley'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeVaultedChestBox,
    makeBeveledExtrude, makeLatheProfile, makeTaperedTube, makeSmoothBlob,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['cellblock_steel', 'institution_olive', 'yard_rust'], 'cellblock_steel');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const binWidth = clamp(options.binWidth, 0.78, 1.18, 0.96);
  const hasLaundryPile = options.hasLaundryPile !== undefined ? Boolean(options.hasLaundryPile) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.3);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, binWidth, hasLaundryPile, openAmount, nightMode, scale: scaleVal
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
    cellblock_steel:   { body: '#6D7A86', frame: '#363D46', trim: '#B4C0CC', rubber: '#262A30', uniform: '#E06D2B', linen: '#D6D4CC', led: '#FF9E2C' },
    institution_olive: { body: '#5D6B58', frame: '#333A34', trim: '#A8B2A4', rubber: '#252926', uniform: '#D47B34', linen: '#CFCBC0', led: '#00E5FF' },
    yard_rust:         { body: '#7A5442', frame: '#3C322E', trim: '#9DA5AD', rubber: '#292524', uniform: '#E57A35', linen: '#C9C2B6', led: '#FF3B6B' }
  };
  const pal = PALETTES[colorway] || PALETTES.cellblock_steel;
  const ledHex = resolveHex(accentColor, pal.led);

  const S = scaleVal;
  const binW = binWidth * S;
  const binD = 0.62 * S;
  const binH = 0.64 * S;
  const wallThick = 0.046 * S;
  const rWheel = 0.058 * S;
  const wheelW = 0.036 * S;
  const casterH = rWheel * 2 + 0.028 * S;
  const chassisH = 0.044 * S;
  const tubBaseY = casterH + chassisH;
  const tubTopY = tubBaseY + binH;
  const lidH = 0.048 * S;
  const lidArchH = 0.034 * S;
  const lidHingeY = tubTopY;
  const lidHingeZ = -binD * 0.5;
  const smooth = roleProfile.smoothness || 2.5;
  const weather = roleProfile.weatheringPreset || 'subtle';

  const L = strictLayout({
    S, binW, binD, binH, wallThick, rWheel, wheelW, casterH, chassisH,
    tubBaseY, tubTopY, lidH, lidArchH, lidHingeY, lidHingeZ, smooth
  });

  const matBody = makeMat('mat_bin_body', 'primary_surface', {
    color: pal.body, roughness: 0.48, metalness: 0.24, hdrMetalness: 0.48,
    microTexture: true, microKind: 'panel_lines', weathering: weather
  });
  const matFrame = makeMat('mat_bin_frame', 'metal_hardware', {
    color: pal.frame, roughness: 0.30, metalness: 0.54, hdrMetalness: 0.86,
    microTexture: true, microKind: 'metal', weathering: weather
  });
  const matTrim = makeMat('mat_bin_trim', 'secondary_trim', {
    color: pal.trim, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90,
    microTexture: true, microKind: 'metal', weathering: weather
  });
  const matRubber = makeMat('mat_caster_rubber', 'secondary_trim', {
    color: pal.rubber, roughness: 0.86, metalness: 0.02,
    microTexture: true, microKind: 'rubber'
  });
  const matUniform = makeMat('mat_cloth_uniform', 'cloth_accent', {
    color: pal.uniform, roughness: 0.88, metalness: 0.0,
    microTexture: true, microKind: 'cloth_fold'
  });
  const matLinen = makeMat('mat_cloth_linen', 'cloth_accent', {
    color: pal.linen, roughness: 0.90, metalness: 0.0,
    microTexture: true, microKind: 'cloth_fold'
  });
  const matLed = makeMat('mat_status_led', 'emissive_core', {
    color: ledHex, roughness: 0.14, metalness: 0.15,
    emissive: ledHex, emissiveIntensity: nightMode ? 1.45 : 0.18,
    dayEmissive: ledHex, dayEmissiveIntensity: 0.18,
    nightEmissive: ledHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.cellblock_steel;
    const gHex = rHex(applied.accentColor, p.led);
    if (matByName.mat_bin_body) matByName.mat_bin_body.color.set(p.body);
    if (matByName.mat_bin_frame) matByName.mat_bin_frame.color.set(p.frame);
    if (matByName.mat_bin_trim) matByName.mat_bin_trim.color.set(p.trim);
    if (matByName.mat_caster_rubber) matByName.mat_caster_rubber.color.set(p.rubber);
    if (matByName.mat_cloth_uniform) matByName.mat_cloth_uniform.color.set(p.uniform);
    if (matByName.mat_cloth_linen) matByName.mat_cloth_linen.color.set(p.linen);
    if (matByName.mat_status_led) {
      matByName.mat_status_led.color.set(gHex);
      setDayEmissive(matByName.mat_status_led, gHex, 0.18);
      setNightEmissive(matByName.mat_status_led, gHex, 1.45);
    }
  });

  // 1. Steel Undercarriage Chassis & Corner Bumpers
  const chassisGeo = bakeConvexEdgeHighlight(
    makeRoundedBox(L.binW + 0.024 * S, L.chassisH, L.binD + 0.024 * S, 0.010 * S, 2, L.smooth)
  );
  const chassisMesh = markNamedPart(makeMesh('bin_chassis_deck', chassisGeo, matFrame));
  chassisMesh.position.set(0, L.casterH + L.chassisH * 0.5, 0);
  animGroup.add(chassisMesh);
  chassisGeo.dispose();

  const bumperGeo = makeRoundedBox(0.068 * S, L.chassisH + 0.012 * S, 0.068 * S, 0.016 * S, 2, 2.3);
  const plateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.088 * S, 0.016 * S, 0.088 * S, 0.004 * S, 1, 3.0));
  const forkCheekGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.010 * S, L.rWheel * 1.42, 0.044 * S, 0.003 * S, 1, 3.0));
  const axleGeo = new THREE.CylinderGeometry(0.010 * S, 0.010 * S, L.wheelW + 0.032 * S, 8);
  const wheelTireGeo = makeLatheProfile([
    [0, -L.wheelW * 0.5],
    [L.rWheel * 0.72, -L.wheelW * 0.5],
    [L.rWheel, -L.wheelW * 0.34],
    [L.rWheel, L.wheelW * 0.34],
    [L.rWheel * 0.72, L.wheelW * 0.5],
    [0, L.wheelW * 0.5]
  ], 18);
  const wheelHubGeo = new THREE.CylinderGeometry(L.rWheel * 0.48, L.rWheel * 0.48, L.wheelW + 0.006 * S, 12);

  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
      const bumper = makeMesh(`chassis_bumper_${tag}`, bumperGeo, matRubber);
      bumper.position.set(
        sx * (L.binW * 0.5 - 0.008 * S),
        L.casterH + L.chassisH * 0.5,
        sz * (L.binD * 0.5 - 0.008 * S)
      );
      animGroup.add(bumper);

      const cx = sx * (L.binW * 0.5 - 0.11 * S);
      const cz = sz * (L.binD * 0.5 - 0.095 * S);

      const plate = makeMesh(`caster_plate_${tag}`, plateGeo, matTrim);
      plate.position.set(cx, L.casterH - 0.004 * S, cz);
      animGroup.add(plate);

      for (const fx of [-1, 1]) {
        const cheek = makeMesh(`caster_fork_${tag}_${fx > 0 ? 'a' : 'b'}`, forkCheekGeo, matTrim);
        cheek.position.set(cx + fx * (L.wheelW * 0.5 + 0.007 * S), L.rWheel + L.rWheel * 0.58, cz);
        animGroup.add(cheek);
      }

      const tire = markNamedPart(makeMesh(`caster_wheel_${tag}`, wheelTireGeo, matRubber));
      tire.rotation.z = Math.PI * 0.5;
      tire.position.set(cx, L.rWheel, cz);
      animGroup.add(tire);

      const hub = makeMesh(`caster_hub_${tag}`, wheelHubGeo, matTrim);
      hub.rotation.z = Math.PI * 0.5;
      hub.position.set(cx, L.rWheel, cz);
      animGroup.add(hub);

      const axle = makeMesh(`caster_axle_${tag}`, axleGeo, matFrame);
      axle.rotation.z = Math.PI * 0.5;
      axle.position.set(cx, L.rWheel, cz);
      animGroup.add(axle);
    }
  }
  bumperGeo.dispose(); plateGeo.dispose(); forkCheekGeo.dispose();
  axleGeo.dispose(); wheelTireGeo.dispose(); wheelHubGeo.dispose();

  // 2. Hollow Industrial Laundry Tub
  const tubGeo = makeRecessedPanel(L.binW, L.binH, L.binD, L.wallThick, L.binH * 0.86, 0.014 * S, { upAxis: '+y' });
  const tubMesh = markNamedPart(makeMesh('laundry_tub_body', tubGeo, matBody));
  tubMesh.position.set(0, L.tubBaseY + L.binH * 0.5, 0);
  animGroup.add(tubMesh);
  tubGeo.dispose();

  // Top rolled rim rails (non-overlapping corner butt joints)
  const rimFBGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.binW + 0.028 * S, 0.026 * S, 0.032 * S, 0.008 * S, 2, 2.4));
  const rimLRGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.032 * S, 0.026 * S, L.binD - 0.036 * S, 0.008 * S, 2, 2.4));
  for (const sz of [-1, 1]) {
    const rimFB = makeMesh(`tub_rim_${sz > 0 ? 'front' : 'back'}`, rimFBGeo, matTrim);
    rimFB.position.set(0, L.tubTopY - 0.012 * S, sz * (L.binD * 0.5));
    animGroup.add(rimFB);
  }
  for (const sx of [-1, 1]) {
    const rimLR = makeMesh(`tub_rim_${sx > 0 ? 'left' : 'right'}`, rimLRGeo, matTrim);
    rimLR.position.set(sx * (L.binW * 0.5), L.tubTopY - 0.012 * S, 0);
    animGroup.add(rimLR);
  }
  rimFBGeo.dispose(); rimLRGeo.dispose();

  // Corner angle-iron guards + oversized stylized rivets
  const cornerPostGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, L.binH - 0.016 * S, 0.044 * S, 0.008 * S, 1, 3.0));
  const rivetGeo = new THREE.SphereGeometry(0.0095 * S, 8, 6);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
      const post = makeMesh(`tub_corner_guard_${tag}`, cornerPostGeo, matFrame);
      post.position.set(
        sx * (L.binW * 0.5 - 0.012 * S),
        L.tubBaseY + L.binH * 0.5,
        sz * (L.binD * 0.5 - 0.012 * S)
      );
      animGroup.add(post);

      for (const [ri, ryFrac] of [[1, 0.22], [2, 0.52], [3, 0.82]]) {
        const rivet = makeMesh(`tub_rivet_${tag}_${ri}`, rivetGeo, matTrim);
        rivet.position.set(
          sx * (L.binW * 0.5 - 0.008 * S),
          L.tubBaseY + L.binH * ryFrac,
          sz * (L.binD * 0.5 + 0.012 * S)
        );
        animGroup.add(rivet);
      }
    }
  }
  cornerPostGeo.dispose(); rivetGeo.dispose();

  // Horizontal reinforcement bands (front/back & sides)
  const ribFBGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.binW - 0.044 * S, 0.028 * S, 0.016 * S, 0.005 * S, 1, 2.8));
  const ribLRGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.016 * S, 0.028 * S, L.binD - 0.044 * S, 0.005 * S, 1, 2.8));
  for (const [bi, yFrac] of [[1, 0.28], [2, 0.72]]) {
    const ry = L.tubBaseY + L.binH * yFrac;
    for (const sz of [-1, 1]) {
      const rib = makeMesh(`tub_rib_fb_${bi}_${sz > 0 ? 'f' : 'b'}`, ribFBGeo, matFrame);
      rib.position.set(0, ry, sz * (L.binD * 0.5 + 0.006 * S));
      animGroup.add(rib);
    }
    for (const sx of [-1, 1]) {
      const rib = makeMesh(`tub_rib_lr_${bi}_${sx > 0 ? 'l' : 'r'}`, ribLRGeo, matFrame);
      rib.position.set(sx * (L.binW * 0.5 + 0.006 * S), ry, 0);
      animGroup.add(rib);
    }
  }
  ribFBGeo.dispose(); ribLRGeo.dispose();

  // Side recessed ventilation panels (left +X and right -X)
  for (const sx of [-1, 1]) {
    const ventGeo = makeRecessedPanel(0.020 * S, L.binH * 0.26, L.binD * 0.48, 0.018 * S, 0.012 * S, 0.004 * S, {
      upAxis: sx > 0 ? '+x' : '-x'
    });
    const vent = makeMesh(`tub_side_vent_${sx > 0 ? 'l' : 'r'}`, ventGeo, matFrame);
    vent.position.set(sx * (L.binW * 0.5 + 0.004 * S), L.tubBaseY + L.binH * 0.50, 0);
    animGroup.add(vent);
    ventGeo.dispose();
  }

  // Asymmetric Side Tubular Push-Handle (on -X right side, clears hinged lid sweep)
  const barZ = L.binD * 0.28;
  const barY = L.tubTopY - 0.095 * S;
  const pushBarPts = [
    [-L.binW * 0.5 + 0.014 * S, barY, -barZ],
    [-L.binW * 0.5 - 0.088 * S, barY + 0.022 * S, -barZ],
    [-L.binW * 0.5 - 0.102 * S, barY + 0.026 * S, -barZ * 0.65],
    [-L.binW * 0.5 - 0.102 * S, barY + 0.026 * S, barZ * 0.65],
    [-L.binW * 0.5 - 0.088 * S, barY + 0.022 * S, barZ],
    [-L.binW * 0.5 + 0.014 * S, barY, barZ]
  ];
  const pushBarGeo = makeTaperedTube(pushBarPts, 0.015 * S, 24, 10, { profile: 'round' });
  const pushBar = markNamedPart(makeMesh('bin_push_handle', pushBarGeo, matTrim));
  animGroup.add(pushBar);
  pushBarGeo.dispose();

  const gripSleeveGeo = new THREE.CylinderGeometry(0.020 * S, 0.020 * S, barZ * 1.15, 10);
  const gripSleeve = makeMesh('bin_push_grip', gripSleeveGeo, matRubber);
  gripSleeve.rotation.x = Math.PI * 0.5;
  gripSleeve.position.set(-L.binW * 0.5 - 0.102 * S, barY + 0.026 * S, 0);
  animGroup.add(gripSleeve);
  gripSleeveGeo.dispose();

  const flangeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.018 * S, 0.056 * S, 0.056 * S, 0.005 * S, 1, 2.8));
  for (const sz of [-1, 1]) {
    const flange = makeMesh(`push_bar_flange_${sz > 0 ? 'f' : 'b'}`, flangeGeo, matFrame);
    flange.position.set(-L.binW * 0.5 - 0.004 * S, barY, sz * barZ);
    animGroup.add(flange);
  }
  flangeGeo.dispose();

  // Front Security Latch Plate & RFID Status LED (High-Contrast Focal Affordance)
  const latchPlateGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.068 * S, 0.044 * S], [0.068 * S, 0.044 * S], [0.056 * S, -0.058 * S], [-0.056 * S, -0.058 * S]],
    0.020 * S, 0.005 * S, { axis: 'z', cornerRadius: 0.007 * S, bevelSegments: 1 }
  ));
  const latchPlate = markNamedPart(makeMesh('bin_latch_plate', latchPlateGeo, matFrame));
  latchPlate.position.set(0, L.tubTopY - 0.068 * S, L.binD * 0.5 + 0.008 * S);
  animGroup.add(latchPlate);
  latchPlateGeo.dispose();

  const lockLoop = makeMesh('bin_padlock_staple', new THREE.TorusGeometry(0.018 * S, 0.0055 * S, 8, 12), matTrim);
  lockLoop.rotation.y = Math.PI * 0.5;
  lockLoop.position.set(0, L.tubTopY - 0.082 * S, L.binD * 0.5 + 0.026 * S);
  animGroup.add(lockLoop);

  const ledHousingGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.042 * S, 0.026 * S, 0.016 * S, 0.005 * S, 1, 2.8));
  const ledHousing = makeMesh('bin_rfid_housing', ledHousingGeo, matTrim);
  ledHousing.position.set(0.036 * S, L.tubTopY - 0.052 * S, L.binD * 0.5 + 0.018 * S);
  animGroup.add(ledHousing);
  ledHousingGeo.dispose();

  const ledDot = markNamedPart(makeMesh('bin_rfid_led', new THREE.SphereGeometry(0.0095 * S, 8, 6), matLed, false));
  ledDot.position.set(0.036 * S, L.tubTopY - 0.052 * S, L.binD * 0.5 + 0.028 * S);
  animGroup.add(ledDot);

  // Front & Back Stencil Decals
  const matFrontStencil = makeCanvasDecal('mat_bin_front_stencil', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#252B33';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D9A538';
    ctx2d.lineWidth = 10;
    ctx2d.strokeRect(12, 12, w - 24, h - 24);
    ctx2d.fillStyle = '#D9A538';
    ctx2d.fillRect(24, h - 48, w - 48, 22);
    ctx2d.fillStyle = '#1D2228';
    for (let x = 28; x < w - 48; x += 42) {
      ctx2d.fillRect(x, h - 48, 18, 22);
    }
    ctx2d.fillStyle = '#F2F4F6';
    ctx2d.font = 'bold 54px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('BLOCK-C LAUNDRY', w * 0.5, h * 0.34, w - 56);
    ctx2d.fillStyle = '#E06D2B';
    ctx2d.font = 'bold 40px sans-serif';
    ctx2d.fillText('CART #04 - INMATE LINEN', w * 0.5, h * 0.62, w - 64);
  }, { width: 512, height: 256, roughness: 0.44, metalness: 0.15 });

  mountSurfaceDecal('bin_front_stencil', tubMesh, matFrontStencil, [L.binW * 0.56, L.binH * 0.34], {
    face: '+z',
    offsetUV: [0, -0.015 * S],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  const matBackStencil = makeCanvasDecal('mat_bin_back_stencil', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#2A3038';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#9BA6B2';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = '#E6EAEE';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('RETURN TO B-WING', w * 0.5, h * 0.38, w - 44);
    ctx2d.fillStyle = '#D9A538';
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.fillText('INSPECT BEFORE EXIT', w * 0.5, h * 0.68, w - 48);
  }, { width: 256, height: 128, roughness: 0.48, metalness: 0.12 });

  mountSurfaceDecal('bin_back_stencil', tubMesh, matBackStencil, [L.binW * 0.46, L.binH * 0.28], {
    face: '-z',
    offsetUV: [0, -0.015 * S],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // 3. Optional Interior Laundry Pile (Structured Toggle)
  if (hasLaundryPile) {
    const innerW = L.binW - L.wallThick * 2.4;
    const innerD = L.binD - L.wallThick * 2.4;

    const linenBaseGeo = makeSmoothBlob(innerW * 0.34, {
      wSeg: 14, hSeg: 10, amp: 0.09, freq: 2.8, scaleX: 1.28, scaleY: 0.54, scaleZ: 0.72, seed: 11
    });
    const linenBase = markNamedPart(makeMesh('laundry_linen_mound', linenBaseGeo, matLinen));
    linenBase.position.set(0, L.tubBaseY + L.binH * 0.54, 0);
    animGroup.add(linenBase);
    linenBaseGeo.dispose();

    const bundleSpecs = [
      { id: '1', x: -innerW * 0.22, y: 0.78, z: 0.04 * S, r: 0.135 * S, sx: 1.25, sy: 0.62, sz: 0.95, mat: matUniform, seed: 21 },
      { id: '2', x: innerW * 0.18, y: 0.76, z: -0.05 * S, r: 0.125 * S, sx: 1.18, sy: 0.58, sz: 0.92, mat: matUniform, seed: 33 },
      { id: '3', x: 0.02 * S, y: 0.81, z: 0.06 * S, r: 0.115 * S, sx: 1.12, sy: 0.55, sz: 0.88, mat: matLinen, seed: 47 }
    ];
    for (const b of bundleSpecs) {
      const bGeo = makeSmoothBlob(b.r, {
        wSeg: 12, hSeg: 8, amp: 0.12, freq: 3.4, scaleX: b.sx, scaleY: b.sy, scaleZ: b.sz, seed: b.seed
      });
      const bMesh = makeMesh(`laundry_bundle_${b.id}`, bGeo, b.mat);
      bMesh.position.set(b.x, L.tubBaseY + L.binH * b.y, b.z);
      bMesh.rotation.set((rand() - 0.5) * 0.14, (rand() - 0.5) * 0.8, (rand() - 0.5) * 0.14);
      animGroup.add(bMesh);
      bGeo.dispose();
    }

    // Folded towel stack tucked on the right interior corner
    const towelGeo = makeRoundedBox(innerW * 0.24, 0.042 * S, innerD * 0.34, 0.014 * S, 2, 2.2);
    for (const [ti, ty] of [[1, 0.72], [2, 0.79]]) {
      const towel = makeMesh(`laundry_folded_sheet_${ti}`, towelGeo, ti === 1 ? matLinen : matUniform);
      towel.position.set(innerW * 0.28, L.tubBaseY + L.binH * ty, innerD * 0.20);
      towel.rotation.y = (ti === 1 ? 0.12 : -0.09);
      animGroup.add(towel);
    }
    towelGeo.dispose();
  }

  // 4. Hinged Hollow Vaulted Lid (Zeroed Rest Pose + Offset Group)
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.lidHingeY, L.lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-105, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.48, 0, 0] });

  const lidGeo = makeVaultedChestBox(
    L.binW + 0.020 * S, L.binW * 0.96, L.lidH,
    L.binD + 0.020 * S, L.binD * 0.96, L.lidArchH,
    { hollow: true, wallThickness: 0.024 * S }
  );
  const lidMesh = markNamedPart(makeMesh('bin_lid_shell', lidGeo, matBody));
  lidMesh.position.set(0, L.lidH * 0.5, L.binD * 0.5);
  lidOffset.add(lidMesh);
  lidGeo.dispose();

  // Top stiffening ribs on lid (scannable top_down silhouette)
  const lidRibGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.046 * S, 0.018 * S, L.binD * 0.86, 0.005 * S, 1, 2.8));
  for (const [ri, rx] of [[1, -L.binW * 0.28], [2, 0], [3, L.binW * 0.28]]) {
    const rib = makeMesh(`lid_top_rib_${ri}`, lidRibGeo, matTrim);
    rib.position.set(rx, L.lidH + L.lidArchH - 0.004 * S, L.binD * 0.5);
    lidOffset.add(rib);
  }
  lidRibGeo.dispose();

  // Lid front pull handle & steel hasp
  const lidHandlePts = [
    [-0.085 * S, L.lidH * 0.52, L.binD - 0.004 * S],
    [-0.085 * S, L.lidH * 0.52, L.binD + 0.042 * S],
    [0.085 * S, L.lidH * 0.52, L.binD + 0.042 * S],
    [0.085 * S, L.lidH * 0.52, L.binD - 0.004 * S]
  ];
  const lidHandleGeo = makeTaperedTube(lidHandlePts, 0.0095 * S, 16, 8, { profile: 'round' });
  const lidHandle = makeMesh('lid_front_handle', lidHandleGeo, matTrim);
  lidOffset.add(lidHandle);
  lidHandleGeo.dispose();

  const haspGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, 0.082 * S, 0.016 * S, 0.005 * S, 1, 2.8));
  const hasp = makeMesh('lid_front_hasp', haspGeo, matTrim);
  hasp.position.set(0, -0.018 * S, L.binD + 0.016 * S);
  lidOffset.add(hasp);
  haspGeo.dispose();

  // Rear heavy barrel hinge knuckles bridging tub and lid
  const hingePinGeo = new THREE.CylinderGeometry(0.012 * S, 0.012 * S, 0.072 * S, 8);
  const hingeLeafGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.064 * S, 0.044 * S, 0.014 * S, 0.004 * S, 1, 2.8));
  for (const [hi, hx] of [[1, -L.binW * 0.30], [2, L.binW * 0.30]]) {
    const pin = makeMesh(`lid_hinge_pin_${hi}`, hingePinGeo, matTrim);
    pin.rotation.z = Math.PI * 0.5;
    pin.position.set(hx, L.lidHingeY, L.lidHingeZ - 0.008 * S);
    animGroup.add(pin);

    const leaf = makeMesh(`lid_hinge_leaf_${hi}`, hingeLeafGeo, matFrame);
    leaf.position.set(hx, L.lidHingeY - 0.024 * S, L.lidHingeZ - 0.010 * S);
    animGroup.add(leaf);
  }
  hingePinGeo.dispose(); hingeLeafGeo.dispose();

  // 5. Standard Sockets & Physics Collider
  addSocket('interior_socket', animGroup, [0, L.tubBaseY + L.binH * 0.58, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', lidOffset, [0, L.lidH + L.lidArchH + 0.008 * S, L.binD * 0.5], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', animGroup, [-L.binW * 0.5 - 0.102 * S, barY + 0.026 * S, 0], [0, -Math.PI * 0.5, 0], {
    accepts: ['pickup', 'prop_small']
  });

  addAutoCollider(animGroup, {
    name: 'col_laundry_bin_body',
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