// Asset: glow_stick_chemlight_bundle | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Tactical vinyl_chibi chemlight bundle with dual-layer translucent shells, opaque glowing cores,
// retention bands, MOLLE webbing spine, and optional carabiner + spec tag.

export const meta = {
    id: 'glow_stick_chemlight_bundle',
    name: 'Glow Stick Chemlight Bundle',
    pack: 'loot_pack',
    archetype: 'loot_pickup',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.24, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['collectible_pickup', 'consumable_light', 'tactical_signal'],
    sceneTags: ['chemlight', 'glow_stick', 'bundle', 'loot', 'pickup', 'tactical', 'survival', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'tactical_green', options: ['tactical_green', 'hazard_amber', 'rescue_cyan', 'signal_magenta'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        stickCount: { type: 'number', group: 'structure', default: 5, min: 3, max: 7, step: 2 },
        stickLength: { type: 'number', group: 'proportion', default: 0.34, min: 0.26, max: 0.44, step: 0.02 },
        hasCarabinerAndTag: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Tactical Green Pack', values: { colorway: 'tactical_green', accentColor: '', stickCount: 5, stickLength: 0.34, hasCarabinerAndTag: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact 3-Stick Trio', values: { colorway: 'rescue_cyan', accentColor: '', stickCount: 3, stickLength: 0.26, hasCarabinerAndTag: false, nightMode: false, scale: 0.82 } },
        grand_max: { label: 'Expedition 7-Stick Bundle', values: { colorway: 'hazard_amber', accentColor: '', stickCount: 7, stickLength: 0.44, hasCarabinerAndTag: true, nightMode: false, scale: 1.22 } },
        night_or_state: { label: 'Active Night Signal', values: { colorway: 'tactical_green', accentColor: '#00FF88', stickCount: 5, stickLength: 0.36, hasCarabinerAndTag: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Bare Magenta Flare Pack', values: { colorway: 'signal_magenta', accentColor: '#FF3B6B', stickCount: 7, stickLength: 0.32, hasCarabinerAndTag: false, nightMode: false, scale: 0.95 } }
    },
    relatedAssets: ['tactical_flare_canister', 'field_medkit_pouch', 'survival_compass_case', 'emergency_ration_tin'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeLatheProfile, makeTaperedTube, makeRoundedBox, makeStrutBetween,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        mountPivotAtLocal, makeOffsetGroup, registerStyleUpdater, markNamedPart,
        inferPropVfxRoleProfile, addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['tactical_green', 'hazard_amber', 'rescue_cyan', 'signal_magenta'], 'tactical_green');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const rawCount = clampInt(options.stickCount, 3, 7, 5);
    const stickCount = rawCount <= 3 ? 3 : rawCount >= 7 ? 7 : 5;
    const stickLength = clamp(options.stickLength, 0.26, 0.44, 0.34);
    const hasCarabinerAndTag = options.hasCarabinerAndTag !== undefined ? Boolean(options.hasCarabinerAndTag) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.25, 1.0);

    setAppliedOptions({ colorway, accentColor, stickCount, stickLength, hasCarabinerAndTag, nightMode, scale: S });

    const roleProfile = inferPropVfxRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags
    });

    const PALETTES = {
        tactical_green: { glow: '#39FF6A', tube: '#D9FFE3', band: '#2B3138', webbing: '#4B5644', metal: '#B8C4D0', tag: '#E6DEC8', code: 'CHEM-12H' },
        hazard_amber: { glow: '#FF9E2C', tube: '#FFF0D6', band: '#2E2B29', webbing: '#5E4B32', metal: '#D4A24C', tag: '#F2E5C6', code: 'WARN-08H' },
        rescue_cyan: { glow: '#00E5FF', tube: '#D8FAFF', band: '#27313D', webbing: '#344B5E', metal: '#C2CDD8', tag: '#E4EFF5', code: 'SAR-12H' },
        signal_magenta: { glow: '#FF3B6B', tube: '#FFE0EA', band: '#322933', webbing: '#4E384B', metal: '#C9B2C0', tag: '#F5E6EC', code: 'MARK-06H' }
    };
    const pal = PALETTES[colorway] || PALETTES.tactical_green;
    const glowHex = resolveHex(accentColor, pal.glow);

    const rStick = 0.024 * S;
    const rCluster = stickCount === 3 ? rStick * 1.18 : rStick * 2.12;
    const rBundleOuter = rCluster + rStick;

    const L = strictLayout({
        S,
        stickCount,
        hasCarabinerAndTag: hasCarabinerAndTag ? 1 : 0,
        rStick,
        rCluster,
        rBundleOuter,
        stickH: stickLength * S,
        capBotH: 0.036 * S,
        capTopH: 0.044 * S,
        centerBoostH: 0.018 * S,
        bandBotY: stickLength * S * 0.25,
        bandTopY: stickLength * S * 0.72,
        bandH: 0.036 * S,
        rBandInner: rBundleOuter - 0.003 * S,
        rBandOuter: rBundleOuter + 0.010 * S
    });

    const matRubber = makeMat('mat_bundle_band', 'secondary_trim', {
        color: pal.band, roughness: 0.84, metalness: 0.02, microKind: 'rubber', weathering: roleProfile.weatheringPreset
    });
    const matWebbing = makeMat('mat_bundle_webbing', 'cloth_accent', {
        color: pal.webbing, roughness: 0.86, metalness: 0.0, microKind: 'cloth_fold'
    });
    const matMetal = makeMat('mat_bundle_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90, microKind: 'metal'
    });
    const matTag = makeMat('mat_bundle_tag', 'primary_surface', {
        color: pal.tag, roughness: 0.48, metalness: 0.04, microKind: 'panel_lines'
    });
    const matTube = makeMat('mat_chem_tube', 'glass_clear', {
        color: pal.tube, roughness: 0.14, metalness: 0.08,
        transparent: true, opacity: 0.36, side: THREE.FrontSide, depthWrite: false
    });
    const matCore = makeMat('mat_chem_core', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.04,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.35 : 0.38,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.38,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.35, nightUseAccent: true
    });

    const matBadgeDecal = makeCanvasDecal('mat_badge_decal', (ctx, w, h) => {
        ctx.fillStyle = '#1E232A';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = glowHex;
        ctx.lineWidth = 6;
        ctx.strokeRect(8, 8, w - 16, h - 16);
        ctx.fillStyle = glowHex;
        ctx.fillRect(18, 20, 26, h - 40);
        ctx.fillStyle = '#F2F6FA';
        ctx.font = 'bold 34px sans-serif';
        ctx.textAlign = 'left';
        ctx.textBaseline = 'middle';
        ctx.fillText(pal.code, 56, h * 0.38, w - 72);
        ctx.fillStyle = '#A8B4C2';
        ctx.font = 'bold 20px monospace';
        ctx.fillText('LOT 04 · 360°', 56, h * 0.72, w - 72);
    }, { width: 256, height: 128, roughness: 0.44, metalness: 0.04, transparent: false });

    const matTagDecal = makeCanvasDecal('mat_tag_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = '#242A32';
        ctx.fillRect(14, 18, w - 28, 42);
        ctx.fillStyle = '#FFF6E5';
        ctx.font = 'bold 24px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('CHEMLIGHT', w * 0.5, 39, w - 40);
        ctx.strokeStyle = '#242A32';
        ctx.lineWidth = 5;
        ctx.strokeRect(14, 72, w - 28, h - 90);
        ctx.fillStyle = '#242A32';
        ctx.font = 'bold 22px monospace';
        ctx.fillText('1. BEND', w * 0.5, 114, w - 44);
        ctx.fillText('2. SNAP', w * 0.5, 154, w - 44);
        ctx.fillText('3. SHAKE', w * 0.5, 194, w - 44);
    }, { width: 192, height: 256, roughness: 0.52, metalness: 0.02, transparent: true });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.tactical_green;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_bundle_band) matByName.mat_bundle_band.color.set(p.band);
        if (matByName.mat_bundle_webbing) matByName.mat_bundle_webbing.color.set(p.webbing);
        if (matByName.mat_bundle_metal) matByName.mat_bundle_metal.color.set(p.metal);
        if (matByName.mat_bundle_tag) matByName.mat_bundle_tag.color.set(p.tag);
        if (matByName.mat_chem_tube) matByName.mat_chem_tube.color.set(p.tube);
        if (matByName.mat_chem_core) {
            matByName.mat_chem_core.color.set(g);
            setDayEmissive(matByName.mat_chem_core, g, 0.38);
            setNightEmissive(matByName.mat_chem_core, g, 1.35);
        }
    });

    // Core pivot hosting the glowing chemical fluid cores
    const corePivot = mountPivotAtLocal('core_pivot', animGroup, [0, L.stickH * 0.5, 0], {
        role: 'energy_core', kind: 'rigid_pivot', order: 'XYZ', axes: ['y'], limitsDeg: { y: [-360, 360] }
    });

    // Compute tight non-overlapping stick coordinates
    const stickPositions = [];
    if (stickCount === 3) {
        for (let i = 0; i < 3; i++) {
            const ang = (i * 2 * Math.PI) / 3 + Math.PI / 6;
            stickPositions.push({ x: Math.cos(ang) * L.rCluster, z: Math.sin(ang) * L.rCluster, extraH: i === 0 ? L.centerBoostH * 0.5 : 0 });
        }
    } else {
        stickPositions.push({ x: 0, z: 0, extraH: L.centerBoostH });
        const outerN = stickCount - 1;
        for (let i = 0; i < outerN; i++) {
            const ang = (i * 2 * Math.PI) / outerN + (outerN === 4 ? Math.PI * 0.25 : 0);
            stickPositions.push({ x: Math.cos(ang) * L.rCluster, z: Math.sin(ang) * L.rCluster, extraH: 0 });
        }
    }

    // Shared bottom cap geometry (octagonal anti-roll base, flat on y=0)
    const botCapGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0], [L.rStick * 1.04, 0], [L.rStick * 1.12, 0.008 * S],
        [L.rStick * 1.12, L.capBotH * 0.72], [L.rStick * 0.96, L.capBotH], [0, L.capBotH]
    ], 8));

    const eyeletPts = [];
    const rEye = 0.011 * S;
    for (let k = 0; k <= 8; k++) {
        const a = (k / 8) * Math.PI * 2;
        eyeletPts.push([Math.cos(a) * rEye, Math.sin(a) * rEye, 0]);
    }
    const eyeletGeo = makeTaperedTube(eyeletPts, 0.0038 * S, 12, 6, { closed: true });

    let topAnchorPos = [0, L.stickH + L.centerBoostH, 0];

    stickPositions.forEach((sp, idx) => {
        const num = idx + 1;
        const hTotal = L.stickH + sp.extraH;
        const tubeY0 = L.capBotH - 0.006 * S;
        const tubeY1 = hTotal - L.capTopH + 0.006 * S;

        const botCap = makeMesh(`chemlight_bot_cap_${num}`, botCapGeo, matRubber);
        botCap.position.set(sp.x, 0, sp.z);
        animGroup.add(idx === 0 ? markNamedPart(botCap) : botCap);

        const tubeGeo = makeLatheProfile([
            [0, tubeY0], [L.rStick * 0.96, tubeY0], [L.rStick, tubeY0 + 0.012 * S],
            [L.rStick, tubeY1 - 0.012 * S], [L.rStick * 0.94, tubeY1], [0, tubeY1]
        ], 12);
        const tubeMesh = makeMesh(`chemlight_tube_${num}`, tubeGeo, matTube, false);
        tubeMesh.position.set(sp.x, 0, sp.z);
        animGroup.add(idx === 0 ? markNamedPart(tubeMesh) : tubeMesh);
        tubeGeo.dispose();

        // Opaque glossy emissive inner chemical core (zero double-transparent Z-sort flicker)
        const coreY0 = L.capBotH + 0.014 * S - L.stickH * 0.5;
        const coreY1 = hTotal - L.capTopH - 0.018 * S - L.stickH * 0.5;
        const coreGeo = makeLatheProfile([
            [0, coreY0], [L.rStick * 0.72, coreY0 + 0.005 * S], [L.rStick * 0.76, coreY0 + 0.016 * S],
            [L.rStick * 0.76, coreY1 - 0.012 * S], [L.rStick * 0.68, coreY1], [0, coreY1]
        ], 10);
        const coreMesh = makeMesh(`chemlight_core_${num}`, coreGeo, matCore, false);
        coreMesh.position.set(sp.x, 0, sp.z);
        corePivot.add(idx === 0 ? markNamedPart(coreMesh) : coreMesh);
        coreGeo.dispose();

        const topCapGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, hTotal - L.capTopH], [L.rStick * 1.06, hTotal - L.capTopH],
            [L.rStick * 1.08, hTotal - L.capTopH * 0.48], [L.rStick * 0.82, hTotal - 0.008 * S],
            [L.rStick * 0.52, hTotal], [0, hTotal]
        ], 10));
        const topCap = makeMesh(`chemlight_top_cap_${num}`, topCapGeo, matRubber);
        topCap.position.set(sp.x, 0, sp.z);
        animGroup.add(idx === 0 ? markNamedPart(topCap) : topCap);
        topCapGeo.dispose();

        const eyelet = makeMesh(`chemlight_eyelet_${num}`, eyeletGeo, matRubber);
        eyelet.position.set(sp.x, hTotal + rEye * 0.65, sp.z);
        eyelet.rotation.y = Math.atan2(sp.x, sp.z);
        animGroup.add(eyelet);

        if (idx === 0) {
            topAnchorPos = [sp.x, hTotal + rEye * 0.85, sp.z];
        }
    });
    botCapGeo.dispose();
    eyeletGeo.dispose();

    // Dual chunky tactical retention bands hugging the bundle
    const bandGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [L.rBandInner, -L.bandH * 0.5], [L.rBandOuter, -L.bandH * 0.44],
        [L.rBandOuter + 0.002 * S, 0], [L.rBandOuter, L.bandH * 0.44],
        [L.rBandInner, L.bandH * 0.5], [L.rBandInner, -L.bandH * 0.5]
    ], 24));

    const lowerBand = makeMesh('bundle_band_lower', bandGeo, matRubber);
    lowerBand.position.set(0, L.bandBotY, 0);
    animGroup.add(markNamedPart(lowerBand));

    const upperBand = makeMesh('bundle_band_upper', bandGeo, matRubber);
    upperBand.position.set(0, L.bandTopY, 0);
    animGroup.add(markNamedPart(upperBand));
    bandGeo.dispose();

    // Side rubber tension keepers on +/-X for rich 3/4 silhouette
    const keeperGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.014 * S, L.bandH * 1.18, 0.022 * S, 0.004 * S, 2, 2.3));
    for (const [sideTag, sx] of [['l', 1], ['r', -1]]) {
        for (const [bTag, by] of [['low', L.bandBotY], ['top', L.bandTopY]]) {
            const keeper = makeMesh(`bundle_keeper_${sideTag}_${bTag}`, keeperGeo, matRubber);
            keeper.position.set(sx * (L.rBandOuter + 0.001 * S), by, 0);
            animGroup.add(keeper);
        }
    }
    keeperGeo.dispose();

    // Front (+Z) tactical cam buckle & telemetry badge plate
    const buckleBodyGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, 0.044 * S, 0.016 * S, 0.004 * S, 2, 2.4));
    const buckleBody = makeMesh('bundle_front_buckle', buckleBodyGeo, matRubber);
    buckleBody.position.set(0, L.bandTopY, L.rBandOuter + 0.003 * S);
    animGroup.add(markNamedPart(buckleBody));
    buckleBodyGeo.dispose();

    const bucklePinGeo = makeLatheProfile([
        [0, -0.024 * S], [0.0045 * S, -0.024 * S], [0.0045 * S, 0.024 * S], [0, 0.024 * S]
    ], 8);
    const bucklePin = makeMesh('bundle_buckle_pin', bucklePinGeo, matMetal);
    bucklePin.rotation.z = Math.PI * 0.5;
    bucklePin.position.set(0, L.bandTopY, L.rBandOuter + 0.011 * S);
    animGroup.add(bucklePin);
    bucklePinGeo.dispose();

    const badgeW = Math.min(0.082 * S, L.rBandOuter * 1.25);
    const badgeH = 0.042 * S;
    const badgeGeo = bakeConvexEdgeHighlight(makeRoundedBox(badgeW, badgeH, 0.012 * S, 0.003 * S, 2, 2.3));
    const badgeMesh = makeMesh('bundle_front_badge', badgeGeo, matRubber);
    badgeMesh.position.set(0, L.bandBotY, L.rBandOuter + 0.002 * S);
    animGroup.add(markNamedPart(badgeMesh));
    badgeGeo.dispose();

    mountSurfaceDecal('bundle_front_badge_decal', badgeMesh, matBadgeDecal, [badgeW * 0.86, badgeH * 0.80], {
        face: '+z', surfaceOffset: 0.0045, conformToSurface: 'auto'
    });

    // Rear (-Z) vertical MOLLE webbing spine + snap stud (back_34 detail)
    const molleH = (L.bandTopY - L.bandBotY) + L.bandH * 1.25;
    const molleGeo = makeRoundedBox(0.032 * S, molleH, 0.010 * S, 0.003 * S, 2, 2.3);
    const molleMesh = makeMesh('bundle_rear_molle_spine', molleGeo, matWebbing);
    molleMesh.position.set(0, (L.bandTopY + L.bandBotY) * 0.5, -(L.rBandOuter + 0.002 * S));
    animGroup.add(markNamedPart(molleMesh));
    molleGeo.dispose();

    const snapGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0], [0.0085 * S, 0], [0.0085 * S, 0.005 * S], [0.006 * S, 0.007 * S], [0, 0.007 * S]
    ], 10));
    for (const [sIdx, sy] of [[1, L.bandTopY], [2, L.bandBotY]]) {
        const snap = makeMesh(`bundle_rear_snap_${sIdx}`, snapGeo, matMetal);
        snap.rotation.x = -Math.PI * 0.5;
        snap.position.set(0, sy, -(L.rBandOuter + 0.006 * S));
        animGroup.add(snap);
    }
    snapGeo.dispose();

    // Optional tactical carabiner, paracord lanyard, and laminated instruction tag
    if (hasCarabinerAndTag) {
        const carabAnchorX = L.rBandOuter + 0.024 * S;
        const carabAnchorY = L.stickH - 0.012 * S;
        const carabAnchorZ = 0.014 * S;

        // Paracord lanyard threading from center eyelet out to the carabiner top
        const cordPts = [
            topAnchorPos,
            [carabAnchorX * 0.45, topAnchorPos[1] + 0.026 * S, carabAnchorZ * 0.5],
            [carabAnchorX * 0.88, carabAnchorY + 0.032 * S, carabAnchorZ],
            [carabAnchorX, carabAnchorY + 0.014 * S, carabAnchorZ]
        ];
        const cordGeo = makeTaperedTube(cordPts, 0.0042 * S, 12, 6);
        animGroup.add(markNamedPart(makeMesh('bundle_paracord_lanyard', cordGeo, matWebbing)));
        cordGeo.dispose();

        // Cord-lock toggle barrel along the paracord
        const toggleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.016 * S, 0.018 * S, 0.014 * S, 0.004 * S, 2, 2.3));
        const toggleMesh = makeMesh('bundle_cord_lock', toggleGeo, matRubber);
        toggleMesh.position.set(carabAnchorX * 0.52, topAnchorPos[1] + 0.022 * S, carabAnchorZ * 0.58);
        toggleMesh.rotation.z = -0.35;
        animGroup.add(toggleMesh);
        toggleGeo.dispose();

        // D-Ring tactical aluminum carabiner hanging cleanly outside bundle radius
        const carabHost = makeOffsetGroup(animGroup, 'bundle_carabiner_offset', {
            rot: [0.06, 0.35, -0.10],
            pos: [carabAnchorX, carabAnchorY, carabAnchorZ]
        });

        const cW = 0.020 * S;
        const cH = 0.038 * S;
        const dRingPts = [
            [-cW * 0.45, cH * 0.42, 0],
            [cW * 0.35, cH * 0.48, 0],
            [cW * 0.62, cH * 0.16, 0],
            [cW * 0.58, -cH * 0.28, 0],
            [cW * 0.22, -cH * 0.48, 0],
            [-cW * 0.45, -cH * 0.42, 0]
        ];
        const carabBodyGeo = bakeConvexEdgeHighlight(makeTaperedTube(dRingPts, 0.0052 * S, 16, 8));
        carabHost.add(markNamedPart(makeMesh('bundle_carabiner_body', carabBodyGeo, matMetal)));
        carabBodyGeo.dispose();

        // Carabiner spring-gate bar + knurled locking barrel
        makeStrutBetween('bundle_carabiner_gate', [-cW * 0.45, cH * 0.40, 0], [-cW * 0.45, -cH * 0.40, 0], 0.0038 * S, matMetal, {
            embed: 0.004 * S, radialSeg: 8, parent: carabHost
        });
        const lockSleeveGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, -0.010 * S], [0.0062 * S, -0.010 * S], [0.0062 * S, 0.010 * S], [0, 0.010 * S]
        ], 10));
        const lockSleeve = makeMesh('bundle_carabiner_lock', lockSleeveGeo, matRubber);
        lockSleeve.position.set(-cW * 0.45, 0, 0);
        carabHost.add(lockSleeve);
        lockSleeveGeo.dispose();

        // Split ring linking carabiner bottom to spec tag
        const ringPts = [];
        const rSplit = 0.009 * S;
        for (let k = 0; k <= 8; k++) {
            const a = (k / 8) * Math.PI * 2;
            ringPts.push([0, Math.sin(a) * rSplit, Math.cos(a) * rSplit]);
        }
        const splitRingGeo = makeTaperedTube(ringPts, 0.0022 * S, 10, 6, { closed: true });
        const splitRing = makeMesh('bundle_tag_split_ring', splitRingGeo, matMetal);
        splitRing.position.set(0, -cH * 0.48 - rSplit * 0.6, 0);
        carabHost.add(splitRing);
        splitRingGeo.dispose();

        // Laminated instruction tag hanging below split ring (well above y=0, outside bundle)
        const tagW = 0.048 * S;
        const tagH = 0.068 * S;
        const tagHost = makeOffsetGroup(carabHost, 'bundle_spec_tag_offset', {
            rot: [0.04, 0.12, -0.04],
            pos: [0, -cH * 0.48 - rSplit * 1.4 - tagH * 0.46, 0]
        });

        const tagGeo = bakeConvexEdgeHighlight(makeRoundedBox(tagW, tagH, 0.006 * S, 0.0025 * S, 2, 2.4));
        const tagMesh = makeMesh('bundle_spec_tag', tagGeo, matTag);
        tagHost.add(markNamedPart(tagMesh));
        tagGeo.dispose();

        mountSurfaceDecal('bundle_spec_tag_decal', tagMesh, matTagDecal, [tagW * 0.86, tagH * 0.86], {
            face: '+z', surfaceOffset: 0.0045, conformToSurface: 'auto', parent: tagHost
        });
    }

    addSocket('pickup_center', animGroup, [0, L.stickH * 0.5, 0], [0, 0, 0], { provides: 'pickup' });
    addAutoCollider(animGroup, { name: 'col_chemlight_bundle', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'pickup' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'auto-bottom', rigMetrics: {}
    });
}