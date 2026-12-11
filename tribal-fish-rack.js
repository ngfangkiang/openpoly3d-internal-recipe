// Asset: tribal_fish_rack | Pack: fishing_cozy | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: static_diorama | Pivot: bottom-center
// Tribal A-frame fish drying rack with hanging catch, ember smoke pit, wicker basket, and optional thatch canopy.

export const meta = {
  id: 'tribal_fish_rack',
  name: 'Tribal Fish Rack',
  pack: 'fishing_cozy',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 1.15,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'crafting_station', 'camp_prop', 'customizable_colorway'],
  sceneTags: ['tribal', 'fishing', 'camp', 'cooking', 'drying_rack', 'village', 'cozy', 'smoke_pit'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    slot_1: 'Top of the chopping stump for placing a fillet knife, bowl, or small camp tool',
    interior_socket: 'Inside the woven wicker catch basket for extra fish or foraging pickups',
    top_stack: 'Center ridge of the drying rack for hanging charms, lanterns, or status markers'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'island_driftwood',
      options: ['island_driftwood', 'river_cedar', 'obsidian_ash']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    rackWidth: {
      type: 'number',
      group: 'proportion',
      default: 1.45,
      min: 1.05,
      max: 1.95,
      step: 0.10
    },
    fishCount: {
      type: 'integer',
      group: 'structure',
      default: 4,
      min: 2,
      max: 5,
      step: 1
    },
    hasRainCanopy: {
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
      label: 'Coastal Tribal Fish Rack',
      values: { colorway: 'island_driftwood', accentColor: '', rackWidth: 1.45, fishCount: 4, hasRainCanopy: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Open Camp Drying Rack',
      values: { colorway: 'river_cedar', accentColor: '', rackWidth: 1.05, fishCount: 2, hasRainCanopy: false, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Chieftain Feast Smokehouse',
      values: { colorway: 'river_cedar', accentColor: '#FF9E2C', rackWidth: 1.95, fishCount: 5, hasRainCanopy: true, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Midnight Ember Smokehouse',
      values: { colorway: 'obsidian_ash', accentColor: '#FF6B2B', rackWidth: 1.55, fishCount: 4, hasRainCanopy: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Sun-Baked Open Rack',
      values: { colorway: 'obsidian_ash', accentColor: '#00E5FF', rackWidth: 1.65, fishCount: 3, hasRainCanopy: false, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'tribal_fishing_spear',
    'woven_fish_trap_basket',
    'camp_smoking_firepit',
    'coastal_totem_lantern'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, clampInt, pick, resolveHex, lodSeg, strictLayout,
    makeGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeBeveledExtrude, makeLatheProfile, makeTaperedTube,
    makeSmoothBlob, makeFaceted, makeFlaredRoof, evalFlaredRoofY, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal, inferSpatialPropRoleProfile,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['island_driftwood', 'river_cedar', 'obsidian_ash'], 'island_driftwood');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const rackWidth = clamp(options.rackWidth, 1.05, 1.95, 1.45);
  const fishCount = clampInt(options.fishCount, 2, 5, 4);
  const hasRainCanopy = options.hasRainCanopy !== undefined ? Boolean(options.hasRainCanopy) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, rackWidth, fishCount, hasRainCanopy, nightMode, scale: scaleVal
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
    island_driftwood: {
      wood: '#9A6F46', woodDark: '#6B4728', rope: '#C8A772', thatch: '#C99F56',
      stone: '#7A818A', fishA: '#6E8EA3', fishB: '#C77A52', trim: '#2E8B8B',
      metal: '#B8904C', ember: '#FF9E2C'
    },
    river_cedar: {
      wood: '#8A5230', woodDark: '#59331C', rope: '#D4B483', thatch: '#BA8B44',
      stone: '#6F757D', fishA: '#5D8099', fishB: '#D48758', trim: '#C94A38',
      metal: '#C99A4E', ember: '#FF8C24'
    },
    obsidian_ash: {
      wood: '#69574A', woodDark: '#42362E', rope: '#A89476', thatch: '#9A845C',
      stone: '#525861', fishA: '#7A96A8', fishB: '#B86A4A', trim: '#D48A3B',
      metal: '#9EAAB5', ember: '#FF6B2B'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.island_driftwood;
  const emberHex = resolveHex(accentColor, pal.ember);

  const S = scaleVal;
  const spanW = rackWidth * S;
  const halfSpan = spanW * 0.5;
  const frameDepth = 0.72 * S;
  const halfDepth = frameDepth * 0.5;
  const barY = 1.24 * S;
  const poleTopY = 1.48 * S;
  const rPole = 0.042 * S;
  const rCrossbar = 0.036 * S;
  const overhangX = 0.24 * S;
  const pitRadius = Math.min(0.34 * S, halfSpan * 0.56);
  const canopyBaseY = 1.56 * S;
  const canopyPitchH = 0.34 * S;
  const canopyW = spanW + 0.56 * S;
  const canopyD = frameDepth + 0.48 * S;
  const basketR = 0.21 * S;
  const basketH = 0.26 * S;
  const basketX = -(halfSpan + basketR + 0.14 * S);
  const basketZ = 0.16 * S;
  const stumpR = 0.17 * S;
  const stumpH = 0.34 * S;
  const stumpX = halfSpan + stumpR + 0.14 * S;
  const stumpZ = 0.12 * S;

  const L = strictLayout({
    S, spanW, halfSpan, frameDepth, halfDepth, barY, poleTopY,
    rPole, rCrossbar, overhangX, pitRadius,
    canopyBaseY, canopyPitchH, canopyW, canopyD,
    basketR, basketH, basketX, basketZ,
    stumpR, stumpH, stumpX, stumpZ,
    fishCount, hasRainCanopy
  });

  const matWood = makeMat('mat_rack_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.75, metalness: 0.02,
    microTexture: true, microKind: 'bark', weathering: roleProfile.weatheringPreset
  });
  const matWoodDark = makeMat('mat_rack_wood_dark', 'wood_natural', {
    color: pal.woodDark, roughness: 0.78, metalness: 0.02,
    microTexture: true, microKind: 'wood', weathering: roleProfile.weatheringPreset
  });
  const matRope = makeMat('mat_rack_rope', 'cloth_accent', {
    color: pal.rope, roughness: 0.84, metalness: 0.02,
    microTexture: true, microKind: 'woven_basket'
  });
  const matThatch = makeMat('mat_rack_thatch', 'cloth_accent', {
    color: pal.thatch, roughness: 0.86, metalness: 0.02,
    microTexture: true, microKind: 'woven_basket'
  });
  const matStone = makeMat('mat_rack_stone', 'stone_mineral', {
    color: pal.stone, roughness: 0.89, metalness: 0.02,
    microTexture: true, microKind: 'stone'
  });
  const matAsh = makeMat('mat_rack_ash', 'stone_mineral', {
    color: '#3A3E44', roughness: 0.92, metalness: 0.02
  });
  const matFishA = makeMat('mat_fish_silver', 'organic_skin', {
    color: pal.fishA, roughness: 0.44, metalness: 0.08,
    microTexture: true, microKind: 'scales'
  });
  const matFishB = makeMat('mat_fish_smoked', 'organic_skin', {
    color: pal.fishB, roughness: 0.48, metalness: 0.05,
    microTexture: true, microKind: 'scales'
  });
  const matTrim = makeMat('mat_tribal_trim', 'secondary_trim', {
    color: pal.trim, roughness: 0.54, metalness: 0.04
  });
  const matMetal = makeMat('mat_rack_bronze', 'metal_hardware', {
    color: pal.metal, roughness: 0.26, metalness: 0.54, hdrMetalness: 0.88
  });
  const matEye = makeMat('mat_fish_eye', 'glass_clear', {
    color: '#1A1F26', roughness: 0.10, metalness: 0.14
  });
  const matEmber = makeMat('mat_rack_ember', 'emissive_core', {
    color: emberHex, roughness: 0.36, metalness: 0.04,
    emissive: emberHex, emissiveIntensity: nightMode ? 1.45 : 0.24,
    dayEmissive: emberHex, dayEmissiveIntensity: 0.24,
    nightEmissive: emberHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.island_driftwood;
    const eHex = rHex(applied.accentColor, p.ember);
    if (matByName.mat_rack_wood) matByName.mat_rack_wood.color.set(p.wood);
    if (matByName.mat_rack_wood_dark) matByName.mat_rack_wood_dark.color.set(p.woodDark);
    if (matByName.mat_rack_rope) matByName.mat_rack_rope.color.set(p.rope);
    if (matByName.mat_rack_thatch) matByName.mat_rack_thatch.color.set(p.thatch);
    if (matByName.mat_rack_stone) matByName.mat_rack_stone.color.set(p.stone);
    if (matByName.mat_fish_silver) matByName.mat_fish_silver.color.set(p.fishA);
    if (matByName.mat_fish_smoked) matByName.mat_fish_smoked.color.set(p.fishB);
    if (matByName.mat_tribal_trim) matByName.mat_tribal_trim.color.set(p.trim);
    if (matByName.mat_rack_bronze) matByName.mat_rack_bronze.color.set(p.metal);
    if (matByName.mat_rack_ember) {
      matByName.mat_rack_ember.color.set(eHex);
      setDayEmissive(matByName.mat_rack_ember, eHex, 0.24);
      setNightEmissive(matByName.mat_rack_ember, eHex, 1.45);
    }
  });

  const rackFrameGroup = makeGroup('rack_frame_group');
  animGroup.add(rackFrameGroup);

  const rSeg = lodSeg(10, 6);
  const footStoneGeo = bakeConvexEdgeHighlight(makeFaceted(makeSmoothBlob(0.088 * S, {
    wSeg: 8, hSeg: 6, amp: 0.12, freq: 2.6, scaleX: 1.15, scaleY: 0.62, scaleZ: 1.12, seed: 11
  })));
  const lashGeo = new THREE.TorusGeometry(L.rPole * 1.38, 0.014 * S, 7, lodSeg(14, 8));

  for (const sx of [-1, 1]) {
    const tag = sx < 0 ? 'l' : 'r';
    const xBase = sx * L.halfSpan;
    const xTop = sx * (L.halfSpan - 0.04 * S);

    for (const sz of [-1, 1]) {
      const zTag = sz > 0 ? 'f' : 'b';
      const basePt = [xBase, 0.015 * S, sz * L.halfDepth];
      const midPt = [xBase * 0.99, L.barY * 0.56, sz * L.halfDepth * 0.44];
      const crossPt = [xTop, L.barY, -sz * 0.015 * S];
      const tipPt = [xTop + sx * 0.025 * S, L.poleTopY, -sz * 0.12 * S];

      const poleGeo = makeTaperedTube([basePt, midPt, crossPt, tipPt], [L.rPole * 1.18, L.rPole, L.rPole * 0.92, L.rPole * 0.72], lodSeg(10, 6), rSeg);
      const poleMesh = markNamedPart(makeMesh(`rack_pole_${tag}_${zTag}`, poleGeo, matWood));
      rackFrameGroup.add(poleMesh);
      poleGeo.dispose();

      const foot = makeMesh(`rack_foot_stone_${tag}_${zTag}`, footStoneGeo, matStone);
      foot.position.set(xBase, 0.048 * S, sz * L.halfDepth);
      foot.rotation.y = rand() * Math.PI;
      rackFrameGroup.add(foot);
    }

    const stretcherY = 0.36 * S;
    const stretcherZ = L.halfDepth * 0.72;
    const stretcher = makeStrutBetween(
      `rack_stretcher_${tag}`,
      [xBase, stretcherY, -stretcherZ],
      [xBase, stretcherY, stretcherZ],
      [0.026 * S, 0.026 * S],
      matWoodDark,
      { embed: 0.02 * S, radialSeg: 8, parent: rackFrameGroup }
    );
    stretcher.rotation.z += (rand() - 0.5) * 0.03;

    for (const lOff of [-0.018 * S, 0.018 * S]) {
      const lash = makeMesh(`rack_apex_lashing_${tag}_${lOff > 0 ? 'a' : 'b'}`, lashGeo, matRope);
      lash.position.set(xTop, L.barY + lOff, 0);
      lash.rotation.set(Math.PI * 0.28, sx * 0.35, Math.PI * 0.22);
      rackFrameGroup.add(lash);
    }

    const bandGeo = new THREE.TorusGeometry(L.rPole * 1.06, 0.011 * S, 6, 12);
    const band = makeMesh(`rack_tribal_band_${tag}`, bandGeo, matTrim);
    band.position.set(xTop + sx * 0.012 * S, L.poleTopY - 0.07 * S, -0.075 * S);
    band.rotation.x = Math.PI * 0.42;
    rackFrameGroup.add(band);
    bandGeo.dispose();
  }
  footStoneGeo.dispose();
  lashGeo.dispose();

  const rearBraceY = 0.42 * S;
  const rearBraceZ = -L.halfDepth * 0.67;
  makeStrutBetween(
    'rack_rear_brace',
    [-L.halfSpan, rearBraceY, rearBraceZ],
    [L.halfSpan, rearBraceY, rearBraceZ],
    [0.025 * S, 0.025 * S],
    matWoodDark,
    { embed: 0.025 * S, radialSeg: 8, parent: rackFrameGroup }
  );

  const crossbarGeo = makeTaperedTube(
    [
      [-(L.halfSpan + L.overhangX), L.barY + 0.015 * S, 0],
      [-L.halfSpan * 0.45, L.barY + 0.024 * S, 0.008 * S],
      [0, L.barY + 0.018 * S, 0],
      [L.halfSpan * 0.45, L.barY + 0.022 * S, -0.006 * S],
      [L.halfSpan + L.overhangX, L.barY + 0.015 * S, 0]
    ],
    [L.rCrossbar * 0.85, L.rCrossbar * 1.05, L.rCrossbar * 1.10, L.rCrossbar * 1.02, L.rCrossbar * 0.85],
    lodSeg(14, 8),
    rSeg
  );
  const crossbarMesh = markNamedPart(makeMesh('rack_crossbar', crossbarGeo, matWoodDark));
  rackFrameGroup.add(crossbarMesh);
  crossbarGeo.dispose();

  const totemFinialGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[0, 0.068 * S], [0.052 * S, 0.028 * S], [0.036 * S, -0.055 * S], [0, -0.072 * S], [-0.036 * S, -0.055 * S], [-0.052 * S, 0.028 * S]],
    0.038 * S, 0.008 * S, { axis: 'z', cornerRadius: 0.008 * S, bevelSegments: 1 }
  ));
  for (const sx of [-1, 1]) {
    const cap = makeMesh(`rack_totem_cap_${sx < 0 ? 'l' : 'r'}`, totemFinialGeo, matTrim);
    cap.position.set(sx * (L.halfSpan + L.overhangX - 0.01 * S), L.barY + 0.015 * S, 0);
    cap.rotation.y = sx * Math.PI * 0.5;
    rackFrameGroup.add(cap);
  }
  totemFinialGeo.dispose();

  const netCoilGeo = new THREE.TorusGeometry(0.11 * S, 0.032 * S, 8, 16);
  const netCoil = markNamedPart(makeMesh('rack_rear_rope_coil', netCoilGeo, matRope));
  netCoil.position.set(-L.halfSpan * 0.52, rearBraceY - 0.08 * S, rearBraceZ - 0.032 * S);
  netCoil.rotation.y = 0.14;
  rackFrameGroup.add(netCoil);
  netCoilGeo.dispose();

  const plaqueGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 0.28 * S, 0.028 * S, 0.008 * S, 1, 2.6));
  const plaqueMesh = markNamedPart(makeMesh('tribal_clan_plaque', plaqueGeo, matWoodDark));
  plaqueMesh.position.set(L.halfSpan - 0.02 * S, 0.84 * S, L.halfDepth * 0.36 + 0.028 * S);
  plaqueMesh.rotation.set(-0.24, 0.18, -0.05);
  rackFrameGroup.add(plaqueMesh);
  plaqueGeo.dispose();

  const matClanDecal = makeCanvasDecal('mat_tribal_clan_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#4B2E1A';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#E8C48A';
    ctx2d.lineWidth = 10;
    ctx2d.strokeRect(14, 14, w - 28, h - 28);
    ctx2d.strokeStyle = '#2E8B8B';
    ctx2d.lineWidth = 8;
    ctx2d.beginPath();
    for (let i = 0; i <= 6; i++) {
      const x = 32 + i * ((w - 64) / 6);
      const y = h - 46 + (i % 2 === 0 ? -12 : 12);
      if (i === 0) ctx2d.moveTo(x, y); else ctx2d.lineTo(x, y);
    }
    ctx2d.stroke();
    ctx2d.fillStyle = '#F2D3A0';
    ctx2d.beginPath();
    ctx2d.ellipse(w * 0.46, h * 0.44, 62, 32, 0, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.68, h * 0.44);
    ctx2d.lineTo(w * 0.86, h * 0.28);
    ctx2d.lineTo(w * 0.82, h * 0.44);
    ctx2d.lineTo(w * 0.86, h * 0.60);
    ctx2d.closePath();
    ctx2d.fill();
    ctx2d.fillStyle = '#4B2E1A';
    ctx2d.beginPath();
    ctx2d.arc(w * 0.30, h * 0.41, 8, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.fillStyle = '#E8C48A';
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('CLAN CATCH', w * 0.5, 58, w - 48);
  }, { width: 256, height: 256, roughness: 0.46, metalness: 0.05 });

  mountSurfaceDecal('tribal_clan_emblem_decal', plaqueMesh, matClanDecal, [0.19 * S, 0.23 * S], {
    face: '+z',
    surfaceOffset: 0.0045 * S,
    parent: rackFrameGroup
  });

  const fishBodyGeo = makeLatheProfile(
    [
      [0, -0.22 * S],
      [0.018 * S, -0.19 * S],
      [0.056 * S, -0.09 * S],
      [0.068 * S, 0.02 * S],
      [0.054 * S, 0.13 * S],
      [0.022 * S, 0.19 * S],
      [0, 0.21 * S]
    ],
    lodSeg(12, 8),
    [0.58, 1.0, 1.0]
  );
  const tailFinGeo = makeBeveledExtrude(
    [[0, 0.02 * S], [0.058 * S, -0.075 * S], [0, -0.036 * S], [-0.058 * S, -0.075 * S]],
    0.012 * S, 0.003 * S, { axis: 'z', cornerRadius: 0.004 * S, bevelSegments: 1 }
  );
  const dorsalFinGeo = makeBeveledExtrude(
    [[0, 0.045 * S], [0.048 * S, 0.010 * S], [0.032 * S, -0.048 * S], [0, -0.038 * S]],
    0.010 * S, 0.0025 * S, { axis: 'z', cornerRadius: 0.003 * S, bevelSegments: 1 }
  );
  const eyeBeadGeo = new THREE.SphereGeometry(0.009 * S, 8, 6);
  const hookGeo = new THREE.TorusGeometry(0.020 * S, 0.0055 * S, 6, 12, Math.PI * 1.45);

  const usableSpan = L.spanW - 0.34 * S;
  for (let i = 0; i < L.fishCount; i++) {
    const t = L.fishCount === 1 ? 0.5 : i / (L.fishCount - 1);
    const fx = -usableSpan * 0.5 + t * usableSpan;
    const cordLen = (0.14 + (i % 2) * 0.045) * S;
    const fishPivot = markNamedPart(mountPivotAtLocal(`hanging_fish_${i + 1}_pivot`, animGroup, [fx, L.barY + 0.016 * S, 0], {
      role: 'sway_pendulum',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['x', 'z'],
      limitsDeg: { x: [-18, 18], z: [-14, 14] },
      idleMotion: { swayAmpDeg: 3.5 + (i % 2) * 1.2, swayHz: 0.42 + i * 0.05 }
    }));

    const fishHolder = makeGroup(`hanging_fish_${i + 1}_holder`);
    fishHolder.rotation.set((rand() - 0.5) * 0.06, (rand() - 0.5) * 0.55 + (i % 2 === 0 ? 0.22 : -0.22), (rand() - 0.5) * 0.05);
    fishPivot.add(fishHolder);

    makeStrutBetween(
      `fish_cord_${i + 1}`,
      [0, 0.015 * S, 0],
      [0, -cordLen, 0],
      [0.0065 * S, 0.0065 * S],
      matRope,
      { embed: 0.012 * S, radialSeg: 6, parent: fishHolder }
    );

    const hook = makeMesh(`fish_hook_${i + 1}`, hookGeo, matMetal);
    hook.position.set(0, -cordLen - 0.012 * S, 0);
    hook.rotation.z = Math.PI * 0.85;
    fishHolder.add(hook);

    const fishMat = i % 2 === 0 ? matFishA : matFishB;
    const bodyY = -cordLen - 0.21 * S;
    const body = makeMesh(`fish_body_${i + 1}`, fishBodyGeo, fishMat);
    body.position.set(0, bodyY, 0);
    const fishScale = 0.88 + (i % 3) * 0.10;
    body.scale.set(fishScale, fishScale, fishScale);
    fishHolder.add(body);

    const tail = makeMesh(`fish_tail_${i + 1}`, tailFinGeo, fishMat);
    tail.position.set(0, bodyY - 0.20 * S * fishScale, 0);
    tail.rotation.y = Math.PI * 0.5;
    fishHolder.add(tail);

    const dorsal = makeMesh(`fish_dorsal_${i + 1}`, dorsalFinGeo, matWoodDark);
    dorsal.position.set(0, bodyY + 0.01 * S, -0.052 * S * fishScale);
    dorsal.rotation.y = Math.PI * 0.5;
    fishHolder.add(dorsal);

    for (const ex of [-1, 1]) {
      const eye = makeMesh(`fish_eye_${i + 1}_${ex > 0 ? 'l' : 'r'}`, eyeBeadGeo, matEye);
      eye.position.set(ex * 0.028 * S * fishScale, bodyY + 0.125 * S * fishScale, 0.020 * S * fishScale);
      fishHolder.add(eye);
    }
  }
  tailFinGeo.dispose();
  dorsalFinGeo.dispose();
  eyeBeadGeo.dispose();
  hookGeo.dispose();

  const hearthGroup = makeGroup('smoke_pit_group');
  animGroup.add(hearthGroup);

  const ashGeo = makeLatheProfile(
    [
      [0, 0],
      [L.pitRadius * 0.92, 0],
      [L.pitRadius * 0.82, 0.032 * S],
      [L.pitRadius * 0.45, 0.055 * S],
      [0, 0.062 * S]
    ],
    lodSeg(16, 10)
  );
  const ashMesh = markNamedPart(makeMesh('smoke_pit_ash', ashGeo, matAsh));
  hearthGroup.add(ashMesh);
  ashGeo.dispose();

  const emberGeo = makeSmoothBlob(L.pitRadius * 0.42, {
    wSeg: 10, hSeg: 8, amp: 0.14, freq: 3.4, scaleX: 1.05, scaleY: 0.34, scaleZ: 1.0, seed: 23
  });
  const emberMesh = markNamedPart(makeMesh('smoke_pit_embers', emberGeo, matEmber, false));
  emberMesh.position.set(0, 0.052 * S, 0);
  hearthGroup.add(emberMesh);
  emberGeo.dispose();

  const pitStoneGeo = bakeConvexEdgeHighlight(makeFaceted(makeSmoothBlob(0.072 * S, {
    wSeg: 8, hSeg: 6, amp: 0.15, freq: 2.8, scaleX: 1.22, scaleY: 0.72, scaleZ: 1.05, seed: 31
  })));
  const stoneCount = 8;
  for (let s = 0; s < stoneCount; s++) {
    const ang = (s / stoneCount) * Math.PI * 2;
    const st = makeMesh(`smoke_pit_stone_${s + 1}`, pitStoneGeo, matStone);
    st.position.set(Math.cos(ang) * L.pitRadius, 0.044 * S, Math.sin(ang) * L.pitRadius);
    st.rotation.set((rand() - 0.5) * 0.12, ang + 0.4, (rand() - 0.5) * 0.12);
    hearthGroup.add(st);
  }
  pitStoneGeo.dispose();

  for (let li = 0; li < 3; li++) {
    const logAng = (li / 3) * Math.PI * 2 + 0.35;
    const rOut = L.pitRadius * 0.76;
    const logMesh = makeStrutBetween(
      `smoke_pit_log_${li + 1}`,
      [Math.cos(logAng) * rOut, 0.045 * S, Math.sin(logAng) * rOut],
      [-Math.cos(logAng) * 0.06 * S, 0.105 * S, -Math.sin(logAng) * 0.06 * S],
      [0.028 * S, 0.022 * S],
      matWoodDark,
      { embed: 0.01 * S, radialSeg: 7, parent: hearthGroup }
    );
    logMesh.castShadow = true;
  }

  const basketGroup = makeGroup('catch_basket_group');
  basketGroup.position.set(L.basketX, 0, L.basketZ);
  animGroup.add(basketGroup);

  const basketWallGeo = makeLatheProfile(
    [
      [0, 0],
      [L.basketR * 0.74, 0],
      [L.basketR * 0.96, L.basketH * 0.46],
      [L.basketR, L.basketH],
      [L.basketR * 0.88, L.basketH],
      [L.basketR * 0.80, L.basketH * 0.35],
      [L.basketR * 0.62, 0.035 * S],
      [0, 0.035 * S]
    ],
    lodSeg(16, 10)
  );
  const basketMesh = markNamedPart(makeMesh('woven_catch_basket', basketWallGeo, matRope));
  basketGroup.add(basketMesh);
  basketWallGeo.dispose();

  const basketRimGeo = new THREE.TorusGeometry(L.basketR * 0.95, 0.018 * S, 8, lodSeg(18, 12));
  const basketRim = makeMesh('catch_basket_rim', basketRimGeo, matWoodDark);
  basketRim.rotation.x = Math.PI * 0.5;
  basketRim.position.set(0, L.basketH, 0);
  basketGroup.add(basketRim);
  basketRimGeo.dispose();

  for (const [bi, bx, bz, ry, rx] of [[1, -0.04, 0.02, 0.45, 0.62], [2, 0.05, -0.03, -0.85, 0.74]]) {
    const bf = makeMesh(`basket_fish_${bi}`, fishBodyGeo, bi === 1 ? matFishA : matFishB);
    bf.position.set(bx * S, L.basketH * 0.64, bz * S);
    bf.rotation.set(rx, ry, 0.25 * bi);
    bf.scale.set(0.76, 0.76, 0.76);
    basketGroup.add(bf);
  }
  fishBodyGeo.dispose();

  const stumpGroup = makeGroup('fillet_stump_group');
  stumpGroup.position.set(L.stumpX, 0, L.stumpZ);
  animGroup.add(stumpGroup);

  const stumpGeo = makeLatheProfile(
    [
      [0, 0],
      [L.stumpR * 1.16, 0],
      [L.stumpR * 1.02, L.stumpH * 0.28],
      [L.stumpR * 0.96, L.stumpH * 0.82],
      [L.stumpR, L.stumpH],
      [0, L.stumpH]
    ],
    lodSeg(14, 8)
  );
  const stumpMesh = markNamedPart(makeMesh('fillet_chopping_stump', stumpGeo, matWood));
  stumpGroup.add(stumpMesh);
  stumpGeo.dispose();

  const stumpTopGeo = makeLatheProfile(
    [
      [0, L.stumpH - 0.004 * S],
      [L.stumpR * 0.90, L.stumpH - 0.004 * S],
      [L.stumpR * 0.88, L.stumpH + 0.005 * S],
      [0, L.stumpH + 0.005 * S]
    ],
    lodSeg(14, 8)
  );
  const stumpTop = makeMesh('fillet_stump_cut_ring', stumpTopGeo, matRope);
  stumpGroup.add(stumpTop);
  stumpTopGeo.dispose();

  const bladeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[0, 0], [0.032 * S, 0.006 * S], [0.026 * S, 0.135 * S], [0.004 * S, 0.165 * S], [-0.006 * S, 0.015 * S]],
    0.007 * S, 0.002 * S, { axis: 'z', cornerRadius: 0.002 * S, bevelSegments: 1 }
  ));
  const knifeBlade = markNamedPart(makeMesh('fillet_knife_blade', bladeGeo, matMetal));
  knifeBlade.position.set(0.03 * S, L.stumpH - 0.018 * S, 0.02 * S);
  knifeBlade.rotation.set(0.18, -0.45, -2.85);
  stumpGroup.add(knifeBlade);
  bladeGeo.dispose();

  const knifeGripGeo = makeRoundedBox(0.026 * S, 0.095 * S, 0.022 * S, 0.007 * S, 1, 2.4);
  const knifeGrip = makeMesh('fillet_knife_grip', knifeGripGeo, matWoodDark);
  knifeGrip.position.set(0.068 * S, L.stumpH + 0.095 * S, 0.002 * S);
  knifeGrip.rotation.set(0.18, -0.45, -2.85);
  stumpGroup.add(knifeGrip);
  knifeGripGeo.dispose();

  if (L.hasRainCanopy) {
    const canopyGroup = makeGroup('rain_canopy_group');
    animGroup.add(canopyGroup);

    const roofSag = 0.09 * S;
    const roofGeo = makeFlaredRoof(L.canopyW, L.canopyPitchH, L.canopyD, 0.055 * S, roofSag, { ridgeAxis: 'x' });
    const roofMesh = markNamedPart(makeMesh('thatch_rain_canopy', roofGeo, matThatch));
    roofMesh.position.set(0, L.canopyBaseY, 0);
    canopyGroup.add(roofMesh);
    roofGeo.dispose();

    const ridgeY = L.canopyBaseY + evalFlaredRoofY(0, 0, L.canopyW, L.canopyPitchH, L.canopyD, roofSag, 'x') + 0.032 * S;
    const ridgePole = makeStrutBetween(
      'canopy_ridge_pole',
      [-(L.canopyW * 0.52), ridgeY, 0],
      [L.canopyW * 0.52, ridgeY, 0],
      [0.030 * S, 0.030 * S],
      matWoodDark,
      { embed: 0.01 * S, radialSeg: 8, parent: canopyGroup }
    );
    markNamedPart(ridgePole);

    for (const sx of [-1, 1]) {
      const tag = sx < 0 ? 'l' : 'r';
      const postX = sx * (L.halfSpan - 0.04 * S);
      makeStrutBetween(
        `canopy_king_post_${tag}`,
        [postX, L.barY, 0],
        [postX, ridgeY - 0.03 * S, 0],
        [0.032 * S, 0.028 * S],
        matWood,
        { embed: 0.025 * S, radialSeg: 8, parent: canopyGroup }
      );
      for (const sz of [-1, 1]) {
        const zTag = sz > 0 ? 'f' : 'b';
        const eaveZ = sz * (L.canopyD * 0.42);
        const eaveY = L.canopyBaseY + evalFlaredRoofY(postX, eaveZ, L.canopyW, L.canopyPitchH, L.canopyD, roofSag, 'x') - 0.015 * S;
        makeStrutBetween(
          `canopy_rafter_${tag}_${zTag}`,
          [postX, ridgeY - 0.035 * S, 0],
          [postX, eaveY, eaveZ],
          [0.022 * S, 0.020 * S],
          matWoodDark,
          { embed: 0.02 * S, radialSeg: 7, parent: canopyGroup }
        );
      }
    }
  }

  addSocket('slot_1', animGroup, [L.stumpX - 0.03 * S, L.stumpH + 0.008 * S, L.stumpZ], [0, 0, 0], {
    accepts: ['tool', 'prop_small', 'pickup']
  });
  addSocket('interior_socket', animGroup, [L.basketX, L.basketH * 0.72, L.basketZ], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });
  addSocket('top_stack', animGroup, [0, L.hasRainCanopy ? L.canopyBaseY + L.canopyPitchH + 0.04 * S : L.barY + 0.06 * S, 0], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });

  addAutoCollider(rackFrameGroup, {
    name: 'col_rack_frame',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(basketGroup, {
    name: 'col_catch_basket',
    type: 'capsule',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(stumpGroup, {
    name: 'col_fillet_stump',
    type: 'capsule',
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