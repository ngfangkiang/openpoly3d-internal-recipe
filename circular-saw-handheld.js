// Asset: circular_saw_handheld | Pack: factory_pack | OpenPoly3D V1.0 Recipe
// Model: Handheld Circular Saw with rotating blade and vinyl-chibi detailing.

export const meta = {
    id: 'circular_saw_handheld',
    name: 'Circular Saw Handheld',
    pack: 'factory_pack',
    archetype: 'handheld_weapon',
    rigClass: 'handheld_showcase',
    pivot: 'grip-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.35, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_melee', 'industrial_tool', 'rotating_blade', 'energy_core'],
    sceneTags: ['tool', 'saw', 'industrial', 'factory', 'vinyl_chibi', 'weapon'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 42, elevationDeg: 20, fillRatio: 0.74 },
    parameters: {
        bladeRadius: { type: 'number', group: 'proportion', default: 0.16, min: 0.12, max: 0.22, step: 0.02 },
        hasDustPort: { type: 'boolean', group: 'structure', default: true },
        hasLaserGuide: { type: 'boolean', group: 'structure', default: true },
        bladeTeeth: { type: 'number', group: 'proportion', default: 24, min: 12, max: 48, step: 6 },
        housingColor: { type: 'color', group: 'style', default: '' },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Industrial Hazard Saw', values: { bladeRadius: 0.16, hasDustPort: true, hasLaserGuide: true, bladeTeeth: 24, housingColor: '', nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Pocket Detail Cutter', values: { bladeRadius: 0.12, hasDustPort: false, hasLaserGuide: false, bladeTeeth: 18, housingColor: '#56A846', nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Heavy Demolition Saw', values: { bladeRadius: 0.22, hasDustPort: true, hasLaserGuide: true, bladeTeeth: 36, housingColor: '#C93B4B', nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Neon Overdrive Cutter', values: { bladeRadius: 0.18, hasDustPort: true, hasLaserGuide: true, bladeTeeth: 24, housingColor: '#2E333B', nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Enforcer Heavy Ripper', values: { bladeRadius: 0.16, hasDustPort: true, hasLaserGuide: false, bladeTeeth: 12, housingColor: '#D4A24C', nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['industrial_drill_handheld', 'hazardous_generator_prop', 'power_tool_charging_dock', 'stylized_welding_rig'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeBonePivot, mountPivotAtLocal,
        makeRoundedBox, makeBeveledExtrude, makeFaceted, makeLatheProfile,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart, addSocket,
        addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const bladeRadius = clamp(options.bladeRadius, 0.12, 0.22, 0.16);
    const hasDustPort = options.hasDustPort !== undefined ? Boolean(options.hasDustPort) : true;
    const hasLaserGuide = options.hasLaserGuide !== undefined ? Boolean(options.hasLaserGuide) : true;
    const bladeTeeth = clamp(options.bladeTeeth, 12, 48, 24);
    const housingColor = typeof options.housingColor === 'string' ? options.housingColor.trim() : '';
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ bladeRadius, hasDustPort, hasLaserGuide, bladeTeeth, housingColor, nightMode, scale: S });

    // Palette & Styles (Pop Mart Vinyl / Chibi style: Industrial orange, steel, dark grey, bright accents)
    const defHousing = '#FF9E2C'; // Bright hazard orange
    const resolvedHousing = resolveHex(housingColor, defHousing);
    const resolvedTrim = '#3A414A'; // Dark iron trim
    const resolvedSteel = '#B8C4D0'; // Bright steel for blade / guards
    const resolvedGlow = '#00E5FF';  // Cyber neon laser glow

    const L = strictLayout({
        S,
        gripLen: 0.15 * S,
        gripR: 0.024 * S,
        housingW: 0.14 * S,
        housingH: 0.15 * S,
        housingD: 0.13 * S,
        bladeR: bladeRadius * S,
        guardW: (bladeRadius + 0.02) * S,
        solePlateW: 0.13 * S,
        solePlateL: 0.28 * S,
        solePlateThick: 0.012 * S
    });

    // Material allocations
    const matHousing = makeMat('mat_saw_housing', 'primary_surface', { color: resolvedHousing, roughness: 0.42, metalness: 0.05, surfaceFinish: 'satin' });
    const matTrim = makeMat('mat_saw_trim', 'secondary_trim', { color: resolvedTrim, roughness: 0.48, metalness: 0.10, microKind: 'rubber' });
    const matMetal = makeMat('mat_saw_metal', 'metal_hardware', { color: resolvedSteel, roughness: 0.28, metalness: 0.55, hdrMetalness: 0.90 });
    const matLaser = makeMat('mat_saw_laser', 'emissive_core', {
        color: resolvedGlow, roughness: 0.10, metalness: 0.15,
        emissive: resolvedGlow, emissiveIntensity: nightMode ? 2.0 : 0.4,
        dayEmissive: resolvedGlow, dayEmissiveIntensity: 0.4, nightEmissive: resolvedGlow, nightEmissiveIntensity: 2.0, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const hCol = rHex(applied.housingColor, defHousing);
        const lGlow = rHex(applied.housingColor ? '' : '#00E5FF', '#00E5FF');
        if (matByName.mat_saw_housing) matByName.mat_saw_housing.color.set(hCol);
        if (matByName.mat_saw_laser) {
            matByName.mat_saw_laser.color.set(lGlow);
            setDayEmissive(matByName.mat_saw_laser, lGlow, 0.4);
            setNightEmissive(matByName.mat_saw_laser, lGlow, 2.0);
        }
    });

    // 1. Grip and Main Handle Frame (Grip sits at 0,0,0, providing standard weapon_melee)
    const handleFrameGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.gripR * 2.2, L.gripLen, L.gripR * 2.2, L.gripR * 0.4, 2, 2.3));
    const handleFrame = markNamedPart(makeMesh('saw_handle', handleFrameGeo, matTrim));
    handleFrame.position.set(0, 0, 0);
    animGroup.add(handleFrame);
    handleFrameGeo.dispose();

    // Trigger button
    const triggerGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.012 * S, 0.04 * S, 0.02 * S, 0.003 * S, 2));
    const trigger = markNamedPart(makeMesh('saw_trigger', triggerGeo, matLaser));
    trigger.position.set(0, -0.01 * S, 0.025 * S);
    animGroup.add(trigger);
    triggerGeo.dispose();

    // D-Handle / Loop Guard
    const loopPts = [
        [0, -L.gripLen * 0.4],
        [0.05 * S, -L.gripLen * 0.3],
        [0.08 * S, 0],
        [0.05 * S, L.gripLen * 0.3],
        [0, L.gripLen * 0.4]
    ];
    const loopGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(loopPts, 0.018 * S, 0.004 * S, { axis: 'x', cornerRadius: 0.006 * S }));
    const loopHandle = markNamedPart(makeMesh('saw_loop_guard', loopGeo, matHousing));
    loopHandle.position.set(0, 0, 0.03 * S);
    animGroup.add(loopHandle);
    loopGeo.dispose();

    // 2. Main Motor and Gear Housing (Offset forward along +Z from grip)
    const housingY = L.gripLen * 0.3;
    const housingZ = 0.08 * S;
    const mainHousingGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.housingW, L.housingH, L.housingD, 0.024 * S, 2, 2.2));
    const mainHousing = markNamedPart(makeMesh('saw_motor_housing', mainHousingGeo, matHousing));
    mainHousing.position.set(-0.02 * S, housingY, housingZ);
    animGroup.add(mainHousing);
    mainHousingGeo.dispose();

    // Ventilation cap on side of motor housing
    const ventCapGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0], [0.035 * S, 0], [0.035 * S, 0.01 * S], [0.03 * S, 0.016 * S], [0, 0.016 * S]
    ], 16));
    const ventCap = markNamedPart(makeMesh('saw_vent_cap', ventCapGeo, matTrim));
    ventCap.position.set(-L.housingW * 0.5 - 0.02 * S, housingY, housingZ);
    ventCap.rotation.z = Math.PI * 0.5; // Facing out on the -X side
    animGroup.add(ventCap);
    ventCapGeo.dispose();

    // Auxiliary Top Grab Handle
    const auxHandleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.08 * S, 0.025 * S, 0.025 * S, 0.006 * S, 2));
    const auxHandle = markNamedPart(makeMesh('saw_aux_handle', auxHandleGeo, matTrim));
    auxHandle.position.set(-0.02 * S, housingY + L.housingH * 0.48, housingZ + 0.02 * S);
    animGroup.add(auxHandle);
    auxHandleGeo.dispose();

    // 3. Blade Guard Assembly (Mounts on side of housing +X)
    const guardZOffset = housingZ + 0.01 * S;
    const guardX = 0.045 * S;
    const guardGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-L.guardW, 0],
        [-L.guardW * 0.86, L.guardW * 0.5],
        [-L.guardW * 0.5, L.guardW * 0.86],
        [0, L.guardW],
        [L.guardW * 0.5, L.guardW * 0.86],
        [L.guardW * 0.86, L.guardW * 0.5],
        [L.guardW, 0],
        [L.guardW * 0.5, -L.guardW * 0.5],
        [-L.guardW * 0.5, -L.guardW * 0.5]
    ], 0.035 * S, 0.006 * S, { axis: 'x', cornerRadius: 0.012 * S }));
    const bladeGuard = markNamedPart(makeMesh('saw_blade_guard', guardGeo, matMetal));
    bladeGuard.position.set(guardX, housingY - 0.02 * S, guardZOffset);
    animGroup.add(bladeGuard);
    guardGeo.dispose();

    // Dust port attached to the back top of the blade guard
    if (hasDustPort) {
        const portGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, 0], [0.012 * S, 0], [0.01 * S, 0.05 * S], [0, 0.05 * S]
        ], 12));
        const dustPort = markNamedPart(makeMesh('saw_dust_port', portGeo, matTrim));
        dustPort.position.set(guardX + 0.01 * S, housingY + L.guardW * 0.6, guardZOffset - L.guardW * 0.5);
        dustPort.rotation.x = -Math.PI * 0.25;
        animGroup.add(dustPort);
        portGeo.dispose();
    }

    // Laser Guide Sight
    if (hasLaserGuide) {
        const laserGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.015 * S, 0.015 * S, 0.04 * S, 0.003 * S, 2));
        const laserModule = markNamedPart(makeMesh('saw_laser_module', laserGeo, matTrim));
        laserModule.position.set(guardX - 0.01 * S, housingY + 0.05 * S, guardZOffset + L.guardW * 0.7);
        laserModule.rotation.x = Math.PI * 0.1;
        animGroup.add(laserModule);
        laserGeo.dispose();

        const emitterGeo = new THREE.SphereGeometry(0.006 * S, 8, 6);
        const laserEmitter = markNamedPart(makeMesh('saw_laser_emitter', emitterGeo, matLaser));
        laserEmitter.position.set(guardX - 0.01 * S, housingY + 0.044 * S, guardZOffset + L.guardW * 0.7 + 0.021 * S);
        animGroup.add(laserEmitter);
        emitterGeo.dispose();
    }

    // 4. Rotating Circular Blade (Rigged on a rotary_mechanism pivot to spin smoothly)
    const bladePivotY = housingY - 0.02 * S;
    const bladePivot = markNamedPart(mountPivotAtLocal('blade_pivot', animGroup, [guardX + 0.022 * S, bladePivotY, guardZOffset], {
        role: 'rotary_mechanism', order: 'XYZ', axes: ['x'],
        idleMotion: { spinRpm: 120, spinAxis: 'x', bobAmpMeters: 0, bobHz: 0 }
    }));

    // Generate circular saw teeth dynamically
    const ptsBlade = [];
    const teethCount = Math.floor(bladeTeeth);
    for (let i = 0; i < teethCount; i++) {
        const angStart = (i / teethCount) * Math.PI * 2;
        const angEnd = ((i + 0.7) / teethCount) * Math.PI * 2;
        const angTip = ((i + 0.85) / teethCount) * Math.PI * 2;

        const cosS = Math.cos(angStart);
        const sinS = Math.sin(angStart);
        const cosE = Math.cos(angEnd);
        const sinE = Math.sin(angEnd);
        const cosT = Math.cos(angTip);
        const sinT = Math.sin(angTip);

        // Blade plate circle
        ptsBlade.push([L.bladeR * 0.86 * cosS, L.bladeR * 0.86 * sinS]);
        ptsBlade.push([L.bladeR * 0.86 * cosE, L.bladeR * 0.86 * sinE]);
        // Sharp asymmetric hook teeth
        ptsBlade.push([L.bladeR * cosT, L.bladeR * sinT]);
    }

    const bladeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(ptsBlade, 0.004 * S, 0.001 * S, { axis: 'x', cornerRadius: 0.001 * S }));
    const bladeMesh = makeMesh('saw_blade_spinning', bladeGeo, matMetal);
    bladeMesh.rotation.y = Math.PI * 0.5; // Flat on the rotation disc plane
    bladePivot.add(bladeMesh);
    bladeGeo.dispose();

    // Central blade lock bolt
    const boltGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0], [0.016 * S, 0], [0.016 * S, 0.006 * S], [0.012 * S, 0.01 * S], [0, 0.01 * S]
    ], 8));
    const boltMesh = makeMesh('saw_blade_bolt', boltGeo, matTrim);
    boltMesh.rotation.y = Math.PI * 0.5;
    bladePivot.add(boltMesh);
    boltGeo.dispose();

    // 5. Sole Plate / Shoe (Base plate resting on work surface at bottom)
    const shoeY = housingY - L.guardW * 0.8;
    const solePlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.solePlateW, L.solePlateThick, L.solePlateL, 0.008 * S, 2, 2.1));
    const solePlate = markNamedPart(makeMesh('saw_sole_plate', solePlateGeo, matMetal));
    solePlate.position.set(0.01 * S, shoeY, guardZOffset);
    animGroup.add(solePlate);
    solePlateGeo.dispose();

    // Side metal adjustment lever / thumb screw on sole plate
    const leverGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.008 * S, 0.016 * S, 0.03 * S, 0.002 * S, 2));
    const lever = markNamedPart(makeMesh('saw_adjustment_lever', leverGeo, matHousing));
    lever.position.set(-L.solePlateW * 0.5 + 0.01 * S, shoeY + L.solePlateThick * 1.5, guardZOffset - 0.06 * S);
    animGroup.add(lever);
    leverGeo.dispose();

    // Brand graphic / Industrial Decal on top of motor housing
    const logoDecalMat = makeCanvasDecal('mat_saw_decal', (ctx2d, w, h) => {
        ctx2d.fillStyle = resolvedTrim;
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = resolvedHousing;
        ctx2d.lineWidth = 12;
        ctx2d.strokeRect(10, 10, w - 20, h - 20);
        ctx2d.fillStyle = resolvedHousing;
        ctx2d.font = 'bold 36px Arial';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('HAZARD', w * 0.5, h * 0.4, w * 0.8);
        ctx2d.fillStyle = resolvedGlow;
        ctx2d.font = '22px Courier';
        ctx2d.fillText('X-SERIES v1.0', w * 0.5, h * 0.7, w * 0.85);
    }, { width: 256, height: 256, roughness: 0.35, metalness: 0.20 });
    mountSurfaceDecal('saw_housing_logo', mainHousing, logoDecalMat, [0.06 * S, 0.06 * S], { face: '-x', surfaceOffset: 0.0045 * S, parent: animGroup });

    // Sockets & Colliders
    addSocket('grip', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'weapon_melee' });
    addSocket('grip_offhand', animGroup, [-0.02 * S, housingY + L.housingH * 0.48, housingZ + 0.02 * S], [0, 0, 0], { provides: 'weapon_melee' });
    addSocket('cutting_edge', animGroup, [guardX + 0.02 * S, shoeY - 0.01 * S, guardZOffset], [0, 0, 0], { accepts: ['vfx_spark_emitter', 'vfx_dust_spray'] });

    addAutoCollider(animGroup, { name: 'col_saw_main', type: 'box', axis: 'z', parentNode: animGroup, layer: 'equipment' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}