// Asset: rooftop_skylight_hatch | Pack: gameplay_trigger | OpenPoly3D V1.0 Recipe
// Industrial-stylized rooftop access skylight hatch with hollow curb well, interior ladder rungs,
// hinged glazed sash, coupled telescoping gas struts, optional safety rails, and night status beacon.

export const meta = {
  id: 'rooftop_skylight_hatch',
  name: 'Rooftop Skylight Hatch',
  pack: 'gameplay_trigger',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.92,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_container', 'rooftop_access', 'customizable_colorway'],
  sceneTags: ['rooftop', 'skylight', 'hatch', 'access', 'industrial', 'urban', 'trigger'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside hatch stairwell well for ladder top, beacon, or rooftop entry trigger',
    top_stack: 'Top center of skylight sash frame for mounting small sensors or rooftop props'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'galvanized_slate',
      options: ['galvanized_slate', 'safety_yellow', 'copper_patina']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    hatchWidth: {
      type: 'number',
      group: 'proportion',
      default: 1.24,
      min: 0.96,
      max: 1.56,
      step: 0.06
    },
    mullionCount: {
      type: 'number',
      group: 'structure',
      default: 2,
      min: 1,
      max: 3,
      step: 1
    },
    hasSafetyRail: {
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
      step: 0.05
    },
    nightMode: {
      type: 'boolean',
      group: 'state',
      default: false
    }
  },
  presets: {
    default_hero: {
      label: 'Galvanized Roof Hatch',
      values: { colorway: 'galvanized_slate', accentColor: '', hatchWidth: 1.24, mullionCount: 2, hasSafetyRail: true, openAmount: 0.0, nightMode: false }
    },
    compact_min: {
      label: 'Compact Service Skylight',
      values: { colorway: 'galvanized_slate', accentColor: '', hatchWidth: 0.96, mullionCount: 1, hasSafetyRail: false, openAmount: 0.0, nightMode: false }
    },
    grand_max: {
      label: 'Wide Safety Access Hatch',
      values: { colorway: 'safety_yellow', accentColor: '', hatchWidth: 1.56, mullionCount: 3, hasSafetyRail: true, openAmount: 0.70, nightMode: false }
    },
    night_or_state: {
      label: 'Night Infiltration Hatch',
      values: { colorway: 'galvanized_slate', accentColor: '#00E5FF', hatchWidth: 1.30, mullionCount: 2, hasSafetyRail: true, openAmount: 0.45, nightMode: true }
    },
    alt_silhouette: {
      label: 'Patina Observatory Hatch',
      values: { colorway: 'copper_patina', accentColor: '#FF9E2C', hatchWidth: 1.44, mullionCount: 2, hasSafetyRail: false, openAmount: 0.25, nightMode: false }
    }
  },
  relatedAssets: [
    'rooftop_hvac_unit',
    'industrial_wall_ladder',
    'rooftop_vent_stack',
    'emergency_access_beacon'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, clampInt, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeTaperedTube,
    makeStrutBetween, bakeConvexEdgeHighlight, buildTelescopingPiston,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['galvanized_slate', 'safety_yellow', 'copper_patina'], 'galvanized_slate');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const hatchWidth = clamp(options.hatchWidth, 0.96, 1.56, 1.24);
  const mullionCount = clampInt(options.mullionCount, 1, 3, 2);
  const hasSafetyRail = options.hasSafetyRail !== undefined ? Boolean(options.hasSafetyRail) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);

  setAppliedOptions({
    colorway, accentColor, hatchWidth, mullionCount, hasSafetyRail, openAmount, nightMode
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
    galvanized_slate: {
      curb: '#767E8A',
      frame: '#5A6574',
      trim: '#323842',
      hardware: '#B4C0CC',
      accent: '#E07A2E',
      glass: '#8FD3F4',
      glow: '#FF9E2C'
    },
    safety_yellow: {
      curb: '#6F7680',
      frame: '#D9A426',
      trim: '#2D323B',
      hardware: '#B8C4D0',
      accent: '#C93B4B',
      glass: '#99D8F5',
      glow: '#FF9E2C'
    },
    copper_patina: {
      curb: '#7D7A72',
      frame: '#5B8A7B',
      trim: '#3D3732',
      hardware: '#C79458',
      accent: '#D4A24C',
      glass: '#A4DFDF',
      glow: '#00E5FF'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.galvanized_slate;
  const glowHex = resolveHex(accentColor, pal.glow);
  const smooth = clamp(roleProfile.smoothness, 2.2, 2.65, 2.45);

  const baseW = hatchWidth;
  const baseD = 0.96;
  const apronH = 0.048;
  const apronW = baseW + 0.26;
  const apronD = baseD + 0.26;
  const curbH = 0.34;
  const wallThick = 0.088;
  const innerW = baseW - wallThick * 2;
  const innerD = baseD - wallThick * 2;
  const curbTopY = apronH + curbH - 0.010;
  const lidW = baseW + 0.044;
  const lidD = baseD + 0.044;
  const lidThick = 0.068;
  const lidRailW = 0.076;
  const lidHingeY = curbTopY + 0.012;
  const lidHingeZ = -baseD * 0.5 - 0.012;
  const openRad = openAmount * 1.32;

  const L = strictLayout({
    baseW, baseD, apronH, apronW, apronD, curbH, wallThick,
    innerW, innerD, curbTopY, lidW, lidD, lidThick, lidRailW,
    lidHingeY, lidHingeZ, openRad, mullionCount, hasSafetyRail
  });

  const matCurb = makeMat('mat_hatch_curb', 'stone_mineral', {
    color: pal.curb, roughness: 0.88, metalness: 0.02, microKind: 'stone', weathering: 'subtle'
  });
  const matFrame = makeMat('mat_hatch_frame', 'primary_surface', {
    color: pal.frame, roughness: 0.44, metalness: 0.32, hdrMetalness: 0.68, microKind: 'panel_lines', weathering: 'subtle'
  });
  const matTrim = makeMat('mat_hatch_trim', 'secondary_trim', {
    color: pal.trim, roughness: 0.76, metalness: 0.04, microKind: 'rubber'
  });
  const matHardware = makeMat('mat_hatch_hardware', 'metal_hardware', {
    color: pal.hardware, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matChrome = makeMat('mat_hatch_chrome', 'metal_hardware', {
    color: '#D4DEE8', roughness: 0.16, metalness: 0.58, hdrMetalness: 0.92
  });
  const matAccent = makeMat('mat_hatch_accent', 'secondary_trim', {
    color: pal.accent, roughness: 0.42, metalness: 0.08
  });
  const matGlass = makeMat('mat_hatch_glass', 'glass_clear', {
    color: pal.glass, roughness: 0.10, metalness: 0.14,
    transparent: true, opacity: 0.40, depthWrite: false, side: THREE.FrontSide
  });
  const matEmissive = makeMat('mat_hatch_emissive', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.10,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.22,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.galvanized_slate;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_hatch_curb) matByName.mat_hatch_curb.color.set(p.curb);
    if (matByName.mat_hatch_frame) matByName.mat_hatch_frame.color.set(p.frame);
    if (matByName.mat_hatch_trim) matByName.mat_hatch_trim.color.set(p.trim);
    if (matByName.mat_hatch_hardware) matByName.mat_hatch_hardware.color.set(p.hardware);
    if (matByName.mat_hatch_accent) matByName.mat_hatch_accent.color.set(p.accent);
    if (matByName.mat_hatch_glass) matByName.mat_hatch_glass.color.set(p.glass);
    if (matByName.mat_hatch_emissive) {
      matByName.mat_hatch_emissive.color.set(gHex);
      setDayEmissive(matByName.mat_hatch_emissive, gHex, 0.22);
      setNightEmissive(matByName.mat_hatch_emissive, gHex, 1.45);
    }
  });

  // --- Primary Base: Roof Flashing Apron & Hollow Curb Well ---
  const apronGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.apronW, L.apronH, L.apronD, 0.012, { segments: 2, smoothness: smooth, taper: 0.96 }));
  const apronMesh = markNamedPart(makeMesh('hatch_flashing_apron', apronGeo, matCurb));
  apronMesh.position.set(0, L.apronH * 0.5, 0);
  animGroup.add(apronMesh);
  apronGeo.dispose();

  const curbGeo = makeRecessedPanel(L.baseW, L.curbH, L.baseD, L.wallThick, L.curbH * 0.84, 0.014, { upAxis: '+y' });
  const curbMesh = markNamedPart(makeMesh('hatch_curb_base', curbGeo, matFrame));
  curbMesh.position.set(0, L.apronH - 0.010 + L.curbH * 0.5, 0);
  animGroup.add(curbMesh);
  curbGeo.dispose();

  // Interior stairwell dark floor grate & trim lining
  const shaftFloorGeo = makeRoundedBox(L.innerW - 0.016, 0.022, L.innerD - 0.016, 0.005, 1, 2.5);
  const shaftFloor = markNamedPart(makeMesh('hatch_shaft_grate', shaftFloorGeo, matTrim));
  shaftFloor.position.set(0, L.apronH + 0.052, 0);
  animGroup.add(shaftFloor);
  shaftFloorGeo.dispose();

  // Interior wall-mounted steel ladder rungs on inner +Z wall
  const ladderHalfSpan = Math.min(0.22, L.innerW * 0.28);
  const innerFrontZ = L.innerD * 0.5 - 0.036;
  for (const sgn of [-1, 1]) {
    const tag = sgn > 0 ? 'l' : 'r';
    const stile = makeStrutBetween(
      `hatch_ladder_stile_${tag}`,
      [sgn * ladderHalfSpan, L.apronH + 0.045, innerFrontZ],
      [sgn * ladderHalfSpan, L.curbTopY - 0.055, innerFrontZ],
      0.014, matHardware, { embed: 0.012, radialSeg: 8, parent: animGroup }
    );
    if (sgn > 0) markNamedPart(stile);
  }
  for (const [rIdx, ry] of [[1, L.apronH + 0.135], [2, L.apronH + 0.245]]) {
    makeStrutBetween(
      `hatch_ladder_rung_${rIdx}`,
      [-ladderHalfSpan, ry, innerFrontZ],
      [ladderHalfSpan, ry, innerFrontZ],
      0.012, matHardware, { embed: 0.012, radialSeg: 8, parent: animGroup }
    );
  }

  // Localized interior safety step glow strip
  const stepLightGeo = makeRoundedBox(L.innerW * 0.48, 0.016, 0.014, 0.004, 1, 2.4);
  const stepLight = markNamedPart(makeMesh('hatch_interior_strip', stepLightGeo, matEmissive, false));
  stepLight.position.set(0, L.curbTopY - 0.032, L.innerD * 0.5 - 0.006);
  animGroup.add(stepLight);
  stepLightGeo.dispose();

  // Top EPDM weatherproof gasket rim (4 non-overlapping bars inset from curb outer faces)
  const gThick = 0.016;
  const gWidth = 0.038;
  const gY = L.curbTopY + gThick * 0.5 - 0.003;
  const gasketFBGeo = makeRoundedBox(L.baseW - 0.044, gThick, gWidth, 0.005, 1, 2.4);
  const gasketLRGeo = makeRoundedBox(gWidth, gThick, L.baseD - 0.044 - gWidth * 2, 0.005, 1, 2.4);
  for (const sz of [-1, 1]) {
    const gFB = makeMesh(`hatch_gasket_${sz > 0 ? 'f' : 'b'}`, gasketFBGeo, matTrim);
    gFB.position.set(0, gY, sz * (L.baseD * 0.5 - 0.022 - gWidth * 0.5));
    animGroup.add(gFB);
  }
  for (const sx of [-1, 1]) {
    const gLR = makeMesh(`hatch_gasket_${sx > 0 ? 'l' : 'r'}`, gasketLRGeo, matTrim);
    gLR.position.set(sx * (L.baseW * 0.5 - 0.022 - gWidth * 0.5), gY, 0);
    animGroup.add(gLR);
  }
  gasketFBGeo.dispose();
  gasketLRGeo.dispose();

  // Corner gusset brackets & perimeter flashing anchor bolts
  const cornerGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.064, L.curbH - 0.028, 0.064, 0.010, 1, 2.6));
  const rBolt = 0.014;
  const boltGeo = new THREE.CylinderGeometry(rBolt, rBolt * 1.15, 0.018, 6);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
      const gusset = makeMesh(`hatch_corner_gusset_${tag}`, cornerGeo, matHardware);
      gusset.position.set(sx * (L.baseW * 0.5 - 0.018), L.apronH - 0.010 + L.curbH * 0.5, sz * (L.baseD * 0.5 - 0.018));
      animGroup.add(gusset);

      const bolt = makeMesh(`hatch_apron_bolt_${tag}`, boltGeo, matHardware);
      bolt.position.set(sx * (L.apronW * 0.5 - 0.055), L.apronH + 0.006, sz * (L.apronD * 0.5 - 0.055));
      animGroup.add(bolt);
    }
    const sideBolt = makeMesh(`hatch_apron_bolt_mid_${sx > 0 ? 'l' : 'r'}`, boltGeo, matHardware);
    sideBolt.position.set(sx * (L.apronW * 0.5 - 0.055), L.apronH + 0.006, 0);
    animGroup.add(sideBolt);
  }
  for (const sz of [-1, 1]) {
    const fbBolt = makeMesh(`hatch_apron_bolt_mid_${sz > 0 ? 'f' : 'b'}`, boltGeo, matHardware);
    fbBolt.position.set(0, L.apronH + 0.006, sz * (L.apronD * 0.5 - 0.055));
    animGroup.add(fbBolt);
  }
  cornerGeo.dispose();
  boltGeo.dispose();

  // Front industrial stencil decal on +Z curb face
  const matStencilDecal = makeCanvasDecal('mat_hatch_stencil', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#252A32';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = '#E0A82E';
    for (let x = -h; x < w + h; x += 28) {
      ctx2d.beginPath();
      ctx2d.moveTo(x, 0);
      ctx2d.lineTo(x + 14, 0);
      ctx2d.lineTo(x + 4, 18);
      ctx2d.lineTo(x - 10, 18);
      ctx2d.closePath();
      ctx2d.fill();
    }
    ctx2d.strokeStyle = '#B4C0CC';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(6, 6, w - 12, h - 12);
    ctx2d.fillStyle = '#F2F6FA';
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('ROOF ACCESS · 04', w * 0.5, h * 0.62, w - 32);
  }, { width: 256, height: 96, roughness: 0.42, metalness: 0.15 });
  mountSurfaceDecal('hatch_front_stencil', curbMesh, matStencilDecal, [Math.min(0.56, L.baseW * 0.52), 0.16], {
    face: '+z',
    offsetUV: [0, -0.015],
    surfaceOffset: 0.0055,
    parent: animGroup
  });

  // Front catch strike plate for latch affordance
  const strikeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11, 0.064, 0.030, 0.008, 1, 2.6));
  const strikePlate = markNamedPart(makeMesh('hatch_latch_strike', strikeGeo, matHardware));
  strikePlate.position.set(0, L.curbTopY - 0.044, L.baseD * 0.5 + 0.012);
  animGroup.add(strikePlate);
  strikeGeo.dispose();

  // Asymmetric left-side (+X) weatherproof junction box, conduit & status beacon
  const jboxGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068, 0.145, 0.125, 0.010, 2, smooth));
  const jbox = markNamedPart(makeMesh('hatch_junction_box', jboxGeo, matTrim));
  jbox.position.set(L.baseW * 0.5 + 0.026, L.apronH + L.curbH * 0.48, -L.baseD * 0.20);
  animGroup.add(jbox);
  jboxGeo.dispose();

  const conduitGeo = makeTaperedTube([
    [L.baseW * 0.5 + 0.036, L.apronH + L.curbH * 0.40, -L.baseD * 0.20],
    [L.baseW * 0.5 + 0.056, L.apronH + 0.065, -L.baseD * 0.20],
    [L.baseW * 0.5 + 0.056, L.apronH - 0.010, -L.baseD * 0.20]
  ], 0.012, 10, 8);
  const conduit = makeMesh('hatch_conduit_pipe', conduitGeo, matHardware);
  animGroup.add(conduit);
  conduitGeo.dispose();

  // Status beacon mounted on left-rear flashing apron outside lid sweep envelope
  const beaconX = L.baseW * 0.5 + 0.072;
  const beaconZ = -L.baseD * 0.5 - 0.048;
  const beaconStemGeo = new THREE.CylinderGeometry(0.016, 0.024, 0.14, 10);
  const beaconStem = makeMesh('hatch_beacon_stem', beaconStemGeo, matTrim);
  beaconStem.position.set(beaconX, L.apronH + 0.062, beaconZ);
  animGroup.add(beaconStem);
  beaconStemGeo.dispose();

  const rBeacon = 0.028;
  const beaconDomeGeo = new THREE.SphereGeometry(rBeacon, 12, 10);
  const beaconDome = markNamedPart(makeMesh('hatch_status_beacon', beaconDomeGeo, matEmissive, false));
  beaconDome.position.set(beaconX, L.apronH + 0.140, beaconZ);
  animGroup.add(beaconDome);
  beaconDomeGeo.dispose();

  // Rear heavy-duty barrel hinge knuckles (3 knuckles along -Z upper rim)
  const hingeXs = [-L.baseW * 0.34, 0, L.baseW * 0.34];
  const knuckleBaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068, 0.064, 0.034, 0.008, 1, 2.6));
  const pinGeo = new THREE.CylinderGeometry(0.015, 0.015, 0.088, 10);
  for (let i = 0; i < hingeXs.length; i++) {
    const hx = hingeXs[i];
    const baseKnuckle = makeMesh(`hatch_hinge_base_${i + 1}`, knuckleBaseGeo, matHardware);
    baseKnuckle.position.set(hx, L.lidHingeY - 0.026, L.lidHingeZ + 0.006);
    animGroup.add(baseKnuckle);

    const pin = makeMesh(`hatch_hinge_pin_${i + 1}`, pinGeo, matChrome);
    pin.rotation.z = Math.PI * 0.5;
    pin.position.set(hx, L.lidHingeY, L.lidHingeZ);
    animGroup.add(pin);
  }
  knuckleBaseGeo.dispose();
  pinGeo.dispose();

  // Optional perimeter safety grab rails (strictly outside lid sweep width)
  if (L.hasSafetyRail) {
    const rRail = 0.018;
    const railX = L.baseW * 0.5 + 0.072;
    const railTopY = L.curbTopY + 0.30;
    const railFrontZ = L.baseD * 0.38;
    const railRearZ = -L.baseD * 0.24;
    const flangeGeo = new THREE.CylinderGeometry(0.042, 0.046, 0.020, 10);

    for (const sgn of [-1, 1]) {
      const tag = sgn > 0 ? 'l' : 'r';
      const rx = sgn * railX;
      const railGeo = makeTaperedTube([
        [rx, L.apronH - 0.006, railFrontZ],
        [rx, railTopY - 0.04, railFrontZ],
        [rx, railTopY, railFrontZ - 0.05],
        [rx, railTopY, railRearZ + 0.05],
        [rx, railTopY - 0.04, railRearZ],
        [rx, L.apronH - 0.006, railRearZ]
      ], rRail, 22, 10);
      const railMesh = markNamedPart(makeMesh(`hatch_safety_rail_${tag}`, railGeo, matAccent));
      animGroup.add(railMesh);
      railGeo.dispose();

      for (const [fTag, fz] of [['f', railFrontZ], ['b', railRearZ]]) {
        const fl = makeMesh(`hatch_rail_flange_${tag}_${fTag}`, flangeGeo, matHardware);
        fl.position.set(rx, L.apronH + 0.005, fz);
        animGroup.add(fl);
      }
    }
    flangeGeo.dispose();
  }

  // --- Articulated Hinged Skylight Lid (Zeroed Rest Pose on lid_pivot) ---
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.lidHingeY, L.lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-82, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-L.openRad, 0, 0] });

  const lidCenterZ = L.baseD * 0.5 + 0.012;
  const lidY = L.lidThick * 0.5;
  const railFBGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.lidW, L.lidThick, L.lidRailW, 0.012, { segments: 2, smoothness: smooth }));
  const railLRGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.lidRailW, L.lidThick, L.lidD - L.lidRailW * 2 + 0.012, 0.012, { segments: 2, smoothness: smooth }));

  const railFront = markNamedPart(makeMesh('hatch_lid_rail_f', railFBGeo, matFrame));
  railFront.position.set(0, lidY, lidCenterZ + L.lidD * 0.5 - L.lidRailW * 0.5);
  const railBack = makeMesh('hatch_lid_rail_b', railFBGeo, matFrame);
  railBack.position.set(0, lidY, lidCenterZ - L.lidD * 0.5 + L.lidRailW * 0.5);
  lidOffset.add(railFront, railBack);
  railFBGeo.dispose();

  for (const sx of [-1, 1]) {
    const railSide = makeMesh(`hatch_lid_rail_${sx > 0 ? 'l' : 'r'}`, railLRGeo, matFrame);
    railSide.position.set(sx * (L.lidW * 0.5 - L.lidRailW * 0.5), lidY, lidCenterZ);
    lidOffset.add(railSide);
  }
  railLRGeo.dispose();

  // Corner cap brackets on skylight frame
  const lidCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.088, L.lidThick + 0.012, 0.088, 0.010, 1, 2.6));
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const cap = makeMesh(`hatch_lid_cap_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, lidCapGeo, matHardware);
      cap.position.set(
        sx * (L.lidW * 0.5 - 0.040),
        lidY + 0.002,
        lidCenterZ + sz * (L.lidD * 0.5 - 0.040)
      );
      lidOffset.add(cap);
    }
  }
  lidCapGeo.dispose();

  // Recessed tempered glass skylight pane
  const glassW = L.lidW - L.lidRailW * 2 + 0.024;
  const glassD = L.lidD - L.lidRailW * 2 + 0.024;
  const glassGeo = makeRoundedBox(glassW, 0.020, glassD, 0.006, 1, 2.4);
  const glassMesh = markNamedPart(makeMesh('hatch_skylight_glass', glassGeo, matGlass, false));
  glassMesh.position.set(0, L.lidThick * 0.62, lidCenterZ);
  lidOffset.add(glassMesh);
  glassGeo.dispose();

  // Structural aluminum mullion ribs across glazing (1..3 driven by mullionCount)
  const mullionGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036, 0.034, glassD + 0.016, 0.006, 1, 2.6));
  for (let mi = 0; mi < L.mullionCount; mi++) {
    const frac = (mi + 1) / (L.mullionCount + 1) - 0.5;
    const mx = frac * (L.lidW - L.lidRailW * 2);
    const mullion = makeMesh(`hatch_skylight_mullion_${mi + 1}`, mullionGeo, matHardware);
    mullion.position.set(mx, L.lidThick * 0.68, lidCenterZ);
    lidOffset.add(mullion);
  }
  mullionGeo.dispose();

  // Rear lid hinge straps attached to lidOffset
  const lidStrapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.052, 0.024, 0.11, 0.006, 1, 2.6));
  for (let i = 0; i < hingeXs.length; i++) {
    const strap = makeMesh(`hatch_lid_hinge_strap_${i + 1}`, lidStrapGeo, matHardware);
    strap.position.set(hingeXs[i], L.lidThick + 0.004, 0.048);
    lidOffset.add(strap);
  }
  lidStrapGeo.dispose();

  // Front T-handle compression latch (high-contrast focal affordance)
  const latchBaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.10, 0.056, 0.034, 0.008, 1, 2.6));
  const latchBase = markNamedPart(makeMesh('hatch_lid_latch_base', latchBaseGeo, matHardware));
  latchBase.position.set(0, L.lidThick * 0.42, lidCenterZ + L.lidD * 0.5 + 0.012);
  lidOffset.add(latchBase);
  latchBaseGeo.dispose();

  const latchStemGeo = new THREE.CylinderGeometry(0.013, 0.013, 0.042, 8);
  const latchStem = makeMesh('hatch_lid_latch_stem', latchStemGeo, matChrome);
  latchStem.rotation.x = Math.PI * 0.5;
  latchStem.position.set(0, L.lidThick * 0.42, lidCenterZ + L.lidD * 0.5 + 0.038);
  lidOffset.add(latchStem);
  latchStemGeo.dispose();

  const handleBarGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.16, 0.028, 0.028, 0.010, 2, 2.4));
  const handleBar = markNamedPart(makeMesh('hatch_lid_handle', handleBarGeo, matAccent));
  handleBar.position.set(0, L.lidThick * 0.42, lidCenterZ + L.lidD * 0.5 + 0.058);
  lidOffset.add(handleBar);
  handleBarGeo.dispose();

  // Coupled dual telescoping hydraulic gas struts inside curb well
  const strutX = L.innerW * 0.5 - 0.028;
  for (const sgn of [-1, 1]) {
    const tag = sgn > 0 ? 'l' : 'r';
    buildTelescopingPiston(
      `hatch_gas_strut_${tag}`,
      animGroup,
      [sgn * strutX, L.curbTopY - 0.24, -L.baseD * 0.34],
      lidOffset,
      [sgn * strutX, -0.008, 0.28],
      [0.018, 0.010],
      { cylinder: matTrim, rod: matChrome },
      { embed: 0.010, maxStrokeRatio: 2.0, limitsDeg: { x: [-95, 95], y: [-20, 20] } }
    );
  }

  // --- Standard Sockets & Analytical Colliders ---
  addSocket('interior_socket', animGroup, [0, L.apronH + 0.08, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', lidOffset, [0, L.lidThick + 0.024, lidCenterZ], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(curbMesh, {
    name: 'col_hatch_curb',
    type: 'box',
    parentNode: animGroup,
    layer: 'architecture'
  });
  addAutoCollider(lidOffset, {
    name: 'col_hatch_lid',
    type: 'box',
    parentNode: lidOffset,
    layer: 'mechanism'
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