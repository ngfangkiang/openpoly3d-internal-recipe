// Asset: ribbon_sculpting_tools | Pack: crafting_resource | OpenPoly3D V1.0 Recipe
// Artisan ceramicist ribbon sculpting tool set in a hardwood studio caddy with brass hardware,
// 4-6 distinct double-ended steel ribbon loop tools, optional clay block/slip cup, and studio work-light.

export const meta = {
  id: 'ribbon_sculpting_tools',
  name: 'Ribbon Sculpting Tools',
  pack: 'crafting_resource',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'table',
    clearanceRadius: 0.48,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_table', 'crafting_prop', 'studio_kit', 'customizable_colorway'],
  sceneTags: ['pottery', 'sculpting', 'clay', 'crafting', 'artisan', 'studio', 'tools'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 26, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Center of studio tray bed for resting extra ceramic tools or clay stamps',
    slot_1: 'Right-side utility slot for a slip cup, sponge, or clay test block',
    top_stack: 'Top ledge of rear backboard for small glaze jars or studio reference cards'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'walnut_brass',
      options: ['walnut_brass', 'birch_steel', 'ebony_copper']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    trayWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.70,
      min: 0.56,
      max: 0.86,
      step: 0.05
    },
    toolCount: {
      type: 'number',
      group: 'structure',
      default: 5,
      min: 4,
      max: 6,
      step: 1
    },
    hasClayBlock: {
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
      label: 'Walnut Artisan Set',
      values: { colorway: 'walnut_brass', accentColor: '', trayWidth: 0.70, toolCount: 5, hasClayBlock: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Birch Kit',
      values: { colorway: 'birch_steel', accentColor: '', trayWidth: 0.56, toolCount: 4, hasClayBlock: false, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Master Sculptor Bench',
      values: { colorway: 'ebony_copper', accentColor: '', trayWidth: 0.86, toolCount: 6, hasClayBlock: true, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Late Studio Worklight',
      values: { colorway: 'walnut_brass', accentColor: '#FF9E2C', trayWidth: 0.75, toolCount: 5, hasClayBlock: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Full 6-Tool Steel Rack',
      values: { colorway: 'birch_steel', accentColor: '#00E5FF', trayWidth: 0.65, toolCount: 6, hasClayBlock: false, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'pottery_kick_wheel',
    'terracotta_clay_kiln',
    'ceramic_glaze_jar_set',
    'wooden_sculpting_turntable'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, clampInt, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeGroup, makeMat, makeMesh, makeRoundedBox, makeRecessedPanel,
    makeLatheProfile, makeTaperedTube, makeSmoothBlob, makeBeveledExtrude,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['walnut_brass', 'birch_steel', 'ebony_copper'], 'walnut_brass');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const trayWidth = clamp(options.trayWidth, 0.56, 0.86, 0.70);
  const toolCount = clampInt(options.toolCount, 4, 6, 5);
  const hasClayBlock = options.hasClayBlock !== undefined ? Boolean(options.hasClayBlock) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, trayWidth, toolCount, hasClayBlock, nightMode, scale: scaleVal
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
    walnut_brass: {
      trayWood: '#6E4726',
      handleWood: '#9C6B3F',
      ferrule: '#D4A24C',
      steel: '#BCC7D4',
      iron: '#3A414A',
      clay: '#C86D4B',
      ceramic: '#E8DFD1',
      slip: '#9E7458',
      sponge: '#E2C285',
      lamp: '#FF9E2C'
    },
    birch_steel: {
      trayWood: '#C9A273',
      handleWood: '#8B5A32',
      ferrule: '#A9B6C4',
      steel: '#CFD9E4',
      iron: '#4A525D',
      clay: '#B87B5E',
      ceramic: '#DCE6EE',
      slip: '#8D7360',
      sponge: '#E5CA8E',
      lamp: '#FFF1C1'
    },
    ebony_copper: {
      trayWood: '#3D312B',
      handleWood: '#7A4C2C',
      ferrule: '#C97B4B',
      steel: '#B2BECB',
      iron: '#2C3138',
      clay: '#A8573C',
      ceramic: '#3E5866',
      slip: '#7E5E4B',
      sponge: '#D8B575',
      lamp: '#FF9E2C'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.walnut_brass;
  const lampHex = resolveHex(accentColor, pal.lamp);

  const S = scaleVal;
  const trayW = trayWidth * S;
  const trayD = 0.44 * S;
  const trayH = 0.068 * S;
  const footH = 0.020 * S;
  const wallThick = 0.026 * S;
  const recessDepth = 0.046 * S;
  const trayFloorY = footH + trayH - recessDepth;
  const backboardH = 0.165 * S;
  const backboardD = 0.028 * S;
  const innerHalfW = trayW * 0.5 - wallThick;
  const clayZoneW = hasClayBlock ? Math.max(0.155 * S, trayW * 0.27) : 0;
  const dividerX = hasClayBlock ? -innerHalfW + clayZoneW : -innerHalfW;
  const toolZoneMinX = hasClayBlock ? dividerX + 0.018 * S : -innerHalfW + 0.018 * S;
  const toolZoneMaxX = innerHalfW - 0.018 * S;
  const toolZoneW = Math.max(0.18 * S, toolZoneMaxX - toolZoneMinX);
  const toolTiltRad = 0.14;
  const toolCenterY = trayFloorY + 0.044 * S;
  const toolCenterZ = 0.012 * S;
  const handleHalfL = 0.088 * S;
  const ferruleLen = 0.022 * S;
  const rHandle = 0.0115 * S;
  const rFerrule = 0.0122 * S;
  const rRivet = 0.0065 * S;
  const restSpanZ = 0.056 * S;

  const L = strictLayout({
    S, trayW, trayD, trayH, footH, wallThick, recessDepth, trayFloorY,
    backboardH, backboardD, innerHalfW, clayZoneW, dividerX,
    toolZoneMinX, toolZoneMaxX, toolZoneW, toolTiltRad, toolCenterY, toolCenterZ,
    handleHalfL, ferruleLen, rHandle, rFerrule, rRivet, restSpanZ, toolCount
  });

  const matTrayWood = makeMat('mat_tray_wood', 'wood_natural', {
    color: pal.trayWood, roughness: 0.74, metalness: 0.03, weathering: roleProfile.weatheringPreset
  });
  const matHandleWood = makeMat('mat_handle_wood', 'wood_natural', {
    color: pal.handleWood, roughness: 0.68, metalness: 0.04
  });
  const matFerrule = makeMat('mat_brass_ferrule', 'metal_hardware', {
    color: pal.ferrule, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matSteel = makeMat('mat_ribbon_steel', 'metal_hardware', {
    color: pal.steel, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
  });
  const matIron = makeMat('mat_dark_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.34, metalness: 0.52, hdrMetalness: 0.84
  });
  const matClay = makeMat('mat_terracotta_clay', 'stone_mineral', {
    color: pal.clay, roughness: 0.88, metalness: 0.01, microTexture: true, microKind: 'cork'
  });
  const matCeramic = makeMat('mat_ceramic_cup', 'primary_surface', {
    color: pal.ceramic, roughness: 0.42, metalness: 0.04
  });
  const matSlip = makeMat('mat_wet_slip', 'glass_clear', {
    color: pal.slip, roughness: 0.12, metalness: 0.14
  });
  const matSponge = makeMat('mat_sea_sponge', 'organic_skin', {
    color: pal.sponge, roughness: 0.90, metalness: 0.0, microTexture: true, microKind: 'cork'
  });
  const matLamp = makeMat('mat_studio_worklight', 'emissive_core', {
    color: lampHex, roughness: 0.16, metalness: 0.10,
    emissive: lampHex, emissiveIntensity: nightMode ? 1.45 : 0.16,
    dayEmissive: lampHex, dayEmissiveIntensity: 0.16,
    nightEmissive: lampHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.walnut_brass;
    const lHex = rHex(applied.accentColor, p.lamp);
    if (matByName.mat_tray_wood) matByName.mat_tray_wood.color.set(p.trayWood);
    if (matByName.mat_handle_wood) matByName.mat_handle_wood.color.set(p.handleWood);
    if (matByName.mat_brass_ferrule) matByName.mat_brass_ferrule.color.set(p.ferrule);
    if (matByName.mat_ribbon_steel) matByName.mat_ribbon_steel.color.set(p.steel);
    if (matByName.mat_dark_iron) matByName.mat_dark_iron.color.set(p.iron);
    if (matByName.mat_terracotta_clay) matByName.mat_terracotta_clay.color.set(p.clay);
    if (matByName.mat_ceramic_cup) matByName.mat_ceramic_cup.color.set(p.ceramic);
    if (matByName.mat_wet_slip) matByName.mat_wet_slip.color.set(p.slip);
    if (matByName.mat_sea_sponge) matByName.mat_sea_sponge.color.set(p.sponge);
    if (matByName.mat_studio_worklight) {
      matByName.mat_studio_worklight.color.set(lHex);
      setDayEmissive(matByName.mat_studio_worklight, lHex, 0.16);
      setNightEmissive(matByName.mat_studio_worklight, lHex, 1.45);
    }
  });

  // 1. Primary Hardwood Studio Tray + Feet + Corner Hardware
  const trayGeo = makeRecessedPanel(L.trayW, L.trayH, L.trayD, L.wallThick, L.recessDepth, 0.008 * S, { upAxis: '+y' });
  const trayMesh = markNamedPart(makeMesh('sculpting_tray_base', trayGeo, matTrayWood));
  trayMesh.position.set(0, L.footH + L.trayH * 0.5, 0);
  animGroup.add(trayMesh);
  trayGeo.dispose();

  const footGeo = makeLatheProfile(
    [[0, 0], [0.026 * S, 0], [0.028 * S, 0.005 * S], [0.022 * S, L.footH], [0, L.footH]],
    12
  );
  const cornerBracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, L.trayH + 0.006 * S, 0.036 * S, 0.006 * S, 2, 2.4));
  const rivetGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);

  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const foot = makeMesh(`tray_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matIron);
      foot.position.set(sx * (L.trayW * 0.5 - 0.048 * S), 0, sz * (L.trayD * 0.5 - 0.048 * S));
      animGroup.add(foot);

      const bracket = makeMesh(`tray_corner_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, cornerBracketGeo, matFerrule);
      bracket.position.set(sx * (L.trayW * 0.5 - 0.010 * S), L.footH + L.trayH * 0.5, sz * (L.trayD * 0.5 - 0.010 * S));
      animGroup.add(bracket);

      const rivet = makeMesh(`tray_rivet_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, rivetGeo, matFerrule);
      rivet.position.set(sx * (L.trayW * 0.5 - 0.009 * S), L.footH + L.trayH * 0.72, sz * (L.trayD * 0.5 + 0.008 * S));
      animGroup.add(rivet);
    }

    const handleCurve = [
      [0, 0, -0.055 * S],
      [sx * 0.028 * S, 0, -0.046 * S],
      [sx * 0.032 * S, 0, 0],
      [sx * 0.028 * S, 0, 0.046 * S],
      [0, 0, 0.055 * S]
    ];
    const handleGeo = makeTaperedTube(handleCurve, 0.0065 * S, 14, 8, { profile: 'round', capEnds: true });
    const sideHandle = makeMesh(`tray_side_handle_${sx > 0 ? 'l' : 'r'}`, handleGeo, matIron);
    sideHandle.position.set(sx * (L.trayW * 0.5 - 0.004 * S), L.footH + L.trayH * 0.52, 0);
    animGroup.add(sideHandle);
    handleGeo.dispose();
  }
  footGeo.dispose();
  cornerBracketGeo.dispose();
  rivetGeo.dispose();

  // 2. Rear Backboard, Studio Worklight Canopy & Front/Back Decals
  const backboardGeo = makeRoundedBox(L.trayW - 0.020 * S, L.backboardH, L.backboardD, 0.009 * S, 2, 2.35, 0.96);
  const backboardMesh = markNamedPart(makeMesh('caddy_backboard', backboardGeo, matTrayWood));
  backboardMesh.position.set(0, L.footH + L.trayH + L.backboardH * 0.5 - 0.012 * S, -L.trayD * 0.5 + L.backboardD * 0.5 + 0.004 * S);
  animGroup.add(backboardMesh);
  backboardGeo.dispose();

  const canopyD = 0.068 * S;
  const canopyH = 0.024 * S;
  const canopyY = L.footH + L.trayH + L.backboardH - 0.016 * S;
  const canopyZ = -L.trayD * 0.5 + canopyD * 0.5 + 0.004 * S;
  const canopyGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.trayW - 0.012 * S, canopyH, canopyD, 0.007 * S, 2, 2.5));
  const canopyMesh = markNamedPart(makeMesh('worklight_canopy', canopyGeo, matIron));
  canopyMesh.position.set(0, canopyY, canopyZ);
  animGroup.add(canopyMesh);
  canopyGeo.dispose();

  const lampStripGeo = makeRoundedBox(L.trayW * 0.72, 0.010 * S, 0.016 * S, 0.004 * S, 1, 2.2);
  const lampStrip = markNamedPart(makeMesh('studio_worklight_bar', lampStripGeo, matLamp, false));
  lampStrip.position.set(0, canopyY - canopyH * 0.5 - 0.002 * S, canopyZ + canopyD * 0.16);
  animGroup.add(lampStrip);
  lampStripGeo.dispose();

  const matFrontPlaque = makeCanvasDecal('mat_front_nameplate', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#3B2814';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#F5DCA0';
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('RIBBON SCULPT', w * 0.5, h * 0.5, w - 36);
  }, { width: 256, height: 96, roughness: 0.30, metalness: 0.42 });
  mountSurfaceDecal('tray_front_nameplate', trayMesh, matFrontPlaque, [0.16 * S, 0.042 * S], {
    face: '+z',
    offsetUV: [0, 0],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  const matBackStamp = makeCanvasDecal('mat_back_maker_stamp', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#2A1E14';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#C99A49';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = '#EBD39A';
    ctx2d.font = 'bold 22px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('CERAMIC STUDIO', w * 0.5, h * 0.38, w - 36);
    ctx2d.font = '16px sans-serif';
    ctx2d.fillText('NO. 04-06 SET', w * 0.5, h * 0.68, w - 36);
  }, { width: 256, height: 128, roughness: 0.36, metalness: 0.30 });
  mountSurfaceDecal('backboard_maker_stamp', backboardMesh, matBackStamp, [0.18 * S, 0.082 * S], {
    face: '-z',
    offsetUV: [0, 0],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // 3. Tool Rest Bridges & Optional Zone Divider
  const restCenterX = (L.toolZoneMinX + L.toolZoneMaxX) * 0.5;
  const restW = L.toolZoneW - 0.012 * S;
  const frontRestZ = L.toolCenterZ + L.restSpanZ * Math.cos(L.toolTiltRad);
  const rearRestZ = L.toolCenterZ - L.restSpanZ * Math.cos(L.toolTiltRad);
  const frontRestTopY = L.toolCenterY - L.restSpanZ * Math.sin(L.toolTiltRad) - L.rHandle * 0.68;
  const rearRestTopY = L.toolCenterY + L.restSpanZ * Math.sin(L.toolTiltRad) - L.rHandle * 0.68;
  const frontRestH = Math.max(0.014 * S, frontRestTopY - L.trayFloorY + 0.006 * S);
  const rearRestH = Math.max(0.018 * S, rearRestTopY - L.trayFloorY + 0.006 * S);

  const frontRestGeo = makeRoundedBox(restW, frontRestH, 0.022 * S, 0.005 * S, 2, 2.3);
  const frontRest = markNamedPart(makeMesh('tool_rest_front', frontRestGeo, matTrayWood));
  frontRest.position.set(restCenterX, L.trayFloorY + frontRestH * 0.5 - 0.004 * S, frontRestZ);
  animGroup.add(frontRest);
  frontRestGeo.dispose();

  const rearRestGeo = makeRoundedBox(restW, rearRestH, 0.022 * S, 0.005 * S, 2, 2.3);
  const rearRest = markNamedPart(makeMesh('tool_rest_rear', rearRestGeo, matTrayWood));
  rearRest.position.set(restCenterX, L.trayFloorY + rearRestH * 0.5 - 0.004 * S, rearRestZ);
  animGroup.add(rearRest);
  rearRestGeo.dispose();

  if (hasClayBlock) {
    const divH = L.recessDepth - 0.006 * S;
    const divGeo = makeRoundedBox(0.016 * S, divH, L.trayD - L.wallThick * 2 + 0.008 * S, 0.004 * S, 1, 2.3);
    const divMesh = markNamedPart(makeMesh('tray_zone_divider', divGeo, matTrayWood));
    divMesh.position.set(L.dividerX, L.trayFloorY + divH * 0.5 - 0.003 * S, 0);
    animGroup.add(divMesh);
    divGeo.dispose();
  }

  // 4. Sculpted Double-Ended Ribbon Sculpting Tools (4-6 Distinct Profiles)
  const makeLoopCurve = (shapeKind, dirSign, baseY, loopLen, halfW) => {
    const d = dirSign;
    const aX = L.rFerrule * 0.42;
    const y0 = baseY - d * 0.006 * S;
    if (shapeKind === 'pear') {
      return [
        [-aX, y0, 0],
        [-halfW * 0.72, baseY + d * loopLen * 0.34, 0],
        [-halfW, baseY + d * loopLen * 0.72, 0],
        [-halfW * 0.52, baseY + d * loopLen * 0.98, 0],
        [0, baseY + d * loopLen * 1.04, 0],
        [halfW * 0.52, baseY + d * loopLen * 0.98, 0],
        [halfW, baseY + d * loopLen * 0.72, 0],
        [halfW * 0.72, baseY + d * loopLen * 0.34, 0],
        [aX, y0, 0]
      ];
    }
    if (shapeKind === 'square') {
      return [
        [-aX, y0, 0],
        [-halfW * 0.88, baseY + d * loopLen * 0.25, 0],
        [-halfW * 0.96, baseY + d * loopLen * 0.92, 0],
        [-halfW * 0.45, baseY + d * loopLen, 0],
        [0, baseY + d * loopLen, 0],
        [halfW * 0.45, baseY + d * loopLen, 0],
        [halfW * 0.96, baseY + d * loopLen * 0.92, 0],
        [halfW * 0.88, baseY + d * loopLen * 0.25, 0],
        [aX, y0, 0]
      ];
    }
    if (shapeKind === 'triangle') {
      return [
        [-aX, y0, 0],
        [-halfW * 0.95, baseY + d * loopLen * 0.38, 0],
        [-halfW * 0.62, baseY + d * loopLen * 0.70, 0],
        [0, baseY + d * loopLen * 1.06, 0],
        [halfW * 0.62, baseY + d * loopLen * 0.70, 0],
        [halfW * 0.95, baseY + d * loopLen * 0.38, 0],
        [aX, y0, 0]
      ];
    }
    if (shapeKind === 'scoop') {
      return [
        [-aX, y0, 0],
        [-halfW * 1.02, baseY + d * loopLen * 0.42, 0],
        [-halfW * 0.88, baseY + d * loopLen * 0.86, 0],
        [-halfW * 0.36, baseY + d * loopLen * 1.02, 0],
        [0, baseY + d * loopLen * 0.96, 0],
        [halfW * 0.36, baseY + d * loopLen * 1.02, 0],
        [halfW * 0.88, baseY + d * loopLen * 0.86, 0],
        [halfW * 1.02, baseY + d * loopLen * 0.42, 0],
        [aX, y0, 0]
      ];
    }
    if (shapeKind === 'oval') {
      return [
        [-aX, y0, 0],
        [-halfW * 0.76, baseY + d * loopLen * 0.30, 0],
        [-halfW * 0.82, baseY + d * loopLen * 0.68, 0],
        [-halfW * 0.42, baseY + d * loopLen * 0.95, 0],
        [0, baseY + d * loopLen * 1.02, 0],
        [halfW * 0.42, baseY + d * loopLen * 0.95, 0],
        [halfW * 0.82, baseY + d * loopLen * 0.68, 0],
        [halfW * 0.76, baseY + d * loopLen * 0.30, 0],
        [aX, y0, 0]
      ];
    }
    // Fine lancet / pointed detail loop
    return [
      [-aX, y0, 0],
      [-halfW * 0.68, baseY + d * loopLen * 0.35, 0],
      [-halfW * 0.44, baseY + d * loopLen * 0.74, 0],
      [0, baseY + d * loopLen * 1.08, 0],
      [halfW * 0.44, baseY + d * loopLen * 0.74, 0],
      [halfW * 0.68, baseY + d * loopLen * 0.35, 0],
      [aX, y0, 0]
    ];
  };

  const TOOL_SPECS = [
    { name: 'pear_loop',     frontShape: 'pear',     rearShape: 'oval',     frontW: 0.023, rearW: 0.015, frontL: 0.056, rearL: 0.040 },
    { name: 'chisel_loop',   frontShape: 'square',   rearShape: 'lancet',   frontW: 0.021, rearW: 0.014, frontL: 0.052, rearL: 0.044 },
    { name: 'spear_loop',    frontShape: 'triangle', rearShape: 'oval',     frontW: 0.022, rearW: 0.016, frontL: 0.058, rearL: 0.040 },
    { name: 'scoop_loop',    frontShape: 'scoop',    rearShape: 'square',   frontW: 0.024, rearW: 0.016, frontL: 0.050, rearL: 0.042 },
    { name: 'detail_loop',   frontShape: 'lancet',   rearShape: 'pear',     frontW: 0.018, rearW: 0.017, frontL: 0.055, rearL: 0.044 },
    { name: 'broad_loop',    frontShape: 'oval',     rearShape: 'triangle', frontW: 0.023, rearW: 0.018, frontL: 0.054, rearL: 0.046 }
  ];

  const handleGeo = makeLatheProfile([
    [0, -L.handleHalfL],
    [L.rHandle * 0.82, -L.handleHalfL],
    [L.rHandle * 1.02, -L.handleHalfL * 0.58],
    [L.rHandle * 0.90, 0],
    [L.rHandle * 1.04, L.handleHalfL * 0.58],
    [L.rHandle * 0.82, L.handleHalfL],
    [0, L.handleHalfL]
  ], 14);

  const ferruleGeo = makeLatheProfile([
    [0, 0],
    [L.rFerrule * 0.96, 0],
    [L.rFerrule * 1.06, L.ferruleLen * 0.25],
    [L.rFerrule * 0.94, L.ferruleLen * 0.72],
    [L.rFerrule * 0.78, L.ferruleLen],
    [0, L.ferruleLen]
  ], 12);

  const toolMargin = 0.032 * S;
  const usableSpan = Math.max(0.10 * S, L.toolZoneW - toolMargin * 2);
  const toolSpacing = L.toolCount > 1 ? usableSpan / (L.toolCount - 1) : 0;
  const maxAllowedHalfW = Math.min(0.024 * S, toolSpacing * 0.40);

  for (let i = 0; i < L.toolCount; i++) {
    const spec = TOOL_SPECS[i % TOOL_SPECS.length];
    const tx = L.toolCount > 1
      ? (L.toolZoneMinX + toolMargin + i * toolSpacing)
      : restCenterX;
    const toolGroup = markNamedPart(makeGroup(`ribbon_tool_${i + 1}_${spec.name}`));
    toolGroup.position.set(tx, L.toolCenterY, L.toolCenterZ);
    toolGroup.rotation.set(Math.PI * 0.5 + L.toolTiltRad, (rand() - 0.5) * 0.04, (rand() - 0.5) * 0.05);
    animGroup.add(toolGroup);

    const hMesh = makeMesh(`tool_${i + 1}_handle`, handleGeo, matHandleWood);
    toolGroup.add(hMesh);

    const fTop = makeMesh(`tool_${i + 1}_ferrule_front`, ferruleGeo, matFerrule);
    fTop.position.set(0, L.handleHalfL - 0.005 * S, 0);
    toolGroup.add(fTop);

    const fBot = makeMesh(`tool_${i + 1}_ferrule_rear`, ferruleGeo, matFerrule);
    fBot.position.set(0, -L.handleHalfL + 0.005 * S, 0);
    fBot.rotation.z = Math.PI;
    toolGroup.add(fBot);

    const frontBaseY = L.handleHalfL + L.ferruleLen - 0.005 * S;
    const rearBaseY = -(L.handleHalfL + L.ferruleLen - 0.005 * S);
    const fHalfW = Math.min(spec.frontW * S, maxAllowedHalfW);
    const rHalfW = Math.min(spec.rearW * S, maxAllowedHalfW * 0.86);

    const frontCurve = makeLoopCurve(spec.frontShape, 1, frontBaseY, spec.frontL * S, fHalfW);
    const frontLoopGeo = makeTaperedTube(frontCurve, 0.0017 * S, 18, 6, {
      profile: 'ribbon', aspect: 3.1, normalHint: [0, 0, 1], capEnds: true
    });
    const frontLoop = makeMesh(`tool_${i + 1}_ribbon_front`, frontLoopGeo, matSteel);
    toolGroup.add(frontLoop);
    frontLoopGeo.dispose();

    const rearCurve = makeLoopCurve(spec.rearShape, -1, rearBaseY, spec.rearL * S, rHalfW);
    const rearLoopGeo = makeTaperedTube(rearCurve, 0.0015 * S, 16, 6, {
      profile: 'ribbon', aspect: 2.8, normalHint: [0, 0, 1], capEnds: true
    });
    const rearLoop = makeMesh(`tool_${i + 1}_ribbon_rear`, rearLoopGeo, matSteel);
    toolGroup.add(rearLoop);
    rearLoopGeo.dispose();
  }
  handleGeo.dispose();
  ferruleGeo.dispose();

  // 5. Optional Studio Clay Block, Ribbon Shavings, Slip Bowl & Sea Sponge
  if (hasClayBlock) {
    const clayCenterX = -L.innerHalfW + L.clayZoneW * 0.5;
    const clayW = Math.min(0.115 * S, L.clayZoneW * 0.72);
    const clayH = 0.056 * S;
    const clayD = 0.115 * S;

    const clayGeo = makeRoundedBox(clayW, clayH, clayD, 0.014 * S, 2, 2.2, 0.92);
    const clayMesh = markNamedPart(makeMesh('terracotta_clay_block', clayGeo, matClay));
    clayMesh.position.set(clayCenterX, L.trayFloorY + clayH * 0.5 - 0.003 * S, 0.072 * S);
    clayMesh.rotation.y = 0.12;
    animGroup.add(clayMesh);
    clayGeo.dispose();

    // Sculpted curled clay ribbon shavings resting on/beside the block
    for (const [sIdx, sxOff, syOff, szOff, rotY] of [
      [1, -0.015, clayH + 0.004, 0.058, 0.35],
      [2, 0.024, 0.008, 0.145, -0.55]
    ]) {
      const curlPts = [
        [-0.022 * S, 0, 0],
        [-0.010 * S, 0.012 * S, 0.008 * S],
        [0.008 * S, 0.016 * S, -0.004 * S],
        [0.020 * S, 0.007 * S, -0.010 * S],
        [0.012 * S, 0.003 * S, 0.004 * S]
      ];
      const curlGeo = makeTaperedTube(curlPts, 0.0022 * S, 14, 6, {
        profile: 'ribbon', aspect: 2.6, normalHint: [0, 1, 0], capEnds: true
      });
      const curl = makeMesh(`clay_ribbon_shaving_${sIdx}`, curlGeo, matClay);
      curl.position.set(clayCenterX + sxOff * S, L.trayFloorY + syOff * S, szOff * S);
      curl.rotation.y = rotY;
      animGroup.add(curl);
      curlGeo.dispose();
    }

    // Glazed ceramic slip cup + glossy slip liquid
    const rBowl = Math.min(0.048 * S, L.clayZoneW * 0.32);
    const bowlH = 0.052 * S;
    const bowlGeo = makeLatheProfile([
      [0, 0],
      [rBowl * 0.72, 0],
      [rBowl * 0.96, bowlH * 0.36],
      [rBowl, bowlH * 0.88],
      [rBowl * 0.92, bowlH],
      [rBowl * 0.80, bowlH],
      [rBowl * 0.76, bowlH * 0.24],
      [0, bowlH * 0.22]
    ], 16);
    const bowlMesh = markNamedPart(makeMesh('ceramic_slip_cup', bowlGeo, matCeramic));
    bowlMesh.position.set(clayCenterX - 0.008 * S, L.trayFloorY - 0.003 * S, -0.088 * S);
    animGroup.add(bowlMesh);
    bowlGeo.dispose();

    const slipGeo = makeLatheProfile([
      [0, 0],
      [rBowl * 0.77, 0],
      [rBowl * 0.77, 0.008 * S],
      [0, 0.008 * S]
    ], 14);
    const slipMesh = makeMesh('slip_water_surface', slipGeo, matSlip, false);
    slipMesh.position.set(clayCenterX - 0.008 * S, L.trayFloorY + bowlH * 0.62, -0.088 * S);
    animGroup.add(slipMesh);
    slipGeo.dispose();

    // Natural sea sponge tucked beside the slip cup
    const rSponge = Math.min(0.026 * S, L.clayZoneW * 0.18);
    const spongeGeo = makeSmoothBlob(rSponge, {
      wSeg: 10, hSeg: 8, amp: 0.14, freq: 3.4, scaleX: 1.15, scaleY: 0.78, scaleZ: 1.05, seed: 19
    });
    const spongeMesh = markNamedPart(makeMesh('pottery_sea_sponge', spongeGeo, matSponge));
    spongeMesh.position.set(clayCenterX + rBowl * 0.68, L.trayFloorY + rSponge * 0.66 - 0.003 * S, -0.026 * S);
    animGroup.add(spongeMesh);
    spongeGeo.dispose();
  }

  // 6. Decorative Brass Clay Rib Scraper mounted on rear backboard clip (extra silhouette & back/front interest)
  const ribGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.044 * S, -0.020 * S], [0.044 * S, -0.020 * S], [0.036 * S, 0.022 * S], [0, 0.028 * S], [-0.036 * S, 0.022 * S]],
    0.006 * S, 0.002 * S, { axis: 'z', cornerRadius: 0.008 * S, bevelSegments: 1 }
  ));
  const ribMesh = markNamedPart(makeMesh('steel_pottery_rib', ribGeo, matSteel));
  ribMesh.position.set(restCenterX, L.footH + L.trayH + L.backboardH * 0.44, -L.trayD * 0.5 + L.backboardD + 0.010 * S);
  animGroup.add(ribMesh);
  ribGeo.dispose();

  const clipGeo = makeRoundedBox(0.024 * S, 0.018 * S, 0.016 * S, 0.003 * S, 1, 2.4);
  const clipMesh = makeMesh('backboard_rib_clip', clipGeo, matFerrule);
  clipMesh.position.set(restCenterX, L.footH + L.trayH + L.backboardH * 0.44 + 0.022 * S, -L.trayD * 0.5 + L.backboardD + 0.008 * S);
  animGroup.add(clipMesh);
  clipGeo.dispose();

  // 7. Standard Sockets & Analytical Physics Collider
  addSocket('interior_socket', animGroup, [restCenterX, L.trayFloorY + 0.012 * S, 0], [0, 0, 0], {
    accepts: ['tool', 'prop_small']
  });
  addSocket('slot_1', animGroup, [-L.innerHalfW + Math.max(0.08 * S, L.clayZoneW * 0.5), L.trayFloorY + 0.010 * S, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('top_stack', animGroup, [0, canopyY + canopyH * 0.5, canopyZ], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(animGroup, {
    name: 'col_sculpting_tray',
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