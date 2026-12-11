// Asset: latch_briefcase_icon | Pack: ui_3d_icons | OpenPoly3D V1.0 Recipe
// Archetype: web3d_showcase | Rig: handheld_showcase | Pivot: bottom-center

export const meta = {
    id: 'latch_briefcase_icon',
    name: 'Latch Briefcase Icon',
    pack: 'ui_3d_icons',
    archetype: 'web3d_showcase',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.68, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['web3d_showcase', 'orbital_icon'],
    sceneTags: ['ui', 'icon', 'briefcase', 'latch', 'business', 'portfolio', 'saas', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 28, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'executive_leather', options: ['executive_leather', 'saas_cobalt', 'obsidian_brass'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        extrudeDepth: { type: 'number', group: 'proportion', default: 0.30, min: 0.22, max: 0.38, step: 0.04 },
        hasPedestal: { type: 'boolean', group: 'structure', default: true },
        hasOrbitRing: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Executive Leather Icon',
            values: { colorway: 'executive_leather', accentColor: '', extrudeDepth: 0.30, hasPedestal: true, hasOrbitRing: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Slim Floating UI Icon',
            values: { colorway: 'saas_cobalt', accentColor: '', extrudeDepth: 0.22, hasPedestal: false, hasOrbitRing: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Grand Vault Briefcase',
            values: { colorway: 'obsidian_brass', accentColor: '#FF9E2C', extrudeDepth: 0.38, hasPedestal: true, hasOrbitRing: true, nightMode: false, scale: 1.18 }
        },
        night_or_state: {
            label: 'Night SaaS Telemetry',
            values: { colorway: 'saas_cobalt', accentColor: '#00E5FF', extrudeDepth: 0.30, hasPedestal: true, hasOrbitRing: false, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Standalone Desk Briefcase',
            values: { colorway: 'executive_leather', accentColor: '#3FB950', extrudeDepth: 0.34, hasPedestal: false, hasOrbitRing: true, nightMode: false, scale: 1.05 }
        }
    },
    relatedAssets: ['padlock_security_icon', 'cloud_sync_folder_icon', 'credit_card_chip_icon', 'analytics_chart_icon'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, lodSeg,
        inferSpatialPropRoleProfile, makeMat, makeMesh, mountPivotAtLocal, mountOnBounds,
        makeRoundedBox, makeRecessedPanel, makeTaperedTube, makeFaceted,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['executive_leather', 'saas_cobalt', 'obsidian_brass'], 'executive_leather');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const extrudeDepth = clamp(options.extrudeDepth, 0.22, 0.38, 0.30);
    const hasPedestal = options.hasPedestal !== undefined ? Boolean(options.hasPedestal) : true;
    const hasOrbitRing = options.hasOrbitRing !== undefined ? Boolean(options.hasOrbitRing) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, extrudeDepth, hasPedestal, hasOrbitRing, nightMode, scale: S });

    const PALETTES = {
        executive_leather: { body: '#7C4B2A', trim: '#3D2516', metal: '#D4A24C', plinth: '#252A34', glow: '#FF9E2C' },
        saas_cobalt: { body: '#2F6FD6', trim: '#1E2A42', metal: '#DCE4EC', plinth: '#222834', glow: '#00E5FF' },
        obsidian_brass: { body: '#343B46', trim: '#1E222A', metal: '#D4A24C', plinth: '#2A2522', glow: '#FF9E2C' }
    };
    const pal = PALETTES[colorway] || PALETTES.executive_leather;
    const glowHex = resolveHex(accentColor, pal.glow);

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const caseW = 0.88 * S;
    const caseH = 0.64 * S;
    const caseD = extrudeDepth * S;
    const plinthH = 0.15 * S;
    const footH = 0.036 * S;
    const caseBotY = hasPedestal ? (plinthH + 0.068 * S) : (footH - 0.008 * S);
    const lowerH = caseH * 0.68;
    const upperH = caseH * 0.32;
    const seamY = caseBotY + lowerH;
    const topY = caseBotY + caseH;

    const L = strictLayout({
        S,
        caseW,
        caseH,
        caseD,
        frontZ: caseD * 0.5,
        plinthW: 0.94 * S,
        plinthH,
        plinthD: Math.max(0.56 * S, caseD + 0.24 * S),
        footH,
        caseBotY,
        lowerH,
        upperH,
        seamY,
        topY,
        caseMidY: caseBotY + caseH * 0.5,
        latchX: caseW * 0.27,
        handleHalfSpan: 0.17 * S,
        handleArchH: 0.155 * S,
        rRing: Math.max(0.60 * S, Math.hypot(caseW * 0.5, caseH * 0.5) + 0.09 * S),
        rRivet: 0.011 * S,
        rBead: 0.030 * S
    });

    const matBody = makeMat('mat_briefcase_body', 'primary_surface', {
        color: pal.body, roughness: 0.44, metalness: 0.06,
        microTexture: true, microKind: 'leather', hdrClearcoat: 0.25
    });
    const matTrim = makeMat('mat_briefcase_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.84, metalness: 0.04,
        microTexture: true, microKind: 'rubber'
    });
    const matMetal = makeMat('mat_briefcase_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
    });
    const matPlinth = makeMat('mat_briefcase_plinth', 'secondary_trim', {
        color: pal.plinth, roughness: 0.86, metalness: 0.04,
        microTexture: true, microKind: 'rubber'
    });
    const matGlass = makeMat('mat_briefcase_glass', 'glass_clear', {
        color: '#D8F2FF', roughness: 0.10, metalness: 0.12,
        transparent: true, opacity: 0.42, depthWrite: false
    });
    const matGlow = makeMat('mat_briefcase_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.35,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.35,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.executive_leather;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_briefcase_body) matByName.mat_briefcase_body.color.set(p.body);
        if (matByName.mat_briefcase_trim) matByName.mat_briefcase_trim.color.set(p.trim);
        if (matByName.mat_briefcase_metal) matByName.mat_briefcase_metal.color.set(p.metal);
        if (matByName.mat_briefcase_plinth) matByName.mat_briefcase_plinth.color.set(p.plinth);
        if (matByName.mat_briefcase_glow) {
            matByName.mat_briefcase_glow.color.set(g);
            setDayEmissive(matByName.mat_briefcase_glow, g, 0.35);
            setNightEmissive(matByName.mat_briefcase_glow, g, 1.45);
        }
    });

    // Optional Showcase Pedestal & Spec Plaque
    if (hasPedestal) {
        const plinth = markNamedPart(makeMesh(
            'briefcase_plinth',
            makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.036 * S, 3, 2.6),
            matPlinth
        ));
        plinth.position.set(0, L.plinthH * 0.5, 0);
        animGroup.add(plinth);

        const padGeo = makeRoundedBox(0.12 * S, 0.026 * S, 0.12 * S, 0.010 * S, 2, roleProfile.smoothness);
        for (const sx of [-1, 1]) {
            for (const sz of [-1, 1]) {
                const pad = makeMesh(`briefcase_plinth_pad_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, padGeo, matMetal);
                pad.position.set(sx * (L.plinthW * 0.40), 0.013 * S, sz * (L.plinthD * 0.36));
                animGroup.add(pad);
            }
        }
        padGeo.dispose();

        const riser = markNamedPart(makeMesh(
            'briefcase_plinth_riser',
            makeRoundedBox(L.caseW * 0.56, 0.095 * S, L.caseD * 0.72, 0.020 * S, 2, 2.5),
            matMetal
        ));
        riser.position.set(0, L.plinthH + 0.034 * S, 0);
        animGroup.add(riser);

        const plaqueHousing = markNamedPart(makeMesh(
            'briefcase_plaque_bezel',
            makeRoundedBox(0.36 * S, 0.092 * S, 0.040 * S, 0.012 * S, 2, 2.6),
            matMetal
        ));
        mountOnBounds(plaqueHousing, plinth, '+z', 0.010 * S, [0, 0, 0], animGroup);

        const matPlaque = makeCanvasDecal('mat_briefcase_plaque_decal', (ctx2d, w, h) => {
            ctx2d.fillStyle = '#121720';
            ctx2d.fillRect(0, 0, w, h);
            ctx2d.strokeStyle = glowHex;
            ctx2d.lineWidth = 8;
            ctx2d.strokeRect(12, 12, w - 24, h - 24);
            ctx2d.fillStyle = '#FFFFFF';
            ctx2d.font = 'bold 46px sans-serif';
            ctx2d.textAlign = 'left';
            ctx2d.textBaseline = 'middle';
            ctx2d.fillText('PORTFOLIO', 36, h * 0.42, w - 140);
            ctx2d.fillStyle = glowHex;
            ctx2d.fillRect(36, h * 0.70, w * 0.42, 14);
            ctx2d.beginPath();
            ctx2d.arc(w - 58, h * 0.5, 22, 0, Math.PI * 2);
            ctx2d.fill();
        }, {
            width: 512, height: 160,
            dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
            nightEmissive: glowHex, nightEmissiveIntensity: 1.25, nightUseAccent: true
        });
        mountSurfaceDecal('briefcase_plaque_face', plaqueHousing, matPlaque, [0.31 * S, 0.068 * S], {
            face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup
        });
    }

    // Primary Massing: Split-Shell Briefcase Body, Metallic Seam Rim, and Upper Lid
    const lowerShell = markNamedPart(makeMesh(
        'briefcase_lower_shell',
        makeRoundedBox(L.caseW, L.lowerH - 0.006 * S, L.caseD, 0.055 * S, 3, 2.6),
        matBody
    ));
    lowerShell.position.set(0, L.caseBotY + (L.lowerH - 0.006 * S) * 0.5, 0);

    const upperLid = markNamedPart(makeMesh(
        'briefcase_upper_lid',
        makeRoundedBox(L.caseW, L.upperH - 0.006 * S, L.caseD, 0.055 * S, 3, 2.6),
        matBody
    ));
    upperLid.position.set(0, L.seamY + 0.006 * S + (L.upperH - 0.006 * S) * 0.5, 0);

    const seamRim = markNamedPart(makeMesh(
        'briefcase_seam_rim',
        makeRoundedBox(L.caseW + 0.018 * S, 0.038 * S, L.caseD + 0.018 * S, 0.012 * S, 2, 2.5),
        matMetal
    ));
    seamRim.position.set(0, L.seamY, 0);
    animGroup.add(lowerShell, upperLid, seamRim);

    // 4 Bottom Rubber Bumper Feet
    const footGeo = makeRoundedBox(0.11 * S, L.footH, 0.11 * S, 0.014 * S, 2, 2.4);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const foot = makeMesh(`briefcase_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matTrim);
            foot.position.set(sx * (L.caseW * 0.36), L.caseBotY - L.footH * 0.5 + 0.010 * S, sz * (L.caseD * 0.30));
            animGroup.add(foot);
        }
    }
    footGeo.dispose();

    // 4 Reinforced Corner Protectors
    const cornerGeo = makeRoundedBox(0.115 * S, 0.115 * S, L.caseD + 0.022 * S, 0.024 * S, 2, 2.5);
    for (const sx of [-1, 1]) {
        const botCorner = makeMesh(`briefcase_corner_bot_${sx > 0 ? 'l' : 'r'}`, cornerGeo, matTrim);
        botCorner.position.set(sx * (L.caseW * 0.5 - 0.048 * S), L.caseBotY + 0.048 * S, 0);
        const topCorner = makeMesh(`briefcase_corner_top_${sx > 0 ? 'l' : 'r'}`, cornerGeo, matTrim);
        topCorner.position.set(sx * (L.caseW * 0.5 - 0.048 * S), L.topY - 0.048 * S, 0);
        animGroup.add(botCorner, topCorner);
    }
    cornerGeo.dispose();

    // Vertical Reinforcement Straps (Front & Rear, Split Cleanly Around Seam Rim)
    const strapLowerH = L.lowerH - 0.042 * S;
    const strapUpperH = L.upperH - 0.042 * S;
    const strapLowerGeo = makeRoundedBox(0.072 * S, strapLowerH, 0.020 * S, 0.008 * S, 2, 2.4);
    const strapUpperGeo = makeRoundedBox(0.072 * S, strapUpperH, 0.020 * S, 0.008 * S, 2, 2.4);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const sideTag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
            const sLow = makeMesh(`briefcase_strap_low_${sideTag}`, strapLowerGeo, matTrim);
            sLow.position.set(sx * L.latchX, L.caseBotY + 0.018 * S + strapLowerH * 0.5, sz * (L.frontZ + 0.004 * S));
            const sUp = makeMesh(`briefcase_strap_up_${sideTag}`, strapUpperGeo, matTrim);
            sUp.position.set(sx * L.latchX, L.seamY + 0.024 * S + strapUpperH * 0.5, sz * (L.frontZ + 0.004 * S));
            animGroup.add(sLow, sUp);
        }
    }
    strapLowerGeo.dispose();
    strapUpperGeo.dispose();

    // Twin Chunky Mechanical Latches (Hero Focal Feature)
    const latchPlateGeo = makeRoundedBox(0.100 * S, 0.076 * S, 0.024 * S, 0.010 * S, 2, 2.5);
    const latchTongueGeo = makeRoundedBox(0.074 * S, 0.118 * S, 0.024 * S, 0.010 * S, 2, 2.6);
    const latchLipGeo = makeRoundedBox(0.080 * S, 0.024 * S, 0.024 * S, 0.008 * S, 2, 2.4);
    const latchCatchGeo = makeRoundedBox(0.094 * S, 0.056 * S, 0.022 * S, 0.009 * S, 2, 2.5);
    const rivetGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);

    for (const sx of [-1, 1]) {
        const tag = sx > 0 ? 'l' : 'r';
        const lx = sx * L.latchX;

        const plate = markNamedPart(makeMesh(`briefcase_latch_plate_${tag}`, latchPlateGeo, matMetal));
        plate.position.set(lx, L.seamY + 0.054 * S, L.frontZ + 0.015 * S);

        const tongue = markNamedPart(makeMesh(`briefcase_latch_tongue_${tag}`, latchTongueGeo, matMetal));
        tongue.position.set(lx, L.seamY - 0.004 * S, L.frontZ + 0.027 * S);

        const lip = makeMesh(`briefcase_latch_lip_${tag}`, latchLipGeo, matMetal);
        lip.position.set(lx, L.seamY - 0.060 * S, L.frontZ + 0.036 * S);
        lip.rotation.x = -0.34;

        const catchBox = makeMesh(`briefcase_latch_catch_${tag}`, latchCatchGeo, matTrim);
        catchBox.position.set(lx, L.seamY - 0.074 * S, L.frontZ + 0.014 * S);

        const keySlot = makeMesh(`briefcase_latch_keyslot_${tag}`, makeRoundedBox(0.016 * S, 0.032 * S, 0.012 * S, 0.004 * S, 1, 2.2), matTrim);
        keySlot.position.set(lx, L.seamY + 0.004 * S, L.frontZ + 0.038 * S);

        const rivTop = makeMesh(`briefcase_latch_rivet_top_${tag}`, rivetGeo, matTrim);
        rivTop.position.set(lx, L.seamY + 0.074 * S, L.frontZ + 0.027 * S);
        const rivBot = makeMesh(`briefcase_latch_rivet_bot_${tag}`, rivetGeo, matMetal);
        rivBot.position.set(lx, L.seamY - 0.086 * S, L.frontZ + 0.025 * S);

        animGroup.add(plate, tongue, lip, catchBox, keySlot, rivTop, rivBot);
    }
    latchPlateGeo.dispose();
    latchTongueGeo.dispose();
    latchLipGeo.dispose();
    latchCatchGeo.dispose();
    rivetGeo.dispose();

    // Center Lock Bezel & Rotating Status Core (core_pivot)
    const lockBezel = markNamedPart(makeMesh(
        'briefcase_center_lock_bezel',
        new THREE.CylinderGeometry(0.056 * S, 0.062 * S, 0.028 * S, lodSeg(16, 10)),
        matMetal
    ));
    lockBezel.rotation.x = Math.PI * 0.5;
    lockBezel.position.set(0, L.seamY, L.frontZ + 0.016 * S);
    animGroup.add(lockBezel);

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.seamY, L.frontZ + 0.030 * S], {
        role: 'energy_core', order: 'XYZ', axes: ['z'],
        idleMotion: { spinRpm: 14, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
    }));
    const coreGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.036 * S, 0)));
    coreGemGeo.scale(1.0, 1.0, 0.45);
    const coreGem = makeMesh('briefcase_core_emblem', coreGemGeo, matGlow, false);
    corePivot.add(coreGem);

    const lockLens = makeMesh(
        'briefcase_lock_lens',
        new THREE.CylinderGeometry(0.044 * S, 0.044 * S, 0.010 * S, lodSeg(16, 10)),
        matGlass, false
    );
    lockLens.rotation.x = Math.PI * 0.5;
    lockLens.position.set(0, L.seamY, L.frontZ + 0.036 * S);
    animGroup.add(lockLens);

    // Front Recessed UI Badge Panel + 512px Graphic Decal
    const frontBadgePanel = markNamedPart(makeMesh(
        'briefcase_front_badge_panel',
        makeRecessedPanel(0.30 * S, 0.17 * S, 0.040 * S, 0.022 * S, 0.018 * S, 0.006 * S),
        matTrim
    ));
    frontBadgePanel.position.set(0, L.caseBotY + L.lowerH * 0.42, L.frontZ + 0.006 * S);
    animGroup.add(frontBadgePanel);

    const matBadgeDecal = makeCanvasDecal('mat_briefcase_badge_decal', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#151B26';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 10;
        ctx2d.strokeRect(14, 14, w - 28, h - 28);

        // Mini bar-chart icon on left
        const bars = [0.36, 0.58, 0.80];
        bars.forEach((bh, i) => {
            ctx2d.fillStyle = i === 2 ? glowHex : '#DCE4EC';
            const bx = 46 + i * 38;
            const barH = bh * (h * 0.58);
            ctx2d.fillRect(bx, h * 0.78 - barH, 24, barH);
        });

        // Clean label bars & status tag on right
        ctx2d.fillStyle = '#FFFFFF';
        ctx2d.font = 'bold 54px sans-serif';
        ctx2d.textAlign = 'left';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('EXEC', 184, h * 0.40, w - 216);
        ctx2d.fillStyle = glowHex;
        ctx2d.fillRect(184, h * 0.64, w - 236, 18);
    }, {
        width: 512, height: 256, transparent: false,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.25,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.20, nightUseAccent: true
    });
    mountSurfaceDecal('briefcase_front_badge_decal', frontBadgePanel, matBadgeDecal, [0.24 * S, 0.115 * S], {
        face: '+z', insideRecess: true, recessDepth: 0.018 * S, surfaceOffset: 0.0045 * S, parent: animGroup
    });

    // Arched Top Carry Handle (with explicit widthHint: [0, 0, 1] along Z)
    const handlePts = [
        [-L.handleHalfSpan, L.topY + 0.008 * S, 0],
        [-L.handleHalfSpan * 0.96, L.topY + L.handleArchH * 0.72, 0],
        [-L.handleHalfSpan * 0.48, L.topY + L.handleArchH, 0],
        [0, L.topY + L.handleArchH * 1.04, 0],
        [L.handleHalfSpan * 0.48, L.topY + L.handleArchH, 0],
        [L.handleHalfSpan * 0.96, L.topY + L.handleArchH * 0.72, 0],
        [L.handleHalfSpan, L.topY + 0.008 * S, 0]
    ];
    const handleGeo = makeTaperedTube(handlePts, 0.032 * S, lodSeg(20, 12), lodSeg(10, 6), {
        profile: 'strap', aspect: 0.56, widthHint: [0, 0, 1], capEnds: true
    });
    const handleArch = markNamedPart(makeMesh('briefcase_handle_arch', handleGeo, matTrim));
    animGroup.add(handleArch);

    const handleGrip = markNamedPart(makeMesh(
        'briefcase_handle_grip',
        makeRoundedBox(0.16 * S, 0.048 * S, 0.072 * S, 0.018 * S, 2, 2.5),
        matBody
    ));
    handleGrip.position.set(0, L.topY + L.handleArchH * 1.02, 0);
    animGroup.add(handleGrip);

    const mountGeo = makeRoundedBox(0.068 * S, 0.056 * S, 0.084 * S, 0.014 * S, 2, 2.5);
    for (const sx of [-1, 1]) {
        const hMount = makeMesh(`briefcase_handle_mount_${sx > 0 ? 'l' : 'r'}`, mountGeo, matMetal);
        hMount.position.set(sx * L.handleHalfSpan, L.topY + 0.016 * S, 0);
        animGroup.add(hMount);
    }
    mountGeo.dispose();

    // Rear 3/4 Polish: Twin Barrel Hinges, Recessed ID/Pass-Through Bay, and Luggage Strap
    const hingeGeo = new THREE.CylinderGeometry(0.020 * S, 0.020 * S, 0.095 * S, lodSeg(10, 6));
    for (const sx of [-1, 1]) {
        const hinge = makeMesh(`briefcase_rear_hinge_${sx > 0 ? 'l' : 'r'}`, hingeGeo, matMetal);
        hinge.rotation.z = Math.PI * 0.5;
        hinge.position.set(sx * L.latchX, L.seamY, -L.frontZ - 0.012 * S);
        animGroup.add(hinge);
    }
    hingeGeo.dispose();

    const rearBay = markNamedPart(makeMesh(
        'briefcase_rear_recess_bay',
        makeRecessedPanel(0.38 * S, 0.24 * S, 0.038 * S, 0.024 * S, 0.016 * S, 0.006 * S),
        matTrim
    ));
    rearBay.rotation.y = Math.PI;
    rearBay.position.set(0, L.caseBotY + L.lowerH * 0.48, -L.frontZ - 0.005 * S);
    animGroup.add(rearBay);

    const rearPassStrap = makeMesh(
        'briefcase_rear_luggage_strap',
        makeRoundedBox(0.42 * S, 0.072 * S, 0.024 * S, 0.008 * S, 2, 2.4),
        matBody
    );
    rearPassStrap.position.set(0, L.caseBotY + L.lowerH * 0.48, -L.frontZ - 0.020 * S);
    animGroup.add(rearPassStrap);

    // Side Shoulder-Strap D-Ring Anchors (+X and -X)
    const sidePlateGeo = makeRoundedBox(0.024 * S, 0.088 * S, 0.088 * S, 0.010 * S, 2, 2.4);
    const dRingGeo = new THREE.TorusGeometry(0.036 * S, 0.010 * S, 6, lodSeg(14, 10));
    for (const sx of [-1, 1]) {
        const tag = sx > 0 ? 'l' : 'r';
        const sPlate = makeMesh(`briefcase_side_plate_${tag}`, sidePlateGeo, matMetal);
        sPlate.position.set(sx * (L.caseW * 0.5 + 0.006 * S), L.seamY + 0.045 * S, 0);
        const dRing = makeMesh(`briefcase_side_dring_${tag}`, dRingGeo, matMetal);
        dRing.rotation.y = Math.PI * 0.5;
        dRing.position.set(sx * (L.caseW * 0.5 + 0.024 * S), L.seamY + 0.026 * S, 0);
        animGroup.add(sPlate, dRing);
    }
    sidePlateGeo.dispose();
    dRingGeo.dispose();

    // Optional Orbiting Telemetry Ring & Data Nodes (ring_1_pivot)
    if (hasOrbitRing) {
        const ringPivot = markNamedPart(mountPivotAtLocal('ring_1_pivot', animGroup, [0, L.caseMidY, 0], {
            role: 'vfx_spinner', order: 'XYZ', axes: ['y'],
            idleMotion: { spinRpm: 14, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
        }));

        const ringGroup = new THREE.Group();
        ringGroup.name = 'briefcase_orbit_tilt_offset';
        ringGroup.rotation.set(0.34, 0, -0.22);
        ringPivot.add(ringGroup);

        const ringGeo = new THREE.TorusGeometry(L.rRing, 0.018 * S, 8, lodSeg(32, 20));
        ringGroup.add(makeMesh('briefcase_orbit_ring', ringGeo, matMetal));
        ringGeo.dispose();

        const beadGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rBead, 0)));
        for (const [idx, ang] of [0.35, Math.PI + 0.35].entries()) {
            const bead = makeMesh(`briefcase_orbit_bead_${idx + 1}`, beadGeo, matGlow, false);
            bead.position.set(Math.cos(ang) * L.rRing, Math.sin(ang) * L.rRing, 0);
            ringGroup.add(bead);
        }
        beadGeo.dispose();
    }

    // Standard Showcase Socket & Analytical Collider
    addSocket('label_anchor', animGroup, [0, L.topY + L.handleArchH + 0.14 * S, 0], [0, 0, 0], { accepts: ['vfx_status'] });
    addAutoCollider(animGroup, { name: 'col_briefcase_main', type: 'box', parentNode: animGroup, layer: 'prop' });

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