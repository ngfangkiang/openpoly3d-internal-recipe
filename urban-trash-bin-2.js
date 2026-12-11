// Asset: urban_trash_bin | Pack: destructible_debris | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: hinge_mechanism | Pivot: bottom-center

export const meta = {
  id: 'urban_trash_bin',
  name: 'Urban Trash Bin',
  pack: 'destructible_debris',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.48,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_container', 'destructible_prop', 'customizable_colorway'],
  sceneTags: ['urban', 'city', 'street', 'trash_bin', 'recycling', 'prop', 'debris'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside bin cavity for trash bags, loot drops, or hidden street pickups',
    top_stack: 'Top center of closed hood for stacking coffee cups, flyers, or small props',
    slot_1: 'Left-side utility mount for ashtray or small street accessories'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'civic_green',
      options: ['civic_green', 'metro_steel', 'hazard_amber']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    binHeight: {
      type: 'number',
      group: 'proportion',
      default: 1.02,
      min: 0.80,
      max: 1.25,
      step: 0.05
    },
    hasTrashBagAndAshtray: {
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
      label: 'Civic Park Bin',
      values: { colorway: 'civic_green', accentColor: '', binHeight: 1.02, hasTrashBagAndAshtray: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Metro Bin',
      values: { colorway: 'metro_steel', accentColor: '', binHeight: 0.80, hasTrashBagAndAshtray: false, openAmount: 0.0, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Heavy Industrial Bin',
      values: { colorway: 'hazard_amber', accentColor: '', binHeight: 1.25, hasTrashBagAndAshtray: true, openAmount: 0.6, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Smart Solar Night Bin',
      values: { colorway: 'metro_steel', accentColor: '#00E5FF', binHeight: 1.05, hasTrashBagAndAshtray: true, openAmount: 0.4, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Tall Clean Recycling Bin',
      values: { colorway: 'civic_green', accentColor: '#FF9E2C', binHeight: 1.15, hasTrashBagAndAshtray: false, openAmount: 0.2, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'urban_street_lamp',
    'city_fire_hydrant',
    'sidewalk_mail_box',
    'park_wooden_bench'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, rand,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeVaultedChestBox,
    makeBeveledExtrude, makeLatheProfile, makeSmoothBlob,
    bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['civic_green', 'metro_steel', 'hazard_amber'], 'civic_green');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const binHeight = clamp(options.binHeight, 0.80, 1.25, 1.02);
  const hasTrashBagAndAshtray = options.hasTrashBagAndAshtray !== undefined ? Boolean(options.hasTrashBagAndAshtray) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, binHeight, hasTrashBagAndAshtray, openAmount, nightMode, scale: scaleVal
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
    civic_green:  { body: '#3B7A57', trim: '#38404A', steel: '#B8C4D0', rubber: '#2B3038', bag: '#343A42', paper: '#E8DFCF', accent: '#3FB950' },
    metro_steel:  { body: '#5A6675', trim: '#2E3540', steel: '#C8D2DC', rubber: '#262B32', bag: '#2D343E', paper: '#EAE4D8', accent: '#00E5FF' },
    hazard_amber: { body: '#C98A2E', trim: '#363C44', steel: '#B2BECB', rubber: '#252930', bag: '#31373F', paper: '#E6DEC8', accent: '#FF9E2C' }
  };
  const pal = PALETTES[colorway] || PALETTES.civic_green;
  const ledHex = resolveHex(accentColor, pal.accent);

  const S = scaleVal;
  const baseW = 0.56 * S;
  const baseD = 0.48 * S;
  const footH = 0.020 * S;
  const plinthH = 0.056 * S;
  const bodyH = (binHeight * 0.68) * S;
  const collarH = 0.044 * S;
  const lidH = (binHeight * 0.14) * S;
  const archH = (binHeight * 0.11) * S;
  const bodyBaseY = footH + plinthH;
  const lidHingeY = bodyBaseY + bodyH + collarH * 0.55;
  const lidHingeZ = -baseD * 0.5;
  const rRivet = 0.0095 * S;
  const rAshtray = 0.048 * S;
  const rCan = 0.028 * S;
  const rHinge = 0.014 * S;
  const smooth = roleProfile.smoothness || 2.45;

  const L = strictLayout({
    S, baseW, baseD, footH, plinthH, bodyH, collarH, lidH, archH,
    bodyBaseY, lidHingeY, lidHingeZ, rRivet, rAshtray, rCan, rHinge, smooth
  });

  const matBody = makeMat('mat_bin_body', 'primary_surface', {
    color: pal.body, roughness: 0.44, metalness: 0.28, hdrMetalness: 0.52,
    microTexture: true, microKind: 'panel_lines', weathering: 'subtle'
  });
  const matTrim = makeMat('mat_bin_trim', 'secondary_trim', {
    color: pal.trim, roughness: 0.34, metalness: 0.52, hdrMetalness: 0.84,
    microTexture: true, microKind: 'metal', weathering: 'subtle'
  });
  const matSteel = makeMat('mat_bin_steel', 'metal_hardware', {
    color: pal.steel, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.92
  });
  const matRubber = makeMat('mat_bin_rubber', 'stone_mineral', {
    color: pal.rubber, roughness: 0.88, metalness: 0.02,
    microTexture: true, microKind: 'rubber'
  });
  const matBag = makeMat('mat_bin_bag', 'cloth_accent', {
    color: pal.bag, roughness: 0.74, metalness: 0.04,
    microTexture: true, microKind: 'cloth_fold'
  });
  const matPaper = makeMat('mat_bin_paper', 'cloth_accent', {
    color: pal.paper, roughness: 0.86, metalness: 0.02
  });
  const matLed = makeMat('mat_bin_led', 'emissive_core', {
    color: ledHex, roughness: 0.14, metalness: 0.16,
    emissive: ledHex, emissiveIntensity: nightMode ? 1.35 : 0.18,
    dayEmissive: ledHex, dayEmissiveIntensity: 0.18,
    nightEmissive: ledHex, nightEmissiveIntensity: 1.35,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.civic_green;
    const lHex = rHex(applied.accentColor, p.accent);
    if (matByName.mat_bin_body) matByName.mat_bin_body.color.set(p.body);
    if (matByName.mat_bin_trim) matByName.mat_bin_trim.color.set(p.trim);
    if (matByName.mat_bin_steel) matByName.mat_bin_steel.color.set(p.steel);
    if (matByName.mat_bin_rubber) matByName.mat_bin_rubber.color.set(p.rubber);
    if (matByName.mat_bin_bag) matByName.mat_bin_bag.color.set(p.bag);
    if (matByName.mat_bin_paper) matByName.mat_bin_paper.color.set(p.paper);
    if (matByName.mat_bin_led) {
      matByName.mat_bin_led.color.set(lHex);
      setDayEmissive(matByName.mat_bin_led, lHex, 0.18);
      setNightEmissive(matByName.mat_bin_led, lHex, 1.35);
    }
  });

  // 1. Floor-contact rubber pads & cast-iron anchor plinth
  const footGeo = makeRoundedBox(0.105 * S, L.footH, 0.095 * S, 0.008 * S, 1, L.smooth);
  const boltGeo = new THREE.CylinderGeometry(0.010 * S, 0.010 * S, 0.016 * S, 6);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
      const foot = makeMesh(`bin_foot_${tag}`, footGeo, matRubber);
      foot.position.set(sx * (L.baseW * 0.5 - 0.055 * S), L.footH * 0.5, sz * (L.baseD * 0.5 - 0.052 * S));
      animGroup.add(foot);

      const bolt = makeMesh(`bin_anchor_bolt_${tag}`, boltGeo, matSteel);
      bolt.position.set(sx * (L.baseW * 0.5 + 0.008 * S), L.footH + L.plinthH * 0.85, sz * (L.baseD * 0.5 - 0.045 * S));
      animGroup.add(bolt);
    }
  }
  footGeo.dispose();
  boltGeo.dispose();

  const plinthGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.baseW + 0.044 * S, L.plinthH, L.baseD + 0.040 * S, 0.012 * S, 2, L.smooth, 0.96));
  const plinthMesh = markNamedPart(makeMesh('bin_plinth', plinthGeo, matTrim));
  plinthMesh.position.set(0, L.footH + L.plinthH * 0.5, 0);
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  // 2. Hollow recessed bin body (+Y cavity, zero Z-fighting)
  const bodyGeo = makeRecessedPanel(L.baseW, L.bodyH, L.baseD, 0.040 * S, L.bodyH * 0.80, 0.016 * S, { upAxis: '+y' });
  const bodyMesh = markNamedPart(makeMesh('bin_body', bodyGeo, matBody));
  bodyMesh.position.set(0, L.bodyBaseY + L.bodyH * 0.5, 0);
  animGroup.add(bodyMesh);
  bodyGeo.dispose();

  // Lower rubber scuff bumper (stepped proud cleanly by 0.012*S)
  const bumperGeo = makeRoundedBox(L.baseW + 0.024 * S, 0.048 * S, L.baseD + 0.024 * S, 0.010 * S, 1, L.smooth);
  const bumperMesh = makeMesh('bin_bumper_band', bumperGeo, matRubber);
  bumperMesh.position.set(0, L.bodyBaseY + 0.042 * S, 0);
  animGroup.add(bumperMesh);
  bumperGeo.dispose();

  // Side and rear embossed vertical reinforcement ribs (4-view polish)
  const sideRibGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.016 * S, L.bodyH * 0.72, 0.036 * S, 0.006 * S, 1, L.smooth));
  for (const sx of [-1, 1]) {
    for (const [ri, rz] of [[1, -0.11 * S], [2, 0.0], [3, 0.11 * S]]) {
      const rib = makeMesh(`bin_side_rib_${sx > 0 ? 'l' : 'r'}_${ri}`, sideRibGeo, matTrim);
      rib.position.set(sx * (L.baseW * 0.5 + 0.005 * S), L.bodyBaseY + L.bodyH * 0.52, rz);
      animGroup.add(rib);
    }
  }
  sideRibGeo.dispose();

  const backRibGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.040 * S, L.bodyH * 0.74, 0.018 * S, 0.006 * S, 1, L.smooth));
  for (const [bi, bx] of [[1, -0.14 * S], [2, 0.0], [3, 0.14 * S]]) {
    const bRib = makeMesh(`bin_back_rib_${bi}`, backRibGeo, matTrim);
    bRib.position.set(bx, L.bodyBaseY + L.bodyH * 0.52, -(L.baseD * 0.5 + 0.006 * S));
    animGroup.add(bRib);
  }
  backRibGeo.dispose();

  // Rear service lock panel on -Z
  const backPanelGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.18 * S, 0.11 * S, 0.020 * S, 0.006 * S, 1, L.smooth));
  const backPanel = makeMesh('bin_back_service_panel', backPanelGeo, matSteel);
  backPanel.position.set(0, L.bodyBaseY + L.bodyH * 0.24, -(L.baseD * 0.5 + 0.008 * S));
  animGroup.add(backPanel);
  backPanelGeo.dispose();

  // Top rim collar rails (4 non-coplanar framing rails leaving hollow cavity unobstructed)
  const rimFBGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.baseW + 0.036 * S, L.collarH, 0.052 * S, 0.010 * S, 1, L.smooth));
  const rimLRGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.052 * S, L.collarH - 0.008 * S, L.baseD - 0.054 * S, 0.010 * S, 1, L.smooth));
  for (const sz of [-1, 1]) {
    const railFB = makeMesh(`bin_collar_${sz > 0 ? 'f' : 'b'}`, rimFBGeo, matTrim);
    railFB.position.set(0, L.bodyBaseY + L.bodyH + L.collarH * 0.35, sz * (L.baseD * 0.5 - 0.008 * S));
    animGroup.add(railFB);
  }
  for (const sx of [-1, 1]) {
    const railLR = makeMesh(`bin_collar_${sx > 0 ? 'l' : 'r'}`, rimLRGeo, matTrim);
    railLR.position.set(sx * (L.baseW * 0.5 - 0.008 * S), L.bodyBaseY + L.bodyH + L.collarH * 0.35, 0);
    animGroup.add(railLR);
  }
  rimFBGeo.dispose();
  rimLRGeo.dispose();

  // Front smart-sensor bezel + localized fill-level LED bar (day/night affordance)
  const sensorBezelGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.20 * S, 0.044 * S, 0.024 * S, 0.008 * S, 1, L.smooth));
  const sensorBezel = markNamedPart(makeMesh('bin_sensor_bezel', sensorBezelGeo, matTrim));
  sensorBezel.position.set(0, L.bodyBaseY + L.bodyH - 0.055 * S, L.baseD * 0.5 + 0.010 * S);
  animGroup.add(sensorBezel);
  sensorBezelGeo.dispose();

  const ledGeo = makeRoundedBox(0.13 * S, 0.014 * S, 0.012 * S, 0.004 * S, 1, 2.2);
  const ledMesh = markNamedPart(makeMesh('bin_status_led', ledGeo, matLed, false));
  ledMesh.position.set(0, L.bodyBaseY + L.bodyH - 0.055 * S, L.baseD * 0.5 + 0.020 * S);
  animGroup.add(ledMesh);
  ledGeo.dispose();

  // Front civic waste / recycling stencil decal
  const matFrontDecal = makeCanvasDecal('mat_bin_front_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#242B33';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#E8EEF2';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = '#E8EEF2';
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.38, 42, 0, Math.PI * 2);
    ctx2d.lineWidth = 10;
    ctx2d.stroke();
    ctx2d.fillStyle = '#3FB950';
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.5, h * 0.24);
    ctx2d.lineTo(w * 0.62, h * 0.46);
    ctx2d.lineTo(w * 0.38, h * 0.46);
    ctx2d.closePath();
    ctx2d.fill();
    ctx2d.fillStyle = '#F2F5F8';
    ctx2d.font = 'bold 28px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('KEEP CLEAN', w * 0.5, h * 0.72, w - 36);
    ctx2d.fillStyle = '#FF9E2C';
    ctx2d.fillRect(22, h - 34, w - 44, 14);
  }, { width: 256, height: 256, roughness: 0.42, metalness: 0.12 });

  mountSurfaceDecal('bin_front_decal', bodyMesh, matFrontDecal, [0.28 * S, 0.28 * S], {
    face: '+z',
    offsetUV: [0, -0.04 * S],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // Right-side service grip handle (-X)
  const gripBracketGeo = makeRoundedBox(0.030 * S, 0.022 * S, 0.022 * S, 0.005 * S, 1, L.smooth);
  for (const [gi, gz] of [[1, -0.075 * S], [2, 0.075 * S]]) {
    const br = makeMesh(`bin_handle_mount_${gi}`, gripBracketGeo, matTrim);
    br.position.set(-(L.baseW * 0.5 + 0.010 * S), L.bodyBaseY + L.bodyH * 0.72, gz);
    animGroup.add(br);
  }
  gripBracketGeo.dispose();
  makeStrutBetween(
    'bin_side_handle_bar',
    [-(L.baseW * 0.5 + 0.024 * S), L.bodyBaseY + L.bodyH * 0.72, -0.078 * S],
    [-(L.baseW * 0.5 + 0.024 * S), L.bodyBaseY + L.bodyH * 0.72, 0.078 * S],
    0.010 * S,
    matSteel,
    { embed: 0.008 * S, radialSeg: 8, parent: animGroup }
  );

  // 3. Optional structure knob: interior knotted trash bag + litter + asymmetric left-side ashtray canister
  if (hasTrashBagAndAshtray) {
    const bagGeo = makeSmoothBlob(L.baseW * 0.30, {
      wSeg: 12, hSeg: 9, amp: 0.09, freq: 3.2, scaleX: 1.05, scaleY: 0.78, scaleZ: 0.90, seed: 11
    });
    const bagMesh = markNamedPart(makeMesh('bin_trash_bag', bagGeo, matBag));
    bagMesh.position.set(0, L.bodyBaseY + L.bodyH * 0.62, 0);
    animGroup.add(bagMesh);
    bagGeo.dispose();

    const knotGeo = makeSmoothBlob(0.042 * S, {
      wSeg: 8, hSeg: 6, amp: 0.14, freq: 3.6, scaleX: 1.15, scaleY: 0.85, scaleZ: 0.95, seed: 23
    });
    const knotMesh = makeMesh('bin_bag_knot', knotGeo, matBag);
    knotMesh.position.set(0.02 * S, L.bodyBaseY + L.bodyH * 0.88, -0.01 * S);
    animGroup.add(knotMesh);
    knotGeo.dispose();

    // Watertight lathe soda can tucked inside cavity
    const canH = 0.095 * S;
    const canGeo = makeLatheProfile([
      [0, 0],
      [L.rCan * 0.86, 0],
      [L.rCan, 0.010 * S],
      [L.rCan, canH - 0.012 * S],
      [L.rCan * 0.84, canH],
      [0, canH]
    ], 12);
    const canMesh = makeMesh('bin_litter_can', canGeo, matSteel);
    canMesh.position.set(-0.08 * S, L.bodyBaseY + L.bodyH * 0.78, 0.05 * S);
    canMesh.rotation.set(0.45, 0.3, -0.52);
    animGroup.add(canMesh);
    canGeo.dispose();

    // Crumpled paper balls inside bin cavity
    const paperGeo = makeSmoothBlob(0.032 * S, { wSeg: 8, hSeg: 6, amp: 0.18, freq: 4.2, seed: 31 });
    for (const [pi, px, py, pz] of [[1, 0.09, 0.84, 0.05], [2, -0.02, 0.86, -0.06]]) {
      const pBall = makeMesh(`bin_litter_paper_${pi}`, paperGeo, matPaper);
      pBall.position.set(px * S, L.bodyBaseY + L.bodyH * py, pz * S);
      pBall.rotation.set(rand() * 0.5, rand() * 1.2, rand() * 0.5);
      animGroup.add(pBall);
    }
    paperGeo.dispose();

    // Asymmetric left-side (+X) mounted cigarette/ashtray canister
    const ashX = L.baseW * 0.5 + L.rAshtray + 0.026 * S;
    const ashY = L.bodyBaseY + L.bodyH * 0.68;
    const ashH = 0.16 * S;
    const ashGeo = makeLatheProfile([
      [0, 0],
      [L.rAshtray * 0.78, 0],
      [L.rAshtray, 0.014 * S],
      [L.rAshtray, ashH - 0.012 * S],
      [L.rAshtray * 1.08, ashH],
      [0, ashH]
    ], 14);
    const ashMesh = markNamedPart(makeMesh('bin_side_ashtray', ashGeo, matSteel));
    ashMesh.position.set(ashX, ashY - ashH * 0.5, 0);
    animGroup.add(ashMesh);
    ashGeo.dispose();

    const ashRimGeo = makeRoundedBox(L.rAshtray * 1.5, 0.014 * S, L.rAshtray * 1.5, 0.005 * S, 1, 2.2);
    const ashRim = makeMesh('bin_ashtray_grate', ashRimGeo, matTrim);
    ashRim.position.set(ashX, ashY + ashH * 0.5 + 0.005 * S, 0);
    animGroup.add(ashRim);
    ashRimGeo.dispose();

    for (const [bi, byOff] of [[1, 0.042 * S], [2, -0.042 * S]]) {
      makeStrutBetween(
        `bin_ashtray_bracket_${bi}`,
        [L.baseW * 0.5 - 0.010 * S, ashY + byOff, 0],
        [ashX - L.rAshtray * 0.65, ashY + byOff, 0],
        0.011 * S,
        matTrim,
        { embed: 0.014 * S, radialSeg: 8, parent: animGroup }
      );
    }
  }

  // 4. Rear hinge knuckles bridging body to lid_pivot
  const knuckleGeo = new THREE.CylinderGeometry(L.rHinge, L.rHinge, 0.056 * S, 10);
  for (const [ki, kx] of [[1, -L.baseW * 0.30], [2, L.baseW * 0.30]]) {
    const kn = makeMesh(`bin_hinge_knuckle_${ki}`, knuckleGeo, matSteel);
    kn.rotation.z = Math.PI / 2;
    kn.position.set(kx, L.lidHingeY, L.lidHingeZ);
    animGroup.add(kn);
  }
  knuckleGeo.dispose();

  // 5. Articulated hinged vaulted hood (Zeroed Rest Pose on lid_pivot)
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.lidHingeY, L.lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-95, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.45, 0, 0] });

  const lidGeo = makeVaultedChestBox(L.baseW * 1.02, L.baseW * 0.94, L.lidH, L.baseD * 1.02, L.baseD * 0.94, L.archH, {
    hollow: true, wallThickness: 0.032 * S
  });
  const lidMesh = markNamedPart(makeMesh('bin_lid_hood', lidGeo, matBody));
  lidMesh.position.set(0, L.lidH * 0.5, L.baseD * 0.5);
  lidOffset.add(lidMesh);
  lidGeo.dispose();

  const strapGeo = bakeConvexEdgeHighlight(makeVaultedChestBox(
    0.052 * S, 0.056 * S, L.lidH + 0.014 * S, L.baseD * 1.02 + 0.020 * S, L.baseD * 0.94 + 0.020 * S, L.archH + 0.012 * S,
    { hollow: true, wallThickness: 0.022 * S }
  ));
  for (const [si, sx] of [[1, -L.baseW * 0.29], [2, L.baseW * 0.29]]) {
    const strap = makeMesh(`bin_lid_strap_${si}`, strapGeo, matTrim);
    strap.position.set(sx, L.lidH * 0.5, L.baseD * 0.5);
    lidOffset.add(strap);
  }
  strapGeo.dispose();

  // Front push-flap bezel & brushed steel pull handle on hood
  const flapGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.14 * S, 0.044 * S], [0.14 * S, 0.044 * S], [0.13 * S, -0.044 * S], [-0.13 * S, -0.044 * S]],
    0.022 * S, 0.006 * S, { axis: 'z', cornerRadius: 0.010 * S, bevelSegments: 1 }
  ));
  const flapMesh = markNamedPart(makeMesh('bin_lid_push_flap', flapGeo, matSteel));
  flapMesh.position.set(0, L.lidH * 0.54, L.baseD + 0.010 * S);
  lidOffset.add(flapMesh);
  flapGeo.dispose();

  const handleBarGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.16 * S, 0.018 * S, 0.028 * S, 0.006 * S, 1, L.smooth));
  const handleBar = markNamedPart(makeMesh('bin_lid_handle', handleBarGeo, matTrim));
  handleBar.position.set(0, L.lidH * 0.24, L.baseD + 0.024 * S);
  lidOffset.add(handleBar);
  handleBarGeo.dispose();

  // Top-down detail: recessed solar smart-cap & domed corner rivets
  const solarCapGeo = makeRecessedPanel(0.24 * S, 0.022 * S, 0.16 * S, 0.018 * S, 0.009 * S, 0.005 * S, { upAxis: '+y' });
  const solarCap = markNamedPart(makeMesh('bin_solar_cap', solarCapGeo, matTrim));
  solarCap.position.set(0, L.lidH + L.archH + 0.006 * S, L.baseD * 0.5);
  lidOffset.add(solarCap);
  solarCapGeo.dispose();

  const rivetGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const rv = makeMesh(`bin_lid_rivet_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, rivetGeo, matSteel);
      rv.position.set(sx * (L.baseW * 0.42), L.lidH * 0.22, L.baseD * 0.5 + sz * (L.baseD * 0.48));
      lidOffset.add(rv);
    }
  }
  rivetGeo.dispose();

  // 6. Standard sockets & analytical collider
  addSocket('interior_socket', animGroup, [0, L.bodyBaseY + L.bodyH * 0.58, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', lidOffset, [0, L.lidH + L.archH + 0.018 * S, L.baseD * 0.5], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', animGroup, [L.baseW * 0.5 + 0.075 * S, L.bodyBaseY + L.bodyH * 0.68, 0], [0, Math.PI / 2, 0], {
    accepts: ['prop_small', 'vfx_status']
  });

  addAutoCollider(animGroup, {
    name: 'col_urban_trash_bin',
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