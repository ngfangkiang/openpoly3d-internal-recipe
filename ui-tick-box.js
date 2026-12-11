// Asset: ui_tick_box | Pack: ui_3d_icons | OpenPoly3D V1.0 Recipe
// Archetype: web3d_showcase | Rig: handheld_showcase | Shading: hybrid
// 3-layer G2 superellipse tick box with sculpted beveled checkmark, rear cooling louvers, 512px UI decals, optional pedestal & orbit halo.

export const meta = {
    id: 'ui_tick_box',
    name: '3D UI Tick Box',
    pack: 'ui_3d_icons',
    archetype: 'web3d_showcase',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.65, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['web3d_showcase', 'orbital_icon'],
    sceneTags: ['ui', 'icon', 'checkbox', 'tick', 'verified', 'saas', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 28, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'emerald_verified', options: ['emerald_verified', 'saas_cobalt', 'amber_pro'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        extrudeDepth: { type: 'number', group: 'proportion', default: 0.20, min: 0.14, max: 0.26, step: 0.04 },
        hasPedestal: { type: 'boolean', group: 'structure', default: true },
        hasOrbitRing: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Emerald Verified Hero', values: { colorway: 'emerald_verified', accentColor: '', extrudeDepth: 0.20, hasPedestal: true, hasOrbitRing: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Floating Minimal Icon', values: { colorway: 'saas_cobalt', accentColor: '', extrudeDepth: 0.14, hasPedestal: false, hasOrbitRing: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Grand Pro Badge', values: { colorway: 'amber_pro', accentColor: '', extrudeDepth: 0.26, hasPedestal: true, hasOrbitRing: true, nightMode: false, scale: 1.18 } },
        night_or_state: { label: 'Night Telemetry Check', values: { colorway: 'emerald_verified', accentColor: '#00E5FF', extrudeDepth: 0.20, hasPedestal: true, hasOrbitRing: false, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Orbital Floating Cobalt', values: { colorway: 'saas_cobalt', accentColor: '#FF9E2C', extrudeDepth: 0.22, hasPedestal: false, hasOrbitRing: true, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['ui_toggle_switch', 'ui_radio_button', 'ui_notification_bell', 'ui_verified_shield'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        inferSpatialPropRoleProfile, makeMat, makeMesh, mountPivotAtLocal, mountOnBounds,
        makeRoundedBox, makeBeveledExtrude, makeRecessedPanel,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['emerald_verified', 'saas_cobalt', 'amber_pro'], 'emerald_verified');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const extrudeDepth = clamp(options.extrudeDepth, 0.14, 0.26, 0.20);
    const hasPedestal = options.hasPedestal !== undefined ? Boolean(options.hasPedestal) : true;
    const hasOrbitRing = options.hasOrbitRing !== undefined ? Boolean(options.hasOrbitRing) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, extrudeDepth, hasPedestal, hasOrbitRing, nightMode, scale: S });

    const PALETTES = {
        emerald_verified: { frame: '#EAF2EE', metal: '#2E8B57', plinth: '#232931', glow: '#34D399' },
        saas_cobalt: { frame: '#E4ECF5', metal: '#2F6FD6', plinth: '#242A36', glow: '#00E5FF' },
        amber_pro: { frame: '#F4ECE1', metal: '#D4A24C', plinth: '#2B2520', glow: '#FF9E2C' }
    };
    const pal = PALETTES[colorway] || PALETTES.emerald_verified;
    const glowHex = resolveHex(accentColor, pal.glow);

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const L = strictLayout({
        S,
        plinthW: 0.74 * S,
        plinthH: 0.16 * S,
        plinthD: 0.56 * S,
        stemH: 0.20 * S,
        badgeW: 0.72 * S,
        badgeH: 0.72 * S,
        badgeD: extrudeDepth * S,
        badgeY: hasPedestal ? (0.16 * S + 0.18 * S + 0.36 * S) : 0,
        cavityD: 0.056 * S,
        cavityRecess: 0.038 * S,
        rearVentD: 0.044 * S,
        rearVentRecess: 0.026 * S,
        rOrbit: 0.50 * S,
        rStud: 0.020 * S
    });

    const matFrame = makeMat('mat_tick_frame', 'primary_surface', {
        color: pal.frame, roughness: 0.30, metalness: 0.10, hdrClearcoat: 0.65
    });
    const matMetal = makeMat('mat_tick_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.22, metalness: 0.56, hdrMetalness: 0.90
    });
    const matPlinth = makeMat('mat_tick_plinth', 'secondary_trim', {
        color: pal.plinth, roughness: 0.86, metalness: 0.04, microKind: 'rubber'
    });
    const matGlass = makeMat('mat_tick_glass', 'glass_clear', {
        color: '#CFEFFF', roughness: 0.10, metalness: 0.12,
        transparent: true, opacity: 0.28, depthWrite: false, side: THREE.FrontSide
    });
    const matGlow = makeMat('mat_tick_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.38,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.38,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.emerald_verified;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_tick_frame) matByName.mat_tick_frame.color.set(p.frame);
        if (matByName.mat_tick_metal) matByName.mat_tick_metal.color.set(p.metal);
        if (matByName.mat_tick_plinth) matByName.mat_tick_plinth.color.set(p.plinth);
        if (matByName.mat_tick_glow) {
            matByName.mat_tick_glow.color.set(g);
            setDayEmissive(matByName.mat_tick_glow, g, 0.38);
            setNightEmissive(matByName.mat_tick_glow, g, 1.45);
        }
    });

    const smooth = roleProfile.smoothness || 2.6;

    if (hasPedestal) {
        const plinth = markNamedPart(makeMesh(
            'tickbox_plinth',
            makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.036 * S, 3, smooth),
            matPlinth
        ));
        plinth.position.set(0, L.plinthH * 0.5, 0);
        animGroup.add(plinth);

        const footGeo = makeRoundedBox(0.11 * S, 0.028 * S, 0.11 * S, 0.010 * S, 2, smooth);
        for (const sx of [-1, 1]) {
            for (const sz of [-1, 1]) {
                const foot = makeMesh(`tickbox_plinth_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matMetal);
                foot.position.set(sx * (L.plinthW * 0.40), 0.014 * S, sz * (L.plinthD * 0.38));
                animGroup.add(foot);
            }
        }
        footGeo.dispose();

        const plaqueHousing = markNamedPart(makeMesh(
            'tickbox_plaque_bezel',
            makeRoundedBox(0.34 * S, 0.095 * S, 0.044 * S, 0.012 * S, 2, smooth),
            matMetal
        ));
        mountOnBounds(plaqueHousing, plinth, '+z', 0.010 * S, [0, 0, 0], animGroup);

        const matPlaque = makeCanvasDecal('mat_tick_plaque_decal', (ctx2d, w, h) => {
            ctx2d.fillStyle = '#10161F';
            ctx2d.fillRect(0, 0, w, h);
            ctx2d.strokeStyle = glowHex;
            ctx2d.lineWidth = 8;
            ctx2d.strokeRect(12, 12, w - 24, h - 24);
            ctx2d.fillStyle = glowHex;
            ctx2d.beginPath();
            ctx2d.arc(64, h * 0.5, 24, 0, Math.PI * 2);
            ctx2d.fill();
            ctx2d.fillStyle = '#FFFFFF';
            ctx2d.font = 'bold 46px sans-serif';
            ctx2d.textAlign = 'left';
            ctx2d.textBaseline = 'middle';
            ctx2d.fillText('VERIFIED', 112, h * 0.44, w - 140);
            ctx2d.fillStyle = glowHex;
            ctx2d.fillRect(112, h * 0.68, w * 0.48, 12);
        }, {
            width: 512, height: 160, transparent: false,
            dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
            nightEmissive: glowHex, nightEmissiveIntensity: 1.25, nightUseAccent: true
        });
        mountSurfaceDecal('tickbox_plaque_face', plaqueHousing, matPlaque, [0.29 * S, 0.068 * S], {
            face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup
        });

        const stem = makeMesh('tickbox_stem', makeRoundedBox(0.14 * S, L.stemH, 0.14 * S, 0.025 * S, 2, 2.5), matMetal);
        stem.position.set(0, L.plinthH + L.stemH * 0.45, 0);
        animGroup.add(stem);

        const collarGeo = makeRoundedBox(0.22 * S, 0.036 * S, 0.22 * S, 0.014 * S, 2, smooth);
        const collarBot = makeMesh('tickbox_stem_collar_bot', collarGeo, matFrame);
        collarBot.position.set(0, L.plinthH + 0.016 * S, 0);
        const collarTop = makeMesh('tickbox_stem_collar_top', collarGeo, matFrame);
        collarTop.position.set(0, L.plinthH + L.stemH - 0.024 * S, 0);
        animGroup.add(collarBot, collarTop);
        collarGeo.dispose();
    }

    const badgeOuter = markNamedPart(makeMesh(
        'tickbox_outer_frame',
        makeRoundedBox(L.badgeW, L.badgeH, L.badgeD, 0.095 * S, 3, smooth),
        matFrame
    ));
    badgeOuter.position.set(0, L.badgeY, 0);
    animGroup.add(badgeOuter);

    const cavityCenterZ = L.badgeD * 0.5 + 0.024 * S;
    const badgeRecess = markNamedPart(makeMesh(
        'tickbox_front_cavity',
        makeRecessedPanel(L.badgeW * 0.80, L.badgeH * 0.80, L.cavityD, 0.044 * S, L.cavityRecess, 0.009 * S),
        matPlinth
    ));
    badgeRecess.position.set(0, L.badgeY, cavityCenterZ);
    animGroup.add(badgeRecess);

    const cavityFloorZ = cavityCenterZ + L.cavityD * 0.5 - L.cavityRecess;
    const innerPlate = makeMesh(
        'tickbox_inner_plate',
        makeRoundedBox(L.badgeW * 0.64, L.badgeH * 0.64, 0.018 * S, 0.040 * S, 2, smooth),
        matMetal
    );
    innerPlate.position.set(0, L.badgeY, cavityFloorZ + 0.006 * S);
    animGroup.add(innerPlate);

    const glassLens = makeMesh(
        'tickbox_glass_lens',
        makeRoundedBox(L.badgeW * 0.66, L.badgeH * 0.66, 0.010 * S, 0.042 * S, 2, smooth),
        matGlass,
        false
    );
    glassLens.position.set(0, L.badgeY, cavityFloorZ + 0.021 * S);
    animGroup.add(glassLens);

    const rearVentZ = -L.badgeD * 0.5 - 0.018 * S;
    const rearVent = markNamedPart(makeMesh(
        'tickbox_rear_vent',
        makeRecessedPanel(L.badgeW * 0.62, L.badgeH * 0.44, L.rearVentD, 0.032 * S, L.rearVentRecess, 0.007 * S),
        matPlinth
    ));
    rearVent.rotation.y = Math.PI;
    rearVent.position.set(0, L.badgeY + 0.06 * S, rearVentZ);
    animGroup.add(rearVent);

    const louverGeo = makeRoundedBox(L.badgeW * 0.46, 0.024 * S, 0.016 * S, 0.006 * S, 2, smooth);
    const rearVentFloorZ = rearVentZ - L.rearVentD * 0.5 + L.rearVentRecess;
    for (let i = -1; i <= 1; i++) {
        const slat = makeMesh(`tickbox_rear_louver_${i + 2}`, louverGeo, matMetal);
        slat.position.set(0, L.badgeY + 0.06 * S + i * 0.058 * S, rearVentFloorZ - 0.008 * S);
        animGroup.add(slat);
    }
    louverGeo.dispose();

    const rearPlate = markNamedPart(makeMesh(
        'tickbox_rear_spec_plate',
        makeRoundedBox(0.30 * S, 0.090 * S, 0.026 * S, 0.008 * S, 2, smooth),
        matMetal
    ));
    rearPlate.position.set(0, L.badgeY - 0.21 * S, -L.badgeD * 0.5 - 0.008 * S);
    animGroup.add(rearPlate);

    const matRearDecal = makeCanvasDecal('mat_tick_rear_decal', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#151B24';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#8FA3B8';
        ctx2d.lineWidth = 6;
        ctx2d.strokeRect(10, 10, w - 20, h - 20);
        ctx2d.fillStyle = '#E6EDF5';
        ctx2d.font = 'bold 40px monospace';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('UI-CHK-01 // OK', w * 0.5, h * 0.5, w - 40);
    }, { width: 512, height: 150, transparent: false, roughness: 0.42, metalness: 0.12 });
    mountSurfaceDecal('tickbox_rear_spec_face', rearPlate, matRearDecal, [0.25 * S, 0.064 * S], {
        face: '-z', surfaceOffset: 0.0045 * S, parent: animGroup
    });

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.badgeY, cavityFloorZ + 0.048 * S], {
        role: 'energy_core', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: 0, spinAxis: 'y', bobAmpMeters: 0.012 * S, bobHz: 0.85, swayAmpDeg: 5, swayHz: 0.65 }
    }));

    const tickPts = [
        [-0.205 * S, 0.020 * S],
        [-0.045 * S, -0.155 * S],
        [0.220 * S, 0.145 * S],
        [0.154 * S, 0.208 * S],
        [-0.042 * S, -0.018 * S],
        [-0.138 * S, 0.084 * S]
    ];
    const tickBackGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(tickPts, 0.038 * S, 0.009 * S, {
        axis: 'z', cornerRadius: 0.020 * S, cornerSegments: 3, bevelSegments: 3
    }));
    const tickBacking = makeMesh('tick_mark_backing', tickBackGeo, matFrame);
    tickBacking.position.set(0, 0, -0.016 * S);

    const tickGlowGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(tickPts, 0.036 * S, 0.011 * S, {
        axis: 'z', cornerRadius: 0.022 * S, cornerSegments: 3, bevelSegments: 3
    }));
    const tickMark = markNamedPart(makeMesh('tick_mark_core', tickGlowGeo, matGlow, false));
    tickMark.position.set(0, 0, 0.012 * S);

    const tickStandoff = makeMesh(
        'tick_mount_hub',
        makeRoundedBox(0.085 * S, 0.085 * S, 0.048 * S, 0.016 * S, 2, smooth),
        matMetal
    );
    tickStandoff.position.set(-0.042 * S, -0.075 * S, -0.034 * S);
    corePivot.add(tickStandoff, tickBacking, tickMark);

    const topBar = makeMesh('tickbox_top_bar', makeRoundedBox(0.28 * S, 0.034 * S, 0.068 * S, 0.010 * S, 2, smooth), matMetal);
    topBar.position.set(0, L.badgeY + L.badgeH * 0.5 + 0.010 * S, 0);
    const topLed = makeMesh('tickbox_top_led', makeRoundedBox(0.18 * S, 0.016 * S, 0.026 * S, 0.005 * S, 2, smooth), matGlow, false);
    topLed.position.set(0, L.badgeY + L.badgeH * 0.5 + 0.026 * S, 0.006 * S);
    const botTrim = makeMesh('tickbox_bot_trim', makeRoundedBox(0.26 * S, 0.032 * S, 0.074 * S, 0.010 * S, 2, smooth), matMetal);
    botTrim.position.set(0, L.badgeY - L.badgeH * 0.5 - 0.008 * S, 0);
    animGroup.add(topBar, topLed, botTrim);

    const studGeo = new THREE.SphereGeometry(L.rStud, 8, 6);
    const cornerCapGeo = makeRoundedBox(0.082 * S, 0.082 * S, 0.030 * S, 0.016 * S, 2, smooth);
    for (const sx of [-1, 1]) {
        for (const sy of [-1, 1]) {
            const stud = makeMesh(`tickbox_front_stud_${sx > 0 ? 'l' : 'r'}_${sy > 0 ? 't' : 'b'}`, studGeo, matMetal);
            stud.position.set(sx * (L.badgeW * 0.42), L.badgeY + sy * (L.badgeH * 0.42), L.badgeD * 0.5 + 0.005 * S);
            animGroup.add(stud);

            const cap = makeMesh(`tickbox_corner_cap_${sx > 0 ? 'l' : 'r'}_${sy > 0 ? 't' : 'b'}`, cornerCapGeo, matPlinth);
            cap.position.set(sx * (L.badgeW * 0.42), L.badgeY + sy * (L.badgeH * 0.42), -L.badgeD * 0.5 - 0.002 * S);
            animGroup.add(cap);
        }

        const sideFin = makeMesh(
            `tickbox_side_fin_${sx > 0 ? 'l' : 'r'}`,
            makeRoundedBox(0.038 * S, L.badgeH * 0.46, 0.056 * S, 0.012 * S, 2, smooth),
            matMetal
        );
        sideFin.position.set(sx * (L.badgeW * 0.5 + 0.014 * S), L.badgeY, 0);
        animGroup.add(sideFin);
    }
    studGeo.dispose();
    cornerCapGeo.dispose();

    if (hasOrbitRing) {
        const ringPivot = markNamedPart(mountPivotAtLocal('ring_1_pivot', animGroup, [0, L.badgeY, 0], {
            role: 'vfx_spinner', order: 'XYZ', axes: ['y'],
            idleMotion: { spinRpm: 14, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
        }));
        const ringGeo = new THREE.TorusGeometry(L.rOrbit, 0.020 * S, 8, 28);
        const ringMesh = makeMesh('tickbox_orbit_ring', ringGeo, matMetal);
        ringMesh.rotation.set(0.42, 0, 0.22);
        ringPivot.add(ringMesh);
        ringGeo.dispose();

        const nodeGeo = new THREE.SphereGeometry(0.036 * S, 10, 8);
        for (const sgn of [-1, 1]) {
            const orb = makeMesh(`tickbox_orbit_node_${sgn > 0 ? 'l' : 'r'}`, nodeGeo, matGlow, false);
            orb.position.set(sgn * L.rOrbit * Math.cos(0.22), sgn * L.rOrbit * Math.sin(0.22), 0);
            ringPivot.add(orb);
        }
        nodeGeo.dispose();
    }

    addSocket('label_anchor', animGroup, [0, L.badgeY + L.badgeH * 0.5 + 0.14 * S, 0], [0, 0, 0], { accepts: ['vfx_status'] });
    addAutoCollider(animGroup, { name: 'col_tickbox_main', type: 'box', parentNode: animGroup, layer: 'prop' });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        rigClass: meta.rigClass,
        pivot: hasPedestal ? 'bottom-center' : 'center',
        shading: meta.shading,
        alignMode: hasPedestal ? 'auto-bottom' : 'locked',
        rigMetrics: {}
    });
}