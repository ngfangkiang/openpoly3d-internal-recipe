// Asset: tribal_bone_totem | Pack: gameplay_trigger | OpenPoly3D V1.0 Recipe
// Sculpted tribal bone totem on a faceted stone altar with horned beast skull, lashed spirit arms, bone chimes, and levitating spirit core.

export const meta = {
  id: 'tribal_bone_totem',
  name: 'Tribal Bone Totem',
  pack: 'gameplay_trigger',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.78,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'ritual_beacon', 'aura_trigger', 'customizable_colorway'],
  sceneTags: ['tribal', 'bone', 'totem', 'shaman', 'ritual', 'skull', 'fantasy', 'trigger'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Crown apex above the spirit core for aura VFX or floating ritual sigils',
    front_entry: 'Front altar step for placing ritual offerings or trigger runes',
    slot_1: 'Right altar stone ledge for a potion, bone charm, or relic pickup'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'bleached_bone',
      options: ['bleached_bone', 'obsidian_shaman', 'swamp_voodoo']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    totemHeight: {
      type: 'number',
      group: 'proportion',
      default: 2.45,
      min: 1.80,
      max: 3.20,
      step: 0.10
    },
    hasSpiritArms: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasRitualOfferings: {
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
      label: 'Sun-Bleached War Totem',
      values: { colorway: 'bleached_bone', accentColor: '', totemHeight: 2.45, hasSpiritArms: true, hasRitualOfferings: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Trail Ward',
      values: { colorway: 'obsidian_shaman', accentColor: '', totemHeight: 1.80, hasSpiritArms: false, hasRitualOfferings: false, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Grand Voodoo Spire',
      values: { colorway: 'swamp_voodoo', accentColor: '', totemHeight: 3.10, hasSpiritArms: true, hasRitualOfferings: true, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Awakened Night Totem',
      values: { colorway: 'obsidian_shaman', accentColor: '#00E5FF', totemHeight: 2.60, hasSpiritArms: true, hasRitualOfferings: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Amber Hearth Totem',
      values: { colorway: 'swamp_voodoo', accentColor: '#FF9E2C', totemHeight: 2.30, hasSpiritArms: true, hasRitualOfferings: false, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'shaman_bone_staff',
    'tribal_war_drum',
    'ritual_skull_brazier',
    'feathered_spirit_mask'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, lodSeg, strictLayout,
    mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeLatheProfile, makeTaperedTube, makeBeveledExtrude,
    makeSmoothBlob, makeFaceted, bakeConvexEdgeHighlight, makeFeatherGeo,
    makeCanvasDecal, mountSurfaceDecal,
    inferSpatialPropRoleProfile, registerStyleUpdater,
    markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['bleached_bone', 'obsidian_shaman', 'swamp_voodoo'], 'bleached_bone');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const totemHeight = clamp(options.totemHeight, 1.80, 3.20, 2.45);
  const hasSpiritArms = options.hasSpiritArms !== undefined ? Boolean(options.hasSpiritArms) : true;
  const hasRitualOfferings = options.hasRitualOfferings !== undefined ? Boolean(options.hasRitualOfferings) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, totemHeight, hasSpiritArms, hasRitualOfferings, nightMode, scale: scaleVal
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
    bleached_bone: {
      stone: '#6F747C',
      wood: '#7A5234',
      bone: '#E9DEC7',
      leather: '#5B3A24',
      feather: '#C93B4B',
      metal: '#C99848',
      spirit: '#00E5FF',
      glyphBg: '#4A311E'
    },
    obsidian_shaman: {
      stone: '#484D57',
      wood: '#4E392E',
      bone: '#DDD5C7',
      leather: '#3E2A22',
      feather: '#D85A30',
      metal: '#9CA6B2',
      spirit: '#FF3B6B',
      glyphBg: '#2F2320'
    },
    swamp_voodoo: {
      stone: '#5E685D',
      wood: '#5E4B33',
      bone: '#DDD8BC',
      leather: '#4E3B26',
      feather: '#3B8C5A',
      metal: '#B88940',
      spirit: '#5BFF7A',
      glyphBg: '#362E1F'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.bleached_bone;
  const spiritHex = resolveHex(accentColor, pal.spirit);

  const S = scaleVal;
  const totalH = totemHeight * S;
  const plinthH = 0.22 * S;
  const plinthTopH = 0.11 * S;
  const rPlinth = 0.48 * S;
  const rPlinthTop = 0.34 * S;
  const poleBaseY = plinthH + plinthTopH - 0.03 * S;
  const poleTopY = totalH * 0.84;
  const poleH = poleTopY - poleBaseY;
  const rPoleBase = 0.175 * S;
  const rPoleMid = 0.145 * S;
  const rPoleTop = 0.125 * S;
  const skullY = poleBaseY + poleH * 0.68;
  const armY = poleBaseY + poleH * 0.56;
  const armHalfSpan = 0.54 * S;
  const rArm = 0.056 * S;
  const plaqueY = poleBaseY + poleH * 0.28;
  const coreY = poleTopY + 0.20 * S;
  const rCore = 0.088 * S;
  const L = strictLayout({
    S, totalH, plinthH, plinthTopH, rPlinth, rPlinthTop,
    poleBaseY, poleTopY, poleH, rPoleBase, rPoleMid, rPoleTop,
    skullY, armY, armHalfSpan, rArm, plaqueY, coreY, rCore
  });

  const matStone = makeMat('mat_totem_stone', 'stone_mineral', {
    color: pal.stone,
    roughness: 0.90,
    metalness: 0.02,
    microTexture: true,
    microKind: 'stone',
    weathering: roleProfile.weatheringPreset
  });
  const matWood = makeMat('mat_totem_wood', 'wood_natural', {
    color: pal.wood,
    roughness: 0.76,
    metalness: 0.03,
    microTexture: true,
    microKind: 'bark',
    weathering: 'subtle'
  });
  const matBone = makeMat('mat_totem_bone', 'organic_skin', {
    color: pal.bone,
    roughness: 0.54,
    metalness: 0.04,
    microTexture: true,
    microKind: 'horn_bone',
    aoMode: 'warm'
  });
  const matLeather = makeMat('mat_totem_leather', 'cloth_accent', {
    color: pal.leather,
    roughness: 0.72,
    metalness: 0.03,
    microTexture: true,
    microKind: 'leather'
  });
  const matFeather = makeMat('mat_totem_feather', 'cloth_accent', {
    color: pal.feather,
    roughness: 0.64,
    metalness: 0.02,
    microTexture: true,
    microKind: 'cloth_fold'
  });
  const matMetal = makeMat('mat_totem_metal', 'metal_hardware', {
    color: pal.metal,
    roughness: 0.28,
    metalness: 0.55,
    hdrMetalness: 0.88
  });
  const matSpirit = makeMat('mat_totem_spirit', 'emissive_core', {
    color: spiritHex,
    roughness: 0.14,
    metalness: 0.16,
    emissive: spiritHex,
    emissiveIntensity: nightMode ? 1.65 : 0.28,
    dayEmissive: spiritHex,
    dayEmissiveIntensity: 0.28,
    nightEmissive: spiritHex,
    nightEmissiveIntensity: 1.65,
    nightUseAccent: true
  });

  const matFrontGlyph = makeCanvasDecal('mat_totem_front_glyph', (ctx2d, w, h) => {
    ctx2d.fillStyle = pal.glyphBg;
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = pal.bone;
    ctx2d.lineWidth = 10;
    ctx2d.strokeRect(14, 14, w - 28, h - 28);
    ctx2d.strokeStyle = spiritHex;
    ctx2d.lineWidth = 9;
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.5, 42);
    ctx2d.lineTo(w * 0.78, h * 0.36);
    ctx2d.lineTo(w * 0.5, h * 0.62);
    ctx2d.lineTo(w * 0.22, h * 0.36);
    ctx2d.closePath();
    ctx2d.stroke();
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.36, 22, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.26, h * 0.74);
    ctx2d.lineTo(w * 0.5, h * 0.88);
    ctx2d.lineTo(w * 0.74, h * 0.74);
    ctx2d.stroke();
  }, {
    width: 256,
    height: 256,
    roughness: 0.62,
    metalness: 0.05,
    emissive: spiritHex,
    emissiveIntensity: nightMode ? 0.68 : 0.08,
    dayEmissive: spiritHex,
    dayEmissiveIntensity: 0.08,
    nightEmissive: spiritHex,
    nightEmissiveIntensity: 0.68,
    nightUseAccent: true
  });

  const matBackGlyph = makeCanvasDecal('mat_totem_back_glyph', (ctx2d, w, h) => {
    ctx2d.fillStyle = pal.glyphBg;
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = pal.bone;
    ctx2d.lineWidth = 9;
    ctx2d.strokeRect(16, 16, w - 32, h - 32);
    ctx2d.strokeStyle = spiritHex;
    ctx2d.lineWidth = 8;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, 58, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.5, 42);
    ctx2d.lineTo(w * 0.5, h - 42);
    ctx2d.moveTo(52, h * 0.5);
    ctx2d.lineTo(w - 52, h * 0.5);
    ctx2d.stroke();
  }, {
    width: 256,
    height: 256,
    roughness: 0.62,
    metalness: 0.05,
    emissive: spiritHex,
    emissiveIntensity: nightMode ? 0.55 : 0.06,
    dayEmissive: spiritHex,
    dayEmissiveIntensity: 0.06,
    nightEmissive: spiritHex,
    nightEmissiveIntensity: 0.55,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.bleached_bone;
    const sHex = rHex(applied.accentColor, p.spirit);
    if (matByName.mat_totem_stone) matByName.mat_totem_stone.color.set(p.stone);
    if (matByName.mat_totem_wood) matByName.mat_totem_wood.color.set(p.wood);
    if (matByName.mat_totem_bone) matByName.mat_totem_bone.color.set(p.bone);
    if (matByName.mat_totem_leather) matByName.mat_totem_leather.color.set(p.leather);
    if (matByName.mat_totem_feather) matByName.mat_totem_feather.color.set(p.feather);
    if (matByName.mat_totem_metal) matByName.mat_totem_metal.color.set(p.metal);
    if (matByName.mat_totem_spirit) {
      matByName.mat_totem_spirit.color.set(sHex);
      setDayEmissive(matByName.mat_totem_spirit, sHex, 0.28);
      setNightEmissive(matByName.mat_totem_spirit, sHex, 1.65);
    }
    if (matByName.mat_totem_front_glyph) {
      setDayEmissive(matByName.mat_totem_front_glyph, sHex, 0.08);
      setNightEmissive(matByName.mat_totem_front_glyph, sHex, 0.68);
    }
    if (matByName.mat_totem_back_glyph) {
      setDayEmissive(matByName.mat_totem_back_glyph, sHex, 0.06);
      setNightEmissive(matByName.mat_totem_back_glyph, sHex, 0.55);
    }
  });

  // 1. Stepped Faceted Ritual Stone Plinth
  const plinthGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
    [0, 0],
    [L.rPlinth, 0],
    [L.rPlinth * 0.96, L.plinthH * 0.78],
    [L.rPlinth * 0.84, L.plinthH],
    [0, L.plinthH]
  ], 8)));
  const plinthMesh = markNamedPart(makeMesh('totem_stone_plinth', plinthGeo, matStone));
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  const plinthTopGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
    [0, 0],
    [L.rPlinthTop, 0],
    [L.rPlinthTop * 0.92, L.plinthTopH * 0.80],
    [L.rPlinthTop * 0.78, L.plinthTopH],
    [0, L.plinthTopH]
  ], 8)));
  const plinthTopMesh = markNamedPart(makeMesh('totem_plinth_collar', plinthTopGeo, matStone));
  plinthTopMesh.position.set(0, L.plinthH - 0.012 * S, 0);
  plinthTopMesh.rotation.y = Math.PI / 8;
  animGroup.add(plinthTopMesh);
  plinthTopGeo.dispose();

  // 2. Main Carved Timber Totem Pole (Watertight Lathe)
  const poleGeo = makeLatheProfile([
    [0, 0],
    [L.rPoleBase * 1.12, 0],
    [L.rPoleBase, L.poleH * 0.08],
    [L.rPoleMid * 1.06, L.poleH * 0.24],
    [L.rPoleMid * 0.92, L.poleH * 0.38],
    [L.rPoleMid * 1.04, L.poleH * 0.52],
    [L.rPoleMid * 0.96, L.poleH * 0.68],
    [L.rPoleTop * 1.08, L.poleH * 0.88],
    [L.rPoleTop * 0.94, L.poleH],
    [0, L.poleH]
  ], lodSeg(14, 10));
  const poleMesh = markNamedPart(makeMesh('totem_main_pole', poleGeo, matWood));
  poleMesh.position.set(0, L.poleBaseY, 0);
  animGroup.add(poleMesh);
  poleGeo.dispose();

  // Leather lashing rings & hammered bronze collars along pole
  const bandFracs = [0.12, 0.44, 0.86];
  for (const [idx, frac] of bandFracs.entries()) {
    const by = L.poleBaseY + L.poleH * frac;
    const rBand = (frac < 0.2 ? L.rPoleBase : frac < 0.6 ? L.rPoleMid : L.rPoleTop) + 0.014 * S;
    const pts = [];
    for (let k = 0; k < 12; k++) {
      const a = (k / 12) * Math.PI * 2;
      pts.push([Math.cos(a) * rBand, Math.sin(a * 2) * 0.008 * S, Math.sin(a) * rBand]);
    }
    const strapGeo = makeTaperedTube(pts, 0.024 * S, lodSeg(20, 12), 6, {
      closed: true, profile: 'strap', aspect: 0.65, normalHint: [0, 1, 0]
    });
    const strapMesh = makeMesh(`totem_lashing_band_${idx + 1}`, strapGeo, idx === 2 ? matMetal : matLeather);
    strapMesh.position.set(0, by, 0);
    animGroup.add(strapMesh);
    strapGeo.dispose();
  }

  // Front & Back Carved Glyph Plaques (4-View Detail)
  const plaqueGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.20 * S, 0.24 * S, 0.045 * S, 0.012 * S, 2, 2.3));
  const frontPlaque = markNamedPart(makeMesh('totem_front_plaque', plaqueGeo, matWood));
  frontPlaque.position.set(0, L.plaqueY, L.rPoleMid + 0.010 * S);
  animGroup.add(frontPlaque);

  const backPlaque = markNamedPart(makeMesh('totem_back_plaque', plaqueGeo, matWood));
  backPlaque.position.set(0, L.plaqueY + 0.03 * S, -(L.rPoleMid + 0.010 * S));
  animGroup.add(backPlaque);
  plaqueGeo.dispose();

  mountSurfaceDecal('totem_front_glyph_decal', frontPlaque, matFrontGlyph, [0.165 * S, 0.205 * S], {
    face: '+z',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });
  mountSurfaceDecal('totem_back_glyph_decal', backPlaque, matBackGlyph, [0.165 * S, 0.205 * S], {
    face: '-z',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // Rear Vertebrae Bone Spine Ridge (Rich back_34 silhouette)
  const vertebraGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.085 * S, 0.048 * S, 0.072 * S, 0.014 * S, 2, 2.2));
  const spineTipGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.ConeGeometry(0.022 * S, 0.075 * S, 5)));
  for (let vi = 0; vi < 5; vi++) {
    const vy = L.poleBaseY + L.poleH * (0.48 + vi * 0.092);
    const vMesh = makeMesh(`totem_rear_vertebra_${vi + 1}`, vertebraGeo, matBone);
    vMesh.position.set(0, vy, -(L.rPoleMid + 0.014 * S));
    vMesh.rotation.z = (rand() - 0.5) * 0.07;
    animGroup.add(vMesh);

    const tipMesh = makeMesh(`totem_rear_spine_${vi + 1}`, spineTipGeo, matBone);
    tipMesh.position.set(0, vy + 0.008 * S, -(L.rPoleMid + 0.058 * S));
    tipMesh.rotation.x = -Math.PI * 0.58;
    animGroup.add(tipMesh);
  }
  vertebraGeo.dispose();
  spineTipGeo.dispose();

  // 3. Hero Horned Beast Skull Mask (+Z Front Focal Centerpiece)
  const skullZ = L.rPoleMid + 0.065 * S;
  const craniumGeo = makeSmoothBlob(0.165 * S, {
    wSeg: lodSeg(14, 10), hSeg: lodSeg(10, 8), amp: 0.06, freq: 2.6,
    scaleX: 1.08, scaleY: 1.02, scaleZ: 0.88, seed: 11
  });
  const craniumMesh = markNamedPart(makeMesh('totem_beast_skull', craniumGeo, matBone));
  craniumMesh.position.set(0, L.skullY + 0.04 * S, skullZ);
  animGroup.add(craniumMesh);
  craniumGeo.dispose();

  const snoutGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.175 * S, 0.145 * S, 0.155 * S, 0.036 * S, 2, 2.2, 0.78));
  const snoutMesh = makeMesh('totem_skull_snout', snoutGeo, matBone);
  snoutMesh.position.set(0, L.skullY - 0.085 * S, skullZ + 0.055 * S);
  snoutMesh.rotation.x = 0.14;
  animGroup.add(snoutMesh);
  snoutGeo.dispose();

  const browGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.29 * S, 0.058 * S, 0.105 * S, 0.018 * S, 2, 2.3));
  const browMesh = makeMesh('totem_skull_brow', browGeo, matBone);
  browMesh.position.set(0, L.skullY + 0.095 * S, skullZ + 0.072 * S);
  browMesh.rotation.x = 0.18;
  animGroup.add(browMesh);
  browGeo.dispose();

  const nasalGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[0, 0.042 * S], [0.026 * S, -0.026 * S], [-0.026 * S, -0.026 * S]],
    0.024 * S, 0.005 * S, { axis: 'z', cornerRadius: 0.005 * S, bevelSegments: 1 }
  ));
  const nasalMesh = makeMesh('totem_skull_nasal', nasalGeo, matLeather);
  nasalMesh.position.set(0, L.skullY - 0.055 * S, skullZ + 0.128 * S);
  animGroup.add(nasalMesh);
  nasalGeo.dispose();

  const eyeSocketGeo = new THREE.SphereGeometry(0.040 * S, 10, 8);
  const eyeGlowGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.030 * S, 0)));
  const fangGeo = makeLatheProfile([
    [0, 0], [0.018 * S, 0], [0.012 * S, -0.042 * S], [0.002 * S, -0.082 * S], [0, -0.084 * S]
  ], 7);
  const cheekGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.088 * S, 0.095 * S, 0.020 * S, 2, 2.2));

  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const cheek = makeMesh(`totem_skull_cheek_${tag}`, cheekGeo, matBone);
    cheek.position.set(sx * 0.125 * S, L.skullY - 0.02 * S, skullZ + 0.025 * S);
    cheek.rotation.y = sx * 0.35;
    animGroup.add(cheek);

    const eyeSocket = makeMesh(`totem_eye_socket_${tag}`, eyeSocketGeo, matLeather);
    eyeSocket.position.set(sx * 0.068 * S, L.skullY + 0.024 * S, skullZ + 0.105 * S);
    eyeSocket.scale.set(1.05, 0.82, 0.55);
    animGroup.add(eyeSocket);

    const eyeGlow = markNamedPart(makeMesh(`totem_skull_eye_${tag}`, eyeGlowGeo, matSpirit, false));
    eyeGlow.position.set(sx * 0.068 * S, L.skullY + 0.024 * S, skullZ + 0.120 * S);
    animGroup.add(eyeGlow);

    const fangOuter = makeMesh(`totem_skull_fang_outer_${tag}`, fangGeo, matBone);
    fangOuter.position.set(sx * 0.055 * S, L.skullY - 0.135 * S, skullZ + 0.098 * S);
    fangOuter.rotation.z = sx * 0.10;
    animGroup.add(fangOuter);

    const fangInner = makeMesh(`totem_skull_fang_inner_${tag}`, fangGeo, matBone);
    fangInner.position.set(sx * 0.022 * S, L.skullY - 0.142 * S, skullZ + 0.112 * S);
    fangInner.scale.set(0.76, 0.72, 0.76);
    animGroup.add(fangInner);

    // Sweeping Twin Beast Horns
    const hornPts = [
      [sx * 0.105 * S, L.skullY + 0.105 * S, skullZ + 0.005 * S],
      [sx * 0.235 * S, L.skullY + 0.175 * S, skullZ - 0.015 * S],
      [sx * 0.335 * S, L.skullY + 0.305 * S, skullZ + 0.045 * S],
      [sx * 0.275 * S, L.skullY + 0.445 * S, skullZ + 0.125 * S]
    ];
    const hornGeo = makeTaperedTube(hornPts, [0.052 * S, 0.038 * S, 0.024 * S, 0.006 * S], lodSeg(16, 10), lodSeg(8, 6));
    const hornMesh = markNamedPart(makeMesh(`totem_skull_horn_${tag}`, hornGeo, matBone));
    animGroup.add(hornMesh);
    hornGeo.dispose();

    const hornRing = makeMesh(`totem_horn_ring_${tag}`, new THREE.TorusGeometry(0.046 * S, 0.010 * S, 7, 12), matMetal);
    hornRing.position.set(sx * 0.145 * S, L.skullY + 0.128 * S, skullZ);
    hornRing.rotation.set(0.15, Math.PI * 0.5, sx * 0.42);
    animGroup.add(hornRing);
  }
  eyeSocketGeo.dispose();
  eyeGlowGeo.dispose();
  fangGeo.dispose();
  cheekGeo.dispose();

  // 4. Crown Rib-Cage Brazier & Levitating Spirit Core (`core_pivot`)
  const crownCollarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0], [L.rPoleTop * 1.24, 0], [L.rPoleTop * 1.38, 0.055 * S],
    [L.rPoleTop * 1.18, 0.095 * S], [0, 0.095 * S]
  ], 10));
  const crownCollar = markNamedPart(makeMesh('totem_crown_collar', crownCollarGeo, matMetal));
  crownCollar.position.set(0, L.poleTopY - 0.035 * S, 0);
  animGroup.add(crownCollar);
  crownCollarGeo.dispose();

  for (let ri = 0; ri < 4; ri++) {
    const ang = (ri / 4) * Math.PI * 2 + Math.PI * 0.25;
    const ca = Math.cos(ang);
    const sa = Math.sin(ang);
    const ribPts = [
      [ca * (L.rPoleTop * 0.92), L.poleTopY - 0.01 * S, sa * (L.rPoleTop * 0.92)],
      [ca * (L.rPoleTop * 1.75), L.poleTopY + 0.13 * S, sa * (L.rPoleTop * 1.75)],
      [ca * (L.rPoleTop * 1.62), L.poleTopY + 0.29 * S, sa * (L.rPoleTop * 1.62)],
      [ca * (L.rPoleTop * 0.88), L.poleTopY + 0.40 * S, sa * (L.rPoleTop * 0.88)]
    ];
    const ribGeo = makeTaperedTube(ribPts, [0.026 * S, 0.022 * S, 0.017 * S, 0.007 * S], lodSeg(14, 8), 6);
    const ribMesh = makeMesh(`totem_crown_rib_${ri + 1}`, ribGeo, matBone);
    animGroup.add(ribMesh);
    ribGeo.dispose();
  }

  const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.coreY, 0], {
    role: 'energy_core',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    idleMotion: { spinRpm: 16, spinAxis: 'y', bobAmpMeters: 0.03 * S, bobHz: 0.8 }
  }));

  const coreCrystalGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
    [0, -L.rCore * 1.45],
    [L.rCore * 0.86, -L.rCore * 0.22],
    [L.rCore * 0.96, L.rCore * 0.24],
    [0, L.rCore * 1.55]
  ], 6)));
  const coreCrystal = markNamedPart(makeMesh('totem_spirit_core', coreCrystalGeo, matSpirit, false));
  coreCrystal.userData.allowFloat = true;
  corePivot.add(coreCrystal);
  coreCrystalGeo.dispose();

  const coreRing = makeMesh('totem_core_band', new THREE.TorusGeometry(L.rCore * 1.28, 0.011 * S, 7, 16), matMetal, false);
  coreRing.rotation.x = Math.PI * 0.36;
  coreRing.userData.allowFloat = true;
  corePivot.add(coreRing);

  // 5. Optional Lashed Spirit Cross-Arms, Hanging Bone Chimes & Feathers (Structure Knob 1)
  let crossBeamMesh = null;
  if (hasSpiritArms) {
    const beamTiltZ = 0.045;
    const beamPts = [
      [-L.armHalfSpan, L.armY - Math.sin(beamTiltZ) * L.armHalfSpan, -0.02 * S],
      [-L.armHalfSpan * 0.35, L.armY - 0.01 * S, -0.01 * S],
      [L.armHalfSpan * 0.35, L.armY + 0.015 * S, -0.01 * S],
      [L.armHalfSpan, L.armY + Math.sin(beamTiltZ) * L.armHalfSpan, -0.02 * S]
    ];
    const beamGeo = makeTaperedTube(beamPts, [L.rArm * 0.72, L.rArm, L.rArm, L.rArm * 0.72], lodSeg(14, 10), 8);
    crossBeamMesh = markNamedPart(makeMesh('totem_spirit_crossbeam', beamGeo, matWood));
    animGroup.add(crossBeamMesh);
    beamGeo.dispose();

    // Criss-cross lashing straps binding cross-beam to main pole
    for (const sx of [-1, 1]) {
      const lashMesh = makeStrutBetween(
        `totem_beam_lash_${sx > 0 ? 'l' : 'r'}`,
        [-sx * 0.14 * S, L.armY - 0.13 * S, 0.09 * S],
        [sx * 0.14 * S, L.armY + 0.13 * S, -0.09 * S],
        0.020 * S,
        matLeather,
        { embed: 0.012 * S, radialSeg: 6, parent: animGroup }
      );
      lashMesh.castShadow = true;
    }

    const capGeo = makeLatheProfile([
      [0, 0], [L.rArm * 0.95, 0], [L.rArm * 0.82, 0.055 * S], [0.008 * S, 0.125 * S], [0, 0.13 * S]
    ], 8);
    const chimeBoneGeo = makeLatheProfile([
      [0, -0.095 * S], [0.022 * S, -0.088 * S], [0.012 * S, -0.045 * S],
      [0.012 * S, 0.045 * S], [0.022 * S, 0.088 * S], [0, 0.095 * S]
    ], 7);
    const beadGeo = new THREE.SphereGeometry(0.024 * S, 8, 6);

    for (const sx of [-1, 1]) {
      const tag = sx > 0 ? 'l' : 'r';
      const tipX = sx * L.armHalfSpan;
      const tipY = L.armY + sx * Math.sin(beamTiltZ) * L.armHalfSpan;

      const cap = makeMesh(`totem_arm_tuskcap_${tag}`, capGeo, matBone);
      cap.position.set(tipX - sx * 0.015 * S, tipY, -0.02 * S);
      cap.rotation.z = sx > 0 ? -Math.PI * 0.5 + beamTiltZ : Math.PI * 0.5 + beamTiltZ;
      animGroup.add(cap);

      // Two hanging bone chime pendants per arm
      const hangFracs = [0.58, 0.86];
      for (const [hi, hf] of hangFracs.entries()) {
        const hx = sx * L.armHalfSpan * hf;
        const hy = L.armY + sx * Math.sin(beamTiltZ) * L.armHalfSpan * hf;
        const cordLen = (hi === 0 ? 0.30 : 0.22) * S;
        const endY = hy - cordLen;

        makeStrutBetween(
          `totem_chime_cord_${tag}_${hi + 1}`,
          [hx, hy - 0.01 * S, -0.02 * S],
          [hx, endY, -0.02 * S],
          0.008 * S,
          matLeather,
          { embed: 0.016 * S, radialSeg: 6, parent: animGroup }
        );

        const bead = makeMesh(`totem_chime_bead_${tag}_${hi + 1}`, beadGeo, hi === 0 ? matMetal : matBone);
        bead.position.set(hx, hy - cordLen * 0.38, -0.02 * S);
        animGroup.add(bead);

        const chime = makeMesh(`totem_bone_chime_${tag}_${hi + 1}`, chimeBoneGeo, matBone);
        chime.position.set(hx, endY - 0.075 * S, -0.02 * S);
        chime.rotation.z = (rand() - 0.5) * 0.14;
        animGroup.add(chime);

        const featherGeo = makeFeatherGeo(0.20 * S, 0.062 * S, 0.012 * S, {
          side: tag, droop: 0.025 * S, style: 'avian_organic'
        });
        const feather = makeMesh(`totem_feather_${tag}_${hi + 1}`, featherGeo, matFeather);
        feather.position.set(hx, endY - 0.145 * S, -0.02 * S);
        feather.rotation.set(Math.PI * 0.5, (rand() - 0.5) * 0.4, sx * 0.18);
        animGroup.add(feather);
        featherGeo.dispose();
      }
    }
    capGeo.dispose();
    chimeBoneGeo.dispose();
    beadGeo.dispose();
  }

  // 6. Optional Ritual Offerings & Perimeter Stones (Structure Knob 2, Asymmetric Ground Storytelling)
  if (hasRitualOfferings) {
    const rockGeo = bakeConvexEdgeHighlight(makeFaceted(makeSmoothBlob(0.115 * S, {
      wSeg: 8, hSeg: 6, amp: 0.16, freq: 2.2, scaleX: 1.15, scaleY: 0.68, scaleZ: 0.95, seed: 23
    })));
    const stoneAngles = [0.42, 1.38, 2.55, 3.65, 4.78, 5.65];
    for (const [si, sa] of stoneAngles.entries()) {
      const rDist = L.rPlinth + 0.035 * S;
      const rock = makeMesh(`totem_border_stone_${si + 1}`, rockGeo, matStone);
      rock.position.set(Math.cos(sa) * rDist, 0.055 * S, Math.sin(sa) * rDist);
      rock.rotation.set((rand() - 0.5) * 0.14, sa + rand() * 0.6, (rand() - 0.5) * 0.14);
      const sc = 0.78 + rand() * 0.36;
      rock.scale.set(sc, sc * 0.9, sc);
      animGroup.add(rock);
    }
    rockGeo.dispose();

    // Asymmetric leaning bone stake on left (+X) side of plinth
    makeStrutBetween(
      'totem_offering_bone_stake',
      [L.rPlinthTop * 0.78, L.plinthH * 0.65, 0.12 * S],
      [L.rPlinthTop * 1.18, L.plinthH + 0.42 * S, 0.16 * S],
      [0.028 * S, 0.016 * S],
      matBone,
      { embed: 0.025 * S, radialSeg: 7, parent: animGroup }
    );

    // Offering bowl + glowing ritual ember gem on front-right (-X, +Z) ledge
    const bowlGeo = makeLatheProfile([
      [0, 0], [0.072 * S, 0], [0.095 * S, 0.052 * S],
      [0.078 * S, 0.064 * S], [0.062 * S, 0.022 * S], [0, 0.022 * S]
    ], 10);
    const bowlMesh = markNamedPart(makeMesh('totem_offering_bowl', bowlGeo, matStone));
    bowlMesh.position.set(-0.22 * S, L.plinthH - 0.010 * S, 0.28 * S);
    animGroup.add(bowlMesh);
    bowlGeo.dispose();

    const emberGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.036 * S, 0)));
    const emberMesh = makeMesh('totem_offering_ember', emberGeo, matSpirit, false);
    emberMesh.position.set(-0.22 * S, L.plinthH + 0.042 * S, 0.28 * S);
    animGroup.add(emberMesh);
    emberGeo.dispose();
  }

  // 7. Standard Sockets & Analytical Colliders
  addSocket('top_stack', animGroup, [0, L.coreY + L.rCore * 2.1, 0], [0, 0, 0], {
    accepts: ['vfx_status', 'prop_small']
  });
  addSocket('front_entry', animGroup, [0, L.plinthH, L.rPlinth * 0.72], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });
  addSocket('slot_1', animGroup, [-0.22 * S, L.plinthH + 0.055 * S, 0.28 * S], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });

  addAutoCollider([plinthMesh, plinthTopMesh], {
    name: 'col_totem_plinth',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider([poleMesh, craniumMesh, crownCollar], {
    name: 'col_totem_pole',
    type: 'capsule',
    axis: 'y',
    parentNode: animGroup,
    layer: 'prop'
  });
  if (crossBeamMesh) {
    addAutoCollider(crossBeamMesh, {
      name: 'col_totem_arms',
      type: 'box',
      parentNode: animGroup,
      layer: 'prop'
    });
  }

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