// Asset: cursed_skull_chest | Pack: dungeon_pack | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: hinge_mechanism | Hollow Vaulted Cursed Chest
// Sculpted bone skull lock, curved lid horns, rear strap hinges, rune decals & cursed hoard

export const meta = {
  id: 'cursed_skull_chest',
  name: 'Cursed Skull Chest',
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
  affordances: ['placeable_floor', 'openable_container', 'loot_source', 'customizable_colorway'],
  sceneTags: ['dungeon', 'cursed', 'skull', 'chest', 'dark_fantasy', 'loot', 'necromancer'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Center of velvet-lined cavity for cursed relics or glowing loot drops',
    slot_1: 'Left interior hoard bay for small potions, skulls, or coin pouches',
    slot_2: 'Right interior hoard bay for small potions, scrolls, or gems',
    top_stack: 'Top crown of lid for stacking candles, grimoires, or small dungeon props'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'obsidian_crypt',
      options: ['obsidian_crypt', 'plague_bone', 'blood_reliquary']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    chestWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.94,
      min: 0.72,
      max: 1.22,
      step: 0.05
    },
    hasCursedHoard: {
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
      label: 'Obsidian Crypt Chest',
      values: { colorway: 'obsidian_crypt', accentColor: '', chestWidth: 0.94, hasCursedHoard: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Empty Plague Strongbox',
      values: { colorway: 'plague_bone', accentColor: '', chestWidth: 0.72, hasCursedHoard: false, openAmount: 0.0, nightMode: false, scale: 0.78 }
    },
    grand_max: {
      label: 'Grand Blood Reliquary',
      values: { colorway: 'blood_reliquary', accentColor: '', chestWidth: 1.22, hasCursedHoard: true, openAmount: 0.65, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Awakened Soul Vault',
      values: { colorway: 'obsidian_crypt', accentColor: '#00E5FF', chestWidth: 0.98, hasCursedHoard: true, openAmount: 0.55, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Wide Empty Ossuary',
      values: { colorway: 'plague_bone', accentColor: '#7DFF3B', chestWidth: 1.12, hasCursedHoard: false, openAmount: 0.35, nightMode: false, scale: 0.95 }
    }
  },
  relatedAssets: [
    'cursed_skull_key',
    'necromancer_soul_lantern',
    'ironbound_ossuary_urn',
    'dungeon_ritual_pedestal'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, rand,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeVaultedChestBox,
    makeBeveledExtrude, makeTaperedTube, makeLatheProfile, makeSmoothBlob,
    makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['obsidian_crypt', 'plague_bone', 'blood_reliquary'], 'obsidian_crypt');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const chestWidth = clamp(options.chestWidth, 0.72, 1.22, 0.94);
  const hasCursedHoard = options.hasCursedHoard !== undefined ? Boolean(options.hasCursedHoard) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, chestWidth, hasCursedHoard, openAmount, nightMode, scale: scaleVal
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
    obsidian_crypt: {
      wood: '#3E333C',
      iron: '#2E3440',
      trim: '#8A95A6',
      bone: '#DDD2BE',
      velvet: '#3B182E',
      gold: '#C9A24B',
      glow: '#2FFFE0'
    },
    plague_bone: {
      wood: '#4B4533',
      iron: '#2C3336',
      trim: '#8A7648',
      bone: '#D8C89E',
      velvet: '#243B28',
      gold: '#B89B42',
      glow: '#6CFF3B'
    },
    blood_reliquary: {
      wood: '#5A262C',
      iron: '#2E2832',
      trim: '#C9973E',
      bone: '#E6DCC8',
      velvet: '#5E1220',
      gold: '#E5B242',
      glow: '#FF3B6B'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.obsidian_crypt;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const baseW = chestWidth * S;
  const baseH = 0.39 * S;
  const baseD = 0.56 * S;
  const footH = 0.044 * S;
  const wallBorder = 0.056 * S;
  const recessD = baseH * 0.74;
  const lidH = 0.145 * S;
  const archH = 0.135 * S;
  const lidHingeY = footH + baseH;
  const lidHingeZ = -baseD * 0.5;
  const skullY = lidHingeY - 0.068 * S;
  const skullZ = baseD * 0.5 + 0.018 * S;
  const rEye = 0.017 * S;
  const rRivet = 0.012 * S;
  const rRing = 0.054 * S;
  const smooth = clamp(roleProfile.smoothness, 2.2, 2.65, 2.45);
  const L = strictLayout({
    S, baseW, baseH, baseD, footH, wallBorder, recessD,
    lidH, archH, lidHingeY, lidHingeZ, skullY, skullZ,
    rEye, rRivet, rRing, smooth, hasCursedHoard
  });

  const matWood = makeMat('mat_chest_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.74, metalness: 0.03, weathering: 'subtle'
  });
  const matIron = makeMat('mat_chest_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.88, weathering: 'subtle'
  });
  const matTrim = makeMat('mat_chest_trim', 'metal_hardware', {
    color: pal.trim, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.92
  });
  const matBone = makeMat('mat_chest_bone', 'organic_skin', {
    color: pal.bone, roughness: 0.52, metalness: 0.03, microTexture: true, microKind: 'horn_bone'
  });
  const matVelvet = makeMat('mat_chest_velvet', 'cloth_accent', {
    color: pal.velvet, roughness: 0.88, metalness: 0.02, microTexture: true, microKind: 'cloth_fold'
  });
  const matGold = makeMat('mat_chest_gold', 'metal_hardware', {
    color: pal.gold, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92
  });
  const matCurseGlow = makeMat('mat_curse_glow', 'emissive_core', {
    color: glowHex, roughness: 0.12, metalness: 0.15,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.22,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  const matRuneDecal = makeCanvasDecal('mat_curse_rune_decal', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.strokeStyle = glowHex;
    ctx2d.lineWidth = 5;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.lineWidth = 3;
    ctx2d.beginPath();
    ctx2d.moveTo(26, h * 0.5);
    ctx2d.lineTo(w * 0.5, 18);
    ctx2d.lineTo(w - 26, h * 0.5);
    ctx2d.lineTo(w * 0.5, h - 18);
    ctx2d.closePath();
    ctx2d.stroke();
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, h * 0.22, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.fillStyle = glowHex;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, 7, 0, Math.PI * 2);
    ctx2d.fill();
  }, {
    width: 256, height: 128, roughness: 0.28, metalness: 0.18,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.15 : 0.16,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.16,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.15,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.obsidian_crypt;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_chest_wood) matByName.mat_chest_wood.color.set(p.wood);
    if (matByName.mat_chest_iron) matByName.mat_chest_iron.color.set(p.iron);
    if (matByName.mat_chest_trim) matByName.mat_chest_trim.color.set(p.trim);
    if (matByName.mat_chest_bone) matByName.mat_chest_bone.color.set(p.bone);
    if (matByName.mat_chest_velvet) matByName.mat_chest_velvet.color.set(p.velvet);
    if (matByName.mat_chest_gold) matByName.mat_chest_gold.color.set(p.gold);
    if (matByName.mat_curse_glow) {
      matByName.mat_curse_glow.color.set(gHex);
      setDayEmissive(matByName.mat_curse_glow, gHex, 0.22);
      setNightEmissive(matByName.mat_curse_glow, gHex, 1.45);
    }
    if (matByName.mat_curse_rune_decal) {
      setDayEmissive(matByName.mat_curse_rune_decal, gHex, 0.16);
      setNightEmissive(matByName.mat_curse_rune_decal, gHex, 1.15);
    }
  });

  // 1. Hollow Recessed Base & Interior Velvet Lining
  const baseGeo = makeRecessedPanel(L.baseW, L.baseH, L.baseD, L.wallBorder, L.recessD, 0.016 * S, { upAxis: '+y' });
  const baseMesh = markNamedPart(makeMesh('chest_base', baseGeo, matWood));
  baseMesh.position.set(0, L.footH + L.baseH * 0.5, 0);
  animGroup.add(baseMesh);
  baseGeo.dispose();

  const linerH = 0.024 * S;
  const linerGeo = makeRoundedBox(
    L.baseW - L.wallBorder * 2 - 0.016 * S,
    linerH,
    L.baseD - L.wallBorder * 2 - 0.016 * S,
    0.006 * S, 1, L.smooth
  );
  const linerMesh = markNamedPart(makeMesh('chest_velvet_liner', linerGeo, matVelvet));
  linerMesh.position.set(0, L.footH + (L.baseH - L.recessD) + linerH * 0.5 + 0.004 * S, 0);
  animGroup.add(linerMesh);
  linerGeo.dispose();

  // 2. Clawed Feet, Corner Brackets, Skirt Bands, Side Handles & Rear Hinges
  const footGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.125 * S, L.footH, 0.125 * S, 0.014 * S, 2, L.smooth, 0.84));
  const clawGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.030 * S, 0.028 * S, 0.044 * S, 0.007 * S, 1, 2.5, 0.72));
  const cornerPostGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, L.baseH + 0.014 * S, 0.056 * S, 0.010 * S, 2, 2.8));
  const rivetGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);

  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const fx = sx * (L.baseW * 0.5 - 0.056 * S);
      const fz = sz * (L.baseD * 0.5 - 0.056 * S);
      const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;

      const foot = makeMesh(`chest_foot_${tag}`, footGeo, matIron);
      foot.position.set(fx, L.footH * 0.5, fz);
      animGroup.add(foot);

      const claw = makeMesh(`chest_foot_claw_${tag}`, clawGeo, matBone);
      claw.position.set(fx + sx * 0.042 * S, 0.014 * S, fz + sz * 0.042 * S);
      claw.rotation.y = Math.atan2(sx, sz);
      animGroup.add(claw);

      const post = makeMesh(`chest_corner_${tag}`, cornerPostGeo, matIron);
      post.position.set(sx * (L.baseW * 0.5 - 0.016 * S), L.footH + L.baseH * 0.5, sz * (L.baseD * 0.5 - 0.016 * S));
      animGroup.add(post);

      for (const [ryIdx, ryFrac] of [[1, 0.22], [2, 0.80]]) {
        const rivet = makeMesh(`chest_rivet_${tag}_${ryIdx}`, rivetGeo, matTrim);
        rivet.position.set(sx * (L.baseW * 0.5 - 0.014 * S), L.footH + L.baseH * ryFrac, sz * (L.baseD * 0.5 + 0.012 * S));
        animGroup.add(rivet);
      }
    }

    const plateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.022 * S, 0.105 * S, 0.145 * S, 0.008 * S, 1, 2.6));
    const sidePlate = makeMesh(`chest_side_plate_${sx > 0 ? 'l' : 'r'}`, plateGeo, matIron);
    sidePlate.position.set(sx * (L.baseW * 0.5 + 0.006 * S), L.footH + L.baseH * 0.56, 0);
    animGroup.add(sidePlate);
    plateGeo.dispose();

    const handleRing = markNamedPart(makeMesh(
      `chest_handle_${sx > 0 ? 'l' : 'r'}`,
      new THREE.TorusGeometry(L.rRing, 0.012 * S, 8, 16),
      matTrim
    ));
    handleRing.rotation.y = Math.PI * 0.5;
    handleRing.position.set(sx * (L.baseW * 0.5 + 0.020 * S), L.footH + L.baseH * 0.48, 0);
    animGroup.add(handleRing);

    // Back forged strap hinges & knuckle barrels (back_34 detail)
    const backStrapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.064 * S, L.baseH * 0.68, 0.020 * S, 0.006 * S, 1, 2.6));
    const backStrap = makeMesh(`chest_back_hinge_${sx > 0 ? 'l' : 'r'}`, backStrapGeo, matIron);
    backStrap.position.set(sx * L.baseW * 0.30, L.lidHingeY - L.baseH * 0.34, -L.baseD * 0.5 - 0.008 * S);
    animGroup.add(backStrap);
    backStrapGeo.dispose();

    const knuckleGeo = new THREE.CylinderGeometry(0.020 * S, 0.020 * S, 0.088 * S, 10);
    const knuckle = makeMesh(`chest_hinge_knuckle_${sx > 0 ? 'l' : 'r'}`, knuckleGeo, matTrim);
    knuckle.rotation.z = Math.PI * 0.5;
    knuckle.position.set(sx * L.baseW * 0.30, L.lidHingeY, L.lidHingeZ - 0.006 * S);
    animGroup.add(knuckle);
    knuckleGeo.dispose();
  }
  footGeo.dispose(); clawGeo.dispose(); cornerPostGeo.dispose();

  // Horizontal lower iron trim rails (front & back)
  const railGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.baseW - 0.09 * S, 0.042 * S, 0.020 * S, 0.006 * S, 1, 2.6));
  for (const [rTag, sz] of [['front', 1], ['back', -1]]) {
    const rail = makeMesh(`chest_base_rail_${rTag}`, railGeo, matIron);
    rail.position.set(0, L.footH + 0.032 * S, sz * (L.baseD * 0.5 + 0.007 * S));
    animGroup.add(rail);
  }
  railGeo.dispose();

  // 3. Hero Sculpted Skull Lock on Front Face
  const escGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [
      [-0.105 * S, 0.075 * S], [0.105 * S, 0.075 * S],
      [0.092 * S, -0.055 * S], [0, -0.118 * S], [-0.092 * S, -0.055 * S]
    ],
    0.024 * S, 0.007 * S, { axis: 'z', cornerRadius: 0.010 * S, bevelSegments: 2 }
  ));
  const escPlate = markNamedPart(makeMesh('chest_skull_escutcheon', escGeo, matIron));
  escPlate.position.set(0, L.skullY - 0.010 * S, L.baseD * 0.5 + 0.008 * S);
  animGroup.add(escPlate);
  escGeo.dispose();

  const craniumGeo = makeSmoothBlob(0.068 * S, {
    wSeg: 16, hSeg: 12, amp: 0.05, freq: 2.2, scaleX: 1.08, scaleY: 1.02, scaleZ: 0.86, seed: 19
  });
  const cranium = markNamedPart(makeMesh('chest_skull_cranium', craniumGeo, matBone));
  cranium.position.set(0, L.skullY + 0.012 * S, L.skullZ + 0.028 * S);
  animGroup.add(cranium);
  craniumGeo.dispose();

  const jawGeo = makeRoundedBox(0.090 * S, 0.052 * S, 0.068 * S, 0.014 * S, 2, 2.4, 1.12);
  const jaw = makeMesh('chest_skull_jaw', jawGeo, matBone);
  jaw.position.set(0, L.skullY - 0.044 * S, L.skullZ + 0.020 * S);
  animGroup.add(jaw);
  jawGeo.dispose();

  const browGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.116 * S, 0.024 * S, 0.040 * S, 0.008 * S, 2, 2.3));
  const brow = makeMesh('chest_skull_brow', browGeo, matBone);
  brow.position.set(0, L.skullY + 0.024 * S, L.skullZ + 0.064 * S);
  animGroup.add(brow);
  browGeo.dispose();

  const socketGeo = new THREE.TorusGeometry(L.rEye * 1.18, 0.007 * S, 8, 12);
  const eyeGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rEye, 1)));
  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const eyeSock = makeMesh(`chest_skull_socket_${tag}`, socketGeo, matIron);
    eyeSock.position.set(sx * 0.032 * S, L.skullY + 0.002 * S, L.skullZ + 0.072 * S);
    animGroup.add(eyeSock);

    const eyeGlow = markNamedPart(makeMesh(`chest_skull_eye_${tag}`, eyeGeo, matCurseGlow, false));
    eyeGlow.position.set(sx * 0.032 * S, L.skullY + 0.002 * S, L.skullZ + 0.074 * S);
    animGroup.add(eyeGlow);
  }
  socketGeo.dispose(); eyeGeo.dispose();

  const noseGeo = makeBeveledExtrude(
    [[-0.012 * S, -0.014 * S], [0.012 * S, -0.014 * S], [0, 0.014 * S]],
    0.014 * S, 0.003 * S, { axis: 'z', bevelSegments: 1 }
  );
  const noseCav = makeMesh('chest_skull_nose', noseGeo, matIron);
  noseCav.position.set(0, L.skullY - 0.022 * S, L.skullZ + 0.074 * S);
  animGroup.add(noseCav);
  noseGeo.dispose();

  const toothGeo = makeRoundedBox(0.014 * S, 0.026 * S, 0.014 * S, 0.004 * S, 1, 2.4);
  for (const [ti, tx] of [[1, -0.028], [2, -0.0095], [3, 0.0095], [4, 0.028]]) {
    const tooth = makeMesh(`chest_skull_tooth_${ti}`, toothGeo, matBone);
    tooth.position.set(tx * S, L.skullY - 0.068 * S, L.skullZ + 0.052 * S);
    animGroup.add(tooth);
  }
  toothGeo.dispose();

  // Rune Decals on Front Flanks & Back Center
  for (const sx of [-1, 1]) {
    mountSurfaceDecal(`chest_front_rune_${sx > 0 ? 'l' : 'r'}`, baseMesh, matRuneDecal, [0.18 * S, 0.095 * S], {
      face: '+z',
      offsetUV: [sx * L.baseW * 0.27, -0.035 * S],
      surfaceOffset: 0.0045 * S,
      parent: animGroup
    });
  }
  mountSurfaceDecal('chest_back_rune', baseMesh, matRuneDecal, [0.24 * S, 0.12 * S], {
    face: '-z',
    offsetUV: [0, 0.0],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // 4. Optional Interior Cursed Hoard & Soul Relic
  if (L.hasCursedHoard) {
    const moundGeo = makeSmoothBlob(L.baseW * 0.27, {
      wSeg: 14, hSeg: 9, amp: 0.09, freq: 3.1, scaleX: 1.32, scaleY: 0.40, scaleZ: 0.76, seed: 31
    });
    const mound = markNamedPart(makeMesh('chest_cursed_hoard', moundGeo, matGold));
    mound.position.set(0, L.footH + L.baseH * 0.56, 0);
    animGroup.add(mound);
    moundGeo.dispose();

    const chaliceGeo = makeLatheProfile([
      [0, 0], [0.038 * S, 0], [0.032 * S, 0.016 * S], [0.012 * S, 0.036 * S],
      [0.014 * S, 0.068 * S], [0.044 * S, 0.095 * S], [0.048 * S, 0.132 * S],
      [0.038 * S, 0.132 * S], [0.030 * S, 0.098 * S], [0, 0.090 * S]
    ], 14);
    const chalice = markNamedPart(makeMesh('chest_hoard_chalice', chaliceGeo, matTrim));
    chalice.position.set(-L.baseW * 0.18, L.footH + L.baseH * 0.62, -0.04 * S);
    chalice.rotation.set(0.22, 0.4, -0.35);
    animGroup.add(chalice);
    chaliceGeo.dispose();

    const shardGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.044 * S, 0)));
    const shardSpecs = [
      [1, 0.0, 0.088, 0.01, 0.1, 0.4, 0.08, 1.35],
      [2, -0.14, 0.055, 0.06, 0.35, 0.9, -0.25, 0.92],
      [3, 0.15, 0.060, -0.03, -0.25, 1.4, 0.30, 1.02],
      [4, 0.08, 0.048, 0.07, 0.42, 2.1, -0.18, 0.78]
    ];
    for (const [gi, gx, gy, gz, rx, ry, rz, sc] of shardSpecs) {
      const shard = makeMesh(`chest_soul_crystal_${gi}`, shardGeo, matCurseGlow, false);
      shard.position.set(gx * S, L.footH + L.baseH * 0.68 + gy * S, gz * S);
      shard.rotation.set(rx, ry, rz);
      shard.scale.set(sc * 0.75, sc * 1.25, sc * 0.75);
      animGroup.add(shard);
    }
    shardGeo.dispose();

    const miniSkullGeo = makeSmoothBlob(0.042 * S, {
      wSeg: 10, hSeg: 8, amp: 0.06, freq: 2.4, scaleX: 1.0, scaleY: 0.95, scaleZ: 1.08, seed: 53
    });
    const miniSkull = makeMesh('chest_hoard_skull', miniSkullGeo, matBone);
    miniSkull.position.set(L.baseW * 0.19, L.footH + L.baseH * 0.71, 0.05 * S);
    miniSkull.rotation.set(-0.25 + (rand() - 0.5) * 0.08, -0.55, 0.18);
    animGroup.add(miniSkull);
    miniSkullGeo.dispose();
  }

  // 5. Articulated Hollow Vaulted Lid, Ribbed Straps, Curved Horns & Front Hasp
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

  const bandGeo = bakeConvexEdgeHighlight(makeVaultedChestBox(
    0.068 * S, 0.072 * S, L.lidH + 0.016 * S,
    L.baseD + 0.026 * S, L.baseD + 0.030 * S, L.archH + 0.016 * S,
    { hollow: true, wallThickness: 0.026 * S }
  ));
  const bandXs = [-L.baseW * 0.35, 0, L.baseW * 0.35];
  for (const [bIdx, bx] of bandXs.entries()) {
    const band = makeMesh(`chest_lid_band_${bIdx + 1}`, bandGeo, bIdx === 1 ? matTrim : matIron);
    band.position.set(bx, L.lidH * 0.5, L.baseD * 0.5);
    lidOffset.add(band);

    for (const [rvIdx, rz] of [[1, 0.16], [2, 0.50], [3, 0.84]]) {
      const arcU = Math.sin(rz * Math.PI);
      const lidRivet = makeMesh(`chest_lid_rivet_${bIdx + 1}_${rvIdx}`, rivetGeo, matTrim);
      lidRivet.position.set(bx, L.lidH + (L.archH + 0.016 * S) * arcU + 0.005 * S, L.baseD * rz);
      lidOffset.add(lidRivet);
    }
  }
  bandGeo.dispose();
  rivetGeo.dispose();

  // Sculpted Bone Horns sweeping from lid front-left & front-right shoulders
  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const hornPts = [
      [sx * L.baseW * 0.36, L.lidH + L.archH * 0.42, L.baseD * 0.72],
      [sx * (L.baseW * 0.44 + 0.025 * S), L.lidH + L.archH * 0.78, L.baseD * 0.66],
      [sx * (L.baseW * 0.48 + 0.048 * S), L.lidH + L.archH * 1.16, L.baseD * 0.52],
      [sx * (L.baseW * 0.43 + 0.038 * S), L.lidH + L.archH * 1.46, L.baseD * 0.36]
    ];
    const hornGeo = makeTaperedTube(hornPts, [0.034 * S, 0.025 * S, 0.016 * S, 0.005 * S], 12, 8, {
      capEnds: true
    });
    const hornMesh = markNamedPart(makeMesh(`chest_lid_horn_${tag}`, hornGeo, matBone));
    lidOffset.add(hornMesh);
    hornGeo.dispose();

    const collarGeo = new THREE.TorusGeometry(0.036 * S, 0.009 * S, 8, 12);
    const collar = makeMesh(`chest_horn_collar_${tag}`, collarGeo, matIron);
    collar.position.set(sx * L.baseW * 0.37, L.lidH + L.archH * 0.46, L.baseD * 0.71);
    collar.rotation.set(0.45, 0, sx * -0.55);
    lidOffset.add(collar);
    collarGeo.dispose();
  }

  // Front Lid Hasp & Cursed Brow Gem
  const haspGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.098 * S, 0.026 * S, 0.008 * S, 1, 2.8));
  const hasp = markNamedPart(makeMesh('chest_lid_hasp', haspGeo, matTrim));
  hasp.position.set(0, -0.010 * S, L.baseD + 0.018 * S);
  lidOffset.add(hasp);
  haspGeo.dispose();

  const haspGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.020 * S, 0)));
  const haspGem = makeMesh('chest_lid_hasp_gem', haspGemGeo, matCurseGlow, false);
  haspGem.position.set(0, 0.012 * S, L.baseD + 0.034 * S);
  lidOffset.add(haspGem);
  haspGemGeo.dispose();

  // 6. Standard Sockets & Physics Collider
  addSocket('interior_socket', animGroup, [0, L.footH + L.baseH * 0.56, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('slot_1', animGroup, [-L.baseW * 0.24, L.footH + L.baseH * 0.56, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });
  addSocket('slot_2', animGroup, [L.baseW * 0.24, L.footH + L.baseH * 0.56, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });
  addSocket('top_stack', lidOffset, [0, L.lidH + L.archH + 0.016 * S, L.baseD * 0.5], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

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