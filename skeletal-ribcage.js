// Asset: skeletal_ribcage | Pack: dungeon_pack | OpenPoly3D V1.0 Recipe
// Stylized anatomical skeletal ribcage relic mounted on a beveled crypt stone plinth with optional arcane soul core.
// Rig: static_diorama + core_pivot (energy_core) | Align: auto-bottom | Faces +Z

export const meta = {
  id: 'skeletal_ribcage',
  name: 'Skeletal Ribcage',
  pack: 'dungeon_pack',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.45,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'dungeon_relic', 'customizable_colorway', 'night_glow'],
  sceneTags: ['dungeon', 'skeleton', 'ribcage', 'bones', 'crypt', 'relic', 'anatomy', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Hollow thoracic cavity center for arcane hearts, relics, or status VFX',
    top_stack: 'Cervical spine crown mount for skulls, helms, or small props'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'aged_ivory',
      options: ['aged_ivory', 'obsidian_crypt', 'gilded_reliquary']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    ribcageWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.54,
      min: 0.46,
      max: 0.68,
      step: 0.02
    },
    ribPairs: {
      type: 'integer',
      group: 'structure',
      default: 6,
      min: 5,
      max: 7,
      step: 1
    },
    hasSoulCore: {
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
      label: 'Aged Ivory Crypt Relic',
      values: { colorway: 'aged_ivory', accentColor: '', ribcageWidth: 0.54, ribPairs: 6, hasSoulCore: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Hollow Remains',
      values: { colorway: 'obsidian_crypt', accentColor: '', ribcageWidth: 0.46, ribPairs: 5, hasSoulCore: false, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Grand Gilded Reliquary',
      values: { colorway: 'gilded_reliquary', accentColor: '', ribcageWidth: 0.68, ribPairs: 7, hasSoulCore: true, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Awakened Soul Cage',
      values: { colorway: 'obsidian_crypt', accentColor: '#00E5FF', ribcageWidth: 0.56, ribPairs: 6, hasSoulCore: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Wide Empty Ossuary Cage',
      values: { colorway: 'gilded_reliquary', accentColor: '#FF9E2C', ribcageWidth: 0.62, ribPairs: 7, hasSoulCore: false, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'dungeon_skull_pedestal',
    'crypt_stone_sarcophagus',
    'iron_dungeon_brazier',
    'ancient_bone_pile'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, clampInt, pick, resolveHex, lodSeg, strictLayout,
    inferSpatialPropRoleProfile,
    mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeBeveledExtrude, makeLatheProfile, makeTaperedTube,
    makeCurvedPatch, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['aged_ivory', 'obsidian_crypt', 'gilded_reliquary'], 'aged_ivory');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const ribcageWidth = clamp(options.ribcageWidth, 0.46, 0.68, 0.54);
  const ribPairs = clampInt(options.ribPairs, 5, 7, 6);
  const hasSoulCore = options.hasSoulCore !== undefined ? Boolean(options.hasSoulCore) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.7, 1.4, 1.0);

  setAppliedOptions({
    colorway, accentColor, ribcageWidth, ribPairs, hasSoulCore, nightMode, scale: scaleVal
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
    aged_ivory:       { bone: '#E6DAC3', cart: '#BFB094', stone: '#6E7682', iron: '#3A414A', brass: '#D4A24C', core: '#00E5FF' },
    obsidian_crypt:   { bone: '#BDB6A8', cart: '#857E72', stone: '#4A515E', iron: '#2C313A', brass: '#B88746', core: '#FF3B6B' },
    gilded_reliquary: { bone: '#F2EBD9', cart: '#D2C0A0', stone: '#9B8D78', iron: '#4A3C2E', brass: '#E2B24E', core: '#FF9E2C' }
  };
  const pal = PALETTES[colorway] || PALETTES.aged_ivory;
  const coreHex = resolveHex(accentColor, pal.core);

  const S = scaleVal;
  const cageW = ribcageWidth * S;
  const cageHalfW = cageW * 0.5;
  const cageD = cageW * 0.76;
  const cageHalfD = cageD * 0.5;
  const plinthBotW = Math.max(cageW * 1.12, 0.56 * S);
  const plinthBotD = Math.max(cageD * 1.18, 0.46 * S);
  const plinthBotH = 0.055 * S;
  const plinthTopW = plinthBotW - 0.048 * S;
  const plinthTopD = plinthBotD - 0.048 * S;
  const plinthTopH = 0.095 * S;
  const plinthTopY = plinthBotH + plinthTopH;
  const spineBotY = plinthTopY + 0.085 * S;
  const spineH = (0.58 + (ribPairs - 5) * 0.045) * S;
  const spineTopY = spineBotY + spineH;
  const spineBaseZ = -cageHalfD * 0.62;
  const sternumZ = cageHalfD * 0.88;
  const coreCenterY = spineBotY + spineH * 0.54;
  const coreCenterZ = cageHalfD * 0.08;

  const L = strictLayout({
    S, cageW, cageHalfW, cageD, cageHalfD,
    plinthBotW, plinthBotD, plinthBotH,
    plinthTopW, plinthTopD, plinthTopH, plinthTopY,
    spineBotY, spineH, spineTopY, spineBaseZ, sternumZ,
    coreCenterY, coreCenterZ, ribPairs, hasSoulCore
  });

  const matBone = makeMat('mat_rib_bone', 'organic_skin', {
    color: pal.bone, roughness: 0.56, metalness: 0.03,
    microTexture: true, microKind: 'horn_bone', weathering: roleProfile.weatheringPreset
  });
  const matCart = makeMat('mat_rib_cartilage', 'organic_skin', {
    color: pal.cart, roughness: 0.72, metalness: 0.02,
    microTexture: true, microKind: 'horn_bone'
  });
  const matStone = makeMat('mat_crypt_stone', 'stone_mineral', {
    color: pal.stone, roughness: 0.88, metalness: 0.02,
    microTexture: true, microKind: 'stone', weathering: 'subtle'
  });
  const matIron = makeMat('mat_crypt_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86,
    microTexture: true, microKind: 'metal'
  });
  const matBrass = makeMat('mat_crypt_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
  });
  const matCore = makeMat('mat_soul_core', 'emissive_core', {
    color: coreHex, roughness: 0.12, metalness: 0.18,
    emissive: coreHex, emissiveIntensity: nightMode ? 1.45 : 0.32,
    dayEmissive: coreHex, dayEmissiveIntensity: 0.32,
    nightEmissive: coreHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  const matPlaqueDecal = makeCanvasDecal('mat_crypt_plaque_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#2A2F38';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = pal.brass;
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.strokeStyle = coreHex;
    ctx2d.lineWidth = 2;
    ctx2d.strokeRect(16, 16, w - 32, h - 32);
    ctx2d.fillStyle = '#E6DAC3';
    ctx2d.font = 'bold 28px serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('OSSUARIUM', w * 0.5, h * 0.52, w - 48);
  }, {
    width: 256, height: 96, roughness: 0.38, metalness: 0.22,
    dayEmissive: coreHex, dayEmissiveIntensity: 0.0,
    nightEmissive: coreHex, nightEmissiveIntensity: 0.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.aged_ivory;
    const cHex = rHex(applied.accentColor, p.core);
    if (matByName.mat_rib_bone) matByName.mat_rib_bone.color.set(p.bone);
    if (matByName.mat_rib_cartilage) matByName.mat_rib_cartilage.color.set(p.cart);
    if (matByName.mat_crypt_stone) matByName.mat_crypt_stone.color.set(p.stone);
    if (matByName.mat_crypt_iron) matByName.mat_crypt_iron.color.set(p.iron);
    if (matByName.mat_crypt_brass) matByName.mat_crypt_brass.color.set(p.brass);
    if (matByName.mat_soul_core) {
      matByName.mat_soul_core.color.set(cHex);
      setDayEmissive(matByName.mat_soul_core, cHex, 0.32);
      setNightEmissive(matByName.mat_soul_core, cHex, 1.45);
    }
    if (matByName.mat_crypt_plaque_decal) {
      setDayEmissive(matByName.mat_crypt_plaque_decal, cHex, 0.0);
      setNightEmissive(matByName.mat_crypt_plaque_decal, cHex, 0.45);
    }
  });

  // 1. Stepped Crypt Stone Plinth + Forged Iron Corner Hardware
  const plinthGroup = [];
  const plinthBotGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.plinthBotW, L.plinthBotH, L.plinthBotD, 0.012 * S, 2, 2.4, 0.97));
  const plinthBotMesh = markNamedPart(makeMesh('plinth_base_tier', plinthBotGeo, matStone));
  plinthBotMesh.position.set(0, L.plinthBotH * 0.5, 0);
  animGroup.add(plinthBotMesh);
  plinthGroup.push(plinthBotMesh);
  plinthBotGeo.dispose();

  const plinthTopGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.plinthTopW, L.plinthTopH, L.plinthTopD, 0.014 * S, 2, 2.35, 0.94));
  const plinthTopMesh = markNamedPart(makeMesh('plinth_upper_tier', plinthTopGeo, matStone));
  plinthTopMesh.position.set(0, L.plinthBotH + L.plinthTopH * 0.5, 0);
  animGroup.add(plinthTopMesh);
  plinthGroup.push(plinthTopMesh);
  plinthTopGeo.dispose();

  const bracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, L.plinthTopH + 0.008 * S, 0.056 * S, 0.008 * S, 1, 2.8));
  const rRivet = 0.0085 * S;
  const rivetGeo = new THREE.SphereGeometry(rRivet, 8, 6);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
      const bx = sx * (L.plinthTopW * 0.5 - 0.014 * S);
      const bz = sz * (L.plinthTopD * 0.5 - 0.014 * S);
      const bracket = makeMesh(`plinth_bracket_${tag}`, bracketGeo, matIron);
      bracket.position.set(bx, L.plinthBotH + L.plinthTopH * 0.5, bz);
      animGroup.add(bracket);

      const rivet = makeMesh(`plinth_rivet_${tag}`, rivetGeo, matBrass);
      rivet.position.set(bx + sx * 0.022 * S, L.plinthBotH + L.plinthTopH * 0.72, bz + sz * 0.022 * S);
      animGroup.add(rivet);
    }
  }
  bracketGeo.dispose();
  rivetGeo.dispose();

  mountSurfaceDecal('plinth_front_plaque', plinthTopMesh, matPlaqueDecal, [L.plinthTopW * 0.44, L.plinthTopH * 0.62], {
    face: '+z',
    offsetUV: [0, 0],
    surfaceOffset: 0.005 * S,
    parent: animGroup
  });

  // Forged-iron spine cradle collar & twin rear braces
  const rCollar = 0.058 * S;
  const collarGeo = makeLatheProfile([
    [0, 0],
    [rCollar * 1.25, 0],
    [rCollar * 1.20, 0.018 * S],
    [rCollar * 0.88, 0.032 * S],
    [rCollar * 0.78, 0.095 * S],
    [rCollar * 0.96, 0.108 * S],
    [0, 0.108 * S]
  ], lodSeg(14, 10));
  const collarMesh = markNamedPart(makeMesh('spine_mount_collar', collarGeo, matIron));
  collarMesh.position.set(0, L.plinthTopY - 0.012 * S, L.spineBaseZ);
  animGroup.add(collarMesh);
  collarGeo.dispose();

  for (const sx of [-1, 1]) {
    makeStrutBetween(
      `spine_mount_brace_${sx > 0 ? 'l' : 'r'}`,
      [sx * 0.13 * S, L.plinthTopY - 0.008 * S, L.spineBaseZ + 0.08 * S],
      [sx * 0.032 * S, L.spineBotY + 0.06 * S, L.spineBaseZ],
      [0.014 * S, 0.010 * S],
      matIron,
      { embed: 0.012 * S, radialSeg: 8, parent: animGroup }
    );
  }

  // Asymmetric crypt accent: iron shackle ring + small bone shard on front-right plinth corner
  const shackleGeo = new THREE.TorusGeometry(0.036 * S, 0.009 * S, 8, 14);
  const shackle = makeMesh('plinth_iron_shackle', shackleGeo, matIron);
  shackle.position.set(-L.plinthTopW * 0.32, L.plinthTopY + 0.006 * S, L.plinthTopD * 0.24);
  shackle.rotation.set(Math.PI * 0.5 - 0.12, 0.18, 0.35);
  animGroup.add(shackle);
  shackleGeo.dispose();

  const shardGeo = makeTaperedTube(
    [[0, 0, 0], [0.045 * S, 0.006 * S, 0.012 * S], [0.095 * S, 0.002 * S, -0.008 * S]],
    [0.016 * S, 0.011 * S, 0.014 * S],
    { tubularSeg: 6, radialSeg: 6, capEnds: true }
  );
  const shardMesh = makeMesh('plinth_bone_shard', shardGeo, matBone);
  shardMesh.position.set(L.plinthTopW * 0.24, L.plinthTopY + 0.008 * S, L.plinthTopD * 0.26);
  shardMesh.rotation.y = -0.42 + (rand() - 0.5) * 0.1;
  animGroup.add(shardMesh);
  shardGeo.dispose();

  // 2. Sculpted Vertebral Column (Spine Bodies, Discs, Spinous & Transverse Processes)
  const ribcageMeshes = [];
  const evalSpineZ = (u) => L.spineBaseZ - Math.sin(u * Math.PI) * 0.042 * S + u * 0.018 * S;
  const vertCount = L.ribPairs + 2;
  const vertStep = L.spineH / (vertCount - 1);

  const vertGeo = makeRoundedBox(0.068 * S, vertStep * 0.66, 0.062 * S, 0.014 * S, 1, 2.3);
  const discGeo = makeRoundedBox(0.056 * S, vertStep * 0.34, 0.052 * S, 0.010 * S, 1, 2.2);
  const spinousGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[0, 0.014 * S], [0.052 * S, -0.022 * S], [0.044 * S, -0.036 * S], [0, -0.016 * S]],
    0.016 * S, 0.004 * S, { axis: 'x', cornerRadius: 0.004 * S, bevelSegments: 1 }
  ));

  const vertCenters = [];
  for (let v = 0; v < vertCount; v++) {
    const u = v / (vertCount - 1);
    const vy = L.spineBotY + u * L.spineH;
    const vz = evalSpineZ(u);
    const vScale = 1.08 - u * 0.24;
    vertCenters.push([0, vy, vz, vScale]);

    const vMesh = makeMesh(`vertebra_${v + 1}`, vertGeo, matBone);
    vMesh.position.set(0, vy, vz);
    vMesh.scale.set(vScale, 1.0, vScale);
    vMesh.rotation.x = (u - 0.5) * 0.14;
    animGroup.add(vMesh);
    ribcageMeshes.push(vMesh);

    const spMesh = makeMesh(`vertebra_spine_${v + 1}`, spinousGeo, matBone);
    spMesh.position.set(0, vy, vz - 0.022 * S * vScale);
    spMesh.rotation.y = Math.PI;
    animGroup.add(spMesh);
    ribcageMeshes.push(spMesh);

    if (v < vertCount - 1) {
      const uNext = (v + 1) / (vertCount - 1);
      const dMesh = makeMesh(`intervertebral_disc_${v + 1}`, discGeo, matCart);
      dMesh.position.set(0, vy + vertStep * 0.5, (vz + evalSpineZ(uNext)) * 0.5);
      dMesh.scale.set(vScale * 0.96, 1.0, vScale * 0.96);
      animGroup.add(dMesh);
    }
  }
  vertGeo.dispose();
  discGeo.dispose();
  spinousGeo.dispose();

  // 3. Sternum (Manubrium, Gladiolus Body, Xiphoid Process)
  const sternumTopY = L.spineTopY - 0.065 * S;
  const sternumBodyH = L.spineH * 0.44;
  const sternumMidY = sternumTopY - 0.055 * S - sternumBodyH * 0.5;
  const sternumBotY = sternumMidY - sternumBodyH * 0.5;

  const manubriumGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [
      [-0.062 * S, 0.042 * S],
      [-0.022 * S, 0.032 * S],
      [0.022 * S, 0.032 * S],
      [0.062 * S, 0.042 * S],
      [0.048 * S, -0.022 * S],
      [0.034 * S, -0.046 * S],
      [-0.034 * S, -0.046 * S],
      [-0.048 * S, -0.022 * S]
    ],
    0.028 * S, 0.007 * S, { axis: 'z', cornerRadius: 0.008 * S, bevelSegments: 2 }
  ));
  const manubriumMesh = markNamedPart(makeMesh('sternum_manubrium', manubriumGeo, matBone));
  manubriumMesh.position.set(0, sternumTopY - 0.022 * S, L.sternumZ - 0.018 * S);
  manubriumMesh.rotation.x = -0.22;
  animGroup.add(manubriumMesh);
  ribcageMeshes.push(manubriumMesh);
  manubriumGeo.dispose();

  const sternumBodyGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.066 * S, sternumBodyH, 0.028 * S, 0.009 * S, 2, 2.35, 1.08));
  const sternumBodyMesh = markNamedPart(makeMesh('sternum_body', sternumBodyGeo, matBone));
  sternumBodyMesh.position.set(0, sternumMidY, L.sternumZ);
  sternumBodyMesh.rotation.x = -0.08;
  animGroup.add(sternumBodyMesh);
  ribcageMeshes.push(sternumBodyMesh);
  sternumBodyGeo.dispose();

  const xiphoidGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.022 * S, 0.028 * S], [0.022 * S, 0.028 * S], [0.012 * S, -0.022 * S], [0, -0.042 * S], [-0.012 * S, -0.022 * S]],
    0.020 * S, 0.005 * S, { axis: 'z', cornerRadius: 0.005 * S, bevelSegments: 1 }
  ));
  const xiphoidMesh = makeMesh('sternum_xiphoid', xiphoidGeo, matCart);
  xiphoidMesh.position.set(0, sternumBotY - 0.018 * S, L.sternumZ - 0.006 * S);
  xiphoidMesh.rotation.x = 0.08;
  animGroup.add(xiphoidMesh);
  ribcageMeshes.push(xiphoidMesh);
  xiphoidGeo.dispose();

  // 4. Curved Costal Ribs (True, False Arch, and Floating Pairs) + Costal Cartilage
  const ribTubSeg = lodSeg(14, 10);
  const ribRadSeg = lodSeg(8, 6);
  const rRib = 0.0145 * S;

  for (let i = 0; i < L.ribPairs; i++) {
    const t = i / (L.ribPairs - 1); // 0 = top rib, 1 = bottom floating rib
    const vIdx = vertCount - 2 - i;
    const vc = vertCenters[Math.max(0, Math.min(vertCount - 1, vIdx))];
    const yStart = vc[1];
    const zStart = vc[2];

    const widthProfile = Math.sin(0.28 * Math.PI + t * 0.62 * Math.PI);
    const rx = L.cageHalfW * (0.68 + 0.34 * widthProfile);
    const zMid = zStart + (L.sternumZ - zStart) * 0.46;
    const zFront = L.sternumZ - (t > 0.68 ? (t - 0.68) * 0.18 * S : 0);
    const yDrop = (0.042 + t * 0.052) * S;
    const isFloating = i === L.ribPairs - 1;
    const isFalseArch = i === L.ribPairs - 2;

    const sternalTargetY = sternumTopY - 0.048 * S - (i / Math.max(1, L.ribPairs - 2)) * (sternumBodyH * 0.92);

    for (const sx of [-1, 1]) {
      const sideTag = sx > 0 ? 'l' : 'r';
      const jitterY = (rand() - 0.5) * 0.004 * S;

      let ribPts;
      let ribRadii;
      if (isFloating) {
        ribPts = [
          [sx * 0.018 * S, yStart, zStart],
          [sx * rx * 0.58, yStart - yDrop * 0.25 + jitterY, zStart - 0.015 * S],
          [sx * rx * 0.94, yStart - yDrop * 0.62 + jitterY, zMid * 0.42],
          [sx * rx * 0.82, yStart - yDrop * 0.95 + jitterY, zMid + 0.03 * S],
          [sx * rx * 0.52, yStart - yDrop * 1.08, zMid + 0.075 * S]
        ];
        ribRadii = [rRib * 0.82, rRib * 0.96, rRib * 0.92, rRib * 0.72, rRib * 0.36];
      } else {
        const frontX = isFalseArch ? sx * rx * 0.42 : sx * rx * 0.34;
        const frontY = isFalseArch ? yStart - yDrop * 0.88 : sternalTargetY - 0.018 * S;
        ribPts = [
          [sx * 0.018 * S, yStart, zStart],
          [sx * rx * 0.55, yStart - yDrop * 0.16 + jitterY, zStart - 0.022 * S],
          [sx * rx, yStart - yDrop * 0.55 + jitterY, zMid],
          [sx * rx * 0.82, yStart - yDrop * 0.92 + jitterY, zFront - 0.032 * S],
          [frontX, frontY, zFront - 0.012 * S]
        ];
        ribRadii = [rRib * 0.88, rRib * 1.04, rRib * 1.06, rRib * 0.96, rRib * 0.82];
      }

      const ribGeo = makeTaperedTube(ribPts, ribRadii, {
        tubularSeg: ribTubSeg,
        radialSeg: ribRadSeg,
        profile: 'ribbon',
        aspect: 1.55,
        normalHint: [0, 1, 0],
        capEnds: true
      });
      const ribMesh = makeMesh(`rib_${i + 1}_${sideTag}`, ribGeo, matBone);
      animGroup.add(ribMesh);
      ribcageMeshes.push(ribMesh);
      ribGeo.dispose();

      if (!isFloating) {
        const endPt = ribPts[ribPts.length - 1];
        const targetPt = isFalseArch
          ? [sx * 0.022 * S, sternumBotY + 0.015 * S, L.sternumZ - 0.004 * S]
          : [sx * 0.024 * S, sternalTargetY, L.sternumZ - 0.004 * S];
        const midCart = [
          (endPt[0] + targetPt[0]) * 0.5,
          (endPt[1] + targetPt[1]) * 0.5 - 0.006 * S,
          Math.max(endPt[2], targetPt[2]) + 0.008 * S
        ];
        const cartGeo = makeTaperedTube(
          [endPt, midCart, targetPt],
          [rRib * 0.84, rRib * 0.78, rRib * 0.72],
          { tubularSeg: 6, radialSeg: 6, profile: 'ribbon', aspect: 1.35, normalHint: [0, 1, 0], capEnds: true }
        );
        const cartMesh = makeMesh(`costal_cartilage_${i + 1}_${sideTag}`, cartGeo, matCart);
        animGroup.add(cartMesh);
        ribcageMeshes.push(cartMesh);
        cartGeo.dispose();
      }
    }
  }

  // 5. Clavicles (Collarbones) & Scapulae (Shoulder Blades for Back-3/4 Silhouette)
  const rClavicle = 0.015 * S;
  const scapulaGeo = bakeConvexEdgeHighlight(makeCurvedPatch(0.145 * S, 0.195 * S, 0.020 * S, 0.018 * S, 0.014 * S, {
    segX: 5, segY: 6, oval: 0.55
  }));

  for (const sx of [-1, 1]) {
    const sideTag = sx > 0 ? 'l' : 'r';
    const clavPts = [
      [sx * 0.032 * S, sternumTopY + 0.012 * S, L.sternumZ - 0.022 * S],
      [sx * L.cageHalfW * 0.42, sternumTopY + 0.036 * S, L.sternumZ - 0.012 * S],
      [sx * L.cageHalfW * 0.76, sternumTopY + 0.048 * S, L.spineBaseZ + 0.095 * S],
      [sx * L.cageHalfW * 0.92, sternumTopY + 0.038 * S, L.spineBaseZ + 0.018 * S]
    ];
    const clavGeo = makeTaperedTube(clavPts, [rClavicle * 1.15, rClavicle * 0.85, rClavicle * 0.82, rClavicle * 1.25], {
      tubularSeg: 10, radialSeg: 8, capEnds: true
    });
    const clavMesh = markNamedPart(makeMesh(`clavicle_${sideTag}`, clavGeo, matBone));
    animGroup.add(clavMesh);
    ribcageMeshes.push(clavMesh);
    clavGeo.dispose();

    const scapMesh = markNamedPart(makeMesh(`scapula_${sideTag}`, scapulaGeo, matBone));
    scapMesh.position.set(sx * L.cageHalfW * 0.54, L.spineTopY - 0.135 * S, L.spineBaseZ - 0.048 * S);
    scapMesh.rotation.set(0.14, sx * 0.38, -sx * 0.22);
    animGroup.add(scapMesh);
    ribcageMeshes.push(scapMesh);

    makeStrutBetween(
      `acromion_bridge_${sideTag}`,
      [sx * L.cageHalfW * 0.88, sternumTopY + 0.036 * S, L.spineBaseZ + 0.016 * S],
      [sx * L.cageHalfW * 0.62, L.spineTopY - 0.085 * S, L.spineBaseZ - 0.042 * S],
      [0.014 * S, 0.012 * S],
      matBone,
      { embed: 0.014 * S, radialSeg: 7, parent: animGroup }
    );
  }
  scapulaGeo.dispose();

  // 6. Optional Suspended Arcane Soul Core on core_pivot
  if (L.hasSoulCore) {
    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.coreCenterY, L.coreCenterZ], {
      role: 'energy_core',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['y'],
      idleMotion: { spinRpm: 16, spinAxis: 'y', bobAmpMeters: 0.022 * S, bobHz: 0.85 }
    }));

    const rCore = 0.072 * S;
    const crystalGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(rCore, 0)));
    const crystalMesh = markNamedPart(makeMesh('soul_core_crystal', crystalGeo, matCore, false));
    crystalMesh.scale.set(0.86, 1.32, 0.86);
    crystalMesh.userData.allowFloat = true;
    corePivot.add(crystalMesh);
    crystalGeo.dispose();

    const rRing = rCore * 1.48;
    const ringGeo = new THREE.TorusGeometry(rRing, 0.011 * S, 8, 18);
    const ringMesh = makeMesh('soul_core_ring', ringGeo, matBrass, false);
    ringMesh.rotation.set(0.42, 0.25, 0.32);
    ringMesh.userData.allowFloat = true;
    corePivot.add(ringMesh);
    ringGeo.dispose();

    const prongGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.020 * S, 0.036 * S, 0.020 * S, 0.005 * S, 1, 2.6));
    for (const sy of [-1, 1]) {
      const prong = makeMesh(`soul_core_cap_${sy > 0 ? 'top' : 'bot'}`, prongGeo, matBrass, false);
      prong.position.set(0, sy * rCore * 1.28, 0);
      prong.userData.allowFloat = true;
      corePivot.add(prong);
    }
    prongGeo.dispose();
  }

  // 7. Sockets & Analytical Colliders
  addSocket('interior_socket', animGroup, [0, L.coreCenterY, L.coreCenterZ], [0, 0, 0], {
    accepts: ['pickup', 'vfx_status']
  });
  addSocket('top_stack', animGroup, [0, L.spineTopY + 0.035 * S, evalSpineZ(1.0)], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(plinthGroup, {
    name: 'col_plinth_base',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(ribcageMeshes, {
    name: 'col_ribcage_body',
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
    alignMode: 'auto-bottom',
    rigMetrics: {}
  });
}