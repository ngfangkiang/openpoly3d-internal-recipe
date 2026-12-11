// Asset: glass_sash_fume_hood | Pack: hospital_clinic | OpenPoly3D V1.0 Recipe
// Ergonomic laboratory fume hood with prismatic vertical glass sash, recessed storage cabinet, and lab apparatus.
export const meta = {
  id: 'glass_sash_fume_hood',
  name: 'Glass Sash Fume Hood',
  pack: 'hospital_clinic',
  archetype: 'ergonomic_furniture',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.95,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['workstation_desk', 'openable_container', 'sliding_sash', 'customizable_colorway'],
  sceneTags: ['laboratory', 'fume_hood', 'clinical', 'chemistry', 'science', 'hospital', 'workstation'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    tabletop_center: 'Center of chemical-resistant epoxy worktop inside fume chamber for lab instruments or flasks',
    interior_socket: 'Inside lower ventilated chemical storage cabinet for reagent bottles or safety gear',
    top_stack: 'Top exhaust collar port for ceiling ducting connection'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'clinical_white',
      options: ['clinical_white', 'industrial_steel', 'biohazard_slate']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    hoodWidth: {
      type: 'number',
      group: 'proportion',
      default: 1.44,
      min: 1.16,
      max: 1.72,
      step: 0.08
    },
    hasLabGlassware: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    openAmount: {
      type: 'number',
      group: 'state',
      default: 0.35,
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
      min: 0.85,
      max: 1.15,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Clinical White Fume Hood',
      values: { colorway: 'clinical_white', accentColor: '', hoodWidth: 1.44, hasLabGlassware: true, openAmount: 0.35, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Empty Steel Hood',
      values: { colorway: 'industrial_steel', accentColor: '', hoodWidth: 1.16, hasLabGlassware: false, openAmount: 0.0, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Wide Research Fume Hood',
      values: { colorway: 'clinical_white', accentColor: '', hoodWidth: 1.72, hasLabGlassware: true, openAmount: 0.85, nightMode: false, scale: 1.10 }
    },
    night_or_state: {
      label: 'Night Shift Biohazard Lab',
      values: { colorway: 'biohazard_slate', accentColor: '#00E5FF', hoodWidth: 1.52, hasLabGlassware: true, openAmount: 0.45, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Wide Sterile Cleanroom Hood',
      values: { colorway: 'industrial_steel', accentColor: '#FF9E2C', hoodWidth: 1.60, hasLabGlassware: false, openAmount: 0.65, nightMode: false, scale: 0.95 }
    }
  },
  relatedAssets: [
    'lab_centrifuge_bench',
    'chemical_reagent_cabinet',
    'digital_microscope_station',
    'emergency_eyewash_shower'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup,
    makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeBeveledExtrude,
    makeStrutBetween, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart,
    addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['clinical_white', 'industrial_steel', 'biohazard_slate'], 'clinical_white');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const hoodWidth = clamp(options.hoodWidth, 1.16, 1.72, 1.44);
  const hasLabGlassware = options.hasLabGlassware !== undefined ? Boolean(options.hasLabGlassware) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.35);
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.85, 1.15, 1.0);

  setAppliedOptions({
    colorway, accentColor, hoodWidth, hasLabGlassware, openAmount, nightMode, scale: S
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
    clinical_white:   { shell: '#E7EEF4', trim: '#3B4858', epoxy: '#272D35', steel: '#B8C4D0', brass: '#D4A24C', led: '#7CE8FF', reagent: '#2ECC71', accent: '#2F6FD6' },
    industrial_steel: { shell: '#A5B2C0', trim: '#2E3640', epoxy: '#232830', steel: '#CAD4DE', brass: '#C89844', led: '#FFF2B2', reagent: '#00E5FF', accent: '#E07A2F' },
    biohazard_slate:  { shell: '#46515E', trim: '#232931', epoxy: '#1D2229', steel: '#9BA8B6', brass: '#D9A844', led: '#00E5FF', reagent: '#FF9E2C', accent: '#E5B82E' }
  };
  const pal = PALETTES[colorway] || PALETTES.clinical_white;
  const ledHex = resolveHex(accentColor, pal.led);
  const reagentHex = resolveHex(accentColor, pal.reagent);

  const hoodW = hoodWidth * S;
  const hoodD = 0.84 * S;
  const plinthH = 0.08 * S;
  const baseH = 0.70 * S;
  const baseD = hoodD - 0.06 * S;
  const topThick = 0.045 * S;
  const counterY = plinthH + baseH + topThick;
  const chamberH = 0.90 * S;
  const chamberTopY = counterY + chamberH;
  const canopyH = 0.38 * S;
  const canopyTopY = chamberTopY + canopyH;
  const sideWallW = 0.105 * S;
  const innerW = hoodW - sideWallW * 2;
  const backWallD = 0.055 * S;
  const sashW = innerW + 0.022 * S;
  const sashH = 0.56 * S;
  const sashClosedBotY = counterY + 0.032 * S;
  const sashMaxLift = 0.40 * S;
  const sashZ = hoodD * 0.5 - 0.068 * S;
  const doorW = (hoodW - 0.096 * S) * 0.5 - 0.008 * S;
  const doorH = baseH - 0.082 * S;

  const L = strictLayout({
    S, hoodW, hoodD, plinthH, baseH, baseD, topThick, counterY,
    chamberH, chamberTopY, canopyH, canopyTopY, sideWallW, innerW,
    backWallD, sashW, sashH, sashClosedBotY, sashMaxLift, sashZ,
    doorW, doorH
  });

  const smooth = roleProfile.smoothness || 2.5;
  const matShell = makeMat('mat_hood_shell', 'primary_surface', {
    color: pal.shell, roughness: 0.42, metalness: 0.08, microKind: 'panel_lines'
  });
  const matTrim = makeMat('mat_hood_trim', 'secondary_trim', {
    color: pal.trim, roughness: 0.68, metalness: 0.12, microKind: 'rubber'
  });
  const matEpoxy = makeMat('mat_hood_epoxy', 'stone_mineral', {
    color: pal.epoxy, roughness: 0.84, metalness: 0.02
  });
  const matSteel = makeMat('mat_hood_steel', 'metal_hardware', {
    color: pal.steel, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
  });
  const matBrass = makeMat('mat_hood_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.28, metalness: 0.54, hdrMetalness: 0.88
  });
  const matAccent = makeMat('mat_hood_accent', 'secondary_trim', {
    color: pal.accent, roughness: 0.36, metalness: 0.18
  });
  const matGlass = makeMat('mat_hood_glass', 'glass_clear', {
    color: '#A8E2F8', roughness: 0.10, metalness: 0.14,
    transparent: true, opacity: 0.32, side: THREE.FrontSide, depthWrite: false
  });
  const matLed = makeMat('mat_hood_led', 'emissive_core', {
    color: ledHex, roughness: 0.14, metalness: 0.05,
    emissive: ledHex, emissiveIntensity: nightMode ? 1.45 : 0.22,
    dayEmissive: ledHex, dayEmissiveIntensity: 0.22,
    nightEmissive: ledHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });
  const matReagent = makeMat('mat_hood_reagent', 'emissive_core', {
    color: reagentHex, roughness: 0.14, metalness: 0.06,
    emissive: reagentHex, emissiveIntensity: nightMode ? 1.15 : 0.16,
    dayEmissive: reagentHex, dayEmissiveIntensity: 0.16,
    nightEmissive: reagentHex, nightEmissiveIntensity: 1.15,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.clinical_white;
    const lHex = rHex(applied.accentColor, p.led);
    const rgHex = rHex(applied.accentColor, p.reagent);
    if (matByName.mat_hood_shell) matByName.mat_hood_shell.color.set(p.shell);
    if (matByName.mat_hood_trim) matByName.mat_hood_trim.color.set(p.trim);
    if (matByName.mat_hood_epoxy) matByName.mat_hood_epoxy.color.set(p.epoxy);
    if (matByName.mat_hood_steel) matByName.mat_hood_steel.color.set(p.steel);
    if (matByName.mat_hood_brass) matByName.mat_hood_brass.color.set(p.brass);
    if (matByName.mat_hood_accent) matByName.mat_hood_accent.color.set(p.accent);
    if (matByName.mat_hood_led) {
      matByName.mat_hood_led.color.set(lHex);
      setDayEmissive(matByName.mat_hood_led, lHex, 0.22);
      setNightEmissive(matByName.mat_hood_led, lHex, 1.45);
    }
    if (matByName.mat_hood_reagent) {
      matByName.mat_hood_reagent.color.set(rgHex);
      setDayEmissive(matByName.mat_hood_reagent, rgHex, 0.16);
      setNightEmissive(matByName.mat_hood_reagent, rgHex, 1.15);
    }
  });

  // 1. Floor Toe-Kick Plinth & Recessed Base Chemical Cabinet
  const plinth = markNamedPart(makeMesh(
    'hood_toe_plinth',
    makeRoundedBox(L.hoodW - 0.04 * S, L.plinthH, L.baseD - 0.08 * S, 0.008 * S, 1, smooth),
    matTrim
  ));
  plinth.position.set(0, L.plinthH * 0.5, -0.02 * S);
  animGroup.add(plinth);

  const baseCabinet = markNamedPart(makeMesh(
    'hood_base_cabinet',
    makeRecessedPanel(L.hoodW, L.baseH, L.baseD, 0.048 * S, L.baseD * 0.72, 0.012 * S, { upAxis: '+z' }),
    matShell
  ));
  baseCabinet.position.set(0, L.plinthH + L.baseH * 0.5, -0.015 * S);
  animGroup.add(baseCabinet);

  const innerShelf = makeMesh(
    'hood_cabinet_shelf',
    makeRoundedBox(L.hoodW - 0.12 * S, 0.022 * S, L.baseD * 0.62, 0.004 * S, 1, 2.8),
    matEpoxy
  );
  innerShelf.position.set(0, L.plinthH + L.baseH * 0.45, -0.05 * S);
  animGroup.add(innerShelf);

  const zBaseFront = -0.015 * S + L.baseD * 0.5;

  // Hinged Double Storage Doors (front +Z face, outward swing)
  const matHazardDecal = makeCanvasDecal('mat_hood_hazard_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#F2C94C';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#1E242B';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#1E242B';
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.5, 22);
    ctx2d.lineTo(w * 0.66, 72);
    ctx2d.lineTo(w * 0.34, 72);
    ctx2d.closePath();
    ctx2d.fill();
    ctx2d.fillStyle = '#F2C94C';
    ctx2d.fillRect(w * 0.485, 38, w * 0.03, 18);
    ctx2d.fillRect(w * 0.485, 60, w * 0.03, 6);
    ctx2d.fillStyle = '#1E242B';
    ctx2d.font = 'bold 20px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('CORROSIVE', w * 0.5, 102, w - 28);
  }, { width: 192, height: 128, roughness: 0.40, metalness: 0.05 });

  for (const sgn of [-1, 1]) {
    const tag = sgn > 0 ? 'l' : 'r';
    const hingeX = sgn * (L.hoodW * 0.5 - 0.048 * S);
    const doorPivot = markNamedPart(mountPivotAtLocal(`door_${tag}_pivot`, animGroup, [hingeX, L.plinthH + L.baseH * 0.5, zBaseFront + 0.008 * S], {
      role: 'cabinet_door',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['y'],
      limitsDeg: { y: sgn > 0 ? [0, 105] : [-105, 0] },
      defaultOpenRatio: 0
    }));
    const doorOff = makeOffsetGroup(doorPivot, `door_${tag}_offset`, { rot: [0, 0, 0] });

    const doorPanel = makeMesh(
      `hood_door_${tag}`,
      bakeConvexEdgeHighlight(makeRoundedBox(L.doorW, L.doorH, 0.024 * S, 0.008 * S, 2, smooth)),
      matShell
    );
    doorPanel.position.set(-sgn * (L.doorW * 0.5), 0, 0.006 * S);
    doorOff.add(doorPanel);

    // Recessed ventilation louver strip at lower door edge
    const ventFrame = makeMesh(
      `hood_door_vent_${tag}`,
      makeRecessedPanel(L.doorW * 0.64, 0.085 * S, 0.016 * S, 0.012 * S, 0.010 * S, 0.004 * S),
      matTrim
    );
    ventFrame.position.set(-sgn * (L.doorW * 0.5), -L.doorH * 0.30, 0.016 * S);
    doorOff.add(ventFrame);

    // Brushed stainless vertical pull handle
    const handleX = -sgn * (L.doorW - 0.052 * S);
    const handleBar = makeMesh(
      `hood_door_handle_${tag}`,
      bakeConvexEdgeHighlight(makeRoundedBox(0.018 * S, 0.16 * S, 0.018 * S, 0.005 * S, 1, 2.8)),
      matSteel
    );
    handleBar.position.set(handleX, L.doorH * 0.16, 0.036 * S);
    doorOff.add(handleBar);
    for (const dy of [-0.055 * S, 0.055 * S]) {
      makeStrutBetween(
        `hood_door_standoff_${tag}_${dy > 0 ? 't' : 'b'}`,
        [handleX, L.doorH * 0.16 + dy, 0.012 * S],
        [handleX, L.doorH * 0.16 + dy, 0.034 * S],
        0.007 * S, matSteel, { parent: doorOff, embed: 0.004 * S }
      );
    }

    if (sgn > 0) {
      mountSurfaceDecal('hood_hazard_decal', doorPanel, matHazardDecal, [0.16 * S, 0.105 * S], {
        face: '+z',
        offsetUV: [0, 0.08 * S],
        surfaceOffset: 0.0045 * S,
        parent: doorOff
      });
    }
  }

  // 2. Chemical-Resistant Epoxy Worktop & Airfoil Sill
  const worktop = markNamedPart(makeMesh(
    'hood_epoxy_worktop',
    bakeConvexEdgeHighlight(makeRoundedBox(L.hoodW + 0.02 * S, L.topThick, L.hoodD, 0.010 * S, 2, smooth)),
    matEpoxy
  ));
  worktop.position.set(0, L.counterY - L.topThick * 0.5, 0);
  animGroup.add(worktop);

  // Raised spill-containment marine front airfoil lip
  const airfoilLip = markNamedPart(makeMesh(
    'hood_front_airfoil',
    bakeConvexEdgeHighlight(makeRoundedBox(L.innerW + 0.04 * S, 0.028 * S, 0.058 * S, 0.010 * S, 2, 2.4)),
    matSteel
  ));
  airfoilLip.position.set(0, L.counterY + 0.014 * S, L.hoodD * 0.5 - 0.032 * S);
  animGroup.add(airfoilLip);

  // 3. Work Chamber Side Jambs, Rear Wall, Stepped Exhaust Baffle & Overhead Light
  for (const sgn of [-1, 1]) {
    const tag = sgn > 0 ? 'l' : 'r';
    const wallX = sgn * (L.hoodW * 0.5 - L.sideWallW * 0.5);
    const sideJamb = markNamedPart(makeMesh(
      `hood_side_jamb_${tag}`,
      makeRoundedBox(L.sideWallW, L.chamberH, L.hoodD - 0.02 * S, 0.014 * S, 2, smooth),
      matShell
    ));
    sideJamb.position.set(wallX, L.counterY + L.chamberH * 0.5, -0.01 * S);
    animGroup.add(sideJamb);

    // Front dark guide rail trim strip
    const sashRail = makeMesh(
      `hood_sash_track_${tag}`,
      makeRoundedBox(0.026 * S, L.chamberH - 0.02 * S, 0.032 * S, 0.005 * S, 1, 2.8),
      matTrim
    );
    sashRail.position.set(sgn * (L.innerW * 0.5 + 0.006 * S), L.counterY + L.chamberH * 0.5, L.sashZ);
    animGroup.add(sashRail);

    // Color-coded lab utility control knobs on front jambs (GAS, VAC, AIR, WATER)
    const rKnob = 0.020 * S;
    const knobGeo = makeLatheProfile([
      [0, 0], [rKnob * 0.65, 0], [rKnob * 0.65, 0.018 * S],
      [rKnob, 0.022 * S], [rKnob * 0.92, 0.040 * S], [0, 0.040 * S]
    ], 10);
    for (const [kIdx, ky] of [[1, 0.24 * S], [2, 0.39 * S]]) {
      const knob = makeMesh(`hood_utility_knob_${tag}_${kIdx}`, knobGeo, kIdx === 1 ? matBrass : matAccent);
      knob.rotation.x = Math.PI * 0.5;
      knob.position.set(wallX, L.counterY + ky, L.hoodD * 0.5 - 0.016 * S);
      animGroup.add(knob);
    }
    knobGeo.dispose();
  }

  // Rear chamber structural wall
  const rearWall = markNamedPart(makeMesh(
    'hood_rear_wall',
    makeRoundedBox(L.innerW + 0.04 * S, L.chamberH + L.canopyH, L.backWallD, 0.010 * S, 1, smooth),
    matShell
  ));
  rearWall.position.set(0, L.counterY + (L.chamberH + L.canopyH) * 0.5, -L.hoodD * 0.5 + L.backWallD * 0.5);
  animGroup.add(rearWall);

  // Interior stepped exhaust baffle panel (proud of rear wall for airflow plenum)
  const baffleZ = -L.hoodD * 0.5 + L.backWallD + 0.055 * S;
  const bafflePanel = markNamedPart(makeMesh(
    'hood_rear_baffle',
    makeRoundedBox(L.innerW - 0.03 * S, L.chamberH - 0.14 * S, 0.020 * S, 0.006 * S, 1, 2.8),
    matEpoxy
  ));
  bafflePanel.position.set(0, L.counterY + L.chamberH * 0.50, baffleZ);
  animGroup.add(bafflePanel);

  // Horizontal exhaust baffle slots & standoffs
  for (const sy of [-0.26 * S, 0.26 * S]) {
    const slotBar = makeMesh(
      `hood_baffle_slot_${sy > 0 ? 'top' : 'bot'}`,
      makeRoundedBox(L.innerW * 0.78, 0.036 * S, 0.014 * S, 0.004 * S, 1, 2.8),
      matTrim
    );
    slotBar.position.set(0, L.counterY + L.chamberH * 0.50 + sy, baffleZ + 0.012 * S);
    animGroup.add(slotBar);
  }

  // Interior gooseneck lab water faucet & mini cup sink on left chamber wall
  const sinkX = L.innerW * 0.5 - 0.08 * S;
  const sinkZ = -0.14 * S;
  const cupSink = makeMesh(
    'hood_cup_sink',
    makeRecessedPanel(0.11 * S, 0.024 * S, 0.14 * S, 0.016 * S, 0.018 * S, 0.004 * S, { upAxis: '+y' }),
    matTrim
  );
  cupSink.position.set(sinkX, L.counterY + 0.012 * S, sinkZ);
  animGroup.add(cupSink);
  makeStrutBetween('hood_faucet_riser', [sinkX + 0.035 * S, L.counterY + 0.01 * S, sinkZ - 0.04 * S], [sinkX + 0.035 * S, L.counterY + 0.21 * S, sinkZ - 0.04 * S], 0.009 * S, matSteel, { parent: animGroup, embed: 0.008 * S });
  makeStrutBetween('hood_faucet_spout', [sinkX + 0.035 * S, L.counterY + 0.21 * S, sinkZ - 0.04 * S], [sinkX - 0.012 * S, L.counterY + 0.18 * S, sinkZ + 0.01 * S], 0.008 * S, matSteel, { parent: animGroup, embed: 0.006 * S });

  // Overhead vapor-tight LED work light inside chamber ceiling
  const lightHousing = makeMesh(
    'hood_led_housing',
    makeRoundedBox(L.innerW * 0.68, 0.034 * S, 0.14 * S, 0.008 * S, 1, 2.6),
    matTrim
  );
  lightHousing.position.set(0, L.chamberTopY - 0.018 * S, -0.02 * S);
  const lightBar = markNamedPart(makeMesh(
    'hood_led_strip',
    makeRoundedBox(L.innerW * 0.62, 0.016 * S, 0.095 * S, 0.005 * S, 1, 2.6),
    matLed,
    false
  ));
  lightBar.position.set(0, L.chamberTopY - 0.034 * S, -0.02 * S);
  animGroup.add(lightHousing, lightBar);

  // 4. Upper Canopy Shroud, Digital Airflow Monitor & Exhaust Stack
  const upperCanopy = markNamedPart(makeMesh(
    'hood_upper_canopy',
    bakeConvexEdgeHighlight(makeRoundedBox(L.hoodW + 0.012 * S, L.canopyH, L.hoodD, 0.018 * S, 2, smooth)),
    matShell
  ));
  upperCanopy.position.set(0, L.chamberTopY + L.canopyH * 0.5, 0);
  animGroup.add(upperCanopy);

  // Decorative accent header trim band across upper fascia
  const fasciaBand = makeMesh(
    'hood_fascia_band',
    makeRoundedBox(L.hoodW - 0.06 * S, 0.032 * S, 0.018 * S, 0.005 * S, 1, 2.8),
    matAccent
  );
  fasciaBand.position.set(0, L.canopyTopY - 0.055 * S, L.hoodD * 0.5 + 0.006 * S);
  animGroup.add(fasciaBand);

  // Recessed Digital Airflow Monitor Panel on right fascia
  const monX = -L.hoodW * 0.24;
  const monY = L.chamberTopY + L.canopyH * 0.44;
  const monitorBezel = markNamedPart(makeMesh(
    'hood_monitor_bezel',
    makeRecessedPanel(0.28 * S, 0.15 * S, 0.028 * S, 0.018 * S, 0.012 * S, 0.005 * S),
    matTrim
  ));
  monitorBezel.position.set(monX, monY, L.hoodD * 0.5 + 0.012 * S);
  animGroup.add(monitorBezel);

  const matMonitorDecal = makeCanvasDecal('mat_hood_monitor_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#0D1B2A';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#00E5FF';
    ctx2d.lineWidth = 5;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#7CE8FF';
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.textAlign = 'left';
    ctx2d.fillText('FACE VELOCITY', 24, 46, w - 150);
    ctx2d.fillStyle = '#3FB950';
    ctx2d.font = 'bold 58px monospace';
    ctx2d.fillText('0.52 m/s', 24, 118, w - 180);
    ctx2d.fillStyle = '#3FB950';
    ctx2d.fillRect(w - 134, 26, 108, 36);
    ctx2d.fillStyle = '#0D1B2A';
    ctx2d.font = 'bold 22px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('SAFE', w - 80, 52, 96);
    for (let i = 0; i < 10; i++) {
      ctx2d.fillStyle = i < 7 ? '#00E5FF' : '#253A4E';
      ctx2d.fillRect(24 + i * 32, 146, 24, 24);
    }
  }, {
    width: 384, height: 192, transparent: false, roughness: 0.18, metalness: 0.05,
    dayEmissive: '#00B8D4', dayEmissiveIntensity: 0.35,
    nightEmissive: '#00E5FF', nightEmissiveIntensity: 1.10
  });
  mountSurfaceDecal('hood_monitor_screen', monitorBezel, matMonitorDecal, [0.235 * S, 0.112 * S], {
    face: '+z',
    insideRecess: true,
    recessDepth: 0.010 * S,
    surfaceOffset: 0.004 * S,
    parent: animGroup
  });

  // Emergency purge button & status indicator next to monitor
  const purgeBtn = makeMesh('hood_purge_btn', makeLatheProfile([[0, 0], [0.018 * S, 0], [0.018 * S, 0.018 * S], [0, 0.018 * S]], 10), matAccent);
  purgeBtn.rotation.x = Math.PI * 0.5;
  purgeBtn.position.set(monX + 0.185 * S, monY - 0.025 * S, L.hoodD * 0.5 + 0.004 * S);
  const statusLed = makeMesh('hood_status_led', new THREE.SphereGeometry(0.011 * S, 8, 6), matLed, false);
  statusLed.position.set(monX + 0.185 * S, monY + 0.032 * S, L.hoodD * 0.5 + 0.010 * S);
  animGroup.add(purgeBtn, statusLed);

  // Top Exhaust Plenum Transition & Flanged Duct Collar
  const plenumBase = markNamedPart(makeMesh(
    'hood_exhaust_plenum',
    bakeConvexEdgeHighlight(makeRoundedBox(0.46 * S, 0.09 * S, 0.38 * S, 0.014 * S, 2, 2.5, 0.78)),
    matSteel
  ));
  plenumBase.position.set(0, L.canopyTopY + 0.042 * S, -0.06 * S);
  animGroup.add(plenumBase);

  const rDuct = 0.135 * S;
  const ductGeo = makeLatheProfile([
    [0, 0], [rDuct * 1.18, 0], [rDuct * 1.18, 0.022 * S],
    [rDuct, 0.024 * S], [rDuct, 0.16 * S],
    [rDuct * 1.16, 0.165 * S], [rDuct * 1.16, 0.19 * S], [0, 0.19 * S]
  ], 16);
  const exhaustCollar = markNamedPart(makeMesh('hood_exhaust_collar', ductGeo, matSteel));
  exhaustCollar.position.set(0, L.canopyTopY + 0.082 * S, -0.06 * S);
  animGroup.add(exhaustCollar);
  ductGeo.dispose();

  // Top bolted blower service hatch (for Top-Down visual detail)
  const topHatch = makeMesh(
    'hood_top_service_hatch',
    makeRecessedPanel(0.32 * S, 0.022 * S, 0.24 * S, 0.024 * S, 0.010 * S, 0.004 * S, { upAxis: '+y' }),
    matTrim
  );
  topHatch.position.set(L.hoodW * 0.28, L.canopyTopY + 0.010 * S, 0.04 * S);
  animGroup.add(topHatch);

  // 5. Rear Service Access Panel, Louvers & Utility Conduits (Back 3/4 Polish)
  const rearAccess = markNamedPart(makeMesh(
    'hood_rear_service_panel',
    makeRecessedPanel(L.hoodW * 0.62, L.chamberH * 0.65, 0.024 * S, 0.032 * S, 0.014 * S, 0.006 * S),
    matTrim
  ));
  rearAccess.rotation.y = Math.PI;
  rearAccess.position.set(0, L.counterY + L.chamberH * 0.48, -L.hoodD * 0.5 - 0.008 * S);
  animGroup.add(rearAccess);

  for (const [cIdx, cx] of [[1, -L.hoodW * 0.38], [2, L.hoodW * 0.38]]) {
    makeStrutBetween(
      `hood_rear_conduit_${cIdx}`,
      [cx, L.plinthH + 0.08 * S, -L.hoodD * 0.5 - 0.024 * S],
      [cx, L.canopyTopY - 0.08 * S, -L.hoodD * 0.5 - 0.024 * S],
      0.014 * S, matSteel, { parent: animGroup, embed: 0.01 * S }
    );
    for (const cy of [0.45 * S, 1.15 * S, 1.75 * S]) {
      const clampBracket = makeMesh(
        `hood_conduit_clamp_${cIdx}_${Math.round(cy * 10)}`,
        makeRoundedBox(0.052 * S, 0.026 * S, 0.042 * S, 0.005 * S, 1, 2.8),
        matTrim
      );
      clampBracket.position.set(cx, cy, -L.hoodD * 0.5 - 0.014 * S);
      animGroup.add(clampBracket);
    }
  }

  // 6. Articulated Vertical Sliding Glass Sash (Prismatic Slide along +Y)
  const sashPivot = markNamedPart(mountPivotAtLocal('sash_pivot', animGroup, [0, L.sashClosedBotY, L.sashZ], {
    role: 'sash_slide',
    kind: 'prismatic_slide',
    axes: ['y'],
    limitsMeters: { y: [0, L.sashMaxLift] },
    defaultOpenRatio: openAmount
  }));
  const sashOff = makeOffsetGroup(sashPivot, 'sash_slide_offset', { pos: [0, openAmount * L.sashMaxLift, 0] });

  const frameThick = 0.032 * S;
  const frameDepth = 0.024 * S;

  // Bottom ergonomic airfoil pull bar + rubber bumper
  const sashBottomRail = markNamedPart(makeMesh(
    'sash_bottom_pull',
    bakeConvexEdgeHighlight(makeRoundedBox(L.sashW, 0.044 * S, 0.046 * S, 0.010 * S, 2, 2.4)),
    matSteel
  ));
  sashBottomRail.position.set(0, 0.022 * S, 0.010 * S);
  sashOff.add(sashBottomRail);

  const sashGripPad = makeMesh(
    'sash_grip_bumper',
    makeRoundedBox(L.sashW * 0.56, 0.016 * S, 0.022 * S, 0.005 * S, 1, 2.6),
    matTrim
  );
  sashGripPad.position.set(0, 0.022 * S, 0.032 * S);
  sashOff.add(sashGripPad);

  // Top rail & left/right vertical aluminum stiles
  const sashTopRail = makeMesh(
    'sash_top_rail',
    makeRoundedBox(L.sashW, frameThick, frameDepth, 0.006 * S, 1, 2.8),
    matSteel
  );
  sashTopRail.position.set(0, L.sashH - frameThick * 0.5, 0);
  sashOff.add(sashTopRail);

  for (const sgn of [-1, 1]) {
    const stile = makeMesh(
      `sash_stile_${sgn > 0 ? 'l' : 'r'}`,
      makeRoundedBox(frameThick, L.sashH - 0.044 * S - frameThick, frameDepth, 0.006 * S, 1, 2.8),
      matSteel
    );
    stile.position.set(sgn * (L.sashW * 0.5 - frameThick * 0.5), 0.044 * S + (L.sashH - 0.044 * S - frameThick) * 0.5, 0);
    sashOff.add(stile);
  }

  // Tempered clear safety glass pane
  const paneW = L.sashW - frameThick * 2 + 0.008 * S;
  const paneH = L.sashH - 0.044 * S - frameThick + 0.008 * S;
  const sashGlass = markNamedPart(makeMesh(
    'sash_glass_pane',
    makeRoundedBox(paneW, paneH, 0.009 * S, 0.002 * S, 1, 3.0),
    matGlass,
    false
  ));
  sashGlass.position.set(0, 0.044 * S + (L.sashH - 0.044 * S - frameThick) * 0.5, 0);
  sashOff.add(sashGlass);

  // Safety sash working-height marker strip on glass
  const safetyBadge = makeMesh(
    'sash_height_marker',
    makeRoundedBox(0.08 * S, 0.014 * S, 0.012 * S, 0.003 * S, 1, 2.8),
    matAccent
  );
  safetyBadge.position.set(-paneW * 0.38, 0.095 * S, 0.002 * S);
  sashOff.add(safetyBadge);

  // 7. Optional Laboratory Glassware, Ring Stand & Magnetic Hotplate (Structure Knob)
  if (hasLabGlassware) {
    // Magnetic hotplate stirrer + Erlenmeyer flask on left-center worktop
    const hpX = 0.16 * S;
    const hpZ = -0.02 * S;
    const hotplateBase = markNamedPart(makeMesh(
      'lab_hotplate_base',
      bakeConvexEdgeHighlight(makeRoundedBox(0.20 * S, 0.052 * S, 0.22 * S, 0.012 * S, 2, 2.5)),
      matShell
    ));
    hotplateBase.position.set(hpX, L.counterY + 0.026 * S, hpZ);
    const hotplateTop = makeMesh(
      'lab_hotplate_ceramic',
      makeRoundedBox(0.16 * S, 0.012 * S, 0.16 * S, 0.004 * S, 1, 2.8),
      matEpoxy
    );
    hotplateTop.position.set(hpX, L.counterY + 0.055 * S, hpZ - 0.015 * S);
    const hotplateLed = makeMesh('lab_hotplate_led', new THREE.SphereGeometry(0.007 * S, 8, 6), matLed, false);
    hotplateLed.position.set(hpX + 0.055 * S, L.counterY + 0.032 * S, hpZ + 0.11 * S);
    animGroup.add(hotplateBase, hotplateTop, hotplateLed);

    const rFlask = 0.058 * S;
    const flaskLiquidGeo = makeLatheProfile([
      [0, 0], [rFlask * 0.88, 0], [rFlask * 0.84, 0.018 * S],
      [rFlask * 0.56, 0.068 * S], [0, 0.068 * S]
    ], 14);
    const flaskLiquid = makeMesh('lab_erlenmeyer_liquid', flaskLiquidGeo, matReagent, false);
    flaskLiquid.position.set(hpX, L.counterY + 0.064 * S, hpZ - 0.015 * S);
    animGroup.add(flaskLiquid);
    flaskLiquidGeo.dispose();

    const flaskGlassGeo = makeLatheProfile([
      [0, 0], [rFlask, 0], [rFlask * 0.96, 0.022 * S],
      [rFlask * 0.34, 0.125 * S], [rFlask * 0.34, 0.175 * S],
      [rFlask * 0.42, 0.184 * S], [rFlask * 0.28, 0.184 * S],
      [rFlask * 0.28, 0.125 * S], [rFlask * 0.86, 0.016 * S], [0, 0.016 * S]
    ], 16);
    const flaskGlass = markNamedPart(makeMesh('lab_erlenmeyer_flask', flaskGlassGeo, matGlass, false));
    flaskGlass.position.set(hpX, L.counterY + 0.060 * S, hpZ - 0.015 * S);
    animGroup.add(flaskGlass);
    flaskGlassGeo.dispose();

    // Retort ring stand + clamped round-bottom distillation flask on right-center
    const rsX = -0.22 * S;
    const rsZ = -0.05 * S;
    const standBase = makeMesh(
      'lab_ringstand_base',
      bakeConvexEdgeHighlight(makeRoundedBox(0.18 * S, 0.018 * S, 0.14 * S, 0.005 * S, 1, 2.8)),
      matTrim
    );
    standBase.position.set(rsX, L.counterY + 0.009 * S, rsZ);
    animGroup.add(standBase);
    makeStrutBetween('lab_ringstand_rod', [rsX - 0.06 * S, L.counterY + 0.012 * S, rsZ - 0.04 * S], [rsX - 0.06 * S, L.counterY + 0.42 * S, rsZ - 0.04 * S], 0.007 * S, matSteel, { parent: animGroup, embed: 0.006 * S });
    makeStrutBetween('lab_ringstand_clamp', [rsX - 0.06 * S, L.counterY + 0.26 * S, rsZ - 0.04 * S], [rsX + 0.02 * S, L.counterY + 0.26 * S, rsZ + 0.01 * S], 0.006 * S, matBrass, { parent: animGroup, embed: 0.005 * S });

    const rRound = 0.056 * S;
    const roundLiquid = makeMesh('lab_round_flask_liquid', new THREE.SphereGeometry(rRound * 0.82, 12, 10), matLed, false);
    roundLiquid.position.set(rsX + 0.025 * S, L.counterY + 0.17 * S, rsZ + 0.012 * S);
    const roundGlass = makeMesh('lab_round_flask_glass', new THREE.SphereGeometry(rRound, 14, 12), matGlass, false);
    roundGlass.position.set(rsX + 0.025 * S, L.counterY + 0.175 * S, rsZ + 0.012 * S);
    const roundNeckGeo = makeLatheProfile([
      [0, 0], [0.019 * S, 0], [0.019 * S, 0.085 * S], [0.024 * S, 0.092 * S], [0, 0.092 * S]
    ], 12);
    const roundNeck = makeMesh('lab_round_flask_neck', roundNeckGeo, matGlass, false);
    roundNeck.position.set(rsX + 0.025 * S, L.counterY + 0.215 * S, rsZ + 0.012 * S);
    animGroup.add(roundLiquid, roundGlass, roundNeck);
    roundNeckGeo.dispose();

    // Test tube rack with 3 sample tubes
    const rackX = -0.02 * S;
    const rackZ = -0.14 * S;
    const rackBase = makeMesh('lab_tube_rack', makeBeveledExtrude(
      [[-0.085 * S, 0], [0.085 * S, 0], [0.085 * S, 0.016 * S], [0.068 * S, 0.016 * S], [0.068 * S, 0.072 * S], [-0.068 * S, 0.072 * S], [-0.068 * S, 0.016 * S], [-0.085 * S, 0.016 * S]],
      0.048 * S, 0.004 * S, { axis: 'z', cornerRadius: 0.004 * S }
    ), matSteel);
    rackBase.position.set(rackX, L.counterY, rackZ);
    animGroup.add(rackBase);

    const tubeGeo = makeLatheProfile([[0, 0], [0.011 * S, 0.008 * S], [0.011 * S, 0.125 * S], [0.014 * S, 0.130 * S], [0, 0.130 * S]], 10);
    for (const [tIdx, tx] of [[1, -0.042 * S], [2, 0], [3, 0.042 * S]]) {
      const tube = makeMesh(`lab_test_tube_${tIdx}`, tubeGeo, tIdx === 2 ? matReagent : matGlass, false);
      tube.position.set(rackX + tx, L.counterY + 0.016 * S, rackZ);
      animGroup.add(tube);
    }
    tubeGeo.dispose();

    // Reagent jug stored inside lower cabinet cavity
    const jugGeo = makeLatheProfile([
      [0, 0], [0.068 * S, 0], [0.068 * S, 0.15 * S], [0.032 * S, 0.195 * S],
      [0.032 * S, 0.22 * S], [0.038 * S, 0.225 * S], [0.038 * S, 0.245 * S], [0, 0.245 * S]
    ], 12);
    const jug = makeMesh('lab_cabinet_reagent_jug', jugGeo, matBrass);
    jug.position.set(-0.18 * S, L.plinthH + L.baseH * 0.45 + 0.011 * S, -0.06 * S);
    animGroup.add(jug);
    jugGeo.dispose();
  }

  // 8. Standard Sockets & Analytical Colliders
  addSocket('tabletop_center', animGroup, [0, L.counterY, 0.04 * S], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('interior_socket', animGroup, [0.12 * S, L.plinthH + L.baseH * 0.46, -0.04 * S], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });
  addSocket('top_stack', animGroup, [0, L.canopyTopY + 0.272 * S, -0.06 * S], [0, 0, 0], {
    accepts: ['pipe_port', 'prop_small']
  });

  addAutoCollider([plinth, baseCabinet, worktop], {
    name: 'col_hood_base',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider([upperCanopy, rearWall, exhaustCollar], {
    name: 'col_hood_upper',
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