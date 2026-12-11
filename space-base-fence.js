// Asset: space_base_fence | Pack: boundary_fence | OpenPoly3D V1.0 Recipe
// Modular 2.000m sci-fi space base perimeter fence with seamless flat-X mating pylons,
// optional energy containment beams, angled outrigger guards, and sensor beacon array.

export const meta = {
    id: 'space_base_fence',
    name: 'Space Base Fence',
    pack: 'boundary_fence',
    archetype: 'modular_2m_kit',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 2.0,
    placement: { surface: 'floor', clearanceRadius: 1.0, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_2m_snap', 'perimeter_barrier', 'energy_fence'],
    sceneTags: ['scifi', 'space', 'base', 'fence', 'barrier', 'modular', 'perimeter'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'lunar_white', options: ['lunar_white', 'mars_colony', 'orbital_stealth'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        fenceHeight: { type: 'number', group: 'proportion', default: 2.0, min: 1.6, max: 2.4, step: 0.2 },
        picketCount: { type: 'number', group: 'structure', default: 5, min: 3, max: 7, step: 1 },
        topTrimStyle: { type: 'select', group: 'structure', default: 'angled_guard', options: ['standard', 'angled_guard', 'sensor_array'] },
        hasEnergyField: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: {
            label: 'Lunar Outpost Guard',
            values: { colorway: 'lunar_white', accentColor: '', fenceHeight: 2.0, picketCount: 5, topTrimStyle: 'angled_guard', hasEnergyField: true, nightMode: false }
        },
        compact_min: {
            label: 'Low Bare Barrier',
            values: { colorway: 'lunar_white', accentColor: '', fenceHeight: 1.6, picketCount: 3, topTrimStyle: 'standard', hasEnergyField: false, nightMode: false }
        },
        grand_max: {
            label: 'Tall Mars Sensor Wall',
            values: { colorway: 'mars_colony', accentColor: '', fenceHeight: 2.4, picketCount: 7, topTrimStyle: 'sensor_array', hasEnergyField: true, nightMode: false }
        },
        night_or_state: {
            label: 'Orbital Night Lockdown',
            values: { colorway: 'orbital_stealth', accentColor: '#00E5FF', fenceHeight: 2.0, picketCount: 5, topTrimStyle: 'sensor_array', hasEnergyField: true, nightMode: true }
        },
        alt_silhouette: {
            label: 'Heavy Mars Outrigger',
            values: { colorway: 'mars_colony', accentColor: '#FF9E2C', fenceHeight: 2.2, picketCount: 4, topTrimStyle: 'angled_guard', hasEnergyField: false, nightMode: false }
        }
    },
    relatedAssets: ['space_base_gate', 'space_base_corner_pylon', 'space_base_watchtower', 'space_base_floodlight'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeStrutBetween,
        makeRoundedBox, makeBeveledExtrude, makeLatheProfile, makeTaperedTube,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['lunar_white', 'mars_colony', 'orbital_stealth'], 'lunar_white');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const fenceHeight = clamp(options.fenceHeight, 1.6, 2.4, 2.0);
    const picketCount = clampInt(options.picketCount, 3, 7, 5);
    const topTrimStyle = pick(options.topTrimStyle, ['standard', 'angled_guard', 'sensor_array'], 'angled_guard');
    const hasEnergyField = options.hasEnergyField !== undefined ? Boolean(options.hasEnergyField) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, fenceHeight, picketCount, topTrimStyle, hasEnergyField, nightMode });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags,
        colorway
    });

    const PALETTES = {
        lunar_white: {
            hull: '#DCE4EE',
            trim: '#4A5564',
            base: '#6C7582',
            metal: '#B8C4D0',
            hazard: '#F2B632',
            glow: '#00E5FF',
            glass: '#8FD3F4'
        },
        mars_colony: {
            hull: '#D47B4A',
            trim: '#4A3F3B',
            base: '#6E615B',
            metal: '#B4BAC2',
            hazard: '#F5C242',
            glow: '#FF9E2C',
            glass: '#FFD29D'
        },
        orbital_stealth: {
            hull: '#4B5566',
            trim: '#2A303B',
            base: '#3D4450',
            metal: '#96A4B5',
            hazard: '#E85D4A',
            glow: '#00E5FF',
            glass: '#6FC8F5'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.lunar_white;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        fenceW: 2.0,
        fenceH: fenceHeight,
        plinthH: 0.30,
        plinthD: 0.34,
        skirtH: 0.08,
        skirtD: 0.40,
        pylonW: 0.24,
        pylonD: 0.28,
        pylonCenterX: 0.88,
        pylonBotY: 0.18,
        pylonTopY: fenceHeight - 0.06,
        innerSpan: 1.52,
        railLowerY: 0.44,
        railUpperY: fenceHeight - 0.22,
        railH: 0.10,
        railD: 0.13,
        picketW: 0.056,
        picketD: 0.072,
        rBeam: 0.014,
        rBolt: 0.016,
        rConduit: 0.018
    });

    const smoothVal = clamp(roleProfile.smoothness, 2.2, 2.6, 2.4);

    const matBase = makeMat('mat_fence_base', 'stone_mineral', {
        color: pal.base,
        roughness: 0.86,
        metalness: 0.04,
        aoYRange: [0, L.fenceH],
        microKind: 'panel_lines'
    });
    const matHull = makeMat('mat_fence_hull', 'primary_surface', {
        color: pal.hull,
        roughness: 0.44,
        metalness: 0.14,
        aoYRange: [0, L.fenceH],
        microKind: 'panel_lines'
    });
    const matTrim = makeMat('mat_fence_trim', 'secondary_trim', {
        color: pal.trim,
        roughness: 0.56,
        metalness: 0.24,
        aoYRange: [0, L.fenceH],
        microKind: 'metal'
    });
    const matMetal = makeMat('mat_fence_metal', 'metal_hardware', {
        color: pal.metal,
        roughness: 0.28,
        metalness: 0.56,
        hdrMetalness: 0.88,
        microKind: 'metal'
    });
    const matHazard = makeMat('mat_fence_hazard', 'cloth_accent', {
        color: pal.hazard,
        roughness: 0.46,
        metalness: 0.08
    });
    const matGlass = makeMat('mat_fence_glass', 'glass_clear', {
        color: pal.glass,
        roughness: 0.10,
        metalness: 0.12,
        transparent: true,
        opacity: 0.28,
        depthWrite: false,
        side: THREE.FrontSide
    });
    const matEmissive = makeMat('mat_fence_emissive', 'emissive_core', {
        color: glowHex,
        roughness: 0.12,
        metalness: 0.05,
        emissive: glowHex,
        emissiveIntensity: nightMode ? 1.55 : 0.45,
        dayEmissive: glowHex,
        dayEmissiveIntensity: 0.45,
        nightEmissive: glowHex,
        nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });

    const matDecalFront = makeCanvasDecal('decal_sector_front', (ctx, w, h) => {
        ctx.fillStyle = '#2A303B';
        ctx.fillRect(0, 0, w, h);
        ctx.fillStyle = pal.hazard;
        const stripeW = 24;
        for (let sx = -h; sx < 104; sx += stripeW * 2) {
            ctx.beginPath();
            ctx.moveTo(sx, h);
            ctx.lineTo(sx + stripeW, h);
            ctx.lineTo(sx + stripeW + h * 0.65, 0);
            ctx.lineTo(sx + h * 0.65, 0);
            ctx.closePath();
            ctx.fill();
        }
        for (let sx = w - 104; sx < w + h; sx += stripeW * 2) {
            ctx.beginPath();
            ctx.moveTo(sx, h);
            ctx.lineTo(sx + stripeW, h);
            ctx.lineTo(sx + stripeW + h * 0.65, 0);
            ctx.lineTo(sx + h * 0.65, 0);
            ctx.closePath();
            ctx.fill();
        }
        ctx.fillStyle = '#2A303B';
        ctx.fillRect(108, 10, w - 216, h - 20);
        ctx.strokeStyle = pal.hazard;
        ctx.lineWidth = 4;
        ctx.strokeRect(112, 14, w - 224, h - 28);
        ctx.fillStyle = '#EEF4FA';
        ctx.font = 'bold 42px monospace';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('SEC-04 // PERIMETER', w * 0.5, h * 0.52, w - 248);
    }, { width: 512, height: 128, roughness: 0.48, metalness: 0.08, transparent: false });

    const matDecalRear = makeCanvasDecal('decal_warning_rear', (ctx, w, h) => {
        ctx.fillStyle = '#262B34';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = pal.hazard;
        ctx.lineWidth = 6;
        ctx.strokeRect(6, 6, w - 12, h - 12);
        ctx.fillStyle = pal.hazard;
        ctx.font = 'bold 34px monospace';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('HV-240V', w * 0.5, h * 0.52, w - 28);
    }, { width: 256, height: 128, roughness: 0.50, metalness: 0.08, transparent: false });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.lunar_white;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_fence_base) matByName.mat_fence_base.color.set(p.base);
        if (matByName.mat_fence_hull) matByName.mat_fence_hull.color.set(p.hull);
        if (matByName.mat_fence_trim) matByName.mat_fence_trim.color.set(p.trim);
        if (matByName.mat_fence_metal) matByName.mat_fence_metal.color.set(p.metal);
        if (matByName.mat_fence_hazard) matByName.mat_fence_hazard.color.set(p.hazard);
        if (matByName.mat_fence_glass) matByName.mat_fence_glass.color.set(p.glass);
        if (matByName.mat_fence_emissive) {
            matByName.mat_fence_emissive.color.set(g);
            setDayEmissive(matByName.mat_fence_emissive, g, 0.45);
            setNightEmissive(matByName.mat_fence_emissive, g, 1.55);
        }
    });

    // 1. Primary Massing: 2.000m Flat-X Mating Plinth & Base Footing Skirt
    const plinthMain = markNamedPart(makeMesh(
        'fence_plinth_main',
        makeRoundedBox(L.fenceW, L.plinthH, L.plinthD, 0.014, { segments: 2, smoothness: smoothVal, flatAxes: ['x'] }),
        matBase
    ));
    plinthMain.position.set(0, L.plinthH * 0.5, 0);
    animGroup.add(plinthMain);

    const baseSkirt = markNamedPart(makeMesh(
        'fence_base_skirt',
        makeRoundedBox(L.fenceW - 0.008, L.skirtH, L.skirtD, 0.012, 2, smoothVal),
        matTrim
    ));
    baseSkirt.position.set(0, L.skirtH * 0.5, 0);
    animGroup.add(baseSkirt);

    // Front armor plate & hazard sector stencil decal
    const frontPlate = markNamedPart(makeMesh(
        'plinth_armor_front',
        bakeConvexEdgeHighlight(makeRoundedBox(1.36, 0.16, 0.028, 0.008, 1, 2.5)),
        matTrim
    ));
    frontPlate.position.set(0, 0.19, L.plinthD * 0.5 + 0.008);
    animGroup.add(frontPlate);
    mountSurfaceDecal('decal_sector_front', frontPlate, matDecalFront, [1.24, 0.128], { face: '+z', surfaceOffset: 0.0045 });

    // Rear power junction box, conduit cable & rear warning plate (back_34 detail)
    const rearJunction = markNamedPart(makeMesh(
        'rear_junction_box',
        bakeConvexEdgeHighlight(makeRoundedBox(0.38, 0.24, 0.10, 0.012, 2, smoothVal)),
        matTrim
    ));
    rearJunction.position.set(-0.30, 0.22, -L.plinthD * 0.5 - 0.036);
    animGroup.add(rearJunction);

    const rearLed = makeMesh('rear_status_led', makeRoundedBox(0.10, 0.024, 0.018, 0.005, 1, 2.2), matEmissive, false);
    rearLed.position.set(-0.30, 0.28, -L.plinthD * 0.5 - 0.088);
    animGroup.add(rearLed);

    const conduitGeo = makeTaperedTube(
        [
            [-0.46, 0.24, -L.plinthD * 0.5 - 0.04],
            [-0.64, 0.22, -L.plinthD * 0.5 - 0.07],
            [-0.78, 0.34, -L.plinthD * 0.5 - 0.04],
            [-0.86, 0.44, -0.06]
        ],
        [L.rConduit, L.rConduit, L.rConduit, L.rConduit],
        12,
        8
    );
    const rearConduit = makeMesh('rear_conduit_cable', conduitGeo, matMetal);
    animGroup.add(rearConduit);

    const rearPlate = markNamedPart(makeMesh(
        'plinth_armor_rear',
        bakeConvexEdgeHighlight(makeRoundedBox(0.38, 0.15, 0.026, 0.008, 1, 2.5)),
        matTrim
    ));
    rearPlate.position.set(0.36, 0.19, -L.plinthD * 0.5 - 0.008);
    animGroup.add(rearPlate);
    mountSurfaceDecal('decal_warning_rear', rearPlate, matDecalRear, [0.32, 0.12], { face: '-z', surfaceOffset: 0.0045 });

    // 2. Twin Structural End Pylons (flat-X outer faces flush at x = +-1.000m)
    const pylonH = L.pylonTopY - L.pylonBotY;
    const pylonGeo = makeRoundedBox(L.pylonW, pylonH, L.pylonD, 0.016, { segments: 2, smoothness: smoothVal, flatAxes: ['x'] });
    const collarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.pylonW - 0.014, 0.10, L.pylonD + 0.05, 0.012, 2, smoothVal));
    const capGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.pylonW - 0.012, 0.09, L.pylonD + 0.036, 0.014, 2, smoothVal));
    const boltGeo = new THREE.CylinderGeometry(L.rBolt, L.rBolt, 0.024, 6);
    const hazardBandGeo = makeRoundedBox(L.pylonW - 0.018, 0.048, L.pylonD + 0.03, 0.006, 1, 2.4);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const px = sgn * L.pylonCenterX;

        const pylon = markNamedPart(makeMesh(`fence_pylon_${tag}`, pylonGeo, matHull));
        pylon.position.set(px, L.pylonBotY + pylonH * 0.5, 0);
        animGroup.add(pylon);

        const collarBot = makeMesh(`pylon_collar_bot_${tag}`, collarGeo, matTrim);
        collarBot.position.set(px, L.plinthH + 0.05, 0);
        animGroup.add(collarBot);

        const collarMid = makeMesh(`pylon_collar_mid_${tag}`, collarGeo, matTrim);
        collarMid.position.set(px, L.railLowerY + (L.railUpperY - L.railLowerY) * 0.52, 0);
        animGroup.add(collarMid);

        const hazardBand = makeMesh(`pylon_hazard_band_${tag}`, hazardBandGeo, matHazard);
        hazardBand.position.set(px, L.plinthH + 0.15, 0);
        animGroup.add(hazardBand);

        const cap = markNamedPart(makeMesh(`pylon_cap_${tag}`, capGeo, matTrim));
        cap.position.set(px, L.fenceH - 0.045, 0);
        animGroup.add(cap);

        // Front & rear hex anchor bolts on base collar
        for (const zSgn of [-1, 1]) {
            const bolt = makeMesh(`pylon_bolt_${tag}_${zSgn > 0 ? 'f' : 'b'}`, boltGeo, matMetal);
            bolt.rotation.x = Math.PI * 0.5;
            bolt.position.set(px, L.plinthH + 0.05, zSgn * (L.pylonD * 0.5 + 0.026));
            animGroup.add(bolt);
        }
    }
    pylonGeo.dispose();
    collarGeo.dispose();
    capGeo.dispose();
    boltGeo.dispose();
    hazardBandGeo.dispose();

    // 3. Horizontal Containment Rails & Top Heat-Sink Fins
    const railGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.innerSpan + 0.08, L.railH, L.railD, 0.012, 2, smoothVal));
    const railLower = markNamedPart(makeMesh('fence_rail_lower', railGeo, matHull));
    railLower.position.set(0, L.railLowerY, 0);
    animGroup.add(railLower);

    const railUpper = markNamedPart(makeMesh('fence_rail_upper', railGeo, matHull));
    railUpper.position.set(0, L.railUpperY, 0);
    animGroup.add(railUpper);
    railGeo.dispose();

    const finGeo = makeRoundedBox(0.036, 0.032, L.railD + 0.028, 0.006, 1, 2.4);
    for (let i = 0; i < 4; i++) {
        const fx = -0.48 + i * 0.32;
        const fin = makeMesh(`rail_heatsink_${i + 1}`, finGeo, matMetal);
        fin.position.set(fx, L.railUpperY + L.railH * 0.5 + 0.008, 0);
        animGroup.add(fin);
    }
    finGeo.dispose();

    // 4. Vertical Armored Pickets / Stanchions (Driven by picketCount structure knob)
    const picketH = L.railUpperY - L.railLowerY;
    const picketGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.picketW, picketH, L.picketD, 0.010, 2, smoothVal));
    const pCollarGeo = makeRoundedBox(L.picketW + 0.028, 0.056, L.picketD + 0.026, 0.008, 1, 2.4);
    const picketSpan = L.innerSpan * 0.78;

    for (let i = 0; i < picketCount; i++) {
        const t = picketCount > 1 ? i / (picketCount - 1) - 0.5 : 0;
        const px = t * picketSpan;

        const picket = makeMesh(`fence_picket_${i + 1}`, picketGeo, matTrim);
        picket.position.set(px, L.railLowerY + picketH * 0.5, 0);
        animGroup.add(picket);

        const cBot = makeMesh(`picket_collar_bot_${i + 1}`, pCollarGeo, matMetal);
        cBot.position.set(px, L.railLowerY + L.railH * 0.5 + 0.022, 0);
        animGroup.add(cBot);

        const cTop = makeMesh(`picket_collar_top_${i + 1}`, pCollarGeo, matMetal);
        cTop.position.set(px, L.railUpperY - L.railH * 0.5 - 0.022, 0);
        animGroup.add(cTop);
    }
    picketGeo.dispose();
    pCollarGeo.dispose();

    // 5. Optional Energy Containment Field (hasEnergyField structure knob)
    if (hasEnergyField) {
        const beamYs = [
            L.railLowerY + picketH * 0.28,
            L.railLowerY + picketH * 0.52,
            L.railLowerY + picketH * 0.76
        ];
        const nozzleGeo = makeLatheProfile(
            [[0, 0], [0.036, 0], [0.038, 0.024], [0.026, 0.052], [0.022, 0.068], [0, 0.068]],
            10
        );
        const beamGeo = new THREE.CylinderGeometry(L.rBeam, L.rBeam, L.innerSpan - 0.06, 8);

        for (let bi = 0; bi < beamYs.length; bi++) {
            const by = beamYs[bi];
            for (const sgn of [-1, 1]) {
                const tag = sgn > 0 ? 'l' : 'r';
                const nozzle = makeMesh(`plasma_emitter_${bi + 1}_${tag}`, nozzleGeo, matMetal);
                nozzle.rotation.z = sgn > 0 ? Math.PI * 0.5 : -Math.PI * 0.5;
                nozzle.position.set(sgn * (L.innerSpan * 0.5 + 0.01), by, 0);
                animGroup.add(nozzle);
            }
            const beam = markNamedPart(makeMesh(`energy_beam_${bi + 1}`, beamGeo, matEmissive, false));
            beam.rotation.z = Math.PI * 0.5;
            beam.position.set(0, by, 0);
            animGroup.add(beam);
        }
        nozzleGeo.dispose();
        beamGeo.dispose();

        const shieldH = picketH - 0.14;
        const shieldMesh = markNamedPart(makeMesh(
            'energy_shield_pane',
            makeRoundedBox(L.innerSpan - 0.06, shieldH, 0.012, 0.004, 1, 2.2),
            matGlass,
            false
        ));
        shieldMesh.position.set(0, L.railLowerY + picketH * 0.5, 0);
        animGroup.add(shieldMesh);
    }

    // 6. Top Security Trim Variations (topTrimStyle structure knob; all strictly |x| <= 0.994m)
    if (topTrimStyle === 'angled_guard') {
        const tipY = L.fenceH + 0.24;
        const tipZ = 0.24;
        const midY = L.fenceH + 0.11;
        const midZ = 0.12;

        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const px = sgn * L.pylonCenterX;

            makeStrutBetween(
                `outrigger_arm_${tag}`,
                [px, L.fenceH - 0.04, 0.02],
                [px, tipY, tipZ],
                [0.032, 0.024],
                matTrim,
                { embed: 0.016, radialSeg: 8, parent: animGroup }
            );
            makeStrutBetween(
                `outrigger_brace_${tag}`,
                [px, L.fenceH - 0.08, 0.11],
                [px, midY, midZ + 0.01],
                [0.016, 0.014],
                matMetal,
                { embed: 0.012, radialSeg: 6, parent: animGroup }
            );

            const tipCap = makeMesh(`outrigger_tip_${tag}`, makeRoundedBox(0.064, 0.056, 0.064, 0.010, 1, 2.4), matHazard);
            tipCap.position.set(px, tipY, tipZ);
            animGroup.add(tipCap);
        }

        const wireGeo = new THREE.CylinderGeometry(0.010, 0.010, L.pylonCenterX * 2, 8);
        const wireUpper = markNamedPart(makeMesh('guard_wire_upper', wireGeo, hasEnergyField ? matEmissive : matMetal, !hasEnergyField));
        wireUpper.rotation.z = Math.PI * 0.5;
        wireUpper.position.set(0, tipY, tipZ);
        animGroup.add(wireUpper);

        const wireMid = makeMesh('guard_wire_mid', wireGeo, matMetal);
        wireMid.rotation.z = Math.PI * 0.5;
        wireMid.position.set(0, midY, midZ);
        animGroup.add(wireMid);
        wireGeo.dispose();
    } else if (topTrimStyle === 'sensor_array') {
        const housingGeo = makeLatheProfile(
            [[0, 0], [0.072, 0], [0.076, 0.036], [0.064, 0.086], [0, 0.086]],
            12
        );
        const domeGeo = new THREE.SphereGeometry(0.058, 12, 8, 0, Math.PI * 2, 0, Math.PI * 0.55);
        const coreGeo = new THREE.OctahedronGeometry(0.028, 0);

        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const px = sgn * L.pylonCenterX;

            const housing = markNamedPart(makeMesh(`beacon_housing_${tag}`, housingGeo, matMetal));
            housing.position.set(px, L.fenceH - 0.01, 0);
            animGroup.add(housing);

            const core = markNamedPart(makeMesh(`beacon_core_${tag}`, coreGeo, matEmissive, false));
            core.position.set(px, L.fenceH + 0.095, 0);
            animGroup.add(core);

            const dome = makeMesh(`beacon_dome_${tag}`, domeGeo, matGlass, false);
            dome.position.set(px, L.fenceH + 0.072, 0);
            animGroup.add(dome);
        }
        housingGeo.dispose();
        domeGeo.dispose();
        coreGeo.dispose();

        const finGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
            [[-0.14, 0], [0.14, 0], [0.08, 0.14], [-0.10, 0.14]],
            0.06,
            0.008,
            { axis: 'z', cornerRadius: 0.010 }
        ));
        const sensorFin = markNamedPart(makeMesh('comms_sensor_fin', finGeo, matHull));
        sensorFin.position.set(0, L.railUpperY + L.railH * 0.5 - 0.01, 0);
        animGroup.add(sensorFin);
        finGeo.dispose();

        const mastGeo = makeTaperedTube([[0, 0, 0], [0, 0.16, 0], [0, 0.30, -0.015]], [0.014, 0.009, 0.005], 8, 8);
        const mast = makeMesh('comms_antenna_mast', mastGeo, matMetal);
        mast.position.set(0.05, L.railUpperY + L.railH * 0.5 + 0.11, 0);
        animGroup.add(mast);

        const mastTip = makeMesh('comms_antenna_led', new THREE.SphereGeometry(0.016, 8, 6), matEmissive, false);
        mastTip.position.set(0.05, L.railUpperY + L.railH * 0.5 + 0.41, -0.015);
        animGroup.add(mastTip);
    } else {
        const crownGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.17, 0.044, 0.22, 0.010, 1, 2.4));
        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const crown = makeMesh(`pylon_crown_${tag}`, crownGeo, matHull);
            crown.position.set(sgn * L.pylonCenterX, L.fenceH + 0.012, 0);
            animGroup.add(crown);
        }
        crownGeo.dispose();

        const clampGeo = makeRoundedBox(0.14, 0.036, L.railD + 0.036, 0.008, 1, 2.4);
        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const clampMesh = makeMesh(`rail_top_clamp_${tag}`, clampGeo, matTrim);
            clampMesh.position.set(sgn * 0.36, L.railUpperY + L.railH * 0.5 + 0.010, 0);
            animGroup.add(clampMesh);
        }
        clampGeo.dispose();
    }

    // 7. Standard Modular 2m Snap Sockets & Analytical Collider
    addSocket('snap_left', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('top_mount', animGroup, [0, L.fenceH, 0], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addAutoCollider(animGroup, { name: 'col_fence_main', type: 'box', parentNode: animGroup, layer: 'architecture' });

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