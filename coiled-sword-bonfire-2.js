// Asset: coiled_sword_bonfire | Pack: dungeon_pack | OpenPoly3D V1.0 Recipe
// Blueprint: Ash & Cinder Hearth + Forged Coiled Spiral Sword + Charred Logs/Bones + Localized Ember Core

export const meta = {
  id: 'coiled_sword_bonfire',
  name: 'Coiled Sword Bonfire',
  pack: 'dungeon_pack',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.92,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'checkpoint_shrine', 'light_source', 'customizable_colorway'],
  sceneTags: ['dungeon', 'bonfire', 'coiled_sword', 'shrine', 'checkpoint', 'ember', 'fantasy', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    flame_core: 'Center of the ember bed for dynamic fire, smoke, or kindling VFX emitters',
    hilt_grip: 'Upper coiled sword grip for rest-pose hand IK or status inspection FX',
    shrine_offering: 'Front carved hearth stone slab for placing flasks, candles, or ritual offerings'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'ashen_ember',
      options: ['ashen_ember', 'abyssal_cinder', 'sanctified_gold']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    hearthRadius: {
      type: 'number',
      group: 'proportion',
      default: 0.72,
      min: 0.56,
      max: 0.92,
      step: 0.04
    },
    stoneRingCount: {
      type: 'integer',
      group: 'structure',
      default: 10,
      min: 0,
      max: 14,
      step: 2
    },
    hasBonePile: {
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
      label: 'Ashen Ember Bonfire',
      values: { colorway: 'ashen_ember', accentColor: '', hearthRadius: 0.72, stoneRingCount: 10, hasBonePile: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Small Wayfarer Hearth',
      values: { colorway: 'ashen_ember', accentColor: '', hearthRadius: 0.56, stoneRingCount: 6, hasBonePile: false, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Grand Sanctified Shrine',
      values: { colorway: 'sanctified_gold', accentColor: '', hearthRadius: 0.92, stoneRingCount: 14, hasBonePile: true, nightMode: false, scale: 1.30 }
    },
    night_or_state: {
      label: 'Abyssal Night Kindling',
      values: { colorway: 'abyssal_cinder', accentColor: '#00E5FF', hearthRadius: 0.76, stoneRingCount: 10, hasBonePile: true, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Unringed Ash Mound',
      values: { colorway: 'sanctified_gold', accentColor: '#FF9E2C', hearthRadius: 0.64, stoneRingCount: 0, hasBonePile: false, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'estus_ember_flask',
    'dungeon_iron_brazier',
    'weathered_waystone_pillar',
    'forged_knight_shield'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, clampInt, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeLatheProfile, makeTaperedTube,
    makeSmoothBlob, makeFaceted, bakeConvexEdgeHighlight, wrapRibbonOnSurface,
    makeVfxAlphaGradient, makeVolumetricShellPair,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, registerMaterialEffect, markNamedPart,
    addSocket, addCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['ashen_ember', 'abyssal_cinder', 'sanctified_gold'], 'ashen_ember');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const hearthRadius = clamp(options.hearthRadius, 0.56, 0.92, 0.72);
  const stoneRingCount = clampInt(options.stoneRingCount, 0, 14, 10);
  const hasBonePile = options.hasBonePile !== undefined ? Boolean(options.hasBonePile) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, hearthRadius, stoneRingCount, hasBonePile, nightMode, scale: scaleVal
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
    ashen_ember:     { ash: '#5A5856', stone: '#6E747E', wood: '#3E332B', bone: '#D6CCB8', iron: '#3A4049', trim: '#B68A45', leather: '#5A3A24', ember: '#FF6A1A', flame: '#FF9E2C' },
    abyssal_cinder:  { ash: '#474A54', stone: '#565E6E', wood: '#2F2C36', bone: '#C8CFD8', iron: '#313845', trim: '#7F91A8', leather: '#3B3242', ember: '#00C8FF', flame: '#5CEEFF' },
    sanctified_gold: { ash: '#686259', stone: '#847E73', wood: '#4D3A29', bone: '#E2D8C3', iron: '#4B453D', trim: '#D8A648', leather: '#6B4426', ember: '#FF8C1A', flame: '#FFD05B' }
  };
  const pal = PALETTES[colorway] || PALETTES.ashen_ember;
  const emberHex = resolveHex(accentColor, pal.ember);
  const flameHex = resolveHex(accentColor, pal.flame);

  const S = scaleVal;
  const rHearth = hearthRadius * S;
  const rMound = rHearth * 0.84;
  const moundH = 0.25 * S;
  const rEmber = rMound * 0.48;
  const emberCenterY = moundH * 0.86;
  const rStoneRing = rHearth * 0.90;
  const swordBaseY = moundH * 0.36;
  const bladeLen = 0.82 * S;
  const guardY = swordBaseY + bladeLen;
  const gripLen = 0.25 * S;
  const pommelY = guardY + gripLen + 0.055 * S;
  const swordTiltZ = -0.105;
  const swordTiltX = 0.055;
  const L = strictLayout({
    S, rHearth, rMound, moundH, rEmber, emberCenterY, rStoneRing,
    swordBaseY, bladeLen, guardY, gripLen, pommelY, swordTiltZ, swordTiltX,
    stoneRingCount, hasBonePile
  });

  const matAsh = makeMat('mat_bonfire_ash', 'stone_mineral', {
    color: pal.ash, roughness: 0.91, metalness: 0.02, weathering: roleProfile.weatheringPreset
  });
  const matStone = makeMat('mat_bonfire_stone', 'stone_mineral', {
    color: pal.stone, roughness: 0.86, metalness: 0.03, weathering: roleProfile.weatheringPreset
  });
  const matWood = makeMat('mat_charred_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.84, metalness: 0.02, microKind: 'bark', weathering: 'subtle'
  });
  const matBone = makeMat('mat_charred_bone', 'organic_skin', {
    color: pal.bone, roughness: 0.76, metalness: 0.02, microKind: 'horn_bone'
  });
  const matSocketDark = makeMat('mat_skull_cavity', 'secondary_trim', {
    color: '#262322', roughness: 0.88, metalness: 0.02
  });
  const matIron = makeMat('mat_coiled_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.34, metalness: 0.56, hdrMetalness: 0.88, weathering: 'subtle'
  });
  const matTrim = makeMat('mat_hilt_trim', 'metal_hardware', {
    color: pal.trim, roughness: 0.26, metalness: 0.58, hdrMetalness: 0.92
  });
  const matLeather = makeMat('mat_grip_leather', 'cloth_accent', {
    color: pal.leather, roughness: 0.72, metalness: 0.04, microKind: 'leather'
  });
  const matEmber = makeMat('mat_ember_bed', 'emissive_core', {
    color: emberHex, roughness: 0.26, metalness: 0.08,
    emissive: emberHex, emissiveIntensity: nightMode ? 1.55 : 0.65,
    dayEmissive: emberHex, dayEmissiveIntensity: 0.65,
    nightEmissive: emberHex, nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });
  const matFlameCore = makeMat('mat_flame_core', 'emissive_core', {
    color: flameHex, roughness: 0.14, metalness: 0.04,
    emissive: flameHex, emissiveIntensity: nightMode ? 1.85 : 0.95,
    dayEmissive: flameHex, dayEmissiveIntensity: 0.95,
    nightEmissive: flameHex, nightEmissiveIntensity: 1.85,
    nightUseAccent: true
  });
  const flameAlphaTex = makeVfxAlphaGradient('stylized_flame', {
    size: 128, wrap: 'clamp', steps: 4, seed: 19, colorRamp: [flameHex, emberHex, '#D93B18', '#4A1810']
  });
  const matFlameHalo = makeMat('mat_flame_halo', 'emissive_core', {
    color: flameHex, map: flameAlphaTex, transparent: true, opacity: 0.58,
    depthWrite: false, side: THREE.DoubleSide, roughness: 0.18, metalness: 0.0,
    emissive: emberHex, emissiveIntensity: nightMode ? 1.45 : 0.75,
    dayEmissive: emberHex, dayEmissiveIntensity: 0.75,
    nightEmissive: emberHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true, vfxVertexFade: true
  });
  registerMaterialEffect(matFlameHalo, { scrollUV: [0, 0.42], pulseHz: 1.4, pulseAmpRange: [0.85, 1.25] });

  const matRuneDecal = makeCanvasDecal('mat_shrine_rune_decal', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    const rOuter = w * 0.42;
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D8A648';
    ctx2d.lineWidth = 7;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rOuter, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.lineWidth = 4;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rOuter * 0.72, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.beginPath();
    ctx2d.moveTo(cx, cy - rOuter * 0.85);
    ctx2d.lineTo(cx, cy + rOuter * 0.85);
    ctx2d.moveTo(cx - rOuter * 0.42, cy - rOuter * 0.18);
    ctx2d.lineTo(cx + rOuter * 0.42, cy - rOuter * 0.18);
    ctx2d.stroke();
    ctx2d.fillStyle = emberHex;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy - rOuter * 0.18, 12, 0, Math.PI * 2);
    ctx2d.fill();
  }, {
    width: 256, height: 256, clipCircle: true, roughness: 0.42, metalness: 0.25,
    dayEmissive: emberHex, dayEmissiveIntensity: 0.16,
    nightEmissive: emberHex, nightEmissiveIntensity: 0.85, nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.ashen_ember;
    const eHex = rHex(applied.accentColor, p.ember);
    const fHex = rHex(applied.accentColor, p.flame);
    if (matByName.mat_bonfire_ash) matByName.mat_bonfire_ash.color.set(p.ash);
    if (matByName.mat_bonfire_stone) matByName.mat_bonfire_stone.color.set(p.stone);
    if (matByName.mat_charred_wood) matByName.mat_charred_wood.color.set(p.wood);
    if (matByName.mat_charred_bone) matByName.mat_charred_bone.color.set(p.bone);
    if (matByName.mat_coiled_iron) matByName.mat_coiled_iron.color.set(p.iron);
    if (matByName.mat_hilt_trim) matByName.mat_hilt_trim.color.set(p.trim);
    if (matByName.mat_grip_leather) matByName.mat_grip_leather.color.set(p.leather);
    if (matByName.mat_ember_bed) {
      matByName.mat_ember_bed.color.set(eHex);
      setDayEmissive(matByName.mat_ember_bed, eHex, 0.65);
      setNightEmissive(matByName.mat_ember_bed, eHex, 1.55);
    }
    if (matByName.mat_flame_core) {
      matByName.mat_flame_core.color.set(fHex);
      setDayEmissive(matByName.mat_flame_core, fHex, 0.95);
      setNightEmissive(matByName.mat_flame_core, fHex, 1.85);
    }
    if (matByName.mat_flame_halo) {
      matByName.mat_flame_halo.color.set(fHex);
      setDayEmissive(matByName.mat_flame_halo, eHex, 0.75);
      setNightEmissive(matByName.mat_flame_halo, eHex, 1.45);
    }
    if (matByName.mat_shrine_rune_decal) {
      setDayEmissive(matByName.mat_shrine_rune_decal, eHex, 0.16);
      setNightEmissive(matByName.mat_shrine_rune_decal, eHex, 0.85);
    }
  });

  // 1. Primary Mass: Layered Ash Skirt + Sculpted Cinder Mound + Localized Ember Bed
  const ashBaseGeo = makeLatheProfile([
    [0, 0],
    [L.rHearth * 0.98, 0],
    [L.rHearth * 0.94, 0.035 * S],
    [L.rMound * 0.86, L.moundH * 0.42],
    [L.rMound * 0.56, L.moundH * 0.82],
    [L.rEmber * 0.78, L.moundH * 0.94],
    [0, L.moundH * 0.88]
  ], 18);
  const ashBaseMesh = markNamedPart(makeMesh('bonfire_ash_mound', ashBaseGeo, matAsh));
  animGroup.add(ashBaseMesh);
  ashBaseGeo.dispose();

  const cinderCrownGeo = makeFaceted(makeSmoothBlob(L.rMound * 0.56, {
    wSeg: 14, hSeg: 9, amp: 0.12, freq: 3.4, scaleX: 1.05, scaleY: 0.34, scaleZ: 0.98, seed: 11
  }));
  const cinderCrown = markNamedPart(makeMesh('bonfire_cinder_crown', cinderCrownGeo, matAsh));
  cinderCrown.position.set(0, L.moundH * 0.64, 0);
  animGroup.add(cinderCrown);
  cinderCrownGeo.dispose();

  const emberBedGeo = makeFaceted(makeSmoothBlob(L.rEmber * 0.72, {
    wSeg: 12, hSeg: 8, amp: 0.14, freq: 4.2, scaleX: 1.02, scaleY: 0.36, scaleZ: 0.96, seed: 23
  }));
  const emberBed = markNamedPart(makeMesh('bonfire_ember_bed', emberBedGeo, matEmber, false));
  emberBed.position.set(0, L.emberCenterY, 0);
  animGroup.add(emberBed);
  emberBedGeo.dispose();

  const coalGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.DodecahedronGeometry(0.042 * S, 0)));
  for (let i = 0; i < 6; i++) {
    const ang = (i / 6) * Math.PI * 2 + 0.25;
    const rCoal = L.rEmber * (0.48 + (i % 2) * 0.22);
    const coal = makeMesh(`hearth_glowing_coal_${i + 1}`, coalGeo, i % 2 === 0 ? matEmber : matWood, i % 2 !== 0);
    coal.position.set(Math.cos(ang) * rCoal, L.emberCenterY + 0.015 * S, Math.sin(ang) * rCoal);
    coal.rotation.set(rand() * 0.8, ang, rand() * 0.8);
    coal.scale.set(1.15, 0.72, 0.95);
    animGroup.add(coal);
  }
  coalGeo.dispose();

  // 2. Secondary Mass: Charred Kindling Logs Leaning Into the Ember Pit
  for (let i = 0; i < 6; i++) {
    const ang = (i / 6) * Math.PI * 2 + 0.18 + (rand() - 0.5) * 0.16;
    const rOut = L.rMound * (0.76 + (i % 2) * 0.10);
    const rIn = L.rEmber * 0.34;
    const pts = [
      [Math.cos(ang) * rOut, 0.045 * S, Math.sin(ang) * rOut],
      [Math.cos(ang + 0.05) * (rOut * 0.56), L.moundH * 0.78, Math.sin(ang + 0.05) * (rOut * 0.56)],
      [Math.cos(ang + 0.08) * rIn, L.moundH * 1.18 + (i % 3) * 0.025 * S, Math.sin(ang + 0.08) * rIn]
    ];
    const logGeo = bakeConvexEdgeHighlight(makeTaperedTube(pts, [0.046 * S, 0.041 * S, 0.032 * S], 10, 7, { capEnds: true }));
    const logMesh = makeMesh(`bonfire_charred_log_${i + 1}`, logGeo, matWood);
    animGroup.add(logMesh);
    logGeo.dispose();
  }

  // 3. Secondary Mass: Perimeter Carved Hearth Stones + Front Offering Slab
  let offeringStoneY = 0.095 * S;
  let offeringStoneZ = L.rStoneRing;
  if (L.stoneRingCount > 0) {
    const frontSlabW = 0.32 * S;
    const frontSlabH = 0.11 * S;
    const frontSlabD = 0.24 * S;
    const frontSlabGeo = bakeConvexEdgeHighlight(makeRoundedBox(frontSlabW, frontSlabH, frontSlabD, 0.022 * S, 2, 2.35, 0.92));
    const frontSlab = markNamedPart(makeMesh('hearth_offering_slab', frontSlabGeo, matStone));
    frontSlab.position.set(0, frontSlabH * 0.5, L.rStoneRing);
    animGroup.add(frontSlab);
    frontSlabGeo.dispose();
    offeringStoneY = frontSlabH;
    offeringStoneZ = L.rStoneRing;

    mountSurfaceDecal('shrine_offering_rune', frontSlab, matRuneDecal, [0.17 * S, 0.17 * S], {
      face: '+y',
      shape: 'circle',
      surfaceOffset: 0.0045 * S,
      parent: animGroup
    });

    const ringOthers = Math.max(1, L.stoneRingCount - 1);
    for (let i = 0; i < ringOthers; i++) {
      const frac = (i + 1) / (ringOthers + 1);
      const ang = Math.PI * 0.5 + frac * Math.PI * 2;
      const rStone = (0.105 + (i % 3) * 0.018) * S;
      const stoneGeo = bakeConvexEdgeHighlight(makeFaceted(makeSmoothBlob(rStone, {
        wSeg: 9, hSeg: 7, amp: 0.14, freq: 2.6,
        scaleX: 1.18, scaleY: 0.78 + (i % 2) * 0.16, scaleZ: 0.92, seed: 41 + i * 7
      })));
      const stone = makeMesh(`hearth_ring_stone_${i + 1}`, stoneGeo, matStone);
      const rPos = L.rStoneRing + (i % 2 === 0 ? 0.015 : -0.018) * S;
      stone.position.set(Math.cos(ang) * rPos, rStone * 0.58, Math.sin(ang) * rPos);
      stone.rotation.set((rand() - 0.5) * 0.12, -ang + Math.PI * 0.5, (rand() - 0.5) * 0.12);
      animGroup.add(stone);
      stoneGeo.dispose();
    }
  }

  // 4. Secondary Mass: Charred Skull & Bone Cluster (Structure Knob)
  if (L.hasBonePile) {
    const skullConfigs = [
      { id: 'fl', ang: 2.28, rFrac: 0.64, yaw: 0.65, pitch: -0.18, sc: 1.0 },
      { id: 'fr', ang: 0.86, rFrac: 0.62, yaw: -0.78, pitch: -0.12, sc: 0.92 },
      { id: 'bk', ang: -1.15, rFrac: 0.66, yaw: 2.45, pitch: -0.22, sc: 0.96 }
    ];
    const craniumGeo = makeSmoothBlob(0.068 * S, { wSeg: 10, hSeg: 8, amp: 0.05, freq: 2.4, scaleX: 0.92, scaleY: 1.02, scaleZ: 1.08, seed: 73 });
    const jawGeo = makeRoundedBox(0.072 * S, 0.044 * S, 0.058 * S, 0.014 * S, 1, 2.4, 0.88);
    const eyeSocketGeo = new THREE.SphereGeometry(0.017 * S, 7, 6);

    for (const cfg of skullConfigs) {
      const skullGrp = makeGroup(`bonfire_skull_${cfg.id}`);
      const cranium = makeMesh(`skull_cranium_${cfg.id}`, craniumGeo, matBone);
      cranium.position.set(0, 0.058 * S, 0);
      skullGrp.add(cranium);

      const jaw = makeMesh(`skull_jaw_${cfg.id}`, jawGeo, matBone);
      jaw.position.set(0, 0.022 * S, 0.028 * S);
      skullGrp.add(jaw);

      for (const sx of [-1, 1]) {
        const socket = makeMesh(`skull_eye_${cfg.id}_${sx > 0 ? 'l' : 'r'}`, eyeSocketGeo, matSocketDark, false);
        socket.position.set(sx * 0.024 * S, 0.052 * S, 0.058 * S);
        skullGrp.add(socket);
      }

      const rPos = L.rMound * cfg.rFrac;
      skullGrp.position.set(Math.cos(cfg.ang) * rPos, L.moundH * 0.46, Math.sin(cfg.ang) * rPos);
      skullGrp.rotation.set(cfg.pitch, cfg.yaw, (rand() - 0.5) * 0.25);
      skullGrp.scale.setScalar(cfg.sc);
      animGroup.add(skullGrp);
    }
    craniumGeo.dispose(); jawGeo.dispose(); eyeSocketGeo.dispose();

    const bonePairs = [
      { ang: 1.65, rFrac: 0.58, len: 0.24 * S, tilt: 0.22 },
      { ang: 3.12, rFrac: 0.60, len: 0.22 * S, tilt: -0.18 },
      { ang: -0.45, rFrac: 0.56, len: 0.25 * S, tilt: 0.28 },
      { ang: -2.15, rFrac: 0.62, len: 0.23 * S, tilt: -0.24 },
      { ang: 0.25, rFrac: 0.55, len: 0.20 * S, tilt: 0.16 }
    ];
    const boneShaftGeo = makeLatheProfile([
      [0, -0.11 * S],
      [0.022 * S, -0.102 * S],
      [0.025 * S, -0.088 * S],
      [0.013 * S, -0.068 * S],
      [0.012 * S, 0.068 * S],
      [0.025 * S, 0.088 * S],
      [0.022 * S, 0.102 * S],
      [0, 0.11 * S]
    ], 8);
    for (let i = 0; i < bonePairs.length; i++) {
      const bp = bonePairs[i];
      const bone = makeMesh(`bonfire_femur_${i + 1}`, boneShaftGeo, matBone);
      const rPos = L.rMound * bp.rFrac;
      bone.position.set(Math.cos(bp.ang) * rPos, L.moundH * 0.58, Math.sin(bp.ang) * rPos);
      bone.rotation.set(Math.PI * 0.5 + bp.tilt, bp.ang + 0.6, 0.35);
      animGroup.add(bone);
    }
    boneShaftGeo.dispose();
  }

  // 5. Primary Hero Mass: Forged Coiled Sword Thrust Into the Hearth
  const swordGroup = markNamedPart(makeGroup('coiled_sword_assembly'));
  swordGroup.position.set(0, L.swordBaseY, 0);
  swordGroup.rotation.set(L.swordTiltX, 0.32, L.swordTiltZ);
  animGroup.add(swordGroup);

  const spinePts = [];
  const spineRadii = [];
  const strandAPts = [];
  const strandBPts = [];
  const strandRadii = [];
  const coilSamples = 28;
  const totalTurns = 2.65;
  for (let i = 0; i <= coilSamples; i++) {
    const t = i / coilSamples;
    const y = t * L.bladeLen;
    const envelope = Math.sin(t * Math.PI * 0.88) * 0.72 + t * 0.28;
    const rCoil = (0.016 + 0.036 * envelope) * S;
    const theta = t * Math.PI * 2 * totalTurns;
    spinePts.push([Math.sin(theta * 0.5) * 0.008 * S, y, Math.cos(theta * 0.5) * 0.008 * S]);
    spineRadii.push((0.011 + 0.014 * t) * S);

    strandAPts.push([Math.cos(theta) * rCoil, y, Math.sin(theta) * rCoil]);
    strandBPts.push([Math.cos(theta + Math.PI) * rCoil, y, Math.sin(theta + Math.PI) * rCoil]);
    strandRadii.push((0.010 + 0.015 * Math.pow(t, 0.7)) * S);
  }

  const bladeSpineGeo = bakeConvexEdgeHighlight(makeTaperedTube(spinePts, spineRadii, 22, 6, { profile: 'blade_lock', ridge: 0.3, capEnds: true }));
  const bladeSpine = markNamedPart(makeMesh('coiled_sword_spine', bladeSpineGeo, matIron));
  swordGroup.add(bladeSpine);
  bladeSpineGeo.dispose();

  const coilAGeo = bakeConvexEdgeHighlight(makeTaperedTube(strandAPts, strandRadii, 36, 7, { profile: 'blade_lock', ridge: 0.35, capEnds: true }));
  const coilA = markNamedPart(makeMesh('coiled_sword_coil_a', coilAGeo, matIron));
  swordGroup.add(coilA);
  coilAGeo.dispose();

  const coilBGeo = bakeConvexEdgeHighlight(makeTaperedTube(strandBPts, strandRadii, 36, 7, { profile: 'blade_lock', ridge: 0.35, capEnds: true }));
  const coilB = markNamedPart(makeMesh('coiled_sword_coil_b', coilBGeo, matIron));
  swordGroup.add(coilB);
  coilBGeo.dispose();

  // Ricasso Collar & Sculpted Baroque Crossguard
  const collarGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.115 * S, 0.072 * S, 0.078 * S, 0.016 * S, 2, 2.4, 1.08));
  const collarMesh = markNamedPart(makeMesh('coiled_sword_collar', collarGeo, matTrim));
  collarMesh.position.set(0, L.bladeLen, 0);
  swordGroup.add(collarMesh);
  collarGeo.dispose();

  const guardGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.022 * S, 0)));
  for (const sz of [-1, 1]) {
    const gem = makeMesh(`coiled_sword_guard_gem_${sz > 0 ? 'f' : 'b'}`, guardGemGeo, matEmber, false);
    gem.position.set(0, L.bladeLen, sz * 0.042 * S);
    swordGroup.add(gem);
  }
  guardGemGeo.dispose();

  for (const sx of [-1, 1]) {
    const sideTag = sx > 0 ? 'l' : 'r';
    const armPts = [
      [sx * 0.035 * S, L.bladeLen, 0],
      [sx * 0.135 * S, L.bladeLen + (sx > 0 ? 0.022 : -0.012) * S, sx * 0.018 * S],
      [sx * 0.225 * S, L.bladeLen + (sx > 0 ? 0.068 : 0.042) * S, -sx * 0.012 * S],
      [sx * 0.255 * S, L.bladeLen + (sx > 0 ? 0.024 : -0.008) * S, -sx * 0.024 * S]
    ];
    const armGeo = bakeConvexEdgeHighlight(makeTaperedTube(armPts, [0.026 * S, 0.022 * S, 0.018 * S, 0.013 * S], 14, 7, { profile: 'd_trim', capEnds: true }));
    const armMesh = makeMesh(`coiled_sword_guard_arm_${sideTag}`, armGeo, matIron);
    swordGroup.add(armMesh);
    armGeo.dispose();

    const finialGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.020 * S, 0)));
    const finial = makeMesh(`coiled_sword_guard_finial_${sideTag}`, finialGeo, matTrim);
    finial.position.set(armPts[3][0], armPts[3][1], armPts[3][2]);
    swordGroup.add(finial);
    finialGeo.dispose();
  }

  // Sculpted Grip + Helical Leather Wrap + Open Coiled Pommel
  const gripGeo = makeLatheProfile([
    [0, L.bladeLen + 0.02 * S],
    [0.026 * S, L.bladeLen + 0.025 * S],
    [0.021 * S, L.bladeLen + L.gripLen * 0.50],
    [0.027 * S, L.bladeLen + L.gripLen],
    [0, L.bladeLen + L.gripLen + 0.01 * S]
  ], 12);
  const gripMesh = markNamedPart(makeMesh('coiled_sword_grip', gripGeo, matIron));
  swordGroup.add(gripMesh);
  gripGeo.dispose();

  const wrapGeo = wrapRibbonOnSurface(0.024 * S, L.bladeLen + 0.036 * S, L.bladeLen + L.gripLen - 0.022 * S, {
    turns: 4.5, samples: 40, thickness: 0.006 * S, width: 0.020 * S, embed: 0.002 * S, profile: 'strap'
  });
  const wrapMesh = makeMesh('coiled_sword_grip_wrap', wrapGeo, matLeather);
  swordGroup.add(wrapMesh);
  wrapGeo.dispose();

  const pommelBaseGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, L.bladeLen + L.gripLen - 0.005 * S],
    [0.036 * S, L.bladeLen + L.gripLen + 0.012 * S],
    [0.030 * S, L.bladeLen + L.gripLen + 0.036 * S],
    [0, L.bladeLen + L.gripLen + 0.042 * S]
  ], 10));
  const pommelBase = markNamedPart(makeMesh('coiled_sword_pommel_base', pommelBaseGeo, matTrim));
  swordGroup.add(pommelBase);
  pommelBaseGeo.dispose();

  const pommelLoopPts = [];
  for (let i = 0; i <= 16; i++) {
    const a = (i / 16) * Math.PI * 2;
    const rLoop = 0.042 * S;
    pommelLoopPts.push([
      Math.cos(a) * rLoop,
      L.bladeLen + L.gripLen + 0.072 * S + Math.sin(a) * rLoop * 1.15,
      Math.sin(a * 2) * 0.008 * S
    ]);
  }
  const pommelLoopGeo = bakeConvexEdgeHighlight(makeTaperedTube(pommelLoopPts, 0.013 * S, 20, 7, { closed: true }));
  const pommelLoop = makeMesh('coiled_sword_pommel_crown', pommelLoopGeo, matIron);
  swordGroup.add(pommelLoop);
  pommelLoopGeo.dispose();

  // 6. Tertiary Mass: Localized Stylized Flame Cluster & Floating Embers (core_pivot)
  const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.emberCenterY, 0], {
    role: 'energy_core',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    idleMotion: { spinRpm: 10, spinAxis: 'y', bobAmpMeters: 0.014 * S, bobHz: 1.1 }
  }));

  const flameConfigs = [
    { name: 'flame_lick_main', dx: 0.02, dz: 0.02, h: 0.38 * S, rBase: 0.072 * S, twist: 0.045 * S },
    { name: 'flame_lick_fl',   dx: -0.09, dz: 0.07, h: 0.28 * S, rBase: 0.052 * S, twist: -0.038 * S },
    { name: 'flame_lick_fr',   dx: 0.09, dz: 0.06, h: 0.26 * S, rBase: 0.048 * S, twist: 0.035 * S },
    { name: 'flame_lick_bk',   dx: -0.03, dz: -0.09, h: 0.30 * S, rBase: 0.054 * S, twist: 0.042 * S }
  ];
  for (const fc of flameConfigs) {
    const fPts = [
      [fc.dx * S, -0.01 * S, fc.dz * S],
      [fc.dx * S + fc.twist, fc.h * 0.38, fc.dz * S - fc.twist * 0.6],
      [fc.dx * S - fc.twist * 0.7, fc.h * 0.76, fc.dz * S + fc.twist * 0.5],
      [fc.dx * S * 0.4, fc.h, fc.dz * S * 0.4]
    ];
    const fGeo = makeTaperedTube(fPts, [fc.rBase, fc.rBase * 0.78, fc.rBase * 0.36, 0.005 * S], 14, 8, {
      capEnds: true, vfxFadeEnds: true
    });
    const pair = makeVolumetricShellPair(fc.name, fGeo, matFlameCore, matFlameHalo, {
      coreScale: 0.78, gltfSafeOpaqueCore: true
    });
    corePivot.add(pair.group);
    fGeo.dispose();
  }

  const sparkGeo = makeFaceted(new THREE.OctahedronGeometry(0.016 * S, 0));
  const sparkPos = [
    [0.14 * S, 0.36 * S, 0.08 * S],
    [-0.13 * S, 0.48 * S, 0.11 * S],
    [0.09 * S, 0.62 * S, -0.10 * S],
    [-0.08 * S, 0.74 * S, -0.06 * S]
  ];
  for (let i = 0; i < sparkPos.length; i++) {
    const sp = makeMesh(`bonfire_rising_ember_${i + 1}`, sparkGeo, matFlameCore, false);
    sp.position.set(sparkPos[i][0], sparkPos[i][1], sparkPos[i][2]);
    sp.rotation.set(0.4 * i, 0.9 * i, 0.2 * i);
    sp.userData.allowFloat = true;
    corePivot.add(sp);
  }
  sparkGeo.dispose();

  // 7. Standard Sockets & Analytical Colliders
  addSocket('flame_core', corePivot, [0, 0.08 * S, 0], [0, 0, 0], {
    accepts: ['vfx_status', 'vfx_impact']
  });
  addSocket('hilt_grip', swordGroup, [0, L.bladeLen + L.gripLen * 0.5, 0], [0, 0, 0], {
    accepts: ['vfx_status', 'prop_small']
  });
  addSocket('shrine_offering', animGroup, [0, offeringStoneY + 0.006 * S, offeringStoneZ], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });

  addCollider({
    name: 'col_bonfire_hearth',
    type: 'box',
    parentNode: animGroup,
    center: [0, L.moundH * 0.55, 0],
    halfExtents: [L.rHearth * 1.04, L.moundH * 0.62, L.rHearth * 1.04],
    layer: 'prop'
  });
  addCollider({
    name: 'col_coiled_sword',
    type: 'capsule',
    parentNode: animGroup,
    center: [0.06 * S, L.swordBaseY + (L.bladeLen + L.gripLen) * 0.52, 0.03 * S],
    radius: 0.14 * S,
    height: (L.bladeLen + L.gripLen + 0.14 * S),
    axis: 'y',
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