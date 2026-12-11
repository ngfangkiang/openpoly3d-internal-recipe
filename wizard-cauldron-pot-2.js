// Asset: wizard_cauldron_pot | Pack: dungeon_pack | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: static_diorama | Pivot: bottom-center
// Stylized cast-iron wizard cauldron with glowing arcane brew, hearth fire, and alchemy kit

export const meta = {
  id: 'wizard_cauldron_pot',
  name: 'Wizard Cauldron Pot',
  pack: 'dungeon_pack',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.72,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'crafting_station', 'light_source', 'customizable_colorway'],
  sceneTags: ['dungeon', 'wizard', 'cauldron', 'alchemy', 'potion', 'magic', 'crafting', 'fantasy'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Center of the bubbling arcane brew for ingredient drops or steam VFX',
    top_stack: 'Above the cauldron rim for floating runes or rising smoke emitters',
    slot_1: 'Floor-side alchemy slot next to the cauldron for extra flasks or herbs'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'emerald_witch',
      options: ['emerald_witch', 'arcane_amethyst', 'infernal_brass']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    potWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.82,
      min: 0.65,
      max: 1.05,
      step: 0.05
    },
    hasHearthBase: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasBrewingKit: {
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
      min: 0.7,
      max: 1.4,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Emerald Witch Cauldron',
      values: { colorway: 'emerald_witch', accentColor: '', potWidth: 0.82, hasHearthBase: true, hasBrewingKit: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Travel Kettle',
      values: { colorway: 'infernal_brass', accentColor: '', potWidth: 0.65, hasHearthBase: false, hasBrewingKit: false, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Grand Archmage Vat',
      values: { colorway: 'arcane_amethyst', accentColor: '', potWidth: 1.05, hasHearthBase: true, hasBrewingKit: true, nightMode: false, scale: 1.30 }
    },
    night_or_state: {
      label: 'Midnight Arcane Brew',
      values: { colorway: 'arcane_amethyst', accentColor: '#00E5FF', potWidth: 0.88, hasHearthBase: true, hasBrewingKit: true, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Hearthless Brass Kettle',
      values: { colorway: 'infernal_brass', accentColor: '#FF3B6B', potWidth: 0.95, hasHearthBase: false, hasBrewingKit: true, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'alchemy_potion_rack',
    'wizard_spellbook_pedestal',
    'bubbling_mortar_pestle',
    'hanging_iron_lantern'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, lodSeg, strictLayout,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeLatheProfile, makeTaperedTube,
    makeBeveledExtrude, makeSmoothBlob, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['emerald_witch', 'arcane_amethyst', 'infernal_brass'], 'emerald_witch');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const potWidth = clamp(options.potWidth, 0.65, 1.05, 0.82);
  const hasHearthBase = options.hasHearthBase !== undefined ? Boolean(options.hasHearthBase) : true;
  const hasBrewingKit = options.hasBrewingKit !== undefined ? Boolean(options.hasBrewingKit) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.7, 1.4, 1.0);

  setAppliedOptions({
    colorway, accentColor, potWidth, hasHearthBase, hasBrewingKit, nightMode, scale: scaleVal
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
    emerald_witch:   { iron: '#363D46', brass: '#D4A24C', stone: '#6E7682', wood: '#7C5130', leather: '#5A3628', brew: '#3BE86B', ember: '#FF8A24' },
    arcane_amethyst: { iron: '#2F3242', brass: '#C8B0D8', stone: '#63687A', wood: '#5E4234', leather: '#4B2E5C', brew: '#B94CFF', ember: '#FF5E99' },
    infernal_brass:  { iron: '#3D3532', brass: '#E09F3E', stone: '#5B5654', wood: '#694128', leather: '#7A2E28', brew: '#FF6B2B', ember: '#FF9E2C' }
  };
  const pal = PALETTES[colorway] || PALETTES.emerald_witch;
  const brewHex = resolveHex(accentColor, pal.brew);

  const S = scaleVal;
  const rBelly = potWidth * 0.5 * S;
  const rNeck = rBelly * 0.76;
  const rRim = rBelly * 0.89;
  const rInner = rNeck * 0.86;
  const potBotY = 0.16 * S;
  const potH = 0.56 * S;
  const bellyY = potBotY + potH * 0.44;
  const neckY = potBotY + potH * 0.84;
  const rimTopY = potBotY + potH;
  const liquidY = potBotY + potH * 0.79;
  const rHearth = rBelly * 1.18;
  const hearthPadH = 0.036 * S;
  const rLegFoot = rBelly * 0.82;
  const rFlask = 0.072 * S;

  const L = strictLayout({
    S, rBelly, rNeck, rRim, rInner, potBotY, potH, bellyY, neckY, rimTopY, liquidY,
    rHearth, hearthPadH, rLegFoot, rFlask, hasHearthBase, hasBrewingKit
  });

  const matIron = makeMat('mat_cauldron_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.34, metalness: 0.55, hdrMetalness: 0.86,
    microTexture: true, microKind: 'metal', weathering: roleProfile.weatheringPreset
  });
  const matBrass = makeMat('mat_cauldron_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.25, metalness: 0.58, hdrMetalness: 0.92,
    weathering: roleProfile.weatheringPreset
  });
  const matStone = makeMat('mat_hearth_stone', 'stone_mineral', {
    color: pal.stone, roughness: 0.88, metalness: 0.02,
    microTexture: true, microKind: 'stone', weathering: roleProfile.weatheringPreset
  });
  const matWood = makeMat('mat_alchemy_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.74, metalness: 0.03,
    microTexture: true, microKind: 'bark', weathering: roleProfile.weatheringPreset
  });
  const matLeather = makeMat('mat_grimoire_leather', 'cloth_accent', {
    color: pal.leather, roughness: 0.72, metalness: 0.04,
    microTexture: true, microKind: 'leather'
  });
  const matPages = makeMat('mat_grimoire_pages', 'primary_surface', {
    color: '#F2E5C8', roughness: 0.82, metalness: 0.0
  });
  const matCork = makeMat('mat_flask_cork', 'wood_natural', {
    color: '#B8895A', roughness: 0.84, metalness: 0.02,
    microTexture: true, microKind: 'cork'
  });
  const matGlass = makeMat('mat_flask_glass', 'glass_clear', {
    color: '#AEE6FF', roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.38, side: THREE.FrontSide, depthWrite: false
  });
  const matBrew = makeMat('mat_arcane_brew', 'emissive_core', {
    color: brewHex, roughness: 0.14, metalness: 0.08,
    emissive: brewHex, emissiveIntensity: nightMode ? 1.35 : 0.36,
    dayEmissive: brewHex, dayEmissiveIntensity: 0.36,
    nightEmissive: brewHex, nightEmissiveIntensity: 1.35,
    nightUseAccent: true
  });
  const matEmber = makeMat('mat_hearth_ember', 'emissive_core', {
    color: pal.ember, roughness: 0.42, metalness: 0.05,
    emissive: pal.ember, emissiveIntensity: nightMode ? 1.45 : 0.32,
    dayEmissive: pal.ember, dayEmissiveIntensity: 0.32,
    nightEmissive: pal.ember, nightEmissiveIntensity: 1.45
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.emerald_witch;
    const bHex = rHex(applied.accentColor, p.brew);
    if (matByName.mat_cauldron_iron) matByName.mat_cauldron_iron.color.set(p.iron);
    if (matByName.mat_cauldron_brass) matByName.mat_cauldron_brass.color.set(p.brass);
    if (matByName.mat_hearth_stone) matByName.mat_hearth_stone.color.set(p.stone);
    if (matByName.mat_alchemy_wood) matByName.mat_alchemy_wood.color.set(p.wood);
    if (matByName.mat_grimoire_leather) matByName.mat_grimoire_leather.color.set(p.leather);
    if (matByName.mat_arcane_brew) {
      matByName.mat_arcane_brew.color.set(bHex);
      setDayEmissive(matByName.mat_arcane_brew, bHex, 0.36);
      setNightEmissive(matByName.mat_arcane_brew, bHex, 1.35);
    }
    if (matByName.mat_hearth_ember) {
      matByName.mat_hearth_ember.color.set(p.ember);
      setDayEmissive(matByName.mat_hearth_ember, p.ember, 0.32);
      setNightEmissive(matByName.mat_hearth_ember, p.ember, 1.45);
    }
  });

  // 1. Primary Cauldron Vessel (watertight lathe with thick rolled rim & recessed interior cavity)
  const potProfile = [
    [0, L.potBotY],
    [L.rBelly * 0.42, L.potBotY + 0.012 * S],
    [L.rBelly * 0.78, L.potBotY + L.potH * 0.14],
    [L.rBelly * 0.98, L.potBotY + L.potH * 0.32],
    [L.rBelly, L.bellyY],
    [L.rBelly * 0.94, L.potBotY + L.potH * 0.62],
    [L.rNeck * 1.03, L.potBotY + L.potH * 0.76],
    [L.rNeck, L.neckY],
    [L.rRim * 0.97, L.potBotY + L.potH * 0.90],
    [L.rRim, L.potBotY + L.potH * 0.96],
    [L.rRim * 0.96, L.rimTopY],
    [L.rInner + 0.025 * S, L.rimTopY],
    [L.rInner, L.potBotY + L.potH * 0.94],
    [L.rInner * 0.98, L.liquidY - 0.045 * S],
    [0, L.liquidY - 0.045 * S]
  ];
  const potGeo = makeLatheProfile(potProfile, lodSeg(28, 16), null, 45);
  const potMesh = markNamedPart(makeMesh('cauldron_pot_body', potGeo, matIron));
  animGroup.add(potMesh);
  potGeo.dispose();

  // Equatorial riveted brass belly band
  const bandProfile = [
    [L.rBelly - 0.012 * S, L.bellyY - 0.032 * S],
    [L.rBelly + 0.014 * S, L.bellyY - 0.024 * S],
    [L.rBelly + 0.016 * S, L.bellyY + 0.024 * S],
    [L.rBelly - 0.012 * S, L.bellyY + 0.032 * S],
    [L.rBelly - 0.012 * S, L.bellyY - 0.032 * S]
  ];
  const bandGeo = bakeConvexEdgeHighlight(makeLatheProfile(bandProfile, lodSeg(28, 16), null, 35));
  const bandMesh = markNamedPart(makeMesh('cauldron_belly_band', bandGeo, matBrass));
  animGroup.add(bandMesh);
  bandGeo.dispose();

  const rivetGeo = new THREE.SphereGeometry(0.014 * S, 8, 6);
  const rivetCount = 12;
  for (let i = 0; i < rivetCount; i++) {
    const ang = (i / rivetCount) * Math.PI * 2 + Math.PI / 12;
    const rPos = L.rBelly + 0.014 * S;
    const rivet = makeMesh(`cauldron_rivet_${i + 1}`, rivetGeo, matBrass);
    rivet.position.set(Math.sin(ang) * rPos, L.bellyY, Math.cos(ang) * rPos);
    animGroup.add(rivet);
  }
  rivetGeo.dispose();

  // 2. Three Chunky Sculpted Tripod Legs (planted solidly on y = 0 at 60, 180, 300 deg)
  const legAngles = [Math.PI / 3, Math.PI, -Math.PI / 3];
  const clawGeo = makeSmoothBlob(0.056 * S, { wSeg: 10, hSeg: 8, amp: 0.09, freq: 2.8, scaleX: 1.15, scaleY: 0.72, scaleZ: 1.25, seed: 11 });
  for (let i = 0; i < legAngles.length; i++) {
    const ang = legAngles[i];
    const sx = Math.sin(ang);
    const cz = Math.cos(ang);
    const rTop = L.rBelly * 0.62;
    const rMid = L.rLegFoot * 0.98;
    const rFoot = L.rLegFoot;
    const legPts = [
      [sx * rTop, L.potBotY + 0.085 * S, cz * rTop],
      [sx * (rTop * 0.55 + rMid * 0.45), L.potBotY + 0.015 * S, cz * (rTop * 0.55 + rMid * 0.45)],
      [sx * rMid, 0.088 * S, cz * rMid],
      [sx * rFoot, 0.024 * S, cz * rFoot]
    ];
    const legGeo = makeTaperedTube(legPts, [0.052 * S, 0.044 * S, 0.036 * S, 0.042 * S], lodSeg(10, 6), lodSeg(10, 6));
    const legMesh = markNamedPart(makeMesh(`cauldron_leg_${i + 1}`, legGeo, matIron));
    animGroup.add(legMesh);
    legGeo.dispose();

    const paw = makeMesh(`cauldron_paw_${i + 1}`, clawGeo, matBrass);
    paw.position.set(sx * rFoot, 0.032 * S, cz * rFoot);
    paw.rotation.y = ang;
    animGroup.add(paw);
  }
  clawGeo.dispose();

  // 3. Twin Side Mounting Lugs & Hanging Iron Carry Rings (+/-X)
  const lugGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.088 * S, 0.084 * S, 0.014 * S, 2, 2.5));
  const ringGeo = new THREE.TorusGeometry(0.072 * S, 0.016 * S, lodSeg(10, 6), lodSeg(18, 12));
  for (const sx of [-1, 1]) {
    const sideTag = sx > 0 ? 'l' : 'r';
    const lug = markNamedPart(makeMesh(`cauldron_lug_${sideTag}`, lugGeo, matBrass));
    lug.position.set(sx * (L.rBelly * 0.90), L.potBotY + L.potH * 0.68, 0);
    lug.rotation.z = sx * 0.18;
    animGroup.add(lug);

    const ring = markNamedPart(makeMesh(`cauldron_ring_${sideTag}`, ringGeo, matIron));
    ring.rotation.y = Math.PI / 2;
    ring.rotation.x = sx * 0.34;
    ring.position.set(sx * (L.rBelly * 0.95 + 0.048 * S), L.potBotY + L.potH * 0.60, 0);
    animGroup.add(ring);
  }
  lugGeo.dispose();
  ringGeo.dispose();

  // 4. Front (+Z) & Back (-Z) Ornate Arcane Rune Medallions
  const medPts = [];
  for (let i = 0; i < 8; i++) {
    const a = (i / 8) * Math.PI * 2 + Math.PI / 8;
    const rad = 0.082 * S;
    medPts.push([Math.cos(a) * rad, Math.sin(a) * rad]);
  }
  const medGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(medPts, 0.028 * S, 0.008 * S, {
    axis: 'z', cornerRadius: 0.012 * S, bevelSegments: 2
  }));
  const matRuneDecal = makeCanvasDecal('mat_cauldron_rune_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#252A34';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#E6B84C';
    ctx2d.lineWidth = 10;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, w * 0.42, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.strokeStyle = brewHex;
    ctx2d.lineWidth = 8;
    ctx2d.beginPath();
    for (let k = 0; k < 6; k++) {
      const a1 = (k / 6) * Math.PI * 2 - Math.PI / 2;
      const a2 = ((k + 2) / 6) * Math.PI * 2 - Math.PI / 2;
      ctx2d.moveTo(w * 0.5 + Math.cos(a1) * w * 0.30, h * 0.5 + Math.sin(a1) * h * 0.30);
      ctx2d.lineTo(w * 0.5 + Math.cos(a2) * w * 0.30, h * 0.5 + Math.sin(a2) * h * 0.30);
    }
    ctx2d.stroke();
    ctx2d.fillStyle = brewHex;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, w * 0.08, 0, Math.PI * 2);
    ctx2d.fill();
  }, {
    width: 256, height: 256, clipCircle: true, roughness: 0.28, metalness: 0.25,
    dayEmissive: brewHex, dayEmissiveIntensity: 0.28,
    nightEmissive: brewHex, nightEmissiveIntensity: 1.25, nightUseAccent: true
  });

  for (const sz of [1, -1]) {
    const tag = sz > 0 ? 'front' : 'back';
    const med = markNamedPart(makeMesh(`cauldron_medallion_${tag}`, medGeo, matBrass));
    med.position.set(0, L.bellyY, sz * (L.rBelly + 0.006 * S));
    animGroup.add(med);

    mountSurfaceDecal(`cauldron_rune_decal_${tag}`, med, matRuneDecal, [0.125 * S, 0.125 * S], {
      face: sz > 0 ? '+z' : '-z',
      shape: 'circle',
      surfaceOffset: 0.0045 * S,
      parent: animGroup
    });
  }
  medGeo.dispose();

  // 5. Bubbling Arcane Brew Surface, Vortex Decal & core_pivot Bubbles
  const brewProfile = [
    [0, L.liquidY - 0.03 * S],
    [L.rInner * 0.99, L.liquidY - 0.03 * S],
    [L.rInner * 0.99, L.liquidY],
    [L.rInner * 0.65, L.liquidY + 0.014 * S],
    [0, L.liquidY + 0.020 * S]
  ];
  const brewGeo = makeLatheProfile(brewProfile, lodSeg(24, 14), null, 40);
  const brewMesh = markNamedPart(makeMesh('cauldron_brew_surface', brewGeo, matBrew, false));
  animGroup.add(brewMesh);
  brewGeo.dispose();

  const matVortexDecal = makeCanvasDecal('mat_brew_vortex_decal', (ctx2d, w, h) => {
    const grad = ctx2d.createRadialGradient(w * 0.5, h * 0.5, w * 0.05, w * 0.5, h * 0.5, w * 0.48);
    grad.addColorStop(0, '#FFFFFF');
    grad.addColorStop(0.45, brewHex);
    grad.addColorStop(1, '#102820');
    ctx2d.fillStyle = grad;
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = 'rgba(255,255,255,0.65)';
    ctx2d.lineWidth = 7;
    for (let arm = 0; arm < 3; arm++) {
      ctx2d.beginPath();
      const baseA = (arm / 3) * Math.PI * 2;
      for (let t = 0; t <= 24; t++) {
        const u = t / 24;
        const r = u * w * 0.40;
        const a = baseA + u * Math.PI * 1.9;
        const px = w * 0.5 + Math.cos(a) * r;
        const py = h * 0.5 + Math.sin(a) * r;
        if (t === 0) ctx2d.moveTo(px, py); else ctx2d.lineTo(px, py);
      }
      ctx2d.stroke();
    }
  }, {
    width: 256, height: 256, clipCircle: true, roughness: 0.12, metalness: 0.05,
    dayEmissive: brewHex, dayEmissiveIntensity: 0.35,
    nightEmissive: brewHex, nightEmissiveIntensity: 1.30, nightUseAccent: true
  });
  mountSurfaceDecal('cauldron_brew_vortex', brewMesh, matVortexDecal, [L.rInner * 1.72, L.rInner * 1.72], {
    face: '+y',
    shape: 'circle',
    surfaceOffset: 0.005 * S,
    parent: animGroup
  });

  const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.liquidY, 0], {
    role: 'energy_core',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-360, 360] },
    idleMotion: { spinRpm: 12, spinAxis: 'y', bobAmpMeters: 0.012, bobHz: 0.85 }
  }));

  const bubbleSpecs = [
    [0.00, 0.020, 0.00, 0.048, false],
    [0.10, 0.016, 0.07, 0.038, false],
    [-0.11, 0.015, 0.06, 0.042, false],
    [-0.06, 0.018, -0.10, 0.036, false],
    [0.09, 0.014, -0.08, 0.030, false],
    [0.03, 0.012, 0.13, 0.026, false],
    [-0.14, 0.012, -0.02, 0.024, false],
    [0.05, 0.115, 0.03, 0.028, true],
    [-0.06, 0.165, -0.04, 0.021, true]
  ];
  for (let i = 0; i < bubbleSpecs.length; i++) {
    const [bx, by, bz, br, isFloating] = bubbleSpecs[i];
    const bGeo = new THREE.SphereGeometry(br * S, 12, 10);
    const bubble = makeMesh(`brew_bubble_${i + 1}`, bGeo, matBrew, false);
    bubble.position.set(bx * S, by * S, bz * S);
    if (isFloating) bubble.userData.allowFloat = true;
    corePivot.add(bubble);
    bGeo.dispose();
  }

  // 6. Optional Stone Hearth Base, Cobblestone Ring, Crossed Logs & Embers
  if (L.hasHearthBase) {
    const padProfile = [
      [0, 0],
      [L.rHearth, 0],
      [L.rHearth * 0.96, L.hearthPadH],
      [0, L.hearthPadH]
    ];
    const padGeo = makeLatheProfile(padProfile, lodSeg(24, 14), null, 35);
    const padMesh = markNamedPart(makeMesh('hearth_ash_pad', padGeo, matStone));
    animGroup.add(padMesh);
    padGeo.dispose();

    const stoneCount = 9;
    for (let i = 0; i < stoneCount; i++) {
      const ang = (i / stoneCount) * Math.PI * 2 + 0.18;
      const rStone = L.rHearth * 0.88;
      const sGeo = bakeConvexEdgeHighlight(makeFaceted(makeSmoothBlob(0.072 * S, {
        wSeg: 8, hSeg: 6, amp: 0.16, freq: 2.6, scaleX: 1.25, scaleY: 0.68, scaleZ: 1.05, seed: 31 + i * 7
      })));
      const stone = makeMesh(`hearth_stone_${i + 1}`, sGeo, matStone);
      stone.position.set(Math.sin(ang) * rStone, L.hearthPadH + 0.028 * S, Math.cos(ang) * rStone);
      stone.rotation.set((rand() - 0.5) * 0.10, ang + (rand() - 0.5) * 0.25, (rand() - 0.5) * 0.10);
      animGroup.add(stone);
      sGeo.dispose();
    }

    for (let i = 0; i < 4; i++) {
      const ang = (i / 4) * Math.PI + 0.35;
      const len = L.rBelly * 0.72;
      const yLog = L.hearthPadH + 0.030 * S + (i % 2) * 0.026 * S;
      const logPts = [
        [Math.cos(ang) * -len, yLog, Math.sin(ang) * -len],
        [0, yLog + 0.012 * S, 0],
        [Math.cos(ang) * len, yLog, Math.sin(ang) * len]
      ];
      const logGeo = makeTaperedTube(logPts, [0.034 * S, 0.030 * S, 0.032 * S], 8, 8);
      const logMesh = makeMesh(`hearth_log_${i + 1}`, logGeo, matWood);
      animGroup.add(logMesh);
      logGeo.dispose();
    }

    const emberGeo = bakeConvexEdgeHighlight(makeFaceted(makeSmoothBlob(L.rBelly * 0.34, {
      wSeg: 10, hSeg: 8, amp: 0.22, freq: 3.4, scaleX: 1.12, scaleY: 0.42, scaleZ: 1.08, seed: 73
    })));
    const emberMesh = markNamedPart(makeMesh('hearth_ember_core', emberGeo, matEmber, false));
    emberMesh.position.set(0, L.hearthPadH + 0.042 * S, 0);
    animGroup.add(emberMesh);
    emberGeo.dispose();
  }

  // 7. Optional Brewing Kit: Stirring Ladle, Side Potion Flask & Arcane Spellbook
  if (L.hasBrewingKit) {
    const ladlePivot = markNamedPart(mountPivotAtLocal('ladle_pivot', animGroup, [0, L.liquidY, 0], {
      role: 'stir_ladle',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['y'],
      limitsDeg: { y: [-45, 45] }
    }));
    const ladleOffset = makeOffsetGroup(ladlePivot, 'ladle_rest_offset', { rot: [0, 0.58, 0] });

    const ladlePts = [
      [-0.06 * S, -0.05 * S, 0.0],
      [0.08 * S, 0.09 * S, 0.0],
      [0.21 * S, 0.24 * S, 0.0],
      [0.32 * S, 0.37 * S, 0.0]
    ];
    const ladleGeo = makeTaperedTube(ladlePts, [0.022 * S, 0.020 * S, 0.024 * S, 0.030 * S], 10, 8);
    const ladleShaft = markNamedPart(makeMesh('alchemy_ladle_shaft', ladleGeo, matWood));
    ladleOffset.add(ladleShaft);
    ladleGeo.dispose();

    const finialGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.034 * S, 0)));
    const finial = makeMesh('alchemy_ladle_finial', finialGeo, matBrass);
    finial.position.set(0.33 * S, 0.38 * S, 0);
    ladleOffset.add(finial);
    finialGeo.dispose();

    // Corked Potion Flask (spaced cleanly outside cauldron & hearth radius)
    const flaskDist = (L.hasHearthBase ? L.rHearth : L.rBelly) + L.rFlask + 0.045 * S;
    const flaskAng = 0.62;
    const fx = Math.sin(flaskAng) * flaskDist;
    const fz = Math.cos(flaskAng) * flaskDist;

    const flaskOuterPts = [
      [0, 0],
      [L.rFlask * 0.72, 0],
      [L.rFlask, 0.055 * S],
      [L.rFlask * 0.92, 0.115 * S],
      [L.rFlask * 0.36, 0.155 * S],
      [L.rFlask * 0.34, 0.205 * S],
      [L.rFlask * 0.44, 0.220 * S],
      [0, 0.220 * S]
    ];
    const flaskGeo = makeLatheProfile(flaskOuterPts, lodSeg(18, 12), null, 45);
    const flaskMesh = markNamedPart(makeMesh('side_potion_flask', flaskGeo, matGlass, false));
    flaskMesh.position.set(fx, 0, fz);
    animGroup.add(flaskMesh);
    flaskGeo.dispose();

    const flaskLiqPts = [
      [0, 0.012 * S],
      [L.rFlask * 0.65, 0.012 * S],
      [L.rFlask * 0.88, 0.055 * S],
      [L.rFlask * 0.80, 0.105 * S],
      [0, 0.108 * S]
    ];
    const flaskLiqGeo = makeLatheProfile(flaskLiqPts, lodSeg(16, 10), null, 40);
    const flaskLiq = makeMesh('side_potion_liquid', flaskLiqGeo, matBrew, false);
    flaskLiq.position.set(fx, 0, fz);
    animGroup.add(flaskLiq);
    flaskLiqGeo.dispose();

    const corkPts = [
      [0, 0.195 * S],
      [L.rFlask * 0.28, 0.195 * S],
      [L.rFlask * 0.36, 0.250 * S],
      [0, 0.250 * S]
    ];
    const corkGeo = makeLatheProfile(corkPts, 10, null, 35);
    const corkMesh = makeMesh('side_potion_cork', corkGeo, matCork);
    corkMesh.position.set(fx, 0, fz);
    animGroup.add(corkMesh);
    corkGeo.dispose();

    // Arcane Grimoire Spellbook (spaced cleanly on opposite front-left side)
    const bookW = 0.22 * S;
    const bookH = 0.068 * S;
    const bookD = 0.28 * S;
    const bookDist = (L.hasHearthBase ? L.rHearth : L.rBelly) + bookD * 0.55 + 0.055 * S;
    const bookAng = -0.68;
    const bx = Math.sin(bookAng) * bookDist;
    const bz = Math.cos(bookAng) * bookDist;

    const bookCoverGeo = bakeConvexEdgeHighlight(makeRoundedBox(bookW, bookH, bookD, 0.012 * S, 2, 2.5));
    const bookCover = markNamedPart(makeMesh('side_grimoire_book', bookCoverGeo, matLeather));
    bookCover.position.set(bx, bookH * 0.5, bz);
    bookCover.rotation.y = 0.42;
    animGroup.add(bookCover);
    bookCoverGeo.dispose();

    const pagesGeo = makeRoundedBox(bookW - 0.018 * S, bookH * 0.66, bookD - 0.022 * S, 0.006 * S, 1, 2.8);
    const pagesMesh = makeMesh('side_grimoire_pages', pagesGeo, matPages);
    pagesMesh.position.set(0.008 * S, 0, 0);
    bookCover.add(pagesMesh);
    pagesGeo.dispose();

    const claspGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.024 * S, bookH + 0.008 * S, 0.036 * S, 0.005 * S, 1, 3.0));
    const clasp = makeMesh('side_grimoire_clasp', claspGeo, matBrass);
    clasp.position.set(bookW * 0.48, 0, 0);
    bookCover.add(clasp);
    claspGeo.dispose();

    const matBookDecal = makeCanvasDecal('mat_grimoire_decal', (ctx2d, w, h) => {
      ctx2d.fillStyle = '#3B2318';
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.strokeStyle = '#D4A24C';
      ctx2d.lineWidth = 10;
      ctx2d.strokeRect(14, 14, w - 28, h - 28);
      ctx2d.strokeStyle = brewHex;
      ctx2d.lineWidth = 8;
      ctx2d.beginPath();
      ctx2d.arc(w * 0.5, h * 0.5, w * 0.24, 0, Math.PI * 2);
      ctx2d.stroke();
      ctx2d.fillStyle = '#F2D070';
      ctx2d.beginPath();
      ctx2d.arc(w * 0.5, h * 0.5, w * 0.07, 0, Math.PI * 2);
      ctx2d.fill();
    }, { width: 256, height: 256, roughness: 0.42, metalness: 0.25 });
    mountSurfaceDecal('side_grimoire_cover_decal', bookCover, matBookDecal, [bookW * 0.78, bookD * 0.78], {
      face: '+y',
      shape: 'rect',
      surfaceOffset: 0.0045 * S,
      parent: bookCover
    });
  }

  // 8. Standard Sockets & Physics Collider
  addSocket('interior_socket', animGroup, [0, L.liquidY + 0.035 * S, 0], [0, 0, 0], {
    accepts: ['pickup', 'vfx_status']
  });
  addSocket('top_stack', animGroup, [0, L.rimTopY + 0.02 * S, 0], [0, 0, 0], {
    accepts: ['vfx_status', 'prop_small']
  });
  addSocket('slot_1', animGroup, [L.rHearth + 0.14 * S, 0.01 * S, L.rHearth * 0.55], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });

  addAutoCollider(animGroup, {
    name: 'col_cauldron_assembly',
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