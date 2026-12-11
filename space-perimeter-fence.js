// Asset: space_perimeter_fence | Pack: boundary_fence | OpenPoly3D V1.0 Recipe
// Modular 2.0m sci-fi orbital perimeter barrier with energy containment beams, armored stanchions, and top security array.

export const meta = {
    id: 'space_perimeter_fence',
    name: 'Space Perimeter Fence',
    pack: 'boundary_fence',
    archetype: 'modular_2m_kit',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 2.0,
    placement: { surface: 'floor', clearanceRadius: 1.0, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_2m_snap', 'energy_barrier', 'perimeter_defense'],
    sceneTags: ['scifi', 'space', 'fence', 'barrier', 'perimeter', 'modular', 'security'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'orbital_white', options: ['orbital_white', 'mars_outpost', 'obsidian_sec'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        wallHeight: { type: 'number', group: 'proportion', default: 2.4, min: 2.0, max: 3.0, step: 0.2 },
        barrierBars: { type: 'number', group: 'structure', default: 3, min: 2, max: 5, step: 1 },
        topTrimStyle: { type: 'select', group: 'structure', default: 'cantilever_laser', options: ['cantilever_laser', 'sensor_array', 'flat_cap'] },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: { label: 'Orbital Laser Fence', values: { colorway: 'orbital_white', accentColor: '', wallHeight: 2.4, barrierBars: 3, topTrimStyle: 'cantilever_laser', nightMode: false } },
        compact_min: { label: 'Low Flat Barrier', values: { colorway: 'orbital_white', accentColor: '', wallHeight: 2.0, barrierBars: 2, topTrimStyle: 'flat_cap', nightMode: false } },
        grand_max: { label: 'High Mars Containment', values: { colorway: 'mars_outpost', accentColor: '', wallHeight: 3.0, barrierBars: 5, topTrimStyle: 'cantilever_laser', nightMode: false } },
        night_or_state: { label: 'Obsidian Night Array', values: { colorway: 'obsidian_sec', accentColor: '#00E5FF', wallHeight: 2.6, barrierBars: 4, topTrimStyle: 'sensor_array', nightMode: true } },
        alt_silhouette: { label: 'Mars Sensor Perimeter', values: { colorway: 'mars_outpost', accentColor: '#FF9E2C', wallHeight: 2.4, barrierBars: 2, topTrimStyle: 'sensor_array', nightMode: false } }
    },
    relatedAssets: ['space_airlock_gate', 'orbital_security_turret', 'colony_power_relay', 'modular_landing_pad_curb'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeCanvasDecal, mountSurfaceDecal,
        mountPivotAtLocal, makeRoundedBox, makeRecessedPanel,
        makeBeveledExtrude, makeLatheProfile, makeTaperedTube,
        bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['orbital_white', 'mars_outpost', 'obsidian_sec'], 'orbital_white');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const wallHeight = clamp(options.wallHeight, 2.0, 3.0, 2.4);
    const barrierBars = clampInt(options.barrierBars, 2, 5, 3);
    const topTrimStyle = pick(options.topTrimStyle, ['cantilever_laser', 'sensor_array', 'flat_cap'], 'cantilever_laser');
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, wallHeight, barrierBars, topTrimStyle, nightMode });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        orbital_white: { hull: '#D8E0E8', frame: '#3C4552', curb: '#6A7380', metal: '#A8B6C4', glass: '#7CE4FF', glow: '#00E5FF', hazard: '#F2B705' },
        mars_outpost: { hull: '#C96D4B', frame: '#3B3736', curb: '#7A6B62', metal: '#9CA4AE', glass: '#FFC68A', glow: '#FF9E2C', hazard: '#F5C43D' },
        obsidian_sec: { hull: '#343C47', frame: '#222730', curb: '#4E5560', metal: '#8F9CAA', glass: '#68D8FF', glow: '#00E5FF', hazard: '#FF5A36' }
    };
    const pal = PALETTES[colorway] || PALETTES.orbital_white;
    const glowHex = resolveHex(accentColor, pal.glow);

    const topCapH = topTrimStyle === 'flat_cap' ? 0.14 : (topTrimStyle === 'sensor_array' ? 0.34 : 0.36);
    const L = strictLayout({
        wallW: 2.0,
        wallH: wallHeight,
        curbH: 0.30,
        curbD: 0.38,
        lowerPanelH: 0.62,
        lowerWallTopY: 0.98,
        postX: 0.84,
        postW: 0.26,
        postD: 0.28,
        postTopY: wallHeight - topCapH,
        bayInnerW: 1.38,
        topCapH,
        barrierBars
    });

    const smooth = roleProfile.smoothness || 2.35;

    const matCurb = makeMat('mat_fence_curb', 'stone_mineral', {
        color: pal.curb, roughness: 0.88, metalness: 0.04,
        microTexture: true, microKind: 'stone', aoYRange: [0, L.wallH]
    });
    const matHull = makeMat('mat_fence_hull', 'primary_surface', {
        color: pal.hull, roughness: 0.56, metalness: 0.16,
        microTexture: true, microKind: 'panel_lines', aoYRange: [0, L.wallH]
    });
    const matFrame = makeMat('mat_fence_frame', 'secondary_trim', {
        color: pal.frame, roughness: 0.46, metalness: 0.28,
        microTexture: true, microKind: 'carbon_weave', aoYRange: [0, L.wallH]
    });
    const matMetal = makeMat('mat_fence_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.88
    });
    const matGlass = makeMat('mat_fence_shield', 'glass_clear', {
        color: pal.glass, roughness: 0.10, metalness: 0.15,
        transparent: true, opacity: nightMode ? 0.28 : 0.20, depthWrite: false
    });
    const matGlow = makeMat('mat_fence_emissive', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.45,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.45,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.65, nightUseAccent: true
    });

    const matDecalFront = makeCanvasDecal('mat_fence_decal_front', (ctx, w, h) => {
        ctx.fillStyle = '#202630';
        ctx.fillRect(0, 0, w, h);
        ctx.fillStyle = pal.hazard;
        const stripeW = 32;
        for (let sx = -h; sx < w + h; sx += stripeW * 2) {
            ctx.beginPath();
            ctx.moveTo(sx, 0);
            ctx.lineTo(sx + stripeW, 0);
            ctx.lineTo(sx + stripeW - 36, 48);
            ctx.lineTo(sx - 36, 48);
            ctx.closePath();
            ctx.fill();
        }
        ctx.fillStyle = '#181D25';
        ctx.fillRect(14, 58, w - 28, h - 72);
        ctx.strokeStyle = pal.hazard;
        ctx.lineWidth = 4;
        ctx.strokeRect(16, 60, w - 32, h - 76);
        ctx.fillStyle = '#F0F5FA';
        ctx.font = 'bold 42px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('SECTOR 04 // PERIMETER', w * 0.5, 118, w - 60);
        ctx.fillStyle = pal.hazard;
        ctx.font = 'bold 28px monospace';
        ctx.fillText('CAUTION: HIGH-ENERGY BARRIER', w * 0.5, 178, w - 60);
    }, { width: 512, height: 256, roughness: 0.48, metalness: 0.12, transparent: false });

    const matDecalRear = makeCanvasDecal('mat_fence_decal_rear', (ctx, w, h) => {
        ctx.fillStyle = '#252B35';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#9BA6B4';
        ctx.lineWidth = 6;
        ctx.strokeRect(10, 10, w - 20, h - 20);
        ctx.fillStyle = pal.hazard;
        ctx.fillRect(22, 22, w - 44, 42);
        ctx.fillStyle = '#151920';
        ctx.font = 'bold 26px monospace';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('HV-BUS 480V', w * 0.5, 44, w - 60);
        ctx.fillStyle = '#D7E0EA';
        ctx.font = 'bold 24px monospace';
        ctx.fillText('ACCESS PANEL B-2', w * 0.5, 118, w - 56);
        ctx.fillStyle = '#8FA0B2';
        ctx.font = '20px monospace';
        ctx.fillText('LOCKOUT BEFORE SERVICE', w * 0.5, 168, w - 56);
    }, { width: 256, height: 256, roughness: 0.52, metalness: 0.15, transparent: false });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.orbital_white;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_fence_curb) matByName.mat_fence_curb.color.set(p.curb);
        if (matByName.mat_fence_hull) matByName.mat_fence_hull.color.set(p.hull);
        if (matByName.mat_fence_frame) matByName.mat_fence_frame.color.set(p.frame);
        if (matByName.mat_fence_metal) matByName.mat_fence_metal.color.set(p.metal);
        if (matByName.mat_fence_shield) {
            matByName.mat_fence_shield.color.set(p.glass);
            matByName.mat_fence_shield.opacity = applied.nightMode ? 0.28 : 0.20;
        }
        if (matByName.mat_fence_emissive) {
            matByName.mat_fence_emissive.color.set(g);
            setDayEmissive(matByName.mat_fence_emissive, g, 0.45);
            setNightEmissive(matByName.mat_fence_emissive, g, 1.65);
        }
    });

    // 1. Base Foundation Curb (Exact 2.000m flush mating on X)
    const curbMesh = markNamedPart(makeMesh(
        'fence_curb_base',
        makeRoundedBox(L.wallW, L.curbH, L.curbD, 0.018, { segments: 2, smoothness: smooth, flatAxes: ['x'] }),
        matCurb
    ));
    curbMesh.position.set(0, L.curbH * 0.5, 0);
    animGroup.add(curbMesh);

    const kickPlate = makeMesh(
        'fence_kickplate',
        bakeConvexEdgeHighlight(makeRoundedBox(L.wallW - 0.008, 0.075, L.curbD + 0.028, 0.010, { segments: 1, smoothness: 2.5 })),
        matFrame
    );
    kickPlate.position.set(0, 0.0375, 0);
    animGroup.add(kickPlate);

    const rBolt = 0.022;
    const boltGeo = new THREE.CylinderGeometry(rBolt, rBolt * 1.15, 0.028, 6);
    for (const bx of [-0.56, 0, 0.56]) {
        for (const bz of [-1, 1]) {
            const bolt = makeMesh(`curb_anchor_bolt_${bx > 0 ? 'l' : (bx < 0 ? 'r' : 'c')}_${bz > 0 ? 'f' : 'b'}`, boltGeo, matMetal);
            bolt.position.set(bx, L.curbH + 0.010, bz * (L.curbD * 0.5 - 0.045));
            animGroup.add(bolt);
        }
    }
    boltGeo.dispose();

    // 2. Lower Armored Bulkhead Bay + Front/Rear Decals
    const lowerBulkhead = markNamedPart(makeMesh(
        'fence_lower_bulkhead',
        makeRecessedPanel(L.bayInnerW, L.lowerPanelH, 0.20, 0.065, 0.038, 0.012),
        matHull
    ));
    lowerBulkhead.position.set(0, L.curbH + L.lowerPanelH * 0.5, 0);
    animGroup.add(lowerBulkhead);

    mountSurfaceDecal('fence_hazard_plate_front', lowerBulkhead, matDecalFront, [0.84, 0.36], {
        face: '+z', insideRecess: true, recessDepth: 0.038, surfaceOffset: 0.0045
    });

    const lowerSill = markNamedPart(makeMesh(
        'fence_lower_sill',
        bakeConvexEdgeHighlight(makeRoundedBox(L.bayInnerW + 0.04, 0.075, 0.24, 0.014, { segments: 2, smoothness: smooth })),
        matFrame
    ));
    lowerSill.position.set(0, L.lowerWallTopY - 0.032, 0);
    animGroup.add(lowerSill);

    const rearBox = markNamedPart(makeMesh(
        'fence_rear_service_box',
        bakeConvexEdgeHighlight(makeRoundedBox(0.54, 0.42, 0.075, 0.014, { segments: 2, smoothness: 2.4 })),
        matFrame
    ));
    rearBox.position.set(-0.18, L.curbH + L.lowerPanelH * 0.5, -0.132);
    animGroup.add(rearBox);

    mountSurfaceDecal('fence_rear_service_decal', rearBox, matDecalRear, [0.34, 0.32], {
        face: '-z', surfaceOffset: 0.0045
    });

    const finGeo = makeRoundedBox(0.022, 0.34, 0.036, 0.006, 1, 2.5);
    for (let fi = 0; fi < 4; fi++) {
        const fin = makeMesh(`rear_cooling_fin_${fi + 1}`, finGeo, matMetal);
        fin.position.set(0.24 + fi * 0.095, L.curbH + L.lowerPanelH * 0.5, -0.112);
        animGroup.add(fin);
    }
    finGeo.dispose();

    // 3. Twin Heavy Sci-Fi Stanchion Pylons (Inset inside |x| <= 0.996m; flush couplers at ±1.000m)
    const postH = L.postTopY - L.curbH + 0.015;
    const postGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postW, postH, L.postD, 0.022, { segments: 2, smoothness: smooth }));
    const shoeGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postW + 0.04, 0.14, L.postD + 0.05, 0.016, { segments: 2, smoothness: smooth }));
    const capGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postW + 0.02, 0.085, L.postD + 0.03, 0.014, { segments: 2, smoothness: smooth }));
    const ribGeo = makeRoundedBox(0.068, postH - 0.24, 0.036, 0.008, 1, 2.5);
    const couplerGeo = makeRoundedBox(0.034, 0.22, 0.16, 0.008, { segments: 1, smoothness: 2.5, flatAxes: ['x'] });

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const px = sgn * L.postX;

        const post = markNamedPart(makeMesh(`stanchion_pylon_${tag}`, postGeo, matHull));
        post.position.set(px, L.curbH + postH * 0.5 - 0.015, 0);
        animGroup.add(post);

        const shoe = makeMesh(`stanchion_shoe_${tag}`, shoeGeo, matFrame);
        shoe.position.set(px, L.curbH + 0.065, 0);
        animGroup.add(shoe);

        const cap = makeMesh(`stanchion_cap_${tag}`, capGeo, matFrame);
        cap.position.set(px, L.postTopY + 0.028, 0);
        animGroup.add(cap);

        for (const zSgn of [-1, 1]) {
            const rib = makeMesh(`stanchion_rib_${tag}_${zSgn > 0 ? 'f' : 'b'}`, ribGeo, matFrame);
            rib.position.set(px, L.curbH + postH * 0.5, zSgn * (L.postD * 0.5 + 0.010));
            animGroup.add(rib);
        }

        // Flush interlocking side couplers at x = ±1.000m (center at ±0.983, width 0.034)
        for (const [ci, cy] of [[1, L.lowerWallTopY - 0.12], [2, L.postTopY - 0.24]]) {
            const coupler = makeMesh(`mating_coupler_${tag}_${ci}`, couplerGeo, matMetal);
            coupler.position.set(sgn * 0.983, cy, 0);
            animGroup.add(coupler);
        }
    }
    postGeo.dispose();
    shoeGeo.dispose();
    capGeo.dispose();
    ribGeo.dispose();
    couplerGeo.dispose();

    // Asymmetric Hero Detail: Left Pylon Telemetry Power Pod + Curved Conduit
    const powerPod = markNamedPart(makeMesh(
        'pylon_telemetry_pod',
        bakeConvexEdgeHighlight(makeRoundedBox(0.14, 0.34, 0.12, 0.014, { segments: 2, smoothness: 2.4 })),
        matFrame
    ));
    powerPod.position.set(L.postX, L.lowerWallTopY + 0.26, L.postD * 0.5 + 0.055);
    animGroup.add(powerPod);

    const podLed = makeMesh('pylon_telemetry_led', makeRoundedBox(0.08, 0.026, 0.018, 0.005, 1, 2.4), matGlow, false);
    podLed.position.set(L.postX, L.lowerWallTopY + 0.36, L.postD * 0.5 + 0.114);
    animGroup.add(podLed);

    const cableGeo = makeTaperedTube([
        [L.postX - 0.04, L.lowerWallTopY + 0.10, L.postD * 0.5 + 0.06],
        [L.postX - 0.10, L.lowerWallTopY - 0.16, L.postD * 0.5 + 0.08],
        [L.postX - 0.11, L.curbH + 0.12, L.postD * 0.5 + 0.05],
        [L.postX - 0.06, L.curbH - 0.02, L.postD * 0.5 + 0.01]
    ], 0.018, 12, 8);
    const powerCable = makeMesh('pylon_power_conduit', cableGeo, matMetal);
    animGroup.add(powerCable);
    cableGeo.dispose();

    // 4. Upper Energy Containment Bay (Bars + Shield + Center Stabilizer)
    const upperBotY = L.lowerWallTopY + 0.02;
    const upperTopY = L.postTopY - 0.04;
    const upperH = Math.max(0.45, upperTopY - upperBotY);

    const centerMullion = markNamedPart(makeMesh(
        'bay_center_stabilizer',
        bakeConvexEdgeHighlight(makeRoundedBox(0.065, upperH + 0.08, 0.11, 0.010, { segments: 2, smoothness: 2.5 })),
        matFrame
    ));
    centerMullion.position.set(0, upperBotY + upperH * 0.5, 0);
    animGroup.add(centerMullion);

    const shieldPane = markNamedPart(makeMesh(
        'bay_energy_shield_pane',
        makeRoundedBox(L.bayInnerW - 0.04, upperH - 0.04, 0.016, 0.004, 1, 2.4),
        matGlass, false
    ));
    shieldPane.position.set(0, upperBotY + upperH * 0.5, 0);
    animGroup.add(shieldPane);

    const rBeam = 0.016;
    const beamGeo = new THREE.CylinderGeometry(rBeam, rBeam, L.bayInnerW + 0.06, 10);
    beamGeo.rotateZ(Math.PI * 0.5);
    const guardGeo = makeRoundedBox(L.bayInnerW + 0.04, 0.018, 0.018, 0.004, 1, 2.4);
    const socketGeo = new THREE.CylinderGeometry(0.032, 0.036, 0.055, 8);
    socketGeo.rotateZ(Math.PI * 0.5);
    const clampGeo = makeRoundedBox(0.09, 0.052, 0.132, 0.008, 1, 2.4);

    for (let i = 0; i < L.barrierBars; i++) {
        const frac = (i + 1) / (L.barrierBars + 1);
        const by = upperBotY + upperH * frac;

        const beam = makeMesh(`energy_bar_${i + 1}`, beamGeo, matGlow, false);
        beam.position.set(0, by, 0);
        animGroup.add(beam);

        const guardF = makeMesh(`bar_guard_f_${i + 1}`, guardGeo, matMetal);
        guardF.position.set(0, by, 0.036);
        const guardB = makeMesh(`bar_guard_b_${i + 1}`, guardGeo, matMetal);
        guardB.position.set(0, by, -0.036);
        animGroup.add(guardF, guardB);

        const centerClamp = makeMesh(`bar_center_clamp_${i + 1}`, clampGeo, matMetal);
        centerClamp.position.set(0, by, 0);
        animGroup.add(centerClamp);

        for (const sgn of [-1, 1]) {
            const emSocket = makeMesh(`bar_emitter_${i + 1}_${sgn > 0 ? 'l' : 'r'}`, socketGeo, matMetal);
            emSocket.position.set(sgn * (L.postX - L.postW * 0.5 - 0.018), by, 0);
            animGroup.add(emSocket);
        }
    }
    beamGeo.dispose();
    guardGeo.dispose();
    socketGeo.dispose();
    clampGeo.dispose();

    // 5. Top Structural Header Beam (Exact 2.000m flush mating on X)
    const topCrossBeam = markNamedPart(makeMesh(
        'fence_top_header_beam',
        makeRoundedBox(L.wallW, 0.10, 0.18, 0.012, { segments: 1, smoothness: 2.5, flatAxes: ['x'] }),
        matFrame
    ));
    topCrossBeam.position.set(0, L.postTopY - 0.01, 0);
    animGroup.add(topCrossBeam);

    // 6. Top Security Trim Variants
    if (topTrimStyle === 'cantilever_laser') {
        const armShape = [
            [-0.06, 0.0], [0.06, 0.0], [0.26, L.topCapH - 0.04],
            [0.20, L.topCapH], [0.10, L.topCapH], [-0.06, 0.10]
        ];
        const armGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(armShape, 0.075, 0.008, { axis: 'x', cornerRadius: 0.010 }));
        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const arm = markNamedPart(makeMesh(`cantilever_arm_${tag}`, armGeo, matHull));
            arm.position.set(sgn * L.postX, L.postTopY + 0.04, 0);
            animGroup.add(arm);
        }
        armGeo.dispose();

        const wireGeo = new THREE.CylinderGeometry(0.009, 0.009, L.wallW - 0.008, 8);
        wireGeo.rotateZ(Math.PI * 0.5);
        for (const [wi, wy, wz] of [[1, L.postTopY + L.topCapH * 0.58, 0.12], [2, L.postTopY + L.topCapH - 0.03, 0.21]]) {
            const wire = makeMesh(`laser_wire_${wi}`, wireGeo, matGlow, false);
            wire.position.set(0, wy, wz);
            animGroup.add(wire);
        }
        wireGeo.dispose();

        const beaconPivot = markNamedPart(mountPivotAtLocal('beacon_core', animGroup, [-L.postX, L.postTopY + 0.07, -0.05], {
            role: 'status_beacon', kind: 'rigid_pivot', order: 'XYZ', axes: ['y']
        }));
        const bBase = makeMesh('beacon_housing', makeRoundedBox(0.11, 0.05, 0.11, 0.01, 1, 2.5), matMetal);
        bBase.position.set(0, 0.025, 0);
        const rDome = 0.042;
        const domeGeo = makeLatheProfile([[0, 0], [rDome, 0], [rDome * 0.94, 0.04], [rDome * 0.60, 0.072], [0, 0.082]], 12);
        const bLens = makeMesh('beacon_lens', domeGeo, matGlow, false);
        bLens.position.set(0, 0.045, 0);
        beaconPivot.add(bBase, bLens);
        domeGeo.dispose();
    } else if (topTrimStyle === 'sensor_array') {
        const bridge = markNamedPart(makeMesh(
            'sensor_top_bridge',
            bakeConvexEdgeHighlight(makeRoundedBox(1.88, 0.08, 0.22, 0.014, { segments: 2, smoothness: smooth })),
            matHull
        ));
        bridge.position.set(0, L.postTopY + 0.08, 0);
        animGroup.add(bridge);

        const rRadar = 0.095;
        const radarGeo = makeLatheProfile([
            [0, 0], [rRadar * 0.85, 0], [rRadar, 0.04], [rRadar * 0.96, 0.12], [rRadar * 0.65, 0.18], [0, 0.20]
        ], 14);
        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const dome = markNamedPart(makeMesh(`sensor_dome_${tag}`, radarGeo, matMetal));
            dome.position.set(sgn * 0.66, L.postTopY + 0.115, 0);
            animGroup.add(dome);
        }
        radarGeo.dispose();

        const beaconPivot = markNamedPart(mountPivotAtLocal('beacon_core', animGroup, [0, L.postTopY + 0.12, 0], {
            role: 'status_beacon', kind: 'rigid_pivot', order: 'XYZ', axes: ['y']
        }));
        const barHost = makeMesh('sensor_lightbar_housing', makeRoundedBox(0.46, 0.09, 0.14, 0.014, 2, 2.4), matFrame);
        barHost.position.set(0, 0.045, 0);
        const barGlow = makeMesh('sensor_lightbar_glow', makeRoundedBox(0.38, 0.036, 0.152, 0.008, 1, 2.4), matGlow, false);
        barGlow.position.set(0, 0.048, 0);
        beaconPivot.add(barHost, barGlow);

        const antGeo = new THREE.CylinderGeometry(0.006, 0.014, 0.22, 6);
        const ant = makeMesh('sensor_whip_antenna', antGeo, matMetal);
        ant.position.set(0.86, L.postTopY + 0.22, -0.05);
        animGroup.add(ant);
        antGeo.dispose();
    } else {
        const coping = markNamedPart(makeMesh(
            'fence_flat_coping',
            bakeConvexEdgeHighlight(makeRoundedBox(L.wallW - 0.008, 0.095, 0.26, 0.016, { segments: 2, smoothness: smooth, taper: 0.88 })),
            matHull
        ));
        coping.position.set(0, L.postTopY + 0.068, 0);
        animGroup.add(coping);

        const ledGeo = makeRoundedBox(0.14, 0.022, 0.022, 0.005, 1, 2.4);
        for (const sgn of [-1, 1]) {
            const led = makeMesh(`coping_status_led_${sgn > 0 ? 'l' : 'r'}`, ledGeo, matGlow, false);
            led.position.set(sgn * 0.56, L.postTopY + 0.072, 0.128);
            animGroup.add(led);
        }
        ledGeo.dispose();
    }

    addSocket('snap_left', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addAutoCollider(animGroup, { name: 'col_fence_main', type: 'box', parentNode: animGroup, layer: 'architecture' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}