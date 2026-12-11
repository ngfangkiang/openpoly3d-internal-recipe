// Asset: stone_medallion_puzzle_slot | Pack: gameplay_trigger | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | RigClass: hinge_mechanism | Pivot: bottom-center

export const meta = {
  id: 'stone_medallion_puzzle_slot',
  name: 'Stone Medallion Puzzle Slot',
  pack: 'gameplay_trigger',
  archetype: 'interactive_prop',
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
  affordances: ['placeable_floor', 'puzzle_trigger', 'socket_mechanism', 'customizable_colorway'],
  sceneTags: ['dungeon', 'puzzle', 'medallion', 'slot', 'trigger', 'stone', 'ruins', 'arcane', 'pedestal'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Center of the circular recessed slot for inserting a stone or bronze puzzle medallion',
    top_stack: 'Flat stone capstone crown for placing candles, relics, or status indicators',
    slot_1: 'Left flank sconce anchor for auxiliary rune crystals or puzzle torches',
    slot_2: 'Right flank sconce anchor for auxiliary rune crystals or puzzle torches'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'mossy_granite',
      options: ['mossy_granite', 'obsidian_temple', 'desert_sandstone']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    pedestalHeight: {
      type: 'number',
      group: 'proportion',
      default: 1.18,
      min: 0.92,
      max: 1.48,
      step: 0.04
    },
    hasMedallionInserted: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasFlankPillars: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    triggerProgress: {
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
      label: 'Mossy Granite Altar (Slotted)',
      values: {
        colorway: 'mossy_granite',
        accentColor: '',
        pedestalHeight: 1.18,
        hasMedallionInserted: true,
        hasFlankPillars: true,
        triggerProgress: 0.0,
        nightMode: false
      }
    },
    compact_min: {
      label: 'Bare Empty Stele',
      values: {
        colorway: 'desert_sandstone',
        accentColor: '',
        pedestalHeight: 0.92,
        hasMedallionInserted: false,
        hasFlankPillars: false,
        triggerProgress: 0.0,
        nightMode: false
      }
    },
    grand_max: {
      label: 'Grand Activated Monolith',
      values: {
        colorway: 'obsidian_temple',
        accentColor: '',
        pedestalHeight: 1.48,
        hasMedallionInserted: true,
        hasFlankPillars: true,
        triggerProgress: 0.8,
        nightMode: false
      }
    },
    night_or_state: {
      label: 'Arcane Night Trigger',
      values: {
        colorway: 'obsidian_temple',
        accentColor: '#00E5FF',
        pedestalHeight: 1.24,
        hasMedallionInserted: true,
        hasFlankPillars: true,
        triggerProgress: 1.0,
        nightMode: true
      }
    },
    alt_silhouette: {
      label: 'Sandstone Empty Shrine',
      values: {
        colorway: 'desert_sandstone',
        accentColor: '#FF9E2C',
        pedestalHeight: 1.08,
        hasMedallionInserted: false,
        hasFlankPillars: true,
        triggerProgress: 0.4,
        nightMode: false
      }
    }
  },
  relatedAssets: [
    'ancient_sun_medallion_key',
    'dungeon_pressure_plate',
    'arcane_rune_door_seal',
    'stone_torch_brazier'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeCogPoints,
    makeLatheProfile, makeSmoothBlob, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['mossy_granite', 'obsidian_temple', 'desert_sandstone'], 'mossy_granite');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const pedestalHeight = clamp(options.pedestalHeight, 0.92, 1.48, 1.18);
  const hasMedallionInserted = options.hasMedallionInserted !== undefined ? Boolean(options.hasMedallionInserted) : true;
  const hasFlankPillars = options.hasFlankPillars !== undefined ? Boolean(options.hasFlankPillars) : true;
  const triggerProgress = clamp(options.triggerProgress, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);

  setAppliedOptions({
    colorway,
    accentColor,
    pedestalHeight,
    hasMedallionInserted,
    hasFlankPillars,
    triggerProgress,
    nightMode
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
    mossy_granite: {
      stone: '#7A828E',
      slate: '#4E5561',
      bronze: '#D4A24C',
      iron: '#3A414A',
      moss: '#4C8C4A',
      rune: '#00E5FF'
    },
    obsidian_temple: {
      stone: '#484D59',
      slate: '#2E323B',
      bronze: '#E2B44F',
      iron: '#252931',
      moss: '#5C4D7D',
      rune: '#FF3B6B'
    },
    desert_sandstone: {
      stone: '#C9A472',
      slate: '#8C6B43',
      bronze: '#C98B3E',
      iron: '#4C3B2A',
      moss: '#7B8C4E',
      rune: '#FF9E2C'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.mossy_granite;
  const runeHex = resolveHex(accentColor, pal.rune);
  const dayGlow = 0.22 + triggerProgress * 0.58;
  const nightGlow = 1.35 + triggerProgress * 0.45;

  const plinthW = hasFlankPillars ? 0.96 : 0.74;
  const plinthD = 0.62;
  const plinthH1 = 0.11;
  const plinthH2 = 0.085;
  const plinthTopY = plinthH1 + plinthH2 - 0.012;

  const steleW = 0.56;
  const steleD = 0.34;
  const crownH = 0.11;
  const steleH = Math.max(0.56, pedestalHeight - plinthTopY - crownH + 0.02);
  const steleBaseY = plinthTopY - 0.014;
  const steleTopY = steleBaseY + steleH;
  const topY = steleTopY + crownH - 0.012;

  const housingW = 0.44;
  const housingH = 0.44;
  const housingD = 0.11;
  const housingRecess = 0.068;
  const slotCenterY = steleBaseY + steleH * 0.54;
  const steleFrontZ = steleD * 0.5;
  const housingCenterZ = steleFrontZ + housingD * 0.5 - 0.018;
  const housingFrontZ = housingCenterZ + housingD * 0.5;
  const slotRecessBackZ = housingFrontZ - housingRecess;

  const rBezelOuter = 0.185;
  const rBezelInner = 0.145;
  const rMedallion = 0.132;
  const medallionThick = 0.042;
  const slotCenterZ = slotRecessBackZ + medallionThick * 0.5 + 0.012;

  const flankW = 0.17;
  const flankD = 0.30;
  const flankH = steleH * 0.60;
  const flankOffsetX = steleW * 0.5 + flankW * 0.5 - 0.024;
  const flankTopY = plinthTopY + flankH - 0.014;

  const leverMountX = hasFlankPillars ? (flankOffsetX + flankW * 0.5 + 0.018) : (steleW * 0.5 + 0.018);
  const leverMountY = steleBaseY + steleH * 0.38;
  const leverLen = 0.24;

  const L = strictLayout({
    plinthW, plinthD, plinthH1, plinthH2, plinthTopY,
    steleW, steleD, steleH, steleBaseY, steleTopY, crownH, topY,
    housingW, housingH, housingD, housingRecess,
    slotCenterY, steleFrontZ, housingCenterZ, housingFrontZ, slotRecessBackZ,
    rBezelOuter, rBezelInner, rMedallion, medallionThick, slotCenterZ,
    flankW, flankD, flankH, flankOffsetX, flankTopY,
    leverMountX, leverMountY, leverLen,
    flankSocketX: hasFlankPillars ? flankOffsetX : steleW * 0.38,
    flankSocketY: hasFlankPillars ? (flankTopY + 0.065) : topY,
    smooth: clamp(roleProfile.smoothness, 2.25, 2.55, 2.40)
  });

  const matStone = makeMat('mat_slot_stone', 'stone_mineral', {
    color: pal.stone,
    roughness: 0.88,
    metalness: 0.02,
    microTexture: true,
    microKind: 'stone',
    weathering: 'subtle'
  });
  const matSlate = makeMat('mat_slot_slate', 'stone_mineral', {
    color: pal.slate,
    roughness: 0.84,
    metalness: 0.04,
    microTexture: true,
    microKind: 'stone',
    weathering: 'subtle'
  });
  const matBronze = makeMat('mat_slot_bronze', 'metal_hardware', {
    color: pal.bronze,
    roughness: 0.28,
    metalness: 0.56,
    hdrMetalness: 0.90
  });
  const matIron = makeMat('mat_slot_iron', 'metal_hardware', {
    color: pal.iron,
    roughness: 0.34,
    metalness: 0.54,
    hdrMetalness: 0.86
  });
  const matMoss = makeMat('mat_slot_moss', 'cloth_accent', {
    color: pal.moss,
    roughness: 0.82,
    metalness: 0.0,
    microTexture: true,
    microKind: 'cloth'
  });
  const matRune = makeMat('mat_slot_rune', 'emissive_core', {
    color: runeHex,
    roughness: 0.14,
    metalness: 0.12,
    emissive: runeHex,
    emissiveIntensity: nightMode ? nightGlow : dayGlow,
    dayEmissive: runeHex,
    dayEmissiveIntensity: dayGlow,
    nightEmissive: runeHex,
    nightEmissiveIntensity: nightGlow,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.mossy_granite;
    const rColor = rHex(applied.accentColor, p.rune);
    const prog = clamp(applied.triggerProgress, 0.0, 1.0, 0.0);
    if (matByName.mat_slot_stone) matByName.mat_slot_stone.color.set(p.stone);
    if (matByName.mat_slot_slate) matByName.mat_slot_slate.color.set(p.slate);
    if (matByName.mat_slot_bronze) matByName.mat_slot_bronze.color.set(p.bronze);
    if (matByName.mat_slot_iron) matByName.mat_slot_iron.color.set(p.iron);
    if (matByName.mat_slot_moss) matByName.mat_slot_moss.color.set(p.moss);
    if (matByName.mat_slot_rune) {
      matByName.mat_slot_rune.color.set(rColor);
      setDayEmissive(matByName.mat_slot_rune, rColor, 0.22 + prog * 0.58);
      setNightEmissive(matByName.mat_slot_rune, rColor, 1.35 + prog * 0.45);
    }
    if (matByName.mat_slot_socket_decal) {
      setDayEmissive(matByName.mat_slot_socket_decal, rColor, 0.16 + prog * 0.35);
      setNightEmissive(matByName.mat_slot_socket_decal, rColor, 1.15);
    }
  });

  // 1. Stepped Stone Plinth Base
  const plinthLowerGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.plinthW, L.plinthH1, L.plinthD, 0.022, { segments: 2, smoothness: L.smooth, taper: 0.96 }));
  const plinthLower = markNamedPart(makeMesh('plinth_lower', plinthLowerGeo, matSlate));
  plinthLower.position.set(0, L.plinthH1 * 0.5, 0);
  animGroup.add(plinthLower);
  plinthLowerGeo.dispose();

  const plinthUpperGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.plinthW - 0.11, L.plinthH2, L.plinthD - 0.10, 0.018, { segments: 2, smoothness: L.smooth, taper: 0.95 }));
  const plinthUpper = markNamedPart(makeMesh('plinth_upper', plinthUpperGeo, matStone));
  plinthUpper.position.set(0, L.plinthH1 + L.plinthH2 * 0.5 - 0.012, 0);
  animGroup.add(plinthUpper);
  plinthUpperGeo.dispose();

  // Corner bronze anchor clamps on lower plinth
  const clampGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.064, L.plinthH1 * 0.72, 0.064, 0.010, 1, 2.8));
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const clampMesh = makeMesh(`plinth_clamp_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, clampGeo, matIron);
      clampMesh.position.set(sx * (L.plinthW * 0.5 - 0.036), L.plinthH1 * 0.42, sz * (L.plinthD * 0.5 - 0.036));
      animGroup.add(clampMesh);
    }
  }
  clampGeo.dispose();

  // 2. Main Carved Stone Stele & Crown Capstone
  const steleGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.steleW, L.steleH, L.steleD, 0.028, { segments: 2, smoothness: L.smooth, taper: 0.92 }));
  const steleBody = markNamedPart(makeMesh('stele_body', steleGeo, matStone));
  steleBody.position.set(0, L.steleBaseY + L.steleH * 0.5, 0);
  animGroup.add(steleBody);
  steleGeo.dispose();

  const corniceGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.steleW * 0.98, 0.056, L.steleD * 1.06, 0.014, { segments: 2, smoothness: L.smooth, taper: 1.04 }));
  const steleCornice = markNamedPart(makeMesh('stele_cornice', corniceGeo, matSlate));
  steleCornice.position.set(0, L.steleTopY + 0.016, 0);
  animGroup.add(steleCornice);
  corniceGeo.dispose();

  const capstoneGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.steleW * 0.84, L.crownH - 0.038, L.steleD * 0.90, 0.016, { segments: 2, smoothness: L.smooth, taper: 0.90 }));
  const steleCapstone = markNamedPart(makeMesh('stele_capstone', capstoneGeo, matStone));
  steleCapstone.position.set(0, L.steleTopY + 0.044 + (L.crownH - 0.038) * 0.5, 0);
  animGroup.add(steleCapstone);
  capstoneGeo.dispose();

  // Top-down capstone bronze inlay ring & corner studs
  const crownInlayGeo = new THREE.TorusGeometry(0.088, 0.010, 8, 20);
  const crownInlay = makeMesh('crown_inlay_ring', crownInlayGeo, matBronze);
  crownInlay.rotation.x = Math.PI * 0.5;
  crownInlay.position.set(0, L.topY + 0.002, 0);
  animGroup.add(crownInlay);
  crownInlayGeo.dispose();

  const studGeo = new THREE.SphereGeometry(0.014, 8, 6);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const stud = makeMesh(`crown_stud_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, studGeo, matBronze);
      stud.position.set(sx * (L.steleW * 0.34), L.topY - 0.002, sz * (L.steleD * 0.32));
      animGroup.add(stud);
    }
  }
  studGeo.dispose();

  // 3. Front Recessed Medallion Slot Housing & Bezel Ring
  const housingGeo = makeRecessedPanel(L.housingW, L.housingH, L.housingD, 0.048, L.housingRecess, 0.014, { upAxis: '+z' });
  const slotHousing = markNamedPart(makeMesh('slot_recess_housing', housingGeo, matSlate));
  slotHousing.position.set(0, L.slotCenterY, L.housingCenterZ);
  animGroup.add(slotHousing);
  housingGeo.dispose();

  // Sculpted outer bronze bezel ring framing the circular aperture
  const bezelGeo = new THREE.TorusGeometry((L.rBezelOuter + L.rBezelInner) * 0.5, (L.rBezelOuter - L.rBezelInner) * 0.52, 10, 28);
  const bezelRing = markNamedPart(makeMesh('slot_bezel_bronze', bezelGeo, matBronze));
  bezelRing.position.set(0, L.slotCenterY, L.housingFrontZ + 0.004);
  animGroup.add(bezelRing);
  bezelGeo.dispose();

  // 4 cardinal bronze alignment teeth around the bezel
  const toothGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.046, 0.032, 0.030, 0.007, 1, 2.8));
  for (let i = 0; i < 4; i++) {
    const ang = i * Math.PI * 0.5;
    const tooth = makeMesh(`slot_key_tooth_${i + 1}`, toothGeo, matIron);
    tooth.position.set(
      Math.cos(ang) * (L.rBezelOuter - 0.008),
      L.slotCenterY + Math.sin(ang) * (L.rBezelOuter - 0.008),
      L.housingFrontZ + 0.010
    );
    tooth.rotation.z = ang;
    animGroup.add(tooth);
  }
  toothGeo.dispose();

  // Circular arcane rune backplate inside the recess
  const backplateGeo = makeLatheProfile([
    [0, -0.008], [L.rBezelInner - 0.006, -0.008], [L.rBezelInner - 0.006, 0.008], [0, 0.008]
  ], 24);
  const backplateMesh = makeMesh('slot_recess_backplate', backplateGeo, matSlate);
  backplateMesh.rotation.x = Math.PI * 0.5;
  backplateMesh.position.set(0, L.slotCenterY, L.slotRecessBackZ + 0.004);
  animGroup.add(backplateMesh);
  backplateGeo.dispose();

  const matSocketDecal = makeCanvasDecal('mat_slot_socket_decal', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    ctx2d.fillStyle = '#1E232B';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = runeHex;
    ctx2d.lineWidth = 6;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, w * 0.42, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.lineWidth = 3;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, w * 0.28, 0, Math.PI * 2);
    ctx2d.stroke();
    for (let k = 0; k < 8; k++) {
      const a = (k * Math.PI) / 4;
      ctx2d.beginPath();
      ctx2d.moveTo(cx + Math.cos(a) * w * 0.28, cy + Math.sin(a) * w * 0.28);
      ctx2d.lineTo(cx + Math.cos(a) * w * 0.42, cy + Math.sin(a) * w * 0.42);
      ctx2d.stroke();
    }
    ctx2d.fillStyle = '#D4A24C';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, w * 0.10, 0, Math.PI * 2);
    ctx2d.fill();
  }, {
    width: 256,
    height: 256,
    clipCircle: true,
    roughness: 0.32,
    metalness: 0.20,
    emissive: runeHex,
    emissiveIntensity: nightMode ? 1.15 : (0.16 + triggerProgress * 0.35),
    dayEmissive: runeHex,
    dayEmissiveIntensity: 0.16 + triggerProgress * 0.35,
    nightEmissive: runeHex,
    nightEmissiveIntensity: 1.15,
    nightUseAccent: true
  });
  mountSurfaceDecal('slot_socket_rune_decal', backplateMesh, matSocketDecal, [L.rBezelInner * 1.72, L.rBezelInner * 1.72], {
    face: '+z',
    shape: 'circle',
    surfaceOffset: 0.0045,
    parent: animGroup
  });

  // 4. Standard Energy Core Node (core_pivot) inside the slot
  const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.slotCenterY, L.slotRecessBackZ + 0.014], {
    role: 'energy_core',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['z'],
    limitsDeg: { z: [-360, 360] }
  }));
  const coreCrystalGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.032, 0)));
  const coreCrystal = makeMesh('core_crystal', coreCrystalGeo, matRune, false);
  corePivot.add(coreCrystal);
  coreCrystalGeo.dispose();

  // Lower front rune channel bar connecting the medallion slot down to the plinth
  const frontChannelFrameGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.078, L.slotCenterY - L.housingH * 0.5 - L.plinthTopY + 0.025, 0.036, 0.008, 1, 2.6));
  const frontChannelH = L.slotCenterY - L.housingH * 0.5 - L.plinthTopY + 0.025;
  const frontChannelY = L.plinthTopY + frontChannelH * 0.5 - 0.010;
  const frontChannelFrame = makeMesh('front_rune_conduit', frontChannelFrameGeo, matIron);
  frontChannelFrame.position.set(0, frontChannelY, L.steleFrontZ + 0.008);
  animGroup.add(frontChannelFrame);
  frontChannelFrameGeo.dispose();

  const frontGlowStripGeo = makeRoundedBox(0.026, frontChannelH * 0.78, 0.014, 0.004, 1, 2.4);
  const frontGlowStrip = makeMesh('front_rune_glow_strip', frontGlowStripGeo, matRune, false);
  frontGlowStrip.position.set(0, frontChannelY, L.steleFrontZ + 0.024);
  animGroup.add(frontGlowStrip);
  frontGlowStripGeo.dispose();

  // 5. Prismatic Sliding Medallion Carriage (drawer_medallion_pivot)
  const drawerPivot = markNamedPart(mountPivotAtLocal('drawer_medallion_pivot', animGroup, [0, L.slotCenterY, L.slotCenterZ], {
    role: 'drawer_slide',
    kind: 'prismatic_slide',
    order: 'XYZ',
    axes: ['z'],
    limitsMeters: { z: [0, 0.095] },
    defaultOpenRatio: triggerProgress
  }));
  const drawerOffset = makeOffsetGroup(drawerPivot, 'drawer_slide_offset', {
    rot: [0, 0, 0],
    pos: [0, 0, triggerProgress * 0.085]
  });

  // Heavy bronze sliding cradle & twin guide rails that stay embedded in the stele
  const railGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.022, 0.024, 0.145, 0.005, 1, 2.6));
  for (const sx of [-1, 1]) {
    const rail = makeMesh(`medallion_guide_rail_${sx > 0 ? 'l' : 'r'}`, railGeo, matIron);
    rail.position.set(sx * 0.072, -0.056, -0.058);
    drawerOffset.add(rail);
  }
  railGeo.dispose();

  const cradleBarGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.185, 0.032, 0.044, 0.008, 1, 2.6));
  const cradleBar = makeMesh('medallion_cradle_bar', cradleBarGeo, matBronze);
  cradleBar.position.set(0, -L.rMedallion - 0.004, 0.008);
  drawerOffset.add(cradleBar);
  cradleBarGeo.dispose();

  if (hasMedallionInserted) {
    const medHalfT = L.medallionThick * 0.5;
    const medGeo = makeLatheProfile([
      [0, -medHalfT],
      [L.rMedallion * 0.92, -medHalfT],
      [L.rMedallion, -medHalfT * 0.65],
      [L.rMedallion, medHalfT * 0.65],
      [L.rMedallion * 0.90, medHalfT],
      [0, medHalfT]
    ], 28);
    const medallionDisc = markNamedPart(makeMesh('stone_medallion_disc', medGeo, matStone));
    medallionDisc.rotation.x = Math.PI * 0.5;
    medallionDisc.position.set(0, 0, 0.006);
    drawerOffset.add(medallionDisc);
    medGeo.dispose();

    const medRimGeo = new THREE.TorusGeometry(L.rMedallion - 0.004, 0.013, 8, 24);
    const medRim = makeMesh('medallion_bronze_rim', medRimGeo, matBronze);
    medRim.position.set(0, 0, 0.016);
    drawerOffset.add(medRim);
    medRimGeo.dispose();

    const lugGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.032, 0.022, 0.026, 0.005, 1, 2.6));
    for (let i = 0; i < 4; i++) {
      const ang = i * Math.PI * 0.5 + Math.PI * 0.25;
      const lug = makeMesh(`medallion_lug_${i + 1}`, lugGeo, matBronze);
      lug.position.set(Math.cos(ang) * (L.rMedallion - 0.008), Math.sin(ang) * (L.rMedallion - 0.008), 0.014);
      lug.rotation.z = ang;
      drawerOffset.add(lug);
    }
    lugGeo.dispose();

    const matMedallionDecal = makeCanvasDecal('mat_medallion_sun_decal', (ctx2d, w, h) => {
      const cx = w * 0.5;
      const cy = h * 0.5;
      ctx2d.fillStyle = '#565E6B';
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.strokeStyle = '#D4A24C';
      ctx2d.lineWidth = 8;
      ctx2d.beginPath();
      ctx2d.arc(cx, cy, w * 0.43, 0, Math.PI * 2);
      ctx2d.stroke();
      ctx2d.fillStyle = '#D4A24C';
      for (let i = 0; i < 8; i++) {
        const a = (i * Math.PI) / 4;
        ctx2d.beginPath();
        ctx2d.moveTo(cx + Math.cos(a) * w * 0.40, cy + Math.sin(a) * w * 0.40);
        ctx2d.lineTo(cx + Math.cos(a - 0.18) * w * 0.22, cy + Math.sin(a - 0.18) * w * 0.22);
        ctx2d.lineTo(cx + Math.cos(a + 0.18) * w * 0.22, cy + Math.sin(a + 0.18) * w * 0.22);
        ctx2d.closePath();
        ctx2d.fill();
      }
      ctx2d.strokeStyle = '#2A303A';
      ctx2d.lineWidth = 5;
      ctx2d.beginPath();
      ctx2d.arc(cx, cy, w * 0.21, 0, Math.PI * 2);
      ctx2d.stroke();
    }, {
      width: 256,
      height: 256,
      clipCircle: true,
      roughness: 0.44,
      metalness: 0.28
    });
    mountSurfaceDecal('medallion_face_decal', medallionDisc, matMedallionDecal, [L.rMedallion * 1.62, L.rMedallion * 1.62], {
      face: '+z',
      shape: 'circle',
      surfaceOffset: 0.0045,
      parent: drawerOffset
    });

    const medGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.028, 0)));
    const medGem = markNamedPart(makeMesh('medallion_center_gem', medGemGeo, matRune, false));
    medGem.position.set(0, 0, 0.032);
    drawerOffset.add(medGem);
    medGemGeo.dispose();
  }

  // 6. Optional Twin Flank Buttress Pillars & Rune Sconces
  if (hasFlankPillars) {
    const flankGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.flankW, L.flankH, L.flankD, 0.018, { segments: 2, smoothness: L.smooth, taper: 0.90 }));
    const flankCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.flankW * 1.12, 0.048, L.flankD * 1.08, 0.012, 2, L.smooth));
    const sconceRingGeo = new THREE.TorusGeometry(0.044, 0.010, 8, 16);
    const sconceGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.026, 0)));

    for (const sx of [-1, 1]) {
      const side = sx > 0 ? 'l' : 'r';
      const pillar = markNamedPart(makeMesh(`flank_pillar_${side}`, flankGeo, matStone));
      pillar.position.set(sx * L.flankOffsetX, L.plinthTopY + L.flankH * 0.5 - 0.014, 0);
      animGroup.add(pillar);

      const cap = makeMesh(`flank_cap_${side}`, flankCapGeo, matSlate);
      cap.position.set(sx * L.flankOffsetX, L.flankTopY + 0.016, 0);
      animGroup.add(cap);

      const ring = makeMesh(`flank_sconce_${side}`, sconceRingGeo, matBronze);
      ring.rotation.x = Math.PI * 0.5;
      ring.position.set(sx * L.flankOffsetX, L.flankTopY + 0.046, 0);
      animGroup.add(ring);

      const gem = makeMesh(`flank_gem_${side}`, sconceGemGeo, matRune, false);
      gem.position.set(sx * L.flankOffsetX, L.flankTopY + 0.068, 0);
      animGroup.add(gem);

      // Diagonal iron tie-brace anchoring flank cap into main stele
      makeStrutBetween(
        `flank_brace_${side}`,
        [sx * (L.flankOffsetX - L.flankW * 0.25), L.flankTopY + 0.012, 0],
        [sx * (L.steleW * 0.44), L.flankTopY + 0.14, 0],
        [0.016, 0.014],
        matIron,
        { embed: 0.018, radialSeg: 8, parent: animGroup }
      );
    }
    flankGeo.dispose();
    flankCapGeo.dispose();
    sconceRingGeo.dispose();
    sconceGemGeo.dispose();
  }

  // 7. Side Mechanical Engagement Lever (lever_pivot)
  const leverBoxGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.064, 0.145, 0.125, 0.012, 1, 2.8));
  const leverBox = markNamedPart(makeMesh('lever_housing_box', leverBoxGeo, matIron));
  leverBox.position.set(L.leverMountX + 0.008, L.leverMountY, 0);
  animGroup.add(leverBox);
  leverBoxGeo.dispose();

  const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [L.leverMountX + 0.032, L.leverMountY, 0], {
    role: 'lever_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-40, 40] },
    defaultOpenRatio: triggerProgress
  }));
  const leverOffset = makeOffsetGroup(leverPivot, 'lever_pull_offset', {
    rot: [-0.46 + triggerProgress * 0.92, 0, 0]
  });

  const axleCapGeo = new THREE.CylinderGeometry(0.028, 0.028, 0.028, 12);
  const axleCap = makeMesh('lever_axle_cap', axleCapGeo, matBronze);
  axleCap.rotation.z = Math.PI * 0.5;
  leverOffset.add(axleCap);
  axleCapGeo.dispose();

  makeStrutBetween(
    'lever_arm_rod',
    [0.012, 0, 0],
    [0.018, L.leverLen, 0],
    [0.014, 0.011],
    matIron,
    { embed: 0.012, radialSeg: 8, parent: leverOffset }
  );

  const knobGeo = new THREE.SphereGeometry(0.030, 12, 10);
  const leverKnob = markNamedPart(makeMesh('lever_handle_knob', knobGeo, matBronze));
  leverKnob.position.set(0.018, L.leverLen + 0.014, 0);
  leverOffset.add(leverKnob);
  knobGeo.dispose();

  // 8. Back-3/4 Mechanical Storytelling (Counterweight Gear & Energy Conduits)
  const backPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.steleW * 0.64, L.steleH * 0.58, 0.044, 0.012, 1, 2.8));
  const backPlate = markNamedPart(makeMesh('back_conduit_plate', backPlateGeo, matSlate));
  backPlate.position.set(0, L.steleBaseY + L.steleH * 0.48, -L.steleD * 0.5 - 0.008);
  animGroup.add(backPlate);
  backPlateGeo.dispose();

  const gearPts = makeCogPoints(10, 0.115, 0.088, 0.46);
  const gearGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(gearPts, 0.028, 0.006, { axis: 'z', bevelSegments: 1 }));
  const backGear = markNamedPart(makeMesh('back_counterweight_gear', gearGeo, matBronze));
  backGear.position.set(0, L.slotCenterY, -L.steleD * 0.5 - 0.032);
  animGroup.add(backGear);
  gearGeo.dispose();

  for (const sx of [-1, 1]) {
    makeStrutBetween(
      `back_conduit_pipe_${sx > 0 ? 'l' : 'r'}`,
      [sx * 0.11, L.plinthTopY - 0.008, -L.steleD * 0.5 - 0.024],
      [sx * 0.11, L.steleTopY - 0.08, -L.steleD * 0.5 - 0.024],
      [0.014, 0.014],
      matIron,
      { embed: 0.014, radialSeg: 8, parent: animGroup }
    );
  }

  const backRuneGeo = makeRoundedBox(0.026, L.steleH * 0.36, 0.014, 0.004, 1, 2.4);
  const backRune = makeMesh('back_rune_strip', backRuneGeo, matRune, false);
  backRune.position.set(0, L.steleBaseY + L.steleH * 0.28, -L.steleD * 0.5 - 0.032);
  animGroup.add(backRune);
  backRuneGeo.dispose();

  // 9. Asymmetric Diorama Moss Tufts (Organic Contrast)
  const mossSpec = [
    ['moss_tuft_base_l', L.plinthW * 0.36, L.plinthH1 + 0.006, L.plinthD * 0.32, 0.068, 0.45, 0.055],
    ['moss_tuft_base_r', -L.plinthW * 0.32, L.plinthH1 + 0.004, -L.plinthD * 0.28, 0.056, 0.42, 0.048],
    ['moss_tuft_crown', -L.steleW * 0.30, L.steleTopY + 0.046, L.steleD * 0.30, 0.048, 0.40, 0.042]
  ];
  for (let i = 0; i < mossSpec.length; i++) {
    const [mName, mx, my, mz, rMoss, sy, sz] = mossSpec[i];
    const mGeo = makeSmoothBlob(rMoss, { wSeg: 10, hSeg: 7, amp: 0.14, freq: 3.2, scaleX: 1.25, scaleY: sy, scaleZ: sz / rMoss, seed: 19 + i * 7 });
    const mMesh = makeMesh(mName, mGeo, matMoss);
    mMesh.position.set(mx, my, mz);
    mMesh.rotation.set((rand() - 0.5) * 0.08, rand() * Math.PI * 2, (rand() - 0.5) * 0.08);
    animGroup.add(mMesh);
    mGeo.dispose();
  }

  // 10. Sockets & Analytical Physics Collider
  addSocket('interior_socket', animGroup, [0, L.slotCenterY, L.slotCenterZ], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', animGroup, [0, L.topY, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup', 'vfx_status']
  });
  addSocket('slot_1', animGroup, [L.flankSocketX, L.flankSocketY, 0], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });
  addSocket('slot_2', animGroup, [-L.flankSocketX, L.flankSocketY, 0], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });

  addAutoCollider(animGroup, {
    name: 'col_puzzle_pedestal',
    type: 'box',
    parentNode: animGroup,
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