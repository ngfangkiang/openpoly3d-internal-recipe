// Asset: salted_fish_barrel | Pack: fishing_cozy | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | RigClass: hinge_mechanism | Pivot: bottom-center
// Cozy coopered salted-fish barrel with hinged lid, iron hoops, rope handles, salt bed, sculpted fish, and dock lantern.

export const meta = {
  id: 'salted_fish_barrel',
  name: 'Salted Fish Barrel',
  pack: 'fishing_cozy',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.48,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_container', 'fishing_storage', 'customizable_colorway'],
  sceneTags: ['fishing', 'barrel', 'salted_fish', 'dock', 'harbor', 'cozy', 'prop', 'container'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside barrel salt cavity for fish pickups, ice, or small maritime loot',
    top_stack: 'Top center of hinged barrel lid for stacking lanterns, nets, or small props',
    slot_1: 'Side rope handle mount for hanging a small scoop, tag, or dock tool'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'harbor_oak',
      options: ['harbor_oak', 'weathered_pine', 'smoked_cedar']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    barrelHeight: {
      type: 'number',
      group: 'proportion',
      default: 0.78,
      min: 0.62,
      max: 0.98,
      step: 0.04
    },
    hoopCount: {
      type: 'number',
      group: 'structure',
      default: 3,
      min: 2,
      max: 4,
      step: 1
    },
    hasFishFill: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    openAmount: {
      type: 'number',
      group: 'state',
      default: 0.65,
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
      label: 'Harbor Oak Open Barrel',
      values: { colorway: 'harbor_oak', accentColor: '', barrelHeight: 0.78, hoopCount: 3, hasFishFill: true, openAmount: 0.65, nightMode: false }
    },
    compact_min: {
      label: 'Small Sealed Salt Keg',
      values: { colorway: 'weathered_pine', accentColor: '', barrelHeight: 0.62, hoopCount: 2, hasFishFill: false, openAmount: 0.0, nightMode: false }
    },
    grand_max: {
      label: 'Grand Pier Fish Tun',
      values: { colorway: 'smoked_cedar', accentColor: '', barrelHeight: 0.98, hoopCount: 4, hasFishFill: true, openAmount: 0.85, nightMode: false }
    },
    night_or_state: {
      label: 'Night Wharf Lantern Barrel',
      values: { colorway: 'smoked_cedar', accentColor: '#FF9E2C', barrelHeight: 0.82, hoopCount: 3, hasFishFill: true, openAmount: 0.55, nightMode: true }
    },
    alt_silhouette: {
      label: 'Empty Coopered Cask',
      values: { colorway: 'weathered_pine', accentColor: '#00E5FF', barrelHeight: 0.70, hoopCount: 4, hasFishFill: false, openAmount: 0.30, nightMode: false }
    }
  },
  relatedAssets: [
    'cozy_dock_fishing_rod',
    'harbor_wooden_fish_crate',
    'brass_wharf_oil_lantern',
    'weathered_pier_mooring_bollard'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, clampInt, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeGroup, makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeLatheProfile, makeLoftSurface, makeTaperedTube,
    makeBeveledExtrude, makeSmoothBlob, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['harbor_oak', 'weathered_pine', 'smoked_cedar'], 'harbor_oak');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const barrelHeight = clamp(options.barrelHeight, 0.62, 0.98, 0.78);
  const hoopCount = clampInt(options.hoopCount, 2, 4, 3);
  const hasFishFill = options.hasFishFill !== undefined ? Boolean(options.hasFishFill) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.65);
  const nightMode = Boolean(options.nightMode);

  setAppliedOptions({
    colorway, accentColor, barrelHeight, hoopCount, hasFishFill, openAmount, nightMode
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
    harbor_oak: {
      wood: '#9C6B3F',
      darkWood: '#6E4726',
      iron: '#3A414A',
      brass: '#D4A24C',
      rope: '#D7B98A',
      fishBack: '#5D8AA8',
      fishFin: '#8EAEC2',
      salt: '#EEF5FB',
      glow: '#FF9E2C'
    },
    weathered_pine: {
      wood: '#A98A68',
      darkWood: '#765D43',
      iron: '#48515C',
      brass: '#C69D52',
      rope: '#DFC79E',
      fishBack: '#6794A7',
      fishFin: '#9AB8C6',
      salt: '#F2F7FC',
      glow: '#FFAE42'
    },
    smoked_cedar: {
      wood: '#7A492B',
      darkWood: '#4E2C19',
      iron: '#303640',
      brass: '#E0AC48',
      rope: '#C8A776',
      fishBack: '#4F7796',
      fishFin: '#82A3BC',
      salt: '#EBF3FA',
      glow: '#FF9E2C'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.harbor_oak;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = barrelHeight / 0.78;
  const barrelH = barrelHeight;
  const rBot = 0.255 * S;
  const rBelly = 0.315 * S;
  const rRim = 0.268 * S;
  const wallT = 0.032 * S;
  const rInnerRim = rRim - wallT;
  const rInnerFloor = rBelly - wallT * 1.45;
  const floorY = barrelH * 0.56;
  const lidThick = 0.036 * S;
  const rLid = rRim + 0.014 * S;
  const lidHingeY = barrelH;
  const lidHingeZ = -rRim;

  const L = strictLayout({
    S, barrelH, rBot, rBelly, rRim, wallT, rInnerRim, rInnerFloor,
    floorY, lidThick, rLid, lidHingeY, lidHingeZ, hoopCount, hasFishFill
  });

  const evalBarrelOuterR = (yVal) => {
    const t = clamp(yVal / L.barrelH, 0, 1, 0.5);
    const bulge = Math.sin(t * Math.PI);
    const baseLinear = L.rBot + (L.rRim - L.rBot) * t;
    return baseLinear + (L.rBelly - (L.rBot + L.rRim) * 0.5) * bulge;
  };

  const matWood = makeMat('mat_barrel_wood', 'wood_natural', {
    color: pal.wood,
    roughness: roleProfile.roughnessLadder?.fabricOrWood ?? 0.74,
    metalness: 0.03,
    weathering: roleProfile.weatheringPreset || 'subtle'
  });
  const matDarkWood = makeMat('mat_barrel_dark_wood', 'wood_natural', {
    color: pal.darkWood,
    roughness: 0.72,
    metalness: 0.03,
    weathering: 'subtle'
  });
  const matIron = makeMat('mat_barrel_iron', 'metal_hardware', {
    color: pal.iron,
    roughness: 0.32,
    metalness: 0.54,
    hdrMetalness: 0.88
  });
  const matBrass = makeMat('mat_barrel_brass', 'metal_hardware', {
    color: pal.brass,
    roughness: 0.26,
    metalness: 0.56,
    hdrMetalness: 0.90
  });
  const matRope = makeMat('mat_barrel_rope', 'cloth_accent', {
    color: pal.rope,
    roughness: 0.86,
    metalness: 0.0,
    microKind: 'woven_basket'
  });
  const matSalt = makeMat('mat_sea_salt', 'stone_mineral', {
    color: pal.salt,
    roughness: 0.88,
    metalness: 0.0
  });
  const matFishBody = makeMat('mat_salted_fish_body', 'organic_skin', {
    color: pal.fishBack,
    roughness: 0.42,
    metalness: 0.08,
    microKind: 'scales'
  });
  const matFishFin = makeMat('mat_salted_fish_fin', 'secondary_trim', {
    color: pal.fishFin,
    roughness: 0.48,
    metalness: 0.04
  });
  const matFishEye = makeMat('mat_salted_fish_eye', 'primary_surface', {
    color: '#1E242B',
    roughness: 0.12,
    metalness: 0.10
  });
  const matGlass = makeMat('mat_lantern_glass', 'glass_clear', {
    color: '#D8F1FF',
    roughness: 0.10,
    metalness: 0.10,
    transparent: true,
    opacity: 0.34,
    depthWrite: false
  });
  const matLanternCore = makeMat('mat_lantern_core', 'emissive_core', {
    color: glowHex,
    roughness: 0.14,
    metalness: 0.10,
    emissive: glowHex,
    emissiveIntensity: nightMode ? 1.45 : 0.22,
    dayEmissive: glowHex,
    dayEmissiveIntensity: 0.22,
    nightEmissive: glowHex,
    nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.harbor_oak;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_barrel_wood) matByName.mat_barrel_wood.color.set(p.wood);
    if (matByName.mat_barrel_dark_wood) matByName.mat_barrel_dark_wood.color.set(p.darkWood);
    if (matByName.mat_barrel_iron) matByName.mat_barrel_iron.color.set(p.iron);
    if (matByName.mat_barrel_brass) matByName.mat_barrel_brass.color.set(p.brass);
    if (matByName.mat_barrel_rope) matByName.mat_barrel_rope.color.set(p.rope);
    if (matByName.mat_sea_salt) matByName.mat_sea_salt.color.set(p.salt);
    if (matByName.mat_salted_fish_body) matByName.mat_salted_fish_body.color.set(p.fishBack);
    if (matByName.mat_salted_fish_fin) matByName.mat_salted_fish_fin.color.set(p.fishFin);
    if (matByName.mat_lantern_core) {
      matByName.mat_lantern_core.color.set(gHex);
      setDayEmissive(matByName.mat_lantern_core, gHex, 0.22);
      setNightEmissive(matByName.mat_lantern_core, gHex, 1.45);
    }
  });

  // 1. Hollow Watertight Coopered Barrel Body (Lathe)
  const barrelProfile = [[0, 0], [L.rBot * 0.96, 0]];
  const outerSteps = 10;
  for (let i = 0; i <= outerSteps; i++) {
    const y = (i / outerSteps) * L.barrelH;
    barrelProfile.push([evalBarrelOuterR(y), y]);
  }
  barrelProfile.push([L.rRim - 0.005 * S, L.barrelH + 0.004 * S]);
  barrelProfile.push([L.rInnerRim + 0.005 * S, L.barrelH + 0.004 * S]);
  barrelProfile.push([L.rInnerRim, L.barrelH]);
  barrelProfile.push([L.rInnerFloor, L.floorY]);
  barrelProfile.push([0, L.floorY]);

  const barrelGeo = makeLatheProfile(barrelProfile, 22, null, 28);
  const barrelMesh = markNamedPart(makeMesh('barrel_body', barrelGeo, matWood));
  animGroup.add(barrelMesh);
  barrelGeo.dispose();

  // Base chime collar ring
  const chimeGeo = makeLatheProfile([
    [L.rBot * 0.88, 0],
    [L.rBot + 0.008 * S, 0],
    [L.rBot + 0.008 * S, 0.036 * S],
    [L.rBot * 0.94, 0.040 * S],
    [L.rBot * 0.88, 0.036 * S],
    [L.rBot * 0.88, 0]
  ], 22, null, 30);
  const chimeMesh = markNamedPart(makeMesh('barrel_base_chime', chimeGeo, matDarkWood));
  animGroup.add(chimeMesh);
  chimeGeo.dispose();

  // Sculpted coopered stave seam accent ribs (8 evenly spaced dark-wood battens hugging outer curve)
  const stavePoints = [];
  for (let i = 0; i <= 6; i++) {
    const t = 0.06 + (i / 6) * 0.88;
    const y = t * L.barrelH;
    stavePoints.push([0, y, evalBarrelOuterR(y) - 0.002 * S]);
  }
  const staveGeo = makeTaperedTube(stavePoints, 0.007 * S, 10, 6, { profile: 'd_trim', aspect: 1.4 });
  for (let i = 0; i < 8; i++) {
    const ang = (i / 8) * Math.PI * 2 + Math.PI / 8;
    const stave = makeMesh(`barrel_stave_rib_${i + 1}`, staveGeo, matDarkWood);
    stave.rotation.y = ang;
    animGroup.add(stave);
  }
  staveGeo.dispose();

  // 2. Forged Iron Barrel Hoops + Chunky 1.5x Rivets + Rear Seam Lap Plates
  const hoopFracs = L.hoopCount === 2
    ? [0.16, 0.82]
    : L.hoopCount === 3
      ? [0.14, 0.48, 0.84]
      : [0.12, 0.36, 0.62, 0.86];
  const hoopHalfH = 0.022 * S;
  const rivetGeo = new THREE.SphereGeometry(0.011 * S, 8, 6);
  const lapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, hoopHalfH * 2.25, 0.018 * S, 0.004 * S, 1, 2.8));

  for (let hi = 0; hi < hoopFracs.length; hi++) {
    const yC = hoopFracs[hi] * L.barrelH;
    const yLo = Math.max(0.042 * S, yC - hoopHalfH);
    const yHi = Math.min(L.barrelH - 0.022 * S, yC + hoopHalfH);
    const rLo = evalBarrelOuterR(yLo);
    const rHi = evalBarrelOuterR(yHi);
    const rInLo = rLo - 0.008 * S;
    const rInHi = rHi - 0.008 * S;
    const rOutLo = rLo + 0.011 * S;
    const rOutHi = rHi + 0.011 * S;

    const hoopGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [rInLo, yLo],
      [rOutLo, yLo],
      [rOutHi, yHi],
      [rInHi, yHi],
      [rInLo, yLo]
    ], 22, null, 25));
    const hoopMesh = markNamedPart(makeMesh(`barrel_hoop_${hi + 1}`, hoopGeo, matIron));
    animGroup.add(hoopMesh);
    hoopGeo.dispose();

    const rMid = evalBarrelOuterR(yC) + 0.010 * S;
    const lap = makeMesh(`barrel_hoop_lap_${hi + 1}`, lapGeo, matBrass);
    lap.position.set(0, yC, -rMid - 0.002 * S);
    animGroup.add(lap);

    for (let ri = 0; ri < 4; ri++) {
      const a = (ri / 4) * Math.PI * 2 + Math.PI * 0.25;
      const riv = makeMesh(`barrel_hoop_${hi + 1}_rivet_${ri + 1}`, rivetGeo, matBrass);
      riv.position.set(Math.sin(a) * (rMid + 0.002 * S), yC, Math.cos(a) * (rMid + 0.002 * S));
      animGroup.add(riv);
    }
  }
  lapGeo.dispose();

  // 3. Side Hemp Rope Handles & Forged Iron Eyelet Staples
  const handleY = L.barrelH * 0.64;
  const rHandleBase = evalBarrelOuterR(handleY);
  const stapleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.026 * S, 0.036 * S, 0.036 * S, 0.006 * S, 1, 2.8));
  for (const sgn of [-1, 1]) {
    const tag = sgn > 0 ? 'l' : 'r';
    for (const sz of [-0.065 * S, 0.065 * S]) {
      const st = makeMesh(`barrel_staple_${tag}_${sz > 0 ? 'f' : 'b'}`, stapleGeo, matIron);
      st.position.set(sgn * (rHandleBase - 0.002 * S), handleY, sz);
      animGroup.add(st);
    }
    const ropePts = [
      [sgn * (rHandleBase - 0.004 * S), handleY, -0.065 * S],
      [sgn * (rHandleBase + 0.034 * S), handleY - 0.028 * S, -0.042 * S],
      [sgn * (rHandleBase + 0.048 * S), handleY - 0.044 * S, 0],
      [sgn * (rHandleBase + 0.034 * S), handleY - 0.028 * S, 0.042 * S],
      [sgn * (rHandleBase - 0.004 * S), handleY, 0.065 * S]
    ];
    const ropeGeo = makeTaperedTube(ropePts, 0.014 * S, 14, 8, { profile: 'round' });
    const ropeMesh = markNamedPart(makeMesh(`barrel_rope_handle_${tag}`, ropeGeo, matRope));
    animGroup.add(ropeMesh);
    ropeGeo.dispose();
  }
  stapleGeo.dispose();

  // 4. Front Wooden Stencil Plaque + High-Res Maritime Decal
  const plaqueY = L.barrelH * 0.48;
  const rPlaque = evalBarrelOuterR(plaqueY);
  const plaqueGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 0.135 * S, 0.024 * S, 0.008 * S, 1, 2.8));
  const plaqueMesh = markNamedPart(makeMesh('barrel_front_plaque', plaqueGeo, matDarkWood));
  plaqueMesh.position.set(0, plaqueY, rPlaque + 0.006 * S);
  animGroup.add(plaqueMesh);
  plaqueGeo.dispose();

  const matBarrelDecal = makeCanvasDecal('mat_barrel_fish_label', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#EFE2C6';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#3A414A';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);

    ctx2d.fillStyle = '#2B5B78';
    ctx2d.beginPath();
    ctx2d.ellipse(w * 0.5, h * 0.34, 42, 16, 0, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.5 - 38, h * 0.34);
    ctx2d.lineTo(w * 0.5 - 60, h * 0.21);
    ctx2d.lineTo(w * 0.5 - 60, h * 0.47);
    ctx2d.closePath();
    ctx2d.fill();
    ctx2d.fillStyle = '#EFE2C6';
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5 + 24, h * 0.31, 4, 0, Math.PI * 2);
    ctx2d.fill();

    ctx2d.fillStyle = '#2A221B';
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('SALTED FISH', w * 0.5, h * 0.67, w - 32);
    ctx2d.fillStyle = '#8B3E2F';
    ctx2d.font = 'bold 16px sans-serif';
    ctx2d.fillText('HARBOR PIER 04', w * 0.5, h * 0.85, w - 36);
  }, { width: 256, height: 128, roughness: 0.65, metalness: 0.02 });

  mountSurfaceDecal('barrel_front_label_decal', plaqueMesh, matBarrelDecal, [0.21 * S, 0.108 * S], {
    face: '+z',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // 5. Side Dock Lantern Hook & Mini Brass Wharf Lantern (Focal Affordance + Night Glow)
  const hookY = L.barrelH * 0.78;
  const rHook = evalBarrelOuterR(hookY);
  const hookArmEndX = rHook + 0.095 * S;
  const hookArmEndZ = 0.045 * S;
  const hookBracket = makeStrutBetween(
    'barrel_lantern_bracket',
    [rHook - 0.015 * S, hookY, 0.015 * S],
    [hookArmEndX, hookY + 0.012 * S, hookArmEndZ],
    0.011 * S,
    matIron,
    { parent: animGroup, embed: 0.010 * S }
  );
  markNamedPart(hookBracket);
  makeStrutBetween(
    'barrel_lantern_brace',
    [evalBarrelOuterR(hookY - 0.09 * S) - 0.015 * S, hookY - 0.09 * S, 0.015 * S],
    [hookArmEndX - 0.025 * S, hookY + 0.006 * S, hookArmEndZ - 0.008 * S],
    0.008 * S,
    matIron,
    { parent: animGroup, embed: 0.008 * S }
  );

  const lanternGroup = makeGroup('barrel_wharf_lantern');
  lanternGroup.position.set(hookArmEndX, hookY - 0.095 * S, hookArmEndZ);
  animGroup.add(lanternGroup);

  const bailRing = makeMesh('lantern_bail_ring', new THREE.TorusGeometry(0.018 * S, 0.0045 * S, 6, 12), matBrass);
  bailRing.position.set(0, 0.096 * S, 0);
  lanternGroup.add(bailRing);

  const lanternCapGeo = makeLatheProfile([
    [0, 0.084 * S],
    [0.018 * S, 0.080 * S],
    [0.056 * S, 0.056 * S],
    [0.058 * S, 0.044 * S],
    [0, 0.044 * S]
  ], 14, null, 28);
  lanternGroup.add(markNamedPart(makeMesh('lantern_brass_cap', lanternCapGeo, matBrass)));
  lanternCapGeo.dispose();

  const lanternBaseGeo = makeLatheProfile([
    [0, -0.058 * S],
    [0.046 * S, -0.058 * S],
    [0.052 * S, -0.040 * S],
    [0.044 * S, -0.032 * S],
    [0, -0.032 * S]
  ], 14, null, 28);
  lanternGroup.add(makeMesh('lantern_brass_base', lanternBaseGeo, matBrass));
  lanternBaseGeo.dispose();

  const lanternCoreGeo = makeSmoothBlob(0.024 * S, { wSeg: 10, hSeg: 8, scaleX: 0.85, scaleY: 1.35, scaleZ: 0.85, seed: 11 });
  const lanternCore = markNamedPart(makeMesh('lantern_flame_core', lanternCoreGeo, matLanternCore, false));
  lanternCore.position.set(0, 0.004 * S, 0);
  lanternGroup.add(lanternCore);
  lanternCoreGeo.dispose();

  const lanternGlassGeo = makeLatheProfile([
    [0.036 * S, -0.034 * S],
    [0.044 * S, 0.006 * S],
    [0.038 * S, 0.046 * S]
  ], 14, null, 35);
  const lanternGlass = makeMesh('lantern_glass_globe', lanternGlassGeo, matGlass, false);
  lanternGroup.add(lanternGlass);
  lanternGlassGeo.dispose();

  for (let si = 0; si < 3; si++) {
    const a = (si / 3) * Math.PI * 2;
    const gx = Math.cos(a) * 0.048 * S;
    const gz = Math.sin(a) * 0.048 * S;
    makeStrutBetween(`lantern_guard_${si + 1}`, [gx, -0.038 * S, gz], [gx, 0.046 * S, gz], 0.004 * S, matBrass, {
      parent: lanternGroup, embed: 0.005 * S
    });
  }

  // 6. Interior Sea-Salt Bed, Coarse Salt Crystals, Sculpted Salted Fish & Scoop (hasFishFill)
  if (L.hasFishFill) {
    const saltY = L.floorY + 0.045 * S;
    const saltBedGeo = makeSmoothBlob(L.rInnerRim * 0.94, {
      wSeg: 14, hSeg: 10, amp: 0.07, freq: 3.4, scaleX: 1.0, scaleY: 0.24, scaleZ: 1.0, seed: 19
    });
    const saltBed = markNamedPart(makeMesh('barrel_salt_bed', saltBedGeo, matSalt));
    saltBed.position.set(0, saltY, 0);
    animGroup.add(saltBed);
    saltBedGeo.dispose();

    const crystalGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.024 * S, 0)));
    const crystalCoords = [
      [-0.12, 0.03, 0.08], [0.13, 0.028, 0.06], [0.02, 0.034, -0.11],
      [-0.08, 0.025, -0.09], [0.09, 0.03, -0.06], [-0.02, 0.032, 0.12]
    ];
    for (let ci = 0; ci < crystalCoords.length; ci++) {
      const [cx, cy, cz] = crystalCoords[ci];
      const cr = makeMesh(`salt_crystal_${ci + 1}`, crystalGeo, matSalt);
      cr.position.set(cx * S, saltY + cy * S, cz * S);
      cr.rotation.set(rand() * 1.4, rand() * 3.1, rand() * 1.4);
      animGroup.add(cr);
    }
    crystalGeo.dispose();

    // Sculpted plump salted fish geometry (shared across 5 arranged fish inside cavity)
    const fishLen = 0.22 * S;
    const fishBodyGeo = makeLoftSurface(
      [
        [0, 0, -fishLen * 0.50],
        [0, 0.004 * S, -fishLen * 0.18],
        [0, 0.006 * S, fishLen * 0.15],
        [0, 0.002 * S, fishLen * 0.50]
      ],
      [
        { t: 0.0, profile: 'circle', scaleX: 0.009 * S, scaleY: 0.015 * S },
        { t: 0.34, profile: 'circle', scaleX: 0.024 * S, scaleY: 0.038 * S },
        { t: 0.72, profile: 'circle', scaleX: 0.028 * S, scaleY: 0.042 * S },
        { t: 1.0, profile: 'circle', scaleX: 0.008 * S, scaleY: 0.012 * S }
      ],
      { tubularSeg: 10, radialSeg: 10, normalHint: [1, 0, 0], binormalHint: [0, 1, 0], smoothCapNormals: true }
    );
    const tailFinGeo = makeBeveledExtrude(
      [[0, 0], [-0.052 * S, 0.040 * S], [-0.032 * S, 0], [-0.052 * S, -0.038 * S]],
      0.007 * S, 0.002 * S, { axis: 'x', cornerRadius: 0.004 * S, bevelSegments: 1 }
    );
    const dorsalFinGeo = makeBeveledExtrude(
      [[-0.036 * S, 0], [0.028 * S, 0.006 * S], [0.004 * S, 0.028 * S], [-0.042 * S, 0.022 * S]],
      0.006 * S, 0.0018 * S, { axis: 'x', cornerRadius: 0.003 * S, bevelSegments: 1 }
    );
    const fishEyeGeo = new THREE.SphereGeometry(0.0075 * S, 8, 6);

    const fishLayout = [
      { pos: [-0.075 * S, saltY + 0.065 * S, 0.045 * S], rot: [-0.36, 0.45, 0.25] },
      { pos: [0.068 * S, saltY + 0.072 * S, 0.055 * S], rot: [-0.42, -0.55, -0.22] },
      { pos: [0.005 * S, saltY + 0.078 * S, -0.055 * S], rot: [-0.32, 2.75, 0.18] },
      { pos: [-0.088 * S, saltY + 0.055 * S, -0.042 * S], rot: [-0.28, 1.85, -0.30] },
      { pos: [0.088 * S, saltY + 0.058 * S, -0.035 * S], rot: [-0.30, -1.95, 0.28] }
    ];

    for (let fi = 0; fi < fishLayout.length; fi++) {
      const cfg = fishLayout[fi];
      const fGrp = makeGroup(`salted_fish_${fi + 1}`);
      fGrp.position.set(cfg.pos[0], cfg.pos[1], cfg.pos[2]);
      fGrp.rotation.set(cfg.rot[0], cfg.rot[1], cfg.rot[2]);
      animGroup.add(fGrp);

      fGrp.add(markNamedPart(makeMesh(`salted_fish_body_${fi + 1}`, fishBodyGeo, matFishBody)));

      const tail = makeMesh(`salted_fish_tail_${fi + 1}`, tailFinGeo, matFishFin);
      tail.position.set(0, 0.002 * S, -fishLen * 0.46);
      fGrp.add(tail);

      const dorsal = makeMesh(`salted_fish_dorsal_${fi + 1}`, dorsalFinGeo, matFishFin);
      dorsal.position.set(0, 0.032 * S, 0.005 * S);
      fGrp.add(dorsal);

      for (const ex of [-1, 1]) {
        const eye = makeMesh(`salted_fish_eye_${fi + 1}_${ex > 0 ? 'l' : 'r'}`, fishEyeGeo, matFishEye, false);
        eye.position.set(ex * 0.017 * S, 0.011 * S, fishLen * 0.31);
        fGrp.add(eye);
      }
    }
    fishBodyGeo.dispose();
    tailFinGeo.dispose();
    dorsalFinGeo.dispose();
    fishEyeGeo.dispose();

    // Small wooden salt scoop tucked into salt bed below lid plane
    const scoopGrp = makeGroup('barrel_salt_scoop');
    scoopGrp.position.set(0.01 * S, saltY + 0.058 * S, 0.095 * S);
    scoopGrp.rotation.set(0.18, -0.65, 0.12);
    animGroup.add(scoopGrp);

    const scoopBowlGeo = makeLatheProfile([
      [0, 0], [0.026 * S, 0], [0.032 * S, 0.055 * S], [0.025 * S, 0.055 * S], [0.020 * S, 0.010 * S], [0, 0.010 * S]
    ], 12, null, 28);
    const scoopBowl = markNamedPart(makeMesh('salt_scoop_bowl', scoopBowlGeo, matDarkWood));
    scoopBowl.rotation.x = Math.PI * 0.5;
    scoopGrp.add(scoopBowl);
    scoopBowlGeo.dispose();

    const scoopHandleGeo = makeRoundedBox(0.016 * S, 0.016 * S, 0.075 * S, 0.006 * S, 1, 2.6);
    const scoopHandle = makeMesh('salt_scoop_handle', scoopHandleGeo, matWood);
    scoopHandle.position.set(0, 0, -0.034 * S);
    scoopGrp.add(scoopHandle);
    scoopHandleGeo.dispose();
  }

  // 7. Hinged Coopered Lid (Zeroed Rest Pose via lid_pivot -> lid_open_offset)
  const hingeBarrelLeafGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, 0.095 * S, 0.016 * S, 0.004 * S, 1, 2.8));
  for (const sx of [-1, 1]) {
    const bLeaf = makeMesh(`barrel_hinge_leaf_${sx > 0 ? 'l' : 'r'}`, hingeBarrelLeafGeo, matIron);
    bLeaf.position.set(sx * L.rRim * 0.36, L.barrelH - 0.052 * S, -L.rRim - 0.004 * S);
    animGroup.add(bLeaf);
  }
  hingeBarrelLeafGeo.dispose();

  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.lidHingeY, L.lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-110, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.55, 0, 0] });

  const lidGeo = makeLatheProfile([
    [0, 0],
    [L.rInnerRim - 0.006 * S, 0],
    [L.rInnerRim - 0.006 * S, 0.008 * S],
    [L.rLid, 0.008 * S],
    [L.rLid, L.lidThick - 0.006 * S],
    [L.rLid - 0.010 * S, L.lidThick],
    [0, L.lidThick + 0.012 * S]
  ], 22, null, 28);
  const lidMesh = markNamedPart(makeMesh('barrel_lid_disc', lidGeo, matWood));
  lidMesh.position.set(0, 0, L.rRim);
  lidOffset.add(lidMesh);
  lidGeo.dispose();

  // Twin lid cross-battens + brass rivets
  const battenGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.rLid * 1.38, 0.022 * S, 0.052 * S, 0.006 * S, 1, 2.8));
  for (const [bi, bz] of [[1, L.rRim - 0.095 * S], [2, L.rRim + 0.095 * S]]) {
    const batten = makeMesh(`barrel_lid_batten_${bi}`, battenGeo, matDarkWood);
    batten.position.set(0, L.lidThick + 0.012 * S, bz);
    lidOffset.add(batten);

    for (const sx of [-1, 1]) {
      const lRiv = makeMesh(`lid_batten_${bi}_rivet_${sx > 0 ? 'l' : 'r'}`, rivetGeo, matBrass);
      lRiv.position.set(sx * L.rLid * 0.52, L.lidThick + 0.022 * S, bz);
      lidOffset.add(lRiv);
    }
  }
  battenGeo.dispose();
  rivetGeo.dispose();

  // Rear iron hinge knuckles + upper strap leaves on lid
  const knuckleGeo = new THREE.CylinderGeometry(0.013 * S, 0.013 * S, 0.056 * S, 8);
  const strapLeafGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, 0.014 * S, 0.135 * S, 0.004 * S, 1, 2.8));
  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const kn = makeMesh(`lid_hinge_knuckle_${tag}`, knuckleGeo, matBrass);
    kn.rotation.z = Math.PI * 0.5;
    kn.position.set(sx * L.rRim * 0.36, 0.008 * S, 0);
    lidOffset.add(kn);

    const strap = makeMesh(`lid_hinge_strap_${tag}`, strapLeafGeo, matIron);
    strap.position.set(sx * L.rRim * 0.36, L.lidThick + 0.008 * S, 0.068 * S);
    lidOffset.add(strap);
  }
  knuckleGeo.dispose();
  strapLeafGeo.dispose();

  // Front forged iron lid handle + latch hasp
  const lidHandlePts = [
    [-0.062 * S, L.lidThick + 0.004 * S, L.rRim],
    [-0.056 * S, L.lidThick + 0.044 * S, L.rRim],
    [0, L.lidThick + 0.052 * S, L.rRim],
    [0.056 * S, L.lidThick + 0.044 * S, L.rRim],
    [0.062 * S, L.lidThick + 0.004 * S, L.rRim]
  ];
  const lidHandleGeo = makeTaperedTube(lidHandlePts, 0.011 * S, 12, 8, { profile: 'round' });
  lidOffset.add(markNamedPart(makeMesh('barrel_lid_handle', lidHandleGeo, matIron)));
  lidHandleGeo.dispose();

  const haspGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.042 * S, 0.068 * S, 0.016 * S, 0.005 * S, 1, 2.8));
  const hasp = makeMesh('barrel_lid_hasp', haspGeo, matBrass);
  hasp.position.set(0, -0.004 * S, L.rRim + L.rLid + 0.002 * S);
  lidOffset.add(hasp);
  haspGeo.dispose();

  // 8. Standard Sockets & Physics Collider
  addSocket('interior_socket', animGroup, [0, L.floorY + 0.065 * S, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', lidOffset, [0, L.lidThick + 0.028 * S, L.rRim], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', animGroup, [-(rHandleBase + 0.052 * S), handleY - 0.04 * S, 0], [0, -Math.PI * 0.5, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(animGroup, {
    name: 'col_salted_fish_barrel',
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