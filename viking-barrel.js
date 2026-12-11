// Asset: viking_barrel | Pack: viking_nordic | OpenPoly3D V1.0 Recipe
// Stylized Viking mead barrel with bulging oak staves, forged iron hoops, rune crest & optional spigot/drinking horn.

export const meta = {
  id: 'viking_barrel',
  name: 'Viking Mead Barrel',
  pack: 'viking_nordic',
  archetype: 'nature_structure',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.46,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'destructible_prop', 'nordic_scatter', 'customizable_colorway'],
  sceneTags: ['viking', 'nordic', 'barrel', 'mead', 'keg', 'tavern', 'prop'],
  region: ['scandinavia'],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Top lid center for stacking tankards, lanterns, candles, or small crates',
    front_entry: 'Front pour point facing +Z for mug placement or liquid pour VFX'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'nordic_oak',
      options: ['nordic_oak', 'frost_birch', 'charred_longship']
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
      max: 6,
      step: 2
    },
    hasSpigotAndMug: {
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
      label: 'Nordic Oak Mead Keg',
      values: { colorway: 'nordic_oak', accentColor: '', barrelHeight: 0.86, hoopCount: 4, hasSpigotAndMug: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Birch Cask',
      values: { colorway: 'frost_birch', accentColor: '', barrelHeight: 0.68, hoopCount: 2, hasSpigotAndMug: false, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Grand Longship Tun',
      values: { colorway: 'charred_longship', accentColor: '', barrelHeight: 1.08, hoopCount: 6, hasSpigotAndMug: true, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Runic Hearth Barrel',
      values: { colorway: 'charred_longship', accentColor: '#FF9E2C', barrelHeight: 0.90, hoopCount: 4, hasSpigotAndMug: true, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Hooped Frost Storage',
      values: { colorway: 'frost_birch', accentColor: '#00E5FF', barrelHeight: 0.76, hoopCount: 6, hasSpigotAndMug: false, nightMode: false, scale: 0.95 }
    }
  },
  relatedAssets: [
    'viking_mead_tankard',
    'viking_wooden_crate',
    'viking_longhouse_torch',
    'viking_round_shield'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, clampInt, pick, resolveHex, strictLayout,
    inferWorldTerrainRoleProfile, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeLatheProfile, makeTaperedTube,
    makeBeveledExtrude, bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['nordic_oak', 'frost_birch', 'charred_longship'], 'nordic_oak');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const barrelHeight = clamp(options.barrelHeight, 0.68, 1.08, 0.86);
  const hoopCountRaw = clampInt(options.hoopCount, 2, 6, 4);
  const hoopCount = hoopCountRaw <= 2 ? 2 : hoopCountRaw >= 6 ? 6 : 4;
  const hasSpigotAndMug = options.hasSpigotAndMug !== undefined ? Boolean(options.hasSpigotAndMug) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, barrelHeight, hoopCount, hasSpigotAndMug, nightMode, scale: scaleVal
  });

  const roleProfile = inferWorldTerrainRoleProfile({
    id: meta.id,
    name: meta.name,
    pack: meta.pack,
    archetype: meta.archetype,
    sceneTags: meta.sceneTags,
    colorway
  });

  const PALETTES = {
    nordic_oak:       { wood: '#9C6B3F', woodDark: '#6E4726', iron: '#3A414A', brass: '#D4A24C', rope: '#C9A875', horn: '#EFE2C6', rune: '#FF9E2C' },
    frost_birch:      { wood: '#B99872', woodDark: '#7F6449', iron: '#4B5666', brass: '#C7D3DF', rope: '#D8C7A8', horn: '#F5EFE0', rune: '#00E5FF' },
    charred_longship: { wood: '#5E422D', woodDark: '#3E2A1C', iron: '#2C313A', brass: '#DFAA4B', rope: '#A68356', horn: '#E5D3B3', rune: '#FF9E2C' }
  };
  const pal = PALETTES[colorway] || PALETTES.nordic_oak;
  const runeHex = resolveHex(accentColor, pal.rune);

  const S = scaleVal;
  const barrelH = barrelHeight * S;
  const rBase = 0.252 * S;
  const rBelly = 0.314 * S;
  const rTop = 0.258 * S;
  const chimeDepth = 0.036 * S;
  const lidHeadY = barrelH - chimeDepth;
  const spigotY = barrelH * 0.28;
  const crestY = barrelH * 0.56;
  const rCrest = 0.088 * S;
  const rRivet = 0.0105 * S;
  const L = strictLayout({
    S, barrelH, rBase, rBelly, rTop, chimeDepth, lidHeadY,
    spigotY, crestY, rCrest, rRivet, hoopCount, hasSpigotAndMug: hasSpigotAndMug ? 1 : 0
  });

  const evalBarrelR = (y) => {
    const t = Math.max(0, Math.min(1, y / L.barrelH));
    const endR = L.rBase + (L.rTop - L.rBase) * t;
    const bulge = Math.sin(t * Math.PI);
    return endR + (L.rBelly - (L.rBase + L.rTop) * 0.5) * Math.pow(bulge, 0.85);
  };

  const matWood = makeMat('mat_barrel_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.75, metalness: 0.02,
    microKind: 'wood', weathering: roleProfile.weatheringPreset
  });
  const matWoodDark = makeMat('mat_barrel_wood_dark', 'wood_natural', {
    color: pal.woodDark, roughness: 0.82, metalness: 0.02,
    microKind: 'wood', weathering: roleProfile.weatheringPreset
  });
  const matIron = makeMat('mat_barrel_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86,
    weathering: roleProfile.weatheringPreset
  });
  const matBrass = makeMat('mat_barrel_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matRope = makeMat('mat_barrel_rope', 'cloth_accent', {
    color: pal.rope, roughness: 0.88, metalness: 0.0, microKind: 'leather'
  });
  const matHorn = makeMat('mat_barrel_horn', 'organic_skin', {
    color: pal.horn, roughness: 0.44, metalness: 0.04, microKind: 'horn_bone'
  });
  const matRune = makeMat('mat_barrel_rune', 'emissive_core', {
    color: runeHex, roughness: 0.14, metalness: 0.14,
    emissive: runeHex, emissiveIntensity: nightMode ? 1.45 : 0.14,
    dayEmissive: runeHex, dayEmissiveIntensity: 0.14,
    nightEmissive: runeHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.nordic_oak;
    const rCol = rHex(applied.accentColor, p.rune);
    if (matByName.mat_barrel_wood) matByName.mat_barrel_wood.color.set(p.wood);
    if (matByName.mat_barrel_wood_dark) matByName.mat_barrel_wood_dark.color.set(p.woodDark);
    if (matByName.mat_barrel_iron) matByName.mat_barrel_iron.color.set(p.iron);
    if (matByName.mat_barrel_brass) matByName.mat_barrel_brass.color.set(p.brass);
    if (matByName.mat_barrel_rope) matByName.mat_barrel_rope.color.set(p.rope);
    if (matByName.mat_barrel_horn) matByName.mat_barrel_horn.color.set(p.horn);
    if (matByName.mat_barrel_rune) {
      matByName.mat_barrel_rune.color.set(rCol);
      setDayEmissive(matByName.mat_barrel_rune, rCol, 0.14);
      setNightEmissive(matByName.mat_barrel_rune, rCol, 1.45);
    }
  });

  // 1. Primary Watertight Barrel Core (recessed top & bottom chimes)
  const corePts = [[0, 0.018 * S], [L.rBase - 0.032 * S, 0.018 * S], [L.rBase - 0.022 * S, 0]];
  const profileSteps = 12;
  for (let i = 0; i <= profileSteps; i++) {
    const y = (i / profileSteps) * L.barrelH;
    corePts.push([evalBarrelR(y), y]);
  }
  corePts.push(
    [L.rTop - 0.024 * S, L.barrelH],
    [L.rTop - 0.030 * S, L.lidHeadY],
    [0, L.lidHeadY]
  );
  const coreGeo = makeLatheProfile(corePts, 24, null, 38);
  const coreMesh = markNamedPart(makeMesh('barrel_core', coreGeo, matWoodDark));
  animGroup.add(coreMesh);
  coreGeo.dispose();

  // 2. 12 Sculpted Bulging Oak Staves with Subtle Organic Micro-Variation
  const staveCount = 12;
  for (let i = 0; i < staveCount; i++) {
    const ang = (i / staveCount) * Math.PI * 2;
    const radialJitter = (rand() - 0.5) * 0.004 * S;
    const pts = [];
    const radii = [];
    const segs = 7;
    for (let j = 0; j <= segs; j++) {
      const y = (0.012 + (j / segs) * 0.976) * L.barrelH;
      const rOut = evalBarrelR(y) - 0.004 * S + radialJitter;
      pts.push([Math.sin(ang) * rOut, y, Math.cos(ang) * rOut]);
      const staveHalfW = (Math.PI * rOut / staveCount) * 0.88;
      radii.push(staveHalfW);
    }
    const staveGeo = makeTaperedTube(pts, radii, 8, 4, {
      profile: 'rect',
      aspect: 0.24,
      normalHint: [Math.sin(ang), 0, Math.cos(ang)]
    });
    const staveMesh = makeMesh(`barrel_stave_${i + 1}`, staveGeo, i % 3 === 0 ? matWoodDark : matWood);
    animGroup.add(staveMesh);
    staveGeo.dispose();
  }

  // 3. Top Lid Planks, Wooden Bung Stopper & Iron Pull Ring (Top-Down Polish)
  const lidInnerR = L.rTop - 0.036 * S;
  const plankOffsets = [-lidInnerR * 0.52, 0, lidInnerR * 0.52];
  for (const [idx, px] of plankOffsets.entries()) {
    const chord = Math.max(0.14 * S, 2 * Math.sqrt(Math.max(0.001, lidInnerR * lidInnerR - px * px)) * 0.94);
    const pW = lidInnerR * 0.48;
    const pH = 0.022 * S + (idx === 1 ? 0.004 * S : 0);
    const plankGeo = makeRoundedBox(pW, pH, chord, 0.006 * S, 1, 2.4);
    const plank = makeMesh(`barrel_lid_plank_${idx + 1}`, plankGeo, idx === 1 ? matWood : matWoodDark);
    plank.position.set(px, L.lidHeadY + pH * 0.5 - 0.004 * S, 0);
    animGroup.add(plank);
    plankGeo.dispose();
  }

  const bungGeo = makeLatheProfile([
    [0, 0], [0.030 * S, 0], [0.036 * S, 0.028 * S], [0.032 * S, 0.034 * S], [0, 0.034 * S]
  ], 14, null, 40);
  const bungMesh = markNamedPart(makeMesh('barrel_top_bung', bungGeo, matWoodDark));
  bungMesh.position.set(0.065 * S, L.lidHeadY + 0.012 * S, -0.055 * S);
  animGroup.add(bungMesh);
  bungGeo.dispose();

  const pullRingGeo = new THREE.TorusGeometry(0.028 * S, 0.007 * S, 8, 14);
  const pullRing = makeMesh('barrel_lid_ring', pullRingGeo, matIron);
  pullRing.rotation.x = Math.PI * 0.35;
  pullRing.position.set(-0.075 * S, L.lidHeadY + 0.026 * S, 0.048 * S);
  animGroup.add(pullRing);
  pullRingGeo.dispose();

  const pullStapleGeo = makeRoundedBox(0.024 * S, 0.018 * S, 0.024 * S, 0.005 * S, 1, 2.5);
  const pullStaple = makeMesh('barrel_lid_staple', pullStapleGeo, matIron);
  pullStaple.position.set(-0.075 * S, L.lidHeadY + 0.016 * S, 0.032 * S);
  animGroup.add(pullStaple);
  pullStapleGeo.dispose();

  // 4. Forged Iron Hoops, Lap Clasps & Chunky 1.5x Rivets (Structure Knob: 2 / 4 / 6)
  const hoopFracs = L.hoopCount === 2
    ? [0.16, 0.84]
    : L.hoopCount === 6
      ? [0.09, 0.24, 0.40, 0.62, 0.78, 0.91]
      : [0.11, 0.31, 0.71, 0.89];

  const rivetGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);
  const claspGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.054 * S, 0.022 * S, 0.006 * S, 1, 2.8));

  for (const [hIdx, frac] of hoopFracs.entries()) {
    const yH = frac * L.barrelH;
    const hoopHalfH = 0.024 * S;
    const rIn = evalBarrelR(yH) - 0.006 * S;
    const rOut = evalBarrelR(yH) + 0.022 * S;
    const hoopGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [rIn, -hoopHalfH],
      [rOut - 0.004 * S, -hoopHalfH],
      [rOut, -hoopHalfH + 0.005 * S],
      [rOut, hoopHalfH - 0.005 * S],
      [rOut - 0.004 * S, hoopHalfH],
      [rIn, hoopHalfH],
      [rIn, -hoopHalfH]
    ], 24, null, 40));
    const hoopMesh = markNamedPart(makeMesh(`barrel_hoop_${hIdx + 1}`, hoopGeo, matIron));
    hoopMesh.position.set(0, yH, 0);
    animGroup.add(hoopMesh);
    hoopGeo.dispose();

    const claspAng = hIdx % 2 === 0 ? Math.PI * 0.28 : -Math.PI * 0.28;
    const clasp = makeMesh(`barrel_hoop_clasp_${hIdx + 1}`, claspGeo, matIron);
    clasp.position.set(Math.sin(claspAng) * (rOut - 0.002 * S), yH, Math.cos(claspAng) * (rOut - 0.002 * S));
    clasp.rotation.y = claspAng;
    animGroup.add(clasp);

    const rivetsPerHoop = 8;
    for (let rv = 0; rv < rivetsPerHoop; rv++) {
      const rAng = (rv / rivetsPerHoop) * Math.PI * 2 + (hIdx * 0.2);
      const rivet = makeMesh(`barrel_rivet_${hIdx + 1}_${rv + 1}`, rivetGeo, matBrass);
      rivet.position.set(
        Math.sin(rAng) * (rOut + 0.002 * S),
        yH,
        Math.cos(rAng) * (rOut + 0.002 * S)
      );
      animGroup.add(rivet);
    }
  }
  claspGeo.dispose();

  // 5. Front Viking Rune Medallion Boss + 256px Circular Crest Decal + Localized Night Rune Ring
  const rCrestHost = evalBarrelR(L.crestY);
  const bossGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, -0.022 * S], [L.rCrest + 0.014 * S, -0.022 * S],
    [L.rCrest + 0.012 * S, 0.016 * S], [L.rCrest, 0.026 * S], [0, 0.026 * S]
  ], 20, null, 38));
  const bossMesh = markNamedPart(makeMesh('barrel_front_crest_boss', bossGeo, matIron));
  bossMesh.rotation.x = Math.PI * 0.5;
  bossMesh.position.set(0, L.crestY, rCrestHost + 0.016 * S);
  animGroup.add(bossMesh);
  bossGeo.dispose();

  const runeRingGeo = new THREE.TorusGeometry(L.rCrest * 0.94, 0.008 * S, 8, 22);
  const runeRing = markNamedPart(makeMesh('barrel_crest_rune_ring', runeRingGeo, matRune, false));
  runeRing.position.set(0, L.crestY, rCrestHost + 0.040 * S);
  animGroup.add(runeRing);
  runeRingGeo.dispose();

  const matCrestDecal = makeCanvasDecal('mat_viking_crest_decal', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    ctx2d.fillStyle = '#2B1F16';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, w * 0.48, 0, Math.PI * 2);
    ctx2d.fill();

    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 10;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, w * 0.41, 0, Math.PI * 2);
    ctx2d.stroke();

    ctx2d.strokeStyle = '#F2C166';
    ctx2d.lineWidth = 7;
    ctx2d.lineCap = 'round';
    ctx2d.lineJoin = 'round';
    for (let k = 0; k < 8; k++) {
      const a = (k / 8) * Math.PI * 2;
      ctx2d.beginPath();
      ctx2d.moveTo(cx + Math.cos(a) * w * 0.10, cy + Math.sin(a) * h * 0.10);
      ctx2d.lineTo(cx + Math.cos(a) * w * 0.32, cy + Math.sin(a) * h * 0.32);
      ctx2d.stroke();
    }
    ctx2d.beginPath();
    ctx2d.moveTo(cx, cy - h * 0.24);
    ctx2d.lineTo(cx + w * 0.20, cy + h * 0.14);
    ctx2d.lineTo(cx - w * 0.20, cy + h * 0.14);
    ctx2d.closePath();
    ctx2d.stroke();

    ctx2d.fillStyle = '#FF9E2C';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, w * 0.065, 0, Math.PI * 2);
    ctx2d.fill();
  }, { width: 256, height: 256, clipCircle: true, roughness: 0.42, metalness: 0.18 });

  mountSurfaceDecal('barrel_front_crest_decal', bossMesh, matCrestDecal, [L.rCrest * 1.72, L.rCrest * 1.72], {
    face: '+z',
    shape: 'circle',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // 6. Back-3/4 Polish: Rear Forged Repair Brace + Iron Tie Ring
  const rearY = L.barrelH * 0.52;
  const rRear = evalBarrelR(rearY);
  const patchGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, 0.12 * S, 0.022 * S, 0.006 * S, 1, 2.8));
  const patchMesh = markNamedPart(makeMesh('barrel_rear_repair_plate', patchGeo, matIron));
  patchMesh.position.set(0.03 * S, rearY, -(rRear + 0.012 * S));
  patchMesh.rotation.z = 0.08;
  animGroup.add(patchMesh);
  patchGeo.dispose();

  for (const [rx, ry] of [[-0.048, -0.038], [0.048, -0.038], [-0.048, 0.038], [0.048, 0.038]]) {
    const rvt = makeMesh(`barrel_rear_rivet_${rx > 0 ? 'l' : 'r'}_${ry > 0 ? 't' : 'b'}`, rivetGeo, matBrass);
    rvt.position.set(0.03 * S + rx * S, rearY + ry * S, -(rRear + 0.024 * S));
    animGroup.add(rvt);
  }

  const rearRingBracketGeo = makeRoundedBox(0.042 * S, 0.042 * S, 0.028 * S, 0.006 * S, 1, 2.6);
  const rearBracket = makeMesh('barrel_rear_ring_bracket', rearRingBracketGeo, matIron);
  rearBracket.position.set(-0.04 * S, L.barrelH * 0.30, -(evalBarrelR(L.barrelH * 0.30) + 0.012 * S));
  animGroup.add(rearBracket);
  rearRingBracketGeo.dispose();

  const rearRingGeo = new THREE.TorusGeometry(0.038 * S, 0.009 * S, 8, 16);
  const rearRing = makeMesh('barrel_rear_tie_ring', rearRingGeo, matIron);
  rearRing.position.set(-0.04 * S, L.barrelH * 0.27, -(evalBarrelR(L.barrelH * 0.30) + 0.028 * S));
  rearRing.rotation.x = 0.18;
  animGroup.add(rearRing);
  rearRingGeo.dispose();

  // 7. Structure Knob: Front Brass Mead Spigot + Articulated Lever + Side Rope Handle & Hanging Viking Drinking Horn
  if (hasSpigotAndMug) {
    const rSpigHost = evalBarrelR(L.spigotY);
    const escutcheonGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
      [[0, 0.058 * S], [0.048 * S, 0], [0, -0.058 * S], [-0.048 * S, 0]],
      0.022 * S, 0.006 * S, { axis: 'z', cornerRadius: 0.008 * S, bevelSegments: 1 }
    ));
    const escutcheon = markNamedPart(makeMesh('barrel_spigot_escutcheon', escutcheonGeo, matBrass));
    escutcheon.position.set(0, L.spigotY, rSpigHost + 0.008 * S);
    animGroup.add(escutcheon);
    escutcheonGeo.dispose();

    const spigotBarrelGeo = makeLatheProfile([
      [0, -0.02 * S], [0.028 * S, -0.02 * S], [0.026 * S, 0.045 * S],
      [0.032 * S, 0.055 * S], [0.022 * S, 0.098 * S], [0.018 * S, 0.115 * S], [0, 0.115 * S]
    ], 14, null, 38);
    const spigotBarrel = markNamedPart(makeMesh('barrel_spigot_body', spigotBarrelGeo, matBrass));
    spigotBarrel.rotation.x = Math.PI * 0.5;
    spigotBarrel.position.set(0, L.spigotY, rSpigHost + 0.014 * S);
    animGroup.add(spigotBarrel);
    spigotBarrelGeo.dispose();

    const nozzleGeo = makeTaperedTube([
      [0, L.spigotY + 0.004 * S, rSpigHost + 0.108 * S],
      [0, L.spigotY - 0.016 * S, rSpigHost + 0.128 * S],
      [0, L.spigotY - 0.048 * S, rSpigHost + 0.132 * S]
    ], [0.018 * S, 0.016 * S, 0.013 * S], 8, 10, { capEnds: true });
    const nozzle = makeMesh('barrel_spigot_nozzle', nozzleGeo, matBrass);
    animGroup.add(nozzle);
    nozzleGeo.dispose();

    const spigotRuneStud = makeMesh('barrel_spigot_rune_stud', new THREE.SphereGeometry(0.012 * S, 8, 6), matRune, false);
    spigotRuneStud.position.set(0, L.spigotY + 0.024 * S, rSpigHost + 0.068 * S);
    animGroup.add(spigotRuneStud);

    const spigotPivot = markNamedPart(mountPivotAtLocal('spigot_pivot', animGroup, [0, L.spigotY + 0.026 * S, rSpigHost + 0.095 * S], {
      role: 'valve_lever',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['y'],
      limitsDeg: { y: [-90, 90] }
    }));
    const stemGeo = makeLatheProfile([
      [0, -0.014 * S], [0.011 * S, -0.014 * S], [0.010 * S, 0.036 * S], [0, 0.036 * S]
    ], 10);
    const stemMesh = makeMesh('spigot_lever_stem', stemGeo, matIron);
    spigotPivot.add(stemMesh);
    stemGeo.dispose();

    const crossBarGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.088 * S, 0.018 * S, 0.020 * S, 0.006 * S, 1, 2.4));
    const crossBar = makeMesh('spigot_lever_handle', crossBarGeo, matWoodDark);
    crossBar.position.set(0, 0.032 * S, 0);
    spigotPivot.add(crossBar);
    crossBarGeo.dispose();

    // Left Flank (+X): Heavy Hemp Rope Carry Handle + Twin Iron Eye Brackets
    const ropeY = L.barrelH * 0.50;
    const rRopeHost = evalBarrelR(ropeY);
    const eyeBracketGeo = makeRoundedBox(0.028 * S, 0.038 * S, 0.038 * S, 0.006 * S, 1, 2.5);
    for (const sz of [-1, 1]) {
      const brk = makeMesh(`barrel_rope_bracket_${sz > 0 ? 'f' : 'b'}`, eyeBracketGeo, matIron);
      brk.position.set(rRopeHost + 0.010 * S, ropeY, sz * 0.095 * S);
      animGroup.add(brk);
    }
    eyeBracketGeo.dispose();

    const ropeGeo = makeTaperedTube([
      [rRopeHost + 0.016 * S, ropeY, -0.095 * S],
      [rRopeHost + 0.044 * S, ropeY - 0.038 * S, -0.048 * S],
      [rRopeHost + 0.052 * S, ropeY - 0.056 * S, 0],
      [rRopeHost + 0.044 * S, ropeY - 0.038 * S, 0.048 * S],
      [rRopeHost + 0.016 * S, ropeY, 0.095 * S]
    ], 0.014 * S, 12, 8, { capEnds: true });
    const ropeMesh = markNamedPart(makeMesh('barrel_rope_handle', ropeGeo, matRope));
    animGroup.add(ropeMesh);
    ropeGeo.dispose();

    // Right Flank (-X) Hero Asymmetry: Hanging Viking Drinking Horn on Leather Strap
    const hornAnchorY = L.barrelH * 0.72;
    const rHornHost = evalBarrelR(hornAnchorY);
    const strapGeo = makeTaperedTube([
      [-(rHornHost + 0.010 * S), hornAnchorY + 0.035 * S, 0.02 * S],
      [-(rHornHost + 0.044 * S), hornAnchorY - 0.035 * S, 0.035 * S],
      [-(rHornHost + 0.052 * S), hornAnchorY - 0.088 * S, 0.042 * S]
    ], 0.010 * S, 8, 6, { profile: 'strap', aspect: 0.45, capEnds: true });
    const strapMesh = makeMesh('barrel_horn_strap', strapGeo, matRope);
    animGroup.add(strapMesh);
    strapGeo.dispose();

    const hornPts = [
      [-(rHornHost + 0.056 * S), hornAnchorY - 0.055 * S, 0.072 * S],
      [-(rHornHost + 0.068 * S), hornAnchorY - 0.135 * S, 0.048 * S],
      [-(rHornHost + 0.062 * S), hornAnchorY - 0.215 * S, -0.018 * S],
      [-(rHornHost + 0.042 * S), hornAnchorY - 0.265 * S, -0.095 * S]
    ];
    const hornGeo = makeTaperedTube(hornPts, [0.044 * S, 0.036 * S, 0.023 * S, 0.008 * S], 12, 10, { capEnds: true });
    const hornMesh = markNamedPart(makeMesh('barrel_drinking_horn', hornGeo, matHorn));
    animGroup.add(hornMesh);
    hornGeo.dispose();

    const hornRimGeo = new THREE.TorusGeometry(0.043 * S, 0.009 * S, 8, 16);
    const hornRim = makeMesh('barrel_horn_brass_rim', hornRimGeo, matBrass);
    hornRim.position.set(hornPts[0][0], hornPts[0][1], hornPts[0][2]);
    hornRim.rotation.set(Math.PI * 0.44, 0.12, -0.18);
    animGroup.add(hornRim);
    hornRimGeo.dispose();

    const hornTipGeo = new THREE.SphereGeometry(0.013 * S, 8, 6);
    const hornTip = makeMesh('barrel_horn_tip_cap', hornTipGeo, matBrass);
    hornTip.position.set(hornPts[3][0], hornPts[3][1], hornPts[3][2]);
    animGroup.add(hornTip);
    hornTipGeo.dispose();
  }

  rivetGeo.dispose();

  // 8. Standard Sockets & Physics Collider
  addSocket('top_stack', animGroup, [0, L.barrelH, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('front_entry', animGroup, [0, L.spigotY, L.rBelly + 0.15 * S], [0, 0, 0], {
    accepts: ['pickup', 'vfx_status']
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