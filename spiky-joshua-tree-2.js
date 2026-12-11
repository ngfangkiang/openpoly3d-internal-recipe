// Asset: spiky_joshua_tree | Pack: arid_desert | OpenPoly3D V1.0 Recipe
// Archetype: nature_structure | Style: vinyl_chibi Pop Mart

export const meta = {
  id: 'spiky_joshua_tree',
  name: 'Spiky Joshua Tree',
  pack: 'arid_desert',
  archetype: 'nature_structure',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 1.2,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['nature_foliage', 'customizable_colorway', 'environment_scatter'],
  sceneTags: ['nature', 'tree', 'desert', 'arid', 'foliage', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    trunk_socket: 'Socket on lower trunk for desert creature perching or climbing vines',
    canopy_top: 'Top center socket of the main foliage canopy cluster for status icons or effects'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'desert_oasis',
      options: ['desert_oasis', 'sunburnt_clay', 'toxic_exoplanet']
    },
    trunkHeight: {
      type: 'number',
      group: 'proportion',
      default: 2.1,
      min: 1.4,
      max: 2.8,
      step: 0.15
    },
    foliageSpread: {
      type: 'number',
      group: 'proportion',
      default: 1.15,
      min: 0.85,
      max: 1.45,
      step: 0.1
    },
    growthStage: {
      type: 'select',
      group: 'structure',
      default: 'mature_forked',
      options: ['young_single', 'mature_forked', 'ancient_multi']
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
      max: 1.25,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Desert Oasis Joshua Tree',
      values: { colorway: 'desert_oasis', trunkHeight: 2.1, foliageSpread: 1.15, growthStage: 'mature_forked', nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Young Joshua Sprout',
      values: { colorway: 'sunburnt_clay', trunkHeight: 1.4, foliageSpread: 0.85, growthStage: 'young_single', nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Grand Ancient Joshua',
      values: { colorway: 'desert_oasis', trunkHeight: 2.8, foliageSpread: 1.45, growthStage: 'ancient_multi', nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Bioluminescent Desert Tree',
      values: { colorway: 'toxic_exoplanet', trunkHeight: 2.25, foliageSpread: 1.2, growthStage: 'mature_forked', nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Stately Clay Joshua',
      values: { colorway: 'sunburnt_clay', trunkHeight: 2.5, foliageSpread: 1.0, growthStage: 'ancient_multi', nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'arid_desert_plinth',
    'desert_rock_cluster',
    'prickly_pear_cactus',
    'scuttling_desert_beetle'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, strictLayout,
    makeMat, makeMesh, makeRoundedBox, makeSmoothBlob, makeImplicitBlob,
    makeTaperedTube, makeOffsetGroup, bakeConvexEdgeHighlight,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['desert_oasis', 'sunburnt_clay', 'toxic_exoplanet'], 'desert_oasis');
  const trunkHeight = clamp(options.trunkHeight, 1.4, 2.8, 2.1);
  const foliageSpread = clamp(options.foliageSpread, 0.85, 1.45, 1.15);
  const growthStage = pick(options.growthStage, ['young_single', 'mature_forked', 'ancient_multi'], 'mature_forked');
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.75, 1.25, 1.0);

  setAppliedOptions({
    colorway, trunkHeight, foliageSpread, growthStage, nightMode, scale: S
  });

  const PALETTES = {
    desert_oasis:   { bark: '#8C6849', leaf: '#4E7C41', leafCore: '#71A063', fruit: '#E29B43', glow: '#00E5FF' },
    sunburnt_clay:  { bark: '#6E4726', leaf: '#8F9B40', leafCore: '#ACB85E', fruit: '#C15C3D', glow: '#FF9E2C' },
    toxic_exoplanet: { bark: '#3D3340', leaf: '#2E6171', leafCore: '#4A8E9F', fruit: '#A043A2', glow: '#FF3B6B' }
  };
  const pal = PALETTES[colorway] || PALETTES.desert_oasis;

  const L = strictLayout({
    S,
    plinthW: 2.2 * S, plinthH: 0.16 * S, plinthD: 2.2 * S,
    baseR: 0.22 * S, midR: 0.15 * S, tipR: 0.11 * S,
    hTrunk: trunkHeight * S,
    spread: foliageSpread * S
  });

  // Materials
  const matPlinth = makeMat('mat_joshua_plinth', 'stone_mineral', { color: '#E2C285', roughness: 0.90, metalness: 0.02 });
  const matBark = makeMat('mat_joshua_bark', 'wood_natural', { color: pal.bark, roughness: 0.88, metalness: 0.02, microKind: 'bark' });
  const matLeaf = makeMat('mat_joshua_leaf', 'primary_surface', { color: pal.leaf, roughness: 0.76, metalness: 0.04 });
  const matLeafCore = makeMat('mat_joshua_leaf_core', 'primary_surface', { color: pal.leafCore, roughness: 0.80, metalness: 0.02 });
  const matFruit = makeMat('mat_joshua_fruit', 'primary_surface', { color: pal.fruit, roughness: 0.52, metalness: 0.08 });
  const matGlow = makeMat('mat_joshua_glow', 'emissive_core', {
    color: pal.glow, roughness: 0.18, metalness: 0.10,
    emissive: pal.glow, emissiveIntensity: nightMode ? 1.40 : 0.20,
    dayEmissive: pal.glow, dayEmissiveIntensity: 0.20,
    nightEmissive: pal.glow, nightEmissiveIntensity: 1.40,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.desert_oasis;
    if (matByName.mat_joshua_bark) matByName.mat_joshua_bark.color.set(p.bark);
    if (matByName.mat_joshua_leaf) matByName.mat_joshua_leaf.color.set(p.leaf);
    if (matByName.mat_joshua_leaf_core) matByName.mat_joshua_leaf_core.color.set(p.leafCore);
    if (matByName.mat_joshua_fruit) matByName.mat_joshua_fruit.color.set(p.fruit);
    if (matByName.mat_joshua_glow) {
      matByName.mat_joshua_glow.color.set(p.glow);
      setDayEmissive(matByName.mat_joshua_glow, p.glow, 0.20);
      setNightEmissive(matByName.mat_joshua_glow, p.glow, 1.40);
    }
  });

  // Base sand/clay plinth
  const plinthGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.08 * S, 2, 2.3));
  const plinthMesh = markNamedPart(makeMesh('joshua_plinth', plinthGeo, matPlinth));
  plinthMesh.position.set(0, L.plinthH * 0.5, 0);
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  const floorY = L.plinthH - 0.01 * S;

  // Build Trunk & Branch Structure via Implicit Blob for warm chunky Pop Mart stylization
  const baseTrunkCenter = new THREE.Vector3(0, floorY, 0);
  const blobsList = [];

  // Main Trunk Column (curved subtly to provide organic asymmetry)
  const segmentsCount = 6;
  const mainPoints = [];
  for (let i = 0; i <= segmentsCount; i++) {
    const t = i / segmentsCount;
    const y = floorY + t * L.hTrunk * 0.65;
    const x = Math.sin(t * Math.PI) * 0.08 * S;
    const z = (1 - Math.cos(t * Math.PI * 0.5)) * 0.06 * S;
    const r = L.baseR * (1.0 - t * 0.35);
    mainPoints.push(new THREE.Vector3(x, y, z));

    // Base root flare
    if (i === 0) {
      blobsList.push({ op: 'add', pos: [x, y, z], r: r * 1.62 });
      // Extra chunky support roots embedded in plinth
      blobsList.push({ op: 'add', pos: [x + 0.18 * S, y - 0.04 * S, z + 0.14 * S], r: r * 1.15 });
      blobsList.push({ op: 'add', pos: [x - 0.22 * S, y - 0.04 * S, z - 0.10 * S], r: r * 1.10 });
      blobsList.push({ op: 'add', pos: [x + 0.05 * S, y - 0.04 * S, z - 0.22 * S], r: r * 1.05 });
    } else {
      blobsList.push({ op: 'add', pos: [x, y, z], r: r });
    }
  }

  // Connect main trunk segments together
  for (let i = 0; i < mainPoints.length - 1; i++) {
    blobsList.push({
      op: 'add',
      type: 'muscle_bundle',
      a: [mainPoints[i].x, mainPoints[i].y, mainPoints[i].z],
      b: [mainPoints[i + 1].x, mainPoints[i + 1].y, mainPoints[i + 1].z],
      r: L.baseR * (1.0 - (i / segmentsCount) * 0.3)
    });
  }

  // Branching endpoints (depending on growth stage)
  const tipNodes = [];
  const topPivotPoint = mainPoints[mainPoints.length - 1];

  if (growthStage === 'young_single') {
    // Single crown top tip
    tipNodes.push({
      pos: new THREE.Vector3(topPivotPoint.x, topPivotPoint.y + 0.35 * S, topPivotPoint.z),
      scale: 1.0
    });
    blobsList.push({
      op: 'add',
      type: 'muscle_bundle',
      a: [topPivotPoint.x, topPivotPoint.y, topPivotPoint.z],
      b: [topPivotPoint.x, topPivotPoint.y + 0.35 * S, topPivotPoint.z],
      r: L.midR
    });
  } else if (growthStage === 'mature_forked') {
    // Two chunky stylized upward forks
    const branchTargets = [
      { pos: new THREE.Vector3(topPivotPoint.x - 0.36 * L.spread, topPivotPoint.y + 0.42 * S, topPivotPoint.z + 0.12 * S), scale: 0.95 },
      { pos: new THREE.Vector3(topPivotPoint.x + 0.38 * L.spread, topPivotPoint.y + 0.52 * S, topPivotPoint.z - 0.10 * S), scale: 1.05 }
    ];

    branchTargets.forEach((target, bi) => {
      tipNodes.push(target);
      // Main branch arm
      blobsList.push({
        op: 'add',
        type: 'muscle_bundle',
        a: [topPivotPoint.x, topPivotPoint.y, topPivotPoint.z],
        b: [target.pos.x, target.pos.y, target.pos.z],
        r: L.midR * 0.95
      });
      // Add a secondary little nub for organic split aesthetic
      const subNub = new THREE.Vector3().lerpVectors(topPivotPoint, target.pos, 0.45);
      subNub.x += (bi === 0 ? 0.08 : -0.08) * S;
      subNub.z += 0.06 * S;
      blobsList.push({
        op: 'add',
        type: 'muscle_bundle',
        a: [topPivotPoint.x, topPivotPoint.y, topPivotPoint.z],
        b: [subNub.x, subNub.y, subNub.z],
        r: L.midR * 0.72
      });
    });
  } else {
    // ancient_multi: Three branching crowns for dense, heavy, older desert tree
    const branchTargets = [
      { pos: new THREE.Vector3(topPivotPoint.x - 0.44 * L.spread, topPivotPoint.y + 0.55 * S, topPivotPoint.z + 0.22 * S), scale: 1.0 },
      { pos: new THREE.Vector3(topPivotPoint.x + 0.46 * L.spread, topPivotPoint.y + 0.65 * S, topPivotPoint.z - 0.18 * S), scale: 1.1 },
      { pos: new THREE.Vector3(topPivotPoint.x + 0.08 * S, topPivotPoint.y + 0.82 * S, topPivotPoint.z + 0.34 * S), scale: 0.85 }
    ];

    branchTargets.forEach((target, bi) => {
      tipNodes.push(target);
      blobsList.push({
        op: 'add',
        type: 'muscle_bundle',
        a: [topPivotPoint.x, topPivotPoint.y, topPivotPoint.z],
        b: [target.pos.x, target.pos.y, target.pos.z],
        r: L.midR * 1.05
      });
      // Branch elbow
      const elbow = new THREE.Vector3().lerpVectors(topPivotPoint, target.pos, 0.5);
      elbow.y -= 0.08 * S;
      blobsList.push({ op: 'add', pos: [elbow.x, elbow.y, elbow.z], r: L.midR * 1.15 });
    });
  }

  const trunkGeo = makeImplicitBlob(blobsList, { resolution: 40, noiseAmp: 0.02, noiseFreq: 3.5, seed: 15 });
  const trunkMesh = markNamedPart(makeMesh('joshua_trunk', trunkGeo, matBark));
  animGroup.add(trunkMesh);
  trunkGeo.dispose();

  // Create stylized "cloud-puff" star/spiky foliage heads centered on branch tips
  tipNodes.forEach((node, nodeIdx) => {
    const headOffset = makeOffsetGroup(animGroup, `foliage_head_${nodeIdx}`, { pos: [node.pos.x, node.pos.y, node.pos.z] });

    // Inner base core massing
    const baseCoreR = 0.28 * S * node.scale;
    const coreGeo = bakeConvexEdgeHighlight(makeSmoothBlob(baseCoreR, { wSeg: 12, hSeg: 10, amp: 0.04, scaleX: 1.15, scaleY: 0.9, scaleZ: 1.15 }));
    const coreMesh = makeMesh(`foliage_core_${nodeIdx}`, coreGeo, matLeafCore);
    headOffset.add(coreMesh);
    coreGeo.dispose();

    // Sculpt surrounding spiky cloud-puffs in G2 vinyl-style wedges
    // Joshua tree leaves are very thick, sharp, and form dense spherical pom-poms.
    // We achieve this securely with chunky beveled spike layers that do not use alpha cards.
    const spikeCount = 14;
    const layerAngles = [
      { elevation: 0, count: 6 },
      { elevation: Math.PI / 4, count: 4 },
      { elevation: -Math.PI / 4, count: 4 }
    ];

    layerAngles.forEach((layer, layerIdx) => {
      const { elevation, count } = layer;
      for (let s = 0; s < count; s++) {
        const azimuth = (s / count) * Math.PI * 2 + (layerIdx * 0.5);
        const spikeDir = new THREE.Vector3(
          Math.cos(azimuth) * Math.cos(elevation),
          Math.sin(elevation),
          Math.sin(azimuth) * Math.cos(elevation)
        );

        // Build chunky pointed cone representing clustered succulent leaves
        const ptStart = new THREE.Vector3().copy(spikeDir).multiplyScalar(baseCoreR * 0.8);
        const ptEnd = new THREE.Vector3().copy(spikeDir).multiplyScalar(baseCoreR * 1.85);

        const spikeGeo = makeTaperedTube(
          [ptStart, ptEnd],
          [baseCoreR * 0.44, 0.02 * S],
          6,
          5,
          { profile: 'd_trim', aspect: 1.2, normalHint: new THREE.Vector3(0, 1, 0) }
        );

        const spikeMesh = makeMesh(`spike_${nodeIdx}_${layerIdx}_${s}`, spikeGeo, matLeaf);
        headOffset.add(spikeMesh);
        spikeGeo.dispose();
      }
    });

    // Add 2-3 hanging stylized desert fruits (capsules/berries)
    for (let f = 0; f < 2; f++) {
      const fAng = f * Math.PI + (nodeIdx * 0.8);
      const fDist = baseCoreR * 1.1;
      const fruitGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.08 * S, 0.16 * S, 0.08 * S, 0.03 * S, 1, 2.5));
      const fruitMesh = makeMesh(`fruit_${nodeIdx}_${f}`, fruitGeo, matFruit);
      fruitMesh.position.set(Math.cos(fAng) * fDist, -baseCoreR * 0.65, Math.sin(fAng) * fDist);
      fruitMesh.rotation.z = 0.22 * (f === 0 ? 1 : -1);
      headOffset.add(fruitMesh);
      fruitGeo.dispose();

      // Bioluminescent dots/glowing tips inside clusters
      const glowGeo = new THREE.SphereGeometry(0.024 * S, 6, 6);
      const glowMesh = makeMesh(`glow_berry_${nodeIdx}_${f}`, glowGeo, matGlow, false);
      glowMesh.position.set(Math.cos(fAng) * fDist * 1.08, -baseCoreR * 0.65 - 0.09 * S, Math.sin(fAng) * fDist * 1.08);
      headOffset.add(glowMesh);
      glowGeo.dispose();
    }
  });

  // Grass/succulent scatter on the sandy plinth
  const grassGeo = makeSmoothBlob(0.12 * S, { wSeg: 8, hSeg: 6, amp: 0.03, scaleX: 1.2, scaleY: 0.7, scaleZ: 1.0 });
  for (const [gi, gx, gz] of [[1, 0.58 * S, -0.42 * S], [2, -0.65 * S, 0.38 * S]]) {
    const grass = makeMesh(`scatter_succulent_${gi}`, grassGeo, matLeaf);
    grass.position.set(gx, L.plinthH + 0.05 * S, gz);
    animGroup.add(grass);
  }
  grassGeo.dispose();

  // Sockets & Colliders
  addSocket('trunk_socket', animGroup, [0, floorY + L.hTrunk * 0.35, 0.1 * S], [0, 0, 0], {
    accepts: ['creature', 'pickup']
  });
  addSocket('canopy_top', animGroup, [0, floorY + L.hTrunk + 0.5 * S, 0], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });

  addAutoCollider(animGroup, {
    name: 'col_joshua_base',
    type: 'capsule',
    axis: 'y',
    layer: 'foliage'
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