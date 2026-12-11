// Asset: hospital_biohazard_bin | Pack: hospital_clinic | OpenPoly3D V1.0 Recipe
// Role: Clinical foot-pedal biohazard waste bin with hollow cavity, hinged domed lid, rear linkage & optional side caddy
export const meta = {
  id: 'hospital_biohazard_bin',
  name: 'Hospital Biohazard Bin',
  pack: 'hospital_clinic',
  archetype: 'ergonomic_furniture',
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
  affordances: ['placeable_floor', 'openable_container', 'foot_pedal_mechanism', 'customizable_colorway'],
  sceneTags: ['hospital', 'clinic', 'biohazard', 'bin', 'medical', 'waste', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside biohazard liner cavity for medical waste bags or pickup props',
    top_stack: 'Top surface of closed biohazard lid for clipboards or small medical supplies',
    slot_1: 'Left side rail mount for clinical caddy or sanitizer attachments'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'hazard_red',
      options: ['hazard_red', 'clinical_yellow', 'bio_teal']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    binHeight: {
      type: 'number',
      group: 'proportion',
      default: 0.78,
      min: 0.58,
      max: 0.98,
      step: 0.05
    },
    hasSideCaddy: {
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
      label: 'Red Biohazard Pedal Bin',
      values: { colorway: 'hazard_red', accentColor: '', binHeight: 0.78, hasSideCaddy: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Clinic Waste Bin',
      values: { colorway: 'clinical_yellow', accentColor: '', binHeight: 0.58, hasSideCaddy: false, openAmount: 0.0, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Tall ER Biohazard Unit',
      values: { colorway: 'hazard_red', accentColor: '', binHeight: 0.98, hasSideCaddy: true, openAmount: 0.7, nightMode: false, scale: 1.20 }
    },
    night_or_state: {
      label: 'Night Ward Sterile Unit',
      values: { colorway: 'bio_teal', accentColor: '#00E5FF', binHeight: 0.82, hasSideCaddy: true, openAmount: 0.4, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Slim Yellow Infectious Bin',
      values: { colorway: 'clinical_yellow', accentColor: '#FF9E2C', binHeight: 0.90, hasSideCaddy: false, openAmount: 0.2, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'hospital_iv_stand',
    'medical_crash_cart',
    'clinic_exam_table',
    'wall_sanitizer_station'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeVaultedChestBox,
    makeLatheProfile, makeTaperedTube, makeSmoothBlob, makeStrutBetween,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['hazard_red', 'clinical_yellow', 'bio_teal'], 'hazard_red');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const binHeight = clamp(options.binHeight, 0.58, 0.98, 0.78);
  const hasSideCaddy = options.hasSideCaddy !== undefined ? Boolean(options.hasSideCaddy) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.80, 1.30, 1.0);

  setAppliedOptions({
    colorway, accentColor, binHeight, hasSideCaddy, openAmount, nightMode, scale: scaleVal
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
    hazard_red:      { body: '#C93B4B', trim: '#EEF3F7', rubber: '#2E333B', steel: '#B8C4D0', liner: '#A62636', led: '#FF9E2C', badgeBg: '#FFF6E5', badgeInk: '#1E2228' },
    clinical_yellow: { body: '#DF9F28', trim: '#F2F5F8', rubber: '#2B3038', steel: '#BCC8D4', liner: '#C28416', led: '#3FB950', badgeBg: '#FFF8DC', badgeInk: '#1C1E22' },
    bio_teal:        { body: '#2D8A82', trim: '#EBF2F5', rubber: '#283038', steel: '#B4C2CE', liner: '#1F6A64', led: '#00E5FF', badgeBg: '#EBF8FA', badgeInk: '#182428' }
  };
  const pal = PALETTES[colorway] || PALETTES.hazard_red;
  const ledHex = resolveHex(accentColor, pal.led);

  const S = scaleVal;
  const baseW = 0.44 * S;
  const baseD = 0.38 * S;
  const footH = 0.048 * S;
  const rWheel = 0.036 * S;
  const wheelW = 0.026 * S;
  const lidWallH = 0.064 * S;
  const lidArchH = 0.054 * S;
  const lidTotalH = lidWallH + lidArchH;
  const bodyH = Math.max(0.36 * S, binHeight * S - footH - lidTotalH);
  const bodyCenterY = footH + bodyH * 0.5;
  const lidW = baseW + 0.026 * S;
  const lidD = baseD + 0.026 * S;
  const lidHingeY = footH + bodyH;
  const lidHingeZ = -baseD * 0.5 + 0.010 * S;
  const pedalHingeY = footH + 0.026 * S;
  const pedalHingeZ = baseD * 0.5 - 0.016 * S;
  const sm = roleProfile ? roleProfile.smoothness : 2.35;

  const L = strictLayout({
    S, baseW, baseD, footH, rWheel, wheelW, lidWallH, lidArchH, lidTotalH,
    bodyH, bodyCenterY, lidW, lidD, lidHingeY, lidHingeZ, pedalHingeY, pedalHingeZ, sm,
    hasSideCaddy
  });

  const matBody = makeMat('mat_bin_body', 'primary_surface', {
    color: pal.body, roughness: 0.42, metalness: 0.04
  });
  const matTrim = makeMat('mat_bin_trim', 'secondary_trim', {
    color: pal.trim, roughness: 0.46, metalness: 0.04
  });
  const matRubber = makeMat('mat_bin_rubber', 'secondary_trim', {
    color: pal.rubber, roughness: 0.86, metalness: 0.02, microKind: 'rubber'
  });
  const matSteel = makeMat('mat_bin_steel', 'metal_hardware', {
    color: pal.steel, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
  });
  const matLiner = makeMat('mat_bin_liner', 'cloth_accent', {
    color: pal.liner, roughness: 0.72, metalness: 0.02, microKind: 'cloth_fold'
  });
  const matLed = makeMat('mat_bin_status_led', 'emissive_core', {
    color: ledHex, roughness: 0.14, metalness: 0.12,
    emissive: ledHex, emissiveIntensity: nightMode ? 1.50 : 0.24,
    dayEmissive: ledHex, dayEmissiveIntensity: 0.24,
    nightEmissive: ledHex, nightEmissiveIntensity: 1.50,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.hazard_red;
    const gHex = rHex(applied.accentColor, p.led);
    if (matByName.mat_bin_body) matByName.mat_bin_body.color.set(p.body);
    if (matByName.mat_bin_trim) matByName.mat_bin_trim.color.set(p.trim);
    if (matByName.mat_bin_rubber) matByName.mat_bin_rubber.color.set(p.rubber);
    if (matByName.mat_bin_steel) matByName.mat_bin_steel.color.set(p.steel);
    if (matByName.mat_bin_liner) matByName.mat_bin_liner.color.set(p.liner);
    if (matByName.mat_bin_status_led) {
      matByName.mat_bin_status_led.color.set(gHex);
      setDayEmissive(matByName.mat_bin_status_led, gHex, 0.24);
      setNightEmissive(matByName.mat_bin_status_led, gHex, 1.50);
    }
  });

  // Base anti-slip rubber skirt, front stabilizer feet & rear clinical transport wheels
  const skirtGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.baseW + 0.028 * S, 0.046 * S, L.baseD + 0.028 * S, 0.014 * S, 2, L.sm));
  const skirtMesh = markNamedPart(makeMesh('bin_base_skirt', skirtGeo, matRubber));
  skirtMesh.position.set(0, L.footH, 0);
  animGroup.add(skirtMesh);
  skirtGeo.dispose();

  const footGeo = makeLatheProfile([[0, 0], [0.026 * S, 0], [0.030 * S, 0.012 * S], [0.024 * S, L.footH + 0.008 * S], [0, L.footH + 0.008 * S]], 10);
  const wheelGeo = makeLatheProfile([
    [0, -L.wheelW * 0.5], [L.rWheel * 0.82, -L.wheelW * 0.5], [L.rWheel, -L.wheelW * 0.34],
    [L.rWheel, L.wheelW * 0.34], [L.rWheel * 0.82, L.wheelW * 0.5], [0, L.wheelW * 0.5]
  ], 14);
  const axleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.044 * S, 0.044 * S, 0.008 * S, 1, 2.6));

  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const foot = makeMesh(`bin_foot_${tag}_f`, footGeo, matRubber);
    foot.position.set(sx * (L.baseW * 0.5 - 0.052 * S), 0, L.baseD * 0.5 - 0.052 * S);
    animGroup.add(foot);

    const wx = sx * (L.baseW * 0.5 - 0.032 * S);
    const wz = -L.baseD * 0.5 + 0.022 * S;
    const wheel = markNamedPart(makeMesh(`bin_wheel_${tag}_b`, wheelGeo, matRubber));
    wheel.rotation.z = Math.PI * 0.5;
    wheel.position.set(wx, L.rWheel, wz);
    const axle = makeMesh(`bin_axle_${tag}_b`, axleGeo, matSteel);
    axle.position.set(wx, L.rWheel + 0.016 * S, wz);
    animGroup.add(wheel, axle);
  }
  footGeo.dispose(); wheelGeo.dispose(); axleGeo.dispose();

  // Hollow medical waste bin body (native +Y recessed cavity)
  const bodyGeo = makeRecessedPanel(L.baseW, L.bodyH, L.baseD, 0.034 * S, L.bodyH * 0.80, 0.018 * S, { upAxis: '+y' });
  const bodyMesh = markNamedPart(makeMesh('bin_body', bodyGeo, matBody));
  bodyMesh.position.set(0, L.bodyCenterY, 0);
  animGroup.add(bodyMesh);
  bodyGeo.dispose();

  // Molded horizontal reinforcement ribs (stepped proud for zero Z-fighting)
  const ribGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.baseW + 0.016 * S, 0.026 * S, L.baseD + 0.016 * S, 0.008 * S, 2, L.sm));
  for (const [rName, rY] of [['bin_rib_low', L.footH + L.bodyH * 0.16], ['bin_rib_top', L.lidHingeY - 0.044 * S]]) {
    const rib = makeMesh(rName, ribGeo, matTrim);
    rib.position.set(0, rY, 0);
    animGroup.add(rib);
  }
  ribGeo.dispose();

  // Side stainless-steel carry handles embedded cleanly into side walls
  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const hx = sx * (L.baseW * 0.5 - 0.012 * S);
    const hxOut = sx * (L.baseW * 0.5 + 0.030 * S);
    const hy = L.footH + L.bodyH * 0.72;
    const handleGeo = makeTaperedTube(
      [[hx, hy, -0.065 * S], [hxOut, hy, -0.055 * S], [hxOut, hy, 0.055 * S], [hx, hy, 0.065 * S]],
      0.010 * S, 12, 8
    );
    const handle = markNamedPart(makeMesh(`bin_handle_${tag}`, handleGeo, matSteel));
    animGroup.add(handle);
    handleGeo.dispose();
  }

  // Front clinical fill-level status bezel + localized night LED bar
  const bezelGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.16 * S, 0.034 * S, 0.022 * S, 0.007 * S, 2, 2.5));
  const bezelMesh = markNamedPart(makeMesh('bin_status_bezel', bezelGeo, matRubber));
  bezelMesh.position.set(0, L.lidHingeY - 0.044 * S, L.baseD * 0.5 + 0.012 * S);
  const ledGeo = makeRoundedBox(0.115 * S, 0.012 * S, 0.012 * S, 0.004 * S, 1, 2.4);
  const ledMesh = markNamedPart(makeMesh('bin_status_led', ledGeo, matLed, false));
  ledMesh.position.set(0, L.lidHingeY - 0.044 * S, L.baseD * 0.5 + 0.022 * S);
  animGroup.add(bezelMesh, ledMesh);
  bezelGeo.dispose(); ledGeo.dispose();

  // Front Biohazard Trefoil & Warning Stencil Decal (256x256, maxWidth enforced)
  const matBioDecal = makeCanvasDecal('mat_bin_biohazard_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = pal.badgeBg;
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = pal.badgeInk;
    ctx2d.lineWidth = 10;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    const cx = w * 0.5, cy = h * 0.42, rRing = 36;
    ctx2d.strokeStyle = pal.badgeInk;
    ctx2d.lineWidth = 11;
    for (let i = 0; i < 3; i++) {
      const ang = -Math.PI * 0.5 + (i * Math.PI * 2) / 3;
      const ox = cx + Math.cos(ang) * 26;
      const oy = cy + Math.sin(ang) * 26;
      ctx2d.beginPath();
      ctx2d.arc(ox, oy, rRing, 0, Math.PI * 2);
      ctx2d.stroke();
    }
    ctx2d.fillStyle = pal.badgeBg;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, 16, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.strokeStyle = pal.badgeInk;
    ctx2d.lineWidth = 6;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, 24, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.fillStyle = pal.badgeInk;
    ctx2d.font = 'bold 28px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('BIOHAZARD', cx, h * 0.80, w - 36);
    ctx2d.font = 'bold 15px sans-serif';
    ctx2d.fillText('INFECTIOUS WASTE', cx, h * 0.90, w - 36);
  }, { width: 256, height: 256, roughness: 0.36, metalness: 0.04 });

  const decalDim = Math.min(L.baseW * 0.58, L.bodyH * 0.54);
  mountSurfaceDecal('bin_front_bio_decal', bodyMesh, matBioDecal, [decalDim, decalDim], {
    face: '+z',
    offsetUV: [0, -0.015 * S],
    surfaceOffset: 0.005 * S,
    conformToSurface: 'auto',
    parent: animGroup
  });

  // Interior bag retention clamp rim & sculpted biohazard liner bag
  const innerW = L.baseW - 0.088 * S;
  const innerD = L.baseD - 0.088 * S;
  const rimFrameGeo = makeRecessedPanel(innerW, 0.024 * S, innerD, 0.016 * S, 0.020 * S, 0.004 * S, { upAxis: '+y' });
  const rimFrame = makeMesh('bin_liner_rim', rimFrameGeo, matSteel);
  rimFrame.position.set(0, L.lidHingeY - 0.018 * S, 0);
  const bagGeo = makeSmoothBlob(Math.min(innerW, innerD) * 0.42, {
    wSeg: 12, hSeg: 8, amp: 0.09, freq: 2.8, scaleX: 1.05, scaleY: 0.65, scaleZ: 0.92, seed: 19
  });
  const bagMesh = markNamedPart(makeMesh('bin_liner_bag', bagGeo, matLiner));
  bagMesh.position.set(0, L.footH + L.bodyH * 0.52, 0);
  animGroup.add(rimFrame, bagMesh);
  rimFrameGeo.dispose(); bagGeo.dispose();

  // Rear (-Z) mechanical linkage spine, external pushrod, louvers, bumper & grab handle
  const spineH = L.bodyH - 0.040 * S;
  const spineGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, spineH, 0.036 * S, 0.009 * S, 2, L.sm));
  const spineMesh = markNamedPart(makeMesh('bin_rear_spine', spineGeo, matTrim));
  spineMesh.position.set(0, L.footH + spineH * 0.5 + 0.010 * S, -L.baseD * 0.5 - 0.012 * S);
  animGroup.add(spineMesh);
  spineGeo.dispose();

  makeStrutBetween(
    'bin_rear_pushrod',
    [0, L.footH + 0.020 * S, -L.baseD * 0.5 - 0.034 * S],
    [0, L.lidHingeY - 0.018 * S, -L.baseD * 0.5 - 0.034 * S],
    0.008 * S,
    matSteel,
    { parent: animGroup, embed: 0.010 * S }
  );

  const bumperGeo = makeRoundedBox(L.baseW * 0.78, 0.032 * S, 0.026 * S, 0.008 * S, 2, 2.4);
  const bumperMesh = makeMesh('bin_rear_bumper', bumperGeo, matRubber);
  bumperMesh.position.set(0, L.footH + L.bodyH * 0.24, -L.baseD * 0.5 - 0.010 * S);
  animGroup.add(bumperMesh);
  bumperGeo.dispose();

  const louverGeo = makeRoundedBox(L.baseW * 0.24, 0.012 * S, 0.014 * S, 0.004 * S, 1, 2.5);
  for (let i = 0; i < 3; i++) {
    const ly = L.footH + L.bodyH * (0.44 + i * 0.08);
    const lLeft = makeMesh(`bin_rear_louver_l_${i + 1}`, louverGeo, matRubber);
    lLeft.position.set(L.baseW * 0.26, ly, -L.baseD * 0.5 - 0.004 * S);
    const lRight = makeMesh(`bin_rear_louver_r_${i + 1}`, louverGeo, matRubber);
    lRight.position.set(-L.baseW * 0.26, ly, -L.baseD * 0.5 - 0.004 * S);
    animGroup.add(lLeft, lRight);
  }
  louverGeo.dispose();

  const rearGrabGeo = makeTaperedTube(
    [
      [-0.11 * S, L.lidHingeY - 0.075 * S, -L.baseD * 0.5 + 0.010 * S],
      [-0.095 * S, L.lidHingeY - 0.075 * S, -L.baseD * 0.5 - 0.044 * S],
      [0.095 * S, L.lidHingeY - 0.075 * S, -L.baseD * 0.5 - 0.044 * S],
      [0.11 * S, L.lidHingeY - 0.075 * S, -L.baseD * 0.5 + 0.010 * S]
    ],
    0.011 * S, 12, 8
  );
  const rearGrab = markNamedPart(makeMesh('bin_rear_grab', rearGrabGeo, matSteel));
  animGroup.add(rearGrab);
  rearGrabGeo.dispose();

  // Rear hinge mounting bosses on body
  const bossGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, 0.036 * S, 0.042 * S, 0.008 * S, 1, 2.5));
  for (const sx of [-1, 1]) {
    const boss = makeMesh(`bin_hinge_boss_${sx > 0 ? 'l' : 'r'}`, bossGeo, matSteel);
    boss.position.set(sx * (L.baseW * 0.28), L.lidHingeY - 0.012 * S, L.lidHingeZ - 0.014 * S);
    animGroup.add(boss);
  }
  bossGeo.dispose();

  // Articulated Foot Pedal (pedal_pivot -> pedal_press_offset)
  const pedalPivot = markNamedPart(mountPivotAtLocal('pedal_pivot', animGroup, [0, L.pedalHingeY, L.pedalHingeZ], {
    role: 'foot_pedal',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [0, 20] },
    defaultOpenRatio: openAmount
  }));
  const pedalOff = makeOffsetGroup(pedalPivot, 'pedal_press_offset', { rot: [openAmount * 0.30, 0, 0] });

  const pedalArmGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.018 * S, 0.095 * S, 0.006 * S, 1, 2.5));
  const pedalArm = markNamedPart(makeMesh('pedal_arm', pedalArmGeo, matSteel));
  pedalArm.position.set(0, 0, 0.042 * S);
  const pedalPadGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.155 * S, 0.022 * S, 0.068 * S, 0.008 * S, 2, 2.3));
  const pedalPad = markNamedPart(makeMesh('pedal_pad', pedalPadGeo, matRubber));
  pedalPad.position.set(0, 0.006 * S, 0.072 * S);
  pedalOff.add(pedalArm, pedalPad);
  pedalArmGeo.dispose(); pedalPadGeo.dispose();

  const treadGeo = makeRoundedBox(0.125 * S, 0.006 * S, 0.008 * S, 0.002 * S, 1, 2.4);
  for (const [ti, tz] of [[1, 0.054 * S], [2, 0.072 * S], [3, 0.090 * S]]) {
    const tread = makeMesh(`pedal_tread_${ti}`, treadGeo, matSteel);
    tread.position.set(0, 0.018 * S, tz);
    pedalOff.add(tread);
  }
  treadGeo.dispose();

  // Articulated Hinged Lid (lid_pivot -> lid_open_offset, hollow vaulted lid)
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.lidHingeY, L.lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-95, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.45, 0, 0] });

  const lidCenterZ = L.lidD * 0.5 - 0.014 * S;
  const lidShellGeo = makeVaultedChestBox(L.lidW, L.lidW * 0.94, L.lidWallH, L.lidD, L.lidD * 0.94, L.lidArchH, {
    hollow: true,
    wallThickness: 0.024 * S
  });
  const lidShell = markNamedPart(makeMesh('lid_shell', lidShellGeo, matBody));
  lidShell.position.set(0, L.lidWallH * 0.5, lidCenterZ);
  lidOffset.add(lidShell);
  lidShellGeo.dispose();

  const gasketGeo = makeRecessedPanel(L.lidW - 0.010 * S, 0.016 * S, L.lidD - 0.010 * S, 0.022 * S, 0.014 * S, 0.004 * S, { upAxis: '-y' });
  const gasketMesh = makeMesh('lid_gasket', gasketGeo, matRubber);
  gasketMesh.position.set(0, 0.006 * S, lidCenterZ);
  lidOffset.add(gasketMesh);
  gasketGeo.dispose();

  const lidTabGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.018 * S, 0.036 * S, 0.006 * S, 2, 2.4));
  const lidTab = markNamedPart(makeMesh('lid_front_tab', lidTabGeo, matTrim));
  lidTab.position.set(0, 0.018 * S, L.lidD - 0.004 * S);
  lidOffset.add(lidTab);
  lidTabGeo.dispose();

  const hingePinGeo = makeLatheProfile([[0, -L.baseW * 0.34], [0.010 * S, -L.baseW * 0.34], [0.010 * S, L.baseW * 0.34], [0, L.baseW * 0.34]], 10);
  const hingePin = makeMesh('lid_hinge_pin', hingePinGeo, matSteel);
  hingePin.rotation.z = Math.PI * 0.5;
  hingePin.position.set(0, 0, -0.010 * S);
  lidOffset.add(hingePin);
  hingePinGeo.dispose();

  const lidPlaqueGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.lidW * 0.56, 0.014 * S, L.lidD * 0.36, 0.005 * S, 2, 2.4));
  const lidPlaque = markNamedPart(makeMesh('lid_top_plaque', lidPlaqueGeo, matTrim));
  lidPlaque.position.set(0, L.lidWallH + L.lidArchH - 0.006 * S, lidCenterZ);
  lidOffset.add(lidPlaque);
  lidPlaqueGeo.dispose();

  const matLidDecal = makeCanvasDecal('mat_bin_lid_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = pal.badgeBg;
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = pal.badgeInk;
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = pal.body;
    ctx2d.fillRect(16, 16, w - 32, 34);
    ctx2d.fillStyle = '#FFFFFF';
    ctx2d.font = 'bold 20px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('HANDS-FREE PEDAL', w * 0.5, 34, w - 44);
    ctx2d.fillStyle = pal.badgeInk;
    ctx2d.font = 'bold 24px sans-serif';
    ctx2d.fillText('BIOHAZARD ONLY', w * 0.5, h * 0.68, w - 44);
  }, { width: 256, height: 128, roughness: 0.38, metalness: 0.04 });

  mountSurfaceDecal('lid_top_decal', lidPlaque, matLidDecal, [L.lidW * 0.50, L.lidD * 0.30], {
    face: '+y',
    surfaceOffset: 0.0045 * S,
    conformToSurface: 'auto',
    parent: lidOffset
  });

  // Optional Structure Knob: Side-mounted clinical sharps & sanitizer caddy (hero asymmetry on +X)
  if (hasSideCaddy) {
    const caddyW = 0.095 * S;
    const caddyH = 0.16 * S;
    const caddyD = 0.21 * S;
    const caddyX = L.baseW * 0.5 + caddyW * 0.5 + 0.010 * S;
    const caddyY = L.footH + L.bodyH * 0.50;

    const caddyGeo = makeRecessedPanel(caddyW, caddyH, caddyD, 0.014 * S, caddyH * 0.78, 0.008 * S, { upAxis: '+y' });
    const caddyMesh = markNamedPart(makeMesh('caddy_box', caddyGeo, matTrim));
    caddyMesh.position.set(caddyX, caddyY, 0);
    animGroup.add(caddyMesh);
    caddyGeo.dispose();

    const clipGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.022 * S, 0.026 * S, 0.005 * S, 1, 2.5));
    for (const [ci, cz] of [[1, -0.065 * S], [2, 0.065 * S]]) {
      const clip = makeMesh(`caddy_clip_${ci}`, clipGeo, matSteel);
      clip.position.set(L.baseW * 0.5 + 0.006 * S, caddyY + caddyH * 0.30, cz);
      animGroup.add(clip);
    }
    clipGeo.dispose();

    const rSharps = 0.026 * S;
    const sharpsGeo = makeLatheProfile([[0, 0], [rSharps, 0], [rSharps * 1.04, 0.145 * S], [rSharps * 0.88, 0.155 * S], [0, 0.155 * S]], 12);
    const sharpsMesh = markNamedPart(makeMesh('caddy_sharps_tube', sharpsGeo, matBody));
    sharpsMesh.position.set(caddyX, caddyY - caddyH * 0.32, -0.048 * S);
    const sharpsCapGeo = makeLatheProfile([[0, 0], [rSharps * 0.96, 0], [rSharps * 0.92, 0.024 * S], [0, 0.024 * S]], 12);
    const sharpsCap = makeMesh('caddy_sharps_cap', sharpsCapGeo, matRubber);
    sharpsCap.position.set(caddyX, caddyY - caddyH * 0.32 + 0.150 * S, -0.048 * S);
    animGroup.add(sharpsMesh, sharpsCap);
    sharpsGeo.dispose(); sharpsCapGeo.dispose();

    const bottleGeo = makeRoundedBox(0.052 * S, 0.13 * S, 0.068 * S, 0.014 * S, 2, 2.3);
    const bottleMesh = markNamedPart(makeMesh('caddy_sanitizer_body', bottleGeo, matTrim));
    bottleMesh.position.set(caddyX, caddyY - caddyH * 0.32 + 0.068 * S, 0.046 * S);
    const pumpGeo = makeLatheProfile([[0, 0], [0.012 * S, 0], [0.012 * S, 0.032 * S], [0.018 * S, 0.036 * S], [0.016 * S, 0.048 * S], [0, 0.048 * S]], 10);
    const pumpMesh = makeMesh('caddy_sanitizer_pump', pumpGeo, matSteel);
    pumpMesh.position.set(caddyX, caddyY - caddyH * 0.32 + 0.130 * S, 0.046 * S);
    animGroup.add(bottleMesh, pumpMesh);
    bottleGeo.dispose(); pumpGeo.dispose();
  }

  // Standard sockets & analytical collider
  addSocket('interior_socket', animGroup, [0, L.footH + L.bodyH * 0.58, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', lidOffset, [0, L.lidWallH + L.lidArchH + 0.008 * S, lidCenterZ], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', animGroup, [L.baseW * 0.5 + 0.016 * S, L.footH + L.bodyH * 0.55, 0], [0, Math.PI * 0.5, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(animGroup, {
    name: 'col_biohazard_bin',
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