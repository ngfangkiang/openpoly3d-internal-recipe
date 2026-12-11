// Asset: office_waste_basket | Pack: office_tech | OpenPoly3D V1.0 Recipe
// Archetype: ergonomic_furniture | Rig: hinge_mechanism | Pivot: bottom-center
// Modern tapered office pedal waste basket with articulated hinged lid, ribbed body, front recycling emblem, rear carry spine, and optional paper debris.

export const meta = {
  id: 'office_waste_basket',
  name: 'Office Waste Basket',
  pack: 'office_tech',
  archetype: 'ergonomic_furniture',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.24,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_container', 'office_fixture', 'customizable_colorway'],
  sceneTags: ['office', 'waste_basket', 'trash_bin', 'recycling', 'furniture', 'workspace', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside hollow waste basket liner for discarded paper, items, or status VFX',
    top_stack: 'Top center of hinged lid for placing small office props when closed'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'studio_graphite',
      options: ['studio_graphite', 'nordic_cream', 'eco_sage']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    binHeight: {
      type: 'number',
      group: 'proportion',
      default: 0.42,
      min: 0.32,
      max: 0.56,
      step: 0.04
    },
    hasPaperDebris: {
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
      max: 1.30,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Studio Graphite Bin',
      values: { colorway: 'studio_graphite', accentColor: '', binHeight: 0.42, hasPaperDebris: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Desk Bin',
      values: { colorway: 'nordic_cream', accentColor: '', binHeight: 0.32, hasPaperDebris: false, openAmount: 0.0, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Tall Office Recycling Bin',
      values: { colorway: 'eco_sage', accentColor: '', binHeight: 0.56, hasPaperDebris: true, openAmount: 0.8, nightMode: false, scale: 1.20 }
    },
    night_or_state: {
      label: 'After-Hours Smart Bin',
      values: { colorway: 'studio_graphite', accentColor: '#00E5FF', binHeight: 0.44, hasPaperDebris: true, openAmount: 0.4, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Clean Empty Cream Bin',
      values: { colorway: 'nordic_cream', accentColor: '#FF9E2C', binHeight: 0.48, hasPaperDebris: false, openAmount: 0.2, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'office_ergonomic_chair',
    'desktop_monitor_stand',
    'office_filing_cabinet',
    'desk_organizer_caddy'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, rand,
    inferSpatialPropRoleProfile,
    makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup,
    makeRoundedBox, makeLatheProfile, makeTaperedTube,
    makeSmoothBlob, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['studio_graphite', 'nordic_cream', 'eco_sage'], 'studio_graphite');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const binHeight = clamp(options.binHeight, 0.32, 0.56, 0.42);
  const hasPaperDebris = options.hasPaperDebris !== undefined ? Boolean(options.hasPaperDebris) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.80, 1.30, 1.0);

  setAppliedOptions({ colorway, accentColor, binHeight, hasPaperDebris, openAmount, nightMode, scale: S });

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id,
    name: meta.name,
    pack: meta.pack,
    archetype: meta.archetype,
    sceneTags: meta.sceneTags,
    colorway
  });

  const PALETTES = {
    studio_graphite: { body: '#454D59', lid: '#525B69', metal: '#B8C4D0', rubber: '#262B33', liner: '#2E343D', plaque: '#2F6FD6', led: '#00E5FF' },
    nordic_cream:    { body: '#E8DFD1', lid: '#F4EDE2', metal: '#D4A24C', rubber: '#4A433C', liner: '#5A524A', plaque: '#3B8C5A', led: '#FF9E2C' },
    eco_sage:        { body: '#5C8A72', lid: '#6E9E84', metal: '#C4CDD6', rubber: '#2C3631', liner: '#33403A', plaque: '#2E6F40', led: '#3FB950' }
  };
  const pal = PALETTES[colorway] || PALETTES.studio_graphite;
  const ledHex = resolveHex(accentColor, pal.led);

  const binH = binHeight * S;
  const rBot = 0.118 * S;
  const rTop = 0.152 * S;
  const baseH = 0.022 * S;
  const bodyBotY = 0.014 * S;
  const lidDomeH = 0.038 * S;
  const lidHingeY = binH + 0.004 * S;
  const lidHingeZ = -(rTop + 0.010 * S);
  const slopeAngle = Math.atan2(rTop - rBot, binH - bodyBotY - 0.020 * S);
  const smooth = clamp(roleProfile.smoothness, 2.2, 2.65, 2.5);

  const L = strictLayout({
    S, binH, rBot, rTop, baseH, bodyBotY, lidDomeH, lidHingeY, lidHingeZ, slopeAngle, smooth
  });

  const matBody = makeMat('mat_bin_body', 'primary_surface', {
    color: pal.body, roughness: 0.44, metalness: 0.14, microKind: 'panel_lines'
  });
  const matLid = makeMat('mat_bin_lid', 'secondary_trim', {
    color: pal.lid, roughness: 0.40, metalness: 0.16
  });
  const matMetal = makeMat('mat_bin_metal', 'metal_hardware', {
    color: pal.metal, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
  });
  const matRubber = makeMat('mat_bin_rubber', 'secondary_trim', {
    color: pal.rubber, roughness: 0.86, metalness: 0.02, microKind: 'rubber'
  });
  const matLiner = makeMat('mat_bin_liner', 'secondary_trim', {
    color: pal.liner, roughness: 0.76, metalness: 0.04
  });
  const matPaperCream = makeMat('mat_bin_paper_cream', 'cloth_accent', {
    color: '#FFF6E5', roughness: 0.88, metalness: 0.01, microKind: 'cloth_fold'
  });
  const matPaperNote = makeMat('mat_bin_paper_note', 'cloth_accent', {
    color: '#FFE07D', roughness: 0.86, metalness: 0.01
  });
  const matPaperBlue = makeMat('mat_bin_paper_blue', 'cloth_accent', {
    color: '#9BC8F5', roughness: 0.84, metalness: 0.02
  });
  const matLed = makeMat('mat_bin_led', 'emissive_core', {
    color: ledHex, roughness: 0.12, metalness: 0.10,
    emissive: ledHex, emissiveIntensity: nightMode ? 1.45 : 0.20,
    dayEmissive: ledHex, dayEmissiveIntensity: 0.20,
    nightEmissive: ledHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.studio_graphite;
    const gHex = rHex(applied.accentColor, p.led);
    if (matByName.mat_bin_body) matByName.mat_bin_body.color.set(p.body);
    if (matByName.mat_bin_lid) matByName.mat_bin_lid.color.set(p.lid);
    if (matByName.mat_bin_metal) matByName.mat_bin_metal.color.set(p.metal);
    if (matByName.mat_bin_rubber) matByName.mat_bin_rubber.color.set(p.rubber);
    if (matByName.mat_bin_liner) matByName.mat_bin_liner.color.set(p.liner);
    if (matByName.mat_bin_led) {
      matByName.mat_bin_led.color.set(gHex);
      setDayEmissive(matByName.mat_bin_led, gHex, 0.20);
      setNightEmissive(matByName.mat_bin_led, gHex, 1.45);
    }
  });

  // Primary hollow double-walled tapered waste basket shell
  const bodyGeo = makeLatheProfile([
    [0, L.bodyBotY],
    [L.rBot - 0.008 * S, L.bodyBotY],
    [L.rBot, L.bodyBotY + 0.010 * S],
    [L.rTop, L.binH - 0.014 * S],
    [L.rTop + 0.009 * S, L.binH - 0.005 * S],
    [L.rTop + 0.006 * S, L.binH],
    [L.rTop - 0.010 * S, L.binH],
    [L.rTop - 0.016 * S, L.binH - 0.012 * S],
    [L.rBot - 0.016 * S, L.bodyBotY + 0.018 * S],
    [0, L.bodyBotY + 0.018 * S]
  ], 24);
  const bodyMesh = markNamedPart(makeMesh('bin_body_shell', bodyGeo, matBody));
  animGroup.add(bodyMesh);
  bodyGeo.dispose();

  // Rubber non-slip floor base ring + 4 leveling feet
  const baseGeo = makeLatheProfile([
    [0, 0],
    [L.rBot + 0.006 * S, 0],
    [L.rBot + 0.009 * S, 0.008 * S],
    [L.rBot + 0.007 * S, L.baseH],
    [0, L.baseH]
  ], 24);
  const baseMesh = markNamedPart(makeMesh('bin_rubber_base', baseGeo, matRubber));
  animGroup.add(baseMesh);
  baseGeo.dispose();

  const footGeo = makeRoundedBox(0.032 * S, 0.010 * S, 0.032 * S, 0.004 * S, 1, L.smooth);
  for (let i = 0; i < 4; i++) {
    const ang = (i + 0.5) * Math.PI * 0.5;
    const foot = makeMesh(`bin_foot_${i + 1}`, footGeo, matRubber);
    foot.position.set(Math.sin(ang) * (L.rBot - 0.014 * S), 0.005 * S, Math.cos(ang) * (L.rBot - 0.014 * S));
    foot.rotation.y = ang;
    animGroup.add(foot);
  }
  footGeo.dispose();

  // Structural metallic collars (top rolled collar + mid accent band + inner liner rim)
  const topCollarGeo = makeLatheProfile([
    [L.rTop - 0.004 * S, L.binH - 0.018 * S],
    [L.rTop + 0.011 * S, L.binH - 0.014 * S],
    [L.rTop + 0.013 * S, L.binH - 0.002 * S],
    [L.rTop - 0.006 * S, L.binH - 0.002 * S]
  ], 24);
  const topCollar = markNamedPart(makeMesh('bin_top_collar', topCollarGeo, matMetal));
  animGroup.add(topCollar);
  topCollarGeo.dispose();

  const midBandY = L.bodyBotY + (L.binH - L.bodyBotY) * 0.28;
  const rMidBand = L.rBot + (L.rTop - L.rBot) * 0.28;
  const midBandGeo = new THREE.TorusGeometry(rMidBand + 0.004 * S, 0.0065 * S, 8, 24);
  const midBand = makeMesh('bin_mid_band', midBandGeo, matMetal);
  midBand.rotation.x = Math.PI * 0.5;
  midBand.position.set(0, midBandY, 0);
  animGroup.add(midBand);
  midBandGeo.dispose();

  const linerRimGeo = new THREE.TorusGeometry(L.rTop - 0.018 * S, 0.007 * S, 8, 24);
  const linerRim = markNamedPart(makeMesh('bin_inner_liner_rim', linerRimGeo, matLiner));
  linerRim.rotation.x = Math.PI * 0.5;
  linerRim.position.set(0, L.binH - 0.016 * S, 0);
  animGroup.add(linerRim);
  linerRimGeo.dispose();

  // 8 vertical fluted exterior ribs (offset 22.5 deg to clear front plaque and rear hinge spine)
  const ribLen = (L.binH - L.bodyBotY) * 0.72;
  const ribMidY = L.bodyBotY + (L.binH - L.bodyBotY) * 0.52;
  const rRibMid = L.rBot + (L.rTop - L.rBot) * 0.52;
  const ribGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.013 * S, ribLen, 0.016 * S, 0.004 * S, 1, L.smooth));
  for (let i = 0; i < 8; i++) {
    const ang = (i + 0.5) * (Math.PI * 0.25);
    const rib = makeMesh(`bin_rib_${i + 1}`, ribGeo, matLid);
    rib.position.set(Math.sin(ang) * (rRibMid - 0.001 * S), ribMidY, Math.cos(ang) * (rRibMid - 0.001 * S));
    rib.rotation.order = 'YXZ';
    rib.rotation.set(L.slopeAngle, ang, 0);
    animGroup.add(rib);
  }
  ribGeo.dispose();

  // Front recycling badge plaque + 256px canvas decal + status LED pill
  const plaqueY = L.binH * 0.64;
  const rAtPlaque = L.rBot + (L.rTop - L.rBot) * ((plaqueY - L.bodyBotY) / (L.binH - L.bodyBotY));
  const plaqueGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.088 * S, 0.088 * S, 0.024 * S, 0.008 * S, 2, L.smooth));
  const plaqueMesh = markNamedPart(makeMesh('bin_front_plaque', plaqueGeo, matMetal));
  plaqueMesh.position.set(0, plaqueY, rAtPlaque + 0.001 * S);
  animGroup.add(plaqueMesh);
  plaqueGeo.dispose();

  const matRecycleDecal = makeCanvasDecal('mat_bin_recycle_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = pal.plaque;
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#FFFFFF';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(12, 12, w - 24, h - 24);
    ctx2d.save();
    ctx2d.translate(w * 0.5, h * 0.43);
    ctx2d.strokeStyle = '#FFFFFF';
    ctx2d.lineWidth = 10;
    ctx2d.lineCap = 'round';
    ctx2d.lineJoin = 'round';
    for (let k = 0; k < 3; k++) {
      ctx2d.save();
      ctx2d.rotate((k * Math.PI * 2) / 3);
      ctx2d.beginPath();
      ctx2d.moveTo(-26, -34);
      ctx2d.lineTo(20, -34);
      ctx2d.lineTo(34, -10);
      ctx2d.stroke();
      ctx2d.beginPath();
      ctx2d.moveTo(10, -48);
      ctx2d.lineTo(24, -34);
      ctx2d.lineTo(10, -20);
      ctx2d.stroke();
      ctx2d.restore();
    }
    ctx2d.restore();
    ctx2d.fillStyle = '#FFFFFF';
    ctx2d.font = 'bold 28px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('PAPER', w * 0.5, h * 0.82, w - 36);
  }, { width: 256, height: 256, roughness: 0.34, metalness: 0.12 });
  mountSurfaceDecal('bin_recycle_decal', plaqueMesh, matRecycleDecal, [0.070 * S, 0.070 * S], {
    face: '+z',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  const ledY = L.binH - 0.036 * S;
  const rAtLed = L.rBot + (L.rTop - L.rBot) * ((ledY - L.bodyBotY) / (L.binH - L.bodyBotY));
  const ledMesh = markNamedPart(makeMesh('bin_status_led', makeRoundedBox(0.034 * S, 0.010 * S, 0.012 * S, 0.004 * S, 1, 2.4), matLed, false));
  ledMesh.position.set(0, ledY, rAtLed + 0.004 * S);
  animGroup.add(ledMesh);

  // Front articulated foot pedal housing + pedal_pivot
  const pedalHousing = markNamedPart(makeMesh('bin_pedal_housing', bakeConvexEdgeHighlight(makeRoundedBox(0.088 * S, 0.044 * S, 0.042 * S, 0.008 * S, 2, L.smooth)), matRubber));
  pedalHousing.position.set(0, 0.022 * S, L.rBot + 0.008 * S);
  animGroup.add(pedalHousing);

  const pedalPivot = markNamedPart(mountPivotAtLocal('pedal_pivot', animGroup, [0, 0.026 * S, L.rBot + 0.014 * S], {
    role: 'foot_pedal',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [0, 18] },
    defaultOpenRatio: openAmount
  }));
  const pedalOffset = makeOffsetGroup(pedalPivot, 'pedal_press_offset', { rot: [openAmount * 0.24, 0, 0] });
  const pedalArm = makeMesh('bin_foot_pedal', bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.014 * S, 0.056 * S, 0.005 * S, 1, L.smooth)), matMetal);
  pedalArm.position.set(0, 0, 0.024 * S);
  const pedalPad = makeMesh('bin_pedal_pad', makeRoundedBox(0.056 * S, 0.008 * S, 0.036 * S, 0.003 * S, 1, L.smooth), matRubber);
  pedalPad.position.set(0, 0.008 * S, 0.030 * S);
  pedalOffset.add(pedalArm, pedalPad);

  // Rear (-Z) hinge linkage spine, carry handle & spec label for 4-view back polish
  const spineH = L.binH - L.baseH * 0.6;
  const spineMesh = markNamedPart(makeMesh('bin_rear_spine', bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, spineH, 0.034 * S, 0.009 * S, 2, L.smooth)), matRubber));
  spineMesh.position.set(0, L.baseH * 0.5 + spineH * 0.5, -(L.rBot + L.rTop) * 0.5 - 0.006 * S);
  spineMesh.rotation.x = -L.slopeAngle;
  animGroup.add(spineMesh);

  const handleY = L.binH * 0.78;
  const rAtHandle = L.rBot + (L.rTop - L.rBot) * ((handleY - L.bodyBotY) / (L.binH - L.bodyBotY));
  const rearHandleGeo = makeTaperedTube([
    [-0.042 * S, handleY, -rAtHandle + 0.008 * S],
    [-0.042 * S, handleY, -rAtHandle - 0.028 * S],
    [0.042 * S, handleY, -rAtHandle - 0.028 * S],
    [0.042 * S, handleY, -rAtHandle + 0.008 * S]
  ], 0.0075 * S, 16, 8);
  const rearHandle = markNamedPart(makeMesh('bin_rear_handle', rearHandleGeo, matMetal));
  animGroup.add(rearHandle);
  rearHandleGeo.dispose();

  // Articulated hinged lid assembly (lid_pivot at upper-rear rim)
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.lidHingeY, L.lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-95, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.42, 0, 0] });

  const knuckleGeo = new THREE.CylinderGeometry(0.011 * S, 0.011 * S, 0.072 * S, 10);
  const hingeKnuckle = makeMesh('bin_hinge_knuckle', knuckleGeo, matMetal);
  hingeKnuckle.rotation.z = Math.PI * 0.5;
  animGroup.add(hingeKnuckle);
  hingeKnuckle.position.set(0, L.lidHingeY, L.lidHingeZ);
  knuckleGeo.dispose();

  const bracketGeo = makeRoundedBox(0.014 * S, 0.022 * S, 0.032 * S, 0.004 * S, 1, L.smooth);
  for (const sgn of [-1, 1]) {
    const br = makeMesh(`bin_hinge_bracket_${sgn > 0 ? 'l' : 'r'}`, bracketGeo, matMetal);
    br.position.set(sgn * 0.026 * S, 0.004 * S, 0.014 * S);
    lidOffset.add(br);
  }
  bracketGeo.dispose();

  const rLid = L.rTop + 0.008 * S;
  const lidDomeGeo = makeLatheProfile([
    [0, -0.004 * S],
    [rLid - 0.006 * S, -0.004 * S],
    [rLid, 0.002 * S],
    [rLid, 0.014 * S],
    [rLid * 0.78, L.lidDomeH * 0.82],
    [rLid * 0.35, L.lidDomeH],
    [0, L.lidDomeH]
  ], 24);
  const lidDome = markNamedPart(makeMesh('bin_lid_dome', lidDomeGeo, matLid));
  lidDome.position.set(0, 0, -L.lidHingeZ);
  lidOffset.add(lidDome);
  lidDomeGeo.dispose();

  const lidRingGeo = new THREE.TorusGeometry(rLid * 0.56, 0.0055 * S, 8, 24);
  const lidRing = makeMesh('bin_lid_ring', lidRingGeo, matMetal);
  lidRing.rotation.x = Math.PI * 0.5;
  lidRing.position.set(0, L.lidDomeH * 0.86, -L.lidHingeZ);
  lidOffset.add(lidRing);
  lidRingGeo.dispose();

  const lidTab = markNamedPart(makeMesh('bin_lid_tab', bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.014 * S, 0.028 * S, 0.005 * S, 1, L.smooth)), matMetal));
  lidTab.position.set(0, 0.006 * S, -L.lidHingeZ + rLid + 0.006 * S);
  lidOffset.add(lidTab);

  // Optional interior crumpled paper debris + rolled document (strictly below closed lid plane)
  if (hasPaperDebris) {
    const paperSpecs = [
      { id: 1, x: -0.036, y: 0.09, z: 0.028, r: 0.040, mat: matPaperCream, seed: 11 },
      { id: 2, x: 0.042, y: 0.11, z: -0.022, r: 0.038, mat: matPaperNote, seed: 23 },
      { id: 3, x: -0.012, y: 0.14, z: -0.042, r: 0.036, mat: matPaperCream, seed: 37 },
      { id: 4, x: 0.016, y: 0.16, z: 0.032, r: 0.035, mat: matPaperBlue, seed: 53 }
    ];
    for (const ps of paperSpecs) {
      const pGeo = makeFaceted(makeSmoothBlob(ps.r * S, {
        wSeg: 8, hSeg: 6, amp: 0.24, freq: 3.6, scaleX: 1.05, scaleY: 0.92, scaleZ: 1.0, seed: ps.seed
      }));
      const pMesh = makeMesh(`bin_paper_ball_${ps.id}`, pGeo, ps.mat);
      pMesh.position.set(ps.x * S, Math.min(ps.y * S, L.binH * 0.58), ps.z * S);
      pMesh.rotation.set(rand() * 2.0, rand() * 3.1, rand() * 1.5);
      animGroup.add(pMesh);
      pGeo.dispose();
    }

    const rollLen = Math.min(L.binH * 0.62, 0.24 * S);
    const rollGeo = makeLatheProfile([
      [0, 0],
      [0.018 * S, 0],
      [0.020 * S, rollLen],
      [0.014 * S, rollLen],
      [0.012 * S, 0.015 * S],
      [0, 0.015 * S]
    ], 12);
    const rolledDoc = markNamedPart(makeMesh('bin_rolled_doc', rollGeo, matPaperCream));
    rolledDoc.position.set(-0.045 * S, 0.06 * S, -0.015 * S);
    rolledDoc.rotation.set(0.18, 0.45, -0.22);
    animGroup.add(rolledDoc);
    rollGeo.dispose();
  }

  addSocket('interior_socket', animGroup, [0, L.binH * 0.46, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', lidOffset, [0, L.lidDomeH, -L.lidHingeZ], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addAutoCollider(animGroup, {
    name: 'col_waste_basket_body',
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