// Asset: laser_grid_hazard | Pack: gameplay_trigger | OpenPoly3D V1.0 Recipe
// Industrial sci-fi laser grid barrier with articulated override lever, emitter shutters, and optional overhead cross-beam gantry.

export const meta = {
  id: 'laser_grid_hazard',
  name: 'Laser Grid Hazard',
  pack: 'gameplay_trigger',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 1.15,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'hazard_barrier', 'lever_trigger', 'customizable_colorway'],
  sceneTags: ['scifi', 'laser', 'hazard', 'trap', 'security', 'trigger', 'barrier'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Center of floor threshold between pylons for bait pickups or status VFX',
    top_stack: 'Top center of overhead gantry or left pylon crown for auxiliary beacons or props',
    slot_1: 'Left pylon upper mounting pad for sensors or status VFX',
    slot_2: 'Right pylon upper mounting pad for sensors or status VFX'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'security_red',
      options: ['security_red', 'cyber_cyan', 'biohazard_amber']
    },
    gridWidth: {
      type: 'number',
      group: 'proportion',
      default: 1.8,
      min: 1.4,
      max: 2.4,
      step: 0.2
    },
    beamCount: {
      type: 'integer',
      group: 'structure',
      default: 3,
      min: 2,
      max: 5,
      step: 1
    },
    hasOverheadBridge: {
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
      step: 0.1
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
      label: 'Security Laser Gate',
      values: { colorway: 'security_red', gridWidth: 1.8, beamCount: 3, hasOverheadBridge: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Twin Pylons',
      values: { colorway: 'cyber_cyan', gridWidth: 1.4, beamCount: 2, hasOverheadBridge: false, openAmount: 0.0, nightMode: false, scale: 0.8 }
    },
    grand_max: {
      label: 'Heavy Vault Grid',
      values: { colorway: 'biohazard_amber', gridWidth: 2.4, beamCount: 5, hasOverheadBridge: true, openAmount: 0.2, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Night Lockdown Alert',
      values: { colorway: 'security_red', gridWidth: 1.9, beamCount: 4, hasOverheadBridge: true, openAmount: 0.0, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Disarmed Open Barrier',
      values: { colorway: 'cyber_cyan', gridWidth: 2.0, beamCount: 3, hasOverheadBridge: false, openAmount: 0.85, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'security_keycard_terminal',
    'pressure_plate_trigger',
    'wall_mounted_alarm_beacon',
    'armored_blast_door_frame'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, clampInt, pick, strictLayout, lodSeg,
    inferSpatialPropRoleProfile,
    makeGroup, makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeBeveledExtrude, makeLatheProfile,
    makeTaperedTube, makeStrutBetween, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, registerMaterialEffect, markNamedPart,
    addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['security_red', 'cyber_cyan', 'biohazard_amber'], 'security_red');
  const gridWidth = clamp(options.gridWidth, 1.4, 2.4, 1.8);
  const beamCount = clampInt(options.beamCount, 2, 5, 3);
  const hasOverheadBridge = options.hasOverheadBridge !== undefined ? Boolean(options.hasOverheadBridge) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, gridWidth, beamCount, hasOverheadBridge, openAmount, nightMode, scale: scaleVal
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
    security_red:    { body: '#3D444E', trim: '#E5A93B', metal: '#A5B1C0', brass: '#D4A24C', rubber: '#262B33', beam: '#FF3B6B', ledOk: '#3FB950', stripeBg: '#E8B238', stripeInk: '#1F2329' },
    cyber_cyan:      { body: '#333C4B', trim: '#3D82D8', metal: '#B8C4D0', brass: '#C8A458', rubber: '#222832', beam: '#00E5FF', ledOk: '#3FB950', stripeBg: '#3D82D8', stripeInk: '#161C24' },
    biohazard_amber: { body: '#454846', trim: '#E07A2F', metal: '#9EA7AE', brass: '#D8A84E', rubber: '#2A2B2A', beam: '#FF9E2C', ledOk: '#3FB950', stripeBg: '#E07A2F', stripeInk: '#1E1D1B' }
  };
  const pal = PALETTES[colorway] || PALETTES.security_red;
  const smooth = clamp(roleProfile.smoothness, 2.25, 2.55, 2.4);

  const S = scaleVal;
  const innerSpan = gridWidth * S;
  const pylonW = 0.28 * S;
  const pylonD = 0.34 * S;
  const pylonH = 1.62 * S;
  const plinthW = 0.38 * S;
  const plinthH = 0.14 * S;
  const plinthD = 0.46 * S;
  const sillH = 0.055 * S;
  const sillD = 0.32 * S;
  const pylonX = innerSpan * 0.5 + pylonW * 0.5;
  const totalW = innerSpan + pylonW * 2;
  const pylonTopY = plinthH + pylonH;
  const bridgeH = 0.20 * S;
  const bridgeD = 0.30 * S;
  const bridgeTopY = pylonTopY + bridgeH;
  const beamStartY = plinthH + 0.24 * S;
  const beamEndY = pylonTopY - 0.20 * S;
  const beamHalfSpan = innerSpan * 0.5 - 0.045 * S;
  const vertCount = gridWidth >= 2.0 ? 3 : 2;
  const ctrlW = 0.20 * S;
  const ctrlH = 0.34 * S;
  const ctrlD = 0.22 * S;
  const ctrlX = -pylonX - pylonW * 0.5 - ctrlW * 0.45;
  const ctrlY = plinthH + 0.78 * S;

  const L = strictLayout({
    S, innerSpan, pylonW, pylonD, pylonH, plinthW, plinthH, plinthD,
    sillH, sillD, pylonX, totalW, pylonTopY, bridgeH, bridgeD, bridgeTopY,
    beamStartY, beamEndY, beamHalfSpan, vertCount, beamCount,
    hasOverheadBridge, openAmount, ctrlW, ctrlH, ctrlD, ctrlX, ctrlY
  });

  const matBody = makeMat('mat_hazard_body', 'primary_surface', {
    color: pal.body, roughness: 0.54, metalness: 0.22,
    microTexture: true, microKind: 'panel_lines', weathering: 'subtle'
  });
  const matRubber = makeMat('mat_hazard_rubber', 'secondary_trim', {
    color: pal.rubber, roughness: 0.88, metalness: 0.02,
    microTexture: true, microKind: 'rubber', weathering: 'subtle'
  });
  const matTrim = makeMat('mat_hazard_trim', 'secondary_trim', {
    color: pal.trim, roughness: 0.42, metalness: 0.14, weathering: 'subtle'
  });
  const matMetal = makeMat('mat_hazard_metal', 'metal_hardware', {
    color: pal.metal, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matBrass = makeMat('mat_hazard_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
  });
  const matGlass = makeMat('mat_hazard_glass', 'glass_clear', {
    color: '#A8E4FF', roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.46, depthWrite: false
  });
  const laserDayInt = openAmount >= 0.8 ? 0.18 : 0.62;
  const laserNightInt = openAmount >= 0.8 ? 0.45 : 1.85;
  const matLaser = makeMat('mat_laser_beam', 'emissive_core', {
    color: pal.beam, roughness: 0.12, metalness: 0.06,
    emissive: pal.beam, emissiveIntensity: nightMode ? laserNightInt : laserDayInt,
    dayEmissive: pal.beam, dayEmissiveIntensity: laserDayInt,
    nightEmissive: pal.beam, nightEmissiveIntensity: laserNightInt
  });
  registerMaterialEffect(matLaser, { pulseHz: 2.4, pulseAmpRange: [0.80, 1.15] });

  const statusHex = openAmount >= 0.65 ? pal.ledOk : pal.beam;
  const matStatusLed = makeMat('mat_status_led', 'emissive_core', {
    color: statusHex, roughness: 0.14, metalness: 0.08,
    emissive: statusHex, emissiveIntensity: nightMode ? 1.50 : 0.45,
    dayEmissive: statusHex, dayEmissiveIntensity: 0.45,
    nightEmissive: statusHex, nightEmissiveIntensity: 1.50
  });

  registerStyleUpdater((applied, { matByName, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.security_red;
    const isBypassed = Number(applied.openAmount || 0) >= 0.65;
    const sHex = isBypassed ? p.ledOk : p.beam;
    const dInt = Number(applied.openAmount || 0) >= 0.8 ? 0.18 : 0.62;
    const nInt = Number(applied.openAmount || 0) >= 0.8 ? 0.45 : 1.85;
    if (matByName.mat_hazard_body) matByName.mat_hazard_body.color.set(p.body);
    if (matByName.mat_hazard_rubber) matByName.mat_hazard_rubber.color.set(p.rubber);
    if (matByName.mat_hazard_trim) matByName.mat_hazard_trim.color.set(p.trim);
    if (matByName.mat_hazard_metal) matByName.mat_hazard_metal.color.set(p.metal);
    if (matByName.mat_hazard_brass) matByName.mat_hazard_brass.color.set(p.brass);
    if (matByName.mat_laser_beam) {
      matByName.mat_laser_beam.color.set(p.beam);
      setDayEmissive(matByName.mat_laser_beam, p.beam, dInt);
      setNightEmissive(matByName.mat_laser_beam, p.beam, nInt);
    }
    if (matByName.mat_status_led) {
      matByName.mat_status_led.color.set(sHex);
      setDayEmissive(matByName.mat_status_led, sHex, 0.45);
      setNightEmissive(matByName.mat_status_led, sHex, 1.50);
    }
  });

  // Floor Threshold Channel uniting both pylons
  const sillGroup = makeGroup('hazard_floor_assembly');
  animGroup.add(sillGroup);

  const sillGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.innerSpan + 0.08 * S, L.sillH, L.sillD, 0.012 * S, 2, smooth, 0.94));
  const sillMesh = markNamedPart(makeMesh('hazard_floor_sill', sillGeo, matRubber));
  sillMesh.position.set(0, L.sillH * 0.5, 0);
  sillGroup.add(sillMesh);
  sillGeo.dispose();

  const railGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.innerSpan - 0.04 * S, 0.016 * S, 0.042 * S, 0.005 * S, 1, 2.5));
  for (const [rIdx, rz] of [-0.085 * S, 0.085 * S].entries()) {
    const rail = makeMesh(`floor_guard_rail_${rIdx + 1}`, railGeo, matMetal);
    rail.position.set(0, L.sillH + 0.006 * S, rz);
    sillGroup.add(rail);
  }
  railGeo.dispose();

  const matStripeDecal = makeCanvasDecal('mat_hazard_stripe_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = pal.stripeBg;
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = pal.stripeInk;
    const step = 36;
    for (let x = -h; x < w + h; x += step * 2) {
      ctx2d.beginPath();
      ctx2d.moveTo(x, h);
      ctx2d.lineTo(x + step, h);
      ctx2d.lineTo(x + step + h, 0);
      ctx2d.lineTo(x + h, 0);
      ctx2d.closePath();
      ctx2d.fill();
    }
    ctx2d.strokeStyle = pal.stripeInk;
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(3, 3, w - 6, h - 6);
  }, { width: 256, height: 64, roughness: 0.45, metalness: 0.08 });

  const matWarningSign = makeCanvasDecal('mat_hazard_warning_sign', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#1B2028';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = pal.stripeBg;
    ctx2d.lineWidth = 10;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = pal.stripeBg;
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.5, 36);
    ctx2d.lineTo(w * 0.72, 134);
    ctx2d.lineTo(w * 0.28, 134);
    ctx2d.closePath();
    ctx2d.fill();
    ctx2d.fillStyle = '#1B2028';
    ctx2d.font = 'bold 58px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('!', w * 0.5, 100, w * 0.35);
    ctx2d.fillStyle = '#F2F6FA';
    ctx2d.font = 'bold 28px sans-serif';
    ctx2d.fillText('LASER GRID', w * 0.5, 178, w - 44);
    ctx2d.fillStyle = pal.beam;
    ctx2d.font = 'bold 22px sans-serif';
    ctx2d.fillText('HIGH ENERGY', w * 0.5, 214, w - 44);
  }, { width: 256, height: 256, roughness: 0.32, metalness: 0.10 });

  mountSurfaceDecal('floor_hazard_stripe_top', sillMesh, matStripeDecal, [L.innerSpan * 0.78, 0.085 * S], {
    face: '+y',
    surfaceOffset: 0.0045 * S,
    parent: sillGroup
  });

  // Shared Geometries for Left & Right Pylons
  const plinthGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.020 * S, 2, smooth, 0.92));
  const columnGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.pylonW, L.pylonH, L.pylonD, 0.026 * S, 2, smooth, 0.92));
  const capGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.pylonW * 1.06, 0.065 * S, L.pylonD * 1.06, 0.016 * S, 2, smooth, 0.90));
  const finGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, 0.026 * S, 0.065 * S, 0.006 * S, 1, 2.5));
  const cheekPts = [
    [-0.08 * S, -0.45 * S],
    [0.09 * S, -0.36 * S],
    [0.09 * S, 0.36 * S],
    [-0.08 * S, 0.45 * S]
  ];
  const cheekGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(cheekPts, 0.042 * S, 0.009 * S, {
    axis: 'x', cornerRadius: 0.014 * S, bevelSegments: 2
  }));
  const boltGeo = new THREE.CylinderGeometry(0.014 * S, 0.014 * S, 0.018 * S, 6);
  const nozzleGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [0.058 * S, 0],
    [0.058 * S, 0.028 * S],
    [0.044 * S, 0.052 * S],
    [0.036 * S, 0.068 * S],
    [0, 0.068 * S]
  ], lodSeg(14, 10)));
  const lensGeo = new THREE.SphereGeometry(0.026 * S, lodSeg(12, 8), lodSeg(8, 6));
  const irisRingGeo = new THREE.TorusGeometry(0.032 * S, 0.007 * S, 8, lodSeg(14, 10));

  const pylonGroups = [];
  for (const [pIdx, sx] of [1, -1].entries()) {
    const tag = sx > 0 ? 'l' : 'r';
    const px = sx * L.pylonX;
    const pGroup = makeGroup(`pylon_${tag}_assembly`);
    animGroup.add(pGroup);
    pylonGroups.push(pGroup);

    const plinth = markNamedPart(makeMesh(`pylon_${tag}_plinth`, plinthGeo, matRubber));
    plinth.position.set(px, L.plinthH * 0.5, 0);
    pGroup.add(plinth);

    const col = markNamedPart(makeMesh(`pylon_${tag}_column`, columnGeo, matBody));
    col.position.set(px, L.plinthH + L.pylonH * 0.5 - 0.012 * S, 0);
    pGroup.add(col);

    const trimBandGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.pylonW + 0.022 * S, 0.11 * S, L.pylonD + 0.022 * S, 0.014 * S, 2, smooth));
    const lowerBand = makeMesh(`pylon_${tag}_band_bot`, trimBandGeo, matTrim);
    lowerBand.position.set(px, L.plinthH + 0.08 * S, 0);
    pGroup.add(lowerBand);

    const upperBand = makeMesh(`pylon_${tag}_band_top`, trimBandGeo, matTrim);
    upperBand.position.set(px, L.pylonTopY - 0.09 * S, 0);
    pGroup.add(upperBand);
    trimBandGeo.dispose();

    const crown = makeMesh(`pylon_${tag}_crown`, capGeo, matMetal);
    crown.position.set(px, L.pylonTopY + 0.018 * S, 0);
    pGroup.add(crown);

    const cheek = makeMesh(`pylon_${tag}_outer_guard`, cheekGeo, matTrim);
    cheek.position.set(px + sx * (L.pylonW * 0.5 + 0.010 * S), L.plinthH + L.pylonH * 0.52, 0);
    if (sx < 0) cheek.rotation.y = Math.PI;
    pGroup.add(cheek);

    // Rear cooling fins (back_34 detail)
    for (let fi = 0; fi < 4; fi++) {
      const fin = makeMesh(`pylon_${tag}_rear_fin_${fi + 1}`, finGeo, matMetal);
      fin.position.set(px, L.plinthH + 0.42 * S + fi * 0.16 * S, -L.pylonD * 0.5 - 0.022 * S);
      pGroup.add(fin);
    }

    // Rear power conduit curving from upper pylon to plinth
    const conduitPts = [
      [px + sx * 0.05 * S, L.pylonTopY - 0.24 * S, -L.pylonD * 0.5 + 0.015 * S],
      [px + sx * 0.08 * S, L.pylonTopY - 0.36 * S, -L.pylonD * 0.5 - 0.075 * S],
      [px + sx * 0.08 * S, L.plinthH + 0.24 * S, -L.pylonD * 0.5 - 0.075 * S],
      [px + sx * 0.05 * S, L.plinthH * 0.65, -L.plinthD * 0.5 + 0.025 * S]
    ];
    const conduitGeo = makeTaperedTube(conduitPts, 0.022 * S, lodSeg(14, 10), lodSeg(8, 6));
    const conduit = makeMesh(`pylon_${tag}_conduit`, conduitGeo, matBrass);
    pGroup.add(conduit);
    conduitGeo.dispose();

    // Chunky plinth corner bolts
    for (const bx of [-1, 1]) {
      for (const bz of [-1, 1]) {
        const bolt = makeMesh(`pylon_${tag}_bolt_${bx > 0 ? 'l' : 'r'}_${bz > 0 ? 'f' : 'b'}`, boltGeo, matMetal);
        bolt.position.set(px + bx * (L.plinthW * 0.5 - 0.042 * S), L.plinthH + 0.005 * S, bz * (L.plinthD * 0.5 - 0.042 * S));
        pGroup.add(bolt);
      }
    }

    // Front & back decals on pylon columns
    if (pIdx === 0) {
      mountSurfaceDecal('pylon_l_front_sign', col, matWarningSign, [0.18 * S, 0.18 * S], {
        face: '+z',
        offsetUV: [0, 0.04 * S],
        surfaceOffset: 0.0045 * S,
        parent: pGroup
      });
    }
    mountSurfaceDecal(`pylon_${tag}_plinth_stripe`, plinth, matStripeDecal, [L.plinthW * 0.82, 0.055 * S], {
      face: '+z',
      surfaceOffset: 0.0045 * S,
      parent: pGroup
    });

    // Articulated Safety Shutter per Pylon (closes over emitter bay as openAmount -> 1.0)
    const shutterPivot = markNamedPart(mountPivotAtLocal(
      `shutter_${tag}_pivot`,
      pGroup,
      [px - sx * (L.pylonW * 0.5 - 0.015 * S), L.pylonTopY - 0.14 * S, 0],
      {
        role: 'safety_shutter',
        kind: 'rigid_pivot',
        order: 'XYZ',
        axes: ['z'],
        limitsDeg: sx > 0 ? { z: [-65, 0] } : { z: [0, 65] },
        defaultOpenRatio: openAmount
      }
    ));
    const shutterAng = sx > 0 ? -openAmount * 0.95 : openAmount * 0.95;
    const shutterOffset = makeOffsetGroup(shutterPivot, `shutter_${tag}_offset`, { rot: [0, 0, shutterAng] });
    const shutterH = 0.24 * S;
    const shutterGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.032 * S, shutterH, L.pylonD * 0.62, 0.007 * S, 1, 2.5));
    const shutterMesh = makeMesh(`shutter_${tag}_plate`, shutterGeo, matMetal);
    shutterMesh.position.set(-sx * 0.036 * S, -shutterH * 0.45, 0);
    shutterOffset.add(shutterMesh);
    shutterGeo.dispose();

    // Emitter Pods along Inner Face
    for (let bi = 0; bi < L.beamCount; bi++) {
      const t = L.beamCount > 1 ? bi / (L.beamCount - 1) : 0.5;
      const by = L.beamStartY + t * (L.beamEndY - L.beamStartY);
      const innerFaceX = px - sx * (L.pylonW * 0.5 - 0.016 * S);

      const nozzle = makeMesh(`emitter_${tag}_${bi + 1}`, nozzleGeo, matMetal);
      nozzle.position.set(innerFaceX, by, 0);
      nozzle.rotation.z = sx > 0 ? Math.PI * 0.5 : -Math.PI * 0.5;
      pGroup.add(nozzle);

      const iris = makeMesh(`emitter_${tag}_iris_${bi + 1}`, irisRingGeo, matLaser, false);
      iris.position.set(innerFaceX - sx * 0.058 * S, by, 0);
      iris.rotation.y = Math.PI * 0.5;
      pGroup.add(iris);

      const lens = makeMesh(`emitter_${tag}_lens_${bi + 1}`, lensGeo, matGlass, false);
      lens.position.set(innerFaceX - sx * 0.056 * S, by, 0);
      pGroup.add(lens);
    }
  }

  plinthGeo.dispose();
  columnGeo.dispose();
  capGeo.dispose();
  finGeo.dispose();
  cheekGeo.dispose();
  boltGeo.dispose();

  // Horizontal Laser Beams spanning left-to-right emitters
  const rBeam = (openAmount >= 0.85 ? 0.005 : 0.011) * S;
  for (let bi = 0; bi < L.beamCount; bi++) {
    const t = L.beamCount > 1 ? bi / (L.beamCount - 1) : 0.5;
    const by = L.beamStartY + t * (L.beamEndY - L.beamStartY);
    const beamGeo = makeTaperedTube(
      [[-L.beamHalfSpan, by, 0], [L.beamHalfSpan, by, 0]],
      rBeam,
      4,
      lodSeg(8, 6)
    );
    const beamMesh = makeMesh(`laser_beam_h_${bi + 1}`, beamGeo, matLaser, false);
    beamMesh.receiveShadow = false;
    animGroup.add(beamMesh);
    beamGeo.dispose();
  }

  // Hero Asymmetry: Right-Side Security Override Control Box + Articulated Lever
  const ctrlGroup = makeGroup('override_control_assembly');
  animGroup.add(ctrlGroup);

  const ctrlBoxGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.ctrlW, L.ctrlH, L.ctrlD, 0.018 * S, 2, smooth));
  const ctrlBox = markNamedPart(makeMesh('override_control_box', ctrlBoxGeo, matBody));
  ctrlBox.position.set(L.ctrlX, L.ctrlY, 0);
  ctrlGroup.add(ctrlBox);
  ctrlBoxGeo.dispose();

  const statusLedGeo = new THREE.SphereGeometry(0.022 * S, 10, 8);
  const statusLed = makeMesh('override_status_led', statusLedGeo, matStatusLed, false);
  statusLed.position.set(L.ctrlX, L.ctrlY + L.ctrlH * 0.34, L.ctrlD * 0.5 + 0.006 * S);
  ctrlGroup.add(statusLed);
  statusLedGeo.dispose();

  const ledBezelGeo = new THREE.TorusGeometry(0.025 * S, 0.006 * S, 8, 14);
  const ledBezel = makeMesh('override_led_bezel', ledBezelGeo, matMetal);
  ledBezel.position.set(L.ctrlX, L.ctrlY + L.ctrlH * 0.34, L.ctrlD * 0.5 + 0.004 * S);
  ctrlGroup.add(ledBezel);
  ledBezelGeo.dispose();

  mountSurfaceDecal('override_front_panel', ctrlBox, matWarningSign, [L.ctrlW * 0.74, L.ctrlW * 0.74], {
    face: '+z',
    offsetUV: [0, -0.045 * S],
    surfaceOffset: 0.0045 * S,
    parent: ctrlGroup
  });

  // Articulated Override Lever Pivot (Zeroed Rest Pose)
  const leverPivot = markNamedPart(mountPivotAtLocal(
    'lever_pivot',
    ctrlGroup,
    [L.ctrlX - L.ctrlW * 0.5 - 0.008 * S, L.ctrlY, 0],
    {
      role: 'override_lever',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['x'],
      limitsDeg: { x: [0, 95] },
      defaultOpenRatio: openAmount
    }
  ));
  const leverOffset = makeOffsetGroup(leverPivot, 'lever_pull_offset', { rot: [openAmount * 1.42, 0, 0] });

  const hubGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0], [0.042 * S, 0], [0.042 * S, 0.032 * S], [0.028 * S, 0.044 * S], [0, 0.044 * S]
  ], 12));
  const leverHub = makeMesh('lever_hub', hubGeo, matMetal);
  leverHub.rotation.z = Math.PI * 0.5;
  leverOffset.add(leverHub);
  hubGeo.dispose();

  makeStrutBetween('lever_arm', [-0.032 * S, 0, 0], [-0.048 * S, 0.22 * S, 0], [0.013 * S, 0.011 * S], matMetal, {
    embed: 0.012 * S, parent: leverOffset
  });

  const gripGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, -0.055 * S], [0.020 * S, -0.055 * S], [0.024 * S, -0.035 * S],
    [0.024 * S, 0.035 * S], [0.020 * S, 0.055 * S], [0, 0.055 * S]
  ], 12));
  const leverGrip = markNamedPart(makeMesh('lever_handle_grip', gripGeo, matTrim));
  leverGrip.position.set(-0.048 * S, 0.22 * S, 0);
  leverGrip.rotation.z = Math.PI * 0.5;
  leverOffset.add(leverGrip);
  gripGeo.dispose();

  // Optional Overhead Gantry Bridge, Vertical Cross-Beams & Rotary Beacon Core
  let bridgeGroup = null;
  if (L.hasOverheadBridge) {
    bridgeGroup = makeGroup('overhead_bridge_assembly');
    animGroup.add(bridgeGroup);

    const bridgeGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.totalW + 0.04 * S, L.bridgeH, L.bridgeD, 0.022 * S, 2, smooth, 0.96));
    const bridgeMesh = markNamedPart(makeMesh('overhead_bridge_beam', bridgeGeo, matBody));
    bridgeMesh.position.set(0, L.pylonTopY + L.bridgeH * 0.5, 0);
    bridgeGroup.add(bridgeMesh);
    bridgeGeo.dispose();

    const roofTrayGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.innerSpan * 0.84, 0.034 * S, L.bridgeD * 0.58, 0.008 * S, 1, 2.5));
    const roofTray = makeMesh('overhead_cable_tray', roofTrayGeo, matMetal);
    roofTray.position.set(0, L.bridgeTopY + 0.012 * S, 0);
    bridgeGroup.add(roofTray);
    roofTrayGeo.dispose();

    // Diagonal corner gussets bridging pylons to overhead beam
    for (const sx of [-1, 1]) {
      const tag = sx > 0 ? 'l' : 'r';
      makeStrutBetween(
        `bridge_gusset_${tag}`,
        [sx * (L.pylonX - L.pylonW * 0.45), L.pylonTopY - 0.16 * S, 0],
        [sx * (L.pylonX - L.pylonW * 0.45 - 0.18 * S), L.pylonTopY + 0.03 * S, 0],
        0.024 * S,
        matTrim,
        { embed: 0.018 * S, parent: bridgeGroup }
      );
    }

    // Front & Back overhead hazard stripe decals
    mountSurfaceDecal('bridge_front_stripe', bridgeMesh, matStripeDecal, [L.innerSpan * 0.72, 0.068 * S], {
      face: '+z',
      surfaceOffset: 0.0045 * S,
      parent: bridgeGroup
    });
    mountSurfaceDecal('bridge_rear_stripe', bridgeMesh, matStripeDecal, [L.innerSpan * 0.72, 0.068 * S], {
      face: '-z',
      surfaceOffset: 0.0045 * S,
      parent: bridgeGroup
    });

    // Standard Energy Core Node (Rotary Warning Beacon)
    const corePivot = markNamedPart(mountPivotAtLocal(
      'core_pivot',
      bridgeGroup,
      [0, L.bridgeTopY + 0.024 * S, 0],
      {
        role: 'energy_core',
        kind: 'rigid_pivot',
        order: 'XYZ',
        axes: ['y'],
        limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: 24, spinAxis: 'y' }
      }
    ));

    const beaconBaseGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, 0], [0.095 * S, 0], [0.095 * S, 0.032 * S], [0.075 * S, 0.048 * S], [0, 0.048 * S]
    ], lodSeg(14, 10)));
    const beaconBase = makeMesh('beacon_base', beaconBaseGeo, matBrass);
    corePivot.add(beaconBase);
    beaconBaseGeo.dispose();

    const beaconCoreGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.044 * S, 0)));
    const beaconCore = makeMesh('beacon_emitter_core', beaconCoreGeo, matLaser, false);
    beaconCore.position.set(0, 0.092 * S, 0);
    corePivot.add(beaconCore);
    beaconCoreGeo.dispose();

    const beaconDomeGeo = new THREE.SphereGeometry(0.072 * S, lodSeg(14, 10), lodSeg(10, 8), 0, Math.PI * 2, 0, Math.PI * 0.62);
    const beaconDome = makeMesh('beacon_glass_dome', beaconDomeGeo, matGlass, false);
    beaconDome.position.set(0, 0.052 * S, 0);
    corePivot.add(beaconDome);
    beaconDomeGeo.dispose();

    // Vertical Cross-Beams turning the barrier into a full 2D Laser Grid
    for (let vi = 0; vi < L.vertCount; vi++) {
      const u = L.vertCount > 1 ? (vi / (L.vertCount - 1)) - 0.5 : 0;
      const vx = u * L.innerSpan * 0.54;

      const topEmit = makeMesh(`emitter_v_top_${vi + 1}`, nozzleGeo, matMetal);
      topEmit.position.set(vx, L.pylonTopY + 0.016 * S, 0);
      topEmit.rotation.x = Math.PI;
      bridgeGroup.add(topEmit);

      const botRecv = makeMesh(`receiver_v_bot_${vi + 1}`, nozzleGeo, matMetal);
      botRecv.position.set(vx, L.sillH - 0.018 * S, 0);
      bridgeGroup.add(botRecv);

      const vBeamGeo = makeTaperedTube(
        [[vx, L.sillH + 0.038 * S, 0], [vx, L.pylonTopY - 0.038 * S, 0]],
        rBeam * 0.92,
        4,
        lodSeg(8, 6)
      );
      const vBeam = makeMesh(`laser_beam_v_${vi + 1}`, vBeamGeo, matLaser, false);
      vBeam.receiveShadow = false;
      bridgeGroup.add(vBeam);
      vBeamGeo.dispose();
    }
  }

  nozzleGeo.dispose();
  lensGeo.dispose();
  irisRingGeo.dispose();

  // Sockets
  addSocket('interior_socket', animGroup, [0, L.sillH + 0.02 * S, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket(
    'top_stack',
    animGroup,
    [L.hasOverheadBridge ? 0 : L.pylonX, L.hasOverheadBridge ? L.bridgeTopY + 0.14 * S : L.pylonTopY + 0.05 * S, 0],
    [0, 0, 0],
    { accepts: ['prop_small', 'pickup'] }
  );
  addSocket('slot_1', animGroup, [L.pylonX, L.pylonTopY + 0.05 * S, 0], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });
  addSocket('slot_2', animGroup, [-L.pylonX, L.pylonTopY + 0.05 * S, 0], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });

  // Analytical Colliders (3-4 primitives, leaving doorway passable when bypassed)
  addAutoCollider(pylonGroups[0], { name: 'col_pylon_l', type: 'box', parentNode: animGroup, layer: 'prop' });
  addAutoCollider(pylonGroups[1], { name: 'col_pylon_r', type: 'box', parentNode: animGroup, layer: 'prop' });
  addAutoCollider(sillGroup, { name: 'col_floor_sill', type: 'box', parentNode: animGroup, layer: 'prop' });
  if (bridgeGroup) {
    addAutoCollider(bridgeGroup, { name: 'col_overhead_bridge', type: 'box', parentNode: animGroup, layer: 'prop' });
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