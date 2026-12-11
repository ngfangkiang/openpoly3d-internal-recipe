// Asset: mech_ammo_belt | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Chunky 30mm mech autocannon ammo belt with articulated steel links, tracer rounds, and optional armored quick-feed chute.
export const meta = {
    id: 'mech_ammo_belt',
    name: 'Mech Autocannon Ammo Belt',
    pack: 'loot_pack',
    archetype: 'loot_pickup',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.34, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['collectible_pickup', 'ammo_resupply', 'mech_ordnance'],
    sceneTags: ['mech', 'ammo', 'belt', 'autocannon', 'ordnance', 'scifi', 'loot', 'pickup', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'military_olive', options: ['military_olive', 'hazard_yellow', 'arctic_white', 'stealth_carbon'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        roundCount: { type: 'number', group: 'structure', default: 10, min: 7, max: 13, step: 1 },
        hasFeedChute: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Tactical 30mm Belt', values: { colorway: 'military_olive', accentColor: '', roundCount: 10, hasFeedChute: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Loose Spare Strip', values: { colorway: 'stealth_carbon', accentColor: '', roundCount: 7, hasFeedChute: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Heavy Siege Feed', values: { colorway: 'hazard_yellow', accentColor: '', roundCount: 13, hasFeedChute: true, nightMode: false, scale: 1.2 } },
        night_or_state: { label: 'Night Tracer Feed', values: { colorway: 'stealth_carbon', accentColor: '#00E5FF', roundCount: 11, hasFeedChute: true, nightMode: true, scale: 1.05 } },
        alt_silhouette: { label: 'Arctic Belt Strip', values: { colorway: 'arctic_white', accentColor: '#FF9E2C', roundCount: 9, hasFeedChute: false, nightMode: false, scale: 0.95 } }
    },
    relatedAssets: ['heavy_mech_autocannon', 'tactical_mech_ammo_crate', 'mech_repair_kit', 'autocannon_ap_shell'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        makeMat, makeMesh, mountPivotAtLocal, inferPropVfxRoleProfile,
        makeLatheProfile, makeRoundedBox, makeBeveledExtrude, makeRecessedPanel,
        makeTaperedTube, bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['military_olive', 'hazard_yellow', 'arctic_white', 'stealth_carbon'], 'military_olive');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const roundCount = clampInt(options.roundCount, 7, 13, 10);
    const hasFeedChute = options.hasFeedChute !== undefined ? Boolean(options.hasFeedChute) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, roundCount, hasFeedChute, nightMode, scale: S });

    const roleProfile = inferPropVfxRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, hostRoleTrack: 'scifi_trooper'
    });

    const PALETTES = {
        military_olive: { armor: '#4E6346', rubber: '#2C3138', brass: '#D4A24C', steel: '#3A414A', trim: '#B8C4D0', glow: '#FF9E2C' },
        hazard_yellow: { armor: '#D99B26', rubber: '#262A30', brass: '#DCAC54', steel: '#343A42', trim: '#C2CDD8', glow: '#FF4D2E' },
        arctic_white: { armor: '#DDE5EC', rubber: '#323942', brass: '#CCA04E', steel: '#46505C', trim: '#9DAAB8', glow: '#00E5FF' },
        stealth_carbon: { armor: '#38404B', rubber: '#22262C', brass: '#C49244', steel: '#2E343C', trim: '#8F9CA8', glow: '#00E5FF' }
    };
    const pal = PALETTES[colorway] || PALETTES.military_olive;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        rArc: 0.30 * S,
        pitch: 0.046 * S,
        rCase: 0.0165 * S,
        caseLen: 0.125 * S,
        warheadLen: 0.068 * S,
        linkW: 0.036 * S,
        linkD: 0.062 * S,
        linkH: 0.042 * S,
        shellY: 0.028 * S,
        chuteW: 0.145 * S,
        chuteH: 0.135 * S,
        chuteD: 0.175 * S,
        centerX: 0.02 * S,
        centerZ: -0.22 * S
    });

    const matArmor = makeMat('mat_ammo_armor', 'primary_surface', {
        color: pal.armor, roughness: 0.44, metalness: 0.12, microKind: 'panel_lines', weathering: roleProfile.weatheringPreset
    });
    const matRubber = makeMat('mat_ammo_rubber', 'secondary_trim', {
        color: pal.rubber, roughness: 0.84, metalness: 0.02, microKind: 'rubber'
    });
    const matBrass = makeMat('mat_ammo_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90, aoAxis: 'uniform'
    });
    const matSteel = makeMat('mat_ammo_steel', 'metal_hardware', {
        color: pal.steel, roughness: 0.32, metalness: 0.54, hdrMetalness: 0.86, aoAxis: 'uniform'
    });
    const matTrim = makeMat('mat_ammo_trim', 'metal_hardware', {
        color: pal.trim, roughness: 0.28, metalness: 0.52, hdrMetalness: 0.84, aoAxis: 'uniform'
    });
    const matGlow = makeMat('mat_ammo_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.10,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.50 : 0.35,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.35,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.50, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.military_olive;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_ammo_armor) matByName.mat_ammo_armor.color.set(p.armor);
        if (matByName.mat_ammo_rubber) matByName.mat_ammo_rubber.color.set(p.rubber);
        if (matByName.mat_ammo_brass) matByName.mat_ammo_brass.color.set(p.brass);
        if (matByName.mat_ammo_steel) matByName.mat_ammo_steel.color.set(p.steel);
        if (matByName.mat_ammo_trim) matByName.mat_ammo_trim.color.set(p.trim);
        if (matByName.mat_ammo_glow) {
            matByName.mat_ammo_glow.color.set(g);
            setDayEmissive(matByName.mat_ammo_glow, g, 0.35);
            setNightEmissive(matByName.mat_ammo_glow, g, 1.50);
        }
    });

    // Shared cartridge geometries pointing along +Z (origin at belt link center)
    const caseBaseZ = -L.caseLen * 0.44;
    const caseGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, caseBaseZ],
        [L.rCase * 1.04, caseBaseZ],
        [L.rCase * 1.04, caseBaseZ + 0.008 * S],
        [L.rCase * 0.84, caseBaseZ + 0.011 * S],
        [L.rCase * 0.84, caseBaseZ + 0.017 * S],
        [L.rCase, caseBaseZ + 0.022 * S],
        [L.rCase * 0.94, caseBaseZ + L.caseLen * 0.74],
        [L.rCase * 0.74, caseBaseZ + L.caseLen * 0.88],
        [L.rCase * 0.72, caseBaseZ + L.caseLen],
        [0, caseBaseZ + L.caseLen]
    ], 12));
    caseGeo.rotateX(Math.PI * 0.5);

    const warheadStartZ = caseBaseZ + L.caseLen - 0.004 * S;
    const warheadGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, warheadStartZ],
        [L.rCase * 0.70, warheadStartZ],
        [L.rCase * 0.68, warheadStartZ + L.warheadLen * 0.34],
        [L.rCase * 0.46, warheadStartZ + L.warheadLen * 0.74],
        [L.rCase * 0.16, warheadStartZ + L.warheadLen * 0.94],
        [0, warheadStartZ + L.warheadLen]
    ], 12));
    warheadGeo.rotateX(Math.PI * 0.5);

    const tracerGeo = makeLatheProfile([
        [L.rCase * 0.66, warheadStartZ + L.warheadLen * 0.18],
        [L.rCase * 0.74, warheadStartZ + L.warheadLen * 0.21],
        [L.rCase * 0.72, warheadStartZ + L.warheadLen * 0.36],
        [L.rCase * 0.64, warheadStartZ + L.warheadLen * 0.39]
    ], 12);
    tracerGeo.rotateX(Math.PI * 0.5);

    const linkClipGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.linkW, L.linkH, L.linkD, 0.006 * S, 1, 2.35));
    const linkFootGeo = makeRoundedBox(L.linkW * 0.88, 0.010 * S, L.linkD * 0.76, 0.003 * S, 1, 2.2);

    const dTheta = L.pitch / L.rArc;
    const totalArc = (roundCount - 1) * dTheta;
    const startTheta = -totalArc * 0.52;

    const spinePts = [];
    const railPtsTop = [];
    const evalBeltPos = (theta, radOffset = 0) => {
        const r = L.rArc + radOffset;
        return [L.centerX + Math.sin(theta) * r, L.shellY, L.centerZ + Math.cos(theta) * r];
    };

    for (let i = 0; i < roundCount; i++) {
        const theta = startTheta + i * dTheta;
        const pos = evalBeltPos(theta, 0);
        const yaw = theta;

        const roundGroup = new THREE.Group();
        roundGroup.name = `ammo_round_grp_${i + 1}`;
        roundGroup.position.set(pos[0], pos[1], pos[2]);
        roundGroup.rotation.y = yaw;
        animGroup.add(roundGroup);

        const casing = makeMesh(`ammo_casing_${i + 1}`, caseGeo, matBrass);
        roundGroup.add(i === 0 ? markNamedPart(casing) : casing);

        const warhead = makeMesh(`ammo_warhead_${i + 1}`, warheadGeo, matSteel);
        roundGroup.add(i === 0 ? markNamedPart(warhead) : warhead);

        const link = makeMesh(`ammo_link_clip_${i + 1}`, linkClipGeo, matSteel);
        link.position.set(0, -0.002 * S, -0.004 * S);
        roundGroup.add(i === 0 ? markNamedPart(link) : link);

        const foot = makeMesh(`ammo_link_pad_${i + 1}`, linkFootGeo, matRubber);
        foot.position.set(0, -L.shellY + 0.005 * S, -0.004 * S);
        roundGroup.add(foot);

        if (i % 3 === 0 || i === roundCount - 1) {
            const tracer = makeMesh(`ammo_tracer_band_${i + 1}`, tracerGeo, matGlow, false);
            roundGroup.add(tracer);
        }

        spinePts.push(evalBeltPos(theta, -0.012 * S));
        railPtsTop.push([
            L.centerX + Math.sin(theta) * (L.rArc + 0.014 * S),
            L.shellY + L.linkH * 0.36,
            L.centerZ + Math.cos(theta) * (L.rArc + 0.014 * S)
        ]);
    }

    caseGeo.dispose();
    warheadGeo.dispose();
    tracerGeo.dispose();
    linkClipGeo.dispose();
    linkFootGeo.dispose();

    // Articulated spine cable & top retention guide rail locking all links
    const spineGeo = makeTaperedTube(spinePts, 0.010 * S, Math.max(14, roundCount * 2), 8, { profile: 'd_trim' });
    animGroup.add(markNamedPart(makeMesh('ammo_belt_spine', spineGeo, matTrim)));
    spineGeo.dispose();

    const guideGeo = makeTaperedTube(railPtsTop, 0.006 * S, Math.max(14, roundCount * 2), 6, { profile: 'strap' });
    animGroup.add(makeMesh('ammo_belt_top_guide', guideGeo, matTrim));
    guideGeo.dispose();

    // Lead starter tab & heavy pull-ring at front end of belt (+theta)
    const endTheta = startTheta + (roundCount - 1) * dTheta + dTheta * 0.72;
    const tabPos = evalBeltPos(endTheta, 0);
    const starterGrp = new THREE.Group();
    starterGrp.name = 'ammo_starter_tab_grp';
    starterGrp.position.set(tabPos[0], L.shellY, tabPos[2]);
    starterGrp.rotation.y = endTheta;
    animGroup.add(starterGrp);

    const tabGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-0.022 * S, -0.026 * S],
        [0.036 * S, -0.018 * S],
        [0.044 * S, 0],
        [0.036 * S, 0.018 * S],
        [-0.022 * S, 0.026 * S]
    ], 0.016 * S, 0.003 * S, { axis: 'y', cornerRadius: 0.004 * S }));
    const starterTab = markNamedPart(makeMesh('ammo_starter_tab', tabGeo, matTrim));
    starterTab.position.set(0, -0.004 * S, 0);
    starterGrp.add(starterTab);
    tabGeo.dispose();

    const pullRingGeo = new THREE.TorusGeometry(0.018 * S, 0.005 * S, 8, 16);
    pullRingGeo.rotateX(Math.PI * 0.5);
    const pullRing = makeMesh('ammo_starter_pull_ring', pullRingGeo, matArmor);
    pullRing.position.set(0.048 * S, -0.004 * S, 0);
    starterGrp.add(pullRing);
    pullRingGeo.dispose();

    // Core indicator pivot (on feed chute if present, else on starter tab)
    let coreParentPos = [tabPos[0], L.shellY + 0.010 * S, tabPos[2]];

    if (hasFeedChute) {
        const tailTheta = startTheta - dTheta * 0.65;
        const chutePos = evalBeltPos(tailTheta, 0.004 * S);
        const chuteGrp = new THREE.Group();
        chuteGrp.name = 'ammo_feed_chute_grp';
        chuteGrp.position.set(chutePos[0], 0, chutePos[2]);
        chuteGrp.rotation.y = tailTheta;
        animGroup.add(chuteGrp);

        // Main armored quick-feed cradle housing
        const bodyGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.chuteW, L.chuteH, L.chuteD, 0.016 * S, 2, 2.35, 0.94));
        const chuteBody = markNamedPart(makeMesh('ammo_chute_housing', bodyGeo, matArmor));
        chuteBody.position.set(-0.022 * S, L.chuteH * 0.5 + 0.006 * S, 0);
        chuteGrp.add(chuteBody);
        bodyGeo.dispose();

        // Rubberized base skid feet
        const skidGeo = makeRoundedBox(L.chuteW * 0.96, 0.016 * S, 0.036 * S, 0.005 * S, 1, 2.2);
        for (const [si, sz] of [[1, -L.chuteD * 0.34], [2, L.chuteD * 0.34]]) {
            const skid = makeMesh(`ammo_chute_skid_${si}`, skidGeo, matRubber);
            skid.position.set(-0.022 * S, 0.008 * S, sz);
            chuteGrp.add(skid);
        }
        skidGeo.dispose();

        // Armored feed lip collar wrapping emerging rounds
        const collarGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.034 * S, L.linkH * 1.48, L.chuteD * 0.86, 0.006 * S, 1, 2.3));
        const collar = markNamedPart(makeMesh('ammo_chute_feed_collar', collarGeo, matSteel));
        collar.position.set(L.chuteW * 0.5 - 0.016 * S, L.shellY + 0.006 * S, 0);
        chuteGrp.add(collar);
        collarGeo.dispose();

        // Front recessed telemetry bay (+Z) & Rear recessed cooling louver bay (-Z) for 4-view detail
        const frontBayGeo = makeRecessedPanel(L.chuteW * 0.68, L.chuteH * 0.52, 0.020 * S, 0.010 * S, 0.010 * S, 0.003 * S, { upAxis: '+z' });
        const frontBay = markNamedPart(makeMesh('ammo_chute_front_bay', frontBayGeo, matSteel));
        frontBay.position.set(-0.022 * S, L.chuteH * 0.54, L.chuteD * 0.5 - 0.004 * S);
        chuteGrp.add(frontBay);
        frontBayGeo.dispose();

        const rearBayGeo = makeRecessedPanel(L.chuteW * 0.68, L.chuteH * 0.52, 0.020 * S, 0.010 * S, 0.010 * S, 0.003 * S, { upAxis: '-z' });
        const rearBay = makeMesh('ammo_chute_rear_bay', rearBayGeo, matSteel);
        rearBay.position.set(-0.022 * S, L.chuteH * 0.54, -L.chuteD * 0.5 + 0.004 * S);
        chuteGrp.add(rearBay);
        rearBayGeo.dispose();

        // Rear pressure-release valves & heatsink fins for back-3/4 silhouette
        const finGeo = makeRoundedBox(L.chuteW * 0.52, 0.007 * S, 0.012 * S, 0.002 * S, 1, 2.2);
        for (let fi = 0; fi < 3; fi++) {
            const fin = makeMesh(`ammo_chute_vent_fin_${fi + 1}`, finGeo, matTrim);
            fin.position.set(-0.022 * S, L.chuteH * 0.40 + fi * 0.016 * S, -L.chuteD * 0.5 - 0.003 * S);
            chuteGrp.add(fin);
        }
        finGeo.dispose();

        // Chunky top carry handle & twin anchor brackets
        const handlePts = [
            [-0.022 * S, L.chuteH + 0.002 * S, -0.048 * S],
            [-0.022 * S, L.chuteH + 0.036 * S, -0.040 * S],
            [-0.022 * S, L.chuteH + 0.040 * S, 0],
            [-0.022 * S, L.chuteH + 0.036 * S, 0.040 * S],
            [-0.022 * S, L.chuteH + 0.002 * S, 0.048 * S]
        ];
        const handleGeo = makeTaperedTube(handlePts, 0.009 * S, 16, 8, { profile: 'round' });
        chuteGrp.add(markNamedPart(makeMesh('ammo_chute_handle', handleGeo, matRubber)));
        handleGeo.dispose();

        const brkGeo = makeRoundedBox(0.028 * S, 0.018 * S, 0.024 * S, 0.004 * S, 1, 2.2);
        for (const [bi, bz] of [[1, -0.048 * S], [2, 0.048 * S]]) {
            const brk = makeMesh(`ammo_chute_handle_mount_${bi}`, brkGeo, matTrim);
            brk.position.set(-0.022 * S, L.chuteH + 0.008 * S, bz);
            chuteGrp.add(brk);
        }
        brkGeo.dispose();

        // Asymmetric quick-lock lever on outer left flank (-X)
        const latchGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.018 * S, 0.056 * S, 0.032 * S, 0.004 * S, 1, 2.2));
        const latch = markNamedPart(makeMesh('ammo_chute_lock_latch', latchGeo, matTrim));
        latch.position.set(-0.022 * S - L.chuteW * 0.5 - 0.004 * S, L.chuteH * 0.58, 0.018 * S);
        chuteGrp.add(latch);
        latchGeo.dispose();

        // Chunky corner rivets
        const rivetGeo = new THREE.SphereGeometry(0.007 * S, 8, 6);
        for (const [ri, rx, ry, rz] of [
            [1, 0.028, 0.84, 0.44], [2, -0.072, 0.84, 0.44],
            [3, 0.028, 0.84, -0.44], [4, -0.072, 0.84, -0.44]
        ]) {
            const rv = makeMesh(`ammo_chute_rivet_${ri}`, rivetGeo, matTrim);
            rv.position.set(rx * S, L.chuteH * ry, L.chuteD * rz);
            chuteGrp.add(rv);
        }
        rivetGeo.dispose();

        // Crisp 256x128 caliber & hazard stencil on front bay (+Z)
        const matCaliberDecal = makeCanvasDecal('mat_ammo_caliber_decal', (ctx2d, w, h) => {
            ctx2d.fillStyle = '#1E242B';
            ctx2d.fillRect(0, 0, w, h);
            ctx2d.fillStyle = '#E6A82E';
            for (let k = -2; k < 10; k++) {
                ctx2d.beginPath();
                ctx2d.moveTo(k * 36, 0);
                ctx2d.lineTo(k * 36 + 18, 0);
                ctx2d.lineTo(k * 36 + 6, 22);
                ctx2d.lineTo(k * 36 - 12, 22);
                ctx2d.closePath();
                ctx2d.fill();
            }
            ctx2d.fillStyle = '#F2F6FA';
            ctx2d.font = 'bold 42px sans-serif';
            ctx2d.textAlign = 'center';
            ctx2d.fillText('30MM AP-HE', w * 0.5, 74, w * 0.88);
            ctx2d.fillStyle = '#7CE8FF';
            ctx2d.font = 'bold 26px monospace';
            ctx2d.fillText(`${roundCount * 40} RDS READY`, w * 0.5, 110, w * 0.88);
        }, { width: 256, height: 128, roughness: 0.36, metalness: 0.15, transparent: false });
        mountSurfaceDecal('ammo_chute_caliber_decal', frontBay, matCaliberDecal, [L.chuteW * 0.52, L.chuteH * 0.34], {
            face: '+z', insideRecess: true, recessDepth: 0.010 * S, surfaceOffset: 0.004 * S, parent: chuteGrp
        });

        // Top directional feed stencil (+Y)
        const matFeedDecal = makeCanvasDecal('mat_ammo_feed_arrow', (ctx2d, w, h) => {
            ctx2d.clearRect(0, 0, w, h);
            ctx2d.fillStyle = '#F4C44E';
            ctx2d.beginPath();
            ctx2d.moveTo(28, h * 0.32);
            ctx2d.lineTo(w * 0.62, h * 0.32);
            ctx2d.lineTo(w * 0.62, h * 0.12);
            ctx2d.lineTo(w - 20, h * 0.50);
            ctx2d.lineTo(w * 0.62, h * 0.88);
            ctx2d.lineTo(w * 0.62, h * 0.68);
            ctx2d.lineTo(28, h * 0.68);
            ctx2d.closePath();
            ctx2d.fill();
        }, { width: 256, height: 128, roughness: 0.42, metalness: 0.10 });
        mountSurfaceDecal('ammo_chute_feed_arrow', chuteBody, matFeedDecal, [L.chuteW * 0.58, L.chuteD * 0.24], {
            face: '+y', surfaceOffset: 0.0045 * S, offsetUV: [0, 0.052 * S], parent: chuteGrp
        });

        // Core LED position on top-front shoulder of feed chute (world-relative inside animGroup)
        const cosT = Math.cos(tailTheta);
        const sinT = Math.sin(tailTheta);
        const lx = 0.022 * S;
        const lz = 0.056 * S;
        coreParentPos = [
            chutePos[0] + lx * cosT + lz * sinT,
            L.chuteH + 0.009 * S,
            chutePos[2] - lx * sinT + lz * cosT
        ];
    } else {
        // Standalone tail end-clasp when feed chute is hidden
        const tailTheta = startTheta - dTheta * 0.72;
        const tailPos = evalBeltPos(tailTheta, 0);
        const claspGrp = new THREE.Group();
        claspGrp.name = 'ammo_tail_clasp_grp';
        claspGrp.position.set(tailPos[0], L.shellY, tailPos[2]);
        claspGrp.rotation.y = tailTheta;
        animGroup.add(claspGrp);

        const claspGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, L.linkH * 1.12, L.linkD * 1.10, 0.006 * S, 1, 2.3));
        claspGrp.add(markNamedPart(makeMesh('ammo_tail_clasp', claspGeo, matArmor)));
        claspGeo.dispose();
    }

    // Localized energy_core telemetry LED strip
    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, coreParentPos, {
        role: 'energy_core', order: 'XYZ', axes: ['y'], limitsDeg: { y: [-5, 5] }
    }));
    const ledGeo = makeRoundedBox(0.038 * S, 0.008 * S, 0.012 * S, 0.003 * S, 1, 2.2);
    corePivot.add(makeMesh('ammo_telemetry_led', ledGeo, matGlow, false));
    ledGeo.dispose();

    addSocket('pickup_center', animGroup, [L.centerX, L.shellY + 0.03 * S, L.centerZ + L.rArc * 0.92], [0, 0, 0], { provides: 'pickup' });
    addAutoCollider(animGroup, { name: 'col_mech_ammo_belt', type: 'box', parentNode: animGroup, layer: 'pickup' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'auto-bottom', rigMetrics: {}
    });
}