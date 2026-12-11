// Asset: yarn_swift | Pack: crafting_resource | OpenPoly3D V1.0 Recipe
// Umbrella tabletop yarn swift with pantograph wooden lattice, brass C-clamp, sliding runner collar, and optional wool skein.
// Rig: rotary_mechanism (rotor_pivot + collar_slide_pivot) | Align: bottom-only

export const meta = {
  id: 'yarn_swift',
  name: 'Artisan Umbrella Yarn Swift',
  pack: 'crafting_resource',
  archetype: 'interactive_prop',
  rigClass: 'rotary_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.42,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'rotary_craft_tool', 'expandable_reel', 'customizable_colorway'],
  sceneTags: ['crafting', 'textile', 'yarn', 'swift', 'woodworking', 'cozy', 'artisan', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Top finial crown for decorative pin cushion or status signifier',
    slot_1: 'Base plinth side tray for a wound yarn cake or craft tool',
    vfx_origin: 'Center of spinning umbrella reel for crafting sparkles or motion trails'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'beechwood_berry',
      options: ['beechwood_berry', 'walnut_brass', 'birch_teal']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    armCount: {
      type: 'number',
      group: 'structure',
      default: 8,
      min: 6,
      max: 10,
      step: 2
    },
    hasYarnSkein: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    umbrellaSpread: {
      type: 'number',
      group: 'proportion',
      default: 0.78,
      min: 0.25,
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
      label: 'Beechwood Berry Swift',
      values: { colorway: 'beechwood_berry', accentColor: '', armCount: 8, hasYarnSkein: true, umbrellaSpread: 0.78, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Folded Travel Swift',
      values: { colorway: 'birch_teal', accentColor: '', armCount: 6, hasYarnSkein: false, umbrellaSpread: 0.25, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Grand Walnut Studio Swift',
      values: { colorway: 'walnut_brass', accentColor: '', armCount: 10, hasYarnSkein: true, umbrellaSpread: 1.0, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Evening Atelier Swift',
      values: { colorway: 'walnut_brass', accentColor: '#FF9E2C', armCount: 8, hasYarnSkein: true, umbrellaSpread: 0.85, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Mid-Spread Birch Swift',
      values: { colorway: 'birch_teal', accentColor: '#00E5FF', armCount: 6, hasYarnSkein: true, umbrellaSpread: 0.55, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'wooden_yarn_bowl',
    'hand_crank_ball_winder',
    'artisan_knitting_basket',
    'tabletop_weaving_loom'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, clampInt, pick, resolveHex, lodSeg, strictLayout,
    inferSpatialPropRoleProfile,
    makeGroup, makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeLatheProfile, makeBeveledExtrude,
    makeTaperedTube, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addCollider, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['beechwood_berry', 'walnut_brass', 'birch_teal'], 'beechwood_berry');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const rawArms = clampInt(options.armCount, 6, 10, 8);
  const armCount = rawArms % 2 === 0 ? rawArms : rawArms - 1;
  const hasYarnSkein = options.hasYarnSkein !== undefined ? Boolean(options.hasYarnSkein) : true;
  const umbrellaSpread = clamp(options.umbrellaSpread, 0.25, 1.0, 0.78);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.7, 1.4, 1.0);

  setAppliedOptions({
    colorway, accentColor, armCount, hasYarnSkein, umbrellaSpread, nightMode, scale: scaleVal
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
    beechwood_berry: { wood: '#B88454', woodDark: '#7C5130', brass: '#D4A24C', iron: '#3E4550', yarn: '#C93B4B', tie: '#FFF6E5', gem: '#FF9E2C' },
    walnut_brass:    { wood: '#6E4726', woodDark: '#472B16', brass: '#E2B454', iron: '#2F343D', yarn: '#D98A36', tie: '#F5E8CF', gem: '#FF9E2C' },
    birch_teal:      { wood: '#D4B48C', woodDark: '#8F6F4D', brass: '#C79B4B', iron: '#4A5462', yarn: '#2E8B8B', tie: '#FFF8EB', gem: '#00E5FF' }
  };
  const pal = PALETTES[colorway] || PALETTES.beechwood_berry;
  const gemHex = resolveHex(accentColor, pal.gem);

  const S = scaleVal;
  const footH = 0.018 * S;
  const plinthH = 0.072 * S;
  const plinthTopY = footH + plinthH;
  const rBase = 0.205 * S;
  const rSpindle = 0.020 * S;
  const collarTopY = plinthTopY + 0.068 * S;
  const rotorY = collarTopY + 0.018 * S;
  const spindleTopY = 0.84 * S;
  const finialTopY = 0.925 * S;

  const rHub = 0.044 * S;
  const yTopHub = 0.56 * S;
  const dhMin = 0.095 * S;
  const dhMax = 0.200 * S;
  const dh = dhMax - umbrellaSpread * (dhMax - dhMin);
  const armInnerLen = 0.22 * S;
  const armOuterLen = 0.15 * S;
  const dr = Math.sqrt(Math.max(0.0004 * S * S, armInnerLen * armInnerLen - dh * dh));
  const yBotHubMin = yTopHub - 2 * dhMax;
  const yBotHub = yTopHub - 2 * dh;
  const collarSlideY = yBotHub - yBotHubMin;
  const collarMaxSlide = 2 * (dhMax - dhMin);
  const yMid = 0.5 * (yTopHub + yBotHub);
  const rMid = rHub + dr;
  const rOuter = rHub + (armInnerLen + armOuterLen) * (dr / armInnerLen);
  const yOuterTop = yMid + armOuterLen * (dh / armInnerLen);
  const yOuterBot = yMid - armOuterLen * (dh / armInnerLen);

  const slatThick = 0.008 * S;
  const slatWidth = 0.020 * S;
  const slatOffsetT = 0.009 * S;
  const rYarn = rOuter + 0.013 * S;
  const cakeX = 0.118 * S;
  const cakeZ = 0.088 * S;
  const rCake = 0.052 * S;
  const cakeH = 0.064 * S;

  const L = strictLayout({
    S, footH, plinthH, plinthTopY, rBase, rSpindle, collarTopY, rotorY,
    spindleTopY, finialTopY, rHub, yTopHub, dh, armInnerLen, armOuterLen,
    dr, yBotHubMin, yBotHub, collarSlideY, collarMaxSlide, yMid, rMid,
    rOuter, yOuterTop, yOuterBot, slatThick, slatWidth, slatOffsetT,
    rYarn, cakeX, cakeZ, rCake, cakeH, armCount
  });

  const matWood = makeMat('mat_swift_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.70, metalness: 0.03,
    microTexture: true, microKind: 'wood', weathering: roleProfile.weatheringPreset
  });
  const matWoodDark = makeMat('mat_swift_wood_dark', 'secondary_trim', {
    color: pal.woodDark, roughness: 0.66, metalness: 0.04,
    microTexture: true, microKind: 'wood'
  });
  const matBrass = makeMat('mat_swift_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matIron = makeMat('mat_swift_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.84
  });
  const matFelt = makeMat('mat_swift_felt', 'cloth_accent', {
    color: '#3A3532', roughness: 0.90, metalness: 0.0,
    microTexture: true, microKind: 'cloth_fold'
  });
  const matYarn = makeMat('mat_swift_yarn', 'cloth_accent', {
    color: pal.yarn, roughness: 0.86, metalness: 0.0,
    microTexture: true, microKind: 'cloth_fold'
  });
  const matYarnTie = makeMat('mat_swift_yarn_tie', 'cloth_accent', {
    color: pal.tie, roughness: 0.82, metalness: 0.0,
    microTexture: true, microKind: 'cloth'
  });
  const matGem = makeMat('mat_swift_gem', 'emissive_core', {
    color: gemHex, roughness: 0.12, metalness: 0.16,
    emissive: gemHex, emissiveIntensity: nightMode ? 1.35 : 0.16,
    dayEmissive: gemHex, dayEmissiveIntensity: 0.16,
    nightEmissive: gemHex, nightEmissiveIntensity: 1.35,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.beechwood_berry;
    const gHex = rHex(applied.accentColor, p.gem);
    if (matByName.mat_swift_wood) matByName.mat_swift_wood.color.set(p.wood);
    if (matByName.mat_swift_wood_dark) matByName.mat_swift_wood_dark.color.set(p.woodDark);
    if (matByName.mat_swift_brass) matByName.mat_swift_brass.color.set(p.brass);
    if (matByName.mat_swift_iron) matByName.mat_swift_iron.color.set(p.iron);
    if (matByName.mat_swift_yarn) matByName.mat_swift_yarn.color.set(p.yarn);
    if (matByName.mat_swift_yarn_tie) matByName.mat_swift_yarn_tie.color.set(p.tie);
    if (matByName.mat_swift_gem) {
      matByName.mat_swift_gem.color.set(gHex);
      setDayEmissive(matByName.mat_swift_gem, gHex, 0.16);
      setNightEmissive(matByName.mat_swift_gem, gHex, 1.35);
    }
  });

  // ---- 1. Turned Wooden Base Plinth, Feet & Table C-Clamp ----
  const baseGroup = makeGroup('swift_base_group');
  animGroup.add(baseGroup);

  const plinthGeo = makeLatheProfile([
    [0, 0],
    [L.rBase * 0.96, 0],
    [L.rBase, L.plinthH * 0.18],
    [L.rBase * 0.98, L.plinthH * 0.45],
    [L.rBase * 0.88, L.plinthH * 0.65],
    [L.rBase * 0.84, L.plinthH * 0.88],
    [L.rBase * 0.78, L.plinthH],
    [0, L.plinthH]
  ], lodSeg(24, 14));
  const plinthMesh = markNamedPart(makeMesh('swift_base_plinth', plinthGeo, matWoodDark));
  plinthMesh.position.set(0, L.footH, 0);
  baseGroup.add(plinthMesh);
  plinthGeo.dispose();

  const plinthRingGeo = new THREE.TorusGeometry(L.rBase * 0.86, 0.0065 * S, 8, lodSeg(24, 14));
  const plinthRing = makeMesh('swift_plinth_brass_ring', plinthRingGeo, matBrass);
  plinthRing.rotation.x = Math.PI * 0.5;
  plinthRing.position.set(0, L.footH + L.plinthH * 0.68, 0);
  baseGroup.add(plinthRing);
  plinthRingGeo.dispose();

  const footGeo = makeLatheProfile([
    [0, 0], [0.026 * S, 0], [0.028 * S, L.footH * 0.6], [0.024 * S, L.footH + 0.008 * S], [0, L.footH + 0.008 * S]
  ], 10);
  for (let fi = 0; fi < 4; fi++) {
    const fang = (fi * 0.5 + 0.25) * Math.PI;
    const foot = makeMesh(`swift_foot_${fi + 1}`, footGeo, matFelt);
    foot.position.set(Math.cos(fang) * L.rBase * 0.74, 0, Math.sin(fang) * L.rBase * 0.74);
    baseGroup.add(foot);
  }
  footGeo.dispose();

  const plaqueGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.115 * S, 0.044 * S, 0.018 * S, 0.005 * S, 1, 2.5));
  const plaqueMesh = markNamedPart(makeMesh('swift_front_plaque', plaqueGeo, matBrass));
  plaqueMesh.position.set(0, L.footH + L.plinthH * 0.42, L.rBase * 0.94);
  baseGroup.add(plaqueMesh);
  plaqueGeo.dispose();

  const matPlaqueDecal = makeCanvasDecal('mat_swift_plaque_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#3B2614';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#E2B454';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#F5DFAA';
    ctx2d.font = 'bold 28px serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('ATELIER SWIFT', w * 0.5, h * 0.52, w - 36);
  }, { width: 256, height: 96, roughness: 0.30, metalness: 0.35 });
  mountSurfaceDecal('swift_plaque_label', plaqueMesh, matPlaqueDecal, [0.098 * S, 0.034 * S], {
    face: '+z',
    surfaceOffset: 0.0045 * S,
    parent: baseGroup
  });

  const baseCollarGeo = makeLatheProfile([
    [0, -0.012 * S],
    [0.056 * S, -0.012 * S],
    [0.054 * S, 0.018 * S],
    [0.042 * S, 0.038 * S],
    [0.046 * S, 0.052 * S],
    [0.036 * S, 0.068 * S],
    [0, 0.068 * S]
  ], lodSeg(18, 12));
  const baseCollar = markNamedPart(makeMesh('swift_base_collar', baseCollarGeo, matBrass));
  baseCollar.position.set(0, L.plinthTopY, 0);
  baseGroup.add(baseCollar);
  baseCollarGeo.dispose();

  // Asymmetric Table C-Clamp Assembly on -X side of base collar
  const clampProfile = [
    [0, 0.024 * S], [0.072 * S, 0.024 * S], [0.072 * S, -0.048 * S],
    [0.048 * S, -0.048 * S], [0.048 * S, -0.006 * S], [0, -0.006 * S]
  ];
  const clampGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(clampProfile, 0.034 * S, 0.004 * S, {
    axis: 'z', cornerRadius: 0.006 * S, bevelSegments: 1
  }));
  const clampBody = markNamedPart(makeMesh('swift_table_clamp', clampGeo, matIron));
  clampBody.rotation.y = Math.PI;
  clampBody.position.set(-0.036 * S, L.plinthTopY + 0.038 * S, 0);
  baseGroup.add(clampBody);
  clampGeo.dispose();

  const clampScrewGeo = makeLatheProfile([
    [0, 0], [0.010 * S, 0], [0.010 * S, 0.068 * S], [0.015 * S, 0.074 * S], [0.015 * S, 0.088 * S], [0, 0.088 * S]
  ], 10);
  const clampScrew = makeMesh('swift_clamp_screw', clampScrewGeo, matBrass);
  clampScrew.rotation.z = Math.PI * 0.5;
  clampScrew.position.set(-0.086 * S, L.plinthTopY + 0.016 * S, 0);
  baseGroup.add(clampScrew);
  clampScrewGeo.dispose();

  const clampHandleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.016 * S, 0.078 * S, 0.016 * S, 0.006 * S, 1, 2.6));
  const clampHandle = makeMesh('swift_clamp_handle', clampHandleGeo, matWood);
  clampHandle.position.set(-0.170 * S, L.plinthTopY + 0.016 * S, 0);
  baseGroup.add(clampHandle);
  clampHandleGeo.dispose();

  // ---- 2. Central Turned Wooden Spindle & Luminous Finial ----
  const spindleH = L.spindleTopY - L.plinthTopY;
  const spindleGeo = makeLatheProfile([
    [0, -0.015 * S],
    [L.rSpindle * 1.15, -0.015 * S],
    [L.rSpindle * 1.05, spindleH * 0.14],
    [L.rSpindle, spindleH * 0.50],
    [L.rSpindle * 0.94, spindleH * 0.92],
    [L.rSpindle * 1.25, spindleH * 0.96],
    [L.rSpindle * 0.92, spindleH],
    [0, spindleH]
  ], lodSeg(18, 12));
  const spindleMesh = markNamedPart(makeMesh('swift_center_spindle', spindleGeo, matWood));
  spindleMesh.position.set(0, L.plinthTopY, 0);
  animGroup.add(spindleMesh);
  spindleGeo.dispose();

  const finialH = L.finialTopY - L.spindleTopY;
  const finialGeo = makeLatheProfile([
    [0, -0.012 * S],
    [0.022 * S, -0.012 * S],
    [0.034 * S, finialH * 0.34],
    [0.028 * S, finialH * 0.62],
    [0.018 * S, finialH * 0.78],
    [0, finialH * 0.78]
  ], lodSeg(16, 12));
  const finialMesh = markNamedPart(makeMesh('swift_top_finial', finialGeo, matWoodDark));
  finialMesh.position.set(0, L.spindleTopY, 0);
  animGroup.add(finialMesh);
  finialGeo.dispose();

  const bezelGeo = makeLatheProfile([
    [0, 0], [0.020 * S, 0], [0.024 * S, 0.014 * S], [0.016 * S, 0.018 * S], [0, 0.012 * S]
  ], 12);
  const finialBezel = makeMesh('swift_finial_bezel', bezelGeo, matBrass);
  finialBezel.position.set(0, L.spindleTopY + finialH * 0.68, 0);
  animGroup.add(finialBezel);
  bezelGeo.dispose();

  const finialGem = markNamedPart(makeMesh(
    'swift_finial_gem',
    bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.022 * S, 0))),
    matGem,
    false
  ));
  finialGem.position.set(0, L.spindleTopY + finialH * 0.88, 0);
  animGroup.add(finialGem);

  // ---- 3. Rotating Umbrella Reel (rotor_pivot + collar_slide_pivot) ----
  const rotorPivot = markNamedPart(mountPivotAtLocal('rotor_pivot', animGroup, [0, L.rotorY, 0], {
    role: 'swift_rotor',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-360, 360] },
    idleMotion: { spinRpm: 16, spinAxis: 'y' }
  }));

  const hubGeo = makeLatheProfile([
    [0, -0.028 * S],
    [L.rHub * 0.84, -0.028 * S],
    [L.rHub, -0.014 * S],
    [L.rHub, 0.014 * S],
    [L.rHub * 0.84, 0.028 * S],
    [0, 0.028 * S]
  ], lodSeg(18, 12));
  const upperHub = markNamedPart(makeMesh('swift_upper_hub', hubGeo, matWoodDark));
  upperHub.position.set(0, L.yTopHub, 0);
  rotorPivot.add(upperHub);

  const hubAccentRing = makeMesh('swift_upper_hub_ring', new THREE.TorusGeometry(L.rHub * 0.96, 0.005 * S, 8, lodSeg(20, 12)), matGem, false);
  hubAccentRing.rotation.x = Math.PI * 0.5;
  hubAccentRing.position.set(0, L.yTopHub + 0.022 * S, 0);
  rotorPivot.add(hubAccentRing);

  const collarSlidePivot = markNamedPart(mountPivotAtLocal('collar_slide_pivot', rotorPivot, [0, L.yBotHubMin, 0], {
    role: 'umbrella_runner',
    kind: 'prismatic_slide',
    axes: ['y'],
    limitsMeters: { y: [0, L.collarMaxSlide] },
    defaultOpenRatio: umbrellaSpread
  }));
  const collarSlideOffset = makeOffsetGroup(collarSlidePivot, 'collar_slide_offset', { pos: [0, L.collarSlideY, 0] });

  const lowerHub = markNamedPart(makeMesh('swift_lower_runner_hub', hubGeo, matWoodDark));
  collarSlideOffset.add(lowerHub);
  hubGeo.dispose();

  const runnerBrassCollar = makeMesh(
    'swift_runner_brass_band',
    new THREE.TorusGeometry(L.rHub * 0.98, 0.006 * S, 8, lodSeg(18, 12)),
    matBrass
  );
  runnerBrassCollar.rotation.x = Math.PI * 0.5;
  runnerBrassCollar.position.set(0, -0.018 * S, 0);
  collarSlideOffset.add(runnerBrassCollar);

  // Locking Brass Wing-Nut on +Z face of lower runner hub
  const thumbBossGeo = makeLatheProfile([
    [0, 0], [0.012 * S, 0], [0.012 * S, 0.032 * S], [0.016 * S, 0.038 * S], [0, 0.038 * S]
  ], 10);
  const thumbBoss = makeMesh('swift_runner_lock_stem', thumbBossGeo, matBrass);
  thumbBoss.rotation.x = Math.PI * 0.5;
  thumbBoss.position.set(0, 0, L.rHub * 0.85);
  collarSlideOffset.add(thumbBoss);
  thumbBossGeo.dispose();

  const wingNutGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
    [-0.034 * S, 0.014 * S], [-0.012 * S, 0.008 * S], [0.012 * S, 0.008 * S], [0.034 * S, 0.014 * S],
    [0.030 * S, -0.012 * S], [0.010 * S, -0.008 * S], [-0.010 * S, -0.008 * S], [-0.030 * S, -0.012 * S]
  ], 0.010 * S, 0.003 * S, { axis: 'z', cornerRadius: 0.005 * S, bevelSegments: 1 }));
  const wingNut = markNamedPart(makeMesh('swift_runner_wingnut', wingNutGeo, matBrass));
  wingNut.position.set(0, 0, L.rHub * 0.85 + 0.036 * S);
  collarSlideOffset.add(wingNut);
  wingNutGeo.dispose();

  // Pantograph Scissor Lattice Arms
  const embedHub = 0.014 * S;
  const ux = L.dr / L.armInnerLen;
  const uy = L.dh / L.armInnerLen;
  const slatLen = embedHub + L.armInnerLen + L.armOuterLen;
  const slatAngle = Math.atan2(uy, ux);
  const s1StartX = L.rHub - ux * embedHub;
  const s1StartY = L.yBotHub - uy * embedHub;
  const s1EndX = L.rMid + ux * L.armOuterLen;
  const s1EndY = L.yMid + uy * L.armOuterLen;
  const s2StartY = L.yTopHub + uy * embedHub;
  const s2EndY = L.yMid - uy * L.armOuterLen;

  const slatGeo = bakeConvexEdgeHighlight(makeRoundedBox(slatLen, L.slatWidth, L.slatThick, 0.0028 * S, 1, 2.4));
  const outerBarH = Math.max(0.06 * S, (L.yOuterTop - L.yOuterBot) + 0.044 * S);
  const outerBarGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.016 * S, outerBarH, 0.012 * S, 0.0035 * S, 1, 2.4));
  const rRivet = 0.0075 * S;
  const rivetGeo = new THREE.SphereGeometry(rRivet, 8, 6);

  for (let i = 0; i < L.armCount; i++) {
    const theta = (i / L.armCount) * Math.PI * 2;
    const armGroup = makeGroup(`swift_arm_${i + 1}`);
    armGroup.rotation.y = theta;
    rotorPivot.add(armGroup);

    const slatUp = makeMesh(`swift_slat_up_${i + 1}`, slatGeo, matWood);
    slatUp.position.set(0.5 * (s1StartX + s1EndX), 0.5 * (s1StartY + s1EndY), L.slatOffsetT);
    slatUp.rotation.z = slatAngle;
    armGroup.add(slatUp);

    const slatDown = makeMesh(`swift_slat_dn_${i + 1}`, slatGeo, matWood);
    slatDown.position.set(0.5 * (s1StartX + s1EndX), 0.5 * (s2StartY + s2EndY), -L.slatOffsetT);
    slatDown.rotation.z = -slatAngle;
    armGroup.add(slatDown);

    const outerBar = makeMesh(`swift_outer_bar_${i + 1}`, outerBarGeo, matWoodDark);
    outerBar.position.set(L.rOuter, L.yMid, 0);
    armGroup.add(outerBar);

    const midRivet = makeMesh(`swift_mid_rivet_${i + 1}`, rivetGeo, matBrass);
    midRivet.position.set(L.rMid, L.yMid, 0);
    midRivet.scale.set(1, 1, 2.1);
    armGroup.add(midRivet);

    const topRivet = makeMesh(`swift_top_rivet_${i + 1}`, rivetGeo, matBrass);
    topRivet.position.set(L.rOuter, L.yOuterTop, 0);
    topRivet.scale.set(1, 1, 1.9);
    armGroup.add(topRivet);

    const botRivet = makeMesh(`swift_bot_rivet_${i + 1}`, rivetGeo, matBrass);
    botRivet.position.set(L.rOuter, L.yOuterBot, 0);
    botRivet.scale.set(1, 1, 1.9);
    armGroup.add(botRivet);
  }
  slatGeo.dispose();
  outerBarGeo.dispose();
  rivetGeo.dispose();

  // ---- 4. Optional Wrapped Wool Skein & Base Yarn Cake ----
  if (hasYarnSkein) {
    const skeinBandSpan = Math.max(0.055 * S, (L.yOuterTop - L.yOuterBot) * 0.68);
    const loopCount = 4;
    const ptsPerLoop = L.armCount * 2;
    for (let li = 0; li < loopCount; li++) {
      const frac = loopCount > 1 ? li / (loopCount - 1) - 0.5 : 0;
      const yBaseLoop = L.yMid + frac * skeinBandSpan;
      const pts = [];
      for (let pi = 0; pi < ptsPerLoop; pi++) {
        const ang = (pi / ptsPerLoop) * Math.PI * 2;
        const onRib = pi % 2 === 0;
        const sagR = onRib ? L.rYarn : L.rYarn * Math.cos(Math.PI / L.armCount) + 0.004 * S;
        const waveY = Math.sin(ang * 3 + li * 1.4) * 0.0045 * S;
        pts.push([Math.cos(ang) * sagR, yBaseLoop + waveY, Math.sin(ang) * sagR]);
      }
      const strandGeo = makeTaperedTube(pts, 0.0115 * S, lodSeg(ptsPerLoop * 2, 24), lodSeg(8, 6), {
        closed: true,
        profile: 'round'
      });
      const strandMesh = makeMesh(`swift_yarn_strand_${li + 1}`, strandGeo, matYarn);
      if (li === 0) markNamedPart(strandMesh);
      rotorPivot.add(strandMesh);
      strandGeo.dispose();
    }

    const tieGeo = new THREE.TorusGeometry(skeinBandSpan * 0.5 + 0.014 * S, 0.0065 * S, 8, 16);
    for (let ti = 0; ti < 2; ti++) {
      const tang = ti * Math.PI + Math.PI / L.armCount;
      const rTie = L.rYarn * Math.cos(Math.PI / L.armCount) + 0.004 * S;
      const tieMesh = makeMesh(`swift_yarn_tie_${ti + 1}`, tieGeo, matYarnTie);
      tieMesh.position.set(Math.cos(tang) * rTie, L.yMid, Math.sin(tang) * rTie);
      tieMesh.rotation.y = -tang + Math.PI * 0.5;
      rotorPivot.add(tieMesh);
    }
    tieGeo.dispose();

    // Cozy wound yarn cake resting on base plinth side tray
    const cakeGeo = makeLatheProfile([
      [0, 0],
      [L.rCake * 0.88, 0],
      [L.rCake, L.cakeH * 0.25],
      [L.rCake * 0.98, L.cakeH * 0.75],
      [L.rCake * 0.84, L.cakeH],
      [L.rCake * 0.26, L.cakeH],
      [L.rCake * 0.18, L.cakeH * 0.72],
      [0, L.cakeH * 0.72]
    ], lodSeg(18, 12));
    const cakeMesh = markNamedPart(makeMesh('swift_base_yarn_cake', cakeGeo, matYarn));
    cakeMesh.position.set(L.cakeX, L.plinthTopY - 0.006 * S, L.cakeZ);
    baseGroup.add(cakeMesh);
    cakeGeo.dispose();

    const labelGeo = makeLatheProfile([
      [L.rCake * 1.03, L.cakeH * 0.30],
      [L.rCake * 1.04, L.cakeH * 0.50],
      [L.rCake * 1.03, L.cakeH * 0.70]
    ], lodSeg(18, 12));
    const cakeLabel = makeMesh('swift_cake_paper_band', labelGeo, matYarnTie);
    cakeLabel.position.set(L.cakeX, L.plinthTopY - 0.006 * S, L.cakeZ);
    baseGroup.add(cakeLabel);
    labelGeo.dispose();
  }

  // ---- 5. Standard Sockets & Colliders ----
  addSocket('top_stack', animGroup, [0, L.finialTopY, 0], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });
  addSocket('slot_1', animGroup, [L.cakeX, L.plinthTopY, L.cakeZ], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });
  addSocket('vfx_origin', rotorPivot, [0, L.yMid, 0], [0, 0, 0], {
    accepts: ['vfx_status']
  });

  addAutoCollider(baseGroup, {
    name: 'col_swift_base',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addCollider({
    name: 'col_swift_reel',
    type: 'capsule',
    parentNode: rotorPivot,
    center: [0, L.yMid, 0],
    radius: L.rOuter + 0.025 * S,
    height: Math.max(0.18 * S, L.yTopHub - L.yBotHub + 0.08 * S),
    axis: 'y',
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