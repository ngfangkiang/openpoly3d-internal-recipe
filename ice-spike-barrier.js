// Asset: ice_spike_barrier | Pack: arctic_tundra | OpenPoly3D V1.0 Recipe
// Sculpted glacial ice spike barricade on frozen permafrost plinth with snowdrifts & optional frost runestone ward.

export const meta = {
  id: 'ice_spike_barrier',
  name: 'Ice Spike Barrier',
  pack: 'arctic_tundra',
  archetype: 'nature_structure',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 1.35,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'defensive_cover', 'environmental_hazard', 'customizable_colorway'],
  sceneTags: ['arctic', 'tundra', 'ice', 'spike', 'barrier', 'crystal', 'frost', 'barricade'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    front_entry: 'Front center approach point for impact or frost aura VFX',
    snap_left: 'Left end snap point for chaining adjacent barrier segments',
    snap_right: 'Right end snap point for chaining adjacent barrier segments',
    beacon_fx: 'Top of frost mana crystal core for ambient ice mist or ward VFX'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'glacier_cyan',
      options: ['glacier_cyan', 'aurora_violet', 'frost_jade']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    barrierWidth: {
      type: 'number',
      group: 'proportion',
      default: 2.2,
      min: 1.5,
      max: 3.0,
      step: 0.1
    },
    spikeCount: {
      type: 'number',
      group: 'structure',
      default: 5,
      min: 3,
      max: 7,
      step: 2
    },
    hasRuneWard: {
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
      label: 'Glacier Spike Barricade',
      values: { colorway: 'glacier_cyan', accentColor: '', barrierWidth: 2.2, spikeCount: 5, hasRuneWard: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Frost Cluster',
      values: { colorway: 'glacier_cyan', accentColor: '', barrierWidth: 1.5, spikeCount: 3, hasRuneWard: false, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Grand Glacial Wall',
      values: { colorway: 'frost_jade', accentColor: '', barrierWidth: 3.0, spikeCount: 7, hasRuneWard: true, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Aurora Warded Barrier',
      values: { colorway: 'aurora_violet', accentColor: '#00E5FF', barrierWidth: 2.3, spikeCount: 5, hasRuneWard: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Wild Jagged Ice Ridge',
      values: { colorway: 'frost_jade', accentColor: '#7CE8FF', barrierWidth: 2.6, spikeCount: 7, hasRuneWard: false, nightMode: false, scale: 0.95 }
    }
  },
  relatedAssets: [
    'frozen_crystal_obelisk',
    'arctic_snow_boulder_cluster',
    'glacial_ice_archway',
    'frost_rune_brazier'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, clampInt, pick, resolveHex, strictLayout,
    inferWorldTerrainRoleProfile, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween, makeRoundedBox, makeLatheProfile,
    makeSmoothBlob, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, registerMaterialEffect, markNamedPart,
    addSocket, addCollider, animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['glacier_cyan', 'aurora_violet', 'frost_jade'], 'glacier_cyan');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const barrierWidth = clamp(options.barrierWidth, 1.5, 3.0, 2.2);
  const rawSpikeCount = clampInt(options.spikeCount, 3, 7, 5);
  const spikeCount = rawSpikeCount % 2 === 0 ? rawSpikeCount + 1 : rawSpikeCount;
  const hasRuneWard = options.hasRuneWard !== undefined ? Boolean(options.hasRuneWard) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.7, 1.4, 1.0);

  setAppliedOptions({
    colorway, accentColor, barrierWidth, spikeCount, hasRuneWard, nightMode, scale: scaleVal
  });

  const roleProfile = inferWorldTerrainRoleProfile({
    id: meta.id,
    name: meta.name,
    pack: meta.pack,
    archetype: meta.archetype,
    sceneTags: meta.sceneTags,
    colorway
  });

  const PALETTES = {
    glacier_cyan:  { ice: '#6FD3F5', shard: '#B8EEFF', snow: '#EEF5FB', rock: '#4B5A6E', iron: '#38414C', core: '#00E5FF' },
    aurora_violet: { ice: '#8C9EFF', shard: '#D1C4FF', snow: '#ECEFF9', rock: '#454863', iron: '#353748', core: '#B36BFF' },
    frost_jade:    { ice: '#5ADBC4', shard: '#B5FAF0', snow: '#ECF7F6', rock: '#42595D', iron: '#334245', core: '#2CFFB8' }
  };
  const pal = PALETTES[colorway] || PALETTES.glacier_cyan;
  const coreHex = resolveHex(accentColor, pal.core);

  const S = scaleVal;
  const barrierW = barrierWidth * S;
  const plinthW = barrierW * 0.94;
  const plinthD = 0.88 * S;
  const plinthH = 0.24 * S;
  const centerSpikeH = 1.62 * S;
  const wardX = -plinthW * 0.36;
  const wardZ = plinthD * 0.24;
  const wardH = 0.72 * S;
  const L = strictLayout({
    S, barrierW, plinthW, plinthD, plinthH, centerSpikeH,
    spikeCount, hasRuneWard, wardX, wardZ, wardH
  });

  const matIce = makeMat('mat_ice_primary', 'primary_surface', {
    color: pal.ice,
    roughness: 0.16,
    metalness: 0.12,
    clearcoat: 0.65,
    clearcoatRoughness: 0.12,
    aoMode: 'cool',
    aoBottom: 0.66,
    aoTop: 1.06
  });
  const matShard = makeMat('mat_ice_shard', 'glass_clear', {
    color: pal.shard,
    roughness: 0.10,
    metalness: 0.16,
    transparent: true,
    opacity: 0.78,
    depthWrite: false,
    side: THREE.FrontSide,
    aoMode: 'cool'
  });
  const matSnow = makeMat('mat_snow_drift', 'secondary_trim', {
    color: pal.snow,
    roughness: 0.88,
    metalness: 0.0,
    aoMode: 'cool',
    aoBottom: 0.72,
    aoTop: 1.04
  });
  const matRock = makeMat('mat_permafrost_rock', 'stone_mineral', {
    color: pal.rock,
    roughness: 0.86,
    metalness: 0.04,
    microTexture: true,
    microKind: 'stone',
    weathering: roleProfile.weatheringPreset || 'subtle',
    aoMode: 'cool',
    aoBottom: 0.58,
    aoTop: 1.02
  });
  const matIron = makeMat('mat_frost_iron', 'metal_hardware', {
    color: pal.iron,
    roughness: 0.30,
    metalness: 0.55,
    hdrMetalness: 0.88
  });
  const matCore = makeMat('mat_mana_core', 'emissive_core', {
    color: coreHex,
    roughness: 0.12,
    metalness: 0.14,
    emissive: coreHex,
    emissiveIntensity: nightMode ? 1.45 : 0.22,
    dayEmissive: coreHex,
    dayEmissiveIntensity: 0.22,
    nightEmissive: coreHex,
    nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });
  registerMaterialEffect(matCore, { pulseHz: 0.65, pulseAmpRange: [0.85, 1.15] });

  const matRuneDecal = makeCanvasDecal('mat_frost_rune_decal', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D9F8FF';
    ctx2d.lineWidth = 10;
    ctx2d.lineJoin = 'round';
    ctx2d.lineCap = 'round';
    ctx2d.strokeRect(20, 20, w - 40, h - 40);
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.5, 42);
    ctx2d.lineTo(w * 0.5, h - 42);
    ctx2d.moveTo(w * 0.5, h * 0.28);
    ctx2d.lineTo(w * 0.74, h * 0.44);
    ctx2d.lineTo(w * 0.5, h * 0.60);
    ctx2d.moveTo(w * 0.5, h * 0.38);
    ctx2d.lineTo(w * 0.26, h * 0.52);
    ctx2d.lineTo(w * 0.5, h * 0.72);
    ctx2d.stroke();
    ctx2d.fillStyle = '#00E5FF';
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.20, 10, 0, Math.PI * 2);
    ctx2d.fill();
  }, {
    width: 256,
    height: 256,
    roughness: 0.24,
    metalness: 0.10,
    dayEmissive: coreHex,
    dayEmissiveIntensity: 0.16,
    nightEmissive: coreHex,
    nightEmissiveIntensity: 1.15,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.glacier_cyan;
    const cHex = rHex(applied.accentColor, p.core);
    if (matByName.mat_ice_primary) matByName.mat_ice_primary.color.set(p.ice);
    if (matByName.mat_ice_shard) matByName.mat_ice_shard.color.set(p.shard);
    if (matByName.mat_snow_drift) matByName.mat_snow_drift.color.set(p.snow);
    if (matByName.mat_permafrost_rock) matByName.mat_permafrost_rock.color.set(p.rock);
    if (matByName.mat_frost_iron) matByName.mat_frost_iron.color.set(p.iron);
    if (matByName.mat_mana_core) {
      matByName.mat_mana_core.color.set(cHex);
      setDayEmissive(matByName.mat_mana_core, cHex, 0.22);
      setNightEmissive(matByName.mat_mana_core, cHex, 1.45);
    }
    if (matByName.mat_frost_rune_decal) {
      setDayEmissive(matByName.mat_frost_rune_decal, cHex, 0.16);
      setNightEmissive(matByName.mat_frost_rune_decal, cHex, 1.15);
    }
  });

  const makeSpikeGeo = (rBot, h, sides = 6) => {
    const raw = makeLatheProfile([
      [0, 0],
      [rBot * 0.96, 0],
      [rBot * 1.04, h * 0.14],
      [rBot * 0.88, h * 0.42],
      [rBot * 0.56, h * 0.74],
      [rBot * 0.18, h * 0.94],
      [0, h]
    ], sides);
    return bakeConvexEdgeHighlight(makeFaceted(raw), 0.18, 0.30);
  };

  // 1. Frozen Permafrost Base Plinth & Bedrock Outcrops
  const plinthGeo = bakeConvexEdgeHighlight(
    makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.06 * S, { segments: 2, smoothness: 2.35, taper: 0.90 }),
    0.10, 0.36
  );
  const plinthMesh = markNamedPart(makeMesh('permafrost_plinth', plinthGeo, matRock));
  plinthMesh.position.set(0, L.plinthH * 0.5, 0);
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  const rockLayout = [
    ['bedrock_front_l',  L.plinthW * 0.34, 0.14 * S,  L.plinthD * 0.36, 0.22 * S, 1.35, 0.62, 1.05, 11],
    ['bedrock_front_r', -L.plinthW * 0.26, 0.12 * S,  L.plinthD * 0.38, 0.18 * S, 1.25, 0.56, 0.95, 17],
    ['bedrock_rear_l',   L.plinthW * 0.28, 0.16 * S, -L.plinthD * 0.35, 0.24 * S, 1.40, 0.68, 1.00, 23],
    ['bedrock_rear_c',  -L.plinthW * 0.06, 0.15 * S, -L.plinthD * 0.36, 0.22 * S, 1.30, 0.66, 0.96, 29],
    ['bedrock_rear_r',  -L.plinthW * 0.38, 0.13 * S, -L.plinthD * 0.30, 0.20 * S, 1.20, 0.60, 1.08, 37]
  ];
  for (const [rName, rx, ry, rz, rRad, sx, sy, sz, rSeed] of rockLayout) {
    const rGeo = bakeConvexEdgeHighlight(
      makeFaceted(makeSmoothBlob(rRad, { wSeg: 8, hSeg: 6, amp: 0.14, freq: 2.6, scaleX: sx, scaleY: sy, scaleZ: sz, seed: rSeed })),
      0.14, 0.32
    );
    const rMesh = makeMesh(rName, rGeo, matRock);
    rMesh.position.set(rx, ry, rz);
    rMesh.rotation.set((rand() - 0.5) * 0.08, (rand() - 0.5) * 0.5, (rand() - 0.5) * 0.08);
    animGroup.add(rMesh);
    rGeo.dispose();
  }

  // 2. Sculpted Snowdrifts Hugging Both Sides of the Plinth
  const snowLayout = [
    ['snow_drift_front_c',  0.05 * S,         L.plinthH * 0.74,  L.plinthD * 0.28, 0.26 * S, 1.85, 0.44, 0.92, 41],
    ['snow_drift_rear_c',  -0.08 * S,         L.plinthH * 0.78, -L.plinthD * 0.26, 0.28 * S, 1.75, 0.48, 0.95, 47],
    ['snow_drift_end_l',    L.plinthW * 0.42, L.plinthH * 0.68,  0.04 * S,         0.22 * S, 1.15, 0.52, 1.35, 53],
    ['snow_drift_end_r',   -L.plinthW * 0.42, L.plinthH * 0.68, -0.04 * S,         0.22 * S, 1.15, 0.50, 1.30, 59]
  ];
  for (const [sName, sxPos, syPos, szPos, rSnow, sx, sy, sz, sSeed] of snowLayout) {
    const sGeo = makeSmoothBlob(rSnow, { wSeg: 10, hSeg: 7, amp: 0.09, freq: 2.2, scaleX: sx, scaleY: sy, scaleZ: sz, seed: sSeed });
    const sMesh = makeMesh(sName, sGeo, matSnow);
    sMesh.position.set(sxPos, syPos, szPos);
    animGroup.add(sMesh);
    sGeo.dispose();
  }

  // 3. Primary Glacial Ice Spike Row (Parametric spikeCount: 3, 5, or 7)
  const halfSpan = L.barrierW * 0.39;
  const midIdx = (L.spikeCount - 1) * 0.5;
  for (let i = 0; i < L.spikeCount; i++) {
    const norm = midIdx > 0 ? (i - midIdx) / midIdx : 0; // -1..+1
    const absNorm = Math.abs(norm);
    const xPos = norm * halfSpan;
    const zJitter = (i % 2 === 0 ? -0.04 : 0.05) * S;
    const hFactor = 1.0 - absNorm * 0.34 + (i === Math.floor(midIdx) ? 0.06 : 0);
    const hSpike = L.centerSpikeH * hFactor;
    const rBot = (0.21 - absNorm * 0.045) * S;

    const spGeo = makeSpikeGeo(rBot, hSpike, 6);
    const spMesh = markNamedPart(makeMesh(`ice_spike_main_${i + 1}`, spGeo, matIce));
    spMesh.position.set(xPos, L.plinthH * 0.42, zJitter);
    spMesh.rotation.set(
      (i % 2 === 0 ? 0.08 : -0.10) + (rand() - 0.5) * 0.04,
      (i * 0.52) + 0.18,
      -norm * 0.28 + (rand() - 0.5) * 0.04
    );
    animGroup.add(spMesh);
    spGeo.dispose();

    // Translucent outer frost sliver flanking alternating main spikes
    if (i % 2 === 0) {
      const shGeo = makeSpikeGeo(rBot * 0.56, hSpike * 0.62, 5);
      const shMesh = makeMesh(`ice_shard_glaze_${i + 1}`, shGeo, matShard, false);
      shMesh.position.set(xPos + (norm >= 0 ? 0.09 : -0.09) * S, L.plinthH * 0.52, zJitter + 0.09 * S);
      shMesh.rotation.set(0.22, i * 0.8 + 0.4, -norm * 0.38);
      animGroup.add(shMesh);
      shGeo.dispose();
    }
  }

  // 4. Secondary Defensive Ice Fangs (Front Cheval-de-Frise + Rear Buttresses for 4-View Polish)
  const fangCount = Math.max(2, L.spikeCount - 1);
  for (let f = 0; f < fangCount; f++) {
    const fNorm = fangCount > 1 ? (f / (fangCount - 1)) * 2 - 1 : 0;
    const fx = fNorm * (halfSpan * 0.88);
    const fangH = (0.64 + (1 - Math.abs(fNorm)) * 0.22) * S;
    const rFang = 0.115 * S;

    const fFrontGeo = makeSpikeGeo(rFang, fangH, 5);
    const fFront = makeMesh(`ice_fang_front_${f + 1}`, fFrontGeo, matIce);
    fFront.position.set(fx, L.plinthH * 0.48, L.plinthD * 0.18);
    fFront.rotation.set(0.56 + (rand() - 0.5) * 0.08, f * 0.6, -fNorm * 0.24);
    animGroup.add(fFront);
    fFrontGeo.dispose();

    const fRearGeo = makeSpikeGeo(rFang * 0.94, fangH * 0.88, 5);
    const fRear = makeMesh(`ice_fang_rear_${f + 1}`, fRearGeo, matIce);
    fRear.position.set(fx * 0.92, L.plinthH * 0.48, -L.plinthD * 0.18);
    fRear.rotation.set(-0.48 + (rand() - 0.5) * 0.08, f * 0.7 + 0.3, -fNorm * 0.20);
    animGroup.add(fRear);
    fRearGeo.dispose();
  }

  // 5. Beacon Core Pivot (Localized Frost-Mana Crystal & Optional Asymmetric Runestone Ward)
  let beaconPos = [0, L.plinthH + 0.26 * S, 0.12 * S];
  if (L.hasRuneWard) {
    const pillarW = 0.30 * S;
    const pillarD = 0.24 * S;
    const pillarGeo = bakeConvexEdgeHighlight(
      makeRoundedBox(pillarW, L.wardH, pillarD, 0.03 * S, { segments: 1, smoothness: 2.5, taper: 0.86 }),
      0.14, 0.32
    );
    const pillarMesh = markNamedPart(makeMesh('rune_ward_pillar', pillarGeo, matRock));
    pillarMesh.position.set(L.wardX, L.plinthH * 0.65 + L.wardH * 0.5, L.wardZ);
    animGroup.add(pillarMesh);
    pillarGeo.dispose();

    const bandGeo = bakeConvexEdgeHighlight(
      makeRoundedBox(pillarW + 0.036 * S, 0.055 * S, pillarD + 0.036 * S, 0.010 * S, 1, 3.0)
    );
    const rRivet = 0.014 * S;
    const rivetGeo = new THREE.SphereGeometry(rRivet, 8, 6);
    for (const [bIdx, byFrac] of [[1, 0.24], [2, 0.76]]) {
      const bandY = L.plinthH * 0.65 + L.wardH * byFrac;
      const band = makeMesh(`ward_iron_band_${bIdx}`, bandGeo, matIron);
      band.position.set(L.wardX, bandY, L.wardZ);
      animGroup.add(band);

      for (const sx of [-1, 1]) {
        const rv = makeMesh(`ward_rivet_${bIdx}_${sx > 0 ? 'l' : 'r'}`, rivetGeo, matIron);
        rv.position.set(L.wardX + sx * (pillarW * 0.42), bandY, L.wardZ + pillarD * 0.5 + 0.018 * S);
        animGroup.add(rv);
      }
    }
    bandGeo.dispose();
    rivetGeo.dispose();

    // Forged iron brace anchoring the runestone ward back into the central ice base
    makeStrutBetween(
      'ward_anchor_brace',
      [L.wardX + pillarW * 0.35, L.plinthH * 0.65 + L.wardH * 0.24, L.wardZ - pillarD * 0.2],
      [L.wardX * 0.45, L.plinthH * 0.85, 0],
      0.022 * S,
      matIron,
      { embed: 0.03 * S, radialSeg: 8, parent: animGroup }
    );

    // Recessed frost rune glyph mounted cleanly on front face of runestone
    mountSurfaceDecal('rune_ward_sigil', pillarMesh, matRuneDecal, [0.19 * S, 0.26 * S], {
      face: '+z',
      offsetUV: [0, 0],
      surfaceOffset: 0.0045 * S,
      conformToSurface: 'auto',
      parent: animGroup
    });

    // Iron cradle on top of runestone holding the glowing frost mana crystal
    const cradleGeo = bakeConvexEdgeHighlight(
      makeLatheProfile([[0, 0], [0.095 * S, 0], [0.115 * S, 0.045 * S], [0.075 * S, 0.065 * S], [0, 0.045 * S]], 6)
    );
    const cradleMesh = makeMesh('ward_crystal_cradle', cradleGeo, matIron);
    cradleMesh.position.set(L.wardX, L.plinthH * 0.65 + L.wardH - 0.01 * S, L.wardZ);
    animGroup.add(cradleMesh);
    cradleGeo.dispose();

    beaconPos = [L.wardX, L.plinthH * 0.65 + L.wardH + 0.11 * S, L.wardZ];
  } else {
    // Central iron collar seat when rune ward is disabled
    const collarGeo = bakeConvexEdgeHighlight(
      makeLatheProfile([[0, 0], [0.12 * S, 0], [0.14 * S, 0.05 * S], [0.09 * S, 0.07 * S], [0, 0.05 * S]], 6)
    );
    const collarMesh = makeMesh('center_core_cradle', collarGeo, matIron);
    collarMesh.position.set(0, L.plinthH - 0.015 * S, 0.14 * S);
    animGroup.add(collarMesh);
    collarGeo.dispose();
    beaconPos = [0, L.plinthH + 0.11 * S, 0.14 * S];
  }

  const beaconPivot = markNamedPart(mountPivotAtLocal('beacon_core_pivot', animGroup, beaconPos, {
    role: 'energy_core',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-360, 360] },
    idleMotion: { spinRpm: 12, spinAxis: 'y', bobAmpMeters: 0.018 * S, bobHz: 0.75 }
  }));

  const rCore = 0.078 * S;
  const coreGeo = bakeConvexEdgeHighlight(
    makeFaceted(makeLatheProfile([
      [0, -rCore * 1.45],
      [rCore * 0.95, -rCore * 0.25],
      [rCore, rCore * 0.20],
      [0, rCore * 1.65]
    ], 6)),
    0.20, 0.28
  );
  const coreMesh = markNamedPart(makeMesh('frost_mana_crystal', coreGeo, matCore, false));
  beaconPivot.add(coreMesh);
  coreGeo.dispose();

  // 6. Standard static_diorama Sockets & Analytical Colliders
  addSocket('front_entry', animGroup, [0, 0, L.plinthD * 0.5 + 0.05 * S], [0, 0, 0], {
    accepts: ['vfx_impact', 'vfx_status']
  });
  addSocket('snap_left', animGroup, [L.barrierW * 0.5, 0, 0], [0, Math.PI * 0.5, 0], {
    accepts: ['prop_small', 'vfx_status']
  });
  addSocket('snap_right', animGroup, [-L.barrierW * 0.5, 0, 0], [0, -Math.PI * 0.5, 0], {
    accepts: ['prop_small', 'vfx_status']
  });
  addSocket('beacon_fx', beaconPivot, [0, rCore * 1.75, 0], [0, 0, 0], {
    accepts: ['vfx_status', 'vfx_trail']
  });

  addCollider({
    name: 'col_barrier_plinth',
    type: 'box',
    parentNode: animGroup,
    center: [0, L.plinthH * 0.5, 0],
    halfExtents: [L.plinthW * 0.52, L.plinthH * 0.55, L.plinthD * 0.52],
    layer: 'terrain'
  });
  addCollider({
    name: 'col_barrier_spikes',
    type: 'box',
    parentNode: animGroup,
    center: [0, L.plinthH + L.centerSpikeH * 0.44, 0],
    halfExtents: [L.barrierW * 0.48, L.centerSpikeH * 0.46, L.plinthD * 0.40],
    layer: 'architecture'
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