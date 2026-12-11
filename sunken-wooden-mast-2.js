// Asset: sunken_wooden_mast | Pack: pirate_cove | OpenPoly3D V1.0 Recipe
export const meta = {
  id: 'sunken_wooden_mast',
  name: 'Sunken Wooden Mast',
  pack: 'pirate_cove',
  archetype: 'nature_structure',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 1.45,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['scenery_prop', 'nature_structure', 'light_source', 'climbable_clutter'],
  sceneTags: ['shipwreck', 'mast', 'sunken', 'sea', 'wood', 'barnacles', 'pirate', 'reef'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 20, fillRatio: 0.74 },
  socketDescriptions: {
    crow_nest_socket: 'Top lookout socket for perching small animals, flags, or status markers',
    bottom_reef_socket: 'Bottom sand-base socket for crabs, starfishes, or seaweed scatter'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'algae_logged',
      options: ['algae_logged', 'deep_reef_coral', 'barnacle_bleached']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    mastHeight: {
      type: 'number',
      group: 'proportion',
      default: 3.45,
      min: 2.80,
      max: 4.20,
      step: 0.15
    },
    hasCrowNest: {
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
      min: 0.8,
      max: 1.3,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Algae Logged Mast',
      values: { colorway: 'algae_logged', accentColor: '', mastHeight: 3.45, hasCrowNest: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Shattered Stub Mast',
      values: { colorway: 'barnacle_bleached', accentColor: '', mastHeight: 2.80, hasCrowNest: false, nightMode: false, scale: 0.8 }
    },
    grand_max: {
      label: 'Galleon Great Mast',
      values: { colorway: 'deep_reef_coral', accentColor: '', mastHeight: 4.20, hasCrowNest: true, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Ghostly Abyss Glow',
      values: { colorway: 'algae_logged', accentColor: '#00E5FF', mastHeight: 3.60, hasCrowNest: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Bleached Rigging Mast',
      values: { colorway: 'barnacle_bleached', accentColor: '#FF9E2C', mastHeight: 3.30, hasCrowNest: true, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'stylized_treasure_chest',
    'golden_medieval_tavern',
    'golden_dungeon_arch_wall',
    'wooden_dungeon_crate'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout,
    makeOffsetGroup,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel,
    makeBeveledExtrude, makeSmoothBlob, makeFaceted, bakeConvexEdgeHighlight,
    makeTaperedTube, makeSubdividedSheet, wrapRibbonOnSurface, makeStrutBetween,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['algae_logged', 'deep_reef_coral', 'barnacle_bleached'], 'algae_logged');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const mastHeight = clamp(options.mastHeight, 2.80, 4.20, 3.45);
  const hasCrowNest = options.hasCrowNest !== undefined ? Boolean(options.hasCrowNest) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.8, 1.3, 1.0);

  setAppliedOptions({
    colorway, accentColor, mastHeight, hasCrowNest, nightMode, scale: scaleVal
  });

  const PALETTES = {
    algae_logged:      { wood: '#4A3B2A', algae: '#2E5A36', rope: '#8B7B68', metal: '#4F585C', glow: '#00FFCC' },
    deep_reef_coral:   { wood: '#543627', algae: '#C94B4B', rope: '#A39281', metal: '#524941', glow: '#FF3B6B' },
    barnacle_bleached: { wood: '#7C766F', algae: '#EFEFEF', rope: '#9E978E', metal: '#3E464A', glow: '#FFBE42' }
  };
  const pal = PALETTES[colorway] || PALETTES.algae_logged;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const mastRadius = 0.13 * S;
  const yardarmLen = 2.2 * S;
  const yardarmRadius = 0.08 * S;
  const plinthRadius = 0.85 * S;
  const plinthH = 0.16 * S;
  const L = strictLayout({ S, mastRadius, yardarmLen, yardarmRadius, plinthRadius, plinthH });

  const matWood = makeMat('mat_mast_wood', 'wood_natural', { color: pal.wood, roughness: 0.84, metalness: 0.02, microKind: 'bark' });
  const matAlgae = makeMat('mat_mast_algae', 'organic_skin', { color: pal.algae, roughness: 0.90, metalness: 0.01 });
  const matRope = makeMat('mat_mast_rope', 'cloth_accent', { color: pal.rope, roughness: 0.78, metalness: 0.04 });
  const matMetal = makeMat('mat_mast_metal', 'metal_hardware', { color: pal.metal, roughness: 0.35, metalness: 0.54, hdrMetalness: 0.84 });
  const matSail = makeMat('mat_mast_sail', 'cloth_accent', { color: '#EBE0D2', roughness: 0.82, metalness: 0.02, side: THREE.DoubleSide, microKind: 'cloth_fold' });
  const matGlow = makeMat('mat_mast_lantern_glow', 'emissive_core', {
    color: glowHex, roughness: 0.15, metalness: 0.10,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.25,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.25,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.algae_logged;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_mast_wood) matByName.mat_mast_wood.color.set(p.wood);
    if (matByName.mat_mast_algae) matByName.mat_mast_algae.color.set(p.algae);
    if (matByName.mat_mast_rope) matByName.mat_mast_rope.color.set(p.rope);
    if (matByName.mat_mast_metal) matByName.mat_mast_metal.color.set(p.metal);
    if (matByName.mat_mast_lantern_glow) {
      matByName.mat_mast_lantern_glow.color.set(gHex);
      setDayEmissive(matByName.mat_mast_lantern_glow, gHex, 0.25);
      setNightEmissive(matByName.mat_mast_lantern_glow, gHex, 1.55);
    }
  });

  const basePlinthGeo = makeFaceted(makeRoundedBox(L.plinthRadius * 2, L.plinthH, L.plinthRadius * 2, 0.12 * S, 1, 2.6));
  const plinthMesh = markNamedPart(makeMesh('mast_sand_base', basePlinthGeo, matAlgae));
  plinthMesh.position.set(0, L.plinthH * 0.5, 0);
  animGroup.add(plinthMesh);
  basePlinthGeo.dispose();

  const mastOffsetGroup = makeOffsetGroup(animGroup, 'mast_tilt_offset', { rot: [0.12, 0, -0.16], pos: [0.08 * S, L.plinthH * 0.65, -0.05 * S] });

  const segments = 6;
  const points = [];
  const radii = [];
  for (let i = 0; i <= segments; i++) {
    const t = i / segments;
    const y = t * mastHeight * S;
    const r = L.mastRadius * (1.0 - t * 0.38);
    const curveOffset = Math.sin(t * Math.PI) * 0.14 * S;
    points.push(new THREE.Vector3(curveOffset, y, 0));
    radii.push(r);
  }

  const mastGeo = makeTaperedTube(points, radii, segments, 12, { profile: 'round' });
  const mastMesh = markNamedPart(makeMesh('mast_timber_trunk', mastGeo, matWood));
  mastOffsetGroup.add(mastMesh);
  mastGeo.dispose();

  const brokenBasePts = [[-L.mastRadius * 1.5, 0]];
  for (let k = 0; k <= 6; k++) {
    const t = k / 6;
    const px = -L.mastRadius * 1.5 + t * L.mastRadius * 3.0;
    const py = (0.16 + (k % 2 === 0 ? 0.14 : 0.02)) * S;
    brokenBasePts.push([px, py]);
  }
  brokenBasePts.push([L.mastRadius * 1.5, 0]);
  const brokenBaseGeo = makeBeveledExtrude(brokenBasePts, L.mastRadius * 2.8, 0.012 * S, { axis: 'x', cornerRadius: 0.015 * S });
  const brokenBaseMesh = makeMesh('mast_broken_splinters', brokenBaseGeo, matWood);
  brokenBaseMesh.position.set(0, -0.02 * S, 0);
  mastOffsetGroup.add(brokenBaseMesh);
  brokenBaseGeo.dispose();

  const ropeOffset = 0.005 * S;
  const ropeBaseGeo = wrapRibbonOnSurface((y) => L.mastRadius + ropeOffset, 0.08 * S, 0.36 * S, {
    turns: 4.5, samples: 24, thickness: 0.015 * S, width: 0.025 * S, embed: -0.004 * S
  });
  const ropeBase = makeMesh('mast_rope_base_bindings', ropeBaseGeo, matRope);
  mastOffsetGroup.add(ropeBase);
  ropeBaseGeo.dispose();

  const yardarmY = mastHeight * 0.62 * S;
  const yardOffsetGroup = makeOffsetGroup(mastOffsetGroup, 'yardarm_tilt', { rot: [0.08, 0.14, -0.18], pos: [0, yardarmY, 0] });

  const yardarmPts = [];
  const yardarmRadii = [];
  const yardarmSegs = 6;
  for (let i = 0; i <= yardarmSegs; i++) {
    const t = i / yardarmSegs;
    const x = -L.yardarmLen * 0.5 + t * L.yardarmLen;
    const r = L.yardarmRadius * (1.0 - Math.abs(t - 0.5) * 0.45);
    yardarmPts.push(new THREE.Vector3(x, 0, 0));
    yardarmRadii.push(r);
  }
  const yardarmGeo = makeTaperedTube(yardarmPts, yardarmRadii, yardarmSegs, 10, { profile: 'round' });
  const yardarmMesh = markNamedPart(makeMesh('mast_yardarm', yardarmGeo, matWood));
  yardOffsetGroup.add(yardarmMesh);
  yardarmGeo.dispose();

  const ropeYardGeo = wrapRibbonOnSurface((x) => L.yardarmRadius + ropeOffset, -0.12 * S, 0.12 * S, {
    turns: 3.5, samples: 18, thickness: 0.012 * S, width: 0.02 * S, embed: -0.003 * S
  });
  const ropeYard = makeMesh('mast_rope_yard_cross', ropeYardGeo, matRope);
  ropeYard.rotation.y = Math.PI / 2;
  yardOffsetGroup.add(ropeYard);
  ropeYardGeo.dispose();

  const ironBandGeo = makeRoundedBox(L.mastRadius * 2.14, 0.06 * S, L.mastRadius * 2.14, 0.008 * S, 1, 2.5);
  const ironBand = makeMesh('mast_iron_collar_band', ironBandGeo, matMetal);
  ironBand.position.set(0, yardarmY, 0);
  mastOffsetGroup.add(ironBand);
  ironBandGeo.dispose();

  const sailW = L.yardarmLen * 0.88;
  const sailH = mastHeight * 0.44 * S;
  const sailGeo = makeSubdividedSheet(sailW, sailH, 0.012 * S, {
    segX: 12, segY: 8, topWidthRatio: 1.0, bottomWidthRatio: 0.72,
    curveZ: 0.18 * S, slopeZ: 0.10 * S, wrapCurvX: 0.65
  });
  const sailMesh = markNamedPart(makeMesh('mast_torn_sail', sailGeo, matSail));
  sailMesh.position.set(0, -sailH * 0.5 - 0.04 * S, 0.08 * S);
  yardOffsetGroup.add(sailMesh);
  sailGeo.dispose();

  for (const sx of [-1, 1]) {
    makeStrutBetween(`mast_rigging_line_${sx > 0 ? 'l' : 'r'}`, [sx * L.yardarmLen * 0.48, 0, 0], [sx * L.mastRadius * 1.35, -yardarmY * 0.85, 0], 0.016 * S, matRope, { parent: yardOffsetGroup });
  }

  if (hasCrowNest) {
    const nestY = mastHeight * 0.88 * S;
    const nestOffset = makeOffsetGroup(mastOffsetGroup, 'crow_nest', { pos: [0, nestY, 0] });

    const nestFloorGeo = makeRoundedBox(0.48 * S, 0.05 * S, 0.48 * S, 0.02 * S, 1, 2.4);
    const nestFloor = makeMesh('mast_nest_floor', nestFloorGeo, matWood);
    nestOffset.add(nestFloor);
    nestFloorGeo.dispose();

    const railGeo = makeRoundedBox(0.58 * S, 0.28 * S, 0.58 * S, 0.03 * S, 1, 2.4);
    const nestRail = makeMesh('mast_nest_rail', railGeo, matWood);
    nestRail.position.set(0, 0.16 * S, 0);
    nestOffset.add(nestRail);
    railGeo.dispose();

    const postGeo = makeRoundedBox(0.045 * S, 0.28 * S, 0.045 * S, 0.01 * S, 1, 2.4);
    for (const sx of [-1, 1]) {
      for (const sz of [-1, 1]) {
        const post = makeMesh(`mast_nest_spindle_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, postGeo, matWood);
        post.position.set(sx * 0.24 * S, 0.14 * S, sz * 0.24 * S);
        nestOffset.add(post);
      }
    }
    postGeo.dispose();
  }

  const coralClumpGeo = makeSmoothBlob(0.12 * S, { wSeg: 8, hSeg: 6, amp: 0.03, scaleX: 1.2, scaleY: 0.8, scaleZ: 1.1 });
  for (const [ci, cx, cy, cz, cScale] of [
    [1, -0.16, 0.28, 0.12, 0.95],
    [2, 0.14, 0.84, -0.14, 0.78],
    [3, -L.plinthRadius * 0.42, 0.06, L.plinthRadius * 0.35, 1.15]
  ]) {
    const coral = makeMesh(`mast_coral_reef_growth_${ci}`, coralClumpGeo, matAlgae);
    if (ci === 3) {
      coral.position.set(cx, cy, cz);
    } else {
      coral.position.set(cx * S, cy * S, cz * S);
      mastOffsetGroup.add(coral);
    }
    coral.scale.setScalar(cScale);
    if (ci === 3) {
      animGroup.add(coral);
    }
  }
  coralClumpGeo.dispose();

  const lanternY = yardarmY - 0.55 * S;
  const lanternZ = 0.24 * S;
  const lanternFrameGeo = makeRoundedBox(0.12 * S, 0.22 * S, 0.12 * S, 0.02 * S, 1, 2.5);
  const lanternFrame = makeMesh('mast_hanging_lantern_body', lanternFrameGeo, matMetal);
  lanternFrame.position.set(-L.yardarmLen * 0.38, lanternY, lanternZ);
  mastOffsetGroup.add(lanternFrame);
  lanternFrameGeo.dispose();

  const glassGeo = new THREE.SphereGeometry(0.045 * S, 8, 6);
  const lanternGlass = makeMesh('mast_hanging_lantern_glass', glassGeo, matGlow, false);
  lanternGlass.position.set(-L.yardarmLen * 0.38, lanternY, lanternZ);
  mastOffsetGroup.add(lanternGlass);
  glassGeo.dispose();

  makeStrutBetween('lantern_iron_hanger', [-L.yardarmLen * 0.38, yardarmY - 0.08 * S, lanternZ], [-L.yardarmLen * 0.38, lanternY + 0.11 * S, lanternZ], 0.012 * S, matMetal, { parent: mastOffsetGroup });

  addSocket('crow_nest_socket', mastOffsetGroup, [0, mastHeight * 0.92 * S, 0], [0, 0, 0], {
    accepts: ['pickup', 'character_npc']
  });
  addSocket('bottom_reef_socket', animGroup, [L.plinthRadius * 0.38, L.plinthH, -L.plinthRadius * 0.38], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(animGroup, {
    name: 'col_mast_bottom_sands',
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