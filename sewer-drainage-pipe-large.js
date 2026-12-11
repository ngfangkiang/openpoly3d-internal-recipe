// Asset: sewer_drainage_pipe_large | Pack: water_river | OpenPoly3D V1.0 Recipe
// Modular 2m reinforced concrete sewer culvert headwall with hollow drainage pipe,
// articulated top-hinged iron flap grate, scrolling caustics outflow, and hazard beacon.

export const meta = {
    id: 'sewer_drainage_pipe_large',
    name: 'Large Sewer Drainage Pipe',
    pack: 'water_river',
    archetype: 'modular_2m_kit',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 2.0,
    placement: { surface: 'floor', clearanceRadius: 1.0, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_2m_snap', 'openable_grate', 'pipe_outflow', 'tiling_wall'],
    sceneTags: ['sewer', 'drainage', 'pipe', 'culvert', 'water', 'urban', 'industrial', 'modular'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'municipal_concrete', options: ['municipal_concrete', 'mossy_canal', 'industrial_rust'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        wallHeight: { type: 'number', group: 'proportion', default: 2.6, min: 2.2, max: 3.0, step: 0.2 },
        pipeDiameter: { type: 'number', group: 'proportion', default: 1.22, min: 1.04, max: 1.36, step: 0.06 },
        hasHazardBeacon: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: { label: 'Municipal Culvert', values: { colorway: 'municipal_concrete', accentColor: '', wallHeight: 2.6, pipeDiameter: 1.22, hasHazardBeacon: true, openAmount: 0.0, nightMode: false } },
        compact_min: { label: 'Low Bare Outfall', values: { colorway: 'municipal_concrete', accentColor: '', wallHeight: 2.2, pipeDiameter: 1.04, hasHazardBeacon: false, openAmount: 0.0, nightMode: false } },
        grand_max: { label: 'Heavy Open Storm Drain', values: { colorway: 'industrial_rust', accentColor: '', wallHeight: 3.0, pipeDiameter: 1.36, hasHazardBeacon: true, openAmount: 0.7, nightMode: false } },
        night_or_state: { label: 'Night Warning Outfall', values: { colorway: 'municipal_concrete', accentColor: '#FF9E2C', wallHeight: 2.8, pipeDiameter: 1.22, hasHazardBeacon: true, openAmount: 0.4, nightMode: true } },
        alt_silhouette: { label: 'Mossy Canal Culvert', values: { colorway: 'mossy_canal', accentColor: '#3FB950', wallHeight: 2.4, pipeDiameter: 1.28, hasHazardBeacon: false, openAmount: 0.6, nightMode: false } }
    },
    relatedAssets: ['sewer_access_manhole', 'canal_retaining_wall_2m', 'industrial_sluice_gate', 'storm_drain_basin'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout, lodSeg,
        inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeStrutBetween, mountPivotAtLocal, makeOffsetGroup,
        makeRoundedBox, makeBeveledExtrude, makeLatheProfile, makeTaperedTube, makeSmoothBlob,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        makeVfxAlphaGradient, registerMaterialEffect, registerStyleUpdater, markNamedPart,
        addSocket, addCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['municipal_concrete', 'mossy_canal', 'industrial_rust'], 'municipal_concrete');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const wallHeight = clamp(options.wallHeight, 2.2, 3.0, 2.6);
    const pipeDiameter = clamp(options.pipeDiameter, 1.04, 1.36, 1.22);
    const hasHazardBeacon = options.hasHazardBeacon !== undefined ? Boolean(options.hasHazardBeacon) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, wallHeight, pipeDiameter, hasHazardBeacon, openAmount, nightMode });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        municipal_concrete: {
            concrete: '#828A94', trim: '#5E6670', pipe: '#767E88', iron: '#3A414A',
            valve: '#C93B4B', water: '#2C7A8C', moss: '#4C7A46', beacon: '#FF9E2C',
            stencilBg: '#E6B422', stencilInk: '#242930'
        },
        mossy_canal: {
            concrete: '#6E7A71', trim: '#4F5A52', pipe: '#626E66', iron: '#353C42',
            valve: '#D4A24C', water: '#2A6F62', moss: '#3F8442', beacon: '#3FB950',
            stencilBg: '#C9B36B', stencilInk: '#222A25'
        },
        industrial_rust: {
            concrete: '#777672', trim: '#575450', pipe: '#6B6662', iron: '#4B3A34',
            valve: '#D95D39', water: '#3A6B78', moss: '#5C6D44', beacon: '#FF5E3A',
            stencilBg: '#E09F24', stencilInk: '#231F1E'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.municipal_concrete;
    const beaconHex = resolveHex(accentColor, pal.beacon);

    const rInner = pipeDiameter * 0.5;
    const pipeWallT = 0.105;
    const rOuter = rInner + pipeWallT;
    const apronH = 0.14;
    const pipeCenterY = apronH + rOuter - 0.04;

    const L = strictLayout({
        wallW: 2.0,
        wallH: wallHeight,
        wallD: 0.42,
        centerSlabW: 1.76,
        sidePierW: 0.12,
        copingH: 0.18,
        apronH,
        apronFrontZ: 1.04,
        rInner,
        rOuter,
        rFlange: rOuter + 0.068,
        rRearFlange: rOuter + 0.056,
        pipeCenterY,
        pipeFrontZ: 0.56,
        pipeRearZ: -0.92,
        hingeY: pipeCenterY + rInner + 0.045,
        hingeZ: 0.56 + 0.028,
        hasHazardBeacon
    });

    const smooth = roleProfile.smoothness || 2.55;
    const weath = roleProfile.weatheringPreset || 'subtle';

    const matConcrete = makeMat('mat_sewer_concrete', 'stone_mineral', {
        color: pal.concrete, roughness: 0.88, metalness: 0.02,
        microTexture: true, microKind: 'stone', weathering: weath, aoYRange: [0, L.wallH]
    });
    const matTrim = makeMat('mat_sewer_trim', 'stone_mineral', {
        color: pal.trim, roughness: 0.85, metalness: 0.04,
        microTexture: true, microKind: 'stone', weathering: weath, aoYRange: [0, L.wallH]
    });
    const matPipe = makeMat('mat_sewer_pipe', 'primary_surface', {
        color: pal.pipe, roughness: 0.82, metalness: 0.04,
        microTexture: true, microKind: 'stone', weathering: weath
    });
    const matIron = makeMat('mat_sewer_iron', 'metal_hardware', {
        color: pal.iron, roughness: 0.34, metalness: 0.56, hdrMetalness: 0.86,
        microTexture: true, microKind: 'metal', weathering: weath
    });
    const matValve = makeMat('mat_sewer_valve', 'secondary_trim', {
        color: pal.valve, roughness: 0.38, metalness: 0.42, hdrMetalness: 0.68
    });
    const matMoss = makeMat('mat_sewer_moss', 'cloth_accent', {
        color: pal.moss, roughness: 0.90, metalness: 0.0
    });
    const matGlass = makeMat('mat_sewer_glass', 'glass_clear', {
        color: '#D8EEF8', roughness: 0.10, metalness: 0.12,
        transparent: true, opacity: 0.44, depthWrite: false, side: THREE.FrontSide
    });
    const matBeacon = makeMat('mat_sewer_beacon', 'emissive_core', {
        color: beaconHex, roughness: 0.14, metalness: 0.05,
        emissive: beaconHex, emissiveIntensity: nightMode ? 1.85 : 0.25,
        dayEmissive: beaconHex, dayEmissiveIntensity: 0.25,
        nightEmissive: beaconHex, nightEmissiveIntensity: 1.85, nightUseAccent: true
    });

    const causticsTex = makeVfxAlphaGradient('voronoi_caustics', {
        size: 128, wrap: 'repeat', steps: 5, seed: 17,
        colorRamp: ['#194D5C', pal.water, '#5EB8C9', '#BCEBF5']
    });
    const matWater = makeMat('mat_sewer_water', 'glass_clear', {
        color: pal.water, map: causticsTex, roughness: 0.12, metalness: 0.14,
        transparent: true, opacity: 0.84, depthWrite: false, side: THREE.FrontSide
    });
    registerMaterialEffect(matWater, { scrollUV: [0, -0.24], pulseHz: 0.45, pulseAmpRange: [0.88, 1.0] });

    const matFoam = makeMat('mat_sewer_foam', 'secondary_trim', {
        color: '#CFEAF0', roughness: 0.36, metalness: 0.02,
        transparent: true, opacity: 0.78, depthWrite: false
    });

    const matStencil = makeCanvasDecal('mat_drain_stencil', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = pal.stencilBg;
        ctx.fillRect(8, 8, w - 16, h - 16);
        ctx.fillStyle = pal.stencilInk;
        for (let x = -h; x < w; x += 38) {
            ctx.beginPath();
            ctx.moveTo(x, 8);
            ctx.lineTo(x + 18, 8);
            ctx.lineTo(x + 4, 28);
            ctx.lineTo(x - 14, 28);
            ctx.closePath();
            ctx.fill();
        }
        ctx.strokeStyle = pal.stencilInk;
        ctx.lineWidth = 6;
        ctx.strokeRect(12, 12, w - 24, h - 24);
        ctx.fillStyle = pal.stencilInk;
        ctx.font = 'bold 42px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('STORM DRAIN · 04', w * 0.5, h * 0.62, w - 44);
    }, { width: 512, height: 128, roughness: 0.76, metalness: 0.04 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.municipal_concrete;
        const bHex = rHex(applied.accentColor, p.beacon);
        if (matByName.mat_sewer_concrete) matByName.mat_sewer_concrete.color.set(p.concrete);
        if (matByName.mat_sewer_trim) matByName.mat_sewer_trim.color.set(p.trim);
        if (matByName.mat_sewer_pipe) matByName.mat_sewer_pipe.color.set(p.pipe);
        if (matByName.mat_sewer_iron) matByName.mat_sewer_iron.color.set(p.iron);
        if (matByName.mat_sewer_valve) matByName.mat_sewer_valve.color.set(p.valve);
        if (matByName.mat_sewer_moss) matByName.mat_sewer_moss.color.set(p.moss);
        if (matByName.mat_sewer_water) matByName.mat_sewer_water.color.set(p.water);
        if (matByName.mat_sewer_beacon) {
            matByName.mat_sewer_beacon.color.set(bHex);
            setDayEmissive(matByName.mat_sewer_beacon, bHex, 0.25);
            setNightEmissive(matByName.mat_sewer_beacon, bHex, 1.85);
        }
    });

    // 1. Modular 2.000m Concrete Headwall (Flat x = ±1.000m mating piers + holed center culvert bay)
    const wallBodyH = L.wallH - L.copingH;
    const pierGeo = makeRoundedBox(L.sidePierW, wallBodyH, L.wallD, 0.010, { segments: 1, smoothness: smooth, flatAxes: ['x'] });
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const pierX = sgn * (L.wallW * 0.5 - L.sidePierW * 0.5);
        const pier = markNamedPart(makeMesh(`headwall_pier_${tag}`, pierGeo, matConcrete));
        pier.position.set(pierX, wallBodyH * 0.5, 0);
        animGroup.add(pier);

        const pilaster = makeMesh(`headwall_pilaster_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.11, wallBodyH - 0.06, L.wallD + 0.044, 0.012, 1, smooth)), matTrim);
        pilaster.position.set(sgn * (L.centerSlabW * 0.5 - 0.055), wallBodyH * 0.5, 0);
        animGroup.add(pilaster);
    }
    pierGeo.dispose();

    const holeSegs = lodSeg(24, 16);
    const rHole = L.rOuter - 0.016;
    const holePts = [];
    for (let i = 0; i < holeSegs; i++) {
        const ang = (i / holeSegs) * Math.PI * 2;
        holePts.push([Math.cos(ang) * rHole, L.pipeCenterY + Math.sin(ang) * rHole]);
    }
    const halfCW = L.centerSlabW * 0.5;
    const centerWallGeo = makeBeveledExtrude(
        [[-halfCW, 0], [halfCW, 0], [halfCW, wallBodyH], [-halfCW, wallBodyH]],
        L.wallD - 0.024, 0.0, { axis: 'z', holes: [holePts], creaseDeg: 40 }
    );
    const centerWall = markNamedPart(makeMesh('headwall_center_slab', centerWallGeo, matConcrete));
    centerWall.userData.aoOccluder = false;
    animGroup.add(centerWall);
    centerWallGeo.dispose();

    const coping = markNamedPart(makeMesh('headwall_coping', makeRoundedBox(L.wallW, L.copingH, L.wallD + 0.09, 0.016, { segments: 1, smoothness: smooth, flatAxes: ['x'] }), matTrim));
    coping.position.set(0, L.wallH - L.copingH * 0.5, 0);
    animGroup.add(coping);

    // Subtle ashlar relief & rear tie-back ribs (strictly inside |x| <= 0.96m)
    const ashlarGeo = makeRoundedBox(0.22, 0.11, 0.022, 0.008, 1, 2.5);
    const ashlarCoords = [[-0.66, L.wallH - 0.42, L.wallD * 0.5], [0.66, L.wallH - 0.38, L.wallD * 0.5], [-0.64, L.wallH - 0.46, -L.wallD * 0.5], [0.64, L.wallH - 0.44, -L.wallD * 0.5]];
    for (let i = 0; i < ashlarCoords.length; i++) {
        const blk = makeMesh(`headwall_ashlar_${i + 1}`, ashlarGeo, matTrim);
        blk.position.set(ashlarCoords[i][0], ashlarCoords[i][1], ashlarCoords[i][2]);
        animGroup.add(blk);
    }
    ashlarGeo.dispose();

    // 2. Front Outflow Concrete Apron + Guide Curbs + Rear Pipe Cradle
    const apronDepth = L.apronFrontZ - L.wallD * 0.5;
    const apronCenterZ = L.wallD * 0.5 + apronDepth * 0.5;
    const apronMesh = markNamedPart(makeMesh('apron_slab', makeRoundedBox(L.wallW, L.apronH, apronDepth, 0.012, { segments: 1, smoothness: smooth, flatAxes: ['x'] }), matTrim));
    apronMesh.position.set(0, L.apronH * 0.5, apronCenterZ);
    animGroup.add(apronMesh);

    const curbGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.14, 0.16, apronDepth - 0.04, 0.014, 1, smooth));
    for (const sgn of [-1, 1]) {
        const curb = makeMesh(`apron_curb_${sgn > 0 ? 'l' : 'r'}`, curbGeo, matConcrete);
        curb.position.set(sgn * 0.84, L.apronH + 0.072, apronCenterZ);
        animGroup.add(curb);
    }
    curbGeo.dispose();

    const cradleW = L.rOuter * 1.62;
    const cradleH = L.pipeCenterY - L.rOuter * 0.42;
    const rearCradle = markNamedPart(makeMesh('rear_pipe_cradle', bakeConvexEdgeHighlight(makeRoundedBox(cradleW, cradleH, 0.28, 0.016, 1, smooth)), matTrim));
    rearCradle.position.set(0, cradleH * 0.5, -0.56);
    animGroup.add(rearCradle);

    // 3. True Hollow Watertight Concrete Sewer Pipe Barrel (Local +Y rotated +PI/2 -> +Z)
    const pipeProfile = [
        [L.rInner, L.pipeRearZ],
        [L.rRearFlange, L.pipeRearZ],
        [L.rRearFlange, L.pipeRearZ + 0.13],
        [L.rOuter, L.pipeRearZ + 0.15],
        [L.rOuter, L.pipeFrontZ - 0.15],
        [L.rFlange, L.pipeFrontZ - 0.13],
        [L.rFlange, L.pipeFrontZ],
        [L.rInner + 0.026, L.pipeFrontZ],
        [L.rInner, L.pipeFrontZ - 0.036],
        [L.rInner, L.pipeRearZ + 0.024],
        [L.rInner, L.pipeRearZ]
    ];
    const pipeGeo = makeLatheProfile(pipeProfile, lodSeg(28, 18), null, 36);
    const pipeBarrel = markNamedPart(makeMesh('sewer_pipe_barrel', pipeGeo, matPipe));
    pipeBarrel.rotation.x = Math.PI * 0.5;
    pipeBarrel.position.set(0, L.pipeCenterY, 0);
    pipeBarrel.userData.aoOccluder = false;
    animGroup.add(pipeBarrel);
    pipeGeo.dispose();

    // Rear bolted steel reinforcement strap around pipe barrel (back_34 & top_down detail)
    const rearBandGeo = new THREE.TorusGeometry(L.rOuter + 0.018, 0.024, 8, lodSeg(24, 16));
    const rearBand = markNamedPart(makeMesh('pipe_rear_clamp_band', rearBandGeo, matIron));
    rearBand.position.set(0, L.pipeCenterY, -0.56);
    animGroup.add(rearBand);
    rearBandGeo.dispose();

    const clampLugGeo = makeRoundedBox(0.08, 0.12, 0.08, 0.010, 1, 2.5);
    for (const sgn of [-1, 1]) {
        const lug = makeMesh(`pipe_clamp_lug_${sgn > 0 ? 'l' : 'r'}`, clampLugGeo, matIron);
        lug.position.set(sgn * (L.rOuter + 0.036), L.pipeCenterY, -0.56);
        animGroup.add(lug);
    }
    clampLugGeo.dispose();

    // Chunky front bell-mouth anchor bolts (6 bolts around flange)
    const boltGeo = new THREE.CylinderGeometry(0.022, 0.022, 0.036, 6);
    for (let i = 0; i < 6; i++) {
        const ang = (i / 6) * Math.PI * 2 + Math.PI / 6;
        const rBolt = (L.rOuter + L.rFlange) * 0.5;
        const bolt = makeMesh(`flange_bolt_${i + 1}`, boltGeo, matIron);
        bolt.rotation.x = Math.PI * 0.5;
        bolt.position.set(Math.cos(ang) * rBolt, L.pipeCenterY + Math.sin(ang) * rBolt, L.pipeFrontZ + 0.008);
        animGroup.add(bolt);
    }
    boltGeo.dispose();

    // 4. Articulated Top-Hinged Cast-Iron Drainage Grate (lid_pivot, Zeroed Rest Pose, opens -X upward)
    const knuckleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068, 0.086, 0.11, 0.012, 1, 2.6));
    for (const sgn of [-1, 1]) {
        const knuckle = makeMesh(`pipe_hinge_knuckle_${sgn > 0 ? 'l' : 'r'}`, knuckleGeo, matIron);
        knuckle.position.set(sgn * 0.24, L.hingeY, L.hingeZ - 0.03);
        animGroup.add(knuckle);
    }
    knuckleGeo.dispose();

    const hingePin = makeStrutBetween('pipe_hinge_pin', [-0.30, L.hingeY, L.hingeZ], [0.30, L.hingeY, L.hingeZ], 0.018, matIron, { radialSeg: 8, parent: animGroup });
    markNamedPart(hingePin);

    const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.hingeY, L.hingeZ], {
        role: 'flap_grate_hinge', kind: 'rigid_pivot', order: 'XYZ', axes: ['x'],
        limitsDeg: { x: [-85, 0] }, defaultOpenRatio: openAmount
    }));
    const lidOff = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.35, 0, 0] });

    const rGrate = L.rInner + 0.022;
    const grateCenterY = -(L.hingeY - L.pipeCenterY);

    const grateRingGeo = new THREE.TorusGeometry(rGrate, 0.028, 8, lodSeg(26, 18));
    const grateRing = markNamedPart(makeMesh('grate_ring_frame', grateRingGeo, matIron));
    grateRing.position.set(0, grateCenterY, 0);
    lidOff.add(grateRing);
    grateRingGeo.dispose();

    for (const sgn of [-1, 1]) {
        const strap = makeStrutBetween(
            `grate_hinge_strap_${sgn > 0 ? 'l' : 'r'}`,
            [sgn * 0.20, 0, 0],
            [sgn * 0.20, grateCenterY + Math.sqrt(Math.max(0.04, rGrate * rGrate - 0.04)) - 0.02, 0.008],
            0.020, matIron, { embed: 0.015, radialSeg: 8, parent: lidOff }
        );
        markNamedPart(strap);
    }

    const vBarRatios = [-0.66, -0.33, 0.0, 0.33, 0.66];
    for (let i = 0; i < vBarRatios.length; i++) {
        const bx = vBarRatios[i] * rGrate;
        const halfSpan = Math.sqrt(Math.max(0.02, rGrate * rGrate - bx * bx));
        makeStrutBetween(
            `grate_vbar_${i + 1}`,
            [bx, grateCenterY - halfSpan + 0.012, 0],
            [bx, grateCenterY + halfSpan - 0.012, 0],
            0.015, matIron, { embed: 0.014, radialSeg: 6, parent: lidOff }
        );
    }

    const hBarRatios = [-0.36, 0.36];
    for (let i = 0; i < hBarRatios.length; i++) {
        const by = grateCenterY + hBarRatios[i] * rGrate;
        const halfSpan = Math.sqrt(Math.max(0.02, rGrate * rGrate - (hBarRatios[i] * rGrate) ** 2));
        makeStrutBetween(
            `grate_hbar_${i + 1}`,
            [-halfSpan + 0.012, by, 0.018],
            [halfSpan - 0.012, by, 0.018],
            0.013, matIron, { embed: 0.014, radialSeg: 6, parent: lidOff }
        );
    }

    const handleGeo = new THREE.TorusGeometry(0.068, 0.015, 6, 14, Math.PI);
    const liftHandle = markNamedPart(makeMesh('grate_lift_handle', handleGeo, matValve));
    liftHandle.rotation.z = Math.PI;
    liftHandle.position.set(0, grateCenterY - rGrate - 0.01, 0.026);
    lidOff.add(liftHandle);
    handleGeo.dispose();

    // 5. Scrolling Drainage Water Outflow Stream + Foam Lip
    const waterPipeW = L.rInner * 1.18;
    const waterPipeY = L.pipeCenterY - L.rInner + 0.075;
    const waterPipeLen = L.pipeFrontZ - L.pipeRearZ - 0.04;
    const waterPipe = markNamedPart(makeMesh('water_stream_pipe', makeRoundedBox(waterPipeW, 0.036, waterPipeLen, 0.008, 1, 2.2), matWater, false));
    waterPipe.position.set(0, waterPipeY, (L.pipeFrontZ + L.pipeRearZ) * 0.5);
    animGroup.add(waterPipe);

    const apronWaterLen = L.apronFrontZ - L.pipeFrontZ + 0.14;
    const apronWater = markNamedPart(makeMesh('water_stream_apron', makeRoundedBox(waterPipeW * 1.24, 0.028, apronWaterLen, 0.008, 1, 2.2), matWater, false));
    apronWater.position.set(0, L.apronH + 0.016, L.pipeFrontZ - 0.12 + apronWaterLen * 0.5);
    animGroup.add(apronWater);

    const foamLip = makeMesh('water_foam_lip', makeSmoothBlob(0.055, { scaleX: waterPipeW * 8.2, scaleY: 0.55, scaleZ: 1.5, amp: 0.12, seed: 29 }), matFoam, false);
    foamLip.position.set(0, L.apronH + 0.034, L.pipeFrontZ + 0.05);
    animGroup.add(foamLip);

    // 6. Front Concrete Lintel Industrial Hazard Stencil Decal
    const lintelCenterY = (L.pipeCenterY + L.rOuter + wallBodyH) * 0.5;
    const lintelH = wallBodyH - (L.pipeCenterY + L.rOuter);
    const decalH = Math.min(0.24, lintelH * 0.54);
    const decalW = decalH * 3.8;
    mountSurfaceDecal('decal_drain_stencil', centerWall, matStencil, [decalW, decalH], {
        face: '+z', surfaceOffset: 0.0045,
        offsetUV: [0, lintelCenterY - wallBodyH * 0.5],
        parent: animGroup
    });

    // 7. Tertiary Damp Moss / Algae Clumps (Organic micro-tilts)
    const mossSpots = [
        [-L.rOuter * 0.78, L.apronH + 0.05, L.wallD * 0.5 + 0.04, 0.13],
        [L.rOuter * 0.82, L.apronH + 0.04, L.wallD * 0.5 + 0.06, 0.11],
        [-0.74, L.apronH + 0.03, L.apronFrontZ - 0.18, 0.09],
        [0.52, L.pipeCenterY + L.rOuter * 0.72, L.wallD * 0.5 + 0.01, 0.08]
    ];
    for (let i = 0; i < mossSpots.length; i++) {
        const [mx, my, mz, mr] = mossSpots[i];
        const mossGeo = makeSmoothBlob(mr, { scaleX: 1.35, scaleY: 0.52, scaleZ: 1.1, amp: 0.18, seed: 41 + i * 7 });
        const moss = makeMesh(`moss_clump_${i + 1}`, mossGeo, matMoss);
        moss.position.set(mx, my, mz);
        moss.rotation.set((rand() - 0.5) * 0.12, rand() * Math.PI, (rand() - 0.5) * 0.12);
        animGroup.add(moss);
        mossGeo.dispose();
    }

    // 8. Asymmetric Structural Hardware: Bulkhead Warning Beacon (+X) & Shutoff Valve Wheel (-X)
    if (L.hasHazardBeacon) {
        const bX = 0.66;
        const bY = Math.min(wallBodyH - 0.24, lintelCenterY + 0.04);
        const bZ = L.wallD * 0.5 - 0.01;

        const beaconBase = markNamedPart(makeMesh('beacon_wall_base', makeRoundedBox(0.14, 0.18, 0.09, 0.014, 1, 2.5), matIron));
        beaconBase.position.set(bX, bY, bZ + 0.03);
        animGroup.add(beaconBase);

        const rGlobe = 0.058;
        const coreGeo = new THREE.SphereGeometry(rGlobe * 0.68, 12, 10);
        const beaconCore = markNamedPart(makeMesh('beacon_emissive_core', coreGeo, matBeacon, false));
        beaconCore.position.set(bX, bY, bZ + 0.095);
        animGroup.add(beaconCore);
        coreGeo.dispose();

        const globeGeo = new THREE.SphereGeometry(rGlobe, 14, 10);
        const beaconGlobe = makeMesh('beacon_glass_globe', globeGeo, matGlass, false);
        beaconGlobe.position.set(bX, bY, bZ + 0.095);
        animGroup.add(beaconGlobe);
        globeGeo.dispose();

        const cageRingGeo = new THREE.TorusGeometry(rGlobe + 0.014, 0.008, 6, 16);
        const cageRing = makeMesh('beacon_cage_ring', cageRingGeo, matIron);
        cageRing.position.set(bX, bY, bZ + 0.095);
        animGroup.add(cageRing);
        cageRingGeo.dispose();

        const conduitGeo = makeTaperedTube(
            [[bX, bY + 0.08, bZ + 0.02], [bX, wallBodyH - 0.08, bZ + 0.02], [bX + 0.12, wallBodyH - 0.02, bZ - 0.04]],
            0.014, 10, 6
        );
        const conduit = makeMesh('beacon_conduit_pipe', conduitGeo, matIron);
        animGroup.add(conduit);
        conduitGeo.dispose();

        // Right-side (-X) Cast-Iron Overflow Shutoff Valve Handwheel
        const vX = -0.68;
        const vY = bY - 0.04;
        const vZ = L.wallD * 0.5 - 0.01;
        const vFlange = makeMesh('valve_wall_flange', new THREE.CylinderGeometry(0.075, 0.082, 0.04, 12), matIron);
        vFlange.rotation.x = Math.PI * 0.5;
        vFlange.position.set(vX, vY, vZ + 0.015);
        animGroup.add(vFlange);

        makeStrutBetween('valve_stem', [vX, vY, vZ], [vX, vY, vZ + 0.12], 0.018, matIron, { radialSeg: 8, parent: animGroup });

        const rWheel = 0.135;
        const wheelGeo = new THREE.TorusGeometry(rWheel, 0.018, 8, 18);
        const valveWheel = markNamedPart(makeMesh('valve_handwheel', wheelGeo, matValve));
        valveWheel.position.set(vX, vY, vZ + 0.12);
        animGroup.add(valveWheel);
        wheelGeo.dispose();

        for (let i = 0; i < 4; i++) {
            const ang = (i / 4) * Math.PI * 2 + Math.PI * 0.25;
            makeStrutBetween(
                `valve_spoke_${i + 1}`,
                [vX, vY, vZ + 0.12],
                [vX + Math.cos(ang) * rWheel, vY + Math.sin(ang) * rWheel, vZ + 0.12],
                0.010, matValve, { radialSeg: 6, parent: animGroup }
            );
        }
    }

    // 9. Sockets & Analytical Colliders
    addSocket('snap_left', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('pipe_outflow', animGroup, [0, L.pipeCenterY, L.pipeFrontZ], [0, 0, 0], { accepts: ['pipe_port', 'vfx_emitter'], provides: 'pipe_port' });
    addSocket('pipe_intake', animGroup, [0, L.pipeCenterY, L.pipeRearZ], [0, Math.PI, 0], { accepts: ['pipe_port'], provides: 'pipe_port' });
    addSocket('top_stack', animGroup, [0, L.wallH, 0], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });

    addCollider({
        name: 'col_headwall_main', type: 'box', parentNode: animGroup,
        center: [0, L.wallH * 0.5, 0], halfExtents: [1.0, L.wallH * 0.5, L.wallD * 0.5 + 0.04], layer: 'architecture'
    });
    addCollider({
        name: 'col_pipe_barrel', type: 'box', parentNode: animGroup,
        center: [0, L.pipeCenterY, (L.pipeFrontZ + L.pipeRearZ) * 0.5],
        halfExtents: [L.rFlange, L.rFlange, (L.pipeFrontZ - L.pipeRearZ) * 0.5], layer: 'architecture'
    });
    addCollider({
        name: 'col_apron_floor', type: 'box', parentNode: animGroup,
        center: [0, L.apronH * 0.5, apronCenterZ], halfExtents: [1.0, L.apronH * 0.5, apronDepth * 0.5], layer: 'architecture'
    });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}