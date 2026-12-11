// Asset: gear_face_wall_clock | Pack: retro_tech | OpenPoly3D V1.0 Recipe
// Exposed multi-gear horological wall clock with articulated hands, optional lyre pendulum & night luminous accents.
// Wall-back pivot (+Z front, +Y up), rotary_mechanism rig with meshing gear pivots and zeroed rest poses.

export const meta = {
  id: 'gear_face_wall_clock',
  name: 'Gear Face Wall Clock',
  pack: 'retro_tech',
  archetype: 'interactive_prop',
  rigClass: 'rotary_mechanism',
  pivot: 'wall-back',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'wall',
    clearanceRadius: 0.45,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_wall', 'rotary_mechanism', 'timepiece_display', 'customizable_colorway'],
  sceneTags: ['clock', 'gear', 'horology', 'wall_decor', 'retro_tech', 'steampunk', 'brass', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    wall_mount: 'Rear center mounting anchor flush against wall surface (+Z outward normal)',
    top_stack: 'Top finial crown anchor for hanging ribbons or status indicators',
    vfx_origin: 'Front gear-chamber focal origin for magical or horological spark VFX'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'brass_walnut',
      options: ['brass_walnut', 'obsidian_iron', 'verdigris_copper']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    clockDiameter: {
      type: 'number',
      group: 'proportion',
      default: 0.62,
      min: 0.46,
      max: 0.84,
      step: 0.04
    },
    gearDetail: {
      type: 'select',
      group: 'structure',
      default: 'tourbillon',
      options: ['classic', 'skeleton', 'tourbillon']
    },
    hasPendulum: {
      type: 'boolean',
      group: 'structure',
      default: true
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
      min: 0.7,
      max: 1.4,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Brass Walnut Tourbillon',
      values: { colorway: 'brass_walnut', accentColor: '', clockDiameter: 0.62, gearDetail: 'tourbillon', hasPendulum: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Obsidian Clock',
      values: { colorway: 'obsidian_iron', accentColor: '', clockDiameter: 0.46, gearDetail: 'classic', hasPendulum: false, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Grand Verdigris Regulator',
      values: { colorway: 'verdigris_copper', accentColor: '', clockDiameter: 0.84, gearDetail: 'tourbillon', hasPendulum: true, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Luminous Midnight Skeleton',
      values: { colorway: 'obsidian_iron', accentColor: '#00E5FF', clockDiameter: 0.66, gearDetail: 'skeleton', hasPendulum: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Wide Copper Wall Dial',
      values: { colorway: 'verdigris_copper', accentColor: '#FF9E2C', clockDiameter: 0.74, gearDetail: 'skeleton', hasPendulum: false, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'brass_barometer_gauge',
    'vintage_nixie_desk_clock',
    'mechanical_wall_sconce',
    'clockwork_pendulum_metronome'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeLatheProfile, makeCogPoints,
    makeBeveledExtrude, makeStrutBetween, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['brass_walnut', 'obsidian_iron', 'verdigris_copper'], 'brass_walnut');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const clockDiameter = clamp(options.clockDiameter, 0.46, 0.84, 0.62);
  const gearDetail = pick(options.gearDetail, ['classic', 'skeleton', 'tourbillon'], 'tourbillon');
  const hasPendulum = options.hasPendulum !== undefined ? Boolean(options.hasPendulum) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.7, 1.4, 1.0);

  setAppliedOptions({
    colorway, accentColor, clockDiameter, gearDetail, hasPendulum, nightMode, scale: scaleVal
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
    brass_walnut: {
      casing: '#6E4726',
      backplate: '#282E36',
      brass: '#D4A24C',
      steel: '#B8C4D0',
      iron: '#3A414A',
      copper: '#B86B43',
      glow: '#FF9E2C'
    },
    obsidian_iron: {
      casing: '#2E333B',
      backplate: '#1E232A',
      brass: '#C9A86A',
      steel: '#C4D0DC',
      iron: '#454E5A',
      copper: '#8C6244',
      glow: '#00E5FF'
    },
    verdigris_copper: {
      casing: '#3E6B64',
      backplate: '#242D30',
      brass: '#DCA854',
      steel: '#AEBBC6',
      iron: '#3B4248',
      copper: '#C67449',
      glow: '#FF9E2C'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.brass_walnut;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const rClock = clockDiameter * 0.5 * S;
  const rBay = rClock * 0.82;
  const rChapterInner = rClock * 0.73;
  const wallPadDepth = 0.012 * S;
  const caseDepth = 0.118 * S;
  const zCaseBack = wallPadDepth;
  const zBayBack = zCaseBack + 0.022 * S;
  const zGearMain = zBayBack + 0.022 * S;
  const zGearFront = zGearMain + 0.018 * S;
  const zHourHand = zGearFront + 0.018 * S;
  const zMinuteHand = zHourHand + 0.011 * S;
  const zGlassRim = zCaseBack + caseDepth - 0.012 * S;
  const rGearMainOuter = rBay * 0.44;
  const rGearMainInner = rGearMainOuter * 0.82;
  const rGearIdlerOuter = rBay * 0.27;
  const rGearIdlerInner = rGearIdlerOuter * 0.78;
  const rGearEscapeOuter = rBay * 0.30;
  const rGearEscapeInner = rGearEscapeOuter * 0.79;
  const rGearCrownOuter = rBay * 0.23;
  const rGearCrownInner = rGearCrownOuter * 0.76;
  const crownH = 0.068 * S;
  const pendulumLen = rClock * 0.92;
  const rBob = rClock * 0.19;

  const L = strictLayout({
    S, rClock, rBay, rChapterInner, wallPadDepth, caseDepth,
    zCaseBack, zBayBack, zGearMain, zGearFront, zHourHand, zMinuteHand, zGlassRim,
    rGearMainOuter, rGearMainInner, rGearIdlerOuter, rGearIdlerInner,
    rGearEscapeOuter, rGearEscapeInner, rGearCrownOuter, rGearCrownInner,
    crownH, pendulumLen, rBob
  });

  const makeCircleHole = (cx, cy, r, segs = 10) => {
    const pts = [];
    for (let i = 0; i < segs; i++) {
      const a = (i / segs) * Math.PI * 2;
      pts.push([cx + Math.cos(a) * r, cy + Math.sin(a) * r]);
    }
    return pts;
  };

  const matCase = makeMat('mat_clock_case', 'wood_natural', {
    color: pal.casing,
    roughness: 0.74,
    metalness: 0.04,
    microTexture: true,
    microKind: colorway === 'brass_walnut' ? 'wood' : 'panel_lines',
    weathering: roleProfile.weatheringPreset
  });
  const matBackplate = makeMat('mat_clock_backplate', 'stone_mineral', {
    color: pal.backplate,
    roughness: 0.88,
    metalness: 0.04,
    microTexture: true,
    microKind: 'panel_lines'
  });
  const matBrass = makeMat('mat_clock_brass', 'metal_hardware', {
    color: pal.brass,
    roughness: 0.26,
    metalness: 0.56,
    hdrMetalness: 0.90,
    microTexture: true,
    microKind: 'metal'
  });
  const matSteel = makeMat('mat_clock_steel', 'metal_hardware', {
    color: pal.steel,
    roughness: 0.28,
    metalness: 0.54,
    hdrMetalness: 0.88
  });
  const matIron = makeMat('mat_clock_iron', 'metal_hardware', {
    color: pal.iron,
    roughness: 0.36,
    metalness: 0.50,
    hdrMetalness: 0.82
  });
  const matCopper = makeMat('mat_clock_copper', 'secondary_trim', {
    color: pal.copper,
    roughness: 0.30,
    metalness: 0.52,
    hdrMetalness: 0.86
  });
  const matGlass = makeMat('mat_clock_glass', 'glass_clear', {
    color: '#D8F1FF',
    roughness: 0.10,
    metalness: 0.14,
    transparent: true,
    opacity: 0.20,
    depthWrite: false,
    side: THREE.FrontSide,
    renderOrder: 6
  });
  const matGlow = makeMat('mat_clock_glow', 'emissive_core', {
    color: glowHex,
    roughness: 0.14,
    metalness: 0.15,
    emissive: glowHex,
    emissiveIntensity: nightMode ? 1.45 : 0.18,
    dayEmissive: glowHex,
    dayEmissiveIntensity: 0.18,
    nightEmissive: glowHex,
    nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.brass_walnut;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_clock_case) matByName.mat_clock_case.color.set(p.casing);
    if (matByName.mat_clock_backplate) matByName.mat_clock_backplate.color.set(p.backplate);
    if (matByName.mat_clock_brass) matByName.mat_clock_brass.color.set(p.brass);
    if (matByName.mat_clock_steel) matByName.mat_clock_steel.color.set(p.steel);
    if (matByName.mat_clock_iron) matByName.mat_clock_iron.color.set(p.iron);
    if (matByName.mat_clock_copper) matByName.mat_clock_copper.color.set(p.copper);
    if (matByName.mat_clock_glow) {
      matByName.mat_clock_glow.color.set(gHex);
      setDayEmissive(matByName.mat_clock_glow, gHex, 0.18);
      setNightEmissive(matByName.mat_clock_glow, gHex, 1.45);
    }
  });

  const casingProfile = [
    [0, 0],
    [L.rClock * 0.92, 0],
    [L.rClock * 0.98, 0.014 * S],
    [L.rClock, 0.028 * S],
    [L.rClock, L.caseDepth - 0.022 * S],
    [L.rClock * 0.96, L.caseDepth],
    [L.rBay + 0.012 * S, L.caseDepth],
    [L.rBay, L.caseDepth - 0.016 * S],
    [L.rBay, L.zBayBack - L.zCaseBack],
    [0, L.zBayBack - L.zCaseBack]
  ];
  const casingGeo = makeLatheProfile(casingProfile, 36, null, 38);
  const casingMesh = markNamedPart(makeMesh('clock_drum_casing', casingGeo, matCase));
  casingMesh.rotation.x = Math.PI * 0.5;
  casingMesh.position.set(0, 0, L.zCaseBack);
  animGroup.add(casingMesh);
  casingGeo.dispose();

  const backplateGeo = makeLatheProfile([
    [0, 0],
    [L.rBay - 0.004 * S, 0],
    [L.rBay - 0.004 * S, 0.006 * S],
    [0, 0.006 * S]
  ], 32, null, 35);
  const backplateMesh = markNamedPart(makeMesh('clock_dial_backplate', backplateGeo, matBackplate));
  backplateMesh.rotation.x = Math.PI * 0.5;
  backplateMesh.position.set(0, 0, L.zBayBack);
  animGroup.add(backplateMesh);
  backplateGeo.dispose();

  const bezelProfile = [
    [L.rBay + 0.004 * S, 0],
    [L.rClock * 0.98, 0],
    [L.rClock * 1.015, 0.010 * S],
    [L.rClock * 1.015, 0.022 * S],
    [L.rClock * 0.95, 0.030 * S],
    [L.rBay + 0.014 * S, 0.028 * S],
    [L.rBay + 0.004 * S, 0.014 * S],
    [L.rBay + 0.004 * S, 0]
  ];
  const bezelGeo = bakeConvexEdgeHighlight(makeLatheProfile(bezelProfile, 36, null, 38));
  const bezelMesh = markNamedPart(makeMesh('clock_front_bezel', bezelGeo, matBrass));
  bezelMesh.rotation.x = Math.PI * 0.5;
  bezelMesh.position.set(0, 0, L.zCaseBack + L.caseDepth - 0.018 * S);
  animGroup.add(bezelMesh);
  bezelGeo.dispose();

  const chapterRingGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [L.rChapterInner, 0],
    [L.rBay - 0.003 * S, 0],
    [L.rBay - 0.003 * S, 0.012 * S],
    [L.rChapterInner + 0.006 * S, 0.012 * S],
    [L.rChapterInner, 0.004 * S],
    [L.rChapterInner, 0]
  ], 36, null, 35));
  const chapterRingMesh = markNamedPart(makeMesh('clock_chapter_ring', chapterRingGeo, matIron));
  chapterRingMesh.rotation.x = Math.PI * 0.5;
  chapterRingMesh.position.set(0, 0, L.zBayBack + 0.006 * S);
  animGroup.add(chapterRingMesh);
  chapterRingGeo.dispose();

  const majorTickGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.018 * S, 0.044 * S, 0.012 * S, 0.004 * S, 1, 2.5));
  const minorTickGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.010 * S, 0.028 * S, 0.010 * S, 0.003 * S, 1, 2.5));
  const pipGeo = new THREE.SphereGeometry(0.007 * S, 8, 6);
  const rTick = (L.rChapterInner + L.rBay) * 0.5;

  for (let i = 0; i < 12; i++) {
    const ang = (i / 12) * Math.PI * 2;
    const isCardinal = i % 3 === 0;
    const tx = Math.sin(ang) * rTick;
    const ty = Math.cos(ang) * rTick;
    const tick = makeMesh(`clock_hour_marker_${i + 1}`, isCardinal ? majorTickGeo : minorTickGeo, matBrass);
    tick.position.set(tx, ty, L.zBayBack + 0.018 * S);
    tick.rotation.z = -ang;
    animGroup.add(tick);

    if (isCardinal) {
      const pip = makeMesh(`clock_lume_pip_${i + 1}`, pipGeo, matGlow, false);
      pip.position.set(tx, ty, L.zBayBack + 0.025 * S);
      animGroup.add(pip);
    }
  }
  majorTickGeo.dispose();
  minorTickGeo.dispose();
  pipGeo.dispose();

  const rivetGeo = new THREE.SphereGeometry(0.011 * S, 8, 6);
  const clampGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.042 * S, 0.026 * S, 0.048 * S, 0.006 * S, 1, 2.5));
  for (let i = 0; i < 8; i++) {
    const ang = (i / 8) * Math.PI * 2 + Math.PI / 8;
    const rBolt = L.rClock * 0.945;
    const bolt = makeMesh(`clock_bezel_rivet_${i + 1}`, rivetGeo, matSteel);
    bolt.position.set(Math.cos(ang) * rBolt, Math.sin(ang) * rBolt, L.zCaseBack + L.caseDepth + 0.009 * S);
    animGroup.add(bolt);

    if (i % 2 === 0) {
      const lug = makeMesh(`clock_rim_clamp_${i / 2 + 1}`, clampGeo, matIron);
      lug.position.set(Math.cos(ang) * (L.rClock + 0.006 * S), Math.sin(ang) * (L.rClock + 0.006 * S), L.zCaseBack + L.caseDepth * 0.56);
      lug.rotation.z = ang;
      animGroup.add(lug);
    }
  }
  rivetGeo.dispose();
  clampGeo.dispose();

  const crownStemGeo = makeLatheProfile([
    [0, 0],
    [0.024 * S, 0],
    [0.018 * S, 0.024 * S],
    [0.028 * S, 0.036 * S],
    [0.016 * S, 0.048 * S],
    [0, 0.052 * S]
  ], 16, null, 35);
  const crownStem = markNamedPart(makeMesh('clock_top_crown_stem', crownStemGeo, matBrass));
  crownStem.position.set(0, L.rClock - 0.014 * S, L.zCaseBack + L.caseDepth * 0.52);
  animGroup.add(crownStem);
  crownStemGeo.dispose();

  const hangRingGeo = new THREE.TorusGeometry(0.036 * S, 0.009 * S, 8, 18);
  const hangRing = markNamedPart(makeMesh('clock_hang_ring', hangRingGeo, matBrass));
  hangRing.position.set(0, L.rClock + 0.046 * S, L.zCaseBack + L.caseDepth * 0.52);
  animGroup.add(hangRing);
  hangRingGeo.dispose();

  const sideKnobGeo = makeLatheProfile([
    [0, 0],
    [0.014 * S, 0],
    [0.014 * S, 0.022 * S],
    [0.026 * S, 0.026 * S],
    [0.028 * S, 0.046 * S],
    [0.022 * S, 0.052 * S],
    [0, 0.052 * S]
  ], 18, null, 35);
  const sideKnob = markNamedPart(makeMesh('clock_winding_crown', sideKnobGeo, matCopper));
  sideKnob.rotation.z = -Math.PI * 0.5;
  sideKnob.position.set(L.rClock - 0.012 * S, 0, L.zCaseBack + L.caseDepth * 0.52);
  animGroup.add(sideKnob);
  sideKnobGeo.dispose();

  const rearBoxGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.rClock * 0.72, L.rClock * 0.58, 0.024 * S, 0.008 * S, 1, 2.4));
  const rearBox = markNamedPart(makeMesh('clock_rear_movement_box', rearBoxGeo, matIron));
  rearBox.position.set(0, 0, L.wallPadDepth + 0.006 * S);
  animGroup.add(rearBox);
  rearBoxGeo.dispose();

  const padGeo = makeLatheProfile([
    [0, 0],
    [0.028 * S, 0],
    [0.024 * S, L.wallPadDepth + 0.010 * S],
    [0, L.wallPadDepth + 0.010 * S]
  ], 12, null, 35);
  for (const [pIdx, px, py] of [[1, 0, L.rClock * 0.62], [2, -L.rClock * 0.54, -L.rClock * 0.36], [3, L.rClock * 0.54, -L.rClock * 0.36]]) {
    const pad = makeMesh(`clock_wall_standoff_${pIdx}`, padGeo, matIron);
    pad.rotation.x = Math.PI * 0.5;
    pad.position.set(px, py, 0);
    animGroup.add(pad);
  }
  padGeo.dispose();

  const nameplateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, 0.042 * S, 0.016 * S, 0.005 * S, 1, 2.6));
  const nameplate = markNamedPart(makeMesh('clock_nameplate', nameplateGeo, matBrass));
  nameplate.position.set(0, -L.rClock * 0.90, L.zCaseBack + L.caseDepth + 0.012 * S);
  animGroup.add(nameplate);
  nameplateGeo.dispose();

  const matPlateDecal = makeCanvasDecal('mat_clock_plate_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#2B2218';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#E6B85C';
    ctx2d.lineWidth = 5;
    ctx2d.strokeRect(6, 6, w - 12, h - 12);
    ctx2d.fillStyle = '#F5D68E';
    ctx2d.font = 'bold 28px Georgia, serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('CHRONO 1894', w * 0.5, h * 0.52, w - 28);
  }, { width: 256, height: 96, roughness: 0.32, metalness: 0.30, transparent: false });
  mountSurfaceDecal('clock_nameplate_decal', nameplate, matPlateDecal, [0.122 * S, 0.032 * S], {
    face: '+z',
    surfaceOffset: 0.004 * S,
    parent: animGroup
  });

  const gearPivot = markNamedPart(mountPivotAtLocal('gear_pivot', animGroup, [0, 0, L.zGearMain], {
    role: 'gear_spin',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['z'],
    limitsDeg: { z: [-360, 360] },
    idleMotion: { spinRpm: 6, spinAxis: 'z' }
  }));

  const mainGearHoles = [];
  const rMainHoleCenter = L.rGearMainInner * 0.55;
  const rMainHole = L.rGearMainInner * 0.22;
  for (let i = 0; i < 4; i++) {
    const a = (i / 4) * Math.PI * 2 + Math.PI * 0.25;
    mainGearHoles.push(makeCircleHole(Math.cos(a) * rMainHoleCenter, Math.sin(a) * rMainHoleCenter, rMainHole, 10));
  }
  const mainGearGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    makeCogPoints(16, L.rGearMainOuter, L.rGearMainInner, 0.46),
    0.014 * S, 0.003 * S, { axis: 'z', bevelSegments: 1, holes: mainGearHoles }
  ));
  const mainGearMesh = markNamedPart(makeMesh('gear_main_wheel', mainGearGeo, matBrass));
  gearPivot.add(mainGearMesh);
  mainGearGeo.dispose();

  const arborGeo = makeLatheProfile([
    [0, -0.026 * S],
    [0.016 * S, -0.026 * S],
    [0.016 * S, 0.014 * S],
    [0.011 * S, 0.018 * S],
    [0, 0.018 * S]
  ], 14, null, 35);
  const mainArbor = makeMesh('gear_main_arbor', arborGeo, matSteel);
  mainArbor.rotation.x = Math.PI * 0.5;
  gearPivot.add(mainArbor);

  const idlerPitchDist = (L.rGearMainOuter + L.rGearMainInner) * 0.5 + (L.rGearIdlerOuter + L.rGearIdlerInner) * 0.5;
  const idlerAng = 0.66;
  const idlerX = Math.cos(idlerAng) * idlerPitchDist;
  const idlerY = Math.sin(idlerAng) * idlerPitchDist;
  const gearIdlerPivot = markNamedPart(mountPivotAtLocal('gear_idler_pivot', animGroup, [idlerX, idlerY, L.zGearMain], {
    role: 'gear_spin',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['z'],
    limitsDeg: { z: [-360, 360] },
    idleMotion: { spinRpm: -9.6, spinAxis: 'z' }
  }));

  const idlerGearGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    makeCogPoints(10, L.rGearIdlerOuter, L.rGearIdlerInner, 0.45),
    0.013 * S, 0.0025 * S, { axis: 'z', bevelSegments: 1, holes: [makeCircleHole(0, 0, L.rGearIdlerInner * 0.30, 10)] }
  ));
  const idlerGearMesh = makeMesh('gear_idler_wheel', idlerGearGeo, matSteel);
  gearIdlerPivot.add(idlerGearMesh);
  idlerGearGeo.dispose();

  const idlerArbor = makeMesh('gear_idler_arbor', arborGeo, matBrass);
  idlerArbor.rotation.x = Math.PI * 0.5;
  gearIdlerPivot.add(idlerArbor);

  const escDist = L.rBay * 0.40;
  const escAng = -2.42;
  const escX = Math.cos(escAng) * escDist;
  const escY = Math.sin(escAng) * escDist;
  const gearEscapePivot = markNamedPart(mountPivotAtLocal('gear_escape_pivot', animGroup, [escX, escY, L.zGearFront], {
    role: 'gear_spin',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['z'],
    limitsDeg: { z: [-360, 360] },
    idleMotion: { spinRpm: 12, spinAxis: 'z' }
  }));

  const escHoles = [];
  for (let i = 0; i < 3; i++) {
    const a = (i / 3) * Math.PI * 2;
    escHoles.push(makeCircleHole(Math.cos(a) * L.rGearEscapeInner * 0.54, Math.sin(a) * L.rGearEscapeInner * 0.54, L.rGearEscapeInner * 0.22, 8));
  }
  const escGearGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    makeCogPoints(12, L.rGearEscapeOuter, L.rGearEscapeInner, 0.44),
    0.012 * S, 0.0025 * S, { axis: 'z', bevelSegments: 1, holes: escHoles }
  ));
  const escGearMesh = makeMesh('gear_escape_wheel', escGearGeo, matCopper);
  gearEscapePivot.add(escGearMesh);
  escGearGeo.dispose();

  const escPost = makeStrutBetween('gear_escape_post', [escX, escY, L.zBayBack], [escX, escY, L.zGearFront + 0.006 * S], 0.011 * S, matIron, { embed: 0.006 * S, parent: animGroup });
  const escJewel = makeMesh('gear_escape_jewel', new THREE.SphereGeometry(0.013 * S, 10, 8), matGlow, false);
  escJewel.position.set(0, 0, 0.009 * S);
  gearEscapePivot.add(escJewel);

  if (gearDetail === 'skeleton' || gearDetail === 'tourbillon') {
    const crownDist = L.rBay * 0.44;
    const crownAng = 2.48;
    const crownX = Math.cos(crownAng) * crownDist;
    const crownY = Math.sin(crownAng) * crownDist;
    const gearCrownPivot = markNamedPart(mountPivotAtLocal('gear_crown_pivot', animGroup, [crownX, crownY, L.zGearFront], {
      role: 'gear_spin',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['z'],
      limitsDeg: { z: [-360, 360] },
      idleMotion: { spinRpm: -14, spinAxis: 'z' }
    }));

    const crownGearGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
      makeCogPoints(9, L.rGearCrownOuter, L.rGearCrownInner, 0.45),
      0.011 * S, 0.002 * S, { axis: 'z', bevelSegments: 1 }
    ));
    const crownGearMesh = makeMesh('gear_crown_wheel', crownGearGeo, matBrass);
    gearCrownPivot.add(crownGearMesh);
    crownGearGeo.dispose();

    makeStrutBetween('gear_crown_post', [crownX, crownY, L.zBayBack], [crownX, crownY, L.zGearFront + 0.006 * S], 0.010 * S, matSteel, { embed: 0.006 * S, parent: animGroup });

    const bridgeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
      [
        [-L.rBay * 0.66, 0.016 * S],
        [-L.rBay * 0.16, 0.024 * S],
        [L.rBay * 0.16, 0.024 * S],
        [L.rBay * 0.66, 0.016 * S],
        [L.rBay * 0.66, -0.016 * S],
        [L.rBay * 0.16, -0.024 * S],
        [-L.rBay * 0.16, -0.024 * S],
        [-L.rBay * 0.66, -0.016 * S]
      ],
      0.009 * S, 0.0025 * S, { axis: 'z', cornerRadius: 0.008 * S, bevelSegments: 1 }
    ));
    const bridgeMesh = markNamedPart(makeMesh('clock_movement_bridge', bridgeGeo, matIron));
    bridgeMesh.position.set(0, -L.rBay * 0.24, L.zGearFront - 0.008 * S);
    bridgeMesh.rotation.z = -0.32;
    animGroup.add(bridgeMesh);
    bridgeGeo.dispose();
  }

  if (gearDetail === 'tourbillon') {
    const subX = L.rBay * 0.34;
    const subY = -L.rBay * 0.36;
    const subGearGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
      makeCogPoints(8, L.rGearCrownOuter * 0.85, L.rGearCrownInner * 0.82, 0.45),
      0.011 * S, 0.002 * S, { axis: 'z', bevelSegments: 1 }
    ));
    const subGear = makeMesh('gear_tourbillon_cage', subGearGeo, matSteel);
    subGear.position.set(subX, subY, L.zGearMain);
    animGroup.add(subGear);
    subGearGeo.dispose();

    makeStrutBetween('gear_tourbillon_post', [subX, subY, L.zBayBack], [subX, subY, L.zGearMain + 0.010 * S], 0.009 * S, matBrass, { embed: 0.006 * S, parent: animGroup });

    const bellGeo = makeLatheProfile([
      [0, 0],
      [0.044 * S, 0],
      [0.042 * S, 0.016 * S],
      [0.032 * S, 0.032 * S],
      [0.014 * S, 0.042 * S],
      [0, 0.044 * S]
    ], 18, null, 35);
    for (const [bIdx, sx] of [[1, -1], [2, 1]]) {
      const ang = sx * 0.56;
      const bx = Math.sin(ang) * (L.rClock + 0.016 * S);
      const by = Math.cos(ang) * (L.rClock + 0.016 * S);
      makeStrutBetween(`clock_bell_stem_${bIdx}`, [Math.sin(ang) * (L.rClock - 0.02 * S), Math.cos(ang) * (L.rClock - 0.02 * S), L.zCaseBack + L.caseDepth * 0.52], [bx, by, L.zCaseBack + L.caseDepth * 0.52], 0.009 * S, matBrass, { embed: 0.008 * S, parent: animGroup });
      const bell = makeMesh(`clock_twin_bell_${bIdx}`, bellGeo, matBrass);
      bell.position.set(bx, by, L.zCaseBack + L.caseDepth * 0.52);
      bell.rotation.z = -ang;
      animGroup.add(bell);
    }
    bellGeo.dispose();
  }
  arborGeo.dispose();

  const hourPivot = markNamedPart(mountPivotAtLocal('hour_hand_pivot', animGroup, [0, 0, L.zHourHand], {
    role: 'clock_hour_hand',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['z'],
    limitsDeg: { z: [-360, 360] },
    idleMotion: { spinRpm: 0.05, spinAxis: 'z' }
  }));
  const hourOffset = makeOffsetGroup(hourPivot, 'hour_hand_offset', { rot: [0, 0, 0.98] });

  const hourLen = L.rChapterInner * 0.68;
  const hourHandGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [
      [-0.014 * S, -0.045 * S],
      [0.014 * S, -0.045 * S],
      [0.011 * S, hourLen * 0.72],
      [0.020 * S, hourLen * 0.80],
      [0, hourLen],
      [-0.020 * S, hourLen * 0.80],
      [-0.011 * S, hourLen * 0.72]
    ],
    0.006 * S, 0.0018 * S, { axis: 'z', bevelSegments: 1 }
  ));
  const hourHandMesh = markNamedPart(makeMesh('clock_hour_hand', hourHandGeo, matIron));
  hourOffset.add(hourHandMesh);
  hourHandGeo.dispose();

  const hourLumeGeo = makeRoundedBox(0.007 * S, hourLen * 0.36, 0.004 * S, 0.0015 * S, 1, 2.2);
  const hourLume = makeMesh('clock_hour_hand_lume', hourLumeGeo, matGlow, false);
  hourLume.position.set(0, hourLen * 0.52, 0.004 * S);
  hourOffset.add(hourLume);
  hourLumeGeo.dispose();

  const rotorPivot = markNamedPart(mountPivotAtLocal('rotor_pivot', animGroup, [0, 0, L.zMinuteHand], {
    role: 'clock_minute_hand',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['z'],
    limitsDeg: { z: [-360, 360] },
    idleMotion: { spinRpm: 0.6, spinAxis: 'z' }
  }));
  const minuteOffset = makeOffsetGroup(rotorPivot, 'minute_hand_offset', { rot: [0, 0, -0.96] });

  const minLen = L.rChapterInner * 0.94;
  const minHandGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [
      [-0.011 * S, -0.062 * S],
      [0.011 * S, -0.062 * S],
      [0.008 * S, minLen * 0.82],
      [0, minLen],
      [-0.008 * S, minLen * 0.82]
    ],
    0.006 * S, 0.0016 * S, { axis: 'z', bevelSegments: 1 }
  ));
  const minHandMesh = markNamedPart(makeMesh('clock_minute_hand', minHandGeo, matBrass));
  minuteOffset.add(minHandMesh);
  minHandGeo.dispose();

  const minLumeGeo = makeRoundedBox(0.006 * S, minLen * 0.34, 0.004 * S, 0.0015 * S, 1, 2.2);
  const minLume = makeMesh('clock_minute_hand_lume', minLumeGeo, matGlow, false);
  minLume.position.set(0, minLen * 0.64, 0.004 * S);
  minuteOffset.add(minLume);
  minLumeGeo.dispose();

  const centerCapGeo = makeLatheProfile([
    [0, -0.012 * S],
    [0.020 * S, -0.012 * S],
    [0.022 * S, 0.006 * S],
    [0.014 * S, 0.015 * S],
    [0, 0.017 * S]
  ], 16, null, 35);
  const centerCap = markNamedPart(makeMesh('clock_center_cap', centerCapGeo, matBrass));
  centerCap.rotation.x = Math.PI * 0.5;
  rotorPivot.add(centerCap);
  centerCapGeo.dispose();

  const glassProfile = [
    [L.rBay + 0.006 * S, 0],
    [L.rBay * 0.72, 0.012 * S],
    [L.rBay * 0.38, 0.019 * S],
    [0, 0.021 * S]
  ];
  const glassGeo = makeLatheProfile(glassProfile, 32, null, 45);
  const glassMesh = markNamedPart(makeMesh('clock_crystal_lens', glassGeo, matGlass, false));
  glassMesh.rotation.x = Math.PI * 0.5;
  glassMesh.position.set(0, 0, L.zGlassRim);
  animGroup.add(glassMesh);
  glassGeo.dispose();

  let pendulumPivot = null;
  if (hasPendulum) {
    const pendAnchorY = -L.rClock + 0.026 * S;
    const pendZ = L.zCaseBack + L.caseDepth * 0.40;
    const bracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.088 * S, 0.036 * S, 0.038 * S, 0.007 * S, 1, 2.5));
    const bracket = makeMesh('clock_pendulum_bracket', bracketGeo, matIron);
    bracket.position.set(0, pendAnchorY, pendZ);
    animGroup.add(bracket);
    bracketGeo.dispose();

    pendulumPivot = markNamedPart(mountPivotAtLocal('pendulum_pivot', animGroup, [0, pendAnchorY, pendZ], {
      role: 'pendulum_swing',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['z'],
      limitsDeg: { z: [-18, 18] },
      idleMotion: { swayAmpDeg: 10, swayHz: 0.5 }
    }));

    const rodOffset = 0.014 * S;
    for (const [rIdx, sx] of [[1, -1], [2, 1]]) {
      makeStrutBetween(
        `pendulum_lyre_rod_${rIdx}`,
        [sx * rodOffset, 0, 0],
        [sx * rodOffset, -L.pendulumLen, 0],
        0.0055 * S,
        matBrass,
        { embed: 0.012 * S, parent: pendulumPivot }
      );
    }

    const crossBarGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.052 * S, 0.014 * S, 0.014 * S, 0.004 * S, 1, 2.5));
    const crossBar = makeMesh('pendulum_lyre_bar', crossBarGeo, matIron);
    crossBar.position.set(0, -L.pendulumLen * 0.52, 0);
    pendulumPivot.add(crossBar);
    crossBarGeo.dispose();

    const bobGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, -0.022 * S],
      [L.rBob * 0.55, -0.018 * S],
      [L.rBob * 0.94, -0.008 * S],
      [L.rBob, 0],
      [L.rBob * 0.94, 0.008 * S],
      [L.rBob * 0.55, 0.018 * S],
      [0, 0.022 * S]
    ], 24, null, 40));
    const bobMesh = markNamedPart(makeMesh('pendulum_brass_bob', bobGeo, matBrass));
    bobMesh.rotation.x = Math.PI * 0.5;
    bobMesh.position.set(0, -L.pendulumLen, 0);
    pendulumPivot.add(bobMesh);
    bobGeo.dispose();

    const bobFinialGeo = makeLatheProfile([
      [0, 0],
      [0.012 * S, 0],
      [0.009 * S, -0.022 * S],
      [0.013 * S, -0.032 * S],
      [0, -0.044 * S]
    ], 12, null, 35);
    const bobFinial = makeMesh('pendulum_bob_finial', bobFinialGeo, matCopper);
    bobFinial.position.set(0, -L.pendulumLen - L.rBob + 0.006 * S, 0);
    pendulumPivot.add(bobFinial);
    bobFinialGeo.dispose();
  }

  addSocket('wall_mount', animGroup, [0, 0, 0], [0, 0, 0], {
    provides: 'prop_small',
    accepts: ['vfx_status']
  });
  addSocket('top_stack', animGroup, [0, L.rClock + L.crownH, L.zCaseBack + L.caseDepth * 0.52], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });
  addSocket('vfx_origin', animGroup, [0, 0, L.zGearFront + 0.012 * S], [0, 0, 0], {
    accepts: ['vfx_status']
  });

  addAutoCollider([casingMesh, bezelMesh, crownStem, sideKnob], {
    name: 'col_clock_body',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  if (pendulumPivot) {
    addAutoCollider(pendulumPivot, {
      name: 'col_clock_pendulum',
      type: 'box',
      parentNode: pendulumPivot,
      layer: 'mechanism'
    });
  }

  return finalizeAsset({
    id: meta.id,
    pack: meta.pack,
    archetype: meta.archetype,
    rigClass: meta.rigClass,
    pivot: meta.pivot,
    shading: meta.shading,
    alignMode: 'wall-back',
    rigMetrics: {}
  });
}