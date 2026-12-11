// Asset: dungeon_flame_vent | Pack: dungeon_pack | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop (#11) | Rig: hinge_mechanism | Pivot: bottom-center
// Stylized dungeon floor flame trap with recessed ember pit, hinged blast grate, fuel manifold & flame jet

export const meta = {
  id: 'dungeon_flame_vent',
  name: 'Dungeon Flame Vent',
  pack: 'dungeon_pack',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.72,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'hazard_trap', 'interactive_trigger', 'customizable_colorway'],
  sceneTags: ['dungeon', 'trap', 'flame', 'vent', 'hazard', 'fire', 'fantasy', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Center of recessed burner well for flame jet VFX or ember pickups',
    top_stack: 'Top of hinged blast grate lid for small props when vent is closed',
    slot_1: 'Nozzle emitter tip for sustained fire breath or status hazard VFX',
    pipe_port_l: 'Left-side fuel intake flange for modular dungeon piping'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'forged_basalt',
      options: ['forged_basalt', 'hellfire_bronze', 'arcane_obsidian']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    ventWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.94,
      min: 0.76,
      max: 1.18,
      step: 0.06
    },
    hasFuelManifold: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasFlamePlume: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    openAmount: {
      type: 'number',
      group: 'state',
      default: 0.55,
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
      label: 'Forged Basalt Flame Vent',
      values: { colorway: 'forged_basalt', accentColor: '', ventWidth: 0.94, hasFuelManifold: true, hasFlamePlume: true, openAmount: 0.55, nightMode: false }
    },
    compact_min: {
      label: 'Dormant Sealed Floor Grate',
      values: { colorway: 'forged_basalt', accentColor: '', ventWidth: 0.76, hasFuelManifold: false, hasFlamePlume: false, openAmount: 0.0, nightMode: false }
    },
    grand_max: {
      label: 'Grand Hellfire Furnace Vent',
      values: { colorway: 'hellfire_bronze', accentColor: '', ventWidth: 1.18, hasFuelManifold: true, hasFlamePlume: true, openAmount: 0.85, nightMode: false }
    },
    night_or_state: {
      label: 'Arcane Soulfire Vent (Night)',
      values: { colorway: 'arcane_obsidian', accentColor: '#00E5FF', ventWidth: 0.96, hasFuelManifold: true, hasFlamePlume: true, openAmount: 0.75, nightMode: true }
    },
    alt_silhouette: {
      label: 'Standalone Wide Floor Burner',
      values: { colorway: 'hellfire_bronze', accentColor: '#FF3B6B', ventWidth: 1.06, hasFuelManifold: false, hasFlamePlume: true, openAmount: 0.65, nightMode: false }
    }
  },
  relatedAssets: [
    'dungeon_spike_floor_trap',
    'iron_wall_brazier',
    'dungeon_lever_pedestal',
    'alchemical_oil_barrel'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeLatheProfile,
    makeTaperedTube, makeSmoothBlob, makeErodedVortexGeo, makeFaceted, bakeConvexEdgeHighlight,
    makeVfxAlphaGradient, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, registerMaterialEffect, markNamedPart,
    addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['forged_basalt', 'hellfire_bronze', 'arcane_obsidian'], 'forged_basalt');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const ventWidth = clamp(options.ventWidth, 0.76, 1.18, 0.94);
  const hasFuelManifold = options.hasFuelManifold !== undefined ? Boolean(options.hasFuelManifold) : true;
  const hasFlamePlume = options.hasFlamePlume !== undefined ? Boolean(options.hasFlamePlume) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.55);
  const nightMode = Boolean(options.nightMode);

  setAppliedOptions({
    colorway, accentColor, ventWidth, hasFuelManifold, hasFlamePlume, openAmount, nightMode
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
    forged_basalt:   { stone: '#68707D', iron: '#383F49', brass: '#D4A24C', copper: '#B86B43', grip: '#A83232', flame: '#FF8C1A', core: '#FFF0A8', gem: '#FF5A1F' },
    hellfire_bronze: { stone: '#5B4C47', iron: '#433834', brass: '#E2A94B', copper: '#C4633B', grip: '#C93B4B', flame: '#FF5722', core: '#FFE082', gem: '#FF9E2C' },
    arcane_obsidian: { stone: '#4B4E5E', iron: '#2C3140', brass: '#A9B6C8', copper: '#6E7FA0', grip: '#5C3B8C', flame: '#00D4FF', core: '#D8FFFF', gem: '#00E5FF' }
  };
  const pal = PALETTES[colorway] || PALETTES.forged_basalt;
  const flameHex = resolveHex(accentColor, pal.flame);
  const gemHex = resolveHex(accentColor, pal.gem);

  const plinthH = 0.13;
  const plinthW = ventWidth + 0.16;
  const plinthD = 0.86;
  const bodyW = ventWidth;
  const bodyH = 0.30;
  const bodyD = 0.72;
  const bodyBorder = 0.085;
  const bodyRecess = bodyH * 0.68;
  const lidThick = 0.048;
  const lidHingeY = plinthH + bodyH;
  const lidHingeZ = -bodyD * 0.5 + 0.022;
  const rNozzle = 0.115;
  const nozzleH = 0.16;
  const rTank = 0.135;
  const tankH = 0.50;
  const tankX = bodyW * 0.5 + rTank + 0.085;
  const tankZ = -0.04;
  const rGauge = 0.068;
  const gaugeD = 0.042;
  const plumeH = 0.42 + 0.46 * openAmount;

  const L = strictLayout({
    plinthH, plinthW, plinthD,
    bodyW, bodyH, bodyD, bodyBorder, bodyRecess,
    lidThick, lidHingeY, lidHingeZ,
    rNozzle, nozzleH, rTank, tankH, tankX, tankZ,
    rGauge, gaugeD, plumeH
  });

  const matStone = makeMat('mat_vent_stone', 'stone_mineral', {
    color: pal.stone,
    roughness: 0.88,
    metalness: 0.02,
    microTexture: true,
    microKind: 'stone',
    weathering: roleProfile.weatheringPreset
  });
  const matIron = makeMat('mat_vent_iron', 'primary_surface', {
    color: pal.iron,
    roughness: 0.42,
    metalness: 0.52,
    hdrMetalness: 0.84,
    microTexture: true,
    microKind: 'metal',
    weathering: roleProfile.weatheringPreset
  });
  const matBrass = makeMat('mat_vent_brass', 'metal_hardware', {
    color: pal.brass,
    roughness: 0.26,
    metalness: 0.56,
    hdrMetalness: 0.90
  });
  const matCopper = makeMat('mat_vent_copper', 'secondary_trim', {
    color: pal.copper,
    roughness: 0.30,
    metalness: 0.54,
    hdrMetalness: 0.88
  });
  const matGrip = makeMat('mat_vent_grip', 'cloth_accent', {
    color: pal.grip,
    roughness: 0.72,
    metalness: 0.04,
    microTexture: true,
    microKind: 'leather'
  });
  const matEmber = makeMat('mat_vent_ember', 'emissive_core', {
    color: '#3A1A10',
    roughness: 0.54,
    metalness: 0.04,
    emissive: flameHex,
    emissiveIntensity: nightMode ? 1.35 : 0.42,
    dayEmissive: flameHex,
    dayEmissiveIntensity: 0.42,
    nightEmissive: flameHex,
    nightEmissiveIntensity: 1.35,
    nightUseAccent: true
  });
  const matGem = makeMat('mat_vent_gem', 'emissive_core', {
    color: gemHex,
    roughness: 0.12,
    metalness: 0.15,
    emissive: gemHex,
    emissiveIntensity: nightMode ? 1.45 : 0.28,
    dayEmissive: gemHex,
    dayEmissiveIntensity: 0.28,
    nightEmissive: gemHex,
    nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });
  const matFlameCore = makeMat('mat_vent_flame_core', 'emissive_core', {
    color: pal.core,
    roughness: 0.18,
    metalness: 0.0,
    emissive: flameHex,
    emissiveIntensity: nightMode ? 1.65 : 0.85,
    dayEmissive: flameHex,
    dayEmissiveIntensity: 0.85,
    nightEmissive: flameHex,
    nightEmissiveIntensity: 1.65,
    nightUseAccent: true
  });

  const flameAlphaTex = makeVfxAlphaGradient('stylized_flame', {
    size: 128,
    wrap: 'repeat',
    colorRamp: [pal.core, flameHex, '#D8341A', '#5C1108']
  });
  const matFlameOuter = makeMat('mat_vent_flame_outer', 'emissive_core', {
    color: flameHex,
    map: flameAlphaTex,
    alphaTest: 0.35,
    side: THREE.DoubleSide,
    roughness: 0.24,
    metalness: 0.0,
    emissive: flameHex,
    emissiveIntensity: nightMode ? 1.45 : 0.72,
    dayEmissive: flameHex,
    dayEmissiveIntensity: 0.72,
    nightEmissive: flameHex,
    nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });
  registerMaterialEffect(matFlameOuter, {
    scrollUV: [0, -0.85],
    pulseHz: 2.2,
    pulseAmpRange: [0.85, 1.25]
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.forged_basalt;
    const fHex = rHex(applied.accentColor, p.flame);
    const gHex = rHex(applied.accentColor, p.gem);
    if (matByName.mat_vent_stone) matByName.mat_vent_stone.color.set(p.stone);
    if (matByName.mat_vent_iron) matByName.mat_vent_iron.color.set(p.iron);
    if (matByName.mat_vent_brass) matByName.mat_vent_brass.color.set(p.brass);
    if (matByName.mat_vent_copper) matByName.mat_vent_copper.color.set(p.copper);
    if (matByName.mat_vent_grip) matByName.mat_vent_grip.color.set(p.grip);
    if (matByName.mat_vent_ember) {
      setDayEmissive(matByName.mat_vent_ember, fHex, 0.42);
      setNightEmissive(matByName.mat_vent_ember, fHex, 1.35);
    }
    if (matByName.mat_vent_gem) {
      matByName.mat_vent_gem.color.set(gHex);
      setDayEmissive(matByName.mat_vent_gem, gHex, 0.28);
      setNightEmissive(matByName.mat_vent_gem, gHex, 1.45);
    }
    if (matByName.mat_vent_flame_core) {
      matByName.mat_vent_flame_core.color.set(p.core);
      setDayEmissive(matByName.mat_vent_flame_core, fHex, 0.85);
      setNightEmissive(matByName.mat_vent_flame_core, fHex, 1.65);
    }
    if (matByName.mat_vent_flame_outer) {
      matByName.mat_vent_flame_outer.color.set(fHex);
      setDayEmissive(matByName.mat_vent_flame_outer, fHex, 0.72);
      setNightEmissive(matByName.mat_vent_flame_outer, fHex, 1.45);
    }
  });

  // Primary: Chamfered octagonal stone plinth + hollow recessed cast-iron furnace housing
  const pHw = L.plinthW * 0.5;
  const pHd = L.plinthD * 0.5;
  const pCh = 0.13;
  const plinthPts = [
    [-pHw + pCh, -pHd], [pHw - pCh, -pHd],
    [pHw, -pHd + pCh], [pHw, pHd - pCh],
    [pHw - pCh, pHd], [-pHw + pCh, pHd],
    [-pHw, pHd - pCh], [-pHw, -pHd + pCh]
  ];
  const plinthGeo = bakeConvexEdgeHighlight(makeFaceted(
    makeBeveledExtrude(plinthPts, L.plinthH, 0.018, { axis: 'y', bevelSegments: 2 })
  ));
  const plinthMesh = markNamedPart(makeMesh('vent_stone_plinth', plinthGeo, matStone));
  plinthMesh.position.set(0, L.plinthH * 0.5, 0);
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  const bodyGeo = bakeConvexEdgeHighlight(
    makeRecessedPanel(L.bodyW, L.bodyH, L.bodyD, L.bodyBorder, L.bodyRecess, 0.016, { upAxis: '+y' })
  );
  const bodyMesh = markNamedPart(makeMesh('vent_furnace_body', bodyGeo, matIron));
  bodyMesh.position.set(0, L.plinthH + L.bodyH * 0.5 - 0.012, 0);
  animGroup.add(bodyMesh);
  bodyGeo.dispose();

  // Corner anchor clamps + chunky 1.5x domed rivets
  const clampGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.088, L.bodyH + 0.02, 0.088, 0.014, 2, 2.45));
  const rivetGeo = new THREE.SphereGeometry(0.014, 8, 6);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
      const clampMesh = makeMesh(`vent_corner_clamp_${tag}`, clampGeo, matBrass);
      clampMesh.position.set(
        sx * (L.bodyW * 0.5 - 0.022),
        L.plinthH + L.bodyH * 0.5 - 0.008,
        sz * (L.bodyD * 0.5 - 0.022)
      );
      animGroup.add(clampMesh);

      const rivet = makeMesh(`vent_corner_rivet_${tag}`, rivetGeo, matIron);
      rivet.position.set(
        sx * (L.bodyW * 0.5 + 0.018),
        L.plinthH + L.bodyH * 0.78,
        sz * (L.bodyD * 0.5 - 0.022)
      );
      animGroup.add(rivet);
    }
  }
  clampGeo.dispose();
  rivetGeo.dispose();

  // Recessed interior: Glowing ember bed, charred slag chunks, & central brass burner nozzle
  const cavityFloorY = L.plinthH + L.bodyH - L.bodyRecess - 0.012;
  const emberGeo = makeSmoothBlob(Math.min(L.bodyW, L.bodyD) * 0.34, {
    wSeg: 14, hSeg: 10, amp: 0.09, freq: 3.2,
    scaleX: (L.bodyW - L.bodyBorder * 2.3) / (Math.min(L.bodyW, L.bodyD) * 0.68),
    scaleY: 0.24,
    scaleZ: (L.bodyD - L.bodyBorder * 2.3) / (Math.min(L.bodyW, L.bodyD) * 0.68),
    seed: 19
  });
  const emberMesh = markNamedPart(makeMesh('vent_ember_bed', emberGeo, matEmber, false));
  emberMesh.position.set(0, cavityFloorY + 0.032, 0);
  animGroup.add(emberMesh);
  emberGeo.dispose();

  const slagGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.036, 0)));
  for (const [si, sx, sz, sc] of [[1, -0.18, 0.12, 1.05], [2, 0.19, 0.10, 0.92], [3, -0.15, -0.13, 0.88], [4, 0.16, -0.12, 1.0]]) {
    const slag = makeMesh(`vent_slag_chunk_${si}`, slagGeo, matStone);
    slag.position.set(sx * (L.bodyW / 0.94), cavityFloorY + 0.048, sz);
    slag.scale.set(sc, sc * 0.65, sc);
    slag.rotation.set(0.25 * si, 0.85 * si, 0.18 * si);
    animGroup.add(slag);
  }
  slagGeo.dispose();

  const nozzleGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [L.rNozzle * 1.18, 0],
    [L.rNozzle * 1.18, 0.032],
    [L.rNozzle * 0.88, 0.048],
    [L.rNozzle * 0.82, L.nozzleH * 0.68],
    [L.rNozzle * 1.04, L.nozzleH * 0.84],
    [L.rNozzle * 0.96, L.nozzleH],
    [L.rNozzle * 0.56, L.nozzleH],
    [L.rNozzle * 0.44, L.nozzleH * 0.72],
    [0, L.nozzleH * 0.72]
  ], 18));
  const nozzleMesh = markNamedPart(makeMesh('vent_burner_nozzle', nozzleGeo, matBrass));
  nozzleMesh.position.set(0, cavityFloorY + 0.02, 0);
  animGroup.add(nozzleMesh);
  nozzleGeo.dispose();

  const prongGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.026, 0.064, 0.026, 0.006, 1, 2.6));
  for (let pi = 0; pi < 4; pi++) {
    const ang = (pi * Math.PI) / 2 + Math.PI / 4;
    const prong = makeMesh(`vent_igniter_prong_${pi + 1}`, prongGeo, matCopper);
    prong.position.set(
      Math.cos(ang) * L.rNozzle * 0.95,
      cavityFloorY + L.nozzleH + 0.012,
      Math.sin(ang) * L.rNozzle * 0.95
    );
    prong.rotation.set(Math.sin(ang) * -0.22, -ang, Math.cos(ang) * 0.22);
    animGroup.add(prong);
  }
  prongGeo.dispose();

  // Front (+Z) focal affordance: warning shield, rune status gem, & stencil decal
  const shieldGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.14, 0.075], [0.14, 0.075], [0.12, -0.055], [0, -0.095], [-0.12, -0.055]],
    0.028, 0.007, { axis: 'z', cornerRadius: 0.01, bevelSegments: 2 }
  ));
  const shieldMesh = markNamedPart(makeMesh('vent_front_shield', shieldGeo, matBrass));
  shieldMesh.position.set(0, L.plinthH + L.bodyH * 0.50, L.bodyD * 0.5 + 0.008);
  animGroup.add(shieldMesh);
  shieldGeo.dispose();

  const gemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.032, 0)));
  const statusGem = markNamedPart(makeMesh('vent_status_gem', gemGeo, matGem, false));
  statusGem.position.set(0, L.plinthH + L.bodyH * 0.56, L.bodyD * 0.5 + 0.028);
  animGroup.add(statusGem);
  gemGeo.dispose();

  const matWarningDecal = makeCanvasDecal('mat_vent_warning_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#2A231E';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#E2A94B';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#FF7A1A';
    ctx2d.font = 'bold 30px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('FLAME VENT', w * 0.5, h * 0.52, w - 36);
  }, { width: 256, height: 96, roughness: 0.42, metalness: 0.18 });
  mountSurfaceDecal('vent_front_warning_decal', plinthMesh, matWarningDecal, [0.34, 0.082], {
    face: '+z',
    offsetUV: [0, 0],
    surfaceOffset: 0.0045,
    parent: animGroup
  });

  // Back-3/4 (-Z) & Right (-X) architectural detailing (below hinge sweep)
  const louverGeo = bakeConvexEdgeHighlight(makeRecessedPanel(0.22, 0.14, 0.028, 0.024, 0.016, 0.005, { upAxis: '-z' }));
  for (const [li, lx] of [[1, -L.bodyW * 0.24], [2, L.bodyW * 0.24]]) {
    const louver = makeMesh(`vent_rear_louver_${li}`, louverGeo, matCopper);
    louver.position.set(lx, L.plinthH + L.bodyH * 0.44, -L.bodyD * 0.5 - 0.006);
    animGroup.add(louver);
  }
  louverGeo.dispose();

  const rearRibGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068, L.bodyH * 0.66, 0.036, 0.008, 1, 2.5));
  const rearRib = makeMesh('vent_rear_spine_rib', rearRibGeo, matBrass);
  rearRib.position.set(0, L.plinthH + L.bodyH * 0.44, -L.bodyD * 0.5 - 0.012);
  animGroup.add(rearRib);
  rearRibGeo.dispose();

  const hatchGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.032, 0.14, 0.24, 0.008, 2, 2.5));
  const cleanoutHatch = makeMesh('vent_cleanout_hatch', hatchGeo, matBrass);
  cleanoutHatch.position.set(-L.bodyW * 0.5 - 0.008, L.plinthH + L.bodyH * 0.46, 0);
  animGroup.add(cleanoutHatch);
  hatchGeo.dispose();

  const tieRingGeo = new THREE.TorusGeometry(0.048, 0.011, 8, 16);
  const tieRing = makeMesh('vent_side_chain_ring', tieRingGeo, matIron);
  tieRing.rotation.y = Math.PI / 2;
  tieRing.position.set(-L.bodyW * 0.5 - 0.028, L.plinthH + L.bodyH * 0.46, 0);
  animGroup.add(tieRing);
  tieRingGeo.dispose();

  // Hinged Blast-Damper Grate Lid (Zeroed Rest Pose on lid_pivot, preview angle in lidOffset)
  const hingeBarrelGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, -0.06], [0.028, -0.06], [0.032, -0.045], [0.032, 0.045], [0.028, 0.06], [0, 0.06]
  ], 14));
  for (const [hi, hx] of [[1, -L.bodyW * 0.30], [2, L.bodyW * 0.30]]) {
    const knuckle = makeMesh(`vent_hinge_knuckle_${hi}`, hingeBarrelGeo, matBrass);
    knuckle.rotation.z = -Math.PI * 0.5;
    knuckle.position.set(hx, L.lidHingeY, L.lidHingeZ);
    animGroup.add(knuckle);
  }
  hingeBarrelGeo.dispose();

  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.lidHingeY, L.lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-95, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.42, 0, 0] });

  const lidW = L.bodyW - 0.02;
  const lidD = L.bodyD - 0.02;
  const frameRailW = 0.068;
  const sideRailGeo = bakeConvexEdgeHighlight(makeRoundedBox(frameRailW, L.lidThick, lidD, 0.010, 2, 2.5));
  for (const [si, sx] of [[1, -(lidW * 0.5 - frameRailW * 0.5)], [2, lidW * 0.5 - frameRailW * 0.5]]) {
    const sideRail = makeMesh(`vent_lid_side_rail_${si}`, sideRailGeo, matIron);
    sideRail.position.set(sx, L.lidThick * 0.5, lidD * 0.5);
    lidOffset.add(sideRail);
  }
  sideRailGeo.dispose();

  const innerSpanW = lidW - frameRailW * 2 - 0.008;
  const fbRailGeo = bakeConvexEdgeHighlight(makeRoundedBox(innerSpanW, L.lidThick - 0.004, frameRailW, 0.009, 2, 2.5));
  for (const [fi, fz] of [[1, frameRailW * 0.5], [2, lidD - frameRailW * 0.5]]) {
    const fbRail = makeMesh(`vent_lid_fb_rail_${fi}`, fbRailGeo, matIron);
    fbRail.position.set(0, L.lidThick * 0.5, fz);
    lidOffset.add(fbRail);
  }
  fbRailGeo.dispose();

  // Grate bars inset cleanly with vertical clearance from cross-tie bar (zero Z-fighting)
  const barCount = 5;
  const barLen = lidD - frameRailW * 1.75;
  const barGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.028, 0.026, barLen, 0.006, 1, 2.5));
  for (let bi = 0; bi < barCount; bi++) {
    const u = (bi + 1) / (barCount + 1);
    const bx = -innerSpanW * 0.5 + u * innerSpanW;
    const bar = makeMesh(`vent_grate_bar_${bi + 1}`, barGeo, matBrass);
    bar.position.set(bx, L.lidThick * 0.52, lidD * 0.5);
    lidOffset.add(bar);
  }
  barGeo.dispose();

  const crossTieGeo = bakeConvexEdgeHighlight(makeRoundedBox(innerSpanW + 0.016, 0.016, 0.036, 0.005, 1, 2.5));
  const crossTie = makeMesh('vent_grate_cross_tie', crossTieGeo, matCopper);
  crossTie.position.set(0, L.lidThick * 0.52 + 0.020, lidD * 0.5);
  lidOffset.add(crossTie);
  crossTieGeo.dispose();

  const latchGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.16, 0.032, 0.048, 0.008, 1, 2.5));
  const latchMesh = makeMesh('vent_lid_latch', latchGeo, matBrass);
  latchMesh.position.set(0, L.lidThick * 0.55, lidD + 0.016);
  lidOffset.add(latchMesh);
  latchGeo.dispose();

  // Asymmetric Left (+X) Pressurized Fuel Manifold, Pressure Gauge & Arming Lever
  const manifoldNodes = [];
  if (hasFuelManifold) {
    const cradleGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.rTank * 2.25, 0.068, L.rTank * 2.25, 0.014, 2, 2.4));
    const cradle = markNamedPart(makeMesh('vent_fuel_cradle', cradleGeo, matStone));
    cradle.position.set(L.tankX, 0.034, L.tankZ);
    animGroup.add(cradle);
    manifoldNodes.push(cradle);
    cradleGeo.dispose();

    const tankGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, 0],
      [L.rTank * 0.88, 0],
      [L.rTank, 0.035],
      [L.rTank, L.tankH - 0.085],
      [L.rTank * 0.86, L.tankH - 0.032],
      [L.rTank * 0.45, L.tankH],
      [0, L.tankH]
    ], 18));
    const tankMesh = markNamedPart(makeMesh('vent_fuel_tank', tankGeo, matCopper));
    tankMesh.position.set(L.tankX, 0.056, L.tankZ);
    animGroup.add(tankMesh);
    manifoldNodes.push(tankMesh);
    tankGeo.dispose();

    const tankBandGeo = new THREE.TorusGeometry(L.rTank + 0.008, 0.014, 8, 20);
    for (const [ti, ty] of [[1, 0.18], [2, 0.38]]) {
      const band = makeMesh(`vent_tank_band_${ti}`, tankBandGeo, matIron);
      band.rotation.x = Math.PI / 2;
      band.position.set(L.tankX, ty, L.tankZ);
      animGroup.add(band);
      manifoldNodes.push(band);
    }
    tankBandGeo.dispose();

    // Bridged copper fuel conduit embedding >= 0.025m into tank dome and furnace body
    const pipePts = [
      [L.tankX, 0.056 + L.tankH - 0.02, L.tankZ],
      [L.tankX, 0.056 + L.tankH + 0.075, L.tankZ],
      [L.bodyW * 0.5 + 0.055, L.plinthH + L.bodyH * 0.62, L.tankZ],
      [L.bodyW * 0.5 - 0.032, L.plinthH + L.bodyH * 0.56, L.tankZ]
    ];
    const pipeGeo = bakeConvexEdgeHighlight(makeTaperedTube(pipePts, 0.030, 16, 10, { profile: 'round', capEnds: true }));
    const pipeMesh = markNamedPart(makeMesh('vent_fuel_conduit', pipeGeo, matBrass));
    animGroup.add(pipeMesh);
    manifoldNodes.push(pipeMesh);
    pipeGeo.dispose();

    const strutBridge = makeStrutBetween(
      'vent_tank_brace',
      [L.bodyW * 0.5 - 0.02, L.plinthH + 0.08, L.tankZ],
      [L.tankX - L.rTank * 0.72, 0.18, L.tankZ],
      0.022,
      matIron,
      { embed: 0.02, parent: animGroup }
    );
    manifoldNodes.push(strutBridge);

    // Circular Pressure Gauge with clipped 256px dial decal
    const gaugeGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, 0],
      [L.rGauge * 0.92, 0],
      [L.rGauge, 0.008],
      [L.rGauge, L.gaugeD - 0.008],
      [L.rGauge * 0.88, L.gaugeD],
      [0, L.gaugeD]
    ], 18));
    const gaugeMesh = markNamedPart(makeMesh('vent_pressure_gauge', gaugeGeo, matBrass));
    gaugeMesh.rotation.x = Math.PI / 2;
    gaugeMesh.position.set(L.tankX, 0.056 + L.tankH + 0.075, L.tankZ + 0.028);
    animGroup.add(gaugeMesh);
    manifoldNodes.push(gaugeMesh);
    gaugeGeo.dispose();

    const matGaugeDecal = makeCanvasDecal('mat_vent_gauge_decal', (ctx2d, w, h) => {
      const cx = w * 0.5;
      const cy = h * 0.5;
      ctx2d.fillStyle = '#FFF5E0';
      ctx2d.beginPath();
      ctx2d.arc(cx, cy, w * 0.46, 0, Math.PI * 2);
      ctx2d.fill();
      ctx2d.strokeStyle = '#383F49';
      ctx2d.lineWidth = 10;
      ctx2d.stroke();
      ctx2d.strokeStyle = '#D93B2B';
      ctx2d.lineWidth = 14;
      ctx2d.beginPath();
      ctx2d.arc(cx, cy, w * 0.34, -Math.PI * 0.25, Math.PI * 0.15);
      ctx2d.stroke();
      ctx2d.strokeStyle = '#1E232B';
      ctx2d.lineWidth = 8;
      ctx2d.beginPath();
      ctx2d.moveTo(cx, cy);
      ctx2d.lineTo(cx + w * 0.26, cy - h * 0.16);
      ctx2d.stroke();
      ctx2d.fillStyle = '#D4A24C';
      ctx2d.beginPath();
      ctx2d.arc(cx, cy, 14, 0, Math.PI * 2);
      ctx2d.fill();
    }, {
      width: 256, height: 256, clipCircle: true,
      roughness: 0.20, metalness: 0.05,
      dayEmissive: '#FFE8B8', dayEmissiveIntensity: 0.06,
      nightEmissive: '#FFD080', nightEmissiveIntensity: 0.55
    });
    mountSurfaceDecal('vent_gauge_dial_decal', gaugeMesh, matGaugeDecal, [L.rGauge * 1.48, L.rGauge * 1.48], {
      face: '+z',
      shape: 'circle',
      surfaceOffset: 0.0045,
      parent: animGroup
    });

    // Articulated Arming Lever (Zeroed Rest Pose on lever_pivot)
    const leverBaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.084, 0.088, 0.11, 0.012, 1, 2.5));
    const leverBase = makeMesh('vent_lever_housing', leverBaseGeo, matIron);
    leverBase.position.set(L.tankX, 0.11, L.tankZ + L.rTank + 0.055);
    animGroup.add(leverBase);
    manifoldNodes.push(leverBase);
    leverBaseGeo.dispose();

    const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [L.tankX, 0.135, L.tankZ + L.rTank + 0.065], {
      role: 'trigger_lever',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['x'],
      limitsDeg: { x: [-45, 45] },
      defaultOpenRatio: openAmount
    }));
    const leverOffset = makeOffsetGroup(leverPivot, 'lever_pose_offset', { rot: [(openAmount - 0.5) * 0.95, 0, 0] });

    const leverShaftGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, 0], [0.016, 0], [0.014, 0.24], [0.022, 0.25], [0, 0.25]
    ], 10));
    const leverShaft = makeMesh('vent_lever_shaft', leverShaftGeo, matBrass);
    leverOffset.add(leverShaft);
    leverShaftGeo.dispose();

    const leverGripGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, 0], [0.022, 0], [0.032, 0.025], [0.034, 0.085], [0.024, 0.11], [0, 0.11]
    ], 12));
    const leverGrip = makeMesh('vent_lever_grip', leverGripGeo, matGrip);
    leverGrip.position.set(0, 0.23, 0);
    leverOffset.add(leverGrip);
    leverGripGeo.dispose();
  }

  // Stylized Flame Jet Plume & Floating Ember Sparks (glTF-safe MASK + emissive core)
  const nozzleTopY = cavityFloorY + L.nozzleH + 0.005;
  if (hasFlamePlume) {
    const corePts = [
      [0, nozzleTopY - 0.02, 0],
      [0.018, nozzleTopY + L.plumeH * 0.34, 0.012],
      [-0.015, nozzleTopY + L.plumeH * 0.72, -0.010],
      [0, nozzleTopY + L.plumeH * 0.96, 0]
    ];
    const coreGeo = makeTaperedTube(corePts, [L.rNozzle * 0.62, L.rNozzle * 0.92, L.rNozzle * 0.48, 0.014], 16, 12, {
      profile: 'round', capEnds: true
    });
    const flameCore = markNamedPart(makeMesh('vent_flame_core', coreGeo, matFlameCore, false));
    animGroup.add(flameCore);
    coreGeo.dispose();

    const outerGeo = makeErodedVortexGeo(L.rNozzle * 0.76, L.rNozzle * 1.48, L.plumeH * 1.08, {
      radialSeg: 18, heightSeg: 12, twistTurns: 0.65, waistPinch: 0.72, vfxFadeEnds: true
    });
    const flameOuter = markNamedPart(makeMesh('vent_flame_outer', outerGeo, matFlameOuter, false));
    flameOuter.position.set(0, nozzleTopY - 0.015, 0);
    animGroup.add(flameOuter);
    outerGeo.dispose();

    for (const [ti, sx, sz, hMul] of [[1, -0.085, 0.045, 0.66], [2, 0.092, -0.038, 0.58]]) {
      const lickPts = [
        [sx * 0.45, nozzleTopY + 0.01, sz * 0.45],
        [sx * 1.35, nozzleTopY + L.plumeH * hMul * 0.55, sz * 1.25],
        [sx * 0.95, nozzleTopY + L.plumeH * hMul, sz * 0.85]
      ];
      const lickGeo = makeTaperedTube(lickPts, [0.042, 0.034, 0.008], 12, 8, { profile: 'round', capEnds: true });
      const lick = makeMesh(`vent_flame_tongue_${ti}`, lickGeo, matFlameCore, false);
      animGroup.add(lick);
      lickGeo.dispose();
    }

    const sparkGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.022, 0)));
    for (const [si, sx, sy, sz] of [[1, -0.14, 0.78, 0.09], [2, 0.15, 0.94, -0.07], [3, 0.03, 1.14, 0.11]]) {
      const spark = makeMesh(`vent_flame_spark_${si}`, sparkGeo, matFlameCore, false);
      spark.position.set(sx, nozzleTopY + L.plumeH * sy, sz);
      spark.rotation.set(0.5 * si, 0.8 * si, 0.3 * si);
      spark.userData.allowFloat = true;
      animGroup.add(spark);
    }
    sparkGeo.dispose();
  }

  // Standard Sockets & Analytical Colliders
  addSocket('interior_socket', animGroup, [0, nozzleTopY, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status', 'vfx_muzzle']
  });
  addSocket('top_stack', lidOffset, [0, L.lidThick + 0.008, lidD * 0.5], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', animGroup, [0, nozzleTopY + 0.04, 0], [-Math.PI / 2, 0, 0], {
    accepts: ['vfx_muzzle', 'vfx_breath', 'vfx_status']
  });
  addSocket('pipe_port_l', animGroup, [L.bodyW * 0.5, L.plinthH + L.bodyH * 0.56, L.tankZ], [0, Math.PI / 2, 0], {
    accepts: ['pipe_port']
  });

  addAutoCollider([plinthMesh, bodyMesh], {
    name: 'col_vent_base',
    type: 'box',
    parentNode: animGroup,
    layer: 'mechanism'
  });
  if (hasFuelManifold && manifoldNodes.length > 0) {
    addAutoCollider(manifoldNodes, {
      name: 'col_fuel_manifold',
      type: 'box',
      parentNode: animGroup,
      layer: 'prop'
    });
  }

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