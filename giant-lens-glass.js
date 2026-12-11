// Asset: giant_lens_glass | Pack: retro_tech | OpenPoly3D V1.0 Recipe
// Articulated giant optical magnifying lens on a turned brass-and-hardwood gimbal pedestal.
// Features zeroed hinge_mechanism pivots (lens_pivot, lever_pivot), optional side inspection lamp, and night glow.

export const meta = {
  id: 'giant_lens_glass',
  name: 'Giant Lens Glass',
  pack: 'retro_tech',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.58,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'optical_instrument', 'tilting_gimbal', 'customizable_colorway'],
  sceneTags: ['lens', 'glass', 'magnifying', 'optics', 'brass', 'vintage', 'lab', 'retro_tech'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    slot_1: 'Calibrated brass specimen stage deck directly beneath the giant lens',
    interior_socket: 'Primary optical focal axis in front of the glass lens for inspection VFX',
    top_stack: 'Top crown of the tilting brass lens bezel for small ornaments or markers'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'brass_mahogany',
      options: ['brass_mahogany', 'obsidian_chrome', 'copper_alchemist']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    lensDiameter: {
      type: 'number',
      group: 'proportion',
      default: 0.76,
      min: 0.56,
      max: 0.96,
      step: 0.05
    },
    standHeight: {
      type: 'number',
      group: 'proportion',
      default: 0.96,
      min: 0.72,
      max: 1.25,
      step: 0.05
    },
    hasSideLamp: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    lensTilt: {
      type: 'number',
      group: 'state',
      default: 0.15,
      min: -0.6,
      max: 0.6,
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
      label: 'Brass & Mahogany Observatory Lens',
      values: { colorway: 'brass_mahogany', accentColor: '', lensDiameter: 0.76, standHeight: 0.96, hasSideLamp: true, lensTilt: 0.15, nightMode: false }
    },
    compact_min: {
      label: 'Compact Desk Magnifier',
      values: { colorway: 'obsidian_chrome', accentColor: '', lensDiameter: 0.56, standHeight: 0.74, hasSideLamp: false, lensTilt: 0.0, nightMode: false }
    },
    grand_max: {
      label: 'Grand Alchemist Fresnel Stand',
      values: { colorway: 'copper_alchemist', accentColor: '', lensDiameter: 0.96, standHeight: 1.22, hasSideLamp: true, lensTilt: 0.3, nightMode: false }
    },
    night_or_state: {
      label: 'Illuminated Lab Optical Rig',
      values: { colorway: 'obsidian_chrome', accentColor: '#00E5FF', lensDiameter: 0.80, standHeight: 1.00, hasSideLamp: true, lensTilt: -0.25, nightMode: true }
    },
    alt_silhouette: {
      label: 'Low-Slung Tilted Field Lens',
      values: { colorway: 'copper_alchemist', accentColor: '#FF9E2C', lensDiameter: 0.88, standHeight: 0.82, hasSideLamp: false, lensTilt: 0.45, nightMode: false }
    }
  },
  relatedAssets: [
    'brass_table_microscope',
    'vintage_orrery_globe',
    'alchemist_specimen_jar',
    'antique_compass_box'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, lodSeg,
    inferSpatialPropRoleProfile,
    makeGroup, makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeLatheProfile, makeTaperedTube, makeBeveledExtrude,
    makeCogPoints, makeSmoothBlob, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['brass_mahogany', 'obsidian_chrome', 'copper_alchemist'], 'brass_mahogany');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const lensDiameter = clamp(options.lensDiameter, 0.56, 0.96, 0.76);
  const standHeight = clamp(options.standHeight, 0.72, 1.25, 0.96);
  const hasSideLamp = options.hasSideLamp !== undefined ? Boolean(options.hasSideLamp) : true;
  const lensTilt = clamp(options.lensTilt, -0.6, 0.6, 0.15);
  const nightMode = Boolean(options.nightMode);

  setAppliedOptions({
    colorway, accentColor, lensDiameter, standHeight, hasSideLamp, lensTilt, nightMode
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
    brass_mahogany:   { wood: '#7A4628', brass: '#D4A24C', iron: '#3A414A', grip: '#B83A4B', glass: '#9CE0FF', glow: '#FF9E2C' },
    obsidian_chrome:  { wood: '#353B46', brass: '#B8C4D0', iron: '#262B33', grip: '#2F6FD6', glass: '#AEEBFF', glow: '#00E5FF' },
    copper_alchemist: { wood: '#66402B', brass: '#CF7E4A', iron: '#3E3634', grip: '#3B8C5A', glass: '#9BF0D6', glow: '#FFAE42' }
  };
  const pal = PALETTES[colorway] || PALETTES.brass_mahogany;
  const glowHex = resolveHex(accentColor, pal.glow);

  const rLens = lensDiameter * 0.5;
  const bezelThick = 0.052;
  const bezelDepth = 0.088;
  const lensBulge = Math.min(0.095, rLens * 0.24);
  const lensEdgeHalf = 0.014;
  const footH = 0.036;
  const plinthH = 0.115;
  const deckH = 0.032;
  const deckY = footH + plinthH + deckH;
  const rBase = Math.max(0.28, rLens * 0.76);
  const rDeck = rBase * 0.80;
  const rCol = 0.056;
  const yokeBaseY = Math.max(deckY + 0.16, standHeight - rLens - 0.16);
  const lensCenterY = yokeBaseY + rLens + 0.14;
  const yokeHalfW = rLens + bezelThick + 0.048;
  const leverY = deckY + (yokeBaseY - deckY) * 0.54;
  const rTrunnion = 0.042;
  const rWheel = 0.068;
  const rLoupe = 0.085;

  const L = strictLayout({
    rLens, bezelThick, bezelDepth, lensBulge, lensEdgeHalf,
    footH, plinthH, deckH, deckY, rBase, rDeck, rCol,
    yokeBaseY, lensCenterY, yokeHalfW, leverY, rTrunnion, rWheel, rLoupe,
    hasSideLamp: hasSideLamp ? 1 : 0
  });

  const matWood = makeMat('mat_lens_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.74, metalness: 0.02,
    microTexture: true, microKind: 'wood', weathering: roleProfile.weatheringPreset
  });
  const matBrass = makeMat('mat_lens_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92,
    weathering: roleProfile.weatheringPreset
  });
  const matIron = makeMat('mat_lens_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.44, metalness: 0.52, hdrMetalness: 0.82,
    weathering: roleProfile.weatheringPreset
  });
  const matGrip = makeMat('mat_lens_grip', 'cloth_accent', {
    color: pal.grip, roughness: 0.52, metalness: 0.04,
    microTexture: true, microKind: 'leather'
  });
  const matGlass = makeMat('mat_lens_glass', 'glass_clear', {
    color: pal.glass, roughness: 0.08, metalness: 0.12,
    transparent: true, opacity: 0.40, depthWrite: false,
    side: THREE.FrontSide, clearcoat: 1.0, clearcoatRoughness: 0.05,
    hdrClearcoat: 1.0, hdrClearcoatRoughness: 0.04, renderOrder: 6
  });
  const matGlow = makeMat('mat_lens_glow', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.14,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.22,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.brass_mahogany;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_lens_wood) matByName.mat_lens_wood.color.set(p.wood);
    if (matByName.mat_lens_brass) matByName.mat_lens_brass.color.set(p.brass);
    if (matByName.mat_lens_iron) matByName.mat_lens_iron.color.set(p.iron);
    if (matByName.mat_lens_grip) matByName.mat_lens_grip.color.set(p.grip);
    if (matByName.mat_lens_glass) matByName.mat_lens_glass.color.set(p.glass);
    if (matByName.mat_lens_glow) {
      matByName.mat_lens_glow.color.set(gHex);
      setDayEmissive(matByName.mat_lens_glow, gHex, 0.22);
      setNightEmissive(matByName.mat_lens_glow, gHex, 1.55);
    }
  });

  const pedGroup = makeGroup('lens_pedestal_group');
  animGroup.add(pedGroup);

  const footGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.095, L.footH + 0.012, 0.115, 0.014, 2, 2.4));
  for (let i = 0; i < 4; i++) {
    const ang = (i * Math.PI) / 2 + Math.PI / 4;
    const foot = makeMesh(`pedestal_foot_${i + 1}`, footGeo, matIron);
    foot.position.set(Math.cos(ang) * (L.rBase - 0.042), (L.footH + 0.012) * 0.5, Math.sin(ang) * (L.rBase - 0.042));
    foot.rotation.y = -ang + Math.PI / 2;
    pedGroup.add(foot);
  }
  footGeo.dispose();

  const plinthGeo = makeLatheProfile([
    [0, 0],
    [L.rBase * 0.96, 0],
    [L.rBase, 0.014],
    [L.rBase * 0.98, L.plinthH * 0.52],
    [L.rBase * 0.90, L.plinthH * 0.80],
    [L.rBase * 0.86, L.plinthH],
    [0, L.plinthH]
  ], lodSeg(24, 16), null, 34);
  const plinthMesh = markNamedPart(makeMesh('pedestal_plinth', plinthGeo, matWood));
  plinthMesh.position.set(0, L.footH - 0.008, 0);
  pedGroup.add(plinthMesh);
  plinthGeo.dispose();

  const rimCollarGeo = makeLatheProfile([
    [L.rBase * 0.84, 0],
    [L.rBase * 1.022, 0],
    [L.rBase * 1.032, 0.014],
    [L.rBase * 1.022, 0.032],
    [L.rBase * 0.84, 0.032],
    [L.rBase * 0.84, 0]
  ], lodSeg(24, 16), null, 30);
  const rimCollar = markNamedPart(makeMesh('pedestal_brass_rim', rimCollarGeo, matBrass));
  rimCollar.position.set(0, L.footH + L.plinthH * 0.22, 0);
  pedGroup.add(rimCollar);
  rimCollarGeo.dispose();

  const deckGeo = makeLatheProfile([
    [0, 0],
    [L.rDeck, 0],
    [L.rDeck, L.deckH * 0.72],
    [L.rDeck - 0.012, L.deckH],
    [0, L.deckH]
  ], lodSeg(24, 16), null, 32);
  const deckMesh = markNamedPart(makeMesh('specimen_stage_deck', deckGeo, matIron));
  deckMesh.position.set(0, L.footH + L.plinthH - 0.010, 0);
  pedGroup.add(deckMesh);
  deckGeo.dispose();

  const matDialDecal = makeCanvasDecal('mat_stage_scale_decal', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    const r = w * 0.46;
    ctx2d.fillStyle = '#2A3038';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, r, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 6;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, r - 6, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.lineWidth = 3;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, r * 0.68, 0, Math.PI * 2);
    ctx2d.stroke();
    for (let i = 0; i < 36; i++) {
      const a = (i / 36) * Math.PI * 2;
      const r0 = i % 3 === 0 ? r * 0.76 : r * 0.84;
      ctx2d.beginPath();
      ctx2d.moveTo(cx + Math.cos(a) * r0, cy + Math.sin(a) * r0);
      ctx2d.lineTo(cx + Math.cos(a) * (r - 12), cy + Math.sin(a) * (r - 12));
      ctx2d.stroke();
    }
    ctx2d.strokeStyle = 'rgba(212, 162, 76, 0.55)';
    ctx2d.lineWidth = 2;
    ctx2d.beginPath();
    ctx2d.moveTo(cx - r * 0.55, cy);
    ctx2d.lineTo(cx + r * 0.55, cy);
    ctx2d.moveTo(cx, cy - r * 0.55);
    ctx2d.lineTo(cx, cy + r * 0.55);
    ctx2d.stroke();
  }, { width: 256, height: 256, clipCircle: true, roughness: 0.36, metalness: 0.35 });
  const dialDiam = (L.rDeck - 0.016) * 2 * 0.90;
  mountSurfaceDecal('specimen_stage_compass', deckMesh, matDialDecal, [dialDiam, dialDiam], {
    face: '+y',
    shape: 'circle',
    surfaceOffset: 0.0045,
    parent: pedGroup
  });

  const plaqueGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.16, 0.056, 0.024, 0.006, 2, 2.4));
  const plaqueMesh = markNamedPart(makeMesh('pedestal_front_plaque', plaqueGeo, matBrass));
  plaqueMesh.position.set(0, L.footH + L.plinthH * 0.56, L.rBase * 0.94);
  pedGroup.add(plaqueMesh);
  plaqueGeo.dispose();

  const matPlaqueDecal = makeCanvasDecal('mat_lens_plaque_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#3B2B18';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#E6B84C';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 28px serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('OPTIC IV · 12X', w * 0.5, h * 0.52, w - 34);
  }, { width: 256, height: 96, roughness: 0.34, metalness: 0.30 });
  mountSurfaceDecal('pedestal_plaque_label', plaqueMesh, matPlaqueDecal, [0.135, 0.042], {
    face: '+z',
    surfaceOffset: 0.0045,
    parent: pedGroup
  });

  const rearBoxGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.15, 0.095, 0.095, 0.014, 2, 2.4));
  const rearBox = markNamedPart(makeMesh('pedestal_counterweight_box', rearBoxGeo, matIron));
  rearBox.position.set(0, L.footH + L.plinthH * 0.54, -(L.rBase * 0.88));
  pedGroup.add(rearBox);
  rearBoxGeo.dispose();

  const rivetGeo = new THREE.SphereGeometry(0.009, 8, 6);
  for (const sx of [-1, 1]) {
    const rRear = makeMesh(`rear_box_rivet_${sx > 0 ? 'l' : 'r'}`, rivetGeo, matBrass);
    rRear.position.set(sx * 0.052, L.footH + L.plinthH * 0.72, -(L.rBase * 0.88 + 0.048));
    pedGroup.add(rRear);
  }

  const colH = L.yokeBaseY - L.deckY + 0.03;
  const colGeo = makeLatheProfile([
    [0, 0],
    [L.rCol * 1.65, 0],
    [L.rCol * 1.55, 0.032],
    [L.rCol * 1.08, 0.068],
    [L.rCol * 0.86, colH * 0.35],
    [L.rCol * 1.12, colH * 0.54],
    [L.rCol * 0.82, colH * 0.72],
    [L.rCol * 1.24, colH * 0.90],
    [L.rCol * 1.32, colH],
    [0, colH]
  ], lodSeg(20, 14), null, 34);
  const colMesh = markNamedPart(makeMesh('stand_main_column', colGeo, matBrass));
  colMesh.position.set(0, L.deckY - 0.015, 0);
  pedGroup.add(colMesh);
  colGeo.dispose();

  const rackGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.032, colH * 0.74, 0.032, 0.006, 1, 2.6));
  const rackMesh = markNamedPart(makeMesh('column_focus_rack', rackGeo, matIron));
  rackMesh.position.set(0, L.deckY + colH * 0.48, -(L.rCol + 0.010));
  pedGroup.add(rackMesh);
  rackGeo.dispose();

  const toothGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.038, 0.012, 0.018, 0.003, 1, 2.6));
  for (let ti = 0; ti < 5; ti++) {
    const tooth = makeMesh(`focus_rack_tooth_${ti + 1}`, toothGeo, matBrass);
    tooth.position.set(0, L.deckY + colH * (0.24 + ti * 0.12), -(L.rCol + 0.028));
    pedGroup.add(tooth);
  }
  toothGeo.dispose();

  const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [L.rCol + 0.016, L.leverY, 0], {
    role: 'focus_lever',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-45, 45] },
    defaultOpenRatio: (lensTilt + 0.6) / 1.2
  }));
  const leverOffset = makeOffsetGroup(leverPivot, 'lever_tilt_offset', { rot: [lensTilt * 0.75, 0, 0] });

  const leverHubGeo = makeLatheProfile([
    [0, 0],
    [0.026, 0],
    [0.028, 0.022],
    [0.020, 0.034],
    [0, 0.034]
  ], 12, null, 30);
  const leverHub = makeMesh('focus_lever_hub', leverHubGeo, matIron);
  leverHub.rotation.z = -Math.PI / 2;
  leverHub.position.set(-0.010, 0, 0);
  leverOffset.add(leverHub);
  leverHubGeo.dispose();

  const leverArmGeo = makeTaperedTube(
    [[0.016, 0, 0], [0.056, 0.042, 0.032], [0.072, 0.115, 0.055]],
    [0.012, 0.010, 0.009],
    { tubularSeg: 10, radialSeg: 8, capEnds: true }
  );
  const leverArm = markNamedPart(makeMesh('focus_lever_arm', leverArmGeo, matBrass));
  leverOffset.add(leverArm);
  leverArmGeo.dispose();

  const leverKnobGeo = makeSmoothBlob(0.026, { wSeg: 12, hSeg: 10, amp: 0.03, freq: 2.0, scaleX: 1.0, scaleY: 1.15, scaleZ: 1.0, seed: 3 });
  const leverKnob = markNamedPart(makeMesh('focus_lever_knob', leverKnobGeo, matGrip));
  leverKnob.position.set(0.072, 0.124, 0.058);
  leverOffset.add(leverKnob);
  leverKnobGeo.dispose();

  const yokeSaddleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.16, 0.056, 0.095, 0.016, 2, 2.3));
  const yokeSaddle = markNamedPart(makeMesh('gimbal_yoke_saddle', yokeSaddleGeo, matIron));
  yokeSaddle.position.set(0, L.yokeBaseY, 0);
  animGroup.add(yokeSaddle);
  yokeSaddleGeo.dispose();

  const trunnionGeo = makeLatheProfile([
    [0, -0.024],
    [L.rTrunnion * 0.92, -0.024],
    [L.rTrunnion, -0.010],
    [L.rTrunnion, 0.014],
    [L.rTrunnion * 0.78, 0.028],
    [0, 0.028]
  ], 16, null, 32);
  const wheelGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    makeCogPoints(12, L.rWheel, L.rWheel * 0.80, 0.46),
    0.024, 0.005, { axis: 'z', cornerRadius: 0.004, bevelSegments: 1 }
  ));

  for (const [sideIdx, sx] of [[0, 1], [1, -1]]) {
    const tag = sx > 0 ? 'l' : 'r';
    const armPts = [
      [sx * 0.045, L.yokeBaseY, 0],
      [sx * (L.yokeHalfW * 0.62), L.yokeBaseY + 0.032, 0],
      [sx * (L.yokeHalfW * 0.96), L.yokeBaseY + (L.lensCenterY - L.yokeBaseY) * 0.44, 0],
      [sx * L.yokeHalfW, L.lensCenterY - 0.018, 0]
    ];
    const yokeArmGeo = makeTaperedTube(armPts, [0.026, 0.024, 0.022, 0.022], {
      tubularSeg: lodSeg(16, 10), radialSeg: 10, profile: 'rect', squareness: 0.68, capEnds: true
    });
    const yokeArm = markNamedPart(makeMesh(`gimbal_yoke_arm_${tag}`, yokeArmGeo, matBrass));
    animGroup.add(yokeArm);
    yokeArmGeo.dispose();

    const trunnion = markNamedPart(makeMesh(`gimbal_trunnion_${tag}`, trunnionGeo, matIron));
    trunnion.rotation.z = sx > 0 ? -Math.PI / 2 : Math.PI / 2;
    trunnion.position.set(sx * L.yokeHalfW, L.lensCenterY, 0);
    animGroup.add(trunnion);

    const wheel = markNamedPart(makeMesh(`tension_handwheel_${tag}`, wheelGeo, matBrass));
    wheel.rotation.y = Math.PI / 2;
    wheel.position.set(sx * (L.yokeHalfW + 0.032), L.lensCenterY, 0);
    animGroup.add(wheel);

    if (sideIdx === 0) {
      const capRivet = makeMesh('handwheel_cap_l', rivetGeo, matIron);
      capRivet.position.set(L.yokeHalfW + 0.046, L.lensCenterY, 0);
      animGroup.add(capRivet);
    } else {
      const capRivet = makeMesh('handwheel_cap_r', rivetGeo, matIron);
      capRivet.position.set(-(L.yokeHalfW + 0.046), L.lensCenterY, 0);
      animGroup.add(capRivet);
    }
  }
  trunnionGeo.dispose();
  wheelGeo.dispose();

  makeStrutBetween(
    'yoke_lower_brace',
    [-L.yokeHalfW * 0.56, L.yokeBaseY + 0.036, 0],
    [L.yokeHalfW * 0.56, L.yokeBaseY + 0.036, 0],
    0.014,
    matIron,
    { embed: 0.018, radialSeg: 10, parent: animGroup }
  );

  const lensPivot = markNamedPart(mountPivotAtLocal('lens_pivot', animGroup, [0, L.lensCenterY, 0], {
    role: 'lens_gimbal',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-55, 55] },
    defaultOpenRatio: (lensTilt + 0.6) / 1.2
  }));
  const lensOffset = makeOffsetGroup(lensPivot, 'lens_tilt_offset', { rot: [lensTilt * 0.95, 0, 0] });

  for (const sx of [-1, 1]) {
    makeStrutBetween(
      `lens_trunnion_pin_${sx > 0 ? 'l' : 'r'}`,
      [sx * (L.rLens + L.bezelThick * 0.65), 0, 0],
      [sx * L.yokeHalfW, 0, 0],
      0.016,
      matBrass,
      { embed: 0.022, radialSeg: 10, parent: lensOffset }
    );
  }

  const rBezelIn = L.rLens;
  const rBezelOut = L.rLens + L.bezelThick;
  const hBez = L.bezelDepth * 0.5;
  const ch = 0.011;
  const bezelGeo = makeLatheProfile([
    [rBezelIn, -hBez + ch],
    [rBezelIn + ch, -hBez],
    [rBezelOut - ch, -hBez],
    [rBezelOut, -hBez + ch],
    [rBezelOut, hBez - ch],
    [rBezelOut - ch, hBez],
    [rBezelIn + ch, hBez],
    [rBezelIn, hBez - ch],
    [rBezelIn, -hBez + ch]
  ], lodSeg(36, 24), null, 34);
  const bezelMesh = markNamedPart(makeMesh('giant_lens_bezel', bezelGeo, matBrass));
  bezelMesh.rotation.x = Math.PI / 2;
  lensOffset.add(bezelMesh);
  bezelGeo.dispose();

  const innerRingGeo = makeLatheProfile([
    [rBezelIn - 0.012, -hBez * 0.72],
    [rBezelIn + 0.008, -hBez * 0.72],
    [rBezelIn + 0.008, hBez * 0.72],
    [rBezelIn - 0.012, hBez * 0.72],
    [rBezelIn - 0.012, -hBez * 0.72]
  ], lodSeg(32, 20), null, 30);
  const innerRingMesh = markNamedPart(makeMesh('lens_retention_ring', innerRingGeo, matIron));
  innerRingMesh.rotation.x = Math.PI / 2;
  lensOffset.add(innerRingMesh);
  innerRingGeo.dispose();

  const rGlassEdge = L.rLens + 0.008;
  const lensPts = [[0, -L.lensBulge]];
  const curveSteps = 8;
  for (let i = 1; i <= curveSteps; i++) {
    const t = i / curveSteps;
    const rad = rGlassEdge * Math.sin(t * Math.PI * 0.5);
    const zVal = -L.lensEdgeHalf - (L.lensBulge - L.lensEdgeHalf) * Math.cos(t * Math.PI * 0.5);
    lensPts.push([rad, zVal]);
  }
  for (let i = curveSteps; i >= 1; i--) {
    const t = i / curveSteps;
    const rad = rGlassEdge * Math.sin(t * Math.PI * 0.5);
    const zVal = L.lensEdgeHalf + (L.lensBulge - L.lensEdgeHalf) * Math.cos(t * Math.PI * 0.5);
    lensPts.push([rad, zVal]);
  }
  lensPts.push([0, L.lensBulge]);

  const lensGlassGeo = makeLatheProfile(lensPts, lodSeg(36, 24), null, 60);
  const lensGlassMesh = markNamedPart(makeMesh('giant_glass_lens', lensGlassGeo, matGlass, false));
  lensGlassMesh.rotation.x = Math.PI / 2;
  lensOffset.add(lensGlassMesh);
  lensGlassGeo.dispose();

  const rivetAngles = [35, 90, 145, -35, -90, -145];
  const rRivetRing = L.rLens + L.bezelThick * 0.52;
  for (let ri = 0; ri < rivetAngles.length; ri++) {
    const a = (rivetAngles[ri] * Math.PI) / 180;
    const rx = Math.cos(a) * rRivetRing;
    const ry = Math.sin(a) * rRivetRing;
    for (const sz of [-1, 1]) {
      const rv = makeMesh(`bezel_rivet_${ri + 1}_${sz > 0 ? 'f' : 'b'}`, rivetGeo, matIron);
      rv.position.set(rx, ry, sz * (hBez + 0.003));
      lensOffset.add(rv);
    }
  }
  rivetGeo.dispose();

  const crownGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.075, -0.012], [0.075, -0.012], [0.052, 0.042], [0, 0.062], [-0.052, 0.042]],
    0.046, 0.006, { axis: 'z', cornerRadius: 0.008, bevelSegments: 1 }
  ));
  const crownMesh = markNamedPart(makeMesh('lens_vernier_crown', crownGeo, matBrass));
  crownMesh.position.set(0, rBezelOut - 0.004, 0);
  lensOffset.add(crownMesh);
  crownGeo.dispose();

  const crownGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.022, 0)));
  const crownGem = markNamedPart(makeMesh('lens_alignment_crystal', crownGemGeo, matGlow, false));
  crownGem.position.set(0, rBezelOut + 0.022, 0.026);
  lensOffset.add(crownGem);
  crownGemGeo.dispose();

  const finialGeo = makeLatheProfile([
    [0, 0],
    [0.026, 0],
    [0.022, -0.018],
    [0.032, -0.042],
    [0.018, -0.064],
    [0, -0.072]
  ], 14, null, 30);
  const finialMesh = markNamedPart(makeMesh('lens_bottom_finial', finialGeo, matBrass));
  finialMesh.position.set(0, -(rBezelOut - 0.008), 0);
  lensOffset.add(finialMesh);
  finialGeo.dispose();

  if (hasSideLamp) {
    const lampBaseX = -(L.rDeck * 0.72);
    const lampBaseZ = 0.04;

    const lampCollarGeo = makeLatheProfile([
      [0, 0],
      [0.036, 0],
      [0.032, 0.028],
      [0.022, 0.042],
      [0, 0.042]
    ], 14, null, 30);
    const lampCollar = markNamedPart(makeMesh('side_lamp_collar', lampCollarGeo, matBrass));
    lampCollar.position.set(lampBaseX, L.deckY - 0.010, lampBaseZ);
    animGroup.add(lampCollar);
    lampCollarGeo.dispose();

    const gooseNeckPts = [
      [lampBaseX, L.deckY + 0.024, lampBaseZ],
      [lampBaseX - 0.085, L.deckY + 0.20, lampBaseZ + 0.04],
      [lampBaseX - 0.065, L.yokeBaseY + 0.14, lampBaseZ + 0.12],
      [lampBaseX + 0.045, L.yokeBaseY + 0.10, lampBaseZ + 0.14]
    ];
    const gooseNeckGeo = makeTaperedTube(gooseNeckPts, [0.014, 0.012, 0.011, 0.013], {
      tubularSeg: 14, radialSeg: 8, capEnds: true
    });
    const gooseNeck = markNamedPart(makeMesh('side_lamp_gooseneck', gooseNeckGeo, matBrass));
    animGroup.add(gooseNeck);
    gooseNeckGeo.dispose();

    const lampHeadGroup = makeGroup('side_lamp_head');
    lampHeadGroup.position.set(lampBaseX + 0.048, L.yokeBaseY + 0.095, lampBaseZ + 0.14);
    lampHeadGroup.rotation.set(0.32, 0.25, 0.58);
    animGroup.add(lampHeadGroup);

    const shadeGeo = makeLatheProfile([
      [0, 0.042],
      [0.024, 0.042],
      [0.034, 0.018],
      [0.068, -0.046],
      [0.062, -0.048],
      [0.028, 0.014],
      [0, 0.034]
    ], 16, null, 34);
    const shadeMesh = markNamedPart(makeMesh('side_lamp_shade', shadeGeo, matIron));
    lampHeadGroup.add(shadeMesh);
    shadeGeo.dispose();

    const bulbGeo = makeSmoothBlob(0.028, { wSeg: 12, hSeg: 10, amp: 0.02, freq: 2.0, scaleX: 1.0, scaleY: 1.25, scaleZ: 1.0, seed: 11 });
    const bulbMesh = markNamedPart(makeMesh('side_lamp_bulb', bulbGeo, matGlow, false));
    bulbMesh.position.set(0, -0.018, 0);
    lampHeadGroup.add(bulbMesh);
    bulbGeo.dispose();

    const loupeX = L.yokeHalfW + 0.008;
    const loupeY = L.yokeBaseY + (L.lensCenterY - L.yokeBaseY) * 0.58;
    makeStrutBetween(
      'aux_loupe_arm',
      [L.yokeHalfW * 0.94, loupeY - 0.02, 0],
      [loupeX + 0.075, loupeY + 0.05, 0.085],
      0.010,
      matBrass,
      { embed: 0.014, radialSeg: 8, parent: animGroup }
    );

    const loupeRingGeo = makeLatheProfile([
      [L.rLoupe, -0.014],
      [L.rLoupe + 0.018, -0.014],
      [L.rLoupe + 0.018, 0.014],
      [L.rLoupe, 0.014],
      [L.rLoupe, -0.014]
    ], 20, null, 30);
    const loupeRing = markNamedPart(makeMesh('aux_loupe_bezel', loupeRingGeo, matBrass));
    loupeRing.rotation.set(Math.PI / 2 - 0.25, 0, -0.35);
    loupeRing.position.set(loupeX + 0.085, loupeY + 0.055, 0.095);
    animGroup.add(loupeRing);
    loupeRingGeo.dispose();

    const loupeGlassGeo = makeLatheProfile([
      [0, -0.020],
      [L.rLoupe * 0.65, -0.015],
      [L.rLoupe + 0.004, -0.005],
      [L.rLoupe + 0.004, 0.005],
      [L.rLoupe * 0.65, 0.015],
      [0, 0.020]
    ], 18, null, 55);
    const loupeGlass = markNamedPart(makeMesh('aux_loupe_glass', loupeGlassGeo, matGlass, false));
    loupeGlass.rotation.set(Math.PI / 2 - 0.25, 0, -0.35);
    loupeGlass.position.set(loupeX + 0.085, loupeY + 0.055, 0.095);
    animGroup.add(loupeGlass);
    loupeGlassGeo.dispose();
  }

  addSocket('slot_1', animGroup, [0, L.deckY + 0.004, 0.09], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('interior_socket', lensOffset, [0, 0, L.lensBulge + 0.045], [0, 0, 0], {
    accepts: ['vfx_status', 'pickup']
  });
  addSocket('top_stack', lensOffset, [0, rBezelOut + 0.058, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(pedGroup, {
    name: 'col_lens_pedestal',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(lensOffset, {
    name: 'col_lens_gimbal',
    type: 'box',
    parentNode: lensOffset,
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