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
    clearanceRadius: 0.55,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_container', 'destructible_prop', 'customizable_colorway'],
  sceneTags: ['urban', 'city', 'street', 'trash', 'bin', 'prop', 'sidewalk', 'recycling'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 24, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside hollow bin cavity for discarded items, loot drops, or odor/fly VFX',
    top_stack: 'Top crown of hinged lid for placing coffee cups, flyers, or small street props'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'metro_green',
      options: ['metro_green', 'civic_blue', 'steel_charcoal']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    binHeight: {
      type: 'number',
      group: 'proportion',
      default: 0.98,
      min: 0.85,
      max: 1.18,
      step: 0.05
    },
    hasSideCanister: {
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
      max: 1.30,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Metro Sidewalk Bin',
      values: { colorway: 'metro_green', accentColor: '', binHeight: 0.98, hasSideCanister: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Alley Bin',
      values: { colorway: 'steel_charcoal', accentColor: '', binHeight: 0.85, hasSideCanister: false, openAmount: 0.0, nightMode: false, scale: 0.8 }
    },
    grand_max: {
      label: 'Grand Civic Compactor',
      values: { colorway: 'civic_blue', accentColor: '', binHeight: 1.15, hasSideCanister: true, openAmount: 0.7, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Night Smart Bin',
      values: { colorway: 'steel_charcoal', accentColor: '#00E5FF', binHeight: 1.00, hasSideCanister: true, openAmount: 0.4, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Tall Recycling Bin',
      values: { colorway: 'civic_blue', accentColor: '#FF9E2C', binHeight: 1.08, hasSideCanister: false, openAmount: 0.5, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'street_fire_hydrant',
    'sidewalk_newspaper_box',
    'alley_dumpster_bin',
    'urban_traffic_cone'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeVaultedChestBox,
    makeBeveledExtrude, makeLatheProfile, makeSmoothBlob, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['metro_green', 'civic_blue', 'steel_charcoal'], 'metro_green');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const binHeight = clamp(options.binHeight, 0.85, 1.18, 0.98);
  const hasSideCanister = options.hasSideCanister !== undefined ? Boolean(options.hasSideCanister) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.30, 1.0);

  setAppliedOptions({
    colorway, accentColor, binHeight, hasSideCanister, openAmount, nightMode, scale: scaleVal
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
    metro_green:    { body: '#2E6F4E', trim: '#2E343D', steel: '#B8C4D0', rubber: '#262B33', liner: '#383E47', led: '#3FB950', badge: '#E6F4EA' },
    civic_blue:     { body: '#2F6FD6', trim: '#2A3342', steel: '#C2CDD8', rubber: '#232830', liner: '#323A46', led: '#00E5FF', badge: '#EAF3FF' },
    steel_charcoal: { body: '#525964', trim: '#2B3038', steel: '#B4C0CC', rubber: '#1F242B', liner: '#3A404A', led: '#FF9E2C', badge: '#FFF4E0' }
  };
  const pal = PALETTES[colorway] || PALETTES.metro_green;
  const ledHex = resolveHex(accentColor, pal.led);

  const S = scaleVal;
  const totalH = binHeight * S;
  const footH = 0.026 * S;
  const plinthH = 0.068 * S;
  const bodyBaseY = footH + plinthH;
  const lidH = 0.135 * S;
  const archH = 0.095 * S;
  const bodyH = Math.max(0.46 * S, totalH - bodyBaseY - lidH - archH);
  const bodyW = 0.50 * S;
  const bodyD = 0.44 * S;
  const wallT = 0.036 * S;
  const cavityDepth = bodyH * 0.76;
  const lidHingeY = bodyBaseY + bodyH;
  const lidHingeZ = -bodyD * 0.5;
  const rCanister = 0.056 * S;
  const canisterH = bodyH * 0.52;
  const canisterGap = 0.034 * S;
  const smooth = clamp(roleProfile.smoothness, 2.25, 2.65, 2.45);

  const L = strictLayout({
    S, totalH, footH, plinthH, bodyBaseY, lidH, archH,
    bodyH, bodyW, bodyD, wallT, cavityDepth, lidHingeY, lidHingeZ,
    rCanister, canisterH, canisterGap, smooth, hasSideCanister
  });

  const matBody = makeMat('mat_bin_body', 'primary_surface', {
    color: pal.body, roughness: 0.44, metalness: 0.22, hdrMetalness: 0.46,
    microTexture: true, microKind: 'panel_lines', weathering: 'subtle'
  });
  const matTrim = makeMat('mat_bin_trim', 'secondary_trim', {
    color: pal.trim, roughness: 0.68, metalness: 0.34, hdrMetalness: 0.64,
    microTexture: true, microKind: 'metal', weathering: 'subtle'
  });
  const matSteel = makeMat('mat_bin_steel', 'metal_hardware', {
    color: pal.steel, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matRubber = makeMat('mat_bin_rubber', 'cloth_accent', {
    color: pal.rubber, roughness: 0.88, metalness: 0.02,
    microTexture: true, microKind: 'rubber'
  });
  const matLiner = makeMat('mat_bin_liner', 'cloth_accent', {
    color: pal.liner, roughness: 0.54, metalness: 0.04,
    microTexture: true, microKind: 'cloth_fold'
  });
  const matPaper = makeMat('mat_bin_paper', 'secondary_trim', {
    color: '#F4EDE1', roughness: 0.84, metalness: 0.0
  });
  const matCupAccent = makeMat('mat_bin_cup_accent', 'cloth_accent', {
    color: '#C93B4B', roughness: 0.52, metalness: 0.04
  });
  const matSolar = makeMat('mat_bin_solar', 'glass_clear', {
    color: '#1A2D4A', roughness: 0.14, metalness: 0.38, hdrMetalness: 0.62
  });
  const matLed = makeMat('mat_bin_led', 'emissive_core', {
    color: ledHex, roughness: 0.14, metalness: 0.12,
    emissive: ledHex, emissiveIntensity: nightMode ? 1.45 : 0.18,
    dayEmissive: ledHex, dayEmissiveIntensity: 0.18,
    nightEmissive: ledHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.metro_green;
    const lHex = rHex(applied.accentColor, p.led);
    if (matByName.mat_bin_body) matByName.mat_bin_body.color.set(p.body);
    if (matByName.mat_bin_trim) matByName.mat_bin_trim.color.set(p.trim);
    if (matByName.mat_bin_steel) matByName.mat_bin_steel.color.set(p.steel);
    if (matByName.mat_bin_rubber) matByName.mat_bin_rubber.color.set(p.rubber);
    if (matByName.mat_bin_liner) matByName.mat_bin_liner.color.set(p.liner);
    if (matByName.mat_bin_led) {
      matByName.mat_bin_led.color.set(lHex);
      setDayEmissive(matByName.mat_bin_led, lHex, 0.18);
      setNightEmissive(matByName.mat_bin_led, lHex, 1.45);
    }
  });

  // Plinth and rubber leveling feet
  const footGeo = makeRoundedBox(0.088 * S, L.footH, 0.088 * S, 0.012 * S, 1, L.smooth);
  const boltGeo = new THREE.CylinderGeometry(0.009 * S, 0.009 * S, 0.014 * S, 8);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const foot = makeMesh(`bin_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matRubber);
      foot.position.set(sx * (L.bodyW * 0.5 - 0.042 * S), L.footH * 0.5, sz * (L.bodyD * 0.5 - 0.042 * S));
      animGroup.add(foot);

      const bolt = makeMesh(`bin_anchor_bolt_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, boltGeo, matSteel);
      bolt.position.set(sx * (L.bodyW * 0.5 + 0.006 * S), L.footH + L.plinthH + 0.004 * S, sz * (L.bodyD * 0.5 + 0.006 * S));
      animGroup.add(bolt);
    }
  }
  footGeo.dispose();
  boltGeo.dispose();

  const plinthGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bodyW + 0.048 * S, L.plinthH, L.bodyD + 0.048 * S, 0.016 * S, 2, L.smooth, 0.96));
  const plinthMesh = markNamedPart(makeMesh('bin_plinth', plinthGeo, matTrim));
  plinthMesh.position.set(0, L.footH + L.plinthH * 0.5, 0);
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  // Hollow main body shell (+Y upward cavity)
  const bodyGeo = makeRecessedPanel(L.bodyW, L.bodyH, L.bodyD, L.wallT, L.cavityDepth, 0.018 * S, { upAxis: '+y' });
  const bodyMesh = markNamedPart(makeMesh('bin_body', bodyGeo, matBody));
  bodyMesh.position.set(0, L.bodyBaseY + L.bodyH * 0.5, 0);
  animGroup.add(bodyMesh);
  bodyGeo.dispose();

  // Structural horizontal bumper collars and vertical corner ribs
  const bandGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bodyW + 0.022 * S, 0.030 * S, L.bodyD + 0.022 * S, 0.010 * S, 1, L.smooth));
  for (const [bName, yFrac] of [['bot', 0.14], ['mid', 0.52], ['top', 0.92]]) {
    const band = makeMesh(`bin_band_${bName}`, bandGeo, matTrim);
    band.position.set(0, L.bodyBaseY + L.bodyH * yFrac, 0);
    animGroup.add(band);
  }
  bandGeo.dispose();

  const cornerStripGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.034 * S, L.bodyH - 0.024 * S, 0.034 * S, 0.009 * S, 1, L.smooth));
  const rivetGeo = new THREE.SphereGeometry(0.0085 * S, 8, 6);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const strip = makeMesh(`bin_corner_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, cornerStripGeo, matTrim);
      strip.position.set(sx * (L.bodyW * 0.5 - 0.004 * S), L.bodyBaseY + L.bodyH * 0.5, sz * (L.bodyD * 0.5 - 0.004 * S));
      animGroup.add(strip);

      const rivet = makeMesh(`bin_rivet_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, rivetGeo, matSteel);
      rivet.position.set(sx * (L.bodyW * 0.5 - 0.004 * S), L.bodyBaseY + L.bodyH * 0.92, sz * (L.bodyD * 0.5 + 0.012 * S));
      animGroup.add(rivet);
    }
  }
  cornerStripGeo.dispose();
  rivetGeo.dispose();

  // Front service lock latch & back service access frame (back_34 polish)
  const backDoorGeo = makeRecessedPanel(L.bodyW * 0.66, L.bodyH * 0.56, 0.024 * S, 0.024 * S, 0.010 * S, 0.006 * S, { upAxis: '-z' });
  const backDoorMesh = markNamedPart(makeMesh('bin_back_service_door', backDoorGeo, matTrim));
  backDoorMesh.position.set(0, L.bodyBaseY + L.bodyH * 0.44, -L.bodyD * 0.5 - 0.006 * S);
  animGroup.add(backDoorMesh);
  backDoorGeo.dispose();

  const backLatchGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.034 * S, 0.052 * S, 0.018 * S, 0.006 * S, 1, L.smooth));
  const backLatch = makeMesh('bin_back_latch', backLatchGeo, matSteel);
  backLatch.position.set(L.bodyW * 0.22, L.bodyBaseY + L.bodyH * 0.50, -L.bodyD * 0.5 - 0.018 * S);
  animGroup.add(backLatch);
  backLatchGeo.dispose();

  // Rear hinge knuckles bridging body to lid hinge axis
  const knuckleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.042 * S, 0.036 * S, 0.009 * S, 1, L.smooth));
  for (const sx of [-1, 1]) {
    const knuckle = makeMesh(`bin_hinge_knuckle_${sx > 0 ? 'l' : 'r'}`, knuckleGeo, matSteel);
    knuckle.position.set(sx * (L.bodyW * 0.30), L.lidHingeY - 0.008 * S, L.lidHingeZ - 0.008 * S);
    animGroup.add(knuckle);
  }
  knuckleGeo.dispose();

  // Front foot pedal (articulated rigid pivot)
  const pedalPivot = markNamedPart(mountPivotAtLocal('pedal_pivot', animGroup, [0, L.footH + 0.026 * S, L.bodyD * 0.5 + 0.012 * S], {
    role: 'foot_pedal',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [0, 18] },
    defaultOpenRatio: openAmount
  }));
  const pedalOffset = makeOffsetGroup(pedalPivot, 'pedal_press_offset', { rot: [openAmount * 0.24, 0, 0] });
  const pedalArmGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, 0.018 * S, 0.088 * S, 0.005 * S, 1, L.smooth));
  const pedalArm = makeMesh('bin_pedal_arm', pedalArmGeo, matTrim);
  pedalArm.position.set(0, 0, 0.026 * S);
  pedalOffset.add(pedalArm);
  pedalArmGeo.dispose();

  const pedalPadGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.145 * S, 0.020 * S, 0.056 * S, 0.007 * S, 1, L.smooth));
  const pedalPad = markNamedPart(makeMesh('bin_pedal_pad', pedalPadGeo, matSteel));
  pedalPad.position.set(0, 0.006 * S, 0.068 * S);
  pedalOffset.add(pedalPad);
  pedalPadGeo.dispose();

  // Front recycling emblem decal & back municipal ID decal
  const matFrontDecal = makeCanvasDecal('mat_bin_front_decal', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.fillStyle = '#1E2730';
    ctx2d.beginPath();
    ctx2d.roundRect(10, 10, w - 20, h - 20, 22);
    ctx2d.fill();
    ctx2d.strokeStyle = '#E6F4EA';
    ctx2d.lineWidth = 8;
    ctx2d.stroke();

    // Stylized 3-chevron recycle ring
    ctx2d.save();
    ctx2d.translate(w * 0.5, h * 0.43);
    ctx2d.strokeStyle = '#7CE89A';
    ctx2d.lineWidth = 12;
    ctx2d.lineCap = 'round';
    for (let i = 0; i < 3; i++) {
      ctx2d.save();
      ctx2d.rotate((i * Math.PI * 2) / 3);
      ctx2d.beginPath();
      ctx2d.arc(0, 0, 44, -0.55, 0.95);
      ctx2d.stroke();
      ctx2d.fillStyle = '#7CE89A';
      ctx2d.beginPath();
      ctx2d.moveTo(26, 36);
      ctx2d.lineTo(44, 48);
      ctx2d.lineTo(46, 26);
      ctx2d.closePath();
      ctx2d.fill();
      ctx2d.restore();
    }
    ctx2d.restore();

    ctx2d.fillStyle = '#FFFFFF';
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('KEEP CLEAN', w * 0.5, h - 36, w - 44);
  }, { width: 256, height: 256, roughness: 0.36, metalness: 0.12 });

  mountSurfaceDecal('bin_front_emblem', bodyMesh, matFrontDecal, [L.bodyW * 0.54, L.bodyW * 0.54], {
    face: '+z',
    offsetUV: [0, 0.02 * S],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  const matBackDecal = makeCanvasDecal('mat_bin_back_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#2B323C';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#B8C4D0';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#FFCA3A';
    ctx2d.fillRect(18, 18, w - 36, 26);
    ctx2d.fillStyle = '#1C222A';
    ctx2d.font = 'bold 18px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('CITY SANITATION', w * 0.5, 37, w - 48);
    ctx2d.fillStyle = '#E2E8F0';
    ctx2d.font = 'bold 28px monospace';
    ctx2d.fillText('UNIT-042', w * 0.5, 86, w - 48);
  }, { width: 256, height: 128, roughness: 0.40, metalness: 0.18 });

  mountSurfaceDecal('bin_back_plate', bodyMesh, matBackDecal, [L.bodyW * 0.44, L.bodyW * 0.22], {
    face: '-z',
    offsetUV: [0, L.bodyH * 0.26],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // Interior cinched trash bag liner and stylized litter inside cavity
  const bagMoundGeo = makeSmoothBlob(L.bodyW * 0.24, {
    wSeg: 12, hSeg: 8, amp: 0.09, freq: 3.4, scaleX: 1.32, scaleY: 0.72, scaleZ: 1.15, seed: 19
  });
  const bagMound = markNamedPart(makeMesh('bin_trash_bag', bagMoundGeo, matLiner));
  bagMound.position.set(0, L.bodyBaseY + L.bodyH * 0.62, 0);
  animGroup.add(bagMound);
  bagMoundGeo.dispose();

  const cupGeo = makeLatheProfile([
    [0, 0], [0.026 * S, 0], [0.036 * S, 0.095 * S], [0.040 * S, 0.102 * S], [0.034 * S, 0.105 * S], [0, 0.105 * S]
  ], 12);
  const trashCup = makeMesh('bin_litter_cup', cupGeo, matCupAccent);
  trashCup.position.set(-0.075 * S, L.bodyBaseY + L.bodyH * 0.72, 0.045 * S);
  trashCup.rotation.set(0.45, 0.6, -0.52);
  animGroup.add(trashCup);
  cupGeo.dispose();

  const paperGeo = makeSmoothBlob(0.042 * S, {
    wSeg: 10, hSeg: 8, amp: 0.18, freq: 4.2, scaleX: 1.15, scaleY: 0.85, scaleZ: 1.0, seed: 31
  });
  const trashPaper = makeMesh('bin_litter_paper', paperGeo, matPaper);
  trashPaper.position.set(0.082 * S, L.bodyBaseY + L.bodyH * 0.75, -0.028 * S);
  animGroup.add(trashPaper);
  paperGeo.dispose();

  const canGeo = makeLatheProfile([
    [0, 0], [0.024 * S, 0], [0.026 * S, 0.012 * S], [0.021 * S, 0.042 * S], [0.026 * S, 0.072 * S], [0.022 * S, 0.082 * S], [0, 0.082 * S]
  ], 12);
  const trashCan = makeMesh('bin_litter_can', canGeo, matSteel);
  trashCan.position.set(0.015 * S, L.bodyBaseY + L.bodyH * 0.78, 0.052 * S);
  trashCan.rotation.set(1.25, 0.35, 0.42);
  animGroup.add(trashCan);
  canGeo.dispose();

  // Optional side-mounted ash/recycling canister (+X flank, macro asymmetry)
  if (L.hasSideCanister) {
    const canX = L.bodyW * 0.5 + L.canisterGap + L.rCanister;
    const canBaseY = L.bodyBaseY + L.bodyH * 0.34;
    const canBodyGeo = makeLatheProfile([
      [0, 0], [L.rCanister * 0.84, 0], [L.rCanister * 0.94, 0.022 * S],
      [L.rCanister, L.canisterH * 0.88], [L.rCanister * 1.06, L.canisterH * 0.94],
      [L.rCanister * 0.96, L.canisterH], [0, L.canisterH]
    ], 16);
    const canBody = markNamedPart(makeMesh('side_canister_body', canBodyGeo, matSteel));
    canBody.position.set(canX, canBaseY, 0);
    animGroup.add(canBody);
    canBodyGeo.dispose();

    const canCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.rCanister * 1.45, 0.022 * S, L.rCanister * 1.45, 0.008 * S, 1, L.smooth));
    const canCap = makeMesh('side_canister_cap', canCapGeo, matTrim);
    canCap.position.set(canX, canBaseY + L.canisterH + 0.006 * S, 0);
    animGroup.add(canCap);
    canCapGeo.dispose();

    makeStrutBetween(
      'side_bracket_top',
      [L.bodyW * 0.5 - 0.018 * S, canBaseY + L.canisterH * 0.78, 0],
      [canX - L.rCanister * 0.65, canBaseY + L.canisterH * 0.78, 0],
      0.015 * S, matTrim, { embed: 0.014 * S, radialSeg: 8, parent: animGroup }
    );
    makeStrutBetween(
      'side_bracket_bot',
      [L.bodyW * 0.5 - 0.018 * S, canBaseY + L.canisterH * 0.22, 0],
      [canX - L.rCanister * 0.65, canBaseY + L.canisterH * 0.22, 0],
      0.015 * S, matTrim, { embed: 0.014 * S, radialSeg: 8, parent: animGroup }
    );
  }

  // Articulated hinged lid (Zeroed Rest Pose on lid_pivot, hollow vaulted dome)
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.lidHingeY, L.lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-95, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.45, 0, 0] });

  const lidW = L.bodyW + 0.028 * S;
  const lidD = L.bodyD + 0.028 * S;
  const lidGeo = makeVaultedChestBox(lidW, lidW * 0.96, L.lidH, lidD, lidD * 0.96, L.archH, {
    hollow: true, wallThickness: 0.032 * S
  });
  const lidMesh = markNamedPart(makeMesh('bin_lid_hood', lidGeo, matBody));
  lidMesh.position.set(0, L.lidH * 0.5, L.bodyD * 0.5);
  lidOffset.add(lidMesh);
  lidGeo.dispose();

  // Lid top structural ribs (top_down polish)
  const lidRibGeo = bakeConvexEdgeHighlight(makeVaultedChestBox(0.042 * S, 0.044 * S, L.lidH + 0.012 * S, lidD + 0.018 * S, lidD + 0.018 * S, L.archH + 0.010 * S, {
    hollow: true, wallThickness: 0.022 * S
  }));
  for (const sx of [-1, 1]) {
    const rib = makeMesh(`bin_lid_rib_${sx > 0 ? 'l' : 'r'}`, lidRibGeo, matTrim);
    rib.position.set(sx * (lidW * 0.34), L.lidH * 0.5, L.bodyD * 0.5);
    lidOffset.add(rib);
  }
  lidRibGeo.dispose();

  // Top solar cell plate (top_down detail)
  const solarGeo = bakeConvexEdgeHighlight(makeRoundedBox(lidW * 0.44, 0.018 * S, lidD * 0.38, 0.006 * S, 1, L.smooth));
  const solarMesh = markNamedPart(makeMesh('bin_lid_solar_panel', solarGeo, matSolar));
  solarMesh.position.set(0, L.lidH + L.archH - 0.004 * S, L.bodyD * 0.5);
  lidOffset.add(solarMesh);
  solarGeo.dispose();

  // Front chute bezel, brushed-steel push flap, handle & localized status LED bar
  const chuteBezelGeo = makeRecessedPanel(lidW * 0.62, L.lidH * 0.72, 0.032 * S, 0.022 * S, 0.014 * S, 0.006 * S, { upAxis: '+z' });
  const chuteBezel = markNamedPart(makeMesh('bin_lid_chute_bezel', chuteBezelGeo, matTrim));
  chuteBezel.position.set(0, L.lidH * 0.58, L.bodyD + 0.010 * S);
  lidOffset.add(chuteBezel);
  chuteBezelGeo.dispose();

  const flapGeo = bakeConvexEdgeHighlight(makeRoundedBox(lidW * 0.52, L.lidH * 0.50, 0.016 * S, 0.006 * S, 1, L.smooth));
  const flapMesh = markNamedPart(makeMesh('bin_lid_push_flap', flapGeo, matSteel));
  flapMesh.position.set(0, L.lidH * 0.58, L.bodyD + 0.018 * S);
  lidOffset.add(flapMesh);
  flapGeo.dispose();

  const handlePts = [
    [-0.085 * S, 0.008 * S], [-0.085 * S, 0.034 * S], [0.085 * S, 0.034 * S], [0.085 * S, 0.008 * S],
    [0.062 * S, 0.008 * S], [0.062 * S, 0.020 * S], [-0.062 * S, 0.020 * S], [-0.062 * S, 0.008 * S]
  ];
  const handleGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(handlePts, 0.020 * S, 0.004 * S, { axis: 'y', cornerRadius: 0.006 * S, bevelSegments: 1 }));
  const handleMesh = markNamedPart(makeMesh('bin_lid_handle', handleGeo, matSteel));
  handleMesh.position.set(0, L.lidH * 0.14, L.bodyD + 0.014 * S);
  lidOffset.add(handleMesh);
  handleGeo.dispose();

  const ledGeo = makeRoundedBox(lidW * 0.34, 0.016 * S, 0.014 * S, 0.005 * S, 1, 2.4);
  const ledMesh = markNamedPart(makeMesh('bin_status_led', ledGeo, matLed, false));
  ledMesh.position.set(0, L.lidH + 0.020 * S, L.bodyD + 0.006 * S);
  lidOffset.add(ledMesh);
  ledGeo.dispose();

  // Sockets & Analytical Collider
  addSocket('interior_socket', animGroup, [0, L.bodyBaseY + L.bodyH * 0.60, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', lidOffset, [0, L.lidH + L.archH + 0.006 * S, L.bodyD * 0.5], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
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