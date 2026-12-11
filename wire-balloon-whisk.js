// Asset: wire_balloon_whisk | Pack: food_pack | OpenPoly3D V1.0 Recipe
export const meta = {
  id: 'wire_balloon_whisk',
  name: 'Wire Balloon Whisk',
  pack: 'food_pack',
  archetype: 'loot_pickup',
  rigClass: 'handheld_showcase',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.16,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['collectible_pickup', 'kitchen_utensil', 'customizable_colorway'],
  sceneTags: ['whisk', 'kitchen', 'baking', 'utensil', 'culinary', 'food', 'pickup', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
  socketDescriptions: {
    pickup_center: 'Center pickup anchor for floating loot presentation or inventory grab',
    grip: 'Ergonomic handle midpoint for chef character hand attachment'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'chef_steel',
      options: ['chef_steel', 'artisan_walnut', 'copper_patisserie']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    balloonWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.115,
      min: 0.085,
      max: 0.145,
      step: 0.015
    },
    wireLoopCount: {
      type: 'number',
      group: 'structure',
      default: 8,
      min: 6,
      max: 10,
      step: 2
    },
    hasDripRest: {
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
      max: 1.25,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Classic Chef Balloon Whisk',
      values: { colorway: 'chef_steel', accentColor: '', balloonWidth: 0.115, wireLoopCount: 8, hasDripRest: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Slim Sauce Whisk',
      values: { colorway: 'chef_steel', accentColor: '', balloonWidth: 0.085, wireLoopCount: 6, hasDripRest: false, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Grand Patisserie Whisk',
      values: { colorway: 'copper_patisserie', accentColor: '', balloonWidth: 0.145, wireLoopCount: 10, hasDripRest: true, nightMode: false, scale: 1.2 }
    },
    night_or_state: {
      label: 'Illuminated Smart Whisk',
      values: { colorway: 'chef_steel', accentColor: '#00E5FF', balloonWidth: 0.115, wireLoopCount: 8, hasDripRest: true, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Artisan Walnut Whisk',
      values: { colorway: 'artisan_walnut', accentColor: '#FF9E2C', balloonWidth: 0.13, wireLoopCount: 10, hasDripRest: false, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'ceramic_mixing_bowl',
    'wooden_rolling_pin',
    'silicone_pastry_spatula',
    'copper_measuring_cup_set'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, clampInt, pick, resolveHex, strictLayout,
    inferPropVfxRoleProfile, makeMat, makeMesh,
    makeLatheProfile, makeTaperedTube, makeSmoothBlob, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['chef_steel', 'artisan_walnut', 'copper_patisserie'], 'chef_steel');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const balloonWidth = clamp(options.balloonWidth, 0.085, 0.145, 0.115);
  const rawLoops = clampInt(options.wireLoopCount, 6, 10, 8);
  const wireLoopCount = rawLoops % 2 === 0 ? rawLoops : rawLoops - 1;
  const hasDripRest = options.hasDripRest !== undefined ? Boolean(options.hasDripRest) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.8, 1.25, 1.0);

  setAppliedOptions({
    colorway, accentColor, balloonWidth, wireLoopCount, hasDripRest, nightMode, scale: scaleVal
  });

  const rarityMap = { chef_steel: 'rare', artisan_walnut: 'epic', copper_patisserie: 'legendary' };
  const roleProfile = inferPropVfxRoleProfile({
    id: meta.id,
    name: meta.name,
    pack: meta.pack,
    archetype: meta.archetype,
    sceneTags: meta.sceneTags,
    rarity: rarityMap[colorway] || 'rare'
  });

  const PALETTES = {
    chef_steel: {
      wire: '#CDD7E2',
      trim: '#B4C0CC',
      handle: '#383F4B',
      rubber: '#252A33',
      ceramic: '#F2ECE2',
      cream: '#FFF4DC',
      accent: '#00E5FF'
    },
    artisan_walnut: {
      wire: '#D2DBE4',
      trim: '#D4A24C',
      handle: '#8B5A32',
      rubber: '#4A3423',
      ceramic: '#DCE4D8',
      cream: '#FFF1CE',
      accent: '#FF9E2C'
    },
    copper_patisserie: {
      wire: '#D98C6C',
      trim: '#E0B152',
      handle: '#7A2E3A',
      rubber: '#3C1D24',
      ceramic: '#F6EFE4',
      cream: '#FFE9C8',
      accent: '#FF9E2C'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.chef_steel;
  const accentHex = resolveHex(accentColor, pal.accent);

  const S = scaleVal;
  const restFootH = 0.008 * S;
  const restH = hasDripRest ? 0.036 * S : 0;
  const whiskBaseY = hasDripRest ? 0.020 * S : 0;
  const pommelH = 0.018 * S;
  const handleLen = 0.168 * S;
  const ferruleH = 0.036 * S;
  const balloonH = 0.212 * S;
  const rHandleBot = 0.020 * S;
  const rHandleBelly = 0.0255 * S;
  const rHandleNeck = 0.0165 * S;
  const rFerrule = 0.0195 * S;
  const rBalloon = balloonWidth * 0.5 * S;
  const rWire = 0.0029 * S;
  const rRestOuter = 0.082 * S;
  const handleBotY = whiskBaseY + pommelH;
  const handleTopY = handleBotY + handleLen;
  const ferruleTopY = handleTopY + ferruleH;
  const wireRootY = ferruleTopY - 0.014 * S;
  const balloonTopY = ferruleTopY + balloonH;

  const L = strictLayout({
    S, restFootH, restH, whiskBaseY, pommelH, handleLen, ferruleH, balloonH,
    rHandleBot, rHandleBelly, rHandleNeck, rFerrule, rBalloon, rWire, rRestOuter,
    handleBotY, handleTopY, ferruleTopY, wireRootY, balloonTopY, wireLoopCount
  });

  const matWire = makeMat('mat_whisk_wire', 'metal_hardware', {
    color: pal.wire, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92, weathering: roleProfile.weatheringPreset
  });
  const matTrim = makeMat('mat_whisk_trim', 'metal_hardware', {
    color: pal.trim, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matHandle = makeMat('mat_whisk_handle', 'wood_natural', {
    color: pal.handle, roughness: 0.76, metalness: 0.02, microKind: 'rubber'
  });
  const matRubber = makeMat('mat_whisk_rubber', 'secondary_trim', {
    color: pal.rubber, roughness: 0.88, metalness: 0.02, microKind: 'rubber'
  });
  const matCeramic = makeMat('mat_whisk_ceramic', 'primary_surface', {
    color: pal.ceramic, roughness: 0.36, metalness: 0.04, hdrClearcoat: 0.55
  });
  const matCream = makeMat('mat_whisk_cream', 'organic_skin', {
    color: pal.cream, roughness: 0.14, metalness: 0.02
  });
  const matAccent = makeMat('mat_whisk_accent', 'emissive_core', {
    color: accentHex, roughness: 0.14, metalness: 0.12,
    emissive: accentHex, emissiveIntensity: nightMode ? 1.35 : 0.16,
    dayEmissive: accentHex, dayEmissiveIntensity: 0.16,
    nightEmissive: accentHex, nightEmissiveIntensity: 1.35,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.chef_steel;
    const aHex = rHex(applied.accentColor, p.accent);
    if (matByName.mat_whisk_wire) matByName.mat_whisk_wire.color.set(p.wire);
    if (matByName.mat_whisk_trim) matByName.mat_whisk_trim.color.set(p.trim);
    if (matByName.mat_whisk_handle) matByName.mat_whisk_handle.color.set(p.handle);
    if (matByName.mat_whisk_rubber) matByName.mat_whisk_rubber.color.set(p.rubber);
    if (matByName.mat_whisk_ceramic) matByName.mat_whisk_ceramic.color.set(p.ceramic);
    if (matByName.mat_whisk_cream) matByName.mat_whisk_cream.color.set(p.cream);
    if (matByName.mat_whisk_accent) {
      matByName.mat_whisk_accent.color.set(aHex);
      setDayEmissive(matByName.mat_whisk_accent, aHex, 0.16);
      setNightEmissive(matByName.mat_whisk_accent, aHex, 1.35);
    }
  });

  const pommelGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, L.whiskBaseY],
    [L.rHandleBot * 0.88, L.whiskBaseY],
    [L.rHandleBot * 1.04, L.whiskBaseY + L.pommelH * 0.35],
    [L.rHandleBot * 1.06, L.whiskBaseY + L.pommelH * 0.85],
    [L.rHandleBot * 0.96, L.handleBotY + 0.004 * S],
    [0, L.handleBotY + 0.004 * S]
  ], 18));
  animGroup.add(markNamedPart(makeMesh('whisk_pommel_cap', pommelGeo, matTrim)));
  pommelGeo.dispose();

  const handleGeo = makeLatheProfile([
    [0, L.handleBotY - 0.004 * S],
    [L.rHandleBot * 0.96, L.handleBotY - 0.004 * S],
    [L.rHandleBot * 1.04, L.handleBotY + L.handleLen * 0.14],
    [L.rHandleBelly, L.handleBotY + L.handleLen * 0.42],
    [L.rHandleBelly * 0.95, L.handleBotY + L.handleLen * 0.68],
    [L.rHandleNeck * 1.08, L.handleBotY + L.handleLen * 0.88],
    [L.rHandleNeck, L.handleTopY + 0.004 * S],
    [0, L.handleTopY + 0.004 * S]
  ], 20);
  const handleMesh = markNamedPart(makeMesh('whisk_handle_body', handleGeo, matHandle));
  animGroup.add(handleMesh);
  handleGeo.dispose();

  const accentRingGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [L.rHandleNeck * 0.96, L.handleTopY - 0.004 * S],
    [L.rFerrule * 1.06, L.handleTopY - 0.002 * S],
    [L.rFerrule * 1.06, L.handleTopY + 0.007 * S],
    [L.rHandleNeck * 0.96, L.handleTopY + 0.009 * S]
  ], 18));
  animGroup.add(markNamedPart(makeMesh('whisk_accent_ring', accentRingGeo, matAccent, false)));
  accentRingGeo.dispose();

  const ferruleGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, L.handleTopY + 0.005 * S],
    [L.rFerrule * 1.02, L.handleTopY + 0.005 * S],
    [L.rFerrule * 1.08, L.handleTopY + L.ferruleH * 0.48],
    [L.rFerrule * 1.04, L.ferruleTopY - 0.005 * S],
    [L.rFerrule * 0.92, L.ferruleTopY],
    [0, L.ferruleTopY]
  ], 18));
  animGroup.add(markNamedPart(makeMesh('whisk_ferrule_collar', ferruleGeo, matTrim)));
  ferruleGeo.dispose();

  const plugGeo = makeLatheProfile([
    [0, L.ferruleTopY - 0.006 * S],
    [L.rFerrule * 0.78, L.ferruleTopY - 0.006 * S],
    [L.rFerrule * 0.74, L.ferruleTopY + 0.006 * S],
    [0, L.ferruleTopY + 0.008 * S]
  ], 14);
  animGroup.add(makeMesh('whisk_wire_plug', plugGeo, matRubber));
  plugGeo.dispose();

  const flangeGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [L.rFerrule * 0.74, L.ferruleTopY - 0.002 * S],
    [L.rFerrule * 0.96, L.ferruleTopY + 0.002 * S],
    [L.rFerrule * 0.90, L.ferruleTopY + 0.014 * S],
    [L.rFerrule * 0.70, L.ferruleTopY + 0.014 * S]
  ], 16));
  animGroup.add(makeMesh('whisk_neck_flange', flangeGeo, matTrim));
  flangeGeo.dispose();

  for (let rIdx = 0; rIdx < 4; rIdx++) {
    const frac = 0.24 + rIdx * 0.14;
    const ribY = L.handleBotY + L.handleLen * frac;
    const ribR = L.rHandleBelly * (frac < 0.5 ? 0.99 : 0.95) + 0.0012 * S;
    const ribGeo = new THREE.TorusGeometry(ribR, 0.0024 * S, 8, 18);
    const rib = makeMesh(`whisk_grip_rib_${rIdx + 1}`, ribGeo, matRubber);
    rib.rotation.x = Math.PI * 0.5;
    rib.position.set(0, ribY, 0);
    animGroup.add(rib);
    ribGeo.dispose();
  }

  const rivetGeo = new THREE.SphereGeometry(0.0038 * S, 8, 6);
  for (let i = 0; i < 4; i++) {
    const ang = (i * Math.PI) * 0.5;
    const rivet = makeMesh(`whisk_bolster_rivet_${i + 1}`, rivetGeo, matWire);
    rivet.position.set(
      Math.cos(ang) * L.rFerrule * 1.06,
      L.handleTopY + L.ferruleH * 0.52,
      Math.sin(ang) * L.rFerrule * 1.06
    );
    animGroup.add(rivet);
  }
  rivetGeo.dispose();

  const eyeletGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0], [0.007 * S, 0], [0.007 * S, 0.012 * S], [0.0045 * S, 0.016 * S], [0, 0.016 * S]
  ], 10));
  const eyelet = makeMesh('whisk_hang_eyelet', eyeletGeo, matTrim);
  eyelet.rotation.x = -Math.PI * 0.5;
  eyelet.position.set(0, L.whiskBaseY + L.pommelH * 0.58, -L.rHandleBot * 0.85);
  animGroup.add(eyelet);
  eyeletGeo.dispose();

  const hangPts = [];
  for (let k = 0; k <= 12; k++) {
    const t = (k / 12) * Math.PI * 2;
    const hx = Math.sin(t) * 0.013 * S;
    const hy = L.whiskBaseY + L.pommelH * 0.58 + (1 - Math.cos(t)) * 0.006 * S;
    const hz = -L.rHandleBot * 1.02 - (1 - Math.cos(t)) * 0.016 * S;
    hangPts.push([hx, hy, hz]);
  }
  const hangGeo = makeTaperedTube(hangPts, 0.0028 * S, 14, 6, { closed: true });
  animGroup.add(markNamedPart(makeMesh('whisk_hang_loop', hangGeo, matTrim)));
  hangGeo.dispose();

  const badgeGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0], [0.0135 * S, 0], [0.0145 * S, 0.004 * S], [0.0125 * S, 0.007 * S], [0, 0.007 * S]
  ], 16));
  const badgeMesh = markNamedPart(makeMesh('whisk_brand_badge', badgeGeo, matTrim));
  badgeMesh.rotation.x = Math.PI * 0.5;
  badgeMesh.position.set(0, L.handleBotY + L.handleLen * 0.72, L.rHandleBelly * 0.86);
  animGroup.add(badgeMesh);
  badgeGeo.dispose();

  const matBrandDecal = makeCanvasDecal('mat_whisk_brand_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#1D222B';
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, w * 0.46, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.strokeStyle = '#E0B152';
    ctx2d.lineWidth = 10;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, w * 0.41, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.fillStyle = '#F5F7FA';
    ctx2d.font = 'bold 44px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('18/10', w * 0.5, h * 0.42, w * 0.68);
    ctx2d.fillStyle = '#E0B152';
    ctx2d.font = 'bold 28px sans-serif';
    ctx2d.fillText('CHEF', w * 0.5, h * 0.67, w * 0.62);
  }, { width: 256, height: 256, clipCircle: true, roughness: 0.28, metalness: 0.25 });
  mountSurfaceDecal('whisk_brand_decal', badgeMesh, matBrandDecal, [0.022 * S, 0.022 * S], {
    face: '+z',
    shape: 'circle',
    surfaceOffset: 0.0035 * S,
    parent: animGroup
  });

  const wireSamples = 20;
  for (let i = 0; i < L.wireLoopCount; i++) {
    const ang = (i / L.wireLoopCount) * Math.PI;
    const cosA = Math.cos(ang);
    const sinA = Math.sin(ang);
    const apexOffset = (i - (L.wireLoopCount - 1) * 0.5) * 0.0024 * S;
    const wireApexY = L.balloonTopY + apexOffset;
    const pts = [];
    for (let k = 0; k <= wireSamples; k++) {
      const u = k / wireSamples;
      const s = (u - 0.5) * 2;
      const absS = Math.abs(s);
      const tY = Math.cos(s * Math.PI * 0.5);
      const py = L.wireRootY + (wireApexY - L.wireRootY) * Math.pow(Math.max(0, tY), 0.72);
      const rMag = L.rFerrule * 0.52 * Math.pow(absS, 2.2) + L.rBalloon * Math.sin(absS * Math.PI) * (0.86 + 0.24 * (1 - absS));
      const signedR = s >= 0 ? rMag : -rMag;
      pts.push([cosA * signedR, py, sinA * signedR]);
    }
    const loopGeo = makeTaperedTube(pts, L.rWire, 22, 6, { capEnds: true });
    animGroup.add(markNamedPart(makeMesh(`whisk_wire_loop_${i + 1}`, loopGeo, matWire)));
    loopGeo.dispose();
  }

  if (hasDripRest) {
    const footRingGeo = makeLatheProfile([
      [0, 0],
      [L.rRestOuter * 0.72, 0],
      [L.rRestOuter * 0.74, L.restFootH],
      [0, L.restFootH]
    ], 22);
    animGroup.add(makeMesh('whisk_rest_foot_ring', footRingGeo, matRubber));
    footRingGeo.dispose();

    const saucerGeo = makeLatheProfile([
      [0, L.restFootH - 0.002 * S],
      [L.rRestOuter * 0.72, L.restFootH - 0.002 * S],
      [L.rRestOuter, L.restH * 0.68],
      [L.rRestOuter * 1.02, L.restH],
      [L.rRestOuter * 0.90, L.restH],
      [L.rRestOuter * 0.76, L.restH * 0.56],
      [L.rHandleBot * 1.15, L.whiskBaseY],
      [0, L.whiskBaseY]
    ], 24);
    animGroup.add(markNamedPart(makeMesh('whisk_drip_saucer', saucerGeo, matCeramic)));
    saucerGeo.dispose();

    const rimTrimGeo = new THREE.TorusGeometry(L.rRestOuter * 0.96, 0.0032 * S, 8, 24);
    const rimTrim = makeMesh('whisk_rest_rim_trim', rimTrimGeo, matAccent, false);
    rimTrim.rotation.x = Math.PI * 0.5;
    rimTrim.position.set(0, L.restH - 0.001 * S, 0);
    animGroup.add(rimTrim);
    rimTrimGeo.dispose();

    const cradleGeo = makeLatheProfile([
      [L.rHandleBot * 0.98, L.whiskBaseY - 0.002 * S],
      [L.rHandleBot * 1.38, L.whiskBaseY - 0.002 * S],
      [L.rHandleBot * 1.32, L.whiskBaseY + 0.014 * S],
      [L.rHandleBot * 1.06, L.whiskBaseY + 0.014 * S]
    ], 18);
    animGroup.add(makeMesh('whisk_rest_cradle', cradleGeo, matRubber));
    cradleGeo.dispose();

    for (let dIdx = 0; dIdx < 3; dIdx++) {
      const dAng = 0.55 + dIdx * 2.1 + (rand() - 0.5) * 0.25;
      const dDist = L.rRestOuter * (0.48 + rand() * 0.14);
      const dropGeo = makeSmoothBlob(0.010 * S * (0.85 + dIdx * 0.12), {
        wSeg: 10, hSeg: 8, amp: 0.12, freq: 2.8, scaleX: 1.25, scaleY: 0.42, scaleZ: 1.05, seed: 11 + dIdx
      });
      const drop = makeMesh(`whisk_drip_drop_${dIdx + 1}`, dropGeo, matCream);
      drop.position.set(Math.cos(dAng) * dDist, L.whiskBaseY + 0.004 * S, Math.sin(dAng) * dDist);
      drop.rotation.y = rand() * Math.PI * 2;
      animGroup.add(drop);
      dropGeo.dispose();
    }
  }

  addSocket('pickup_center', animGroup, [0, L.handleBotY + L.handleLen * 0.55, 0], [0, 0, 0], {
    provides: 'pickup'
  });
  addSocket('grip', animGroup, [0, L.handleBotY + L.handleLen * 0.52, 0], [0, 0, 0], {
    provides: 'tool'
  });

  addAutoCollider(animGroup, {
    name: 'col_whisk_main',
    type: 'capsule',
    axis: 'y',
    parentNode: animGroup,
    layer: 'pickup'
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