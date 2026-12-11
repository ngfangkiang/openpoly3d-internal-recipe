// Asset: volcanic_brazier | Pack: lighting_lamps | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: static_diorama | Stylized Volcanic Obsidian Brazier

export const meta = {
  id: 'volcanic_brazier',
  name: 'Volcanic Obsidian Brazier',
  pack: 'lighting_lamps',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.62,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'light_source', 'customizable_colorway', 'ambient_vfx_anchor'],
  sceneTags: ['volcanic', 'brazier', 'lava', 'dungeon', 'obsidian', 'fire', 'lamp', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 20, fillRatio: 0.72 },
  socketDescriptions: {
    vfx_emitter: 'Center of the molten magma basin for fire, smoke, or ember particle emitters',
    top_stack: 'Crown apex above the brazier bowl for floating arcane orbs or small props',
    front_entry: 'Front floor clearance anchor facing the engraved volcanic rune medallion'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'obsidian_magma',
      options: ['obsidian_magma', 'basalt_emerald', 'ashen_cobalt']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    brazierHeight: {
      type: 'number',
      group: 'proportion',
      default: 1.55,
      min: 1.10,
      max: 2.10,
      step: 0.10
    },
    pillarCount: {
      type: 'number',
      group: 'structure',
      default: 4,
      min: 3,
      max: 6,
      step: 1
    },
    hasFireCrown: {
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
      min: 0.75,
      max: 1.35,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Obsidian Magma Brazier',
      values: { colorway: 'obsidian_magma', accentColor: '', brazierHeight: 1.55, pillarCount: 4, hasFireCrown: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Low Basalt Ember Bowl',
      values: { colorway: 'basalt_emerald', accentColor: '', brazierHeight: 1.10, pillarCount: 3, hasFireCrown: false, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Grand Caldera Beacon',
      values: { colorway: 'obsidian_magma', accentColor: '#FF6A00', brazierHeight: 2.10, pillarCount: 6, hasFireCrown: true, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Cobalt Abyssal Nightfire',
      values: { colorway: 'ashen_cobalt', accentColor: '#00E5FF', brazierHeight: 1.65, pillarCount: 4, hasFireCrown: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Five-Claw Ritual Dish',
      values: { colorway: 'basalt_emerald', accentColor: '#3FB950', brazierHeight: 1.40, pillarCount: 5, hasFireCrown: false, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'obsidian_wall_sconce',
    'volcanic_rune_obelisk',
    'magma_forged_anvil',
    'dungeon_iron_cauldron'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, clampInt, pick, resolveHex, lodSeg, strictLayout,
    inferSpatialPropRoleProfile,
    mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeLatheProfile, makeBeveledExtrude, makeTaperedTube,
    makeSmoothBlob, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, registerMaterialEffect,
    markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['obsidian_magma', 'basalt_emerald', 'ashen_cobalt'], 'obsidian_magma');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const brazierHeight = clamp(options.brazierHeight, 1.10, 2.10, 1.55);
  const pillarCount = clampInt(options.pillarCount, 3, 6, 4);
  const hasFireCrown = options.hasFireCrown !== undefined ? Boolean(options.hasFireCrown) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, brazierHeight, pillarCount, hasFireCrown, nightMode, scale: scaleVal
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
    obsidian_magma: { basalt: '#4A4E57', obsidian: '#2B303A', iron: '#3A414A', bronze: '#C98A3E', magma: '#FF6B1A', flame: '#FFB347' },
    basalt_emerald: { basalt: '#4E5754', obsidian: '#293534', iron: '#374245', bronze: '#B89B52', magma: '#2FD673', flame: '#7EF5A5' },
    ashen_cobalt:   { basalt: '#525764', obsidian: '#292F40', iron: '#3B4254', bronze: '#9AA8BD', magma: '#1EB8FF', flame: '#7EE8FF' }
  };
  const pal = PALETTES[colorway] || PALETTES.obsidian_magma;
  const magmaHex = resolveHex(accentColor, pal.magma);
  const flameHex = resolveHex(accentColor, pal.flame);

  const S = scaleVal;
  const totalH = brazierHeight * S;
  const plinthH1 = 0.16 * S;
  const plinthH2 = 0.14 * S;
  const plinthTopY = plinthH1 + plinthH2;
  const bowlH = 0.34 * S;
  const colH = Math.max(0.32 * S, totalH - plinthTopY - bowlH - (hasFireCrown ? 0.28 * S : 0.04 * S));
  const bowlBotY = plinthTopY + colH - 0.03 * S;
  const bowlTopY = bowlBotY + bowlH;
  const basinFloorY = bowlBotY + bowlH * 0.42;
  const crownTopY = bowlTopY + 0.32 * S;

  const rPlinthBot = 0.50 * S;
  const rPlinthTop = 0.42 * S;
  const rTier2Bot = 0.35 * S;
  const rTier2Top = 0.29 * S;
  const rColBase = 0.22 * S;
  const rColWaist = 0.135 * S;
  const rColNeck = 0.19 * S;
  const rBowlOuter = 0.48 * S;
  const rBowlInner = 0.38 * S;
  const rCrown = 0.26 * S;

  const L = strictLayout({
    S, totalH, plinthH1, plinthH2, plinthTopY, colH, bowlH,
    bowlBotY, bowlTopY, basinFloorY, crownTopY,
    rPlinthBot, rPlinthTop, rTier2Bot, rTier2Top,
    rColBase, rColWaist, rColNeck, rBowlOuter, rBowlInner, rCrown,
    pillarCount
  });

  const matBasalt = makeMat('mat_volcanic_basalt', 'stone_mineral', {
    color: pal.basalt,
    roughness: Math.max(0.86, roleProfile.roughnessLadder.primary),
    metalness: 0.02,
    microTexture: true,
    microKind: 'stone',
    weathering: roleProfile.weatheringPreset
  });
  const matObsidian = makeMat('mat_obsidian_stone', 'primary_surface', {
    color: pal.obsidian,
    roughness: 0.42,
    metalness: 0.08,
    microTexture: true,
    microKind: 'stone'
  });
  const matIron = makeMat('mat_forged_iron', 'metal_hardware', {
    color: pal.iron,
    roughness: 0.30,
    metalness: 0.56,
    hdrMetalness: 0.88
  });
  const matBronze = makeMat('mat_bronze_trim', 'secondary_trim', {
    color: pal.bronze,
    roughness: 0.24,
    metalness: 0.58,
    hdrMetalness: 0.92
  });
  const matMagma = makeMat('mat_magma_core', 'emissive_core', {
    color: magmaHex,
    roughness: 0.18,
    metalness: 0.04,
    emissive: magmaHex,
    emissiveIntensity: nightMode ? 1.55 : 0.42,
    dayEmissive: magmaHex,
    dayEmissiveIntensity: 0.42,
    nightEmissive: magmaHex,
    nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });
  const matFlame = makeMat('mat_flame_outer', 'emissive_core', {
    color: flameHex,
    roughness: 0.14,
    metalness: 0.0,
    transparent: true,
    opacity: 0.80,
    depthWrite: false,
    emissive: flameHex,
    emissiveIntensity: nightMode ? 1.65 : 0.50,
    dayEmissive: flameHex,
    dayEmissiveIntensity: 0.50,
    nightEmissive: flameHex,
    nightEmissiveIntensity: 1.65,
    nightUseAccent: true
  });

  registerMaterialEffect(matMagma, { pulseHz: 0.85, pulseAmpRange: [0.85, 1.15] });
  registerMaterialEffect(matFlame, { pulseHz: 1.35, pulseAmpRange: [0.82, 1.20] });

  const matRuneDecal = makeCanvasDecal('mat_volcanic_rune_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#262A33';
    ctx2d.fillRect(0, 0, w, h);
    const cx = w * 0.5;
    const cy = h * 0.5;
    ctx2d.strokeStyle = '#C98A3E';
    ctx2d.lineWidth = 10;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, w * 0.42, 0, Math.PI * 2);
    ctx2d.stroke();

    ctx2d.strokeStyle = magmaHex;
    ctx2d.lineWidth = 8;
    ctx2d.beginPath();
    ctx2d.moveTo(cx, cy - w * 0.28);
    ctx2d.lineTo(cx + w * 0.20, cy + w * 0.16);
    ctx2d.lineTo(cx - w * 0.20, cy + w * 0.16);
    ctx2d.closePath();
    ctx2d.stroke();

    ctx2d.fillStyle = magmaHex;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy + w * 0.02, w * 0.08, 0, Math.PI * 2);
    ctx2d.fill();
  }, {
    width: 256,
    height: 256,
    clipCircle: true,
    roughness: 0.36,
    metalness: 0.20,
    emissive: magmaHex,
    emissiveIntensity: nightMode ? 1.15 : 0.22,
    dayEmissive: magmaHex,
    dayEmissiveIntensity: 0.22,
    nightEmissive: magmaHex,
    nightEmissiveIntensity: 1.15,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.obsidian_magma;
    const mHex = rHex(applied.accentColor, p.magma);
    const fHex = rHex(applied.accentColor, p.flame);
    if (matByName.mat_volcanic_basalt) matByName.mat_volcanic_basalt.color.set(p.basalt);
    if (matByName.mat_obsidian_stone) matByName.mat_obsidian_stone.color.set(p.obsidian);
    if (matByName.mat_forged_iron) matByName.mat_forged_iron.color.set(p.iron);
    if (matByName.mat_bronze_trim) matByName.mat_bronze_trim.color.set(p.bronze);
    if (matByName.mat_magma_core) {
      matByName.mat_magma_core.color.set(mHex);
      setDayEmissive(matByName.mat_magma_core, mHex, 0.42);
      setNightEmissive(matByName.mat_magma_core, mHex, 1.55);
    }
    if (matByName.mat_flame_outer) {
      matByName.mat_flame_outer.color.set(fHex);
      setDayEmissive(matByName.mat_flame_outer, fHex, 0.50);
      setNightEmissive(matByName.mat_flame_outer, fHex, 1.65);
    }
    if (matByName.mat_volcanic_rune_decal) {
      setDayEmissive(matByName.mat_volcanic_rune_decal, mHex, 0.22);
      setNightEmissive(matByName.mat_volcanic_rune_decal, mHex, 1.15);
    }
  });

  // 1. Stepped Octagonal Volcanic Basalt Plinth
  const plinthSegs = Math.max(8, L.pillarCount * 2);
  const plinth1Geo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
    [0, 0],
    [L.rPlinthBot, 0],
    [L.rPlinthBot * 0.98, L.plinthH1 * 0.35],
    [L.rPlinthTop, L.plinthH1],
    [0, L.plinthH1]
  ], plinthSegs)));
  const plinth1Mesh = markNamedPart(makeMesh('brazier_plinth_base', plinth1Geo, matBasalt));
  animGroup.add(plinth1Mesh);
  plinth1Geo.dispose();

  const plinth2Geo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
    [0, L.plinthH1 - 0.015 * S],
    [L.rTier2Bot, L.plinthH1 - 0.015 * S],
    [L.rTier2Bot * 0.96, L.plinthH1 + L.plinthH2 * 0.72],
    [L.rTier2Top, L.plinthTopY],
    [0, L.plinthTopY]
  ], plinthSegs)));
  const plinth2Mesh = markNamedPart(makeMesh('brazier_plinth_upper', plinth2Geo, matObsidian));
  animGroup.add(plinth2Mesh);
  plinth2Geo.dispose();

  // 2. Sculpted Fluted Pedestal Column & Bronze Collars
  const colGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, L.plinthTopY - 0.02 * S],
    [L.rColBase, L.plinthTopY - 0.02 * S],
    [L.rColBase * 0.92, L.plinthTopY + L.colH * 0.14],
    [L.rColWaist * 1.06, L.plinthTopY + L.colH * 0.38],
    [L.rColWaist, L.plinthTopY + L.colH * 0.56],
    [L.rColNeck * 0.92, L.plinthTopY + L.colH * 0.84],
    [L.rColNeck, L.plinthTopY + L.colH + 0.02 * S],
    [0, L.plinthTopY + L.colH + 0.02 * S]
  ], lodSeg(16, 10)));
  const columnMesh = markNamedPart(makeMesh('brazier_column', colGeo, matBasalt));
  animGroup.add(columnMesh);
  colGeo.dispose();

  const collarRingBotGeo = new THREE.TorusGeometry(L.rColBase * 0.96, 0.024 * S, 8, lodSeg(18, 12));
  const collarRingBot = makeMesh('column_collar_bot', collarRingBotGeo, matBronze);
  collarRingBot.rotation.x = Math.PI * 0.5;
  collarRingBot.position.set(0, L.plinthTopY + 0.03 * S, 0);
  animGroup.add(collarRingBot);
  collarRingBotGeo.dispose();

  const collarRingTopGeo = new THREE.TorusGeometry(L.rColNeck * 0.98, 0.026 * S, 8, lodSeg(18, 12));
  const collarRingTop = makeMesh('column_collar_top', collarRingTopGeo, matBronze);
  collarRingTop.rotation.x = Math.PI * 0.5;
  collarRingTop.position.set(0, L.bowlBotY + 0.015 * S, 0);
  animGroup.add(collarRingTop);
  collarRingTopGeo.dispose();

  // 3. Deep Hollow Carved Obsidian Fire Bowl & Iron Hoop
  const bowlGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, L.bowlBotY],
    [L.rColNeck * 0.88, L.bowlBotY],
    [L.rBowlOuter * 0.68, L.bowlBotY + L.bowlH * 0.26],
    [L.rBowlOuter * 0.96, L.bowlBotY + L.bowlH * 0.66],
    [L.rBowlOuter, L.bowlTopY - 0.035 * S],
    [L.rBowlOuter * 0.96, L.bowlTopY],
    [L.rBowlInner, L.bowlTopY],
    [L.rBowlInner * 0.92, L.bowlBotY + L.bowlH * 0.65],
    [L.rBowlInner * 0.68, L.basinFloorY + 0.02 * S],
    [0, L.basinFloorY]
  ], lodSeg(20, 12)));
  const bowlMesh = markNamedPart(makeMesh('brazier_bowl', bowlGeo, matObsidian));
  animGroup.add(bowlMesh);
  bowlGeo.dispose();

  const bowlHoopGeo = new THREE.TorusGeometry(L.rBowlOuter * 0.985, 0.026 * S, 8, lodSeg(24, 14));
  const bowlHoop = markNamedPart(makeMesh('brazier_iron_hoop', bowlHoopGeo, matIron));
  bowlHoop.rotation.x = Math.PI * 0.5;
  bowlHoop.position.set(0, L.bowlTopY - 0.055 * S, 0);
  animGroup.add(bowlHoop);
  bowlHoopGeo.dispose();

  // 4. Front & Back Rune Medallions (Front Decal + Back Relief for 4-View Polish)
  const medGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [0.095 * S, 0],
    [0.095 * S, 0.024 * S],
    [0.082 * S, 0.034 * S],
    [0, 0.034 * S]
  ], 14));
  const frontMed = markNamedPart(makeMesh('plinth_rune_medallion_front', medGeo, matBronze));
  frontMed.rotation.x = Math.PI * 0.5;
  frontMed.position.set(0, L.plinthH1 + L.plinthH2 * 0.48, L.rTier2Bot * 0.91);
  animGroup.add(frontMed);

  mountSurfaceDecal('plinth_front_rune_seal', frontMed, matRuneDecal, [0.145 * S, 0.145 * S], {
    face: '+y',
    shape: 'circle',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  const backMed = makeMesh('plinth_rune_medallion_back', medGeo, matBronze);
  backMed.rotation.x = -Math.PI * 0.5;
  backMed.position.set(0, L.plinthH1 + L.plinthH2 * 0.48, -L.rTier2Bot * 0.91);
  animGroup.add(backMed);
  medGeo.dispose();

  const backGem = makeMesh('plinth_back_ember_gem', bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.034 * S, 0))), matMagma, false);
  backGem.position.set(0, L.plinthH1 + L.plinthH2 * 0.48, -L.rTier2Bot * 0.91 - 0.036 * S);
  animGroup.add(backGem);

  // 5. Radial Structural Buttress Claws, Sweeping Iron Ribs & Rim Horns (pillarCount)
  const buttressGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
    [0, 0],
    [0.18 * S, 0],
    [0.14 * S, L.plinthH1 * 0.92],
    [0.04 * S, L.plinthTopY + 0.05 * S],
    [0, L.plinthTopY + 0.05 * S]
  ], 0.058 * S, 0.010 * S, { axis: 'x', cornerRadius: 0.008 * S, bevelSegments: 1 }));
  const rivetGeo = new THREE.SphereGeometry(0.018 * S, 8, 6);

  for (let i = 0; i < L.pillarCount; i++) {
    const ang = (i / L.pillarCount) * Math.PI * 2 + Math.PI / L.pillarCount;
    const cosA = Math.cos(ang);
    const sinA = Math.sin(ang);

    const claw = makeMesh(`plinth_claw_${i + 1}`, buttressGeo, matIron);
    claw.position.set(cosA * (L.rTier2Top * 0.96), 0.008 * S, sinA * (L.rTier2Top * 0.96));
    claw.rotation.y = Math.PI * 0.5 - ang;
    animGroup.add(claw);

    const ribPts = [
      [cosA * (L.rColBase * 1.02), L.plinthTopY - 0.01 * S, sinA * (L.rColBase * 1.02)],
      [cosA * (L.rColWaist * 1.38), L.plinthTopY + L.colH * 0.48, sinA * (L.rColWaist * 1.38)],
      [cosA * (L.rBowlOuter * 0.88), L.bowlBotY + L.bowlH * 0.42, sinA * (L.rBowlOuter * 0.88)],
      [cosA * (L.rBowlOuter * 1.05), L.bowlTopY - 0.03 * S, sinA * (L.rBowlOuter * 1.05)],
      [cosA * (L.rBowlOuter * 0.95), L.bowlTopY + 0.10 * S, sinA * (L.rBowlOuter * 0.95)]
    ];
    const ribGeo = makeTaperedTube(ribPts, [0.032 * S, 0.026 * S, 0.028 * S, 0.032 * S, 0.014 * S], 14, 7, { profile: 'd_trim' });
    const ribMesh = makeMesh(`brazier_rib_horn_${i + 1}`, ribGeo, matIron);
    animGroup.add(ribMesh);
    ribGeo.dispose();

    const rivet = makeMesh(`hoop_rivet_${i + 1}`, rivetGeo, matBronze);
    rivet.position.set(cosA * (L.rBowlOuter * 1.015), L.bowlTopY - 0.055 * S, sinA * (L.rBowlOuter * 1.015));
    animGroup.add(rivet);

    if (hasFireCrown) {
      const archPts = [
        [cosA * (L.rBowlOuter * 0.96), L.bowlTopY + 0.03 * S, sinA * (L.rBowlOuter * 0.96)],
        [cosA * (L.rBowlOuter * 0.78), L.bowlTopY + 0.22 * S, sinA * (L.rBowlOuter * 0.78)],
        [cosA * (L.rCrown * 1.02), L.crownTopY - 0.01 * S, sinA * (L.rCrown * 1.02)]
      ];
      const archGeo = makeTaperedTube(archPts, [0.022 * S, 0.018 * S, 0.016 * S], 10, 6, { profile: 'round' });
      const archMesh = makeMesh(`fire_cage_arch_${i + 1}`, archGeo, matIron);
      animGroup.add(archMesh);
      archGeo.dispose();

      makeStrutBetween(
        `brazier_chain_strut_${i + 1}`,
        [cosA * (L.rBowlOuter * 0.90), L.bowlBotY + L.bowlH * 0.36, sinA * (L.rBowlOuter * 0.90)],
        [cosA * (L.rColNeck * 0.96), L.bowlBotY + 0.01 * S, sinA * (L.rColNeck * 0.96)],
        [0.012 * S, 0.012 * S],
        matBronze,
        { embed: 0.015 * S, radialSeg: 6, parent: animGroup }
      );
    } else {
      const handleGeo = new THREE.TorusGeometry(0.052 * S, 0.013 * S, 7, 12);
      const handle = makeMesh(`bowl_ring_handle_${i + 1}`, handleGeo, matBronze);
      handle.position.set(cosA * (L.rBowlOuter * 1.02), L.bowlTopY - 0.10 * S, sinA * (L.rBowlOuter * 1.02));
      handle.rotation.y = Math.PI * 0.5 - ang;
      animGroup.add(handle);
      handleGeo.dispose();
    }
  }
  buttressGeo.dispose();
  rivetGeo.dispose();

  if (hasFireCrown) {
    const crownRingGeo = new THREE.TorusGeometry(L.rCrown, 0.022 * S, 8, lodSeg(20, 12));
    const crownRing = markNamedPart(makeMesh('fire_crown_ring', crownRingGeo, matBronze));
    crownRing.rotation.x = Math.PI * 0.5;
    crownRing.position.set(0, L.crownTopY, 0);
    animGroup.add(crownRing);
    crownRingGeo.dispose();
  }

  // 6. Molten Magma Bed, Charred Volcanic Rocks & Asymmetric Obsidian Crystal Accent
  const magmaGeo = makeSmoothBlob(L.rBowlInner * 0.90, {
    wSeg: 14, hSeg: 10, amp: 0.06, freq: 3.4, scaleX: 1.0, scaleY: 0.24, scaleZ: 1.0, seed: 11
  });
  const magmaPool = markNamedPart(makeMesh('brazier_magma_pool', magmaGeo, matMagma, false));
  magmaPool.position.set(0, L.basinFloorY + 0.045 * S, 0);
  animGroup.add(magmaPool);
  magmaGeo.dispose();

  const rockCount = 6;
  for (let r = 0; r < rockCount; r++) {
    const rAng = (r / rockCount) * Math.PI * 2 + 0.35;
    const dist = (r === 0 ? 0.06 : 0.16 + (r % 2) * 0.07) * S;
    const rRock = (0.068 + (r % 3) * 0.018) * S;
    const rockGeo = bakeConvexEdgeHighlight(makeFaceted(makeSmoothBlob(rRock, {
      wSeg: 7, hSeg: 5, amp: 0.22, freq: 2.6, scaleX: 1.15, scaleY: 0.72, scaleZ: 0.95, seed: 30 + r * 7
    })));
    const rock = makeMesh(`charred_basalt_rock_${r + 1}`, rockGeo, matBasalt);
    rock.position.set(Math.cos(rAng) * dist, L.basinFloorY + 0.078 * S, Math.sin(rAng) * dist);
    rock.rotation.set((rand() - 0.5) * 0.22, rAng, (rand() - 0.5) * 0.22);
    animGroup.add(rock);
    rockGeo.dispose();
  }

  // Asymmetric focal obsidian spire shard on the right-front rim
  const spireGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
    [0, 0],
    [0.045 * S, 0],
    [0.032 * S, 0.11 * S],
    [0.012 * S, 0.19 * S],
    [0, 0.22 * S]
  ], 5)));
  const spireMesh = markNamedPart(makeMesh('obsidian_accent_spire', spireGeo, matObsidian));
  spireMesh.position.set(L.rBowlInner * 0.62, L.basinFloorY + 0.05 * S, L.rBowlInner * 0.45);
  spireMesh.rotation.set(0.24, 0.4, -0.32);
  animGroup.add(spireMesh);
  spireGeo.dispose();

  // 7. Energy Core Pivot & Stylized Volumetric Flame Tongues
  const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.basinFloorY + 0.09 * S, 0], {
    role: 'energy_core',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    idleMotion: { spinRpm: 12, spinAxis: 'y', bobAmpMeters: 0.015 * S, bobHz: 0.9 }
  }));

  const flamePeakH = hasFireCrown ? 0.40 * S : 0.20 * S;
  const mainFlameGeo = makeTaperedTube([
    [0, -0.02 * S, 0],
    [0.025 * S, flamePeakH * 0.35, -0.015 * S],
    [-0.020 * S, flamePeakH * 0.72, 0.018 * S],
    [0.006 * S, flamePeakH, 0]
  ], [0.105 * S, 0.088 * S, 0.048 * S, 0.008 * S], 12, 8, { profile: 'round' });
  const mainFlame = markNamedPart(makeMesh('volcanic_flame_core', mainFlameGeo, matMagma, false));
  corePivot.add(mainFlame);
  mainFlameGeo.dispose();

  const outerFlameGeo = makeTaperedTube([
    [0, -0.03 * S, 0],
    [-0.022 * S, flamePeakH * 0.38, 0.020 * S],
    [0.026 * S, flamePeakH * 0.76, -0.016 * S],
    [0, flamePeakH * 1.16, 0]
  ], [0.145 * S, 0.118 * S, 0.068 * S, 0.010 * S], 12, 8, { profile: 'round' });
  const outerFlame = makeMesh('volcanic_flame_halo', outerFlameGeo, matFlame, false);
  corePivot.add(outerFlame);
  outerFlameGeo.dispose();

  for (let f = 0; f < 3; f++) {
    const fAng = (f / 3) * Math.PI * 2 + 0.5;
    const fDist = 0.11 * S;
    const tongueH = flamePeakH * (0.62 + (f % 2) * 0.14);
    const tongueGeo = makeTaperedTube([
      [Math.cos(fAng) * fDist, -0.01 * S, Math.sin(fAng) * fDist],
      [Math.cos(fAng) * (fDist * 0.78), tongueH * 0.52, Math.sin(fAng) * (fDist * 0.78)],
      [Math.cos(fAng) * (fDist * 0.32), tongueH, Math.sin(fAng) * (fDist * 0.32)]
    ], [0.048 * S, 0.032 * S, 0.006 * S], 8, 6, { profile: 'round' });
    const tongue = makeMesh(`volcanic_flame_tongue_${f + 1}`, tongueGeo, matFlame, false);
    corePivot.add(tongue);
    tongueGeo.dispose();
  }

  // 8. Standard Sockets & Analytical Colliders
  addSocket('vfx_emitter', animGroup, [0, L.bowlTopY + 0.06 * S, 0], [0, 0, 0], {
    accepts: ['vfx_status', 'vfx_breath']
  });
  addSocket('top_stack', animGroup, [0, hasFireCrown ? L.crownTopY + 0.02 * S : L.bowlTopY + 0.04 * S, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('front_entry', animGroup, [0, 0, L.rPlinthBot + 0.08 * S], [0, 0, 0], {
    accepts: ['prop_small']
  });

  addAutoCollider([plinth1Mesh, plinth2Mesh, columnMesh], {
    name: 'col_brazier_pedestal',
    type: 'capsule',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider([bowlMesh, bowlHoop], {
    name: 'col_brazier_bowl',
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