// Asset: farm_barrel | Pack: farm | OpenPoly3D V1.0 Recipe
// Coopered vinyl-chibi farm barrel with forged hoops, brass cider tap, harvest top modes & warm lantern charm.

export const meta = {
  id: 'farm_barrel',
  name: 'Stylized Farm Barrel',
  pack: 'farm',
  archetype: 'nature_structure',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.42,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'stackable_top', 'farm_prop', 'customizable_colorway'],
  sceneTags: ['farm', 'barrel', 'oak', 'harvest', 'cider', 'prop', 'rustic', 'diorama'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    front_entry: 'Front interaction anchor facing the stenciled harvest crest and brass tap',
    top_stack: 'Top recessed rim surface for stacking crates, lanterns, buckets, or harvest baskets',
    spigot_fx: 'Front brass tap nozzle for pouring cider or farm liquid VFX'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'aged_oak',
      options: ['aged_oak', 'orchard_cedar', 'weathered_pine']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    barrelHeight: {
      type: 'number',
      group: 'proportion',
      default: 0.86,
      min: 0.68,
      max: 1.08,
      step: 0.04
    },
    hoopCount: {
      type: 'number',
      group: 'structure',
      default: 4,
      min: 2,
      max: 4,
      step: 1
    },
    topContents: {
      type: 'select',
      group: 'structure',
      default: 'sealed_cider',
      options: ['sealed_cider', 'harvest_apples', 'open_water']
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
      label: 'Aged Oak Cider Barrel',
      values: { colorway: 'aged_oak', accentColor: '', barrelHeight: 0.86, hoopCount: 4, topContents: 'sealed_cider', nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Small Rainwater Keg',
      values: { colorway: 'weathered_pine', accentColor: '', barrelHeight: 0.68, hoopCount: 2, topContents: 'open_water', nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Grand Orchard Apple Barrel',
      values: { colorway: 'orchard_cedar', accentColor: '', barrelHeight: 1.04, hoopCount: 4, topContents: 'harvest_apples', nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Lantern-Lit Cellar Keg',
      values: { colorway: 'aged_oak', accentColor: '#FF9E2C', barrelHeight: 0.90, hoopCount: 3, topContents: 'sealed_cider', nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Cedar Harvest Tub',
      values: { colorway: 'orchard_cedar', accentColor: '#56A846', barrelHeight: 0.78, hoopCount: 3, topContents: 'harvest_apples', nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'farm_wooden_crate',
    'farm_hay_bale',
    'farm_water_trough',
    'farm_apple_basket'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, clampInt, pick, resolveHex, sat, lodSeg, strictLayout,
    inferWorldTerrainRoleProfile,
    makeMat, makeMesh, makeRoundedBox, makeBeveledExtrude, makeLatheProfile,
    makeTaperedTube, makeSmoothBlob, makeCurvedPatch, makeStrutBetween,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['aged_oak', 'orchard_cedar', 'weathered_pine'], 'aged_oak');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const barrelHeight = clamp(options.barrelHeight, 0.68, 1.08, 0.86);
  const hoopCount = clampInt(options.hoopCount, 2, 4, 4);
  const topContents = pick(options.topContents, ['sealed_cider', 'harvest_apples', 'open_water'], 'sealed_cider');
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, barrelHeight, hoopCount, topContents, nightMode, scale: scaleVal
  });

  const roleProfile = inferWorldTerrainRoleProfile({
    id: meta.id, name: meta.name, pack: meta.pack, archetype: 'nature_structure', sceneTags: meta.sceneTags, colorway
  });

  const PALETTES = {
    aged_oak:       { wood: '#9C6B3F', woodDark: '#6E4726', iron: '#3A414A', brass: '#D4A24C', apple: '#C93B4B', leaf: '#56A846', cloth: '#E8D5B5', water: '#3A8FB7', glow: '#FF9E2C' },
    orchard_cedar:  { wood: '#A85E38', woodDark: '#743B20', iron: '#433B39', brass: '#E2B254', apple: '#D9433B', leaf: '#4E9A42', cloth: '#F2E4C8', water: '#2F88A8', glow: '#FFB347' },
    weathered_pine: { wood: '#B0895A', woodDark: '#7C5D3B', iron: '#4A525C', brass: '#C99E4E', apple: '#B83A44', leaf: '#62A84E', cloth: '#DDD2BE', water: '#4299B8', glow: '#FFD166' }
  };
  const pal = PALETTES[colorway] || PALETTES.aged_oak;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const H = barrelHeight * S;
  const rEnd = 0.238 * S;
  const rBelly = 0.298 * S;
  const chimeH = 0.044 * S;
  const staveThick = 0.032 * S;
  const hoopH = 0.044 * S;
  const hoopThick = 0.011 * S;
  const rInnerTop = rEnd - staveThick;
  const topFloorY = H - chimeH;
  const spigotY = H * 0.225;
  const handleY = H * 0.55;
  const L = strictLayout({
    S, H, rEnd, rBelly, chimeH, staveThick, hoopH, hoopThick, rInnerTop, topFloorY, spigotY, handleY, hoopCount
  });

  const evalBarrelR = (y) => {
    const t = sat(y / L.H);
    return L.rEnd + (L.rBelly - L.rEnd) * Math.sin(t * Math.PI);
  };

  const matWood = makeMat('mat_barrel_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.74, metalness: 0.02, weathering: roleProfile.weatheringPreset
  });
  const matWoodDark = makeMat('mat_barrel_wood_dark', 'wood_natural', {
    color: pal.woodDark, roughness: 0.78, metalness: 0.02, weathering: roleProfile.weatheringPreset
  });
  const matIron = makeMat('mat_barrel_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86
  });
  const matBrass = makeMat('mat_barrel_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matApple = makeMat('mat_barrel_apple', 'organic_skin', {
    color: pal.apple, roughness: 0.38, metalness: 0.04
  });
  const matLeaf = makeMat('mat_barrel_leaf', 'cloth_accent', {
    color: pal.leaf, roughness: 0.52, metalness: 0.02
  });
  const matCloth = makeMat('mat_barrel_cloth', 'cloth_accent', {
    color: pal.cloth, roughness: 0.84, metalness: 0.0, microKind: 'woven_basket'
  });
  const matWater = makeMat('mat_barrel_water', 'glass_clear', {
    color: pal.water, roughness: 0.10, metalness: 0.14
  });
  const matGlow = makeMat('mat_barrel_glow', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.12,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.18,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.18,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.aged_oak;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_barrel_wood) matByName.mat_barrel_wood.color.set(p.wood);
    if (matByName.mat_barrel_wood_dark) matByName.mat_barrel_wood_dark.color.set(p.woodDark);
    if (matByName.mat_barrel_iron) matByName.mat_barrel_iron.color.set(p.iron);
    if (matByName.mat_barrel_brass) matByName.mat_barrel_brass.color.set(p.brass);
    if (matByName.mat_barrel_apple) matByName.mat_barrel_apple.color.set(p.apple);
    if (matByName.mat_barrel_leaf) matByName.mat_barrel_leaf.color.set(p.leaf);
    if (matByName.mat_barrel_cloth) matByName.mat_barrel_cloth.color.set(p.cloth);
    if (matByName.mat_barrel_water) matByName.mat_barrel_water.color.set(p.water);
    if (matByName.mat_barrel_glow) {
      matByName.mat_barrel_glow.color.set(gHex);
      setDayEmissive(matByName.mat_barrel_glow, gHex, 0.18);
      setNightEmissive(matByName.mat_barrel_glow, gHex, 1.45);
    }
  });

  // Primary coopered barrel hull with recessed top croze lip
  const bodyPts = [[0, 0], [L.rEnd - 0.008 * S, 0]];
  const bodySteps = 14;
  for (let i = 0; i <= bodySteps; i++) {
    const t = i / bodySteps;
    const y = 0.010 * S + t * (L.H - 0.020 * S);
    bodyPts.push([evalBarrelR(y), y]);
  }
  bodyPts.push([L.rEnd - 0.006 * S, L.H]);
  bodyPts.push([L.rInnerTop + 0.005 * S, L.H]);
  bodyPts.push([L.rInnerTop, L.H - 0.008 * S]);
  bodyPts.push([L.rInnerTop, L.topFloorY]);
  bodyPts.push([0, L.topFloorY]);

  const barrelGeo = makeLatheProfile(bodyPts, lodSeg(24, 16));
  const barrelMesh = markNamedPart(makeMesh('barrel_body', barrelGeo, matWood));
  animGroup.add(barrelMesh);
  barrelGeo.dispose();

  // Subtle vertical coopered stave seam battens around perimeter (every 45 deg, clear of front crest)
  const staveSeamAngles = [Math.PI * 0.25, Math.PI * 0.5, Math.PI * 0.75, Math.PI, -Math.PI * 0.75, -Math.PI * 0.5, -Math.PI * 0.25];
  for (let si = 0; si < staveSeamAngles.length; si++) {
    const ang = staveSeamAngles[si];
    const pts = [];
    for (let k = 0; k <= 6; k++) {
      const y = (0.04 + (k / 6) * 0.92) * L.H;
      const r = evalBarrelR(y) - 0.002 * S;
      pts.push([Math.sin(ang) * r, y, Math.cos(ang) * r]);
    }
    const seamGeo = makeTaperedTube(pts, 0.0055 * S, 8, 5, { profile: 'd_trim' });
    const seam = makeMesh(`barrel_stave_seam_${si + 1}`, seamGeo, matWoodDark);
    animGroup.add(seam);
    seamGeo.dispose();
  }

  // Secondary forged iron hoops + back lap-joint clasps + domed rivets
  const hoopFracs = L.hoopCount === 2
    ? [0.14, 0.86]
    : (L.hoopCount === 3 ? [0.14, 0.68, 0.86] : [0.13, 0.32, 0.68, 0.87]);
  const rivetGeo = new THREE.SphereGeometry(0.011 * S, 8, 6);
  const claspGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.048 * S, L.hoopH + 0.010 * S, 0.018 * S, 0.005 * S, 1, 2.5));

  for (let hi = 0; hi < hoopFracs.length; hi++) {
    const yMid = hoopFracs[hi] * L.H;
    const y0 = yMid - L.hoopH * 0.5;
    const y1 = yMid + L.hoopH * 0.5;
    const r0In = evalBarrelR(y0) - 0.005 * S;
    const r1In = evalBarrelR(y1) - 0.005 * S;
    const r0Out = evalBarrelR(y0) + L.hoopThick;
    const r1Out = evalBarrelR(y1) + L.hoopThick;
    const hoopGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [r0In, y0], [r0Out - 0.003 * S, y0], [r0Out, y0 + 0.005 * S],
      [r1Out, y1 - 0.005 * S], [r1Out - 0.003 * S, y1], [r1In, y1], [r0In, y0]
    ], lodSeg(24, 16)));
    const hoopMesh = markNamedPart(makeMesh(`barrel_hoop_${hi + 1}`, hoopGeo, matIron));
    animGroup.add(hoopMesh);
    hoopGeo.dispose();

    // Rear staggered lap-joint clasp for back-3/4 craft detail
    const claspAng = Math.PI + (hi % 2 === 0 ? 0.24 : -0.24);
    const rMidOut = evalBarrelR(yMid) + L.hoopThick * 0.85;
    const clasp = makeMesh(`hoop_clasp_${hi + 1}`, claspGeo, matIron);
    clasp.position.set(Math.sin(claspAng) * rMidOut, yMid, Math.cos(claspAng) * rMidOut);
    clasp.rotation.y = claspAng;
    animGroup.add(clasp);

    // 4 chunky brass rivets per hoop
    const rivetAngles = [Math.PI * 0.22, -Math.PI * 0.22, Math.PI * 0.78, -Math.PI * 0.78];
    for (let ri = 0; ri < rivetAngles.length; ri++) {
      const a = rivetAngles[ri];
      const rRiv = evalBarrelR(yMid) + L.hoopThick + 0.002 * S;
      const riv = makeMesh(`hoop_${hi + 1}_rivet_${ri + 1}`, rivetGeo, matBrass);
      riv.position.set(Math.sin(a) * rRiv, yMid, Math.cos(a) * rRiv);
      animGroup.add(riv);
    }
  }
  rivetGeo.dispose();
  claspGeo.dispose();

  // Twin side forged carry handles (+X / -X)
  const rHandleMount = evalBarrelR(L.handleY);
  const plateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.022 * S, 0.088 * S, 0.068 * S, 0.007 * S, 1, 2.4));
  const ringGeo = new THREE.TorusGeometry(0.052 * S, 0.011 * S, 8, 16);
  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const plate = makeMesh(`handle_plate_${tag}`, plateGeo, matIron);
    plate.position.set(sx * (rHandleMount + 0.002 * S), L.handleY, 0);
    animGroup.add(plate);

    const ring = markNamedPart(makeMesh(`handle_ring_${tag}`, ringGeo, matBrass));
    ring.rotation.y = Math.PI * 0.5;
    ring.rotation.z = sx * 0.24;
    ring.position.set(sx * (rHandleMount + 0.020 * S), L.handleY - 0.032 * S, 0);
    animGroup.add(ring);
  }
  plateGeo.dispose();
  ringGeo.dispose();

  // Front harvest emblem decal (circular stencil centered between hoops on +Z)
  const matCrestDecal = makeCanvasDecal('mat_barrel_harvest_decal', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    ctx2d.fillStyle = '#5B3A1E';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, w * 0.46, 0, Math.PI * 2);
    ctx2d.fill();

    ctx2d.strokeStyle = '#E6B84C';
    ctx2d.lineWidth = 10;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, w * 0.41, 0, Math.PI * 2);
    ctx2d.stroke();

    ctx2d.strokeStyle = '#F5DFB0';
    ctx2d.lineWidth = 4;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, w * 0.34, 0, Math.PI * 2);
    ctx2d.stroke();

    // Stylized wheat & harvest emblem
    ctx2d.fillStyle = '#E6B84C';
    ctx2d.beginPath();
    ctx2d.ellipse(cx - 24, cy - 10, 14, 28, -0.4, 0, Math.PI * 2);
    ctx2d.ellipse(cx + 24, cy - 10, 14, 28, 0.4, 0, Math.PI * 2);
    ctx2d.fill();

    ctx2d.fillStyle = '#D9433B';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy + 6, 26, 0, Math.PI * 2);
    ctx2d.fill();

    ctx2d.fillStyle = '#56A846';
    ctx2d.beginPath();
    ctx2d.ellipse(cx + 12, cy - 22, 16, 8, -0.5, 0, Math.PI * 2);
    ctx2d.fill();

    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('HARVEST', cx, cy + 68, w * 0.56);
  }, { width: 256, height: 256, clipCircle: true, roughness: 0.62, metalness: 0.08 });

  mountSurfaceDecal('barrel_front_crest', barrelMesh, matCrestDecal, [0.20 * S, 0.20 * S], {
    face: '+z',
    shape: 'circle',
    offsetUV: [0, 0],
    surfaceOffset: 0.0045 * S,
    conformToSurface: 'auto',
    parent: animGroup
  });

  // Front brass cider spigot tap (full tap on sealed_cider, compact drain plug on open variants)
  const rSpigotMount = evalBarrelR(L.spigotY);
  const rosetteGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [
      [-0.030 * S, 0.015 * S], [-0.015 * S, 0.030 * S], [0.015 * S, 0.030 * S], [0.030 * S, 0.015 * S],
      [0.030 * S, -0.015 * S], [0.015 * S, -0.030 * S], [-0.015 * S, -0.030 * S], [-0.030 * S, -0.015 * S]
    ],
    0.022 * S, 0.005 * S, { axis: 'z', bevelSegments: 1 }
  ));
  const rosette = markNamedPart(makeMesh('spigot_rosette', rosetteGeo, matBrass));
  rosette.position.set(0, L.spigotY, rSpigotMount - 0.002 * S);
  animGroup.add(rosette);
  rosetteGeo.dispose();

  if (topContents === 'sealed_cider') {
    const spoutGeo = makeTaperedTube(
      [
        [0, L.spigotY, rSpigotMount - 0.014 * S],
        [0, L.spigotY, rSpigotMount + 0.068 * S],
        [0, L.spigotY - 0.010 * S, rSpigotMount + 0.088 * S],
        [0, L.spigotY - 0.044 * S, rSpigotMount + 0.092 * S]
      ],
      [0.019 * S, 0.016 * S, 0.014 * S, 0.012 * S],
      12, 10
    );
    const spout = markNamedPart(makeMesh('spigot_spout', spoutGeo, matBrass));
    animGroup.add(spout);
    spoutGeo.dispose();

    const valveStemGeo = new THREE.CylinderGeometry(0.011 * S, 0.013 * S, 0.038 * S, 8);
    const valveStem = makeMesh('spigot_valve_stem', valveStemGeo, matBrass);
    valveStem.position.set(0, L.spigotY + 0.024 * S, rSpigotMount + 0.056 * S);
    animGroup.add(valveStem);
    valveStemGeo.dispose();

    const valveBarGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.072 * S, 0.016 * S, 0.018 * S, 0.005 * S, 1, 2.4));
    const valveBar = markNamedPart(makeMesh('spigot_valve_handle', valveBarGeo, matIron));
    valveBar.position.set(0, L.spigotY + 0.042 * S, rSpigotMount + 0.056 * S);
    animGroup.add(valveBar);
    valveBarGeo.dispose();
  } else {
    const drainPlugGeo = makeLatheProfile(
      [[0, 0], [0.016 * S, 0], [0.020 * S, 0.024 * S], [0.015 * S, 0.032 * S], [0, 0.032 * S]],
      12
    );
    const drainPlug = makeMesh('barrel_drain_bung', drainPlugGeo, matWoodDark);
    drainPlug.rotation.x = Math.PI * 0.5;
    drainPlug.position.set(0, L.spigotY, rSpigotMount - 0.004 * S);
    animGroup.add(drainPlug);
    drainPlugGeo.dispose();
  }

  // Hero asymmetric focal accent: hanging mini brass farm lantern on upper front-left hoop
  const hookAng = 0.68;
  const hookY = hoopFracs[hoopFracs.length - 1] * L.H;
  const rHookBase = evalBarrelR(hookY) + L.hoopThick;
  const hookBasePos = [Math.sin(hookAng) * (rHookBase - 0.010 * S), hookY, Math.cos(hookAng) * (rHookBase - 0.010 * S)];
  const hookTipPos = [Math.sin(hookAng) * (rHookBase + 0.068 * S), hookY + 0.014 * S, Math.cos(hookAng) * (rHookBase + 0.068 * S)];
  const lanternHook = makeStrutBetween('lantern_hook_arm', hookBasePos, hookTipPos, [0.009 * S, 0.007 * S], matIron, {
    embedA: 0.012 * S, embedB: 0.004 * S, parent: animGroup
  });
  markNamedPart(lanternHook);

  const lanternTopPos = [hookTipPos[0], hookTipPos[1] - 0.040 * S, hookTipPos[2]];
  makeStrutBetween('lantern_chain_link', hookTipPos, lanternTopPos, 0.005 * S, matBrass, {
    embedA: 0.004 * S, embedB: 0.006 * S, parent: animGroup
  });

  const rLantern = 0.036 * S;
  const lanternCapGeo = makeLatheProfile([
    [0, 0.036 * S], [0.014 * S, 0.034 * S], [rLantern * 1.15, 0.012 * S], [rLantern * 1.05, 0], [0, 0]
  ], 12);
  const lanternCap = makeMesh('lantern_cap', lanternCapGeo, matBrass);
  lanternCap.position.set(lanternTopPos[0], lanternTopPos[1] - 0.030 * S, lanternTopPos[2]);
  animGroup.add(lanternCap);
  lanternCapGeo.dispose();

  const lanternCoreGeo = makeLatheProfile([
    [0, 0], [rLantern * 0.78, 0], [rLantern * 0.88, 0.034 * S], [rLantern * 0.76, 0.068 * S], [0, 0.068 * S]
  ], 12);
  const lanternCore = markNamedPart(makeMesh('lantern_glow_core', lanternCoreGeo, matGlow, false));
  lanternCore.position.set(lanternTopPos[0], lanternTopPos[1] - 0.096 * S, lanternTopPos[2]);
  animGroup.add(lanternCore);
  lanternCoreGeo.dispose();

  const lanternFootGeo = makeLatheProfile([
    [0, 0], [rLantern * 0.92, 0], [rLantern * 1.04, 0.014 * S], [0, 0.014 * S]
  ], 12);
  const lanternFoot = makeMesh('lantern_base', lanternFootGeo, matIron);
  lanternFoot.position.set(lanternTopPos[0], lanternTopPos[1] - 0.110 * S, lanternTopPos[2]);
  animGroup.add(lanternFoot);
  lanternFootGeo.dispose();

  // Top-down mode storytelling (topContents structure knob)
  let topStackY = L.H;
  if (topContents === 'sealed_cider') {
    const plankOffsets = [[-0.088 * S, 0.072 * S, 0.34 * S, 0.000], [0, 0.086 * S, 0.39 * S, 0.003 * S], [0.088 * S, 0.072 * S, 0.34 * S, -0.002 * S]];
    for (let pi = 0; pi < plankOffsets.length; pi++) {
      const [px, pw, pd, dy] = plankOffsets[pi];
      const plankGeo = makeRoundedBox(pw, 0.016 * S, pd, 0.005 * S, 1, 2.4);
      const plank = makeMesh(`top_lid_plank_${pi + 1}`, plankGeo, pi === 1 ? matWood : matWoodDark);
      plank.position.set(px, L.topFloorY + 0.008 * S + dy, 0);
      animGroup.add(plank);
      plankGeo.dispose();
    }

    const rBung = 0.026 * S;
    const bungGeo = makeLatheProfile([
      [0, 0], [rBung * 0.85, 0], [rBung, 0.026 * S], [rBung * 0.90, 0.034 * S], [0, 0.034 * S]
    ], 12);
    const bung = markNamedPart(makeMesh('top_bung_stopper', bungGeo, matWoodDark));
    bung.position.set(0.058 * S, L.topFloorY + 0.010 * S, 0.042 * S);
    animGroup.add(bung);
    bungGeo.dispose();

    const clothGeo = makeCurvedPatch(0.16 * S, 0.14 * S, 0.012 * S, 0.35, 0.25, { segX: 8, segY: 8, oval: 0.25 });
    const cloth = markNamedPart(makeMesh('top_burlap_cloth', clothGeo, matCloth));
    cloth.rotation.set(-Math.PI * 0.5, 0.42, 0.06);
    cloth.position.set(-0.068 * S, L.topFloorY + 0.024 * S, -0.048 * S);
    animGroup.add(cloth);
    clothGeo.dispose();
    topStackY = L.H;
  } else if (topContents === 'harvest_apples') {
    const linerGeo = makeLatheProfile([
      [0, 0], [L.rInnerTop - 0.004 * S, 0], [L.rInnerTop - 0.002 * S, 0.022 * S], [0, 0.026 * S]
    ], 16);
    const liner = makeMesh('apple_straw_liner', linerGeo, matCloth);
    liner.position.set(0, L.topFloorY - 0.004 * S, 0);
    animGroup.add(liner);
    linerGeo.dispose();

    const rApple = 0.056 * S;
    const ringRadius = L.rInnerTop - rApple - 0.012 * S;
    const applePlacements = [];
    for (let ai = 0; ai < 6; ai++) {
      const a = (ai / 6) * Math.PI * 2 + 0.22;
      applePlacements.push([Math.cos(a) * ringRadius, L.topFloorY + rApple * 0.82, Math.sin(a) * ringRadius, ai + 1]);
    }
    applePlacements.push([0.006 * S, L.topFloorY + rApple * 1.48, -0.008 * S, 7]);
    applePlacements.push([-0.058 * S, L.topFloorY + rApple * 1.32, 0.046 * S, 8]);

    const stemGeo = new THREE.CylinderGeometry(0.004 * S, 0.006 * S, 0.024 * S, 6);
    const leafGeo = makeBeveledExtrude(
      [[0, 0], [0.022 * S, 0.014 * S], [0.042 * S, 0.004 * S], [0.020 * S, -0.012 * S]],
      0.005 * S, 0.002 * S, { axis: 'y', bevelSegments: 1 }
    );

    for (let i = 0; i < applePlacements.length; i++) {
      const [ax, ay, az, seedNum] = applePlacements[i];
      const appleGeo = makeSmoothBlob(rApple, {
        wSeg: 10, hSeg: 8, amp: 0.06, freq: 2.6, scaleX: 1.04, scaleY: 0.90, scaleZ: 1.02, seed: seedNum * 13
      });
      const apple = makeMesh(`harvest_apple_${i + 1}`, appleGeo, matApple);
      apple.position.set(ax, ay, az);
      apple.rotation.set((rand() - 0.5) * 0.25, rand() * Math.PI * 2, (rand() - 0.5) * 0.25);
      animGroup.add(apple);
      appleGeo.dispose();

      if (i >= 5) {
        const stem = makeMesh(`harvest_apple_stem_${i + 1}`, stemGeo, matWoodDark);
        stem.position.set(ax, ay + rApple * 0.88, az);
        stem.rotation.z = (i % 2 === 0 ? 1 : -1) * 0.22;
        animGroup.add(stem);

        const leaf = makeMesh(`harvest_apple_leaf_${i + 1}`, leafGeo, matLeaf);
        leaf.position.set(ax + 0.004 * S, ay + rApple * 0.94, az);
        leaf.rotation.set(0.25, i * 1.4, 0.18);
        animGroup.add(leaf);
      }
    }
    stemGeo.dispose();
    leafGeo.dispose();
    topStackY = L.topFloorY + rApple * 2.35;
  } else {
    const waterY = L.topFloorY + 0.018 * S;
    const waterGeo = makeLatheProfile([
      [0, 0], [L.rInnerTop - 0.003 * S, 0], [L.rInnerTop - 0.003 * S, 0.016 * S],
      [L.rInnerTop * 0.55, 0.020 * S], [L.rInnerTop * 0.28, 0.017 * S], [0, 0.019 * S]
    ], 20);
    const waterMesh = markNamedPart(makeMesh('barrel_water_surface', waterGeo, matWater));
    waterMesh.position.set(0, L.topFloorY - 0.002 * S, 0);
    animGroup.add(waterMesh);
    waterGeo.dispose();

    // Sculpted wooden water dipper resting across the rim
    const ladleCupGeo = makeLatheProfile([
      [0, 0], [0.044 * S, 0], [0.056 * S, 0.052 * S], [0.046 * S, 0.052 * S], [0.036 * S, 0.012 * S], [0, 0.012 * S]
    ], 14);
    const ladleCup = markNamedPart(makeMesh('water_dipper_cup', ladleCupGeo, matWoodDark));
    ladleCup.position.set(-0.045 * S, waterY - 0.010 * S, -0.020 * S);
    ladleCup.rotation.set(0.18, 0.35, -0.22);
    animGroup.add(ladleCup);
    ladleCupGeo.dispose();

    const ladleHandleGeo = makeTaperedTube(
      [
        [-0.012 * S, waterY + 0.024 * S, -0.004 * S],
        [0.095 * S, L.H + 0.014 * S, 0.048 * S],
        [0.245 * S, L.H + 0.034 * S, 0.118 * S]
      ],
      [0.012 * S, 0.011 * S, 0.014 * S],
      10, 8
    );
    const ladleHandle = markNamedPart(makeMesh('water_dipper_handle', ladleHandleGeo, matWood));
    animGroup.add(ladleHandle);
    ladleHandleGeo.dispose();
    topStackY = L.H + 0.025 * S;
  }

  addSocket('front_entry', animGroup, [0, 0, L.rBelly + 0.18 * S], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('top_stack', animGroup, [0, topStackY, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup', 'vfx_status']
  });
  addSocket('spigot_fx', animGroup, [0, L.spigotY - 0.044 * S, rSpigotMount + 0.092 * S], [0, 0, 0], {
    accepts: ['vfx_status', 'vfx_impact']
  });

  addAutoCollider(animGroup, {
    name: 'col_farm_barrel',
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