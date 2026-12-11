// Asset: coiled_hemp_rope | Pack: crafting_resource | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: static_diorama | Pivot: bottom-center
export const meta = {
  id: 'coiled_hemp_rope',
  name: 'Coiled Hemp Rope',
  pack: 'crafting_resource',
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
  affordances: ['placeable_floor', 'crafting_material', 'stackable_prop', 'customizable_colorway'],
  sceneTags: ['crafting', 'rope', 'hemp', 'maritime', 'camping', 'resource', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Top center of the coiled rope stack for placing lanterns, tools, or small supplies',
    slot_1: 'Inner coil well pocket for stowing small tools or pickups'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'natural_hemp',
      options: ['natural_hemp', 'tarred_mariner', 'elven_silk']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    coilLayers: {
      type: 'number',
      group: 'proportion',
      default: 4,
      min: 3,
      max: 6,
      step: 1
    },
    coilDiameter: {
      type: 'number',
      group: 'proportion',
      default: 0.62,
      min: 0.48,
      max: 0.80,
      step: 0.04
    },
    hasIronHook: {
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
      label: 'Natural Hemp & Hook',
      values: { colorway: 'natural_hemp', accentColor: '', coilLayers: 4, coilDiameter: 0.62, hasIronHook: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Camp Coil',
      values: { colorway: 'natural_hemp', accentColor: '', coilLayers: 3, coilDiameter: 0.48, hasIronHook: false, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Heavy Mariner Hawser',
      values: { colorway: 'tarred_mariner', accentColor: '', coilLayers: 6, coilDiameter: 0.80, hasIronHook: true, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Runed Silk Rope',
      values: { colorway: 'elven_silk', accentColor: '#00E5FF', coilLayers: 4, coilDiameter: 0.66, hasIronHook: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Tall Tarred Coil',
      values: { colorway: 'tarred_mariner', accentColor: '#FF9E2C', coilLayers: 5, coilDiameter: 0.72, hasIronHook: false, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'forged_iron_grappling_hook',
    'wooden_supply_crate',
    'canvas_expedition_pack',
    'brass_mariner_lantern'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, clampInt, pick, resolveHex, lodSeg, strictLayout,
    inferSpatialPropRoleProfile, makeGroup,
    makeMat, makeMesh, makeStrutBetween, makeRoundedBox, makeLatheProfile,
    makeTaperedTube, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['natural_hemp', 'tarred_mariner', 'elven_silk'], 'natural_hemp');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const coilLayers = clampInt(options.coilLayers, 3, 6, 4);
  const coilDiameter = clamp(options.coilDiameter, 0.48, 0.80, 0.62);
  const hasIronHook = options.hasIronHook !== undefined ? Boolean(options.hasIronHook) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.7, 1.4, 1.0);

  setAppliedOptions({
    colorway, accentColor, coilLayers, coilDiameter, hasIronHook, nightMode, scale: scaleVal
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
    natural_hemp:   { rope: '#C8A46B', twine: '#8C6339', leather: '#6B4226', wood: '#9C6B3F', iron: '#3E4652', brass: '#D4A24C', charm: '#FF9E2C' },
    tarred_mariner: { rope: '#7E6648', twine: '#4A3A28', leather: '#472D1C', wood: '#6E4726', iron: '#323842', brass: '#C9973E', charm: '#FF9E2C' },
    elven_silk:     { rope: '#D9D2BE', twine: '#3B8C5A', leather: '#524438', wood: '#8B6B4A', iron: '#7C8A99', brass: '#E2B857', charm: '#00E5FF' }
  };
  const pal = PALETTES[colorway] || PALETTES.natural_hemp;
  const charmHex = resolveHex(accentColor, pal.charm);

  const S = scaleVal;
  const rRope = 0.042 * S;
  const rOuter = Math.max(rRope * 3.2, coilDiameter * 0.5 * S - rRope);
  const rInner = Math.max(rRope * 1.9, rOuter - rRope * 1.84);
  const tierStepY = rRope * 1.78;
  const stackTopY = rRope + (coilLayers - 1) * tierStepY + rRope;
  const stackMidY = stackTopY * 0.5;
  const innerLayers = Math.max(2, coilLayers - 1);
  const strapAng0 = 0.36;
  const L = strictLayout({
    S, rRope, rOuter, rInner, tierStepY, stackTopY, stackMidY,
    coilLayers, innerLayers, strapAng0
  });

  const matHemp = makeMat('mat_hemp_rope', 'cloth_accent', {
    color: pal.rope,
    roughness: 0.88,
    metalness: 0.0,
    microTexture: true,
    microKind: 'woven_basket',
    normalScale: 1.3,
    weathering: roleProfile.weatheringPreset
  });
  const matTwine = makeMat('mat_whipping_twine', 'cloth_accent', {
    color: pal.twine,
    roughness: 0.82,
    metalness: 0.0,
    microTexture: true,
    microKind: 'cloth_fold',
    normalScale: 1.0
  });
  const matLeather = makeMat('mat_cinch_leather', 'secondary_trim', {
    color: pal.leather,
    roughness: 0.66,
    metalness: 0.04,
    microTexture: true,
    microKind: 'leather',
    normalScale: 0.9
  });
  const matWood = makeMat('mat_tag_wood', 'wood_natural', {
    color: pal.wood,
    roughness: 0.72,
    metalness: 0.02
  });
  const matIron = makeMat('mat_hook_iron', 'metal_hardware', {
    color: pal.iron,
    roughness: 0.30,
    metalness: 0.56,
    hdrMetalness: 0.88
  });
  const matBrass = makeMat('mat_cinch_brass', 'metal_hardware', {
    color: pal.brass,
    roughness: 0.24,
    metalness: 0.58,
    hdrMetalness: 0.92
  });
  const matCharm = makeMat('mat_rope_charm', 'emissive_core', {
    color: charmHex,
    roughness: 0.14,
    metalness: 0.18,
    emissive: charmHex,
    emissiveIntensity: nightMode ? 1.35 : 0.16,
    dayEmissive: charmHex,
    dayEmissiveIntensity: 0.16,
    nightEmissive: charmHex,
    nightEmissiveIntensity: 1.35,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.natural_hemp;
    const cHex = rHex(applied.accentColor, p.charm);
    if (matByName.mat_hemp_rope) matByName.mat_hemp_rope.color.set(p.rope);
    if (matByName.mat_whipping_twine) matByName.mat_whipping_twine.color.set(p.twine);
    if (matByName.mat_cinch_leather) matByName.mat_cinch_leather.color.set(p.leather);
    if (matByName.mat_tag_wood) matByName.mat_tag_wood.color.set(p.wood);
    if (matByName.mat_hook_iron) matByName.mat_hook_iron.color.set(p.iron);
    if (matByName.mat_cinch_brass) matByName.mat_cinch_brass.color.set(p.brass);
    if (matByName.mat_rope_charm) {
      matByName.mat_rope_charm.color.set(cHex);
      setDayEmissive(matByName.mat_rope_charm, cHex, 0.16);
      setNightEmissive(matByName.mat_rope_charm, cHex, 1.35);
    }
  });

  const ringPtsCount = 24;
  const ringTubSeg = lodSeg(34, 18);
  const ringRadSeg = lodSeg(10, 6);

  for (let i = 0; i < L.coilLayers; i++) {
    const yBase = L.rRope + i * L.tierStepY;
    const rBias = (i === L.coilLayers - 1 ? -0.008 * S : (i % 2 === 0 ? 0.003 * S : -0.003 * S));
    const phase = i * 1.35 + rand() * 0.4;
    const pts = [];
    for (let k = 0; k < ringPtsCount; k++) {
      const a = (k / ringPtsCount) * Math.PI * 2;
      const rMod = L.rOuter + rBias + Math.sin(a * 3 + phase) * 0.005 * S;
      const yMod = i === 0 ? yBase : yBase + Math.cos(a * 2 + phase) * 0.004 * S;
      pts.push([Math.sin(a) * rMod, yMod, Math.cos(a) * rMod]);
    }
    const geo = makeTaperedTube(pts, L.rRope, ringTubSeg, ringRadSeg, { closed: true });
    const mesh = markNamedPart(makeMesh(`rope_coil_tier_${i + 1}`, geo, matHemp));
    animGroup.add(mesh);
    geo.dispose();
  }

  for (let i = 0; i < L.innerLayers; i++) {
    const yBase = L.rRope + i * L.tierStepY + (i === 0 ? 0 : 0.004 * S);
    const phase = i * 2.1 + 0.7;
    const pts = [];
    for (let k = 0; k < ringPtsCount; k++) {
      const a = (k / ringPtsCount) * Math.PI * 2;
      const rMod = L.rInner + Math.sin(a * 3 + phase) * 0.004 * S;
      const yMod = i === 0 ? yBase : yBase + Math.sin(a * 2 + phase) * 0.003 * S;
      pts.push([Math.sin(a) * rMod, yMod, Math.cos(a) * rMod]);
    }
    const geo = makeTaperedTube(pts, L.rRope * 0.96, lodSeg(28, 16), ringRadSeg, { closed: true });
    const mesh = markNamedPart(makeMesh(`rope_inner_coil_${i + 1}`, geo, matHemp));
    animGroup.add(mesh);
    geo.dispose();
  }

  const tailAng = -0.62;
  const topY = L.rRope + (L.coilLayers - 1) * L.tierStepY;
  const tailPts = [
    [Math.sin(tailAng - 0.25) * L.rOuter, topY, Math.cos(tailAng - 0.25) * L.rOuter],
    [Math.sin(tailAng) * (L.rOuter + L.rRope * 0.65), topY * 0.92, Math.cos(tailAng) * (L.rOuter + L.rRope * 0.65)],
    [Math.sin(tailAng + 0.08) * (L.rOuter + L.rRope * 1.45), L.rRope * 1.85, Math.cos(tailAng + 0.08) * (L.rOuter + L.rRope * 1.45)],
    [Math.sin(tailAng + 0.18) * (L.rOuter + L.rRope * 2.35), L.rRope * 1.02, Math.cos(tailAng + 0.18) * (L.rOuter + L.rRope * 2.35)],
    [Math.sin(tailAng + 0.34) * (L.rOuter + L.rRope * 3.15), L.rRope * 0.96, Math.cos(tailAng + 0.34) * (L.rOuter + L.rRope * 3.15)]
  ];
  const tailGeo = makeTaperedTube(tailPts, [L.rRope * 0.98, L.rRope * 0.96, L.rRope * 0.95, L.rRope * 0.92, L.rRope * 0.86], lodSeg(22, 12), ringRadSeg, { capEnds: true });
  const tailMesh = markNamedPart(makeMesh('rope_tail_lead', tailGeo, matHemp));
  animGroup.add(tailMesh);
  tailGeo.dispose();

  const pPrev = tailPts[3];
  const pEnd = tailPts[4];
  const dxT = pEnd[0] - pPrev[0];
  const dzT = pEnd[2] - pPrev[2];
  const tailLenXZ = Math.hypot(dxT, dzT) || 1;
  const dirTx = dxT / tailLenXZ;
  const dirTz = dzT / tailLenXZ;
  const whipPos = [pEnd[0] - dirTx * 0.022 * S, pEnd[1], pEnd[2] - dirTz * 0.022 * S];
  const whipGeo = makeLatheProfile([
    [0, -0.024 * S], [L.rRope * 1.04, -0.024 * S], [L.rRope * 1.12, -0.014 * S],
    [L.rRope * 1.06, 0], [L.rRope * 1.12, 0.014 * S], [L.rRope * 1.04, 0.024 * S], [0, 0.024 * S]
  ], lodSeg(12, 8));
  const tailWhip = markNamedPart(makeMesh('rope_tail_whipping', whipGeo, matTwine));
  tailWhip.position.set(whipPos[0], whipPos[1], whipPos[2]);
  tailWhip.rotation.set(Math.PI * 0.5, 0, -Math.atan2(dirTx, dirTz));
  animGroup.add(tailWhip);

  const perpTx = -dirTz;
  const perpTz = dirTx;
  for (const [fIdx, spread, yLift] of [[1, -0.026, 0.008], [2, 0.0, 0.016], [3, 0.028, 0.004]]) {
    const fPts = [
      [pEnd[0] - dirTx * 0.006 * S, pEnd[1], pEnd[2] - dirTz * 0.006 * S],
      [pEnd[0] + dirTx * 0.032 * S + perpTx * spread * 0.55 * S, Math.max(0.016 * S, pEnd[1] + yLift * 0.6 * S), pEnd[2] + dirTz * 0.032 * S + perpTz * spread * 0.55 * S],
      [pEnd[0] + dirTx * 0.068 * S + perpTx * spread * S, Math.max(0.014 * S, pEnd[1] - 0.006 * S + yLift * S), pEnd[2] + dirTz * 0.068 * S + perpTz * spread * S]
    ];
    const fGeo = makeTaperedTube(fPts, [L.rRope * 0.42, L.rRope * 0.30, L.rRope * 0.14], 8, 6, { capEnds: true });
    animGroup.add(makeMesh(`rope_tail_fray_${fIdx}`, fGeo, matHemp));
    fGeo.dispose();
  }

  const backAng = Math.PI + 0.45;
  const backY = L.rRope + Math.min(1, L.coilLayers - 1) * L.tierStepY;
  const backPts = [
    [Math.sin(backAng - 0.18) * L.rOuter, backY, Math.cos(backAng - 0.18) * L.rOuter],
    [Math.sin(backAng + 0.04) * (L.rOuter + L.rRope * 0.92), backY * 0.82, Math.cos(backAng + 0.04) * (L.rOuter + L.rRope * 0.92)],
    [Math.sin(backAng + 0.24) * (L.rOuter + L.rRope * 1.25), L.rRope * 0.98, Math.cos(backAng + 0.24) * (L.rOuter + L.rRope * 1.25)]
  ];
  const backGeo = makeTaperedTube(backPts, [L.rRope * 0.92, L.rRope * 0.90, L.rRope * 0.84], 12, 8, { capEnds: true });
  animGroup.add(markNamedPart(makeMesh('rope_back_tuck', backGeo, matHemp)));
  backGeo.dispose();

  const bEnd = backPts[2];
  const bPrev = backPts[1];
  const bDx = bEnd[0] - bPrev[0];
  const bDz = bEnd[2] - bPrev[2];
  const backWhip = makeMesh('rope_back_whipping', whipGeo, matTwine);
  backWhip.position.set(bEnd[0], bEnd[1], bEnd[2]);
  backWhip.rotation.set(Math.PI * 0.5, 0, -Math.atan2(bDx, bDz));
  animGroup.add(backWhip);
  whipGeo.dispose();

  const rMaxStrap = L.rOuter + L.rRope + 0.005 * S;
  const rMinStrap = Math.max(0.03 * S, L.rInner - L.rRope - 0.005 * S);
  const yMinStrap = 0.012 * S;
  const yMaxStrap = L.stackTopY + 0.005 * S;
  const rStrap = 0.010 * S;
  const buckleFrameGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.064 * S, 0.018 * S, 0.007 * S, 1, 2.8));
  const rivetGeo = new THREE.SphereGeometry(0.0085 * S, 8, 6);

  for (let sIdx = 0; sIdx < 3; sIdx++) {
    const ang = L.strapAng0 + sIdx * ((Math.PI * 2) / 3);
    const ux = Math.sin(ang);
    const uz = Math.cos(ang);
    const tx = -uz;
    const tz = ux;
    const rMid = (rMaxStrap + rMinStrap) * 0.5;
    const yMid = (yMaxStrap + yMinStrap) * 0.5;
    const strapPts = [
      [ux * rMaxStrap, yMid, uz * rMaxStrap],
      [ux * rMaxStrap, yMaxStrap - 0.014 * S, uz * rMaxStrap],
      [ux * (rMaxStrap - 0.014 * S), yMaxStrap, uz * (rMaxStrap - 0.014 * S)],
      [ux * rMid, yMaxStrap + 0.004 * S, uz * rMid],
      [ux * (rMinStrap + 0.014 * S), yMaxStrap, uz * (rMinStrap + 0.014 * S)],
      [ux * rMinStrap, yMaxStrap - 0.014 * S, uz * rMinStrap],
      [ux * rMinStrap, yMid, uz * rMinStrap],
      [ux * rMinStrap, yMinStrap + 0.014 * S, uz * rMinStrap],
      [ux * (rMinStrap + 0.014 * S), yMinStrap, uz * (rMinStrap + 0.014 * S)],
      [ux * rMid, yMinStrap, uz * rMid],
      [ux * (rMaxStrap - 0.014 * S), yMinStrap, uz * (rMaxStrap - 0.014 * S)],
      [ux * rMaxStrap, yMinStrap + 0.014 * S, uz * rMaxStrap]
    ];
    const sGeo = makeTaperedTube(strapPts, rStrap, lodSeg(24, 14), 8, {
      closed: true,
      profile: 'strap',
      aspect: 2.3,
      normalHint: [tx, 0, tz]
    });
    animGroup.add(markNamedPart(makeMesh(`cinch_strap_${sIdx + 1}`, sGeo, matLeather)));
    sGeo.dispose();

    const bPos = [ux * (rMaxStrap + 0.007 * S), yMid, uz * (rMaxStrap + 0.007 * S)];
    const buckle = markNamedPart(makeMesh(`cinch_buckle_${sIdx + 1}`, buckleFrameGeo, matBrass));
    buckle.position.set(bPos[0], bPos[1], bPos[2]);
    buckle.rotation.y = ang;
    animGroup.add(buckle);

    for (const [rSign, rTag] of [[1, 'top'], [-1, 'bot']]) {
      const rv = makeMesh(`cinch_rivet_${sIdx + 1}_${rTag}`, rivetGeo, matBrass);
      rv.position.set(ux * (rMaxStrap + 0.008 * S), yMid + rSign * 0.052 * S, uz * (rMaxStrap + 0.008 * S));
      animGroup.add(rv);
    }
  }
  buckleFrameGeo.dispose();
  rivetGeo.dispose();

  const tagAng = L.strapAng0;
  const tagGroup = makeGroup('supply_tag_group');
  const tagR = rMaxStrap + 0.026 * S;
  const tagY = Math.max(0.068 * S, L.stackMidY - 0.052 * S);
  tagGroup.position.set(Math.sin(tagAng) * tagR, tagY, Math.cos(tagAng) * tagR);
  tagGroup.rotation.set(-0.14, tagAng, 0.08);
  animGroup.add(tagGroup);

  const tagGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.142 * S, 0.092 * S, 0.020 * S, 0.009 * S, 2, 2.4));
  const tagMesh = markNamedPart(makeMesh('supply_tag_board', tagGeo, matWood));
  tagGroup.add(tagMesh);
  tagGeo.dispose();

  const cordStrut = makeStrutBetween(
    'supply_tag_cord',
    [Math.sin(tagAng) * (rMaxStrap + 0.008 * S), L.stackMidY, Math.cos(tagAng) * (rMaxStrap + 0.008 * S)],
    [Math.sin(tagAng) * (tagR - 0.002 * S), tagY + 0.036 * S, Math.cos(tagAng) * (tagR - 0.002 * S)],
    0.006 * S,
    matTwine,
    { embed: 0.010 * S, radialSeg: 6 }
  );
  animGroup.add(cordStrut);

  const matTagDecal = makeCanvasDecal('mat_rope_tag_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#E8D3AD';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#5A3A22';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = '#3E2716';
    ctx2d.font = 'bold 42px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('HEMP 30M', w * 0.5, h * 0.42, w - 44);
    ctx2d.font = 'bold 24px sans-serif';
    ctx2d.fillStyle = '#7A4E2D';
    ctx2d.fillText('GRADE A', w * 0.5, h * 0.74, w - 56);
  }, { width: 256, height: 160, roughness: 0.68, metalness: 0.02 });
  mountSurfaceDecal('supply_tag_decal', tagMesh, matTagDecal, [0.118 * S, 0.072 * S], {
    face: '+z',
    surfaceOffset: 0.0045 * S,
    parent: tagGroup
  });

  const charmGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.017 * S, 0)));
  const charmMesh = markNamedPart(makeMesh('rune_wax_seal', charmGeo, matCharm, false));
  charmMesh.scale.set(1.0, 1.0, 0.55);
  charmMesh.position.set(0.048 * S, 0.028 * S, 0.013 * S);
  tagGroup.add(charmMesh);
  charmGeo.dispose();

  const pegAng = L.strapAng0 + (Math.PI * 4) / 3;
  const pegGeo = makeLatheProfile([
    [0, -0.095 * S], [0.007 * S, -0.090 * S], [0.015 * S, -0.020 * S],
    [0.019 * S, 0.055 * S], [0.024 * S, 0.072 * S], [0.018 * S, 0.095 * S], [0, 0.098 * S]
  ], lodSeg(12, 8));
  const pegMesh = markNamedPart(makeMesh('wooden_toggle_peg', pegGeo, matWood));
  pegMesh.position.set(Math.sin(pegAng) * (rMaxStrap + 0.018 * S), L.stackMidY, Math.cos(pegAng) * (rMaxStrap + 0.018 * S));
  pegMesh.rotation.set(0.18, pegAng, 0.24);
  animGroup.add(pegMesh);
  pegGeo.dispose();

  if (hasIronHook) {
    const hookY = L.stackTopY + 0.014 * S;
    const hookGroup = makeGroup('iron_hook_assembly');
    hookGroup.position.set(0, hookY, 0);
    hookGroup.rotation.y = -0.35;
    animGroup.add(hookGroup);

    const eyeCenter = [-L.rOuter * 0.68, 0.006 * S, 0.02 * S];
    const splicePts = [
      [-L.rOuter * 0.92, -L.rRope * 0.55, -0.04 * S],
      [-L.rOuter * 0.86, 0.008 * S, 0.01 * S],
      [eyeCenter[0] + 0.032 * S, 0.010 * S, eyeCenter[2] + 0.028 * S],
      [eyeCenter[0] + 0.032 * S, 0.010 * S, eyeCenter[2] - 0.028 * S],
      [-L.rOuter * 0.86, 0.006 * S, -0.01 * S],
      [-L.rOuter * 0.92, -L.rRope * 0.55, 0.04 * S]
    ];
    const spliceGeo = makeTaperedTube(splicePts, L.rRope * 0.64, lodSeg(18, 12), 8, { capEnds: true });
    hookGroup.add(markNamedPart(makeMesh('hook_eye_splice', spliceGeo, matHemp)));
    spliceGeo.dispose();

    const spliceWhipGeo = makeLatheProfile([
      [0, -0.026 * S], [L.rRope * 0.92, -0.026 * S], [L.rRope * 0.98, 0], [L.rRope * 0.92, 0.026 * S], [0, 0.026 * S]
    ], lodSeg(10, 8));
    const spliceWhip = makeMesh('hook_splice_whipping', spliceWhipGeo, matTwine);
    spliceWhip.position.set(-L.rOuter * 0.86, 0.002 * S, 0);
    spliceWhip.rotation.z = Math.PI * 0.5;
    hookGroup.add(spliceWhip);
    spliceWhipGeo.dispose();

    const thimbleGeo = new THREE.TorusGeometry(0.032 * S, 0.009 * S, 8, 14);
    const thimble = markNamedPart(makeMesh('hook_eye_thimble', thimbleGeo, matBrass));
    thimble.rotation.x = Math.PI * 0.5;
    thimble.position.set(eyeCenter[0] + 0.016 * S, 0.012 * S, eyeCenter[2]);
    hookGroup.add(thimble);
    thimbleGeo.dispose();

    const hookPts = [
      [eyeCenter[0] + 0.044 * S, 0.012 * S, eyeCenter[2]],
      [eyeCenter[0] + 0.145 * S, 0.014 * S, eyeCenter[2] + 0.006 * S],
      [eyeCenter[0] + 0.255 * S, 0.018 * S, eyeCenter[2] + 0.025 * S],
      [eyeCenter[0] + 0.318 * S, 0.022 * S, eyeCenter[2] + 0.092 * S],
      [eyeCenter[0] + 0.285 * S, 0.022 * S, eyeCenter[2] + 0.168 * S],
      [eyeCenter[0] + 0.202 * S, 0.020 * S, eyeCenter[2] + 0.178 * S],
      [eyeCenter[0] + 0.148 * S, 0.018 * S, eyeCenter[2] + 0.132 * S]
    ];
    const rHook = 0.018 * S;
    const hookGeo = bakeConvexEdgeHighlight(makeTaperedTube(
      hookPts,
      [rHook * 0.95, rHook * 1.05, rHook * 1.15, rHook * 1.20, rHook * 1.05, rHook * 0.82, rHook * 0.42],
      lodSeg(24, 14),
      lodSeg(10, 6),
      { capEnds: true }
    ));
    hookGroup.add(markNamedPart(makeMesh('hook_shank', hookGeo, matIron)));
    hookGeo.dispose();

    const collarGeo = new THREE.TorusGeometry(rHook * 1.24, 0.007 * S, 8, 12);
    const collar = makeMesh('hook_collar_ring', collarGeo, matBrass);
    collar.rotation.y = Math.PI * 0.5;
    collar.position.set(eyeCenter[0] + 0.095 * S, 0.013 * S, eyeCenter[2] + 0.003 * S);
    hookGroup.add(collar);
    collarGeo.dispose();

    const barbGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.032 * S, 0.024 * S, 0.024 * S, 0.006 * S, 1, 2.6));
    const barb = makeMesh('hook_barb_tip', barbGeo, matIron);
    barb.position.set(hookPts[6][0] - 0.006 * S, hookPts[6][1], hookPts[6][2] - 0.006 * S);
    barb.rotation.y = 0.72;
    hookGroup.add(barb);
    barbGeo.dispose();

    const latch = makeStrutBetween(
      'hook_safety_latch',
      [hookPts[1][0] + 0.022 * S, hookPts[1][1] + 0.002 * S, hookPts[1][2] + 0.010 * S],
      [hookPts[6][0] + 0.004 * S, hookPts[6][1], hookPts[6][2] - 0.004 * S],
      0.0065 * S,
      matBrass,
      { embed: 0.008 * S, radialSeg: 6 }
    );
    hookGroup.add(latch);
  }

  addSocket('top_stack', animGroup, [0, L.stackTopY + (hasIronHook ? 0.042 * S : 0.005 * S), 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', animGroup, [0, L.rRope * 0.9, 0], [0, 0, 0], {
    accepts: ['tool', 'pickup']
  });

  addAutoCollider(animGroup, {
    name: 'col_rope_coil',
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