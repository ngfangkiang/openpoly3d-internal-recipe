// Asset: iron_caltrop_spikes | Pack: dungeon_pack | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop (kinetic_trap_trigger) | Rig: static_diorama
// Sculpted tetrahedral iron caltrop cluster on chiseled plinth with optional anchor chains

export const meta = {
  id: 'iron_caltrop_spikes',
  name: 'Iron Caltrop Spikes',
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
  affordances: ['placeable_floor', 'area_hazard', 'trap_cluster', 'customizable_colorway'],
  sceneTags: ['dungeon', 'trap', 'caltrop', 'spikes', 'iron', 'hazard', 'medieval'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Apex of the central hero caltrop spike for status or poison drip VFX',
    front_entry: 'Front approach edge of the trap cluster for trigger or warning signifier VFX'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'forged_iron',
      options: ['forged_iron', 'venom_shinobi', 'ember_siege']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    spikeLength: {
      type: 'number',
      group: 'proportion',
      default: 0.22,
      min: 0.16,
      max: 0.30,
      step: 0.02
    },
    clusterCount: {
      type: 'number',
      group: 'structure',
      default: 5,
      min: 3,
      max: 7,
      step: 2
    },
    hasAnchorChain: {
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
      label: 'Forged Dungeon Cluster',
      values: { colorway: 'forged_iron', accentColor: '', spikeLength: 0.22, clusterCount: 5, hasAnchorChain: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Loose Scout Trio',
      values: { colorway: 'forged_iron', accentColor: '', spikeLength: 0.16, clusterCount: 3, hasAnchorChain: false, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Heavy Siege Barrage',
      values: { colorway: 'ember_siege', accentColor: '', spikeLength: 0.30, clusterCount: 7, hasAnchorChain: true, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Venomous Night Snare',
      values: { colorway: 'venom_shinobi', accentColor: '#39FF14', spikeLength: 0.24, clusterCount: 5, hasAnchorChain: true, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Unchained Wide Scatter',
      values: { colorway: 'ember_siege', accentColor: '#FF9E2C', spikeLength: 0.26, clusterCount: 7, hasAnchorChain: false, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'dungeon_spike_floor_trap',
    'iron_jaw_bear_trap',
    'wooden_barricade_spikes',
    'wall_mounted_iron_torch'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, clampInt, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeMat, makeMesh, makeStrutBetween,
    makeLatheProfile, makeRoundedBox, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['forged_iron', 'venom_shinobi', 'ember_siege'], 'forged_iron');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const spikeLength = clamp(options.spikeLength, 0.16, 0.30, 0.22);
  const clusterCount = clampInt(options.clusterCount, 3, 7, 5);
  const hasAnchorChain = options.hasAnchorChain !== undefined ? Boolean(options.hasAnchorChain) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.7, 1.4, 1.0);

  setAppliedOptions({
    colorway, accentColor, spikeLength, clusterCount, hasAnchorChain, nightMode, scale: scaleVal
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
    forged_iron:   { iron: '#3A414A', steel: '#B8C4D0', brass: '#D4A24C', stone: '#68707C', leather: '#5A3A22', rune: '#00E5FF' },
    venom_shinobi: { iron: '#2A3038', steel: '#94A6B4', brass: '#8D9E6C', stone: '#4E565E', leather: '#3F2D22', rune: '#39FF14' },
    ember_siege:   { iron: '#363034', steel: '#C2B4A8', brass: '#D98C3C', stone: '#5C5552', leather: '#663820', rune: '#FF6B2B' }
  };
  const pal = PALETTES[colorway] || PALETTES.forged_iron;
  const runeHex = resolveHex(accentColor, pal.rune);

  const S = scaleVal;
  const sinEl = 0.38;
  const cosEl = Math.sqrt(1 - sinEl * sinEl);
  const heroSpikeLen = spikeLength * 1.14 * S;
  const satSpikeLen = spikeLength * 0.90 * S;
  const rHeroTip = 0.008 * S;
  const rSatTip = 0.0065 * S;
  const rHeroFootprint = heroSpikeLen * cosEl + rHeroTip;
  const rSatFootprint = satSpikeLen * cosEl + rSatTip;
  const plinthH = 0.036 * S;
  const rPlinth = rHeroFootprint * 1.18;
  const satCount = Math.max(2, clusterCount - 1);
  const minRingFromPlinth = rPlinth + rSatFootprint + 0.032 * S;
  const minRingFromNeighbors = (rSatFootprint + 0.016 * S) / Math.max(0.25, Math.sin(Math.PI / satCount));
  const rRing = Math.max(minRingFromPlinth, minRingFromNeighbors);
  const heroGroundY = plinthH - 0.005 * S;
  const heroHubY = heroGroundY + heroSpikeLen * sinEl + rHeroTip;
  const satHubY = satSpikeLen * sinEl + rSatTip;
  const rHeroHub = heroSpikeLen * 0.22;
  const rSatHub = satSpikeLen * 0.22;
  const stakeDist = rPlinth + 0.055 * S;
  const stakeH = 0.24 * S;

  const L = strictLayout({
    S, sinEl, cosEl, heroSpikeLen, satSpikeLen,
    rHeroTip, rSatTip, rHeroFootprint, rSatFootprint,
    plinthH, rPlinth, satCount, rRing,
    heroGroundY, heroHubY, satHubY, rHeroHub, rSatHub,
    stakeDist, stakeH, clusterCount, hasAnchorChain
  });

  const matIron = makeMat('mat_caltrop_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.32, metalness: 0.56, hdrMetalness: 0.88,
    microTexture: true, microKind: 'metal', weathering: roleProfile.weatheringPreset
  });
  const matSteel = makeMat('mat_caltrop_steel', 'primary_surface', {
    color: pal.steel, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92,
    microTexture: true, microKind: 'metal'
  });
  const matBrass = makeMat('mat_caltrop_brass', 'secondary_trim', {
    color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matStone = makeMat('mat_caltrop_stone', 'stone_mineral', {
    color: pal.stone, roughness: 0.88, metalness: 0.02,
    microTexture: true, microKind: 'stone', weathering: roleProfile.weatheringPreset
  });
  const matLeather = makeMat('mat_caltrop_leather', 'cloth_accent', {
    color: pal.leather, roughness: 0.76, metalness: 0.02,
    microTexture: true, microKind: 'leather'
  });
  const matRune = makeMat('mat_caltrop_rune', 'emissive_core', {
    color: runeHex, roughness: 0.14, metalness: 0.18,
    emissive: runeHex, emissiveIntensity: nightMode ? 1.45 : 0.20,
    dayEmissive: runeHex, dayEmissiveIntensity: 0.20,
    nightEmissive: runeHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.forged_iron;
    const gHex = rHex(applied.accentColor, p.rune);
    if (matByName.mat_caltrop_iron) matByName.mat_caltrop_iron.color.set(p.iron);
    if (matByName.mat_caltrop_steel) matByName.mat_caltrop_steel.color.set(p.steel);
    if (matByName.mat_caltrop_brass) matByName.mat_caltrop_brass.color.set(p.brass);
    if (matByName.mat_caltrop_stone) matByName.mat_caltrop_stone.color.set(p.stone);
    if (matByName.mat_caltrop_leather) matByName.mat_caltrop_leather.color.set(p.leather);
    if (matByName.mat_caltrop_rune) {
      matByName.mat_caltrop_rune.color.set(gHex);
      setDayEmissive(matByName.mat_caltrop_rune, gHex, 0.20);
      setNightEmissive(matByName.mat_caltrop_rune, gHex, 1.45);
    }
  });

  // Central chiseled octagonal anchor plinth
  const plinthGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
    [0, 0],
    [L.rPlinth * 0.98, 0],
    [L.rPlinth, L.plinthH * 0.26],
    [L.rPlinth * 0.96, L.plinthH * 0.78],
    [L.rPlinth * 0.88, L.plinthH],
    [0, L.plinthH]
  ], 8)));
  const plinthMesh = markNamedPart(makeMesh('trap_anchor_plinth', plinthGeo, matStone));
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  const rimGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
    [L.rPlinth * 0.82, L.plinthH - 0.002 * S],
    [L.rPlinth * 0.94, L.plinthH - 0.002 * S],
    [L.rPlinth * 0.94, L.plinthH + 0.009 * S],
    [L.rPlinth * 0.84, L.plinthH + 0.011 * S],
    [L.rPlinth * 0.80, L.plinthH + 0.004 * S],
    [L.rPlinth * 0.82, L.plinthH - 0.002 * S]
  ], 8)));
  const rimMesh = markNamedPart(makeMesh('plinth_iron_bezel', rimGeo, matIron));
  animGroup.add(rimMesh);
  rimGeo.dispose();

  // Etched circular dungeon hazard crest decal on plinth top
  const matHazardDecal = makeCanvasDecal('mat_caltrop_hazard_decal', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    const rOuter = w * 0.46;
    ctx2d.fillStyle = '#2B3038';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rOuter, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 10;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rOuter * 0.88, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.strokeStyle = '#8E99A8';
    ctx2d.lineWidth = 4;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rOuter * 0.62, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.fillStyle = '#D4A24C';
    for (let i = 0; i < 3; i++) {
      const a = (i * Math.PI * 2) / 3 - Math.PI / 2;
      ctx2d.beginPath();
      ctx2d.moveTo(cx + Math.cos(a) * rOuter * 0.78, cy + Math.sin(a) * rOuter * 0.78);
      ctx2d.lineTo(cx + Math.cos(a + 0.28) * rOuter * 0.24, cy + Math.sin(a + 0.28) * rOuter * 0.24);
      ctx2d.lineTo(cx + Math.cos(a - 0.28) * rOuter * 0.24, cy + Math.sin(a - 0.28) * rOuter * 0.24);
      ctx2d.closePath();
      ctx2d.fill();
    }
  }, { width: 256, height: 256, clipCircle: true, roughness: 0.36, metalness: 0.28 });

  const decalDiam = L.rPlinth * 1.48;
  mountSurfaceDecal('plinth_hazard_sigil', plinthMesh, matHazardDecal, [decalDiam, decalDiam], {
    face: '+y',
    shape: 'circle',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // Central recessed rune core crystal beneath the hero caltrop
  const runeCoreGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.026 * S, 0)));
  const runeCore = markNamedPart(makeMesh('plinth_rune_core', runeCoreGeo, matRune, false));
  runeCore.position.set(0, L.plinthH + 0.012 * S, 0);
  runeCore.scale.set(1.2, 0.55, 1.2);
  animGroup.add(runeCore);
  runeCoreGeo.dispose();

  // Reusable helper to build a sculpted 4-spike tetrahedral iron caltrop
  const upVec = new THREE.Vector3(0, 1, 0);
  const buildCaltropUnit = (prefix, cx, cz, yGround, spLen, rTip, rHub, yawRad, isHero) => {
    const yHub = yGround + spLen * L.sinEl + rTip;

    // Faceted forged hub
    const hubGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(rHub, 1)));
    const hubMesh = makeMesh(`${prefix}_hub`, hubGeo, matIron);
    hubMesh.position.set(cx, yHub, cz);
    hubMesh.rotation.y = yawRad;
    if (isHero) markNamedPart(hubMesh);
    animGroup.add(hubMesh);
    hubGeo.dispose();

    // Sculpted barbed spike profile (watertight [0, y0] to [0, y1])
    const rBase = rHub * 0.58;
    const rNeck = rBase * 0.56;
    const rBarb = rBase * 0.68;
    const spikeGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
      [0, 0],
      [rBase * 1.15, 0],
      [rBase * 1.15, spLen * 0.14],
      [rBase * 0.88, spLen * 0.22],
      [rNeck, spLen * 0.62],
      [rBarb, spLen * 0.68],
      [rNeck * 0.72, spLen * 0.74],
      [rTip, spLen - rTip * 0.6],
      [0, spLen]
    ], 8)));

    const dirs = [
      new THREE.Vector3(0, 1, 0)
    ];
    for (let k = 0; k < 3; k++) {
      const az = yawRad + (k * Math.PI * 2) / 3;
      dirs.push(new THREE.Vector3(Math.cos(az) * L.cosEl, -L.sinEl, Math.sin(az) * L.cosEl).normalize());
    }

    dirs.forEach((dir, idx) => {
      const spMat = idx === 0 ? matSteel : matIron;
      const spMesh = makeMesh(`${prefix}_spike_${idx + 1}`, spikeGeo, spMat);
      spMesh.position.set(cx, yHub, cz);
      spMesh.quaternion.setFromUnitVectors(upVec, dir);
      if (isHero && idx === 0) markNamedPart(spMesh);
      animGroup.add(spMesh);

      // Forged foot socket lugs on central plinth for hero tripod feet
      if (isHero && idx > 0) {
        const fx = cx + dir.x * spLen;
        const fz = cz + dir.z * spLen;
        const lugGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, 0.022 * S, 0.044 * S, 0.006 * S, 1, 2.8));
        const lug = makeMesh(`${prefix}_socket_lug_${idx}`, lugGeo, matBrass);
        lug.position.set(fx, L.plinthH + 0.005 * S, fz);
        lug.rotation.y = yawRad + (idx * Math.PI * 2) / 3;
        animGroup.add(lug);
        lugGeo.dispose();
      }
    });
    spikeGeo.dispose();

    // Chunky brass reinforcing collar at base of upright spike
    const collarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, 0],
      [rBase * 1.32, 0],
      [rBase * 1.38, spLen * 0.07],
      [rBase * 1.24, spLen * 0.16],
      [0, spLen * 0.16]
    ], 10));
    const collarMesh = makeMesh(`${prefix}_collar`, collarGeo, matBrass);
    collarMesh.position.set(cx, yHub + rHub * 0.36, cz);
    animGroup.add(collarMesh);
    collarGeo.dispose();

    // Localized glowing rune/venom/ember tip ring on upright spike
    const tipBandGeo = makeLatheProfile([
      [0, 0],
      [rBarb * 1.06, 0],
      [rBarb * 1.08, spLen * 0.055],
      [rNeck * 0.78, spLen * 0.11],
      [0, spLen * 0.11]
    ], 8);
    const tipBand = makeMesh(`${prefix}_tip_band`, tipBandGeo, matRune, false);
    tipBand.position.set(cx, yHub + spLen * 0.64, cz);
    animGroup.add(tipBand);
    tipBandGeo.dispose();

    return { cx, cz, yHub, topY: yHub + spLen };
  };

  // Build central hero caltrop
  const heroInfo = buildCaltropUnit(
    'hero_caltrop', 0, 0, L.heroGroundY,
    L.heroSpikeLen, L.rHeroTip, L.rHeroHub,
    Math.PI / 6, true
  );

  // Build satellite caltrops with sum-of-radii spacing
  const satInfos = [];
  for (let i = 0; i < L.satCount; i++) {
    const baseAngle = (i * Math.PI * 2) / L.satCount + 0.35;
    const jitterR = (rand() - 0.5) * 0.022 * S;
    const dist = L.rRing + jitterR;
    const sx = Math.cos(baseAngle) * dist;
    const sz = Math.sin(baseAngle) * dist;
    const localScale = 0.90 + (rand() - 0.5) * 0.12;
    const yaw = baseAngle + rand() * Math.PI * 0.65;
    const info = buildCaltropUnit(
      `sat_caltrop_${i + 1}`, sx, sz, 0,
      L.satSpikeLen * localScale, L.rSatTip * localScale, L.rSatHub * localScale,
      yaw, false
    );
    satInfos.push({ ...info, angle: baseAngle });
  }

  // Optional forged anchor chains + asymmetric iron retrieval stake
  if (L.hasAnchorChain) {
    const shackleGeo = new THREE.TorusGeometry(0.024 * S, 0.0075 * S, 6, 12);
    for (let i = 0; i < satInfos.length; i++) {
      const sat = satInfos[i];
      const anchorX = Math.cos(sat.angle) * (L.rPlinth * 0.88);
      const anchorZ = Math.sin(sat.angle) * (L.rPlinth * 0.88);
      const anchorY = L.plinthH * 0.62;

      const shackle = makeMesh(`chain_shackle_${i + 1}`, shackleGeo, matBrass);
      shackle.position.set(anchorX, anchorY, anchorZ);
      shackle.rotation.set(Math.PI / 2, sat.angle, 0);
      animGroup.add(shackle);

      makeStrutBetween(
        `anchor_chain_link_${i + 1}`,
        [anchorX, anchorY, anchorZ],
        [sat.cx, sat.yHub * 0.85, sat.cz],
        [0.011 * S, 0.0095 * S],
        matIron,
        { embed: 0.014 * S, radialSeg: 8, parent: animGroup }
      );
    }
    shackleGeo.dispose();

    // Asymmetric retrieval stake driven at rear-left gap between satellites
    const stakeAngle = Math.PI * 0.82;
    const stakeX = Math.cos(stakeAngle) * L.stakeDist;
    const stakeZ = Math.sin(stakeAngle) * L.stakeDist;

    const stakeGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
      [0, 0],
      [0.018 * S, 0],
      [0.022 * S, L.stakeH * 0.65],
      [0.028 * S, L.stakeH * 0.86],
      [0.020 * S, L.stakeH],
      [0, L.stakeH]
    ], 6)));
    const stakeMesh = markNamedPart(makeMesh('retrieval_iron_stake', stakeGeo, matIron));
    stakeMesh.position.set(stakeX, 0, stakeZ);
    stakeMesh.rotation.z = 0.12;
    animGroup.add(stakeMesh);
    stakeGeo.dispose();

    const gripGeo = makeLatheProfile([
      [0, 0],
      [0.026 * S, 0],
      [0.029 * S, L.stakeH * 0.14],
      [0.026 * S, L.stakeH * 0.28],
      [0, L.stakeH * 0.28]
    ], 10);
    const gripMesh = makeMesh('stake_leather_wrap', gripGeo, matLeather);
    gripMesh.position.set(stakeX - 0.014 * S, L.stakeH * 0.44, stakeZ);
    gripMesh.rotation.z = 0.12;
    animGroup.add(gripMesh);
    gripGeo.dispose();

    const pullRingGeo = new THREE.TorusGeometry(0.034 * S, 0.009 * S, 8, 14);
    const pullRing = makeMesh('stake_pull_ring', pullRingGeo, matBrass);
    pullRing.position.set(stakeX - 0.028 * S, L.stakeH * 0.94, stakeZ);
    pullRing.rotation.set(0, stakeAngle, 0.22);
    animGroup.add(pullRing);
    pullRingGeo.dispose();
  }

  addSocket('top_stack', animGroup, [0, heroInfo.topY, 0], [0, 0, 0], {
    accepts: ['vfx_status', 'vfx_impact']
  });
  addSocket('front_entry', animGroup, [0, L.plinthH, L.rRing + L.rSatFootprint], [0, 0, 0], {
    accepts: ['vfx_status']
  });

  addAutoCollider(animGroup, {
    name: 'col_caltrop_cluster',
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