// Asset: iron_crowfoot_caltrops | Pack: dungeon_pack | OpenPoly3D V1.0 Recipe
// Ground-deployed tetrahedral forged iron crowfoot caltrops cluster with optional stitched leather scatter pouch.
// Static diorama hazard prop with sum-of-radii spacing, barbed spikes, and localized night-reactive tip affordances.

export const meta = {
  id: 'iron_crowfoot_caltrops',
  name: 'Iron Crowfoot Caltrops',
  pack: 'dungeon_pack',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.45,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'area_denial_trap', 'hazard_trigger', 'customizable_colorway'],
  sceneTags: ['dungeon', 'trap', 'caltrop', 'crowfoot', 'iron', 'hazard', 'medieval', 'floor_trap'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    tile_center: 'Ground center anchor for floor trap trigger VFX or warning decals',
    top_stack: 'Hero caltrop upward apex spike for status aura or venom drip VFX',
    slot_1: 'Rear cluster anchor for scatter pouch or companion dungeon pickup'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'forged_iron',
      options: ['forged_iron', 'gilded_siege', 'venom_crypt']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    spreadRadius: {
      type: 'number',
      group: 'proportion',
      default: 1.05,
      min: 0.95,
      max: 1.35,
      step: 0.05
    },
    caltropCount: {
      type: 'number',
      group: 'structure',
      default: 4,
      min: 3,
      max: 5,
      step: 1
    },
    hasCarryPouch: {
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
      max: 1.40,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Forged Iron Scatter',
      values: { colorway: 'forged_iron', accentColor: '', spreadRadius: 1.05, caltropCount: 4, hasCarryPouch: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Tight 3-Spike Ambush',
      values: { colorway: 'forged_iron', accentColor: '', spreadRadius: 0.95, caltropCount: 3, hasCarryPouch: false, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Gilded Siege Denial Kit',
      values: { colorway: 'gilded_siege', accentColor: '', spreadRadius: 1.30, caltropCount: 5, hasCarryPouch: true, nightMode: false, scale: 1.30 }
    },
    night_or_state: {
      label: 'Venom-Tipped Crypt Trap',
      values: { colorway: 'venom_crypt', accentColor: '#3FB950', spreadRadius: 1.10, caltropCount: 4, hasCarryPouch: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Wide Open Roadblock',
      values: { colorway: 'gilded_siege', accentColor: '#FF9E2C', spreadRadius: 1.20, caltropCount: 5, hasCarryPouch: false, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'iron_bear_trap',
    'wooden_spiked_barricade',
    'dungeon_tripwire_stake',
    'medieval_iron_shackles'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, clampInt, pick, resolveHex, lodSeg, strictLayout,
    inferSpatialPropRoleProfile,
    makeMat, makeMesh, makeRoundedBox, makeSmoothBlob, makeLatheProfile,
    makeTaperedTube, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['forged_iron', 'gilded_siege', 'venom_crypt'], 'forged_iron');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const spreadRadius = clamp(options.spreadRadius, 0.95, 1.35, 1.05);
  const caltropCount = clampInt(options.caltropCount, 3, 5, 4);
  const hasCarryPouch = options.hasCarryPouch !== undefined ? Boolean(options.hasCarryPouch) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.40, 1.0);

  setAppliedOptions({
    colorway, accentColor, spreadRadius, caltropCount, hasCarryPouch, nightMode, scale: scaleVal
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
    forged_iron:  { iron: '#38404A', steel: '#A8B5C4', brass: '#D4A24C', leather: '#5E3B22', cord: '#8A613B', tip: '#FF9E2C' },
    gilded_siege: { iron: '#433A36', steel: '#C8B89E', brass: '#E2B44F', leather: '#6B2F2B', cord: '#A67C46', tip: '#FF5E3A' },
    venom_crypt:  { iron: '#2A333B', steel: '#8398A6', brass: '#9C8E56', leather: '#3B3632', cord: '#615B4F', tip: '#3FB950' }
  };
  const pal = PALETTES[colorway] || PALETTES.forged_iron;
  const tipHex = resolveHex(accentColor, pal.tip);

  const S = scaleVal;
  const spikeLen = 0.105 * S;
  const rHub = 0.028 * S;
  const rSpikeBase = 0.017 * S;
  const rTipPad = 0.004 * S;
  const hubCenterY = spikeLen * 0.3333 + rTipPad;
  const apexY = hubCenterY + spikeLen * 1.08;
  const rPouch = 0.095 * S;
  const pouchH = 0.145 * S;
  const pouchX = -0.25 * S * spreadRadius;
  const pouchZ = -0.23 * S * spreadRadius;
  const c1x = 0.02 * S;
  const c1z = 0.12 * S * spreadRadius;

  const L = strictLayout({
    S, spreadRadius, caltropCount, hasCarryPouch,
    spikeLen, rHub, rSpikeBase, rTipPad, hubCenterY, apexY,
    rPouch, pouchH, pouchX, pouchZ, c1x, c1z
  });

  const matIron = makeMat('mat_caltrop_iron', 'metal_hardware', {
    color: pal.iron,
    roughness: 0.34,
    metalness: 0.54,
    hdrMetalness: 0.88,
    microTexture: true,
    microKind: 'metal',
    weathering: roleProfile.weatheringPreset || 'subtle'
  });
  const matSteel = makeMat('mat_caltrop_steel', 'metal_hardware', {
    color: pal.steel,
    roughness: 0.22,
    metalness: 0.58,
    hdrMetalness: 0.92
  });
  const matBrass = makeMat('mat_caltrop_brass', 'secondary_trim', {
    color: pal.brass,
    roughness: 0.26,
    metalness: 0.56,
    hdrMetalness: 0.90
  });
  const matLeather = makeMat('mat_pouch_leather', 'cloth_accent', {
    color: pal.leather,
    roughness: 0.76,
    metalness: 0.03,
    microTexture: true,
    microKind: 'leather'
  });
  const matCord = makeMat('mat_pouch_cord', 'wood_natural', {
    color: pal.cord,
    roughness: 0.80,
    metalness: 0.02,
    microTexture: true,
    microKind: 'cloth_fold'
  });
  const matTipGlow = makeMat('mat_caltrop_tip_glow', 'emissive_core', {
    color: tipHex,
    roughness: 0.14,
    metalness: 0.18,
    emissive: tipHex,
    emissiveIntensity: nightMode ? 1.25 : 0.16,
    dayEmissive: tipHex,
    dayEmissiveIntensity: 0.16,
    nightEmissive: tipHex,
    nightEmissiveIntensity: 1.25,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.forged_iron;
    const tHex = rHex(applied.accentColor, p.tip);
    if (matByName.mat_caltrop_iron) matByName.mat_caltrop_iron.color.set(p.iron);
    if (matByName.mat_caltrop_steel) matByName.mat_caltrop_steel.color.set(p.steel);
    if (matByName.mat_caltrop_brass) matByName.mat_caltrop_brass.color.set(p.brass);
    if (matByName.mat_pouch_leather) matByName.mat_pouch_leather.color.set(p.leather);
    if (matByName.mat_pouch_cord) matByName.mat_pouch_cord.color.set(p.cord);
    if (matByName.mat_caltrop_tip_glow) {
      matByName.mat_caltrop_tip_glow.color.set(tHex);
      setDayEmissive(matByName.mat_caltrop_tip_glow, tHex, 0.16);
      setNightEmissive(matByName.mat_caltrop_tip_glow, tHex, 1.25);
    }
  });

  const spikeSeg = lodSeg(10, 8);
  const spikeGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
    [0, 0],
    [L.rSpikeBase * 1.18, 0.008 * S],
    [L.rSpikeBase * 1.24, 0.018 * S],
    [L.rSpikeBase * 0.92, 0.024 * S],
    [L.rSpikeBase * 0.64, L.spikeLen * 0.56],
    [L.rSpikeBase * 0.78, L.spikeLen * 0.68],
    [L.rSpikeBase * 0.44, L.spikeLen * 0.76],
    [L.rTipPad, L.spikeLen * 0.96],
    [0, L.spikeLen]
  ], spikeSeg)));

  const hubGeo = bakeConvexEdgeHighlight(makeFaceted(makeSmoothBlob(L.rHub, {
    wSeg: lodSeg(10, 8),
    hSeg: lodSeg(8, 6),
    amp: 0.09,
    freq: 2.6,
    scaleX: 1.06,
    scaleY: 0.96,
    scaleZ: 1.06,
    seed: 19
  })));

  const collarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [L.rSpikeBase * 1.36, 0.003 * S],
    [L.rSpikeBase * 1.38, 0.015 * S],
    [L.rSpikeBase * 1.06, 0.020 * S],
    [0, 0.020 * S]
  ], spikeSeg));

  const tipCoatGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
    [0, L.spikeLen * 0.70],
    [L.rSpikeBase * 0.62, L.spikeLen * 0.72],
    [L.rSpikeBase * 0.46, L.spikeLen * 0.79],
    [L.rTipPad * 1.15, L.spikeLen * 0.97],
    [0, L.spikeLen * 1.015]
  ], lodSeg(8, 6))));

  const upVec = new THREE.Vector3(0, 1, 0);
  const dirVec = new THREE.Vector3();
  const baseRad = 0.942809;
  const baseDown = -0.333333;

  const SLOTS = [
    { x: L.c1x, z: L.c1z, yaw: 0.22, sc: 1.08, name: 'caltrop_hero' },
    { x: -0.22 * S * L.spreadRadius, z: 0.08 * S * L.spreadRadius, yaw: 1.15, sc: 0.98, name: 'caltrop_fl' },
    { x: 0.24 * S * L.spreadRadius, z: 0.02 * S * L.spreadRadius, yaw: 2.08, sc: 1.00, name: 'caltrop_fr' },
    { x: 0.06 * S * L.spreadRadius, z: -0.14 * S * L.spreadRadius, yaw: 0.74, sc: 0.96, name: 'caltrop_rr' },
    { x: 0.30 * S * L.spreadRadius, z: -0.22 * S * L.spreadRadius, yaw: 1.68, sc: 0.94, name: 'caltrop_far' }
  ];

  for (let i = 0; i < L.caltropCount; i++) {
    const slot = SLOTS[i];
    const cy = L.hubCenterY * slot.sc;
    const hub = markNamedPart(makeMesh(`${slot.name}_hub`, hubGeo, matIron));
    hub.position.set(slot.x, cy, slot.z);
    hub.scale.setScalar(slot.sc);
    hub.rotation.y = slot.yaw;
    animGroup.add(hub);

    const dirs = [
      [0, 1, 0],
      [Math.cos(slot.yaw) * baseRad, baseDown, Math.sin(slot.yaw) * baseRad],
      [Math.cos(slot.yaw + 2.094395) * baseRad, baseDown, Math.sin(slot.yaw + 2.094395) * baseRad],
      [Math.cos(slot.yaw + 4.188790) * baseRad, baseDown, Math.sin(slot.yaw + 4.188790) * baseRad]
    ];

    for (let k = 0; k < 4; k++) {
      const [dx, dy, dz] = dirs[k];
      dirVec.set(dx, dy, dz).normalize();
      const spMat = k === 0 ? matSteel : matIron;
      const sp = makeMesh(`${slot.name}_spike_${k}`, spikeGeo, spMat);
      sp.position.set(slot.x, cy, slot.z);
      sp.scale.setScalar(slot.sc);
      sp.quaternion.setFromUnitVectors(upVec, dirVec);
      animGroup.add(sp);
    }

    const collar = makeMesh(`${slot.name}_apex_collar`, collarGeo, matBrass);
    collar.position.set(slot.x, cy + L.rHub * 0.55 * slot.sc, slot.z);
    collar.scale.setScalar(slot.sc);
    animGroup.add(collar);

    const tipCap = makeMesh(`${slot.name}_apex_tip`, tipCoatGeo, matTipGlow, false);
    tipCap.position.set(slot.x, cy, slot.z);
    tipCap.scale.setScalar(slot.sc);
    animGroup.add(tipCap);
  }

  spikeGeo.dispose();
  hubGeo.dispose();
  collarGeo.dispose();
  tipCoatGeo.dispose();

  if (L.hasCarryPouch) {
    const pouchSeg = lodSeg(14, 10);
    const pouchGeo = makeLatheProfile([
      [0, 0],
      [L.rPouch * 0.78, 0.004 * S],
      [L.rPouch * 1.02, L.pouchH * 0.26],
      [L.rPouch * 0.96, L.pouchH * 0.54],
      [L.rPouch * 0.62, L.pouchH * 0.76],
      [L.rPouch * 0.74, L.pouchH * 0.92],
      [L.rPouch * 0.68, L.pouchH],
      [L.rPouch * 0.50, L.pouchH * 0.96],
      [L.rPouch * 0.44, L.pouchH * 0.78],
      [0, L.pouchH * 0.74]
    ], pouchSeg);
    const pouchBody = markNamedPart(makeMesh('scatter_pouch_body', pouchGeo, matLeather));
    pouchBody.position.set(L.pouchX, 0, L.pouchZ);
    animGroup.add(pouchBody);
    pouchGeo.dispose();

    const cinchPts = [];
    const rCinch = L.rPouch * 0.66;
    const cinchY = L.pouchH * 0.76;
    for (let j = 0; j < 12; j++) {
      const a = (j / 12) * Math.PI * 2;
      cinchPts.push([
        L.pouchX + Math.cos(a) * rCinch,
        cinchY + Math.sin(a * 2) * 0.004 * S,
        L.pouchZ + Math.sin(a) * rCinch
      ]);
    }
    const cinchGeo = makeTaperedTube(cinchPts, 0.0085 * S, lodSeg(16, 12), 6, { closed: true, profile: 'round' });
    const cinchCord = markNamedPart(makeMesh('pouch_drawstring', cinchGeo, matCord));
    animGroup.add(cinchCord);
    cinchGeo.dispose();

    const tailGeoL = makeTaperedTube([
      [L.pouchX - 0.012 * S, cinchY, L.pouchZ + rCinch * 0.96],
      [L.pouchX - 0.036 * S, cinchY - 0.036 * S, L.pouchZ + rCinch * 1.18],
      [L.pouchX - 0.048 * S, cinchY - 0.068 * S, L.pouchZ + rCinch * 1.06]
    ], [0.007 * S, 0.006 * S, 0.005 * S], 8, 6);
    const tailL = makeMesh('pouch_cord_tail_l', tailGeoL, matCord);
    animGroup.add(tailL);
    tailGeoL.dispose();

    const tailGeoR = makeTaperedTube([
      [L.pouchX + 0.012 * S, cinchY, L.pouchZ + rCinch * 0.96],
      [L.pouchX + 0.034 * S, cinchY - 0.032 * S, L.pouchZ + rCinch * 1.20],
      [L.pouchX + 0.044 * S, cinchY - 0.062 * S, L.pouchZ + rCinch * 1.08]
    ], [0.007 * S, 0.006 * S, 0.005 * S], 8, 6);
    const tailR = makeMesh('pouch_cord_tail_r', tailGeoR, matCord);
    animGroup.add(tailR);
    tailGeoR.dispose();

    const beadGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.018 * S, 0.022 * S, 0.018 * S, 0.006 * S, 1, 2.4));
    const beadL = makeMesh('pouch_toggle_bead_l', beadGeo, matBrass);
    beadL.position.set(L.pouchX - 0.048 * S, cinchY - 0.072 * S, L.pouchZ + rCinch * 1.05);
    animGroup.add(beadL);
    const beadR = makeMesh('pouch_toggle_bead_r', beadGeo, matBrass);
    beadR.position.set(L.pouchX + 0.044 * S, cinchY - 0.066 * S, L.pouchZ + rCinch * 1.07);
    animGroup.add(beadR);
    beadGeo.dispose();

    const strapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.016 * S, 0.028 * S, 0.005 * S, 1, 2.5));
    const strapLoop = makeMesh('pouch_belt_loop', strapGeo, matLeather);
    strapLoop.position.set(L.pouchX + L.rPouch * 0.86, L.pouchH * 0.42, L.pouchZ - 0.01 * S);
    animGroup.add(strapLoop);
    strapGeo.dispose();

    const dRingGeo = new THREE.TorusGeometry(0.016 * S, 0.0045 * S, 8, 12);
    const dRing = makeMesh('pouch_brass_dring', dRingGeo, matBrass);
    dRing.position.set(L.pouchX + L.rPouch * 0.96, L.pouchH * 0.40, L.pouchZ - 0.01 * S);
    dRing.rotation.y = Math.PI * 0.5;
    animGroup.add(dRing);
    dRingGeo.dispose();

    const rCarrier = 0.042 * S;
    const rCarrierTube = 0.0075 * S;
    const carrierGeo = new THREE.TorusGeometry(rCarrier, rCarrierTube, 8, 16);
    const carrierRing = markNamedPart(makeMesh('iron_carrier_ring', carrierGeo, matSteel));
    carrierRing.rotation.x = Math.PI * 0.5;
    carrierRing.position.set(L.pouchX + L.rPouch * 1.18, rCarrierTube, L.pouchZ + 0.02 * S);
    animGroup.add(carrierRing);
    carrierGeo.dispose();

    const matPouchDecal = makeCanvasDecal('mat_pouch_emblem', (ctx2d, w, h) => {
      const cx = w * 0.5;
      const cy = h * 0.5;
      ctx2d.fillStyle = '#2B1B10';
      ctx2d.beginPath();
      ctx2d.arc(cx, cy, w * 0.46, 0, Math.PI * 2);
      ctx2d.fill();
      ctx2d.strokeStyle = '#D4A24C';
      ctx2d.lineWidth = 10;
      ctx2d.beginPath();
      ctx2d.arc(cx, cy, w * 0.42, 0, Math.PI * 2);
      ctx2d.stroke();
      ctx2d.strokeStyle = '#E8C670';
      ctx2d.lineWidth = 10;
      ctx2d.lineCap = 'round';
      for (let m = 0; m < 3; m++) {
        const a = -Math.PI * 0.5 + (m * Math.PI * 2) / 3;
        ctx2d.beginPath();
        ctx2d.moveTo(cx, cy);
        ctx2d.lineTo(cx + Math.cos(a) * w * 0.28, cy + Math.sin(a) * h * 0.28);
        ctx2d.stroke();
      }
      ctx2d.fillStyle = '#FF9E2C';
      ctx2d.beginPath();
      ctx2d.arc(cx, cy, w * 0.075, 0, Math.PI * 2);
      ctx2d.fill();
    }, { size: 256, roughness: 0.48, metalness: 0.18, clipCircle: true });

    mountSurfaceDecal('pouch_emblem_decal', pouchBody, matPouchDecal, [L.rPouch * 0.88, L.rPouch * 0.88], {
      face: '+z',
      shape: 'circle',
      offsetUV: [0, -0.022 * S],
      surfaceOffset: 0.0045 * S,
      conformToSurface: 'auto',
      parent: animGroup
    });
  }

  addSocket('tile_center', animGroup, [0, 0, 0], [0, 0, 0], {
    accepts: ['vfx_status', 'vfx_impact']
  });
  addSocket('top_stack', animGroup, [L.c1x, L.apexY, L.c1z], [0, 0, 0], {
    accepts: ['vfx_status', 'vfx_impact']
  });
  addSocket('slot_1', animGroup, [L.pouchX, L.pouchH * 0.5, L.pouchZ], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(animGroup, {
    name: 'col_caltrop_hazard',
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