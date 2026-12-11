// Asset: carved_rune_circle | Pack: dungeon_pack | OpenPoly3D V1.0 Recipe
// Stepped chiseled stone rune dais with 512px arcane sigil, rotary inlay ring, optional runestone pylons & floating focus crystal.
export const meta = {
  id: 'carved_rune_circle',
  name: 'Carved Rune Circle',
  pack: 'dungeon_pack',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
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
  affordances: ['placeable_floor', 'magical_trigger', 'teleport_pad', 'customizable_colorway'],
  sceneTags: ['dungeon', 'rune', 'circle', 'magic', 'arcane', 'altar', 'stone', 'prop', 'fantasy'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Center of the carved rune dais for summoning relics, braziers, or characters',
    slot_1: 'Front-left runic altar offering spot on the outer stone ring',
    slot_2: 'Rear-right runic altar offering spot on the outer stone ring',
    vfx_emitter: 'Center upward arcane beam and rune aura emission anchor'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'arcane_basalt',
      options: ['arcane_basalt', 'mossy_granite', 'obsidian_ember']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    circleRadius: {
      type: 'number',
      group: 'proportion',
      default: 1.15,
      min: 0.85,
      max: 1.45,
      step: 0.05
    },
    pylonCount: {
      type: 'integer',
      group: 'structure',
      default: 4,
      min: 0,
      max: 6,
      step: 2
    },
    hasCentralFocus: {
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
      label: 'Arcane Basalt Circle',
      values: { colorway: 'arcane_basalt', accentColor: '', circleRadius: 1.15, pylonCount: 4, hasCentralFocus: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Floor Seal',
      values: { colorway: 'mossy_granite', accentColor: '', circleRadius: 0.85, pylonCount: 0, hasCentralFocus: false, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Grand Obsidian Sanctum',
      values: { colorway: 'obsidian_ember', accentColor: '', circleRadius: 1.45, pylonCount: 6, hasCentralFocus: true, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Awakened Night Ritual',
      values: { colorway: 'arcane_basalt', accentColor: '#00E5FF', circleRadius: 1.20, pylonCount: 4, hasCentralFocus: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Open Summoning Dais',
      values: { colorway: 'obsidian_ember', accentColor: '#FF3B6B', circleRadius: 1.30, pylonCount: 6, hasCentralFocus: false, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'ancient_runestone_obelisk',
    'arcane_brazier_stand',
    'dungeon_stone_altar',
    'glowing_mana_crystal_cluster'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, clampInt, pick, resolveHex, strictLayout,
    mountPivotAtLocal, makeMat, makeMesh, makeRoundedBox, makeLatheProfile,
    makeTaperedTube, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal, inferSpatialPropRoleProfile,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['arcane_basalt', 'mossy_granite', 'obsidian_ember'], 'arcane_basalt');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const circleRadius = clamp(options.circleRadius, 0.85, 1.45, 1.15);
  const pylonCount = Math.round(clampInt(options.pylonCount, 0, 6, 4) / 2) * 2;
  const hasCentralFocus = options.hasCentralFocus !== undefined ? Boolean(options.hasCentralFocus) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, circleRadius, pylonCount, hasCentralFocus, nightMode, scale: scaleVal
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
    arcane_basalt:  { stone: '#68717E', stoneDark: '#434A54', brass: '#D4A24C', iron: '#343B44', glow: '#00E5FF', sigilBg: '#2C323B' },
    mossy_granite:  { stone: '#7C847B', stoneDark: '#4F594E', brass: '#C49A48', iron: '#3E4640', glow: '#3FB950', sigilBg: '#323B33' },
    obsidian_ember: { stone: '#49454E', stoneDark: '#2C2932', brass: '#D98E42', iron: '#2A2830', glow: '#FF9E2C', sigilBg: '#231F28' }
  };
  const pal = PALETTES[colorway] || PALETTES.arcane_basalt;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const rCircle = circleRadius * S;
  const plinthH = 0.11 * S;
  const innerStepH = 0.046 * S;
  const slabTopY = plinthH + innerStepH;
  const rInnerSlab = rCircle * 0.68;
  const rSpinRing = rCircle * 0.56;
  const rRimRing = rCircle * 0.84;
  const rPylonOrbit = rCircle * 0.86;
  const pylonH = 0.62 * S;
  const focusY = slabTopY + 0.34 * S;

  const L = strictLayout({
    S, rCircle, plinthH, innerStepH, slabTopY,
    rInnerSlab, rSpinRing, rRimRing, rPylonOrbit, pylonH, focusY,
    pylonCount, hasCentralFocus
  });

  const matStone = makeMat('mat_rune_stone', 'stone_mineral', {
    color: pal.stone,
    roughness: 0.88,
    metalness: 0.03,
    microTexture: true,
    microKind: 'stone',
    weathering: roleProfile.weatheringPreset
  });
  const matStoneDark = makeMat('mat_rune_stone_dark', 'secondary_trim', {
    color: pal.stoneDark,
    roughness: 0.84,
    metalness: 0.04,
    microTexture: true,
    microKind: 'stone',
    weathering: roleProfile.weatheringPreset
  });
  const matBrass = makeMat('mat_rune_brass', 'metal_hardware', {
    color: pal.brass,
    roughness: 0.28,
    metalness: 0.56,
    hdrMetalness: 0.90
  });
  const matIron = makeMat('mat_rune_iron', 'metal_hardware', {
    color: pal.iron,
    roughness: 0.34,
    metalness: 0.54,
    hdrMetalness: 0.86
  });
  const matGlow = makeMat('mat_rune_glow', 'emissive_core', {
    color: glowHex,
    roughness: 0.12,
    metalness: 0.14,
    emissive: glowHex,
    emissiveIntensity: nightMode ? 1.45 : 0.28,
    dayEmissive: glowHex,
    dayEmissiveIntensity: 0.28,
    nightEmissive: glowHex,
    nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  const matSigilDecal = makeCanvasDecal('mat_rune_circle_decal', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    const rMax = w * 0.48;

    ctx2d.fillStyle = pal.sigilBg;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rMax, 0, Math.PI * 2);
    ctx2d.fill();

    ctx2d.strokeStyle = pal.brass;
    ctx2d.lineWidth = 6;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rMax * 0.94, 0, Math.PI * 2);
    ctx2d.stroke();

    ctx2d.strokeStyle = glowHex;
    ctx2d.lineWidth = 5;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rMax * 0.86, 0, Math.PI * 2);
    ctx2d.stroke();

    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rMax * 0.66, 0, Math.PI * 2);
    ctx2d.stroke();

    ctx2d.lineWidth = 3.5;
    for (let s = 0; s < 2; s++) {
      ctx2d.beginPath();
      for (let i = 0; i < 4; i++) {
        const a = (i * Math.PI * 0.5) + (s * Math.PI * 0.25);
        const px = cx + Math.cos(a) * rMax * 0.64;
        const py = cy + Math.sin(a) * rMax * 0.64;
        if (i === 0) ctx2d.moveTo(px, py);
        else ctx2d.lineTo(px, py);
      }
      ctx2d.closePath();
      ctx2d.stroke();
    }

    ctx2d.strokeStyle = glowHex;
    ctx2d.lineWidth = 4;
    for (let i = 0; i < 16; i++) {
      const a = (i / 16) * Math.PI * 2;
      ctx2d.save();
      ctx2d.translate(cx + Math.cos(a) * rMax * 0.76, cy + Math.sin(a) * rMax * 0.76);
      ctx2d.rotate(a + Math.PI * 0.5);
      ctx2d.beginPath();
      ctx2d.moveTo(0, -14);
      ctx2d.lineTo(0, 14);
      if (i % 3 === 0) {
        ctx2d.moveTo(-7, -6);
        ctx2d.lineTo(0, -13);
        ctx2d.lineTo(7, -6);
        ctx2d.moveTo(-6, 5);
        ctx2d.lineTo(6, -1);
      } else if (i % 3 === 1) {
        ctx2d.moveTo(-6, -9);
        ctx2d.lineTo(6, 0);
        ctx2d.lineTo(-6, 9);
      } else {
        ctx2d.moveTo(-7, -10);
        ctx2d.lineTo(7, -4);
        ctx2d.moveTo(-7, 4);
        ctx2d.lineTo(7, 10);
      }
      ctx2d.stroke();
      ctx2d.restore();
    }

    ctx2d.strokeStyle = pal.brass;
    ctx2d.lineWidth = 4;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rMax * 0.34, 0, Math.PI * 2);
    ctx2d.stroke();

    ctx2d.fillStyle = glowHex;
    for (let i = 0; i < 8; i++) {
      const a = (i / 8) * Math.PI * 2;
      const dx = cx + Math.cos(a) * rMax * 0.48;
      const dy = cy + Math.sin(a) * rMax * 0.48;
      ctx2d.beginPath();
      ctx2d.arc(dx, dy, i % 2 === 0 ? 6 : 4, 0, Math.PI * 2);
      ctx2d.fill();
    }
  }, {
    size: 512,
    clipCircle: true,
    roughness: 0.42,
    metalness: 0.16,
    emissive: glowHex,
    emissiveIntensity: nightMode ? 1.15 : 0.24,
    dayEmissive: glowHex,
    dayEmissiveIntensity: 0.24,
    nightEmissive: glowHex,
    nightEmissiveIntensity: 1.15,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.arcane_basalt;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_rune_stone) matByName.mat_rune_stone.color.set(p.stone);
    if (matByName.mat_rune_stone_dark) matByName.mat_rune_stone_dark.color.set(p.stoneDark);
    if (matByName.mat_rune_brass) matByName.mat_rune_brass.color.set(p.brass);
    if (matByName.mat_rune_iron) matByName.mat_rune_iron.color.set(p.iron);
    if (matByName.mat_rune_glow) {
      matByName.mat_rune_glow.color.set(gHex);
      setDayEmissive(matByName.mat_rune_glow, gHex, 0.28);
      setNightEmissive(matByName.mat_rune_glow, gHex, 1.45);
    }
    if (matByName.mat_rune_circle_decal) {
      setDayEmissive(matByName.mat_rune_circle_decal, gHex, 0.24);
      setNightEmissive(matByName.mat_rune_circle_decal, gHex, 1.15);
    }
  });

  const plinthGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [L.rCircle * 1.03, 0],
    [L.rCircle * 1.01, L.plinthH * 0.42],
    [L.rCircle * 0.96, L.plinthH * 0.74],
    [L.rCircle * 0.92, L.plinthH],
    [0, L.plinthH]
  ], 16, null, 36));
  const plinthMesh = markNamedPart(makeMesh('rune_plinth_base', plinthGeo, matStone));
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  const innerSlabGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, L.plinthH - 0.018 * S],
    [L.rInnerSlab * 1.04, L.plinthH - 0.018 * S],
    [L.rInnerSlab * 1.02, L.plinthH + L.innerStepH * 0.55],
    [L.rInnerSlab * 0.97, L.slabTopY],
    [0, L.slabTopY]
  ], 24, null, 34));
  const innerSlabMesh = markNamedPart(makeMesh('rune_inner_slab', innerSlabGeo, matStoneDark));
  animGroup.add(innerSlabMesh);
  innerSlabGeo.dispose();

  const sigilDiameter = L.rInnerSlab * 1.62;
  mountSurfaceDecal('rune_circle_sigil_decal', innerSlabMesh, matSigilDecal, [sigilDiameter, sigilDiameter], {
    face: '+y',
    shape: 'circle',
    surfaceOffset: 0.005 * S,
    parent: animGroup
  });

  const rimBandPts = [];
  for (let i = 0; i < 24; i++) {
    const a = (i / 24) * Math.PI * 2;
    rimBandPts.push([Math.cos(a) * L.rCircle * 0.975, L.plinthH * 0.54, Math.sin(a) * L.rCircle * 0.975]);
  }
  const outerBandGeo = bakeConvexEdgeHighlight(makeTaperedTube(rimBandPts, 0.022 * S, 36, 8, {
    closed: true,
    profile: 'd_trim',
    aspect: 1.25,
    normalHint: [0, 1, 0]
  }));
  const outerBandMesh = markNamedPart(makeMesh('rune_outer_band', outerBandGeo, matIron));
  animGroup.add(outerBandMesh);
  outerBandGeo.dispose();

  const rimBlockGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.32 * S, 0.044 * S, 0.16 * S, 0.014 * S, 1, 2.35));
  const rivetGeo = new THREE.SphereGeometry(0.016 * S, 8, 6);
  for (let i = 0; i < 8; i++) {
    const a = (i / 8) * Math.PI * 2 + Math.PI / 8;
    const block = makeMesh(`rune_rim_slab_${i + 1}`, rimBlockGeo, matStone);
    block.position.set(
      Math.cos(a) * L.rRimRing,
      L.plinthH + 0.008 * S + (rand() - 0.5) * 0.006 * S,
      Math.sin(a) * L.rRimRing
    );
    block.rotation.set((rand() - 0.5) * 0.04, -a + Math.PI * 0.5, (rand() - 0.5) * 0.04);
    animGroup.add(block);

    const rivet = makeMesh(`rune_band_rivet_${i + 1}`, rivetGeo, matBrass);
    rivet.position.set(
      Math.cos(a) * (L.rCircle * 0.985),
      L.plinthH * 0.54,
      Math.sin(a) * (L.rCircle * 0.985)
    );
    animGroup.add(rivet);
  }
  rimBlockGeo.dispose();
  rivetGeo.dispose();

  const channelLen = (L.rCircle * 0.90) - (L.rInnerSlab * 0.96);
  const channelMidR = (L.rInnerSlab * 0.96 + L.rCircle * 0.90) * 0.5;
  const channelGeo = makeRoundedBox(0.048 * S, 0.022 * S, channelLen, 0.006 * S, 1, 2.5);
  const channelFrameGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.086 * S, 0.028 * S, channelLen + 0.03 * S, 0.008 * S, 1, 2.5));
  for (let i = 0; i < 4; i++) {
    const a = i * Math.PI * 0.5;
    const frame = makeMesh(`rune_channel_frame_${i + 1}`, channelFrameGeo, matIron);
    frame.position.set(Math.sin(a) * channelMidR, L.plinthH + 0.006 * S, Math.cos(a) * channelMidR);
    frame.rotation.y = a;
    animGroup.add(frame);

    const strip = makeMesh(`rune_channel_glow_${i + 1}`, channelGeo, matGlow, false);
    strip.position.set(Math.sin(a) * channelMidR, L.plinthH + 0.015 * S, Math.cos(a) * channelMidR);
    strip.rotation.y = a;
    animGroup.add(strip);
  }
  channelGeo.dispose();
  channelFrameGeo.dispose();

  const spinRingPivot = markNamedPart(mountPivotAtLocal('rune_ring_pivot', animGroup, [0, L.slabTopY + 0.012 * S, 0], {
    role: 'vfx_spinner',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-360, 360] },
    idleMotion: { spinRpm: 10, spinAxis: 'y' }
  }));

  const spinPts = [];
  for (let i = 0; i < 24; i++) {
    const a = (i / 24) * Math.PI * 2;
    spinPts.push([Math.cos(a) * L.rSpinRing, 0, Math.sin(a) * L.rSpinRing]);
  }
  const spinRingGeo = bakeConvexEdgeHighlight(makeTaperedTube(spinPts, 0.018 * S, 36, 8, {
    closed: true,
    profile: 'd_trim',
    aspect: 1.1,
    normalHint: [0, 1, 0]
  }));
  const spinRingMesh = markNamedPart(makeMesh('rune_spin_ring', spinRingGeo, matBrass));
  spinRingPivot.add(spinRingMesh);
  spinRingGeo.dispose();

  const studGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.024 * S, 0.026 * S, 0.006 * S, 1, 2.5));
  for (let i = 0; i < 6; i++) {
    const a = (i / 6) * Math.PI * 2;
    const stud = makeMesh(`rune_ring_stud_${i + 1}`, studGeo, i % 2 === 0 ? matGlow : matBrass, i % 2 !== 0);
    stud.position.set(Math.cos(a) * L.rSpinRing, 0.008 * S, Math.sin(a) * L.rSpinRing);
    stud.rotation.y = -a + Math.PI * 0.5;
    spinRingPivot.add(stud);
  }
  studGeo.dispose();

  const tabletGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.18 * S, 0.036 * S, 0.13 * S, 0.008 * S, 1, 2.4));
  const offeringTablet = markNamedPart(makeMesh('rune_offering_tablet', tabletGeo, matStoneDark));
  offeringTablet.position.set(L.rCircle * 0.52, L.slabTopY + 0.006 * S, L.rCircle * 0.36);
  offeringTablet.rotation.set(0.05, -0.58, -0.04);
  animGroup.add(offeringTablet);
  tabletGeo.dispose();

  const shardGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.042 * S, 0)));
  for (const [si, sx, sy, sz, sc] of [[1, 0.56, 0.032, 0.32, 1.0], [2, 0.49, 0.026, 0.41, 0.72]]) {
    const shard = makeMesh(`rune_offering_shard_${si}`, shardGeo, matGlow, false);
    shard.position.set(L.rCircle * sx, L.slabTopY + sy * S, L.rCircle * sz);
    shard.scale.set(sc * 0.72, sc * 1.45, sc * 0.72);
    shard.rotation.set(0.18 * si, 0.9 * si, -0.22 * si);
    animGroup.add(shard);
  }
  shardGeo.dispose();

  const shacklePlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.032 * S, 0.11 * S, 0.008 * S, 1, 2.6));
  const shackleRingGeo = new THREE.TorusGeometry(0.042 * S, 0.010 * S, 8, 14);
  for (const [ki, a] of [[1, Math.PI * 1.18], [2, Math.PI * 1.32]]) {
    const plate = makeMesh(`rune_shackle_plate_${ki}`, shacklePlateGeo, matIron);
    plate.position.set(Math.cos(a) * L.rRimRing, L.plinthH + 0.012 * S, Math.sin(a) * L.rRimRing);
    plate.rotation.y = -a;
    animGroup.add(plate);

    const ring = makeMesh(`rune_shackle_ring_${ki}`, shackleRingGeo, matBrass);
    ring.position.set(Math.cos(a) * (L.rRimRing + 0.024 * S), L.plinthH + 0.036 * S, Math.sin(a) * (L.rRimRing + 0.024 * S));
    ring.rotation.set(Math.PI * 0.36, -a + Math.PI * 0.5, 0);
    animGroup.add(ring);
  }
  shacklePlateGeo.dispose();
  shackleRingGeo.dispose();

  if (L.pylonCount > 0) {
    const baseCollarGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.22 * S, 0.08 * S, 0.22 * S, 0.014 * S, 1, 2.6));
    const shaftGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.16 * S, L.pylonH, 0.16 * S, 0.018 * S, { segments: 2, smoothness: 2.35, taper: 0.68 }));
    const capGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.ConeGeometry(0.084 * S, 0.13 * S, 4)));
    const strapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.155 * S, 0.036 * S, 0.155 * S, 0.008 * S, 1, 2.6));
    const runeInsetGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.032 * S, 0)));

    for (let i = 0; i < L.pylonCount; i++) {
      const a = (i / L.pylonCount) * Math.PI * 2 + Math.PI / L.pylonCount;
      const px = Math.cos(a) * L.rPylonOrbit;
      const pz = Math.sin(a) * L.rPylonOrbit;
      const yaw = Math.atan2(-px, -pz);

      const collar = makeMesh(`rune_pylon_collar_${i + 1}`, baseCollarGeo, matIron);
      collar.position.set(px, L.plinthH + 0.022 * S, pz);
      collar.rotation.y = yaw;
      animGroup.add(collar);

      const tiltX = (rand() - 0.5) * 0.05;
      const tiltZ = (rand() - 0.5) * 0.05;
      const shaft = markNamedPart(makeMesh(`rune_pylon_shaft_${i + 1}`, shaftGeo, matStone));
      shaft.position.set(px, L.plinthH + 0.04 * S + L.pylonH * 0.5, pz);
      shaft.rotation.set(tiltX, yaw, tiltZ);
      animGroup.add(shaft);

      const cap = makeMesh(`rune_pylon_cap_${i + 1}`, capGeo, matStoneDark);
      cap.position.set(px, L.plinthH + 0.035 * S + L.pylonH + 0.062 * S, pz);
      cap.rotation.set(tiltX, yaw + Math.PI * 0.25, tiltZ);
      animGroup.add(cap);

      const strap = makeMesh(`rune_pylon_band_${i + 1}`, strapGeo, matBrass);
      strap.position.set(px, L.plinthH + 0.04 * S + L.pylonH * 0.68, pz);
      strap.rotation.set(tiltX, yaw, tiltZ);
      animGroup.add(strap);

      const inset = makeMesh(`rune_pylon_gem_${i + 1}`, runeInsetGeo, matGlow, false);
      inset.position.set(
        px - Math.cos(a) * 0.072 * S,
        L.plinthH + 0.04 * S + L.pylonH * 0.52,
        pz - Math.sin(a) * 0.072 * S
      );
      inset.scale.set(0.65, 1.55, 0.65);
      inset.rotation.y = yaw;
      animGroup.add(inset);
    }

    baseCollarGeo.dispose();
    shaftGeo.dispose();
    capGeo.dispose();
    strapGeo.dispose();
    runeInsetGeo.dispose();
  }

  let corePivot = null;
  if (L.hasCentralFocus) {
    const cradleGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, 0],
      [0.18 * S, 0],
      [0.16 * S, 0.032 * S],
      [0.11 * S, 0.064 * S],
      [0.095 * S, 0.088 * S],
      [0, 0.088 * S]
    ], 16, null, 34));
    const cradleMesh = markNamedPart(makeMesh('rune_focus_cradle', cradleGeo, matBrass));
    cradleMesh.position.set(0, L.slabTopY - 0.012 * S, 0);
    animGroup.add(cradleMesh);
    cradleGeo.dispose();

    for (let i = 0; i < 3; i++) {
      const a = (i / 3) * Math.PI * 2 + Math.PI / 6;
      const ca = Math.cos(a);
      const sa = Math.sin(a);
      const prongGeo = makeTaperedTube([
        [ca * 0.11 * S, L.slabTopY + 0.02 * S, sa * 0.11 * S],
        [ca * 0.14 * S, L.slabTopY + 0.12 * S, sa * 0.14 * S],
        [ca * 0.095 * S, L.slabTopY + 0.21 * S, sa * 0.095 * S]
      ], [0.018 * S, 0.014 * S, 0.009 * S], 10, 6);
      const prong = makeMesh(`rune_focus_prong_${i + 1}`, prongGeo, matBrass);
      animGroup.add(prong);
      prongGeo.dispose();
    }

    corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.focusY, 0], {
      role: 'energy_core',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['y'],
      limitsDeg: { y: [-360, 360] },
      idleMotion: { spinRpm: 16, spinAxis: 'y', bobAmpMeters: 0.035 * S, bobHz: 0.75 }
    }));

    const crystalGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.115 * S, 0)));
    const crystalMesh = markNamedPart(makeMesh('rune_focus_crystal', crystalGeo, matGlow, false));
    crystalMesh.scale.set(0.72, 1.48, 0.72);
    crystalMesh.userData.allowFloat = true;
    corePivot.add(crystalMesh);
    crystalGeo.dispose();

    const haloOuterGeo = new THREE.TorusGeometry(0.185 * S, 0.011 * S, 8, 24);
    const haloOuter = makeMesh('rune_focus_halo_outer', haloOuterGeo, matBrass, false);
    haloOuter.rotation.set(Math.PI * 0.34, 0.25, 0.18);
    haloOuter.userData.allowFloat = true;
    corePivot.add(haloOuter);
    haloOuterGeo.dispose();

    const haloInnerGeo = new THREE.TorusGeometry(0.145 * S, 0.008 * S, 8, 20);
    const haloInner = makeMesh('rune_focus_halo_inner', haloInnerGeo, matIron, false);
    haloInner.rotation.set(-Math.PI * 0.28, -0.45, 0.42);
    haloInner.userData.allowFloat = true;
    corePivot.add(haloInner);
    haloInnerGeo.dispose();
  }

  addSocket('top_stack', animGroup, [0, L.slabTopY, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup', 'character_rider']
  });
  addSocket('slot_1', animGroup, [L.rCircle * 0.52, L.plinthH, L.rCircle * 0.52], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });
  addSocket('slot_2', animGroup, [-L.rCircle * 0.52, L.plinthH, -L.rCircle * 0.52], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });
  addSocket('vfx_emitter', animGroup, [0, L.slabTopY + 0.04 * S, 0], [0, 0, 0], {
    accepts: ['vfx_status', 'vfx_impact']
  });

  addAutoCollider([plinthMesh, innerSlabMesh], {
    name: 'col_rune_dais',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  if (corePivot) {
    addAutoCollider(corePivot, {
      name: 'col_rune_focus',
      type: 'sphere',
      parentNode: corePivot,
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