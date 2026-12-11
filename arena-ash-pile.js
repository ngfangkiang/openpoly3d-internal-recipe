// Asset: arena_ash_pile | Pack: destructible_debris | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: static_diorama | Pivot: bottom-center
// Sculpted arena ash mound with scorched flagstones, charred timber, smoldering embers, and battle debris.

export const meta = {
  id: 'arena_ash_pile',
  name: 'Arena Ash Pile',
  pack: 'destructible_debris',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.9,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'destructible_cover', 'ambient_light_source', 'customizable_colorway'],
  sceneTags: ['arena', 'ash', 'debris', 'embers', 'battlefield', 'gladiator', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Crown of the ash mound for planting banners, weapons, or small loot props',
    interior_socket: 'Smoldering crater center for ember VFX, smoke emitters, or buried pickups'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'colosseum_cinder',
      options: ['colosseum_cinder', 'volcanic_soot', 'arcane_pyre']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    moundRadius: {
      type: 'number',
      group: 'proportion',
      default: 0.78,
      min: 0.55,
      max: 1.10,
      step: 0.05
    },
    hasBattleDebris: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasEmberCore: {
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
      label: 'Colosseum Cinder Mound',
      values: { colorway: 'colosseum_cinder', accentColor: '', moundRadius: 0.78, hasBattleDebris: true, hasEmberCore: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Cold Soot Heap',
      values: { colorway: 'volcanic_soot', accentColor: '', moundRadius: 0.58, hasBattleDebris: false, hasEmberCore: false, nightMode: false, scale: 0.8 }
    },
    grand_max: {
      label: 'Grand Arena Pyre',
      values: { colorway: 'colosseum_cinder', accentColor: '', moundRadius: 1.05, hasBattleDebris: true, hasEmberCore: true, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Arcane Night Embers',
      values: { colorway: 'arcane_pyre', accentColor: '#00E5FF', moundRadius: 0.82, hasBattleDebris: true, hasEmberCore: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Wide Volcanic Slag Pile',
      values: { colorway: 'volcanic_soot', accentColor: '#FF6A00', moundRadius: 0.92, hasBattleDebris: false, hasEmberCore: true, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'arena_iron_brazier',
    'broken_gladiator_shield',
    'scorched_arena_barricade',
    'arena_weapon_rack'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, rand, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeGroup, makeMat, makeMesh, makeRoundedBox, makeLatheProfile, makeSmoothBlob,
    makeTaperedTube, makeDiamondBlade, makeCurvedPatch, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['colosseum_cinder', 'volcanic_soot', 'arcane_pyre'], 'colosseum_cinder');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const moundRadius = clamp(options.moundRadius, 0.55, 1.10, 0.78);
  const hasBattleDebris = options.hasBattleDebris !== undefined ? Boolean(options.hasBattleDebris) : true;
  const hasEmberCore = options.hasEmberCore !== undefined ? Boolean(options.hasEmberCore) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, moundRadius, hasBattleDebris, hasEmberCore, nightMode, scale: scaleVal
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
    colosseum_cinder: {
      ash: '#73706B',
      soot: '#383635',
      stone: '#8C8173',
      wood: '#4B392C',
      iron: '#3E444D',
      bronze: '#C49245',
      ember: '#FF7A1A'
    },
    volcanic_soot: {
      ash: '#54565C',
      soot: '#2A2C31',
      stone: '#62666F',
      wood: '#3A322E',
      iron: '#343A42',
      bronze: '#9D7B52',
      ember: '#FF551A'
    },
    arcane_pyre: {
      ash: '#606370',
      soot: '#2D2F3B',
      stone: '#777B8C',
      wood: '#3E3645',
      iron: '#3A4252',
      bronze: '#B89B5E',
      ember: '#00E5FF'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.colosseum_cinder;
  const emberHex = resolveHex(accentColor, pal.ember);

  const S = scaleVal;
  const rMound = moundRadius * S;
  const moundH = 0.44 * S * (0.78 + 0.28 * (moundRadius / 0.78));
  const skirtH = 0.14 * S;
  const rShield = 0.22 * S;
  const rSpear = 0.022 * S;
  const rCoal = 0.052 * S;
  const rLink = 0.048 * S;
  const rRock = 0.068 * S;

  const L = strictLayout({
    S,
    rMound,
    moundH,
    skirtH,
    rShield,
    rSpear,
    rCoal,
    rLink,
    rRock,
    hasBattleDebris,
    hasEmberCore,
    smoothness: roleProfile.smoothness || 2.35
  });

  const matAsh = makeMat('mat_ash_mound', 'stone_mineral', {
    color: pal.ash, roughness: 0.92, metalness: 0.0, weathering: 'subtle'
  });
  const matSoot = makeMat('mat_soot_dark', 'stone_mineral', {
    color: pal.soot, roughness: 0.88, metalness: 0.02, weathering: 'subtle'
  });
  const matStone = makeMat('mat_flagstone', 'stone_mineral', {
    color: pal.stone, roughness: 0.84, metalness: 0.02, weathering: 'subtle'
  });
  const matWood = makeMat('mat_charred_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.78, metalness: 0.03, microKind: 'bark', weathering: 'subtle'
  });
  const matIron = makeMat('mat_forged_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.30, metalness: 0.54, hdrMetalness: 0.88
  });
  const matBronze = makeMat('mat_arena_bronze', 'metal_hardware', {
    color: pal.bronze, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matEmber = makeMat('mat_ember_core', 'emissive_core', {
    color: emberHex,
    roughness: 0.16,
    metalness: 0.12,
    emissive: emberHex,
    emissiveIntensity: nightMode ? 1.65 : 0.42,
    dayEmissive: emberHex,
    dayEmissiveIntensity: 0.42,
    nightEmissive: emberHex,
    nightEmissiveIntensity: 1.65,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.colosseum_cinder;
    const eHex = rHex(applied.accentColor, p.ember);
    if (matByName.mat_ash_mound) matByName.mat_ash_mound.color.set(p.ash);
    if (matByName.mat_soot_dark) matByName.mat_soot_dark.color.set(p.soot);
    if (matByName.mat_flagstone) matByName.mat_flagstone.color.set(p.stone);
    if (matByName.mat_charred_wood) matByName.mat_charred_wood.color.set(p.wood);
    if (matByName.mat_forged_iron) matByName.mat_forged_iron.color.set(p.iron);
    if (matByName.mat_arena_bronze) matByName.mat_arena_bronze.color.set(p.bronze);
    if (matByName.mat_ember_core) {
      matByName.mat_ember_core.color.set(eHex);
      setDayEmissive(matByName.mat_ember_core, eHex, 0.42);
      setNightEmissive(matByName.mat_ember_core, eHex, 1.65);
    }
  });

  const skirtGeo = makeLatheProfile([
    [0, 0],
    [L.rMound * 1.04, 0],
    [L.rMound * 0.98, L.skirtH * 0.34],
    [L.rMound * 0.78, L.skirtH * 0.76],
    [L.rMound * 0.46, L.skirtH],
    [0, L.skirtH]
  ], 18, [1.04, 1.0, 0.94], 32);
  const ashSkirt = markNamedPart(makeMesh('ash_base_skirt', skirtGeo, matAsh));
  ashSkirt.position.set(0, 0, 0);
  animGroup.add(ashSkirt);
  skirtGeo.dispose();

  const mainMoundGeo = makeSmoothBlob(L.rMound * 0.66, {
    wSeg: 16, hSeg: 12, amp: 0.11, freq: 2.6, scaleX: 1.08, scaleY: 0.64, scaleZ: 0.98, seed: 11
  });
  const mainMound = markNamedPart(makeMesh('ash_primary_mound', mainMoundGeo, matAsh));
  mainMound.position.set(0, L.moundH * 0.42, 0);
  animGroup.add(mainMound);
  mainMoundGeo.dispose();

  const driftDefs = [
    { name: 'ash_drift_front_l', x: -L.rMound * 0.38, z: L.rMound * 0.30, r: L.rMound * 0.42, sy: 0.50, seed: 23 },
    { name: 'ash_drift_rear_r', x: L.rMound * 0.36, z: -L.rMound * 0.32, r: L.rMound * 0.44, sy: 0.52, seed: 37 }
  ];
  for (const d of driftDefs) {
    const dGeo = makeSmoothBlob(d.r, {
      wSeg: 12, hSeg: 9, amp: 0.10, freq: 2.8, scaleX: 1.12, scaleY: d.sy, scaleZ: 0.95, seed: d.seed
    });
    const drift = markNamedPart(makeMesh(d.name, dGeo, matSoot));
    drift.position.set(d.x, d.r * d.sy * 0.58, d.z);
    animGroup.add(drift);
    dGeo.dispose();
  }

  const rimOffsets = [
    [-0.24, 0.20, 0.14],
    [0.24, 0.18, 0.13],
    [0.20, -0.22, 0.14],
    [-0.22, -0.20, 0.13]
  ];
  for (const [idx, [rx, rz, rr]] of rimOffsets.entries()) {
    const clumpGeo = makeSmoothBlob(L.rMound * rr, {
      wSeg: 10, hSeg: 8, amp: 0.12, freq: 3.1, scaleX: 1.15, scaleY: 0.65, scaleZ: 1.05, seed: 41 + idx * 7
    });
    const clump = makeMesh(`ash_crater_clump_${idx + 1}`, clumpGeo, idx % 2 === 0 ? matSoot : matAsh);
    clump.position.set(rx * L.rMound, L.moundH * 0.72, rz * L.rMound);
    animGroup.add(clump);
    clumpGeo.dispose();
  }

  const stoneSpecs = [
    { ang: 0.45, dist: 0.94, w: 0.30, h: 0.068, d: 0.24, yaw: 0.32 },
    { ang: 1.75, dist: 0.96, w: 0.26, h: 0.062, d: 0.22, yaw: -0.58 },
    { ang: 2.95, dist: 0.92, w: 0.32, h: 0.070, d: 0.25, yaw: 0.74 },
    { ang: 4.25, dist: 0.95, w: 0.28, h: 0.064, d: 0.21, yaw: -0.22 },
    { ang: 5.45, dist: 0.93, w: 0.27, h: 0.066, d: 0.23, yaw: 0.48 }
  ];
  for (const [i, st] of stoneSpecs.entries()) {
    const sGeo = bakeConvexEdgeHighlight(makeFaceted(
      makeRoundedBox(st.w * S, st.h * S, st.d * S, 0.016 * S, 1, L.smoothness)
    ));
    const stone = markNamedPart(makeMesh(`arena_flagstone_${i + 1}`, sGeo, matStone));
    stone.position.set(
      Math.cos(st.ang) * L.rMound * st.dist,
      st.h * S * 0.5,
      Math.sin(st.ang) * L.rMound * st.dist
    );
    stone.rotation.set(0, st.yaw, 0);
    animGroup.add(stone);
    sGeo.dispose();
  }

  const logSpecs = [
    {
      name: 'charred_log_front',
      pts: [[-L.rMound * 0.22, L.moundH * 0.52, L.rMound * 0.08], [-L.rMound * 0.52, L.moundH * 0.32, L.rMound * 0.46], [-L.rMound * 0.72, 0.085 * S, L.rMound * 0.70]],
      radii: [0.056 * S, 0.050 * S, 0.042 * S]
    },
    {
      name: 'charred_log_rear',
      pts: [[L.rMound * 0.16, L.moundH * 0.56, -L.rMound * 0.10], [L.rMound * 0.46, L.moundH * 0.36, -L.rMound * 0.44], [L.rMound * 0.68, 0.090 * S, -L.rMound * 0.66]],
      radii: [0.054 * S, 0.048 * S, 0.040 * S]
    },
    {
      name: 'charred_log_side',
      pts: [[-L.rMound * 0.12, L.moundH * 0.44, -L.rMound * 0.24], [-L.rMound * 0.48, L.moundH * 0.24, -L.rMound * 0.48], [-L.rMound * 0.74, 0.078 * S, -L.rMound * 0.56]],
      radii: [0.046 * S, 0.042 * S, 0.036 * S]
    }
  ];
  for (const lg of logSpecs) {
    const lgGeo = makeTaperedTube(lg.pts, lg.radii, 10, 8, { profile: 'round', capEnds: true });
    const logMesh = markNamedPart(makeMesh(lg.name, lgGeo, matWood));
    animGroup.add(logMesh);
    lgGeo.dispose();
  }

  const clinkerGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.DodecahedronGeometry(L.rRock, 0)));
  const clinkerSpots = [
    [-0.86, 0.16, 0.82],
    [0.78, 0.46, 0.94],
    [0.92, -0.14, 0.76],
    [0.14, -0.88, 0.88],
    [-0.78, -0.58, 0.80],
    [0.06, 0.92, 0.86]
  ];
  for (const [ci, [cx, cz, sc]] of clinkerSpots.entries()) {
    const rock = makeMesh(`ash_clinker_${ci + 1}`, clinkerGeo, ci % 2 === 0 ? matSoot : matStone);
    const ry = L.rRock * sc * 0.56;
    rock.position.set(cx * L.rMound, ry, cz * L.rMound);
    rock.scale.set(sc, sc * 0.68, sc * 0.92);
    rock.rotation.set((rand() - 0.5) * 0.18, rand() * Math.PI * 2, (rand() - 0.5) * 0.18);
    animGroup.add(rock);
  }
  clinkerGeo.dispose();

  if (L.hasEmberCore) {
    const bedGeo = makeSmoothBlob(L.rMound * 0.30, {
      wSeg: 12, hSeg: 8, amp: 0.09, freq: 3.2, scaleX: 1.05, scaleY: 0.42, scaleZ: 1.02, seed: 61
    });
    const coalBed = markNamedPart(makeMesh('ember_charcoal_bed', bedGeo, matSoot));
    coalBed.position.set(0, L.moundH * 0.80, 0);
    animGroup.add(coalBed);
    bedGeo.dispose();

    const coalGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.DodecahedronGeometry(L.rCoal, 0)));
    const emberCoords = [
      [0.0, L.moundH * 0.90, 0.02, 1.12],
      [-0.14 * L.rMound, L.moundH * 0.84, 0.09 * L.rMound, 0.92],
      [0.13 * L.rMound, L.moundH * 0.82, -0.08 * L.rMound, 0.96],
      [-0.08 * L.rMound, L.moundH * 0.81, -0.14 * L.rMound, 0.84],
      [0.10 * L.rMound, L.moundH * 0.78, 0.15 * L.rMound, 0.86],
      [-0.36 * L.rMound, L.moundH * 0.44, 0.34 * L.rMound, 0.78],
      [0.34 * L.rMound, L.moundH * 0.42, -0.32 * L.rMound, 0.80]
    ];
    for (const [ei, [ex, ey, ez, esc]] of emberCoords.entries()) {
      const coal = markNamedPart(makeMesh(`glowing_ember_${ei + 1}`, coalGeo, matEmber, false));
      coal.position.set(ex, ey, ez);
      coal.scale.set(esc, esc * 0.68, esc * 0.94);
      coal.rotation.set(0.25 * ei, 0.8 * ei, 0.15 * ei);
      animGroup.add(coal);
    }
    coalGeo.dispose();
  }

  if (L.hasBattleDebris) {
    const shieldGroup = markNamedPart(makeGroup('broken_shield_group'));
    shieldGroup.position.set(L.rMound * 0.44, L.moundH * 0.44 + 0.04 * S, L.rMound * 0.36);
    shieldGroup.rotation.set(0.62, 0.56, -0.34);
    animGroup.add(shieldGroup);

    const shieldGeo = makeLatheProfile([
      [0, 0],
      [L.rShield, 0],
      [L.rShield * 0.96, 0.024 * S],
      [L.rShield * 0.66, 0.050 * S],
      [0, 0.064 * S]
    ], 16, [1.0, 1.0, 1.0], 35);
    const shieldMesh = markNamedPart(makeMesh('debris_shield_body', shieldGeo, matWood));
    shieldGroup.add(shieldMesh);
    shieldGeo.dispose();

    const shieldRimGeo = new THREE.TorusGeometry(L.rShield * 0.97, 0.016 * S, 8, 20);
    const shieldRim = makeMesh('debris_shield_rim', shieldRimGeo, matBronze);
    shieldRim.rotation.x = Math.PI / 2;
    shieldRim.position.set(0, 0.014 * S, 0);
    shieldGroup.add(shieldRim);
    shieldRimGeo.dispose();

    const bossGeo = makeLatheProfile([
      [0, 0],
      [L.rShield * 0.28, 0],
      [L.rShield * 0.22, 0.026 * S],
      [L.rShield * 0.10, 0.044 * S],
      [0, 0.048 * S]
    ], 12);
    const shieldBoss = makeMesh('debris_shield_boss', bossGeo, matBronze);
    shieldBoss.position.set(0, 0.054 * S, 0);
    shieldGroup.add(shieldBoss);
    bossGeo.dispose();

    const rivetGeo = new THREE.SphereGeometry(0.012 * S, 8, 6);
    for (let ri = 0; ri < 4; ri++) {
      const ang = ri * (Math.PI / 2) + Math.PI / 4;
      const rvt = makeMesh(`debris_shield_rivet_${ri + 1}`, rivetGeo, matBronze);
      rvt.position.set(Math.cos(ang) * L.rShield * 0.78, 0.036 * S, Math.sin(ang) * L.rShield * 0.78);
      shieldGroup.add(rvt);
    }
    rivetGeo.dispose();

    const matShieldDecal = makeCanvasDecal('mat_shield_crest_decal', (ctx2d, w, h) => {
      ctx2d.clearRect(0, 0, w, h);
      const cx = w * 0.5;
      const cy = h * 0.5;
      ctx2d.strokeStyle = '#C49245';
      ctx2d.lineWidth = 10;
      ctx2d.beginPath();
      ctx2d.arc(cx, cy, w * 0.39, 0, Math.PI * 2);
      ctx2d.stroke();
      ctx2d.strokeStyle = '#8C2D2D';
      ctx2d.lineWidth = 14;
      ctx2d.beginPath();
      ctx2d.arc(cx, cy, w * 0.31, 0, Math.PI * 2);
      ctx2d.stroke();
      ctx2d.fillStyle = 'rgba(24, 22, 20, 0.55)';
      ctx2d.beginPath();
      ctx2d.ellipse(cx + w * 0.12, cy - h * 0.10, w * 0.24, h * 0.16, 0.5, 0, Math.PI * 2);
      ctx2d.fill();
    }, { width: 256, height: 256, clipCircle: true, roughness: 0.62, metalness: 0.18 });
    mountSurfaceDecal('debris_shield_crest', shieldMesh, matShieldDecal, [L.rShield * 1.55, L.rShield * 1.55], {
      face: '+y',
      shape: 'circle',
      surfaceOffset: 0.005 * S,
      conformToSurface: 'auto',
      parent: shieldGroup
    });

    const spearGroup = markNamedPart(makeGroup('broken_spear_group'));
    spearGroup.position.set(-L.rMound * 0.26, L.moundH * 0.62, -L.rMound * 0.08);
    spearGroup.rotation.set(-0.24, 0.35, 0.38);
    animGroup.add(spearGroup);

    const shaftGeo = makeTaperedTube(
      [[0, -0.22 * S, 0], [0, 0.18 * S, 0], [0, 0.54 * S, 0]],
      [L.rSpear * 1.05, L.rSpear, L.rSpear * 0.92],
      8, 8, { profile: 'round', capEnds: true }
    );
    const spearShaft = markNamedPart(makeMesh('debris_spear_shaft', shaftGeo, matWood));
    spearGroup.add(spearShaft);
    shaftGeo.dispose();

    const ferruleGeo = makeLatheProfile([
      [0, 0],
      [L.rSpear * 1.35, 0],
      [L.rSpear * 1.25, 0.065 * S],
      [0, 0.065 * S]
    ], 10);
    const spearFerrule = makeMesh('debris_spear_ferrule', ferruleGeo, matBronze);
    spearFerrule.position.set(0, 0.50 * S, 0);
    spearGroup.add(spearFerrule);
    ferruleGeo.dispose();

    const bladeGeo = bakeConvexEdgeHighlight(makeDiamondBlade(0.24 * S, 0.032 * S, 0.056 * S, 0.018 * S, 0.26));
    const spearHead = markNamedPart(makeMesh('debris_spear_head', bladeGeo, matIron));
    spearHead.position.set(0, 0.55 * S, 0);
    spearGroup.add(spearHead);
    bladeGeo.dispose();

    const linkGeo = new THREE.TorusGeometry(L.rLink, 0.013 * S, 8, 14);
    const linkSpecs = [
      [-L.rMound * 0.38, L.moundH * 0.34, -L.rMound * 0.42, 0.45, 0.3, 0.2],
      [-L.rMound * 0.46, L.moundH * 0.24, -L.rMound * 0.49, 1.35, -0.4, 0.5],
      [-L.rMound * 0.55, 0.065 * S, -L.rMound * 0.54, 1.48, 0.2, -0.25]
    ];
    for (const [li, [lx, ly, lz, rx, ry, rz]] of linkSpecs.entries()) {
      const link = makeMesh(`arena_chain_link_${li + 1}`, linkGeo, matIron);
      link.position.set(lx, ly, lz);
      link.rotation.set(rx, ry, rz);
      animGroup.add(link);
    }
    linkGeo.dispose();

    const shardGeo = bakeConvexEdgeHighlight(makeCurvedPatch(0.18 * S, 0.14 * S, 0.018 * S, 0.035 * S, 0.024 * S, { segX: 6, segY: 5, oval: 0.75 }));
    const armorShard = markNamedPart(makeMesh('debris_helm_shard', shardGeo, matBronze));
    armorShard.position.set(L.rMound * 0.40, L.moundH * 0.36, -L.rMound * 0.36);
    armorShard.rotation.set(-0.55, 2.35, 0.28);
    animGroup.add(armorShard);
    shardGeo.dispose();
  }

  addSocket('top_stack', animGroup, [0, L.moundH * 0.94, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup', 'vfx_status']
  });
  addSocket('interior_socket', animGroup, [0, L.moundH * 0.82, 0], [0, 0, 0], {
    accepts: ['vfx_status', 'pickup']
  });

  addAutoCollider(animGroup, {
    name: 'col_ash_mound',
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