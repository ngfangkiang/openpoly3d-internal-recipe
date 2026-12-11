// Asset: pirate_barrel | Pack: destructible_debris | OpenPoly3D V1.0 Recipe
// Stylized vinyl-chibi pirate rum & powder keg with hollow cavity, hinged plank lid,
// bilge staves, forged iron hoops, nautical rope wrap, brass spigot, and smuggler's hoard.

export const meta = {
  id: 'pirate_barrel',
  name: 'Pirate Rum & Powder Barrel',
  pack: 'destructible_debris',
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
  affordances: ['placeable_floor', 'openable_container', 'destructible_prop', 'customizable_colorway'],
  sceneTags: ['pirate', 'barrel', 'keg', 'rum', 'gunpowder', 'nautical', 'prop', 'destructible'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside hollow barrel top cavity for smuggler loot, rum bottles, or powder charges',
    top_stack: 'Top center of barrel lid for stacking lanterns, tankards, or smaller props',
    slot_1: 'Front brass spigot nozzle for pouring liquid VFX or mug placement'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'weathered_oak',
      options: ['weathered_oak', 'black_powder', 'gilded_captain']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    barrelHeight: {
      type: 'number',
      group: 'proportion',
      default: 0.94,
      min: 0.72,
      max: 1.18,
      step: 0.04
    },
    hoopCount: {
      type: 'number',
      group: 'structure',
      default: 4,
      min: 2,
      max: 6,
      step: 1
    },
    hasRopeAndSpigot: {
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
      label: 'Weathered Oak Rum Keg',
      values: { colorway: 'weathered_oak', accentColor: '', barrelHeight: 0.94, hoopCount: 4, hasRopeAndSpigot: true, openAmount: 0.0, nightMode: false }
    },
    compact_min: {
      label: 'Small Deck Keg',
      values: { colorway: 'weathered_oak', accentColor: '', barrelHeight: 0.72, hoopCount: 2, hasRopeAndSpigot: false, openAmount: 0.0, nightMode: false }
    },
    grand_max: {
      label: 'Captain Grand Hoard Cask',
      values: { colorway: 'gilded_captain', accentColor: '', barrelHeight: 1.18, hoopCount: 6, hasRopeAndSpigot: true, openAmount: 0.6, nightMode: false }
    },
    night_or_state: {
      label: 'Lit Powder Keg (Night)',
      values: { colorway: 'black_powder', accentColor: '#FF9E2C', barrelHeight: 0.98, hoopCount: 4, hasRopeAndSpigot: true, openAmount: 0.5, nightMode: true }
    },
    alt_silhouette: {
      label: 'Tall Smuggler Cask',
      values: { colorway: 'gilded_captain', accentColor: '#00E5FF', barrelHeight: 1.06, hoopCount: 5, hasRopeAndSpigot: false, openAmount: 0.3, nightMode: false }
    }
  },
  relatedAssets: [
    'pirate_treasure_chest',
    'nautical_rope_coil',
    'brass_ship_lantern',
    'wooden_dock_crate'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, clampInt, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeLatheProfile, makeTaperedTube,
    makeBeveledExtrude, makeSmoothBlob, makeFaceted, bakeConvexEdgeHighlight,
    wrapRibbonOnSurface, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['weathered_oak', 'black_powder', 'gilded_captain'], 'weathered_oak');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const barrelHeight = clamp(options.barrelHeight, 0.72, 1.18, 0.94);
  const hoopCount = clampInt(options.hoopCount, 2, 6, 4);
  const hasRopeAndSpigot = options.hasRopeAndSpigot !== undefined ? Boolean(options.hasRopeAndSpigot) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);

  setAppliedOptions({
    colorway, accentColor, barrelHeight, hoopCount, hasRopeAndSpigot, openAmount, nightMode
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
    weathered_oak:  { wood: '#8E5B34', woodDark: '#5E3B21', iron: '#3A424D', brass: '#D4A24C', rope: '#C8AE7D', bottle: '#2F7D57', glow: '#FF9E2C', decalBg: '#4E2F1A' },
    black_powder:   { wood: '#4D3C33', woodDark: '#312520', iron: '#2C323B', brass: '#C48A3A', rope: '#B89D72', bottle: '#8C3232', glow: '#FF5722', decalBg: '#2A1D19' },
    gilded_captain: { wood: '#6E3B24', woodDark: '#472315', iron: '#3E3632', brass: '#E6B84C', rope: '#D9C396', bottle: '#2B6E8C', glow: '#00E5FF', decalBg: '#3D1E14' }
  };
  const pal = PALETTES[colorway] || PALETTES.weathered_oak;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = barrelHeight / 0.94;
  const rBottom = 0.255 * S;
  const rBelly = 0.345 * S;
  const rTop = 0.262 * S;
  const wallThick = 0.036 * S;
  const cavityDepth = 0.24 * barrelHeight;
  const lidThick = 0.044 * S;
  const lidHingeY = barrelHeight;
  const lidHingeZ = -rTop;
  const hoopThick = 0.015 * S;
  const hoopHeight = 0.048 * S;
  const rRivet = 0.0105 * S;

  const L = strictLayout({
    S,
    barrelHeight,
    hoopCount,
    hasRopeAndSpigot,
    rBottom,
    rBelly,
    rTop,
    wallThick,
    cavityDepth,
    lidThick,
    lidHingeY,
    lidHingeZ,
    hoopThick,
    hoopHeight,
    rRivet
  });

  const evalBarrelR = (y) => {
    const t = Math.max(0, Math.min(1, y / L.barrelHeight));
    const endR = L.rBottom * (1 - t) + L.rTop * t;
    const bulge = (L.rBelly - (L.rBottom + L.rTop) * 0.5) * Math.sin(Math.PI * t);
    return endR + bulge;
  };

  const matWood = makeMat('mat_barrel_wood', 'wood_natural', {
    color: pal.wood,
    roughness: 0.76,
    metalness: 0.02,
    weathering: roleProfile.weatheringPreset
  });
  const matWoodDark = makeMat('mat_barrel_wood_dark', 'secondary_trim', {
    color: pal.woodDark,
    roughness: 0.80,
    metalness: 0.02,
    microKind: 'wood',
    weathering: roleProfile.weatheringPreset
  });
  const matIron = makeMat('mat_barrel_iron', 'metal_hardware', {
    color: pal.iron,
    roughness: 0.34,
    metalness: 0.54,
    hdrMetalness: 0.86,
    weathering: roleProfile.weatheringPreset
  });
  const matBrass = makeMat('mat_barrel_brass', 'metal_hardware', {
    color: pal.brass,
    roughness: 0.24,
    metalness: 0.58,
    hdrMetalness: 0.92
  });
  const matRope = makeMat('mat_barrel_rope', 'cloth_accent', {
    color: pal.rope,
    roughness: 0.88,
    metalness: 0.0,
    microKind: 'woven_basket'
  });
  const matBottle = makeMat('mat_barrel_bottle', 'glass_clear', {
    color: pal.bottle,
    roughness: 0.10,
    metalness: 0.14
  });
  const matGlow = makeMat('mat_barrel_glow', 'emissive_core', {
    color: glowHex,
    roughness: 0.14,
    metalness: 0.15,
    emissive: glowHex,
    emissiveIntensity: nightMode ? 1.45 : 0.22,
    dayEmissive: glowHex,
    dayEmissiveIntensity: 0.22,
    nightEmissive: glowHex,
    nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.weathered_oak;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_barrel_wood) matByName.mat_barrel_wood.color.set(p.wood);
    if (matByName.mat_barrel_wood_dark) matByName.mat_barrel_wood_dark.color.set(p.woodDark);
    if (matByName.mat_barrel_iron) matByName.mat_barrel_iron.color.set(p.iron);
    if (matByName.mat_barrel_brass) matByName.mat_barrel_brass.color.set(p.brass);
    if (matByName.mat_barrel_rope) matByName.mat_barrel_rope.color.set(p.rope);
    if (matByName.mat_barrel_bottle) matByName.mat_barrel_bottle.color.set(p.bottle);
    if (matByName.mat_barrel_glow) {
      matByName.mat_barrel_glow.color.set(gHex);
      setDayEmissive(matByName.mat_barrel_glow, gHex, 0.22);
      setNightEmissive(matByName.mat_barrel_glow, gHex, 1.45);
    }
  });

  // 1. Primary Hollow-Top Bilge Barrel Core (Watertight Lathe Profile)
  const bodyPts = [[0, 0], [L.rBottom * 0.94, 0], [L.rBottom, 0.014 * L.S]];
  const bodySteps = 12;
  for (let i = 1; i <= bodySteps; i++) {
    const y = (i / bodySteps) * L.barrelHeight;
    bodyPts.push([evalBarrelR(y), y]);
  }
  const innerRTop = L.rTop - L.wallThick;
  const innerFloorY = L.barrelHeight - L.cavityDepth;
  bodyPts.push(
    [innerRTop + 0.006 * L.S, L.barrelHeight + 0.004 * L.S],
    [innerRTop, L.barrelHeight - 0.008 * L.S],
    [innerRTop * 0.96, innerFloorY + 0.012 * L.S],
    [innerRTop * 0.88, innerFloorY],
    [0, innerFloorY]
  );
  const barrelBodyGeo = makeLatheProfile(bodyPts, 24, null, 34);
  const barrelBody = markNamedPart(makeMesh('barrel_body', barrelBodyGeo, matWood));
  animGroup.add(barrelBody);
  barrelBodyGeo.dispose();

  // 2. Sculpted Vertical Stave Planks (Chunky Vinyl Plank Relief)
  const staveCount = 12;
  for (let i = 0; i < staveCount; i++) {
    const ang = (i / staveCount) * Math.PI * 2;
    const microOut = (rand() - 0.5) * 0.004 * L.S;
    const pts = [];
    for (let k = 0; k <= 6; k++) {
      const y = (0.02 + 0.96 * (k / 6)) * L.barrelHeight;
      const r = evalBarrelR(y) - 0.006 * L.S + microOut;
      pts.push([Math.sin(ang) * r, y, Math.cos(ang) * r]);
    }
    const staveGeo = makeTaperedTube(pts, 0.018 * L.S, 8, 6, {
      profile: 'strap',
      aspect: 2.3,
      capEnds: true,
      normalHint: [Math.sin(ang), 0, Math.cos(ang)]
    });
    const staveMat = i % 3 === 0 ? matWoodDark : matWood;
    const staveMesh = makeMesh(`barrel_stave_${i + 1}`, staveGeo, staveMat);
    animGroup.add(staveMesh);
    staveGeo.dispose();
  }

  // 3. Forged Iron Hoops, Rivets & Rear Lap-Joint Clasps
  const HOOP_RATIOS = {
    2: [0.07, 0.92],
    3: [0.07, 0.30, 0.92],
    4: [0.07, 0.30, 0.70, 0.92],
    5: [0.07, 0.26, 0.36, 0.70, 0.92],
    6: [0.07, 0.25, 0.35, 0.66, 0.74, 0.92]
  };
  const hoopRatios = HOOP_RATIOS[L.hoopCount] || HOOP_RATIOS[4];
  const rivetGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);
  const claspGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * L.S, L.hoopHeight * 1.18, 0.022 * L.S, 0.006 * L.S, 1, 2.5));

  for (let hIdx = 0; hIdx < hoopRatios.length; hIdx++) {
    const yMid = hoopRatios[hIdx] * L.barrelHeight;
    const yBot = Math.max(0.01 * L.S, yMid - L.hoopHeight * 0.5);
    const yTop = Math.min(L.barrelHeight - 0.01 * L.S, yMid + L.hoopHeight * 0.5);
    const rBot = evalBarrelR(yBot);
    const rTopH = evalBarrelR(yTop);
    const rMid = evalBarrelR(yMid);
    const hPts = [
      [rBot - 0.008 * L.S, yBot],
      [rBot + L.hoopThick, yBot + 0.005 * L.S],
      [rTopH + L.hoopThick, yTop - 0.005 * L.S],
      [rTopH - 0.008 * L.S, yTop],
      [rBot - 0.008 * L.S, yBot]
    ];
    const hoopGeo = bakeConvexEdgeHighlight(makeLatheProfile(hPts, 24, null, 28));
    const hoopMesh = markNamedPart(makeMesh(`barrel_hoop_${hIdx + 1}`, hoopGeo, matIron));
    animGroup.add(hoopMesh);
    hoopGeo.dispose();

    const rivetCount = 6;
    for (let rIdx = 0; rIdx < rivetCount; rIdx++) {
      const ang = (rIdx / rivetCount) * Math.PI * 2 + (hIdx % 2 === 0 ? 0.26 : 0.0);
      const riv = makeMesh(`hoop_${hIdx + 1}_rivet_${rIdx + 1}`, rivetGeo, matBrass);
      riv.position.set(
        Math.sin(ang) * (rMid + L.hoopThick + 0.002 * L.S),
        yMid,
        Math.cos(ang) * (rMid + L.hoopThick + 0.002 * L.S)
      );
      animGroup.add(riv);
    }

    const claspAng = Math.PI + (hIdx % 2 === 0 ? 0.32 : -0.32);
    const clasp = makeMesh(`hoop_clasp_${hIdx + 1}`, claspGeo, matIron);
    clasp.position.set(
      Math.sin(claspAng) * (rMid + L.hoopThick + 0.004 * L.S),
      yMid,
      Math.cos(claspAng) * (rMid + L.hoopThick + 0.004 * L.S)
    );
    clasp.rotation.y = claspAng;
    animGroup.add(clasp);
  }
  rivetGeo.dispose();
  claspGeo.dispose();

  // 4. Front Lock Plate & Glowing Wax/Rune Seal (High-Contrast Openable Affordance)
  const rLockY = L.barrelHeight - 0.055 * L.S;
  const rLock = evalBarrelR(rLockY);
  const lockPlateGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.055 * L.S, 0.042 * L.S], [0.055 * L.S, 0.042 * L.S], [0.044 * L.S, -0.052 * L.S], [0, -0.072 * L.S], [-0.044 * L.S, -0.052 * L.S]],
    0.020 * L.S, 0.005 * L.S, { axis: 'z', cornerRadius: 0.006 * L.S, bevelSegments: 1 }
  ));
  const lockPlate = markNamedPart(makeMesh('barrel_lock_plate', lockPlateGeo, matBrass));
  lockPlate.position.set(0, rLockY, rLock + 0.006 * L.S);
  animGroup.add(lockPlate);
  lockPlateGeo.dispose();

  const lockGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.020 * L.S, 0)));
  const lockGem = markNamedPart(makeMesh('barrel_lock_gem', lockGemGeo, matGlow, false));
  lockGem.position.set(0, rLockY - 0.005 * L.S, rLock + 0.022 * L.S);
  animGroup.add(lockGem);
  lockGemGeo.dispose();

  // 5. Rear Barrel-Side Hinge Knuckles
  const knuckleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * L.S, 0.068 * L.S, 0.026 * L.S, 0.007 * L.S, 1, 2.4));
  for (const sx of [-1, 1]) {
    const kn = makeMesh(`barrel_hinge_base_${sx > 0 ? 'l' : 'r'}`, knuckleGeo, matIron);
    kn.position.set(sx * 0.095 * L.S, L.barrelHeight - 0.032 * L.S, -L.rTop - 0.004 * L.S);
    animGroup.add(kn);
  }
  knuckleGeo.dispose();

  // 6. Front 512px Circular Pirate Skull & Rum Emblem Decal
  const matEmblemDecal = makeCanvasDecal('mat_pirate_emblem_decal', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    const cx = w * 0.5;
    const cy = h * 0.5;
    const r = w * 0.45;
    ctx2d.fillStyle = pal.decalBg;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, r, 0, Math.PI * 2);
    ctx2d.fill();

    ctx2d.strokeStyle = '#E6B84C';
    ctx2d.lineWidth = 14;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, r - 12, 0, Math.PI * 2);
    ctx2d.stroke();

    ctx2d.strokeStyle = '#FFF6E5';
    ctx2d.lineWidth = 18;
    ctx2d.lineCap = 'round';
    ctx2d.beginPath();
    ctx2d.moveTo(cx - 105, cy + 75);
    ctx2d.lineTo(cx + 105, cy - 55);
    ctx2d.moveTo(cx + 105, cy + 75);
    ctx2d.lineTo(cx - 105, cy - 55);
    ctx2d.stroke();

    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy - 28, 72, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.fillRect(cx - 42, cy + 18, 84, 48);

    ctx2d.fillStyle = '#2A1D19';
    ctx2d.beginPath();
    ctx2d.arc(cx - 26, cy - 30, 18, 0, Math.PI * 2);
    ctx2d.arc(cx + 26, cy - 30, 18, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.beginPath();
    ctx2d.moveTo(cx, cy - 10);
    ctx2d.lineTo(cx - 12, cy + 12);
    ctx2d.lineTo(cx + 12, cy + 12);
    ctx2d.closePath();
    ctx2d.fill();

    ctx2d.fillStyle = '#E6B84C';
    ctx2d.font = 'bold 46px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('XXX RUM', cx, cy + 128, w * 0.62);
  }, { width: 512, height: 512, roughness: 0.56, metalness: 0.08, clipCircle: true });

  mountSurfaceDecal('barrel_front_emblem', barrelBody, matEmblemDecal, [0.22 * L.S, 0.22 * L.S], {
    face: '+z',
    shape: 'circle',
    offsetUV: [0, 0.015 * L.barrelHeight],
    surfaceOffset: 0.006 * L.S,
    conformToSurface: 'auto',
    parent: animGroup
  });

  // 7. Interior Cavity Hoard (Safely Below Lid Rim to Prevent Closed-Lid Clipping)
  const hoardMoundGeo = makeSmoothBlob(innerRTop * 0.72, {
    wSeg: 12, hSeg: 8, amp: 0.09, freq: 3.2, scaleX: 1.0, scaleY: 0.34, scaleZ: 1.0, seed: 11
  });
  const hoardMound = markNamedPart(makeMesh('barrel_hoard_mound', hoardMoundGeo, matBrass));
  hoardMound.position.set(0, innerFloorY + 0.036 * L.S, 0);
  animGroup.add(hoardMound);
  hoardMoundGeo.dispose();

  const innerGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.028 * L.S, 0)));
  for (const [gi, gx, gy, gz] of [[1, -0.075, 0.055, 0.04], [2, 0.08, 0.06, -0.035], [3, -0.01, 0.07, -0.065]]) {
    const gMesh = makeMesh(`barrel_stash_gem_${gi}`, innerGemGeo, matGlow, false);
    gMesh.position.set(gx * L.S, innerFloorY + gy * L.S, gz * L.S);
    gMesh.rotation.set(0.4 * gi, 0.9 * gi, 0.3 * gi);
    animGroup.add(gMesh);
  }
  innerGemGeo.dispose();

  if (L.hasRopeAndSpigot) {
    // 7b. Interior Corked Rum Bottles
    const bottlePts = [
      [0, 0], [0.038 * L.S, 0], [0.040 * L.S, 0.085 * L.S],
      [0.016 * L.S, 0.125 * L.S], [0.015 * L.S, 0.165 * L.S],
      [0.020 * L.S, 0.172 * L.S], [0, 0.172 * L.S]
    ];
    const bottleGeo = makeLatheProfile(bottlePts, 12, null, 30);
    const corkGeo = makeRoundedBox(0.020 * L.S, 0.022 * L.S, 0.020 * L.S, 0.005 * L.S, 1, 2.2);
    for (const [bi, bx, bz, rx, rz] of [[1, 0.055, 0.045, 0.18, -0.22], [2, -0.065, -0.025, -0.15, 0.24]]) {
      const bMesh = makeMesh(`barrel_rum_bottle_${bi}`, bottleGeo, matBottle);
      bMesh.position.set(bx * L.S, innerFloorY + 0.015 * L.S, bz * L.S);
      bMesh.rotation.set(rx, bi * 1.1, rz);
      animGroup.add(bMesh);

      const cMesh = makeMesh(`barrel_bottle_cork_${bi}`, corkGeo, matRope);
      cMesh.position.set(0, 0.180 * L.S, 0);
      bMesh.add(cMesh);
    }
    bottleGeo.dispose();
    corkGeo.dispose();

    // 8. Nautical Hemp Rope Wrap Around Upper-Belly Neck (Conformed to Barrel Radius)
    const ropeGeo = wrapRibbonOnSurface(
      (y) => evalBarrelR(y) + 0.008 * L.S,
      0.79 * L.barrelHeight,
      0.865 * L.barrelHeight,
      { turns: 2.5, samples: 44, thickness: 0.018 * L.S, width: 0.022 * L.S, embed: 0.004 * L.S, profile: 'round' }
    );
    const ropeMesh = markNamedPart(makeMesh('barrel_rope_wrap', ropeGeo, matRope));
    animGroup.add(ropeMesh);
    ropeGeo.dispose();

    // 9. Front Brass Rum Spigot / Tap Assembly (+Z Lower Front)
    const spigotY = 0.16 * L.barrelHeight;
    const spigotBaseZ = evalBarrelR(spigotY);
    const flangeGeo = makeLatheProfile([
      [0, 0], [0.046 * L.S, 0], [0.046 * L.S, 0.016 * L.S], [0.028 * L.S, 0.026 * L.S], [0, 0.026 * L.S]
    ], 14, null, 28);
    const flange = markNamedPart(makeMesh('spigot_flange', flangeGeo, matBrass));
    flange.rotation.x = Math.PI * 0.5;
    flange.position.set(0, spigotY, spigotBaseZ - 0.010 * L.S);
    animGroup.add(flange);
    flangeGeo.dispose();

    const spigotPipeGeo = makeTaperedTube(
      [[0, spigotY, spigotBaseZ - 0.006 * L.S], [0, spigotY, spigotBaseZ + 0.095 * L.S], [0, spigotY - 0.042 * L.S, spigotBaseZ + 0.105 * L.S]],
      [0.022 * L.S, 0.018 * L.S, 0.015 * L.S], 10, 10, { capEnds: true }
    );
    const spigotPipe = markNamedPart(makeMesh('spigot_nozzle', spigotPipeGeo, matBrass));
    animGroup.add(spigotPipe);
    spigotPipeGeo.dispose();

    const valveStemGeo = makeRoundedBox(0.016 * L.S, 0.056 * L.S, 0.016 * L.S, 0.004 * L.S, 1, 2.4);
    const valveStem = makeMesh('spigot_valve_stem', valveStemGeo, matBrass);
    valveStem.position.set(0, spigotY + 0.032 * L.S, spigotBaseZ + 0.068 * L.S);
    animGroup.add(valveStem);
    valveStemGeo.dispose();

    const valveKeyGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.088 * L.S, 0.018 * L.S, 0.022 * L.S, 0.006 * L.S, 1, 2.4));
    const valveKey = markNamedPart(makeMesh('spigot_valve_key', valveKeyGeo, matIron));
    valveKey.position.set(0, spigotY + 0.060 * L.S, spigotBaseZ + 0.068 * L.S);
    valveKey.rotation.y = 0.25;
    animGroup.add(valveKey);
    valveKeyGeo.dispose();

    // 10. Side Forged Iron Carry Rings (±X Equator)
    const ringBracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.026 * L.S, 0.052 * L.S, 0.048 * L.S, 0.007 * L.S, 1, 2.4));
    const ringGeo = new THREE.TorusGeometry(0.052 * L.S, 0.011 * L.S, 8, 16);
    const ringY = 0.50 * L.barrelHeight;
    const rRing = evalBarrelR(ringY);
    for (const sx of [-1, 1]) {
      const brk = makeMesh(`carry_bracket_${sx > 0 ? 'l' : 'r'}`, ringBracketGeo, matIron);
      brk.position.set(sx * (rRing + 0.002 * L.S), ringY, 0);
      animGroup.add(brk);

      const ring = makeMesh(`carry_ring_${sx > 0 ? 'l' : 'r'}`, ringGeo, matIron);
      ring.rotation.y = Math.PI * 0.5;
      ring.position.set(sx * (rRing + 0.016 * L.S), ringY - 0.036 * L.S, 0);
      animGroup.add(ring);
    }
    ringBracketGeo.dispose();
    ringGeo.dispose();

    // 11. Asymmetric Side Powder Fuse & Glowing Ember Spark (+X/+Z Shoulder)
    const fuseY = 0.74 * L.barrelHeight;
    const rFuse = evalBarrelR(fuseY);
    const fuseAng = 0.78;
    const fx0 = Math.sin(fuseAng) * (rFuse - 0.012 * L.S);
    const fz0 = Math.cos(fuseAng) * (rFuse - 0.012 * L.S);
    const grommetGeo = new THREE.TorusGeometry(0.020 * L.S, 0.007 * L.S, 8, 12);
    const grommet = makeMesh('fuse_grommet', grommetGeo, matBrass);
    grommet.position.set(Math.sin(fuseAng) * (rFuse + 0.004 * L.S), fuseY, Math.cos(fuseAng) * (rFuse + 0.004 * L.S));
    grommet.rotation.y = fuseAng;
    animGroup.add(grommet);
    grommetGeo.dispose();

    const fuseTip = [
      Math.sin(fuseAng) * (rFuse + 0.095 * L.S),
      fuseY + 0.075 * L.S,
      Math.cos(fuseAng) * (rFuse + 0.088 * L.S)
    ];
    const fuseGeo = makeTaperedTube([
      [fx0, fuseY, fz0],
      [Math.sin(fuseAng) * (rFuse + 0.055 * L.S), fuseY + 0.015 * L.S, Math.cos(fuseAng) * (rFuse + 0.055 * L.S)],
      [Math.sin(fuseAng) * (rFuse + 0.082 * L.S), fuseY + 0.052 * L.S, Math.cos(fuseAng) * (rFuse + 0.078 * L.S)],
      fuseTip
    ], [0.009 * L.S, 0.008 * L.S, 0.007 * L.S, 0.006 * L.S], 10, 8, { capEnds: true });
    const fuseMesh = markNamedPart(makeMesh('powder_fuse_cord', fuseGeo, matRope));
    animGroup.add(fuseMesh);
    fuseGeo.dispose();

    const emberGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.024 * L.S, 0)));
    const emberMesh = markNamedPart(makeMesh('powder_fuse_ember', emberGeo, matGlow, false));
    emberMesh.position.set(fuseTip[0], fuseTip[1], fuseTip[2]);
    animGroup.add(emberMesh);
    emberGeo.dispose();
  }

  // 12. Articulated Hinged Lid (Zeroed Rest Pose on lid_pivot, Preview Sunk in lid_open_offset)
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.lidHingeY, L.lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-105, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.48, 0, 0] });

  const lidPts = [
    [0, -0.008 * L.S],
    [innerRTop - 0.008 * L.S, -0.008 * L.S],
    [innerRTop - 0.004 * L.S, 0.0],
    [L.rTop + 0.006 * L.S, 0.0],
    [L.rTop + 0.010 * L.S, L.lidThick * 0.55],
    [L.rTop - 0.008 * L.S, L.lidThick],
    [L.rTop * 0.65, L.lidThick + 0.014 * L.S],
    [0, L.lidThick + 0.018 * L.S]
  ];
  const lidGeo = makeLatheProfile(lidPts, 24, null, 30);
  const lidMesh = markNamedPart(makeMesh('barrel_lid', lidGeo, matWood));
  lidMesh.position.set(0, 0, L.rTop);
  lidOffset.add(lidMesh);
  lidGeo.dispose();

  // Top-Down Detail: Cross-Plank Battens, Iron Straps & Bung Plug
  const battenGeo = makeRoundedBox(0.056 * L.S, 0.018 * L.S, L.rTop * 1.68, 0.006 * L.S, 1, 2.4);
  const strapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.040 * L.S, 0.016 * L.S, L.rTop * 1.88, 0.005 * L.S, 1, 2.5));
  for (const sx of [-1, 1]) {
    const batten = makeMesh(`lid_batten_${sx > 0 ? 'l' : 'r'}`, battenGeo, matWoodDark);
    batten.position.set(sx * 0.095 * L.S, L.lidThick + 0.014 * L.S, L.rTop);
    lidOffset.add(batten);

    const strap = makeMesh(`lid_iron_strap_${sx > 0 ? 'l' : 'r'}`, strapGeo, matIron);
    strap.position.set(sx * 0.095 * L.S, L.lidThick + 0.022 * L.S, L.rTop - 0.018 * L.S);
    lidOffset.add(strap);
  }
  battenGeo.dispose();
  strapGeo.dispose();

  const bungGeo = makeLatheProfile([
    [0, 0], [0.026 * L.S, 0], [0.032 * L.S, 0.026 * L.S], [0.028 * L.S, 0.032 * L.S], [0, 0.032 * L.S]
  ], 12, null, 28);
  const bungMesh = markNamedPart(makeMesh('lid_bung_plug', bungGeo, matWoodDark));
  bungMesh.position.set(0.025 * L.S, L.lidThick + 0.008 * L.S, L.rTop + 0.055 * L.S);
  bungMesh.rotation.set(0.05, 0.4, -0.06);
  lidOffset.add(bungMesh);
  bungGeo.dispose();

  const haspGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.048 * L.S, 0.072 * L.S, 0.022 * L.S, 0.007 * L.S, 1, 2.6));
  const hasp = markNamedPart(makeMesh('barrel_lid_hasp', haspGeo, matBrass));
  hasp.position.set(0, -0.014 * L.S, L.rTop * 2 + 0.012 * L.S);
  lidOffset.add(hasp);
  haspGeo.dispose();

  // 13. Standard Sockets & Analytical Collider
  addSocket('interior_socket', animGroup, [0, innerFloorY + 0.06 * L.S, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', lidOffset, [0, L.lidThick + 0.026 * L.S, L.rTop], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', animGroup, [0, 0.16 * L.barrelHeight - 0.045 * L.S, evalBarrelR(0.16 * L.barrelHeight) + 0.105 * L.S], [0, 0, 0], {
    accepts: ['vfx_status', 'prop_small']
  });

  addAutoCollider(animGroup, {
    name: 'col_pirate_barrel',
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