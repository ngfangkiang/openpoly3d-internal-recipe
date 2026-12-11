// Asset: iron_caltrops | Pack: gameplay_trigger | OpenPoly3D V1.0 Recipe
// Tactical forged tetrahedral iron caltrop cluster with optional leather dispersal pouch,
// brass keeper ring + hazard tag, and night-reactive venom/arcane-etched spike tips.

export const meta = {
  id: 'iron_caltrops',
  name: 'Iron Caltrops',
  pack: 'gameplay_trigger',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.48,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'hazard_trap', 'area_denial', 'customizable_colorway'],
  sceneTags: ['trap', 'caltrops', 'iron', 'spike', 'dungeon', 'medieval', 'hazard', 'trigger'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Ground-level center of the caltrop field for trigger aura or ground rune VFX',
    top_stack: 'Apex above the central caltrop cluster for tactical warning or status VFX'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'forged_iron',
      options: ['forged_iron', 'venom_black', 'gilded_royal']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    caltropCount: {
      type: 'number',
      group: 'structure',
      default: 5,
      min: 3,
      max: 7,
      step: 1
    },
    hasLeatherPouch: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    spreadRadius: {
      type: 'number',
      group: 'proportion',
      default: 0.34,
      min: 0.24,
      max: 0.48,
      step: 0.02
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
      label: 'Forged Iron Cluster',
      values: { colorway: 'forged_iron', accentColor: '', caltropCount: 5, hasLeatherPouch: true, spreadRadius: 0.34, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Tight 3-Spike Scatter',
      values: { colorway: 'forged_iron', accentColor: '', caltropCount: 3, hasLeatherPouch: false, spreadRadius: 0.24, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Royal Siege Field',
      values: { colorway: 'gilded_royal', accentColor: '', caltropCount: 7, hasLeatherPouch: true, spreadRadius: 0.46, nightMode: false, scale: 1.30 }
    },
    night_or_state: {
      label: 'Venom-Tipped Night Trap',
      values: { colorway: 'venom_black', accentColor: '#39FF14', caltropCount: 5, hasLeatherPouch: true, spreadRadius: 0.36, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Crimson Ambush Spread',
      values: { colorway: 'venom_black', accentColor: '#FF3B6B', caltropCount: 6, hasLeatherPouch: false, spreadRadius: 0.40, nightMode: false, scale: 0.95 }
    }
  },
  relatedAssets: [
    'floor_spike_trap',
    'iron_bear_trap',
    'dungeon_tripwire_anchor',
    'wooden_barricade_spikes'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, clampInt, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeBeveledExtrude, makeLatheProfile, makeTaperedTube,
    makeSmoothBlob, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['forged_iron', 'venom_black', 'gilded_royal'], 'forged_iron');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const caltropCount = clampInt(options.caltropCount, 3, 7, 5);
  const hasLeatherPouch = options.hasLeatherPouch !== undefined ? Boolean(options.hasLeatherPouch) : true;
  const spreadRadius = clamp(options.spreadRadius, 0.24, 0.48, 0.34);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.7, 1.4, 1.0);

  setAppliedOptions({
    colorway, accentColor, caltropCount, hasLeatherPouch, spreadRadius, nightMode, scale: scaleVal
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
    forged_iron:  { iron: '#434B56', trim: '#D4A24C', leather: '#6B4226', cord: '#9C7B56', stone: '#78808C', tip: '#FF9E2C' },
    venom_black:  { iron: '#2A3038', trim: '#8F9AA8', leather: '#463329', cord: '#6E5E4F', stone: '#646C76', tip: '#39FF14' },
    gilded_royal: { iron: '#525A68', trim: '#E6B84C', leather: '#7A3B2E', cord: '#C8A56A', stone: '#868D98', tip: '#00E5FF' }
  };
  const pal = PALETTES[colorway] || PALETTES.forged_iron;
  const tipHex = resolveHex(accentColor, pal.tip);

  const S = scaleVal;
  const spikeLen = 0.098 * S;
  const rHub = 0.030 * S;
  const rSpikeBase = 0.020 * S;
  const rTip = 0.0038 * S;
  const hubY = spikeLen / 3 + rTip;
  const sinTetra = Math.sqrt(8) / 3;
  const rFootprint = spikeLen * sinTetra + rTip;
  const ringR = Math.max(spreadRadius * S, 2.38 * rFootprint);
  const rPouch = 0.115 * S;
  const rKeeper = 0.046 * S;
  const rKeeperTube = 0.009 * S;
  const tagW = 0.072 * S;
  const tagH = 0.014 * S;
  const tagD = 0.048 * S;

  const L = strictLayout({
    S, caltropCount, hasLeatherPouch,
    spikeLen, rHub, rSpikeBase, rTip, hubY, sinTetra, rFootprint, ringR,
    rPouch, rKeeper, rKeeperTube, tagW, tagH, tagD
  });

  const matIron = makeMat('mat_caltrop_iron', 'metal_hardware', {
    color: pal.iron,
    roughness: 0.34,
    metalness: 0.56,
    hdrMetalness: 0.88,
    microTexture: true,
    microKind: 'metal',
    weathering: roleProfile.weatheringPreset
  });
  const matTrim = makeMat('mat_caltrop_trim', 'secondary_trim', {
    color: pal.trim,
    roughness: 0.24,
    metalness: 0.58,
    hdrMetalness: 0.92
  });
  const matTip = makeMat('mat_caltrop_tip', 'emissive_core', {
    color: tipHex,
    roughness: 0.14,
    metalness: 0.18,
    emissive: tipHex,
    emissiveIntensity: nightMode ? 1.35 : 0.14,
    dayEmissive: tipHex,
    dayEmissiveIntensity: 0.14,
    nightEmissive: tipHex,
    nightEmissiveIntensity: 1.35,
    nightUseAccent: true
  });
  const matLeather = makeMat('mat_pouch_leather', 'cloth_accent', {
    color: pal.leather,
    roughness: 0.76,
    metalness: 0.02,
    microTexture: true,
    microKind: 'leather'
  });
  const matCord = makeMat('mat_pouch_cord', 'cloth_accent', {
    color: pal.cord,
    roughness: 0.84,
    metalness: 0.0,
    microTexture: true,
    microKind: 'cloth_fold'
  });
  const matPouchInner = makeMat('mat_pouch_inner', 'primary_surface', {
    color: '#231710',
    roughness: 0.90,
    metalness: 0.0
  });
  const matStone = makeMat('mat_scatter_stone', 'stone_mineral', {
    color: pal.stone,
    roughness: 0.88,
    metalness: 0.02,
    microTexture: true,
    microKind: 'stone'
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.forged_iron;
    const tHex = rHex(applied.accentColor, p.tip);
    if (matByName.mat_caltrop_iron) matByName.mat_caltrop_iron.color.set(p.iron);
    if (matByName.mat_caltrop_trim) matByName.mat_caltrop_trim.color.set(p.trim);
    if (matByName.mat_pouch_leather) matByName.mat_pouch_leather.color.set(p.leather);
    if (matByName.mat_pouch_cord) matByName.mat_pouch_cord.color.set(p.cord);
    if (matByName.mat_scatter_stone) matByName.mat_scatter_stone.color.set(p.stone);
    if (matByName.mat_caltrop_tip) {
      matByName.mat_caltrop_tip.color.set(tHex);
      setDayEmissive(matByName.mat_caltrop_tip, tHex, 0.14);
      setNightEmissive(matByName.mat_caltrop_tip, tHex, 1.35);
    }
  });

  const tetraDirs = [
    new THREE.Vector3(0, 1, 0),
    new THREE.Vector3(L.sinTetra, -1 / 3, 0),
    new THREE.Vector3(L.sinTetra * Math.cos((2 * Math.PI) / 3), -1 / 3, L.sinTetra * Math.sin((2 * Math.PI) / 3)),
    new THREE.Vector3(L.sinTetra * Math.cos((4 * Math.PI) / 3), -1 / 3, L.sinTetra * Math.sin((4 * Math.PI) / 3))
  ];
  const upVec = new THREE.Vector3(0, 1, 0);

  const hubGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.IcosahedronGeometry(L.rHub, 1)));
  const spikeGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
    [0, -L.rHub * 0.35],
    [L.rSpikeBase * 1.12, L.rHub * 0.18],
    [L.rSpikeBase * 0.84, L.spikeLen * 0.24],
    [L.rSpikeBase * 0.56, L.spikeLen * 0.56],
    [L.rSpikeBase * 0.64, L.spikeLen * 0.68],
    [L.rSpikeBase * 0.36, L.spikeLen * 0.74],
    [L.rTip, L.spikeLen * 0.96],
    [0, L.spikeLen]
  ], 8)));
  const collarGeo = new THREE.TorusGeometry(L.rSpikeBase * 0.96, 0.0055 * S, 8, 12);
  const tipSheathGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
    [0, L.spikeLen * 0.70],
    [L.rSpikeBase * 0.44, L.spikeLen * 0.74],
    [L.rTip * 1.25, L.spikeLen * 0.97],
    [0, L.spikeLen * 1.02]
  ], 8)));

  const positions = [];
  if (L.caltropCount === 3) {
    const triR = Math.max(L.ringR * 0.68, L.rFootprint * 1.32);
    for (let i = 0; i < 3; i++) {
      const ang = (i * 2 * Math.PI) / 3 + 0.22;
      positions.push({ x: Math.cos(ang) * triR, z: Math.sin(ang) * triR, yaw: ang + rand() * 0.7 });
    }
  } else {
    positions.push({ x: 0.008 * S, z: 0.015 * S, yaw: 0.35 });
    const outerCount = L.caltropCount - 1;
    for (let i = 0; i < outerCount; i++) {
      const ang = (i * 2 * Math.PI) / outerCount + 0.18 + (rand() - 0.5) * 0.16;
      const rad = L.ringR * (0.94 + rand() * 0.12);
      positions.push({ x: Math.cos(ang) * rad, z: Math.sin(ang) * rad, yaw: ang + rand() * 1.1 });
    }
  }

  for (let i = 0; i < positions.length; i++) {
    const p = positions[i];
    const yawQuat = new THREE.Quaternion().setFromAxisAngle(upVec, p.yaw);

    const hub = makeMesh(`caltrop_${i + 1}_hub`, hubGeo, matIron);
    if (i === 0) markNamedPart(hub);
    hub.position.set(p.x, L.hubY, p.z);
    hub.quaternion.copy(yawQuat);
    animGroup.add(hub);

    for (let s = 0; s < 4; s++) {
      const dirWorld = tetraDirs[s].clone().applyQuaternion(yawQuat).normalize();
      const qAlign = new THREE.Quaternion().setFromUnitVectors(upVec, dirWorld);
      const spike = makeMesh(`caltrop_${i + 1}_spike_${s + 1}`, spikeGeo, matIron);
      spike.position.set(p.x, L.hubY, p.z);
      spike.quaternion.copy(qAlign);
      animGroup.add(spike);
    }

    const collar = makeMesh(`caltrop_${i + 1}_collar`, collarGeo, matTrim);
    collar.rotation.x = Math.PI / 2;
    collar.position.set(p.x, L.hubY + L.rHub * 0.55, p.z);
    animGroup.add(collar);

    const tipMesh = makeMesh(`caltrop_${i + 1}_tip`, tipSheathGeo, matTip, false);
    if (i === 0) markNamedPart(tipMesh);
    tipMesh.position.set(p.x, L.hubY, p.z);
    tipMesh.quaternion.copy(yawQuat);
    animGroup.add(tipMesh);
  }
  hubGeo.dispose();
  spikeGeo.dispose();
  collarGeo.dispose();
  tipSheathGeo.dispose();

  const tagCenterX = L.ringR + L.rFootprint + 0.055 * S;
  const tagCenterZ = L.ringR * 0.42;
  const ringCenterX = tagCenterX - 0.072 * S;
  const ringCenterZ = tagCenterZ - 0.048 * S;

  const keeperGeo = new THREE.TorusGeometry(L.rKeeper, L.rKeeperTube, 8, 16);
  const keeperRing = markNamedPart(makeMesh('caltrop_keeper_ring', keeperGeo, matTrim));
  keeperRing.rotation.x = Math.PI / 2;
  keeperRing.position.set(ringCenterX, L.rKeeperTube, ringCenterZ);
  animGroup.add(keeperRing);
  keeperGeo.dispose();

  const tagPts = [
    [-L.tagW * 0.5, -L.tagD * 0.45],
    [L.tagW * 0.36, -L.tagD * 0.45],
    [L.tagW * 0.5, 0],
    [L.tagW * 0.36, L.tagD * 0.45],
    [-L.tagW * 0.5, L.tagD * 0.45]
  ];
  const tagGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(tagPts, L.tagH, 0.003 * S, {
    axis: 'y', cornerRadius: 0.005 * S, bevelSegments: 1
  }));
  const tagMesh = markNamedPart(makeMesh('caltrop_hazard_tag', tagGeo, matIron));
  tagMesh.position.set(tagCenterX, L.tagH * 0.5, tagCenterZ);
  tagMesh.rotation.y = -0.35;
  animGroup.add(tagMesh);
  tagGeo.dispose();

  makeStrutBetween(
    'caltrop_tag_link',
    [ringCenterX + L.rKeeper * 0.72, L.rKeeperTube, ringCenterZ + L.rKeeper * 0.52],
    [tagCenterX - L.tagW * 0.32, L.tagH * 0.55, tagCenterZ - L.tagD * 0.14],
    0.006 * S,
    matTrim,
    { embed: 0.008 * S, radialSeg: 8, parent: animGroup }
  );

  const matTagDecal = makeCanvasDecal('mat_caltrop_tag_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#2A3038';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#FF9E2C';
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.5, h * 0.18);
    ctx2d.lineTo(w * 0.76, h * 0.76);
    ctx2d.lineTo(w * 0.24, h * 0.76);
    ctx2d.closePath();
    ctx2d.fill();
    ctx2d.fillStyle = '#2A3038';
    ctx2d.font = 'bold 28px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('!', w * 0.5, h * 0.56, w * 0.45);
  }, { width: 128, height: 96, roughness: 0.30, metalness: 0.25 });
  mountSurfaceDecal('caltrop_tag_decal', tagMesh, matTagDecal, [L.tagW * 0.68, L.tagD * 0.68], {
    face: '+y',
    surfaceOffset: 0.0035 * S,
    parent: animGroup
  });

  if (L.hasLeatherPouch) {
    const pouchDist = L.ringR + L.rFootprint + L.rPouch + 0.032 * S;
    const pouchAng = -Math.PI * 0.74;
    const pouchX = Math.cos(pouchAng) * pouchDist;
    const pouchZ = Math.sin(pouchAng) * pouchDist;
    const pouchYaw = Math.atan2(-pouchX, -pouchZ);

    const pouchBodyGeo = makeSmoothBlob(L.rPouch, {
      wSeg: 14, hSeg: 10, amp: 0.08, freq: 2.6, scaleX: 1.05, scaleY: 0.72, scaleZ: 1.18, seed: 19
    });
    pouchBodyGeo.computeBoundingBox();
    const pouchMinY = pouchBodyGeo.boundingBox ? pouchBodyGeo.boundingBox.min.y : -L.rPouch * 0.72;
    const pouchCenterY = -pouchMinY;
    const pouchBody = markNamedPart(makeMesh('caltrop_leather_pouch', pouchBodyGeo, matLeather));
    pouchBody.position.set(pouchX, pouchCenterY, pouchZ);
    pouchBody.rotation.y = pouchYaw;
    animGroup.add(pouchBody);
    pouchBodyGeo.dispose();

    const mouthFwdX = Math.sin(pouchYaw);
    const mouthFwdZ = Math.cos(pouchYaw);
    const mouthX = pouchX + mouthFwdX * (L.rPouch * 0.96);
    const mouthZ = pouchZ + mouthFwdZ * (L.rPouch * 0.96);
    const mouthY = pouchCenterY * 0.95;

    const cuffGeo = makeLatheProfile([
      [L.rPouch * 0.36, -0.020 * S],
      [L.rPouch * 0.56, 0.005 * S],
      [L.rPouch * 0.68, 0.042 * S],
      [L.rPouch * 0.56, 0.044 * S],
      [L.rPouch * 0.44, 0.010 * S],
      [0, -0.008 * S]
    ], 14);
    const cuffMesh = makeMesh('caltrop_pouch_cuff', cuffGeo, matLeather);
    cuffMesh.position.set(mouthX, mouthY, mouthZ);
    cuffMesh.rotation.order = 'YXZ';
    cuffMesh.rotation.y = pouchYaw;
    cuffMesh.rotation.x = Math.PI * 0.46;
    animGroup.add(cuffMesh);
    cuffGeo.dispose();

    const innerGeo = new THREE.CylinderGeometry(L.rPouch * 0.42, L.rPouch * 0.34, 0.018 * S, 12);
    const innerPlug = makeMesh('caltrop_pouch_interior', innerGeo, matPouchInner, false);
    innerPlug.position.set(mouthX + mouthFwdX * 0.006 * S, mouthY, mouthZ + mouthFwdZ * 0.006 * S);
    innerPlug.rotation.order = 'YXZ';
    innerPlug.rotation.y = pouchYaw;
    innerPlug.rotation.x = Math.PI * 0.46;
    animGroup.add(innerPlug);
    innerGeo.dispose();

    const cordLoopGeo = new THREE.TorusGeometry(L.rPouch * 0.55, 0.0085 * S, 8, 16);
    const cordLoop = makeMesh('caltrop_pouch_drawstring', cordLoopGeo, matCord);
    cordLoop.position.set(mouthX - mouthFwdX * 0.008 * S, mouthY, mouthZ - mouthFwdZ * 0.008 * S);
    cordLoop.rotation.order = 'YXZ';
    cordLoop.rotation.y = pouchYaw;
    cordLoop.rotation.x = 0.12;
    animGroup.add(cordLoop);
    cordLoopGeo.dispose();

    const sideX = Math.cos(pouchYaw);
    const sideZ = -Math.sin(pouchYaw);
    const tailPts = [
      [mouthX + sideX * L.rPouch * 0.48, mouthY, mouthZ + sideZ * L.rPouch * 0.48],
      [mouthX + sideX * L.rPouch * 0.78 + mouthFwdX * 0.03 * S, mouthY * 0.45, mouthZ + sideZ * L.rPouch * 0.78 + mouthFwdZ * 0.03 * S],
      [mouthX + sideX * L.rPouch * 1.05 + mouthFwdX * 0.08 * S, 0.009 * S, mouthZ + sideZ * L.rPouch * 1.05 + mouthFwdZ * 0.08 * S]
    ];
    const cordTailGeo = makeTaperedTube(tailPts, [0.008 * S, 0.007 * S, 0.006 * S], 10, 6);
    const cordTail = makeMesh('caltrop_pouch_cord_tail', cordTailGeo, matCord);
    animGroup.add(cordTail);
    cordTailGeo.dispose();

    const toggleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.026 * S, 0.022 * S, 0.022 * S, 0.006 * S, 1, 2.6));
    const toggle = makeMesh('caltrop_pouch_toggle', toggleGeo, matTrim);
    toggle.position.set(mouthX + sideX * L.rPouch * 0.54, mouthY + 0.012 * S, mouthZ + sideZ * L.rPouch * 0.54);
    toggle.rotation.y = pouchYaw + 0.4;
    animGroup.add(toggle);
    toggleGeo.dispose();

    const dRingGeo = new THREE.TorusGeometry(0.022 * S, 0.0055 * S, 8, 12);
    const dRing = makeMesh('caltrop_pouch_belt_ring', dRingGeo, matTrim);
    dRing.position.set(pouchX - mouthFwdX * (L.rPouch * 1.05), pouchCenterY * 0.82, pouchZ - mouthFwdZ * (L.rPouch * 1.05));
    dRing.rotation.y = pouchYaw;
    animGroup.add(dRing);
    dRingGeo.dispose();

    const matPouchCrest = makeCanvasDecal('mat_pouch_crest_decal', (ctx2d, w, h) => {
      ctx2d.fillStyle = '#3B2314';
      ctx2d.beginPath();
      ctx2d.arc(w * 0.5, h * 0.5, w * 0.46, 0, Math.PI * 2);
      ctx2d.fill();
      ctx2d.strokeStyle = '#D4A24C';
      ctx2d.lineWidth = 8;
      ctx2d.beginPath();
      ctx2d.arc(w * 0.5, h * 0.5, w * 0.42, 0, Math.PI * 2);
      ctx2d.stroke();
      ctx2d.strokeStyle = '#E6B84C';
      ctx2d.lineWidth = 7;
      for (let k = 0; k < 3; k++) {
        const a = (k * 2 * Math.PI) / 3 - Math.PI / 2;
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.5, h * 0.5);
        ctx2d.lineTo(w * 0.5 + Math.cos(a) * w * 0.30, h * 0.5 + Math.sin(a) * h * 0.30);
        ctx2d.stroke();
      }
    }, { size: 128, clipCircle: true, roughness: 0.42, metalness: 0.22 });
    mountSurfaceDecal('caltrop_pouch_crest', pouchBody, matPouchCrest, [L.rPouch * 0.72, L.rPouch * 0.72], {
      face: '+y',
      shape: 'circle',
      surfaceOffset: 0.004 * S,
      conformToSurface: 'auto',
      parent: animGroup
    });
  }

  const pebbleSpecs = [
    [1, -L.ringR * 0.52, L.ringR * 0.78, 0.022 * S, 1.3, 0.55, 0.95],
    [2, L.ringR * 0.68, -L.ringR * 0.66, 0.018 * S, 1.1, 0.50, 1.25],
    [3, -L.ringR * 0.18, -L.ringR * 0.88, 0.020 * S, 1.2, 0.52, 0.88]
  ];
  for (const [pIdx, px, pz, pr, sx, sy, sz] of pebbleSpecs) {
    const pebGeo = bakeConvexEdgeHighlight(makeFaceted(makeSmoothBlob(pr, {
      wSeg: 8, hSeg: 6, amp: 0.14, freq: 2.2, scaleX: sx, scaleY: sy, scaleZ: sz, seed: 30 + pIdx
    })));
    pebGeo.computeBoundingBox();
    const minY = pebGeo.boundingBox ? pebGeo.boundingBox.min.y : -pr * sy;
    const pebble = makeMesh(`caltrop_pebble_${pIdx}`, pebGeo, matStone);
    pebble.position.set(px, -minY, pz);
    pebble.rotation.y = pIdx * 1.1;
    animGroup.add(pebble);
    pebGeo.dispose();
  }

  addSocket('interior_socket', animGroup, [0, 0.02 * S, 0], [0, 0, 0], {
    accepts: ['vfx_status', 'vfx_impact']
  });
  addSocket('top_stack', animGroup, [0, L.hubY + L.spikeLen + 0.03 * S, 0], [0, 0, 0], {
    accepts: ['vfx_status', 'prop_small']
  });
  addAutoCollider(animGroup, {
    name: 'col_caltrop_field',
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