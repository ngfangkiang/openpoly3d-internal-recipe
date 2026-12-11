// Asset: desert_barrel | Pack: arid_desert | OpenPoly3D V1.0 Recipe
// Blueprint: Vinyl-chibi stylized desert oasis water barrel with recessed chime lid, forged hoops, brass spigot, sunburst emblem, draped sun-cloth, leather canteen & hanging brass oil lantern.
export const meta = {
  id: 'desert_barrel',
  name: 'Desert Water Barrel',
  pack: 'arid_desert',
  archetype: 'nature_structure',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.52,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'water_source', 'destructible_cover', 'customizable_colorway'],
  sceneTags: ['desert', 'arid', 'barrel', 'oasis', 'water', 'caravan', 'prop', 'scatter'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Top center of the barrel head for stacking crates, jars, or small caravan props',
    spigot_port: 'Front brass tap nozzle for water-pour VFX or pipe connection'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'sunbleached_oasis',
      options: ['sunbleached_oasis', 'caravan_cedar', 'canyon_iron']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    barrelWidth: {
      type: 'number',
      group: 'proportion',
      default: 1.0,
      min: 0.85,
      max: 1.20,
      step: 0.05
    },
    hoopCount: {
      type: 'integer',
      group: 'structure',
      default: 3,
      min: 2,
      max: 4,
      step: 1
    },
    hasDesertGear: {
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
      label: 'Sunbleached Oasis Barrel',
      values: { colorway: 'sunbleached_oasis', accentColor: '', barrelWidth: 1.0, hoopCount: 3, hasDesertGear: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Small Bare Supply Keg',
      values: { colorway: 'canyon_iron', accentColor: '', barrelWidth: 0.85, hoopCount: 2, hasDesertGear: false, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Grand Caravan Cask',
      values: { colorway: 'caravan_cedar', accentColor: '', barrelWidth: 1.20, hoopCount: 4, hasDesertGear: true, nightMode: false, scale: 1.30 }
    },
    night_or_state: {
      label: 'Dusk Oasis Lantern Barrel',
      values: { colorway: 'caravan_cedar', accentColor: '#FF9E2C', barrelWidth: 1.05, hoopCount: 3, hasDesertGear: true, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Tall Ironbound Cask',
      values: { colorway: 'canyon_iron', accentColor: '#00E5FF', barrelWidth: 0.90, hoopCount: 4, hasDesertGear: false, nightMode: false, scale: 1.15 }
    }
  },
  relatedAssets: [
    'desert_supply_crate',
    'terracotta_water_amphora',
    'caravan_canvas_tent',
    'sandstone_oasis_well'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, clampInt, pick, resolveHex, strictLayout, lodSeg,
    makeMat, makeMesh, makeStrutBetween, makeLatheProfile, makeRoundedBox,
    makeTaperedTube, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
    inferWorldTerrainRoleProfile, registerStyleUpdater, markNamedPart,
    addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['sunbleached_oasis', 'caravan_cedar', 'canyon_iron'], 'sunbleached_oasis');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const barrelWidth = clamp(options.barrelWidth, 0.85, 1.20, 1.0);
  const hoopCount = clampInt(options.hoopCount, 2, 4, 3);
  const hasDesertGear = options.hasDesertGear !== undefined ? Boolean(options.hasDesertGear) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, barrelWidth, hoopCount, hasDesertGear, nightMode, scale: scaleVal
  });

  const roleProfile = inferWorldTerrainRoleProfile({
    id: meta.id, name: meta.name, pack: meta.pack,
    archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
  });

  const PALETTES = {
    sunbleached_oasis: {
      wood: '#B6895B', woodDark: '#7D5836', iron: '#434A54', brass: '#D6A44B',
      cloth: '#D96B43', rope: '#CBB183', leather: '#7A4728', flame: '#FF9E2C', emblemBg: '#5A3A22'
    },
    caravan_cedar: {
      wood: '#945B37', woodDark: '#613820', iron: '#3A3E47', brass: '#E2B354',
      cloth: '#2F6FD6', rope: '#D4BC91', leather: '#5E331B', flame: '#FFB347', emblemBg: '#472816'
    },
    canyon_iron: {
      wood: '#866D56', woodDark: '#574434', iron: '#343B44', brass: '#C4944A',
      cloth: '#B84438', rope: '#BFA77D', leather: '#643C24', flame: '#00E5FF', emblemBg: '#3D3025'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.sunbleached_oasis;
  const flameHex = resolveHex(accentColor, pal.flame);

  const S = scaleVal;
  const barrelH = 0.92 * S;
  const rEnd = 0.255 * barrelWidth * S;
  const rBelly = 0.335 * barrelWidth * S;
  const rRimInner = rEnd - 0.032 * S;
  const lidY = barrelH - 0.034 * S;
  const yTap = barrelH * 0.27;
  const rTapSurf = rEnd + (rBelly - rEnd) * Math.sin(Math.PI * 0.27);
  const yHandle = barrelH * 0.62;
  const rHandleSurf = rEnd + (rBelly - rEnd) * Math.sin(Math.PI * 0.62);
  const decalU = hoopCount === 3 ? 0.67 : 0.54;
  const rLanternX = rBelly + 0.145 * S;
  const lanternHookY = barrelH * 0.88;

  const L = strictLayout({
    S, barrelH, rEnd, rBelly, rRimInner, lidY,
    yTap, rTapSurf, yHandle, rHandleSurf, decalU, rLanternX, lanternHookY
  });

  const evalBarrelR = (u) => L.rEnd + (L.rBelly - L.rEnd) * Math.sin(Math.PI * Math.max(0, Math.min(1, u)));

  const matWood = makeMat('mat_barrel_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.78, metalness: 0.02,
    microTexture: true, microKind: 'wood', weathering: roleProfile.weatheringPreset
  });
  const matWoodDark = makeMat('mat_barrel_wood_dark', 'wood_natural', {
    color: pal.woodDark, roughness: 0.82, metalness: 0.02,
    microTexture: true, microKind: 'wood', weathering: roleProfile.weatheringPreset
  });
  const matIron = makeMat('mat_barrel_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86,
    microTexture: true, microKind: 'metal', weathering: 'subtle'
  });
  const matBrass = makeMat('mat_barrel_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
  });
  const matCloth = makeMat('mat_desert_cloth', 'cloth_accent', {
    color: pal.cloth, roughness: 0.86, metalness: 0.02,
    microTexture: true, microKind: 'cloth_fold'
  });
  const matRope = makeMat('mat_barrel_rope', 'cloth_accent', {
    color: pal.rope, roughness: 0.88, metalness: 0.01,
    microTexture: true, microKind: 'woven_basket'
  });
  const matLeather = makeMat('mat_desert_leather', 'secondary_trim', {
    color: pal.leather, roughness: 0.70, metalness: 0.03,
    microTexture: true, microKind: 'leather'
  });
  const matGlass = makeMat('mat_lantern_glass', 'glass_clear', {
    color: '#FFF4DC', roughness: 0.12, metalness: 0.08,
    transparent: true, opacity: 0.36, depthWrite: false, side: THREE.FrontSide
  });
  const matFlame = makeMat('mat_lantern_flame', 'emissive_core', {
    color: flameHex, roughness: 0.14, metalness: 0.06,
    emissive: flameHex, emissiveIntensity: nightMode ? 1.75 : 0.24,
    dayEmissive: flameHex, dayEmissiveIntensity: 0.24,
    nightEmissive: flameHex, nightEmissiveIntensity: 1.75,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.sunbleached_oasis;
    const fHex = rHex(applied.accentColor, p.flame);
    if (matByName.mat_barrel_wood) matByName.mat_barrel_wood.color.set(p.wood);
    if (matByName.mat_barrel_wood_dark) matByName.mat_barrel_wood_dark.color.set(p.woodDark);
    if (matByName.mat_barrel_iron) matByName.mat_barrel_iron.color.set(p.iron);
    if (matByName.mat_barrel_brass) matByName.mat_barrel_brass.color.set(p.brass);
    if (matByName.mat_desert_cloth) matByName.mat_desert_cloth.color.set(p.cloth);
    if (matByName.mat_barrel_rope) matByName.mat_barrel_rope.color.set(p.rope);
    if (matByName.mat_desert_leather) matByName.mat_desert_leather.color.set(p.leather);
    if (matByName.mat_lantern_flame) {
      matByName.mat_lantern_flame.color.set(fHex);
      setDayEmissive(matByName.mat_lantern_flame, fHex, 0.24);
      setNightEmissive(matByName.mat_lantern_flame, fHex, 1.75);
    }
  });

  const bodyPairs = [[0, 0], [L.rEnd * 0.94, 0], [L.rEnd, 0.014 * S]];
  const bodySteps = 12;
  for (let i = 1; i < bodySteps; i++) {
    const u = i / bodySteps;
    bodyPairs.push([evalBarrelR(u), u * L.barrelH]);
  }
  bodyPairs.push(
    [L.rEnd, L.barrelH - 0.012 * S],
    [L.rEnd - 0.008 * S, L.barrelH],
    [L.rRimInner + 0.006 * S, L.barrelH],
    [L.rRimInner, L.barrelH - 0.008 * S],
    [L.rRimInner, L.lidY],
    [0, L.lidY]
  );
  const bodyGeo = makeLatheProfile(bodyPairs, lodSeg(24, 16), null, 38);
  const barrelMesh = markNamedPart(makeMesh('barrel_body', bodyGeo, matWood));
  animGroup.add(barrelMesh);
  bodyGeo.dispose();

  const headDiskGeo = makeLatheProfile([
    [0, 0], [L.rRimInner + 0.004 * S, 0], [L.rRimInner + 0.004 * S, 0.012 * S], [0, 0.012 * S]
  ], lodSeg(20, 14), null, 35);
  const headDisk = markNamedPart(makeMesh('barrel_top_head', headDiskGeo, matWoodDark));
  headDisk.position.set(0, L.lidY - 0.004 * S, 0);
  animGroup.add(headDisk);
  headDiskGeo.dispose();

  const battenGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.rRimInner * 1.84, 0.020 * S, 0.068 * S, 0.006 * S, 2, 2.4));
  const battenMesh = markNamedPart(makeMesh('barrel_lid_batten', battenGeo, matWood));
  battenMesh.position.set(0, L.lidY + 0.012 * S, -0.045 * S);
  battenMesh.rotation.y = (rand() - 0.5) * 0.06;
  animGroup.add(battenMesh);
  battenGeo.dispose();

  const bungGeo = makeLatheProfile([
    [0, 0], [0.026 * S, 0], [0.032 * S, 0.034 * S], [0.028 * S, 0.042 * S], [0, 0.042 * S]
  ], lodSeg(14, 10), null, 35);
  const bungMesh = markNamedPart(makeMesh('barrel_bung_plug', bungGeo, matWoodDark));
  bungMesh.position.set(0.088 * S, L.lidY + 0.002 * S, 0.082 * S);
  animGroup.add(bungMesh);
  bungGeo.dispose();

  const bungRingGeo = new THREE.TorusGeometry(0.020 * S, 0.005 * S, 7, 12);
  const bungRing = makeMesh('barrel_bung_ring', bungRingGeo, matBrass);
  bungRing.position.set(0.088 * S, L.lidY + 0.046 * S, 0.082 * S);
  bungRing.rotation.x = Math.PI * 0.18;
  animGroup.add(bungRing);
  bungRingGeo.dispose();

  const hoopUs = hoopCount === 2
    ? [0.18, 0.82]
    : hoopCount === 3
      ? [0.15, 0.48, 0.84]
      : [0.13, 0.34, 0.66, 0.87];
  const rivetGeo = new THREE.SphereGeometry(0.011 * S, 8, 6);
  for (let hIdx = 0; hIdx < hoopUs.length; hIdx++) {
    const u = hoopUs[hIdx];
    const yHoop = u * L.barrelH;
    const rSurf = evalBarrelR(u);
    const rIn = rSurf - 0.010 * S;
    const rOut = rSurf + 0.012 * S;
    const halfH = 0.024 * S;
    const hoopGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [rIn, yHoop - halfH],
      [rOut - 0.003 * S, yHoop - halfH],
      [rOut, yHoop - halfH + 0.004 * S],
      [rOut, yHoop + halfH - 0.004 * S],
      [rOut - 0.003 * S, yHoop + halfH],
      [rIn, yHoop + halfH],
      [rIn, yHoop - halfH]
    ], lodSeg(24, 16), null, 36));
    const hoopMesh = markNamedPart(makeMesh(`barrel_hoop_${hIdx + 1}`, hoopGeo, matIron));
    animGroup.add(hoopMesh);
    hoopGeo.dispose();

    const rivetCount = 6;
    for (let rv = 0; rv < rivetCount; rv++) {
      const ang = (rv / rivetCount) * Math.PI * 2 + Math.PI / 6;
      const rivet = makeMesh(`barrel_rivet_${hIdx + 1}_${rv + 1}`, rivetGeo, matBrass);
      rivet.position.set(Math.sin(ang) * (rOut + 0.001 * S), yHoop, Math.cos(ang) * (rOut + 0.001 * S));
      animGroup.add(rivet);
    }
  }
  rivetGeo.dispose();

  const plateGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0], [0.056 * S, 0], [0.056 * S, 0.014 * S], [0.046 * S, 0.022 * S], [0, 0.022 * S]
  ], lodSeg(14, 10), null, 34));
  const spigotPlate = markNamedPart(makeMesh('barrel_spigot_plate', plateGeo, matBrass));
  spigotPlate.rotation.x = Math.PI * 0.5;
  spigotPlate.position.set(0, L.yTap, L.rTapSurf - 0.010 * S);
  animGroup.add(spigotPlate);
  plateGeo.dispose();

  const spoutGeo = makeTaperedTube([
    [0, L.yTap, L.rTapSurf - 0.012 * S],
    [0, L.yTap, L.rTapSurf + 0.068 * S],
    [0, L.yTap - 0.014 * S, L.rTapSurf + 0.106 * S],
    [0, L.yTap - 0.056 * S, L.rTapSurf + 0.115 * S]
  ], [0.020 * S, 0.017 * S, 0.015 * S, 0.013 * S], lodSeg(14, 10), lodSeg(10, 8), { capEnds: true });
  const spigotSpout = markNamedPart(makeMesh('barrel_spigot_spout', spoutGeo, matBrass));
  animGroup.add(spigotSpout);
  spoutGeo.dispose();

  const valveStemGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.022 * S, 0.044 * S, 0.022 * S, 0.005 * S, 1, 2.6));
  const valveStem = makeMesh('barrel_spigot_stem', valveStemGeo, matBrass);
  valveStem.position.set(0, L.yTap + 0.022 * S, L.rTapSurf + 0.056 * S);
  animGroup.add(valveStem);
  valveStemGeo.dispose();

  const valveBarGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.088 * S, 0.018 * S, 0.020 * S, 0.006 * S, 2, 2.4));
  const valveBar = markNamedPart(makeMesh('barrel_spigot_handle', valveBarGeo, matBrass));
  valveBar.position.set(0, L.yTap + 0.044 * S, L.rTapSurf + 0.056 * S);
  animGroup.add(valveBar);
  valveBarGeo.dispose();

  const valveGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.015 * S, 0)));
  const valveGem = markNamedPart(makeMesh('barrel_valve_gem', valveGemGeo, matFlame, false));
  valveGem.position.set(0, L.yTap + 0.058 * S, L.rTapSurf + 0.056 * S);
  animGroup.add(valveGem);
  valveGemGeo.dispose();

  const bracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.028 * S, 0.058 * S, 0.068 * S, 0.006 * S, 1, 2.6));
  for (const sx of [-1, 1]) {
    const sideTag = sx > 0 ? 'l' : 'r';
    const brk = makeMesh(`barrel_handle_bracket_${sideTag}`, bracketGeo, matIron);
    brk.position.set(sx * (L.rHandleSurf - 0.004 * S), L.yHandle, 0);
    animGroup.add(brk);

    const ropeBailGeo = makeTaperedTube([
      [sx * (L.rHandleSurf + 0.006 * S), L.yHandle - 0.010 * S, -0.024 * S],
      [sx * (L.rHandleSurf + 0.046 * S), L.yHandle - 0.058 * S, -0.018 * S],
      [sx * (L.rHandleSurf + 0.052 * S), L.yHandle - 0.070 * S, 0],
      [sx * (L.rHandleSurf + 0.046 * S), L.yHandle - 0.058 * S, 0.018 * S],
      [sx * (L.rHandleSurf + 0.006 * S), L.yHandle - 0.010 * S, 0.024 * S]
    ], 0.011 * S, lodSeg(14, 10), 8, { capEnds: true });
    const ropeBail = makeMesh(`barrel_handle_rope_${sideTag}`, ropeBailGeo, matRope);
    animGroup.add(ropeBail);
    ropeBailGeo.dispose();
  }
  bracketGeo.dispose();

  const rearU = 0.56;
  const rRearSurf = evalBarrelR(rearU);
  const cleatGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, 0.032 * S, 0.036 * S, 0.007 * S, 2, 2.4));
  const rearCleat = markNamedPart(makeMesh('barrel_rear_cleat', cleatGeo, matIron));
  rearCleat.position.set(0, rearU * L.barrelH, -(rRearSurf - 0.004 * S));
  animGroup.add(rearCleat);
  cleatGeo.dispose();

  const rearRopeGeo = makeTaperedTube([
    [-0.042 * S, rearU * L.barrelH - 0.006 * S, -(rRearSurf + 0.010 * S)],
    [-0.058 * S, (rearU - 0.14) * L.barrelH, -(evalBarrelR(rearU - 0.14) + 0.028 * S)],
    [0, (rearU - 0.22) * L.barrelH, -(evalBarrelR(rearU - 0.22) + 0.034 * S)],
    [0.058 * S, (rearU - 0.14) * L.barrelH, -(evalBarrelR(rearU - 0.14) + 0.028 * S)],
    [0.042 * S, rearU * L.barrelH - 0.006 * S, -(rRearSurf + 0.010 * S)]
  ], 0.012 * S, lodSeg(16, 10), 8, { capEnds: true });
  const rearRope = makeMesh('barrel_rear_rope_loop', rearRopeGeo, matRope);
  animGroup.add(rearRope);
  rearRopeGeo.dispose();

  const matEmblemDecal = makeCanvasDecal('mat_desert_emblem', (ctx2d, w, h) => {
    drawCivilizationMotif(ctx2d, w, h, 'desert_sunburst', {
      bgColor: pal.emblemBg,
      primaryColor: pal.brass,
      accentColor: pal.cloth,
      transparentBg: true
    });
  }, { width: 256, height: 256, clipCircle: true, roughness: 0.45, metalness: 0.18 });
  mountSurfaceDecal('barrel_front_emblem', barrelMesh, matEmblemDecal, [0.19 * S, 0.19 * S], {
    face: '+z',
    shape: 'circle',
    offsetUV: [0, (L.decalU - 0.5) * L.barrelH],
    surfaceOffset: 0.0045 * S,
    conformToSurface: 'auto',
    parent: animGroup
  });

  if (hasDesertGear) {
    const clothPts = [
      [L.rRimInner * 0.48, L.lidY + 0.014 * S, -0.06 * S],
      [L.rEnd * 0.96, L.barrelH + 0.016 * S, -0.05 * S],
      [evalBarrelR(0.88) + 0.022 * S, L.barrelH * 0.88, -0.05 * S],
      [evalBarrelR(0.70) + 0.024 * S, L.barrelH * 0.70, -0.06 * S],
      [evalBarrelR(0.50) + 0.022 * S, L.barrelH * 0.50, -0.07 * S],
      [evalBarrelR(0.36) + 0.020 * S, L.barrelH * 0.36, -0.08 * S]
    ];
    const clothGeo = makeTaperedTube(clothPts, [0.068 * S, 0.076 * S, 0.082 * S, 0.084 * S, 0.080 * S, 0.074 * S], lodSeg(18, 12), 8, {
      profile: 'strap', aspect: 0.20, normalHint: [1, 0, 0], capEnds: true
    });
    const sunCloth = markNamedPart(makeMesh('desert_sun_cloth', clothGeo, matCloth));
    animGroup.add(sunCloth);
    clothGeo.dispose();

    const cantAng = 0.86;
    const cantU = 0.46;
    const rCantSurf = evalBarrelR(cantU) + 0.048 * S;
    const cantX = Math.sin(cantAng) * rCantSurf;
    const cantZ = Math.cos(cantAng) * rCantSurf;
    const cantY = cantU * L.barrelH;

    const canteenGeo = makeLatheProfile([
      [0, -0.095 * S], [0.058 * S, -0.088 * S], [0.092 * S, -0.032 * S],
      [0.092 * S, 0.032 * S], [0.056 * S, 0.082 * S], [0.024 * S, 0.098 * S],
      [0.026 * S, 0.122 * S], [0, 0.122 * S]
    ], lodSeg(16, 12), [1.0, 1.0, 0.54], 38);
    const canteenMesh = markNamedPart(makeMesh('desert_leather_canteen', canteenGeo, matLeather));
    canteenMesh.position.set(cantX, cantY, cantZ);
    canteenMesh.rotation.set(0, cantAng, -0.08);
    animGroup.add(canteenMesh);
    canteenGeo.dispose();

    const corkGeo = makeLatheProfile([
      [0, 0], [0.017 * S, 0], [0.021 * S, 0.028 * S], [0, 0.028 * S]
    ], 10, null, 34);
    const canteenCork = makeMesh('desert_canteen_cork', corkGeo, matWoodDark);
    canteenCork.position.set(cantX + 0.010 * S, cantY + 0.118 * S, cantZ);
    canteenCork.rotation.z = -0.08;
    animGroup.add(canteenCork);
    corkGeo.dispose();

    const rTopHoop = evalBarrelR(0.84) + 0.014 * S;
    const strapGeo = makeTaperedTube([
      [Math.sin(cantAng - 0.18) * rTopHoop, L.barrelH * 0.84, Math.cos(cantAng - 0.18) * rTopHoop],
      [cantX, cantY + 0.102 * S, cantZ],
      [Math.sin(cantAng + 0.18) * rTopHoop, L.barrelH * 0.84, Math.cos(cantAng + 0.18) * rTopHoop]
    ], 0.008 * S, 12, 6, { profile: 'strap', aspect: 0.45, capEnds: true });
    const canteenStrap = makeMesh('desert_canteen_strap', strapGeo, matLeather);
    animGroup.add(canteenStrap);
    strapGeo.dispose();

    const armU = 0.76;
    const rArmStart = evalBarrelR(armU);
    const armGeo = makeTaperedTube([
      [-(rArmStart - 0.018 * S), armU * L.barrelH, 0.02 * S],
      [-(rArmStart + 0.068 * S), (armU + 0.06) * L.barrelH, 0.02 * S],
      [-L.rLanternX, L.lanternHookY + 0.032 * S, 0.02 * S],
      [-L.rLanternX, L.lanternHookY, 0.02 * S]
    ], [0.016 * S, 0.014 * S, 0.012 * S, 0.010 * S], lodSeg(14, 10), 8, { capEnds: true });
    const lanternArm = markNamedPart(makeMesh('lantern_hook_arm', armGeo, matIron));
    animGroup.add(lanternArm);
    armGeo.dispose();

    const bailGeo = new THREE.TorusGeometry(0.018 * S, 0.0045 * S, 7, 12);
    const lanternBail = makeMesh('oasis_lantern_bail', bailGeo, matBrass);
    lanternBail.position.set(-L.rLanternX, L.lanternHookY - 0.014 * S, 0.02 * S);
    animGroup.add(lanternBail);
    bailGeo.dispose();

    const lanternTopY = L.lanternHookY - 0.028 * S;
    const lanternH = 0.185 * S;
    const lanternBotY = lanternTopY - lanternH;
    const rLantern = 0.064 * S;

    const capGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, 0], [rLantern * 1.12, 0], [rLantern * 1.06, 0.014 * S],
      [rLantern * 0.68, 0.044 * S], [0.020 * S, 0.062 * S], [0, 0.066 * S]
    ], lodSeg(14, 10), null, 36));
    const lanternCap = markNamedPart(makeMesh('oasis_lantern_cap', capGeo, matBrass));
    lanternCap.position.set(-L.rLanternX, lanternTopY - 0.062 * S, 0.02 * S);
    animGroup.add(lanternCap);
    capGeo.dispose();

    const baseGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, 0], [rLantern * 0.92, 0], [rLantern * 1.08, 0.022 * S],
      [rLantern * 1.02, 0.036 * S], [0, 0.036 * S]
    ], lodSeg(14, 10), null, 36));
    const lanternBase = markNamedPart(makeMesh('oasis_lantern_base', baseGeo, matBrass));
    lanternBase.position.set(-L.rLanternX, lanternBotY, 0.02 * S);
    animGroup.add(lanternBase);
    baseGeo.dispose();

    const glassH = lanternH - 0.094 * S;
    const glassGeo = new THREE.CylinderGeometry(rLantern * 0.78, rLantern * 0.72, glassH, lodSeg(14, 10), 1, false);
    const lanternGlass = markNamedPart(makeMesh('oasis_lantern_glass', glassGeo, matGlass, false));
    lanternGlass.position.set(-L.rLanternX, lanternBotY + 0.034 * S + glassH * 0.5, 0.02 * S);
    animGroup.add(lanternGlass);
    glassGeo.dispose();

    const flameGeo = makeFaceted(new THREE.OctahedronGeometry(0.028 * S, 0));
    flameGeo.scale(0.85, 1.45, 0.85);
    const lanternFlame = markNamedPart(makeMesh('oasis_lantern_flame', flameGeo, matFlame, false));
    lanternFlame.position.set(-L.rLanternX, lanternBotY + 0.034 * S + glassH * 0.48, 0.02 * S);
    animGroup.add(lanternFlame);
    flameGeo.dispose();

    for (let s = 0; s < 4; s++) {
      const ang = (s / 4) * Math.PI * 2 + Math.PI / 4;
      const sx = -L.rLanternX + Math.cos(ang) * rLantern * 0.94;
      const sz = 0.02 * S + Math.sin(ang) * rLantern * 0.94;
      makeStrutBetween(
        `oasis_lantern_strut_${s + 1}`,
        [sx, lanternBotY + 0.026 * S, sz],
        [sx, lanternTopY - 0.056 * S, sz],
        0.0055 * S,
        matBrass,
        { embed: 0.008 * S, radialSeg: 6, parent: animGroup }
      );
    }
  }

  addSocket('top_stack', animGroup, [0, L.barrelH, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('spigot_port', animGroup, [0, L.yTap - 0.056 * S, L.rTapSurf + 0.115 * S], [0, 0, 0], {
    accepts: ['pipe_port', 'vfx_status']
  });
  addAutoCollider(animGroup, {
    name: 'col_desert_barrel',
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