// Asset: ceramic_bathtub | Pack: interior | OpenPoly3D V1.0 Recipe
// Freestanding oval ceramic soaking tub with floor-mount gooseneck faucet, articulated mixer lever,
// rear supply valves, ergonomic headrest, translucent spa water, and optional sliding bath caddy.

export const meta = {
    id: 'ceramic_bathtub',
    name: 'Ceramic Bathtub',
    pack: 'interior',
    archetype: 'ergonomic_furniture',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.05, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['bath_soak', 'ergonomic_seating', 'faucet_control', 'surface_placement'],
    sceneTags: ['bathtub', 'ceramic', 'bathroom', 'furniture', 'interior', 'spa', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'porcelain_brass', options: ['porcelain_brass', 'sage_spa', 'obsidian_gold'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        tubLength: { type: 'number', group: 'proportion', default: 1.65, min: 1.40, max: 1.90, step: 0.05 },
        hasBathCaddy: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Porcelain Spa Tub', values: { colorway: 'porcelain_brass', accentColor: '', tubLength: 1.65, hasBathCaddy: true, openAmount: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Celadon Tub', values: { colorway: 'sage_spa', accentColor: '', tubLength: 1.40, hasBathCaddy: false, openAmount: 0.0, nightMode: false, scale: 0.90 } },
        grand_max: { label: 'Grand Obsidian Soaker', values: { colorway: 'obsidian_gold', accentColor: '', tubLength: 1.90, hasBathCaddy: true, openAmount: 0.8, nightMode: false, scale: 1.10 } },
        night_or_state: { label: 'Candlelit Night Soak', values: { colorway: 'porcelain_brass', accentColor: '#FF9E2C', tubLength: 1.65, hasBathCaddy: true, openAmount: 0.6, nightMode: true, scale: 1.05 } },
        alt_silhouette: { label: 'Minimalist Open Sage', values: { colorway: 'sage_spa', accentColor: '#00E5FF', tubLength: 1.75, hasBathCaddy: false, openAmount: 0.4, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['ceramic_pedestal_sink', 'spa_towel_warmer_rack', 'bathroom_vanity_cabinet', 'wooden_bath_stool'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, lodSeg, strictLayout,
        inferSpatialPropRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup,
        makeRoundedBox, makeLatheProfile, makeTaperedTube, makeStrutBetween, makeSmoothBlob,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart,
        addSocket, addCollider, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['porcelain_brass', 'sage_spa', 'obsidian_gold'], 'porcelain_brass');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const tubLength = clamp(options.tubLength, 1.40, 1.90, 1.65);
    const hasBathCaddy = options.hasBathCaddy !== undefined ? Boolean(options.hasBathCaddy) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, tubLength, hasBathCaddy, openAmount, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        porcelain_brass: {
            ceramic: '#F6F2EA', hardware: '#D4A24C', trim: '#3A414A',
            wood: '#9C6B3F', fabric: '#DDE5DC', water: '#8FD3F4',
            duck: '#F6C945', glow: '#FF9E2C'
        },
        sage_spa: {
            ceramic: '#C8D8CE', hardware: '#B8C4D0', trim: '#4A5260',
            wood: '#D8B98E', fabric: '#FFF6E5', water: '#9AE6DC',
            duck: '#FF8A80', glow: '#00E5FF'
        },
        obsidian_gold: {
            ceramic: '#2E333B', hardware: '#DFB25A', trim: '#22262E',
            wood: '#6E4726', fabric: '#E8D5C4', water: '#5FB3C8',
            duck: '#FFF6E5', glow: '#FF9E2C'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.porcelain_brass;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        tubL: tubLength * S,
        tubHalfL: tubLength * 0.5 * S,
        tubD: 0.82 * S,
        tubHalfD: 0.41 * S,
        tubH: 0.62 * S,
        rimThick: 0.055 * S,
        floorInnerY: 0.105 * S,
        plinthH: 0.045 * S,
        waterY: (0.35 + openAmount * 0.09) * S,
        faucetX: tubLength * 0.34 * S,
        faucetZ: -0.52 * S,
        faucetTopY: 0.90 * S,
        mixerY: 0.78 * S,
        caddyW: 0.24 * S,
        caddyD: 0.88 * S,
        caddyH: 0.026 * S,
        caddySlideMax: 0.24 * S,
        rColumn: 0.026 * S,
        rSpout: 0.015 * S,
        rHose: 0.008 * S,
        rFoot: 0.044 * S
    });

    const matCeramic = makeMat('mat_tub_ceramic', 'primary_surface', {
        color: pal.ceramic, roughness: 0.22, metalness: 0.04,
        clearcoat: 0.65, clearcoatRoughness: 0.12,
        weathering: roleProfile.weatheringPreset
    });
    const matHardware = makeMat('mat_tub_hardware', 'metal_hardware', {
        color: pal.hardware, roughness: 0.25, metalness: 0.56, hdrMetalness: 0.92
    });
    const matTrim = makeMat('mat_tub_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.84, metalness: 0.04, microKind: 'rubber'
    });
    const matWood = makeMat('mat_caddy_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.72, metalness: 0.02, microKind: 'wood'
    });
    const matFabric = makeMat('mat_spa_fabric', 'cloth_accent', {
        color: pal.fabric, roughness: 0.88, metalness: 0.01, microKind: 'cloth_fold'
    });
    const matWater = makeMat('mat_bath_water', 'glass_clear', {
        color: pal.water, roughness: 0.08, metalness: 0.06,
        transparent: true, opacity: 0.46, depthWrite: false, side: THREE.FrontSide
    });
    const matDuck = makeMat('mat_spa_duck', 'organic_skin', {
        color: pal.duck, roughness: 0.38, metalness: 0.02
    });
    const matGlow = makeMat('mat_spa_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.04,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.25,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.25,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    const matDialDecal = makeCanvasDecal('mat_faucet_dial_decal', (ctx, w, h) => {
        const cx = w * 0.5, cy = h * 0.5, r = w * 0.44;
        ctx.fillStyle = '#242A32';
        ctx.beginPath();
        ctx.arc(cx, cy, r, 0, Math.PI * 2);
        ctx.fill();
        ctx.lineWidth = 10;
        ctx.strokeStyle = '#3B82F6';
        ctx.beginPath();
        ctx.arc(cx, cy, r * 0.78, Math.PI * 0.85, Math.PI * 1.45);
        ctx.stroke();
        ctx.strokeStyle = '#EF4444';
        ctx.beginPath();
        ctx.arc(cx, cy, r * 0.78, Math.PI * 1.55, Math.PI * 2.15);
        ctx.stroke();
        ctx.fillStyle = '#F8FAFC';
        ctx.font = 'bold 34px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('38°C', cx, cy + 6, r * 1.3);
    }, { size: 256, clipCircle: true, roughness: 0.18, metalness: 0.10 });

    const matBookDecal = makeCanvasDecal('mat_spa_book_decal', (ctx, w, h) => {
        ctx.fillStyle = '#F5EFE2';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#8A6F4E';
        ctx.lineWidth = 8;
        ctx.strokeRect(16, 16, w - 32, h - 32);
        ctx.fillStyle = '#4A6B5D';
        ctx.beginPath();
        ctx.ellipse(w * 0.5, h * 0.42, w * 0.16, h * 0.20, -0.25, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#2F363D';
        ctx.font = 'bold 28px serif';
        ctx.textAlign = 'center';
        ctx.fillText('BOTANICAL', w * 0.5, h * 0.74, w - 48);
        ctx.font = '20px sans-serif';
        ctx.fillStyle = '#6B7280';
        ctx.fillText('SPA JOURNAL', w * 0.5, h * 0.86, w - 48);
    }, { width: 256, height: 320, transparent: false, roughness: 0.76, metalness: 0.02 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.porcelain_brass;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_tub_ceramic) matByName.mat_tub_ceramic.color.set(p.ceramic);
        if (matByName.mat_tub_hardware) matByName.mat_tub_hardware.color.set(p.hardware);
        if (matByName.mat_tub_trim) matByName.mat_tub_trim.color.set(p.trim);
        if (matByName.mat_caddy_wood) matByName.mat_caddy_wood.color.set(p.wood);
        if (matByName.mat_spa_fabric) matByName.mat_spa_fabric.color.set(p.fabric);
        if (matByName.mat_bath_water) matByName.mat_bath_water.color.set(p.water);
        if (matByName.mat_spa_duck) matByName.mat_spa_duck.color.set(p.duck);
        if (matByName.mat_spa_glow) {
            matByName.mat_spa_glow.color.set(g);
            setDayEmissive(matByName.mat_spa_glow, g, 0.25);
            setNightEmissive(matByName.mat_spa_glow, g, 1.55);
        }
    });

    // ---- 1. Primary Sculpted Freestanding Ceramic Basin (Watertight Double-Walled Oval Lathe) ----
    const rUnit = 0.50 * S;
    const scaleOvalX = L.tubHalfL / rUnit;
    const scaleOvalZ = L.tubHalfD / rUnit;
    const tubProfile = [
        [0, 0.022 * S],
        [rUnit * 0.76, 0.022 * S],
        [rUnit * 0.80, 0.055 * S],
        [rUnit * 0.86, 0.14 * S],
        [rUnit * 0.94, 0.28 * S],
        [rUnit * 0.99, 0.44 * S],
        [rUnit * 1.00, 0.56 * S],
        [rUnit * 0.99, 0.605 * S],
        [rUnit * 0.945, L.tubH],
        [rUnit * 0.895, 0.602 * S],
        [rUnit * 0.875, 0.54 * S],
        [rUnit * 0.835, 0.36 * S],
        [rUnit * 0.77, 0.20 * S],
        [rUnit * 0.70, 0.125 * S],
        [rUnit * 0.60, L.floorInnerY],
        [0, L.floorInnerY]
    ];
    const tubGeo = makeLatheProfile(tubProfile, lodSeg(32, 20), [scaleOvalX, 1.0, scaleOvalZ]);
    const tubMesh = markNamedPart(makeMesh('tub_ceramic_basin', tubGeo, matCeramic));
    animGroup.add(tubMesh);

    const plinthProfile = [
        [0, 0.004 * S],
        [rUnit * 0.73, 0.004 * S],
        [rUnit * 0.775, 0.016 * S],
        [rUnit * 0.775, L.plinthH],
        [rUnit * 0.72, L.plinthH + 0.008 * S],
        [0, L.plinthH + 0.008 * S]
    ];
    const plinthMesh = markNamedPart(makeMesh('tub_base_plinth', makeLatheProfile(plinthProfile, lodSeg(28, 18), [scaleOvalX, 1.0, scaleOvalZ]), matTrim));
    animGroup.add(plinthMesh);

    const ledStripProfile = [
        [0, 0.008 * S],
        [rUnit * 0.788, 0.008 * S],
        [rUnit * 0.788, 0.020 * S],
        [0, 0.020 * S]
    ];
    const ledStrip = makeMesh('tub_under_glow_strip', makeLatheProfile(ledStripProfile, lodSeg(24, 16), [scaleOvalX, 1.0, scaleOvalZ]), matGlow, false);
    animGroup.add(ledStrip);

    const footGeo = makeLatheProfile([
        [0, 0], [L.rFoot * 0.88, 0], [L.rFoot, 0.012 * S],
        [L.rFoot * 0.78, 0.036 * S], [0, 0.036 * S]
    ], 12);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const tag = `${sx > 0 ? 'r' : 'l'}_${sz > 0 ? 'f' : 'b'}`;
            const foot = makeMesh(`tub_level_foot_${tag}`, footGeo, matHardware);
            foot.position.set(sx * L.tubHalfL * 0.56, 0, sz * L.tubHalfD * 0.52);
            animGroup.add(foot);
        }
    }
    footGeo.dispose();

    // ---- 2. Basin Interior Hardware (Drain, Pop-Up Stopper, Overflow & Spa Water) ----
    const drainX = L.tubHalfL * 0.42;
    const drainRing = makeMesh('tub_drain_flange', makeLatheProfile([
        [0, 0], [0.044 * S, 0], [0.044 * S, 0.008 * S], [0.032 * S, 0.010 * S], [0, 0.006 * S]
    ], 14), matHardware);
    drainRing.position.set(drainX, L.floorInnerY - 0.002 * S, 0);
    const drainCap = makeMesh('tub_drain_stopper', makeLatheProfile([
        [0, 0], [0.028 * S, 0], [0.030 * S, 0.008 * S], [0.024 * S, 0.014 * S], [0, 0.015 * S]
    ], 14), matHardware);
    drainCap.position.set(drainX, L.floorInnerY + (0.004 + (1.0 - openAmount) * 0.008) * S, 0);
    animGroup.add(drainRing, drainCap);

    const overflowPlate = makeMesh('tub_overflow_plate', bakeConvexEdgeHighlight(makeRoundedBox(0.016 * S, 0.034 * S, 0.088 * S, 0.008 * S, 2, 2.4)), matHardware);
    overflowPlate.position.set(L.tubHalfL * 0.835, 0.465 * S, 0);
    overflowPlate.rotation.z = -0.18;
    animGroup.add(overflowPlate);

    const waterScaleFactor = 0.78 + openAmount * 0.035;
    const waterGeo = makeLatheProfile([
        [0, -0.008 * S], [rUnit * waterScaleFactor, -0.008 * S],
        [rUnit * waterScaleFactor, 0.006 * S], [0, 0.006 * S]
    ], lodSeg(26, 18), [scaleOvalX, 1.0, scaleOvalZ]);
    const waterMesh = markNamedPart(makeMesh('tub_spa_water', waterGeo, matWater, false));
    waterMesh.position.set(0, L.waterY, 0);
    animGroup.add(waterMesh);

    // ---- 3. Asymmetric Ergonomic Spa Headrest Pillow (-X Recline End) ----
    const pillowX = -L.tubHalfL * 0.90;
    const pillowMain = markNamedPart(makeMesh('tub_headrest_pillow', makeRoundedBox(0.095 * S, 0.165 * S, 0.34 * S, 0.038 * S, 3, 2.2), matFabric));
    pillowMain.position.set(pillowX + 0.042 * S, L.tubH - 0.042 * S, 0);
    pillowMain.rotation.z = 0.34;
    animGroup.add(pillowMain);

    for (const sz of [-1, 1]) {
        const strap = makeMesh(`tub_pillow_strap_${sz > 0 ? 'f' : 'b'}`, makeRoundedBox(0.11 * S, 0.022 * S, 0.048 * S, 0.008 * S, 2, 2.4), matFabric);
        strap.position.set(pillowX - 0.025 * S, L.tubH + 0.004 * S, sz * 0.095 * S);
        strap.rotation.z = -0.22;
        const weightTab = makeMesh(`tub_pillow_weight_${sz > 0 ? 'f' : 'b'}`, makeRoundedBox(0.026 * S, 0.085 * S, 0.056 * S, 0.008 * S, 2, 2.4), matTrim);
        weightTab.position.set(-L.tubHalfL * 0.995, L.tubH - 0.058 * S, sz * 0.095 * S);
        weightTab.rotation.z = -0.14;
        animGroup.add(strap, weightTab);
    }

    // ---- 4. Freestanding Floor-Mount Gooseneck Faucet & Shower Column (+X, -Z Corner) ----
    const fx = L.faucetX, fz = L.faucetZ;
    const flangeMesh = markNamedPart(makeMesh('faucet_floor_flange', makeLatheProfile([
        [0, 0], [0.072 * S, 0], [0.072 * S, 0.016 * S], [0.054 * S, 0.036 * S], [0.032 * S, 0.048 * S], [0, 0.048 * S]
    ], 16), matHardware));
    flangeMesh.position.set(fx, 0, fz);

    const columnMesh = markNamedPart(makeMesh('faucet_riser_column', makeLatheProfile([
        [0, 0.03 * S], [L.rColumn * 1.12, 0.03 * S], [L.rColumn * 1.04, 0.42 * S],
        [L.rColumn * 0.96, L.faucetTopY - 0.05 * S], [L.rColumn * 1.15, L.faucetTopY],
        [L.rColumn * 0.85, L.faucetTopY + 0.018 * S], [0, L.faucetTopY + 0.018 * S]
    ], 14), matHardware));
    columnMesh.position.set(fx, 0, fz);

    const mixerBody = markNamedPart(makeMesh('faucet_mixer_body', bakeConvexEdgeHighlight(makeRoundedBox(0.092 * S, 0.092 * S, 0.115 * S, 0.022 * S, 2, 2.4)), matHardware));
    mixerBody.position.set(fx, L.mixerY, fz + 0.022 * S);
    animGroup.add(flangeMesh, columnMesh, mixerBody);

    mountSurfaceDecal('faucet_temp_dial', mixerBody, matDialDecal, [0.054 * S, 0.054 * S], {
        face: '+z', shape: 'circle', surfaceOffset: 0.0045
    });

    const spoutPts = [
        [fx, L.faucetTopY - 0.015 * S, fz],
        [fx, L.faucetTopY + 0.115 * S, fz + 0.055 * S],
        [fx, L.faucetTopY + 0.125 * S, fz + 0.175 * S],
        [fx, L.faucetTopY - 0.025 * S, fz + 0.255 * S],
        [fx, L.faucetTopY - 0.105 * S, fz + 0.265 * S]
    ];
    const spoutMesh = markNamedPart(makeMesh('faucet_gooseneck_spout', makeTaperedTube(spoutPts, [L.rSpout * 1.15, L.rSpout, L.rSpout * 0.95, L.rSpout * 0.90, L.rSpout * 0.86], 20, 12), matHardware));
    const aeratorMesh = makeMesh('faucet_spout_aerator', makeLatheProfile([
        [0, 0], [L.rSpout * 1.05, 0], [L.rSpout * 1.05, 0.022 * S], [0, 0.022 * S]
    ], 12), matTrim);
    aeratorMesh.position.set(fx, L.faucetTopY - 0.122 * S, fz + 0.265 * S);
    animGroup.add(spoutMesh, aeratorMesh);

    if (openAmount > 0.08) {
        const streamH = (L.faucetTopY - 0.122 * S) - L.waterY;
        const streamMesh = makeMesh('faucet_water_stream', makeLatheProfile([
            [0, 0], [0.012 * S * openAmount, 0], [0.008 * S * openAmount, streamH], [0, streamH]
        ], 10), matWater, false);
        streamMesh.position.set(fx, L.waterY, fz + 0.265 * S);
        animGroup.add(streamMesh);
    }

    // Articulated Faucet Mixer Lever (Zeroed Rest Pose via makeOffsetGroup)
    const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [fx + 0.048 * S, L.mixerY, fz + 0.022 * S], {
        role: 'faucet_lever', kind: 'rigid_pivot', axes: ['x'],
        limitsDeg: { x: [-40, 0] }, defaultOpenRatio: openAmount
    }));
    const leverOff = makeOffsetGroup(leverPivot, 'lever_open_offset', { rot: [-openAmount * 0.62, 0, 0] });
    const leverHub = makeMesh('faucet_lever_hub', makeLatheProfile([
        [0, 0], [0.024 * S, 0], [0.024 * S, 0.032 * S], [0.018 * S, 0.040 * S], [0, 0.040 * S]
    ], 12), matHardware);
    leverHub.rotation.z = -Math.PI * 0.5;
    const leverArm = makeMesh('faucet_lever_handle', bakeConvexEdgeHighlight(makeRoundedBox(0.022 * S, 0.020 * S, 0.105 * S, 0.007 * S, 2, 2.4)), matHardware);
    leverArm.position.set(0.030 * S, 0.002 * S, 0.046 * S);
    const leverCap = makeMesh('faucet_lever_cap', makeRoundedBox(0.026 * S, 0.012 * S, 0.018 * S, 0.004 * S, 1, 2.5), matTrim);
    leverCap.position.set(0.030 * S, 0.002 * S, 0.088 * S);
    leverOff.add(leverHub, leverArm, leverCap);

    // Handheld Shower Wand, Cradle & Flexible Hose (Adds rich side & back_34 silhouette)
    const diverterKnob = makeMesh('faucet_diverter_knob', makeLatheProfile([
        [0, 0], [0.016 * S, 0], [0.016 * S, 0.028 * S], [0.020 * S, 0.034 * S], [0, 0.036 * S]
    ], 12), matTrim);
    diverterKnob.position.set(fx - 0.048 * S, L.mixerY, fz + 0.022 * S);
    diverterKnob.rotation.z = Math.PI * 0.5;
    animGroup.add(diverterKnob);

    makeStrutBetween('faucet_wand_cradle', [fx - 0.015 * S, L.mixerY - 0.01 * S, fz - 0.01 * S], [fx - 0.085 * S, L.mixerY + 0.015 * S, fz - 0.035 * S], 0.011 * S, matHardware, { parent: animGroup, embed: 0.012 * S });
    const wandHandle = markNamedPart(makeMesh('faucet_shower_wand', makeLatheProfile([
        [0, 0], [0.012 * S, 0], [0.015 * S, 0.14 * S], [0.022 * S, 0.175 * S], [0.038 * S, 0.215 * S], [0.032 * S, 0.228 * S], [0, 0.228 * S]
    ], 14), matHardware));
    wandHandle.position.set(fx - 0.088 * S, L.mixerY - 0.055 * S, fz - 0.035 * S);
    wandHandle.rotation.z = 0.18;
    const wandFace = makeMesh('faucet_wand_spray_face', makeLatheProfile([
        [0, 0], [0.032 * S, 0], [0.032 * S, 0.008 * S], [0, 0.008 * S]
    ], 12), matTrim);
    wandFace.position.set(fx - 0.125 * S, L.mixerY + 0.162 * S, fz - 0.035 * S);
    wandFace.rotation.z = 0.18;
    animGroup.add(wandHandle, wandFace);

    const hosePts = [
        [fx - 0.088 * S, L.mixerY - 0.052 * S, fz - 0.035 * S],
        [fx - 0.115 * S, 0.44 * S, fz - 0.065 * S],
        [fx - 0.075 * S, 0.24 * S, fz - 0.075 * S],
        [fx - 0.015 * S, 0.34 * S, fz - 0.045 * S],
        [fx - 0.010 * S, L.mixerY - 0.045 * S, fz - 0.012 * S]
    ];
    const hoseMesh = makeMesh('faucet_shower_hose', makeTaperedTube(hosePts, L.rHose, 20, 8), matTrim);
    animGroup.add(hoseMesh);

    // Rear Hot/Cold Floor Supply Stubs & Shutoff Valves (Back 3/4 Polish)
    for (const sx of [-1, 1]) {
        const tag = sx > 0 ? 'hot' : 'cold';
        const px = fx + sx * 0.075 * S;
        const pz = fz - 0.068 * S;
        makeStrutBetween(`faucet_supply_pipe_${tag}`, [px, 0, pz], [px, 0.14 * S, pz], 0.011 * S, matTrim, { parent: animGroup, embed: 0.008 * S });
        makeStrutBetween(`faucet_supply_elbow_${tag}`, [px, 0.135 * S, pz], [fx, 0.135 * S, fz], 0.010 * S, matHardware, { parent: animGroup, embed: 0.012 * S });
        const valveWheel = makeMesh(`faucet_shutoff_valve_${tag}`, makeLatheProfile([
            [0, 0], [0.022 * S, 0], [0.022 * S, 0.012 * S], [0.010 * S, 0.018 * S], [0, 0.018 * S]
        ], 10), matHardware);
        valveWheel.position.set(px, 0.14 * S, pz - 0.016 * S);
        valveWheel.rotation.x = -Math.PI * 0.5;
        animGroup.add(valveWheel);
    }

    // ---- 5. Optional Sliding Wooden Spa Bath Caddy (Structure Knob) ----
    let caddyHost = animGroup;
    if (hasBathCaddy) {
        const caddyPivot = markNamedPart(mountPivotAtLocal('caddy_slide_pivot', animGroup, [-0.04 * S, L.tubH + L.caddyH * 0.5, 0], {
            role: 'drawer_slide', kind: 'prismatic_slide', axes: ['x'],
            limitsMeters: { x: [-L.caddySlideMax, L.caddySlideMax] }, defaultOpenRatio: 0.5
        }));
        const caddyOff = makeOffsetGroup(caddyPivot, 'caddy_slide_offset', { pos: [0, 0, 0] });
        caddyHost = caddyOff;

        const caddyBoard = markNamedPart(makeMesh('bath_caddy_board', bakeConvexEdgeHighlight(makeRoundedBox(L.caddyW, L.caddyH, L.caddyD, 0.008 * S, 2, 2.4)), matWood));
        caddyOff.add(caddyBoard);

        for (const sz of [-1, 1]) {
            const cleat = makeMesh(`bath_caddy_cleat_${sz > 0 ? 'f' : 'b'}`, makeRoundedBox(L.caddyW * 0.78, 0.024 * S, 0.024 * S, 0.006 * S, 1, 2.5), matTrim);
            cleat.position.set(0, -L.caddyH * 0.5 - 0.010 * S, sz * (L.tubHalfD - 0.072 * S));
            caddyOff.add(cleat);
        }
        for (const sx of [-1, 1]) {
            const rail = makeMesh(`bath_caddy_rail_${sx > 0 ? 'r' : 'l'}`, makeRoundedBox(0.014 * S, 0.016 * S, L.caddyD * 0.88, 0.004 * S, 1, 2.5), matWood);
            rail.position.set(sx * (L.caddyW * 0.5 - 0.012 * S), L.caddyH * 0.5 + 0.007 * S, 0);
            caddyOff.add(rail);
        }

        const topY = L.caddyH * 0.5;

        // Spa Book on Angled Holder
        const bookMesh = markNamedPart(makeMesh('caddy_spa_book', makeRoundedBox(0.018 * S, 0.165 * S, 0.135 * S, 0.005 * S, 1, 2.5), matFabric));
        bookMesh.position.set(0.018 * S, topY + 0.074 * S, -0.15 * S);
        bookMesh.rotation.z = -0.32;
        caddyOff.add(bookMesh);
        mountSurfaceDecal('caddy_book_cover', bookMesh, matBookDecal, [0.118 * S, 0.148 * S], {
            face: '-x', surfaceOffset: 0.0045
        });

        // Scented Spa Candle with Night Glow Flame
        const candleJar = makeMesh('caddy_candle_jar', makeLatheProfile([
            [0, 0], [0.036 * S, 0], [0.039 * S, 0.078 * S], [0.032 * S, 0.082 * S], [0.030 * S, 0.068 * S], [0, 0.068 * S]
        ], 14), matCeramic);
        candleJar.position.set(-0.02 * S, topY - 0.002 * S, 0.08 * S);
        const candleFlame = makeMesh('caddy_candle_flame', makeLatheProfile([
            [0, 0], [0.008 * S, 0.010 * S], [0.005 * S, 0.024 * S], [0, 0.034 * S]
        ], 8), matGlow, false);
        candleFlame.position.set(-0.02 * S, topY + 0.066 * S, 0.08 * S);
        caddyOff.add(candleJar, candleFlame);

        // Pump Soap Dispenser
        const soapBottle = makeMesh('caddy_soap_bottle', makeLatheProfile([
            [0, 0], [0.032 * S, 0], [0.035 * S, 0.095 * S], [0.018 * S, 0.118 * S], [0.018 * S, 0.135 * S], [0, 0.135 * S]
        ], 14), matTrim);
        soapBottle.position.set(0.022 * S, topY - 0.002 * S, 0.21 * S);
        const soapPump = makeMesh('caddy_soap_pump', makeLatheProfile([
            [0, 0], [0.020 * S, 0], [0.020 * S, 0.018 * S], [0.008 * S, 0.018 * S], [0.008 * S, 0.038 * S], [0, 0.038 * S]
        ], 10), matHardware);
        soapPump.position.set(0.022 * S, topY + 0.128 * S, 0.21 * S);
        const soapNozzle = makeMesh('caddy_soap_nozzle', makeRoundedBox(0.042 * S, 0.010 * S, 0.012 * S, 0.004 * S, 1, 2.5), matHardware);
        soapNozzle.position.set(0.006 * S, topY + 0.162 * S, 0.21 * S);
        caddyOff.add(soapBottle, soapPump, soapNozzle);

        // Rolled Waffle Towel
        const towelMesh = makeMesh('caddy_rolled_towel', makeLatheProfile([
            [0, 0], [0.036 * S, 0], [0.038 * S, 0.15 * S], [0, 0.15 * S]
        ], 12), matFabric);
        towelMesh.position.set(-0.02 * S, topY + 0.034 * S, -0.34 * S);
        towelMesh.rotation.x = Math.PI * 0.5;
        towelMesh.rotation.z = 0.08;
        caddyOff.add(towelMesh);

        // Stylized Vinyl-Chibi Spa Duck Accent
        const duckBody = makeMesh('caddy_spa_duck_body', makeSmoothBlob(0.028 * S, { scaleX: 1.25, scaleY: 0.85, scaleZ: 0.95, amp: 0.04 }), matDuck);
        duckBody.position.set(-0.028 * S, topY + 0.020 * S, 0.28 * S);
        duckBody.rotation.y = 0.55;
        const duckHead = makeMesh('caddy_spa_duck_head', makeSmoothBlob(0.020 * S, { scaleX: 1.0, scaleY: 1.0, scaleZ: 1.0, amp: 0.02 }), matDuck);
        duckHead.position.set(-0.008 * S, topY + 0.044 * S, 0.295 * S);
        const duckBeak = makeMesh('caddy_spa_duck_beak', makeRoundedBox(0.016 * S, 0.009 * S, 0.014 * S, 0.004 * S, 1, 2.4), matGlow, false);
        duckBeak.position.set(0.006 * S, topY + 0.042 * S, 0.304 * S);
        caddyOff.add(duckBody, duckHead, duckBeak);
    }

    // ---- 6. Standard Sockets & Analytical Colliders ----
    addSocket('seat_point', animGroup, [-0.18 * S, 0.40 * S, 0], [0, Math.PI * 0.5, 0], { accepts: ['character_rider', 'prop_small'] });
    addSocket('interior_socket', animGroup, [0.16 * S, L.floorInnerY + 0.01 * S, 0], [0, 0, 0], { accepts: ['pickup', 'prop_small', 'vfx_status'] });
    addSocket('tabletop_center', caddyHost, hasBathCaddy ? [0, L.caddyH * 0.5, 0] : [0, L.tubH, 0], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });

    addAutoCollider([tubMesh, plinthMesh], { name: 'col_tub_main', type: 'box', parentNode: animGroup, layer: 'prop' });
    addCollider({
        name: 'col_faucet_column', type: 'capsule', parentNode: animGroup,
        center: [fx, L.faucetTopY * 0.5, fz + 0.04 * S],
        radius: 0.14 * S, height: L.faucetTopY + 0.12 * S, axis: 'y', layer: 'prop'
    });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}