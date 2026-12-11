// Asset: dungeon_wine_barrel | Pack: dungeon_pack | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: hinge_mechanism | Pivot: bottom-center

export const meta = {
  id: 'dungeon_wine_barrel',
  name: 'Dungeon Wine Barrel',
  pack: 'dungeon_pack',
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
  affordances: ['placeable_floor', 'interactive_lever', 'destructible_prop', 'customizable_colorway'],
  sceneTags: ['dungeon', 'barrel', 'wine', 'cask', 'cellar', 'tavern', 'prop', 'fantasy'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Recessed top barrel head for stacking mugs, candles, crates, or small props',
    slot_1: 'Pouring zone beneath the front brass spigot for goblets or liquid VFX'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'aged_oak',
      options: ['aged_oak', 'blood_vintage', 'crypt_iron']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    barrelHeight: {
      type: 'number',
      group: 'proportion',
      default: 0.96,
      min: 0.72,
      max: 1.24,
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
    hasCellarExtras: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    tapOpen: {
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
      label: 'Aged Oak Cask',
      values: { colorway: 'aged_oak', accentColor: '', barrelHeight: 0.96, hoopCount: 4, hasCellarExtras: true, tapOpen: 0.0, nightMode: false }
    },
    compact_min: {
      label: 'Small Cellar Keg',
      values: { colorway: 'crypt_iron', accentColor: '', barrelHeight: 0.72, hoopCount: 2, hasCellarExtras: false, tapOpen: 0.0, nightMode: false }
    },
    grand_max: {
      label: 'Grand Vintage Tun',
      values: { colorway: 'blood_vintage', accentColor: '', barrelHeight: 1.24, hoopCount: 4, hasCellarExtras: true, tapOpen: 0.7, nightMode: false }
    },
    night_or_state: {
      label: 'Arcane Reserve Cask',
      values: { colorway: 'crypt_iron', accentColor: '#00E5FF', barrelHeight: 1.00, hoopCount: 3, hasCellarExtras: true, tapOpen: 0.5, nightMode: true }
    },
    alt_silhouette: {
      label: 'Stout Banded Barrel',
      values: { colorway: 'blood_vintage', accentColor: '#FF9E2C', barrelHeight: 0.84, hoopCount: 3, hasCellarExtras: false, tapOpen: 0.3, nightMode: false }
    }
  },
  relatedAssets: [
    'stylized_treasure_chest',
    'wooden_dungeon_crate',
    'wall_mounted_torch',
    'dungeon_tavern_mug'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, clampInt, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeLatheProfile, makeTaperedTube,
    makeSmoothBlob, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['aged_oak', 'blood_vintage', 'crypt_iron'], 'aged_oak');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const barrelHeight = clamp(options.barrelHeight, 0.72, 1.24, 0.96);
  const hoopCount = clampInt(options.hoopCount, 2, 4, 4);
  const hasCellarExtras = options.hasCellarExtras !== undefined ? Boolean(options.hasCellarExtras) : true;
  const tapOpen = clamp(options.tapOpen, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);

  setAppliedOptions({
    colorway, accentColor, barrelHeight, hoopCount, hasCellarExtras, tapOpen, nightMode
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
    aged_oak: {
      wood: '#946238',
      woodDark: '#6A4223',
      iron: '#3C434E',
      brass: '#D4A24C',
      wax: '#B8333E',
      wine: '#6E1426',
      cork: '#C9A274',
      candle: '#F4E8D1',
      glow: '#FF9E2C'
    },
    blood_vintage: {
      wood: '#7A3E2A',
      woodDark: '#522619',
      iron: '#36323A',
      brass: '#E0AE52',
      wax: '#9E1E32',
      wine: '#5A0D1E',
      cork: '#BE9668',
      candle: '#F7E7CE',
      glow: '#FF3B6B'
    },
    crypt_iron: {
      wood: '#5A4A3E',
      woodDark: '#3D3129',
      iron: '#2F3642',
      brass: '#9AA6B6',
      wax: '#4D3B6E',
      wine: '#441642',
      cork: '#9E856B',
      candle: '#DCE6F0',
      glow: '#00E5FF'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.aged_oak;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = barrelHeight / 0.96;
  const baseFootH = 0.026 * S;
  const bodyH = barrelHeight - baseFootH;
  const topRimY = barrelHeight;
  const topDeckY = topRimY - 0.040 * S;
  const rEnd = 0.295 * S;
  const rBelly = 0.378 * S;
  const rTopInner = rEnd - 0.036 * S;
  const spigotY = baseFootH + bodyH * 0.27;
  const crestY = baseFootH + bodyH * 0.64;
  const L = strictLayout({
    S,
    barrelH: barrelHeight,
    baseFootH,
    bodyH,
    topRimY,
    topDeckY,
    rEnd,
    rBelly,
    rTopInner,
    spigotY,
    crestY,
    hoopCount
  });

  const evalBarrelR = (y) => {
    const u = clamp((y - L.baseFootH) / L.bodyH, 0, 1, 0.5);
    const bulge = Math.sin(u * Math.PI);
    return L.rEnd + (L.rBelly - L.rEnd) * Math.pow(bulge, 0.80);
  };

  const matWood = makeMat('mat_barrel_wood', 'wood_natural', {
    color: pal.wood,
    roughness: 0.76,
    metalness: 0.02,
    weathering: roleProfile.weatheringPreset
  });
  const matWoodDark = makeMat('mat_barrel_wood_dark', 'wood_natural', {
    color: pal.woodDark,
    roughness: 0.82,
    metalness: 0.02,
    weathering: roleProfile.weatheringPreset
  });
  const matIron = makeMat('mat_barrel_iron', 'metal_hardware', {
    color: pal.iron,
    roughness: 0.34,
    metalness: 0.54,
    hdrMetalness: 0.86
  });
  const matBrass = makeMat('mat_barrel_brass', 'metal_hardware', {
    color: pal.brass,
    roughness: 0.26,
    metalness: 0.56,
    hdrMetalness: 0.90
  });
  const matCork = makeMat('mat_barrel_cork', 'secondary_trim', {
    color: pal.cork,
    roughness: 0.88,
    metalness: 0.0,
    microTexture: true,
    microKind: 'cork'
  });
  const matWax = makeMat('mat_barrel_wax', 'cloth_accent', {
    color: pal.wax,
    roughness: 0.44,
    metalness: 0.04
  });
  const matWine = makeMat('mat_barrel_wine', 'primary_surface', {
    color: pal.wine,
    roughness: 0.12,
    metalness: 0.08
  });
  const matCandle = makeMat('mat_barrel_candle', 'secondary_trim', {
    color: pal.candle,
    roughness: 0.52,
    metalness: 0.02
  });
  const matGlow = makeMat('mat_barrel_glow', 'emissive_core', {
    color: glowHex,
    roughness: 0.14,
    metalness: 0.10,
    emissive: glowHex,
    emissiveIntensity: nightMode ? 1.65 : 0.22,
    dayEmissive: glowHex,
    dayEmissiveIntensity: 0.22,
    nightEmissive: glowHex,
    nightEmissiveIntensity: 1.65,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.aged_oak;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_barrel_wood) matByName.mat_barrel_wood.color.set(p.wood);
    if (matByName.mat_barrel_wood_dark) matByName.mat_barrel_wood_dark.color.set(p.woodDark);
    if (matByName.mat_barrel_iron) matByName.mat_barrel_iron.color.set(p.iron);
    if (matByName.mat_barrel_brass) matByName.mat_barrel_brass.color.set(p.brass);
    if (matByName.mat_barrel_cork) matByName.mat_barrel_cork.color.set(p.cork);
    if (matByName.mat_barrel_wax) matByName.mat_barrel_wax.color.set(p.wax);
    if (matByName.mat_barrel_wine) matByName.mat_barrel_wine.color.set(p.wine);
    if (matByName.mat_barrel_candle) matByName.mat_barrel_candle.color.set(p.candle);
    if (matByName.mat_barrel_glow) {
      matByName.mat_barrel_glow.color.set(gHex);
      setDayEmissive(matByName.mat_barrel_glow, gHex, 0.22);
      setNightEmissive(matByName.mat_barrel_glow, gHex, 1.65);
    }
  });

  // 1. Primary Barrel Body (Watertight Lathe Profile with Recessed Top & Bottom Chimes)
  const bodyPairs = [
    [0, L.baseFootH + 0.022 * S],
    [L.rTopInner, L.baseFootH + 0.022 * S],
    [L.rTopInner + 0.006 * S, L.baseFootH],
    [L.rEnd, L.baseFootH]
  ];
  const bodySteps = 14;
  for (let i = 1; i <= bodySteps; i++) {
    const t = i / bodySteps;
    const y = L.baseFootH + t * L.bodyH;
    bodyPairs.push([evalBarrelR(y), y]);
  }
  bodyPairs.push(
    [L.rEnd - 0.008 * S, L.topRimY + 0.004 * S],
    [L.rTopInner + 0.006 * S, L.topRimY + 0.004 * S],
    [L.rTopInner, L.topDeckY],
    [0, L.topDeckY]
  );
  const bodyGeo = makeLatheProfile(bodyPairs, 28, null, 38);
  const bodyMesh = markNamedPart(makeMesh('barrel_body', bodyGeo, matWood));
  animGroup.add(bodyMesh);
  bodyGeo.dispose();

  // 2. Grounded Iron-Shod Base Chime Foot Ring (Watertight)
  const footRingPairs = [
    [0, 0],
    [L.rEnd + 0.012 * S, 0],
    [L.rEnd + 0.016 * S, L.baseFootH * 0.55],
    [L.rEnd + 0.008 * S, L.baseFootH + 0.016 * S],
    [L.rTopInner, L.baseFootH + 0.016 * S],
    [0, L.baseFootH + 0.016 * S]
  ];
  const footRingGeo = makeLatheProfile(footRingPairs, 28, null, 36);
  const footRingMesh = markNamedPart(makeMesh('barrel_chime_foot', footRingGeo, matWoodDark));
  animGroup.add(footRingMesh);
  footRingGeo.dispose();

  // 3. Sculpted Oak Stave Relief Battens (12 curved vertical stave profiles around perimeter)
  const staveCount = 12;
  const stavePts = [];
  for (let i = 0; i <= 8; i++) {
    const t = i / 8;
    const y = L.baseFootH + 0.025 * S + t * (L.bodyH - 0.050 * S);
    stavePts.push([0, y, evalBarrelR(y) - 0.003 * S]);
  }
  const staveGeo = makeTaperedTube(stavePts, 0.011 * S, 8, 6, {
    profile: 'd_trim',
    aspect: 1.55,
    normalHint: [0, 0, 1],
    capEnds: true
  });
  for (let i = 0; i < staveCount; i++) {
    const ang = (i + 0.5) * ((Math.PI * 2) / staveCount);
    const staveMesh = makeMesh(`barrel_stave_${i + 1}`, staveGeo, i % 2 === 0 ? matWoodDark : matWood);
    staveMesh.rotation.y = ang;
    animGroup.add(staveMesh);
  }
  staveGeo.dispose();

  // 4. Recessed Top Head Oak Planks (Top-Down Polish)
  for (const [pIdx, pz, pw] of [[1, -0.14 * S, 0.38 * S], [2, 0, 0.48 * S], [3, 0.14 * S, 0.38 * S]]) {
    const plankGeo = makeRoundedBox(pw, 0.018 * S, 0.122 * S, 0.005 * S, 1, 2.5);
    const plank = makeMesh(`barrel_top_plank_${pIdx}`, plankGeo, pIdx === 2 ? matWood : matWoodDark);
    plank.position.set(0, L.topDeckY + 0.002 * S, pz);
    plank.rotation.z = (rand() - 0.5) * 0.022;
    animGroup.add(plank);
    plankGeo.dispose();
  }

  // 5. Reinforced Forged Iron Hoops, Overlap Clasps & 1.5x Brass Rivets (Structure Knob)
  const hoopFracs = L.hoopCount === 2
    ? [0.18, 0.82]
    : L.hoopCount === 3
      ? [0.15, 0.50, 0.85]
      : [0.12, 0.36, 0.64, 0.88];
  const hoopHalfH = 0.032 * S;
  const rivetGeo = new THREE.SphereGeometry(0.0125 * S, 8, 6);
  const claspGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, hoopHalfH * 2.18, 0.026 * S, 0.006 * S, 1, 2.8));

  for (let hIdx = 0; hIdx < hoopFracs.length; hIdx++) {
    const yMid = L.baseFootH + hoopFracs[hIdx] * L.bodyH;
    const yBot = yMid - hoopHalfH;
    const yTop = yMid + hoopHalfH;
    const rBot = evalBarrelR(yBot);
    const rTop = evalBarrelR(yTop);
    const rMid = evalBarrelR(yMid);
    const rInner = Math.min(rBot, rTop) - 0.018 * S;
    const hoopPairs = [
      [0, yBot],
      [rInner, yBot],
      [rBot + 0.015 * S, yBot],
      [rBot + 0.020 * S, yBot + 0.008 * S],
      [rTop + 0.020 * S, yTop - 0.008 * S],
      [rTop + 0.015 * S, yTop],
      [rInner, yTop],
      [0, yTop]
    ];
    const hoopGeo = bakeConvexEdgeHighlight(makeLatheProfile(hoopPairs, 28, null, 34));
    const hoopMesh = markNamedPart(makeMesh(`barrel_hoop_${hIdx + 1}`, hoopGeo, matIron));
    animGroup.add(hoopMesh);
    hoopGeo.dispose();

    const claspAng = hIdx % 2 === 0 ? Math.PI * 0.78 : -Math.PI * 0.78;
    const clasp = makeMesh(`barrel_hoop_clasp_${hIdx + 1}`, claspGeo, matIron);
    clasp.position.set(Math.sin(claspAng) * (rMid + 0.015 * S), yMid, Math.cos(claspAng) * (rMid + 0.015 * S));
    clasp.rotation.y = claspAng;
    animGroup.add(clasp);

    for (let rIdx = 0; rIdx < 6; rIdx++) {
      const rAng = rIdx * ((Math.PI * 2) / 6) + (hIdx % 2) * 0.26;
      const rivet = makeMesh(`barrel_rivet_${hIdx + 1}_${rIdx + 1}`, rivetGeo, matBrass);
      rivet.position.set(Math.sin(rAng) * (rMid + 0.019 * S), yMid, Math.cos(rAng) * (rMid + 0.019 * S));
      animGroup.add(rivet);
    }
  }
  rivetGeo.dispose();
  claspGeo.dispose();

  // 6. Side Forged Lifting Rings (Left & Right Flanks)
  const sideMountY = L.baseFootH + L.bodyH * 0.56;
  const rSideMount = evalBarrelR(sideMountY);
  const ringMountGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.095 * S, 0.088 * S, 0.009 * S, 1, 2.8));
  const liftRingGeo = new THREE.TorusGeometry(0.056 * S, 0.013 * S, 8, 16);
  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const mountPlate = makeMesh(`barrel_ring_mount_${tag}`, ringMountGeo, matIron);
    mountPlate.position.set(sx * (rSideMount + 0.006 * S), sideMountY, 0);
    animGroup.add(mountPlate);

    const ring = markNamedPart(makeMesh(`barrel_lift_ring_${tag}`, liftRingGeo, matBrass));
    ring.rotation.y = Math.PI / 2;
    ring.rotation.z = sx * 0.16;
    ring.position.set(sx * (rSideMount + 0.032 * S), sideMountY - 0.042 * S, 0);
    animGroup.add(ring);
  }
  ringMountGeo.dispose();
  liftRingGeo.dispose();

  // 7. Front Brass Vintage Medallion & Stencil Crest Decal (+Z Upper Belly)
  const rCrest = evalBarrelR(L.crestY);
  const medGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, -0.022 * S],
    [0.105 * S, -0.022 * S],
    [0.112 * S, 0.008 * S],
    [0.098 * S, 0.016 * S],
    [0, 0.016 * S]
  ], 20, null, 36));
  const medMesh = markNamedPart(makeMesh('barrel_front_medallion', medGeo, matBrass));
  medMesh.rotation.x = Math.PI / 2;
  medMesh.position.set(0, L.crestY, rCrest + 0.004 * S);
  animGroup.add(medMesh);
  medGeo.dispose();

  const matCrestDecal = makeCanvasDecal('mat_barrel_crest_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#3B2314';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#E0AE52';
    ctx2d.lineWidth = 10;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, w * 0.44, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.fillStyle = '#B8333E';
    for (const [gx, gy] of [[-22, -16], [0, -16], [22, -16], [-12, 4], [12, 4], [0, 24]]) {
      ctx2d.beginPath();
      ctx2d.arc(w * 0.5 + gx, h * 0.44 + gy, 13, 0, Math.PI * 2);
      ctx2d.fill();
    }
    ctx2d.fillStyle = '#56A846';
    ctx2d.beginPath();
    ctx2d.ellipse(w * 0.5, h * 0.24, 24, 10, -0.2, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.fillStyle = '#FFF2D6';
    ctx2d.font = 'bold 28px serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('RESERVE', w * 0.5, h * 0.78, w * 0.66);
  }, { width: 256, height: 256, clipCircle: true, roughness: 0.36, metalness: 0.18 });
  mountSurfaceDecal('barrel_vintage_decal', medMesh, matCrestDecal, [0.175 * S, 0.175 * S], {
    face: '+z',
    shape: 'circle',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // 8. Rear Drainage Bung & Inventory Plate (-Z Back-3/4 Polish)
  const rRearMid = evalBarrelR(L.baseFootH + L.bodyH * 0.50);
  const rearBungGeo = makeLatheProfile([
    [0, -0.025 * S],
    [0.044 * S, -0.025 * S],
    [0.052 * S, 0.012 * S],
    [0.036 * S, 0.024 * S],
    [0, 0.024 * S]
  ], 16, null, 35);
  const rearBung = makeMesh('barrel_rear_bung', rearBungGeo, matCork);
  rearBung.rotation.x = -Math.PI / 2;
  rearBung.position.set(0, L.baseFootH + L.bodyH * 0.50, -(rRearMid + 0.002 * S));
  animGroup.add(rearBung);
  rearBungGeo.dispose();

  const rearTagGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, 0.068 * S, 0.020 * S, 0.006 * S, 1, 2.8));
  const rearTag = makeMesh('barrel_rear_tag', rearTagGeo, matBrass);
  rearTag.position.set(0, L.baseFootH + L.bodyH * 0.72, -(evalBarrelR(L.baseFootH + L.bodyH * 0.72) + 0.004 * S));
  animGroup.add(rearTag);
  rearTagGeo.dispose();

  // 9. Front Brass Spigot Housing & Glowing Rune Valve Collar (+Z Lower Belly)
  const rSpigotHost = evalBarrelR(L.spigotY);
  const escGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, -0.028 * S],
    [0.072 * S, -0.028 * S],
    [0.076 * S, 0.010 * S],
    [0.052 * S, 0.022 * S],
    [0, 0.022 * S]
  ], 18, null, 34));
  const escMesh = markNamedPart(makeMesh('spigot_escutcheon', escGeo, matIron));
  escMesh.rotation.x = Math.PI / 2;
  escMesh.position.set(0, L.spigotY, rSpigotHost - 0.004 * S);
  animGroup.add(escMesh);
  escGeo.dispose();

  const nozzleGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [0.036 * S, 0],
    [0.032 * S, 0.048 * S],
    [0.038 * S, 0.072 * S],
    [0.026 * S, 0.125 * S],
    [0.022 * S, 0.145 * S],
    [0, 0.145 * S]
  ], 16, null, 34));
  const nozzleMesh = markNamedPart(makeMesh('spigot_nozzle', nozzleGeo, matBrass));
  nozzleMesh.rotation.x = Math.PI / 2;
  nozzleMesh.position.set(0, L.spigotY, rSpigotHost + 0.008 * S);
  animGroup.add(nozzleMesh);
  nozzleGeo.dispose();

  const spoutCurve = [
    [0, L.spigotY, rSpigotHost + 0.132 * S],
    [0, L.spigotY - 0.016 * S, rSpigotHost + 0.156 * S],
    [0, L.spigotY - 0.058 * S, rSpigotHost + 0.164 * S]
  ];
  const spoutGeo = makeTaperedTube(spoutCurve, [0.021 * S, 0.018 * S, 0.014 * S], 8, 10, { capEnds: true });
  const spoutMesh = makeMesh('spigot_spout', spoutGeo, matBrass);
  animGroup.add(spoutMesh);
  spoutGeo.dispose();

  const runeCollarGeo = new THREE.TorusGeometry(0.034 * S, 0.008 * S, 8, 16);
  const runeCollar = markNamedPart(makeMesh('spigot_rune_collar', runeCollarGeo, matGlow, false));
  runeCollar.position.set(0, L.spigotY, rSpigotHost + 0.046 * S);
  animGroup.add(runeCollar);
  runeCollarGeo.dispose();

  // 10. Articulated Tap Valve Lever (`lever_pivot`, Zeroed Rest Pose)
  const leverPivotZ = rSpigotHost + 0.088 * S;
  const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [0, L.spigotY + 0.028 * S, leverPivotZ], {
    role: 'tap_lever',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-90, 0] },
    defaultOpenRatio: tapOpen
  }));
  const leverOffset = makeOffsetGroup(leverPivot, 'lever_open_offset', { rot: [-tapOpen * 1.45, 0, 0] });

  const stemGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, -0.018 * S],
    [0.016 * S, -0.018 * S],
    [0.013 * S, 0.068 * S],
    [0.019 * S, 0.084 * S],
    [0, 0.084 * S]
  ], 12, null, 35));
  const stemMesh = makeMesh('spigot_lever_stem', stemGeo, matBrass);
  leverOffset.add(stemMesh);
  stemGeo.dispose();

  const tBarGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.118 * S, 0.026 * S, 0.026 * S, 0.008 * S, 1, 2.6));
  const tBarMesh = markNamedPart(makeMesh('spigot_lever_handle', tBarGeo, matBrass));
  tBarMesh.position.set(0, 0.082 * S, 0);
  leverOffset.add(tBarMesh);
  tBarGeo.dispose();

  const capGeo = new THREE.SphereGeometry(0.018 * S, 10, 8);
  for (const sx of [-1, 1]) {
    const cap = makeMesh(`spigot_lever_cap_${sx > 0 ? 'l' : 'r'}`, capGeo, matWax);
    cap.position.set(sx * 0.062 * S, 0.082 * S, 0);
    leverOffset.add(cap);
  }
  capGeo.dispose();

  if (tapOpen >= 0.2) {
    const dropGeo = makeSmoothBlob(0.016 * S, {
      wSeg: 10, hSeg: 8, amp: 0.08, freq: 2.2, scaleX: 0.78, scaleY: 1.55, scaleZ: 0.78, seed: 11
    });
    const dropMesh = markNamedPart(makeMesh('spigot_wine_drop', dropGeo, matWine, false));
    dropMesh.position.set(0, L.spigotY - 0.072 * S, rSpigotHost + 0.164 * S);
    animGroup.add(dropMesh);
    dropGeo.dispose();
  }

  // 11. Optional Cellar Extras on Top Recessed Deck (Sum-of-Radii Spaced, Structure Knob)
  if (hasCellarExtras) {
    // Top Cork Bung + Crimson Wax Seal (Asymmetric Back-Left)
    const topBungGeo = makeLatheProfile([
      [0, -0.012 * S],
      [0.036 * S, -0.012 * S],
      [0.044 * S, 0.028 * S],
      [0.038 * S, 0.036 * S],
      [0, 0.036 * S]
    ], 16, null, 34);
    const topBung = markNamedPart(makeMesh('barrel_top_bung', topBungGeo, matCork));
    topBung.position.set(-0.10 * S, L.topDeckY + 0.006 * S, -0.07 * S);
    animGroup.add(topBung);
    topBungGeo.dispose();

    const waxGeo = makeSmoothBlob(0.046 * S, {
      wSeg: 12, hSeg: 8, amp: 0.14, freq: 3.4, scaleX: 1.15, scaleY: 0.34, scaleZ: 1.08, seed: 5
    });
    const waxSeal = makeMesh('barrel_wax_seal', waxGeo, matWax);
    waxSeal.position.set(-0.10 * S, L.topDeckY + 0.040 * S, -0.07 * S);
    animGroup.add(waxSeal);
    waxGeo.dispose();

    // Brass Dungeon Goblet + Ruby Wine (Front-Right)
    const gobletGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, 0],
      [0.046 * S, 0],
      [0.042 * S, 0.014 * S],
      [0.014 * S, 0.024 * S],
      [0.018 * S, 0.056 * S],
      [0.012 * S, 0.074 * S],
      [0.052 * S, 0.098 * S],
      [0.058 * S, 0.148 * S],
      [0.048 * S, 0.148 * S],
      [0.042 * S, 0.112 * S],
      [0, 0.112 * S]
    ], 18, null, 34));
    const goblet = markNamedPart(makeMesh('barrel_goblet', gobletGeo, matBrass));
    goblet.position.set(0.11 * S, L.topDeckY + 0.002 * S, 0.05 * S);
    animGroup.add(goblet);
    gobletGeo.dispose();

    const winePoolGeo = makeLatheProfile([
      [0, 0],
      [0.045 * S, 0],
      [0.047 * S, 0.010 * S],
      [0, 0.010 * S]
    ], 16);
    const winePool = makeMesh('barrel_goblet_wine', winePoolGeo, matWine, false);
    winePool.position.set(0.11 * S, L.topDeckY + 0.128 * S, 0.05 * S);
    animGroup.add(winePool);
    winePoolGeo.dispose();

    // Cellar Tallow Candle & Dish (Front-Left, Localized Night Glow)
    const dishGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, 0],
      [0.048 * S, 0],
      [0.054 * S, 0.016 * S],
      [0.044 * S, 0.018 * S],
      [0.040 * S, 0.008 * S],
      [0, 0.008 * S]
    ], 16, null, 34));
    const dish = makeMesh('barrel_candle_dish', dishGeo, matIron);
    dish.position.set(-0.04 * S, L.topDeckY + 0.002 * S, 0.11 * S);
    animGroup.add(dish);
    dishGeo.dispose();

    const candleGeo = makeLatheProfile([
      [0, 0],
      [0.026 * S, 0],
      [0.025 * S, 0.088 * S],
      [0.021 * S, 0.098 * S],
      [0, 0.092 * S]
    ], 14, null, 38);
    const candle = markNamedPart(makeMesh('barrel_candle_wax', candleGeo, matCandle));
    candle.position.set(-0.04 * S, L.topDeckY + 0.008 * S, 0.11 * S);
    animGroup.add(candle);
    candleGeo.dispose();

    const flameGeo = makeSmoothBlob(0.015 * S, {
      wSeg: 10, hSeg: 8, amp: 0.06, freq: 2.0, scaleX: 0.72, scaleY: 1.75, scaleZ: 0.72, seed: 3
    });
    const flame = markNamedPart(makeMesh('barrel_candle_flame', flameGeo, matGlow, false));
    flame.position.set(-0.04 * S, L.topDeckY + 0.118 * S, 0.11 * S);
    animGroup.add(flame);
    flameGeo.dispose();
  }

  // 12. Sockets & Analytical Physics Collider
  addSocket('top_stack', animGroup, [0, L.topDeckY + 0.012 * S, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', animGroup, [0, Math.max(0.02 * S, L.spigotY - 0.16 * S), rSpigotHost + 0.164 * S], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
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