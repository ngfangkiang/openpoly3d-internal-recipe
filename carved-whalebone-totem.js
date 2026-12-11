// Asset: carved_whalebone_totem | Pack: viking_nordic | OpenPoly3D V1.0 Recipe
// Description: An ancient maritime monument carved from massive whalebone, depicting stylized marine guardians and glowing runic glyphs.

export const meta = {
  id: 'carved_whalebone_totem',
  name: 'Carved Whalebone Totem',
  pack: 'viking_nordic',
  archetype: 'nature_structure',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 1.2,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'world_landmark', 'night_beacon', 'customizable_colorway'],
  sceneTags: ['totem', 'bone', 'carving', 'monument', 'nordic', 'maritime', 'sculpture'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 20, fillRatio: 0.72 },
  socketDescriptions: {
    totem_crown: 'Top center of the totem for placing offerings, lamps, or small props',
    ground_base: 'Near the base of the totem for placing ritual items or flora'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'weathered_ivory',
      options: ['weathered_ivory', 'abyssal_moss', 'frostbitten_rime']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    totemHeight: {
      type: 'number',
      group: 'proportion',
      default: 3.4,
      min: 2.6,
      max: 4.2,
      step: 0.2
    },
    hasFocalAsymmetry: {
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
      min: 0.8,
      max: 1.2,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Weathered Ivory Totem',
      values: { colorway: 'weathered_ivory', accentColor: '', totemHeight: 3.4, hasFocalAsymmetry: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Small Runic Strongpoint',
      values: { colorway: 'frostbitten_rime', accentColor: '', totemHeight: 2.6, hasFocalAsymmetry: false, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Grand Monarch Totem',
      values: { colorway: 'weathered_ivory', accentColor: '', totemHeight: 4.2, hasFocalAsymmetry: true, nightMode: false, scale: 1.15 }
    },
    night_or_state: {
      label: 'Glowing Abyssal Shrine',
      values: { colorway: 'abyssal_moss', accentColor: '#00E5FF', totemHeight: 3.6, hasFocalAsymmetry: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Asymmetrical Bone monolith',
      values: { colorway: 'frostbitten_rime', accentColor: '#FF3B6B', totemHeight: 3.2, hasFocalAsymmetry: true, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'viking_runestone',
    'whalebone_harpoon_rack',
    'wooden_ritual_bowl',
    'driftwood_campfire'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeFaceted,
    wrapRibbonOnSurface, placeOnPlinth, makeCanvasDecal, mountSurfaceDecal,
    bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
    addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['weathered_ivory', 'abyssal_moss', 'frostbitten_rime'], 'weathered_ivory');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const totemHeight = clamp(options.totemHeight, 2.6, 4.2, 3.4);
  const hasFocalAsymmetry = options.hasFocalAsymmetry !== undefined ? Boolean(options.hasFocalAsymmetry) : true;
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.8, 1.2, 1.0);

  setAppliedOptions({ colorway, accentColor, totemHeight, hasFocalAsymmetry, nightMode, scale: S });

  const PALETTES = {
    weathered_ivory: { bone: '#EFECE1', iron: '#423D38', rope: '#A58B6E', glow: '#FF9E2C', stone: '#5A626A' },
    abyssal_moss:    { bone: '#CAD1C3', iron: '#2A3026', rope: '#697260', glow: '#3FB950', stone: '#333D30' },
    frostbitten_rime:{ bone: '#D6E4EB', iron: '#2E3B4E', rope: '#7FA1B5', glow: '#00E5FF', stone: '#4D5E75' }
  };
  const pal = PALETTES[colorway] || PALETTES.weathered_ivory;
  const glowHex = resolveHex(accentColor, pal.glow);

  const baseW = 1.1 * S;
  const baseH = 0.35 * S;
  const baseD = 1.1 * S;
  const shaftW = 0.65 * S;
  const shaftH = totemHeight * S;
  const L = strictLayout({ S, baseW, baseH, baseD, shaftW, shaftH });

  const matBone = makeMat('mat_totem_bone', 'organic_skin', {
    color: pal.bone, roughness: 0.72, metalness: 0.05, microTexture: true, microKind: 'horn_bone'
  });
  const matIron = makeMat('mat_totem_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.32, metalness: 0.54, hdrMetalness: 0.85
  });
  const matRope = makeMat('mat_totem_rope', 'cloth_accent', {
    color: pal.rope, roughness: 0.86, metalness: 0.01, microTexture: true, microKind: 'woven_basket'
  });
  const matStone = makeMat('mat_totem_stone', 'stone_mineral', {
    color: pal.stone, roughness: 0.90, metalness: 0.02
  });
  const matGlow = makeMat('mat_totem_glow', 'emissive_core', {
    color: glowHex, roughness: 0.12, metalness: 0.10,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.5 : 0.25,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.25,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.5,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.weathered_ivory;
    const g = rHex(applied.accentColor, p.glow);
    if (matByName.mat_totem_bone) matByName.mat_totem_bone.color.set(p.bone);
    if (matByName.mat_totem_iron) matByName.mat_totem_iron.color.set(p.iron);
    if (matByName.mat_totem_rope) matByName.mat_totem_rope.color.set(p.rope);
    if (matByName.mat_totem_stone) matByName.mat_totem_stone.color.set(p.stone);
    if (matByName.mat_totem_glow) {
      matByName.mat_totem_glow.color.set(g);
      setDayEmissive(matByName.mat_totem_glow, g, 0.25);
      setNightEmissive(matByName.mat_totem_glow, g, 1.5);
    }
  });

  // Base stone pedestal
  const plinth = markNamedPart(makeMesh('totem_plinth', makeRoundedBox(L.baseW, L.baseH, L.baseD, 0.08 * S, 2, 2.5), matStone));
  plinth.position.set(0, L.baseH * 0.5, 0);
  animGroup.add(plinth);

  // Core whalebone column (slightly tapered towards top)
  const shaftGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.shaftW, L.shaftH, L.shaftW, 0.16 * S, 2, 2.45, 0.84));
  const mainColumn = markNamedPart(makeMesh('totem_main_column', shaftGeo, matBone));
  mainColumn.position.set(0, L.baseH + L.shaftH * 0.5 - 0.01 * S, 0);
  animGroup.add(mainColumn);
  shaftGeo.dispose();

  // Tiered carved sections (Totem Masks representing Marine Guardians / Whales)
  // Section 1: Bottom Guardian Mask
  const bottomMaskGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.shaftW * 1.08, 0.65 * S, L.shaftW * 1.08, 0.04 * S, 1, 2.2));
  const bottomMask = makeMesh('totem_bottom_mask', bottomMaskGeo, matBone);
  bottomMask.position.set(0, L.baseH + 0.45 * S, 0);
  animGroup.add(bottomMask);
  bottomMaskGeo.dispose();

  // Bottom Guardian Eyes
  const eyeGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.042 * S, 0)));
  for (const sx of [-1, 1]) {
    const eye = makeMesh(`totem_eye_bot_${sx > 0 ? 'l' : 'r'}`, eyeGeo, matGlow, false);
    eye.position.set(sx * 0.22 * S, L.baseH + 0.52 * S, L.shaftW * 0.54);
    animGroup.add(eye);
  }

  // Section 2: Mid Guardian Mask
  const midMaskGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.shaftW * 1.04, 0.72 * S, L.shaftW * 1.04, 0.04 * S, 1, 2.2));
  const midMask = makeMesh('totem_mid_mask', midMaskGeo, matBone);
  midMask.position.set(0, L.baseH + 1.25 * S, 0);
  animGroup.add(midMask);
  midMaskGeo.dispose();

  // Mid Eyes and Jaws
  for (const sx of [-1, 1]) {
    const eye = makeMesh(`totem_eye_mid_${sx > 0 ? 'l' : 'r'}`, eyeGeo, matGlow, false);
    eye.position.set(sx * 0.20 * S, L.baseH + 1.32 * S, L.shaftW * 0.52);
    animGroup.add(eye);
  }
  eyeGeo.dispose();

  // Iron bands and binding ropes
  const bandGeo = makeRoundedBox(L.shaftW * 1.05, 0.05 * S, L.shaftW * 1.05, 0.01 * S, 1, 2.2);
  const ropeGeo = makeRoundedBox(L.shaftW * 1.06, 0.04 * S, L.shaftW * 1.06, 0.01 * S, 1, 2.2);
  for (const [bi, by] of [[1, 0.12], [2, 1.85], [3, L.shaftH - 0.55]]) {
    const band = makeMesh(`totem_iron_band_${bi}`, bandGeo, matIron);
    band.position.set(0, L.baseH + by * S, 0);
    animGroup.add(band);

    const rope = makeMesh(`totem_rope_wrap_${bi}`, ropeGeo, matRope);
    rope.position.set(0, L.baseH + (by + 0.05) * S, 0);
    animGroup.add(rope);
  }
  bandGeo.dispose();
  ropeGeo.dispose();

  // Runes Decal detailing
  const matRuneDecal = makeCanvasDecal('mat_totem_runes', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#20242C';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 12;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    // Draw stylized wave/nordic runic patterns
    ctx2d.fillStyle = glowHex;
    ctx2d.font = 'bold 36px monospace';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('ᚠ  ᚥ  ᛏ  ᛗ', w * 0.5, h * 0.55, w - 40);
  }, {
    width: 256, height: 128, roughness: 0.35, metalness: 0.2,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.25,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.35
  });

  mountSurfaceDecal('totem_rune_carving', mainColumn, matRuneDecal, [0.38 * S, 0.18 * S], {
    face: '+z',
    offsetUV: [0, 0.22 * S],
    surfaceOffset: 0.0055 * S,
    parent: animGroup
  });

  // Top Finial (Whale Tail / Fluke Crown)
  const flukeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.38 * S, 0], [-0.42 * S, 0.22 * S], [-0.18 * S, 0.34 * S], [0, 0.12 * S], [0.18 * S, 0.34 * S], [0.42 * S, 0.22 * S], [0.38 * S, 0], [0, -0.05 * S]],
    0.14 * S, 0.022 * S, { axis: 'z', cornerRadius: 0.015 * S, bevelSegments: 1 }
  ));
  const flukeFinial = markNamedPart(makeMesh('totem_fluke_finial', flukeGeo, matBone));
  flukeFinial.position.set(0, L.baseH + L.shaftH - 0.04 * S, 0);
  animGroup.add(flukeFinial);
  flukeGeo.dispose();

  // Asymmetric additions (Viking Harpoons leaning against Totem)
  if (hasFocalAsymmetry) {
    const harpoonShaftGeo = makeRoundedBox(0.024 * S, 1.85 * S, 0.024 * S, 0.006 * S, 1, 2.5);
    const harpoonShaft = makeMesh('totem_harpoon_shaft', harpoonShaftGeo, matRope);
    harpoonShaft.position.set(L.shaftW * 0.54, 0.85 * S, L.shaftW * 0.34);
    harpoonShaft.rotation.set(0.12, -0.15, -0.16); // Leaning rotation
    animGroup.add(harpoonShaft);
    harpoonShaftGeo.dispose();

    const harpoonTipGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.ConeGeometry(0.045 * S, 0.24 * S, 4)));
    const harpoonTip = makeMesh('totem_harpoon_tip', harpoonTipGeo, matIron);
    harpoonTip.position.set(L.shaftW * 0.54 + 0.12 * S, 1.72 * S, L.shaftW * 0.34 - 0.08 * S);
    harpoonTip.rotation.set(0.12, -0.15, -0.16);
    animGroup.add(harpoonTip);
    harpoonTipGeo.dispose();
  }

  // Sockets
  addSocket('totem_crown', flukeFinial, [0, 0.35 * S, 0], [0, 0, 0], { accepts: ['prop_small'] });
  addSocket('ground_base', plinth, [0.55 * S, L.baseH, 0.55 * S], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });

  // Auto Colliders
  addAutoCollider(animGroup, { name: 'col_totem_main', type: 'capsule', parentNode: animGroup, layer: 'foliage' });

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