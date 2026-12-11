// Asset: open_rain_umbrella | Pack: weather_sky_vfx_pack | OpenPoly3D V1.0 Recipe
export const meta = {
  id: 'open_rain_umbrella',
  name: 'Open Rain Umbrella',
  pack: 'weather_sky_vfx_pack',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.35,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['wearable_accessory', 'handheld_accessory', 'interactive_prop', 'customizable_colorway'],
  sceneTags: ['umbrella', 'rain', 'weather', 'prop', 'nature', 'chibi', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 35, elevationDeg: 24, fillRatio: 0.74 },
  socketDescriptions: {
    grip_socket: 'Hand grip point at the bottom of the handle',
    top_tip_socket: 'Top spike socket for custom ornament attach or VFX water drips'
  },
  parameters: {
    canopyColor: {
      type: 'select',
      group: 'style',
      default: 'ranger_green',
      options: ['ranger_green', 'royal_blue', 'cape_red', 'sunny_yellow']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    canopyRadius: {
      type: 'number',
      group: 'proportion',
      default: 0.45,
      min: 0.35,
      max: 0.58,
      step: 0.02
    },
    shaftHeight: {
      type: 'number',
      group: 'proportion',
      default: 0.75,
      min: 0.60,
      max: 0.90,
      step: 0.05
    },
    foldAmount: {
      type: 'number',
      group: 'state',
      default: 0.0,
      min: 0.0,
      max: 1.0,
      step: 0.1
    },
    ribCount: {
      type: 'integer',
      group: 'structure',
      default: 8,
      min: 6,
      max: 12,
      step: 2
    },
    hasTassel: {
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
      max: 1.30,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Ranger Guard Umbrella',
      values: { canopyColor: 'ranger_green', accentColor: '', canopyRadius: 0.45, shaftHeight: 0.75, foldAmount: 0.0, ribCount: 8, hasTassel: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Chibi Sun Parasol',
      values: { canopyColor: 'sunny_yellow', accentColor: '', canopyRadius: 0.35, shaftHeight: 0.60, foldAmount: 0.0, ribCount: 6, hasTassel: false, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Royal Silk Dome',
      values: { canopyColor: 'royal_blue', accentColor: '', canopyRadius: 0.58, shaftHeight: 0.90, foldAmount: 0.0, ribCount: 12, hasTassel: true, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Glowing Biolume Parasol',
      values: { canopyColor: 'royal_blue', accentColor: '#00E5FF', canopyRadius: 0.48, shaftHeight: 0.75, foldAmount: 0.0, ribCount: 8, hasTassel: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Folded Crimson Staff',
      values: { canopyColor: 'cape_red', accentColor: '', canopyRadius: 0.42, shaftHeight: 0.80, foldAmount: 1.0, ribCount: 8, hasTassel: true, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'stylized_rain_cloud_vfx',
    'golden_vinyl_ranger',
    'fishing_cozy_pier',
    'camping_lantern_post'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeLatheProfile, makeTaperedTube, makeRoundedBox,
    bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
    addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const canopyColor = pick(options.canopyColor, ['ranger_green', 'royal_blue', 'cape_red', 'sunny_yellow'], 'ranger_green');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const canopyRadius = clamp(options.canopyRadius, 0.35, 0.58, 0.45);
  const shaftHeight = clamp(options.shaftHeight, 0.60, 0.90, 0.75);
  const foldAmount = clamp(options.foldAmount, 0.0, 1.0, 0.0);
  const ribCount = clamp(options.ribCount, 6, 12, 8);
  const hasTassel = options.hasTassel !== undefined ? Boolean(options.hasTassel) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.30, 1.0);

  setAppliedOptions({
    canopyColor, accentColor, canopyRadius, shaftHeight, foldAmount, ribCount, hasTassel, nightMode, scale: scaleVal
  });

  const PALETTES = {
    ranger_green: { fabric: '#3B8C5A', trim: '#2E6F40', wood: '#6E4726', metal: '#8E99A8', glow: '#FF9E2C' },
    royal_blue:   { fabric: '#2F6FD6', trim: '#1F4EA6', wood: '#5A3A22', metal: '#D4A24C', glow: '#00E5FF' },
    cape_red:     { fabric: '#C93B4B', trim: '#9E2431', wood: '#3A2010', metal: '#8E99A8', glow: '#FF3B6B' },
    sunny_yellow: { fabric: '#FFF6E5', trim: '#E2C285', wood: '#9C6B3F', metal: '#D4A24C', glow: '#FF9E2C' }
  };
  const pal = PALETTES[canopyColor] || PALETTES.ranger_green;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const L = strictLayout({
    S,
    rCanopy: canopyRadius * S,
    hShaft: shaftHeight * S,
    rShaft: 0.012 * S,
    rHandle: 0.045 * S,
    hTip: 0.068 * S,
    hRunner: 0.045 * S,
    rRunner: 0.022 * S
  });

  // 1. Materials configuration
  const matFabric = makeMat('mat_umbrella_fabric', 'cloth_accent', {
    color: pal.fabric,
    roughness: 0.62,
    metalness: 0.02,
    side: THREE.DoubleSide
  });
  const matTrim = makeMat('mat_umbrella_trim', 'cloth_accent', {
    color: pal.trim,
    roughness: 0.55,
    metalness: 0.05,
    side: THREE.DoubleSide
  });
  const matWood = makeMat('mat_umbrella_wood', 'wood_natural', {
    color: pal.wood,
    roughness: 0.72,
    metalness: 0.0
  });
  const matMetal = makeMat('mat_umbrella_metal', 'metal_hardware', {
    color: pal.metal,
    roughness: 0.28,
    metalness: 0.58,
    hdrMetalness: 0.90
  });
  const matGlow = makeMat('mat_umbrella_glow', 'emissive_core', {
    color: glowHex,
    roughness: 0.15,
    metalness: 0.10,
    emissive: glowHex,
    emissiveIntensity: nightMode ? 1.5 : 0.2,
    dayEmissive: glowHex,
    dayEmissiveIntensity: 0.2,
    nightEmissive: glowHex,
    nightEmissiveIntensity: 1.5,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.canopyColor] || PALETTES.ranger_green;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_umbrella_fabric) matByName.mat_umbrella_fabric.color.set(p.fabric);
    if (matByName.mat_umbrella_trim) matByName.mat_umbrella_trim.color.set(p.trim);
    if (matByName.mat_umbrella_wood) matByName.mat_umbrella_wood.color.set(p.wood);
    if (matByName.mat_umbrella_metal) matByName.mat_umbrella_metal.color.set(p.metal);
    if (matByName.mat_umbrella_glow) {
      matByName.mat_umbrella_glow.color.set(gHex);
      setDayEmissive(matByName.mat_umbrella_glow, gHex, 0.2);
      setNightEmissive(matByName.mat_umbrella_glow, gHex, 1.5);
    }
  });

  // 2. Base Shaft & Handle Group (Anchor Bottom-Center)
  const shaftOffset = makeOffsetGroup(animGroup, 'shaft_offset_group', { pos: [0, 0, 0] });

  // Main wooden shaft rod
  const shaftGeo = makeLatheProfile([
    [0, L.rHandle * 1.5],
    [L.rShaft, L.rHandle * 1.5],
    [L.rShaft, L.hShaft],
    [0, L.hShaft]
  ], 10);
  const shaftMesh = markNamedPart(makeMesh('umbrella_shaft', shaftGeo, matWood));
  shaftOffset.add(shaftMesh);
  shaftGeo.dispose();

  // J-Shape Classic Crook Handle at base of the umbrella
  const handlePts = [];
  const segmentsHandle = 16;
  const loopArc = Math.PI * 1.15;
  for (let i = 0; i <= segmentsHandle; i++) {
    const theta = (i / segmentsHandle) * loopArc;
    // Curved hook layout sweeping backwards in local -Z space
    const x = 0;
    const y = L.rHandle * 1.5 - L.rHandle * Math.sin(theta);
    const z = -L.rHandle + L.rHandle * Math.cos(theta);
    handlePts.push([x, y, z]);
  }
  const handleGeo = makeTaperedTube(handlePts, L.rShaft * 1.58, 16, 8, { profile: 'round' });
  const handleMesh = markNamedPart(makeMesh('umbrella_handle', handleGeo, matWood));
  shaftOffset.add(handleMesh);
  handleGeo.dispose();

  // Bottom handle metallic cap / collar
  const handleCapGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, L.rHandle * 1.5 - 0.005 * S],
    [L.rShaft * 1.72, L.rHandle * 1.5 - 0.005 * S],
    [L.rShaft * 1.72, L.rHandle * 1.5 + 0.015 * S],
    [L.rShaft, L.rHandle * 1.5 + 0.02 * S],
    [0, L.rHandle * 1.5 + 0.02 * S]
  ], 12));
  const handleCapMesh = makeMesh('umbrella_handle_metal_collar', handleCapGeo, matMetal);
  shaftOffset.add(handleCapMesh);
  handleCapGeo.dispose();

  // Top metallic spike cap above the canopy fabric
  const topSpikeGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, L.hShaft],
    [L.rShaft * 1.48, L.hShaft],
    [L.rShaft * 1.22, L.hShaft + 0.010 * S],
    [L.rShaft * 0.52, L.hShaft + L.hTip * 0.85],
    [0, L.hShaft + L.hTip]
  ], 12));
  const topSpikeMesh = markNamedPart(makeMesh('umbrella_top_spike', topSpikeGeo, matWood));
  shaftOffset.add(topSpikeMesh);
  topSpikeGeo.dispose();

  // Top bioluminescent glowing ring accent
  const glowRingGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [L.rShaft * 1.35, L.hShaft - 0.012 * S],
    [L.rShaft * 1.58, L.hShaft - 0.010 * S],
    [L.rShaft * 1.58, L.hShaft - 0.004 * S],
    [L.rShaft * 1.35, L.hShaft - 0.002 * S]
  ], 12));
  const glowRingMesh = makeMesh('umbrella_top_glow_ring', glowRingGeo, matGlow);
  shaftOffset.add(glowRingMesh);
  glowRingGeo.dispose();

  // 3. Sliding Runner Mechanism (Animated along Y axis)
  // runnerY defaults to open position (high up on the shaft) and slides down when folding
  const runnerYOpen = L.hShaft * 0.72;
  const runnerYFolded = L.rHandle * 1.8;
  const currentRunnerY = runnerYOpen + (runnerYFolded - runnerYOpen) * foldAmount;

  const runnerPivot = markNamedPart(mountPivotAtLocal('runner_slide_pivot', shaftOffset, [0, currentRunnerY, 0], {
    role: 'runner_slide',
    kind: 'prismatic_slide',
    order: 'XYZ',
    axes: ['y'],
    slideAxis: [0, 1, 0],
    limitsMeters: { y: [runnerYFolded - currentRunnerY, runnerYOpen - currentRunnerY] }
  }));
  const runnerOffset = makeOffsetGroup(runnerPivot, 'runner_offset_group');

  const runnerGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, -L.hRunner * 0.5],
    [L.rRunner, -L.hRunner * 0.5],
    [L.rRunner * 1.15, -L.hRunner * 0.15],
    [L.rRunner * 1.15, L.hRunner * 0.35],
    [L.rRunner, L.hRunner * 0.5],
    [0, L.hRunner * 0.5]
  ], 14));
  const runnerMesh = makeMesh('umbrella_runner_hub', runnerGeo, matMetal);
  runnerOffset.add(runnerMesh);
  runnerGeo.dispose();

  // 4. Ribs and Stretcher Mechanism (Interactive Canopy Rigs)
  // Rib segments connecting top-hub to tips, stretchers connecting runner to mid-ribs.
  const topHubY = L.hShaft - 0.035 * S;
  const activeFoldFactor = Math.sin(foldAmount * Math.PI * 0.5); // non-linear interpolation for organic folding bow
  const canopyHeightOffset = 0.14 * S; // drop depth of open dome

  // Loop to procedurally construct Rib & Stretcher frames
  for (let i = 0; i < ribCount; i++) {
    const angle = (i / ribCount) * Math.PI * 2;
    const cosA = Math.cos(angle);
    const sinA = Math.sin(angle);

    // Compute coordinate points of Rib under fold configurations
    // Open position: Rib sweeps outwards to canopy edge. Folded: Rib wraps down snug near shaft
    const ribOuterR = L.rCanopy * (1.0 - activeFoldFactor * 0.78);
    const ribTipY = topHubY - (canopyHeightOffset + (topHubY - runnerYFolded - canopyHeightOffset) * foldAmount);

    const pHub = [0, topHubY, 0];
    const pMid = [cosA * ribOuterR * 0.45, topHubY - (canopyHeightOffset * 0.32 + (topHubY - currentRunnerY - 0.1 * S) * foldAmount), sinA * ribOuterR * 0.45];
    const pTip = [cosA * ribOuterR, ribTipY, sinA * ribOuterR];

    // Metallic main structural ribs
    const ribPts = [pHub, pMid, pTip];
    const ribGeo = makeTaperedTube(ribPts, [0.0055 * S, 0.0045 * S, 0.0035 * S], 12, 6, { profile: 'round' });
    const ribMesh = makeMesh(`umbrella_rib_${i + 1}`, ribGeo, matMetal);
    shaftOffset.add(ribMesh);
    ribGeo.dispose();

    // Fabric tips/caps at the end of each rib
    const capSize = 0.009 * S;
    const tipCapGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, 0],
      [capSize * 1.15, 0],
      [capSize * 1.15, capSize * 1.5],
      [capSize * 0.78, capSize * 2.5],
      [0, capSize * 2.8]
    ], 8));
    const tipCapMesh = makeMesh(`umbrella_rib_cap_${i + 1}`, tipCapGeo, matTrim);
    // Align cap to point outward along tip vector
    tipCapMesh.position.set(pTip[0], pTip[1], pTip[2]);
    tipCapMesh.lookAt(new THREE.Vector3(pMid[0], pMid[1], pMid[2]).multiplyScalar(1.2));
    tipCapMesh.rotateX(Math.PI * 0.5);
    shaftOffset.add(tipCapMesh);
    tipCapGeo.dispose();

    // Structural stretchers from sliding runner to middle of Ribs
    const pRunnerAttach = [0, currentRunnerY + 0.01 * S, 0];
    const stretcherPts = [pRunnerAttach, pMid];
    const stretcherGeo = makeTaperedTube(stretcherPts, 0.004 * S, 8, 5, { profile: 'round' });
    // Stretchers must parent to sliding runner group to animate translation!
    const stretcherMesh = makeMesh(`umbrella_stretcher_${i + 1}`, stretcherGeo, matMetal);
    shaftOffset.add(stretcherMesh);
    stretcherGeo.dispose();
  }

  // 5. Canopy Fabric Membrane Surface Generation
  // Generates curved cloth meshes sweeping between procedural rib nodes
  for (let i = 0; i < ribCount; i++) {
    const a0 = (i / ribCount) * Math.PI * 2;
    const a1 = (((i + 1) % ribCount) / ribCount) * Math.PI * 2;

    const cos0 = Math.cos(a0), sin0 = Math.sin(a0);
    const cos1 = Math.cos(a1), sin1 = Math.sin(a1);

    const ribOuterR = L.rCanopy * (1.0 - activeFoldFactor * 0.78);
    const ribTipY = topHubY - (canopyHeightOffset + (topHubY - runnerYFolded - canopyHeightOffset) * foldAmount);

    const pHub = [0, topHubY, 0];
    const pTip0 = [cos0 * ribOuterR, ribTipY, sin0 * ribOuterR];
    const pTip1 = [cos1 * ribOuterR, ribTipY, sin1 * ribOuterR];

    // Sag/drape coordinates at the center perimeter between adjacent rib tips
    const midAngle = (a0 + a1) * 0.5;
    const sagDepth = 0.036 * S * (1.0 - foldAmount); // Sag goes straight when folded tight
    const pSagEdge = [
      Math.cos(midAngle) * ribOuterR * 0.92,
      ribTipY - sagDepth,
      Math.sin(midAngle) * ribOuterR * 0.92
    ];

    // Construct triangular coordinate geometry representing 1 shingle/gore slice
    const patchVertices = [];
    const stepsU = 6;
    const stepsV = 6;

    for (let u = 0; u <= stepsU; u++) {
      const uFrac = u / stepsU;
      const rL = ribOuterR * uFrac;
      const yL = topHubY - (canopyHeightOffset * uFrac * uFrac + (topHubY - runnerYFolded - canopyHeightOffset * uFrac) * foldAmount);

      const pLeft = [cos0 * rL, yL, sin0 * rL];
      const pRight = [cos1 * rL, yL, sin1 * rL];

      // Blend across the slice width (V axis)
      for (let v = 0; v <= stepsV; v++) {
        const vFrac = v / stepsV;
        const x = THREE.MathUtils.lerp(pLeft[0], pRight[0], vFrac);
        const y = THREE.MathUtils.lerp(pLeft[1], pRight[1], vFrac);
        const z = THREE.MathUtils.lerp(pLeft[2], pRight[2], vFrac);

        // Apply a gentle outward parabolic balloon bulge to the fabric skin
        const bulgeAmount = Math.sin(vFrac * Math.PI) * Math.sin(uFrac * Math.PI) * 0.024 * S * (1.0 - foldAmount);
        const normDir = new THREE.Vector3(Math.cos(midAngle), 0.15, Math.sin(midAngle)).normalize();

        patchVertices.push(new THREE.Vector3(
          x + normDir.x * bulgeAmount,
          y + normDir.y * bulgeAmount,
          z + normDir.z * bulgeAmount
        ));
      }
    }

    // Build triangular face indexes
    const indices = [];
    for (let u = 0; u < stepsU; u++) {
      for (let v = 0; v < stepsV; v++) {
        const i00 = u * (stepsV + 1) + v;
        const i01 = u * (stepsV + 1) + (v + 1);
        const i10 = (u + 1) * (stepsV + 1) + v;
        const i11 = (u + 1) * (stepsV + 1) + (v + 1);

        indices.push(i00, i10, i01);
        indices.push(i01, i10, i11);
      }
    }

    const paneGeo = new THREE.BufferGeometry().setFromPoints(patchVertices);
    paneGeo.setIndex(indices);
    paneGeo.computeVertexNormals();

    const canopyMesh = markNamedPart(makeMesh(`umbrella_fabric_panel_${i + 1}`, paneGeo, matFabric));
    shaftOffset.add(canopyMesh);

    // Decorative reinforced fabric trims on borders
    const trimVertices = [];
    for (let v = 0; v <= stepsV; v++) {
      const vFrac = v / stepsV;
      const idx = stepsU * (stepsV + 1) + v;
      const basePt = patchVertices[idx];
      trimVertices.push([basePt.x, basePt.y - 0.002 * S, basePt.z]);
    }
    // Generate curved hem tape trim along the scalloped edge
    const borderPoints = trimVertices.map(pt => new THREE.Vector3(pt[0], pt[1], pt[2]));
    const borderGeo = makeTaperedTube(borderPoints, 0.0048 * S, 12, 4, { profile: 'strap' });
    const trimMesh = makeMesh(`umbrella_trim_edge_${i + 1}`, borderGeo, matTrim);
    shaftOffset.add(trimMesh);
    borderGeo.dispose();
  }

  // 6. Optional Decorative Hanging Fabric Tassel (Affixed to base hook)
  if (hasTassel) {
    const tasselPivotY = L.rHandle * 1.5 - L.rHandle * 1.1;
    const tasselPivotZ = -L.rHandle * 1.95;

    const tasselPivot = markNamedPart(mountPivotAtLocal('tassel_hang_pivot', shaftOffset, [0, tasselPivotY, tasselPivotZ], {
      role: 'tassel_swing',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['x', 'z'],
      limitsDeg: { x: [-35, 35], z: [-35, 35] }
    }));
    const tasselOffset = makeOffsetGroup(tasselPivot, 'tassel_offset_group');

    // Suspended string / cord
    const cordPts = [[0, 0, 0], [0, -0.065 * S, 0]];
    const cordGeo = makeTaperedTube(cordPts, 0.0035 * S, 8, 4, { profile: 'round' });
    const cordMesh = makeMesh('umbrella_tassel_cord', cordGeo, matTrim);
    tasselOffset.add(cordMesh);
    cordGeo.dispose();

    // Sculpted organic tassel fringe body
    const fringeGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, -0.065 * S],
      [0.016 * S, -0.065 * S],
      [0.022 * S, -0.075 * S],
      [0.016 * S, -0.082 * S],
      [0.024 * S, -0.135 * S],
      [0.012 * S, -0.145 * S],
      [0, -0.145 * S]
    ], 10));
    const fringeMesh = makeMesh('umbrella_tassel_fringe', fringeGeo, matFabric);
    tasselOffset.add(fringeMesh);
    fringeGeo.dispose();

    // Tiny decorative metallic bead / spacer
    const beadGeo = bakeConvexEdgeHighlight(new THREE.SphereGeometry(0.011 * S, 8, 6));
    const beadMesh = makeMesh('umbrella_tassel_bead', beadGeo, matMetal);
    beadMesh.position.set(0, -0.072 * S, 0);
    tasselOffset.add(beadMesh);
    beadGeo.dispose();
  }

  // 7. Sockets and Auto Colliders registration
  // bottom grip point matching biped hand anchors
  addSocket('grip_socket', shaftOffset, [0, L.rHandle * 1.5 + 0.05 * S, 0], [0, 0, 0], { provides: 'grip_handle' });
  // top tip point for weather VFX drips or magic sparks
  addSocket('top_tip_socket', shaftOffset, [0, L.hShaft + L.hTip + 0.005 * S, 0], [0, 0, 0], { accepts: ['vfx_status'] });

  addAutoCollider(shaftOffset, { name: 'col_umbrella_body', type: 'capsule', axis: 'y', parentNode: shaftOffset, layer: 'prop' });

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