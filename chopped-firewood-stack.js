// Asset: chopped_firewood_stack | Pack: camping_outdoor | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop (static_diorama) | Cozy Artisan Wood firewood rack, split logs, tarp, brass camp lantern & chopping stump
export const meta = {
  id: 'chopped_firewood_stack',
  name: 'Chopped Firewood Stack',
  pack: 'camping_outdoor',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.95,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'crafting_station', 'light_source', 'customizable_colorway'],
  sceneTags: ['camping', 'outdoor', 'firewood', 'logs', 'woodpile', 'stump', 'hatchet', 'cozy', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 24, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Top center of the covered firewood rack for stacking small camp supplies or gear',
    slot_1: 'Side work surface on the chopping stump or rack ledge for tools and kindling'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'seasoned_oak',
      options: ['seasoned_oak', 'birch_cabin', 'pine_camp']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    stackWidth: {
      type: 'number',
      group: 'proportion',
      default: 1.25,
      min: 0.85,
      max: 1.65,
      step: 0.05
    },
    logRows: {
      type: 'number',
      group: 'structure',
      default: 4,
      min: 2,
      max: 5,
      step: 1
    },
    hasChoppingStump: {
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
      label: 'Seasoned Oak Woodpile',
      values: { colorway: 'seasoned_oak', accentColor: '', stackWidth: 1.25, logRows: 4, hasChoppingStump: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Pine Rack',
      values: { colorway: 'pine_camp', accentColor: '', stackWidth: 0.85, logRows: 2, hasChoppingStump: false, nightMode: false, scale: 0.8 }
    },
    grand_max: {
      label: 'Winter Timber Cord',
      values: { colorway: 'seasoned_oak', accentColor: '', stackWidth: 1.65, logRows: 5, hasChoppingStump: true, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Lantern-Lit Birch Stack',
      values: { colorway: 'birch_cabin', accentColor: '#FF9E2C', stackWidth: 1.30, logRows: 4, hasChoppingStump: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Wide Birch Cord Only',
      values: { colorway: 'birch_cabin', accentColor: '#00E5FF', stackWidth: 1.45, logRows: 3, hasChoppingStump: false, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'campfire_stone_ring',
    'canvas_camp_tent',
    'iron_camp_tripod_pot',
    'wooden_camp_bench'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, clampInt, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeGroup, makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeBeveledExtrude, makeLatheProfile, makeTaperedTube,
    makeSubdividedSheet, makeSmoothBlob, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['seasoned_oak', 'birch_cabin', 'pine_camp'], 'seasoned_oak');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const stackWidth = clamp(options.stackWidth, 0.85, 1.65, 1.25);
  const logRows = clampInt(options.logRows, 2, 5, 4);
  const hasChoppingStump = options.hasChoppingStump !== undefined ? Boolean(options.hasChoppingStump) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, stackWidth, logRows, hasChoppingStump, nightMode, scale: scaleVal
  });

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id,
    name: meta.name,
    pack: meta.pack,
    archetype: 'interactive_prop',
    sceneTags: meta.sceneTags,
    colorway
  });

  const PALETTES = {
    seasoned_oak: {
      bark: '#5B3F29',
      heartwood: '#E3B982',
      rackWood: '#6E4726',
      tarp: '#486349',
      iron: '#3A414A',
      steel: '#BCC6D1',
      brass: '#D4A24C',
      leather: '#5A361E',
      glow: '#FF9E2C'
    },
    birch_cabin: {
      bark: '#D9D4C7',
      heartwood: '#EDD5A8',
      rackWood: '#7D5433',
      tarp: '#7A3E36',
      iron: '#363C45',
      steel: '#C4CED8',
      brass: '#D9AA52',
      leather: '#663B20',
      glow: '#FFB14A'
    },
    pine_camp: {
      bark: '#6A462B',
      heartwood: '#F0CB8D',
      rackWood: '#825632',
      tarp: '#3F5D73',
      iron: '#3C434D',
      steel: '#B8C4D0',
      brass: '#CCA047',
      leather: '#5E3920',
      glow: '#FF9424'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.seasoned_oak;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const smooth = roleProfile.smoothness || 2.35;
  const rackW = stackWidth * S;
  const rackD = 0.50 * S;
  const skidH = 0.055 * S;
  const skidThick = 0.068 * S;
  const skidZ = rackD * 0.34;
  const crossH = 0.036 * S;
  const crossW = 0.064 * S;
  const bedY = skidH + crossH - 0.006 * S;
  const postW = 0.068 * S;
  const logD = 0.148 * S;
  const rLog = logD * 0.5;
  const rowStepY = logD * 0.82;
  const logLen = rackD * 1.12;
  const logStackH = rLog * 0.92 + (logRows - 1) * rowStepY + rLog * 0.95;
  const postTopY = bedY + logStackH + 0.14 * S;
  const innerW = rackW - postW * 2 - 0.024 * S;
  const rStumpBase = 0.21 * S;
  const rStumpTop = 0.165 * S;
  const stumpH = 0.43 * S;
  const stumpX = rackW * 0.5 + rStumpBase + 0.11 * S;
  const stumpZ = 0.06 * S;
  const rRivet = 0.009 * S;

  const L = strictLayout({
    S, smooth, rackW, rackD, skidH, skidThick, skidZ, crossH, crossW, bedY,
    postW, logD, rLog, rowStepY, logLen, logStackH, postTopY, innerW,
    rStumpBase, rStumpTop, stumpH, stumpX, stumpZ, rRivet
  });

  const matBark = makeMat('mat_log_bark', 'wood_natural', {
    color: pal.bark, roughness: 0.86, metalness: 0.02,
    microTexture: true, microKind: 'bark', weathering: 'subtle'
  });
  const matHeartwood = makeMat('mat_log_heartwood', 'wood_natural', {
    color: pal.heartwood, roughness: 0.72, metalness: 0.02,
    microTexture: true, microKind: 'wood', weathering: 'subtle'
  });
  const matRackWood = makeMat('mat_rack_timber', 'wood_natural', {
    color: pal.rackWood, roughness: 0.76, metalness: 0.02,
    microTexture: true, microKind: 'wood', weathering: 'subtle'
  });
  const matTarp = makeMat('mat_canvas_tarp', 'cloth_accent', {
    color: pal.tarp, roughness: 0.84, metalness: 0.01,
    microTexture: true, microKind: 'cloth_fold', weathering: 'subtle'
  });
  const matIron = makeMat('mat_forged_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86
  });
  const matSteel = makeMat('mat_hatchet_steel', 'metal_hardware', {
    color: pal.steel, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
  });
  const matBrass = makeMat('mat_lantern_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matLeather = makeMat('mat_leather_wrap', 'cloth_accent', {
    color: pal.leather, roughness: 0.68, metalness: 0.03,
    microTexture: true, microKind: 'leather'
  });
  const matLanternGlass = makeMat('mat_lantern_glass', 'glass_clear', {
    color: '#DDF2FF', roughness: 0.12, metalness: 0.12,
    transparent: true, opacity: 0.42, depthWrite: false, side: THREE.FrontSide
  });
  const matLanternCore = makeMat('mat_lantern_core', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.10,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.22,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.seasoned_oak;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_log_bark) matByName.mat_log_bark.color.set(p.bark);
    if (matByName.mat_log_heartwood) matByName.mat_log_heartwood.color.set(p.heartwood);
    if (matByName.mat_rack_timber) matByName.mat_rack_timber.color.set(p.rackWood);
    if (matByName.mat_canvas_tarp) matByName.mat_canvas_tarp.color.set(p.tarp);
    if (matByName.mat_forged_iron) matByName.mat_forged_iron.color.set(p.iron);
    if (matByName.mat_hatchet_steel) matByName.mat_hatchet_steel.color.set(p.steel);
    if (matByName.mat_lantern_brass) matByName.mat_lantern_brass.color.set(p.brass);
    if (matByName.mat_leather_wrap) matByName.mat_leather_wrap.color.set(p.leather);
    if (matByName.mat_lantern_core) {
      matByName.mat_lantern_core.color.set(gHex);
      setDayEmissive(matByName.mat_lantern_core, gHex, 0.22);
      setNightEmissive(matByName.mat_lantern_core, gHex, 1.45);
    }
  });

  // ---- 1. Timber Rack Base, Skids, Uprights & Iron Hardware ----
  const rackGroup = makeGroup('firewood_rack_group');
  animGroup.add(rackGroup);

  const skidGeo = makeRoundedBox(L.rackW, L.skidH, L.skidThick, 0.010 * S, 2, L.smooth);
  const frontSkid = markNamedPart(makeMesh('rack_skid_front', skidGeo, matRackWood));
  frontSkid.position.set(0, L.skidH * 0.5, L.skidZ);
  rackGroup.add(frontSkid);

  const backSkid = makeMesh('rack_skid_back', skidGeo, matRackWood);
  backSkid.position.set(0, L.skidH * 0.5, -L.skidZ);
  rackGroup.add(backSkid);
  skidGeo.dispose();

  const crossGeo = makeRoundedBox(L.crossW, L.crossH, L.rackD * 0.88, 0.008 * S, 2, L.smooth);
  for (const [ci, cx] of [-L.rackW * 0.36, 0, L.rackW * 0.36].entries()) {
    const cross = makeMesh(`rack_cross_bearer_${ci + 1}`, crossGeo, matRackWood);
    cross.position.set(cx, L.skidH + L.crossH * 0.5 - 0.006 * S, 0);
    rackGroup.add(cross);
  }
  crossGeo.dispose();

  const postGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postW, L.postTopY, L.postW, 0.011 * S, 2, L.smooth));
  const bracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postW + 0.014 * S, 0.056 * S, L.postW + 0.014 * S, 0.006 * S, 1, 2.8));
  const rivetGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);
  const postX = L.rackW * 0.5 - L.postW * 0.5;

  for (const sx of [-1, 1]) {
    const sTag = sx > 0 ? 'r' : 'l';
    for (const sz of [-1, 1]) {
      const zTag = sz > 0 ? 'f' : 'b';
      const post = markNamedPart(makeMesh(`rack_post_${sTag}_${zTag}`, postGeo, matRackWood));
      post.position.set(sx * postX, L.postTopY * 0.5, sz * L.skidZ);
      rackGroup.add(post);

      const collar = makeMesh(`rack_collar_${sTag}_${zTag}`, bracketGeo, matIron);
      collar.position.set(sx * postX, L.skidH + 0.022 * S, sz * L.skidZ);
      rackGroup.add(collar);

      const rivet = makeMesh(`rack_rivet_${sTag}_${zTag}`, rivetGeo, matBrass);
      rivet.position.set(sx * postX, L.skidH + 0.022 * S, sz * (L.skidZ + L.postW * 0.5 + 0.008 * S));
      rackGroup.add(rivet);
    }

    const railSpanZ = L.skidZ * 2 - L.postW * 0.4;
    const midRailGeo = makeRoundedBox(L.postW * 0.72, 0.044 * S, railSpanZ, 0.008 * S, 2, L.smooth);
    const midRail = makeMesh(`rack_side_rail_mid_${sTag}`, midRailGeo, matRackWood);
    midRail.position.set(sx * postX, L.bedY + L.logStackH * 0.50, 0);
    rackGroup.add(midRail);

    const topRail = makeMesh(`rack_side_rail_top_${sTag}`, midRailGeo, matRackWood);
    topRail.position.set(sx * postX, L.postTopY - 0.036 * S, 0);
    rackGroup.add(topRail);
    midRailGeo.dispose();
  }
  postGeo.dispose();
  bracketGeo.dispose();

  // Front wooden nameplate + 256px camp tag decal
  const signGeo = makeRoundedBox(0.36 * S, 0.092 * S, 0.022 * S, 0.007 * S, 2, L.smooth);
  const signMesh = markNamedPart(makeMesh('rack_front_plaque', signGeo, matRackWood));
  signMesh.position.set(0, L.skidH * 0.72, L.skidZ + L.skidThick * 0.5 + 0.006 * S);
  rackGroup.add(signMesh);
  signGeo.dispose();

  const matSignDecal = makeCanvasDecal('mat_firewood_tag_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#53351C';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#FFF3DC';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('DRY FIREWOOD', w * 0.5, h * 0.52, w - 40);
  }, { width: 256, height: 96, roughness: 0.55, metalness: 0.08 });
  mountSurfaceDecal('rack_front_tag_decal', signMesh, matSignDecal, [0.32 * S, 0.072 * S], {
    face: '+z',
    surfaceOffset: 0.0045 * S,
    parent: rackGroup
  });

  // ---- 2. Split Firewood Logs (Half-Split & Quarter-Wedge Profiles with Bark Rind) ----
  const halfCorePts = [];
  const halfBarkPts = [];
  const halfSegs = 8;
  for (let i = 0; i <= halfSegs; i++) {
    const a = (i / halfSegs) * Math.PI;
    halfCorePts.push([Math.cos(a) * L.rLog * 0.94, Math.sin(a) * L.rLog * 0.88 - L.rLog * 0.24]);
  }
  for (let i = 0; i <= halfSegs; i++) {
    const a = (i / halfSegs) * Math.PI;
    halfBarkPts.push([Math.cos(a) * (L.rLog * 1.02), Math.sin(a) * (L.rLog * 0.96) - L.rLog * 0.24]);
  }
  for (let i = halfSegs; i >= 0; i--) {
    const a = (i / halfSegs) * Math.PI;
    halfBarkPts.push([Math.cos(a) * (L.rLog * 0.88), Math.sin(a) * (L.rLog * 0.82) - L.rLog * 0.24]);
  }

  const wedgeCorePts = [[0, -L.rLog * 0.52]];
  const wedgeBarkPts = [];
  const wedgeSegs = 6;
  for (let i = 0; i <= wedgeSegs; i++) {
    const a = Math.PI * 0.16 + (i / wedgeSegs) * (Math.PI * 0.68);
    wedgeCorePts.push([Math.cos(a) * L.rLog * 0.96, Math.sin(a) * L.rLog * 0.98 - L.rLog * 0.36]);
  }
  for (let i = 0; i <= wedgeSegs; i++) {
    const a = Math.PI * 0.16 + (i / wedgeSegs) * (Math.PI * 0.68);
    wedgeBarkPts.push([Math.cos(a) * (L.rLog * 1.04), Math.sin(a) * (L.rLog * 1.06) - L.rLog * 0.36]);
  }
  for (let i = wedgeSegs; i >= 0; i--) {
    const a = Math.PI * 0.16 + (i / wedgeSegs) * (Math.PI * 0.68);
    wedgeBarkPts.push([Math.cos(a) * (L.rLog * 0.90), Math.sin(a) * (L.rLog * 0.92) - L.rLog * 0.36]);
  }

  const halfCoreGeo = makeBeveledExtrude(halfCorePts, L.logLen, 0.008 * S, {
    axis: 'z', cornerRadius: 0.006 * S, cornerSegments: 2, bevelSegments: 1
  });
  const halfBarkGeo = makeBeveledExtrude(halfBarkPts, L.logLen - 0.016 * S, 0.005 * S, {
    axis: 'z', cornerRadius: 0.004 * S, cornerSegments: 1, bevelSegments: 1
  });
  const wedgeCoreGeo = makeBeveledExtrude(wedgeCorePts, L.logLen * 0.97, 0.008 * S, {
    axis: 'z', cornerRadius: 0.006 * S, cornerSegments: 2, bevelSegments: 1
  });
  const wedgeBarkGeo = makeBeveledExtrude(wedgeBarkPts, L.logLen * 0.97 - 0.016 * S, 0.005 * S, {
    axis: 'z', cornerRadius: 0.004 * S, cornerSegments: 1, bevelSegments: 1
  });

  const baseCols = Math.max(3, Math.floor(L.innerW / (L.logD * 1.02)));
  const pitchX = L.innerW / baseCols;
  let logIndex = 0;

  for (let r = 0; r < logRows; r++) {
    const isOdd = r % 2 === 1;
    const cols = isOdd ? Math.max(2, baseCols - 1) : baseCols;
    const rowSpan = (cols - 1) * pitchX;
    const yRow = L.bedY + L.rLog * 0.80 + r * L.rowStepY;

    for (let c = 0; c < cols; c++) {
      logIndex++;
      const xPos = -rowSpan * 0.5 + c * pitchX + (rand() - 0.5) * 0.008 * S;
      const zJitter = (rand() - 0.5) * 0.036 * S;
      const useWedge = (r + c) % 3 === 1;
      const rollBase = ((r * 3 + c * 2) % 4) * (Math.PI * 0.5);
      const rotZ = rollBase + (rand() - 0.5) * 0.24;
      const rotY = (rand() - 0.5) * 0.045;
      const rotX = (rand() - 0.5) * 0.035;

      const logCore = makeMesh(`firewood_log_${logIndex}`, useWedge ? wedgeCoreGeo : halfCoreGeo, matHeartwood);
      logCore.position.set(xPos, yRow, zJitter);
      logCore.rotation.set(rotX, rotY, rotZ);
      rackGroup.add(logCore);

      const logBark = makeMesh(`firewood_bark_${logIndex}`, useWedge ? wedgeBarkGeo : halfBarkGeo, matBark);
      logBark.position.set(xPos, yRow, zJitter);
      logBark.rotation.set(rotX, rotY, rotZ);
      rackGroup.add(logBark);
    }
  }
  halfCoreGeo.dispose();
  halfBarkGeo.dispose();
  wedgeCoreGeo.dispose();
  wedgeBarkGeo.dispose();

  // ---- 3. Draped Waxed-Canvas Rain Tarp & Tie-Down Straps ----
  const tarpTopY = L.bedY + L.logStackH + 0.018 * S;
  const tarpGeo = makeSubdividedSheet(L.rackW * 0.94, L.rackD * 1.18, 0.014 * S, {
    segX: 12, segY: 8, topWidthRatio: 1.0, bottomWidthRatio: 1.0,
    curveZ: 0.045 * S, wrapCurvX: 0.28, pleatAmp: 0.007 * S, pleatCount: 5, centered: true
  });
  const tarpMesh = markNamedPart(makeMesh('rack_canvas_tarp', tarpGeo, matTarp));
  tarpMesh.rotation.x = Math.PI * 0.5;
  tarpMesh.position.set(0, tarpTopY, 0);
  rackGroup.add(tarpMesh);
  tarpGeo.dispose();

  const grommetGeo = new THREE.TorusGeometry(0.014 * S, 0.004 * S, 6, 12);
  for (const sx of [-1, 1]) {
    const sTag = sx > 0 ? 'r' : 'l';
    for (const sz of [-1, 1]) {
      const zTag = sz > 0 ? 'f' : 'b';
      const gx = sx * (L.rackW * 0.43);
      const gz = sz * (L.rackD * 0.52);
      const gy = tarpTopY - 0.032 * S;
      const grommet = makeMesh(`tarp_grommet_${sTag}_${zTag}`, grommetGeo, matBrass);
      grommet.rotation.x = Math.PI * 0.5;
      grommet.position.set(gx, gy, gz);
      rackGroup.add(grommet);

      const strapPts = [
        [gx, gy, gz],
        [sx * (postX + 0.006 * S), gy - 0.055 * S, sz * (L.skidZ + 0.018 * S)],
        [sx * postX, gy - 0.115 * S, sz * L.skidZ]
      ];
      const strapGeo = makeTaperedTube(strapPts, 0.006 * S, 8, 6, { profile: 'strap', capEnds: true });
      const strap = makeMesh(`tarp_strap_${sTag}_${zTag}`, strapGeo, matLeather);
      rackGroup.add(strap);
      strapGeo.dispose();
    }
  }
  grommetGeo.dispose();

  // ---- 4. Hanging Brass Camp Lantern on Left Front Post (Hero Accent & Night Mode) ----
  const lanternX = -postX - 0.125 * S;
  const lanternHookY = L.postTopY - 0.06 * S;
  const lanternZ = L.skidZ + 0.03 * S;
  const hookPts = [
    [-postX + 0.01 * S, lanternHookY - 0.04 * S, L.skidZ],
    [-postX - 0.055 * S, lanternHookY + 0.025 * S, lanternZ],
    [lanternX, lanternHookY + 0.01 * S, lanternZ],
    [lanternX, lanternHookY - 0.025 * S, lanternZ]
  ];
  const hookGeo = makeTaperedTube(hookPts, 0.009 * S, 12, 8, { capEnds: true });
  const hookMesh = markNamedPart(makeMesh('lantern_iron_hook', hookGeo, matIron));
  rackGroup.add(hookMesh);
  hookGeo.dispose();

  const lanternGroup = makeGroup('camp_lantern_group');
  lanternGroup.position.set(lanternX, lanternHookY - 0.035 * S, lanternZ);
  rackGroup.add(lanternGroup);

  const bailRing = makeMesh('lantern_bail_ring', new THREE.TorusGeometry(0.018 * S, 0.004 * S, 6, 12), matBrass);
  bailRing.position.set(0, -0.01 * S, 0);
  lanternGroup.add(bailRing);

  const capGeo = makeLatheProfile([
    [0, 0.00], [0.024 * S, -0.014 * S], [0.054 * S, -0.040 * S],
    [0.060 * S, -0.052 * S], [0.042 * S, -0.056 * S], [0, -0.056 * S]
  ], 14);
  const lanternCap = markNamedPart(makeMesh('lantern_brass_cap', capGeo, matBrass));
  lanternCap.position.set(0, -0.022 * S, 0);
  lanternGroup.add(lanternCap);
  capGeo.dispose();

  const globeGeo = makeLatheProfile([
    [0, -0.072 * S], [0.036 * S, -0.072 * S], [0.048 * S, -0.112 * S],
    [0.046 * S, -0.150 * S], [0.034 * S, -0.172 * S], [0, -0.172 * S]
  ], 14);
  const lanternGlass = makeMesh('lantern_glass_globe', globeGeo, matLanternGlass, false);
  lanternGroup.add(lanternGlass);
  globeGeo.dispose();

  const flameGeo = makeSmoothBlob(0.024 * S, {
    wSeg: 10, hSeg: 8, amp: 0.06, freq: 2.5, scaleX: 0.82, scaleY: 1.45, scaleZ: 0.82, seed: 11
  });
  const lanternCore = markNamedPart(makeMesh('lantern_flame_core', flameGeo, matLanternCore, false));
  lanternCore.position.set(0, -0.126 * S, 0);
  lanternGroup.add(lanternCore);
  flameGeo.dispose();

  const baseTankGeo = makeLatheProfile([
    [0, -0.168 * S], [0.044 * S, -0.168 * S], [0.056 * S, -0.186 * S],
    [0.054 * S, -0.214 * S], [0.040 * S, -0.222 * S], [0, -0.222 * S]
  ], 14);
  const lanternBase = makeMesh('lantern_brass_base', baseTankGeo, matBrass);
  lanternGroup.add(lanternBase);
  baseTankGeo.dispose();

  for (let g = 0; g < 3; g++) {
    const a = (g / 3) * Math.PI * 2 + 0.4;
    const gx = Math.cos(a) * 0.050 * S;
    const gz = Math.sin(a) * 0.050 * S;
    makeStrutBetween(`lantern_guard_${g + 1}`, [gx, -0.074 * S, gz], [gx, -0.174 * S, gz], 0.004 * S, matBrass, {
      embed: 0.008 * S, radialSeg: 6, parent: lanternGroup
    });
  }

  // ---- 5. Optional Side Chopping Stump, Embedded Hatchet & Split Billets ----
  const stumpGroup = makeGroup('chopping_stump_group');
  if (hasChoppingStump) {
    animGroup.add(stumpGroup);

    const stumpGeo = makeLatheProfile([
      [0, 0], [L.rStumpBase, 0], [L.rStumpBase * 0.92, L.stumpH * 0.16],
      [L.rStumpTop * 0.96, L.stumpH * 0.55], [L.rStumpTop, L.stumpH * 0.96],
      [L.rStumpTop * 0.95, L.stumpH], [0, L.stumpH]
    ], 16);
    const stumpMesh = markNamedPart(makeMesh('chopping_stump_trunk', stumpGeo, matBark));
    stumpMesh.position.set(L.stumpX, 0, L.stumpZ);
    stumpGroup.add(stumpMesh);
    stumpGeo.dispose();

    const stumpCapGeo = makeLatheProfile([
      [0, 0], [L.rStumpTop * 0.89, 0], [L.rStumpTop * 0.89, 0.014 * S],
      [L.rStumpTop * 0.86, 0.018 * S], [0, 0.018 * S]
    ], 16);
    const stumpCap = makeMesh('chopping_stump_top', stumpCapGeo, matHeartwood);
    stumpCap.position.set(L.stumpX, L.stumpH - 0.006 * S, L.stumpZ);
    stumpGroup.add(stumpCap);
    stumpCapGeo.dispose();

    const matStumpRings = makeCanvasDecal('mat_stump_rings_decal', (ctx2d, w, h) => {
      const cx = w * 0.5;
      const cy = h * 0.5;
      ctx2d.fillStyle = '#E5BE86';
      ctx2d.fillRect(0, 0, w, h);
      for (let ri = 1; ri <= 6; ri++) {
        ctx2d.strokeStyle = ri % 2 === 0 ? '#B5834B' : '#9B6B3A';
        ctx2d.lineWidth = 3;
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, (ri / 6.5) * (w * 0.45), 0, Math.PI * 2);
        ctx2d.stroke();
      }
      ctx2d.strokeStyle = '#6B4423';
      ctx2d.lineWidth = 4;
      ctx2d.beginPath();
      ctx2d.moveTo(cx - 28, cy - 10);
      ctx2d.lineTo(cx + 34, cy + 16);
      ctx2d.stroke();
    }, { width: 128, height: 128, clipCircle: true, roughness: 0.76, metalness: 0.02 });
    mountSurfaceDecal('stump_growth_rings', stumpCap, matStumpRings, [L.rStumpTop * 1.56, L.rStumpTop * 1.56], {
      face: '+y',
      shape: 'circle',
      surfaceOffset: 0.0045 * S,
      parent: stumpGroup
    });

    // Camp Hatchet embedded diagonally into stump top
    const hatchetGroup = makeGroup('camp_hatchet_group');
    hatchetGroup.position.set(L.stumpX - 0.015 * S, L.stumpH + 0.006 * S, L.stumpZ + 0.01 * S);
    hatchetGroup.rotation.set(0.12, -0.45, -0.46);
    stumpGroup.add(hatchetGroup);

    const bladePts = [
      [-0.032 * S, 0.042 * S], [0.022 * S, 0.056 * S],
      [0.095 * S, 0.072 * S], [0.105 * S, -0.022 * S],
      [0.020 * S, -0.016 * S], [-0.032 * S, -0.006 * S]
    ];
    const bladeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(bladePts, 0.016 * S, 0.005 * S, {
      axis: 'z', cornerRadius: 0.005 * S, bevelSegments: 1
    }));
    const axeBlade = markNamedPart(makeMesh('hatchet_steel_blade', bladeGeo, matSteel));
    axeBlade.position.set(0.025 * S, 0.012 * S, 0);
    hatchetGroup.add(axeBlade);
    bladeGeo.dispose();

    const pollGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.054 * S, 0.058 * S, 0.032 * S, 0.007 * S, 2, 2.6));
    const axePoll = makeMesh('hatchet_iron_poll', pollGeo, matIron);
    axePoll.position.set(-0.012 * S, 0.026 * S, 0);
    hatchetGroup.add(axePoll);
    pollGeo.dispose();

    const handlePts = [
      [-0.012 * S, 0.012 * S, 0],
      [-0.016 * S, 0.14 * S, 0],
      [-0.006 * S, 0.28 * S, 0],
      [-0.024 * S, 0.40 * S, 0]
    ];
    const handleGeo = makeTaperedTube(handlePts, [0.017 * S, 0.015 * S, 0.016 * S, 0.020 * S], 12, 8, {
      profile: 'round', aspect: 1.25, normalHint: [1, 0, 0], capEnds: true
    });
    const axeHandle = markNamedPart(makeMesh('hatchet_wood_handle', handleGeo, matHeartwood));
    hatchetGroup.add(axeHandle);
    handleGeo.dispose();

    const gripPts = [
      [-0.009 * S, 0.25 * S, 0],
      [-0.018 * S, 0.34 * S, 0],
      [-0.023 * S, 0.38 * S, 0]
    ];
    const gripGeo = makeTaperedTube(gripPts, [0.019 * S, 0.020 * S, 0.022 * S], 8, 8, {
      profile: 'round', aspect: 1.25, normalHint: [1, 0, 0], capEnds: true
    });
    const axeGrip = makeMesh('hatchet_leather_grip', gripGeo, matLeather);
    hatchetGroup.add(axeGrip);
    gripGeo.dispose();

    const pommelRing = makeMesh('hatchet_pommel_ring', new THREE.TorusGeometry(0.011 * S, 0.0035 * S, 6, 10), matBrass);
    pommelRing.position.set(-0.026 * S, 0.404 * S, 0);
    hatchetGroup.add(pommelRing);

    // 2 freshly split billets resting flat on ground next to stump + 3 wood chips
    const billetGeo = makeBeveledExtrude(
      [[0, 0], [0.068 * S, 0], [0.052 * S, 0.056 * S], [0.006 * S, 0.048 * S]],
      0.32 * S, 0.006 * S, { axis: 'z', cornerRadius: 0.005 * S, bevelSegments: 1 }
    );
    const billet1 = makeMesh('split_billet_1', billetGeo, matHeartwood);
    billet1.position.set(L.stumpX - 0.08 * S, 0.002 * S, L.stumpZ + L.rStumpBase + 0.08 * S);
    billet1.rotation.set(0, 0.58, 0);
    stumpGroup.add(billet1);

    const billet2 = makeMesh('split_billet_2', billetGeo, matHeartwood);
    billet2.position.set(L.stumpX + 0.14 * S, 0.002 * S, L.stumpZ + L.rStumpBase + 0.02 * S);
    billet2.rotation.set(0, -0.42, 0);
    stumpGroup.add(billet2);
    billetGeo.dispose();

    const chipGeo = bakeConvexEdgeHighlight(makeFaceted(makeRoundedBox(0.048 * S, 0.012 * S, 0.028 * S, 0.003 * S, 1, 2.2)));
    for (const [ci, cx, cz, ry] of [
      [1, L.stumpX + 0.16 * S, L.stumpZ - 0.15 * S, 0.8],
      [2, L.stumpX - 0.14 * S, L.stumpZ + 0.22 * S, -0.5],
      [3, L.stumpX + 0.05 * S, L.stumpZ + 0.26 * S, 1.2]
    ]) {
      const chip = makeMesh(`wood_chip_${ci}`, chipGeo, matHeartwood);
      chip.position.set(cx, 0.006 * S, cz);
      chip.rotation.y = ry;
      stumpGroup.add(chip);
    }
    chipGeo.dispose();
  }
  rivetGeo.dispose();

  // ---- 6. Sockets & Analytical Colliders ----
  addSocket('top_stack', animGroup, [0, tarpTopY + 0.014 * S, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket(
    'slot_1',
    animGroup,
    hasChoppingStump ? [L.stumpX, L.stumpH + 0.012 * S, L.stumpZ] : [postX, L.postTopY, 0],
    [0, 0, 0],
    { accepts: ['tool', 'prop_small', 'pickup'] }
  );

  addAutoCollider(rackGroup, {
    name: 'col_firewood_rack',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  if (hasChoppingStump) {
    addAutoCollider(stumpGroup, {
      name: 'col_chopping_stump',
      type: 'box',
      parentNode: animGroup,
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