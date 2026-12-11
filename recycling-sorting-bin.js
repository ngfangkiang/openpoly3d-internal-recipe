// Asset: recycling_sorting_bin | Pack: school_campus | OpenPoly3D V1.0 Recipe
export const meta = {
  id: 'recycling_sorting_bin',
  name: 'Recycling Sorting Bin',
  pack: 'school_campus',
  archetype: 'ergonomic_furniture',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.78,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_container', 'sorting_station', 'customizable_colorway'],
  sceneTags: ['campus', 'recycling', 'bin', 'sorting', 'eco', 'public_fixture', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Primary sorting chamber cavity for deposited recyclables or VFX status',
    top_stack: 'Top center of primary hinged sorting lid for small props or pickups',
    slot_1: 'Bay 1 (Paper) drop chute target anchor',
    slot_2: 'Bay 2 (Plastic) drop chute target anchor',
    slot_3: 'Bay 3 (Organic) drop chute target anchor'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'eco_campus',
      options: ['eco_campus', 'civic_slate', 'warm_woodland']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    binCount: {
      type: 'number',
      group: 'structure',
      default: 3,
      min: 2,
      max: 3,
      step: 1
    },
    hasBackboard: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    openAmount: {
      type: 'number',
      group: 'state',
      default: 0.0,
      min: 0.0,
      max: 1.0,
      step: 0.2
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
      min: 0.80,
      max: 1.25,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Campus 3-Bay Station',
      values: { colorway: 'eco_campus', accentColor: '', binCount: 3, hasBackboard: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Dual Bin',
      values: { colorway: 'civic_slate', accentColor: '', binCount: 2, hasBackboard: false, openAmount: 0.0, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Open Woodland Station',
      values: { colorway: 'warm_woodland', accentColor: '', binCount: 3, hasBackboard: true, openAmount: 0.7, nightMode: false, scale: 1.20 }
    },
    night_or_state: {
      label: 'Night LED Eco Hub',
      values: { colorway: 'civic_slate', accentColor: '#00E5FF', binCount: 3, hasBackboard: true, openAmount: 0.4, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Dual Signboard Unit',
      values: { colorway: 'eco_campus', accentColor: '#3FB950', binCount: 2, hasBackboard: true, openAmount: 0.5, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'campus_drinking_fountain',
    'solar_park_bench',
    'campus_bulletin_kiosk',
    'compost_tumbler_drum'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, clampInt, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup,
    makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeStrutBetween,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['eco_campus', 'civic_slate', 'warm_woodland'], 'eco_campus');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const binCount = clampInt(options.binCount, 2, 3, 3);
  const hasBackboard = options.hasBackboard !== undefined ? Boolean(options.hasBackboard) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.80, 1.25, 1.0);

  setAppliedOptions({
    colorway, accentColor, binCount, hasBackboard, openAmount, nightMode, scale: scaleVal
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
    eco_campus:    { body: '#E8EDF2', cheek: '#9C6B3F', metal: '#B8C4D0', dark: '#343B46', rubber: '#272C34', paper: '#2F6FD6', plastic: '#E6A82E', organic: '#3B8C5A', glow: '#3FB950' },
    civic_slate:   { body: '#525964', cheek: '#3A414A', metal: '#C4D0DC', dark: '#262B33', rubber: '#1F2329', paper: '#3584E4', plastic: '#F0B429', organic: '#2E9E60', glow: '#00E5FF' },
    warm_woodland: { body: '#EDE4D3', cheek: '#7A4F2B', metal: '#C9B28A', dark: '#3B332C', rubber: '#2B2622', paper: '#3A78C2', plastic: '#D9942A', organic: '#4B8B46', glow: '#FF9E2C' }
  };
  const pal = PALETTES[colorway] || PALETTES.eco_campus;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const bayW = 0.34 * S;
  const bayGap = 0.028 * S;
  const cheekW = 0.038 * S;
  const cabW = binCount * bayW + (binCount - 1) * bayGap + cheekW * 2;
  const cabD = 0.45 * S;
  const footH = 0.048 * S;
  const plinthH = 0.068 * S;
  const bodyH = 0.68 * S;
  const deckY = footH + plinthH + bodyH;
  const lidH = 0.066 * S;
  const lidD = cabD - 0.056 * S;
  const lidHingeY = deckY + 0.006 * S;
  const lidHingeZ = -cabD * 0.5 + 0.064 * S;
  const backPostZ = -cabD * 0.5 - 0.024 * S;
  const boardH = 0.24 * S;
  const boardY = deckY + 0.30 * S;
  const rFoot = 0.032 * S;
  const rHinge = 0.013 * S;
  const rBar = 0.012 * S;
  const smooth = clamp(roleProfile.smoothness, 2.2, 2.6, 2.42);

  const L = strictLayout({
    S, binCount, hasBackboard,
    bayW, bayGap, cheekW, cabW, cabD,
    footH, plinthH, bodyH, deckY,
    lidH, lidD, lidHingeY, lidHingeZ,
    backPostZ, boardH, boardY,
    rFoot, rHinge, rBar, smooth
  });

  const matBody = makeMat('mat_bin_body', 'primary_surface', {
    color: pal.body, roughness: 0.42, metalness: 0.08, weathering: 'subtle'
  });
  const matCheek = makeMat('mat_bin_cheek', 'wood_natural', {
    color: pal.cheek, roughness: 0.74, metalness: 0.03,
    microKind: colorway === 'civic_slate' ? 'panel_lines' : 'wood'
  });
  const matMetal = makeMat('mat_bin_metal', 'metal_hardware', {
    color: pal.metal, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matDark = makeMat('mat_bin_dark', 'secondary_trim', {
    color: pal.dark, roughness: 0.52, metalness: 0.34, hdrMetalness: 0.65
  });
  const matRubber = makeMat('mat_bin_rubber', 'secondary_trim', {
    color: pal.rubber, roughness: 0.88, metalness: 0.02, microKind: 'rubber'
  });
  const matPaper = makeMat('mat_lid_paper', 'cloth_accent', {
    color: pal.paper, roughness: 0.40, metalness: 0.05
  });
  const matPlastic = makeMat('mat_lid_plastic', 'cloth_accent', {
    color: pal.plastic, roughness: 0.40, metalness: 0.05
  });
  const matOrganic = makeMat('mat_lid_organic', 'cloth_accent', {
    color: pal.organic, roughness: 0.40, metalness: 0.05
  });
  const matGlow = makeMat('mat_bin_glow', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.10,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.20,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.20,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.eco_campus;
    const g = rHex(applied.accentColor, p.glow);
    if (matByName.mat_bin_body) matByName.mat_bin_body.color.set(p.body);
    if (matByName.mat_bin_cheek) matByName.mat_bin_cheek.color.set(p.cheek);
    if (matByName.mat_bin_metal) matByName.mat_bin_metal.color.set(p.metal);
    if (matByName.mat_bin_dark) matByName.mat_bin_dark.color.set(p.dark);
    if (matByName.mat_bin_rubber) matByName.mat_bin_rubber.color.set(p.rubber);
    if (matByName.mat_lid_paper) matByName.mat_lid_paper.color.set(p.paper);
    if (matByName.mat_lid_plastic) matByName.mat_lid_plastic.color.set(p.plastic);
    if (matByName.mat_lid_organic) matByName.mat_lid_organic.color.set(p.organic);
    if (matByName.mat_bin_glow) {
      matByName.mat_bin_glow.color.set(g);
      setDayEmissive(matByName.mat_bin_glow, g, 0.20);
      setNightEmissive(matByName.mat_bin_glow, g, 1.45);
    }
  });

  // Grounded plinth & 4 rubber leveling feet
  const plinthGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.cabW + 0.022 * S, L.plinthH, L.cabD + 0.020 * S, 0.014 * S, 2, L.smooth));
  const plinthMesh = markNamedPart(makeMesh('bin_plinth_base', plinthGeo, matDark));
  plinthMesh.position.set(0, L.footH + L.plinthH * 0.5, 0);
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  const footGeo = makeLatheProfile([
    [0, 0], [L.rFoot, 0], [L.rFoot * 1.04, L.footH * 0.35],
    [L.rFoot * 0.72, L.footH * 0.65], [L.rFoot * 0.62, L.footH + 0.012 * S], [0, L.footH + 0.012 * S]
  ], 10);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const fMesh = makeMesh(`bin_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matRubber);
      fMesh.position.set(sx * (L.cabW * 0.5 - 0.055 * S), 0, sz * (L.cabD * 0.5 - 0.058 * S));
      animGroup.add(fMesh);
    }
  }
  footGeo.dispose();

  // Stylized left/right side cheek panels & rear louvered service panel
  const cheekGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.cheekW, L.bodyH + 0.018 * S, L.cabD + 0.012 * S, 0.014 * S, 2, L.smooth));
  for (const sx of [-1, 1]) {
    const cheek = markNamedPart(makeMesh(`bin_cheek_${sx > 0 ? 'l' : 'r'}`, cheekGeo, matCheek));
    cheek.position.set(sx * (L.cabW * 0.5 - L.cheekW * 0.5), L.footH + L.plinthH + L.bodyH * 0.5, 0);
    animGroup.add(cheek);
  }
  cheekGeo.dispose();

  const rearServiceW = L.cabW - L.cheekW * 2 - 0.024 * S;
  const rearServiceGeo = makeRecessedPanel(rearServiceW, L.bodyH * 0.78, 0.030 * S, 0.032 * S, 0.016 * S, 0.008 * S, { upAxis: '-z' });
  const rearService = markNamedPart(makeMesh('bin_rear_service_panel', rearServiceGeo, matDark));
  rearService.position.set(0, L.footH + L.plinthH + L.bodyH * 0.50, -L.cabD * 0.5 - 0.004 * S);
  animGroup.add(rearService);
  rearServiceGeo.dispose();

  const louverGeo = makeRoundedBox(rearServiceW - 0.11 * S, 0.018 * S, 0.014 * S, 0.005 * S, 1, 2.5);
  for (let lv = 0; lv < 3; lv++) {
    const louver = makeMesh(`bin_rear_louver_${lv + 1}`, louverGeo, matMetal);
    louver.position.set(0, L.footH + L.plinthH + L.bodyH * (0.34 + lv * 0.16), -L.cabD * 0.5 - 0.012 * S);
    louver.rotation.x = 0.24;
    animGroup.add(louver);
  }
  louverGeo.dispose();

  // Side asymmetric accents: left carry rail (+X) & right mini battery caddy (-X)
  const railX = L.cabW * 0.5 + 0.032 * S;
  const railY = L.footH + L.plinthH + L.bodyH * 0.74;
  makeStrutBetween('bin_side_rail_bar', [railX, railY, -L.cabD * 0.28], [railX, railY, L.cabD * 0.28], L.rBar, matMetal, { parent: animGroup, embed: 0.006 * S });
  makeStrutBetween('bin_side_rail_post_f', [L.cabW * 0.5 - 0.010 * S, railY, L.cabD * 0.24], [railX, railY, L.cabD * 0.24], L.rBar * 0.85, matMetal, { parent: animGroup, embed: 0.006 * S });
  makeStrutBetween('bin_side_rail_post_b', [L.cabW * 0.5 - 0.010 * S, railY, -L.cabD * 0.24], [railX, railY, -L.cabD * 0.24], L.rBar * 0.85, matMetal, { parent: animGroup, embed: 0.006 * S });

  const caddyGeo = makeRecessedPanel(0.088 * S, 0.20 * S, 0.15 * S, 0.014 * S, 0.15 * S, 0.008 * S, { upAxis: '+y' });
  const caddy = markNamedPart(makeMesh('bin_battery_caddy', caddyGeo, matPlastic));
  caddy.position.set(-L.cabW * 0.5 - 0.038 * S, L.footH + L.plinthH + L.bodyH * 0.68, 0.03 * S);
  animGroup.add(caddy);
  caddyGeo.dispose();

  // Sorting bay definitions
  const BAYS = [
    { key: 'paper',   label: 'PAPER',   bg: '#2458B0', fg: '#FFFFFF', mat: matPaper,   icon: 'paper' },
    { key: 'plastic', label: 'PLASTIC', bg: '#C98A1A', fg: '#FFFFFF', mat: matPlastic, icon: 'bottle' },
    { key: 'organic', label: 'ORGANIC', bg: '#2C7449', fg: '#FFFFFF', mat: matOrganic, icon: 'leaf' }
  ];

  const bayGeo = makeRecessedPanel(L.bayW, L.bodyH, L.cabD, 0.028 * S, L.bodyH * 0.78, 0.012 * S, { upAxis: '+y' });
  const linerGeo = makeRecessedPanel(L.bayW - 0.068 * S, L.bodyH * 0.16, L.cabD - 0.068 * S, 0.014 * S, L.bodyH * 0.13, 0.004 * S, { upAxis: '+y' });
  const plaqueFrameGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bayW * 0.72, 0.21 * S, 0.018 * S, 0.007 * S, 1, 2.5));
  const lidCapGeo = makeRecessedPanel(L.bayW - 0.014 * S, L.lidH, L.lidD, 0.044 * S, L.lidH * 0.52, 0.014 * S, { upAxis: '+y' });
  const lidRimGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bayW * 0.34, 0.018 * S, 0.030 * S, 0.006 * S, 1, 2.6));
  const hingeBarrelGeo = makeLatheProfile([
    [0, -0.026 * S], [L.rHinge, -0.026 * S], [L.rHinge, 0.026 * S], [0, 0.026 * S]
  ], 10);
  const pedalPadGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.022 * S, 0.068 * S, 0.008 * S, 1, 2.5));
  const ledPipGeo = makeRoundedBox(0.056 * S, 0.014 * S, 0.012 * S, 0.004 * S, 1, 2.4);

  let primaryLidOffset = null;
  let primaryBayX = 0;

  const spanInner = L.binCount * L.bayW + (L.binCount - 1) * L.bayGap;
  for (let i = 0; i < L.binCount; i++) {
    const bay = BAYS[i];
    const bx = -spanInner * 0.5 + L.bayW * 0.5 + i * (L.bayW + L.bayGap);
    if (i === 0) primaryBayX = bx;

    // Hollow upward-opening bin chamber + inner dark liner collar
    const bayMesh = markNamedPart(makeMesh(`bin_chamber_${bay.key}`, bayGeo, matBody));
    bayMesh.position.set(bx, L.footH + L.plinthH + L.bodyH * 0.5, 0);
    animGroup.add(bayMesh);

    const linerMesh = makeMesh(`bin_liner_${bay.key}`, linerGeo, matRubber);
    linerMesh.position.set(bx, L.deckY - L.bodyH * 0.10, 0);
    animGroup.add(linerMesh);

    // Front color-coded icon plaque + CanvasDecal
    const plaque = makeMesh(`bin_plaque_${bay.key}`, plaqueFrameGeo, bay.mat);
    plaque.position.set(bx, L.footH + L.plinthH + L.bodyH * 0.54, L.cabD * 0.5 + 0.008 * S);
    animGroup.add(plaque);

    const matDecal = makeCanvasDecal(`mat_decal_${bay.key}`, (ctx, w, h) => {
      ctx.fillStyle = bay.bg;
      ctx.fillRect(0, 0, w, h);
      ctx.strokeStyle = 'rgba(255,255,255,0.85)';
      ctx.lineWidth = 8;
      ctx.strokeRect(10, 10, w - 20, h - 20);
      ctx.fillStyle = bay.fg;
      if (bay.icon === 'paper') {
        ctx.fillRect(w * 0.34, h * 0.18, w * 0.32, h * 0.42);
        ctx.fillStyle = bay.bg;
        ctx.fillRect(w * 0.40, h * 0.28, w * 0.20, 8);
        ctx.fillRect(w * 0.40, h * 0.38, w * 0.20, 8);
        ctx.fillRect(w * 0.40, h * 0.48, w * 0.14, 8);
      } else if (bay.icon === 'bottle') {
        ctx.fillRect(w * 0.44, h * 0.16, w * 0.12, h * 0.10);
        ctx.beginPath();
        ctx.roundRect(w * 0.37, h * 0.26, w * 0.26, h * 0.34, 14);
        ctx.fill();
      } else {
        ctx.beginPath();
        ctx.ellipse(w * 0.50, h * 0.38, w * 0.18, h * 0.20, -0.35, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = bay.bg;
        ctx.lineWidth = 6;
        ctx.beginPath();
        ctx.moveTo(w * 0.38, h * 0.52);
        ctx.lineTo(w * 0.60, h * 0.26);
        ctx.stroke();
      }
      ctx.fillStyle = bay.fg;
      ctx.font = 'bold 34px sans-serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(bay.label, w * 0.5, h * 0.80, w - 36);
    }, { width: 256, height: 256, roughness: 0.32, metalness: 0.05 });
    mountSurfaceDecal(`bin_icon_${bay.key}`, plaque, matDecal, [L.bayW * 0.62, 0.18 * S], {
      face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup
    });

    // Small glowing status pip on upper front bezel
    const pip = makeMesh(`bin_status_pip_${bay.key}`, ledPipGeo, matGlow, false);
    pip.position.set(bx, L.deckY - 0.036 * S, L.cabD * 0.5 + 0.005 * S);
    animGroup.add(pip);

    // Foot pedal at front plinth
    const pedalPivot = markNamedPart(mountPivotAtLocal(`pedal_${i + 1}_pivot`, animGroup, [bx, L.footH + L.plinthH * 0.42, L.cabD * 0.5 + 0.004 * S], {
      role: 'foot_pedal', kind: 'rigid_pivot', order: 'XYZ', axes: ['x'],
      limitsDeg: { x: [0, 18] }, defaultOpenRatio: openAmount
    }));
    const pedalOff = makeOffsetGroup(pedalPivot, `pedal_${i + 1}_offset`, { rot: [openAmount * 0.24, 0, 0] });
    makeStrutBetween(`pedal_${i + 1}_arm`, [0, 0, -0.018 * S], [0, 0, 0.048 * S], 0.010 * S, matMetal, { parent: pedalOff, embed: 0.004 * S });
    const pad = makeMesh(`pedal_${i + 1}_pad`, pedalPadGeo, matRubber);
    pad.position.set(0, 0.004 * S, 0.068 * S);
    pedalOff.add(pad);

    // Hinged color-coded lid (bay 0 uses canonical 'lid_pivot' for hinge_mechanism)
    const lidPivotName = i === 0 ? 'lid_pivot' : `lid_${i + 1}_pivot`;
    const lidPivot = markNamedPart(mountPivotAtLocal(lidPivotName, animGroup, [bx, L.lidHingeY, L.lidHingeZ], {
      role: 'lid_hinge', kind: 'rigid_pivot', order: 'XYZ', axes: ['x'],
      limitsDeg: { x: [-78, 0] }, defaultOpenRatio: openAmount
    }));
    const lidOff = makeOffsetGroup(lidPivot, i === 0 ? 'lid_open_offset' : `lid_${i + 1}_open_offset`, {
      rot: [-openAmount * 1.22, 0, 0]
    });
    if (i === 0) primaryLidOffset = lidOff;

    const lidCap = markNamedPart(makeMesh(`bin_lid_${bay.key}`, lidCapGeo, bay.mat));
    lidCap.position.set(0, L.lidH * 0.42, L.lidD * 0.5 - 0.012 * S);
    lidOff.add(lidCap);

    const lidHandle = makeMesh(`bin_lid_handle_${bay.key}`, lidRimGeo, matMetal);
    lidHandle.position.set(0, L.lidH * 0.72, L.lidD - 0.014 * S);
    lidOff.add(lidHandle);

    // Rear twin hinge knuckles bridging cabinet deck to lid
    for (const hs of [-1, 1]) {
      const knuckle = makeMesh(`bin_hinge_${bay.key}_${hs > 0 ? 'l' : 'r'}`, hingeBarrelGeo, matMetal);
      knuckle.rotation.z = Math.PI * 0.5;
      knuckle.position.set(bx + hs * (L.bayW * 0.28), L.lidHingeY - 0.004 * S, L.lidHingeZ);
      animGroup.add(knuckle);
    }

    // Drop chute socket for each bay
    addSocket(`slot_${i + 1}`, animGroup, [bx, L.deckY + 0.02 * S, 0.02 * S], [0, 0, 0], {
      accepts: ['pickup', 'prop_small']
    });
  }

  bayGeo.dispose(); linerGeo.dispose(); plaqueFrameGeo.dispose();
  lidCapGeo.dispose(); lidRimGeo.dispose(); hingeBarrelGeo.dispose();
  pedalPadGeo.dispose(); ledPipGeo.dispose();

  // Optional raised sorting-guide backboard (strictly behind lid sweep arc)
  let backboardMesh = null;
  if (L.hasBackboard) {
    const postHalfX = L.cabW * 0.5 - 0.09 * S;
    for (const sx of [-1, 1]) {
      const px = sx * postHalfX;
      makeStrutBetween(`bin_back_post_${sx > 0 ? 'l' : 'r'}`,
        [px, L.footH + L.plinthH + 0.08 * S, L.backPostZ],
        [px, L.boardY + L.boardH * 0.40, L.backPostZ],
        0.018 * S, matMetal, { parent: animGroup, embed: 0.012 * S }
      );
      makeStrutBetween(`bin_back_brace_${sx > 0 ? 'l' : 'r'}`,
        [px, L.deckY - 0.08 * S, -L.cabD * 0.5 + 0.014 * S],
        [px, L.deckY - 0.08 * S, L.backPostZ],
        0.014 * S, matMetal, { parent: animGroup, embed: 0.010 * S }
      );
    }

    const boardGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.cabW - 0.02 * S, L.boardH, 0.036 * S, 0.012 * S, 2, L.smooth));
    backboardMesh = markNamedPart(makeMesh('bin_sorting_backboard', boardGeo, matDark));
    backboardMesh.position.set(0, L.boardY, L.backPostZ + 0.006 * S);
    animGroup.add(backboardMesh);
    boardGeo.dispose();

    const ledStripGeo = makeRoundedBox(L.cabW - 0.14 * S, 0.018 * S, 0.014 * S, 0.005 * S, 1, 2.4);
    const ledStrip = markNamedPart(makeMesh('bin_header_led_strip', ledStripGeo, matGlow, false));
    ledStrip.position.set(0, L.boardY + L.boardH * 0.5 + 0.006 * S, L.backPostZ + 0.012 * S);
    animGroup.add(ledStrip);
    ledStripGeo.dispose();

    const matHeaderDecal = makeCanvasDecal('mat_header_sign_decal', (ctx, w, h) => {
      ctx.fillStyle = '#222831';
      ctx.fillRect(0, 0, w, h);
      ctx.strokeStyle = '#3FB950';
      ctx.lineWidth = 6;
      ctx.strokeRect(8, 8, w - 16, h - 16);
      ctx.fillStyle = '#FFFFFF';
      ctx.font = 'bold 42px sans-serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText('RECYCLE & SORT', w * 0.5, h * 0.46, w - 48);
      const dots = ['#2F6FD6', '#E6A82E', '#3B8C5A'];
      for (let d = 0; d < L.binCount; d++) {
        ctx.fillStyle = dots[d];
        ctx.beginPath();
        ctx.arc(w * (0.38 + d * 0.12), h * 0.78, 10, 0, Math.PI * 2);
        ctx.fill();
      }
    }, { width: 512, height: 128, roughness: 0.30, metalness: 0.06, transparent: false });
    mountSurfaceDecal('bin_header_sign', backboardMesh, matHeaderDecal, [L.cabW - 0.08 * S, L.boardH * 0.78], {
      face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup
    });
  }

  // Standard hinge_mechanism sockets & analytical colliders
  addSocket('interior_socket', animGroup, [primaryBayX, L.footH + L.plinthH + L.bodyH * 0.55, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', primaryLidOffset || animGroup, [0, L.lidH + 0.005 * S, L.lidD * 0.5], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(animGroup, {
    name: 'col_bin_station',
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