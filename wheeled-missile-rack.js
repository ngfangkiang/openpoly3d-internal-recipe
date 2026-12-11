// Asset: wheeled_missile_rack | Pack: military_tactics | OpenPoly3D V1.0 Recipe
// Tactical 4-wheel ordnance transport & elevating launch rack with 2-4 guided missiles,
// articulated tow-bar, hydraulic lift pistons, telemetry console, and 512px hazard stencils.

export const meta = {
    id: 'wheeled_missile_rack',
    name: 'Wheeled Missile Rack',
    pack: 'military_tactics',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16A_wheeled_aircraft',
    rigClass: 'wheeled_vehicle',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.95, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['driveable_vehicle', 'elevating_cradle', 'ordnance_rack'],
    sceneTags: ['military', 'missile', 'ordnance', 'trailer', 'rack', 'tactical', 'heavy_armor'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'olive_ordnance', options: ['olive_ordnance', 'desert_tactical', 'naval_deck'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        rackLength: { type: 'number', group: 'proportion', default: 2.5, min: 2.1, max: 2.9, step: 0.2 },
        missileCount: { type: 'number', group: 'structure', default: 3, min: 2, max: 4, step: 1 },
        cradleTilt: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.25 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Olive Triple Rack', values: { colorway: 'olive_ordnance', accentColor: '', rackLength: 2.5, missileCount: 3, cradleTilt: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Deck Pair', values: { colorway: 'naval_deck', accentColor: '', rackLength: 2.1, missileCount: 2, cradleTilt: 0.0, nightMode: false, scale: 0.9 } },
        grand_max: { label: 'Heavy Quad Elevated', values: { colorway: 'olive_ordnance', accentColor: '', rackLength: 2.9, missileCount: 4, cradleTilt: 0.75, nightMode: false, scale: 1.1 } },
        night_or_state: { label: 'Night Carrier Alert', values: { colorway: 'naval_deck', accentColor: '#00E5FF', rackLength: 2.5, missileCount: 3, cradleTilt: 0.5, nightMode: true, scale: 1.05 } },
        alt_silhouette: { label: 'Desert Quad Launch', values: { colorway: 'desert_tactical', accentColor: '#FF9E2C', rackLength: 2.7, missileCount: 4, cradleTilt: 1.0, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['tactical_radar_trailer', 'airbase_tow_tractor', 'hangar_ordnance_crate', 'mobile_sam_launcher'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeGroup, makeOffsetGroup, mountPivotAtLocal,
        buildVehicleWheel, buildTelescopingPiston,
        makeRoundedBox, makeBeveledExtrude, makeRecessedPanel, makeLatheProfile,
        makeTaperedTube, makeStrutBetween, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset,
        inferHeroMechVehicleRoleProfile
    } = K;

    const colorway = pick(options.colorway, ['olive_ordnance', 'desert_tactical', 'naval_deck'], 'olive_ordnance');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const rackLength = clamp(options.rackLength, 2.1, 2.9, 2.5);
    const missileCount = clampInt(options.missileCount, 2, 4, 3);
    const cradleTilt = clamp(options.cradleTilt, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, rackLength, missileCount, cradleTilt, nightMode, scale: S });

    const roleProfile = inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: meta.subArchetype, rigClass: meta.rigClass,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        olive_ordnance: {
            frame: '#4B5842', trim: '#2A302A', missile: '#D7DDE2', nose: '#323840',
            warheadBand: '#E6A82E', fin: '#46505A', rim: '#5B6454', caliper: '#C93B4B', light: '#FF9E2C'
        },
        desert_tactical: {
            frame: '#B69B74', trim: '#3D352B', missile: '#E5DFD3', nose: '#3A3632',
            warheadBand: '#D95D39', fin: '#5B5349', rim: '#9A8363', caliper: '#C93B4B', light: '#FF9E2C'
        },
        naval_deck: {
            frame: '#566474', trim: '#252B33', missile: '#EEF3F7', nose: '#2C333C',
            warheadBand: '#E8B838', fin: '#3F4A56', rim: '#7C8896', caliper: '#E63946', light: '#00E5FF'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.olive_ordnance;
    const lightHex = resolveHex(accentColor, pal.light);

    const cradleWBase = missileCount === 4 ? 1.34 : (missileCount === 3 ? 1.12 : 0.92);
    const L = strictLayout({
        S,
        length: rackLength * S,
        frameW: 1.02 * S,
        frameH: 0.14 * S,
        frameBotY: 0.34 * S,
        frameTopY: 0.48 * S,
        frameMidY: 0.41 * S,
        frontFrameZ: rackLength * 0.48 * S,
        rearFrameZ: -rackLength * 0.48 * S,
        rWheel: 0.28 * S,
        tireW: 0.18 * S,
        trackHalfW: 0.76 * S,
        frontAxleZ: rackLength * 0.33 * S,
        rearAxleZ: -rackLength * 0.33 * S,
        cradleW: cradleWBase * S,
        cradleLen: rackLength * 0.88 * S,
        cradlePivotY: 0.64 * S,
        cradlePivotZ: -rackLength * 0.36 * S,
        missileCount,
        missileLen: rackLength * 0.96 * S,
        rMissile: 0.092 * S,
        missileCenterY: 0.23 * S,
        missileSpacing: (missileCount === 4 ? 0.32 : (missileCount === 3 ? 0.36 : 0.44)) * S,
        towLen: 0.72 * S,
        tiltRad: cradleTilt * 0.56
    });

    const weather = roleProfile.weatheringPreset || 'subtle';
    const matFrame = makeMat('mat_rack_frame', 'primary_surface', {
        color: pal.frame, roughness: 0.54, metalness: 0.24, hdrMetalness: 0.42,
        microKind: 'panel_lines', weathering: weather
    });
    const matTrim = makeMat('mat_rack_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.44, metalness: 0.36, hdrMetalness: 0.62, weathering: weather
    });
    const matMissile = makeMat('mat_missile_body', 'primary_surface', {
        color: pal.missile, roughness: 0.34, metalness: 0.18, hdrClearcoat: 0.45,
        microKind: 'panel_lines', weathering: 'subtle'
    });
    const matNose = makeMat('mat_missile_nose', 'secondary_trim', {
        color: pal.nose, roughness: 0.32, metalness: 0.38, hdrMetalness: 0.68
    });
    const matFin = makeMat('mat_missile_fin', 'metal_hardware', {
        color: pal.fin, roughness: 0.30, metalness: 0.48, hdrMetalness: 0.78
    });
    const matBand = makeMat('mat_warhead_band', 'cloth_accent', {
        color: pal.warheadBand, roughness: 0.38, metalness: 0.12
    });
    const matBrass = makeMat('mat_rack_brass', 'metal_hardware', {
        color: '#D4A24C', roughness: 0.26, metalness: 0.56, hdrMetalness: 0.88
    });
    const matChrome = makeMat('mat_rack_chrome', 'metal_hardware', {
        color: '#D6DFE8', roughness: 0.18, metalness: 0.58, hdrMetalness: 0.92
    });
    const matTire = makeMat('mat_rack_tire', 'secondary_trim', {
        color: '#1F232A', roughness: 0.88, metalness: 0.02, microKind: 'rubber', aoAxis: 'radial_x'
    });
    const matRim = makeMat('mat_rack_rim', 'metal_hardware', {
        color: pal.rim, roughness: 0.34, metalness: 0.52, hdrMetalness: 0.82, aoAxis: 'radial_x'
    });
    const matRotor = makeMat('mat_rack_rotor', 'metal_hardware', {
        color: '#6C7480', roughness: 0.36, metalness: 0.54, hdrMetalness: 0.85, aoAxis: 'radial_x'
    });
    const matCaliper = makeMat('mat_rack_caliper', 'primary_surface', {
        color: pal.caliper, roughness: 0.28, metalness: 0.22, aoAxis: 'radial_x'
    });
    const matGlass = makeMat('mat_rack_glass', 'glass_clear', {
        color: '#8FD3F4', roughness: 0.10, metalness: 0.14, transparent: true, opacity: 0.54,
        side: THREE.FrontSide, depthWrite: false
    });
    const matLight = makeMat('mat_rack_beacon', 'emissive_core', {
        color: lightHex, roughness: 0.14, metalness: 0.06,
        emissive: lightHex, emissiveIntensity: nightMode ? 1.55 : 0.28,
        dayEmissive: lightHex, dayEmissiveIntensity: 0.28,
        nightEmissive: lightHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });
    const matTailLight = makeMat('mat_rack_taillight', 'emissive_core', {
        color: '#FF3242', roughness: 0.16, metalness: 0.06,
        emissive: '#FF3242', emissiveIntensity: nightMode ? 1.45 : 0.22,
        dayEmissive: '#FF3242', dayEmissiveIntensity: 0.22,
        nightEmissive: '#FF3242', nightEmissiveIntensity: 1.45, nightUseAccent: false
    });

    const matHazardDecal = makeCanvasDecal('mat_hazard_decal', (ctx, w, h) => {
        ctx.fillStyle = '#E8B229';
        ctx.fillRect(0, 0, w, h);
        ctx.fillStyle = '#1D2126';
        for (let x = -h; x < w + h; x += 56) {
            ctx.beginPath();
            ctx.moveTo(x, h);
            ctx.lineTo(x + 28, h);
            ctx.lineTo(x + 28 + h * 0.65, 0);
            ctx.lineTo(x + h * 0.65, 0);
            ctx.closePath();
            ctx.fill();
        }
        ctx.fillStyle = '#1A1E24';
        ctx.fillRect(w * 0.18, h * 0.18, w * 0.64, h * 0.64);
        ctx.strokeStyle = '#E8B229';
        ctx.lineWidth = 6;
        ctx.strokeRect(w * 0.19, h * 0.20, w * 0.62, h * 0.60);
        ctx.fillStyle = '#F5F7FA';
        ctx.font = 'bold 34px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('ORDNANCE // LIVE', w * 0.5, h * 0.5, w * 0.56);
    }, { width: 512, height: 128, roughness: 0.52, metalness: 0.06 });

    const matConsoleScreen = makeCanvasDecal('mat_console_screen', (ctx, w, h) => {
        ctx.fillStyle = '#0D171C';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#244A58';
        ctx.lineWidth = 4;
        ctx.strokeRect(10, 10, w - 20, h - 20);
        ctx.fillStyle = lightHex;
        ctx.font = 'bold 28px monospace';
        ctx.textAlign = 'left';
        ctx.fillText('RACK TELEMETRY', 28, 48, w - 56);
        ctx.fillStyle = '#56E39F';
        ctx.font = 'bold 22px monospace';
        ctx.fillText(`CELLS LOADED: 0${missileCount}`, 28, 92, w - 56);
        ctx.fillText(`ELEVATION: ${Math.round(cradleTilt * 32)} DEG`, 28, 128, w - 56);
        for (let i = 0; i < 4; i++) {
            const bx = 30 + i * 114;
            ctx.fillStyle = i < missileCount ? '#39D98A' : '#26343B';
            ctx.fillRect(bx, 160, 94, 52);
            ctx.fillStyle = '#0B1216';
            ctx.font = 'bold 22px monospace';
            ctx.textAlign = 'center';
            ctx.fillText(`M-0${i + 1}`, bx + 47, 194, 84);
        }
    }, {
        width: 512, height: 256, transparent: false, roughness: 0.22, metalness: 0.05,
        emissive: lightHex, emissiveIntensity: nightMode ? 0.95 : 0.22,
        dayEmissive: lightHex, dayEmissiveIntensity: 0.22,
        nightEmissive: lightHex, nightEmissiveIntensity: 0.95, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.olive_ordnance;
        const lx = rHex(applied.accentColor, p.light);
        if (matByName.mat_rack_frame) matByName.mat_rack_frame.color.set(p.frame);
        if (matByName.mat_rack_trim) matByName.mat_rack_trim.color.set(p.trim);
        if (matByName.mat_missile_body) matByName.mat_missile_body.color.set(p.missile);
        if (matByName.mat_missile_nose) matByName.mat_missile_nose.color.set(p.nose);
        if (matByName.mat_missile_fin) matByName.mat_missile_fin.color.set(p.fin);
        if (matByName.mat_warhead_band) matByName.mat_warhead_band.color.set(p.warheadBand);
        if (matByName.mat_rack_rim) matByName.mat_rack_rim.color.set(p.rim);
        if (matByName.mat_rack_caliper) matByName.mat_rack_caliper.color.set(p.caliper);
        if (matByName.mat_rack_beacon) {
            matByName.mat_rack_beacon.color.set(lx);
            setDayEmissive(matByName.mat_rack_beacon, lx, 0.28);
            setNightEmissive(matByName.mat_rack_beacon, lx, 1.55);
        }
        if (matByName.mat_console_screen) {
            setDayEmissive(matByName.mat_console_screen, lx, 0.22);
            setNightEmissive(matByName.mat_console_screen, lx, 0.95);
        }
    });

    const chassisPivot = markNamedPart(mountPivotAtLocal('chassis_pivot', animGroup, [0, 0, 0], {
        role: 'vehicle_chassis', order: 'YXZ', axes: ['x', 'z'], limitsDeg: { x: [-4, 4], z: [-4, 4] }
    }));

    // Primary chassis ladder frame (twin steel side beams, 4 crossbeams, recessed center deck)
    const railGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, L.frameH, L.length, 0.016 * S, 2, 2.5));
    for (const sgn of [-1, 1]) {
        const rail = makeMesh(`chassis_rail_${sgn > 0 ? 'l' : 'r'}`, railGeo, matFrame);
        rail.position.set(sgn * (L.frameW * 0.5 - 0.055 * S), L.frameMidY, 0);
        chassisPivot.add(rail);
    }
    railGeo.dispose();

    const crossGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.frameW - 0.18 * S, L.frameH * 0.78, 0.11 * S, 0.012 * S, 2, 2.5));
    for (const [idx, zFrac] of [-0.42, -0.14, 0.14, 0.42].entries()) {
        const cross = makeMesh(`chassis_cross_${idx + 1}`, crossGeo, matTrim);
        cross.position.set(0, L.frameMidY - 0.008 * S, L.length * zFrac);
        chassisPivot.add(cross);
    }
    crossGeo.dispose();

    const deckPlate = markNamedPart(makeMesh(
        'chassis_deck_plate',
        makeRecessedPanel(L.frameW - 0.16 * S, 0.055 * S, L.length * 0.86, 0.045 * S, 0.022 * S, 0.008 * S, { upAxis: '+y' }),
        matTrim
    ));
    deckPlate.position.set(0, L.frameTopY - 0.015 * S, 0);
    chassisPivot.add(deckPlate);

    // Front and rear heavy bumpers + hazard stencil decals + marker lights
    const frontBumper = markNamedPart(makeMesh(
        'front_bumper',
        bakeConvexEdgeHighlight(makeRoundedBox(L.frameW + 0.18 * S, 0.17 * S, 0.12 * S, 0.018 * S, 2, 2.5)),
        matFrame
    ));
    frontBumper.position.set(0, L.frameMidY + 0.01 * S, L.frontFrameZ + 0.05 * S);
    const rearBumper = markNamedPart(makeMesh(
        'rear_bumper',
        bakeConvexEdgeHighlight(makeRoundedBox(L.frameW + 0.22 * S, 0.18 * S, 0.13 * S, 0.018 * S, 2, 2.5)),
        matFrame
    ));
    rearBumper.position.set(0, L.frameMidY + 0.01 * S, L.rearFrameZ - 0.055 * S);
    chassisPivot.add(frontBumper, rearBumper);

    mountSurfaceDecal('front_hazard_stencil', frontBumper, matHazardDecal, [0.56 * S, 0.11 * S], {
        face: '+z', surfaceOffset: 0.0045, conformToSurface: 'auto', parent: chassisPivot
    });
    mountSurfaceDecal('rear_hazard_stencil', rearBumper, matHazardDecal, [0.58 * S, 0.12 * S], {
        face: '-z', surfaceOffset: 0.0045, conformToSurface: 'auto', parent: chassisPivot
    });

    const lampGeo = makeRoundedBox(0.11 * S, 0.055 * S, 0.028 * S, 0.008 * S, 1, 2.6);
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const fLamp = makeMesh(`front_marker_${tag}`, lampGeo, matLight, false);
        fLamp.position.set(sgn * (L.frameW * 0.45), L.frameMidY + 0.01 * S, L.frontFrameZ + 0.112 * S);
        const rLamp = makeMesh(`rear_taillight_${tag}`, lampGeo, matTailLight, false);
        rLamp.position.set(sgn * (L.frameW * 0.45), L.frameMidY + 0.01 * S, L.rearFrameZ - 0.122 * S);
        chassisPivot.add(fLamp, rLamp);
    }
    lampGeo.dispose();

    // Rear trunnion hinge pedestals + rear stabilizer screw jacks
    const trunnionPts = [[-0.10 * S, 0], [0.07 * S, 0.21 * S], [-0.07 * S, 0.21 * S]];
    const trunnionGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(trunnionPts, 0.08 * S, 0.01 * S, { axis: 'x' }));
    const jackGeo = makeLatheProfile([
        [0, 0], [0.065 * S, 0], [0.065 * S, 0.025 * S], [0.024 * S, 0.03 * S],
        [0.024 * S, 0.14 * S], [0.036 * S, 0.15 * S], [0.036 * S, 0.34 * S], [0, 0.34 * S]
    ], 10);
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const trunnion = makeMesh(`rear_trunnion_${tag}`, trunnionGeo, matTrim);
        trunnion.position.set(sgn * 0.44 * S, L.frameTopY - 0.015 * S, L.cradlePivotZ);
        chassisPivot.add(trunnion);

        const jack = makeMesh(`rear_stabilizer_jack_${tag}`, jackGeo, matTrim);
        jack.position.set(sgn * (L.frameW * 0.5 + 0.04 * S), 0.06 * S, L.rearFrameZ + 0.06 * S);
        chassisPivot.add(jack);
        makeStrutBetween(`jack_brace_${tag}`, [sgn * (L.frameW * 0.46), L.frameMidY, L.rearFrameZ + 0.06 * S], [sgn * (L.frameW * 0.5 + 0.04 * S), 0.34 * S, L.rearFrameZ + 0.06 * S], 0.022 * S, matFrame, { parent: chassisPivot });
    }
    trunnionGeo.dispose();
    jackGeo.dispose();

    // Articulated front A-frame tow-bar + lunette hitch ring
    const towbarPivot = markNamedPart(mountPivotAtLocal('towbar_pivot', chassisPivot, [0, L.frameMidY, L.frontFrameZ + 0.09 * S], {
        role: 'tow_hitch', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-48, 22] }
    }));
    const towbarOffset = makeOffsetGroup(towbarPivot, 'towbar_offset', { rot: [0.16, 0, 0] });
    for (const sgn of [-1, 1]) {
        makeStrutBetween(
            `towbar_arm_${sgn > 0 ? 'l' : 'r'}`,
            [sgn * 0.28 * S, 0, -0.02 * S],
            [0, 0, L.towLen],
            0.028 * S, matFrame, { parent: towbarOffset }
        );
    }
    makeStrutBetween('towbar_cross_brace', [-0.15 * S, 0, L.towLen * 0.46], [0.15 * S, 0, L.towLen * 0.46], 0.020 * S, matTrim, { parent: towbarOffset });
    const hitchCollar = makeMesh('towbar_hitch_collar', makeRoundedBox(0.11 * S, 0.08 * S, 0.11 * S, 0.014 * S, 2, 2.5), matTrim);
    hitchCollar.position.set(0, 0, L.towLen);
    const hitchRingGeo = new THREE.TorusGeometry(0.068 * S, 0.018 * S, 8, 16);
    hitchRingGeo.rotateX(Math.PI * 0.5);
    const hitchRing = makeMesh('towbar_lunette_ring', hitchRingGeo, matBrass);
    hitchRing.position.set(0, 0, L.towLen + 0.10 * S);
    hitchRingGeo.dispose();
    towbarOffset.add(hitchCollar, hitchRing);

    // Axles, suspension struts, protective wheel fenders, and 4 steerable/rolling wheels
    const fenderGeo = new THREE.TorusGeometry(L.rWheel + 0.055 * S, 0.028 * S, 6, 14, Math.PI * 0.86);
    fenderGeo.rotateY(Math.PI * 0.5);
    for (const [axleTag, zPos, canSteer] of [['f', L.frontAxleZ, true], ['r', L.rearAxleZ, false]]) {
        makeStrutBetween(`axle_beam_${axleTag}`, [-L.trackHalfW, L.rWheel, zPos], [L.trackHalfW, L.rWheel, zPos], 0.038 * S, matTrim, { parent: chassisPivot });
        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            makeStrutBetween(
                `suspension_strut_${axleTag}${side}`,
                [sgn * (L.frameW * 0.42), L.frameBotY + 0.03 * S, zPos],
                [sgn * (L.trackHalfW - 0.13 * S), L.rWheel + 0.02 * S, zPos],
                0.024 * S, matChrome, { parent: chassisPivot }
            );
            const fender = makeMesh(`wheel_fender_${axleTag}${side}`, fenderGeo, matTrim);
            fender.rotation.x = Math.PI * 0.07;
            fender.position.set(sgn * (L.trackHalfW - 0.01 * S), L.rWheel, zPos);
            chassisPivot.add(fender);

            const host = canSteer
                ? mountPivotAtLocal(`steer_${axleTag}${side}_pivot`, chassisPivot, [sgn * L.trackHalfW, L.rWheel, zPos], {
                    role: 'wheel_steer', axes: ['y'], limitsDeg: { y: [-28, 28] }
                })
                : chassisPivot;
            const wPivot = mountPivotAtLocal(`wheel_${axleTag}${side}_pivot`, host, canSteer ? [0, 0, 0] : [sgn * L.trackHalfW, L.rWheel, zPos], {
                role: 'wheel_roll', axes: ['x'], limitsDeg: { x: [-360, 360] }
            });
            buildVehicleWheel(`wheel_${axleTag}${side}`, wPivot, {
                scale: S, wheelR: L.rWheel, tireW: L.tireW, side, spokeCount: 6
            }, { tire: matTire, rim: matRim, rotor: matRotor, caliper: matCaliper });
        }
    }
    fenderGeo.dispose();

    // Hero Asymmetry (Left +X): Ordnance Telemetry & Arming Control Box + Rear-Left Safety Beacon Mast
    const consoleBox = markNamedPart(makeMesh(
        'telemetry_console_box',
        makeRecessedPanel(0.14 * S, 0.24 * S, 0.38 * S, 0.022 * S, 0.028 * S, 0.008 * S, { upAxis: '+x' }),
        matTrim
    ));
    consoleBox.position.set(L.frameW * 0.5 + 0.06 * S, L.frameMidY + 0.04 * S, 0.02 * S);
    chassisPivot.add(consoleBox);
    mountSurfaceDecal('telemetry_screen_decal', consoleBox, matConsoleScreen, [0.31 * S, 0.16 * S], {
        face: '+x', insideRecess: true, recessDepth: 0.024 * S, surfaceOffset: 0.004, parent: chassisPivot
    });
    const consoleGlass = makeMesh('telemetry_screen_glass', makeRoundedBox(0.012 * S, 0.175 * S, 0.325 * S, 0.004 * S, 1, 2.5), matGlass, false);
    consoleGlass.position.set(L.frameW * 0.5 + 0.125 * S, L.frameMidY + 0.04 * S, 0.02 * S);
    chassisPivot.add(consoleGlass);

    const beaconMastPos = [L.frameW * 0.5 + 0.04 * S, L.frameTopY, L.rearFrameZ + 0.02 * S];
    makeStrutBetween('beacon_mast', [beaconMastPos[0], L.frameMidY, beaconMastPos[2]], [beaconMastPos[0], L.frameTopY + 0.44 * S, beaconMastPos[2]], 0.016 * S, matTrim, { parent: chassisPivot });
    const beaconBase = makeMesh('beacon_base', makeLatheProfile([[0, 0], [0.046 * S, 0], [0.042 * S, 0.04 * S], [0, 0.04 * S]], 12), matTrim);
    beaconBase.position.set(beaconMastPos[0], L.frameTopY + 0.43 * S, beaconMastPos[2]);
    const beaconLens = makeMesh('beacon_lens', makeLatheProfile([[0, 0], [0.036 * S, 0], [0.034 * S, 0.065 * S], [0.018 * S, 0.088 * S], [0, 0.092 * S]], 12), matLight, false);
    beaconLens.position.set(beaconMastPos[0], L.frameTopY + 0.465 * S, beaconMastPos[2]);
    chassisPivot.add(beaconBase, beaconLens);

    // Hero Asymmetry (Right -X): Stowed Wheel Chock Basket + Twin Rubber Chocks + Umbilical Reel
    const chockBasket = makeMesh(
        'chock_storage_basket',
        makeRecessedPanel(0.16 * S, 0.14 * S, 0.38 * S, 0.018 * S, 0.085 * S, 0.006 * S, { upAxis: '+y' }),
        matTrim
    );
    chockBasket.position.set(-(L.frameW * 0.5 + 0.07 * S), L.frameMidY + 0.01 * S, -0.02 * S);
    chassisPivot.add(chockBasket);
    const chockGeo = makeBeveledExtrude([[-0.065 * S, 0], [0.065 * S, 0], [0.045 * S, 0.095 * S], [-0.045 * S, 0.025 * S]], 0.11 * S, 0.008 * S, { axis: 'x' });
    for (const [ci, cz] of [-0.10 * S, 0.06 * S].entries()) {
        const chock = makeMesh(`wheel_chock_${ci + 1}`, chockGeo, matBand);
        chock.position.set(-(L.frameW * 0.5 + 0.07 * S), L.frameMidY - 0.015 * S, cz);
        chassisPivot.add(chock);
    }
    chockGeo.dispose();
    const reelGeo = new THREE.TorusGeometry(0.085 * S, 0.022 * S, 8, 16);
    reelGeo.rotateY(Math.PI * 0.5);
    const cableReel = makeMesh('umbilical_cable_reel', reelGeo, matTrim);
    cableReel.position.set(-(L.frameW * 0.5 + 0.045 * S), L.frameMidY + 0.02 * S, 0.34 * S);
    reelGeo.dispose();
    chassisPivot.add(cableReel);

    // Elevating Missile Cradle Assembly (hinged at rear trunnions + twin hydraulic telescoping pistons)
    const cradlePivot = markNamedPart(mountPivotAtLocal('cradle_pivot', chassisPivot, [0, L.cradlePivotY, L.cradlePivotZ], {
        role: 'cradle_elevation', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-36, 0] }
    }));
    const cradleOffset = makeOffsetGroup(cradlePivot, 'cradle_offset', { rot: [-L.tiltRad, 0, 0] });

    const cradleFrontLocalZ = L.cradleLen - 0.16 * S;
    const cradleRearLocalZ = -0.16 * S;
    const cradleMidLocalZ = (cradleFrontLocalZ + cradleRearLocalZ) * 0.5;

    const cRailGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.075 * S, 0.095 * S, L.cradleLen, 0.012 * S, 2, 2.5));
    for (const sgn of [-1, 1]) {
        const cRail = makeMesh(`cradle_rail_${sgn > 0 ? 'l' : 'r'}`, cRailGeo, matFrame);
        cRail.position.set(sgn * (L.cradleW * 0.5 - 0.04 * S), 0, cradleMidLocalZ);
        cradleOffset.add(cRail);
    }
    cRailGeo.dispose();

    const saddleZPositions = [cradleRearLocalZ + L.cradleLen * 0.22, cradleRearLocalZ + L.cradleLen * 0.76];
    const cCrossGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.cradleW, 0.082 * S, 0.10 * S, 0.012 * S, 2, 2.5));
    for (const [idx, zLoc] of [cradleRearLocalZ + 0.06 * S, saddleZPositions[0], saddleZPositions[1], cradleFrontLocalZ - 0.06 * S].entries()) {
        const cCross = makeMesh(`cradle_crossbeam_${idx + 1}`, cCrossGeo, matTrim);
        cCross.position.set(0, -0.006 * S, zLoc);
        cradleOffset.add(cCross);
    }
    cCrossGeo.dispose();

    // Twin coupled hydraulic lift pistons (look_at_pair across chassis_pivot -> cradleOffset)
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        buildTelescopingPiston(
            `cradle_lift_piston_${tag}`,
            chassisPivot, [sgn * 0.38 * S, L.frameBotY + 0.04 * S, L.cradlePivotZ + 0.32 * S],
            cradleOffset, [sgn * 0.38 * S, -0.02 * S, 0.72 * S],
            [0.032 * S, 0.019 * S],
            { cylinder: matTrim, rod: matChrome },
            { maxStrokeRatio: 1.95 }
        );
    }

    // Shared missile & cradle saddle geometries
    const rM = L.rMissile;
    const mLen = L.missileLen;
    const missileBodyGeo = makeLatheProfile([
        [0, 0],
        [rM * 0.78, 0.01 * S],
        [rM * 0.96, mLen * 0.08],
        [rM, mLen * 0.14],
        [rM, mLen * 0.78],
        [rM * 0.88, mLen * 0.86],
        [rM * 0.62, mLen * 0.93],
        [rM * 0.34, mLen * 0.965],
        [0, mLen * 0.968]
    ], 16);
    missileBodyGeo.rotateX(Math.PI * 0.5);

    const seekerDomeGeo = makeLatheProfile([
        [0, 0],
        [rM * 0.38, 0],
        [rM * 0.35, mLen * 0.022],
        [rM * 0.22, mLen * 0.042],
        [0, mLen * 0.052]
    ], 14);
    seekerDomeGeo.rotateX(Math.PI * 0.5);

    const seekerCoreGeo = makeLatheProfile([
        [0, 0], [rM * 0.22, 0], [rM * 0.18, mLen * 0.024], [0, mLen * 0.030]
    ], 10);
    seekerCoreGeo.rotateX(Math.PI * 0.5);

    const bandGeo = makeLatheProfile([
        [rM * 0.98, 0], [rM + 0.005 * S, 0.004 * S],
        [rM + 0.005 * S, 0.11 * S], [rM * 0.98, 0.114 * S]
    ], 16);
    bandGeo.rotateX(Math.PI * 0.5);

    const nozzleGeo = makeLatheProfile([
        [0, -0.075 * S], [rM * 0.64, -0.075 * S], [rM * 0.74, -0.068 * S],
        [rM * 0.62, 0.015 * S], [0, 0.015 * S]
    ], 14);
    nozzleGeo.rotateX(Math.PI * 0.5);

    const rearFinGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [0, 0], [0.22 * S, 0], [0.16 * S, 0.105 * S], [0.02 * S, 0.095 * S]
    ], 0.012 * S, 0.003 * S, { axis: 'x' }));
    const midStrakeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [0, 0], [0.20 * S, 0], [0.14 * S, 0.062 * S], [0.02 * S, 0.052 * S]
    ], 0.010 * S, 0.0025 * S, { axis: 'x' }));

    const saddlePts = [
        [-0.105 * S, 0], [0.105 * S, 0], [0.105 * S, 0.165 * S],
        [0.078 * S, 0.165 * S], [0.058 * S, 0.128 * S], [0, 0.115 * S],
        [-0.058 * S, 0.128 * S], [-0.078 * S, 0.165 * S], [-0.105 * S, 0.165 * S]
    ];
    const saddleGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(saddlePts, 0.065 * S, 0.007 * S, { axis: 'z' }));

    const strapPts = [];
    for (let k = 0; k <= 8; k++) {
        const ang = (k / 8) * Math.PI;
        strapPts.push([Math.cos(ang) * (rM + 0.012 * S), Math.sin(ang) * (rM + 0.012 * S), 0]);
    }
    const strapGeo = makeTaperedTube(strapPts, 0.011 * S, { tubularSeg: 10, radialSeg: 6, profile: 'strap', aspect: 2.0 });
    const latchGeo = makeRoundedBox(0.032 * S, 0.042 * S, 0.006 * S, 1, 2.5);

    // Mount 2..4 complete guided missiles with saddles, clamping straps, and sockets
    const missileStartLocalZ = cradleMidLocalZ - mLen * 0.48;
    for (let i = 0; i < L.missileCount; i++) {
        const mIdx = i + 1;
        const xOff = (i - (L.missileCount - 1) * 0.5) * L.missileSpacing;
        const mGroup = markNamedPart(makeGroup(`missile_unit_${mIdx}`));
        mGroup.position.set(xOff, L.missileCenterY, missileStartLocalZ);
        cradleOffset.add(mGroup);

        mGroup.add(makeMesh(`missile_${mIdx}_body`, missileBodyGeo, matMissile));

        const dome = makeMesh(`missile_${mIdx}_seeker_dome`, seekerDomeGeo, matGlass, false);
        dome.position.set(0, 0, mLen * 0.955);
        const core = makeMesh(`missile_${mIdx}_seeker_core`, seekerCoreGeo, matLight, false);
        core.position.set(0, 0, mLen * 0.942);
        const band = makeMesh(`missile_${mIdx}_warhead_band`, bandGeo, matBand);
        band.position.set(0, 0, mLen * 0.68);
        const guideRing = makeMesh(`missile_${mIdx}_guide_ring`, bandGeo, matNose);
        guideRing.position.set(0, 0, mLen * 0.24);
        const nozzle = makeMesh(`missile_${mIdx}_nozzle`, nozzleGeo, matNose);
        nozzle.position.set(0, 0, 0);
        mGroup.add(dome, core, band, guideRing, nozzle);

        for (let f = 0; f < 4; f++) {
            const ang = (Math.PI * 0.25) + f * (Math.PI * 0.5);
            const finHost = makeGroup(`missile_${mIdx}_fin_host_${f + 1}`);
            finHost.rotation.z = ang;
            const rFin = makeMesh(`missile_${mIdx}_rear_fin_${f + 1}`, rearFinGeo, matFin);
            rFin.position.set(0, rM - 0.012 * S, mLen * 0.04);
            const mFin = makeMesh(`missile_${mIdx}_mid_strake_${f + 1}`, midStrakeGeo, matFin);
            mFin.position.set(0, rM - 0.012 * S, mLen * 0.46);
            finHost.add(rFin, mFin);
            mGroup.add(finHost);
        }

        // Twin U-shaped padded cradle saddles + upper retaining strap + brass toggle latch
        for (const [si, sz] of saddleZPositions.entries()) {
            const saddle = makeMesh(`missile_${mIdx}_saddle_${si + 1}`, saddleGeo, matTrim);
            saddle.position.set(xOff, 0.025 * S, sz);
            const strap = makeMesh(`missile_${mIdx}_strap_${si + 1}`, strapGeo, matFrame);
            strap.position.set(xOff, L.missileCenterY, sz);
            const latch = makeMesh(`missile_${mIdx}_latch_${si + 1}`, latchGeo, matBrass);
            latch.position.set(xOff + (rM + 0.018 * S), L.missileCenterY - 0.005 * S, sz);
            cradleOffset.add(saddle, strap, latch);
        }

        addSocket(`slot_${mIdx}`, cradleOffset, [xOff, L.missileCenterY, cradleMidLocalZ], [0, 0, 0], {
            accepts: ['projectile']
        });
    }

    missileBodyGeo.dispose();
    seekerDomeGeo.dispose();
    seekerCoreGeo.dispose();
    bandGeo.dispose();
    nozzleGeo.dispose();
    rearFinGeo.dispose();
    midStrakeGeo.dispose();
    saddleGeo.dispose();
    strapGeo.dispose();
    latchGeo.dispose();

    // Standard wheeled_vehicle sockets + analytical colliders
    addSocket('driver_seat', chassisPivot, [0, L.frameTopY + 0.08 * S, L.frontFrameZ + L.towLen * 0.85], [0, 0, 0], {
        accepts: ['character_driver']
    });
    addSocket('turret_muzzle', cradleOffset, [0, L.missileCenterY, missileStartLocalZ + mLen + 0.05 * S], [0, 0, 0], {
        accepts: ['vfx_muzzle']
    });

    addAutoCollider(chassisPivot, { name: 'col_rack_chassis', type: 'box', parentNode: chassisPivot, layer: 'vehicle' });
    addAutoCollider(cradleOffset, { name: 'col_missile_cradle', type: 'box', parentNode: cradleOffset, layer: 'vehicle' });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        subArchetype: meta.subArchetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'bottom-only',
        rigMetrics: {
            wheelRadius: Number(L.rWheel.toFixed(4)),
            wheelbase: Number((L.frontAxleZ - L.rearAxleZ).toFixed(4))
        }
    });
}