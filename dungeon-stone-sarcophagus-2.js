// Asset: dungeon_stone_sarcophagus | Pack: dungeon_pack | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: hinge_mechanism | Pivot: bottom-center

export const meta = {
  id: 'dungeon_stone_sarcophagus',
  name: 'Dungeon Stone Sarcophagus',
  pack: 'dungeon_pack',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 1.25,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_container', 'loot_source', 'customizable_colorway'],
  sceneTags: ['dungeon', 'sarcophagus', 'tomb', 'crypt', 'stone', 'prop', 'fantasy', 'loot'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside sarcophagus burial chamber for relic pickups or curse VFX',
    top_stack: 'Top center of closed stone lid for stacking ritual candles or offerings',
    slot_1: 'Front plinth offering ledge for placing ritual vessels or keys'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'mossy_crypt',
      options: ['mossy_crypt', 'obsidian_rune', 'sandstone_tomb']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    tombLength: {
      type: 'number',
      group: 'proportion',
      default: 2.05,
      min: 1.70,
      max: 2.45,
      step: 0.05
    },
    hasRelicInterior: {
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
      values: { colorway: 'mossy_crypt', accentColor: '', tombLength: 2.05, hasRelicInterior: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Empty Tomb',
      values: { colorway: 'sandstone_tomb', accentColor: '', tombLength: 1.70, hasRelicInterior: false, openAmount: 0.0, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Grand Obsidian Vault',
      values: { colorway: 'obsidian_rune', accentColor: '', tombLength: 2.40, hasRelicInterior: true, openAmount: 0.6, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Awakened Soul Tomb',
      values: { colorway: 'obsidian_rune', accentColor: '#00E5FF', tombLength: 2.10, hasRelicInterior: true, openAmount: 0.5, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Unsealed Sandstone Bier',
      values: { colorway: 'sandstone_tomb', accentColor: '#FF9E2C', tombLength: 2.25, hasRelicInterior: false, openAmount: 0.3, nightMode: false, scale: 0.95 }
    }
  },
  relatedAssets: [
    'dungeon_ritual_brazier',
    'crypt_stone_pedestal',
    'ancient_relic_chalice',
    'iron_dungeon_candelabra'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeVaultedChestBox,
    makeBeveledExtrude, makeLatheProfile, makeDiamondBlade, makeSmoothBlob,
    makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['mossy_crypt', 'obsidian_rune', 'sandstone_tomb'], 'mossy_crypt');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const tombLength = clamp(options.tombLength, 1.70, 2.45, 2.05);
  const hasRelicInterior = options.hasRelicInterior !== undefined ? Boolean(options.hasRelicInterior) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, tombLength, hasRelicInterior, openAmount, nightMode, scale: scaleVal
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
    mossy_crypt: {
      stone: '#737B84',
      trimStone: '#5B646D',
      bronze: '#B88D4A',
      iron: '#3A414A',
      shroud: '#7B2D3A',
      gold: '#E5B84B',
      rune: '#38E8B0'
    },
    obsidian_rune: {
      stone: '#3D424D',
      trimStone: '#2B303A',
      bronze: '#8F9AA8',
      iron: '#242932',
      shroud: '#3A2E5C',
      gold: '#D9A74A',
      rune: '#00E5FF'
    },
    sandstone_tomb: {
      stone: '#C8A87A',
      trimStone: '#A68356',
      bronze: '#D4A24C',
      iron: '#4E4136',
      shroud: '#8E352B',
      gold: '#F2C14E',
      rune: '#FF9E2C'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.mossy_crypt;
  const runeHex = resolveHex(accentColor, pal.rune);

  const S = scaleVal;
  const baseW = tombLength * S;
  const baseD = 0.92 * S;
  const baseH = 0.50 * S;
  const wallThick = 0.095 * S;
  const plinthLowerW = baseW + 0.34 * S;
  const plinthLowerD = baseD + 0.34 * S;
  const plinthLowerH = 0.11 * S;
  const plinthUpperW = baseW + 0.16 * S;
  const plinthUpperD = baseD + 0.16 * S;
  const plinthUpperH = 0.09 * S;
  const plinthTopY = plinthLowerH + plinthUpperH - 0.006 * S;
  const baseCenterY = plinthTopY + baseH * 0.5 - 0.008 * S;
  const cavityFloorY = plinthTopY + baseH * 0.26 - 0.008 * S;
  const lidHingeY = plinthTopY + baseH - 0.008 * S;
  const lidHingeZ = -baseD * 0.5;
  const lidH = 0.14 * S;
  const archH = 0.13 * S;
  const lidW = baseW + 0.04 * S;
  const lidD = baseD + 0.04 * S;

  const L = strictLayout({
    S, baseW, baseD, baseH, wallThick,
    plinthLowerW, plinthLowerD, plinthLowerH,
    plinthUpperW, plinthUpperD, plinthUpperH, plinthTopY,
    baseCenterY, cavityFloorY, lidHingeY, lidHingeZ,
    lidH, archH, lidW, lidD
  });

  const matStone = makeMat('mat_tomb_stone', 'stone_mineral', {
    color: pal.stone,
    roughness: 0.88,
    metalness: 0.02,
    microTexture: true,
    microKind: 'stone',
    weathering: roleProfile.weatheringPreset
  });
  const matTrimStone = makeMat('mat_tomb_trim_stone', 'secondary_trim', {
    color: pal.trimStone,
    roughness: 0.80,
    metalness: 0.04,
    microTexture: true,
    microKind: 'stone',
    weathering: roleProfile.weatheringPreset
  });
  const matBronze = makeMat('mat_tomb_bronze', 'metal_hardware', {
    color: pal.bronze,
    roughness: 0.28,
    metalness: 0.56,
    hdrMetalness: 0.88
  });
  const matIron = makeMat('mat_tomb_iron', 'metal_hardware', {
    color: pal.iron,
    roughness: 0.34,
    metalness: 0.54,
    hdrMetalness: 0.84
  });
  const matShroud = makeMat('mat_tomb_shroud', 'cloth_accent', {
    color: pal.shroud,
    roughness: 0.82,
    metalness: 0.02,
    microTexture: true,
    microKind: 'cloth_fold'
  });
  const matGold = makeMat('mat_tomb_gold', 'metal_hardware', {
    color: pal.gold,
    roughness: 0.22,
    metalness: 0.58,
    hdrMetalness: 0.92
  });
  const matRune = makeMat('mat_tomb_rune', 'emissive_core', {
    color: runeHex,
    roughness: 0.12,
    metalness: 0.15,
    emissive: runeHex,
    emissiveIntensity: nightMode ? 1.45 : 0.22,
    dayEmissive: runeHex,
    dayEmissiveIntensity: 0.22,
    nightEmissive: runeHex,
    nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  const matRuneFrieze = makeCanvasDecal('mat_tomb_rune_frieze', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.fillStyle = 'rgba(28, 32, 38, 0.82)';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#C8A87A';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.strokeStyle = runeHex;
    ctx2d.lineWidth = 5;
    ctx2d.lineCap = 'round';
    ctx2d.lineJoin = 'round';
    const slots = 7;
    const stepX = (w - 64) / slots;
    for (let i = 0; i < slots; i++) {
      const cx = 32 + stepX * (i + 0.5);
      const cy = h * 0.5;
      ctx2d.beginPath();
      ctx2d.moveTo(cx, cy - 26);
      ctx2d.lineTo(cx, cy + 26);
      if (i % 3 === 0) {
        ctx2d.moveTo(cx - 14, cy - 10);
        ctx2d.lineTo(cx, cy - 24);
        ctx2d.lineTo(cx + 14, cy - 10);
        ctx2d.moveTo(cx - 12, cy + 12);
        ctx2d.lineTo(cx + 12, cy + 12);
      } else if (i % 3 === 1) {
        ctx2d.moveTo(cx - 14, cy);
        ctx2d.lineTo(cx, cy - 18);
        ctx2d.lineTo(cx + 14, cy);
        ctx2d.lineTo(cx, cy + 18);
        ctx2d.closePath();
      } else {
        ctx2d.moveTo(cx - 13, cy - 18);
        ctx2d.lineTo(cx + 13, cy - 4);
        ctx2d.lineTo(cx - 13, cy + 14);
      }
      ctx2d.stroke();
    }
  }, {
    width: 512,
    height: 128,
    roughness: 0.48,
    metalness: 0.12,
    dayEmissive: runeHex,
    dayEmissiveIntensity: 0.14,
    nightEmissive: runeHex,
    nightEmissiveIntensity: 0.95,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.mossy_crypt;
    const rColor = rHex(applied.accentColor, p.rune);
    if (matByName.mat_tomb_stone) matByName.mat_tomb_stone.color.set(p.stone);
    if (matByName.mat_tomb_trim_stone) matByName.mat_tomb_trim_stone.color.set(p.trimStone);
    if (matByName.mat_tomb_bronze) matByName.mat_tomb_bronze.color.set(p.bronze);
    if (matByName.mat_tomb_iron) matByName.mat_tomb_iron.color.set(p.iron);
    if (matByName.mat_tomb_shroud) matByName.mat_tomb_shroud.color.set(p.shroud);
    if (matByName.mat_tomb_gold) matByName.mat_tomb_gold.color.set(p.gold);
    if (matByName.mat_tomb_rune) {
      matByName.mat_tomb_rune.color.set(rColor);
      setDayEmissive(matByName.mat_tomb_rune, rColor, 0.22);
      setNightEmissive(matByName.mat_tomb_rune, rColor, 1.45);
    }
    if (matByName.mat_tomb_rune_frieze) {
      setDayEmissive(matByName.mat_tomb_rune_frieze, rColor, 0.14);
      setNightEmissive(matByName.mat_tomb_rune_frieze, rColor, 0.95);
    }
  });

  // --- Primary Massing: Stepped Stone Plinth + Hollow Sarcophagus Basin ---
  const plinthLowerGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.plinthLowerW, L.plinthLowerH, L.plinthLowerD, 0.024 * S, 2, 2.6, 0.97));
  const plinthLower = markNamedPart(makeMesh('tomb_plinth_lower', plinthLowerGeo, matTrimStone));
  plinthLower.position.set(0, L.plinthLowerH * 0.5, 0);
  animGroup.add(plinthLower);
  plinthLowerGeo.dispose();

  const plinthUpperGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.plinthUpperW, L.plinthUpperH, L.plinthUpperD, 0.020 * S, 2, 2.5, 0.96));
  const plinthUpper = markNamedPart(makeMesh('tomb_plinth_upper', plinthUpperGeo, matStone));
  plinthUpper.position.set(0, L.plinthLowerH + L.plinthUpperH * 0.5 - 0.006 * S, 0);
  animGroup.add(plinthUpper);
  plinthUpperGeo.dispose();

  const basinGeo = makeRecessedPanel(L.baseW, L.baseH, L.baseD, L.wallThick, L.baseH * 0.74, 0.020 * S, { upAxis: '+y' });
  const basinMesh = markNamedPart(makeMesh('sarcophagus_basin', basinGeo, matStone));
  basinMesh.position.set(0, L.baseCenterY, 0);
  animGroup.add(basinMesh);
  basinGeo.dispose();

  // --- Secondary Structure: Corner Pilasters, Relief Buttresses, Rear Hinges ---
  const cornerPilasterGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.115 * S, L.baseH - 0.024 * S, 0.115 * S, 0.018 * S, 2, 2.6, 0.94));
  const cornerCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.142 * S, 0.052 * S, 0.142 * S, 0.012 * S, 1, 2.8));
  const cornerFootGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.146 * S, 0.062 * S, 0.146 * S, 0.012 * S, 1, 2.8));

  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const px = sx * (L.baseW * 0.5 - 0.028 * S);
      const pz = sz * (L.baseD * 0.5 - 0.028 * S);
      const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;

      const pilaster = makeMesh(`tomb_corner_pilaster_${tag}`, cornerPilasterGeo, matTrimStone);
      pilaster.position.set(px, L.baseCenterY - 0.004 * S, pz);
      animGroup.add(pilaster);

      const cap = makeMesh(`tomb_corner_cap_${tag}`, cornerCapGeo, matTrimStone);
      cap.position.set(px, L.lidHingeY - 0.044 * S, pz);
      animGroup.add(cap);

      const foot = makeMesh(`tomb_corner_foot_${tag}`, cornerFootGeo, matTrimStone);
      foot.position.set(px, L.plinthTopY + 0.026 * S, pz);
      animGroup.add(foot);
    }
  }
  cornerPilasterGeo.dispose();
  cornerCapGeo.dispose();
  cornerFootGeo.dispose();

  const ribGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.078 * S, L.baseH * 0.78, 0.048 * S, 0.012 * S, 1, 2.8, 0.94));
  for (const sz of [-1, 1]) {
    for (const [idx, fx] of [-0.30, 0.30].entries()) {
      const rib = makeMesh(`tomb_rib_${sz > 0 ? 'f' : 'b'}_${idx + 1}`, ribGeo, matTrimStone);
      rib.position.set(fx * L.baseW, L.baseCenterY, sz * (L.baseD * 0.5 + 0.012 * S));
      animGroup.add(rib);
    }
  }
  ribGeo.dispose();

  // Rear forged iron hinge knuckles on -Z
  const hingeStrapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.092 * S, 0.16 * S, 0.028 * S, 0.008 * S, 1, 2.8));
  const rPin = 0.022 * S;
  const hingePinGeo = new THREE.CylinderGeometry(rPin, rPin, 0.125 * S, 10);
  for (const [hIdx, hx] of [-L.baseW * 0.30, L.baseW * 0.30].entries()) {
    const strap = makeMesh(`tomb_rear_hinge_strap_${hIdx + 1}`, hingeStrapGeo, matIron);
    strap.position.set(hx, L.lidHingeY - 0.075 * S, L.lidHingeZ - 0.014 * S);
    animGroup.add(strap);

    const pin = makeMesh(`tomb_rear_hinge_pin_${hIdx + 1}`, hingePinGeo, matIron);
    pin.rotation.z = Math.PI * 0.5;
    pin.position.set(hx, L.lidHingeY, L.lidHingeZ - 0.016 * S);
    animGroup.add(pin);
  }
  hingeStrapGeo.dispose();
  hingePinGeo.dispose();

  // Bronze pull-ring escutcheons on front (+Z) & both ends (±X)
  const escGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.055 * S, 0.055 * S], [0.055 * S, 0.055 * S], [0.044 * S, -0.048 * S], [0, -0.075 * S], [-0.044 * S, -0.048 * S]],
    0.022 * S, 0.006 * S, { axis: 'z', cornerRadius: 0.008 * S, bevelSegments: 1 }
  ));
  const rRing = 0.046 * S;
  const ringGeo = new THREE.TorusGeometry(rRing, 0.011 * S, 8, 14);

  for (const [idx, fx] of [-0.30, 0.30].entries()) {
    const esc = makeMesh(`tomb_front_escutcheon_${idx + 1}`, escGeo, matBronze);
    esc.position.set(fx * L.baseW, L.baseCenterY + 0.01 * S, L.baseD * 0.5 + 0.028 * S);
    animGroup.add(esc);

    const ring = makeMesh(`tomb_front_ring_${idx + 1}`, ringGeo, matIron);
    ring.position.set(fx * L.baseW, L.baseCenterY - 0.028 * S, L.baseD * 0.5 + 0.044 * S);
    ring.rotation.x = 0.14;
    animGroup.add(ring);
  }
  for (const sx of [-1, 1]) {
    const endEsc = makeMesh(`tomb_end_escutcheon_${sx > 0 ? 'l' : 'r'}`, escGeo, matBronze);
    endEsc.rotation.y = sx * Math.PI * 0.5;
    endEsc.position.set(sx * (L.baseW * 0.5 + 0.008 * S), L.baseCenterY + 0.01 * S, 0);
    animGroup.add(endEsc);

    const endRing = makeMesh(`tomb_end_ring_${sx > 0 ? 'l' : 'r'}`, ringGeo, matIron);
    endRing.rotation.y = sx * Math.PI * 0.5;
    endRing.position.set(sx * (L.baseW * 0.5 + 0.026 * S), L.baseCenterY - 0.026 * S, 0);
    animGroup.add(endRing);
  }
  escGeo.dispose();
  ringGeo.dispose();

  // Front carved rune frieze decal (mounted on unobstructed center bay of basinMesh)
  mountSurfaceDecal('tomb_front_rune_frieze', basinMesh, matRuneFrieze, [L.baseW * 0.44, L.baseH * 0.42], {
    face: '+z',
    offsetUV: [0, -0.02 * S],
    surfaceOffset: 0.0055 * S,
    parent: animGroup
  });

  // Asymmetric front plinth ritual details (incense bowl on +X, weathered offering stone on -X)
  const bowlProfile = [
    [0, 0], [0.055 * S, 0], [0.042 * S, 0.024 * S], [0.072 * S, 0.068 * S],
    [0.082 * S, 0.092 * S], [0.066 * S, 0.095 * S], [0.052 * S, 0.062 * S], [0, 0.055 * S]
  ];
  const bowlGeo = makeLatheProfile(bowlProfile, 14);
  const ritualBowl = markNamedPart(makeMesh('tomb_offering_bowl', bowlGeo, matBronze));
  ritualBowl.position.set(L.baseW * 0.34, L.plinthLowerH - 0.004 * S, L.plinthUpperD * 0.5 + 0.022 * S);
  animGroup.add(ritualBowl);
  bowlGeo.dispose();

  const emberGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.032 * S, 0)));
  const ritualEmber = makeMesh('tomb_offering_ember', emberGeo, matRune, false);
  ritualEmber.position.set(L.baseW * 0.34, L.plinthLowerH + 0.076 * S, L.plinthUpperD * 0.5 + 0.022 * S);
  ritualEmber.scale.set(1.15, 0.72, 1.15);
  animGroup.add(ritualEmber);
  emberGeo.dispose();

  const waxGeo = makeRoundedBox(0.11 * S, 0.044 * S, 0.082 * S, 0.010 * S, 1, 2.4);
  const offeringTablet = makeMesh('tomb_offering_tablet', waxGeo, matTrimStone);
  offeringTablet.position.set(-L.baseW * 0.32, L.plinthLowerH + 0.018 * S, L.plinthUpperD * 0.5 + 0.020 * S);
  offeringTablet.rotation.y = (rand() - 0.5) * 0.14;
  animGroup.add(offeringTablet);
  waxGeo.dispose();

  // --- Interior Burial Chamber (Shroud + Optional Ancient Relic Hoard) ---
  const innerW = L.baseW - L.wallThick * 2 - 0.03 * S;
  const innerD = L.baseD - L.wallThick * 2 - 0.03 * S;
  const shroudGeo = makeRoundedBox(innerW, 0.055 * S, innerD, 0.020 * S, 2, 2.2);
  const shroudMesh = markNamedPart(makeMesh('tomb_burial_shroud', shroudGeo, matShroud));
  shroudMesh.position.set(0, L.cavityFloorY + 0.022 * S, 0);
  animGroup.add(shroudMesh);
  shroudGeo.dispose();

  const pillowGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 0.072 * S, innerD * 0.62, 0.024 * S, 2, 2.3));
  const pillowMesh = makeMesh('tomb_headrest_pillow', pillowGeo, matTrimStone);
  pillowMesh.position.set(-innerW * 0.36, L.cavityFloorY + 0.068 * S, 0);
  animGroup.add(pillowMesh);
  pillowGeo.dispose();

  if (hasRelicInterior) {
    // Energy core pivot for floating soul crystal cradle
    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.cavityFloorY + 0.165 * S, 0], {
      role: 'energy_core',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['y'],
      limitsDeg: { y: [-360, 360] },
      idleMotion: { spinRpm: 12, spinAxis: 'y', bobAmpMeters: 0.014 * S, bobHz: 0.85 }
    }));

    const crystalGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.088 * S, 0)));
    const soulCrystal = markNamedPart(makeMesh('tomb_soul_crystal', crystalGeo, matRune, false));
    soulCrystal.scale.set(0.85, 1.38, 0.85);
    corePivot.add(soulCrystal);
    crystalGeo.dispose();

    const cradleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.18 * S, 0.048 * S, 0.18 * S, 0.014 * S, 1, 2.6));
    const crystalCradle = makeMesh('tomb_crystal_cradle', cradleGeo, matBronze);
    crystalCradle.position.set(0, L.cavityFloorY + 0.064 * S, 0);
    animGroup.add(crystalCradle);
    cradleGeo.dispose();

    // Ancient gold crown resting on stone pillow
    const crownBandGeo = new THREE.TorusGeometry(0.078 * S, 0.014 * S, 8, 16);
    const crownBand = markNamedPart(makeMesh('tomb_relic_crown', crownBandGeo, matGold));
    crownBand.rotation.x = Math.PI * 0.5;
    crownBand.position.set(-innerW * 0.36, L.cavityFloorY + 0.118 * S, 0);
    animGroup.add(crownBand);
    crownBandGeo.dispose();

    const spikeGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.ConeGeometry(0.016 * S, 0.048 * S, 5)));
    for (let i = 0; i < 6; i++) {
      const ang = (i / 6) * Math.PI * 2;
      const spike = makeMesh(`tomb_crown_spike_${i + 1}`, spikeGeo, matGold);
      spike.position.set(
        -innerW * 0.36 + Math.cos(ang) * 0.076 * S,
        L.cavityFloorY + 0.146 * S,
        Math.sin(ang) * 0.076 * S
      );
      animGroup.add(spike);
    }
    spikeGeo.dispose();

    // Relic goblet & coin mound at +X foot end
    const chaliceProfile = [
      [0, 0], [0.052 * S, 0], [0.022 * S, 0.022 * S], [0.016 * S, 0.078 * S],
      [0.058 * S, 0.115 * S], [0.064 * S, 0.155 * S], [0.048 * S, 0.155 * S], [0.036 * S, 0.105 * S], [0, 0.095 * S]
    ];
    const chaliceGeo = makeLatheProfile(chaliceProfile, 14);
    const relicChalice = markNamedPart(makeMesh('tomb_relic_chalice', chaliceGeo, matGold));
    relicChalice.position.set(innerW * 0.30, L.cavityFloorY + 0.045 * S, -0.08 * S);
    animGroup.add(relicChalice);
    chaliceGeo.dispose();

    const hoardGeo = makeSmoothBlob(0.14 * S, {
      wSeg: 12, hSeg: 8, amp: 0.09, freq: 3.2, scaleX: 1.35, scaleY: 0.42, scaleZ: 0.92, seed: 19
    });
    const coinHoard = makeMesh('tomb_coin_hoard', hoardGeo, matGold);
    coinHoard.position.set(innerW * 0.24, L.cavityFloorY + 0.055 * S, 0.12 * S);
    animGroup.add(coinHoard);
    hoardGeo.dispose();
  }

  // --- Articulated Hollow Vaulted Stone Lid (Zeroed Rest Pose + Offset Sink) ---
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.lidHingeY, L.lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-95, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.25, 0, 0] });

  const lidGeo = makeVaultedChestBox(L.lidW, L.lidW * 0.94, L.lidH, L.lidD, L.lidD * 0.94, L.archH, {
    hollow: true,
    wallThickness: 0.042 * S
  });
  const lidMesh = markNamedPart(makeMesh('sarcophagus_lid', lidGeo, matStone));
  lidMesh.position.set(0, L.lidH * 0.5, L.baseD * 0.5);
  lidOffset.add(lidMesh);
  lidGeo.dispose();

  // Hollow forged iron reinforcement bands across the vaulted lid
  const lidBandGeo = bakeConvexEdgeHighlight(makeVaultedChestBox(
    0.086 * S, 0.090 * S, L.lidH + 0.016 * S, L.lidD + 0.026 * S, L.lidD * 0.94 + 0.028 * S, L.archH + 0.014 * S,
    { hollow: true, wallThickness: 0.028 * S }
  ));
  for (const [bIdx, bx] of [-L.baseW * 0.30, L.baseW * 0.30].entries()) {
    const band = makeMesh(`tomb_lid_band_${bIdx + 1}`, lidBandGeo, matIron);
    band.position.set(bx, L.lidH * 0.5, L.baseD * 0.5);
    lidOffset.add(band);
  }
  lidBandGeo.dispose();

  // Chunky bronze studs along lid bands
  const rStud = 0.017 * S;
  const studGeo = new THREE.SphereGeometry(rStud, 8, 6);
  for (const [bIdx, bx] of [-L.baseW * 0.30, L.baseW * 0.30].entries()) {
    for (const [sIdx, sz] of [0.06 * S, L.baseD - 0.06 * S].entries()) {
      const stud = makeMesh(`tomb_lid_stud_${bIdx + 1}_${sIdx + 1}`, studGeo, matBronze);
      stud.position.set(bx, L.lidH * 0.72, sz);
      lidOffset.add(stud);
    }
  }
  studGeo.dispose();

  // Top-down hero focal: Raised carved stone effigy slab + sculpted ceremonial sword + arcane seal gem
  const effigySlabGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.baseW * 0.76, 0.068 * S, L.baseD * 0.44, 0.016 * S, 2, 2.5, 0.90));
  const effigySlab = markNamedPart(makeMesh('tomb_lid_effigy_slab', effigySlabGeo, matTrimStone));
  effigySlab.position.set(0, L.lidH + L.archH - 0.014 * S, L.baseD * 0.5);
  lidOffset.add(effigySlab);
  effigySlabGeo.dispose();

  const slabTopY = L.lidH + L.archH + 0.018 * S;
  const bladeLen = L.baseW * 0.44;
  const effigyBladeGeo = bakeConvexEdgeHighlight(makeDiamondBlade(bladeLen, 0.072 * S, 0.088 * S, 0.026 * S, 0.16));
  const effigyBlade = markNamedPart(makeMesh('tomb_effigy_blade', effigyBladeGeo, matBronze));
  effigyBlade.rotation.z = -Math.PI * 0.5;
  effigyBlade.rotation.x = Math.PI * 0.5;
  effigyBlade.position.set(-L.baseW * 0.12, slabTopY + 0.014 * S, L.baseD * 0.5);
  lidOffset.add(effigyBlade);
  effigyBladeGeo.dispose();

  const guardGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.036 * S, 0.28 * S, 0.010 * S, 1, 2.8));
  const effigyGuard = makeMesh('tomb_effigy_guard', guardGeo, matBronze);
  effigyGuard.position.set(-L.baseW * 0.14, slabTopY + 0.018 * S, L.baseD * 0.5);
  lidOffset.add(effigyGuard);
  guardGeo.dispose();

  const hiltGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.18 * S, 0.032 * S, 0.044 * S, 0.010 * S, 1, 2.6));
  const effigyHilt = makeMesh('tomb_effigy_hilt', hiltGeo, matIron);
  effigyHilt.position.set(-L.baseW * 0.14 - 0.11 * S, slabTopY + 0.016 * S, L.baseD * 0.5);
  lidOffset.add(effigyHilt);
  hiltGeo.dispose();

  const pommelGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.038 * S, 0)));
  const effigyPommel = makeMesh('tomb_effigy_pommel', pommelGeo, matBronze);
  effigyPommel.position.set(-L.baseW * 0.14 - 0.21 * S, slabTopY + 0.018 * S, L.baseD * 0.5);
  lidOffset.add(effigyPommel);
  pommelGeo.dispose();

  // Glowing arcane rune seal at the crossguard center
  const sealGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.034 * S, 0)));
  const lidSealGem = markNamedPart(makeMesh('tomb_lid_seal_gem', sealGemGeo, matRune, false));
  lidSealGem.scale.set(1.0, 0.65, 1.0);
  lidSealGem.position.set(-L.baseW * 0.14, slabTopY + 0.038 * S, L.baseD * 0.5);
  lidOffset.add(lidSealGem);

  // Front lid bronze clasp + small glowing lock rune
  const claspGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.13 * S, 0.036 * S, 0.010 * S, 1, 2.8));
  const lidClasp = markNamedPart(makeMesh('tomb_lid_clasp', claspGeo, matBronze));
  lidClasp.position.set(0, 0.025 * S, L.baseD + 0.024 * S);
  lidOffset.add(lidClasp);
  claspGeo.dispose();

  const claspGem = makeMesh('tomb_clasp_gem', sealGemGeo, matRune, false);
  claspGem.scale.set(0.72, 0.72, 0.55);
  claspGem.position.set(0, 0.025 * S, L.baseD + 0.044 * S);
  lidOffset.add(claspGem);
  sealGemGeo.dispose();

  // --- Standard Sockets & Analytical Colliders ---
  addSocket('interior_socket', animGroup, [0, L.cavityFloorY + 0.12 * S, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', lidOffset, [0, slabTopY + 0.03 * S, L.baseD * 0.5], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', animGroup, [0, L.plinthLowerH + 0.006 * S, L.plinthUpperD * 0.5 + 0.04 * S], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });

  addAutoCollider(animGroup, {
    name: 'col_sarcophagus_body',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(lidOffset, {
    name: 'col_sarcophagus_lid',
    type: 'box',
    parentNode: lidOffset,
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