// Asset: candle_melted_on_skull | Pack: dungeon_pack | OpenPoly3D V1.0 Recipe
export const meta = {
  id: 'candle_melted_on_skull',
  name: 'Melted Candle on Skull',
  pack: 'dungeon_pack',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.35,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'placeable_table', 'light_source', 'customizable_colorway'],
  sceneTags: ['dungeon', 'gothic', 'candle', 'skull', 'prop', 'fantasy', 'alchemy'],
  region: [],
  cameraPreset: { fov: 32, azimuthDeg: 35, elevationDeg: 22, fillRatio: 0.74 },
  socketDescriptions: {
    flame_vfx: 'Point on the wick to attach stylized flame particles'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'ancient_crypt',
      options: ['ancient_crypt', 'crimson_cult', 'ossuary_gold']
    },
    waxColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    skullScale: {
      type: 'number',
      group: 'proportion',
      default: 1.0,
      min: 0.8,
      max: 1.3,
      step: 0.05
    },
    candleHeight: {
      type: 'number',
      group: 'proportion',
      default: 0.24,
      min: 0.15,
      max: 0.40,
      step: 0.05
    },
    isFlickering: {
      type: 'boolean',
      group: 'state',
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
      label: 'Crypt Skull Candle',
      values: { colorway: 'ancient_crypt', waxColor: '', skullScale: 1.0, candleHeight: 0.24, isFlickering: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Mini Bleeding Skull',
      values: { colorway: 'crimson_cult', waxColor: '', skullScale: 0.8, candleHeight: 0.15, isFlickering: true, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Ossuary Relic',
      values: { colorway: 'ossuary_gold', waxColor: '', skullScale: 1.25, candleHeight: 0.35, isFlickering: true, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Active Arcane Candle',
      values: { colorway: 'crimson_cult', waxColor: '#00E5FF', skullScale: 1.0, candleHeight: 0.28, isFlickering: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Stubby Giant Skull',
      values: { colorway: 'ancient_crypt', waxColor: '#FFE5B4', skullScale: 1.2, candleHeight: 0.18, isFlickering: false, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'dungeon_altar_table',
    'alchemical_brewing_stand',
    'gothic_relic_urn',
    'ritual_dagger'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeLatheProfile,
    makeSmoothBlob, makeFaceted, bakeConvexEdgeHighlight,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset, makeTaperedTube, makeImplicitBlob
  } = K;

  const colorway = pick(options.colorway, ['ancient_crypt', 'crimson_cult', 'ossuary_gold'], 'ancient_crypt');
  const waxColor = typeof options.waxColor === 'string' ? options.waxColor.trim() : '';
  const skullScale = clamp(options.skullScale, 0.8, 1.3, 1.0);
  const candleHeight = clamp(options.candleHeight, 0.15, 0.40, 0.24);
  const isFlickering = options.isFlickering !== undefined ? Boolean(options.isFlickering) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.7, 1.4, 1.0);

  setAppliedOptions({
    colorway, waxColor, skullScale, candleHeight, isFlickering, nightMode, scale: scaleVal
  });

  const PALETTES = {
    ancient_crypt: { bone: '#E1D9C5', wax: '#FFFDD0', flame: '#FF9E2C', shadow: '#2F3540' },
    crimson_cult:  { bone: '#8A1C14', wax: '#C93B4B', flame: '#FF3B6B', shadow: '#1F1115' },
    ossuary_gold:  { bone: '#D4A24C', wax: '#3A414A', flame: '#00E5FF', shadow: '#1E232A' }
  };
  const pal = PALETTES[colorway] || PALETTES.ancient_crypt;
  const waxHex = resolveHex(waxColor, pal.wax);

  const S = scaleVal;
  const skullRadius = 0.16 * skullScale * S;
  const totalH = (0.28 * skullScale + candleHeight) * S;
  const L = strictLayout({ S, skullRadius, totalH, candleHeight: candleHeight * S });

  // 1. Materials with strict 5-Tier Roughness spread
  const matBone = makeMat('mat_skull_bone', 'stone_mineral', {
    color: pal.bone, roughness: 0.86, metalness: 0.05, aoMode: 'warm', aoBottom: 0.18
  });
  const matWax = makeMat('mat_candle_wax', 'organic_skin', {
    color: waxHex, roughness: 0.45, metalness: 0.04, aoMode: 'warm'
  });
  const matWick = makeMat('mat_candle_wick', 'cloth_accent', {
    color: '#111111', roughness: 0.90, metalness: 0.0
  });
  const matFlame = makeMat('mat_candle_flame', 'emissive_core', {
    color: pal.flame, roughness: 0.10, metalness: 0.10,
    emissive: pal.flame, emissiveIntensity: nightMode ? 2.5 : 0.4,
    dayEmissive: pal.flame, dayEmissiveIntensity: 0.4,
    nightEmissive: pal.flame, nightEmissiveIntensity: 2.5
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.ancient_crypt;
    const wHex = rHex(applied.waxColor, p.wax);
    if (matByName.mat_skull_bone) matByName.mat_skull_bone.color.set(p.bone);
    if (matByName.mat_candle_wax) matByName.mat_candle_wax.color.set(wHex);
    if (matByName.mat_candle_flame) {
      matByName.mat_candle_flame.color.set(p.flame);
      setDayEmissive(matByName.mat_candle_flame, p.flame, 0.4);
      setNightEmissive(matByName.mat_candle_flame, p.flame, 2.5);
    }
  });

  // 2. Build Skull Group (Primary, Secondary, Tertiary layers)
  const skullOffset = makeOffsetGroup(animGroup, 'skull_offset', { pos: [0, L.skullRadius * 1.15, 0] });

  // Brain Cranium (Implicit blob for perfect stylized organic shape)
  const craniumGeo = makeImplicitBlob([
    { op: 'add', type: 'muscle_bundle', pos: [0, 0, 0], r: L.skullRadius },
    { op: 'add', type: 'muscle_bundle', pos: [0, -L.skullRadius * 0.35, L.skullRadius * 0.45], r: L.skullRadius * 0.72 }, // Snout / Face
    { op: 'sub', type: 'muscle_bundle', pos: [-L.skullRadius * 0.48, -L.skullRadius * 0.08, L.skullRadius * 0.65], r: L.skullRadius * 0.36 }, // Left eye orbit cavity
    { op: 'sub', type: 'muscle_bundle', pos: [L.skullRadius * 0.48, -L.skullRadius * 0.08, L.skullRadius * 0.65], r: L.skullRadius * 0.36 }   // Right eye orbit cavity
  ], { resolution: 24, blend: 0.16 });
  const craniumMesh = markNamedPart(makeMesh('skull_cranium', craniumGeo, matBone));
  skullOffset.add(craniumMesh);
  craniumGeo.dispose();

  // Jaw / Teeth Base
  const jawGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.skullRadius * 0.85, L.skullRadius * 0.62, L.skullRadius * 0.74, L.skullRadius * 0.12, { segments: 1, smoothness: 2.2 }));
  const jawMesh = makeMesh('skull_jaw', jawGeo, matBone);
  jawMesh.position.set(0, -L.skullRadius * 0.78, L.skullRadius * 0.34);
  skullOffset.add(jawMesh);
  jawGeo.dispose();

  // Stylized hollow nose gap
  const noseGapGeo = makeFaceted(new THREE.ConeGeometry(L.skullRadius * 0.14, L.skullRadius * 0.28, 4));
  const noseGap = makeMesh('skull_nose_gap', noseGapGeo, matBone);
  noseGap.rotation.x = Math.PI;
  noseGap.position.set(0, -L.skullRadius * 0.22, L.skullRadius * 0.95);
  skullOffset.add(noseGap);
  noseGapGeo.dispose();

  // Individual Blocky Stylized Teeth (Secondary detail)
  const toothGeo = makeRoundedBox(L.skullRadius * 0.07, L.skullRadius * 0.12, L.skullRadius * 0.07, L.skullRadius * 0.015, 1);
  for (let i = -3; i <= 3; i++) {
    if (i === 0) continue;
    const tX = i * L.skullRadius * 0.10;
    const tY = -L.skullRadius * 0.45;
    const tZ = L.skullRadius * 0.82 - Math.abs(i) * L.skullRadius * 0.035;

    const upperTooth = makeMesh(`skull_tooth_u_${i}`, toothGeo, matBone);
    upperTooth.position.set(tX, tY, tZ);
    upperTooth.rotation.y = -i * 0.08;
    skullOffset.add(upperTooth);

    const lowerTooth = makeMesh(`skull_tooth_l_${i}`, toothGeo, matBone);
    lowerTooth.position.set(tX, tY - L.skullRadius * 0.15, tZ - L.skullRadius * 0.01);
    lowerTooth.rotation.y = -i * 0.08;
    skullOffset.add(lowerTooth);
  }
  toothGeo.dispose();

  // 3. Build Candle (Piped meltings and wax runnels)
  const candleOffset = makeOffsetGroup(skullOffset, 'candle_offset', { pos: [0, L.skullRadius * 0.95, -L.skullRadius * 0.15] });

  // Main cylindrical candle column
  const candleYPoints = [
    [0, 0, 0],
    [0, L.candleHeight * 0.5, 0],
    [0, L.candleHeight, 0]
  ].map(p => new THREE.Vector3(...p));

  const candleMainGeo = makeTaperedTube(candleYPoints, [L.skullRadius * 0.44, L.skullRadius * 0.42, L.skullRadius * 0.38], 12, 10, {
    profile: 'round', capEnds: true
  });
  const candleMain = markNamedPart(makeMesh('candle_column', candleMainGeo, matWax));
  candleOffset.add(candleMain);
  candleMainGeo.dispose();

  // Candle Wick
  const wickGeo = new THREE.CylinderGeometry(0.005 * S, 0.005 * S, 0.042 * S, 6);
  const wick = makeMesh('candle_wick', wickGeo, matWick);
  wick.position.set(0, L.candleHeight + 0.016 * S, 0);
  wick.rotation.z = 0.12; // Organic lean
  candleOffset.add(wick);
  wickGeo.dispose();

  // Flame VFX Signifier Geometry
  const flamePivot = mountPivotAtLocal('flame_vfx', candleOffset, [0, L.candleHeight + 0.042 * S, 0]);
  if (isFlickering) {
    // Register minor flickering motion via joint metrics
    K.registerJoint(flamePivot, {
      role: 'vfx_light',
      idleMotion: { bobAmpMeters: 0.006 * S, bobHz: 3.5, swayAmpDeg: 2.0, swayHz: 5.0 }
    });
  }

  const flameGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.ConeGeometry(0.016 * S, 0.052 * S, 6)));
  const flameMesh = makeMesh('candle_flame', flameGeo, matFlame, false);
  flameMesh.position.set(0, 0.024 * S, 0);
  flamePivot.add(flameMesh);
  flameGeo.dispose();

  // Stylized dripped wax runnels (Wax blobs cascading over skull surface)
  const drippings = [
    { pos: [L.skullRadius * 0.3, L.candleHeight * 0.3, L.skullRadius * 0.28], r: 0.024 * S, scaleY: 2.5 },
    { pos: [-L.skullRadius * 0.34, L.candleHeight * 0.1, -L.skullRadius * 0.2], r: 0.020 * S, scaleY: 3.0 },
    { pos: [0.0, -L.candleHeight * 0.1, L.skullRadius * 0.45], r: 0.035 * S, scaleY: 1.8 }, // Huge pool dripping on front forehead
    { pos: [-L.skullRadius * 0.15, -L.skullRadius * 0.2, L.skullRadius * 0.65], r: 0.018 * S, scaleY: 2.0 }, // Slithering down past eye brow
    { pos: [L.skullRadius * 0.2, -L.skullRadius * 0.4, L.skullRadius * 0.55], r: 0.015 * S, scaleY: 3.5 }
  ];

  drippings.forEach((drop, idx) => {
    const dropGeo = makeSmoothBlob(drop.r, {
      wSeg: 8, hSeg: 6, scaleY: drop.scaleY, amp: 0.05, freq: 2.0, seed: idx
    });
    const dropMesh = makeMesh(`wax_drip_${idx}`, dropGeo, matWax);
    dropMesh.position.set(...drop.pos);
    if (idx < 3) {
      candleOffset.add(dropMesh);
    } else {
      skullOffset.add(dropMesh);
    }
    dropGeo.dispose();
  });

  // Flat melted wax pool base support underneath skull
  const poolGeo = makeSmoothBlob(L.skullRadius * 1.35, {
    wSeg: 12, hSeg: 4, scaleY: 0.12, amp: 0.08, freq: 4.0, seed: 12
  });
  const poolMesh = makeMesh('wax_pool_bottom', poolGeo, matWax);
  poolMesh.position.set(0, -L.skullRadius * 0.95, 0);
  skullOffset.add(poolMesh);
  poolGeo.dispose();

  // Sockets & Colliders
  addSocket('flame_vfx', flamePivot, [0, 0, 0], [0, 0, 0], { accepts: ['vfx_status'] });
  addAutoCollider(animGroup, {
    name: 'col_skull_candle',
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