// Asset: dungeon_spike_trap | Pack: dungeon_pack | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: hinge_mechanism | Pivot: bottom-center

export const meta = {
  id: 'dungeon_spike_trap',
  name: 'Dungeon Spike Trap',
  pack: 'dungeon_pack',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.78,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'kinetic_trap', 'trigger_mechanism', 'customizable_colorway'],
  sceneTags: ['dungeon', 'trap', 'spike', 'hazard', 'fantasy', 'mechanism'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Top center of the iron trap grate for placing bait, crates, or small floor props',
    interior_socket: 'Center of the spike carriage for attaching poison, fire, or arcane status VFX'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'crypt_iron',
      options: ['crypt_iron', 'mossy_ruin', 'obsidian_forge']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    plateWidth: {
      type: 'number',
      group: 'proportion',
      default: 1.20,
      min: 0.90,
      max: 1.50,
      step: 0.05
    },
    hasWarningRunes: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    triggered: {
      type: 'number',
      group: 'state',
      default: 0.75,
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
      min: 0.7,
      max: 1.4,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Sprung Crypt Trap',
      values: {
        colorway: 'crypt_iron',
        accentColor: '',
        plateWidth: 1.20,
        hasWarningRunes: true,
        triggered: 0.75,
        nightMode: false,
        scale: 1.0
      }
    },
    compact_min: {
      label: 'Armed Stone Floor Trap',
      values: {
        colorway: 'mossy_ruin',
        accentColor: '',
        plateWidth: 0.90,
        hasWarningRunes: false,
        triggered: 0.0,
        nightMode: false,
        scale: 0.75
      }
    },
    grand_max: {
      label: 'Grand Obsidian Impale Pit',
      values: {
        colorway: 'obsidian_forge',
        accentColor: '',
        plateWidth: 1.50,
        hasWarningRunes: true,
        triggered: 1.0,
        nightMode: false,
        scale: 1.25
      }
    },
    night_or_state: {
      label: 'Arcane Venom Trap',
      values: {
        colorway: 'obsidian_forge',
        accentColor: '#00E5FF',
        plateWidth: 1.25,
        hasWarningRunes: true,
        triggered: 0.85,
        nightMode: true,
        scale: 1.0
      }
    },
    alt_silhouette: {
      label: 'Wide Unmarked Spike Grate',
      values: {
        colorway: 'mossy_ruin',
        accentColor: '#FF9E2C',
        plateWidth: 1.35,
        hasWarningRunes: false,
        triggered: 0.55,
        nightMode: false,
        scale: 1.0
      }
    }
  },
  relatedAssets: [
    'dungeon_pressure_plate',
    'wall_dart_trap',
    'dungeon_iron_lever',
    'stone_dungeon_brazier'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
    makeLatheProfile, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['crypt_iron', 'mossy_ruin', 'obsidian_forge'], 'crypt_iron');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const plateWidth = clamp(options.plateWidth, 0.90, 1.50, 1.20);
  const hasWarningRunes = options.hasWarningRunes !== undefined ? Boolean(options.hasWarningRunes) : true;
  const triggered = clamp(options.triggered, 0.0, 1.0, 0.75);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.7, 1.4, 1.0);

  setAppliedOptions({
    colorway, accentColor, plateWidth, hasWarningRunes, triggered, nightMode, scale: scaleVal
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
    crypt_iron: {
      stone: '#767E8A',
      stoneDark: '#4D5460',
      iron: '#3A414C',
      steel: '#B8C4D0',
      brass: '#D4A24C',
      wood: '#7A4E2D',
      rune: '#FF3B6B'
    },
    mossy_ruin: {
      stone: '#737F74',
      stoneDark: '#4A554C',
      iron: '#454846',
      steel: '#A9B6B0',
      brass: '#C49A4A',
      wood: '#6E4B2E',
      rune: '#56A846'
    },
    obsidian_forge: {
      stone: '#484C57',
      stoneDark: '#2E313A',
      iron: '#2A2F38',
      steel: '#C4CED8',
      brass: '#E2A33E',
      wood: '#5C3824',
      rune: '#FF9E2C'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.crypt_iron;
  const runeHex = resolveHex(accentColor, pal.rune);

  const S = scaleVal;
  const plateW = plateWidth * S;
  const plateD = plateWidth * S;
  const plinthH = 0.26 * S;
  const skirtH = 0.072 * S;
  const frameBorder = 0.14 * S;
  const pitW = plateW - frameBorder * 2;
  const pitD = plateD - frameBorder * 2;
  const pitDepth = 0.22 * S;
  const pitFloorY = plinthH - pitDepth;
  const carriageH = 0.022 * S;
  const carriageRestY = pitFloorY + carriageH * 0.5 + 0.004 * S;
  const grateBottomY = plinthH - 0.004 * S;
  const grateBarH = 0.024 * S;
  const grateTopY = grateBottomY + grateBarH;
  const maxStroke = 0.18 * S;
  const spikeH = 0.28 * S;
  const rSpikeBase = Math.min(0.044 * S, pitW * 0.068);
  const rCollarOuter = rSpikeBase * 1.42;
  const rCollarInner = rSpikeBase * 1.06;
  const rRivet = 0.014 * S;
  const rGuideRod = 0.015 * S;
  const gridStep = pitW / 3;
  const leverX = plateW * 0.5 + 0.055 * S;
  const leverY = plinthH * 0.58;
  const leverZ = 0.02 * S;
  const smoothness = roleProfile.smoothness || 2.35;

  const L = strictLayout({
    S,
    plateW,
    plateD,
    plinthH,
    skirtH,
    frameBorder,
    pitW,
    pitD,
    pitDepth,
    pitFloorY,
    carriageH,
    carriageRestY,
    grateBottomY,
    grateBarH,
    grateTopY,
    maxStroke,
    spikeH,
    rSpikeBase,
    rCollarOuter,
    rCollarInner,
    rRivet,
    rGuideRod,
    gridStep,
    leverX,
    leverY,
    leverZ,
    smoothness,
    hasWarningRunes
  });

  const matStone = makeMat('mat_trap_stone', 'stone_mineral', {
    color: pal.stone,
    roughness: 0.88,
    metalness: 0.02,
    microTexture: true,
    microKind: 'stone',
    weathering: 'subtle'
  });
  const matStoneDark = makeMat('mat_trap_stone_dark', 'stone_mineral', {
    color: pal.stoneDark,
    roughness: 0.90,
    metalness: 0.02,
    microTexture: true,
    microKind: 'stone'
  });
  const matIron = makeMat('mat_trap_iron', 'metal_hardware', {
    color: pal.iron,
    roughness: 0.34,
    metalness: 0.54,
    hdrMetalness: 0.86,
    weathering: 'subtle'
  });
  const matSteel = makeMat('mat_trap_steel', 'metal_hardware', {
    color: pal.steel,
    roughness: 0.24,
    metalness: 0.58,
    hdrMetalness: 0.92
  });
  const matBrass = makeMat('mat_trap_brass', 'secondary_trim', {
    color: pal.brass,
    roughness: 0.28,
    metalness: 0.56,
    hdrMetalness: 0.90
  });
  const matWood = makeMat('mat_trap_wood', 'wood_natural', {
    color: pal.wood,
    roughness: 0.74,
    metalness: 0.02
  });
  const matRune = makeMat('mat_trap_rune', 'emissive_core', {
    color: runeHex,
    roughness: 0.12,
    metalness: 0.15,
    emissive: runeHex,
    emissiveIntensity: nightMode ? 1.35 : 0.22,
    dayEmissive: runeHex,
    dayEmissiveIntensity: 0.22,
    nightEmissive: runeHex,
    nightEmissiveIntensity: 1.35,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.crypt_iron;
    const gHex = rHex(applied.accentColor, p.rune);
    if (matByName.mat_trap_stone) matByName.mat_trap_stone.color.set(p.stone);
    if (matByName.mat_trap_stone_dark) matByName.mat_trap_stone_dark.color.set(p.stoneDark);
    if (matByName.mat_trap_iron) matByName.mat_trap_iron.color.set(p.iron);
    if (matByName.mat_trap_steel) matByName.mat_trap_steel.color.set(p.steel);
    if (matByName.mat_trap_brass) matByName.mat_trap_brass.color.set(p.brass);
    if (matByName.mat_trap_wood) matByName.mat_trap_wood.color.set(p.wood);
    if (matByName.mat_trap_rune) {
      matByName.mat_trap_rune.color.set(gHex);
      setDayEmissive(matByName.mat_trap_rune, gHex, 0.22);
      setNightEmissive(matByName.mat_trap_rune, gHex, 1.35);
    }
  });

  // 1. Primary Stone Trap Plinth (true upward-opening hollow pit) + Stepped Base Skirt
  const plinthGeo = bakeConvexEdgeHighlight(
    makeRecessedPanel(L.plateW, L.plinthH, L.plateD, L.frameBorder, L.pitDepth, 0.020 * S, { upAxis: '+y' })
  );
  const plinthMesh = markNamedPart(makeMesh('trap_stone_plinth', plinthGeo, matStone));
  plinthMesh.position.set(0, L.plinthH * 0.5, 0);
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  const skirtGeo = bakeConvexEdgeHighlight(
    makeRoundedBox(L.plateW + 0.068 * S, L.skirtH, L.plateD + 0.068 * S, 0.018 * S, {
      segments: 2,
      smoothness: L.smoothness,
      taper: 0.94
    })
  );
  const skirtMesh = markNamedPart(makeMesh('trap_base_skirt', skirtGeo, matStoneDark));
  skirtMesh.position.set(0, L.skirtH * 0.5, 0);
  animGroup.add(skirtMesh);
  skirtGeo.dispose();

  const pitLinerGeo = makeRoundedBox(L.pitW - 0.016 * S, 0.016 * S, L.pitD - 0.016 * S, 0.005 * S, 1, 2.4);
  const pitLiner = makeMesh('trap_pit_liner', pitLinerGeo, matStoneDark);
  pitLiner.position.set(0, L.pitFloorY - 0.004 * S, 0);
  animGroup.add(pitLiner);
  pitLinerGeo.dispose();

  // 2. Heavy Iron Grate Frame, Cross-Bars (stepped in Y to prevent Z-fighting) & 9 Guide Collars
  const rimThick = 0.036 * S;
  const rimLenX = L.pitW + rimThick * 2;
  const rimBarXGeo = bakeConvexEdgeHighlight(makeRoundedBox(rimLenX, L.grateBarH, rimThick, 0.006 * S, 1, 2.6));
  const rimBarZGeo = bakeConvexEdgeHighlight(makeRoundedBox(rimThick, L.grateBarH - 0.006 * S, L.pitD, 0.006 * S, 1, 2.6));
  for (const [idx, sgn] of [-1, 1].entries()) {
    const rimF = makeMesh(`trap_grate_rim_z_${idx + 1}`, rimBarXGeo, matIron);
    rimF.position.set(0, L.grateBottomY + L.grateBarH * 0.5, sgn * (L.pitD * 0.5 + rimThick * 0.5));
    animGroup.add(rimF);

    const rimS = makeMesh(`trap_grate_rim_x_${idx + 1}`, rimBarZGeo, matIron);
    rimS.position.set(sgn * (L.pitW * 0.5 + rimThick * 0.5), L.grateBottomY + (L.grateBarH - 0.006 * S) * 0.5, 0);
    animGroup.add(rimS);
  }
  rimBarXGeo.dispose();
  rimBarZGeo.dispose();

  const innerBarXGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.pitW + 0.016 * S, L.grateBarH * 0.86, 0.030 * S, 0.005 * S, 1, 2.5));
  const innerBarZGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.030 * S, L.grateBarH * 0.64, L.pitD + 0.016 * S, 0.005 * S, 1, 2.5));
  for (const [bIdx, off] of [-L.gridStep * 0.5, L.gridStep * 0.5].entries()) {
    const barX = makeMesh(`trap_grate_bar_x_${bIdx + 1}`, innerBarXGeo, matIron);
    barX.position.set(0, L.grateBottomY + L.grateBarH * 0.48, off);
    animGroup.add(barX);

    const barZ = makeMesh(`trap_grate_bar_z_${bIdx + 1}`, innerBarZGeo, matIron);
    barZ.position.set(off, L.grateBottomY + L.grateBarH * 0.34, 0);
    animGroup.add(barZ);
  }
  innerBarXGeo.dispose();
  innerBarZGeo.dispose();

  // Machined guide collars framing each of the 9 spike slots + cross webs bridging to the grate
  const collarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [L.rCollarInner, 0],
    [L.rCollarOuter, 0],
    [L.rCollarOuter * 1.06, 0.008 * S],
    [L.rCollarOuter * 0.96, 0.022 * S],
    [L.rCollarInner, 0.022 * S],
    [L.rCollarInner, 0]
  ], 10));
  const collarWebGeo = makeRoundedBox(L.gridStep * 0.86, 0.010 * S, 0.016 * S, 0.003 * S, 1, 2.4);

  const gridOffsets = [-L.gridStep, 0, L.gridStep];
  for (let gx = 0; gx < 3; gx++) {
    for (let gz = 0; gz < 3; gz++) {
      const cx = gridOffsets[gx];
      const cz = gridOffsets[gz];
      const collar = makeMesh(`trap_spike_collar_${gx}_${gz}`, collarGeo, matBrass);
      collar.position.set(cx, L.grateBottomY + 0.002 * S, cz);
      animGroup.add(collar);
    }
    const web = makeMesh(`trap_collar_web_${gx + 1}`, collarWebGeo, matIron);
    web.rotation.y = Math.PI * 0.5;
    web.position.set(gridOffsets[gx], L.grateBottomY + 0.007 * S, 0);
    animGroup.add(web);
  }
  collarGeo.dispose();
  collarWebGeo.dispose();

  // 3. Corner Forged Iron Clamps, Chunky Brass Rivets & Front/Back Warning Keystones
  const clampGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, L.plinthH - L.skirtH + 0.020 * S, 0.11 * S, 0.014 * S, 1, 2.6));
  const rivetGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);
  const cornerOffX = L.plateW * 0.5 - 0.036 * S;
  const cornerOffZ = L.plateD * 0.5 - 0.036 * S;

  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
      const clampMesh = makeMesh(`trap_corner_clamp_${tag}`, clampGeo, matIron);
      clampMesh.position.set(sx * cornerOffX, L.skirtH + (L.plinthH - L.skirtH) * 0.5 + 0.004 * S, sz * cornerOffZ);
      animGroup.add(clampMesh);

      const rivetTop = makeMesh(`trap_corner_rivet_${tag}`, rivetGeo, matBrass);
      rivetTop.position.set(sx * (cornerOffX - 0.012 * S), L.plinthH + 0.014 * S, sz * (cornerOffZ - 0.012 * S));
      animGroup.add(rivetTop);
    }
  }
  clampGeo.dispose();

  // Cardinal side stone keystones & rivets (ensures front_34 & back_34 richness)
  const keystoneGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.085 * S, 0.048 * S], [0.085 * S, 0.048 * S], [0.068 * S, -0.048 * S], [-0.068 * S, -0.048 * S]],
    0.026 * S, 0.006 * S, { axis: 'z', cornerRadius: 0.006 * S, bevelSegments: 1 }
  ));
  const frontPlaque = markNamedPart(makeMesh('trap_front_keystone', keystoneGeo, matIron));
  frontPlaque.position.set(0, L.skirtH + (L.plinthH - L.skirtH) * 0.52, L.plateD * 0.5 + 0.008 * S);
  animGroup.add(frontPlaque);

  const backPlaque = makeMesh('trap_back_keystone', keystoneGeo, matIron);
  backPlaque.rotation.y = Math.PI;
  backPlaque.position.set(0, L.skirtH + (L.plinthH - L.skirtH) * 0.52, -(L.plateD * 0.5 + 0.008 * S));
  animGroup.add(backPlaque);
  keystoneGeo.dispose();

  const backCoreGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.024 * S, 0)));
  const backCoreGem = makeMesh('trap_back_indicator_gem', backCoreGemGeo, matRune, false);
  backCoreGem.position.set(0, L.skirtH + (L.plinthH - L.skirtH) * 0.52, -(L.plateD * 0.5 + 0.026 * S));
  animGroup.add(backCoreGem);
  backCoreGemGeo.dispose();

  // Left (-X) asymmetric iron pull-ring & anchor plate
  const anchorPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.028 * S, 0.095 * S, 0.14 * S, 0.008 * S, 1, 2.6));
  const anchorPlate = makeMesh('trap_anchor_plate_r', anchorPlateGeo, matIron);
  anchorPlate.position.set(-(L.plateW * 0.5 + 0.008 * S), L.plinthH * 0.56, 0);
  animGroup.add(anchorPlate);
  anchorPlateGeo.dispose();

  const pullRingGeo = new THREE.TorusGeometry(0.048 * S, 0.011 * S, 8, 14);
  const pullRing = markNamedPart(makeMesh('trap_anchor_ring_r', pullRingGeo, matBrass));
  pullRing.rotation.y = Math.PI * 0.5;
  pullRing.rotation.x = 0.28;
  pullRing.position.set(-(L.plateW * 0.5 + 0.032 * S), L.plinthH * 0.48, 0);
  animGroup.add(pullRing);
  pullRingGeo.dispose();

  // 4. Front Hazard Rune Canvas Decal mounted on unobstructed front keystone
  const matHazardDecal = makeCanvasDecal('mat_trap_hazard_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#252A33';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#D4A24C';
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.5, 22);
    ctx2d.lineTo(w * 0.66, h - 24);
    ctx2d.lineTo(w * 0.34, h - 24);
    ctx2d.closePath();
    ctx2d.fill();
    ctx2d.fillStyle = '#252A33';
    ctx2d.fillRect(w * 0.47, 46, w * 0.06, 36);
    ctx2d.fillRect(w * 0.47, 90, w * 0.06, 12);
    ctx2d.fillStyle = '#E8D5B0';
    ctx2d.font = 'bold 20px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('TRAP', w * 0.18, h * 0.58, w * 0.22);
    ctx2d.fillText('WARD', w * 0.82, h * 0.58, w * 0.22);
  }, { width: 256, height: 128, roughness: 0.36, metalness: 0.22 });

  mountSurfaceDecal('trap_front_warning_decal', frontPlaque, matHazardDecal, [0.125 * S, 0.062 * S], {
    face: '+z',
    surfaceOffset: 0.0045 * S,
    conformToSurface: 'auto',
    parent: animGroup
  });

  // 5. Optional Warning Rune Pylons & Tension Struts (hasWarningRunes structure knob)
  if (hasWarningRunes) {
    const pylonBaseGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
      [0, 0],
      [0.050 * S, 0],
      [0.044 * S, 0.048 * S],
      [0.032 * S, 0.068 * S],
      [0, 0.068 * S]
    ], 6)));
    const runeCrystalGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.028 * S, 0)));
    const runeStripGeo = makeRoundedBox(L.pitW * 0.36, 0.010 * S, 0.020 * S, 0.003 * S, 1, 2.2);

    for (const sx of [-1, 1]) {
      for (const sz of [-1, 1]) {
        const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
        const px = sx * (L.plateW * 0.5 - L.frameBorder * 0.46);
        const pz = sz * (L.plateD * 0.5 - L.frameBorder * 0.46);

        const pylon = makeMesh(`trap_rune_pylon_${tag}`, pylonBaseGeo, matStoneDark);
        pylon.position.set(px, L.plinthH - 0.006 * S, pz);
        pylon.rotation.y = (rand() - 0.5) * 0.12;
        animGroup.add(pylon);

        const crystal = makeMesh(`trap_rune_crystal_${tag}`, runeCrystalGeo, matRune, false);
        crystal.position.set(px, L.plinthH + 0.072 * S, pz);
        crystal.scale.set(0.9, 1.35, 0.9);
        animGroup.add(crystal);
      }
    }

    for (const [sIdx, sz] of [-1, 1].entries()) {
      const strip = makeMesh(`trap_rune_strip_${sIdx + 1}`, runeStripGeo, matRune, false);
      strip.position.set(0, L.plinthH + 0.002 * S, sz * (L.plateD * 0.5 - L.frameBorder * 0.48));
      animGroup.add(strip);
    }

    makeStrutBetween(
      'trap_tension_chain_f',
      [L.plateW * 0.5 - 0.02 * S, L.plinthH * 0.65, L.plateD * 0.34],
      [L.leverX - 0.01 * S, L.leverY + 0.02 * S, L.leverZ + 0.05 * S],
      [0.010 * S, 0.010 * S],
      matBrass,
      { embed: 0.015 * S, radialSeg: 8, parent: animGroup }
    );

    pylonBaseGeo.dispose();
    runeCrystalGeo.dispose();
    runeStripGeo.dispose();
  } else {
    const boltCapGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, 0],
      [0.032 * S, 0],
      [0.028 * S, 0.020 * S],
      [0, 0.020 * S]
    ], 6));
    for (const sx of [-1, 1]) {
      for (const sz of [-1, 1]) {
        const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
        const bolt = makeMesh(`trap_flush_bolt_${tag}`, boltCapGeo, matIron);
        bolt.position.set(
          sx * (L.plateW * 0.5 - L.frameBorder * 0.48),
          L.plinthH - 0.002 * S,
          sz * (L.plateD * 0.5 - L.frameBorder * 0.48)
        );
        animGroup.add(bolt);
      }
    }
    boltCapGeo.dispose();
  }
  rivetGeo.dispose();

  // 6. Articulated Prismatic Spike Carriage (`spikes_pivot`)
  const spikesPivot = markNamedPart(mountPivotAtLocal('spikes_pivot', animGroup, [0, L.carriageRestY, 0], {
    role: 'spike_carriage_slide',
    kind: 'prismatic_slide',
    axes: ['y'],
    slideAxis: [0, 1, 0],
    limitsMeters: { y: [0, L.maxStroke] },
    defaultOpenRatio: triggered
  }));
  const spikesOffset = makeOffsetGroup(spikesPivot, 'spikes_slide_offset', {
    rot: [0, 0, 0],
    pos: [0, triggered * L.maxStroke, 0]
  });

  const carriageGeo = bakeConvexEdgeHighlight(
    makeRoundedBox(L.pitW - 0.036 * S, L.carriageH, L.pitD - 0.036 * S, 0.006 * S, 1, 2.5)
  );
  const carriageMesh = markNamedPart(makeMesh('trap_spike_carriage', carriageGeo, matIron));
  spikesOffset.add(carriageMesh);
  carriageGeo.dispose();

  const spikeBaseCollarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [L.rSpikeBase * 1.18, 0],
    [L.rSpikeBase * 1.08, 0.028 * S],
    [L.rSpikeBase * 0.92, 0.040 * S],
    [0, 0.040 * S]
  ], 8));

  const spikeBladeGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
    [0, 0],
    [L.rSpikeBase * 0.94, 0],
    [L.rSpikeBase * 0.80, L.spikeH * 0.30],
    [L.rSpikeBase * 0.46, L.spikeH * 0.72],
    [0.003 * S, L.spikeH],
    [0, L.spikeH]
  ], 4)));

  const guideRodGeo = new THREE.CylinderGeometry(L.rGuideRod, L.rGuideRod, L.pitDepth * 0.88, 8);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const rod = makeMesh(`trap_guide_rod_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, guideRodGeo, matBrass);
      rod.position.set(sx * (L.pitW * 0.42), L.pitFloorY + L.pitDepth * 0.44, sz * (L.pitD * 0.42));
      animGroup.add(rod);
    }
  }
  guideRodGeo.dispose();

  for (let gx = 0; gx < 3; gx++) {
    for (let gz = 0; gz < 3; gz++) {
      const cx = gridOffsets[gx];
      const cz = gridOffsets[gz];
      const tiltX = (rand() - 0.5) * 0.035;
      const tiltZ = (rand() - 0.5) * 0.035;

      const sCollar = makeMesh(`trap_spike_base_${gx}_${gz}`, spikeBaseCollarGeo, matIron);
      sCollar.position.set(cx, L.carriageH * 0.5 - 0.004 * S, cz);
      spikesOffset.add(sCollar);

      const spike = makeMesh(`trap_spike_blade_${gx}_${gz}`, spikeBladeGeo, matSteel);
      spike.position.set(cx, L.carriageH * 0.5 + 0.024 * S, cz);
      spike.rotation.set(tiltX, Math.PI * 0.25, tiltZ);
      spikesOffset.add(spike);
    }
  }
  spikeBaseCollarGeo.dispose();
  spikeBladeGeo.dispose();

  // 7. Side Ratchet Housing & Articulated Arming/Trigger Lever (`lever_pivot`)
  const housingGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.14 * S, 0.18 * S, 0.014 * S, 2, 2.5));
  const housingMesh = markNamedPart(makeMesh('trap_lever_housing', housingGeo, matIron));
  housingMesh.position.set(L.plateW * 0.5 + 0.034 * S, L.leverY, L.leverZ);
  animGroup.add(housingMesh);
  housingGeo.dispose();

  const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [L.leverX + 0.026 * S, L.leverY + 0.015 * S, L.leverZ], {
    role: 'trigger_lever',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-40, 40] },
    defaultOpenRatio: triggered
  }));
  const leverOffset = makeOffsetGroup(leverPivot, 'lever_arm_offset', {
    rot: [(triggered - 0.5) * 1.15, 0, 0]
  });

  const hubGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, -0.022 * S],
    [0.038 * S, -0.022 * S],
    [0.042 * S, 0],
    [0.034 * S, 0.022 * S],
    [0, 0.022 * S]
  ], 10));
  const leverHub = makeMesh('trap_lever_hub', hubGeo, matBrass);
  leverHub.rotation.z = -Math.PI * 0.5;
  leverOffset.add(leverHub);
  hubGeo.dispose();

  makeStrutBetween(
    'trap_lever_shaft',
    [0, 0, 0],
    [0.014 * S, 0.23 * S, 0],
    [0.016 * S, 0.012 * S],
    matIron,
    { embed: 0.012 * S, radialSeg: 8, parent: leverOffset }
  );

  const handleGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [0.022 * S, 0.008 * S],
    [0.026 * S, 0.045 * S],
    [0.022 * S, 0.088 * S],
    [0, 0.096 * S]
  ], 10));
  const leverHandle = markNamedPart(makeMesh('trap_lever_handle', handleGeo, matWood));
  leverHandle.position.set(0.014 * S, 0.215 * S, 0);
  leverOffset.add(leverHandle);
  handleGeo.dispose();

  const leverPommelGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.022 * S, 0)));
  const leverPommel = makeMesh('trap_lever_pommel', leverPommelGeo, matRune, false);
  leverPommel.position.set(0.014 * S, 0.318 * S, 0);
  leverOffset.add(leverPommel);
  leverPommelGeo.dispose();

  // 8. Standard Sockets & Analytical Colliders
  addSocket('top_stack', animGroup, [0, L.grateTopY, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('interior_socket', spikesOffset, [0, L.carriageH * 0.5 + L.spikeH * 0.6, 0], [0, 0, 0], {
    accepts: ['vfx_status', 'pickup']
  });

  addAutoCollider(plinthMesh, {
    name: 'col_trap_plinth',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(spikesOffset, {
    name: 'col_trap_spikes',
    type: 'box',
    parentNode: spikesPivot,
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