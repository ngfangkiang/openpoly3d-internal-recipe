// Asset: school_water_fountain | Pack: school_campus | OpenPoly3D V1.0 Recipe
// Archetype: ergonomic_furniture (#10) | Rig: hinge_mechanism | Pivot: bottom-center

export const meta = {
  id: 'school_water_fountain',
  name: 'School Water Fountain',
  pack: 'school_campus',
  archetype: 'ergonomic_furniture',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.62,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['campus_public_fixture', 'interactive_dispenser', 'surface_placement', 'customizable_colorway'],
  sceneTags: ['school', 'campus', 'water_fountain', 'drinking_fountain', 'hallway', 'fixture', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    tabletop_center: 'Basin deck center for cups or small hydration props',
    cup_slot: 'Bottle-filler alcove drip grate or front ledge for reusable water bottles',
    top_stack: 'Top header cap of the fountain tower or backsplash'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'campus_steel',
      options: ['campus_steel', 'retro_mint', 'academy_navy']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    basinWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.56,
      min: 0.46,
      max: 0.72,
      step: 0.04
    },
    fillerStyle: {
      type: 'select',
      group: 'structure',
      default: 'bottle_tower',
      options: ['compact_splash', 'bottle_tower', 'dual_dispenser']
    },
    openAmount: {
      type: 'number',
      group: 'state',
      default: 0.0,
      min: 0.0,
      max: 1.0,
      step: 0.2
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
      min: 0.85,
      max: 1.15,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Campus Hydration Station',
      values: { colorway: 'campus_steel', accentColor: '', basinWidth: 0.56, fillerStyle: 'bottle_tower', openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Classic Hallway Bubbler',
      values: { colorway: 'retro_mint', accentColor: '', basinWidth: 0.46, fillerStyle: 'compact_splash', openAmount: 0.0, nightMode: false, scale: 0.90 }
    },
    grand_max: {
      label: 'Deluxe Dual-Dispenser Station',
      values: { colorway: 'academy_navy', accentColor: '', basinWidth: 0.72, fillerStyle: 'dual_dispenser', openAmount: 0.6, nightMode: false, scale: 1.12 }
    },
    night_or_state: {
      label: 'After-Hours Chiller',
      values: { colorway: 'campus_steel', accentColor: '#00E5FF', basinWidth: 0.60, fillerStyle: 'bottle_tower', openAmount: 0.4, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Wide Retro Corridor Unit',
      values: { colorway: 'retro_mint', accentColor: '#3FB950', basinWidth: 0.68, fillerStyle: 'compact_splash', openAmount: 0.2, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'school_hallway_locker_bank',
    'campus_bulletin_board',
    'school_recycling_station',
    'classroom_teacher_desk'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup,
    makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeBeveledExtrude,
    makeTaperedTube, makeStrutBetween, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal, registerStyleUpdater, markNamedPart,
    addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['campus_steel', 'retro_mint', 'academy_navy'], 'campus_steel');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const basinWidth = clamp(options.basinWidth, 0.46, 0.72, 0.56);
  const fillerStyle = pick(options.fillerStyle, ['compact_splash', 'bottle_tower', 'dual_dispenser'], 'bottle_tower');
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.85, 1.15, 1.0);

  setAppliedOptions({ colorway, accentColor, basinWidth, fillerStyle, openAmount, nightMode, scale: S });

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id, name: meta.name, pack: meta.pack,
    archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
  });

  const PALETTES = {
    campus_steel: { body: '#C6D0DA', steel: '#D8E2EC', trim: '#343B46', accent: '#2F6FD6', led: '#00E5FF', copper: '#C97B48' },
    retro_mint:   { body: '#8EC5B6', steel: '#D4DFE8', trim: '#3B4248', accent: '#E07A48', led: '#3FB950', copper: '#C8844A' },
    academy_navy: { body: '#375074', steel: '#CED8E3', trim: '#282E38', accent: '#D4A24C', led: '#00E5FF', copper: '#C97B48' }
  };
  const pal = PALETTES[colorway] || PALETTES.campus_steel;
  const ledHex = resolveHex(accentColor, pal.led);
  const hasTower = fillerStyle !== 'compact_splash';
  const hasCupDispenser = fillerStyle === 'dual_dispenser';

  const footH = 0.028 * S;
  const plinthH = 0.068 * S;
  const cabinetW = (basinWidth - 0.04) * S;
  const cabinetH = 0.70 * S;
  const cabinetD = 0.36 * S;
  const basinW = basinWidth * S;
  const basinH = 0.125 * S;
  const basinD = 0.44 * S;
  const basinY = footH + plinthH + cabinetH + basinH * 0.5 - 0.012 * S;
  const basinTopY = basinY + basinH * 0.5;
  const basinFloorY = basinTopY - basinH * 0.68;
  const splashH = 0.16 * S;
  const splashD = 0.075 * S;
  const splashZ = -basinD * 0.5 + splashD * 0.5 + 0.01 * S;
  const splashTopY = basinTopY + splashH;
  const towerW = Math.min(basinW * 0.84, 0.46 * S);
  const alcoveH = 0.36 * S;
  const headerH = 0.18 * S;
  const towerD = 0.16 * S;
  const towerZ = -basinD * 0.5 + towerD * 0.5 + 0.008 * S;
  const towerTopY = basinTopY + alcoveH + headerH;
  const leverY = basinY - 0.012 * S;
  const doorW = cabinetW * 0.72;
  const doorH = cabinetH * 0.62;
  const doorCenterY = footH + plinthH + cabinetH * 0.48;
  const rNozzle = 0.013 * S;
  const rPipe = 0.018 * S;
  const rCupTube = 0.048 * S;

  const L = strictLayout({
    S, footH, plinthH, cabinetW, cabinetH, cabinetD,
    basinW, basinH, basinD, basinY, basinTopY, basinFloorY,
    splashH, splashD, splashZ, splashTopY,
    towerW, alcoveH, headerH, towerD, towerZ, towerTopY,
    leverY, doorW, doorH, doorCenterY, rNozzle, rPipe, rCupTube,
    hasTower, hasCupDispenser
  });

  const smooth = clamp(roleProfile.smoothness, 2.2, 2.6, 2.45);

  const matBody = makeMat('mat_fountain_body', 'primary_surface', {
    color: pal.body, roughness: 0.38, metalness: 0.24, hdrMetalness: 0.58,
    microKind: 'panel_lines'
  });
  const matSteel = makeMat('mat_fountain_steel', 'metal_hardware', {
    color: pal.steel, roughness: 0.22, metalness: 0.56, hdrMetalness: 0.90
  });
  const matTrim = makeMat('mat_fountain_trim', 'secondary_trim', {
    color: pal.trim, roughness: 0.84, metalness: 0.02, microKind: 'rubber'
  });
  const matAccent = makeMat('mat_fountain_accent', 'secondary_trim', {
    color: pal.accent, roughness: 0.44, metalness: 0.08
  });
  const matCopper = makeMat('mat_fountain_copper', 'metal_hardware', {
    color: pal.copper, roughness: 0.28, metalness: 0.54, hdrMetalness: 0.88
  });
  const matCup = makeMat('mat_paper_cup', 'primary_surface', {
    color: '#F6F4EE', roughness: 0.78, metalness: 0.0
  });
  const matGlass = makeMat('mat_fountain_glass', 'glass_clear', {
    color: '#A9DFF8', roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.34, depthWrite: false, side: THREE.FrontSide
  });
  const matWater = makeMat('mat_water_stream', 'glass_clear', {
    color: '#7CE4FF', roughness: 0.08, metalness: 0.08,
    transparent: true, opacity: 0.74, depthWrite: false,
    emissive: '#38C8FF', emissiveIntensity: nightMode ? 0.45 : 0.10,
    dayEmissive: '#38C8FF', dayEmissiveIntensity: 0.10,
    nightEmissive: '#38C8FF', nightEmissiveIntensity: 0.45
  });
  const matLed = makeMat('mat_fountain_led', 'emissive_core', {
    color: ledHex, roughness: 0.14, metalness: 0.05,
    emissive: ledHex, emissiveIntensity: nightMode ? 1.45 : 0.32,
    dayEmissive: ledHex, dayEmissiveIntensity: 0.32,
    nightEmissive: ledHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  const matPushDecal = makeCanvasDecal('mat_push_bar_decal', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.strokeStyle = 'rgba(255,255,255,0.65)';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = '#FFFFFF';
    ctx2d.font = 'bold 42px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('PUSH', w * 0.5, h * 0.52, w - 36);
  }, { width: 256, height: 96, roughness: 0.42, metalness: 0.05 });

  const matDrainDecal = makeCanvasDecal('mat_drain_strainer_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#B8C4D0';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#6D7784';
    ctx2d.lineWidth = 5;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, w * 0.44, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.fillStyle = '#2B313A';
    for (let i = 0; i < 6; i++) {
      const a = (i / 6) * Math.PI * 2;
      ctx2d.beginPath();
      ctx2d.arc(w * 0.5 + Math.cos(a) * w * 0.24, h * 0.5 + Math.sin(a) * h * 0.24, w * 0.06, 0, Math.PI * 2);
      ctx2d.fill();
    }
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, w * 0.065, 0, Math.PI * 2);
    ctx2d.fill();
  }, { width: 128, height: 128, roughness: 0.26, metalness: 0.52, clipCircle: true });

  const matCounterDecal = makeCanvasDecal('mat_bottle_counter_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#101822';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#2A3B4F';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#7FE8FF';
    ctx2d.font = 'bold 28px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('BOTTLES SAVED', w * 0.5, h * 0.28, w - 48);
    ctx2d.fillStyle = '#00E5FF';
    ctx2d.font = 'bold 74px monospace';
    ctx2d.fillText('12,480', w * 0.5, h * 0.62, w - 48);
    ctx2d.fillStyle = '#3FB950';
    ctx2d.fillRect(w * 0.16, h * 0.80, w * 0.48, 16);
    ctx2d.fillStyle = '#A8B8C8';
    ctx2d.font = 'bold 20px sans-serif';
    ctx2d.textAlign = 'left';
    ctx2d.fillText('FILTER OK', w * 0.68, h * 0.86, w * 0.26);
  }, {
    width: 512, height: 256, roughness: 0.16, metalness: 0.08, transparent: false,
    dayEmissive: '#34B8D8', dayEmissiveIntensity: 0.28,
    nightEmissive: '#58E4FF', nightEmissiveIntensity: 1.15
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.campus_steel;
    const gHex = rHex(applied.accentColor, p.led);
    if (matByName.mat_fountain_body) matByName.mat_fountain_body.color.set(p.body);
    if (matByName.mat_fountain_steel) matByName.mat_fountain_steel.color.set(p.steel);
    if (matByName.mat_fountain_trim) matByName.mat_fountain_trim.color.set(p.trim);
    if (matByName.mat_fountain_accent) matByName.mat_fountain_accent.color.set(p.accent);
    if (matByName.mat_fountain_led) {
      matByName.mat_fountain_led.color.set(gHex);
      setDayEmissive(matByName.mat_fountain_led, gHex, 0.32);
      setNightEmissive(matByName.mat_fountain_led, gHex, 1.45);
    }
    if (matByName.mat_bottle_counter_decal) {
      setDayEmissive(matByName.mat_bottle_counter_decal, gHex, 0.28);
      setNightEmissive(matByName.mat_bottle_counter_decal, gHex, 1.15);
    }
  });

  // 1. Base Plinth & Leveling Feet
  const plinthMesh = markNamedPart(makeMesh(
    'fountain_plinth',
    makeRoundedBox(L.cabinetW + 0.024 * S, L.plinthH, L.cabinetD + 0.024 * S, 0.014 * S, 2, smooth),
    matTrim
  ));
  plinthMesh.position.set(0, L.footH + L.plinthH * 0.5 - 0.004 * S, 0);
  animGroup.add(plinthMesh);

  const footGeo = makeLatheProfile([[0, 0], [0.028 * S, 0], [0.032 * S, L.footH * 0.45], [0.022 * S, L.footH + 0.01 * S], [0, L.footH + 0.01 * S]], 10);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const foot = makeMesh(`fountain_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matTrim);
      foot.position.set(sx * (L.cabinetW * 0.5 - 0.045 * S), 0, sz * (L.cabinetD * 0.5 - 0.045 * S));
      animGroup.add(foot);
    }
  }
  footGeo.dispose();

  // 2. Lower Chiller Cabinet + Side Louvers + Front Apron Strip
  const cabinetMesh = markNamedPart(makeMesh(
    'fountain_cabinet',
    makeRoundedBox(L.cabinetW, L.cabinetH, L.cabinetD, 0.022 * S, 2, smooth),
    matBody
  ));
  cabinetMesh.position.set(0, L.footH + L.plinthH + L.cabinetH * 0.5 - 0.010 * S, 0);
  animGroup.add(cabinetMesh);

  const frontAccentBand = makeMesh(
    'fountain_front_band',
    bakeConvexEdgeHighlight(makeRoundedBox(L.cabinetW - 0.04 * S, 0.048 * S, 0.016 * S, 0.006 * S, 1, 2.5)),
    matAccent
  );
  frontAccentBand.position.set(0, L.footH + L.plinthH + L.cabinetH * 0.78, L.cabinetD * 0.5 + 0.002 * S);
  animGroup.add(frontAccentBand);

  const louverFrameH = 0.24 * S;
  const louverFrameD = 0.20 * S;
  const slatGeo = makeRoundedBox(0.016 * S, 0.012 * S, louverFrameD - 0.036 * S, 0.003 * S, 1, 2.4);
  for (const sgn of [-1, 1]) {
    const tag = sgn > 0 ? 'l' : 'r';
    const louverBay = markNamedPart(makeMesh(
      `fountain_louver_${tag}`,
      makeRecessedPanel(0.026 * S, louverFrameH, louverFrameD, 0.018 * S, 0.016 * S, 0.005 * S, { upAxis: sgn > 0 ? '+x' : '-x' }),
      matTrim
    ));
    louverBay.position.set(sgn * (L.cabinetW * 0.5 - 0.002 * S), L.footH + L.plinthH + L.cabinetH * 0.40, 0);
    animGroup.add(louverBay);

    for (let i = 0; i < 5; i++) {
      const slat = makeMesh(`fountain_louver_slat_${tag}_${i + 1}`, slatGeo, matSteel);
      slat.position.set(sgn * (L.cabinetW * 0.5 + 0.004 * S), L.footH + L.plinthH + L.cabinetH * 0.40 - 0.072 * S + i * 0.036 * S, 0);
      slat.rotation.z = sgn * 0.24;
      animGroup.add(slat);
    }
  }
  slatGeo.dispose();

  // 3. Rear Service Cavity, Chiller Coils, Wall Brackets & Outward-Swinging Rear Door
  const rearBay = markNamedPart(makeMesh(
    'fountain_rear_service_bay',
    makeRecessedPanel(L.doorW + 0.032 * S, L.doorH + 0.032 * S, 0.13 * S, 0.020 * S, 0.105 * S, 0.006 * S, { upAxis: '-z' }),
    matTrim
  ));
  rearBay.position.set(0, L.doorCenterY, -L.cabinetD * 0.5 + 0.056 * S);
  animGroup.add(rearBay);

  const coilGeo = new THREE.TorusGeometry(0.068 * S, 0.010 * S, 8, 16);
  for (let ci = 0; ci < 3; ci++) {
    const coil = makeMesh(`fountain_chiller_coil_${ci + 1}`, coilGeo, matCopper);
    coil.rotation.x = Math.PI * 0.5;
    coil.position.set(-0.04 * S, L.doorCenterY - 0.08 * S + ci * 0.045 * S, -L.cabinetD * 0.5 + 0.042 * S);
    animGroup.add(coil);
  }
  coilGeo.dispose();

  const valveGeo = makeLatheProfile([[0, 0], [0.022 * S, 0], [0.022 * S, 0.03 * S], [0.014 * S, 0.055 * S], [0, 0.055 * S]], 10);
  const valveMesh = makeMesh('fountain_shutoff_valve', valveGeo, matAccent);
  valveMesh.position.set(0.08 * S, L.doorCenterY - 0.09 * S, -L.cabinetD * 0.5 + 0.042 * S);
  animGroup.add(valveMesh);
  valveGeo.dispose();

  const pipeStubGeo = makeLatheProfile([[0, 0], [L.rPipe, 0], [L.rPipe, 0.065 * S], [0, 0.065 * S]], 10);
  for (const [pi, px] of [[1, -0.075 * S], [2, 0.075 * S]]) {
    const stub = makeMesh(`fountain_rear_pipe_${pi}`, pipeStubGeo, pi === 1 ? matCopper : matSteel);
    stub.rotation.x = -Math.PI * 0.5;
    stub.position.set(px, L.footH + L.plinthH + 0.06 * S, -L.cabinetD * 0.5 + 0.01 * S);
    animGroup.add(stub);
  }
  pipeStubGeo.dispose();

  const bracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, 0.062 * S, 0.028 * S, 0.006 * S, 1, 2.5));
  for (const sx of [-1, 1]) {
    const brk = makeMesh(`fountain_wall_bracket_${sx > 0 ? 'l' : 'r'}`, bracketGeo, matSteel);
    brk.position.set(sx * (L.cabinetW * 0.5 - 0.05 * S), L.footH + L.plinthH + L.cabinetH * 0.88, -L.cabinetD * 0.5 - 0.008 * S);
    animGroup.add(brk);
  }
  bracketGeo.dispose();

  const doorPivot = markNamedPart(mountPivotAtLocal('door_r_pivot', animGroup, [-L.doorW * 0.5, L.doorCenterY, -L.cabinetD * 0.5 - 0.008 * S], {
    role: 'service_door', kind: 'rigid_pivot', order: 'XYZ',
    axes: ['y'], limitsDeg: { y: [0, 105] }, defaultOpenRatio: openAmount
  }));
  const doorOffset = makeOffsetGroup(doorPivot, 'door_open_offset', { rot: [0, openAmount * 1.38, 0] });
  const doorPanel = markNamedPart(makeMesh(
    'fountain_rear_door',
    bakeConvexEdgeHighlight(makeRoundedBox(L.doorW, L.doorH, 0.020 * S, 0.006 * S, 2, 2.5)),
    matBody
  ));
  doorPanel.position.set(L.doorW * 0.5, 0, -0.008 * S);
  const doorLatch = makeMesh('fountain_rear_latch', makeRoundedBox(0.024 * S, 0.056 * S, 0.016 * S, 0.004 * S, 1, 2.4), matSteel);
  doorLatch.position.set(L.doorW - 0.036 * S, 0, -0.020 * S);
  doorOffset.add(doorPanel, doorLatch);

  // 4. Sculpted Recessed Drinking Basin, Drain Strainer & Bubbler Spout
  const basinMesh = markNamedPart(makeMesh(
    'fountain_basin',
    makeRecessedPanel(L.basinW, L.basinH, L.basinD, 0.046 * S, L.basinH * 0.68, 0.014 * S, { upAxis: '+y' }),
    matSteel
  ));
  basinMesh.position.set(0, L.basinY, 0.032 * S);
  animGroup.add(basinMesh);

  const rimCollar = makeMesh(
    'fountain_basin_trim',
    bakeConvexEdgeHighlight(makeRoundedBox(L.basinW + 0.012 * S, 0.024 * S, L.basinD + 0.012 * S, 0.010 * S, 2, smooth)),
    matTrim
  );
  rimCollar.position.set(0, L.basinY - L.basinH * 0.46, 0.032 * S);
  animGroup.add(rimCollar);

  const drainBaseGeo = makeLatheProfile([[0, 0], [0.044 * S, 0], [0.044 * S, 0.012 * S], [0, 0.012 * S]], 14);
  const drainMesh = markNamedPart(makeMesh('fountain_drain_plate', drainBaseGeo, matSteel));
  drainMesh.position.set(-0.04 * S, L.basinFloorY - 0.002 * S, 0.04 * S);
  animGroup.add(drainMesh);
  drainBaseGeo.dispose();

  mountSurfaceDecal('fountain_drain_grate', drainMesh, matDrainDecal, [0.078 * S, 0.078 * S], {
    face: '+y', shape: 'circle', surfaceOffset: 0.003 * S, parent: animGroup
  });

  // Bubbler Spout + Sanitary Mouth Guard on +X corner of basin
  const spoutX = L.basinW * 0.30;
  const spoutZ = 0.095 * S;
  const spoutBaseGeo = makeLatheProfile([
    [0, 0], [0.032 * S, 0], [0.030 * S, 0.022 * S], [0.018 * S, 0.056 * S], [0.014 * S, 0.078 * S], [0, 0.078 * S]
  ], 12);
  const spoutBase = markNamedPart(makeMesh('fountain_bubbler_base', spoutBaseGeo, matSteel));
  spoutBase.position.set(spoutX, L.basinFloorY - 0.008 * S, spoutZ);
  animGroup.add(spoutBase);
  spoutBaseGeo.dispose();

  const guardGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.022 * S, 0], [0.022 * S, 0], [0.026 * S, 0.048 * S], [0.012 * S, 0.072 * S], [-0.018 * S, 0.068 * S], [-0.026 * S, 0.038 * S]],
    0.032 * S, 0.005 * S, { axis: 'z', cornerRadius: 0.006 * S, bevelSegments: 1 }
  ));
  const spoutGuard = makeMesh('fountain_bubbler_guard', guardGeo, matTrim);
  spoutGuard.position.set(spoutX + 0.012 * S, L.basinFloorY + 0.038 * S, spoutZ);
  spoutGuard.rotation.y = -0.35;
  animGroup.add(spoutGuard);
  guardGeo.dispose();

  const nozzleTipGeo = makeLatheProfile([[0, 0], [L.rNozzle, 0], [L.rNozzle * 0.75, 0.036 * S], [0, 0.036 * S]], 10);
  const nozzleTip = makeMesh('fountain_bubbler_nozzle', nozzleTipGeo, matSteel);
  nozzleTip.position.set(spoutX - 0.008 * S, L.basinFloorY + 0.072 * S, spoutZ - 0.004 * S);
  nozzleTip.rotation.z = 0.62;
  animGroup.add(nozzleTip);
  nozzleTipGeo.dispose();

  if (openAmount > 0.05 || nightMode) {
    const arcGeo = makeTaperedTube(
      [
        [spoutX - 0.020 * S, L.basinFloorY + 0.096 * S, spoutZ - 0.006 * S],
        [spoutX - 0.095 * S, L.basinFloorY + 0.168 * S, spoutZ - 0.025 * S],
        [spoutX - 0.165 * S, L.basinFloorY + 0.125 * S, spoutZ - 0.040 * S],
        [-0.035 * S, L.basinFloorY + 0.008 * S, 0.042 * S]
      ],
      [0.006 * S, 0.0075 * S, 0.0065 * S, 0.005 * S],
      14, 8
    );
    const waterArc = markNamedPart(makeMesh('fountain_water_arc', arcGeo, matWater, false));
    animGroup.add(waterArc);
    arcGeo.dispose();
  }

  // 5. Articulated Front Push-Bar Lever (Zeroed Rest Pose + Offset Sink)
  const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [0, L.leverY, L.basinD * 0.5 + 0.032 * S], {
    role: 'push_lever', kind: 'rigid_pivot', order: 'XYZ',
    axes: ['x'], limitsDeg: { x: [-20, 0] }, defaultOpenRatio: openAmount
  }));
  const leverOffset = makeOffsetGroup(leverPivot, 'lever_press_offset', { rot: [-openAmount * 0.30, 0, 0] });

  const pushBar = markNamedPart(makeMesh(
    'fountain_push_bar',
    bakeConvexEdgeHighlight(makeRoundedBox(L.basinW * 0.62, 0.064 * S, 0.028 * S, 0.009 * S, 2, 2.4)),
    matAccent
  ));
  pushBar.position.set(0, 0, 0.014 * S);
  leverOffset.add(pushBar);

  mountSurfaceDecal('fountain_push_label', pushBar, matPushDecal, [L.basinW * 0.36, 0.046 * S], {
    face: '+z', surfaceOffset: 0.0035 * S, parent: leverOffset
  });

  // Side Tactile Push Pads
  const sidePadGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.020 * S, 0.056 * S, 0.14 * S, 0.007 * S, 1, 2.5));
  for (const sgn of [-1, 1]) {
    const pad = makeMesh(`fountain_side_pad_${sgn > 0 ? 'l' : 'r'}`, sidePadGeo, matAccent);
    pad.position.set(sgn * (L.basinW * 0.5 + 0.006 * S), L.basinY, 0.05 * S);
    animGroup.add(pad);
  }
  sidePadGeo.dispose();

  // 6. Upper Structure: Tall Bottle-Filler Tower OR Compact Backsplash
  if (L.hasTower) {
    const alcoveMesh = markNamedPart(makeMesh(
      'fountain_bottle_alcove',
      makeRecessedPanel(L.towerW, L.alcoveH, L.towerD, 0.044 * S, L.towerD * 0.66, 0.012 * S, { upAxis: '+z' }),
      matSteel
    ));
    alcoveMesh.position.set(0, L.basinTopY + L.alcoveH * 0.5 - 0.012 * S, L.towerZ);
    animGroup.add(alcoveMesh);

    const dripGrate = makeMesh(
      'fountain_bottle_drip_tray',
      bakeConvexEdgeHighlight(makeRoundedBox(L.towerW - 0.10 * S, 0.018 * S, L.towerD * 0.58, 0.005 * S, 1, 2.5)),
      matTrim
    );
    dripGrate.position.set(0, L.basinTopY + 0.006 * S, L.towerZ + 0.018 * S);
    animGroup.add(dripGrate);

    const fillerNozzleGeo = makeLatheProfile([[0, 0], [0.014 * S, 0], [0.016 * S, 0.024 * S], [0.022 * S, 0.042 * S], [0, 0.042 * S]], 10);
    const fillerNozzle = makeMesh('fountain_filler_nozzle', fillerNozzleGeo, matSteel);
    fillerNozzle.position.set(0, L.basinTopY + L.alcoveH - 0.068 * S, L.towerZ + 0.026 * S);
    animGroup.add(fillerNozzle);
    fillerNozzleGeo.dispose();

    const sensorBezel = makeMesh(
      'fountain_ir_sensor',
      makeRoundedBox(0.088 * S, 0.036 * S, 0.016 * S, 0.006 * S, 1, 2.5),
      matTrim
    );
    sensorBezel.position.set(0, L.basinTopY + L.alcoveH * 0.56, L.towerZ - L.towerD * 0.16);
    animGroup.add(sensorBezel);

    const statusLed = makeMesh(
      'fountain_filter_led',
      makeRoundedBox(0.056 * S, 0.012 * S, 0.010 * S, 0.004 * S, 1, 2.4),
      matLed,
      false
    );
    statusLed.position.set(0, L.basinTopY + L.alcoveH * 0.56, L.towerZ - L.towerD * 0.16 + 0.009 * S);
    animGroup.add(statusLed);

    const headerMesh = markNamedPart(makeMesh(
      'fountain_tower_header',
      makeRoundedBox(L.towerW + 0.016 * S, L.headerH, L.towerD + 0.012 * S, 0.018 * S, 2, smooth),
      matBody
    ));
    headerMesh.position.set(0, L.basinTopY + L.alcoveH + L.headerH * 0.5 - 0.020 * S, L.towerZ);
    animGroup.add(headerMesh);

    const screenFrame = makeMesh(
      'fountain_counter_bezel',
      bakeConvexEdgeHighlight(makeRoundedBox(L.towerW * 0.78, L.headerH * 0.66, 0.022 * S, 0.008 * S, 1, 2.5)),
      matTrim
    );
    screenFrame.position.set(0, L.basinTopY + L.alcoveH + L.headerH * 0.5 - 0.020 * S, L.towerZ + (L.towerD + 0.012 * S) * 0.5 + 0.004 * S);
    animGroup.add(screenFrame);

    mountSurfaceDecal('fountain_counter_screen', screenFrame, matCounterDecal, [L.towerW * 0.70, L.headerH * 0.54], {
      face: '+z', surfaceOffset: 0.003 * S, parent: animGroup
    });

    const screenGlass = makeMesh(
      'fountain_counter_glass',
      makeRoundedBox(L.towerW * 0.72, L.headerH * 0.56, 0.006 * S, 0.003 * S, 1, 2.4),
      matGlass,
      false
    );
    screenGlass.position.set(0, L.basinTopY + L.alcoveH + L.headerH * 0.5 - 0.020 * S, L.towerZ + (L.towerD + 0.012 * S) * 0.5 + 0.020 * S);
    animGroup.add(screenGlass);

    const rearTowerPlate = makeMesh(
      'fountain_tower_rear_plate',
      makeRoundedBox(L.towerW * 0.84, L.alcoveH + L.headerH * 0.6, 0.020 * S, 0.008 * S, 1, 2.5),
      matTrim
    );
    rearTowerPlate.position.set(0, L.basinTopY + (L.alcoveH + L.headerH * 0.6) * 0.5 - 0.01 * S, L.towerZ - L.towerD * 0.5 - 0.004 * S);
    animGroup.add(rearTowerPlate);
  } else {
    const splashMesh = markNamedPart(makeMesh(
      'fountain_backsplash',
      makeRoundedBox(L.basinW - 0.016 * S, L.splashH, L.splashD, 0.016 * S, 2, smooth),
      matSteel
    ));
    splashMesh.position.set(0, L.basinTopY + L.splashH * 0.5 - 0.014 * S, L.splashZ);
    animGroup.add(splashMesh);

    const splashBadge = makeMesh(
      'fountain_chiller_led',
      makeRoundedBox(0.064 * S, 0.016 * S, 0.012 * S, 0.004 * S, 1, 2.4),
      matLed,
      false
    );
    splashBadge.position.set(0, L.basinTopY + L.splashH * 0.62, L.splashZ + L.splashD * 0.5 + 0.004 * S);
    animGroup.add(splashBadge);
  }

  // 7. Optional Side Paper-Cup Dispenser & Bottle Caddy (dual_dispenser)
  if (L.hasCupDispenser) {
    const cupX = L.towerW * 0.5 + L.rCupTube + 0.032 * S;
    const cupBaseY = L.basinTopY + 0.14 * S;
    const cupTubeH = 0.34 * S;

    makeStrutBetween('fountain_cup_bracket_top', [L.towerW * 0.5 - 0.012 * S, cupBaseY + cupTubeH * 0.78, L.towerZ + 0.01 * S], [cupX, cupBaseY + cupTubeH * 0.78, L.towerZ + 0.01 * S], 0.012 * S, matTrim, { parent: animGroup });
    makeStrutBetween('fountain_cup_bracket_bot', [L.towerW * 0.5 - 0.012 * S, cupBaseY + cupTubeH * 0.18, L.towerZ + 0.01 * S], [cupX, cupBaseY + cupTubeH * 0.18, L.towerZ + 0.01 * S], 0.012 * S, matTrim, { parent: animGroup });

    const cupStackGeo = makeLatheProfile([
      [0, 0], [L.rCupTube * 0.72, 0], [L.rCupTube * 0.80, cupTubeH * 0.72], [0, cupTubeH * 0.72]
    ], 12);
    const cupStack = makeMesh('fountain_cup_stack', cupStackGeo, matCup);
    cupStack.position.set(cupX, cupBaseY + 0.02 * S, L.towerZ + 0.01 * S);
    animGroup.add(cupStack);
    cupStackGeo.dispose();

    const cupTubeGeo = makeLatheProfile([
      [0, 0], [L.rCupTube, 0], [L.rCupTube, cupTubeH], [0, cupTubeH]
    ], 14);
    const cupTube = markNamedPart(makeMesh('fountain_cup_dispenser_tube', cupTubeGeo, matGlass, false));
    cupTube.position.set(cupX, cupBaseY, L.towerZ + 0.01 * S);
    animGroup.add(cupTube);
    cupTubeGeo.dispose();

    const cupCapGeo = makeLatheProfile([[0, 0], [L.rCupTube * 1.12, 0], [L.rCupTube * 1.12, 0.028 * S], [L.rCupTube * 0.92, 0.042 * S], [0, 0.042 * S]], 14);
    const cupCap = makeMesh('fountain_cup_dispenser_cap', cupCapGeo, matAccent);
    cupCap.position.set(cupX, cupBaseY + cupTubeH - 0.004 * S, L.towerZ + 0.01 * S);
    const cupCollar = makeMesh('fountain_cup_dispenser_collar', cupCapGeo, matTrim);
    cupCollar.position.set(cupX, cupBaseY - 0.028 * S, L.towerZ + 0.01 * S);
    animGroup.add(cupCap, cupCollar);
    cupCapGeo.dispose();
  }

  // 8. Standard Sockets & Analytical Collider
  addSocket('tabletop_center', animGroup, [0, L.basinTopY, 0.032 * S], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('cup_slot', animGroup, L.hasTower ? [0, L.basinTopY + 0.018 * S, L.towerZ + 0.022 * S] : [-L.basinW * 0.28, L.basinTopY, 0.04 * S], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });
  addSocket('top_stack', animGroup, [0, L.hasTower ? L.towerTopY - 0.020 * S : L.splashTopY - 0.014 * S, L.hasTower ? L.towerZ : L.splashZ], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(animGroup, {
    name: 'col_fountain_main',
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