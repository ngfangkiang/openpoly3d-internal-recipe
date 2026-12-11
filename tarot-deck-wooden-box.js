// Asset: tarot_deck_wooden_box | Pack: dungeon_pack | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: hinge_mechanism | Pivot: bottom-center
// Sculpted hollow wooden tarot keepsake box with brass filigree, celestial medallion lid, velvet lining & Major Arcana deck

export const meta = {
  id: 'tarot_deck_wooden_box',
  name: 'Tarot Deck Wooden Box',
  pack: 'dungeon_pack',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.36,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_container', 'loot_source', 'customizable_colorway'],
  sceneTags: ['tarot', 'occult', 'wooden_box', 'keepsake', 'arcane', 'fantasy', 'prop', 'mystic'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside velvet-lined main bay for tarot decks or small arcane pickups',
    slot_1: 'Secondary crystal compartment beside the tarot card deck',
    top_stack: 'Top center of the closed celestial lid for stacking candles or charms'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'mystic_walnut',
      options: ['mystic_walnut', 'celestial_ebony', 'rosewood_oracle']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    boxWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.46,
      min: 0.36,
      max: 0.60,
      step: 0.02
    },
    hasTarotDeck: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    openAmount: {
      type: 'number',
      group: 'state',
      default: 0.55,
      min: 0.0,
      max: 1.0,
      step: 0.05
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
      label: 'Mystic Walnut Tarot Box',
      values: { colorway: 'mystic_walnut', accentColor: '', boxWidth: 0.46, hasTarotDeck: true, openAmount: 0.55, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Closed Ebony Keepsake',
      values: { colorway: 'celestial_ebony', accentColor: '', boxWidth: 0.36, hasTarotDeck: false, openAmount: 0.0, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Grand Oracle Coffer',
      values: { colorway: 'rosewood_oracle', accentColor: '', boxWidth: 0.60, hasTarotDeck: true, openAmount: 0.85, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Astral Divination Box',
      values: { colorway: 'celestial_ebony', accentColor: '#00E5FF', boxWidth: 0.48, hasTarotDeck: true, openAmount: 0.65, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Wide Empty Reliquary',
      values: { colorway: 'rosewood_oracle', accentColor: '#FF9E2C', boxWidth: 0.54, hasTarotDeck: false, openAmount: 0.25, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'arcane_crystal_ball',
    'brass_ritual_candlestick',
    'velvet_divination_cloth',
    'incense_burner_censer'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeVaultedChestBox,
    makeBeveledExtrude, makeLatheProfile, makeTaperedTube,
    makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['mystic_walnut', 'celestial_ebony', 'rosewood_oracle'], 'mystic_walnut');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const boxWidth = clamp(options.boxWidth, 0.36, 0.60, 0.46);
  const hasTarotDeck = options.hasTarotDeck !== undefined ? Boolean(options.hasTarotDeck) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.55);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, boxWidth, hasTarotDeck, openAmount, nightMode, scale: scaleVal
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
    mystic_walnut: {
      wood: '#7A4E2D', woodDark: '#4F301A', velvet: '#4A1F4F',
      brass: '#D4A24C', iron: '#3A3E48', card: '#F4E8D1',
      gilt: '#E8BC52', ribbon: '#9E2A3B', gem: '#A855F7'
    },
    celestial_ebony: {
      wood: '#2F2C38', woodDark: '#1E1B24', velvet: '#1C2B54',
      brass: '#DFB358', iron: '#2A303C', card: '#F2EBD9',
      gilt: '#F0C65E', ribbon: '#2F6FD6', gem: '#00E5FF'
    },
    rosewood_oracle: {
      wood: '#6B2E2B', woodDark: '#471C1B', velvet: '#5E1B2B',
      brass: '#DCAA4E', iron: '#3D2E2A', card: '#F7ECD8',
      gilt: '#F2C14E', ribbon: '#C93B4B', gem: '#FF9E2C'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.mystic_walnut;
  const gemHex = resolveHex(accentColor, pal.gem);

  const S = scaleVal;
  const baseW = boxWidth * S;
  const baseD = 0.30 * S;
  const baseH = 0.145 * S;
  const footH = 0.024 * S;
  const wallT = 0.024 * S;
  const cavityD = baseH * 0.74;
  const cavityFloorY = footH + baseH - cavityD;
  const innerW = baseW - wallT * 2;
  const innerD = baseD - wallT * 2;
  const velvetH = 0.016 * S;
  const velvetTopY = cavityFloorY + velvetH - 0.002 * S;
  const lidH = 0.044 * S;
  const archH = 0.036 * S;
  const lidWallT = 0.018 * S;
  const lidHingeY = footH + baseH;
  const lidHingeZ = -baseD * 0.5;
  const cardL = Math.min(innerD - 0.032 * S, 0.205 * S);
  const cardW = Math.min(innerW * 0.54, cardL * 0.62);
  const deckH = 0.048 * S;
  const deckAreaX = -innerW * 0.15;
  const dividerX = innerW * 0.21;
  const crystalBayX = innerW * 0.36;
  const rMedallion = Math.min(baseW * 0.16, baseD * 0.28);
  const bezelH = 0.014 * S;
  const rHinge = 0.010 * S;
  const rRivet = 0.0065 * S;
  const rHandle = 0.028 * S;
  const rCrystal = 0.024 * S;

  const L = strictLayout({
    S, baseW, baseD, baseH, footH, wallT, cavityD, cavityFloorY,
    innerW, innerD, velvetH, velvetTopY, lidH, archH, lidWallT,
    lidHingeY, lidHingeZ, cardL, cardW, deckH, deckAreaX, dividerX,
    crystalBayX, rMedallion, bezelH, rHinge, rRivet, rHandle, rCrystal
  });

  const matWood = makeMat('mat_box_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.72, metalness: 0.03,
    weathering: roleProfile.weatheringPreset
  });
  const matWoodDark = makeMat('mat_box_wood_dark', 'wood_natural', {
    color: pal.woodDark, roughness: 0.76, metalness: 0.02
  });
  const matVelvet = makeMat('mat_box_velvet', 'cloth_accent', {
    color: pal.velvet, roughness: 0.88, metalness: 0.0,
    microTexture: true, microKind: 'cloth_fold'
  });
  const matBrass = makeMat('mat_box_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matIron = makeMat('mat_box_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.84
  });
  const matCardPaper = makeMat('mat_tarot_card', 'primary_surface', {
    color: pal.card, roughness: 0.62, metalness: 0.02
  });
  const matGiltEdge = makeMat('mat_tarot_gilt', 'metal_hardware', {
    color: pal.gilt, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92
  });
  const matRibbon = makeMat('mat_silk_ribbon', 'cloth_accent', {
    color: pal.ribbon, roughness: 0.48, metalness: 0.04,
    microTexture: true, microKind: 'cloth'
  });
  const matGem = makeMat('mat_arcane_gem', 'emissive_core', {
    color: gemHex, roughness: 0.12, metalness: 0.16,
    emissive: gemHex, emissiveIntensity: nightMode ? 1.35 : 0.20,
    dayEmissive: gemHex, dayEmissiveIntensity: 0.20,
    nightEmissive: gemHex, nightEmissiveIntensity: 1.35,
    nightUseAccent: true
  });

  const matLidMedallionDecal = makeCanvasDecal('mat_lid_celestial_decal', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    const rad = w * 0.46;
    ctx2d.fillStyle = '#1B1726';
    ctx2d.fillRect(0, 0, w, h);

    ctx2d.strokeStyle = '#DFB358';
    ctx2d.lineWidth = 10;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rad, 0, Math.PI * 2);
    ctx2d.stroke();

    ctx2d.lineWidth = 4;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rad * 0.84, 0, Math.PI * 2);
    ctx2d.stroke();

    for (let i = 0; i < 12; i++) {
      const a = (i / 12) * Math.PI * 2;
      const r0 = rad * 0.56;
      const r1 = rad * (i % 2 === 0 ? 0.82 : 0.72);
      ctx2d.beginPath();
      ctx2d.moveTo(cx + Math.cos(a) * r0, cy + Math.sin(a) * r0);
      ctx2d.lineTo(cx + Math.cos(a) * r1, cy + Math.sin(a) * r1);
      ctx2d.stroke();
    }

    ctx2d.fillStyle = '#F2C96B';
    ctx2d.beginPath();
    ctx2d.arc(cx - rad * 0.08, cy, rad * 0.36, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.fillStyle = '#1B1726';
    ctx2d.beginPath();
    ctx2d.arc(cx + rad * 0.09, cy - rad * 0.05, rad * 0.30, 0, Math.PI * 2);
    ctx2d.fill();

    ctx2d.fillStyle = '#FFF3C4';
    const stars = [[0.24, -0.22, 16], [0.28, 0.14, 12], [-0.42, -0.34, 11], [0.06, -0.44, 10]];
    for (const [sx, sy, sr] of stars) {
      const px = cx + sx * rad;
      const py = cy + sy * rad;
      ctx2d.beginPath();
      ctx2d.moveTo(px, py - sr);
      ctx2d.lineTo(px + sr * 0.32, py - sr * 0.32);
      ctx2d.lineTo(px + sr, py);
      ctx2d.lineTo(px + sr * 0.32, py + sr * 0.32);
      ctx2d.lineTo(px, py + sr);
      ctx2d.lineTo(px - sr * 0.32, py + sr * 0.32);
      ctx2d.lineTo(px - sr, py);
      ctx2d.lineTo(px - sr * 0.32, py - sr * 0.32);
      ctx2d.closePath();
      ctx2d.fill();
    }
  }, {
    width: 512, height: 512, clipCircle: true,
    roughness: 0.28, metalness: 0.32,
    dayEmissive: '#DFB358', dayEmissiveIntensity: 0.04,
    nightEmissive: gemHex, nightEmissiveIntensity: 0.55,
    nightUseAccent: true
  });

  const matFrontMotifDecal = makeCanvasDecal('mat_front_motif_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = 'rgba(0,0,0,0)';
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.strokeStyle = '#DFB358';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.lineWidth = 3;
    ctx2d.strokeRect(20, 20, w - 40, h - 40);
    ctx2d.fillStyle = '#F2C96B';
    ctx2d.font = 'bold 28px serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('ARCANA', w * 0.5, h * 0.52, w - 64);
  }, { width: 256, height: 96, roughness: 0.32, metalness: 0.36 });

  const matTarotCardDecal = makeCanvasDecal('mat_tarot_card_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#F5EAD4';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#2A223B';
    ctx2d.lineWidth = 10;
    ctx2d.strokeRect(18, 18, w - 36, h - 36);
    ctx2d.strokeStyle = '#C9973E';
    ctx2d.lineWidth = 5;
    ctx2d.strokeRect(32, 32, w - 64, h - 64);

    ctx2d.fillStyle = '#1E1A36';
    ctx2d.fillRect(46, 86, w - 92, h - 180);

    const cx = w * 0.5;
    const cy = h * 0.44;
    ctx2d.fillStyle = '#F2C96B';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, w * 0.20, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.fillStyle = '#1E1A36';
    ctx2d.beginPath();
    ctx2d.arc(cx + w * 0.07, cy - w * 0.03, w * 0.16, 0, Math.PI * 2);
    ctx2d.fill();

    ctx2d.strokeStyle = '#E8BC52';
    ctx2d.lineWidth = 4;
    for (let i = 0; i < 8; i++) {
      const a = (i / 8) * Math.PI * 2;
      ctx2d.beginPath();
      ctx2d.moveTo(cx + Math.cos(a) * w * 0.23, cy + Math.sin(a) * w * 0.23);
      ctx2d.lineTo(cx + Math.cos(a) * w * 0.31, cy + Math.sin(a) * w * 0.31);
      ctx2d.stroke();
    }

    ctx2d.fillStyle = '#2A223B';
    ctx2d.font = 'bold 34px serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('XVIII', cx, 62, w - 96);
    ctx2d.font = 'bold 32px serif';
    ctx2d.fillText('THE MOON', cx, h - 62, w - 96);
  }, { width: 320, height: 512, roughness: 0.56, metalness: 0.08 });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.mystic_walnut;
    const gHex = rHex(applied.accentColor, p.gem);
    if (matByName.mat_box_wood) matByName.mat_box_wood.color.set(p.wood);
    if (matByName.mat_box_wood_dark) matByName.mat_box_wood_dark.color.set(p.woodDark);
    if (matByName.mat_box_velvet) matByName.mat_box_velvet.color.set(p.velvet);
    if (matByName.mat_box_brass) matByName.mat_box_brass.color.set(p.brass);
    if (matByName.mat_box_iron) matByName.mat_box_iron.color.set(p.iron);
    if (matByName.mat_tarot_card) matByName.mat_tarot_card.color.set(p.card);
    if (matByName.mat_tarot_gilt) matByName.mat_tarot_gilt.color.set(p.gilt);
    if (matByName.mat_silk_ribbon) matByName.mat_silk_ribbon.color.set(p.ribbon);
    if (matByName.mat_arcane_gem) {
      matByName.mat_arcane_gem.color.set(gHex);
      setDayEmissive(matByName.mat_arcane_gem, gHex, 0.20);
      setNightEmissive(matByName.mat_arcane_gem, gHex, 1.35);
    }
    if (matByName.mat_lid_celestial_decal) {
      setDayEmissive(matByName.mat_lid_celestial_decal, '#DFB358', 0.04);
      setNightEmissive(matByName.mat_lid_celestial_decal, gHex, 0.55);
    }
  });

  const baseGeo = makeRecessedPanel(L.baseW, L.baseH, L.baseD, L.wallT, L.cavityD, 0.008 * S, { upAxis: '+y' });
  const baseMesh = markNamedPart(makeMesh('tarot_box_base', baseGeo, matWood));
  baseMesh.position.set(0, L.footH + L.baseH * 0.5, 0);
  animGroup.add(baseMesh);
  baseGeo.dispose();

  const plinthGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.baseW + 0.018 * S, 0.020 * S, L.baseD + 0.018 * S, 0.006 * S, 2, 2.4));
  const plinthMesh = markNamedPart(makeMesh('box_base_plinth', plinthGeo, matWoodDark));
  plinthMesh.position.set(0, L.footH + 0.010 * S, 0);
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  const footGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, L.footH + 0.008 * S, 0.056 * S, 0.009 * S, 2, 2.6, 0.84));
  const bracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.032 * S, L.baseH - 0.024 * S, 0.032 * S, 0.006 * S, 2, 2.6));
  const rivetGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);
  const handleBossGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.012 * S, 0.036 * S, 0.044 * S, 0.004 * S, 1, 2.5));
  const handleRingGeo = new THREE.TorusGeometry(L.rHandle, 0.0055 * S, 8, 16);

  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const foot = makeMesh(`box_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matIron);
      foot.position.set(sx * (L.baseW * 0.5 - 0.034 * S), (L.footH + 0.008 * S) * 0.5, sz * (L.baseD * 0.5 - 0.034 * S));
      animGroup.add(foot);

      const bracket = makeMesh(`corner_bracket_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, bracketGeo, matBrass);
      bracket.position.set(sx * (L.baseW * 0.5 - 0.009 * S), L.footH + L.baseH * 0.54, sz * (L.baseD * 0.5 - 0.009 * S));
      animGroup.add(bracket);

      const rivetTop = makeMesh(`corner_rivet_top_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, rivetGeo, matBrass);
      rivetTop.position.set(sx * (L.baseW * 0.5 - 0.006 * S), L.footH + L.baseH * 0.84, sz * (L.baseD * 0.5 + 0.006 * S));
      animGroup.add(rivetTop);

      const rivetBot = makeMesh(`corner_rivet_bot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, rivetGeo, matBrass);
      rivetBot.position.set(sx * (L.baseW * 0.5 - 0.006 * S), L.footH + L.baseH * 0.28, sz * (L.baseD * 0.5 + 0.006 * S));
      animGroup.add(rivetBot);
    }

    const boss = makeMesh(`box_handle_boss_${sx > 0 ? 'l' : 'r'}`, handleBossGeo, matBrass);
    boss.position.set(sx * (L.baseW * 0.5 + 0.002 * S), L.footH + L.baseH * 0.56, 0);
    animGroup.add(boss);

    const handle = makeMesh(`box_handle_${sx > 0 ? 'l' : 'r'}`, handleRingGeo, matIron);
    handle.rotation.y = Math.PI * 0.5;
    handle.position.set(sx * (L.baseW * 0.5 + 0.008 * S), L.footH + L.baseH * 0.50, 0);
    animGroup.add(handle);
  }
  footGeo.dispose(); bracketGeo.dispose(); rivetGeo.dispose(); handleBossGeo.dispose(); handleRingGeo.dispose();

  const hingeBarrelGeo = new THREE.CylinderGeometry(L.rHinge, L.rHinge, 0.048 * S, 10);
  const hingeLeafGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, 0.032 * S, 0.010 * S, 0.003 * S, 1, 2.5));
  for (const [hIdx, hx] of [[1, -L.baseW * 0.28], [2, L.baseW * 0.28]]) {
    const barrel = makeMesh(`rear_hinge_barrel_${hIdx}`, hingeBarrelGeo, matBrass);
    barrel.rotation.z = Math.PI * 0.5;
    barrel.position.set(hx, L.lidHingeY, L.lidHingeZ - 0.005 * S);
    animGroup.add(barrel);

    const leaf = makeMesh(`rear_hinge_leaf_${hIdx}`, hingeLeafGeo, matBrass);
    leaf.position.set(hx, L.lidHingeY - 0.018 * S, L.lidHingeZ - 0.004 * S);
    animGroup.add(leaf);
  }
  hingeBarrelGeo.dispose(); hingeLeafGeo.dispose();

  const claspPlateGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.036 * S, 0.028 * S], [0.036 * S, 0.028 * S], [0.028 * S, -0.026 * S], [0, -0.044 * S], [-0.028 * S, -0.026 * S]],
    0.014 * S, 0.004 * S, { axis: 'z', cornerRadius: 0.005 * S, bevelSegments: 2 }
  ));
  const claspPlate = markNamedPart(makeMesh('box_clasp_plate', claspPlateGeo, matBrass));
  claspPlate.position.set(0, L.lidHingeY - 0.026 * S, L.baseD * 0.5 + 0.005 * S);
  animGroup.add(claspPlate);
  claspPlateGeo.dispose();

  const claspGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.015 * S, 0)));
  const claspGem = markNamedPart(makeMesh('box_clasp_gem', claspGemGeo, matGem, false));
  claspGem.position.set(0, L.lidHingeY - 0.024 * S, L.baseD * 0.5 + 0.016 * S);
  animGroup.add(claspGem);
  claspGemGeo.dispose();

  mountSurfaceDecal('box_front_motif', baseMesh, matFrontMotifDecal, [L.baseW * 0.42, L.baseH * 0.34], {
    face: '+z',
    offsetUV: [0, -L.baseH * 0.22],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  const velvetGeo = makeRoundedBox(L.innerW - 0.008 * S, L.velvetH, L.innerD - 0.008 * S, 0.005 * S, 1, 2.4);
  const velvetMesh = markNamedPart(makeMesh('interior_velvet_lining', velvetGeo, matVelvet));
  velvetMesh.position.set(0, L.cavityFloorY + L.velvetH * 0.5 - 0.002 * S, 0);
  animGroup.add(velvetMesh);
  velvetGeo.dispose();

  if (hasTarotDeck) {
    const divGeo = makeRoundedBox(0.010 * S, L.cavityD * 0.66, L.innerD - 0.012 * S, 0.003 * S, 1, 2.4);
    const divider = markNamedPart(makeMesh('interior_divider', divGeo, matWoodDark));
    divider.position.set(L.dividerX, L.velvetTopY + L.cavityD * 0.31, 0);
    animGroup.add(divider);
    divGeo.dispose();

    const deckGeo = makeRoundedBox(L.cardW, L.deckH, L.cardL, 0.004 * S, 2, 2.6);
    const deckStack = markNamedPart(makeMesh('tarot_deck_stack', deckGeo, matGiltEdge));
    deckStack.position.set(L.deckAreaX, L.velvetTopY + L.deckH * 0.5 - 0.002 * S, 0);
    animGroup.add(deckStack);
    deckGeo.dispose();

    const fanCardGeo = makeRoundedBox(L.cardW * 0.98, 0.0045 * S, L.cardL * 0.98, 0.0015 * S, 1, 2.2);
    const fan1 = makeMesh('tarot_card_fan_1', fanCardGeo, matCardPaper);
    fan1.position.set(L.deckAreaX - 0.006 * S, L.velvetTopY + L.deckH + 0.001 * S, -0.004 * S);
    fan1.rotation.y = -0.14 + (rand() - 0.5) * 0.04;
    animGroup.add(fan1);

    const fan2 = makeMesh('tarot_card_fan_2', fanCardGeo, matCardPaper);
    fan2.position.set(L.deckAreaX + 0.007 * S, L.velvetTopY + L.deckH + 0.0045 * S, 0.004 * S);
    fan2.rotation.y = 0.13 + (rand() - 0.5) * 0.04;
    animGroup.add(fan2);
    fanCardGeo.dispose();

    const topCardGeo = makeRoundedBox(L.cardW, 0.005 * S, L.cardL, 0.0015 * S, 1, 2.2);
    const topCard = markNamedPart(makeMesh('tarot_card_top', topCardGeo, matCardPaper));
    topCard.position.set(L.deckAreaX, L.velvetTopY + L.deckH + 0.009 * S, 0);
    animGroup.add(topCard);
    topCardGeo.dispose();

    mountSurfaceDecal('tarot_card_face_decal', topCard, matTarotCardDecal, [L.cardW * 0.92, L.cardL * 0.94], {
      face: '+y',
      surfaceOffset: 0.002 * S,
      parent: animGroup
    });

    const ribbonPts = [
      [L.deckAreaX, L.velvetTopY + 0.003 * S, -L.cardL * 0.45],
      [L.deckAreaX, L.velvetTopY + 0.003 * S, L.cardL * 0.46],
      [L.deckAreaX, L.velvetTopY + L.deckH * 0.55, L.cardL * 0.54],
      [L.deckAreaX + 0.012 * S, L.velvetTopY + L.deckH + 0.008 * S, L.cardL * 0.58]
    ];
    const ribbonGeo = makeTaperedTube(ribbonPts, [0.010 * S, 0.010 * S, 0.010 * S, 0.009 * S], 14, 6, {
      profile: 'ribbon', aspect: 0.25, normalHint: [0, 1, 0]
    });
    const ribbon = markNamedPart(makeMesh('silk_pull_ribbon', ribbonGeo, matRibbon));
    animGroup.add(ribbon);
    ribbonGeo.dispose();

    const crystalCupGeo = makeLatheProfile([
      [0, 0], [L.rCrystal * 0.85, 0], [L.rCrystal * 0.95, 0.008 * S],
      [L.rCrystal * 0.72, 0.016 * S], [0, 0.016 * S]
    ], 12);
    const crystalCup = makeMesh('divination_crystal_cup', crystalCupGeo, matBrass);
    crystalCup.position.set(L.crystalBayX, L.velvetTopY - 0.002 * S, -0.012 * S);
    animGroup.add(crystalCup);
    crystalCupGeo.dispose();

    const crystalGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rCrystal, 0)));
    crystalGeo.scale(0.85, 1.45, 0.85);
    const crystal = markNamedPart(makeMesh('divination_crystal', crystalGeo, matGem, false));
    crystal.position.set(L.crystalBayX, L.velvetTopY + L.rCrystal * 1.25 + 0.006 * S, -0.012 * S);
    crystal.rotation.set(0.12, 0.45, -0.08);
    animGroup.add(crystal);
    crystalGeo.dispose();

    const charmGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
      [[0, 0.022 * S], [0.014 * S, 0.004 * S], [0.006 * S, -0.020 * S], [-0.014 * S, -0.012 * S], [-0.010 * S, 0.012 * S]],
      0.008 * S, 0.002 * S, { axis: 'y', cornerRadius: 0.003 * S, bevelSegments: 1 }
    ));
    const charm = makeMesh('brass_moon_charm', charmGeo, matBrass);
    charm.position.set(L.crystalBayX, L.velvetTopY + 0.005 * S, 0.056 * S);
    charm.rotation.y = 0.35;
    animGroup.add(charm);
    charmGeo.dispose();
  }

  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.lidHingeY, L.lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-105, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.52, 0, 0] });

  const lidGeo = makeVaultedChestBox(L.baseW, L.baseW * 0.94, L.lidH, L.baseD, L.baseD * 0.94, L.archH, {
    hollow: true, wallThickness: L.lidWallT
  });
  const lidMesh = markNamedPart(makeMesh('tarot_box_lid', lidGeo, matWood));
  lidMesh.position.set(0, L.lidH * 0.5, L.baseD * 0.5);
  lidOffset.add(lidMesh);
  lidGeo.dispose();

  const bandGeo = bakeConvexEdgeHighlight(makeVaultedChestBox(
    0.032 * S, 0.034 * S, L.lidH + 0.008 * S, L.baseD + 0.014 * S, L.baseD * 0.94 + 0.014 * S, L.archH + 0.008 * S,
    { hollow: true, wallThickness: L.lidWallT * 0.85 }
  ));
  for (const [bIdx, bx] of [[1, -L.baseW * 0.31], [2, L.baseW * 0.31]]) {
    const band = makeMesh(`lid_brass_band_${bIdx}`, bandGeo, matBrass);
    band.position.set(bx, L.lidH * 0.5, L.baseD * 0.5);
    lidOffset.add(band);
  }
  bandGeo.dispose();

  const haspGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.032 * S, 0.048 * S, 0.014 * S, 0.005 * S, 2, 2.8));
  const hasp = markNamedPart(makeMesh('lid_clasp_hasp', haspGeo, matBrass));
  hasp.position.set(0, -0.004 * S, L.baseD + 0.009 * S);
  lidOffset.add(hasp);
  haspGeo.dispose();

  const medallionGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [L.rMedallion * 1.06, 0],
    [L.rMedallion * 1.02, L.bezelH * 0.65],
    [L.rMedallion * 0.94, L.bezelH],
    [0, L.bezelH]
  ], 24));
  const medallionPlinth = markNamedPart(makeMesh('lid_celestial_medallion_frame', medallionGeo, matBrass));
  medallionPlinth.position.set(0, L.lidH + L.archH - 0.006 * S, L.baseD * 0.5);
  lidOffset.add(medallionPlinth);
  medallionGeo.dispose();

  mountSurfaceDecal('lid_celestial_medallion', medallionPlinth, matLidMedallionDecal, [L.rMedallion * 1.72, L.rMedallion * 1.72], {
    face: '+y',
    shape: 'circle',
    surfaceOffset: 0.0025 * S,
    parent: lidOffset
  });

  addSocket('interior_socket', animGroup, [L.deckAreaX, L.velvetTopY + 0.010 * S, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('slot_1', animGroup, [L.crystalBayX, L.velvetTopY + 0.010 * S, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });
  addSocket('top_stack', lidOffset, [0, L.lidH + L.archH + L.bezelH, L.baseD * 0.5], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(animGroup, {
    name: 'col_tarot_box_body',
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