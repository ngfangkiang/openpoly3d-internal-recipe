// Asset: gym_foam_roller | Pack: gym_fitness | OpenPoly3D V1.0 Recipe
export const meta = {
  id: 'gym_foam_roller',
  name: 'Gym Foam Roller',
  pack: 'gym_fitness',
  archetype: 'ergonomic_furniture',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.48,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'fitness_recovery', 'rolling_prop', 'customizable_colorway'],
  sceneTags: ['gym', 'fitness', 'foam_roller', 'recovery', 'workout', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Top crown of the foam roller for stacking small gym towels or accessories',
    slot_1: 'Front cradle tray slot for small recovery gear or water bottle'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'obsidian_volt',
      options: ['obsidian_volt', 'cobalt_studio', 'terracotta_zen']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    rollerLength: {
      type: 'number',
      group: 'proportion',
      default: 0.45,
      min: 0.30,
      max: 0.75,
      step: 0.05
    },
    hasCarryStrap: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasStorageCradle: {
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
      label: 'Pro Studio Roller',
      values: { colorway: 'obsidian_volt', accentColor: '', rollerLength: 0.45, hasCarryStrap: true, hasStorageCradle: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Travel Mini Roller',
      values: { colorway: 'cobalt_studio', accentColor: '', rollerLength: 0.30, hasCarryStrap: false, hasStorageCradle: false, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Full-Back Recovery Roller',
      values: { colorway: 'terracotta_zen', accentColor: '', rollerLength: 0.75, hasCarryStrap: true, hasStorageCradle: true, nightMode: false, scale: 1.20 }
    },
    night_or_state: {
      label: 'Night Pulse Vibrating Roller',
      values: { colorway: 'obsidian_volt', accentColor: '#00E5FF', rollerLength: 0.50, hasCarryStrap: true, hasStorageCradle: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Cradled Studio Floor Roller',
      values: { colorway: 'cobalt_studio', accentColor: '#FF9E2C', rollerLength: 0.60, hasCarryStrap: false, hasStorageCradle: true, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'gym_yoga_mat_rolled',
    'gym_kettlebell_set',
    'gym_resistance_band_rack',
    'gym_adjustable_bench'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    mountPivotAtLocal, makeMat, makeMesh, makeRoundedBox, makeBeveledExtrude,
    makeLatheProfile, makeTaperedTube, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal, registerStyleUpdater, markNamedPart,
    addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['obsidian_volt', 'cobalt_studio', 'terracotta_zen'], 'obsidian_volt');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const rollerLength = clamp(options.rollerLength, 0.30, 0.75, 0.45);
  const hasCarryStrap = options.hasCarryStrap !== undefined ? Boolean(options.hasCarryStrap) : true;
  const hasStorageCradle = options.hasStorageCradle !== undefined ? Boolean(options.hasStorageCradle) : true;
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, rollerLength, hasCarryStrap, hasStorageCradle, nightMode, scale: S
  });

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id, name: meta.name, pack: meta.pack,
    archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
  });

  const PALETTES = {
    obsidian_volt:  { foam: '#2B3038', core: '#1D2228', trim: '#9AA6B4', strap: '#383F4B', cradle: '#232830', accent: '#9FE838' },
    cobalt_studio:  { foam: '#265BB8', core: '#1B2840', trim: '#B8C4D0', strap: '#2E3644', cradle: '#252D3A', accent: '#FF5A6E' },
    terracotta_zen: { foam: '#C46347', core: '#4A3128', trim: '#D4A24C', strap: '#5C4438', cradle: '#3B2F2A', accent: '#FFE08A' }
  };
  const pal = PALETTES[colorway] || PALETTES.obsidian_volt;
  const accentHex = resolveHex(accentColor, pal.accent);

  const len = rollerLength * S;
  const halfLen = len * 0.5;
  const rCoreIn = 0.044 * S;
  const rCoreOut = 0.056 * S;
  const rFoam = 0.072 * S;
  const padH = 0.008 * S;
  const rOuterTotal = rFoam + padH;
  const rCapOut = 0.068 * S;
  const footH = 0.012 * S;
  const trayH = 0.024 * S;
  const trayW = len + 0.055 * S;
  const trayD = rOuterTotal * 2.45;
  const chockX = Math.max(halfLen * 0.62, 0.095 * S);
  const rollerCenterY = hasStorageCradle ? (0.038 * S + rOuterTotal) : rOuterTotal;
  const axialRows = rollerLength >= 0.60 ? 3 : 2;
  const radialSlots = 8;

  const L = strictLayout({
    S, len, halfLen, rCoreIn, rCoreOut, rFoam, padH, rOuterTotal, rCapOut,
    footH, trayH, trayW, trayD, chockX, rollerCenterY, axialRows, radialSlots
  });

  const matFoam = makeMat('mat_roller_foam', 'primary_surface', {
    color: pal.foam, roughness: 0.86, metalness: 0.02,
    microTexture: true, microKind: 'rubber', weathering: roleProfile.weatheringPreset
  });
  const matCore = makeMat('mat_roller_core', 'secondary_trim', {
    color: pal.core, roughness: 0.54, metalness: 0.06,
    microTexture: true, microKind: 'knurled_grip'
  });
  const matMetal = makeMat('mat_roller_metal', 'metal_hardware', {
    color: pal.trim, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matStrap = makeMat('mat_roller_strap', 'cloth_accent', {
    color: pal.strap, roughness: 0.88, metalness: 0.01,
    microTexture: true, microKind: 'cloth_fold'
  });
  const matCradle = makeMat('mat_roller_cradle', 'secondary_trim', {
    color: pal.cradle, roughness: 0.64, metalness: 0.04,
    microTexture: true, microKind: 'rubber'
  });
  const matAccent = makeMat('mat_roller_accent', 'emissive_core', {
    color: accentHex, roughness: 0.14, metalness: 0.12,
    emissive: accentHex, emissiveIntensity: nightMode ? 1.45 : 0.22,
    dayEmissive: accentHex, dayEmissiveIntensity: 0.22,
    nightEmissive: accentHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.obsidian_volt;
    const aHex = rHex(applied.accentColor, p.accent);
    if (matByName.mat_roller_foam) matByName.mat_roller_foam.color.set(p.foam);
    if (matByName.mat_roller_core) matByName.mat_roller_core.color.set(p.core);
    if (matByName.mat_roller_metal) matByName.mat_roller_metal.color.set(p.trim);
    if (matByName.mat_roller_strap) matByName.mat_roller_strap.color.set(p.strap);
    if (matByName.mat_roller_cradle) matByName.mat_roller_cradle.color.set(p.cradle);
    if (matByName.mat_roller_accent) {
      matByName.mat_roller_accent.color.set(aHex);
      setDayEmissive(matByName.mat_roller_accent, aHex, 0.22);
      setNightEmissive(matByName.mat_roller_accent, aHex, 1.45);
    }
  });

  const rollerPivot = markNamedPart(mountPivotAtLocal('roller_body_pivot', animGroup, [0, L.rollerCenterY, 0], {
    role: 'roller_spin',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-360, 360] }
  }));

  // Primary: Hollow Rigid Inner Core Tube (aligned along X via rotation.z = -PI/2)
  const coreGeo = makeLatheProfile([
    [L.rCoreIn, -L.halfLen + 0.004 * S],
    [L.rCoreIn + 0.004 * S, -L.halfLen],
    [L.rCoreOut - 0.003 * S, -L.halfLen],
    [L.rCoreOut, -L.halfLen + 0.004 * S],
    [L.rCoreOut, L.halfLen - 0.004 * S],
    [L.rCoreOut - 0.003 * S, L.halfLen],
    [L.rCoreIn + 0.004 * S, L.halfLen],
    [L.rCoreIn, L.halfLen - 0.004 * S],
    [L.rCoreIn, -L.halfLen + 0.004 * S]
  ], 24);
  const coreMesh = markNamedPart(makeMesh('roller_inner_core', coreGeo, matCore));
  coreMesh.rotation.z = -Math.PI * 0.5;
  rollerPivot.add(coreMesh);
  coreGeo.dispose();

  // Primary: High-Density EVA Foam Outer Jacket
  const jacketHalf = L.halfLen - 0.012 * S;
  const foamGeo = makeLatheProfile([
    [L.rCoreOut - 0.003 * S, -jacketHalf],
    [L.rFoam - 0.006 * S, -jacketHalf],
    [L.rFoam, -jacketHalf + 0.008 * S],
    [L.rFoam, jacketHalf - 0.008 * S],
    [L.rFoam - 0.006 * S, jacketHalf],
    [L.rCoreOut - 0.003 * S, jacketHalf],
    [L.rCoreOut - 0.003 * S, -jacketHalf]
  ], 24);
  const foamMesh = markNamedPart(makeMesh('roller_foam_jacket', foamGeo, matFoam));
  foamMesh.rotation.z = -Math.PI * 0.5;
  rollerPivot.add(foamMesh);
  foamGeo.dispose();

  // Secondary: Accent Groove Separator Rings flanking the center trigger-point zone
  const ridgeGeo = makeLatheProfile([
    [L.rFoam - 0.004 * S, -0.009 * S],
    [L.rFoam + 0.004 * S, -0.006 * S],
    [L.rFoam + 0.004 * S, 0.006 * S],
    [L.rFoam - 0.004 * S, 0.009 * S],
    [L.rFoam - 0.004 * S, -0.009 * S]
  ], 24);
  const ridgeOffset = L.halfLen * 0.34;
  for (const [sgn, tag] of [[1, 'l'], [-1, 'r']]) {
    const ridge = makeMesh(`roller_groove_ring_${tag}`, ridgeGeo, matCore);
    ridge.rotation.z = -Math.PI * 0.5;
    ridge.position.set(sgn * ridgeOffset, 0, 0);
    rollerPivot.add(ridge);
  }
  ridgeGeo.dispose();

  // Secondary: Sculpted Trigger-Point Massage Grid Pads (8 radial x 2 or 3 axial zones)
  const padRadialThick = L.padH + 0.006 * S;
  const rPadCenter = L.rFoam + L.padH * 0.5 - 0.003 * S;
  const zoneSpan = (jacketHalf * 1.72) / L.axialRows;
  const padLenX = zoneSpan * 0.72;
  const padArcW = 0.036 * S;
  const padGeoWide = makeRoundedBox(padLenX, padRadialThick, padArcW, 0.0045 * S, 1, 2.35);
  const padGeoThumb = makeRoundedBox(padLenX * 0.68, padRadialThick, padArcW * 0.78, 0.005 * S, 1, 2.25);

  for (let row = 0; row < L.axialRows; row++) {
    const xPos = L.axialRows === 2
      ? (row === 0 ? -zoneSpan * 0.54 : zoneSpan * 0.54)
      : (row - 1) * zoneSpan * 0.94;
    const isCenterRow = L.axialRows === 3 && row === 1;
    for (let slot = 0; slot < L.radialSlots; slot++) {
      const theta = (slot / L.radialSlots) * Math.PI * 2 + (row % 2 === 1 ? Math.PI / L.radialSlots : 0);
      const useThumb = !isCenterRow && (slot % 2 === 1);
      const pad = makeMesh(`roller_grid_pad_${row + 1}_${slot + 1}`, useThumb ? padGeoThumb : padGeoWide, matFoam);
      pad.position.set(xPos, Math.sin(theta) * rPadCenter, Math.cos(theta) * rPadCenter);
      pad.rotation.x = Math.PI * 0.5 - theta;
      rollerPivot.add(pad);
    }
  }
  padGeoWide.dispose();
  padGeoThumb.dispose();

  // Secondary: Anodized End-Cap Bezel Rings & Chunky Radial Hardware Bolts
  const capGeo = makeLatheProfile([
    [L.rCoreIn + 0.002 * S, -0.014 * S],
    [L.rCapOut - 0.004 * S, -0.014 * S],
    [L.rCapOut, -0.008 * S],
    [L.rCapOut, 0.006 * S],
    [L.rCapOut - 0.005 * S, 0.010 * S],
    [L.rCoreIn + 0.005 * S, 0.010 * S],
    [L.rCoreIn + 0.002 * S, 0.004 * S],
    [L.rCoreIn + 0.002 * S, -0.014 * S]
  ], 20);
  const rBolt = 0.0055 * S;
  const boltGeo = new THREE.SphereGeometry(rBolt, 8, 6);
  const rBoltRing = (L.rCoreIn + L.rCapOut) * 0.52;

  for (const [sgn, tag] of [[1, 'l'], [-1, 'r']]) {
    const cap = markNamedPart(makeMesh(`roller_endcap_${tag}`, capGeo, matMetal));
    cap.rotation.z = sgn > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
    cap.position.set(sgn * (L.halfLen - 0.004 * S), 0, 0);
    rollerPivot.add(cap);

    for (let bi = 0; bi < 4; bi++) {
      const ang = (bi * Math.PI) * 0.5 + Math.PI * 0.25;
      const bolt = makeMesh(`roller_end_bolt_${tag}_${bi + 1}`, boltGeo, matCore);
      bolt.position.set(sgn * (L.halfLen + 0.004 * S), Math.sin(ang) * rBoltRing, Math.cos(ang) * rBoltRing);
      rollerPivot.add(bolt);
    }
  }
  capGeo.dispose();
  boltGeo.dispose();

  // Tertiary & Asymmetry: Left (+X) Recessed Vibrating Control Hub + Glowing Status Ring + Dial Decal
  const hubRadius = L.rCoreIn + 0.003 * S;
  const hubGeo = makeLatheProfile([
    [0, -0.022 * S],
    [hubRadius, -0.022 * S],
    [hubRadius, 0.004 * S],
    [hubRadius - 0.004 * S, 0.008 * S],
    [0, 0.008 * S]
  ], 20);
  const hubMesh = markNamedPart(makeMesh('roller_vibe_hub_l', hubGeo, matCore));
  hubMesh.rotation.z = -Math.PI * 0.5;
  hubMesh.position.set(L.halfLen - 0.006 * S, 0, 0);
  rollerPivot.add(hubMesh);
  hubGeo.dispose();

  const ledRingGeo = new THREE.TorusGeometry(L.rCoreIn * 0.80, 0.0042 * S, 8, 20);
  const ledRing = markNamedPart(makeMesh('roller_vibe_led_ring', ledRingGeo, matAccent, false));
  ledRing.rotation.y = Math.PI * 0.5;
  ledRing.position.set(L.halfLen + 0.002 * S, 0, 0);
  rollerPivot.add(ledRing);
  ledRingGeo.dispose();

  const pipGeo = new THREE.SphereGeometry(0.0045 * S, 8, 6);
  for (let pi = -1; pi <= 1; pi++) {
    const pip = makeMesh(`roller_vibe_pip_${pi + 2}`, pipGeo, matAccent, false);
    pip.position.set(L.halfLen + 0.0035 * S, 0.019 * S, pi * 0.011 * S);
    rollerPivot.add(pip);
  }
  pipGeo.dispose();

  const matDialDecal = makeCanvasDecal('mat_roller_dial_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#1B2028';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#9AA6B4';
    ctx2d.lineWidth = 8;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, w * 0.41, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.strokeStyle = accentHex;
    ctx2d.lineWidth = 10;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, w * 0.24, -Math.PI * 0.35, Math.PI * 1.35);
    ctx2d.stroke();
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.5, h * 0.22);
    ctx2d.lineTo(w * 0.5, h * 0.44);
    ctx2d.stroke();
    ctx2d.fillStyle = '#E6EDF3';
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('PULSE', w * 0.5, h * 0.82, w * 0.65);
  }, {
    width: 256, height: 256, roughness: 0.28, metalness: 0.15, clipCircle: true
  });
  mountSurfaceDecal('roller_control_dial', hubMesh, matDialDecal, [L.rCoreIn * 1.48, L.rCoreIn * 1.48], {
    face: '+x',
    shape: 'circle',
    surfaceOffset: 0.003 * S,
    parent: rollerPivot
  });

  // Structure Knob 1: Woven Carry Strap Harness + D-Ring Buckles + Arched Handle Loop
  if (hasCarryStrap) {
    const rStrap = L.rOuterTotal + 0.003 * S;
    const strapLoopPts = [];
    for (let i = 0; i < 16; i++) {
      const a = (i / 16) * Math.PI * 2;
      strapLoopPts.push([0, Math.sin(a) * rStrap, Math.cos(a) * rStrap]);
    }
    const cinchGeo = makeTaperedTube(strapLoopPts, 0.0075 * S, 20, 8, {
      closed: true, profile: 'strap', aspect: 0.42, normalHint: [1, 0, 0]
    });
    const dRingGeo = new THREE.TorusGeometry(0.015 * S, 0.004 * S, 8, 12);
    const claspGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.024 * S, 0.012 * S, 0.028 * S, 0.003 * S, 1, 2.6));

    for (const [sgn, tag] of [[1, 'l'], [-1, 'r']]) {
      const sx = sgn * ridgeOffset;
      const cinch = markNamedPart(makeMesh(`roller_strap_cinch_${tag}`, cinchGeo, matStrap));
      cinch.position.set(sx, 0, 0);
      rollerPivot.add(cinch);

      const dRing = makeMesh(`roller_strap_dring_${tag}`, dRingGeo, matMetal);
      dRing.position.set(sx, rStrap + 0.008 * S, 0);
      rollerPivot.add(dRing);

      const clasp = makeMesh(`roller_strap_clasp_${tag}`, claspGeo, matMetal);
      clasp.position.set(sx, rStrap + 0.001 * S, 0);
      rollerPivot.add(clasp);
    }
    cinchGeo.dispose();
    dRingGeo.dispose();
    claspGeo.dispose();

    const handleArcY = rStrap + 0.056 * S;
    const handlePts = [
      [-ridgeOffset, rStrap + 0.010 * S, 0],
      [-ridgeOffset * 0.62, handleArcY, -0.012 * S],
      [0, handleArcY + 0.012 * S, -0.016 * S],
      [ridgeOffset * 0.62, handleArcY, -0.012 * S],
      [ridgeOffset, rStrap + 0.010 * S, 0]
    ];
    const handleGeo = makeTaperedTube(handlePts, 0.008 * S, 18, 8, {
      profile: 'strap', aspect: 0.45, normalHint: [0, 1, 0]
    });
    const handleMesh = markNamedPart(makeMesh('roller_carry_handle', handleGeo, matStrap));
    rollerPivot.add(handleMesh);
    handleGeo.dispose();

    const gripSleeveGeo = makeRoundedBox(0.11 * S, 0.022 * S, 0.028 * S, 0.008 * S, 2, 2.3);
    const gripSleeve = makeMesh('roller_handle_grip', gripSleeveGeo, matCore);
    gripSleeve.position.set(0, handleArcY + 0.011 * S, -0.015 * S);
    rollerPivot.add(gripSleeve);
    gripSleeveGeo.dispose();
  }

  // Structure Knob 2: Low-Profile Rubberized Floor Storage Cradle + Saddle Chocks + Plaque
  if (hasStorageCradle) {
    const trayGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.trayW, L.trayH, L.trayD, 0.008 * S, 2, 2.5));
    const trayMesh = markNamedPart(makeMesh('cradle_base_tray', trayGeo, matCradle));
    trayMesh.position.set(0, L.footH + L.trayH * 0.5 - 0.004 * S, 0);
    animGroup.add(trayMesh);
    trayGeo.dispose();

    const footGeo = makeRoundedBox(0.045 * S, L.footH, 0.045 * S, 0.005 * S, 1, 2.6);
    for (const sx of [-1, 1]) {
      for (const sz of [-1, 1]) {
        const foot = makeMesh(`cradle_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matCore);
        foot.position.set(sx * (L.trayW * 0.5 - 0.04 * S), L.footH * 0.5, sz * (L.trayD * 0.5 - 0.036 * S));
        animGroup.add(foot);
      }
    }
    footGeo.dispose();

    // Saddle Chock 2D profile in YZ plane extruded along X
    const chockHalfZ = L.rOuterTotal * 1.06;
    const chockBaseY = L.footH + L.trayH - 0.008 * S;
    const chockTopY = L.rollerCenterY - L.rOuterTotal * 0.34;
    const saddleR = L.rOuterTotal + 0.002 * S;
    const chockPts = [[-chockHalfZ, chockBaseY], [chockHalfZ, chockBaseY], [chockHalfZ, chockTopY]];
    const arcSteps = 9;
    for (let i = 0; i <= arcSteps; i++) {
      const a = -0.35 + (i / arcSteps) * (Math.PI + 0.70);
      const cz = Math.cos(a) * saddleR;
      const cy = L.rollerCenterY - Math.sin(a) * saddleR;
      if (Math.abs(cz) <= chockHalfZ * 0.96 && cy <= chockTopY + 0.006 * S) {
        chockPts.push([cz, Math.max(cy, chockBaseY + 0.010 * S)]);
      }
    }
    chockPts.push([-chockHalfZ, chockTopY]);

    const chockGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(chockPts, 0.032 * S, 0.005 * S, {
      axis: 'x', cornerRadius: 0.004 * S, bevelSegments: 1
    }));
    for (const [sgn, tag] of [[1, 'l'], [-1, 'r']]) {
      const chock = markNamedPart(makeMesh(`cradle_saddle_${tag}`, chockGeo, matCradle));
      chock.position.set(sgn * L.chockX, 0, 0);
      animGroup.add(chock);
    }
    chockGeo.dispose();

    const plaqueGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, 0.020 * S, 0.010 * S, 0.003 * S, 1, 2.8));
    const plaqueMesh = markNamedPart(makeMesh('cradle_front_plaque', plaqueGeo, matMetal));
    plaqueMesh.position.set(0, L.footH + L.trayH * 0.5 - 0.004 * S, L.trayD * 0.5 + 0.003 * S);
    animGroup.add(plaqueMesh);
    plaqueGeo.dispose();

    const matPlaqueDecal = makeCanvasDecal('mat_cradle_plaque_decal', (ctx2d, w, h) => {
      ctx2d.fillStyle = '#1E242D';
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.strokeStyle = accentHex;
      ctx2d.lineWidth = 4;
      ctx2d.strokeRect(4, 4, w - 8, h - 8);
      ctx2d.fillStyle = '#F0F6FC';
      ctx2d.font = 'bold 26px sans-serif';
      ctx2d.textAlign = 'center';
      ctx2d.fillText('PRO RECOVERY', w * 0.5, h * 0.68, w - 24);
    }, { width: 256, height: 64, roughness: 0.30, metalness: 0.25 });
    mountSurfaceDecal('cradle_brand_plate', plaqueMesh, matPlaqueDecal, [0.125 * S, 0.015 * S], {
      face: '+z',
      surfaceOffset: 0.0025 * S,
      parent: animGroup
    });

    addSocket('slot_1', animGroup, [0, L.footH + L.trayH - 0.004 * S, L.trayD * 0.36], [0, 0, 0], {
      accepts: ['prop_small', 'pickup']
    });
  }

  addSocket('top_stack', animGroup, [0, L.rollerCenterY + L.rOuterTotal, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(animGroup, {
    name: 'col_roller_body',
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