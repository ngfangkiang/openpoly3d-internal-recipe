// Asset: stainless_wire_whisk | Pack: ecommerce_product | OpenPoly3D V1.0 Recipe
// Commercial 18/10 stainless wire whisk showcase with staggered balloon/french/flat wire loops,
// machined ferrule bolster, ergonomic handle, and optional cantilevered countertop cradle stand.

export const meta = {
    id: 'stainless_wire_whisk',
    name: 'Stainless Wire Whisk',
    pack: 'ecommerce_product',
    archetype: 'web3d_showcase',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.45, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['web3d_showcase', 'culinary_tool', 'ergonomic_grip'],
    sceneTags: ['kitchenware', 'whisk', 'stainless_steel', 'culinary', 'ecommerce', 'product', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 28, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'brushed_steel', options: ['brushed_steel', 'matte_obsidian', 'copper_chef'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        whiskShape: { type: 'select', group: 'proportion', default: 'balloon', options: ['balloon', 'french', 'flat_sauce'] },
        wireLoopCount: { type: 'number', group: 'structure', default: 8, min: 6, max: 10, step: 2 },
        hasDisplayStand: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: '18/10 Balloon Whisk',
            values: { colorway: 'brushed_steel', accentColor: '', whiskShape: 'balloon', wireLoopCount: 8, hasDisplayStand: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Standalone French Whisk',
            values: { colorway: 'matte_obsidian', accentColor: '', whiskShape: 'french', wireLoopCount: 6, hasDisplayStand: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Chef Copper 10-Wire',
            values: { colorway: 'copper_chef', accentColor: '', whiskShape: 'balloon', wireLoopCount: 10, hasDisplayStand: true, nightMode: false, scale: 1.15 }
        },
        night_or_state: {
            label: 'Obsidian Studio Night',
            values: { colorway: 'matte_obsidian', accentColor: '#00E5FF', whiskShape: 'french', wireLoopCount: 8, hasDisplayStand: true, nightMode: true, scale: 1.05 }
        },
        alt_silhouette: {
            label: 'Flat Roux Sauce Whisk',
            values: { colorway: 'copper_chef', accentColor: '#FF9E2C', whiskShape: 'flat_sauce', wireLoopCount: 6, hasDisplayStand: true, nightMode: false, scale: 0.95 }
        }
    },
    relatedAssets: ['ceramic_mixing_bowl', 'chef_santoku_knife', 'copper_saucepan', 'digital_kitchen_scale'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        inferSpatialPropRoleProfile, makeMat, makeMesh, makeGroup,
        mountPivotAtLocal, mountOnBounds,
        makeRoundedBox, makeLatheProfile, makeTaperedTube, makeRecessedPanel,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['brushed_steel', 'matte_obsidian', 'copper_chef'], 'brushed_steel');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const whiskShape = pick(options.whiskShape, ['balloon', 'french', 'flat_sauce'], 'balloon');
    const wireLoopCount = clampInt(options.wireLoopCount, 6, 10, 8);
    const hasDisplayStand = options.hasDisplayStand !== undefined ? Boolean(options.hasDisplayStand) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, whiskShape, wireLoopCount, hasDisplayStand, nightMode, scale: S });

    const PALETTES = {
        brushed_steel: {
            handle: '#C8D2DC', handleRough: 0.34, handleMetal: 0.48, handleHdrMetal: 0.84,
            steel: '#DCE4EC', trim: '#D4A24C', stand: '#262B34', grip: '#2A303A', glow: '#00E5FF'
        },
        matte_obsidian: {
            handle: '#2D333D', handleRough: 0.78, handleMetal: 0.04, handleHdrMetal: 0.08,
            steel: '#C4CFD9', trim: '#B8C4D0', stand: '#1F242C', grip: '#1A1E25', glow: '#00E5FF'
        },
        copper_chef: {
            handle: '#C67A52', handleRough: 0.28, handleMetal: 0.54, handleHdrMetal: 0.88,
            steel: '#D8E0E8', trim: '#D8A652', stand: '#2B2420', grip: '#352A24', glow: '#FF9E2C'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.brushed_steel;
    const glowHex = resolveHex(accentColor, pal.glow);

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const shapeCfg = whiskShape === 'french'
        ? { wireH: 0.56, rBelly: 0.145, zFlatten: 1.0 }
        : whiskShape === 'flat_sauce'
            ? { wireH: 0.48, rBelly: 0.205, zFlatten: 0.34 }
            : { wireH: 0.52, rBelly: 0.215, zFlatten: 1.0 };

    const L = strictLayout({
        S,
        standFootH: 0.024 * S,
        standBaseY0: 0.018 * S,
        standBaseH: 0.078 * S,
        rStandBot: 0.205 * S,
        rStandTop: 0.182 * S,
        whiskBaseY: hasDisplayStand ? 0.155 * S : 0.0,
        buttH: 0.052 * S,
        handleH: 0.385 * S,
        ferruleH: 0.088 * S,
        rButt: 0.048 * S,
        rHandleMid: 0.064 * S,
        rFerrule: 0.060 * S,
        rWire: 0.0092 * S,
        wireH: shapeCfg.wireH * S,
        rBelly: shapeCfg.rBelly * S,
        zFlatten: shapeCfg.zFlatten
    });

    const matHandle = makeMat('mat_whisk_handle', 'primary_surface', {
        color: pal.handle, roughness: pal.handleRough, metalness: pal.handleMetal,
        hdrMetalness: pal.handleHdrMetal, microKind: colorway === 'matte_obsidian' ? 'rubber' : 'metal'
    });
    const matSteel = makeMat('mat_whisk_steel', 'metal_hardware', {
        color: pal.steel, roughness: 0.20, metalness: 0.56, hdrMetalness: 0.92, hdrClearcoat: 0.35
    });
    const matTrim = makeMat('mat_whisk_trim', 'metal_hardware', {
        color: pal.trim, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
    });
    const matGrip = makeMat('mat_whisk_grip', 'secondary_trim', {
        color: pal.grip, roughness: 0.84, metalness: 0.03, microKind: 'rubber'
    });
    const matStand = makeMat('mat_whisk_stand', 'secondary_trim', {
        color: pal.stand, roughness: 0.76, metalness: 0.06, microKind: 'rubber'
    });
    const matPlug = makeMat('mat_whisk_plug', 'secondary_trim', {
        color: '#363D47', roughness: 0.62, metalness: 0.28
    });
    const matGlow = makeMat('mat_whisk_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.28,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
        nightUseAccent: true
    });

    const matPlaque = makeCanvasDecal('mat_whisk_plaque_decal', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#121720';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 8;
        ctx2d.strokeRect(12, 12, w - 24, h - 24);
        ctx2d.fillStyle = '#F2F6FA';
        ctx2d.font = 'bold 44px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('18/10 PRO WHISK', w * 0.5, h * 0.40, w - 64);
        ctx2d.fillStyle = glowHex;
        ctx2d.font = 'bold 24px monospace';
        ctx2d.fillText('CULINARY SERIES', w * 0.5, h * 0.74, w - 80);
    }, {
        width: 512, height: 160, transparent: false,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.24,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.20, nightUseAccent: true
    });

    const matCrest = makeCanvasDecal('mat_whisk_crest_decal', (ctx2d, w, h) => {
        const cx = w * 0.5;
        const cy = h * 0.5;
        ctx2d.fillStyle = '#1A2029';
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, w * 0.46, 0, Math.PI * 2);
        ctx2d.fill();
        ctx2d.strokeStyle = pal.trim;
        ctx2d.lineWidth = 10;
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, w * 0.40, 0, Math.PI * 2);
        ctx2d.stroke();
        ctx2d.fillStyle = '#F2F6FA';
        ctx2d.font = 'bold 58px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('18/10', cx, cy + 2, w * 0.62);
    }, { width: 256, height: 256, clipCircle: true, roughness: 0.28, metalness: 0.35 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive, setBasePbr }) => {
        const p = PALETTES[applied.colorway] || PALETTES.brushed_steel;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_whisk_handle) {
            matByName.mat_whisk_handle.color.set(p.handle);
            setBasePbr(matByName.mat_whisk_handle, { roughness: p.handleRough, metalness: p.handleMetal, hdrMetalness: p.handleHdrMetal });
        }
        if (matByName.mat_whisk_steel) matByName.mat_whisk_steel.color.set(p.steel);
        if (matByName.mat_whisk_trim) matByName.mat_whisk_trim.color.set(p.trim);
        if (matByName.mat_whisk_grip) matByName.mat_whisk_grip.color.set(p.grip);
        if (matByName.mat_whisk_stand) matByName.mat_whisk_stand.color.set(p.stand);
        if (matByName.mat_whisk_glow) {
            matByName.mat_whisk_glow.color.set(g);
            setDayEmissive(matByName.mat_whisk_glow, g, 0.28);
            setNightEmissive(matByName.mat_whisk_glow, g, 1.45);
        }
        if (matByName.mat_whisk_plaque_decal) {
            setDayEmissive(matByName.mat_whisk_plaque_decal, g, 0.24);
            setNightEmissive(matByName.mat_whisk_plaque_decal, g, 1.20);
        }
    });

    let standGroup = null;
    if (hasDisplayStand) {
        standGroup = makeGroup('whisk_stand_group');
        animGroup.add(standGroup);

        const standBaseGeo = makeLatheProfile([
            [0, L.standBaseY0],
            [L.rStandBot * 0.94, L.standBaseY0],
            [L.rStandBot, L.standBaseY0 + 0.012 * S],
            [L.rStandBot, L.standBaseY0 + 0.052 * S],
            [L.rStandTop, L.standBaseY0 + L.standBaseH - 0.008 * S],
            [L.rStandTop * 0.92, L.standBaseY0 + L.standBaseH],
            [0, L.standBaseY0 + L.standBaseH]
        ], 28);
        const standBase = markNamedPart(makeMesh('whisk_stand_base', standBaseGeo, matStand));
        standGroup.add(standBase);

        const footGeo = makeRoundedBox(0.054 * S, L.standFootH, 0.054 * S, 0.008 * S, 2, roleProfile.smoothness);
        for (let i = 0; i < 4; i++) {
            const ang = Math.PI * 0.25 + i * Math.PI * 0.5;
            const foot = makeMesh(`whisk_stand_foot_${i + 1}`, footGeo, matGrip);
            foot.position.set(Math.cos(ang) * (L.rStandBot * 0.72), L.standFootH * 0.5, Math.sin(ang) * (L.rStandBot * 0.72));
            standGroup.add(foot);
        }
        footGeo.dispose();

        const trimRingGeo = makeLatheProfile([
            [0, L.standBaseY0 + 0.050 * S],
            [L.rStandBot + 0.006 * S, L.standBaseY0 + 0.052 * S],
            [L.rStandBot + 0.006 * S, L.standBaseY0 + 0.064 * S],
            [L.rStandTop + 0.004 * S, L.standBaseY0 + 0.068 * S],
            [0, L.standBaseY0 + 0.068 * S]
        ], 28);
        const standTrimRing = makeMesh('whisk_stand_trim_ring', trimRingGeo, matTrim);
        standGroup.add(standTrimRing);

        const ledRingGeo = new THREE.TorusGeometry(L.rStandTop * 0.86, 0.0065 * S, 8, 28);
        const standLedRing = markNamedPart(makeMesh('whisk_stand_led_ring', ledRingGeo, matGlow, false));
        standLedRing.rotation.x = Math.PI * 0.5;
        standLedRing.position.set(0, L.standBaseY0 + L.standBaseH + 0.001 * S, 0);
        standGroup.add(standLedRing);
        ledRingGeo.dispose();

        const spinePts = [
            [0, L.standBaseY0 + L.standBaseH - 0.018 * S, -L.rStandTop * 0.68],
            [0, L.standBaseY0 + L.standBaseH + 0.08 * S, -L.rStandTop * 0.78],
            [0, L.whiskBaseY + 0.16 * S, -0.145 * S],
            [0, L.whiskBaseY + 0.245 * S, -0.072 * S]
        ];
        const spineArm = markNamedPart(makeMesh('whisk_stand_spine', makeTaperedTube(spinePts, [0.022 * S, 0.018 * S, 0.016 * S, 0.016 * S], 18, 10, { profile: 'rect', squareness: 0.7, capEnds: true }), matSteel));
        standGroup.add(spineArm);

        const cradleY = L.whiskBaseY + 0.245 * S;
        const cradlePts = [];
        const rCradle = L.rHandleMid + 0.014 * S;
        for (let i = 0; i <= 14; i++) {
            const ang = -Math.PI * 0.72 + (i / 14) * (Math.PI * 1.44);
            cradlePts.push([Math.sin(ang) * rCradle, cradleY, -Math.cos(ang) * rCradle]);
        }
        const cradleCollar = markNamedPart(makeMesh('whisk_stand_cradle', makeTaperedTube(cradlePts, 0.013 * S, 18, 8, { profile: 'strap', aspect: 1.6, normalHint: [0, 1, 0], capEnds: true }), matTrim));
        standGroup.add(cradleCollar);

        const linerPts = [];
        const rLiner = L.rHandleMid + 0.005 * S;
        for (let i = 0; i <= 14; i++) {
            const ang = -Math.PI * 0.68 + (i / 14) * (Math.PI * 1.36);
            linerPts.push([Math.sin(ang) * rLiner, cradleY, -Math.cos(ang) * rLiner]);
        }
        const cradleLiner = makeMesh('whisk_stand_cradle_liner', makeTaperedTube(linerPts, 0.008 * S, 16, 8, { profile: 'strap', aspect: 1.5, normalHint: [0, 1, 0], capEnds: true }), matGrip);
        standGroup.add(cradleLiner);

        const plaqueBezel = markNamedPart(makeMesh('whisk_plaque_bezel', makeRoundedBox(0.195 * S, 0.056 * S, 0.028 * S, 0.007 * S, 2, roleProfile.smoothness), matTrim));
        mountOnBounds(plaqueBezel, standBase, '+z', 0.014 * S, [0, -0.004 * S, 0], standGroup);
        mountSurfaceDecal('whisk_plaque_face', plaqueBezel, matPlaque, [0.168 * S, 0.042 * S], { face: '+z', surfaceOffset: 0.0045 * S, parent: standGroup });

        const rearPort = makeMesh('whisk_stand_rear_port', makeRecessedPanel(0.088 * S, 0.036 * S, 0.022 * S, 0.008 * S, 0.012 * S, 0.004 * S), matPlug);
        rearPort.rotation.y = Math.PI;
        rearPort.position.set(0, L.standBaseY0 + L.standBaseH * 0.48, -L.rStandBot + 0.004 * S);
        standGroup.add(rearPort);
    }

    const whiskPivot = markNamedPart(mountPivotAtLocal('whisk_pivot', animGroup, [0, L.whiskBaseY, 0], {
        role: 'prop_spin', order: 'XYZ', axes: ['y'], idleMotion: { spinRpm: 10, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));

    const buttCapGeo = makeLatheProfile([
        [0, 0],
        [L.rButt * 0.90, 0],
        [L.rButt, 0.008 * S],
        [L.rButt * 1.12, L.buttH * 0.65],
        [L.rButt * 1.15, L.buttH],
        [0, L.buttH]
    ], 24);
    const buttCap = markNamedPart(makeMesh('whisk_butt_cap', buttCapGeo, matSteel));
    whiskPivot.add(buttCap);

    const hangPts = hasDisplayStand
        ? [
            [-0.018 * S, 0.012 * S, 0],
            [-0.024 * S, -0.018 * S, 0],
            [-0.016 * S, -0.042 * S, 0],
            [0, -0.048 * S, 0],
            [0.016 * S, -0.042 * S, 0],
            [0.024 * S, -0.018 * S, 0],
            [0.018 * S, 0.012 * S, 0]
        ]
        : [
            [-0.018 * S, 0.032 * S, -L.rButt * 0.72],
            [-0.022 * S, 0.048 * S, -L.rButt * 1.28],
            [-0.014 * S, 0.072 * S, -L.rButt * 1.46],
            [0, 0.080 * S, -L.rButt * 1.50],
            [0.014 * S, 0.072 * S, -L.rButt * 1.46],
            [0.022 * S, 0.048 * S, -L.rButt * 1.28],
            [0.018 * S, 0.032 * S, -L.rButt * 0.72]
        ];
    const hangLoop = markNamedPart(makeMesh('whisk_hang_loop', makeTaperedTube(hangPts, 0.0075 * S, 18, 8, { capEnds: true }), matSteel));
    whiskPivot.add(hangLoop);

    const yHandle0 = L.buttH - 0.008 * S;
    const yHandle1 = yHandle0 + L.handleH;
    const handleGeo = makeLatheProfile([
        [0, yHandle0],
        [L.rButt * 1.12, yHandle0],
        [L.rHandleMid * 0.94, yHandle0 + L.handleH * 0.18],
        [L.rHandleMid, yHandle0 + L.handleH * 0.48],
        [L.rHandleMid * 0.96, yHandle0 + L.handleH * 0.78],
        [L.rFerrule * 0.92, yHandle1],
        [0, yHandle1]
    ], 24);
    const handleMesh = markNamedPart(makeMesh('whisk_handle_body', handleGeo, matHandle));
    whiskPivot.add(handleMesh);

    for (let i = 0; i < 4; i++) {
        const yRing = yHandle0 + (0.068 + i * 0.048) * S;
        const rRing = (i === 1 || i === 2) ? L.rHandleMid + 0.003 * S : L.rHandleMid - 0.001 * S;
        const ringGeo = new THREE.TorusGeometry(rRing, 0.0065 * S, 8, 22);
        const gripRing = makeMesh(`whisk_grip_ring_${i + 1}`, ringGeo, matGrip);
        gripRing.rotation.x = Math.PI * 0.5;
        gripRing.position.set(0, yRing, 0);
        whiskPivot.add(gripRing);
        ringGeo.dispose();
    }

    const bolsterY = yHandle0 + L.handleH * 0.80;
    const thumbBolster = markNamedPart(makeMesh('whisk_thumb_bolster', makeRoundedBox(0.056 * S, 0.072 * S, 0.026 * S, 0.010 * S, 2, roleProfile.smoothness), matTrim));
    thumbBolster.position.set(0, bolsterY, L.rHandleMid * 0.86);
    whiskPivot.add(thumbBolster);
    mountSurfaceDecal('whisk_crest_medallion', thumbBolster, matCrest, [0.042 * S, 0.042 * S], {
        face: '+z', shape: 'circle', surfaceOffset: 0.0045 * S, parent: whiskPivot
    });

    const rivetGeo = new THREE.SphereGeometry(0.0085 * S, 8, 6);
    for (const sx of [-1, 1]) {
        const sideRivet = makeMesh(`whisk_handle_rivet_${sx > 0 ? 'l' : 'r'}`, rivetGeo, matTrim);
        sideRivet.position.set(sx * (L.rHandleMid * 0.94), bolsterY + 0.012 * S, 0);
        whiskPivot.add(sideRivet);
    }
    const rearRivet = makeMesh('whisk_handle_rivet_rear', rivetGeo, matTrim);
    rearRivet.position.set(0, bolsterY, -L.rHandleMid * 0.94);
    whiskPivot.add(rearRivet);

    const yFerrule0 = yHandle1 - 0.012 * S;
    const yFerrule1 = yFerrule0 + L.ferruleH;
    const ferruleGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, yFerrule0],
        [L.rFerrule * 0.94, yFerrule0],
        [L.rFerrule * 1.06, yFerrule0 + L.ferruleH * 0.22],
        [L.rFerrule * 1.02, yFerrule0 + L.ferruleH * 0.78],
        [L.rFerrule * 1.08, yFerrule0 + L.ferruleH * 0.92],
        [L.rFerrule * 0.96, yFerrule1],
        [0, yFerrule1]
    ], 24));
    const ferruleCollar = markNamedPart(makeMesh('whisk_ferrule_collar', ferruleGeo, matSteel));
    whiskPivot.add(ferruleCollar);

    const ferrulePlugGeo = makeLatheProfile([
        [0, yFerrule1 - 0.010 * S],
        [L.rFerrule * 0.82, yFerrule1 - 0.010 * S],
        [L.rFerrule * 0.80, yFerrule1 + 0.006 * S],
        [0, yFerrule1 + 0.006 * S]
    ], 20);
    const ferrulePlug = makeMesh('whisk_ferrule_plug', ferrulePlugGeo, matPlug);
    whiskPivot.add(ferrulePlug);

    for (let i = 0; i < 4; i++) {
        const ang = i * Math.PI * 0.5;
        const fBolt = makeMesh(`whisk_ferrule_bolt_${i + 1}`, rivetGeo, matTrim);
        fBolt.position.set(Math.cos(ang) * (L.rFerrule * 1.04), yFerrule0 + L.ferruleH * 0.52, Math.sin(ang) * (L.rFerrule * 1.04));
        whiskPivot.add(fBolt);
    }
    rivetGeo.dispose();

    const yWireBase = yFerrule1 - 0.014 * S;
    let maxWireTopY = yWireBase + L.wireH;
    for (let i = 0; i < wireLoopCount; i++) {
        const frac = i / wireLoopCount;
        const az = whiskShape === 'flat_sauce'
            ? (-0.42 + (i / Math.max(1, wireLoopCount - 1)) * 0.84) * Math.PI * 0.28
            : frac * Math.PI;
        const loopScale = whiskShape === 'flat_sauce'
            ? 0.62 + 0.38 * Math.sin(((i + 0.5) / wireLoopCount) * Math.PI)
            : 1.0;
        const rBaseLoop = (0.024 + (i % 3) * 0.0055) * S;
        const hLoop = L.wireH * loopScale + i * 0.0046 * S;
        const rLoopBelly = L.rBelly * loopScale - (i % 2) * 0.008 * S;
        maxWireTopY = Math.max(maxWireTopY, yWireBase + hLoop);

        const pts = [];
        const samples = 24;
        for (let k = 0; k <= samples; k++) {
            const u = k / samples;
            const s = (u - 0.5) * 2.0;
            const absS = Math.abs(s);
            const hNorm = Math.pow(Math.max(0, 1 - Math.pow(absS, 2.05)), 0.72);
            const y = yWireBase + hLoop * hNorm;
            const bellyProfile = Math.sin(Math.pow(1 - absS, 0.78) * Math.PI);
            const rRad = rBaseLoop + (rLoopBelly - rBaseLoop) * Math.pow(Math.max(0, bellyProfile), 0.75);
            const signedR = s >= 0 ? rRad : -rRad;

            let px = Math.cos(az) * signedR;
            let pz = Math.sin(az) * signedR * L.zFlatten;
            if (whiskShape === 'flat_sauce') {
                const fanAngle = (i - (wireLoopCount - 1) * 0.5) * 0.095;
                px = signedR * Math.cos(fanAngle);
                pz = Math.sin(fanAngle) * rLoopBelly * 0.45 + (i - (wireLoopCount - 1) * 0.5) * 0.009 * S;
            }
            pts.push([px, y, pz]);
        }

        const wireGeo = makeTaperedTube(pts, L.rWire, 26, 8, { capEnds: true });
        const wireMesh = markNamedPart(makeMesh(`whisk_wire_loop_${i + 1}`, wireGeo, matSteel));
        whiskPivot.add(wireMesh);
    }

    const totalTopY = L.whiskBaseY + maxWireTopY;
    addSocket('label_anchor', animGroup, [0, totalTopY + 0.10 * S, 0], [0, 0, 0], { accepts: ['vfx_status'] });
    addSocket('grip', whiskPivot, [0, yHandle0 + L.handleH * 0.5, 0], [0, 0, 0], { provides: 'tool' });

    addAutoCollider(whiskPivot, { name: 'col_whisk_body', type: 'capsule', parentNode: whiskPivot, layer: 'prop' });
    if (standGroup) {
        addAutoCollider(standGroup, { name: 'col_whisk_stand', type: 'box', parentNode: animGroup, layer: 'prop' });
    }

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'auto-bottom',
        rigMetrics: {}
    });
}