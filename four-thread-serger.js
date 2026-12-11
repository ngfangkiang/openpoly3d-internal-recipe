// Asset: four_thread_serger | Pack: crafting_resource | OpenPoly3D V1.0 Recipe
// Blueprint: Chunky vinyl-stylized 4-thread overlock serger with recessed looper bay, hinged front cover, 4 color-coded tension dials, rear 4-cone spool tree, and clip-on trim catcher.

export const meta = {
  id: 'four_thread_serger',
  name: 'Four-Thread Serger',
  pack: 'crafting_resource',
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
  affordances: ['placeable_floor', 'crafting_station', 'openable_cover', 'customizable_colorway'],
  sceneTags: ['sewing', 'serger', 'overlock', 'tailoring', 'crafting', 'atelier', 'machine'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 24, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Needle plate sewing workspace under the presser foot for fabric swatches or small tools',
    top_stack: 'Top deck of the serger housing for pincushions, spools, or small notions',
    slot_1: 'Rear accessory tray corner next to the spool stand for bobbins or snips'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'atelier_cream',
      options: ['atelier_cream', 'studio_teal', 'industrial_slate']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    bodyWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.48,
      min: 0.40,
      max: 0.56,
      step: 0.02
    },
    hasTrimCatcher: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasThreadTree: {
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
    }
  },
  presets: {
    default_hero: {
      label: 'Atelier Cream Serger',
      values: { colorway: 'atelier_cream', accentColor: '', bodyWidth: 0.48, hasTrimCatcher: true, hasThreadTree: true, openAmount: 0.0, nightMode: false }
    },
    compact_min: {
      label: 'Compact Storage Mode',
      values: { colorway: 'industrial_slate', accentColor: '', bodyWidth: 0.40, hasTrimCatcher: false, hasThreadTree: false, openAmount: 0.0, nightMode: false }
    },
    grand_max: {
      label: 'Pro Wide Open-Looper',
      values: { colorway: 'studio_teal', accentColor: '#FF9E2C', bodyWidth: 0.56, hasTrimCatcher: true, hasThreadTree: true, openAmount: 0.8, nightMode: false }
    },
    night_or_state: {
      label: 'Late-Night Atelier Lamp',
      values: { colorway: 'atelier_cream', accentColor: '#FFE8A3', bodyWidth: 0.50, hasTrimCatcher: true, hasThreadTree: true, openAmount: 0.4, nightMode: true }
    },
    alt_silhouette: {
      label: 'Free-Arm Threading View',
      values: { colorway: 'studio_teal', accentColor: '#00E5FF', bodyWidth: 0.46, hasTrimCatcher: false, hasThreadTree: true, openAmount: 1.0, nightMode: false }
    }
  },
  relatedAssets: [
    'tailor_dress_form',
    'fabric_bolt_rack',
    'electric_steam_iron',
    'sewing_notion_box'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube,
    makeBeveledExtrude, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['atelier_cream', 'studio_teal', 'industrial_slate'], 'atelier_cream');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const bodyWidth = clamp(options.bodyWidth, 0.40, 0.56, 0.48);
  const hasTrimCatcher = options.hasTrimCatcher !== undefined ? Boolean(options.hasTrimCatcher) : true;
  const hasThreadTree = options.hasThreadTree !== undefined ? Boolean(options.hasThreadTree) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);

  setAppliedOptions({
    colorway, accentColor, bodyWidth, hasTrimCatcher, hasThreadTree, openAmount, nightMode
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
    atelier_cream:    { body: '#F4EFE4', trim: '#D6CCBC', dark: '#3A404A', steel: '#C2CCD6', brass: '#D4A24C', cloth: '#C94B5C', lamp: '#FFE8A3', power: '#38D996' },
    studio_teal:      { body: '#49989E', trim: '#EBF2F2', dark: '#2D3740', steel: '#C6D1DB', brass: '#DFB15B', cloth: '#E07A5F', lamp: '#FFF0C2', power: '#00E5FF' },
    industrial_slate: { body: '#586270', trim: '#3E4652', dark: '#272C34', steel: '#B9C4CF', brass: '#D4A24C', cloth: '#3B6E9C', lamp: '#DCEEFF', power: '#FF9E2C' }
  };
  const pal = PALETTES[colorway] || PALETTES.atelier_cream;
  const lampHex = resolveHex(accentColor, pal.lamp);
  const powerHex = resolveHex(accentColor, pal.power);

  const W = bodyWidth;
  const baseH = 0.092;
  const baseD = 0.30;
  const footH = 0.022;
  const deckTopY = footH + baseH;
  const looperW = W * 0.54;
  const looperH = 0.145;
  const looperD = baseD * 0.88;
  const looperX = W * 0.5 - looperW * 0.5 - 0.008;
  const looperY = deckTopY + looperH * 0.5 - 0.006;
  const looperFrontZ = looperD * 0.5 + 0.008;
  const looperRecessD = 0.088;
  const headH = 0.118;
  const headW = W * 0.94;
  const headD = baseD * 0.84;
  const headY = deckTopY + looperH + headH * 0.5 - 0.014;
  const topY = headY + headH * 0.5;
  const throatX = -W * 0.30;
  const needlePlateY = deckTopY + 0.005;
  const spoolDeckW = W * 0.86;
  const spoolDeckD = 0.145;
  const spoolDeckH = 0.044;
  const spoolDeckZ = -baseD * 0.5 - spoolDeckD * 0.5 + 0.024;
  const rWheel = 0.064;
  const rDial = 0.019;
  const rMast = 0.0075;
  const antennaTopY = topY + 0.24;
  const smooth = clamp(roleProfile.smoothness, 2.2, 2.55, 2.35);

  const L = strictLayout({
    W, baseH, baseD, footH, deckTopY,
    looperW, looperH, looperD, looperX, looperY, looperFrontZ, looperRecessD,
    headH, headW, headD, headY, topY, throatX, needlePlateY,
    spoolDeckW, spoolDeckD, spoolDeckH, spoolDeckZ,
    rWheel, rDial, rMast, antennaTopY, smooth,
    hasTrimCatcher, hasThreadTree
  });

  const matBody = makeMat('mat_serger_body', 'primary_surface', {
    color: pal.body, roughness: 0.42, metalness: 0.04, weathering: 'none', clearcoat: 0.18, clearcoatRoughness: 0.32
  });
  const matTrim = makeMat('mat_serger_trim', 'secondary_trim', {
    color: pal.trim, roughness: 0.50, metalness: 0.04, weathering: 'none'
  });
  const matDark = makeMat('mat_serger_rubber', 'secondary_trim', {
    color: pal.dark, roughness: 0.86, metalness: 0.02, microTexture: true, microKind: 'rubber'
  });
  const matSteel = makeMat('mat_serger_steel', 'metal_hardware', {
    color: pal.steel, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
  });
  const matBrass = makeMat('mat_serger_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.28, metalness: 0.55, hdrMetalness: 0.88
  });
  const matCloth = makeMat('mat_serger_cloth', 'cloth_accent', {
    color: pal.cloth, roughness: 0.88, metalness: 0.0, microTexture: true, microKind: 'cloth_fold'
  });
  const matBin = makeMat('mat_serger_bin', 'glass_clear', {
    color: '#D8EEF5', roughness: 0.16, metalness: 0.05, transparent: true, opacity: 0.52, depthWrite: false
  });
  const matWorkLed = makeMat('mat_serger_work_led', 'emissive_core', {
    color: lampHex, roughness: 0.12, metalness: 0.08,
    emissive: lampHex, emissiveIntensity: nightMode ? 1.55 : 0.16,
    dayEmissive: lampHex, dayEmissiveIntensity: 0.16,
    nightEmissive: lampHex, nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });
  const matPowerLed = makeMat('mat_serger_power_led', 'emissive_core', {
    color: powerHex, roughness: 0.12, metalness: 0.10,
    emissive: powerHex, emissiveIntensity: nightMode ? 1.45 : 0.28,
    dayEmissive: powerHex, dayEmissiveIntensity: 0.28,
    nightEmissive: powerHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  const THREAD_COLORS = ['#F4C430', '#38B26B', '#E04F5F', '#3B82F6'];
  const threadMats = THREAD_COLORS.map((hex, i) => makeMat(`mat_thread_${i + 1}`, 'cloth_accent', {
    color: hex, roughness: 0.78, metalness: 0.02, microTexture: true, microKind: 'cloth_fold'
  }));

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.atelier_cream;
    const lHex = rHex(applied.accentColor, p.lamp);
    const pHex = rHex(applied.accentColor, p.power);
    if (matByName.mat_serger_body) matByName.mat_serger_body.color.set(p.body);
    if (matByName.mat_serger_trim) matByName.mat_serger_trim.color.set(p.trim);
    if (matByName.mat_serger_rubber) matByName.mat_serger_rubber.color.set(p.dark);
    if (matByName.mat_serger_steel) matByName.mat_serger_steel.color.set(p.steel);
    if (matByName.mat_serger_brass) matByName.mat_serger_brass.color.set(p.brass);
    if (matByName.mat_serger_cloth) matByName.mat_serger_cloth.color.set(p.cloth);
    if (matByName.mat_serger_work_led) {
      matByName.mat_serger_work_led.color.set(lHex);
      setDayEmissive(matByName.mat_serger_work_led, lHex, 0.16);
      setNightEmissive(matByName.mat_serger_work_led, lHex, 1.55);
    }
    if (matByName.mat_serger_power_led) {
      matByName.mat_serger_power_led.color.set(pHex);
      setDayEmissive(matByName.mat_serger_power_led, pHex, 0.28);
      setNightEmissive(matByName.mat_serger_power_led, pHex, 1.45);
    }
  });

  // 1. Rubber Suction Feet & Main Base Deck
  const footGeo = makeLatheProfile([
    [0, 0], [0.028, 0], [0.026, 0.008], [0.020, 0.018], [0.018, L.footH + 0.008], [0, L.footH + 0.008]
  ], 14);
  for (const [fx, fz, tag] of [
    [-L.W * 0.40, L.baseD * 0.36, 'fl'], [L.W * 0.40, L.baseD * 0.36, 'fr'],
    [-L.W * 0.40, -L.baseD * 0.36, 'bl'], [L.W * 0.40, -L.baseD * 0.36, 'br']
  ]) {
    const foot = makeMesh(`serger_foot_${tag}`, footGeo, matDark);
    foot.position.set(fx, 0, fz);
    animGroup.add(foot);
  }
  footGeo.dispose();

  const baseGeo = makeRoundedBox(L.W, L.baseH, L.baseD, 0.022, 2, L.smooth);
  const baseMesh = markNamedPart(makeMesh('serger_base_bed', baseGeo, matBody));
  baseMesh.position.set(0, L.footH + L.baseH * 0.5, 0);
  animGroup.add(baseMesh);
  baseGeo.dispose();

  const lowerTrimGeo = makeRoundedBox(L.W + 0.006, 0.018, L.baseD + 0.006, 0.008, 1, 2.6);
  const lowerTrim = makeMesh('serger_base_band', lowerTrimGeo, matTrim);
  lowerTrim.position.set(0, L.footH + 0.024, 0);
  animGroup.add(lowerTrim);
  lowerTrimGeo.dispose();

  // 2. Recessed Looper Bay Column (True Hollow Cavity on +Z)
  const looperBayGeo = makeRecessedPanel(
    L.looperW, L.looperH, L.looperD, 0.020, L.looperRecessD, 0.012, { face: '+z' }
  );
  const looperBay = markNamedPart(makeMesh('serger_looper_column', looperBayGeo, matBody));
  looperBay.position.set(L.looperX, L.looperY, 0.008);
  animGroup.add(looperBay);
  looperBayGeo.dispose();

  // Interior Looper Mechanics (Upper/Lower Loopers, Drive Shaft & Knife Block)
  const cavityBackZ = L.looperFrontZ - L.looperRecessD;
  const shaftGeo = new THREE.CylinderGeometry(0.010, 0.010, L.looperW * 0.68, 10);
  shaftGeo.rotateZ(Math.PI / 2);
  const looperShaft = makeMesh('looper_drive_shaft', shaftGeo, matSteel);
  looperShaft.position.set(L.looperX, L.looperY - 0.022, cavityBackZ + 0.032);
  animGroup.add(looperShaft);
  shaftGeo.dispose();

  const upperLooperGeo = makeTaperedTube([
    [L.looperX + 0.045, L.looperY - 0.022, cavityBackZ + 0.032],
    [L.looperX + 0.012, L.looperY + 0.012, cavityBackZ + 0.052],
    [L.looperX - 0.045, L.looperY + 0.032, cavityBackZ + 0.046]
  ], [0.007, 0.0055, 0.003], 12, 8);
  animGroup.add(makeMesh('looper_upper_arm', upperLooperGeo, matSteel));
  upperLooperGeo.dispose();

  const lowerLooperGeo = makeTaperedTube([
    [L.looperX - 0.028, L.looperY - 0.032, cavityBackZ + 0.034],
    [L.looperX - 0.055, L.looperY - 0.010, cavityBackZ + 0.054],
    [L.looperX - 0.018, L.looperY + 0.014, cavityBackZ + 0.058]
  ], [0.007, 0.005, 0.003], 12, 8);
  animGroup.add(makeMesh('looper_lower_arm', lowerLooperGeo, matBrass));
  lowerLooperGeo.dispose();

  const knifeBlockGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.038, 0.046, 0.032, 0.006, 1, 2.8));
  const knifeBlock = makeMesh('looper_knife_block', knifeBlockGeo, matDark);
  knifeBlock.position.set(L.looperX - L.looperW * 0.26, L.looperY + 0.010, cavityBackZ + 0.042);
  animGroup.add(knifeBlock);
  knifeBlockGeo.dispose();

  for (let gi = 0; gi < 4; gi++) {
    const guidePin = makeMesh(
      `looper_guide_pin_${gi + 1}`,
      new THREE.CylinderGeometry(0.005, 0.005, 0.026, 8).rotateX(Math.PI / 2),
      threadMats[gi]
    );
    guidePin.position.set(L.looperX - 0.042 + gi * 0.032, L.looperY - 0.040, cavityBackZ + 0.024);
    animGroup.add(guidePin);
  }

  // 3. Hinged Front Looper Cover Door (Zeroed Rest Pose + Outward +Y Swing)
  const doorPivot = markNamedPart(mountPivotAtLocal(
    'door_r_pivot',
    animGroup,
    [L.looperX + L.looperW * 0.5 - 0.004, L.looperY, L.looperFrontZ + 0.004],
    {
      role: 'looper_cover_hinge',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['y'],
      limitsDeg: { y: [0, 105] },
      defaultOpenRatio: openAmount
    }
  ));
  const doorOffset = makeOffsetGroup(doorPivot, 'door_r_open_offset', { rot: [0, openAmount * 1.65, 0] });

  const doorPanelW = L.looperW - 0.008;
  const doorPanelH = L.looperH - 0.008;
  const doorThick = 0.020;
  const doorGeo = makeRoundedBox(doorPanelW, doorPanelH, doorThick, 0.009, 2, L.smooth);
  const doorMesh = markNamedPart(makeMesh('serger_looper_door', doorGeo, matBody));
  doorMesh.position.set(-doorPanelW * 0.5 + 0.004, 0, doorThick * 0.5);
  doorOffset.add(doorMesh);
  doorGeo.dispose();

  const pullGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.028, 0.056, 0.012, 0.005, 1, 2.8));
  const doorPull = makeMesh('serger_door_latch', pullGeo, matTrim);
  doorPull.position.set(-doorPanelW + 0.028, 0.012, doorThick + 0.002);
  doorOffset.add(doorPull);
  pullGeo.dispose();

  const matChartDecal = makeCanvasDecal('mat_looper_chart_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#F7F5EE';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#3A404A';
    ctx2d.lineWidth = 5;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#2B313B';
    ctx2d.font = 'bold 18px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('4-THREAD GUIDE', w * 0.5, 32, w - 28);
    const cols = ['#F4C430', '#38B26B', '#E04F5F', '#3B82F6'];
    for (let i = 0; i < 4; i++) {
      ctx2d.strokeStyle = cols[i];
      ctx2d.lineWidth = 6;
      ctx2d.beginPath();
      ctx2d.moveTo(28 + i * 56, 48);
      ctx2d.bezierCurveTo(28 + i * 56, 86, 46 + i * 52, 76, 46 + i * 52, 110);
      ctx2d.stroke();
      ctx2d.fillStyle = cols[i];
      ctx2d.beginPath();
      ctx2d.arc(46 + i * 52, 110, 7, 0, Math.PI * 2);
      ctx2d.fill();
    }
  }, { width: 256, height: 128, roughness: 0.45, metalness: 0.02 });
  mountSurfaceDecal('serger_threading_chart', doorMesh, matChartDecal, [doorPanelW * 0.78, doorPanelH * 0.68], {
    face: '-z',
    surfaceOffset: 0.0045,
    parent: doorOffset
  });

  // 4. Upper Overhanging Head, Needle Throat & 4 Color-Coded Tension Dials
  const headGeo = makeRoundedBox(L.headW, L.headH, L.headD, 0.024, 2, L.smooth);
  const headMesh = markNamedPart(makeMesh('serger_upper_head', headGeo, matBody));
  headMesh.position.set(0.008, L.headY, 0.002);
  animGroup.add(headMesh);
  headGeo.dispose();

  const needleBlockGeo = makeRoundedBox(0.115, 0.082, L.headD * 0.86, 0.018, 2, L.smooth);
  const needleBlock = markNamedPart(makeMesh('serger_needle_head', needleBlockGeo, matTrim));
  needleBlock.position.set(L.throatX, L.headY - L.headH * 0.48, 0.014);
  animGroup.add(needleBlock);
  needleBlockGeo.dispose();

  // Work Light LED under cantilevered head
  const ledHousingGeo = makeRoundedBox(0.068, 0.016, 0.026, 0.005, 1, 2.6);
  const ledHousing = makeMesh('serger_led_bezel', ledHousingGeo, matDark);
  ledHousing.position.set(L.throatX + 0.072, L.headY - L.headH * 0.5 + 0.002, 0.048);
  animGroup.add(ledHousing);
  ledHousingGeo.dispose();

  const ledLensGeo = makeRoundedBox(0.054, 0.010, 0.018, 0.004, 1, 2.4);
  const workLed = markNamedPart(makeMesh('serger_work_led', ledLensGeo, matWorkLed, false));
  workLed.position.set(L.throatX + 0.072, L.headY - L.headH * 0.5 - 0.004, 0.048);
  animGroup.add(workLed);
  ledLensGeo.dispose();

  // 4 Signature Color-Coded Tension Dials on Upper Front Face (+Z)
  const dialGeo = makeLatheProfile([
    [0, 0], [L.rDial, 0], [L.rDial, 0.016], [L.rDial * 0.84, 0.024], [L.rDial * 0.72, 0.026], [0, 0.026]
  ], 16);
  dialGeo.rotateX(Math.PI / 2);
  const dialCollarGeo = new THREE.TorusGeometry(L.rDial * 0.92, 0.0045, 8, 16);
  const slotGeo = makeRoundedBox(0.012, 0.068, 0.012, 0.003, 1, 2.6);

  const dialStartX = -L.W * 0.14;
  const dialStepX = L.W * 0.165;
  const headFrontZ = L.headD * 0.5 + 0.002;
  for (let i = 0; i < 4; i++) {
    const dx = dialStartX + i * dialStepX;
    const slot = makeMesh(`tension_slot_${i + 1}`, slotGeo, matDark);
    slot.position.set(dx, L.headY + 0.004, headFrontZ - 0.002);
    animGroup.add(slot);

    const dial = markNamedPart(makeMesh(`tension_dial_${i + 1}`, dialGeo, matTrim));
    dial.position.set(dx, L.headY - 0.006, headFrontZ - 0.002);
    animGroup.add(dial);

    const ring = makeMesh(`tension_ring_${i + 1}`, dialCollarGeo, threadMats[i]);
    ring.position.set(dx, L.headY - 0.006, headFrontZ + 0.012);
    animGroup.add(ring);
  }
  dialGeo.dispose();
  dialCollarGeo.dispose();
  slotGeo.dispose();

  const matBrandDecal = makeCanvasDecal('mat_serger_brand_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#2B313B';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = '#F4EFE4';
    ctx2d.font = 'bold 24px sans-serif';
    ctx2d.textAlign = 'left';
    ctx2d.fillText('OVERLOCK 400D', 18, 38, w - 36);
    const cols = ['#F4C430', '#38B26B', '#E04F5F', '#3B82F6'];
    for (let i = 0; i < 4; i++) {
      ctx2d.fillStyle = cols[i];
      ctx2d.fillRect(18 + i * 54, 48, 42, 8);
    }
  }, { width: 256, height: 64, roughness: 0.36, metalness: 0.18 });
  mountSurfaceDecal('serger_front_badge', headMesh, matBrandDecal, [0.16, 0.036], {
    face: '+z',
    offsetUV: [-L.headW * 0.28, 0.022],
    surfaceOffset: 0.0045,
    parent: animGroup
  });

  // 5. Needle Plate, Twin Needles, Presser Foot & Articulated Lifter Lever
  const plateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.118, 0.012, 0.148, 0.004, 1, 2.8));
  const needlePlate = markNamedPart(makeMesh('serger_needle_plate', plateGeo, matSteel));
  needlePlate.position.set(L.throatX, L.needlePlateY, 0.026);
  animGroup.add(needlePlate);
  plateGeo.dispose();

  const presserBarGeo = new THREE.CylinderGeometry(0.0065, 0.0065, 0.088, 10);
  const presserBar = makeMesh('serger_presser_bar', presserBarGeo, matSteel);
  presserBar.position.set(L.throatX - 0.008, L.needlePlateY + 0.050, 0.016);
  animGroup.add(presserBar);
  presserBarGeo.dispose();

  const presserLiftY = openAmount * 0.012;
  const footShoeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.034, 0.010, 0.064, 0.004, 1, 2.6));
  const presserFoot = markNamedPart(makeMesh('serger_presser_foot', footShoeGeo, matSteel));
  presserFoot.position.set(L.throatX - 0.004, L.needlePlateY + 0.012 + presserLiftY, 0.028);
  animGroup.add(presserFoot);
  footShoeGeo.dispose();

  const needleClampGeo = makeRoundedBox(0.026, 0.022, 0.022, 0.004, 1, 2.8);
  const needleClamp = makeMesh('serger_needle_clamp', needleClampGeo, matDark);
  needleClamp.position.set(L.throatX + 0.010, L.needlePlateY + 0.068, 0.028);
  animGroup.add(needleClamp);
  needleClampGeo.dispose();

  const needleGeo = new THREE.CylinderGeometry(0.0022, 0.0008, 0.056, 8);
  for (const [nx, tag] of [[-0.005, 'l'], [0.005, 'r']]) {
    const needle = makeMesh(`serger_needle_${tag}`, needleGeo, matSteel);
    needle.position.set(L.throatX + 0.010 + nx, L.needlePlateY + 0.036, 0.028);
    animGroup.add(needle);
  }
  needleGeo.dispose();

  const knifeGuardGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.012, -0.018], [0.014, -0.018], [0.014, 0.018], [-0.006, 0.012]],
    0.008, 0.002, { axis: 'x', cornerRadius: 0.003 }
  ));
  const knifeGuard = makeMesh('serger_knife_guard', knifeGuardGeo, matBrass);
  knifeGuard.position.set(L.throatX + 0.030, L.needlePlateY + 0.024, 0.044);
  animGroup.add(knifeGuard);
  knifeGuardGeo.dispose();

  const leverPivot = markNamedPart(mountPivotAtLocal(
    'lever_pivot',
    animGroup,
    [L.throatX - 0.018, L.headY - 0.022, -L.headD * 0.44],
    {
      role: 'presser_foot_lever',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['x'],
      limitsDeg: { x: [-48, 0] },
      defaultOpenRatio: openAmount
    }
  ));
  const leverOffset = makeOffsetGroup(leverPivot, 'lever_lift_offset', { rot: [-openAmount * 0.72, 0, 0] });
  const leverArmGeo = makeTaperedTube([
    [0, 0, 0.012], [0, -0.008, -0.032], [0, -0.026, -0.048]
  ], [0.007, 0.006, 0.009], 8, 8);
  leverOffset.add(makeMesh('serger_presser_lever', leverArmGeo, matDark));
  leverArmGeo.dispose();

  // 6. Right-Side Handwheel, Side Adjustment Dials & Power Switch
  const handwheelPivot = markNamedPart(mountPivotAtLocal(
    'handwheel_pivot',
    animGroup,
    [L.W * 0.5 + 0.022, L.looperY + 0.052, -0.012],
    {
      role: 'handwheel_spin',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['x'],
      limitsDeg: { x: [-360, 360] }
    }
  ));
  const wheelGeo = makeLatheProfile([
    [0, -0.028], [L.rWheel * 0.56, -0.028], [L.rWheel * 0.92, -0.018],
    [L.rWheel, -0.008], [L.rWheel, 0.014], [L.rWheel * 0.86, 0.024],
    [L.rWheel * 0.36, 0.024], [0, 0.018]
  ], 20);
  wheelGeo.rotateZ(-Math.PI / 2);
  const wheelMesh = markNamedPart(makeMesh('serger_handwheel', wheelGeo, matTrim));
  handwheelPivot.add(wheelMesh);
  wheelGeo.dispose();

  const wheelCapGeo = new THREE.CylinderGeometry(L.rWheel * 0.34, L.rWheel * 0.34, 0.012, 14);
  wheelCapGeo.rotateZ(-Math.PI / 2);
  const wheelCap = makeMesh('serger_handwheel_cap', wheelCapGeo, matDark);
  wheelCap.position.set(0.022, 0, 0);
  handwheelPivot.add(wheelCap);
  wheelCapGeo.dispose();

  const ribGeo = makeRoundedBox(0.022, 0.010, 0.010, 0.003, 1, 2.4);
  for (let ri = 0; ri < 6; ri++) {
    const ang = (ri / 6) * Math.PI * 2;
    const rib = makeMesh(`handwheel_grip_${ri + 1}`, ribGeo, matDark);
    rib.position.set(0.003, Math.cos(ang) * (L.rWheel - 0.002), Math.sin(ang) * (L.rWheel - 0.002));
    rib.rotation.x = ang;
    handwheelPivot.add(rib);
  }
  ribGeo.dispose();

  // Axle bridge embedding handwheel into main column
  makeStrutBetween(
    'handwheel_axle_bridge',
    [L.W * 0.5 - 0.032, L.looperY + 0.052, -0.012],
    [L.W * 0.5 + 0.018, L.looperY + 0.052, -0.012],
    0.016, matSteel, { parent: animGroup }
  );

  // Stitch Length & Differential Feed Side Dials (+X)
  const sideDialGeo = makeLatheProfile([
    [0, 0], [0.022, 0], [0.022, 0.016], [0.018, 0.020], [0, 0.020]
  ], 14);
  sideDialGeo.rotateZ(-Math.PI / 2);
  for (const [sy, sz, tag] of [
    [L.looperY - 0.018, 0.052, 'stitch_len'],
    [L.looperY - 0.026, -0.048, 'diff_feed']
  ]) {
    const sDial = makeMesh(`side_dial_${tag}`, sideDialGeo, matDark);
    sDial.position.set(L.W * 0.5 - 0.008, sy, sz);
    animGroup.add(sDial);
  }
  sideDialGeo.dispose();

  // Power Switch + Glowing Indicator LED on Lower +X
  const switchBezelGeo = makeRoundedBox(0.016, 0.036, 0.054, 0.004, 1, 2.6);
  const switchBezel = makeMesh('serger_power_panel', switchBezelGeo, matDark);
  switchBezel.position.set(L.W * 0.5 + 0.002, L.footH + L.baseH * 0.52, -0.052);
  animGroup.add(switchBezel);
  switchBezelGeo.dispose();

  const powerLed = markNamedPart(makeMesh('serger_power_led', new THREE.SphereGeometry(0.008, 10, 8), matPowerLed, false));
  powerLed.position.set(L.W * 0.5 + 0.010, L.footH + L.baseH * 0.58, -0.034);
  animGroup.add(powerLed);

  // 7. Top Carry Handle & Back-3/4 Ventilation Louvers
  const handleArchGeo = makeTaperedTube([
    [-L.W * 0.14, L.topY - 0.008, -0.026],
    [-L.W * 0.10, L.topY + 0.036, -0.026],
    [L.W * 0.10, L.topY + 0.036, -0.026],
    [L.W * 0.14, L.topY - 0.008, -0.026]
  ], [0.012, 0.013, 0.013, 0.012], 14, 10);
  animGroup.add(markNamedPart(makeMesh('serger_carry_handle', handleArchGeo, matTrim)));
  handleArchGeo.dispose();

  const louverGeo = makeRoundedBox(0.11, 0.009, 0.010, 0.003, 1, 2.4);
  for (let li = 0; li < 4; li++) {
    const louver = makeMesh(`rear_louver_${li + 1}`, louverGeo, matDark);
    louver.position.set(L.looperX, L.looperY + 0.038 - li * 0.022, -L.looperD * 0.5 + 0.004);
    animGroup.add(louver);
  }
  louverGeo.dispose();

  // 8. Rear 4-Spool Thread Stand, 4 Tapered Cones & Optional Antenna Tree
  const spoolDeckGeo = makeRoundedBox(L.spoolDeckW, L.spoolDeckH, L.spoolDeckD, 0.014, 2, L.smooth);
  const spoolDeck = markNamedPart(makeMesh('serger_spool_deck', spoolDeckGeo, matTrim));
  spoolDeck.position.set(0.012, L.footH + L.spoolDeckH * 0.5, L.spoolDeckZ);
  animGroup.add(spoolDeck);
  spoolDeckGeo.dispose();

  const spoolTopY = L.footH + L.spoolDeckH;
  const coneAdapterGeo = makeLatheProfile([
    [0, 0], [0.034, 0], [0.032, 0.010], [0.018, 0.022], [0, 0.022]
  ], 14);
  const coneThreadGeo = makeLatheProfile([
    [0, 0.006], [0.031, 0.006], [0.030, 0.014], [0.021, 0.118], [0.013, 0.128], [0, 0.128]
  ], 16);
  const coneCoreGeo = new THREE.CylinderGeometry(0.008, 0.010, 0.145, 10);

  const coneSpacing = (L.spoolDeckW - 0.092) / 3;
  const coneStartX = 0.012 - (L.spoolDeckW - 0.092) * 0.5;
  const coneZ = L.spoolDeckZ - 0.012;

  for (let ci = 0; ci < 4; ci++) {
    const cx = coneStartX + ci * coneSpacing;
    const adapter = makeMesh(`spool_adapter_${ci + 1}`, coneAdapterGeo, matDark);
    adapter.position.set(cx, spoolTopY - 0.004, coneZ);
    animGroup.add(adapter);

    const cone = markNamedPart(makeMesh(`thread_cone_${ci + 1}`, coneThreadGeo, threadMats[ci]));
    cone.position.set(cx, spoolTopY + 0.004, coneZ);
    cone.rotation.y = (rand() - 0.5) * 0.4;
    animGroup.add(cone);

    const core = makeMesh(`thread_core_${ci + 1}`, coneCoreGeo, matDark);
    core.position.set(cx, spoolTopY + 0.072, coneZ);
    animGroup.add(core);
  }
  coneAdapterGeo.dispose();
  coneThreadGeo.dispose();
  coneCoreGeo.dispose();

  // Telescoping Thread Antenna Mast (Extended vs Retracted by hasThreadTree)
  const mastX = 0.012;
  const mastZ = L.spoolDeckZ - L.spoolDeckD * 0.36;
  const mastTopY = L.hasThreadTree ? L.antennaTopY : L.topY - 0.025;
  makeStrutBetween(
    'serger_antenna_mast',
    [mastX, spoolTopY - 0.010, mastZ],
    [mastX, mastTopY, mastZ],
    [L.rMast * 1.15, L.rMast * 0.85], matSteel, { parent: animGroup }
  );

  if (L.hasThreadTree) {
    const barW = L.spoolDeckW * 0.92;
    const barGeo = makeRoundedBox(barW, 0.018, 0.024, 0.006, 1, 2.6);
    const antennaBar = markNamedPart(makeMesh('serger_antenna_bar', barGeo, matTrim));
    antennaBar.position.set(mastX, L.antennaTopY, mastZ + 0.014);
    animGroup.add(antennaBar);
    barGeo.dispose();

    const eyeletGeo = new THREE.TorusGeometry(0.011, 0.0028, 8, 12);
    eyeletGeo.rotateX(Math.PI / 2);
    for (let ti = 0; ti < 4; ti++) {
      const cx = coneStartX + ti * coneSpacing;
      const dx = dialStartX + ti * dialStepX;
      const eyelet = makeMesh(`antenna_eyelet_${ti + 1}`, eyeletGeo, matBrass);
      eyelet.position.set(cx, L.antennaTopY, coneZ);
      animGroup.add(eyelet);

      makeStrutBetween(
        `antenna_arm_${ti + 1}`,
        [cx, L.antennaTopY, mastZ + 0.014],
        [cx, L.antennaTopY, coneZ - 0.008],
        0.0032, matSteel, { parent: animGroup }
      );

      const strandGeo = makeTaperedTube([
        [cx, spoolTopY + 0.132, coneZ],
        [cx, L.antennaTopY + 0.004, coneZ],
        [(cx + dx) * 0.5, L.topY + 0.075, -0.02],
        [dx, L.headY + 0.036, headFrontZ + 0.002]
      ], 0.0022, 16, 6);
      animGroup.add(makeMesh(`thread_strand_${ti + 1}`, strandGeo, threadMats[ti], false));
      strandGeo.dispose();
    }
    eyeletGeo.dispose();
  }

  // 9. Optional Clip-On Fabric Trim Catcher & Swatch (Structure Knob)
  if (L.hasTrimCatcher) {
    const binW = L.W * 0.44;
    const binH = L.baseH * 0.88;
    const binD = 0.095;
    const binGeo = makeRecessedPanel(binW, binH, binD, 0.009, binH * 0.82, 0.008, { upAxis: '+y' });
    const trimBin = markNamedPart(makeMesh('serger_trim_catcher', binGeo, matBin, false));
    trimBin.position.set(-L.W * 0.25, L.footH + binH * 0.5 + 0.004, L.baseD * 0.5 + binD * 0.5 - 0.008);
    animGroup.add(trimBin);
    binGeo.dispose();

    const clipGeo = makeRoundedBox(0.028, 0.018, 0.026, 0.004, 1, 2.6);
    const binClip = makeMesh('trim_catcher_clip', clipGeo, matTrim);
    binClip.position.set(-L.W * 0.25, L.deckTopY - 0.006, L.baseD * 0.5 + 0.002);
    animGroup.add(binClip);
    clipGeo.dispose();

    const swatchGeo = makeRoundedBox(0.115, 0.008, 0.145, 0.003, 1, 2.2);
    const swatch = markNamedPart(makeMesh('serger_fabric_swatch', swatchGeo, matCloth));
    swatch.position.set(L.throatX - 0.012, L.needlePlateY + 0.008, 0.044);
    swatch.rotation.y = 0.06;
    animGroup.add(swatch);
    swatchGeo.dispose();
  }

  // 10. Sockets & Analytical Colliders
  addSocket('interior_socket', animGroup, [L.throatX, L.needlePlateY + 0.012, 0.032], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', animGroup, [0.008, L.topY, 0.024], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', animGroup, [-L.W * 0.34, spoolTopY, L.spoolDeckZ], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });

  addAutoCollider([baseMesh, looperBay, headMesh], {
    name: 'col_serger_body',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(spoolDeck, {
    name: 'col_spool_stand',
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