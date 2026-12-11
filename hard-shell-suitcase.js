// Asset: hard_shell_suitcase | Pack: holiday | OpenPoly3D V1.0 Recipe
// Upright polycarbonate hard-shell spinner suitcase with side-hinged front clamshell, telescoping handle, TSA smart-lock, and travel decals.
// Rig: hinge_mechanism (door_l_pivot clamshell + handle_slide_pivot prismatic extension) | Align: bottom-only

export const meta = {
  id: 'hard_shell_suitcase',
  name: 'Hard Shell Suitcase',
  pack: 'holiday',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.42,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_container', 'luggage_prop', 'customizable_colorway'],
  sceneTags: ['holiday', 'travel', 'suitcase', 'luggage', 'carry_on', 'vacation', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside lower clamshell compartment for folded garments or travel items',
    top_stack: 'Top shell deck for stacking a carry-on tote, neck pillow, or travel pouch',
    handle_tag_slot: 'Top carry handle anchor for attaching a luggage tag or boarding pass'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'cobalt_voyager',
      options: ['cobalt_voyager', 'terracotta_resort', 'champagne_aluminum', 'mint_carryon']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    suitcaseHeight: {
      type: 'number',
      group: 'proportion',
      default: 0.62,
      min: 0.50,
      max: 0.78,
      step: 0.04
    },
    hasTravelStickers: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    handleExtend: {
      type: 'number',
      group: 'state',
      default: 0.35,
      min: 0.0,
      max: 1.0,
      step: 0.1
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
      label: 'Cobalt Carry-On',
      values: { colorway: 'cobalt_voyager', accentColor: '', suitcaseHeight: 0.62, hasTravelStickers: true, handleExtend: 0.35, openAmount: 0.0, nightMode: false }
    },
    compact_min: {
      label: 'Underseat Cabin Case',
      values: { colorway: 'mint_carryon', accentColor: '', suitcaseHeight: 0.50, hasTravelStickers: false, handleExtend: 0.0, openAmount: 0.0, nightMode: false }
    },
    grand_max: {
      label: 'Grand Check-In Trunk',
      values: { colorway: 'champagne_aluminum', accentColor: '', suitcaseHeight: 0.78, hasTravelStickers: true, handleExtend: 1.0, openAmount: 0.5, nightMode: false }
    },
    night_or_state: {
      label: 'Smart-Lock Night Transit',
      values: { colorway: 'cobalt_voyager', accentColor: '#00E5FF', suitcaseHeight: 0.66, hasTravelStickers: true, handleExtend: 0.7, openAmount: 0.3, nightMode: true }
    },
    alt_silhouette: {
      label: 'Resort Checked Case',
      values: { colorway: 'terracotta_resort', accentColor: '#FF9E2C', suitcaseHeight: 0.70, hasTravelStickers: false, handleExtend: 0.5, openAmount: 0.6, nightMode: false }
    }
  },
  relatedAssets: [
    'travel_neck_pillow',
    'canvas_duffel_bag',
    'airport_luggage_cart',
    'passport_ticket_holder'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, lodSeg, strictLayout,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube,
    makeBeveledExtrude, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['cobalt_voyager', 'terracotta_resort', 'champagne_aluminum', 'mint_carryon'], 'cobalt_voyager');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const suitcaseHeight = clamp(options.suitcaseHeight, 0.50, 0.78, 0.62);
  const hasTravelStickers = options.hasTravelStickers !== undefined ? Boolean(options.hasTravelStickers) : true;
  const handleExtend = clamp(options.handleExtend, 0.0, 1.0, 0.35);
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);

  setAppliedOptions({
    colorway, accentColor, suitcaseHeight, hasTravelStickers, handleExtend, openAmount, nightMode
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
    cobalt_voyager:     { shell: '#2B5EA8', trim: '#2E3440', metal: '#C4CED9', leather: '#8C5230', fabric: '#E8DFD1', cubeA: '#D96B43', cubeB: '#3B8C6E', led: '#00E5FF' },
    terracotta_resort:  { shell: '#C86446', trim: '#3A3230', metal: '#D4A85C', leather: '#5E3822', fabric: '#F4EDE1', cubeA: '#2F6FD6', cubeB: '#E2B44F', led: '#FF9E2C' },
    champagne_aluminum: { shell: '#D2C6B2', trim: '#343840', metal: '#B8C2CC', leather: '#6B4226', fabric: '#3B4252', cubeA: '#C94B4B', cubeB: '#4C7A9C', led: '#38E8B0' },
    mint_carryon:       { shell: '#6EB5A2', trim: '#384048', metal: '#CFD8E0', leather: '#A66D42', fabric: '#FFF6E8', cubeA: '#E88B5A', cubeB: '#4E6FA8', led: '#FFD166' }
  };
  const pal = PALETTES[colorway] || PALETTES.cobalt_voyager;
  const ledHex = resolveHex(accentColor, pal.led);

  const S = suitcaseHeight / 0.62;
  const rWheel = 0.028 * S;
  const wheelY = rWheel;
  const wheelH = rWheel * 2.0 + 0.022 * S;
  const plinthH = 0.024 * S;
  const bodyW = 0.40 * S;
  const bodyH = suitcaseHeight - wheelH - plinthH * 0.5;
  const bodyD = 0.25 * S;
  const splitZ = 0.012 * S;
  const seamHalfGap = 0.004 * S;
  const rearD = (bodyD * 0.5 + splitZ) - seamHalfGap;
  const frontD = (bodyD * 0.5 - splitZ) - seamHalfGap;
  const rearCenterZ = -bodyD * 0.5 + rearD * 0.5;
  const frontLocalCenterZ = seamHalfGap + frontD * 0.5;
  const bodyBottomY = wheelH + plinthH * 0.45;
  const bodyCenterY = bodyBottomY + bodyH * 0.5;
  const bodyTopY = bodyBottomY + bodyH;
  const wallThick = 0.024 * S;
  const handleZ = -bodyD * 0.5 + 0.036 * S;
  const handleHalfSpan = bodyW * 0.23;
  const handleTravel = 0.34 * S;
  const topHandleHalfW = 0.068 * S;
  const topHandleH = 0.042 * S;
  const rTube = 0.009 * S;
  const rRivet = 0.0065 * S;

  const L = strictLayout({
    S, rWheel, wheelY, wheelH, plinthH,
    bodyW, bodyH, bodyD, splitZ, seamHalfGap,
    rearD, frontD, rearCenterZ, frontLocalCenterZ,
    bodyBottomY, bodyCenterY, bodyTopY, wallThick,
    handleZ, handleHalfSpan, handleTravel,
    topHandleHalfW, topHandleH, rTube, rRivet
  });

  const smooth = clamp(roleProfile.smoothness, 2.2, 2.6, 2.35);

  const matShell = makeMat('mat_suitcase_shell', 'primary_surface', {
    color: pal.shell, roughness: 0.34, metalness: 0.08,
    clearcoat: 0.35, clearcoatRoughness: 0.22,
    microKind: 'panel_lines', weathering: 'subtle'
  });
  const matTrim = makeMat('mat_suitcase_trim', 'secondary_trim', {
    color: pal.trim, roughness: 0.84, metalness: 0.02,
    microKind: 'rubber'
  });
  const matMetal = makeMat('mat_suitcase_metal', 'metal_hardware', {
    color: pal.metal, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matLeather = makeMat('mat_suitcase_leather', 'cloth_accent', {
    color: pal.leather, roughness: 0.72, metalness: 0.03,
    microKind: 'leather'
  });
  const matFabric = makeMat('mat_suitcase_fabric', 'cloth_accent', {
    color: pal.fabric, roughness: 0.86, metalness: 0.0,
    microKind: 'cloth_fold'
  });
  const matCubeA = makeMat('mat_suitcase_cube_a', 'cloth_accent', {
    color: pal.cubeA, roughness: 0.82, metalness: 0.0,
    microKind: 'cloth_fold'
  });
  const matCubeB = makeMat('mat_suitcase_cube_b', 'cloth_accent', {
    color: pal.cubeB, roughness: 0.80, metalness: 0.0,
    microKind: 'cloth_fold'
  });
  const matLed = makeMat('mat_suitcase_led', 'emissive_core', {
    color: ledHex, roughness: 0.14, metalness: 0.15,
    emissive: ledHex, emissiveIntensity: nightMode ? 1.45 : 0.22,
    dayEmissive: ledHex, dayEmissiveIntensity: 0.22,
    nightEmissive: ledHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.cobalt_voyager;
    const gHex = rHex(applied.accentColor, p.led);
    if (matByName.mat_suitcase_shell) matByName.mat_suitcase_shell.color.set(p.shell);
    if (matByName.mat_suitcase_trim) matByName.mat_suitcase_trim.color.set(p.trim);
    if (matByName.mat_suitcase_metal) matByName.mat_suitcase_metal.color.set(p.metal);
    if (matByName.mat_suitcase_leather) matByName.mat_suitcase_leather.color.set(p.leather);
    if (matByName.mat_suitcase_fabric) matByName.mat_suitcase_fabric.color.set(p.fabric);
    if (matByName.mat_suitcase_cube_a) matByName.mat_suitcase_cube_a.color.set(p.cubeA);
    if (matByName.mat_suitcase_cube_b) matByName.mat_suitcase_cube_b.color.set(p.cubeB);
    if (matByName.mat_suitcase_led) {
      matByName.mat_suitcase_led.color.set(gHex);
      setDayEmissive(matByName.mat_suitcase_led, gHex, 0.22);
      setNightEmissive(matByName.mat_suitcase_led, gHex, 1.45);
    }
  });

  // 1. Lower Caster Plinth & 4 Dual-Spinner Wheels
  const plinthGeo = makeRoundedBox(L.bodyW * 0.92, L.plinthH, L.bodyD * 0.88, 0.008 * S, 2, smooth);
  const plinthMesh = markNamedPart(makeMesh('suitcase_lower_chassis', plinthGeo, matTrim));
  plinthMesh.position.set(0, L.wheelH, 0);
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  const wheelTireGeo = makeLatheProfile([
    [0, -0.011 * S],
    [L.rWheel * 0.72, -0.011 * S],
    [L.rWheel, -0.008 * S],
    [L.rWheel, 0.008 * S],
    [L.rWheel * 0.72, 0.011 * S],
    [0, 0.011 * S]
  ], lodSeg(14, 10));
  wheelTireGeo.rotateZ(Math.PI * 0.5);

  const wheelHubGeo = new THREE.CylinderGeometry(L.rWheel * 0.48, L.rWheel * 0.48, 0.026 * S, lodSeg(10, 8));
  wheelHubGeo.rotateZ(Math.PI * 0.5);
  const casterForkGeo = makeRoundedBox(0.036 * S, 0.044 * S, 0.036 * S, 0.009 * S, 1, 2.4);

  const wxOff = L.bodyW * 0.5 - 0.056 * S;
  const wzOff = L.bodyD * 0.5 - 0.048 * S;
  for (const [xi, sx] of [-1, 1].entries()) {
    for (const [zi, sz] of [-1, 1].entries()) {
      const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
      const cx = sx * wxOff;
      const cz = sz * wzOff;

      const fork = makeMesh(`caster_fork_${tag}`, casterForkGeo, matTrim);
      fork.position.set(cx, L.wheelH - 0.018 * S, cz);
      animGroup.add(fork);

      const axle = makeStrutBetween(
        `caster_axle_${tag}`,
        [cx - 0.022 * S, L.wheelY, cz],
        [cx + 0.022 * S, L.wheelY, cz],
        0.005 * S, matMetal, { embed: 0.002 * S, radialSeg: 8, parent: animGroup }
      );
      void axle;

      for (const sideOff of [-0.014 * S, 0.014 * S]) {
        const wTag = sideOff < 0 ? 'in' : 'out';
        const wheel = makeMesh(`spinner_wheel_${tag}_${wTag}`, wheelTireGeo, matTrim);
        wheel.position.set(cx + sideOff, L.wheelY, cz);
        animGroup.add(wheel);
      }

      const hub = makeMesh(`spinner_hub_${tag}`, wheelHubGeo, matMetal);
      hub.position.set(cx, L.wheelY, cz);
      animGroup.add(hub);
    }
  }
  wheelTireGeo.dispose();
  wheelHubGeo.dispose();
  casterForkGeo.dispose();

  // 2. Hollow Rear Clamshell Body & Interior Lining
  const rearShellGeo = makeRecessedPanel(
    L.bodyW, L.bodyH, L.rearD,
    L.wallThick, L.rearD * 0.78, 0.020 * S,
    { upAxis: '+z' }
  );
  const rearShellMesh = markNamedPart(makeMesh('suitcase_rear_shell', rearShellGeo, matShell));
  rearShellMesh.position.set(0, L.bodyCenterY, L.rearCenterZ);
  animGroup.add(rearShellMesh);
  rearShellGeo.dispose();

  const gasketGeo = makeRoundedBox(L.bodyW - 0.012 * S, L.bodyH - 0.012 * S, 0.014 * S, 0.005 * S, 1, 2.5);
  const gasketMesh = makeMesh('suitcase_center_gasket', gasketGeo, matTrim);
  gasketMesh.position.set(0, L.bodyCenterY, L.splitZ - 0.006 * S);
  animGroup.add(gasketMesh);
  gasketGeo.dispose();

  const innerW = L.bodyW - L.wallThick * 2.25;
  const innerH = L.bodyH - L.wallThick * 2.25;
  const innerBackZ = -L.bodyD * 0.5 + L.rearD * 0.24;

  const liningGeo = makeRoundedBox(innerW, innerH, 0.012 * S, 0.004 * S, 1, 2.4);
  const liningMesh = markNamedPart(makeMesh('interior_quilted_lining', liningGeo, matFabric));
  liningMesh.position.set(0, L.bodyCenterY, innerBackZ + 0.008 * S);
  animGroup.add(liningMesh);
  liningGeo.dispose();

  const strapZ = innerBackZ + 0.068 * S;
  makeStrutBetween(
    'interior_strap_diag_1',
    [-innerW * 0.42, L.bodyCenterY - innerH * 0.36, strapZ],
    [innerW * 0.42, L.bodyCenterY + innerH * 0.36, strapZ],
    0.007 * S, matTrim, { embed: 0.004 * S, radialSeg: 8, parent: animGroup }
  );
  makeStrutBetween(
    'interior_strap_diag_2',
    [-innerW * 0.42, L.bodyCenterY + innerH * 0.36, strapZ],
    [innerW * 0.42, L.bodyCenterY - innerH * 0.36, strapZ],
    0.007 * S, matTrim, { embed: 0.004 * S, radialSeg: 8, parent: animGroup }
  );

  const buckleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, 0.032 * S, 0.014 * S, 0.004 * S, 1, 2.8));
  const buckleMesh = makeMesh('interior_strap_buckle', buckleGeo, matMetal);
  buckleMesh.position.set(0, L.bodyCenterY, strapZ + 0.005 * S);
  animGroup.add(buckleMesh);
  buckleGeo.dispose();

  if (hasTravelStickers) {
    const cubeAGeo = makeRoundedBox(innerW * 0.86, innerH * 0.42, 0.056 * S, 0.014 * S, 2, 2.3);
    const cubeA = markNamedPart(makeMesh('interior_packing_cube_lower', cubeAGeo, matCubeA));
    cubeA.position.set(0, L.bodyCenterY - innerH * 0.22, innerBackZ + 0.040 * S);
    animGroup.add(cubeA);
    cubeAGeo.dispose();

    const cubeBGeo = makeRoundedBox(innerW * 0.78, innerH * 0.34, 0.050 * S, 0.014 * S, 2, 2.3);
    const cubeB = markNamedPart(makeMesh('interior_packing_cube_upper', cubeBGeo, matCubeB));
    cubeB.position.set(-0.012 * S, L.bodyCenterY + innerH * 0.22, innerBackZ + 0.038 * S);
    animGroup.add(cubeB);
    cubeBGeo.dispose();
  }

  // 3. Rear Shell Ribs, Corner Bumpers & Serial Plate (Back 3/4 Polish)
  const ribGeo = makeRoundedBox(L.bodyW * 0.82, 0.018 * S, 0.014 * S, 0.006 * S, 1, 2.4);
  for (const [ri, ryFrac] of [-0.36, -0.22, -0.08, 0.08, 0.22, 0.36].entries()) {
    const rMesh = makeMesh(`rear_shell_rib_${ri + 1}`, ribGeo, matShell);
    rMesh.position.set(0, L.bodyCenterY + L.bodyH * ryFrac, -L.bodyD * 0.5 - 0.004 * S);
    animGroup.add(rMesh);
  }

  const rearFootGeo = makeRoundedBox(0.032 * S, 0.022 * S, 0.016 * S, 0.006 * S, 1, 2.6);
  for (const sx of [-1, 1]) {
    for (const sy of [-1, 1]) {
      const rf = makeMesh(`rear_rest_stud_${sx > 0 ? 'l' : 'r'}_${sy > 0 ? 't' : 'b'}`, rearFootGeo, matTrim);
      rf.position.set(sx * (L.bodyW * 0.36), L.bodyCenterY + sy * (L.bodyH * 0.30), -L.bodyD * 0.5 - 0.007 * S);
      animGroup.add(rf);
    }
  }
  rearFootGeo.dispose();

  const matRearPlate = makeCanvasDecal('mat_suitcase_serial_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#2B313B';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#C4CED9';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#E8EEF5';
    ctx2d.font = 'bold 28px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('VOYAGER PRO · 042', w * 0.5, h * 0.5, w - 36);
  }, { width: 256, height: 96, roughness: 0.32, metalness: 0.45 });
  mountSurfaceDecal('rear_brand_plate', rearShellMesh, matRearPlate, [0.14 * S, 0.048 * S], {
    face: '-z',
    offsetUV: [0, 0.0],
    surfaceOffset: 0.005 * S,
    parent: animGroup
  });

  // 4. Corner Guards, Side Hinges, Carry Handles & TSA Smart Lock
  const cornerGuardGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.068 * S, 0.056 * S, 0.014 * S, 2, 2.5));
  const rivetGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);

  for (const sx of [-1, 1]) {
    for (const sy of [-1, 1]) {
      const cTag = `${sx > 0 ? 'l' : 'r'}_${sy > 0 ? 't' : 'b'}`;
      const guard = makeMesh(`rear_corner_guard_${cTag}`, cornerGuardGeo, matMetal);
      guard.position.set(
        sx * (L.bodyW * 0.5 - 0.026 * S),
        L.bodyCenterY + sy * (L.bodyH * 0.5 - 0.026 * S),
        -L.bodyD * 0.5 + 0.020 * S
      );
      animGroup.add(guard);

      const riv = makeMesh(`rear_corner_rivet_${cTag}`, rivetGeo, matMetal);
      riv.position.set(
        sx * (L.bodyW * 0.5 - 0.022 * S),
        L.bodyCenterY + sy * (L.bodyH * 0.5 - 0.022 * S),
        -L.bodyD * 0.5 - 0.008 * S
      );
      animGroup.add(riv);
    }
  }

  // Top Carry Handle (with optional leather luggage tag)
  const topHandleGeo = makeTaperedTube([
    [-L.topHandleHalfW, 0, 0],
    [-L.topHandleHalfW * 0.85, L.topHandleH, 0],
    [0, L.topHandleH * 1.08, 0],
    [L.topHandleHalfW * 0.85, L.topHandleH, 0],
    [L.topHandleHalfW, 0, 0]
  ], 0.012 * S, 14, 8, { profile: 'strap', aspect: 1.45, normalHint: [0, 0, 1] });
  const topHandleMesh = markNamedPart(makeMesh('top_carry_handle', topHandleGeo, matLeather));
  topHandleMesh.position.set(0, L.bodyTopY - 0.004 * S, L.rearCenterZ + 0.032 * S);
  animGroup.add(topHandleMesh);
  topHandleGeo.dispose();

  const escutcheonGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.028 * S, 0.016 * S, 0.026 * S, 0.005 * S, 1, 2.8));
  for (const sx of [-1, 1]) {
    const esc = makeMesh(`top_handle_mount_${sx > 0 ? 'l' : 'r'}`, escutcheonGeo, matMetal);
    esc.position.set(sx * L.topHandleHalfW, L.bodyTopY + 0.004 * S, L.rearCenterZ + 0.032 * S);
    animGroup.add(esc);
  }

  if (hasTravelStickers) {
    const tagGeo = makeBeveledExtrude([
      [-0.022 * S, 0.036 * S],
      [0.022 * S, 0.036 * S],
      [0.024 * S, -0.028 * S],
      [0, -0.044 * S],
      [-0.024 * S, -0.028 * S]
    ], 0.008 * S, 0.003 * S, { axis: 'z', cornerRadius: 0.005 * S, bevelSegments: 1 });
    const tagMesh = markNamedPart(makeMesh('leather_luggage_tag', tagGeo, matLeather));
    tagMesh.position.set(L.topHandleHalfW * 0.72, L.bodyTopY - 0.014 * S, L.bodyD * 0.5 + 0.012 * S);
    tagMesh.rotation.set(0.14, 0.12, -0.18);
    animGroup.add(tagMesh);
    tagGeo.dispose();

    makeStrutBetween(
      'luggage_tag_strap',
      [L.topHandleHalfW * 0.65, L.bodyTopY + L.topHandleH * 0.88, L.rearCenterZ + 0.036 * S],
      [L.topHandleHalfW * 0.72, L.bodyTopY + 0.022 * S, L.bodyD * 0.5 + 0.012 * S],
      0.0035 * S, matLeather, { embed: 0.004 * S, radialSeg: 6, parent: animGroup }
    );
  }

  // Side Carry Handle (+X right flank) & TSA Smart Lock
  const sideHandleGeo = makeTaperedTube([
    [0, -0.058 * S, 0],
    [0.032 * S, -0.046 * S, 0],
    [0.036 * S, 0, 0],
    [0.032 * S, 0.046 * S, 0],
    [0, 0.058 * S, 0]
  ], 0.011 * S, 12, 8, { profile: 'strap', aspect: 1.4, normalHint: [0, 0, 1] });
  const sideHandle = markNamedPart(makeMesh('side_carry_handle', sideHandleGeo, matLeather));
  sideHandle.position.set(L.bodyW * 0.5 - 0.004 * S, L.bodyCenterY - 0.02 * S, L.rearCenterZ + 0.010 * S);
  animGroup.add(sideHandle);
  sideHandleGeo.dispose();

  const tsaBodyGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.020 * S, 0.095 * S, 0.044 * S, 0.006 * S, 1, 2.8));
  const tsaBody = markNamedPart(makeMesh('tsa_smart_lock', tsaBodyGeo, matTrim));
  tsaBody.position.set(L.bodyW * 0.5 + 0.006 * S, L.bodyCenterY + L.bodyH * 0.24, L.splitZ - 0.012 * S);
  animGroup.add(tsaBody);
  tsaBodyGeo.dispose();

  const tsaLatchGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.012 * S, 0.038 * S, 0.024 * S, 0.004 * S, 1, 2.8));
  const tsaLatch = makeMesh('tsa_lock_latch', tsaLatchGeo, matMetal);
  tsaLatch.position.set(L.bodyW * 0.5 + 0.016 * S, L.bodyCenterY + L.bodyH * 0.26, L.splitZ - 0.012 * S);
  animGroup.add(tsaLatch);
  tsaLatchGeo.dispose();

  const ledStripGeo = makeRoundedBox(0.008 * S, 0.028 * S, 0.016 * S, 0.003 * S, 1, 2.4);
  const ledStrip = markNamedPart(makeMesh('tsa_status_led', ledStripGeo, matLed, false));
  ledStrip.position.set(L.bodyW * 0.5 + 0.016 * S, L.bodyCenterY + L.bodyH * 0.19, L.splitZ - 0.012 * S);
  animGroup.add(ledStrip);
  ledStripGeo.dispose();

  // Left Spine Hinge Knuckles (-X flank)
  const hingeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.018 * S, 0.048 * S, 0.026 * S, 0.006 * S, 1, 2.6));
  for (const [hi, hyFrac] of [-0.28, 0.28].entries()) {
    const hinge = makeMesh(`clamshell_hinge_${hi + 1}`, hingeGeo, matMetal);
    hinge.position.set(-L.bodyW * 0.5 - 0.005 * S, L.bodyCenterY + L.bodyH * hyFrac, L.splitZ);
    animGroup.add(hinge);
  }
  hingeGeo.dispose();

  // 5. Telescoping Pull Handle (Prismatic Slide Pivot)
  const handleBayGeo = makeRoundedBox(L.handleHalfSpan * 2.45, 0.020 * S, 0.042 * S, 0.006 * S, 1, 2.6);
  const handleBay = markNamedPart(makeMesh('telescoping_handle_bay', handleBayGeo, matTrim));
  handleBay.position.set(0, L.bodyTopY + 0.003 * S, L.handleZ);
  animGroup.add(handleBay);
  handleBayGeo.dispose();

  const handleSlidePivot = markNamedPart(mountPivotAtLocal('handle_slide_pivot', animGroup, [0, L.bodyTopY, L.handleZ], {
    role: 'handle_extension',
    kind: 'prismatic_slide',
    axes: ['y'],
    limitsMeters: { y: [0, L.handleTravel] },
    defaultOpenRatio: handleExtend
  }));
  const handleOffset = makeOffsetGroup(handleSlidePivot, 'handle_slide_offset', {
    pos: [0, handleExtend * L.handleTravel, 0]
  });

  const barLen = L.handleTravel + 0.06 * S;
  for (const sx of [-1, 1]) {
    makeStrutBetween(
      `telescoping_tube_${sx > 0 ? 'l' : 'r'}`,
      [sx * L.handleHalfSpan, -barLen + 0.035 * S, 0],
      [sx * L.handleHalfSpan, 0.042 * S, 0],
      L.rTube, matMetal, { embed: 0.004 * S, radialSeg: 10, parent: handleOffset }
    );
  }

  const gripGeo = makeRoundedBox(L.handleHalfSpan * 2.24, 0.032 * S, 0.028 * S, 0.011 * S, 2, 2.3);
  const gripMesh = markNamedPart(makeMesh('telescoping_handle_grip', gripGeo, matTrim));
  gripMesh.position.set(0, 0.048 * S, 0);
  handleOffset.add(gripMesh);
  gripGeo.dispose();

  const releaseBtnGeo = makeRoundedBox(0.046 * S, 0.010 * S, 0.014 * S, 0.003 * S, 1, 2.6);
  const releaseBtn = makeMesh('handle_release_button', releaseBtnGeo, matMetal);
  releaseBtn.position.set(0, 0.064 * S, 0);
  handleOffset.add(releaseBtn);
  releaseBtnGeo.dispose();

  // 6. Articulated Front Clamshell Lid (door_l_pivot on -X spine)
  const doorLPivot = markNamedPart(mountPivotAtLocal('door_l_pivot', animGroup, [-L.bodyW * 0.5, L.bodyCenterY, L.splitZ], {
    role: 'clamshell_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-105, 0] },
    defaultOpenRatio: openAmount
  }));
  const doorOffset = makeOffsetGroup(doorLPivot, 'door_l_open_offset', {
    rot: [0, -openAmount * 1.48, 0]
  });

  const frontShellGeo = makeRecessedPanel(
    L.bodyW, L.bodyH, L.frontD,
    L.wallThick, L.frontD * 0.74, 0.020 * S,
    { upAxis: '-z' }
  );
  const frontShellMesh = markNamedPart(makeMesh('suitcase_front_shell', frontShellGeo, matShell));
  frontShellMesh.position.set(L.bodyW * 0.5, 0, L.frontLocalCenterZ);
  doorOffset.add(frontShellMesh);
  frontShellGeo.dispose();

  const frontInnerDividerGeo = makeRoundedBox(innerW * 0.94, innerH * 0.94, 0.010 * S, 0.004 * S, 1, 2.4);
  const frontInnerDivider = makeMesh('front_shell_mesh_divider', frontInnerDividerGeo, matFabric);
  frontInnerDivider.position.set(L.bodyW * 0.5, 0, L.frontLocalCenterZ + L.frontD * 0.22);
  doorOffset.add(frontInnerDivider);
  frontInnerDividerGeo.dispose();

  // Front Shell Polycarbonate Ribs (leaving clean mid-upper band for travel decals)
  for (const [fi, fyFrac] of [-0.36, -0.24, -0.12, 0.36].entries()) {
    const fRib = makeMesh(`front_shell_rib_${fi + 1}`, ribGeo, matShell);
    fRib.position.set(L.bodyW * 0.5, L.bodyH * fyFrac, L.frontLocalCenterZ + L.frontD * 0.5 + 0.004 * S);
    doorOffset.add(fRib);
  }
  ribGeo.dispose();

  // Front Corner Bumpers & Rivets
  for (const sx of [-1, 1]) {
    for (const sy of [-1, 1]) {
      const fTag = `${sx > 0 ? 'l' : 'r'}_${sy > 0 ? 't' : 'b'}`;
      const fGuard = makeMesh(`front_corner_guard_${fTag}`, cornerGuardGeo, matMetal);
      fGuard.position.set(
        L.bodyW * 0.5 + sx * (L.bodyW * 0.5 - 0.026 * S),
        sy * (L.bodyH * 0.5 - 0.026 * S),
        L.frontLocalCenterZ + L.frontD * 0.5 - 0.020 * S
      );
      doorOffset.add(fGuard);

      const fRiv = makeMesh(`front_corner_rivet_${fTag}`, rivetGeo, matMetal);
      fRiv.position.set(
        L.bodyW * 0.5 + sx * (L.bodyW * 0.5 - 0.022 * S),
        sy * (L.bodyH * 0.5 - 0.022 * S),
        L.frontLocalCenterZ + L.frontD * 0.5 + 0.008 * S
      );
      doorOffset.add(fRiv);
    }
  }
  cornerGuardGeo.dispose();
  rivetGeo.dispose();
  escutcheonGeo.dispose();

  // Front Brand Emblem (Always Present)
  const matFrontBadge = makeCanvasDecal('mat_suitcase_front_badge', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#D4A85C';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#2E3440';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(6, 6, w - 12, h - 12);
    ctx2d.fillStyle = '#1E242B';
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('AERO·SHELL', w * 0.5, h * 0.5, w - 28);
  }, { width: 256, height: 80, roughness: 0.28, metalness: 0.52 });
  mountSurfaceDecal('front_brand_emblem', frontShellMesh, matFrontBadge, [0.11 * S, 0.036 * S], {
    face: '+z',
    offsetUV: [0, 0.145 * S],
    surfaceOffset: 0.005 * S,
    parent: doorOffset
  });

  // Travel Destination Stickers (Conditional on hasTravelStickers)
  if (hasTravelStickers) {
    const matStickerTyo = makeCanvasDecal('mat_sticker_tyo', (ctx2d, w, h) => {
      ctx2d.fillStyle = '#E84A5F';
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.strokeStyle = '#FFF6E5';
      ctx2d.lineWidth = 8;
      ctx2d.strokeRect(10, 10, w - 20, h - 20);
      ctx2d.fillStyle = '#FFF6E5';
      ctx2d.font = 'bold 54px sans-serif';
      ctx2d.textAlign = 'center';
      ctx2d.textBaseline = 'middle';
      ctx2d.fillText('TYO', w * 0.5, h * 0.42, w - 36);
      ctx2d.font = 'bold 22px sans-serif';
      ctx2d.fillText('TOKYO EXPRESS', w * 0.5, h * 0.74, w - 36);
    }, { width: 256, height: 160, roughness: 0.42, metalness: 0.02 });
    mountSurfaceDecal('sticker_tokyo', frontShellMesh, matStickerTyo, [0.115 * S, 0.072 * S], {
      face: '+z',
      offsetUV: [-0.075 * S, 0.048 * S],
      rollDeg: -8,
      surfaceOffset: 0.005 * S,
      parent: doorOffset
    });

    const matStickerKul = makeCanvasDecal('mat_sticker_kul', (ctx2d, w, h) => {
      ctx2d.fillStyle = '#2A9D8F';
      ctx2d.beginPath();
      ctx2d.arc(w * 0.5, h * 0.5, w * 0.46, 0, Math.PI * 2);
      ctx2d.fill();
      ctx2d.strokeStyle = '#F4D35E';
      ctx2d.lineWidth = 10;
      ctx2d.beginPath();
      ctx2d.arc(w * 0.5, h * 0.5, w * 0.40, 0, Math.PI * 2);
      ctx2d.stroke();
      ctx2d.fillStyle = '#FFF6E5';
      ctx2d.font = 'bold 58px sans-serif';
      ctx2d.textAlign = 'center';
      ctx2d.textBaseline = 'middle';
      ctx2d.fillText('KUL', w * 0.5, h * 0.46, w * 0.68);
      ctx2d.font = 'bold 20px sans-serif';
      ctx2d.fillText('GATE A12', w * 0.5, h * 0.70, w * 0.62);
    }, { width: 256, height: 256, clipCircle: true, roughness: 0.42, metalness: 0.02 });
    mountSurfaceDecal('sticker_kuala_lumpur', frontShellMesh, matStickerKul, [0.088 * S, 0.088 * S], {
      face: '+z',
      shape: 'circle',
      offsetUV: [0.072 * S, 0.036 * S],
      rollDeg: 10,
      surfaceOffset: 0.005 * S,
      parent: doorOffset
    });
  }

  // 7. Sockets & Analytical Collider
  addSocket('interior_socket', animGroup, [0, L.bodyCenterY, L.rearCenterZ + 0.02 * S], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', animGroup, [0, L.bodyTopY + 0.010 * S, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('handle_tag_slot', animGroup, [L.topHandleHalfW * 0.65, L.bodyTopY + L.topHandleH, L.rearCenterZ + 0.032 * S], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addAutoCollider(animGroup, {
    name: 'col_suitcase_body',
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