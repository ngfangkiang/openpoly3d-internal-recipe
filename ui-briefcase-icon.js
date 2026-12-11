// Asset: ui_briefcase_icon | Pack: ui_3d_icons | OpenPoly3D V1.0 Recipe
// Archetype: web3d_showcase | Rig: handheld_showcase | Pivot: bottom-center
export const meta = {
    id: 'ui_briefcase_icon',
    name: '3D Briefcase Icon',
    pack: 'ui_3d_icons',
    archetype: 'web3d_showcase',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.68, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['web3d_showcase', 'orbital_icon'],
    sceneTags: ['ui', 'icon', 'briefcase', 'business', 'saas', 'fintech', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 28, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'executive_leather', options: ['executive_leather', 'saas_cobalt', 'obsidian_gold'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        extrudeDepth: { type: 'number', group: 'proportion', default: 0.28, min: 0.20, max: 0.36, step: 0.04 },
        hasPedestal: { type: 'boolean', group: 'structure', default: true },
        hasOrbitRing: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Executive Leather Showcase', values: { colorway: 'executive_leather', accentColor: '', extrudeDepth: 0.28, hasPedestal: true, hasOrbitRing: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Slim Standalone Icon', values: { colorway: 'saas_cobalt', accentColor: '', extrudeDepth: 0.20, hasPedestal: false, hasOrbitRing: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Grand Obsidian Trophy', values: { colorway: 'obsidian_gold', accentColor: '', extrudeDepth: 0.36, hasPedestal: true, hasOrbitRing: true, nightMode: false, scale: 1.18 } },
        night_or_state: { label: 'Night Telemetry Badge', values: { colorway: 'saas_cobalt', accentColor: '#00E5FF', extrudeDepth: 0.24, hasPedestal: true, hasOrbitRing: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Floating Orbital Case', values: { colorway: 'obsidian_gold', accentColor: '#FF9E2C', extrudeDepth: 0.32, hasPedestal: false, hasOrbitRing: true, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['ui_wallet_icon', 'ui_analytics_chart_icon', 'ui_shield_security_icon', 'ui_calendar_schedule_icon'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        inferSpatialPropRoleProfile, makeMat, makeMesh, mountPivotAtLocal, mountOnBounds,
        makeRoundedBox, makeRecessedPanel, makeTaperedTube, makeLatheProfile, makeFaceted,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['executive_leather', 'saas_cobalt', 'obsidian_gold'], 'executive_leather');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const extrudeDepth = clamp(options.extrudeDepth, 0.20, 0.36, 0.28);
    const hasPedestal = options.hasPedestal !== undefined ? Boolean(options.hasPedestal) : true;
    const hasOrbitRing = options.hasOrbitRing !== undefined ? Boolean(options.hasOrbitRing) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, extrudeDepth, hasPedestal, hasOrbitRing, nightMode, scale: S });

    const PALETTES = {
        executive_leather: { body: '#7C4D2B', flap: '#5A361C', metal: '#D4A24C', plinth: '#262B34', glow: '#FF9E2C' },
        saas_cobalt: { body: '#2F6FD6', flap: '#2051A3', metal: '#C4D0DC', plinth: '#232933', glow: '#00E5FF' },
        obsidian_gold: { body: '#2E3440', flap: '#1F242D', metal: '#DFB054', plinth: '#1C2026', glow: '#FF9E2C' }
    };
    const pal = PALETTES[colorway] || PALETTES.executive_leather;
    const glowHex = resolveHex(accentColor, pal.glow);

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const L = strictLayout({
        S,
        plinthW: 0.78 * S,
        plinthH: 0.15 * S,
        plinthD: 0.56 * S,
        stemH: 0.18 * S,
        caseW: 0.90 * S,
        caseH: 0.64 * S,
        caseD: extrudeDepth * S,
        flapH: 0.28 * S,
        footH: 0.032 * S,
        rHandle: 0.022 * S,
        rHinge: 0.020 * S,
        rOrbit: 0.58 * S,
        rNode: 0.032 * S
    });

    const matBody = makeMat('mat_briefcase_body', 'primary_surface', {
        color: pal.body, roughness: 0.64, metalness: 0.04, microKind: 'leather'
    });
    const matFlap = makeMat('mat_briefcase_flap', 'secondary_trim', {
        color: pal.flap, roughness: 0.72, metalness: 0.04, microKind: 'leather'
    });
    const matPlinth = makeMat('mat_briefcase_plinth', 'secondary_trim', {
        color: pal.plinth, roughness: 0.86, metalness: 0.04, microKind: 'rubber'
    });
    const matMetal = makeMat('mat_briefcase_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.92
    });
    const matGlass = makeMat('mat_briefcase_glass', 'glass_clear', {
        color: '#D8F0FF', roughness: 0.10, metalness: 0.12, transparent: true, opacity: 0.36, depthWrite: false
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
        if (matByName.mat_briefcase_flap) matByName.mat_briefcase_flap.color.set(p.flap);
        if (matByName.mat_briefcase_metal) matByName.mat_briefcase_metal.color.set(p.metal);
        if (matByName.mat_briefcase_plinth) matByName.mat_briefcase_plinth.color.set(p.plinth);
        if (matByName.mat_briefcase_glow) {
            matByName.mat_briefcase_glow.color.set(g);
            setDayEmissive(matByName.mat_briefcase_glow, g, 0.35);
            setNightEmissive(matByName.mat_briefcase_glow, g, 1.45);
        }
    });

    const caseBaseY = hasPedestal ? (L.plinthH + L.stemH) : L.footH;
    const caseCenterY = caseBaseY + L.caseH * 0.5;
    const caseTopY = caseBaseY + L.caseH;

    if (hasPedestal) {
        const plinth = markNamedPart(makeMesh('showcase_plinth', makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.036 * S, 3, 2.6), matPlinth));
        plinth.position.set(0, L.plinthH * 0.5, 0);
        animGroup.add(plinth);

        const plinthFootGeo = makeRoundedBox(0.11 * S, 0.026 * S, 0.11 * S, 0.010 * S, 2, roleProfile.smoothness);
        for (const sx of [-1, 1]) {
            for (const sz of [-1, 1]) {
                const pFoot = makeMesh(`showcase_plinth_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, plinthFootGeo, matMetal);
                pFoot.position.set(sx * L.plinthW * 0.40, 0.013 * S, sz * L.plinthD * 0.38);
                animGroup.add(pFoot);
            }
        }
        plinthFootGeo.dispose();

        const plaqueHousing = markNamedPart(makeMesh('showcase_plaque_bezel', makeRoundedBox(0.34 * S, 0.095 * S, 0.044 * S, 0.012 * S, 2, 2.6), matMetal));
        mountOnBounds(plaqueHousing, plinth, '+z', 0.010 * S, [0, 0, 0], animGroup);

        const matPlaque = makeCanvasDecal('mat_briefcase_plaque_decal', (ctx2d, w, h) => {
            ctx2d.fillStyle = '#11161F';
            ctx2d.fillRect(0, 0, w, h);
            ctx2d.strokeStyle = glowHex;
            ctx2d.lineWidth = 8;
            ctx2d.strokeRect(12, 12, w - 24, h - 24);
            ctx2d.fillStyle = '#FFFFFF';
            ctx2d.font = 'bold 54px sans-serif';
            ctx2d.textAlign = 'center';
            ctx2d.textBaseline = 'middle';
            ctx2d.fillText('PORTFOLIO', w * 0.5, h * 0.44, w * 0.80);
            ctx2d.fillStyle = glowHex;
            ctx2d.fillRect(w * 0.22, h * 0.72, w * 0.56, 12);
        }, { width: 512, height: 160, dayEmissive: glowHex, dayEmissiveIntensity: 0.28, nightEmissive: glowHex, nightEmissiveIntensity: 1.25, nightUseAccent: true });
        mountSurfaceDecal('showcase_plaque_face', plaqueHousing, matPlaque, [0.29 * S, 0.070 * S], { face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup });

        const stem = markNamedPart(makeMesh('showcase_stem', makeRoundedBox(0.15 * S, L.stemH + 0.036 * S, 0.14 * S, 0.026 * S, 2, 2.5), matMetal));
        stem.position.set(0, L.plinthH + L.stemH * 0.5, 0);
        const collarGeo = makeRoundedBox(0.24 * S, 0.034 * S, 0.22 * S, 0.014 * S, 2, roleProfile.smoothness);
        const collarBot = makeMesh('showcase_stem_collar_bot', collarGeo, matPlinth);
        collarBot.position.set(0, L.plinthH + 0.014 * S, 0);
        const collarTop = makeMesh('showcase_stem_collar_top', collarGeo, matPlinth);
        collarTop.position.set(0, caseBaseY - 0.012 * S, 0);
        animGroup.add(stem, collarBot, collarTop);
        collarGeo.dispose();
    }

    const body = markNamedPart(makeMesh('briefcase_body', makeRoundedBox(L.caseW, L.caseH, L.caseD, 0.072 * S, 3, 2.6), matBody));
    body.position.set(0, caseCenterY, 0);

    const seamBand = markNamedPart(makeMesh('briefcase_seam_band', makeRoundedBox(L.caseW + 0.016 * S, L.caseH + 0.016 * S, 0.034 * S, 0.076 * S, 3, 2.6), matMetal));
    seamBand.position.set(0, caseCenterY, 0);

    const flapD = L.caseD * 0.54;
    const flapZ = L.caseD * 0.5 - flapD * 0.5 + 0.016 * S;
    const flapY = caseTopY - L.flapH * 0.5 + 0.008 * S;
    const topFlap = markNamedPart(makeMesh('briefcase_top_flap', makeRoundedBox(L.caseW + 0.012 * S, L.flapH, flapD, 0.052 * S, 3, 2.6), matFlap));
    topFlap.position.set(0, flapY, flapZ);

    const frontRecess = makeMesh('briefcase_front_recess', makeRecessedPanel(L.caseW * 0.78, L.caseH * 0.42, 0.044 * S, 0.032 * S, 0.024 * S, 0.008 * S), matFlap);
    frontRecess.position.set(0, caseBaseY + L.caseH * 0.27, L.caseD * 0.5 - 0.012 * S);

    const rearPocket = markNamedPart(makeMesh('briefcase_rear_pocket', makeRecessedPanel(L.caseW * 0.76, L.caseH * 0.54, 0.044 * S, 0.032 * S, 0.024 * S, 0.008 * S), matFlap));
    rearPocket.rotation.y = Math.PI;
    rearPocket.position.set(0, caseCenterY - 0.02 * S, -L.caseD * 0.5 + 0.012 * S);

    const rearStrap = makeMesh('briefcase_rear_strap', makeRoundedBox(L.caseW * 0.84, 0.095 * S, 0.028 * S, 0.012 * S, 2, 2.5), matBody);
    rearStrap.position.set(0, caseCenterY - 0.02 * S, -L.caseD * 0.5 - 0.012 * S);
    animGroup.add(body, seamBand, topFlap, frontRecess, rearPocket, rearStrap);

    const matBadge = makeCanvasDecal('mat_briefcase_badge_decal', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#151B26';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.metal;
        ctx2d.lineWidth = 10;
        ctx2d.strokeRect(14, 14, w - 28, h - 28);
        ctx2d.fillStyle = '#FFFFFF';
        ctx2d.font = 'bold 64px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('PRO', w * 0.5, h * 0.48, w * 0.76);
        ctx2d.fillStyle = glowHex;
        ctx2d.fillRect(w * 0.28, h * 0.78, w * 0.44, 12);
    }, { width: 512, height: 224, dayEmissive: glowHex, dayEmissiveIntensity: 0.20, nightEmissive: glowHex, nightEmissiveIntensity: 1.15, nightUseAccent: true });
    mountSurfaceDecal('briefcase_badge_decal', topFlap, matBadge, [0.22 * S, 0.092 * S], {
        face: '+z', surfaceOffset: 0.0045 * S, offsetUV: [0, 0.036 * S], parent: animGroup
    });

    const flapFrontZ = flapZ + flapD * 0.5;
    const strapGeo = makeRoundedBox(0.068 * S, L.caseH * 0.84, 0.026 * S, 0.010 * S, 2, 2.5);
    const buckleGeo = makeRoundedBox(0.092 * S, 0.082 * S, 0.038 * S, 0.014 * S, 2, 2.5);
    for (const sx of [-1, 1]) {
        const tag = sx > 0 ? 'l' : 'r';
        const strap = makeMesh(`briefcase_strap_${tag}`, strapGeo, matFlap);
        strap.position.set(sx * L.caseW * 0.27, caseCenterY + 0.015 * S, flapFrontZ + 0.006 * S);
        const buckle = markNamedPart(makeMesh(`briefcase_buckle_${tag}`, buckleGeo, matMetal));
        buckle.position.set(sx * L.caseW * 0.27, flapY - L.flapH * 0.44, flapFrontZ + 0.014 * S);
        animGroup.add(strap, buckle);
    }
    strapGeo.dispose();
    buckleGeo.dispose();

    const claspY = flapY - L.flapH * 0.46;
    const claspHousing = markNamedPart(makeMesh('briefcase_clasp_housing', makeRoundedBox(0.16 * S, 0.13 * S, 0.056 * S, 0.022 * S, 2, 2.6), matMetal));
    claspHousing.position.set(0, claspY, flapFrontZ + 0.016 * S);
    animGroup.add(claspHousing);

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, claspY, flapFrontZ + 0.048 * S], {
        role: 'energy_core', order: 'XYZ', axes: ['z'], idleMotion: { spinRpm: 10, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
    }));
    const lockGem = makeMesh('briefcase_lock_core', bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.036 * S, 0))), matGlow, false);
    lockGem.scale.set(1.0, 1.0, 0.55);
    const lockLens = makeMesh('briefcase_lock_lens', new THREE.SphereGeometry(0.046 * S, 14, 10), matGlass, false);
    lockLens.scale.set(1.0, 1.0, 0.45);
    corePivot.add(lockGem, lockLens);

    const handlePts = [
        [-0.175 * S, caseTopY - 0.016 * S, 0],
        [-0.168 * S, caseTopY + 0.092 * S, 0],
        [-0.095 * S, caseTopY + 0.148 * S, 0],
        [0, caseTopY + 0.158 * S, 0],
        [0.095 * S, caseTopY + 0.148 * S, 0],
        [0.168 * S, caseTopY + 0.092 * S, 0],
        [0.175 * S, caseTopY - 0.016 * S, 0]
    ];
    const handleArch = markNamedPart(makeMesh('briefcase_handle_arch', makeTaperedTube(handlePts, L.rHandle, 18, 10, {
        profile: 'strap', aspect: 1.55, widthHint: [0, 0, 1]
    }), matFlap));
    const handleWrap = makeMesh('briefcase_handle_wrap', makeRoundedBox(0.18 * S, 0.056 * S, 0.082 * S, 0.022 * S, 2, 2.6), matBody);
    handleWrap.position.set(0, caseTopY + 0.156 * S, 0);
    animGroup.add(handleArch, handleWrap);

    const lugGeo = makeRoundedBox(0.064 * S, 0.052 * S, 0.096 * S, 0.016 * S, 2, 2.5);
    const hingeGeo = makeLatheProfile([[0, -0.055 * S], [L.rHinge, -0.055 * S], [L.rHinge, 0.055 * S], [0, 0.055 * S]], 12);
    const sideRingGeo = new THREE.TorusGeometry(0.036 * S, 0.010 * S, 8, 16);
    for (const sx of [-1, 1]) {
        const tag = sx > 0 ? 'l' : 'r';
        const lug = makeMesh(`briefcase_handle_lug_${tag}`, lugGeo, matMetal);
        lug.position.set(sx * 0.175 * S, caseTopY + 0.012 * S, 0);

        const hinge = makeMesh(`briefcase_rear_hinge_${tag}`, hingeGeo, matMetal);
        hinge.rotation.z = Math.PI * 0.5;
        hinge.position.set(sx * L.caseW * 0.28, caseTopY - 0.045 * S, -L.caseD * 0.5 - 0.008 * S);

        const sideRing = makeMesh(`briefcase_side_ring_${tag}`, sideRingGeo, matMetal);
        sideRing.rotation.y = Math.PI * 0.5;
        sideRing.position.set(sx * (L.caseW * 0.5 + 0.018 * S), caseTopY - 0.12 * S, 0);
        animGroup.add(lug, hinge, sideRing);
    }
    lugGeo.dispose();
    hingeGeo.dispose();
    sideRingGeo.dispose();

    const cornerGeo = makeRoundedBox(0.12 * S, 0.12 * S, L.caseD + 0.024 * S, 0.034 * S, 2, 2.6);
    for (const sx of [-1, 1]) {
        for (const sy of [-1, 1]) {
            const cGuard = makeMesh(`briefcase_corner_guard_${sx > 0 ? 'l' : 'r'}_${sy > 0 ? 't' : 'b'}`, cornerGeo, matMetal);
            cGuard.position.set(sx * (L.caseW * 0.5 - 0.045 * S), caseCenterY + sy * (L.caseH * 0.5 - 0.045 * S), 0);
            animGroup.add(cGuard);
        }
    }
    cornerGeo.dispose();

    const footGeo = makeRoundedBox(0.095 * S, L.footH + 0.016 * S, 0.085 * S, 0.014 * S, 2, 2.5);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const foot = makeMesh(`briefcase_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matPlinth);
            foot.position.set(sx * L.caseW * 0.34, caseBaseY - L.footH * 0.5 + 0.004 * S, sz * L.caseD * 0.32);
            animGroup.add(foot);
        }
    }
    footGeo.dispose();

    if (hasOrbitRing) {
        const ringPivot = markNamedPart(mountPivotAtLocal('ring_1_pivot', animGroup, [0, caseCenterY + 0.02 * S, 0], {
            role: 'vfx_spinner', order: 'XYZ', axes: ['y'], idleMotion: { spinRpm: 14, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
        }));
        const ringGeo = new THREE.TorusGeometry(L.rOrbit, 0.018 * S, 8, 28);
        const ringMesh = makeMesh('briefcase_orbit_ring', ringGeo, matMetal);
        ringMesh.rotation.set(0.42, 0, 0.24);
        ringPivot.add(ringMesh);
        ringGeo.dispose();

        const nodeGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rNode, 0)));
        for (const sx of [-1, 1]) {
            const node = makeMesh(`briefcase_orbit_node_${sx > 0 ? 'l' : 'r'}`, nodeGeo, matGlow, false);
            node.position.set(sx * L.rOrbit * Math.cos(0.24), sx * L.rOrbit * Math.sin(0.24), 0);
            ringPivot.add(node);
        }
        nodeGeo.dispose();
    }

    addSocket('label_anchor', animGroup, [0, caseTopY + 0.26 * S, 0], [0, 0, 0], { accepts: ['vfx_status'] });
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