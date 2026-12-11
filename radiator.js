// Asset: radiator | Pack: interior | OpenPoly3D V1.0 Recipe
// Sculpted 3-column cast-iron radiator with articulated brass supply valve, analog temp gauge, and optional top shelf.

export const meta = {
  id: 'radiator',
  name: 'Cast Iron Radiator',
  pack: 'interior',
  archetype: 'ergonomic_furniture',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.65,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'surface_placement', 'rotary_valve', 'customizable_colorway'],
  sceneTags: ['radiator', 'heater', 'interior', 'cast_iron', 'furniture', 'vintage', 'heating'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Top surface of the radiator or shelf for resting folded towels, books, or small decor',
    pipe_inlet: 'Left-side brass supply valve floor pipe port',
    pipe_outlet: 'Right-side brass return union floor pipe port'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'vintage_cream',
      options: ['vintage_cream', 'cast_graphite', 'sage_enamel']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    finCount: {
      type: 'number',
      group: 'proportion',
      default: 8,
      min: 5,
      max: 12,
      step: 1
    },
    hasTopShelf: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    valveOpen: {
      type: 'number',
      group: 'state',
      default: 0.5,
      min: 0.0,
      max: 1.0,
      step: 0.25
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
      label: 'Classic Cream Radiator',
      values: { colorway: 'vintage_cream', accentColor: '', finCount: 8, hasTopShelf: true, valveOpen: 0.5, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Hallway Heater',
      values: { colorway: 'cast_graphite', accentColor: '', finCount: 5, hasTopShelf: false, valveOpen: 0.0, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Grand Parlor Radiator',
      values: { colorway: 'sage_enamel', accentColor: '', finCount: 12, hasTopShelf: true, valveOpen: 1.0, nightMode: false, scale: 1.15 }
    },
    night_or_state: {
      label: 'Cozy Winter Glow',
      values: { colorway: 'cast_graphite', accentColor: '#FF9E2C', finCount: 9, hasTopShelf: true, valveOpen: 1.0, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Bare Enamel Columns',
      values: { colorway: 'sage_enamel', accentColor: '#00E5FF', finCount: 10, hasTopShelf: false, valveOpen: 0.75, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'vintage_thermostat_dial',
    'wooden_window_sill',
    'cozy_armchair',
    'copper_floor_lamp'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, clampInt, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    mountPivotAtLocal, makeOffsetGroup,
    makeMat, makeMesh, makeRoundedBox, makeBeveledExtrude, makeLatheProfile, makeStrutBetween,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['vintage_cream', 'cast_graphite', 'sage_enamel'], 'vintage_cream');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const finCount = clampInt(options.finCount, 5, 12, 8);
  const hasTopShelf = options.hasTopShelf !== undefined ? Boolean(options.hasTopShelf) : true;
  const valveOpen = clamp(options.valveOpen, 0.0, 1.0, 0.5);
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.75, 1.25, 1.0);

  setAppliedOptions({ colorway, accentColor, finCount, hasTopShelf, valveOpen, nightMode, scale: S });

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id,
    name: meta.name,
    pack: meta.pack,
    archetype: meta.archetype,
    sceneTags: meta.sceneTags,
    colorway
  });

  const PALETTES = {
    vintage_cream: { body: '#EDE4D3', trim: '#525964', brass: '#D4A24C', copper: '#C27448', wheel: '#A8323E', shelf: '#D9CFC1', glow: '#FF9E2C' },
    cast_graphite: { body: '#3C434E', trim: '#282D36', brass: '#D9A74A', copper: '#B86B43', wheel: '#C93B4B', shelf: '#8B5E3C', glow: '#FF8C24' },
    sage_enamel:   { body: '#7E9C87', trim: '#3D4849', brass: '#D4A24C', copper: '#C47B50', wheel: '#5A3A22', shelf: '#E2D8C8', glow: '#FFB347' }
  };
  const pal = PALETTES[colorway] || PALETTES.vintage_cream;
  const glowHex = resolveHex(accentColor, pal.glow);

  const finPitch = 0.092 * S;
  const finThick = 0.052 * S;
  const bodyW = (finCount - 1) * finPitch + finThick;
  const footH = 0.095 * S;
  const finH = 0.56 * S;
  const finD = 0.195 * S;
  const manifoldBotY = footH + 0.068 * S;
  const manifoldTopY = footH + finH - 0.068 * S;
  const rManifold = 0.030 * S;
  const rPipe = 0.017 * S;
  const rEscutcheon = 0.038 * S;
  const rWheel = 0.048 * S;
  const rGauge = 0.034 * S;
  const inletX = bodyW * 0.5 + 0.088 * S;
  const outletX = -(bodyW * 0.5 + 0.072 * S);
  const valvePivotY = manifoldBotY + 0.118 * S;
  const shelfY = footH + finH + 0.048 * S;
  const shelfH = 0.030 * S;
  const shelfW = bodyW + 0.11 * S;
  const shelfD = finD + 0.065 * S;
  const topStackY = hasTopShelf ? (shelfY + shelfH * 0.5) : (footH + finH);

  const L = strictLayout({
    S, finCount, finPitch, finThick, bodyW, footH, finH, finD,
    manifoldBotY, manifoldTopY, rManifold, rPipe, rEscutcheon, rWheel, rGauge,
    inletX, outletX, valvePivotY, shelfY, shelfH, shelfW, shelfD, topStackY
  });

  const dayGlow = valveOpen > 0.05 ? 0.14 * valveOpen : 0.0;
  const nightGlow = valveOpen > 0.05 ? 1.25 : 0.25;

  const matBody = makeMat('mat_rad_body', 'primary_surface', {
    color: pal.body, roughness: 0.44, metalness: 0.12, hdrMetalness: 0.28,
    microKind: 'panel_lines', weathering: roleProfile.weatheringPreset
  });
  const matTrim = makeMat('mat_rad_trim', 'secondary_trim', {
    color: pal.trim, roughness: 0.66, metalness: 0.34, hdrMetalness: 0.62,
    microKind: 'metal', weathering: roleProfile.weatheringPreset
  });
  const matBrass = makeMat('mat_rad_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.92
  });
  const matCopper = makeMat('mat_rad_copper', 'metal_hardware', {
    color: pal.copper, roughness: 0.28, metalness: 0.54, hdrMetalness: 0.88
  });
  const matWheel = makeMat('mat_rad_wheel', 'cloth_accent', {
    color: pal.wheel, roughness: 0.50, metalness: 0.04, microKind: 'knurled_grip'
  });
  const matShelf = makeMat('mat_rad_shelf', 'stone_mineral', {
    color: pal.shelf, roughness: 0.78, metalness: 0.02, microKind: 'stone'
  });
  const matGlass = makeMat('mat_rad_glass', 'glass_clear', {
    color: '#DDF2FF', roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.36, depthWrite: false
  });
  const matGlow = makeMat('mat_rad_glow', 'emissive_core', {
    color: glowHex, roughness: 0.16, metalness: 0.05,
    emissive: glowHex, emissiveIntensity: nightMode ? nightGlow : dayGlow,
    dayEmissive: glowHex, dayEmissiveIntensity: dayGlow,
    nightEmissive: glowHex, nightEmissiveIntensity: nightGlow,
    nightUseAccent: true
  });

  const matGaugeDecal = makeCanvasDecal('mat_rad_gauge_decal', (ctx2d, w, h) => {
    const cx = w * 0.5, cy = h * 0.5, rad = w * 0.45;
    ctx2d.fillStyle = '#FFF7E8';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rad, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.strokeStyle = '#3A414A';
    ctx2d.lineWidth = 6;
    ctx2d.stroke();
    for (let t = 0; t <= 8; t++) {
      const ang = Math.PI * 0.78 + (t / 8) * Math.PI * 1.44;
      const r0 = rad * (t % 2 === 0 ? 0.66 : 0.74);
      const r1 = rad * 0.86;
      ctx2d.strokeStyle = t >= 6 ? '#C93B4B' : '#2E333B';
      ctx2d.lineWidth = t % 2 === 0 ? 5 : 3;
      ctx2d.beginPath();
      ctx2d.moveTo(cx + Math.cos(ang) * r0, cy + Math.sin(ang) * r0);
      ctx2d.lineTo(cx + Math.cos(ang) * r1, cy + Math.sin(ang) * r1);
      ctx2d.stroke();
    }
    ctx2d.fillStyle = '#2E333B';
    ctx2d.font = 'bold 28px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('°C', cx, cy + rad * 0.46, w * 0.45);
    const needleAng = Math.PI * 0.78 + (0.18 + valveOpen * 0.74) * Math.PI * 1.44;
    ctx2d.strokeStyle = '#C93B4B';
    ctx2d.lineWidth = 7;
    ctx2d.beginPath();
    ctx2d.moveTo(cx - Math.cos(needleAng) * rad * 0.16, cy - Math.sin(needleAng) * rad * 0.16);
    ctx2d.lineTo(cx + Math.cos(needleAng) * rad * 0.68, cy + Math.sin(needleAng) * rad * 0.68);
    ctx2d.stroke();
    ctx2d.fillStyle = '#D4A24C';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rad * 0.13, 0, Math.PI * 2);
    ctx2d.fill();
  }, {
    width: 256, height: 256, clipCircle: true, roughness: 0.28, metalness: 0.05,
    dayEmissive: '#FFF5E0', dayEmissiveIntensity: 0.0,
    nightEmissive: glowHex, nightEmissiveIntensity: 0.55, nightUseAccent: true
  });

  const matPlaqueDecal = makeCanvasDecal('mat_rad_plaque_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#2B241C';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#F2C97D';
    ctx2d.font = 'bold 34px serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('THERMO CAST', w * 0.5, h * 0.38, w - 36);
    ctx2d.font = 'bold 22px sans-serif';
    ctx2d.fillStyle = '#D4A24C';
    ctx2d.fillText('NO. 1928 · 4 BAR', w * 0.5, h * 0.72, w - 36);
  }, { width: 256, height: 128, roughness: 0.30, metalness: 0.38 });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.vintage_cream;
    const gHex = rHex(applied.accentColor, p.glow);
    const vOpen = typeof applied.valveOpen === 'number' ? applied.valveOpen : 0.5;
    if (matByName.mat_rad_body) matByName.mat_rad_body.color.set(p.body);
    if (matByName.mat_rad_trim) matByName.mat_rad_trim.color.set(p.trim);
    if (matByName.mat_rad_brass) matByName.mat_rad_brass.color.set(p.brass);
    if (matByName.mat_rad_copper) matByName.mat_rad_copper.color.set(p.copper);
    if (matByName.mat_rad_wheel) matByName.mat_rad_wheel.color.set(p.wheel);
    if (matByName.mat_rad_shelf) matByName.mat_rad_shelf.color.set(p.shelf);
    if (matByName.mat_rad_glow) {
      matByName.mat_rad_glow.color.set(gHex);
      setDayEmissive(matByName.mat_rad_glow, gHex, vOpen > 0.05 ? 0.14 * vOpen : 0.0);
      setNightEmissive(matByName.mat_rad_glow, gHex, vOpen > 0.05 ? 1.25 : 0.25);
    }
    if (matByName.mat_rad_gauge_decal) {
      setDayEmissive(matByName.mat_rad_gauge_decal, '#FFF5E0', 0.0);
      setNightEmissive(matByName.mat_rad_gauge_decal, gHex, 0.55);
    }
  });

  // 1. Primary Sculpted 3-Column Cast-Iron Radiator Fins (extruded along X with true through-slots)
  const hD = L.finD * 0.5;
  const hH = L.finH * 0.5;
  const finOuter = [
    [-hD, -hH + 0.028 * S],
    [-hD + 0.022 * S, -hH],
    [hD - 0.022 * S, -hH],
    [hD, -hH + 0.028 * S],
    [hD, hH - 0.028 * S],
    [hD - 0.022 * S, hH],
    [-hD + 0.022 * S, hH],
    [-hD, hH - 0.028 * S]
  ];
  const slotHalfH = hH - 0.095 * S;
  const finHoles = [
    [[-hD + 0.038 * S, -slotHalfH], [-0.016 * S, -slotHalfH], [-0.016 * S, slotHalfH], [-hD + 0.038 * S, slotHalfH]],
    [[0.016 * S, -slotHalfH], [hD - 0.038 * S, -slotHalfH], [hD - 0.038 * S, slotHalfH], [0.016 * S, slotHalfH]]
  ];
  const finGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(finOuter, L.finThick, 0.008 * S, {
    axis: 'x', cornerRadius: 0.014 * S, cornerSegments: 2, bevelSegments: 2, smoothBevel: true, holes: finHoles
  }));
  const collarGeo = makeLatheProfile([
    [0, -0.022 * S], [L.rManifold * 1.18, -0.022 * S], [L.rManifold * 1.24, -0.010 * S],
    [L.rManifold * 1.24, 0.010 * S], [L.rManifold * 1.18, 0.022 * S], [0, 0.022 * S]
  ], 12);

  let heroFinMesh = null;
  const finX0 = -(L.finCount - 1) * L.finPitch * 0.5;
  for (let i = 0; i < L.finCount; i++) {
    const fx = finX0 + i * L.finPitch;
    const fin = makeMesh(`rad_fin_${i + 1}`, finGeo, matBody);
    fin.position.set(fx, L.footH + hH, 0);
    if (i === Math.floor(L.finCount * 0.5)) {
      markNamedPart(fin);
      heroFinMesh = fin;
    }
    animGroup.add(fin);

    if (i < L.finCount - 1) {
      const mx = fx + L.finPitch * 0.5;
      for (const [mTag, my] of [['top', L.manifoldTopY], ['bot', L.manifoldBotY]]) {
        const collar = makeMesh(`rad_collar_${mTag}_${i + 1}`, collarGeo, matTrim);
        collar.rotation.z = -Math.PI * 0.5;
        collar.position.set(mx, my, 0);
        animGroup.add(collar);
      }
    }
  }
  finGeo.dispose();
  collarGeo.dispose();

  // 2. Horizontal Upper & Lower Cast-Iron Manifolds + End Hex Plugs
  const manifoldLen = L.bodyW + 0.036 * S;
  const manifoldGeo = makeLatheProfile([
    [0, -manifoldLen * 0.5], [L.rManifold, -manifoldLen * 0.5],
    [L.rManifold, manifoldLen * 0.5], [0, manifoldLen * 0.5]
  ], 14);
  for (const [mTag, my] of [['top', L.manifoldTopY], ['bot', L.manifoldBotY]]) {
    const man = markNamedPart(makeMesh(`rad_manifold_${mTag}`, manifoldGeo, matBody));
    man.rotation.z = -Math.PI * 0.5;
    man.position.set(0, my, 0);
    animGroup.add(man);
  }
  manifoldGeo.dispose();

  const hexPlugGeo = bakeConvexEdgeHighlight(new THREE.CylinderGeometry(L.rManifold * 0.88, L.rManifold * 0.88, 0.026 * S, 6));
  const plugLeftTop = makeMesh('rad_plug_top_l', hexPlugGeo, matBrass);
  plugLeftTop.rotation.z = -Math.PI * 0.5;
  plugLeftTop.position.set(L.bodyW * 0.5 + 0.020 * S, L.manifoldTopY, 0);
  animGroup.add(plugLeftTop);

  // Air-bleed purge valve on upper-right (-X) manifold end
  const bleedBase = makeMesh('rad_bleed_plug', hexPlugGeo, matBrass);
  bleedBase.rotation.z = Math.PI * 0.5;
  bleedBase.position.set(-(L.bodyW * 0.5 + 0.020 * S), L.manifoldTopY, 0);
  const bleedKeyGeo = makeLatheProfile([
    [0, 0], [0.015 * S, 0], [0.015 * S, 0.016 * S], [0.008 * S, 0.020 * S], [0.008 * S, 0.032 * S], [0, 0.032 * S]
  ], 10);
  const bleedKey = markNamedPart(makeMesh('rad_bleed_valve', bleedKeyGeo, matBrass));
  bleedKey.rotation.z = Math.PI * 0.5;
  bleedKey.position.set(-(L.bodyW * 0.5 + 0.028 * S), L.manifoldTopY, 0);
  animGroup.add(bleedBase, bleedKey);
  hexPlugGeo.dispose();
  bleedKeyGeo.dispose();

  // 3. Recessed Radiant Heat Core Rod (Localized Night Glow inside Fin Spine)
  const glowRodGeo = new THREE.CylinderGeometry(0.011 * S, 0.011 * S, Math.max(0.10 * S, L.bodyW - L.finThick * 1.15), 10);
  const glowRod = markNamedPart(makeMesh('rad_heat_core', glowRodGeo, matGlow, false));
  glowRod.rotation.z = -Math.PI * 0.5;
  glowRod.position.set(0, L.footH + L.finH * 0.42, 0);
  animGroup.add(glowRod);
  glowRodGeo.dispose();

  // 4. Sculpted Cast-Iron Arched Feet + Rubber Floor Pads (Zero Floating)
  const footSpanZ = L.finD * 0.5 + 0.018 * S;
  const footPts = [
    [-footSpanZ, 0.008 * S],
    [-footSpanZ + 0.036 * S, 0.008 * S],
    [-0.028 * S, L.footH * 0.58],
    [0.028 * S, L.footH * 0.58],
    [footSpanZ - 0.036 * S, 0.008 * S],
    [footSpanZ, 0.008 * S],
    [footSpanZ - 0.016 * S, L.footH + 0.024 * S],
    [-footSpanZ + 0.016 * S, L.footH + 0.024 * S]
  ];
  const footGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(footPts, L.finThick * 0.92, 0.006 * S, {
    axis: 'x', cornerRadius: 0.008 * S, cornerSegments: 2, bevelSegments: 1, smoothBevel: true
  }));
  const padGeo = makeRoundedBox(L.finThick * 0.88, 0.010 * S, 0.040 * S, 0.004 * S, 1, 2.5);
  const footIndices = L.finCount >= 10 ? [0, Math.floor((L.finCount - 1) * 0.5), L.finCount - 1] : [0, L.finCount - 1];
  for (const [fIdx, fi] of footIndices.entries()) {
    const fx = finX0 + fi * L.finPitch;
    const foot = markNamedPart(makeMesh(`rad_foot_${fIdx + 1}`, footGeo, matBody));
    foot.position.set(fx, 0, 0);
    animGroup.add(foot);
    for (const sz of [-1, 1]) {
      const pad = makeMesh(`rad_foot_pad_${fIdx + 1}_${sz > 0 ? 'f' : 'b'}`, padGeo, matTrim);
      pad.position.set(fx, 0.005 * S, sz * (footSpanZ - 0.018 * S));
      animGroup.add(pad);
    }
  }
  footGeo.dispose();
  padGeo.dispose();

  // 5. Left-Side (+X) Brass Supply Valve, Copper Riser & Articulated Handwheel
  const unionNutGeo = bakeConvexEdgeHighlight(new THREE.CylinderGeometry(L.rManifold * 0.92, L.rManifold * 0.92, 0.028 * S, 6));
  const escutcheonGeo = makeLatheProfile([
    [0, 0], [L.rEscutcheon, 0], [L.rEscutcheon, 0.008 * S],
    [L.rPipe * 1.25, 0.022 * S], [L.rPipe * 1.10, 0.026 * S], [0, 0.026 * S]
  ], 14);

  const inletNut = makeMesh('rad_inlet_union_nut', unionNutGeo, matBrass);
  inletNut.rotation.z = -Math.PI * 0.5;
  inletNut.position.set(L.bodyW * 0.5 + 0.030 * S, L.manifoldBotY, 0);
  animGroup.add(inletNut);

  makeStrutBetween('rad_inlet_stub', [L.bodyW * 0.5 + 0.010 * S, L.manifoldBotY, 0], [L.inletX, L.manifoldBotY, 0], L.rPipe * 1.05, matBrass, { parent: animGroup, embed: 0.012 * S });

  const valveBodyGeo = makeLatheProfile([
    [0, -0.036 * S], [L.rPipe * 1.35, -0.036 * S], [L.rPipe * 1.55, -0.014 * S],
    [L.rPipe * 1.55, 0.022 * S], [L.rPipe * 1.28, 0.036 * S], [L.rPipe * 1.05, 0.068 * S],
    [L.rPipe * 0.55, 0.074 * S], [L.rPipe * 0.55, 0.115 * S], [0, 0.115 * S]
  ], 14);
  const valveBody = markNamedPart(makeMesh('rad_supply_valve_body', valveBodyGeo, matBrass));
  valveBody.position.set(L.inletX, L.manifoldBotY, 0);
  animGroup.add(valveBody);
  valveBodyGeo.dispose();

  makeStrutBetween('rad_supply_pipe', [L.inletX, 0.012 * S, 0], [L.inletX, L.manifoldBotY - 0.024 * S, 0], L.rPipe, matCopper, { parent: animGroup, embed: 0.012 * S });
  const escInlet = makeMesh('rad_inlet_escutcheon', escutcheonGeo, matBrass);
  escInlet.position.set(L.inletX, 0, 0);
  animGroup.add(escInlet);

  const valvePivot = markNamedPart(mountPivotAtLocal('valve_wheel_pivot', animGroup, [L.inletX, L.valvePivotY, 0], {
    role: 'rotary_valve',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-360, 360] },
    defaultOpenRatio: valveOpen
  }));
  const valveOff = makeOffsetGroup(valvePivot, 'valve_wheel_offset', { rot: [0, -valveOpen * Math.PI * 1.5, 0] });

  const wheelRimGeo = new THREE.TorusGeometry(L.rWheel, 0.010 * S, 10, 20);
  const wheelRim = markNamedPart(makeMesh('rad_valve_wheel_rim', wheelRimGeo, matWheel));
  wheelRim.rotation.x = Math.PI * 0.5;
  valveOff.add(wheelRim);
  wheelRimGeo.dispose();

  const hubGeo = makeLatheProfile([
    [0, -0.012 * S], [0.015 * S, -0.012 * S], [0.016 * S, 0.010 * S], [0.010 * S, 0.018 * S], [0, 0.018 * S]
  ], 10);
  const wheelHub = makeMesh('rad_valve_wheel_hub', hubGeo, matBrass);
  valveOff.add(wheelHub);
  hubGeo.dispose();

  for (let s = 0; s < 5; s++) {
    const ang = (s / 5) * Math.PI * 2;
    makeStrutBetween(
      `rad_valve_spoke_${s + 1}`,
      [0, 0, 0],
      [Math.cos(ang) * L.rWheel, 0, Math.sin(ang) * L.rWheel],
      0.0055 * S,
      matWheel,
      { parent: valveOff, embed: 0.005 * S }
    );
  }

  // 6. Right-Side (-X) Return Elbow, Copper Pipe & Escutcheon
  const outletNut = makeMesh('rad_outlet_union_nut', unionNutGeo, matBrass);
  outletNut.rotation.z = Math.PI * 0.5;
  outletNut.position.set(-(L.bodyW * 0.5 + 0.028 * S), L.manifoldBotY, 0);
  animGroup.add(outletNut);
  unionNutGeo.dispose();

  makeStrutBetween('rad_outlet_stub', [-(L.bodyW * 0.5 + 0.010 * S), L.manifoldBotY, 0], [L.outletX, L.manifoldBotY, 0], L.rPipe * 1.05, matBrass, { parent: animGroup, embed: 0.012 * S });

  const elbowGeo = makeLatheProfile([
    [0, -0.032 * S], [L.rPipe * 1.30, -0.032 * S], [L.rPipe * 1.48, -0.010 * S],
    [L.rPipe * 1.48, 0.018 * S], [L.rPipe * 1.15, 0.036 * S], [0, 0.036 * S]
  ], 12);
  const returnElbow = markNamedPart(makeMesh('rad_return_elbow', elbowGeo, matBrass));
  returnElbow.position.set(L.outletX, L.manifoldBotY, 0);
  animGroup.add(returnElbow);
  elbowGeo.dispose();

  makeStrutBetween('rad_return_pipe', [L.outletX, 0.012 * S, 0], [L.outletX, L.manifoldBotY - 0.022 * S, 0], L.rPipe, matCopper, { parent: animGroup, embed: 0.012 * S });
  const escOutlet = makeMesh('rad_outlet_escutcheon', escutcheonGeo, matBrass);
  escOutlet.position.set(L.outletX, 0, 0);
  animGroup.add(escOutlet);
  escutcheonGeo.dispose();

  // 7. Front Analog Temperature Gauge & Cast Foundry Plaque
  const gaugeX = finX0 + (L.finCount - 1) * L.finPitch - L.finPitch * 0.5;
  const gaugeY = L.manifoldTopY;
  const gaugeZ = L.finD * 0.5 + 0.022 * S;
  makeStrutBetween('rad_gauge_stem', [gaugeX, gaugeY, L.finD * 0.25], [gaugeX, gaugeY, gaugeZ], 0.011 * S, matBrass, { parent: animGroup, embed: 0.010 * S });

  const gaugeCaseGeo = makeLatheProfile([
    [0, -0.018 * S], [L.rGauge * 0.94, -0.018 * S], [L.rGauge * 1.06, -0.008 * S],
    [L.rGauge * 1.06, 0.014 * S], [L.rGauge * 0.96, 0.018 * S], [0, 0.018 * S]
  ], 18);
  const gaugeCase = markNamedPart(makeMesh('rad_temp_gauge', gaugeCaseGeo, matBrass));
  gaugeCase.rotation.x = Math.PI * 0.5;
  gaugeCase.position.set(gaugeX, gaugeY, gaugeZ + 0.010 * S);
  animGroup.add(gaugeCase);
  gaugeCaseGeo.dispose();

  mountSurfaceDecal('rad_temp_gauge_face', gaugeCase, matGaugeDecal, [L.rGauge * 1.72, L.rGauge * 1.72], {
    face: '+z', shape: 'circle', surfaceOffset: 0.0035 * S, parent: animGroup
  });

  const lensGeo = new THREE.SphereGeometry(L.rGauge * 0.90, 14, 10, 0, Math.PI * 2, 0, Math.PI * 0.42);
  const gaugeLens = makeMesh('rad_temp_gauge_glass', lensGeo, matGlass, false);
  gaugeLens.rotation.x = Math.PI * 0.5;
  gaugeLens.scale.set(1, 0.35, 1);
  gaugeLens.position.set(gaugeX, gaugeY, gaugeZ + 0.026 * S);
  animGroup.add(gaugeLens);
  lensGeo.dispose();

  const plaqueFrameGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.135 * S, 0.062 * S, 0.014 * S, 0.004 * S, 1, 2.6));
  const plaqueFrame = markNamedPart(makeMesh('rad_foundry_plaque', plaqueFrameGeo, matBrass));
  plaqueFrame.position.set(0, L.manifoldBotY + 0.065 * S, L.finD * 0.5 + 0.005 * S);
  animGroup.add(plaqueFrame);
  plaqueFrameGeo.dispose();

  mountSurfaceDecal('rad_foundry_plaque_face', plaqueFrame, matPlaqueDecal, [0.122 * S, 0.052 * S], {
    face: '+z', surfaceOffset: 0.003 * S, parent: animGroup
  });

  // 8. Rear Wall-Stay Standoff Brackets (Back-3/4 Polish)
  const wallPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.082 * S, 0.014 * S, 0.005 * S, 1, 2.6));
  const boltGeo = new THREE.CylinderGeometry(0.006 * S, 0.006 * S, 0.010 * S, 6);
  const rearStayX = Math.max(L.finPitch, L.bodyW * 0.32);
  for (const [bIdx, sx] of [[-1, -1], [1, 1]].entries()) {
    const bx = sx[0] * rearStayX;
    const tag = sx[0] > 0 ? 'l' : 'r';
    makeStrutBetween(`rad_rear_stay_${tag}`, [bx, L.manifoldTopY, -0.01 * S], [bx, L.manifoldTopY, -(L.finD * 0.5 + 0.062 * S)], 0.012 * S, matTrim, { parent: animGroup, embed: 0.014 * S });
    const wallPlate = markNamedPart(makeMesh(`rad_wall_plate_${tag}`, wallPlateGeo, matTrim));
    wallPlate.position.set(bx, L.manifoldTopY, -(L.finD * 0.5 + 0.068 * S));
    animGroup.add(wallPlate);
    for (const sy of [-1, 1]) {
      const bolt = makeMesh(`rad_wall_bolt_${bIdx + 1}_${sy > 0 ? 't' : 'b'}`, boltGeo, matBrass);
      bolt.rotation.x = Math.PI * 0.5;
      bolt.position.set(bx, L.manifoldTopY + sy * 0.025 * S, -(L.finD * 0.5 + 0.075 * S));
      animGroup.add(bolt);
    }
  }
  wallPlateGeo.dispose();
  boltGeo.dispose();

  // 9. Optional Bracketed Marble/Wood Top Shelf (Structure Knob)
  if (hasTopShelf) {
    const shelfGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.shelfW, L.shelfH, L.shelfD, 0.010 * S, 2, 2.4));
    const shelfMesh = markNamedPart(makeMesh('rad_top_shelf', shelfGeo, matShelf));
    shelfMesh.position.set(0, L.shelfY, 0);
    animGroup.add(shelfMesh);
    shelfGeo.dispose();

    const corbelPts = [
      [-L.finD * 0.42, 0],
      [L.finD * 0.42, 0],
      [L.finD * 0.42, 0.022 * S],
      [0.024 * S, 0.022 * S],
      [0.024 * S, -(L.shelfY - L.manifoldTopY - L.shelfH * 0.4)],
      [-0.024 * S, -(L.shelfY - L.manifoldTopY - L.shelfH * 0.4)],
      [-0.024 * S, 0.022 * S],
      [-L.finD * 0.42, 0.022 * S]
    ];
    const corbelGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(corbelPts, 0.022 * S, 0.004 * S, {
      axis: 'x', cornerRadius: 0.005 * S, cornerSegments: 1, bevelSegments: 1
    }));
    const bracketXs = L.finCount >= 10
      ? [-L.bodyW * 0.34, 0, L.bodyW * 0.34]
      : [-L.bodyW * 0.30, L.bodyW * 0.30];
    for (const [kIdx, kx] of bracketXs.entries()) {
      const corbel = markNamedPart(makeMesh(`rad_shelf_bracket_${kIdx + 1}`, corbelGeo, matTrim));
      corbel.position.set(kx, L.shelfY - L.shelfH * 0.5 - 0.016 * S, 0);
      animGroup.add(corbel);
    }
    corbelGeo.dispose();
  }

  // 10. Sockets & Analytical Physics Collider
  addSocket('top_stack', animGroup, [0, L.topStackY, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('pipe_inlet', animGroup, [L.inletX, 0, 0], [0, 0, 0], {
    accepts: ['pipe_port']
  });
  addSocket('pipe_outlet', animGroup, [L.outletX, 0, 0], [0, 0, 0], {
    accepts: ['pipe_port']
  });

  if (heroFinMesh) {
    addAutoCollider(animGroup, {
      name: 'col_radiator_main',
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