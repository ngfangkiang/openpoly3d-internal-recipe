// Asset: tactical_flashbang | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Upright chunky vinyl-chibi tactical stun canister with articulated safety lever, pull-pin ring, recessed flash ports, and localized status glow.

export const meta = {
    id: 'tactical_flashbang',
    name: 'Tactical Flashbang',
    pack: 'loot_pack',
    archetype: 'loot_pickup',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.24, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['collectible_pickup', 'tactical_ordnance', 'energy_core'],
    sceneTags: ['flashbang', 'grenade', 'tactical', 'scifi_trooper', 'loot', 'pickup', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'tactical_olive', options: ['tactical_olive', 'swat_obsidian', 'desert_tan', 'arctic_rescue'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bodyHeight: { type: 'number', group: 'proportion', default: 0.26, min: 0.21, max: 0.32, step: 0.02 },
        hasArmorCage: { type: 'boolean', group: 'structure', default: true },
        hasPullTab: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'M84 Tactical Olive', values: { colorway: 'tactical_olive', accentColor: '', bodyHeight: 0.26, hasArmorCage: true, hasPullTab: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Entry Stun', values: { colorway: 'swat_obsidian', accentColor: '', bodyHeight: 0.21, hasArmorCage: false, hasPullTab: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Heavy Breacher Canister', values: { colorway: 'desert_tan', accentColor: '', bodyHeight: 0.32, hasArmorCage: true, hasPullTab: true, nightMode: false, scale: 1.2 } },
        night_or_state: { label: 'Armed Night Strobe', values: { colorway: 'swat_obsidian', accentColor: '#00E5FF', bodyHeight: 0.28, hasArmorCage: true, hasPullTab: false, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Arctic Signal Stun', values: { colorway: 'arctic_rescue', accentColor: '#FF9E2C', bodyHeight: 0.24, hasArmorCage: false, hasPullTab: true, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['tactical_smoke_canister', 'tactical_medkit_case', 'tactical_ammo_crate', 'breacher_riot_shield'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup, inferPropVfxRoleProfile,
        makeLatheProfile, makeRoundedBox, makeBeveledExtrude, makeTaperedTube,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['tactical_olive', 'swat_obsidian', 'desert_tan', 'arctic_rescue'], 'tactical_olive');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bodyHeight = clamp(options.bodyHeight, 0.21, 0.32, 0.26);
    const hasArmorCage = options.hasArmorCage !== undefined ? Boolean(options.hasArmorCage) : true;
    const hasPullTab = options.hasPullTab !== undefined ? Boolean(options.hasPullTab) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.25, 1.0);

    setAppliedOptions({ colorway, accentColor, bodyHeight, hasArmorCage, hasPullTab, nightMode, scale: S });

    inferPropVfxRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, hostRoleTrack: 'scifi_trooper'
    });

    const PALETTES = {
        tactical_olive: { body: '#4A5942', bumper: '#2B3036', steel: '#B8C4D0', lever: '#5B6A52', tab: '#C93B4B', glow: '#00E5FF' },
        swat_obsidian: { body: '#363D47', bumper: '#20242A', steel: '#C2CDD8', lever: '#4B5461', tab: '#FF6B35', glow: '#00E5FF' },
        desert_tan: { body: '#B59B72', bumper: '#3E3830', steel: '#B6BEC7', lever: '#9B825D', tab: '#C93B4B', glow: '#FF9E2C' },
        arctic_rescue: { body: '#DCE4EC', bumper: '#323A44', steel: '#A8B6C4', lever: '#D4A24C', tab: '#E04836', glow: '#FF9E2C' }
    };
    const pal = PALETTES[colorway] || PALETTES.tactical_olive;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        bodyH: bodyHeight * S,
        rBody: 0.082 * S,
        rBumper: 0.094 * S,
        rNeck: 0.038 * S,
        neckH: 0.040 * S,
        rFuze: 0.044 * S,
        fuzeH: 0.056 * S,
        rRing: 0.034 * S,
        portH: 0.032 * S,
        bumperH: 0.028 * S
    });

    const matBody = makeMat('mat_fb_body', 'primary_surface', {
        color: pal.body, roughness: 0.56, metalness: 0.28, hdrMetalness: 0.55,
        microKind: 'knurled_grip'
    });
    const matBumper = makeMat('mat_fb_bumper', 'secondary_trim', {
        color: pal.bumper, roughness: 0.86, metalness: 0.02,
        microKind: 'rubber'
    });
    const matSteel = makeMat('mat_fb_steel', 'metal_hardware', {
        color: pal.steel, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
    });
    const matLever = makeMat('mat_fb_lever', 'metal_hardware', {
        color: pal.lever, roughness: 0.36, metalness: 0.48, hdrMetalness: 0.78
    });
    const matDarkPort = makeMat('mat_fb_port_well', 'secondary_trim', {
        color: '#1C2026', roughness: 0.82, metalness: 0.14
    });
    const matTab = makeMat('mat_fb_pull_tab', 'cloth_accent', {
        color: pal.tab, roughness: 0.78, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matGlow = makeMat('mat_fb_core_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.10,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.35,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.35,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.tactical_olive;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_fb_body) matByName.mat_fb_body.color.set(p.body);
        if (matByName.mat_fb_bumper) matByName.mat_fb_bumper.color.set(p.bumper);
        if (matByName.mat_fb_steel) matByName.mat_fb_steel.color.set(p.steel);
        if (matByName.mat_fb_lever) matByName.mat_fb_lever.color.set(p.lever);
        if (matByName.mat_fb_pull_tab) matByName.mat_fb_pull_tab.color.set(p.tab);
        if (matByName.mat_fb_core_glow) {
            matByName.mat_fb_core_glow.color.set(g);
            setDayEmissive(matByName.mat_fb_core_glow, g, 0.35);
            setNightEmissive(matByName.mat_fb_core_glow, g, 1.55);
        }
    });

    const baseCapGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0],
        [L.rBody * 0.80, 0],
        [L.rBody * 0.88, 0.006 * S],
        [L.rBody * 0.88, 0.020 * S],
        [0, 0.020 * S]
    ], 16));
    animGroup.add(markNamedPart(makeMesh('flashbang_base_cap', baseCapGeo, matSteel)));
    baseCapGeo.dispose();

    const bodyGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0.014 * S],
        [L.rBody * 0.94, 0.014 * S],
        [L.rBody, 0.030 * S],
        [L.rBody, L.bodyH - 0.028 * S],
        [L.rBody * 0.90, L.bodyH - 0.010 * S],
        [L.rNeck * 1.18, L.bodyH],
        [0, L.bodyH]
    ], 18));
    const canisterBody = markNamedPart(makeMesh('flashbang_canister_body', bodyGeo, matBody));
    animGroup.add(canisterBody);
    bodyGeo.dispose();

    const bumperGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [L.rBody * 0.96, 0],
        [L.rBumper, 0.005 * S],
        [L.rBumper, L.bumperH - 0.005 * S],
        [L.rBody * 0.96, L.bumperH]
    ], 18));
    const bumperBot = markNamedPart(makeMesh('flashbang_bumper_bot', bumperGeo, matBumper));
    bumperBot.position.y = 0.016 * S;
    animGroup.add(bumperBot);

    const bumperTop = markNamedPart(makeMesh('flashbang_bumper_top', bumperGeo, matBumper));
    bumperTop.position.y = L.bodyH - 0.018 * S - L.bumperH;
    animGroup.add(bumperTop);
    bumperGeo.dispose();

    const ventCollarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [L.rBody * 0.98, 0],
        [L.rBody * 1.07, 0.004 * S],
        [L.rBody * 1.07, L.portH - 0.004 * S],
        [L.rBody * 0.98, L.portH]
    ], 18));
    const lowerVentY = 0.016 * S + L.bumperH + 0.004 * S;
    const upperVentY = L.bodyH - 0.018 * S - L.bumperH - 0.004 * S - L.portH;

    const lowerVentCollar = markNamedPart(makeMesh('flashbang_lower_vent_collar', ventCollarGeo, matSteel));
    lowerVentCollar.position.y = lowerVentY;
    animGroup.add(lowerVentCollar);

    const upperVentCollar = markNamedPart(makeMesh('flashbang_upper_vent_collar', ventCollarGeo, matSteel));
    upperVentCollar.position.y = upperVentY;
    animGroup.add(upperVentCollar);
    ventCollarGeo.dispose();

    const portWellGeo = makeRoundedBox(0.022 * S, 0.016 * S, 0.014 * S, 0.004 * S, 2, 2.4);
    const portGlowGeo = makeRoundedBox(0.012 * S, 0.008 * S, 0.008 * S, 0.002 * S, 1, 2.2);
    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.bodyH * 0.5, 0], {
        role: 'energy_core', order: 'XYZ', axes: ['y'],
        limitsDeg: { y: [-360, 360] }
    }));

    for (let i = 0; i < 6; i++) {
        const ang = (i * Math.PI) / 3 + Math.PI / 6;
        const c = Math.cos(ang);
        const s = Math.sin(ang);
        const rPort = L.rBody * 1.055;
        for (const [tag, py] of [['lower', lowerVentY + L.portH * 0.5], ['upper', upperVentY + L.portH * 0.5]]) {
            const well = makeMesh(`flashbang_${tag}_port_${i + 1}`, portWellGeo, matDarkPort);
            well.position.set(c * rPort, py, s * rPort);
            well.rotation.y = Math.atan2(c, s);
            animGroup.add(well);

            const emitter = makeMesh(`flashbang_${tag}_emitter_${i + 1}`, portGlowGeo, matGlow, false);
            emitter.position.set(c * (rPort + 0.004 * S), py - L.bodyH * 0.5, s * (rPort + 0.004 * S));
            emitter.rotation.y = Math.atan2(c, s);
            corePivot.add(emitter);
        }
    }
    portWellGeo.dispose();
    portGlowGeo.dispose();

    const neckGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, L.bodyH - 0.010 * S],
        [L.rNeck * 1.16, L.bodyH - 0.010 * S],
        [L.rNeck * 1.04, L.bodyH + 0.008 * S],
        [L.rNeck * 0.94, L.bodyH + L.neckH * 0.62],
        [L.rNeck * 1.12, L.bodyH + L.neckH],
        [0, L.bodyH + L.neckH]
    ], 14));
    animGroup.add(markNamedPart(makeMesh('flashbang_fuze_neck', neckGeo, matSteel)));
    neckGeo.dispose();

    const statusRingGeo = makeLatheProfile([
        [L.rNeck * 0.93, L.bodyH + L.neckH * 0.28],
        [L.rNeck * 1.05, L.bodyH + L.neckH * 0.34],
        [L.rNeck * 1.05, L.bodyH + L.neckH * 0.50],
        [L.rNeck * 0.93, L.bodyH + L.neckH * 0.56]
    ], 14);
    const statusRing = markNamedPart(makeMesh('flashbang_status_led_ring', statusRingGeo, matGlow, false));
    statusRing.position.y = -L.bodyH * 0.5;
    corePivot.add(statusRing);
    statusRingGeo.dispose();

    const fuzeBaseY = L.bodyH + L.neckH - 0.006 * S;
    const fuzeHeadGeo = bakeConvexEdgeHighlight(makeRoundedBox(
        L.rFuze * 1.92, L.fuzeH, L.rFuze * 1.48, 0.010 * S, 2, 2.45
    ));
    const fuzeHead = markNamedPart(makeMesh('flashbang_fuze_head', fuzeHeadGeo, matSteel));
    fuzeHead.position.set(0, fuzeBaseY + L.fuzeH * 0.5, 0);
    animGroup.add(fuzeHead);
    fuzeHeadGeo.dispose();

    const strikerCapGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0],
        [L.rFuze * 0.64, 0],
        [L.rFuze * 0.58, 0.016 * S],
        [L.rFuze * 0.44, 0.022 * S],
        [0, 0.022 * S]
    ], 12));
    const strikerCap = markNamedPart(makeMesh('flashbang_striker_cap', strikerCapGeo, matBumper));
    strikerCap.position.set(0, fuzeBaseY + L.fuzeH - 0.004 * S, 0);
    animGroup.add(strikerCap);
    strikerCapGeo.dispose();

    const lugGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.024 * S, 0.028 * S, 0.016 * S, 0.004 * S, 2, 2.3));
    const boltGeo = new THREE.CylinderGeometry(0.0055 * S, 0.0055 * S, 0.018 * S, 6);
    boltGeo.rotateX(Math.PI * 0.5);
    for (const [side, sgn] of [['l', 1], ['r', -1]]) {
        const lug = makeMesh(`flashbang_fuze_lug_${side}`, lugGeo, matSteel);
        lug.position.set(sgn * L.rFuze * 0.92, fuzeBaseY + L.fuzeH * 0.62, 0);
        animGroup.add(lug);

        const bolt = makeMesh(`flashbang_fuze_bolt_${side}`, boltGeo, matBumper);
        bolt.position.set(sgn * L.rFuze * 0.94, fuzeBaseY + L.fuzeH * 0.62, 0);
        animGroup.add(bolt);
    }
    lugGeo.dispose();
    boltGeo.dispose();

    const leverAnchorX = L.rFuze * 0.88;
    const leverAnchorY = fuzeBaseY + L.fuzeH * 0.74;
    const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [leverAnchorX, leverAnchorY, 0], {
        role: 'safety_lever', order: 'XYZ', axes: ['z'],
        limitsDeg: { z: [-55, 0] }
    }));
    const leverOffset = makeOffsetGroup(leverPivot, 'lever_offset', { rot: [0, 0, 0], pos: [0, 0, 0] });

    const leverOuterX = (L.rBumper + 0.020 * S) - leverAnchorX;
    const leverBotY = (0.048 * S) - leverAnchorY;
    const leverPts = [
        [-0.018 * S, 0.002 * S, 0],
        [leverOuterX * 0.48, 0.006 * S, 0],
        [leverOuterX * 0.96, -0.026 * S, 0],
        [leverOuterX, -0.075 * S, 0],
        [leverOuterX * 1.02, leverBotY * 0.62, 0],
        [leverOuterX * 1.12, leverBotY, 0]
    ];
    const leverGeo = bakeConvexEdgeHighlight(makeTaperedTube(leverPts, 0.016 * S, 18, 6, {
        profile: 'strap', aspect: 0.34, widthHint: [0, 0, 1]
    }));
    leverOffset.add(markNamedPart(makeMesh('flashbang_safety_lever', leverGeo, matLever)));
    leverGeo.dispose();

    const leverRibGeo = makeRoundedBox(0.008 * S, 0.012 * S, 0.026 * S, 0.0025 * S, 1, 2.3);
    for (let r = 0; r < 3; r++) {
        const rib = makeMesh(`flashbang_lever_rib_${r + 1}`, leverRibGeo, matBumper);
        rib.position.set(leverOuterX + 0.006 * S, leverBotY * (0.48 + r * 0.14), 0);
        leverOffset.add(rib);
    }
    leverRibGeo.dispose();

    const pinAnchorX = -L.rFuze * 0.92;
    const pinAnchorY = fuzeBaseY + L.fuzeH * 0.54;
    const pinPivot = markNamedPart(mountPivotAtLocal('pin_pivot', animGroup, [pinAnchorX, pinAnchorY, 0], {
        role: 'pull_pin', order: 'XYZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-35, 35], y: [-25, 25], z: [-45, 45] }
    }));
    const pinOffset = makeOffsetGroup(pinPivot, 'pin_offset', { rot: [0, 0, 0.20], pos: [0, 0, 0] });

    const pinShaftGeo = new THREE.CylinderGeometry(0.0045 * S, 0.0045 * S, 0.044 * S, 8);
    pinShaftGeo.rotateZ(Math.PI * 0.5);
    const pinShaft = markNamedPart(makeMesh('flashbang_cotter_pin', pinShaftGeo, matSteel));
    pinShaft.position.set(0.004 * S, 0, 0);
    pinOffset.add(pinShaft);
    pinShaftGeo.dispose();

    const ringGeo = new THREE.TorusGeometry(L.rRing, 0.0062 * S, 8, 20);
    const pullRing = markNamedPart(makeMesh('flashbang_pull_ring', ringGeo, matSteel));
    pullRing.position.set(-0.016 * S - L.rRing, 0, 0);
    pinOffset.add(pullRing);
    ringGeo.dispose();

    if (hasPullTab) {
        const claspGeo = makeRoundedBox(0.014 * S, 0.014 * S, 0.016 * S, 0.003 * S, 1, 2.2);
        const clasp = makeMesh('flashbang_pull_tab_clasp', claspGeo, matBumper);
        clasp.position.set(-0.016 * S - L.rRing * 1.72, -L.rRing * 0.70, 0);
        clasp.rotation.z = -0.55;
        pinOffset.add(clasp);
        claspGeo.dispose();

        const tabGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
            [-0.014 * S, 0], [0.014 * S, 0], [0.018 * S, -0.056 * S], [0, -0.068 * S], [-0.018 * S, -0.056 * S]
        ], 0.008 * S, 0.0025 * S, { axis: 'z', cornerRadius: 0.003 * S }));
        const pullTab = markNamedPart(makeMesh('flashbang_pull_tab', tabGeo, matTab));
        pullTab.position.set(-0.016 * S - L.rRing * 1.82, -L.rRing * 0.78, 0);
        pullTab.rotation.z = -0.32;
        pinOffset.add(pullTab);
        tabGeo.dispose();
    }

    if (hasArmorCage) {
        const strutH = (L.bodyH - 0.032 * S) - 0.032 * S;
        const strutGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.014 * S, strutH, 0.016 * S, 0.004 * S, 2, 2.4));
        for (let i = 0; i < 4; i++) {
            const ang = (i * 0.5 + 0.25) * Math.PI;
            const c = Math.cos(ang);
            const s = Math.sin(ang);
            const rStrut = L.rBumper - 0.002 * S;
            const strut = makeMesh(`flashbang_cage_strut_${i + 1}`, strutGeo, matBumper);
            strut.position.set(c * rStrut, L.bodyH * 0.5, s * rStrut);
            strut.rotation.y = Math.atan2(c, s);
            animGroup.add(strut);
        }
        strutGeo.dispose();

        const footGuardGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [L.rBody * 0.84, 0.002 * S],
            [L.rBumper * 0.96, 0.004 * S],
            [L.rBumper * 0.96, 0.018 * S],
            [L.rBody * 0.84, 0.020 * S]
        ], 16));
        animGroup.add(makeMesh('flashbang_cage_foot', footGuardGeo, matBumper));
        footGuardGeo.dispose();
    }

    const matStencilFront = makeCanvasDecal('mat_fb_stencil_front', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#D4A24C';
        ctx2d.fillRect(0, 0, w, h * 0.16);
        ctx2d.fillRect(0, h * 0.84, w, h * 0.16);
        ctx2d.fillStyle = 'rgba(20, 24, 28, 0.78)';
        ctx2d.fillRect(0, h * 0.18, w, h * 0.64);
        ctx2d.fillStyle = '#F2F6FA';
        ctx2d.font = 'bold 54px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('M84-S', w * 0.5, h * 0.42, w * 0.84);
        ctx2d.fillStyle = '#FF9E2C';
        ctx2d.font = 'bold 28px sans-serif';
        ctx2d.fillText('STUN // FLASH', w * 0.5, h * 0.68, w * 0.84);
    }, { width: 256, height: 192, roughness: 0.42, metalness: 0.15 });
    mountSurfaceDecal('flashbang_front_stencil', canisterBody, matStencilFront, [0.088 * S, 0.066 * S], {
        face: '+z', surfaceOffset: 0.0045 * S, conformToSurface: 'auto', parent: animGroup
    });

    const matStencilBack = makeCanvasDecal('mat_fb_stencil_back', (ctx2d, w, h) => {
        ctx2d.fillStyle = 'rgba(20, 24, 28, 0.72)';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.fillStyle = '#D4A24C';
        for (let sx = -h; sx < w; sx += 36) {
            ctx2d.beginPath();
            ctx2d.moveTo(sx, 0);
            ctx2d.lineTo(sx + 18, 0);
            ctx2d.lineTo(sx + 18 + h, h);
            ctx2d.lineTo(sx + h, h);
            ctx2d.closePath();
            ctx2d.fill();
        }
        ctx2d.fillStyle = '#1B2026';
        ctx2d.fillRect(w * 0.12, h * 0.24, w * 0.76, h * 0.52);
        ctx2d.fillStyle = '#EEF5FB';
        ctx2d.font = 'bold 34px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('LOT 09-T', w * 0.5, h * 0.50, w * 0.68);
    }, { width: 256, height: 128, roughness: 0.46, metalness: 0.12 });
    mountSurfaceDecal('flashbang_back_badge', canisterBody, matStencilBack, [0.082 * S, 0.044 * S], {
        face: '-z', surfaceOffset: 0.0045 * S, conformToSurface: 'auto', parent: animGroup
    });

    addSocket('pickup_center', animGroup, [0, L.bodyH * 0.5, 0], [0, 0, 0], { provides: 'pickup' });
    addSocket('vfx_origin', animGroup, [0, L.bodyH * 0.52, 0], [0, 0, 0], { accepts: ['vfx_impact', 'vfx_status'] });
    addAutoCollider(animGroup, { name: 'col_flashbang_main', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'pickup' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'auto-bottom', rigMetrics: {}
    });
}