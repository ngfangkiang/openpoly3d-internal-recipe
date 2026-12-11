// Asset: three_rune_sealed_chest | Pack: dungeon_pack | OpenPoly3D V1.0 Recipe
// Three-Rune Sealed Chest — Hollow vaulted dungeon coffer with 3 arcane rune seals,
// matching lid clasps, optional ward chains, velvet-lined relic interior, and day/night glow.

export const meta = {
  id: 'three_rune_sealed_chest',
  name: 'Three-Rune Sealed Chest',
  pack: 'dungeon_pack',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.68,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_container', 'loot_source', 'puzzle_sealed', 'customizable_colorway'],
  sceneTags: ['dungeon', 'chest', 'rune', 'sealed', 'arcane', 'treasure', 'fantasy', 'loot'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside velvet-lined cavity for arcane relics or loot drops',
    top_stack: 'Top center of vaulted lid for stacking candles, scrolls, or small props',
    slot_1: 'Left front rune seal anchor for keystones or status VFX',
    slot_2: 'Center front rune seal anchor for keystones or status VFX',
    slot_3: 'Right front rune seal anchor for keystones or status VFX'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'obsidian_arcane',
      options: ['obsidian_arcane', 'royal_crypt', 'eldritch_moss']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    chestWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.96,
      min: 0.78,
      max: 1.24,
      step: 0.04
    },
    hasWardChains: {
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
      label: 'Obsidian Three-Rune Chest',
      values: { colorway: 'obsidian_arcane', accentColor: '', chestWidth: 0.96, hasWardChains: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Unchained Strongbox',
      values: { colorway: 'royal_crypt', accentColor: '', chestWidth: 0.78, hasWardChains: false, openAmount: 0.0, nightMode: false, scale: 0.8 }
    },
    grand_max: {
      label: 'Grand Eldritch Vault',
      values: { colorway: 'eldritch_moss', accentColor: '', chestWidth: 1.24, hasWardChains: true, openAmount: 0.6, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Awakened Night Reliquary',
      values: { colorway: 'obsidian_arcane', accentColor: '#00E5FF', chestWidth: 1.0, hasWardChains: true, openAmount: 0.5, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Wide Royal Seal Coffer',
      values: { colorway: 'royal_crypt', accentColor: '#FF9E2C', chestWidth: 1.12, hasWardChains: false, openAmount: 0.3, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'arcane_rune_keystone',
    'runic_pedestal_altar',
    'sealed_crypt_lantern',
    'enchanted_relic_tome'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeVaultedChestBox,
    makeBeveledExtrude, makeLatheProfile, makeTaperedTube,
    makeSmoothBlob, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['obsidian_arcane', 'royal_crypt', 'eldritch_moss'], 'obsidian_arcane');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const chestWidth = clamp(options.chestWidth, 0.78, 1.24, 0.96);
  const hasWardChains = options.hasWardChains !== undefined ? Boolean(options.hasWardChains) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, chestWidth, hasWardChains, openAmount, nightMode, scale: scaleVal
  });

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id,
    name: meta.name,
    pack: meta.pack,
    archetype: 'interactive_prop',
    sceneTags: meta.sceneTags,
    colorway
  });

  const PALETTES = {
    obsidian_arcane: {
      wood: '#4B3A32', stone: '#58606E', iron: '#343B46', brass: '#D4A24C',
      velvet: '#3D2658', gold: '#F2B83B', rune: '#00E5FF', parchment: '#E8D7B4'
    },
    royal_crypt: {
      wood: '#7A4B2A', stone: '#737A86', iron: '#3E4652', brass: '#E2B454',
      velvet: '#7B2336', gold: '#FFCA3A', rune: '#FF9E2C', parchment: '#EFE1C4'
    },
    eldritch_moss: {
      wood: '#444C3B', stone: '#626D66', iron: '#2F3834', brass: '#BFA054',
      velvet: '#214A3B', gold: '#E8B948', rune: '#FF3B6B', parchment: '#DDD2B2'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.obsidian_arcane;
  const runeHex = resolveHex(accentColor, pal.rune);

  const S = scaleVal;
  const baseW = chestWidth * S;
  const baseH = 0.40 * S;
  const baseD = 0.58 * S;
  const footH = 0.044 * S;
  const wallT = 0.056 * S;
  const lidH = 0.145 * S;
  const archH = 0.135 * S;
  const lidHingeY = footH + baseH;
  const lidHingeZ = -baseD * 0.5;
  const sealSpacing = baseW * 0.275;
  const sealY = footH + baseH * 0.62;
  const rSealSide = 0.056 * S;
  const rSealCenter = 0.068 * S;
  const rRivet = 0.012 * S;
  const rHandle = 0.052 * S;
  const rHinge = 0.020 * S;
  const rRelic = 0.046 * S;
  const rScroll = 0.024 * S;

  const L = strictLayout({
    S, baseW, baseH, baseD, footH, wallT, lidH, archH,
    lidHingeY, lidHingeZ, sealSpacing, sealY,
    rSealSide, rSealCenter, rRivet, rHandle, rHinge, rRelic, rScroll,
    hasWardChains
  });

  const matWood = makeMat('mat_chest_timber', 'wood_natural', {
    color: pal.wood, roughness: 0.76, metalness: 0.03, weathering: roleProfile.weatheringPreset || 'subtle'
  });
  const matStone = makeMat('mat_chest_stone', 'stone_mineral', {
    color: pal.stone, roughness: 0.88, metalness: 0.02, weathering: 'subtle'
  });
  const matIron = makeMat('mat_chest_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86
  });
  const matBrass = makeMat('mat_chest_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.25, metalness: 0.56, hdrMetalness: 0.90
  });
  const matVelvet = makeMat('mat_chest_velvet', 'cloth_accent', {
    color: pal.velvet, roughness: 0.84, metalness: 0.02, microKind: 'cloth_fold'
  });
  const matGold = makeMat('mat_chest_gold', 'metal_hardware', {
    color: pal.gold, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92
  });
  const matParchment = makeMat('mat_chest_parchment', 'secondary_trim', {
    color: pal.parchment, roughness: 0.78, metalness: 0.02, microKind: 'cloth'
  });
  const matRune = makeMat('mat_rune_emissive', 'emissive_core', {
    color: runeHex, roughness: 0.12, metalness: 0.18,
    emissive: runeHex, emissiveIntensity: nightMode ? 1.4 : 0.22,
    dayEmissive: runeHex, dayEmissiveIntensity: 0.22,
    nightEmissive: runeHex, nightEmissiveIntensity: 1.4,
    nightUseAccent: true
  });

  const drawRuneDisc = (kind) => makeCanvasDecal(`mat_rune_decal_${kind}`, (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    const rad = w * 0.44;
    ctx2d.fillStyle = '#1E2430';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rad, 0, Math.PI * 2);
    ctx2d.fill();

    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 6;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rad - 4, 0, Math.PI * 2);
    ctx2d.stroke();

    ctx2d.strokeStyle = '#FFFFFF';
    ctx2d.fillStyle = '#FFFFFF';
    ctx2d.lineWidth = 5;
    ctx2d.lineCap = 'round';
    ctx2d.lineJoin = 'round';

    if (kind === 1) {
      ctx2d.beginPath();
      ctx2d.arc(cx, cy, rad * 0.34, 0, Math.PI * 2);
      ctx2d.stroke();
      for (let i = 0; i < 6; i++) {
        const a = (i * Math.PI) / 3 - Math.PI * 0.5;
        ctx2d.beginPath();
        ctx2d.moveTo(cx + Math.cos(a) * rad * 0.46, cy + Math.sin(a) * rad * 0.46);
        ctx2d.lineTo(cx + Math.cos(a) * rad * 0.72, cy + Math.sin(a) * rad * 0.72);
        ctx2d.stroke();
      }
    } else if (kind === 2) {
      ctx2d.beginPath();
      ctx2d.moveTo(cx, cy - rad * 0.66);
      ctx2d.lineTo(cx + rad * 0.56, cy + rad * 0.42);
      ctx2d.lineTo(cx - rad * 0.56, cy + rad * 0.42);
      ctx2d.closePath();
      ctx2d.stroke();
      ctx2d.beginPath();
      ctx2d.arc(cx, cy + rad * 0.08, rad * 0.22, 0, Math.PI * 2);
      ctx2d.stroke();
      ctx2d.beginPath();
      ctx2d.arc(cx, cy + rad * 0.08, rad * 0.08, 0, Math.PI * 2);
      ctx2d.fill();
    } else {
      ctx2d.beginPath();
      ctx2d.arc(cx - rad * 0.08, cy, rad * 0.48, Math.PI * 0.28, Math.PI * 1.72);
      ctx2d.stroke();
      ctx2d.beginPath();
      ctx2d.moveTo(cx + rad * 0.06, cy - rad * 0.46);
      ctx2d.lineTo(cx + rad * 0.42, cy);
      ctx2d.lineTo(cx + rad * 0.06, cy + rad * 0.46);
      ctx2d.stroke();
    }
  }, {
    width: 128, height: 128, clipCircle: true,
    roughness: 0.28, metalness: 0.18,
    emissive: runeHex, emissiveIntensity: nightMode ? 1.25 : 0.25,
    dayEmissive: runeHex, dayEmissiveIntensity: 0.25,
    nightEmissive: runeHex, nightEmissiveIntensity: 1.25,
    nightUseAccent: true
  });

  const matRuneDecals = [drawRuneDisc(1), drawRuneDisc(2), drawRuneDisc(3)];

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.obsidian_arcane;
    const rCol = rHex(applied.accentColor, p.rune);
    if (matByName.mat_chest_timber) matByName.mat_chest_timber.color.set(p.wood);
    if (matByName.mat_chest_stone) matByName.mat_chest_stone.color.set(p.stone);
    if (matByName.mat_chest_iron) matByName.mat_chest_iron.color.set(p.iron);
    if (matByName.mat_chest_brass) matByName.mat_chest_brass.color.set(p.brass);
    if (matByName.mat_chest_velvet) matByName.mat_chest_velvet.color.set(p.velvet);
    if (matByName.mat_chest_gold) matByName.mat_chest_gold.color.set(p.gold);
    if (matByName.mat_chest_parchment) matByName.mat_chest_parchment.color.set(p.parchment);
    if (matByName.mat_rune_emissive) {
      matByName.mat_rune_emissive.color.set(rCol);
      setDayEmissive(matByName.mat_rune_emissive, rCol, 0.22);
      setNightEmissive(matByName.mat_rune_emissive, rCol, 1.4);
    }
    for (const k of [1, 2, 3]) {
      const dm = matByName[`mat_rune_decal_${k}`];
      if (dm) {
        setDayEmissive(dm, rCol, 0.25);
        setNightEmissive(dm, rCol, 1.25);
      }
    }
  });

  // --- Primary Base Cavity (True Upward Hollow Shell) ---
  const baseGeo = makeRecessedPanel(L.baseW, L.baseH, L.baseD, L.wallT, L.baseH * 0.74, 0.016 * S, { upAxis: '+y' });
  const baseMesh = markNamedPart(makeMesh('chest_base', baseGeo, matWood));
  baseMesh.position.set(0, L.footH + L.baseH * 0.5, 0);
  animGroup.add(baseMesh);
  baseGeo.dispose();

  // Lower stone plinth rim stepped cleanly outside base timber
  const plinthGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.baseW + 0.036 * S, 0.042 * S, L.baseD + 0.036 * S, 0.012 * S, 2, 2.4));
  const plinthMesh = markNamedPart(makeMesh('chest_stone_plinth', plinthGeo, matStone));
  plinthMesh.position.set(0, L.footH + 0.014 * S, 0);
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  // Upper collar lip frame around top rim of base
  const rimFrameGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.baseW + 0.024 * S, 0.028 * S, L.baseD + 0.024 * S, 0.008 * S, 1, 2.6));
  const rimFrame = makeMesh('chest_upper_rim_trim', rimFrameGeo, matIron);
  rimFrame.position.set(0, L.lidHingeY - 0.018 * S, 0);
  animGroup.add(rimFrame);
  rimFrameGeo.dispose();

  // Corner stone feet, iron brackets, brass rivets, and side pull rings
  const footGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.125 * S, L.footH + 0.008 * S, 0.125 * S, 0.014 * S, 2, 2.3, 0.90));
  const cornerPostGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, L.baseH + 0.014 * S, 0.056 * S, 0.011 * S, 2, 2.4));
  const rivetGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);
  const handlePlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.022 * S, 0.11 * S, 0.13 * S, 0.008 * S, 1, 2.5));
  const handleRingGeo = new THREE.TorusGeometry(L.rHandle, 0.011 * S, 8, 16);

  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
      const foot = makeMesh(`chest_foot_${tag}`, footGeo, matStone);
      foot.position.set(sx * (L.baseW * 0.5 - 0.048 * S), (L.footH + 0.008 * S) * 0.5, sz * (L.baseD * 0.5 - 0.048 * S));
      animGroup.add(foot);

      const post = makeMesh(`chest_corner_${tag}`, cornerPostGeo, matIron);
      post.position.set(sx * (L.baseW * 0.5 - 0.014 * S), L.footH + L.baseH * 0.5, sz * (L.baseD * 0.5 - 0.014 * S));
      animGroup.add(post);

      for (const [ryIdx, ryFrac] of [[1, 0.24], [2, 0.80]]) {
        const rivet = makeMesh(`chest_rivet_${tag}_${ryIdx}`, rivetGeo, matBrass);
        rivet.position.set(sx * (L.baseW * 0.5 - 0.010 * S), L.footH + L.baseH * ryFrac, sz * (L.baseD * 0.5 + 0.014 * S));
        animGroup.add(rivet);
      }
    }

    const sideTag = sx > 0 ? 'l' : 'r';
    const plate = makeMesh(`chest_handle_plate_${sideTag}`, handlePlateGeo, matBrass);
    plate.position.set(sx * (L.baseW * 0.5 + 0.006 * S), L.footH + L.baseH * 0.52, 0);
    animGroup.add(plate);

    const ring = markNamedPart(makeMesh(`chest_handle_${sideTag}`, handleRingGeo, matIron));
    ring.rotation.y = Math.PI * 0.5;
    ring.position.set(sx * (L.baseW * 0.5 + 0.022 * S), L.footH + L.baseH * 0.48, 0);
    animGroup.add(ring);
  }
  footGeo.dispose(); cornerPostGeo.dispose(); rivetGeo.dispose(); handlePlateGeo.dispose(); handleRingGeo.dispose();

  // --- Three Front Arcane Rune Seals (Left, Hero Center, Right) ---
  const sealXs = [-L.sealSpacing, 0, L.sealSpacing];
  const sealRadii = [L.rSealSide, L.rSealCenter, L.rSealSide];
  const runeShardGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.022 * S, 0)));

  for (let i = 0; i < 3; i++) {
    const idx = i + 1;
    const sx = sealXs[i];
    const rSeal = sealRadii[i];
    const isCenter = i === 1;
    const bezelDepth = (isCenter ? 0.032 : 0.024) * S;

    const platePts = [
      [-rSeal * 0.92, rSeal * 0.88],
      [rSeal * 0.92, rSeal * 0.88],
      [rSeal * 1.05, 0],
      [rSeal * 0.72, -rSeal * 1.05],
      [0, -rSeal * 1.24],
      [-rSeal * 0.72, -rSeal * 1.05],
      [-rSeal * 1.05, 0]
    ];
    const plateGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(platePts, bezelDepth, 0.007 * S, {
      axis: 'z', cornerRadius: 0.009 * S, bevelSegments: 2
    }));
    const plateMesh = markNamedPart(makeMesh(`rune_seal_plate_${idx}`, plateGeo, matStone));
    plateMesh.position.set(sx, L.sealY, L.baseD * 0.5 + 0.006 * S);
    animGroup.add(plateMesh);
    plateGeo.dispose();

    const bezelGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, -0.008 * S],
      [rSeal * 0.86, -0.008 * S],
      [rSeal * 0.90, 0.006 * S],
      [rSeal * 0.78, 0.014 * S],
      [0, 0.014 * S]
    ], 12));
    const bezelMesh = makeMesh(`rune_seal_bezel_${idx}`, bezelGeo, matBrass);
    bezelMesh.rotation.x = Math.PI * 0.5;
    bezelMesh.position.set(sx, L.sealY, L.baseD * 0.5 + bezelDepth + 0.002 * S);
    animGroup.add(bezelMesh);
    bezelGeo.dispose();

    const discDia = rSeal * 1.38;
    mountSurfaceDecal(`rune_seal_glyph_${idx}`, bezelMesh, matRuneDecals[i], [discDia, discDia], {
      face: '+z',
      shape: 'circle',
      surfaceOffset: 0.0045 * S,
      parent: animGroup
    });

    const shard = makeMesh(`rune_seal_crystal_${idx}`, runeShardGeo, matRune, false);
    shard.scale.setScalar(isCenter ? 1.15 : 0.88);
    shard.position.set(sx, L.sealY - rSeal * 0.96, L.baseD * 0.5 + bezelDepth * 0.72 + 0.010 * S);
    animGroup.add(shard);
  }
  runeShardGeo.dispose();

  // --- Back-3/4 Detail: Rear Stone Ward Bar & 3 Forged Barrel Hinges ---
  const backBarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.baseW * 0.78, 0.068 * S, 0.026 * S, 0.008 * S, 1, 2.5));
  const backBar = makeMesh('chest_rear_ward_bar', backBarGeo, matStone);
  backBar.position.set(0, L.footH + L.baseH * 0.48, -L.baseD * 0.5 - 0.008 * S);
  animGroup.add(backBar);
  backBarGeo.dispose();

  const hingeBarrelGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, -0.036 * S], [L.rHinge, -0.036 * S], [L.rHinge, 0.036 * S], [0, 0.036 * S]
  ], 10));
  const hingeStrapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.048 * S, 0.14 * S, 0.018 * S, 0.006 * S, 1, 2.5));
  for (let i = 0; i < 3; i++) {
    const idx = i + 1;
    const hx = sealXs[i];
    const barrel = makeMesh(`chest_rear_hinge_barrel_${idx}`, hingeBarrelGeo, matIron);
    barrel.rotation.z = Math.PI * 0.5;
    barrel.position.set(hx, L.lidHingeY, L.lidHingeZ - 0.012 * S);
    animGroup.add(barrel);

    const strap = makeMesh(`chest_rear_hinge_strap_${idx}`, hingeStrapGeo, matBrass);
    strap.position.set(hx, L.lidHingeY - 0.075 * S, L.lidHingeZ - 0.008 * S);
    animGroup.add(strap);
  }
  hingeBarrelGeo.dispose(); hingeStrapGeo.dispose();

  // --- Optional Structure Knob: Forged Ward Chains & Corner Arcane Bolsters ---
  if (L.hasWardChains) {
    const bolsterGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.082 * S, L.baseH * 0.78, 0.082 * S, 0.014 * S, 2, 2.3, 0.86));
    const finialGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.032 * S, 0)));
    for (const sx of [-1, 1]) {
      for (const sz of [-1, 1]) {
        const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
        const bolster = makeMesh(`ward_bolster_${tag}`, bolsterGeo, matStone);
        bolster.position.set(sx * (L.baseW * 0.5 + 0.018 * S), L.footH + L.baseH * 0.39, sz * (L.baseD * 0.5 + 0.018 * S));
        animGroup.add(bolster);

        const finial = makeMesh(`ward_finial_${tag}`, finialGeo, matBrass);
        finial.position.set(sx * (L.baseW * 0.5 + 0.018 * S), L.footH + L.baseH * 0.82, sz * (L.baseD * 0.5 + 0.018 * S));
        animGroup.add(finial);
      }
    }
    bolsterGeo.dispose(); finialGeo.dispose();

    const frontZ = L.baseD * 0.5 + 0.032 * S;
    const chainY = L.footH + L.baseH * 0.24;
    const chainLGeo = makeTaperedTube([
      [-L.baseW * 0.5 - 0.01 * S, chainY + 0.05 * S, frontZ - 0.01 * S],
      [-L.sealSpacing, chainY - 0.028 * S, frontZ + 0.012 * S],
      [0, chainY + 0.025 * S, frontZ + 0.018 * S]
    ], 0.014 * S, 14, 8, { profile: 'round' });
    const chainL = markNamedPart(makeMesh('ward_chain_front_l', chainLGeo, matIron));
    animGroup.add(chainL);
    chainLGeo.dispose();

    const chainRGeo = makeTaperedTube([
      [0, chainY + 0.025 * S, frontZ + 0.018 * S],
      [L.sealSpacing, chainY - 0.028 * S, frontZ + 0.012 * S],
      [L.baseW * 0.5 + 0.01 * S, chainY + 0.05 * S, frontZ - 0.01 * S]
    ], 0.014 * S, 14, 8, { profile: 'round' });
    const chainR = markNamedPart(makeMesh('ward_chain_front_r', chainRGeo, matIron));
    animGroup.add(chainR);
    chainRGeo.dispose();

    for (const sx of [-1, 1]) {
      const sideX = sx * (L.baseW * 0.5 + 0.028 * S);
      makeStrutBetween(`ward_chain_side_${sx > 0 ? 'l' : 'r'}`,
        [sideX, chainY + 0.045 * S, L.baseD * 0.5 + 0.012 * S],
        [sideX, chainY + 0.045 * S, -L.baseD * 0.5 - 0.012 * S],
        0.013 * S, matIron, { embed: 0.014 * S, radialSeg: 8, parent: animGroup }
      );
    }

    const shackleGeo = new THREE.TorusGeometry(0.032 * S, 0.009 * S, 8, 14);
    const shackle = makeMesh('ward_center_shackle', shackleGeo, matBrass);
    shackle.position.set(0, chainY + 0.015 * S, frontZ + 0.018 * S);
    animGroup.add(shackle);
    shackleGeo.dispose();
  }

  // --- Interior Velvet Lining, Coin Bed, Scrolls & Arcane Relic Core ---
  const innerW = L.baseW - L.wallT * 2.25;
  const innerD = L.baseD - L.wallT * 2.25;
  const linerY = L.footH + L.baseH * 0.30;

  const velvetGeo = makeRoundedBox(innerW, 0.034 * S, innerD, 0.012 * S, 2, 2.2);
  const velvetLiner = markNamedPart(makeMesh('chest_velvet_liner', velvetGeo, matVelvet));
  velvetLiner.position.set(0, linerY, 0);
  animGroup.add(velvetLiner);
  velvetGeo.dispose();

  const moundGeo = makeSmoothBlob(innerW * 0.25, {
    wSeg: 12, hSeg: 8, amp: 0.07, freq: 3.2, scaleX: 1.32, scaleY: 0.34, scaleZ: 0.76, seed: 19
  });
  const coinMound = markNamedPart(makeMesh('chest_coin_bed', moundGeo, matGold));
  coinMound.position.set(0, linerY + 0.036 * S, 0);
  animGroup.add(coinMound);
  moundGeo.dispose();

  const scrollGeo = makeLatheProfile([
    [0, -0.095 * S], [L.rScroll, -0.095 * S], [L.rScroll * 0.92, 0], [L.rScroll, 0.095 * S], [0, 0.095 * S]
  ], 10);
  for (const [sIdx, sx] of [[1, -innerW * 0.30], [2, innerW * 0.30]]) {
    const scroll = makeMesh(`chest_arcane_scroll_${sIdx}`, scrollGeo, matParchment);
    scroll.rotation.set(Math.PI * 0.5, 0.25 * (sIdx === 1 ? 1 : -1), 0.14);
    scroll.position.set(sx, linerY + 0.068 * S, 0.02 * S * (sIdx === 1 ? 1 : -1));
    animGroup.add(scroll);
  }
  scrollGeo.dispose();

  const cradleGeo = new THREE.TorusGeometry(0.056 * S, 0.010 * S, 8, 16);
  const cradle = makeMesh('chest_relic_cradle', cradleGeo, matBrass);
  cradle.rotation.x = Math.PI * 0.5;
  cradle.position.set(0, linerY + 0.088 * S, 0);
  animGroup.add(cradle);
  cradleGeo.dispose();

  const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, linerY + 0.135 * S, 0], {
    role: 'energy_core',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    idleMotion: { spinRpm: 12, spinAxis: 'y', bobAmpMeters: 0.012 * S, bobHz: 0.8 }
  }));
  const relicGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rRelic, 0)));
  const relicMesh = markNamedPart(makeMesh('chest_arcane_relic', relicGeo, matRune, false));
  relicMesh.scale.set(0.85, 1.32, 0.85);
  corePivot.add(relicMesh);
  relicGeo.dispose();

  // --- Articulated Vaulted Hollow Lid (`lid_pivot` Zeroed Rest Pose) ---
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.lidHingeY, L.lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-105, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.48, 0, 0] });

  const lidGeo = makeVaultedChestBox(L.baseW, L.baseW * 1.02, L.lidH, L.baseD, L.baseD * 1.02, L.archH, {
    hollow: true, wallThickness: 0.036 * S
  });
  const lidMesh = markNamedPart(makeMesh('chest_lid', lidGeo, matWood));
  lidMesh.position.set(0, L.lidH * 0.5, L.baseD * 0.5);
  lidOffset.add(lidMesh);
  lidGeo.dispose();

  // Three matching hollow vaulted strap bands + front rune hasp clasps
  const bandGeo = bakeConvexEdgeHighlight(makeVaultedChestBox(
    0.064 * S, 0.068 * S, L.lidH + 0.016 * S, L.baseD + 0.026 * S, L.baseD + 0.030 * S, L.archH + 0.014 * S,
    { hollow: true, wallThickness: 0.026 * S }
  ));
  const haspGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.052 * S, 0.088 * S, 0.024 * S, 0.008 * S, 2, 2.4));
  const bossGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.024 * S, 0)));

  for (let i = 0; i < 3; i++) {
    const idx = i + 1;
    const bx = sealXs[i];
    const band = makeMesh(`chest_lid_band_${idx}`, bandGeo, i === 1 ? matBrass : matIron);
    band.position.set(bx, L.lidH * 0.5, L.baseD * 0.5);
    lidOffset.add(band);

    const hasp = makeMesh(`chest_lid_hasp_${idx}`, haspGeo, matBrass);
    hasp.position.set(bx, -0.010 * S, L.baseD + 0.018 * S);
    lidOffset.add(hasp);

    const boss = makeMesh(`chest_lid_crest_boss_${idx}`, bossGeo, matRune, false);
    boss.scale.set(1.0, 0.65, 1.0);
    boss.position.set(bx, L.lidH + L.archH + 0.018 * S, L.baseD * 0.5);
    lidOffset.add(boss);
  }
  bandGeo.dispose(); haspGeo.dispose(); bossGeo.dispose();

  // Top-down hero spine rail connecting the 3 lid bands along the vault crest
  const spineGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.baseW * 0.72, 0.026 * S, 0.048 * S, 0.008 * S, 2, 2.4));
  const spineMesh = markNamedPart(makeMesh('chest_lid_crest_spine', spineGeo, matBrass));
  spineMesh.position.set(0, L.lidH + L.archH + 0.008 * S, L.baseD * 0.5);
  lidOffset.add(spineMesh);
  spineGeo.dispose();

  // --- Strongly-Bound Sockets & Analytical Physics Collider ---
  addSocket('interior_socket', animGroup, [0, linerY + 0.08 * S, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', lidOffset, [0, L.lidH + L.archH + 0.024 * S, L.baseD * 0.5], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  for (let i = 0; i < 3; i++) {
    addSocket(`slot_${i + 1}`, animGroup, [sealXs[i], L.sealY, L.baseD * 0.5 + 0.048 * S], [0, 0, 0], {
      accepts: ['pickup', 'prop_small', 'vfx_status']
    });
  }

  addAutoCollider(animGroup, {
    name: 'col_chest_body',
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