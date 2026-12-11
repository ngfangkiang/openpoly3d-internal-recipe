// Asset: carved_stone_sarcophagus | Pack: dungeon_pack | OpenPoly3D V1.0 Recipe
export const meta = {
  id: 'carved_stone_sarcophagus',
  name: 'Carved Stone Sarcophagus',
  pack: 'dungeon_pack',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.85,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_container', 'loot_source', 'customizable_colorway'],
  sceneTags: ['dungeon', 'sarcophagus', 'tomb', 'stone', 'fantasy', 'crypt', 'ancient', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 42, elevationDeg: 25, fillRatio: 0.73 },
  socketDescriptions: {
    interior_socket: 'Inside sarcophagus cavity for skeletal remains, mummies, or glowing relics',
    top_stack: 'Top center of stone lid for candle stands or decorative urns'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'mossy_crypt',
      options: ['mossy_crypt', 'obsidian_gilded', 'sandstone_pharaoh']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    widthSpan: {
      type: 'number',
      group: 'proportion',
      default: 0.95,
      min: 0.75,
      max: 1.25,
      step: 0.05
    },
    hasRelicHoard: {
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
      label: 'Mossy Crypt Sarcophagus',
      values: { colorway: 'mossy_crypt', accentColor: '', widthSpan: 0.95, hasRelicHoard: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Small Weathered Tomb',
      values: { colorway: 'sandstone_pharaoh', accentColor: '', widthSpan: 0.75, hasRelicHoard: false, openAmount: 0.0, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Obsidian Gilded Royal Vault',
      values: { colorway: 'obsidian_gilded', accentColor: '', widthSpan: 1.25, hasRelicHoard: true, openAmount: 0.5, nightMode: false, scale: 1.20 }
    },
    night_or_state: {
      label: 'Arcane Runed Crypt',
      values: { colorway: 'mossy_crypt', accentColor: '#00E5FF', widthSpan: 1.00, hasRelicHoard: true, openAmount: 0.4, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Pharaoh Sandstone Reliquary',
      values: { colorway: 'sandstone_pharaoh', accentColor: '#FF9E2C', widthSpan: 1.10, hasRelicHoard: false, openAmount: 0.25, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'dungeon_wall_torch',
    'ancient_mummy_urn',
    'crypt_stone_pillar',
    'runed_obsidian_key'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeVaultedChestBox,
    makeBeveledExtrude, makeSmoothBlob, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['mossy_crypt', 'obsidian_gilded', 'sandstone_pharaoh'], 'mossy_crypt');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const widthSpan = clamp(options.widthSpan, 0.75, 1.25, 0.95);
  const hasRelicHoard = options.hasRelicHoard !== undefined ? Boolean(options.hasRelicHoard) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, widthSpan, hasRelicHoard, openAmount, nightMode, scale: scaleVal
  });

  const PALETTES = {
    mossy_crypt:       { stone: '#4D544C', trim: '#6B7268', metal: '#8F998E', gold: '#B0954F', glow: '#39E5A0' },
    obsidian_gilded:   { stone: '#1F2229', trim: '#2D313C', metal: '#4E5361', gold: '#E5AF3C', glow: '#FF3D6B' },
    sandstone_pharaoh: { stone: '#CFAF87', trim: '#9E7E59', metal: '#7A5C3C', gold: '#D99F2B', glow: '#00D1FF' }
  };
  const pal = PALETTES[colorway] || PALETTES.mossy_crypt;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const baseW = widthSpan * S;
  const baseH = 0.42 * S;
  const baseD = 1.35 * S; // Cukup panjang untuk meletakkan mumia / mayat
  const rimThick = 0.065 * S;
  const plinthH = 0.045 * S;
  const lidH = 0.16 * S;
  const archH = 0.15 * S;
  const lidHingeY = plinthH + baseH;
  const lidHingeZ = -baseD * 0.5;

  const L = strictLayout({ S, baseW, baseH, baseD, rimThick, plinthH, lidH, archH, lidHingeY, lidHingeZ });

  const matStone = makeMat('mat_sarco_stone', 'stone_mineral', { color: pal.stone, roughness: 0.88, metalness: 0.03 });
  const matTrim = makeMat('mat_sarco_trim', 'stone_mineral', { color: pal.trim, roughness: 0.82, metalness: 0.02 });
  const matMetal = makeMat('mat_sarco_metal', 'metal_hardware', { color: pal.metal, roughness: 0.38, metalness: 0.50, hdrMetalness: 0.82 });
  const matGold = makeMat('mat_sarco_gold', 'metal_hardware', { color: pal.gold, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.90 });
  const matGlow = makeMat('mat_sarco_glow', 'emissive_core', {
    color: glowHex, roughness: 0.12, metalness: 0.10,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.20,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.20,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.mossy_crypt;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_sarco_stone) matByName.mat_sarco_stone.color.set(p.stone);
    if (matByName.mat_sarco_trim) matByName.mat_sarco_trim.color.set(p.trim);
    if (matByName.mat_sarco_metal) matByName.mat_sarco_metal.color.set(p.metal);
    if (matByName.mat_sarco_gold) matByName.mat_sarco_gold.color.set(p.gold);
    if (matByName.mat_sarco_glow) {
      matByName.mat_sarco_glow.color.set(gHex);
      setDayEmissive(matByName.mat_sarco_glow, gHex, 0.20);
      setNightEmissive(matByName.mat_sarco_glow, gHex, 1.45);
    }
  });

  // Tapak plinth bawah (Symmetric bottom support)
  const plinthGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.baseW * 1.05, L.plinthH, L.baseD * 1.04, 0.016 * S, 2, 2.5));
  const plinth = markNamedPart(makeMesh('sarco_plinth', plinthGeo, matTrim));
  plinth.position.set(0, L.plinthH * 0.5, 0);
  animGroup.add(plinth);
  plinthGeo.dispose();

  // Tubuh utama berongga (Hollow Stone Tub)
  const baseGeo = makeRecessedPanel(L.baseW, L.baseH, L.baseD, L.rimThick, L.baseH * 0.74, 0.022 * S, { upAxis: '+y' });
  const baseMesh = markNamedPart(makeMesh('sarco_base', baseGeo, matStone));
  baseMesh.position.set(0, L.plinthH + L.baseH * 0.5, 0);
  animGroup.add(baseMesh);
  baseGeo.dispose();

  // Sisi ukiran sudut kuil (Stone Pillars & Handles)
  const pillarGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.065 * S, L.baseH + 0.016 * S, 0.065 * S, 0.012 * S, 1, 3.2));
  const heavyRingGeo = new THREE.TorusGeometry(0.06 * S, 0.015 * S, 8, 14);

  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const pillar = makeMesh(`sarco_corner_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, pillarGeo, matTrim);
      pillar.position.set(sx * (L.baseW * 0.5 - 0.025 * S), L.plinthH + L.baseH * 0.5, sz * (L.baseD * 0.5 - 0.025 * S));
      animGroup.add(pillar);

      // Pemegang besi berat pada hujung kepala dan kaki
      const ring = makeMesh(`sarco_handle_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, heavyRingGeo, matMetal);
      ring.rotation.y = Math.PI / 2;
      ring.position.set(sx * (L.baseW * 0.5 + 0.02 * S), L.plinthH + L.baseH * 0.45, sz * (L.baseD * 0.35));
      animGroup.add(ring);
    }
  }
  pillarGeo.dispose(); heavyRingGeo.dispose();

  // Emblem Ukiran tengah hadapan (Stone Bas-Relief Crest)
  const crestPlateGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.10 * S, 0.08 * S], [0.10 * S, 0.08 * S], [0.08 * S, -0.09 * S], [0, -0.13 * S], [-0.08 * S, -0.09 * S]],
    0.035 * S, 0.008 * S, { axis: 'x', cornerRadius: 0.012 * S, bevelSegments: 1 }
  ));
  const crestPlate = markNamedPart(makeMesh('sarco_crest_plate', crestPlateGeo, matTrim));
  crestPlate.rotation.y = Math.PI / 2;
  crestPlate.position.set(L.baseW * 0.5 + 0.010 * S, L.plinthH + L.baseH * 0.55, 0);
  animGroup.add(crestPlate);
  crestPlateGeo.dispose();

  const crestGem = makeMesh('sarco_crest_gem', bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.032 * S, 0))), matGlow, false);
  crestGem.position.set(L.baseW * 0.5 + 0.030 * S, L.plinthH + L.baseH * 0.55, 0);
  animGroup.add(crestGem);

  // Pelekat Hieroglyph pada sisi dinding batu
  const matGlyphDecal = makeCanvasDecal('mat_sarco_glyphs', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#2B2E28';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D9AF43';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(6, 6, w - 12, h - 12);
    ctx2d.fillStyle = '#C9A33B';
    ctx2d.font = 'bold 22px Arial';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('ANUBIS TOMB', w * 0.5, h * 0.5 + 8, w - 24);
  }, { width: 256, height: 64, roughness: 0.76, metalness: 0.12 });

  mountSurfaceDecal('sarco_left_crest', baseMesh, matGlyphDecal, [0.38 * S, 0.095 * S], {
    face: '+x',
    offsetUV: [0, -0.08 * S],
    surfaceOffset: 0.005 * S,
    parent: animGroup
  });

  // Khazanah purba di dalam sarkofagus (Ancient Hoard Relics)
  if (hasRelicHoard) {
    const goldMoundGeo = makeSmoothBlob(L.baseD * 0.24, {
      wSeg: 14, hSeg: 8, amp: 0.09, freq: 3.5, scaleX: 0.65, scaleY: 0.38, scaleZ: 1.62, seed: 9
    });
    const goldMound = markNamedPart(makeMesh('sarco_gold_relics', goldMoundGeo, matGold));
    goldMound.position.set(0, L.plinthH + L.baseH * 0.45, 0);
    animGroup.add(goldMound);
    goldMoundGeo.dispose();

    const magicScepter = makeMesh('sarco_relic_scepter', bakeConvexEdgeHighlight(makeRoundedBox(0.03 * S, 0.03 * S, L.baseD * 0.65, 0.008 * S, 1, 3.0)), matGold);
    magicScepter.position.set(0.04 * S, L.plinthH + L.baseH * 0.62, -0.05 * S);
    magicScepter.rotation.set(0.12, 0.1, -0.08);
    animGroup.add(magicScepter);

    const artifactGem = makeMesh('sarco_scepter_gem', bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.028 * S, 0))), matGlow, false);
    artifactGem.position.set(0.04 * S, L.plinthH + L.baseH * 0.64, 0.28 * S);
    animGroup.add(artifactGem);
  }

  // Penggerak Pivot Penutup (Lid Pivot system)
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.lidHingeY, L.lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-95, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.35, 0, 0] });

  // Penutup Hollow Stone Lid (Sarcophagus Face & Vaulted Top)
  const lidGeo = makeVaultedChestBox(L.baseW, L.baseW * 1.01, L.lidH, L.baseD, L.baseD * 1.01, L.archH, {
    hollow: true, wallThickness: 0.045 * S
  });
  const lidMesh = markNamedPart(makeMesh('sarco_lid_stone', lidGeo, matStone));
  lidMesh.position.set(0, L.lidH * 0.5, L.baseD * 0.5);
  lidOffset.add(lidMesh);
  lidGeo.dispose();

  // Rib ukiran melintang (Carved Stone Rib Bands)
  const bandGeo = bakeConvexEdgeHighlight(makeVaultedChestBox(0.08 * S, 0.085 * S, L.lidH + 0.018 * S, L.baseD + 0.022 * S, L.baseD + 0.025 * S, L.archH + 0.015 * S, { hollow: true, wallThickness: 0.035 * S }));
  for (const [bIdx, bz] of [[1, L.baseD * 0.20], [2, L.baseD * 0.50], [3, L.baseD * 0.80]]) {
    const band = makeMesh(`sarco_lid_band_${bIdx}`, bandGeo, matTrim);
    band.position.set(0, L.lidH * 0.5, bz);
    lidOffset.add(band);
  }
  bandGeo.dispose();

  // Ukiran Arca Wajah Pharaoh/Pahlawan pada Penutup Sarcophagus (Carved Face Mask)
  const faceMaskGeo = makeSmoothBlob(0.18 * S, {
    wSeg: 12, hSeg: 10, amp: 0.04, freq: 2.5, scaleX: 1.15, scaleY: 0.65, scaleZ: 1.55, seed: 3
  });
  const faceMask = markNamedPart(makeMesh('sarco_carved_mask', faceMaskGeo, matTrim));
  faceMask.position.set(0, L.lidH + L.archH * 0.35, L.baseD * 0.72);
  faceMask.rotation.x = 0.15;
  lidOffset.add(faceMask);
  faceMaskGeo.dispose();

  const maskCrownGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.14 * S, 0], [0.14 * S, 0], [0.08 * S, 0.12 * S], [-0.08 * S, 0.12 * S]],
    0.045 * S, 0.010 * S, { axis: 'z', cornerRadius: 0.008 * S, bevelSegments: 1 }
  ));
  const maskCrown = makeMesh('sarco_mask_crown', maskCrownGeo, matGold);
  maskCrown.position.set(0, L.lidH + L.archH * 0.55, L.baseD * 0.84);
  lidOffset.add(maskCrown);
  maskCrownGeo.dispose();

  // Soket interaktif & kolider fizikal
  addSocket('interior_socket', animGroup, [0, L.plinthH + L.baseH * 0.38, 0], [0, 0, 0], {
    accepts: ['pickup', 'vfx_status']
  });
  addSocket('top_stack', lidOffset, [0, L.lidH + L.archH, L.baseD * 0.5], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addAutoCollider(animGroup, {
    name: 'col_sarco_body',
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