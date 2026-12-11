// Asset: microchip_tray | Pack: retro_tech | OpenPoly3D V1.0 Recipe
// ESD JEDEC Semiconductor Carrier Tray with Hinged Polycarbonate Lid & Populated QFP Microchip Array
// Archetype: interactive_prop | Rig: hinge_mechanism | Pivot: bottom-center

export const meta = {
  id: 'microchip_tray',
  name: 'ESD Microchip Carrier Tray',
  pack: 'retro_tech',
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
  affordances: ['placeable_floor', 'openable_container', 'stackable_prop', 'customizable_colorway'],
  sceneTags: ['microchip', 'semiconductor', 'electronics', 'tray', 'tech', 'lab', 'cleanroom', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Center of conductive tray bed for hero semiconductor die or calibration chip',
    slot_1: 'Front-left inspection pocket for single removable IC package',
    top_stack: 'Top center of closed ESD cover for stacking additional carrier trays or lab tools'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'esd_carbon',
      options: ['esd_carbon', 'cleanroom_blue', 'vintage_beige']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    trayWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.72,
      min: 0.56,
      max: 0.88,
      step: 0.04
    },
    chipGridCols: {
      type: 'integer',
      group: 'structure',
      default: 4,
      min: 2,
      max: 4,
      step: 1
    },
    isPopulated: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    openAmount: {
      type: 'number',
      group: 'state',
      default: 0.30,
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
      label: 'ESD Carbon 12-Chip Tray',
      values: { colorway: 'esd_carbon', accentColor: '', trayWidth: 0.72, chipGridCols: 4, isPopulated: true, openAmount: 0.30, nightMode: false }
    },
    compact_min: {
      label: 'Compact Empty Vintage Tray',
      values: { colorway: 'vintage_beige', accentColor: '', trayWidth: 0.56, chipGridCols: 2, isPopulated: false, openAmount: 0.0, nightMode: false }
    },
    grand_max: {
      label: 'Wide Cleanroom Open Array',
      values: { colorway: 'cleanroom_blue', accentColor: '', trayWidth: 0.88, chipGridCols: 4, isPopulated: true, openAmount: 0.65, nightMode: false }
    },
    night_or_state: {
      label: 'Night Lab Active ESD Tray',
      values: { colorway: 'esd_carbon', accentColor: '#00E5FF', trayWidth: 0.76, chipGridCols: 3, isPopulated: true, openAmount: 0.45, nightMode: true }
    },
    alt_silhouette: {
      label: 'Empty Cleanroom Carrier',
      values: { colorway: 'cleanroom_blue', accentColor: '#FF9E2C', trayWidth: 0.80, chipGridCols: 3, isPopulated: false, openAmount: 0.15, nightMode: false }
    }
  },
  relatedAssets: [
    'esd_soldering_station',
    'silicon_wafer_cassette',
    'benchtop_oscilloscope',
    'anti_static_component_bin'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, clampInt, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel,
    makeBeveledExtrude, makeLatheProfile, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['esd_carbon', 'cleanroom_blue', 'vintage_beige'], 'esd_carbon');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const trayWidth = clamp(options.trayWidth, 0.56, 0.88, 0.72);
  const chipGridCols = clampInt(options.chipGridCols, 2, 4, 4);
  const isPopulated = options.isPopulated !== undefined ? Boolean(options.isPopulated) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.30);
  const nightMode = Boolean(options.nightMode);

  setAppliedOptions({
    colorway, accentColor, trayWidth, chipGridCols, isPopulated, openAmount, nightMode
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
    esd_carbon:     { body: '#343A44', trim: '#4C5563', mat: '#272C34', steel: '#B8C4D0', gold: '#E0AE46', chip: '#242830', die: '#627488', glass: '#8FD3F4', led: '#00E5FF', pin1: '#FF9E2C' },
    cleanroom_blue: { body: '#2F5E9E', trim: '#4A7BB8', mat: '#1E3C66', steel: '#C4D0DC', gold: '#E6B84C', chip: '#232830', die: '#75889C', glass: '#B5E4FA', led: '#38F29A', pin1: '#FFCA3A' },
    vintage_beige:  { body: '#C4B69B', trim: '#8C7E66', mat: '#4A463E', steel: '#A8B2BC', gold: '#D4A24C', chip: '#2B2B2E', die: '#5D6672', glass: '#D8E6D8', led: '#FF9E2C', pin1: '#D9483B' }
  };
  const pal = PALETTES[colorway] || PALETTES.esd_carbon;
  const ledHex = resolveHex(accentColor, pal.led);

  const trayW = trayWidth;
  const trayD = trayW * 0.68;
  const trayH = 0.072;
  const footH = 0.016;
  const wallThick = 0.036;
  const recessDepth = trayH * 0.66;
  const innerW = trayW - wallThick * 2;
  const innerD = trayD - wallThick * 2;
  const cavityFloorY = footH + (trayH - recessDepth);
  const lidH = 0.030;
  const lidRailW = 0.034;
  const lidHingeY = footH + trayH;
  const lidHingeZ = -trayD * 0.5;
  const gridRows = chipGridCols >= 4 ? 3 : 2;
  const smoothness = roleProfile.smoothness || 2.4;

  const L = strictLayout({
    trayW, trayD, trayH, footH, wallThick, recessDepth,
    innerW, innerD, cavityFloorY, lidH, lidRailW, lidHingeY, lidHingeZ,
    chipGridCols, gridRows, smoothness
  });

  const matBody = makeMat('mat_tray_body', 'primary_surface', {
    color: pal.body, roughness: 0.72, metalness: 0.04,
    microTexture: true, microKind: 'panel_lines'
  });
  const matTrim = makeMat('mat_tray_trim', 'secondary_trim', {
    color: pal.trim, roughness: 0.56, metalness: 0.06,
    microTexture: true, microKind: 'rubber'
  });
  const matBed = makeMat('mat_tray_bed', 'secondary_trim', {
    color: pal.mat, roughness: 0.84, metalness: 0.02,
    microTexture: true, microKind: 'rubber'
  });
  const matSteel = makeMat('mat_metal_steel', 'metal_hardware', {
    color: pal.steel, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.90
  });
  const matGold = makeMat('mat_gold_pins', 'metal_hardware', {
    color: pal.gold, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92
  });
  const matChip = makeMat('mat_chip_epoxy', 'primary_surface', {
    color: pal.chip, roughness: 0.78, metalness: 0.04
  });
  const matDie = makeMat('mat_chip_die', 'metal_hardware', {
    color: pal.die, roughness: 0.22, metalness: 0.52, hdrMetalness: 0.84
  });
  const matPin1 = makeMat('mat_pin1_marker', 'secondary_trim', {
    color: pal.pin1, roughness: 0.44, metalness: 0.06
  });
  const matGlass = makeMat('mat_esd_glass', 'glass_clear', {
    color: pal.glass, roughness: 0.12, metalness: 0.12,
    transparent: true, opacity: 0.40, depthWrite: false, side: THREE.FrontSide
  });
  const matLed = makeMat('mat_esd_led', 'emissive_core', {
    color: ledHex, roughness: 0.14, metalness: 0.15,
    emissive: ledHex, emissiveIntensity: nightMode ? 1.45 : 0.22,
    dayEmissive: ledHex, dayEmissiveIntensity: 0.22,
    nightEmissive: ledHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.esd_carbon;
    const lHex = rHex(applied.accentColor, p.led);
    if (matByName.mat_tray_body) matByName.mat_tray_body.color.set(p.body);
    if (matByName.mat_tray_trim) matByName.mat_tray_trim.color.set(p.trim);
    if (matByName.mat_tray_bed) matByName.mat_tray_bed.color.set(p.mat);
    if (matByName.mat_metal_steel) matByName.mat_metal_steel.color.set(p.steel);
    if (matByName.mat_gold_pins) matByName.mat_gold_pins.color.set(p.gold);
    if (matByName.mat_chip_epoxy) matByName.mat_chip_epoxy.color.set(p.chip);
    if (matByName.mat_chip_die) matByName.mat_chip_die.color.set(p.die);
    if (matByName.mat_pin1_marker) matByName.mat_pin1_marker.color.set(p.pin1);
    if (matByName.mat_esd_glass) matByName.mat_esd_glass.color.set(p.glass);
    if (matByName.mat_esd_led) {
      matByName.mat_esd_led.color.set(lHex);
      setDayEmissive(matByName.mat_esd_led, lHex, 0.22);
      setNightEmissive(matByName.mat_esd_led, lHex, 1.45);
    }
  });

  const baseGeo = makeRecessedPanel(L.trayW, L.trayH, L.trayD, L.wallThick, L.recessDepth, 0.010, { upAxis: '+y' });
  const baseMesh = markNamedPart(makeMesh('tray_base_body', baseGeo, matBody));
  baseMesh.position.set(0, L.footH + L.trayH * 0.5, 0);
  animGroup.add(baseMesh);
  baseGeo.dispose();

  const bedThick = 0.008;
  const bedGeo = makeRoundedBox(L.innerW - 0.012, bedThick, L.innerD - 0.012, 0.002, 1, 2.4);
  const bedMesh = markNamedPart(makeMesh('tray_esd_bed', bedGeo, matBed));
  bedMesh.position.set(0, L.cavityFloorY + bedThick * 0.5 - 0.001, 0);
  animGroup.add(bedMesh);
  bedGeo.dispose();

  const footGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.088, L.footH + 0.004, 0.072, 0.006, 1, 2.8));
  const bumperGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044, L.trayH + 0.008, 0.044, 0.007, 1, 2.6));
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const foot = makeMesh(`tray_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matTrim);
      foot.position.set(sx * (L.trayW * 0.5 - 0.068), L.footH * 0.5, sz * (L.trayD * 0.5 - 0.058));
      animGroup.add(foot);

      if (!(sx > 0 && sz > 0)) {
        const bumper = makeMesh(`tray_corner_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, bumperGeo, matTrim);
        bumper.position.set(sx * (L.trayW * 0.5 - 0.014), L.footH + L.trayH * 0.5, sz * (L.trayD * 0.5 - 0.014));
        animGroup.add(bumper);
      }
    }
  }
  footGeo.dispose();
  bumperGeo.dispose();

  const pin1Pts = [[-0.026, -0.026], [0.026, -0.026], [0.026, 0.006], [0.006, 0.026], [-0.026, 0.026]];
  const pin1Geo = bakeConvexEdgeHighlight(makeBeveledExtrude(pin1Pts, L.trayH + 0.010, 0.004, {
    axis: 'y', cornerRadius: 0.003, bevelSegments: 1
  }));
  const pin1Corner = markNamedPart(makeMesh('pin1_index_bevel', pin1Geo, matPin1));
  pin1Corner.position.set(L.trayW * 0.5 - 0.014, L.footH + L.trayH * 0.5, L.trayD * 0.5 - 0.014);
  animGroup.add(pin1Corner);
  pin1Geo.dispose();

  const gripGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.026, 0.024, L.trayD * 0.44, 0.006, 1, L.smoothness));
  for (const sx of [-1, 1]) {
    const grip = markNamedPart(makeMesh(`side_grip_${sx > 0 ? 'l' : 'r'}`, gripGeo, matTrim));
    grip.position.set(sx * (L.trayW * 0.5 + 0.007), L.footH + L.trayH * 0.56, 0);
    animGroup.add(grip);
  }
  gripGeo.dispose();

  const studGeo = makeLatheProfile([
    [0, 0], [0.018, 0], [0.018, 0.006], [0.011, 0.008], [0.011, 0.016], [0.015, 0.018], [0.013, 0.023], [0, 0.023]
  ], 12);
  const groundStud = markNamedPart(makeMesh('esd_ground_stud', studGeo, matGold));
  groundStud.rotation.z = Math.PI * 0.5;
  groundStud.position.set(-L.trayW * 0.5 + 0.004, L.footH + L.trayH * 0.54, L.trayD * 0.30);
  animGroup.add(groundStud);
  studGeo.dispose();

  const catchGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056, 0.036, 0.022, 0.005, 1, 2.6));
  for (const sx of [-1, 1]) {
    const latchCatch = markNamedPart(makeMesh(`front_catch_${sx > 0 ? 'l' : 'r'}`, catchGeo, matSteel));
    latchCatch.position.set(sx * (L.trayW * 0.34), L.footH + L.trayH * 0.64, L.trayD * 0.5 + 0.006);
    animGroup.add(latchCatch);
  }
  catchGeo.dispose();

  const podGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.072, 0.032, 0.018, 0.005, 1, 2.6));
  const esdPod = markNamedPart(makeMesh('esd_monitor_pod', podGeo, matTrim));
  esdPod.position.set(L.trayW * 0.20, L.footH + L.trayH * 0.56, L.trayD * 0.5 + 0.005);
  animGroup.add(esdPod);
  podGeo.dispose();

  const ledGeo = makeRoundedBox(0.044, 0.012, 0.010, 0.003, 1, 2.4);
  const esdLed = markNamedPart(makeMesh('esd_status_led', ledGeo, matLed, false));
  esdLed.position.set(L.trayW * 0.20, L.footH + L.trayH * 0.56, L.trayD * 0.5 + 0.012);
  animGroup.add(esdLed);
  ledGeo.dispose();

  const knuckleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.064, 0.034, 0.028, 0.006, 1, 2.6));
  for (const sx of [-1, 1]) {
    const knuckle = markNamedPart(makeMesh(`hinge_knuckle_${sx > 0 ? 'l' : 'r'}`, knuckleGeo, matSteel));
    knuckle.position.set(sx * (L.trayW * 0.30), L.lidHingeY - 0.008, L.lidHingeZ - 0.006);
    animGroup.add(knuckle);
  }
  knuckleGeo.dispose();

  const rPin = 0.007;
  const hingePinGeo = new THREE.CylinderGeometry(rPin, rPin, L.trayW * 0.70, 8);
  const hingePin = markNamedPart(makeMesh('hinge_axle_pin', hingePinGeo, matSteel));
  hingePin.rotation.z = Math.PI * 0.5;
  hingePin.position.set(0, L.lidHingeY, L.lidHingeZ - 0.008);
  animGroup.add(hingePin);
  hingePinGeo.dispose();

  const cellW = (L.innerW - 0.024) / L.chipGridCols;
  const cellD = (L.innerD - 0.024) / L.gridRows;
  const bedTopY = L.cavityFloorY + bedThick - 0.001;
  const divH = L.recessDepth * 0.58;
  const divThick = 0.009;

  const divZGeo = makeRoundedBox(divThick, divH, L.innerD - 0.018, 0.002, 1, 2.4);
  for (let c = 1; c < L.chipGridCols; c++) {
    const xPos = -L.innerW * 0.5 + 0.012 + c * cellW;
    const ribZ = makeMesh(`pocket_div_z_${c}`, divZGeo, matTrim);
    ribZ.position.set(xPos, bedTopY + divH * 0.5 - 0.002, 0);
    animGroup.add(ribZ);
  }
  divZGeo.dispose();

  const divXGeo = makeRoundedBox(L.innerW - 0.018, divH - 0.006, divThick, 0.002, 1, 2.4);
  for (let r = 1; r < L.gridRows; r++) {
    const zPos = -L.innerD * 0.5 + 0.012 + r * cellD;
    const ribX = makeMesh(`pocket_div_x_${r}`, divXGeo, matTrim);
    ribX.position.set(0, bedTopY + (divH - 0.006) * 0.5 - 0.002, zPos);
    animGroup.add(ribX);
  }
  divXGeo.dispose();

  let firstSlotX = 0;
  let firstSlotZ = 0;
  const chipW = Math.min(cellW, cellD) * 0.64;
  const chipH = 0.016;
  const leadSpan = chipW + 0.018;
  const leadH = 0.005;
  const rDot = Math.max(0.004, chipW * 0.065);

  const chipPkgGeo = bakeConvexEdgeHighlight(makeRoundedBox(chipW, chipH, chipW, 0.003, 1, 2.8));
  const chipDieGeo = bakeConvexEdgeHighlight(makeRoundedBox(chipW * 0.56, 0.005, chipW * 0.56, 0.0015, 1, 2.4));
  const leadXGeo = makeRoundedBox(leadSpan, leadH, chipW * 0.72, 0.001, 1, 2.2);
  const leadZGeo = makeRoundedBox(chipW * 0.72, leadH, leadSpan, 0.001, 1, 2.2);
  const pinDotGeo = new THREE.CylinderGeometry(rDot, rDot, 0.003, 8);

  for (let c = 0; c < L.chipGridCols; c++) {
    for (let r = 0; r < L.gridRows; r++) {
      const cx = -L.innerW * 0.5 + 0.012 + (c + 0.5) * cellW;
      const cz = -L.innerD * 0.5 + 0.012 + (r + 0.5) * cellD;
      if (c === L.chipGridCols - 1 && r === L.gridRows - 1) {
        firstSlotX = cx;
        firstSlotZ = cz;
      }
      if (!isPopulated) continue;

      const pkg = makeMesh(`microchip_pkg_${c}_${r}`, chipPkgGeo, matChip);
      pkg.position.set(cx, bedTopY + chipH * 0.5 + 0.001, cz);
      animGroup.add(pkg);

      const die = makeMesh(`microchip_die_${c}_${r}`, chipDieGeo, matDie);
      die.position.set(cx, bedTopY + chipH + 0.003, cz);
      animGroup.add(die);

      const leadsX = makeMesh(`microchip_leads_x_${c}_${r}`, leadXGeo, matGold);
      leadsX.position.set(cx, bedTopY + leadH * 0.5 + 0.001, cz);
      animGroup.add(leadsX);

      const leadsZ = makeMesh(`microchip_leads_z_${c}_${r}`, leadZGeo, matGold);
      leadsZ.position.set(cx, bedTopY + leadH * 0.5 + 0.0035, cz);
      animGroup.add(leadsZ);

      const dot = makeMesh(`microchip_pin1_${c}_${r}`, pinDotGeo, matGold, false);
      dot.position.set(cx + chipW * 0.34, bedTopY + chipH + 0.0015, cz + chipW * 0.34);
      animGroup.add(dot);
    }
  }
  chipPkgGeo.dispose();
  chipDieGeo.dispose();
  leadXGeo.dispose();
  leadZGeo.dispose();
  pinDotGeo.dispose();

  const matFrontLabel = makeCanvasDecal('mat_tray_front_label', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#F4F1E6';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#242830';
    ctx2d.lineWidth = 5;
    ctx2d.strokeRect(6, 6, w - 12, h - 12);
    ctx2d.fillStyle = '#F2B83B';
    ctx2d.fillRect(14, 14, 88, h - 28);
    ctx2d.fillStyle = '#1E2228';
    ctx2d.beginPath();
    ctx2d.moveTo(58, 24);
    ctx2d.lineTo(90, h - 24);
    ctx2d.lineTo(26, h - 24);
    ctx2d.closePath();
    ctx2d.fill();
    ctx2d.fillStyle = '#F2B83B';
    ctx2d.font = 'bold 42px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('!', 58, h - 34, 48);
    ctx2d.fillStyle = '#1A1E24';
    ctx2d.font = 'bold 28px monospace';
    ctx2d.textAlign = 'left';
    ctx2d.fillText('JEDEC ESD-TRAY', 116, 48, w - 134);
    ctx2d.font = 'bold 20px monospace';
    ctx2d.fillText('LOT #4092-A · 150C', 116, 76, w - 134);
    for (let i = 0; i < 24; i++) {
      const bx = 116 + i * 15;
      if (bx + 10 < w - 18) {
        ctx2d.fillRect(bx, 88, (i % 3 === 0 ? 7 : 3), 24);
      }
    }
  }, { width: 512, height: 128, roughness: 0.42, metalness: 0.05 });

  mountSurfaceDecal('tray_front_label', baseMesh, matFrontLabel, [L.trayW * 0.34, L.trayH * 0.66], {
    face: '+z',
    offsetUV: [-L.trayW * 0.08, 0],
    surfaceOffset: 0.0045,
    parent: animGroup
  });

  const matRearLabel = makeCanvasDecal('mat_tray_rear_label', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#242A32';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#9BA6B4';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(6, 6, w - 12, h - 12);
    ctx2d.fillStyle = '#EEF4FA';
    ctx2d.font = 'bold 24px monospace';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('STATIC SAFE · MAX 150C', w * 0.5, 42, w - 28);
    ctx2d.fillStyle = '#FF9E2C';
    ctx2d.font = 'bold 18px monospace';
    ctx2d.fillText('CLEANROOM ISO-5', w * 0.5, 72, w - 28);
  }, { width: 256, height: 96, roughness: 0.48, metalness: 0.08 });

  mountSurfaceDecal('tray_rear_spec_decal', baseMesh, matRearLabel, [L.trayW * 0.32, L.trayH * 0.58], {
    face: '-z',
    offsetUV: [0, 0],
    surfaceOffset: 0.0045,
    parent: animGroup
  });

  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.lidHingeY, L.lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-105, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.48, 0, 0] });

  const railFBGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.trayW, L.lidH, L.lidRailW, 0.006, 1, L.smoothness));
  const lidFront = markNamedPart(makeMesh('lid_frame_front', railFBGeo, matBody));
  lidFront.position.set(0, L.lidH * 0.5, L.trayD - L.lidRailW * 0.5);
  lidOffset.add(lidFront);

  const lidBack = markNamedPart(makeMesh('lid_frame_back', railFBGeo, matBody));
  lidBack.position.set(0, L.lidH * 0.5, L.lidRailW * 0.5);
  lidOffset.add(lidBack);
  railFBGeo.dispose();

  const sideSpanD = L.trayD - L.lidRailW * 2 - 0.002;
  const railLRGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.lidRailW, L.lidH - 0.004, sideSpanD, 0.005, 1, L.smoothness));
  for (const sx of [-1, 1]) {
    const lidSide = markNamedPart(makeMesh(`lid_frame_${sx > 0 ? 'l' : 'r'}`, railLRGeo, matBody));
    lidSide.position.set(sx * (L.trayW * 0.5 - L.lidRailW * 0.5), L.lidH * 0.5, L.trayD * 0.5);
    lidOffset.add(lidSide);
  }
  railLRGeo.dispose();

  const paneW = L.trayW - L.lidRailW * 2 + 0.006;
  const paneD = L.trayD - L.lidRailW * 2 + 0.006;
  const paneGeo = makeRoundedBox(paneW, 0.007, paneD, 0.002, 1, 2.2);
  const lidWindow = markNamedPart(makeMesh('lid_esd_window', paneGeo, matGlass, false));
  lidWindow.position.set(0, L.lidH * 0.62, L.trayD * 0.5);
  lidOffset.add(lidWindow);
  paneGeo.dispose();

  const lidRibGeo = makeRoundedBox(0.012, 0.008, paneD - 0.008, 0.002, 1, 2.4);
  for (const sx of [-1, 1]) {
    const lidRib = makeMesh(`lid_stiffener_${sx > 0 ? 'l' : 'r'}`, lidRibGeo, matTrim);
    lidRib.position.set(sx * (paneW * 0.24), L.lidH * 0.86, L.trayD * 0.5);
    lidOffset.add(lidRib);
  }
  lidRibGeo.dispose();

  const claspGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.046, 0.044, 0.016, 0.004, 1, 2.6));
  for (const sx of [-1, 1]) {
    const clasp = markNamedPart(makeMesh(`lid_clasp_${sx > 0 ? 'l' : 'r'}`, claspGeo, matSteel));
    clasp.position.set(sx * (L.trayW * 0.34), -0.006, L.trayD + 0.008);
    lidOffset.add(clasp);
  }
  claspGeo.dispose();

  const bossGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.048, 0.008, 0.042, 0.003, 1, 2.4));
  for (const sx of [-1, 1]) {
    for (const sz of [0.16, 0.84]) {
      const boss = makeMesh(`lid_stack_boss_${sx > 0 ? 'l' : 'r'}_${sz > 0.5 ? 'f' : 'b'}`, bossGeo, matTrim);
      boss.position.set(sx * (L.trayW * 0.5 - 0.056), L.lidH + 0.003, L.trayD * sz);
      lidOffset.add(boss);
    }
  }
  bossGeo.dispose();

  addSocket('interior_socket', animGroup, [0, bedTopY + 0.016, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('slot_1', animGroup, [firstSlotX, bedTopY + 0.012, firstSlotZ], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });
  addSocket('top_stack', lidOffset, [0, L.lidH + 0.007, L.trayD * 0.5], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(animGroup, {
    name: 'col_microchip_tray_body',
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