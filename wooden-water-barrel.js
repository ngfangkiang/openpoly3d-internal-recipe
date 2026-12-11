// Asset: wooden_water_barrel | Pack: camping_outdoor | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | RigClass: hinge_mechanism | Pivot: bottom-center

export const meta = {
  id: 'wooden_water_barrel',
  name: 'Wooden Water Barrel',
  pack: 'camping_outdoor',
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
  affordances: ['placeable_floor', 'openable_container', 'water_source', 'customizable_colorway'],
  sceneTags: ['camping', 'outdoor', 'barrel', 'water', 'wood', 'cozy', 'prop', 'village'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside barrel water cavity for floating pickups or water status VFX',
    top_stack: 'Top center of barrel lid for stacking mugs, lanterns, or small camp props',
    slot_1: 'Front brass spigot nozzle tip for water pour VFX or pipe connection'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'warm_oak',
      options: ['warm_oak', 'aged_cedar', 'tundra_pine']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    barrelHeight: {
      type: 'number',
      group: 'proportion',
      default: 0.90,
      min: 0.72,
      max: 1.12,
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
    hasSpigotAndLadle: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    openAmount: {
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
      label: 'Warm Oak Camp Barrel',
      values: { colorway: 'warm_oak', accentColor: '', barrelHeight: 0.90, hoopCount: 3, hasSpigotAndLadle: true, openAmount: 0.0, nightMode: false }
    },
    compact_min: {
      label: 'Compact Cedar Keg',
      values: { colorway: 'aged_cedar', accentColor: '', barrelHeight: 0.72, hoopCount: 2, hasSpigotAndLadle: false, openAmount: 0.0, nightMode: false }
    },
    grand_max: {
      label: 'Tall Rainwater Cask',
      values: { colorway: 'warm_oak', accentColor: '', barrelHeight: 1.12, hoopCount: 4, hasSpigotAndLadle: true, openAmount: 0.6, nightMode: false }
    },
    night_or_state: {
      label: 'Moonlit Spring Barrel',
      values: { colorway: 'tundra_pine', accentColor: '#00E5FF', barrelHeight: 0.94, hoopCount: 3, hasSpigotAndLadle: true, openAmount: 0.5, nightMode: true }
    },
    alt_silhouette: {
      label: 'Heavy Hooped Cistern',
      values: { colorway: 'aged_cedar', accentColor: '#FF9E2C', barrelHeight: 1.00, hoopCount: 4, hasSpigotAndLadle: false, openAmount: 0.3, nightMode: false }
    }
  },
  relatedAssets: [
    'wooden_water_bucket',
    'camp_brass_lantern',
    'outdoor_wash_basin',
    'wooden_supply_crate'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, clampInt, pick, resolveHex, rand, strictLayout,
    inferSpatialPropRoleProfile,
    makeGroup, makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeLatheProfile, makeTaperedTube, makeBeveledExtrude,
    makeSmoothBlob, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['warm_oak', 'aged_cedar', 'tundra_pine'], 'warm_oak');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const barrelHeight = clamp(options.barrelHeight, 0.72, 1.12, 0.90);
  const hoopCount = clampInt(options.hoopCount, 2, 4, 3);
  const hasSpigotAndLadle = options.hasSpigotAndLadle !== undefined ? Boolean(options.hasSpigotAndLadle) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);

  setAppliedOptions({
    colorway, accentColor, barrelHeight, hoopCount, hasSpigotAndLadle, openAmount, nightMode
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
    warm_oak:    { wood: '#9C6B3F', woodDark: '#734B29', iron: '#3A414A', brass: '#D4A24C', water: '#3DA5D9', gem: '#FF9E2C' },
    aged_cedar:  { wood: '#844D31', woodDark: '#5E3420', iron: '#433E3B', brass: '#C99642', water: '#3494B8', gem: '#FFB74D' },
    tundra_pine: { wood: '#7D6A52', woodDark: '#594A38', iron: '#2F3640', brass: '#B8C4D0', water: '#2C8CC9', gem: '#00E5FF' }
  };
  const pal = PALETTES[colorway] || PALETTES.warm_oak;
  const gemHex = resolveHex(accentColor, pal.gem);

  const S = barrelHeight / 0.90;
  const footH = 0.036 * S;
  const bodyH = barrelHeight - footH;
  const rBottom = 0.255 * S;
  const rBelly = 0.335 * S;
  const rTop = 0.270 * S;
  const wallThick = 0.036 * S;
  const rInnerTop = rTop - wallThick;
  const rInnerBot = rBottom - wallThick;
  const cavityFloorY = footH + bodyH * 0.56;
  const waterY = footH + bodyH * 0.80;
  const lidHingeY = footH + bodyH + 0.008 * S;
  const lidHingeZ = -(rTop + 0.012 * S);
  const lidThick = 0.036 * S;
  const lidDomeH = 0.022 * S;
  const spigotT = 0.24;
  const spigotY = footH + bodyH * spigotT;
  const plaqueT = 0.74;
  const plaqueY = footH + bodyH * plaqueT;

  const L = strictLayout({
    S, barrelHeight, footH, bodyH, rBottom, rBelly, rTop, wallThick,
    rInnerTop, rInnerBot, cavityFloorY, waterY,
    lidHingeY, lidHingeZ, lidThick, lidDomeH,
    spigotT, spigotY, plaqueT, plaqueY,
    hoopCount, hasSpigotAndLadle
  });

  const evalBarrelR = (t) => {
    const baseR = L.rBottom + (L.rTop - L.rBottom) * t;
    const bulge = (L.rBelly - (L.rBottom + L.rTop) * 0.5) * Math.sin(Math.PI * t);
    return baseR + bulge;
  };

  const matWood = makeMat('mat_barrel_wood', 'wood_natural', {
    color: pal.wood,
    roughness: Math.max(0.72, roleProfile.roughnessLadder.fabricOrWood || 0.74),
    metalness: 0.02,
    weathering: 'subtle'
  });
  const matWoodDark = makeMat('mat_barrel_wood_dark', 'wood_natural', {
    color: pal.woodDark,
    roughness: 0.80,
    metalness: 0.02,
    weathering: 'subtle'
  });
  const matIron = makeMat('mat_barrel_iron', 'metal_hardware', {
    color: pal.iron,
    roughness: 0.34,
    metalness: 0.54,
    hdrMetalness: 0.86
  });
  const matBrass = makeMat('mat_barrel_brass', 'metal_hardware', {
    color: pal.brass,
    roughness: 0.24,
    metalness: 0.56,
    hdrMetalness: 0.90
  });
  const matWater = makeMat('mat_barrel_water', 'glass_clear', {
    color: pal.water,
    roughness: 0.10,
    metalness: 0.16,
    emissive: pal.water,
    emissiveIntensity: nightMode ? 0.22 : 0.0,
    dayEmissive: pal.water,
    dayEmissiveIntensity: 0.0,
    nightEmissive: pal.water,
    nightEmissiveIntensity: 0.22
  });
  const matGem = makeMat('mat_barrel_gem', 'emissive_core', {
    color: gemHex,
    roughness: 0.12,
    metalness: 0.14,
    emissive: gemHex,
    emissiveIntensity: nightMode ? 1.45 : 0.16,
    dayEmissive: gemHex,
    dayEmissiveIntensity: 0.16,
    nightEmissive: gemHex,
    nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.warm_oak;
    const gHex = rHex(applied.accentColor, p.gem);
    if (matByName.mat_barrel_wood) matByName.mat_barrel_wood.color.set(p.wood);
    if (matByName.mat_barrel_wood_dark) matByName.mat_barrel_wood_dark.color.set(p.woodDark);
    if (matByName.mat_barrel_iron) matByName.mat_barrel_iron.color.set(p.iron);
    if (matByName.mat_barrel_brass) matByName.mat_barrel_brass.color.set(p.brass);
    if (matByName.mat_barrel_water) {
      matByName.mat_barrel_water.color.set(p.water);
      setDayEmissive(matByName.mat_barrel_water, p.water, 0.0);
      setNightEmissive(matByName.mat_barrel_water, p.water, 0.22);
    }
    if (matByName.mat_barrel_gem) {
      matByName.mat_barrel_gem.color.set(gHex);
      setDayEmissive(matByName.mat_barrel_gem, gHex, 0.16);
      setNightEmissive(matByName.mat_barrel_gem, gHex, 1.45);
    }
  });

  // 1. Hollow coopered wooden barrel body (watertight lathe shell)
  const barrelProfile = [
    [0, L.footH],
    [L.rBottom * 0.94, L.footH],
    [L.rBottom, L.footH + 0.014 * L.S]
  ];
  const profileSteps = 10;
  for (let i = 1; i < profileSteps; i++) {
    const t = i / profileSteps;
    barrelProfile.push([evalBarrelR(t), L.footH + L.bodyH * t]);
  }
  barrelProfile.push(
    [L.rTop, L.footH + L.bodyH],
    [L.rTop - L.wallThick * 0.35, L.footH + L.bodyH + 0.008 * L.S],
    [L.rInnerTop, L.footH + L.bodyH],
    [L.rInnerTop * 0.99, L.footH + L.bodyH - 0.03 * L.S],
    [L.rInnerBot, L.cavityFloorY + 0.012 * L.S],
    [L.rInnerBot * 0.92, L.cavityFloorY],
    [0, L.cavityFloorY]
  );
  const barrelGeo = makeLatheProfile(barrelProfile, 22, null, 28);
  const barrelMesh = markNamedPart(makeMesh('barrel_body', barrelGeo, matWood));
  animGroup.add(barrelMesh);
  barrelGeo.dispose();

  // 2. Sculpted coopered vertical stave ribs (12 alternating-tone ribs)
  const staveCount = 12;
  for (let i = 0; i < staveCount; i++) {
    const ang = (i / staveCount) * Math.PI * 2 + Math.PI / staveCount;
    const cosA = Math.cos(ang);
    const sinA = Math.sin(ang);
    const pts = [];
    for (let k = 0; k <= 6; k++) {
      const t = 0.03 + (k / 6) * 0.94;
      const rSurf = evalBarrelR(t) - 0.002 * L.S;
      pts.push([cosA * rSurf, L.footH + L.bodyH * t, sinA * rSurf]);
    }
    const staveGeo = makeTaperedTube(pts, 0.0085 * L.S, {
      tubularSeg: 6,
      radialSeg: 6,
      profile: 'round',
      capEnds: true
    });
    const staveMesh = makeMesh(`barrel_stave_rib_${i + 1}`, staveGeo, i % 2 === 0 ? matWoodDark : matWood);
    animGroup.add(staveMesh);
    staveGeo.dispose();
  }

  // 3. Ground chime plinth shoes (4 chunky iron-shod wooden feet at y = 0)
  const footGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * L.S, L.footH + 0.022 * L.S, 0.085 * L.S, 0.012 * L.S, 2, 2.35));
  const footAngles = [Math.PI * 0.25, Math.PI * 0.75, Math.PI * 1.25, Math.PI * 1.75];
  for (const [idx, ang] of footAngles.entries()) {
    const rFoot = L.rBottom * 0.80;
    const foot = makeMesh(`barrel_foot_${idx + 1}`, footGeo, matWoodDark);
    foot.position.set(Math.cos(ang) * rFoot, (L.footH + 0.022 * L.S) * 0.5, Math.sin(ang) * rFoot);
    foot.rotation.y = -ang + Math.PI * 0.5;
    animGroup.add(foot);
  }
  footGeo.dispose();

  // 4. Forged iron barrel hoops (2-4 bands) + overlap clasps + 1.5x domed rivets
  const hoopPresets = {
    2: [0.16, 0.88],
    3: [0.14, 0.50, 0.88],
    4: [0.12, 0.36, 0.60, 0.88]
  };
  const hoopTs = hoopPresets[L.hoopCount] || hoopPresets[3];
  const rRivet = 0.011 * L.S;
  const rivetGeo = new THREE.SphereGeometry(rRivet, 8, 6);
  const lapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.054 * L.S, 0.056 * L.S, 0.022 * L.S, 0.006 * L.S, 1, 2.6));

  for (const [hIdx, ht] of hoopTs.entries()) {
    const yMid = L.footH + L.bodyH * ht;
    const bandHalfH = 0.024 * L.S;
    const rLow = evalBarrelR(Math.max(0.02, ht - 0.025));
    const rMid = evalBarrelR(ht);
    const rHigh = evalBarrelR(Math.min(0.98, ht + 0.025));
    const hoopThick = 0.013 * L.S;

    const hoopProfile = [
      [rLow - 0.004 * L.S, yMid - bandHalfH],
      [rLow + hoopThick * 0.85, yMid - bandHalfH],
      [rMid + hoopThick, yMid - bandHalfH * 0.55],
      [rMid + hoopThick, yMid + bandHalfH * 0.55],
      [rHigh + hoopThick * 0.85, yMid + bandHalfH],
      [rHigh - 0.004 * L.S, yMid + bandHalfH],
      [rLow - 0.004 * L.S, yMid - bandHalfH]
    ];
    const hoopGeo = makeLatheProfile(hoopProfile, 22, null, 24);
    const hoopMesh = markNamedPart(makeMesh(`barrel_hoop_${hIdx + 1}`, hoopGeo, matIron));
    animGroup.add(hoopMesh);
    hoopGeo.dispose();

    const lapAngle = hIdx % 2 === 0 ? Math.PI * 0.78 : -Math.PI * 0.78;
    const lap = makeMesh(`barrel_hoop_clasp_${hIdx + 1}`, lapGeo, matIron);
    lap.position.set(Math.sin(lapAngle) * (rMid + hoopThick * 0.6), yMid, Math.cos(lapAngle) * (rMid + hoopThick * 0.6));
    lap.rotation.y = lapAngle;
    animGroup.add(lap);

    for (let rIdx = 0; rIdx < 6; rIdx++) {
      const rAng = (rIdx / 6) * Math.PI * 2 + (hIdx * 0.35);
      const rDist = rMid + hoopThick + 0.001 * L.S;
      const riv = makeMesh(`barrel_hoop_${hIdx + 1}_rivet_${rIdx + 1}`, rivetGeo, matBrass);
      riv.position.set(Math.sin(rAng) * rDist, yMid, Math.cos(rAng) * rDist);
      animGroup.add(riv);
    }
  }
  lapGeo.dispose();

  // 5. Front cooperage brand medallion plaque + circular decal + night-glow purity gem
  const rPlaqueSurface = evalBarrelR(L.plaqueT);
  const rPlaque = 0.072 * L.S;
  const plaqueGeo = makeLatheProfile([
    [0, -0.012 * L.S],
    [rPlaque, -0.012 * L.S],
    [rPlaque * 0.96, 0.012 * L.S],
    [rPlaque * 0.86, 0.016 * L.S],
    [0, 0.016 * L.S]
  ], 18, null, 25);
  plaqueGeo.rotateX(Math.PI * 0.5);
  const plaqueMesh = markNamedPart(makeMesh('barrel_front_plaque', plaqueGeo, matWoodDark));
  plaqueMesh.position.set(0, L.plaqueY, rPlaqueSurface + 0.004 * L.S);
  animGroup.add(plaqueMesh);
  plaqueGeo.dispose();

  const matBrandDecal = makeCanvasDecal('mat_barrel_brand_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#4A2F1B';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 10;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, w * 0.43, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.fillStyle = '#52B6E8';
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.5, h * 0.22);
    ctx2d.quadraticCurveTo(w * 0.68, h * 0.52, w * 0.5, h * 0.66);
    ctx2d.quadraticCurveTo(w * 0.32, h * 0.52, w * 0.5, h * 0.22);
    ctx2d.fill();
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('SPRING', w * 0.5, h * 0.78, w * 0.64);
  }, { width: 256, height: 256, roughness: 0.42, metalness: 0.12, clipCircle: true });

  mountSurfaceDecal('barrel_front_crest', plaqueMesh, matBrandDecal, [rPlaque * 1.62, rPlaque * 1.62], {
    face: '+z',
    shape: 'circle',
    surfaceOffset: 0.0045 * L.S,
    parent: animGroup
  });

  // Front top-hoop brass clasp with localized night-glow water indicator gem
  const rTopHoop = evalBarrelR(0.88);
  const topClaspY = L.footH + L.bodyH * 0.88;
  const claspGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.036 * L.S, 0.032 * L.S], [0.036 * L.S, 0.032 * L.S], [0.028 * L.S, -0.036 * L.S], [0, -0.048 * L.S], [-0.028 * L.S, -0.036 * L.S]],
    0.018 * L.S, 0.005 * L.S, { axis: 'z', cornerRadius: 0.006 * L.S, bevelSegments: 1 }
  ));
  const frontClasp = markNamedPart(makeMesh('barrel_front_clasp', claspGeo, matBrass));
  frontClasp.position.set(0, topClaspY, rTopHoop + 0.012 * L.S);
  animGroup.add(frontClasp);
  claspGeo.dispose();

  const gemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.018 * L.S, 0)));
  const statusGem = markNamedPart(makeMesh('barrel_status_gem', gemGeo, matGem, false));
  statusGem.position.set(0, topClaspY - 0.004 * L.S, rTopHoop + 0.028 * L.S);
  animGroup.add(statusGem);
  gemGeo.dispose();

  // 6. Stylized interior water surface + floating wooden bobber
  const rWater = L.rInnerTop * 0.99;
  const waterProfile = [
    [0, L.waterY + 0.005 * L.S],
    [rWater * 0.22, L.waterY - 0.003 * L.S],
    [rWater * 0.48, L.waterY + 0.004 * L.S],
    [rWater * 0.74, L.waterY - 0.002 * L.S],
    [rWater, L.waterY + 0.002 * L.S],
    [rWater, L.waterY - 0.025 * L.S],
    [0, L.waterY - 0.025 * L.S]
  ];
  const waterGeo = makeLatheProfile(waterProfile, 20, null, 40);
  const waterMesh = markNamedPart(makeMesh('barrel_water_surface', waterGeo, matWater, false));
  animGroup.add(waterMesh);
  waterGeo.dispose();

  const bobberGeo = makeSmoothBlob(0.038 * L.S, {
    wSeg: 10, hSeg: 8, amp: 0.06, freq: 2.5, scaleX: 1.15, scaleY: 0.55, scaleZ: 0.92, seed: 11
  });
  const bobber = makeMesh('barrel_water_bobber', bobberGeo, matWood);
  bobber.position.set(0.055 * L.S, L.waterY + 0.004 * L.S, 0.042 * L.S);
  bobber.rotation.set(0.06, 0.5, -0.05);
  animGroup.add(bobber);
  bobberGeo.dispose();

  // 7. Side forged iron lifting handles (-X and +X)
  const rHandleSurf = evalBarrelR(0.62);
  const handleY = L.footH + L.bodyH * 0.62;
  const bracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.022 * L.S, 0.065 * L.S, 0.048 * L.S, 0.006 * L.S, 1, 2.5));
  const ringGeo = new THREE.TorusGeometry(0.044 * L.S, 0.010 * L.S, 8, 14);
  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const brk = makeMesh(`barrel_handle_bracket_${tag}`, bracketGeo, matIron);
    brk.position.set(sx * (rHandleSurf - 0.002 * L.S), handleY, 0);
    animGroup.add(brk);

    const ring = makeMesh(`barrel_handle_ring_${tag}`, ringGeo, matIron);
    ring.rotation.y = Math.PI * 0.5;
    ring.rotation.x = sx * 0.18;
    ring.position.set(sx * (rHandleSurf + 0.024 * L.S), handleY - 0.028 * L.S, 0);
    animGroup.add(ring);
  }
  bracketGeo.dispose();
  ringGeo.dispose();

  // 8. Rear lower hinge strap & cooper inspection plate (back_34 polish)
  const rRearTop = evalBarrelR(0.92);
  const rearStrapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * L.S, 0.13 * L.S, 0.022 * L.S, 0.006 * L.S, 1, 2.5));
  const rearStrap = markNamedPart(makeMesh('barrel_rear_hinge_base', rearStrapGeo, matIron));
  rearStrap.position.set(0, L.lidHingeY - 0.068 * L.S, -(rRearTop + 0.004 * L.S));
  animGroup.add(rearStrap);
  rearStrapGeo.dispose();

  for (const [idx, dy] of [[-0.032, 1], [-0.092, 2]]) {
    const rev = makeMesh(`barrel_rear_hinge_rivet_${dy}`, rivetGeo, matBrass);
    rev.position.set(0, L.lidHingeY + idx * L.S, -(rRearTop + 0.016 * L.S));
    animGroup.add(rev);
  }

  // 9. Articulated hinged wooden lid (lid_pivot at upper-rear rim, zeroed rest pose)
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.lidHingeY, L.lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-105, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.50, 0, 0] });

  const lidCenterZ = -L.lidHingeZ;
  const rLidOuter = L.rTop + 0.018 * L.S;
  const lidProfile = [
    [0, 0],
    [rLidOuter * 0.96, 0],
    [rLidOuter, 0.008 * L.S],
    [rLidOuter, L.lidThick * 0.72],
    [rLidOuter - 0.014 * L.S, L.lidThick],
    [rLidOuter * 0.55, L.lidThick + L.lidDomeH * 0.75],
    [0, L.lidThick + L.lidDomeH]
  ];
  const lidGeo = makeLatheProfile(lidProfile, 22, null, 28);
  const lidMesh = markNamedPart(makeMesh('barrel_lid', lidGeo, matWood));
  lidMesh.position.set(0, 0, lidCenterZ);
  lidOffset.add(lidMesh);
  lidGeo.dispose();

  const battenGeo = bakeConvexEdgeHighlight(makeRoundedBox(rLidOuter * 1.56, 0.022 * L.S, 0.056 * L.S, 0.008 * L.S, 1, 2.5));
  for (const [bIdx, bz] of [[1, -0.095 * L.S], [2, 0.095 * L.S]]) {
    const batten = makeMesh(`barrel_lid_batten_${bIdx}`, battenGeo, matWoodDark);
    batten.position.set(0, L.lidThick + L.lidDomeH * 0.65, lidCenterZ + bz);
    lidOffset.add(batten);
  }
  battenGeo.dispose();

  const hingePinGeo = new THREE.CylinderGeometry(0.014 * L.S, 0.014 * L.S, 0.082 * L.S, 8);
  hingePinGeo.rotateZ(Math.PI * 0.5);
  const hingePin = makeMesh('barrel_lid_hinge_pin', hingePinGeo, matBrass);
  hingePin.position.set(0, 0.006 * L.S, 0);
  lidOffset.add(hingePin);
  hingePinGeo.dispose();

  const lidStrapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.050 * L.S, 0.018 * L.S, 0.16 * L.S, 0.005 * L.S, 1, 2.5));
  const lidStrap = makeMesh('barrel_lid_hinge_strap', lidStrapGeo, matIron);
  lidStrap.position.set(0, L.lidThick + 0.012 * L.S, 0.075 * L.S);
  lidOffset.add(lidStrap);
  lidStrapGeo.dispose();

  const lidHandlePts = [
    [-0.068 * L.S, L.lidThick + L.lidDomeH * 0.5, lidCenterZ + 0.01 * L.S],
    [-0.056 * L.S, L.lidThick + L.lidDomeH + 0.052 * L.S, lidCenterZ + 0.01 * L.S],
    [0, L.lidThick + L.lidDomeH + 0.062 * L.S, lidCenterZ + 0.01 * L.S],
    [0.056 * L.S, L.lidThick + L.lidDomeH + 0.052 * L.S, lidCenterZ + 0.01 * L.S],
    [0.068 * L.S, L.lidThick + L.lidDomeH * 0.5, lidCenterZ + 0.01 * L.S]
  ];
  const lidHandleGeo = makeTaperedTube(lidHandlePts, 0.012 * L.S, { tubularSeg: 12, radialSeg: 8, profile: 'round', capEnds: true });
  const lidHandle = markNamedPart(makeMesh('barrel_lid_handle', lidHandleGeo, matIron));
  lidOffset.add(lidHandle);
  lidHandleGeo.dispose();

  const frontTabGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.048 * L.S, 0.046 * L.S, 0.018 * L.S, 0.005 * L.S, 1, 2.5));
  const frontTab = makeMesh('barrel_lid_front_tab', frontTabGeo, matBrass);
  frontTab.position.set(0, 0.006 * L.S, lidCenterZ + rLidOuter + 0.004 * L.S);
  lidOffset.add(frontTab);
  frontTabGeo.dispose();

  // 10. Optional front brass spigot (with lever_pivot) + side hanging wooden dipper ladle
  let spigotNozzlePos = [0, L.spigotY, evalBarrelR(L.spigotT) + 0.02 * L.S];
  if (L.hasSpigotAndLadle) {
    const rSpigotSurf = evalBarrelR(L.spigotT);
    const escutcheonGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.072 * L.S, 0.088 * L.S, 0.022 * L.S, 0.014 * L.S, 2, 2.4));
    const escutcheon = markNamedPart(makeMesh('spigot_escutcheon', escutcheonGeo, matBrass));
    escutcheon.position.set(0, L.spigotY, rSpigotSurf - 0.002 * L.S);
    animGroup.add(escutcheon);
    escutcheonGeo.dispose();

    const spigotPts = [
      [0, L.spigotY, rSpigotSurf - 0.018 * L.S],
      [0, L.spigotY, rSpigotSurf + 0.055 * L.S],
      [0, L.spigotY - 0.004 * L.S, rSpigotSurf + 0.105 * L.S],
      [0, L.spigotY - 0.036 * L.S, rSpigotSurf + 0.120 * L.S],
      [0, L.spigotY - 0.068 * L.S, rSpigotSurf + 0.122 * L.S]
    ];
    const spigotRadii = [0.026 * L.S, 0.021 * L.S, 0.018 * L.S, 0.015 * L.S, 0.014 * L.S];
    const spigotGeo = makeTaperedTube(spigotPts, spigotRadii, { tubularSeg: 14, radialSeg: 10, profile: 'round', capEnds: true });
    const spigotMesh = markNamedPart(makeMesh('brass_spigot_body', spigotGeo, matBrass));
    animGroup.add(spigotMesh);
    spigotGeo.dispose();

    const valveHubGeo = makeLatheProfile([
      [0, 0],
      [0.020 * L.S, 0],
      [0.022 * L.S, 0.022 * L.S],
      [0.016 * L.S, 0.032 * L.S],
      [0, 0.032 * L.S]
    ], 12, null, 25);
    const valveHub = makeMesh('spigot_valve_hub', valveHubGeo, matBrass);
    valveHub.position.set(0, L.spigotY + 0.012 * L.S, rSpigotSurf + 0.068 * L.S);
    animGroup.add(valveHub);
    valveHubGeo.dispose();

    const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [0, L.spigotY + 0.044 * L.S, rSpigotSurf + 0.068 * L.S], {
      role: 'tap_lever',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['y'],
      limitsDeg: { y: [-90, 90] }
    }));
    const leverBarGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.088 * L.S, 0.018 * L.S, 0.020 * L.S, 0.006 * L.S, 1, 2.4));
    const leverBar = markNamedPart(makeMesh('spigot_tap_handle', leverBarGeo, matBrass));
    leverBar.position.set(0, 0.008 * L.S, 0);
    leverPivot.add(leverBar);
    leverBarGeo.dispose();

    const finialGeo = new THREE.SphereGeometry(0.013 * L.S, 8, 6);
    for (const sx of [-1, 1]) {
      const fin = makeMesh(`spigot_handle_finial_${sx > 0 ? 'l' : 'r'}`, finialGeo, matIron);
      fin.position.set(sx * 0.044 * L.S, 0.008 * L.S, 0);
      leverPivot.add(fin);
    }
    finialGeo.dispose();

    spigotNozzlePos = [0, L.spigotY - 0.072 * L.S, rSpigotSurf + 0.122 * L.S];

    // Asymmetric hero detail: hanging wooden dipper ladle on +X side peg
    const pegT = 0.78;
    const pegY = L.footH + L.bodyH * pegT;
    const rPegSurf = evalBarrelR(pegT);
    const pegX = rPegSurf * Math.cos(0.45);
    const pegZ = rPegSurf * Math.sin(0.45);
    const ladlePeg = makeStrutBetween(
      'barrel_ladle_peg',
      [pegX * 0.90, pegY, pegZ * 0.90],
      [pegX * 1.15, pegY + 0.014 * L.S, pegZ * 1.15],
      [0.010 * L.S, 0.008 * L.S],
      matIron,
      { parent: animGroup }
    );
    markNamedPart(ladlePeg);

    const ladleGroup = makeGroup('hanging_wooden_ladle');
    ladleGroup.position.set(pegX * 1.12, pegY + 0.006 * L.S, pegZ * 1.12);
    ladleGroup.rotation.set(0.04 + (rand() - 0.5) * 0.05, -0.45, 0.09);
    animGroup.add(ladleGroup);

    const ladleStemPts = [
      [0, 0, 0],
      [0.018 * L.S, -0.10 * L.S, 0],
      [0.026 * L.S, -0.22 * L.S, 0],
      [0.022 * L.S, -0.32 * L.S, 0]
    ];
    const ladleStemGeo = makeTaperedTube(ladleStemPts, [0.012 * L.S, 0.010 * L.S, 0.011 * L.S, 0.013 * L.S], {
      tubularSeg: 8, radialSeg: 8, profile: 'round', capEnds: true
    });
    const ladleStem = markNamedPart(makeMesh('ladle_handle', ladleStemGeo, matWoodDark));
    ladleGroup.add(ladleStem);
    ladleStemGeo.dispose();

    const rLadleCup = 0.058 * L.S;
    const cupProfile = [
      [0, -0.042 * L.S],
      [rLadleCup * 0.72, -0.042 * L.S],
      [rLadleCup, -0.014 * L.S],
      [rLadleCup, 0.026 * L.S],
      [rLadleCup * 0.84, 0.026 * L.S],
      [rLadleCup * 0.76, -0.024 * L.S],
      [0, -0.024 * L.S]
    ];
    const cupGeo = makeLatheProfile(cupProfile, 14, null, 28);
    const ladleCup = markNamedPart(makeMesh('ladle_cup', cupGeo, matWood));
    ladleCup.position.set(0.044 * L.S, -0.34 * L.S, 0);
    ladleCup.rotation.z = -0.35;
    ladleGroup.add(ladleCup);
    cupGeo.dispose();

    const ladleLoop = makeMesh('ladle_hang_ring', new THREE.TorusGeometry(0.016 * L.S, 0.0045 * L.S, 6, 12), matBrass);
    ladleLoop.position.set(0, 0.006 * L.S, 0);
    ladleGroup.add(ladleLoop);
  }
  rivetGeo.dispose();

  // 11. Standard sockets & analytical collider
  addSocket('interior_socket', animGroup, [0, L.waterY + 0.02 * L.S, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', lidOffset, [0, L.lidThick + L.lidDomeH, lidCenterZ], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  if (L.hasSpigotAndLadle) {
    addSocket('slot_1', animGroup, spigotNozzlePos, [0, 0, 0], {
      accepts: ['vfx_status', 'pipe_port']
    });
  }

  addAutoCollider(animGroup, {
    name: 'col_barrel_body',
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