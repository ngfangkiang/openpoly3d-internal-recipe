// Asset: arm_cuff | Pack: wearables_accessory_pack | OpenPoly3D V1.0 Recipe
// Hinged clamshell wearable arm cuff with sculpted armor plates, padded leather liner, locking clasp lever, and faceted energy core.

export const meta = {
    id: 'arm_cuff',
    name: 'Aegis Arm Cuff',
    pack: 'wearables_accessory_pack',
    archetype: 'wearable_accessory',
    rigClass: 'hinge_mechanism',
    pivot: 'attach-point',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.16, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_arm', 'hinged_clasp'],
    sceneTags: ['arm_cuff', 'bracer', 'wearable', 'armor', 'fantasy', 'hinged'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 35, elevationDeg: 22, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'gilded_aegis', options: ['gilded_aegis', 'obsidian_runic', 'cyber_cobalt'] },
        fitClearance: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.25, step: 0.05 },
        cuffHeight: { type: 'number', group: 'proportion', default: 1.0, min: 0.75, max: 1.35, step: 0.1 },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        hasWingFins: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Gilded Aegis Closed',
            values: { colorway: 'gilded_aegis', fitClearance: 1.0, cuffHeight: 1.0, openAmount: 0.0, hasWingFins: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Bracer',
            values: { colorway: 'gilded_aegis', fitClearance: 0.85, cuffHeight: 0.75, openAmount: 0.4, hasWingFins: false, nightMode: false, scale: 0.9 }
        },
        grand_max: {
            label: 'Grand Cobalt Gauntlet',
            values: { colorway: 'cyber_cobalt', fitClearance: 1.2, cuffHeight: 1.35, openAmount: 0.0, hasWingFins: true, nightMode: false, scale: 1.15 }
        },
        night_or_state: {
            label: 'Runic Night Glow',
            values: { colorway: 'obsidian_runic', fitClearance: 1.05, cuffHeight: 1.15, openAmount: 0.2, hasWingFins: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Open Sleek Cuff',
            values: { colorway: 'obsidian_runic', fitClearance: 1.1, cuffHeight: 0.85, openAmount: 0.8, hasWingFins: false, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['paladin_pauldron', 'runic_gauntlet_glove', 'gilded_signet_ring', 'aegis_kite_shield'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, strictLayout, lodSeg,
        makeMat, makeMesh, makeGroup, makeOffsetGroup, mountPivotAtLocal,
        makeRoundedBox, makeBeveledExtrude, makeRecessedPanel, makeLatheProfile, makeLoftSurface, makeTaperedTube, makeFaceted,
        makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        inferEquipmentRoleProfile, evalWearableClearance,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
        setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['gilded_aegis', 'obsidian_runic', 'cyber_cobalt'], 'gilded_aegis');
    const fitClearance = clamp(options.fitClearance, 0.85, 1.25, 1.0);
    const cuffHeight = clamp(options.cuffHeight, 0.75, 1.35, 1.0);
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const hasWingFins = options.hasWingFins !== undefined ? Boolean(options.hasWingFins) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, fitClearance, cuffHeight, openAmount, hasWingFins, nightMode, scale: S });

    const PALETTES = {
        gilded_aegis: {
            body: '#B8C4D0',
            trim: '#D4A24C',
            liner: '#5A3A22',
            cloth: '#C93B4B',
            core: '#FF9E2C',
            decalBg: '#3A414A'
        },
        obsidian_runic: {
            body: '#3A414A',
            trim: '#C49A52',
            liner: '#442C1E',
            cloth: '#6E2B38',
            core: '#FF3B6B',
            decalBg: '#232830'
        },
        cyber_cobalt: {
            body: '#2F6FD6',
            trim: '#B8C4D0',
            liner: '#2E333B',
            cloth: '#1D427A',
            core: '#00E5FF',
            decalBg: '#1B283C'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.gilded_aegis;

    const roleProfile = inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags });
    const clr = evalWearableClearance('backpack', { fitClearance, buildWidth: roleProfile.hostBuildWidth });
    const fitFactor = clamp((clr.strapClearance || 0.014) / 0.014, 0.9, 1.25, 1.0) * fitClearance;

    const L = strictLayout({
        S,
        rInner: 0.058 * S * fitFactor,
        wallT: 0.015 * S,
        linerT: 0.008 * S,
        rLiner: 0.058 * S * fitFactor + 0.004 * S,
        rMid: 0.058 * S * fitFactor + 0.0155 * S,
        rOuter: 0.058 * S * fitFactor + 0.023 * S,
        rHinge: 0.058 * S * fitFactor + 0.025 * S,
        height: 0.175 * S * cuffHeight,
        halfH: 0.0875 * S * cuffHeight,
        seamGapRad: 0.065,
        openRad: openAmount * (72 * Math.PI / 180),
        claspOpenRad: openAmount * (58 * Math.PI / 180),
        hasWingFins: hasWingFins ? 1 : 0
    });

    const matBody = makeMat('mat_cuff_body', 'primary_surface', {
        color: pal.body, roughness: 0.30, metalness: 0.54, hdrMetalness: 0.88,
        microKind: 'panel_lines', weathering: roleProfile.weatheringPreset
    });
    const matTrim = makeMat('mat_cuff_trim', 'metal_hardware', {
        color: pal.trim, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92,
        weathering: 'subtle'
    });
    const matLiner = makeMat('mat_cuff_liner', 'secondary_trim', {
        color: pal.liner, roughness: 0.76, metalness: 0.03, microKind: 'leather'
    });
    const matCloth = makeMat('mat_cuff_cloth', 'cloth_accent', {
        color: pal.cloth, roughness: 0.86, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matCore = makeMat('mat_cuff_core', 'emissive_core', {
        color: pal.core, roughness: 0.12, metalness: 0.12,
        emissive: pal.core, emissiveIntensity: nightMode ? 1.45 : 0.22,
        dayEmissive: pal.core, dayEmissiveIntensity: 0.22,
        nightEmissive: pal.core, nightEmissiveIntensity: 1.45,
        nightUseAccent: true
    });

    const matCrestDecal = makeCanvasDecal('mat_cuff_crest_decal', (ctx, w, h) => {
        const motif = colorway === 'cyber_cobalt' ? 'cyber_hex' : 'medieval_heraldry';
        drawCivilizationMotif(ctx, w, h, motif, {
            bgColor: pal.decalBg,
            primaryColor: pal.trim,
            accentColor: pal.core,
            transparentBg: false
        });
        ctx.strokeStyle = pal.trim;
        ctx.lineWidth = w * 0.045;
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.5, w * 0.44, 0, Math.PI * 2);
        ctx.stroke();
    }, {
        size: 512, clipCircle: true, roughness: 0.34, metalness: 0.38,
        dayEmissive: pal.core, dayEmissiveIntensity: 0.05,
        nightEmissive: pal.core, nightEmissiveIntensity: 0.35, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.gilded_aegis;
        if (matByName.mat_cuff_body) matByName.mat_cuff_body.color.set(p.body);
        if (matByName.mat_cuff_trim) matByName.mat_cuff_trim.color.set(p.trim);
        if (matByName.mat_cuff_liner) matByName.mat_cuff_liner.color.set(p.liner);
        if (matByName.mat_cuff_cloth) matByName.mat_cuff_cloth.color.set(p.cloth);
        if (matByName.mat_cuff_core) {
            matByName.mat_cuff_core.color.set(p.core);
            setDayEmissive(matByName.mat_cuff_core, p.core, 0.22);
            setNightEmissive(matByName.mat_cuff_core, p.core, 1.45);
        }
        if (matByName.mat_cuff_crest_decal) {
            setDayEmissive(matByName.mat_cuff_crest_decal, p.core, 0.05);
            setNightEmissive(matByName.mat_cuff_crest_decal, p.core, 0.35);
        }
    });

    const buildArcPath = (radius, aStart, aEnd, steps, yPos = 0, shiftX = 0) => {
        const pts = [];
        for (let i = 0; i <= steps; i++) {
            const t = i / steps;
            const a = aStart + (aEnd - aStart) * t;
            pts.push([radius * Math.cos(a) + shiftX, yPos, radius * Math.sin(a)]);
        }
        return pts;
    };

    const makeWallProfile = (halfH, thick, crown = 0.0025 * S) => {
        const t2 = thick * 0.5;
        const b = Math.min(thick * 0.28, halfH * 0.14);
        return [
            [-halfH + b, -t2],
            [halfH - b, -t2],
            [halfH, -t2 + b],
            [halfH, t2 - b],
            [halfH - b, t2 + crown],
            [0, t2 + crown * 1.6],
            [-halfH + b, t2 + crown],
            [-halfH, t2 - b],
            [-halfH, -t2 + b]
        ];
    };

    const arcSegs = lodSeg(18, 10);
    const frontStart = Math.PI - L.seamGapRad;
    const frontEnd = L.seamGapRad;
    const rearStart = Math.PI + L.seamGapRad;
    const rearEnd = Math.PI * 2 - L.seamGapRad;

    const shellProfile = makeWallProfile(L.halfH, L.wallT, 0.0025 * S);
    const linerProfile = makeWallProfile(L.halfH + 0.006 * S, L.linerT, 0.001 * S);

    // ---- Primary Stationary Front Shell (+Z) ----
    const frontShellPath = buildArcPath(L.rMid, frontStart, frontEnd, arcSegs, 0, 0);
    const frontShellGeo = makeLoftSurface(frontShellPath, [
        { t: 0.0, profile: shellProfile, scaleX: 0.96, scaleY: 0.94 },
        { t: 0.5, profile: shellProfile, scaleX: 1.04, scaleY: 1.08 },
        { t: 1.0, profile: shellProfile, scaleX: 0.96, scaleY: 0.94 }
    ], { tubularSeg: arcSegs, normalHint: [0, 1, 0], smoothCapNormals: true });
    const frontShell = markNamedPart(makeMesh('cuff_front_shell', frontShellGeo, matBody));
    animGroup.add(frontShell);

    const frontLinerPath = buildArcPath(L.rLiner, frontStart - 0.02, frontEnd + 0.02, arcSegs, 0, 0);
    const frontLinerGeo = makeLoftSurface(frontLinerPath, [
        { t: 0.0, profile: linerProfile, scaleX: 1.0, scaleY: 1.0 },
        { t: 1.0, profile: linerProfile, scaleX: 1.0, scaleY: 1.0 }
    ], { tubularSeg: arcSegs, normalHint: [0, 1, 0], smoothCapNormals: true });
    const frontLiner = markNamedPart(makeMesh('cuff_front_liner', frontLinerGeo, matLiner));
    animGroup.add(frontLiner);

    const rRimFront = L.rMid + 0.0045 * S;
    const rimRadius = 0.0095 * S;
    const frontRimTop = markNamedPart(makeMesh('cuff_front_rim_top', makeTaperedTube(
        buildArcPath(rRimFront, frontStart, frontEnd, arcSegs, L.halfH + 0.001 * S, 0),
        [rimRadius * 0.9, rimRadius * 1.15, rimRadius * 0.9], arcSegs, lodSeg(8, 6)
    ), matTrim));
    const frontRimBot = markNamedPart(makeMesh('cuff_front_rim_bot', makeTaperedTube(
        buildArcPath(rRimFront, frontStart, frontEnd, arcSegs, -L.halfH - 0.001 * S, 0),
        [rimRadius * 0.9, rimRadius * 1.15, rimRadius * 0.9], arcSegs, lodSeg(8, 6)
    ), matTrim));
    animGroup.add(frontRimTop, frontRimBot);

    const pipeRadius = 0.0062 * S;
    const frontPipeTop = makeMesh('cuff_front_piping_top', makeTaperedTube(
        buildArcPath(L.rInner + 0.002 * S, frontStart - 0.02, frontEnd + 0.02, arcSegs, L.halfH + 0.007 * S, 0),
        pipeRadius, arcSegs, lodSeg(8, 6)
    ), matCloth);
    const frontPipeBot = makeMesh('cuff_front_piping_bot', makeTaperedTube(
        buildArcPath(L.rInner + 0.002 * S, frontStart - 0.02, frontEnd + 0.02, arcSegs, -L.halfH - 0.007 * S, 0),
        pipeRadius, arcSegs, lodSeg(8, 6)
    ), matCloth);
    animGroup.add(frontPipeTop, frontPipeBot);

    // ---- Front Dorsal Medallion Crest, Recessed Emblem & Energy Core (+Z) ----
    const crestW = 0.068 * S;
    const crestH = Math.min(L.height * 0.66, 0.115 * S);
    const crestD = 0.022 * S;
    const crestPlinth = markNamedPart(makeMesh('cuff_crest_plinth', makeRoundedBox(crestW, crestH, crestD, 0.008 * S, 2, 2.4), matTrim));
    crestPlinth.position.set(0, 0, L.rOuter - 0.004 * S);
    animGroup.add(crestPlinth);

    const crestFrame = markNamedPart(makeMesh('cuff_crest_frame', makeRecessedPanel(
        crestW * 0.82, crestH * 0.82, 0.012 * S, 0.007 * S, 0.005 * S, 0.0025 * S, { upAxis: '+z' }
    ), matBody));
    crestFrame.position.set(0, 0, L.rOuter + 0.008 * S);
    animGroup.add(crestFrame);

    const decalDia = Math.min(crestW, crestH) * 0.56;
    mountSurfaceDecal('cuff_crest_emblem', crestFrame, matCrestDecal, [decalDia, decalDia], {
        face: '+z', shape: 'circle', surfaceOffset: 0.0045 * S, insideRecess: true, recessDepth: 0.004 * S
    });

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, 0, L.rOuter + 0.017 * S], {
        role: 'energy_core', kind: 'rigid_pivot', order: 'XYZ', axes: ['z'],
        limitsDeg: { z: [-360, 360] },
        idleMotion: { spinRpm: 16, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
    }));
    const coreGem = markNamedPart(makeMesh('cuff_core_gem', makeFaceted(new THREE.OctahedronGeometry(0.016 * S, 0)), matCore, false));
    coreGem.scale.set(0.88, 1.18, 0.68);
    corePivot.add(coreGem);

    const prongOffsets = [
        [-0.013 * S, 0.016 * S], [0.013 * S, 0.016 * S],
        [-0.013 * S, -0.016 * S], [0.013 * S, -0.016 * S]
    ];
    for (const [idx, [px, py]] of prongOffsets.entries()) {
        const prong = makeMesh(`cuff_gem_prong_${idx + 1}`, makeRoundedBox(0.006 * S, 0.009 * S, 0.010 * S, 0.002 * S, 2, 2.3), matTrim);
        prong.position.set(px, py, L.rOuter + 0.014 * S);
        animGroup.add(prong);
    }

    // ---- Decorative Front Rivets ----
    const rivetAngles = [Math.PI * 0.25, Math.PI * 0.75];
    let rIdx = 0;
    for (const ang of rivetAngles) {
        for (const ySgn of [-1, 1]) {
            rIdx++;
            const rx = (L.rOuter + 0.001 * S) * Math.cos(ang);
            const rz = (L.rOuter + 0.001 * S) * Math.sin(ang);
            const rivet = makeMesh(`cuff_front_rivet_${rIdx}`, makeLatheProfile([
                [0, -0.004 * S], [0.0075 * S, -0.004 * S], [0.0075 * S, 0.002 * S],
                [0.0045 * S, 0.0055 * S], [0, 0.0065 * S]
            ], lodSeg(10, 6)), matTrim);
            rivet.position.set(rx, ySgn * L.halfH * 0.56, rz);
            rivet.rotation.set(Math.PI * 0.5, 0, Math.PI * 0.5 - ang);
            animGroup.add(rivet);
        }
    }

    // ---- Conditional Wing Fins & Outer Cinch Straps (hasWingFins) ----
    if (hasWingFins) {
        const finPts = [
            [0.0, -0.022 * S],
            [0.036 * S, -0.010 * S],
            [0.048 * S, 0.038 * S],
            [0.022 * S, 0.056 * S],
            [0.0, 0.032 * S]
        ];
        const finGeoL = makeBeveledExtrude(finPts, 0.010 * S, 0.0025 * S, { axis: 'z', bevelSegments: 2, smoothBevel: true });
        const finLeft = markNamedPart(makeMesh('cuff_wing_fin_l', finGeoL, matTrim));
        finLeft.position.set(L.rMid * 0.42, L.halfH * 0.12, L.rMid * 0.86);
        finLeft.rotation.set(0, 0.52, 0.14);
        animGroup.add(finLeft);

        const finRight = markNamedPart(makeMesh('cuff_wing_fin_r', makeBeveledExtrude(finPts, 0.010 * S, 0.0025 * S, { axis: 'z', bevelSegments: 2, smoothBevel: true }), matBody));
        finRight.position.set(-L.rMid * 0.42, -L.halfH * 0.06, L.rMid * 0.86);
        finRight.rotation.set(0, Math.PI - 0.52, -0.10);
        animGroup.add(finRight);

        const conduitBar = makeMesh('cuff_rune_conduit', makeRoundedBox(0.007 * S, L.height * 0.54, 0.008 * S, 0.0025 * S, 2, 2.4), matCore, false);
        conduitBar.position.set(L.rOuter * 0.48, 0, L.rOuter * 0.88);
        conduitBar.rotation.y = 0.48;
        animGroup.add(conduitBar);

        const strapRadius = L.rOuter + 0.002 * S;
        for (const [sIdx, yFrac] of [-0.52, 0.52].entries()) {
            const strapMesh = makeMesh(`cuff_cinch_strap_${sIdx + 1}`, makeTaperedTube(
                buildArcPath(strapRadius, frontStart + 0.08, frontEnd - 0.08, arcSegs, L.halfH * yFrac, 0),
                0.0075 * S, arcSegs, lodSeg(8, 6), { profile: 'strap', aspect: 0.42, normalHint: [0, 1, 0] }
            ), matLiner);
            animGroup.add(strapMesh);
        }
        const strapBuckle = makeMesh('cuff_strap_buckle', makeRoundedBox(0.018 * S, 0.024 * S, 0.014 * S, 0.004 * S, 2, 2.4), matTrim);
        strapBuckle.position.set(-L.rOuter * 0.62, L.halfH * 0.52, L.rOuter * 0.79);
        strapBuckle.rotation.y = -0.66;
        animGroup.add(strapBuckle);
    }

    // ---- Left-Side Barrel Hinge Knuckles & Pin (-X Seam) ----
    const knuckleProfile = (h) => [
        [0, -h * 0.5], [0.0125 * S, -h * 0.5], [0.0135 * S, -h * 0.35],
        [0.0135 * S, h * 0.35], [0.0125 * S, h * 0.5], [0, h * 0.5]
    ];
    const knuckleH = L.height * 0.24;
    const hingeTop = markNamedPart(makeMesh('cuff_hinge_knuckle_top', makeLatheProfile(knuckleProfile(knuckleH), lodSeg(12, 8)), matTrim));
    hingeTop.position.set(-L.rHinge, L.halfH * 0.58, 0);
    const hingeBot = markNamedPart(makeMesh('cuff_hinge_knuckle_bot', makeLatheProfile(knuckleProfile(knuckleH), lodSeg(12, 8)), matTrim));
    hingeBot.position.set(-L.rHinge, -L.halfH * 0.58, 0);
    const hingePin = markNamedPart(makeMesh('cuff_hinge_pin', makeLatheProfile([
        [0, -L.halfH * 0.92], [0.0075 * S, -L.halfH * 0.92], [0.0075 * S, L.halfH * 0.92], [0, L.halfH * 0.92]
    ], lodSeg(10, 6)), matBody));
    hingePin.position.set(-L.rHinge, 0, 0);
    animGroup.add(hingeTop, hingeBot, hingePin);

    // ---- Right-Side Locking Clasp Catch & Articulated Lever (+X Seam) ----
    const claspCatch = markNamedPart(makeMesh('cuff_clasp_catch', makeRoundedBox(0.016 * S, 0.044 * S, 0.024 * S, 0.004 * S, 2, 2.4), matTrim));
    claspCatch.position.set(L.rOuter + 0.001 * S, 0, 0.012 * S);
    animGroup.add(claspCatch);

    const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [L.rOuter + 0.006 * S, 0, 0.018 * S], {
        role: 'clasp_lever', kind: 'rigid_pivot', order: 'XYZ', axes: ['y'],
        limitsDeg: { y: [-75, 0] }, defaultOpenRatio: openAmount
    }));
    const leverHost = makeOffsetGroup(leverPivot, 'clasp_lever_open_offset', { rot: [0, -L.claspOpenRad, 0] });
    const leverArm = markNamedPart(makeMesh('cuff_clasp_lever_arm', makeRoundedBox(0.010 * S, 0.032 * S, 0.042 * S, 0.003 * S, 2, 2.4), matTrim));
    leverArm.position.set(0.004 * S, 0, -0.016 * S);
    const leverTab = makeMesh('cuff_clasp_tab', makeRoundedBox(0.014 * S, 0.020 * S, 0.014 * S, 0.004 * S, 2, 2.5), matBody);
    leverTab.position.set(0.008 * S, 0, -0.034 * S);
    leverHost.add(leverArm, leverTab);

    // ---- Articulated Rear Clamshell Half (door_r_pivot at -X Hinge) ----
    const doorRPivot = markNamedPart(mountPivotAtLocal('door_r_pivot', animGroup, [-L.rHinge, 0, 0], {
        role: 'clamshell_hinge', kind: 'rigid_pivot', order: 'XYZ', axes: ['y'],
        limitsDeg: { y: [0, 85] }, defaultOpenRatio: openAmount
    }));
    const doorRHost = makeOffsetGroup(doorRPivot, 'cuff_shell_open_offset', { rot: [0, L.openRad, 0] });
    const rearCenterGroup = makeGroup('cuff_rear_centered');
    rearCenterGroup.position.set(L.rHinge, 0, 0);
    doorRHost.add(rearCenterGroup);

    const hingeMid = markNamedPart(makeMesh('cuff_hinge_knuckle_mid', makeLatheProfile(knuckleProfile(L.height * 0.34), lodSeg(12, 8)), matTrim));
    hingeMid.position.set(-L.rHinge, 0, 0);
    rearCenterGroup.add(hingeMid);

    const rearShellPath = buildArcPath(L.rMid, rearStart, rearEnd, arcSegs, 0, 0);
    const rearShellGeo = makeLoftSurface(rearShellPath, [
        { t: 0.0, profile: shellProfile, scaleX: 0.96, scaleY: 0.94 },
        { t: 0.5, profile: shellProfile, scaleX: 1.02, scaleY: 1.04 },
        { t: 1.0, profile: shellProfile, scaleX: 0.96, scaleY: 0.94 }
    ], { tubularSeg: arcSegs, normalHint: [0, 1, 0], smoothCapNormals: true });
    const rearShell = markNamedPart(makeMesh('cuff_rear_shell', rearShellGeo, matBody));
    rearCenterGroup.add(rearShell);

    const rearLinerPath = buildArcPath(L.rLiner, rearStart + 0.02, rearEnd - 0.02, arcSegs, 0, 0);
    const rearLinerGeo = makeLoftSurface(rearLinerPath, [
        { t: 0.0, profile: linerProfile, scaleX: 1.0, scaleY: 1.0 },
        { t: 1.0, profile: linerProfile, scaleX: 1.0, scaleY: 1.0 }
    ], { tubularSeg: arcSegs, normalHint: [0, 1, 0], smoothCapNormals: true });
    const rearLiner = markNamedPart(makeMesh('cuff_rear_liner', rearLinerGeo, matLiner));
    rearCenterGroup.add(rearLiner);

    const rearRimTop = markNamedPart(makeMesh('cuff_rear_rim_top', makeTaperedTube(
        buildArcPath(rRimFront, rearStart, rearEnd, arcSegs, L.halfH + 0.001 * S, 0),
        [rimRadius * 0.9, rimRadius * 1.1, rimRadius * 0.9], arcSegs, lodSeg(8, 6)
    ), matTrim));
    const rearRimBot = markNamedPart(makeMesh('cuff_rear_rim_bot', makeTaperedTube(
        buildArcPath(rRimFront, rearStart, rearEnd, arcSegs, -L.halfH - 0.001 * S, 0),
        [rimRadius * 0.9, rimRadius * 1.1, rimRadius * 0.9], arcSegs, lodSeg(8, 6)
    ), matTrim));
    rearCenterGroup.add(rearRimTop, rearRimBot);

    const rearPipeTop = makeMesh('cuff_rear_piping_top', makeTaperedTube(
        buildArcPath(L.rInner + 0.002 * S, rearStart + 0.02, rearEnd - 0.02, arcSegs, L.halfH + 0.007 * S, 0),
        pipeRadius, arcSegs, lodSeg(8, 6)
    ), matCloth);
    const rearPipeBot = makeMesh('cuff_rear_piping_bot', makeTaperedTube(
        buildArcPath(L.rInner + 0.002 * S, rearStart + 0.02, rearEnd - 0.02, arcSegs, -L.halfH - 0.007 * S, 0),
        pipeRadius, arcSegs, lodSeg(8, 6)
    ), matCloth);
    rearCenterGroup.add(rearPipeTop, rearPipeBot);

    // ---- Back-3/4 Sculpted Spine Plate & Locking Tongue (-Z) ----
    const rearSpinePlate = markNamedPart(makeMesh('cuff_rear_spine_plate', makeRoundedBox(
        0.050 * S, L.height * 0.68, 0.016 * S, 0.005 * S, 2, 2.4
    ), matTrim));
    rearSpinePlate.position.set(0, 0, -L.rOuter + 0.002 * S);
    rearCenterGroup.add(rearSpinePlate);

    const rearVent = makeMesh('cuff_rear_vent_panel', makeRecessedPanel(
        0.036 * S, L.height * 0.44, 0.010 * S, 0.006 * S, 0.0045 * S, 0.002 * S, { upAxis: '-z' }
    ), matBody);
    rearVent.position.set(0, 0, -L.rOuter - 0.005 * S);
    rearCenterGroup.add(rearVent);

    for (const [idx, ySgn] of [-1, 1].entries()) {
        const rearStud = makeMesh(`cuff_rear_stud_${idx + 1}`, makeRoundedBox(0.012 * S, 0.012 * S, 0.010 * S, 0.003 * S, 2, 2.5), matTrim);
        rearStud.position.set(0, ySgn * L.halfH * 0.56, -L.rOuter - 0.006 * S);
        rearCenterGroup.add(rearStud);
    }

    const rearLatchTongue = markNamedPart(makeMesh('cuff_rear_latch_tongue', makeRoundedBox(
        0.014 * S, 0.034 * S, 0.022 * S, 0.0035 * S, 2, 2.4
    ), matTrim));
    rearLatchTongue.position.set(L.rOuter - 0.001 * S, 0, -0.012 * S);
    rearCenterGroup.add(rearLatchTongue);

    // ---- Sockets & Analytical Colliders ----
    addSocket('attach_root', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'prop_small' });
    addSocket('vfx_status_slot', corePivot, [0, 0, 0.016 * S], [0, 0, 0], { accepts: ['vfx_status'] });

    addAutoCollider([frontShell, crestPlinth, claspCatch], {
        name: 'col_cuff_front', type: 'box', parentNode: animGroup, layer: 'equipment'
    });
    addAutoCollider([rearShell, rearSpinePlate, rearLatchTongue], {
        name: 'col_cuff_rear', type: 'box', parentNode: doorRHost, layer: 'equipment'
    });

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