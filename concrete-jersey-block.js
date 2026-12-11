// Asset: concrete_jersey_block | Pack: boundary_fence | OpenPoly3D V1.0 Recipe
// Modular 2.0m F-shape concrete Jersey barrier with interlock hardware, drainage scuppers, hazard plates, and solar beacons.

export const meta = {
  id: 'concrete_jersey_block',
  name: 'Concrete Jersey Block',
  pack: 'boundary_fence',
  archetype: 'modular_2m_kit',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 2.0,
  placement: {
    surface: 'floor',
    clearanceRadius: 1.0,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['modular_2m_snap', 'cover_barrier', 'road_divider', 'night_beacon'],
  sceneTags: ['concrete', 'jersey', 'barrier', 'block', 'roadblock', 'construction', 'boundary', 'modular'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 20, fillRatio: 0.72 },
  socketDescriptions: {
    snap_left: 'Left 2.0m modular grid mating face at x = -1.0m',
    snap_right: 'Right 2.0m modular grid mating face at x = +1.0m',
    top_stack: 'Top crown center mount for traffic cones, signage, or temporary lights'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'highway_concrete',
      options: ['highway_concrete', 'hazard_yellow', 'tactical_slate']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    barrierHeight: {
      type: 'number',
      group: 'proportion',
      default: 0.88,
      min: 0.72,
      max: 1.12,
      step: 0.08
    },
    hasWarningBeacons: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasHazardStripes: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    nightMode: {
      type: 'boolean',
      group: 'state',
      default: false
    }
  },
  presets: {
    default_hero: {
      label: 'Highway Concrete Barrier',
      values: { colorway: 'highway_concrete', accentColor: '', barrierHeight: 0.88, hasWarningBeacons: true, hasHazardStripes: true, nightMode: false }
    },
    compact_min: {
      label: 'Low Bare Concrete Block',
      values: { colorway: 'highway_concrete', accentColor: '', barrierHeight: 0.72, hasWarningBeacons: false, hasHazardStripes: false, nightMode: false }
    },
    grand_max: {
      label: 'Tall Safety Yellow Block',
      values: { colorway: 'hazard_yellow', accentColor: '', barrierHeight: 1.12, hasWarningBeacons: true, hasHazardStripes: true, nightMode: false }
    },
    night_or_state: {
      label: 'Night Tactical Checkpoint',
      values: { colorway: 'tactical_slate', accentColor: '#FF9E2C', barrierHeight: 0.96, hasWarningBeacons: true, hasHazardStripes: true, nightMode: true }
    },
    alt_silhouette: {
      label: 'Reinforced Armored Divider',
      values: { colorway: 'tactical_slate', accentColor: '#00E5FF', barrierHeight: 1.04, hasWarningBeacons: false, hasHazardStripes: true, nightMode: false }
    }
  },
  relatedAssets: [
    'striped_traffic_cone',
    'chainlink_security_fence',
    'steel_road_bollard',
    'portable_warning_sign'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
    makeLatheProfile, bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['highway_concrete', 'hazard_yellow', 'tactical_slate'], 'highway_concrete');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const barrierHeight = clamp(options.barrierHeight, 0.72, 1.12, 0.88);
  const hasWarningBeacons = options.hasWarningBeacons !== undefined ? Boolean(options.hasWarningBeacons) : true;
  const hasHazardStripes = options.hasHazardStripes !== undefined ? Boolean(options.hasHazardStripes) : true;
  const nightMode = Boolean(options.nightMode);

  setAppliedOptions({
    colorway, accentColor, barrierHeight, hasWarningBeacons, hasHazardStripes, nightMode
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
    highway_concrete: { concrete: '#9AA1AA', trim: '#78808A', steel: '#4A525D', rubber: '#2D3239', paint: '#E8832A', beacon: '#FF9E2C' },
    hazard_yellow:    { concrete: '#D9A62E', trim: '#A67C20', steel: '#3A414A', rubber: '#262B31', paint: '#2E343D', beacon: '#FF9E2C' },
    tactical_slate:   { concrete: '#5E6670', trim: '#434A54', steel: '#343B44', rubber: '#22262C', paint: '#586652', beacon: '#00E5FF' }
  };
  const pal = PALETTES[colorway] || PALETTES.highway_concrete;
  const beaconHex = resolveHex(accentColor, pal.beacon);

  const upperDy = barrierHeight - 0.30;
  const upperSlopeAngle = Math.atan2(0.065, upperDy);
  const L = strictLayout({
    blockW: 2.0,
    barrierH: barrierHeight,
    baseHalfD: 0.31,
    toeH: 0.11,
    kneeHalfD: 0.17,
    kneeH: 0.30,
    topHalfD: 0.105,
    upperDy,
    upperSlopeAngle,
    crownH: 0.036,
    scupperX: 0.50,
    liftX: 0.58,
    beaconX: 0.70,
    rLiftLoop: 0.032,
    rBolt: 0.011,
    rDome: 0.044
  });

  const evalUpperZ = (y) => L.kneeHalfD - ((y - L.kneeH) / L.upperDy) * (L.kneeHalfD - L.topHalfD);

  const matConcrete = makeMat('mat_jersey_concrete', 'stone_mineral', {
    color: pal.concrete, roughness: 0.89, metalness: 0.02,
    aoYRange: [0, L.barrierH], weathering: roleProfile.weatheringPreset || 'subtle'
  });
  const matTrim = makeMat('mat_jersey_trim', 'stone_mineral', {
    color: pal.trim, roughness: 0.85, metalness: 0.04,
    aoYRange: [0, L.barrierH], weathering: 'subtle'
  });
  const matSteel = makeMat('mat_jersey_steel', 'metal_hardware', {
    color: pal.steel, roughness: 0.30, metalness: 0.56, hdrMetalness: 0.88
  });
  const matRubber = makeMat('mat_jersey_rubber', 'secondary_trim', {
    color: pal.rubber, roughness: 0.74, metalness: 0.03, microKind: 'rubber'
  });
  const matPaint = makeMat('mat_jersey_paint', 'primary_surface', {
    color: pal.paint, roughness: 0.44, metalness: 0.06
  });
  const matGlass = makeMat('mat_jersey_glass', 'glass_clear', {
    color: '#2B3E52', roughness: 0.12, metalness: 0.18
  });
  const matBeacon = makeMat('mat_jersey_beacon', 'emissive_core', {
    color: beaconHex, roughness: 0.14, metalness: 0.10,
    emissive: beaconHex, emissiveIntensity: nightMode ? 1.45 : 0.16,
    dayEmissive: beaconHex, dayEmissiveIntensity: 0.16,
    nightEmissive: beaconHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.highway_concrete;
    const bHex = rHex(applied.accentColor, p.beacon);
    if (matByName.mat_jersey_concrete) matByName.mat_jersey_concrete.color.set(p.concrete);
    if (matByName.mat_jersey_trim) matByName.mat_jersey_trim.color.set(p.trim);
    if (matByName.mat_jersey_steel) matByName.mat_jersey_steel.color.set(p.steel);
    if (matByName.mat_jersey_rubber) matByName.mat_jersey_rubber.color.set(p.rubber);
    if (matByName.mat_jersey_paint) matByName.mat_jersey_paint.color.set(p.paint);
    if (matByName.mat_jersey_beacon) {
      matByName.mat_jersey_beacon.color.set(bHex);
      setDayEmissive(matByName.mat_jersey_beacon, bHex, 0.16);
      setNightEmissive(matByName.mat_jersey_beacon, bHex, 1.45);
    }
  });

  // 1. Primary F-Shape Concrete Monolith (flat un-beveled x = ±1.000m mating faces)
  const jerseyProfile = [
    [-L.baseHalfD, 0],
    [L.baseHalfD, 0],
    [L.baseHalfD, L.toeH],
    [L.kneeHalfD, L.kneeH],
    [L.topHalfD, L.barrierH],
    [-L.topHalfD, L.barrierH],
    [-L.kneeHalfD, L.kneeH],
    [-L.baseHalfD, L.toeH]
  ];
  const coreGeo = makeBeveledExtrude(jerseyProfile, L.blockW, 0, {
    axis: 'x', cornerRadius: 0.020, cornerSegments: 2, creaseDeg: 42
  });
  const coreMesh = markNamedPart(makeMesh('jersey_core_body', coreGeo, matConcrete));
  animGroup.add(coreMesh);
  coreGeo.dispose();

  // 2. Crown Cap Strip (inset inboard of x = ±1.0m)
  const crownGeo = bakeConvexEdgeHighlight(makeRoundedBox(1.94, L.crownH, L.topHalfD * 2 + 0.012, 0.009, 2, 2.5));
  const crownMesh = markNamedPart(makeMesh('jersey_crown_cap', crownGeo, matTrim));
  crownMesh.position.set(0, L.barrierH + L.crownH * 0.35, 0);
  animGroup.add(crownMesh);
  crownGeo.dispose();

  // 3. Recessed Drainage / Forklift Scuppers + Toe Scuff Guards (Front & Back)
  const scupperGeoF = makeRecessedPanel(0.28, 0.088, 0.036, 0.022, 0.024, 0.006, { face: '+z' });
  const scupperGeoB = makeRecessedPanel(0.28, 0.088, 0.036, 0.022, 0.024, 0.006, { face: '-z' });
  const guardGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.32, 0.064, 0.026, 0.008, 1, 2.6));

  for (const sgnX of [-1, 1]) {
    const tagX = sgnX > 0 ? 'l' : 'r';
    const scupF = markNamedPart(makeMesh(`jersey_scupper_${tagX}_f`, scupperGeoF, matTrim));
    scupF.position.set(sgnX * L.scupperX, 0.052, L.baseHalfD - 0.002);
    const scupB = markNamedPart(makeMesh(`jersey_scupper_${tagX}_b`, scupperGeoB, matTrim));
    scupB.position.set(sgnX * L.scupperX, 0.052, -L.baseHalfD + 0.002);
    animGroup.add(scupF, scupB);

    for (const sgnZ of [-1, 1]) {
      const tagZ = sgnZ > 0 ? 'f' : 'b';
      const guard = makeMesh(`jersey_curb_guard_${tagX}_${tagZ}`, guardGeo, matRubber);
      guard.position.set(sgnX * 0.80, 0.052, sgnZ * (L.baseHalfD + 0.004));
      animGroup.add(guard);
    }
  }
  scupperGeoF.dispose();
  scupperGeoB.dispose();
  guardGeo.dispose();

  // 4. Top Recessed Lifting Pockets + Forged Steel Lifting Eyes
  const pocketGeo = makeRecessedPanel(0.14, 0.032, 0.11, 0.020, 0.020, 0.005, { upAxis: '+y' });
  const loopGeo = new THREE.TorusGeometry(L.rLiftLoop, 0.009, 8, 14);
  for (const sgnX of [-1, 1]) {
    const tagX = sgnX > 0 ? 'l' : 'r';
    const pocket = markNamedPart(makeMesh(`jersey_lift_pocket_${tagX}`, pocketGeo, matTrim));
    pocket.position.set(sgnX * L.liftX, L.barrierH + L.crownH * 0.78, 0);
    const loop = markNamedPart(makeMesh(`jersey_lift_loop_${tagX}`, loopGeo, matSteel));
    loop.position.set(sgnX * L.liftX, L.barrierH + L.crownH * 0.92, 0);
    animGroup.add(pocket, loop);
  }
  pocketGeo.dispose();
  loopGeo.dispose();

  // 5. Side Interlock Coupling Plates + Bolts + Cast Formwork Tie Plugs
  const plateY = L.kneeH + L.upperDy * 0.48;
  const plateZ = evalUpperZ(plateY);
  const interlockGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11, 0.20, 0.024, 0.006, 1, 2.8));
  const boltGeo = new THREE.CylinderGeometry(L.rBolt, L.rBolt, 0.026, 6);
  const tiePlugGeo = new THREE.CylinderGeometry(0.016, 0.020, 0.014, 8);

  for (const sgnZ of [-1, 1]) {
    const tagZ = sgnZ > 0 ? 'f' : 'b';
    for (const sgnX of [-1, 1]) {
      const tagX = sgnX > 0 ? 'l' : 'r';
      const iPlate = markNamedPart(makeMesh(`jersey_interlock_${tagX}_${tagZ}`, interlockGeo, matSteel));
      iPlate.position.set(sgnX * 0.915, plateY, sgnZ * (plateZ + 0.008));
      iPlate.rotation.set(-sgnZ * L.upperSlopeAngle, 0, 0);
      animGroup.add(iPlate);

      for (const [bIdx, by] of [[1, 0.055], [2, -0.055]]) {
        const bolt = makeMesh(`jersey_interlock_bolt_${tagX}_${tagZ}_${bIdx}`, boltGeo, matSteel);
        bolt.position.set(sgnX * 0.915, plateY + by, sgnZ * (plateZ + 0.016 - by * Math.tan(L.upperSlopeAngle)));
        bolt.rotation.set(Math.PI * 0.5 - sgnZ * L.upperSlopeAngle, 0, 0);
        animGroup.add(bolt);
      }
    }

    // 3 formwork tie-rod dimple plugs per face
    const tieY = L.kneeH + L.upperDy * 0.20;
    const tieZ = evalUpperZ(tieY);
    for (const [ti, tx] of [[1, -0.62], [2, 0.0], [3, 0.62]]) {
      const plug = makeMesh(`jersey_form_tie_${tagZ}_${ti}`, tiePlugGeo, matTrim);
      plug.position.set(tx, tieY, sgnZ * (tieZ + 0.002));
      plug.rotation.set(Math.PI * 0.5 - sgnZ * L.upperSlopeAngle, 0, 0);
      animGroup.add(plug);
    }
  }
  interlockGeo.dispose();
  boltGeo.dispose();
  tiePlugGeo.dispose();

  // 6. Retro-Reflective Cat's-Eye Studs (Front & Back Upper Shoulder)
  const reflY = L.barrierH - 0.095;
  const reflZ = evalUpperZ(reflY);
  const reflHousingGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11, 0.044, 0.022, 0.006, 1, 2.6));
  const reflLensGeo = makeRoundedBox(0.082, 0.024, 0.012, 0.004, 1, 2.6);
  for (const sgnZ of [-1, 1]) {
    const tagZ = sgnZ > 0 ? 'f' : 'b';
    for (const sgnX of [-1, 1]) {
      const tagX = sgnX > 0 ? 'l' : 'r';
      const housing = markNamedPart(makeMesh(`jersey_reflector_case_${tagX}_${tagZ}`, reflHousingGeo, matRubber));
      housing.position.set(sgnX * 0.58, reflY, sgnZ * (reflZ + 0.007));
      housing.rotation.set(-sgnZ * L.upperSlopeAngle, 0, 0);
      const lens = makeMesh(`jersey_reflector_lens_${tagX}_${tagZ}`, reflLensGeo, matBeacon, false);
      lens.position.set(sgnX * 0.58, reflY, sgnZ * (reflZ + 0.016));
      lens.rotation.set(-sgnZ * L.upperSlopeAngle, 0, 0);
      animGroup.add(housing, lens);
    }
  }
  reflHousingGeo.dispose();
  reflLensGeo.dispose();

  // 7. Concrete Serial ID Plate + Stencil Decal (Front & Back Lower Center)
  const idPlateGeo = makeRoundedBox(0.36, 0.072, 0.014, 0.004, 1, 2.8);
  const matIdDecal = makeCanvasDecal('mat_jersey_id_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#383E47';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 5;
    ctx2d.strokeRect(6, 6, w - 12, h - 12);
    ctx2d.fillStyle = '#EEF2F6';
    ctx2d.font = 'bold 28px monospace';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('DOT-2M // JB-04', w * 0.5, h * 0.52, w - 28);
  }, { width: 256, height: 64, roughness: 0.55, metalness: 0.15 });

  for (const sgnZ of [-1, 1]) {
    const tagZ = sgnZ > 0 ? 'f' : 'b';
    const idPlate = markNamedPart(makeMesh(`jersey_id_plate_${tagZ}`, idPlateGeo, matSteel));
    idPlate.position.set(0, 0.056, sgnZ * (L.baseHalfD + 0.004));
    animGroup.add(idPlate);
    mountSurfaceDecal(`jersey_id_decal_${tagZ}`, idPlate, matIdDecal, [0.32, 0.056], {
      face: sgnZ > 0 ? '+z' : '-z',
      surfaceOffset: 0.0045,
      parent: animGroup
    });
  }
  idPlateGeo.dispose();

  // 8. Optional Structure: Heavy Hazard Chevron Sign Plates & Steel Corner Bumpers
  if (hasHazardStripes) {
    const hazY = L.kneeH + L.upperDy * 0.50;
    const hazZ = evalUpperZ(hazY);
    const hazPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.84, 0.22, 0.022, 0.007, 1, 2.8));
    const hazRivetGeo = new THREE.SphereGeometry(0.009, 6, 6);
    const cornerBumperGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.18, 0.14, 0.024, 0.008, 1, 2.8));
    const lowerSlopeAngle = Math.atan2(L.baseHalfD - L.kneeHalfD, L.kneeH - L.toeH);

    const matHazardDecal = makeCanvasDecal('mat_jersey_hazard_decal', (ctx2d, w, h) => {
      ctx2d.fillStyle = '#F2B824';
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.fillStyle = '#1E2228';
      const stripeW = 42;
      for (let x = -h; x < w + h; x += stripeW * 2) {
        ctx2d.beginPath();
        ctx2d.moveTo(x, 0);
        ctx2d.lineTo(x + stripeW, 0);
        ctx2d.lineTo(x + stripeW - h * 0.72, h);
        ctx2d.lineTo(x - h * 0.72, h);
        ctx2d.closePath();
        ctx2d.fill();
      }
      ctx2d.fillStyle = '#1E2228';
      ctx2d.fillRect(w * 0.25, h * 0.24, w * 0.50, h * 0.52);
      ctx2d.strokeStyle = '#F2B824';
      ctx2d.lineWidth = 5;
      ctx2d.strokeRect(w * 0.25 + 4, h * 0.24 + 4, w * 0.50 - 8, h * 0.52 - 8);
      ctx2d.fillStyle = '#FFF6E5';
      ctx2d.font = 'bold 40px sans-serif';
      ctx2d.textAlign = 'center';
      ctx2d.textBaseline = 'middle';
      ctx2d.fillText('CAUTION', w * 0.5, h * 0.52, w * 0.44);
    }, { width: 512, height: 144, roughness: 0.46, metalness: 0.08 });

    for (const sgnZ of [-1, 1]) {
      const tagZ = sgnZ > 0 ? 'f' : 'b';
      const hazPlate = markNamedPart(makeMesh(`jersey_hazard_plate_${tagZ}`, hazPlateGeo, matSteel));
      hazPlate.position.set(0, hazY, sgnZ * (hazZ + 0.011));
      hazPlate.rotation.set(-sgnZ * L.upperSlopeAngle, 0, 0);
      animGroup.add(hazPlate);

      mountSurfaceDecal(`jersey_hazard_decal_${tagZ}`, hazPlate, matHazardDecal, [0.78, 0.18], {
        face: sgnZ > 0 ? '+z' : '-z',
        surfaceOffset: 0.0045,
        parent: animGroup
      });

      for (const rx of [-0.39, 0.39]) {
        for (const ry of [-0.085, 0.085]) {
          const riv = makeMesh(`jersey_haz_rivet_${tagZ}_${rx > 0 ? 'l' : 'r'}_${ry > 0 ? 't' : 'b'}`, hazRivetGeo, matSteel);
          riv.position.set(rx, hazY + ry, sgnZ * (hazZ + 0.022 - ry * Math.tan(L.upperSlopeAngle)));
          animGroup.add(riv);
        }
      }

      for (const sgnX of [-1, 1]) {
        const tagX = sgnX > 0 ? 'l' : 'r';
        const bumper = makeMesh(`jersey_corner_bumper_${tagX}_${tagZ}`, cornerBumperGeo, matSteel);
        bumper.position.set(sgnX * 0.87, 0.205, sgnZ * 0.244);
        bumper.rotation.set(-sgnZ * lowerSlopeAngle, 0, 0);
        animGroup.add(bumper);
      }
    }
    hazPlateGeo.dispose();
    hazRivetGeo.dispose();
    cornerBumperGeo.dispose();
  }

  // 9. Optional Structure: Twin Solar Warning Beacons + Center Reflective Delineator
  if (hasWarningBeacons) {
    const topY = L.barrierH + L.crownH * 0.82;
    const flangeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.14, 0.022, 0.14, 0.006, 1, 2.8));
    const housingGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.105, 0.092, 0.105, 0.014, 2, 2.4));
    const solarGeo = makeRoundedBox(0.082, 0.014, 0.056, 0.004, 1, 2.8);
    const domeGeo = makeLatheProfile([
      [0, 0],
      [L.rDome, 0],
      [L.rDome, 0.016],
      [L.rDome * 0.92, 0.048],
      [L.rDome * 0.68, 0.072],
      [L.rDome * 0.34, 0.084],
      [0, 0.088]
    ], 14);
    const cageGeo = new THREE.TorusGeometry(L.rDome + 0.012, 0.0055, 6, 14, Math.PI);

    for (const sgnX of [-1, 1]) {
      const tagX = sgnX > 0 ? 'l' : 'r';
      const bx = sgnX * L.beaconX;
      const flange = markNamedPart(makeMesh(`beacon_flange_${tagX}`, flangeGeo, matSteel));
      flange.position.set(bx, topY + 0.008, 0);
      const housing = markNamedPart(makeMesh(`beacon_housing_${tagX}`, housingGeo, matPaint));
      housing.position.set(bx, topY + 0.060, 0);
      const solar = makeMesh(`beacon_solar_${tagX}`, solarGeo, matGlass);
      solar.position.set(bx, topY + 0.098, -0.058);
      solar.rotation.x = 0.42;
      const dome = markNamedPart(makeMesh(`beacon_dome_${tagX}`, domeGeo, matBeacon, false));
      dome.position.set(bx, topY + 0.102, 0);
      const cage = makeMesh(`beacon_cage_${tagX}`, cageGeo, matSteel);
      cage.position.set(bx, topY + 0.104, 0);
      animGroup.add(flange, housing, solar, dome, cage);
    }
    flangeGeo.dispose();
    housingGeo.dispose();
    solarGeo.dispose();
    domeGeo.dispose();
    cageGeo.dispose();

    // Center flexible reflective delineator paddle
    const bootGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11, 0.036, 0.09, 0.008, 1, 2.6));
    const bootMesh = markNamedPart(makeMesh('delineator_boot', bootGeo, matRubber));
    bootMesh.position.set(0, topY + 0.014, 0);
    const paddleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.095, 0.24, 0.024, 0.008, 1, 2.6));
    const paddleMesh = markNamedPart(makeMesh('delineator_paddle', paddleGeo, matPaint));
    paddleMesh.position.set(0, topY + 0.145, 0);
    animGroup.add(bootMesh, paddleMesh);
    bootGeo.dispose();
    paddleGeo.dispose();

    const matDelineatorDecal = makeCanvasDecal('mat_delineator_decal', (ctx2d, w, h) => {
      ctx2d.fillStyle = '#E8522A';
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.fillStyle = '#FFF6E5';
      for (const yFrac of [0.18, 0.48, 0.78]) {
        ctx2d.fillRect(8, h * yFrac, w - 16, h * 0.14);
      }
    }, { width: 96, height: 224, roughness: 0.35, metalness: 0.05 });

    for (const sgnZ of [-1, 1]) {
      mountSurfaceDecal(`delineator_stripe_${sgnZ > 0 ? 'f' : 'b'}`, paddleMesh, matDelineatorDecal, [0.072, 0.20], {
        face: sgnZ > 0 ? '+z' : '-z',
        surfaceOffset: 0.0045,
        parent: animGroup
      });
    }
  }

  addSocket('snap_left', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], { accepts: ['prop_small'] });
  addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], { accepts: ['prop_small'] });
  addSocket('top_stack', animGroup, [0, L.barrierH + L.crownH * 0.85, 0], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });

  addAutoCollider(coreMesh, {
    name: 'col_jersey_block',
    type: 'box',
    parentNode: animGroup,
    layer: 'architecture'
  });

  return finalizeAsset({
    id: meta.id,
    pack: meta.pack,
    archetype: meta.archetype,
    rigClass: meta.rigClass,
    pivot: meta.pivot,
    shading: meta.shading,
    alignMode: 'locked',
    rigMetrics: {}
  });
}