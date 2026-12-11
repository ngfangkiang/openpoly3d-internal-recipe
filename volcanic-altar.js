// Asset: volcanic_altar | Pack: volcanic_lava | OpenPoly3D V1.0 Recipe
// Archetype: nature_structure | Rig: static_diorama | Pivot: bottom-center

export const meta = {
  id: 'volcanic_altar',
  name: 'Volcanic Altar',
  pack: 'volcanic_lava',
  archetype: 'nature_structure',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 2.1,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'ritual_shrine', 'night_glow', 'equippable_sockets'],
  sceneTags: ['volcanic', 'altar', 'lava', 'obsidian', 'shrine', 'ritual', 'fantasy', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    front_entry: 'Front ceremonial stair approach for rituals, offerings, or ground VFX',
    roof_mount: 'Upper volcanic arch crown for flame beacons or floating status VFX',
    altar_offering: 'Center altar cradle for placing sacred relics, tomes, or weapons'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'obsidian_magma',
      options: ['obsidian_magma', 'ash_ember', 'sulfur_basalt']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    plinthWidth: {
      type: 'number',
      group: 'proportion',
      default: 3.4,
      min: 2.8,
      max: 4.2,
      step: 0.2
    },
    pillarCount: {
      type: 'number',
      group: 'structure',
      default: 4,
      min: 2,
      max: 6,
      step: 2
    },
    hasRitualBraziers: {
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
      min: 0.8,
      max: 1.25,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Obsidian Magma Shrine',
      values: { colorway: 'obsidian_magma', accentColor: '', plinthWidth: 3.4, pillarCount: 4, hasRitualBraziers: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Small Ash Cairn',
      values: { colorway: 'ash_ember', accentColor: '', plinthWidth: 2.8, pillarCount: 2, hasRitualBraziers: false, nightMode: false, scale: 0.8 }
    },
    grand_max: {
      label: 'Grand Caldera Sanctum',
      values: { colorway: 'obsidian_magma', accentColor: '', plinthWidth: 4.2, pillarCount: 6, hasRitualBraziers: true, nightMode: false, scale: 1.2 }
    },
    night_or_state: {
      label: 'Erupting Sulfur Altar',
      values: { colorway: 'sulfur_basalt', accentColor: '#FF5A1F', plinthWidth: 3.6, pillarCount: 4, hasRitualBraziers: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Six-Pillar Ember Ring',
      values: { colorway: 'ash_ember', accentColor: '#FF3B6B', plinthWidth: 3.8, pillarCount: 6, hasRitualBraziers: false, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'obsidian_brazier_stand',
    'basalt_lava_arch',
    'volcanic_crystal_cluster',
    'magma_forge_anvil'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, clampInt, pick, resolveHex, strictLayout,
    inferWorldTerrainRoleProfile, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
    makeLatheProfile, makeTaperedTube, makeSmoothBlob, makeImplicitBlob,
    makeStrutBetween, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
    registerStyleUpdater, registerMaterialEffect, markNamedPart,
    addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['obsidian_magma', 'ash_ember', 'sulfur_basalt'], 'obsidian_magma');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const plinthWidth = clamp(options.plinthWidth, 2.8, 4.2, 3.4);
  const rawPillars = clampInt(options.pillarCount, 2, 6, 4);
  const pillarCount = rawPillars % 2 === 0 ? rawPillars : Math.max(2, rawPillars - 1);
  const hasRitualBraziers = options.hasRitualBraziers !== undefined ? Boolean(options.hasRitualBraziers) : true;
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.8, 1.25, 1.0);

  setAppliedOptions({
    colorway, accentColor, plinthWidth, pillarCount, hasRitualBraziers, nightMode, scale: S
  });

  const roleProfile = inferWorldTerrainRoleProfile({
    id: meta.id, name: meta.name, pack: meta.pack,
    archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
  });

  const PALETTES = {
    obsidian_magma: { basalt: '#3D3B44', ash: '#5A5560', obsidian: '#25242E', bronze: '#B57F3E', cloth: '#9E2B38', magma: '#FF6B1A' },
    ash_ember:      { basalt: '#4E4A4B', ash: '#6E6868', obsidian: '#2E2B2F', bronze: '#9E7850', cloth: '#7A303E', magma: '#FF8C24' },
    sulfur_basalt:  { basalt: '#43463E', ash: '#636858', obsidian: '#262B24', bronze: '#C49A38', cloth: '#8C4A22', magma: '#FFB822' }
  };
  const pal = PALETTES[colorway] || PALETTES.obsidian_magma;
  const magmaHex = resolveHex(accentColor, pal.magma);

  const plinthW = plinthWidth * S;
  const plinthD = plinthWidth * 0.94 * S;
  const baseH = 0.28 * S;
  const daisW = plinthW * 0.78;
  const daisD = plinthD * 0.76;
  const daisH = 0.24 * S;
  const daisTopY = baseH + daisH - 0.02 * S;
  const altarW = 1.28 * S;
  const altarD = 0.86 * S;
  const altarH = 0.82 * S;
  const slabH = 0.16 * S;
  const slabTopY = daisTopY + altarH + slabH - 0.03 * S;
  const pillarH = 2.05 * S;
  const archTopY = daisTopY + pillarH + 0.44 * S;
  const coreY = slabTopY + 0.44 * S;

  const L = strictLayout({
    S, plinthW, plinthD, baseH, daisW, daisD, daisH, daisTopY,
    altarW, altarD, altarH, slabH, slabTopY, pillarH, archTopY, coreY,
    pillarCount, hasRitualBraziers: hasRitualBraziers ? 1 : 0,
    smooth: roleProfile.smoothness || 2.4
  });

  const matBasalt = makeMat('mat_altar_basalt', 'stone_mineral', {
    color: pal.basalt, roughness: 0.88, metalness: 0.02,
    microKind: 'stone', weathering: 'subtle', aoBottom: 0.56
  });
  const matAsh = makeMat('mat_altar_ash', 'primary_surface', {
    color: pal.ash, roughness: 0.84, metalness: 0.02,
    microKind: 'stone', weathering: 'subtle'
  });
  const matObsidian = makeMat('mat_altar_obsidian', 'stone_mineral', {
    color: pal.obsidian, roughness: 0.34, metalness: 0.14, hdrMetalness: 0.28
  });
  const matBronze = makeMat('mat_altar_bronze', 'metal_hardware', {
    color: pal.bronze, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.90
  });
  const matCloth = makeMat('mat_altar_cloth', 'cloth_accent', {
    color: pal.cloth, roughness: 0.78, metalness: 0.02, microKind: 'cloth_fold'
  });
  const matMagma = makeMat('mat_altar_magma', 'emissive_core', {
    color: magmaHex, roughness: 0.16, metalness: 0.06,
    emissive: magmaHex, emissiveIntensity: nightMode ? 1.55 : 0.38,
    dayEmissive: magmaHex, dayEmissiveIntensity: 0.38,
    nightEmissive: magmaHex, nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });
  registerMaterialEffect(matMagma, { pulseHz: 0.55, pulseAmpRange: [0.82, 1.18] });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.obsidian_magma;
    const mHex = rHex(applied.accentColor, p.magma);
    if (matByName.mat_altar_basalt) matByName.mat_altar_basalt.color.set(p.basalt);
    if (matByName.mat_altar_ash) matByName.mat_altar_ash.color.set(p.ash);
    if (matByName.mat_altar_obsidian) matByName.mat_altar_obsidian.color.set(p.obsidian);
    if (matByName.mat_altar_bronze) matByName.mat_altar_bronze.color.set(p.bronze);
    if (matByName.mat_altar_cloth) matByName.mat_altar_cloth.color.set(p.cloth);
    if (matByName.mat_altar_magma) {
      matByName.mat_altar_magma.color.set(mHex);
      setDayEmissive(matByName.mat_altar_magma, mHex, 0.38);
      setNightEmissive(matByName.mat_altar_magma, mHex, 1.55);
    }
  });

  // --- 1. Stepped Volcanic Plinth, Dais & Front Ceremonial Stairs ---
  const plinthGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.plinthW, L.baseH, L.plinthD, 0.08 * S, 2, 2.45, 0.96));
  const plinthMesh = markNamedPart(makeMesh('altar_plinth_base', plinthGeo, matBasalt));
  plinthMesh.position.set(0, L.baseH * 0.5, 0);
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  const daisGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.daisW, L.daisH, L.daisD, 0.06 * S, 2, 2.45, 0.94));
  const daisMesh = markNamedPart(makeMesh('altar_dais_upper', daisGeo, matAsh));
  daisMesh.position.set(0, L.baseH - 0.02 * S + L.daisH * 0.5, -0.06 * S);
  animGroup.add(daisMesh);
  daisGeo.dispose();

  const stairW = 1.18 * S;
  const stairStartZ = L.daisD * 0.5 - 0.06 * S;
  const stairAvailD = Math.max(0.28 * S, L.plinthD * 0.5 - stairStartZ - 0.06 * S);
  for (let i = 0; i < 3; i++) {
    const stepH = (L.daisH / 3) * (3 - i);
    const stepD = stairAvailD * (0.42 + i * 0.28);
    const stepW = stairW - i * 0.03 * S;
    const stepGeo = bakeConvexEdgeHighlight(makeRoundedBox(stepW, stepH, stepD, 0.022 * S, 1, 2.5));
    const stepMesh = makeMesh(`altar_stair_${i + 1}`, stepGeo, i % 2 === 0 ? matBasalt : matAsh);
    stepMesh.position.set(0, L.baseH - 0.015 * S + stepH * 0.5, stairStartZ + stepD * 0.5 - 0.02 * S);
    animGroup.add(stepMesh);
    stepGeo.dispose();
  }

  const cheekGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.16 * S, L.daisH + 0.08 * S, stairAvailD + 0.14 * S, 0.028 * S, 1, 2.5));
  for (const sx of [-1, 1]) {
    const cheek = makeMesh(`altar_stair_cheek_${sx > 0 ? 'l' : 'r'}`, cheekGeo, matObsidian);
    cheek.position.set(sx * (stairW * 0.5 + 0.09 * S), L.baseH + (L.daisH + 0.06 * S) * 0.5 - 0.02 * S, stairStartZ + stairAvailD * 0.48);
    animGroup.add(cheek);
  }
  cheekGeo.dispose();

  // Molten magma channels inlaid cleanly proud of dais top
  const chanXGeo = makeRoundedBox(L.daisW * 0.84, 0.026 * S, 0.075 * S, 0.008 * S, 1, 2.4);
  const chanX = makeMesh('magma_channel_x', chanXGeo, matMagma, false);
  chanX.position.set(0, L.daisTopY + 0.008 * S, -0.06 * S);
  animGroup.add(chanX);
  chanXGeo.dispose();

  const chanZGeo = makeRoundedBox(0.075 * S, 0.026 * S, L.daisD * 0.82, 0.008 * S, 1, 2.4);
  const chanZ = makeMesh('magma_channel_z', chanZGeo, matMagma, false);
  chanZ.position.set(0, L.daisTopY + 0.011 * S, -0.06 * S);
  animGroup.add(chanZ);
  chanZGeo.dispose();

  const rRingBasin = Math.min(L.daisW, L.daisD) * 0.36;
  const ringGeo = new THREE.TorusGeometry(rRingBasin, 0.032 * S, 8, 28);
  const ringMesh = makeMesh('magma_ring_inlay', ringGeo, matMagma, false);
  ringMesh.rotation.x = Math.PI * 0.5;
  ringMesh.position.set(0, L.daisTopY + 0.012 * S, -0.06 * S);
  animGroup.add(ringMesh);
  ringGeo.dispose();

  // --- 2. Central Hero Volcanic Altar Pedestal, Slab & Ritual Cradle ---
  const altarZ = -0.04 * S;
  const altarFootGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.altarW + 0.16 * S, 0.14 * S, L.altarD + 0.16 * S, 0.03 * S, 2, 2.45));
  const altarFoot = makeMesh('altar_pedestal_foot', altarFootGeo, matObsidian);
  altarFoot.position.set(0, L.daisTopY + 0.06 * S, altarZ);
  animGroup.add(altarFoot);
  altarFootGeo.dispose();

  const altarBodyGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.altarW, L.altarH, L.altarD, 0.055 * S, 2, 2.4, 0.88));
  const altarBody = markNamedPart(makeMesh('altar_pedestal_body', altarBodyGeo, matBasalt));
  altarBody.position.set(0, L.daisTopY + L.altarH * 0.5 + 0.02 * S, altarZ);
  animGroup.add(altarBody);
  altarBodyGeo.dispose();

  // Front recessed volcanic rune plaque
  const frontRecessGeo = makeRecessedPanel(L.altarW * 0.66, L.altarH * 0.56, 0.12 * S, 0.065 * S, 0.06 * S, 0.016 * S, { upAxis: '+z' });
  const frontRecess = markNamedPart(makeMesh('altar_front_plaque', frontRecessGeo, matObsidian));
  frontRecess.position.set(0, L.daisTopY + L.altarH * 0.52, altarZ + L.altarD * 0.46 + 0.025 * S);
  animGroup.add(frontRecess);
  frontRecessGeo.dispose();

  const matRuneDecal = makeCanvasDecal('mat_altar_rune_decal', (ctx2d, w, h) => {
    drawCivilizationMotif(ctx2d, w, h, 'arid_hieroglyph', {
      bgColor: '#25242E', primaryColor: pal.bronze, accentColor: magmaHex
    });
    ctx2d.strokeStyle = magmaHex;
    ctx2d.lineWidth = 10;
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.5, h * 0.22);
    ctx2d.lineTo(w * 0.72, h * 0.74);
    ctx2d.lineTo(w * 0.28, h * 0.74);
    ctx2d.closePath();
    ctx2d.stroke();
  }, {
    width: 512, height: 512, roughness: 0.36, metalness: 0.2,
    dayEmissive: magmaHex, dayEmissiveIntensity: 0.14,
    nightEmissive: magmaHex, nightEmissiveIntensity: 0.85, nightUseAccent: true
  });
  mountSurfaceDecal('altar_front_rune_decal', frontRecess, matRuneDecal, [L.altarW * 0.46, L.altarH * 0.36], {
    face: '+z', insideRecess: true, recessDepth: 0.055 * S, surfaceOffset: 0.005 * S, parent: animGroup
  });

  // Back recessed relief for back_34 visual interest
  const backRecessGeo = makeRecessedPanel(L.altarW * 0.58, L.altarH * 0.48, 0.11 * S, 0.06 * S, 0.055 * S, 0.014 * S, { upAxis: '-z' });
  const backRecess = makeMesh('altar_back_relief', backRecessGeo, matObsidian);
  backRecess.position.set(0, L.daisTopY + L.altarH * 0.52, altarZ - L.altarD * 0.46 - 0.022 * S);
  animGroup.add(backRecess);
  backRecessGeo.dispose();

  const slabGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.altarW + 0.26 * S, L.slabH, L.altarD + 0.24 * S, 0.042 * S, 2, 2.35, 1.04));
  const slabMesh = markNamedPart(makeMesh('altar_table_slab', slabGeo, matObsidian));
  slabMesh.position.set(0, L.daisTopY + L.altarH + L.slabH * 0.5 - 0.02 * S, altarZ);
  animGroup.add(slabMesh);
  slabGeo.dispose();

  // Bronze corner clasps & chunky 1.5x rivets on altar slab
  const claspGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, L.slabH + 0.03 * S, 0.14 * S, 0.022 * S, 1, 2.6));
  const rivetGeo = new THREE.SphereGeometry(0.024 * S, 8, 6);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const cx = sx * (L.altarW * 0.5 + 0.09 * S);
      const cz = altarZ + sz * (L.altarD * 0.5 + 0.08 * S);
      const clasp = makeMesh(`altar_clasp_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, claspGeo, matBronze);
      clasp.position.set(cx, L.slabTopY - L.slabH * 0.5, cz);
      animGroup.add(clasp);

      const rivet = makeMesh(`altar_rivet_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, rivetGeo, matBronze);
      rivet.position.set(cx, L.slabTopY + 0.018 * S, cz);
      animGroup.add(rivet);
    }
  }
  claspGeo.dispose();
  rivetGeo.dispose();

  // Ceremonial draped runner cloth (front & back overhang, cleanly offset proud of slab)
  const runnerTopGeo = makeRoundedBox(0.42 * S, 0.026 * S, L.altarD + 0.29 * S, 0.008 * S, 1, 2.4);
  const runnerTop = makeMesh('altar_runner_top', runnerTopGeo, matCloth);
  runnerTop.position.set(0, L.slabTopY + 0.012 * S, altarZ);
  animGroup.add(runnerTop);
  runnerTopGeo.dispose();

  const runnerDrapeGeo = makeBeveledExtrude(
    [[-0.20 * S, 0], [0.20 * S, 0], [0.18 * S, -0.34 * S], [0, -0.46 * S], [-0.18 * S, -0.34 * S]],
    0.024 * S, 0.006 * S, { axis: 'z', cornerRadius: 0.014 * S, bevelSegments: 1 }
  );
  for (const sz of [1, -1]) {
    const drape = makeMesh(`altar_runner_${sz > 0 ? 'front' : 'back'}`, runnerDrapeGeo, matCloth);
    drape.position.set(0, L.slabTopY - 0.005 * S, altarZ + sz * (L.altarD * 0.5 + 0.145 * S));
    animGroup.add(drape);
  }
  runnerDrapeGeo.dispose();

  // Central bronze basin & 4 curved ritual prongs cradling the floating magma crystal
  const rBasin = 0.28 * S;
  const basinGeo = makeLatheProfile([
    [0, 0], [rBasin * 0.72, 0], [rBasin * 0.96, 0.05 * S],
    [rBasin, 0.12 * S], [rBasin * 0.84, 0.13 * S], [rBasin * 0.66, 0.05 * S], [0, 0.045 * S]
  ], 18);
  const basinMesh = markNamedPart(makeMesh('altar_core_basin', basinGeo, matBronze));
  basinMesh.position.set(0, L.slabTopY + 0.01 * S, altarZ);
  animGroup.add(basinMesh);
  basinGeo.dispose();

  const poolGeo = makeLatheProfile([
    [0, 0], [rBasin * 0.74, 0], [rBasin * 0.72, 0.04 * S], [0, 0.055 * S]
  ], 14);
  const poolMesh = makeMesh('altar_magma_pool', poolGeo, matMagma, false);
  poolMesh.position.set(0, L.slabTopY + 0.055 * S, altarZ);
  animGroup.add(poolMesh);
  poolGeo.dispose();

  for (let p = 0; p < 4; p++) {
    const ang = (p * Math.PI * 0.5) + Math.PI * 0.25;
    const ca = Math.cos(ang), sa = Math.sin(ang);
    const prongGeo = makeTaperedTube([
      [ca * rBasin * 0.82, L.slabTopY + 0.06 * S, altarZ + sa * rBasin * 0.82],
      [ca * rBasin * 1.18, L.slabTopY + 0.26 * S, altarZ + sa * rBasin * 1.18],
      [ca * rBasin * 0.92, L.slabTopY + 0.50 * S, altarZ + sa * rBasin * 0.92]
    ], [0.032 * S, 0.026 * S, 0.012 * S], 10, 7);
    animGroup.add(makeMesh(`altar_cradle_prong_${p + 1}`, prongGeo, matBronze));
    prongGeo.dispose();
  }

  // Standard energy core pivot (zeroed rest pose, idle spin/bob contract)
  const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.coreY, altarZ], {
    role: 'energy_core',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-360, 360] },
    idleMotion: { spinRpm: 14, spinAxis: 'y', bobAmpMeters: 0.025, bobHz: 0.75 }
  }));
  const rCore = 0.16 * S;
  const crystalGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(rCore, 0)));
  crystalGeo.scale(0.85, 1.48, 0.85);
  const crystalMesh = markNamedPart(makeMesh('altar_core_crystal', crystalGeo, matMagma, false));
  crystalMesh.userData.allowFloat = true;
  corePivot.add(crystalMesh);
  crystalGeo.dispose();

  const coreBandGeo = new THREE.TorusGeometry(rCore * 1.18, 0.018 * S, 7, 18);
  const coreBand = makeMesh('altar_core_ring', coreBandGeo, matBronze, false);
  coreBand.rotation.x = Math.PI * 0.36;
  coreBand.userData.allowFloat = true;
  corePivot.add(coreBand);
  coreBandGeo.dispose();

  // --- 3. Semicircular Basalt Obelisk Pillars & Rear Horned Arch (Structure Knob) ---
  const rArcX = Math.min(L.plinthW * 0.40, L.daisW * 0.48);
  const rArcZ = Math.min(L.plinthD * 0.39, L.daisD * 0.47);
  const rearTopCoords = [];

  for (let i = 0; i < L.pillarCount; i++) {
    const frac = L.pillarCount === 2 ? (i === 0 ? 0.35 : 0.65) : (i / (L.pillarCount - 1));
    const theta = Math.PI * (0.14 + frac * 0.72); // Rear horseshoe arc in -Z
    const px = Math.cos(theta) * rArcX;
    const pz = -Math.sin(theta) * rArcZ - 0.04 * S;
    const isRearPair = (L.pillarCount === 2) || (i === L.pillarCount / 2 - 1) || (i === L.pillarCount / 2);
    const curH = isRearPair ? L.pillarH : L.pillarH * 0.76;
    const rPillar = (isRearPair ? 0.24 : 0.20) * S;

    const pFootGeo = bakeConvexEdgeHighlight(makeRoundedBox(rPillar * 2.25, 0.18 * S, rPillar * 2.25, 0.03 * S, 1, 2.5));
    const pFoot = makeMesh(`altar_pillar_foot_${i + 1}`, pFootGeo, matObsidian);
    pFoot.position.set(px, L.daisTopY + 0.07 * S, pz);
    animGroup.add(pFoot);
    pFootGeo.dispose();

    const pShaftGeo = bakeConvexEdgeHighlight(makeRoundedBox(rPillar * 1.75, curH, rPillar * 1.75, 0.045 * S, 2, 2.4, 0.76));
    const pShaft = markNamedPart(makeMesh(`altar_pillar_shaft_${i + 1}`, pShaftGeo, matBasalt));
    pShaft.position.set(px, L.daisTopY + 0.12 * S + curH * 0.5, pz);
    pShaft.rotation.set((rand() - 0.5) * 0.04, theta + Math.PI * 0.5, (rand() - 0.5) * 0.04);
    animGroup.add(pShaft);
    pShaftGeo.dispose();

    const pBandGeo = bakeConvexEdgeHighlight(makeRoundedBox(rPillar * 1.62, 0.12 * S, rPillar * 1.62, 0.02 * S, 1, 2.5));
    const pBand = makeMesh(`altar_pillar_collar_${i + 1}`, pBandGeo, matBronze);
    pBand.position.set(px, L.daisTopY + curH * 0.74, pz);
    pBand.rotation.y = theta + Math.PI * 0.5;
    animGroup.add(pBand);
    pBandGeo.dispose();

    const pGlowGeo = makeRoundedBox(rPillar * 1.48, 0.08 * S, rPillar * 1.48, 0.015 * S, 1, 2.4);
    const pGlow = makeMesh(`altar_pillar_rune_${i + 1}`, pGlowGeo, matMagma, false);
    pGlow.position.set(px, L.daisTopY + curH * 0.85, pz);
    pGlow.rotation.y = theta + Math.PI * 0.5;
    animGroup.add(pGlow);
    pGlowGeo.dispose();

    const pCapGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
      [0, 0], [rPillar * 1.05, 0], [rPillar * 0.92, 0.12 * S], [rPillar * 0.25, 0.34 * S], [0, 0.38 * S]
    ], 6)));
    const pCap = makeMesh(`altar_pillar_cap_${i + 1}`, pCapGeo, matObsidian);
    pCap.position.set(px, L.daisTopY + curH + 0.08 * S, pz);
    animGroup.add(pCap);
    pCapGeo.dispose();

    if (isRearPair) {
      rearTopCoords.push([px, L.daisTopY + curH + 0.06 * S, pz]);
    }
  }

  // Rear horned obsidian arch bridging the two central rear pillars + hanging bronze censer
  if (rearTopCoords.length >= 2) {
    const [pL, pR] = rearTopCoords;
    const midX = (pL[0] + pR[0]) * 0.5;
    const midZ = (pL[2] + pR[2]) * 0.5;
    const archY = Math.max(pL[1], pR[1]) + 0.34 * S;

    const archGeo = makeTaperedTube([
      [pL[0], pL[1] - 0.10 * S, pL[2]],
      [pL[0] * 0.55, archY - 0.04 * S, midZ],
      [midX, archY + 0.10 * S, midZ],
      [pR[0] * 0.55, archY - 0.04 * S, midZ],
      [pR[0], pR[1] - 0.10 * S, pR[2]]
    ], [0.16 * S, 0.19 * S, 0.22 * S, 0.19 * S, 0.16 * S], 16, 8);
    const archMesh = markNamedPart(makeMesh('altar_rear_arch', archGeo, matObsidian));
    animGroup.add(archMesh);
    archGeo.dispose();

    // Keystone emblem & hanging censer bridged by iron chain
    const keystoneGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.32 * S, 0.36 * S, 0.28 * S, 0.035 * S, 1, 2.4, 1.12));
    const keystone = makeMesh('altar_arch_keystone', keystoneGeo, matBronze);
    keystone.position.set(midX, archY + 0.08 * S, midZ);
    animGroup.add(keystone);
    keystoneGeo.dispose();

    const censerY = archY - 0.44 * S;
    makeStrutBetween('altar_censer_chain', [midX, archY - 0.04 * S, midZ], [midX, censerY + 0.08 * S, midZ], 0.018 * S, matBronze, { parent: animGroup, embed: 0.02 * S });
    const censerGeo = makeLatheProfile([
      [0, 0], [0.06 * S, 0.02 * S], [0.13 * S, 0.10 * S], [0.11 * S, 0.18 * S], [0, 0.22 * S]
    ], 12);
    const censer = makeMesh('altar_hanging_censer', censerGeo, matBronze);
    censer.position.set(midX, censerY - 0.10 * S, midZ);
    animGroup.add(censer);
    censerGeo.dispose();
  }

  // --- 4. Ritual Braziers & Hero Asymmetric Accents (Structure Knob) ---
  if (hasRitualBraziers) {
    const brazX = Math.min(L.plinthW * 0.39, L.daisW * 0.44 + 0.14 * S);
    const brazZ = Math.min(L.plinthD * 0.38, stairStartZ + 0.16 * S);
    const rBrazier = 0.22 * S;

    const bPedGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.34 * S, 0.56 * S, 0.34 * S, 0.036 * S, 2, 2.45, 0.82));
    const bBowlGeo = makeLatheProfile([
      [0, 0], [rBrazier * 0.62, 0], [rBrazier * 1.05, 0.14 * S],
      [rBrazier * 1.12, 0.22 * S], [rBrazier * 0.90, 0.22 * S], [rBrazier * 0.68, 0.08 * S], [0, 0.07 * S]
    ], 16);
    const bCoalGeo = bakeConvexEdgeHighlight(makeFaceted(makeSmoothBlob(rBrazier * 0.72, {
      wSeg: 10, hSeg: 7, amp: 0.16, freq: 3.4, scaleX: 1.0, scaleY: 0.62, scaleZ: 1.0, seed: 19
    })));

    for (const sx of [-1, 1]) {
      const side = sx > 0 ? 'l' : 'r';
      const bx = sx * brazX;
      const bPed = markNamedPart(makeMesh(`brazier_pedestal_${side}`, bPedGeo, matBasalt));
      bPed.position.set(bx, L.baseH + 0.26 * S, brazZ);
      animGroup.add(bPed);

      const bBowl = makeMesh(`brazier_bowl_${side}`, bBowlGeo, matBronze);
      bBowl.position.set(bx, L.baseH + 0.52 * S, brazZ);
      animGroup.add(bBowl);

      const bCoal = makeMesh(`brazier_embers_${side}`, bCoalGeo, matMagma, false);
      bCoal.position.set(bx, L.baseH + 0.68 * S, brazZ);
      animGroup.add(bCoal);
    }
    bPedGeo.dispose();
    bBowlGeo.dispose();
    bCoalGeo.dispose();

    // Hero Asymmetry 1: Tilted volcanic crystal outcrop on left-rear plinth corner (+X, -Z)
    const outX = L.plinthW * 0.36;
    const outZ = -L.plinthD * 0.34;
    const outcropGeo = bakeConvexEdgeHighlight(makeFaceted(makeImplicitBlob([
      { pos: [0, 0.18 * S, 0], r: 0.28 * S },
      { pos: [0.16 * S, 0.12 * S, 0.10 * S], r: 0.20 * S },
      { pos: [-0.14 * S, 0.26 * S, -0.08 * S], r: 0.18 * S }
    ], { resolution: 14, blend: 0.14, noiseAmp: 0.03, seed: 31 })));
    const outcrop = markNamedPart(makeMesh('altar_crystal_outcrop', outcropGeo, matObsidian));
    outcrop.position.set(outX, L.baseH - 0.04 * S, outZ);
    animGroup.add(outcrop);
    outcropGeo.dispose();

    const shardGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.ConeGeometry(0.08 * S, 0.46 * S, 5)));
    for (const [si, dx, dz, rx, rz, sc] of [[1, 0, 0, -0.18, 0.22, 1.0], [2, 0.12, 0.08, 0.24, -0.30, 0.72], [3, -0.10, 0.10, 0.15, 0.35, 0.64]]) {
      const shard = makeMesh(`altar_magma_shard_${si}`, shardGeo, matMagma, false);
      shard.position.set(outX + dx * S, L.baseH + 0.26 * S * sc, outZ + dz * S);
      shard.rotation.set(rx, si * 0.9, rz);
      shard.scale.setScalar(sc);
      animGroup.add(shard);
    }
    shardGeo.dispose();

    // Hero Asymmetry 2: Carved obsidian ritual lectern on right-front flank (-X, +Z)
    const lecX = -L.daisW * 0.36;
    const lecZ = L.daisD * 0.24;
    const lecStandGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 0.64 * S, 0.24 * S, 0.03 * S, 1, 2.5, 0.80));
    const lecStand = markNamedPart(makeMesh('altar_ritual_lectern', lecStandGeo, matObsidian));
    lecStand.position.set(lecX, L.daisTopY + 0.30 * S, lecZ);
    animGroup.add(lecStand);
    lecStandGeo.dispose();

    const lecDeskGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.42 * S, 0.06 * S, 0.32 * S, 0.016 * S, 1, 2.5));
    const lecDesk = makeMesh('altar_lectern_desk', lecDeskGeo, matBronze);
    lecDesk.position.set(lecX, L.daisTopY + 0.64 * S, lecZ);
    lecDesk.rotation.set(0.42, 0.35, 0);
    animGroup.add(lecDesk);
    lecDeskGeo.dispose();
  }

  // --- 5. Grounded Basalt Corner Boulders (Chiseled Volcanic Scatter, y >= 0) ---
  const rockGeo = bakeConvexEdgeHighlight(makeFaceted(makeImplicitBlob([
    { pos: [0, 0.14 * S, 0], r: 0.22 * S },
    { pos: [0.15 * S, 0.10 * S, 0.06 * S], r: 0.15 * S }
  ], { resolution: 12, blend: 0.12, noiseAmp: 0.025, seed: 11 })));
  for (const [ri, rx, rz, ry, sc] of [
    [1,  L.plinthW * 0.44,  L.plinthD * 0.42, 0.4, 1.05],
    [2, -L.plinthW * 0.44,  L.plinthD * 0.42, 1.9, 0.92],
    [3,  L.plinthW * 0.43, -L.plinthD * 0.43, 2.8, 1.12],
    [4, -L.plinthW * 0.43, -L.plinthD * 0.43, 4.1, 0.98]
  ]) {
    const rock = makeMesh(`altar_corner_rock_${ri}`, rockGeo, ri % 2 === 0 ? matAsh : matBasalt);
    rock.position.set(rx, 0.06 * S * sc, rz);
    rock.rotation.y = ry;
    rock.scale.setScalar(sc);
    animGroup.add(rock);
  }
  rockGeo.dispose();

  // --- 6. Standard Sockets & Colliders ---
  addSocket('front_entry', animGroup, [0, L.baseH, L.plinthD * 0.5 + 0.18 * S], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });
  addSocket('roof_mount', animGroup, [0, L.archTopY, -rArcZ * 0.92], [0, 0, 0], {
    accepts: ['vfx_status', 'prop_small']
  });
  addSocket('altar_offering', animGroup, [0, L.slabTopY + 0.08 * S, altarZ], [0, 0, 0], {
    accepts: ['pickup', 'tome', 'weapon_melee']
  });

  addAutoCollider([plinthMesh, daisMesh, altarBody, slabMesh], {
    name: 'col_altar_base',
    type: 'box',
    parentNode: animGroup,
    layer: 'architecture'
  });
  addAutoCollider(animGroup, {
    name: 'col_altar_envelope',
    type: 'box',
    parentNode: animGroup,
    layer: 'architecture'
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