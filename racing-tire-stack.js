// Asset: racing_tire_stack | Pack: destructible_debris | OpenPoly3D V1.0 Recipe
// Twin stacked motorsport slick tire barrier with steel tie-clamps, impact fascia, LED safety beacon, and leaning spare wheel.
// Rig: static_diorama | Pivot: bottom-center | Align: bottom-only

export const meta = {
  id: 'racing_tire_stack',
  name: 'Racing Tire Stack',
  pack: 'destructible_debris',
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
  affordances: ['placeable_floor', 'destructible_cover', 'trackside_barrier', 'customizable_colorway'],
  sceneTags: ['racing', 'tire', 'barrier', 'motorsport', 'pitlane', 'trackside', 'debris', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Top center of right tire stack for safety cones, tools, or telemetry beacons',
    slot_1: 'Top center of left tire stack for spare gear or pit markers',
    front_entry: 'Front impact zone anchor for skid marks or collision VFX'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'grand_prix_red',
      options: ['grand_prix_red', 'gt_endurance_blue', 'rally_hazard_yellow']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    stackHeight: {
      type: 'number',
      group: 'proportion',
      default: 3,
      min: 2,
      max: 5,
      step: 1
    },
    hasSafetyBarrier: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasLeaningSpare: {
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
      label: 'Grand Prix Chicane Barrier',
      values: { colorway: 'grand_prix_red', accentColor: '', stackHeight: 3, hasSafetyBarrier: true, hasLeaningSpare: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Rally Pair',
      values: { colorway: 'rally_hazard_yellow', accentColor: '', stackHeight: 2, hasSafetyBarrier: false, hasLeaningSpare: false, nightMode: false, scale: 0.8 }
    },
    grand_max: {
      label: 'Tall GT Endurance Wall',
      values: { colorway: 'gt_endurance_blue', accentColor: '', stackHeight: 5, hasSafetyBarrier: true, hasLeaningSpare: true, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Night Pit-Lane Beacon Stack',
      values: { colorway: 'grand_prix_red', accentColor: '#FF9E2C', stackHeight: 4, hasSafetyBarrier: true, hasLeaningSpare: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Open Pit-Box Spare Stack',
      values: { colorway: 'gt_endurance_blue', accentColor: '#00E5FF', stackHeight: 3, hasSafetyBarrier: false, hasLeaningSpare: true, nightMode: false, scale: 1.1 }
    }
  },
  relatedAssets: [
    'pit_lane_traffic_cone',
    'motorsport_curb_segment',
    'hydraulic_floor_jack',
    'racing_fuel_canister'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, clampInt, pick, resolveHex, lodSeg, strictLayout,
    inferSpatialPropRoleProfile,
    makeGroup, makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeLatheProfile, makeBeveledExtrude,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['grand_prix_red', 'gt_endurance_blue', 'rally_hazard_yellow'], 'grand_prix_red');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const stackHeight = clampInt(options.stackHeight, 2, 5, 3);
  const hasSafetyBarrier = options.hasSafetyBarrier !== undefined ? Boolean(options.hasSafetyBarrier) : true;
  const hasLeaningSpare = options.hasLeaningSpare !== undefined ? Boolean(options.hasLeaningSpare) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, stackHeight, hasSafetyBarrier, hasLeaningSpare, nightMode, scale: scaleVal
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
    grand_prix_red:      { paint: '#C93B4B', contrast: '#F2EFE9', rubber: '#2B2F36', iron: '#3A414A', alloy: '#C4CDD6', accent: '#FF9E2C', stripe: '#E63946' },
    gt_endurance_blue:   { paint: '#2F6FD6', contrast: '#EEF3F8', rubber: '#282C33', iron: '#353C46', alloy: '#C8D2DC', accent: '#00E5FF', stripe: '#3B9EFF' },
    rally_hazard_yellow: { paint: '#E0A82E', contrast: '#2E333B', rubber: '#2C3036', iron: '#3D434C', alloy: '#BCC5CE', accent: '#FF6B35', stripe: '#F4C430' }
  };
  const pal = PALETTES[colorway] || PALETTES.grand_prix_red;
  const accentHex = resolveHex(accentColor, pal.accent);

  const S = scaleVal;
  const rTire = 0.34 * S;
  const rBore = 0.19 * S;
  const tireH = 0.245 * S;
  const tireStepY = tireH - 0.004 * S;
  const skidH = 0.032 * S;
  const colOffX = rTire + 0.016 * S;
  const stackTopY = skidH + stackHeight * tireStepY + 0.004 * S;
  const rSpare = 0.31 * S;
  const spareW = 0.215 * S;
  const spareTiltRad = 0.34;
  const spareCenterY = rSpare * Math.cos(spareTiltRad) + (spareW * 0.5) * Math.sin(spareTiltRad);
  const spareCenterX = -(colOffX + rTire) - (spareW * 0.5) * Math.cos(spareTiltRad) - rSpare * Math.sin(spareTiltRad) * 0.42;
  const smooth = roleProfile.smoothness || 2.45;

  const L = strictLayout({
    S, rTire, rBore, tireH, tireStepY, skidH, colOffX, stackTopY,
    rSpare, spareW, spareTiltRad, spareCenterY, spareCenterX, stackHeight, smooth
  });

  const matRubber = makeMat('mat_tire_rubber', 'primary_surface', {
    color: pal.rubber, roughness: 0.88, metalness: 0.02,
    microTexture: true, microKind: 'rubber', weathering: 'subtle'
  });
  const matPaintPrimary = makeMat('mat_tire_paint_primary', 'secondary_trim', {
    color: pal.paint, roughness: 0.54, metalness: 0.04,
    microTexture: true, microKind: 'rubber', weathering: 'subtle'
  });
  const matPaintContrast = makeMat('mat_tire_paint_contrast', 'secondary_trim', {
    color: pal.contrast, roughness: 0.58, metalness: 0.03,
    microTexture: true, microKind: 'rubber', weathering: 'subtle'
  });
  const matIron = makeMat('mat_barrier_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86,
    microTexture: true, microKind: 'metal', weathering: 'subtle'
  });
  const matAlloy = makeMat('mat_wheel_alloy', 'metal_hardware', {
    color: pal.alloy, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
  });
  const matStripe = makeMat('mat_compound_stripe', 'cloth_accent', {
    color: pal.stripe, roughness: 0.44, metalness: 0.06
  });
  const matBeacon = makeMat('mat_tire_beacon', 'emissive_core', {
    color: accentHex, roughness: 0.14, metalness: 0.12,
    emissive: accentHex, emissiveIntensity: nightMode ? 1.65 : 0.22,
    dayEmissive: accentHex, dayEmissiveIntensity: 0.22,
    nightEmissive: accentHex, nightEmissiveIntensity: 1.65,
    nightUseAccent: true
  });
  const matGlass = makeMat('mat_beacon_glass', 'glass_clear', {
    color: '#D8F0FF', roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.36, depthWrite: false
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.grand_prix_red;
    const aHex = rHex(applied.accentColor, p.accent);
    if (matByName.mat_tire_rubber) matByName.mat_tire_rubber.color.set(p.rubber);
    if (matByName.mat_tire_paint_primary) matByName.mat_tire_paint_primary.color.set(p.paint);
    if (matByName.mat_tire_paint_contrast) matByName.mat_tire_paint_contrast.color.set(p.contrast);
    if (matByName.mat_barrier_iron) matByName.mat_barrier_iron.color.set(p.iron);
    if (matByName.mat_wheel_alloy) matByName.mat_wheel_alloy.color.set(p.alloy);
    if (matByName.mat_compound_stripe) matByName.mat_compound_stripe.color.set(p.stripe);
    if (matByName.mat_tire_beacon) {
      matByName.mat_tire_beacon.color.set(aHex);
      setDayEmissive(matByName.mat_tire_beacon, aHex, 0.22);
      setNightEmissive(matByName.mat_tire_beacon, aHex, 1.65);
    }
  });

  const mainCluster = makeGroup('tire_stack_cluster');
  animGroup.add(mainCluster);

  const skidW = L.colOffX * 2 + L.rTire * 1.62;
  const skidD = L.rTire * 1.56;
  const skidGeo = bakeConvexEdgeHighlight(makeRoundedBox(skidW, L.skidH, skidD, 0.010 * S, 2, L.smooth));
  const skidMesh = markNamedPart(makeMesh('barrier_base_skid', skidGeo, matIron));
  skidMesh.position.set(0, L.skidH * 0.5, 0);
  mainCluster.add(skidMesh);
  skidGeo.dispose();

  const lugGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, L.skidH * 1.35, 0.068 * S, 0.008 * S, 1, 2.8));
  const boltHeadGeo = new THREE.CylinderGeometry(0.014 * S, 0.014 * S, 0.016 * S, 6);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const lx = sx * (skidW * 0.5 - 0.045 * S);
      const lz = sz * (skidD * 0.5 - 0.045 * S);
      const lug = makeMesh(`skid_anchor_lug_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, lugGeo, matIron);
      lug.position.set(lx, L.skidH * 0.65, lz);
      mainCluster.add(lug);

      const bolt = makeMesh(`skid_anchor_bolt_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, boltHeadGeo, matAlloy);
      bolt.position.set(lx, L.skidH * 1.32, lz);
      mainCluster.add(bolt);
    }
  }
  lugGeo.dispose();

  const h2 = L.tireH * 0.5;
  const bOut = 0.032 * S;
  const bIn = 0.018 * S;
  const bulge = 0.014 * S;
  const tireProfile = [
    [L.rBore, -h2 + bIn],
    [L.rBore + bIn, -h2],
    [L.rTire - bOut, -h2],
    [L.rTire, -h2 + bOut],
    [L.rTire + bulge, -h2 * 0.34],
    [L.rTire + bulge, h2 * 0.34],
    [L.rTire, h2 - bOut],
    [L.rTire - bOut, h2],
    [L.rBore + bIn, h2],
    [L.rBore, h2 - bIn],
    [L.rBore, -h2 + bIn]
  ];
  const tireGeo = makeLatheProfile(tireProfile, lodSeg(22, 14));

  const ringGeo = new THREE.TorusGeometry((L.rBore + L.rTire) * 0.5, 0.011 * S, 8, lodSeg(22, 14));
  ringGeo.rotateX(Math.PI * 0.5);

  const boreCapGeo = makeLatheProfile([
    [0, -0.015 * S],
    [L.rBore + 0.012 * S, -0.015 * S],
    [L.rBore + 0.012 * S, 0.015 * S],
    [0, 0.015 * S]
  ], lodSeg(16, 10));

  for (const [colIdx, sx] of [-1, 1].entries()) {
    const colTag = sx < 0 ? 'l' : 'r';
    const baseColX = sx * L.colOffX;

    const innerCap = makeMesh(`stack_bore_plug_${colTag}`, boreCapGeo, matRubber);
    innerCap.position.set(baseColX, L.skidH + 0.025 * S, 0);
    mainCluster.add(innerCap);

    for (let i = 0; i < L.stackHeight; i++) {
      const isPainted = (i + colIdx) % 2 === 0;
      const tireMat = isPainted
        ? (i % 2 === 0 ? matPaintPrimary : matPaintContrast)
        : matRubber;
      const jitterX = (rand() - 0.5) * 0.012 * S;
      const jitterZ = (rand() - 0.5) * 0.012 * S;
      const yaw = (rand() - 0.5) * 0.38;
      const ty = L.skidH + i * L.tireStepY + L.tireH * 0.5;

      const tireMesh = markNamedPart(makeMesh(`racing_tire_${colTag}_${i + 1}`, tireGeo, tireMat));
      tireMesh.position.set(baseColX + jitterX, ty, jitterZ);
      tireMesh.rotation.y = yaw;
      mainCluster.add(tireMesh);

      if (i === L.stackHeight - 1 || !isPainted) {
        const stripeMat = i === L.stackHeight - 1 ? matStripe : matPaintContrast;
        const stripe = makeMesh(`tire_compound_ring_${colTag}_${i + 1}`, ringGeo, stripeMat);
        stripe.position.set(baseColX + jitterX, ty + h2 - 0.004 * S, jitterZ);
        mainCluster.add(stripe);
      }
    }
  }
  tireGeo.dispose();
  ringGeo.dispose();
  boreCapGeo.dispose();

  const clampW = 0.24 * S;
  const clampH = 0.056 * S;
  const clampD = 0.14 * S;
  const clampGeo = bakeConvexEdgeHighlight(makeRoundedBox(clampW, clampH, clampD, 0.010 * S, 1, 2.8));
  const clampLevels = L.stackHeight >= 4 ? [0.35, 0.78] : [0.55];
  for (const [ci, frac] of clampLevels.entries()) {
    const cy = L.skidH + (L.stackTopY - L.skidH) * frac;
    const clampMesh = markNamedPart(makeMesh(`inter_stack_clamp_${ci + 1}`, clampGeo, matIron));
    clampMesh.position.set(0, cy, 0);
    mainCluster.add(clampMesh);

    makeStrutBetween(`clamp_tie_rod_${ci + 1}`, [-L.colOffX * 0.55, cy, 0], [L.colOffX * 0.55, cy, 0], 0.016 * S, matAlloy, {
      embed: 0.02 * S, radialSeg: 8, parent: mainCluster
    });

    for (const sz of [-1, 1]) {
      const nut = makeMesh(`clamp_nut_${ci + 1}_${sz > 0 ? 'f' : 'b'}`, boltHeadGeo, matAlloy);
      nut.position.set(0, cy + clampH * 0.52, sz * (clampD * 0.28));
      mainCluster.add(nut);
    }
  }
  clampGeo.dispose();

  if (hasSafetyBarrier) {
    const fasciaW = L.colOffX * 2 + L.rTire * 1.48;
    const fasciaH = (L.stackTopY - L.skidH) * 0.82;
    const fasciaD = 0.044 * S;
    const fasciaY = L.skidH + (L.stackTopY - L.skidH) * 0.50;
    const fasciaZ = L.rTire + 0.030 * S;

    const fasciaGeo = bakeConvexEdgeHighlight(makeRoundedBox(fasciaW, fasciaH, fasciaD, 0.012 * S, 2, L.smooth));
    const fasciaMesh = markNamedPart(makeMesh('impact_conveyor_fascia', fasciaGeo, matRubber));
    fasciaMesh.position.set(0, fasciaY, fasciaZ);
    mainCluster.add(fasciaMesh);
    fasciaGeo.dispose();

    const barGeo = bakeConvexEdgeHighlight(makeRoundedBox(fasciaW + 0.02 * S, 0.036 * S, 0.022 * S, 0.006 * S, 1, 2.8));
    const rivetGeo = new THREE.SphereGeometry(0.013 * S, 8, 6);
    for (const [bi, sy] of [-1, 1].entries()) {
      const by = fasciaY + sy * (fasciaH * 0.42);
      const bar = makeMesh(`fascia_clamp_bar_${bi + 1}`, barGeo, matIron);
      bar.position.set(0, by, fasciaZ + fasciaD * 0.5 + 0.006 * S);
      mainCluster.add(bar);

      for (const [ri, rx] of [-0.42, -0.14, 0.14, 0.42].entries()) {
        const rivet = makeMesh(`fascia_bolt_${bi + 1}_${ri + 1}`, rivetGeo, matAlloy);
        rivet.position.set(rx * fasciaW, by, fasciaZ + fasciaD * 0.5 + 0.018 * S);
        mainCluster.add(rivet);
      }
    }
    barGeo.dispose();
    rivetGeo.dispose();

    for (const sx of [-1, 1]) {
      for (const sy of [-0.32, 0.32]) {
        const py = fasciaY + sy * fasciaH;
        makeStrutBetween(
          `fascia_bracket_${sx > 0 ? 'r' : 'l'}_${sy > 0 ? 't' : 'b'}`,
          [sx * L.colOffX, py, L.rTire * 0.72],
          [sx * L.colOffX, py, fasciaZ],
          0.018 * S, matIron, { embed: 0.02 * S, radialSeg: 8, parent: mainCluster }
        );
      }
    }

    const matChevronDecal = makeCanvasDecal('mat_barrier_chevron_decal', (ctx2d, w, h) => {
      ctx2d.fillStyle = '#23272E';
      ctx2d.fillRect(0, 0, w, h);

      ctx2d.save();
      ctx2d.fillStyle = pal.paint;
      for (let x = -h; x < w + h; x += 64) {
        ctx2d.beginPath();
        ctx2d.moveTo(x, 0);
        ctx2d.lineTo(x + 32, 0);
        ctx2d.lineTo(x - 16, h);
        ctx2d.lineTo(x - 48, h);
        ctx2d.closePath();
        ctx2d.fill();
      }
      ctx2d.restore();

      ctx2d.fillStyle = 'rgba(26, 30, 36, 0.88)';
      ctx2d.fillRect(w * 0.16, h * 0.24, w * 0.68, h * 0.52);
      ctx2d.strokeStyle = '#F2EFE9';
      ctx2d.lineWidth = 5;
      ctx2d.strokeRect(w * 0.16, h * 0.24, w * 0.68, h * 0.52);

      ctx2d.fillStyle = '#F2EFE9';
      ctx2d.font = 'bold 46px sans-serif';
      ctx2d.textAlign = 'center';
      ctx2d.textBaseline = 'middle';
      ctx2d.fillText('APEX ZONE 04', w * 0.5, h * 0.52, w * 0.60);
    }, { width: 512, height: 192, roughness: 0.46, metalness: 0.08 });

    mountSurfaceDecal('fascia_chevron_sign', fasciaMesh, matChevronDecal, [fasciaW * 0.86, fasciaH * 0.66], {
      face: '+z',
      surfaceOffset: 0.0045 * S,
      parent: mainCluster
    });

    const rearPlateW = L.colOffX * 2 + 0.16 * S;
    const rearPlateH = fasciaH * 0.52;
    const rearPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(rearPlateW, rearPlateH, 0.028 * S, 0.008 * S, 1, 2.6));
    const rearPlate = markNamedPart(makeMesh('rear_tie_plate', rearPlateGeo, matIron));
    rearPlate.position.set(0, fasciaY, -(L.rTire + 0.018 * S));
    mainCluster.add(rearPlate);
    rearPlateGeo.dispose();

    const matRearDecal = makeCanvasDecal('mat_rear_sector_decal', (ctx2d, w, h) => {
      ctx2d.fillStyle = '#2E343D';
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.strokeStyle = '#D4A24C';
      ctx2d.lineWidth = 6;
      ctx2d.strokeRect(10, 10, w - 20, h - 20);
      ctx2d.fillStyle = '#EEF3F8';
      ctx2d.font = 'bold 42px sans-serif';
      ctx2d.textAlign = 'center';
      ctx2d.textBaseline = 'middle';
      ctx2d.fillText('SECTOR B-12', w * 0.5, h * 0.52, w * 0.80);
    }, { width: 256, height: 128, roughness: 0.48, metalness: 0.12 });

    mountSurfaceDecal('rear_sector_stencil', rearPlate, matRearDecal, [rearPlateW * 0.72, rearPlateH * 0.64], {
      face: '-z',
      surfaceOffset: 0.0045 * S,
      parent: mainCluster
    });

    const postX = L.colOffX + L.rTire + 0.048 * S;
    const postZ = -0.06 * S;
    const postTopY = L.stackTopY + 0.24 * S;
    makeStrutBetween('safety_beacon_post', [postX, L.skidH, postZ], [postX, postTopY, postZ], 0.022 * S, matIron, {
      embed: 0.02 * S, radialSeg: 10, parent: mainCluster
    });
    makeStrutBetween('beacon_brace_bot', [L.colOffX + L.rTire * 0.72, L.skidH + 0.16 * S, postZ], [postX, L.skidH + 0.16 * S, postZ], 0.016 * S, matIron, {
      embed: 0.02 * S, radialSeg: 8, parent: mainCluster
    });
    makeStrutBetween('beacon_brace_top', [L.colOffX + L.rTire * 0.72, L.stackTopY - 0.12 * S, postZ], [postX, L.stackTopY - 0.12 * S, postZ], 0.016 * S, matIron, {
      embed: 0.02 * S, radialSeg: 8, parent: mainCluster
    });

    const housingGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.115 * S, 0.062 * S, 0.115 * S, 0.012 * S, 1, 2.6));
    const housingMesh = markNamedPart(makeMesh('safety_beacon_housing', housingGeo, matIron));
    housingMesh.position.set(postX, postTopY + 0.024 * S, postZ);
    mainCluster.add(housingMesh);
    housingGeo.dispose();

    const rBeacon = 0.040 * S;
    const coreGeo = makeLatheProfile([
      [0, 0],
      [rBeacon, 0],
      [rBeacon, 0.052 * S],
      [rBeacon * 0.62, 0.082 * S],
      [0, 0.090 * S]
    ], lodSeg(14, 10));
    const beaconCore = markNamedPart(makeMesh('safety_beacon_core', coreGeo, matBeacon, false));
    beaconCore.position.set(postX, postTopY + 0.052 * S, postZ);
    mainCluster.add(beaconCore);
    coreGeo.dispose();

    const domeGeo = makeLatheProfile([
      [0, 0],
      [rBeacon * 1.24, 0],
      [rBeacon * 1.24, 0.062 * S],
      [rBeacon * 0.82, 0.098 * S],
      [0, 0.108 * S]
    ], lodSeg(16, 10));
    const beaconDome = makeMesh('safety_beacon_glass', domeGeo, matGlass, false);
    beaconDome.position.set(postX, postTopY + 0.050 * S, postZ);
    mainCluster.add(beaconDome);
    domeGeo.dispose();
  }

  let spareGroup = null;
  if (hasLeaningSpare) {
    spareGroup = makeGroup('leaning_spare_assembly');
    spareGroup.position.set(L.spareCenterX, L.spareCenterY, 0.04 * S);
    spareGroup.rotation.set(0, 0.12, -L.spareTiltRad);
    animGroup.add(spareGroup);

    const sw2 = L.spareW * 0.5;
    const rSpareBore = L.rSpare * 0.56;
    const sbOut = 0.028 * S;
    const sbIn = 0.014 * S;
    const spareTireGeo = makeLatheProfile([
      [rSpareBore, -sw2 + sbIn],
      [rSpareBore + sbIn, -sw2],
      [L.rSpare - sbOut, -sw2],
      [L.rSpare, -sw2 + sbOut],
      [L.rSpare + 0.010 * S, -sw2 * 0.34],
      [L.rSpare + 0.010 * S, sw2 * 0.34],
      [L.rSpare, sw2 - sbOut],
      [L.rSpare - sbOut, sw2],
      [rSpareBore + sbIn, sw2],
      [rSpareBore, sw2 - sbIn],
      [rSpareBore, -sw2 + sbIn]
    ], lodSeg(22, 14));
    spareTireGeo.rotateZ(Math.PI * 0.5);
    const spareTireMesh = markNamedPart(makeMesh('spare_racing_tire', spareTireGeo, matRubber));
    spareGroup.add(spareTireMesh);
    spareTireGeo.dispose();

    const rimBarrelGeo = makeLatheProfile([
      [0, -sw2 * 0.72],
      [rSpareBore + 0.008 * S, -sw2 * 0.72],
      [rSpareBore + 0.008 * S, sw2 * 0.72],
      [0, sw2 * 0.72]
    ], lodSeg(18, 12));
    rimBarrelGeo.rotateZ(Math.PI * 0.5);
    const rimBarrel = makeMesh('spare_rim_barrel', rimBarrelGeo, matIron);
    spareGroup.add(rimBarrel);
    rimBarrelGeo.dispose();

    const rimLipGeo = new THREE.TorusGeometry(rSpareBore - 0.006 * S, 0.013 * S, 8, lodSeg(18, 12));
    rimLipGeo.rotateY(Math.PI * 0.5);
    const rimLip = makeMesh('spare_rim_lip', rimLipGeo, matAlloy);
    rimLip.position.set(-sw2 * 0.68, 0, 0);
    spareGroup.add(rimLip);
    rimLipGeo.dispose();

    const spokeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.022 * S, rSpareBore * 0.88, 0.036 * S, 0.006 * S, 1, 2.6));
    for (let k = 0; k < 5; k++) {
      const ang = (k / 5) * Math.PI * 2;
      const spoke = makeMesh(`spare_rim_spoke_${k + 1}`, spokeGeo, matAlloy);
      spoke.position.set(-sw2 * 0.52, Math.cos(ang) * rSpareBore * 0.44, Math.sin(ang) * rSpareBore * 0.44);
      spoke.rotation.x = -ang;
      spareGroup.add(spoke);
    }
    spokeGeo.dispose();

    const hubNutGeo = new THREE.CylinderGeometry(0.034 * S, 0.040 * S, 0.036 * S, 6);
    hubNutGeo.rotateZ(Math.PI * 0.5);
    const hubNut = markNamedPart(makeMesh('spare_center_lock_nut', hubNutGeo, matStripe));
    hubNut.position.set(-sw2 * 0.64, 0, 0);
    spareGroup.add(hubNut);
    hubNutGeo.dispose();

    const chockGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
      [[-0.075 * S, 0], [0.075 * S, 0], [0.055 * S, 0.068 * S], [-0.075 * S, 0.016 * S]],
      0.13 * S, 0.008 * S, { axis: 'z', cornerRadius: 0.008 * S, bevelSegments: 1 }
    ));
    const chockMesh = markNamedPart(makeMesh('spare_wheel_chock', chockGeo, matPaintPrimary));
    chockMesh.position.set(L.spareCenterX - 0.14 * S, 0, 0.04 * S);
    animGroup.add(chockMesh);
    chockGeo.dispose();
  }

  boltHeadGeo.dispose();

  addSocket('top_stack', animGroup, [L.colOffX, L.stackTopY, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup', 'vfx_status']
  });
  addSocket('slot_1', animGroup, [-L.colOffX, L.stackTopY, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('front_entry', animGroup, [0, L.skidH + 0.32 * S, L.rTire + (hasSafetyBarrier ? 0.06 * S : 0.02 * S)], [0, 0, 0], {
    accepts: ['vfx_impact']
  });

  addAutoCollider(mainCluster, {
    name: 'col_tire_stack_main',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  if (spareGroup) {
    addAutoCollider(spareGroup, {
      name: 'col_spare_tire',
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