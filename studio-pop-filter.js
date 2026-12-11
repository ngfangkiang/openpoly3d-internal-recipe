// Asset: studio_pop_filter | Pack: creator_studio | OpenPoly3D V1.0 Recipe
// Sculpted dual-layer studio microphone pop filter with selectable weighted desk stand or C-clamp mount,
// corrugated gooseneck arm, quick-release cam lever, and articulated acoustic screen hoop.

export const meta = {
    id: 'studio_pop_filter',
    name: 'Studio Pop Filter',
    pack: 'creator_studio',
    archetype: 'ergonomic_furniture',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: {
        surface: 'tabletop',
        clearanceRadius: 0.22,
        canStackOnTop: false,
        defaultForwardAxis: '+Z',
        upAxis: '+Y'
    },
    affordances: ['studio_acoustic_filter', 'articulated_gooseneck', 'quick_release_lever'],
    sceneTags: ['pop_filter', 'studio', 'podcast', 'microphone', 'audio', 'creator_studio', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 22, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'broadcast_obsidian', options: ['broadcast_obsidian', 'creator_frost', 'vintage_brass'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        neckHeight: { type: 'number', group: 'proportion', default: 0.34, min: 0.26, max: 0.42, step: 0.04 },
        mountStyle: { type: 'select', group: 'structure', default: 'desk_stand', options: ['desk_stand', 'c_clamp'] },
        hasDualLayerShield: { type: 'boolean', group: 'structure', default: true },
        tiltAmount: { type: 'number', group: 'state', default: 0.15, min: 0.0, max: 1.0, step: 0.15 },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: {
            label: 'Broadcast Desk Stand',
            values: { colorway: 'broadcast_obsidian', accentColor: '', neckHeight: 0.34, mountStyle: 'desk_stand', hasDualLayerShield: true, tiltAmount: 0.15, nightMode: false }
        },
        compact_min: {
            label: 'Compact C-Clamp Solo',
            values: { colorway: 'creator_frost', accentColor: '', neckHeight: 0.26, mountStyle: 'c_clamp', hasDualLayerShield: false, tiltAmount: 0.0, nightMode: false }
        },
        grand_max: {
            label: 'Tall Vintage Brass Pro',
            values: { colorway: 'vintage_brass', accentColor: '', neckHeight: 0.42, mountStyle: 'desk_stand', hasDualLayerShield: true, tiltAmount: 0.60, nightMode: false }
        },
        night_or_state: {
            label: 'On-Air Night Session',
            values: { colorway: 'broadcast_obsidian', accentColor: '#00E5FF', neckHeight: 0.34, mountStyle: 'c_clamp', hasDualLayerShield: true, tiltAmount: 0.45, nightMode: true }
        },
        alt_silhouette: {
            label: 'Frost Single-Mesh Studio',
            values: { colorway: 'creator_frost', accentColor: '#FF3B6B', neckHeight: 0.38, mountStyle: 'desk_stand', hasDualLayerShield: false, tiltAmount: 0.30, nightMode: false }
        }
    },
    relatedAssets: ['condenser_studio_mic', 'boom_mic_arm', 'studio_monitor_speaker', 'podcast_audio_mixer'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, lodSeg,
        inferSpatialPropRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup, mountOnBounds,
        makeRoundedBox, makeBeveledExtrude, makeRecessedPanel, makeLatheProfile, makeTaperedTube, makeStrutBetween,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['broadcast_obsidian', 'creator_frost', 'vintage_brass'], 'broadcast_obsidian');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const neckHeight = clamp(options.neckHeight, 0.26, 0.42, 0.34);
    const mountStyle = pick(options.mountStyle, ['desk_stand', 'c_clamp'], 'desk_stand');
    const hasDualLayerShield = options.hasDualLayerShield !== undefined ? Boolean(options.hasDualLayerShield) : true;
    const tiltAmount = clamp(options.tiltAmount, 0.0, 1.0, 0.15);
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, neckHeight, mountStyle, hasDualLayerShield, tiltAmount, nightMode });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags,
        colorway
    });

    const PALETTES = {
        broadcast_obsidian: { body: '#2C313A', rubber: '#1F2329', metal: '#B8C4D0', knurl: '#464E5B', meshCore: '#252930', glow: '#FF3B6B', badgeBg: '#1D2128', badgeInk: '#E6EDF5' },
        creator_frost: { body: '#E5EAF0', rubber: '#4E5663', metal: '#C6D1DC', knurl: '#7C8798', meshCore: '#323842', glow: '#00E5FF', badgeBg: '#2A303A', badgeInk: '#F4F8FC' },
        vintage_brass: { body: '#3B342E', rubber: '#262220', metal: '#D4A24C', knurl: '#9A7432', meshCore: '#2D2723', glow: '#FF9E2C', badgeBg: '#241F1B', badgeInk: '#F5DFB0' }
    };
    const pal = PALETTES[colorway] || PALETTES.broadcast_obsidian;
    const glowHex = resolveHex(accentColor, pal.glow);

    const isStand = mountStyle === 'desk_stand';
    const L = strictLayout({
        isStand: isStand ? 1 : 0,
        hasDual: hasDualLayerShield ? 1 : 0,
        rBase: 0.094,
        baseH: 0.038,
        footH: 0.008,
        clampW: 0.068,
        clampH: 0.118,
        clampD: 0.092,
        mountTopY: isStand ? 0.044 : 0.118,
        rCollar: 0.024,
        collarH: 0.036,
        neckH: neckHeight,
        rNeck: 0.0115,
        rHoop: 0.106,
        rHoopTube: 0.0135,
        rDisc: 0.096,
        discThick: 0.006,
        dualOffsetZ: 0.018,
        knuckleZ: 0.062,
        hoopLiftY: 0.128,
        smoothness: roleProfile.smoothness || 2.5
    });

    const matBody = makeMat('mat_filter_body', 'primary_surface', {
        color: pal.body, roughness: 0.42, metalness: 0.16, hdrMetalness: 0.48, weathering: 'none'
    });
    const matRubber = makeMat('mat_filter_rubber', 'secondary_trim', {
        color: pal.rubber, roughness: 0.86, metalness: 0.02, microKind: 'rubber', weathering: 'none'
    });
    const matMetal = makeMat('mat_filter_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90, microKind: 'metal'
    });
    const matKnurl = makeMat('mat_filter_knurl', 'metal_hardware', {
        color: pal.knurl, roughness: 0.34, metalness: 0.52, hdrMetalness: 0.84, microKind: 'knurled_grip'
    });
    const matMeshCore = makeMat('mat_filter_mesh_core', 'cloth_accent', {
        color: pal.meshCore, roughness: 0.84, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matGlow = makeMat('mat_filter_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.06,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.22,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });

    const decalMeshFace = makeCanvasDecal('decal_acoustic_mesh', (ctx, w, h) => {
        ctx.fillStyle = '#1E2228';
        ctx.fillRect(0, 0, w, h);
        const grad = ctx.createRadialGradient(w * 0.44, h * 0.40, w * 0.04, w * 0.5, h * 0.5, w * 0.52);
        grad.addColorStop(0, '#3C434F');
        grad.addColorStop(0.65, '#252A33');
        grad.addColorStop(1, '#14171D');
        ctx.fillStyle = grad;
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = 'rgba(205, 218, 232, 0.24)';
        ctx.lineWidth = 2.2;
        const step = 18;
        for (let i = -h; i < w + h; i += step) {
            ctx.beginPath();
            ctx.moveTo(i, 0);
            ctx.lineTo(i + h, h);
            ctx.stroke();
            ctx.beginPath();
            ctx.moveTo(i + h, 0);
            ctx.lineTo(i, h);
            ctx.stroke();
        }
        ctx.strokeStyle = 'rgba(255, 255, 255, 0.18)';
        ctx.lineWidth = 6;
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.5, w * 0.46, 0, Math.PI * 2);
        ctx.stroke();
        ctx.fillStyle = 'rgba(230, 238, 248, 0.28)';
        ctx.font = 'bold 24px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('ACOUSTIC MESH', w * 0.5, h * 0.80, w * 0.54);
    }, { size: 512, roughness: 0.78, metalness: 0.08, clipCircle: true });

    const decalSpecPlaque = makeCanvasDecal('decal_studio_plaque', (ctx, w, h) => {
        ctx.fillStyle = pal.badgeBg;
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = pal.metal;
        ctx.lineWidth = 8;
        ctx.strokeRect(10, 10, w - 20, h - 20);
        ctx.fillStyle = pal.badgeInk;
        ctx.font = 'bold 54px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('POP-PRO V1', w * 0.5, h * 0.42, w - 48);
        ctx.fillStyle = glowHex;
        ctx.font = 'bold 28px sans-serif';
        ctx.fillText('DUAL-STAGE STUDIO', w * 0.5, h * 0.74, w - 56);
    }, { width: 512, height: 192, roughness: 0.32, metalness: 0.25 });

    const decalOnAir = makeCanvasDecal('decal_on_air_badge', (ctx, w, h) => {
        ctx.fillStyle = '#181B20';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = glowHex;
        ctx.lineWidth = 8;
        ctx.strokeRect(8, 8, w - 16, h - 16);
        ctx.fillStyle = glowHex;
        ctx.font = 'bold 64px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('ON AIR', w * 0.5, h * 0.52, w - 36);
    }, {
        width: 384, height: 128, roughness: 0.18, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.15 : 0.18,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.18,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.15,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.broadcast_obsidian;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_filter_body) matByName.mat_filter_body.color.set(p.body);
        if (matByName.mat_filter_rubber) matByName.mat_filter_rubber.color.set(p.rubber);
        if (matByName.mat_filter_metal) matByName.mat_filter_metal.color.set(p.metal);
        if (matByName.mat_filter_knurl) matByName.mat_filter_knurl.color.set(p.knurl);
        if (matByName.mat_filter_mesh_core) matByName.mat_filter_mesh_core.color.set(p.meshCore);
        if (matByName.mat_filter_glow) {
            matByName.mat_filter_glow.color.set(g);
            setDayEmissive(matByName.mat_filter_glow, g, 0.22);
            setNightEmissive(matByName.mat_filter_glow, g, 1.55);
        }
        if (matByName.decal_on_air_badge) {
            setDayEmissive(matByName.decal_on_air_badge, g, 0.18);
            setNightEmissive(matByName.decal_on_air_badge, g, 1.15);
        }
    });

    // ---- 1. Base Assembly (Desk Stand OR C-Clamp Vise) ----
    const baseGroup = markNamedPart(mountPivotAtLocal('base_root_pivot', animGroup, [0, 0, 0], {
        role: 'base_anchor', kind: 'rigid_pivot', axes: [], limitsDeg: {}
    }));

    if (isStand) {
        const footGeo = makeRoundedBox(0.032, L.footH, 0.032, 0.004, 1, 2.5);
        for (let i = 0; i < 4; i++) {
            const ang = (i * Math.PI * 0.5) + Math.PI * 0.25;
            const foot = makeMesh(`stand_rubber_foot_${i + 1}`, footGeo, matRubber);
            foot.position.set(Math.cos(ang) * (L.rBase - 0.022), L.footH * 0.5, Math.sin(ang) * (L.rBase - 0.022));
            baseGroup.add(foot);
        }
        footGeo.dispose();

        const plinthGeo = makeLatheProfile([
            [0, L.footH - 0.002],
            [L.rBase, L.footH - 0.002],
            [L.rBase, L.footH + 0.012],
            [L.rBase * 0.92, L.footH + 0.024],
            [L.rBase * 0.66, L.footH + L.baseH - 0.006],
            [L.rBase * 0.54, L.footH + L.baseH],
            [0, L.footH + L.baseH]
        ], lodSeg(24, 16));
        const plinthMesh = markNamedPart(makeMesh('stand_weighted_plinth', plinthGeo, matBody));
        baseGroup.add(plinthMesh);
        plinthGeo.dispose();

        const trimRingGeo = makeLatheProfile([
            [0, L.footH + 0.011],
            [L.rBase + 0.003, L.footH + 0.011],
            [L.rBase + 0.003, L.footH + 0.018],
            [L.rBase * 0.94, L.footH + 0.021],
            [0, L.footH + 0.021]
        ], lodSeg(24, 16));
        const trimRing = makeMesh('stand_bezel_ring', trimRingGeo, matMetal);
        baseGroup.add(trimRing);
        trimRingGeo.dispose();

        const plaqueHousing = markNamedPart(makeMesh('stand_front_plaque', bakeConvexEdgeHighlight(makeRoundedBox(0.072, 0.024, 0.014, 0.004, 2, L.smoothness)), matKnurl));
        plaqueHousing.position.set(0, L.footH + 0.020, L.rBase - 0.004);
        baseGroup.add(plaqueHousing);
        mountSurfaceDecal('stand_plaque_decal', plaqueHousing, decalSpecPlaque, [0.062, 0.020], { face: '+z', surfaceOffset: 0.0035 });

        const rearDock = markNamedPart(makeMesh('stand_rear_cable_dock', makeRecessedPanel(0.056, 0.026, 0.022, 0.007, 0.012, 0.003, { upAxis: '-z' }), matRubber));
        rearDock.position.set(0, L.footH + 0.018, -L.rBase + 0.006);
        baseGroup.add(rearDock);

        addSocket('slot_1', baseGroup, [0, L.footH + 0.018, -L.rBase - 0.004], [0, Math.PI, 0], { accepts: ['prop_small', 'pickup'] });
        addSocket('interior_socket', baseGroup, [0, L.mountTopY, 0], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    } else {
        const cPts = [
            [-0.044, 0.004], [0.044, 0.004], [0.044, 0.026],
            [-0.018, 0.026], [-0.018, 0.092], [0.044, 0.092],
            [0.044, 0.118], [-0.044, 0.118]
        ];
        const clampGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(cPts, L.clampW, 0.004, { axis: 'x', cornerRadius: 0.005, bevelSegments: 2 }));
        const clampBody = markNamedPart(makeMesh('c_clamp_yoke', clampGeo, matBody));
        baseGroup.add(clampBody);
        clampGeo.dispose();

        const upperPad = makeMesh('c_clamp_pad_upper', makeRoundedBox(L.clampW * 0.82, 0.010, 0.048, 0.003, 1, 2.5), matRubber);
        upperPad.position.set(0, 0.088, 0.014);
        const lowerPad = makeMesh('c_clamp_pad_lower', makeRoundedBox(L.clampW * 0.72, 0.010, 0.042, 0.003, 1, 2.5), matRubber);
        lowerPad.position.set(0, 0.048, 0.014);
        baseGroup.add(upperPad, lowerPad);

        const screwGeo = makeLatheProfile([
            [0, 0.002], [0.010, 0.002], [0.010, 0.010],
            [0.0075, 0.012], [0.0075, 0.048], [0.015, 0.048], [0, 0.048]
        ], lodSeg(14, 10));
        const screwMesh = markNamedPart(makeMesh('c_clamp_lead_screw', screwGeo, matMetal));
        screwMesh.position.set(0, 0, 0.014);
        baseGroup.add(screwMesh);
        screwGeo.dispose();

        const knobGeo = makeLatheProfile([
            [0, -0.008], [0.014, -0.008], [0.016, 0.004], [0.014, 0.012], [0, 0.012]
        ], lodSeg(14, 10));
        const screwHead = makeMesh('c_clamp_screw_head', knobGeo, matKnurl);
        screwHead.position.set(0, 0.010, 0.014);
        baseGroup.add(screwHead);
        knobGeo.dispose();

        makeStrutBetween('c_clamp_t_bar', [-0.042, 0.011, 0.014], [0.042, 0.011, 0.014], 0.0055, matMetal, { parent: baseGroup, embed: 0.004 });
        const capGeo = makeLatheProfile([[0, -0.008], [0.0085, -0.008], [0.0085, 0.008], [0, 0.008]], 10);
        for (const sgn of [-1, 1]) {
            const cap = makeMesh(`c_clamp_t_cap_${sgn > 0 ? 'l' : 'r'}`, capGeo, matRubber);
            cap.rotation.z = Math.PI * 0.5;
            cap.position.set(sgn * 0.042, 0.011, 0.014);
            baseGroup.add(cap);
        }
        capGeo.dispose();

        const rearBoss = makeMesh('c_clamp_rear_plaque', makeRoundedBox(0.056, 0.032, 0.012, 0.003, 1, 2.5), matKnurl);
        rearBoss.position.set(0, 0.060, -0.046);
        baseGroup.add(rearBoss);
        mountSurfaceDecal('c_clamp_spec_decal', rearBoss, decalSpecPlaque, [0.048, 0.022], { face: '-z', surfaceOffset: 0.0035 });

        addSocket('interior_socket', baseGroup, [0, 0.068, 0.016], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
        addSocket('slot_1', baseGroup, [0, 0.060, -0.056], [0, Math.PI, 0], { accepts: ['prop_small', 'pickup'] });
    }

    // ---- 2. Swivel Turret Collar & Quick-Release Cam Lever (Zeroed Rest Pose) ----
    const turretCollarGeo = makeLatheProfile([
        [0, -0.010],
        [L.rCollar * 1.18, -0.010],
        [L.rCollar * 1.18, 0.008],
        [L.rCollar, 0.014],
        [L.rCollar, L.collarH],
        [L.rCollar * 0.78, L.collarH + 0.006],
        [0, L.collarH + 0.006]
    ], lodSeg(18, 12));
    const turretCollar = markNamedPart(makeMesh('swivel_base_collar', turretCollarGeo, matKnurl));
    turretCollar.position.set(0, L.mountTopY, 0);
    baseGroup.add(turretCollar);
    turretCollarGeo.dispose();

    const leverPivotY = L.mountTopY + L.collarH * 0.55;
    const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', baseGroup, [L.rCollar + 0.004, leverPivotY, 0], {
        role: 'lever', kind: 'rigid_pivot', axes: ['x'], limitsDeg: { x: [-65, 0] }, defaultOpenRatio: tiltAmount
    }));
    const leverOff = makeOffsetGroup(leverPivot, 'lever_offset', { rot: [-tiltAmount * 0.55, 0, 0] });
    const leverPinGeo = makeLatheProfile([[0, -0.012], [0.006, -0.012], [0.006, 0.010], [0, 0.010]], 10);
    const leverPin = makeMesh('lever_hinge_pin', leverPinGeo, matMetal);
    leverPin.rotation.z = -Math.PI * 0.5;
    leverPinGeo.dispose();
    const leverArmPts = [
        [-0.008, -0.008], [0.008, -0.008], [0.010, 0.012],
        [0.007, 0.044], [-0.007, 0.044], [-0.010, 0.012]
    ];
    const leverArmGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(leverArmPts, 0.010, 0.0025, { axis: 'x', cornerRadius: 0.003, bevelSegments: 2 }));
    const leverArm = markNamedPart(makeMesh('quick_release_lever', leverArmGeo, matMetal));
    leverArm.position.set(0.008, 0, 0);
    leverArmGeo.dispose();
    const leverPad = makeMesh('quick_release_thumb_pad', makeRoundedBox(0.014, 0.018, 0.018, 0.004, 1, 2.5), matRubber);
    leverPad.position.set(0.009, 0.036, 0.002);
    leverOff.add(leverPin, leverArm, leverPad);

    // ---- 3. Articulated Gooseneck Arm & Corrugated Rib Sleeves ----
    const armSwivelPivot = markNamedPart(mountPivotAtLocal('arm_swivel_pivot', baseGroup, [0, L.mountTopY + L.collarH, 0], {
        role: 'swivel_arm', kind: 'rigid_pivot', axes: ['y'], limitsDeg: { y: [-120, 120] }
    }));

    const bootGeo = makeLatheProfile([
        [0, -0.008], [L.rNeck * 1.48, -0.008], [L.rNeck * 1.38, 0.018], [L.rNeck * 1.08, 0.030], [0, 0.030]
    ], lodSeg(14, 10));
    const lowerBoot = makeMesh('gooseneck_lower_boot', bootGeo, matRubber);
    armSwivelPivot.add(lowerBoot);
    bootGeo.dispose();

    const neckPts = [
        [0, -0.006, 0],
        [0, L.neckH * 0.24, -0.038],
        [0, L.neckH * 0.56, -0.056],
        [0, L.neckH * 0.84, -0.012],
        [0, L.neckH, L.knuckleZ]
    ];
    const neckGeo = makeTaperedTube(neckPts, L.rNeck, { tubularSeg: lodSeg(28, 18), radialSeg: lodSeg(12, 8), capEnds: true });
    const neckMesh = markNamedPart(makeMesh('gooseneck_core_tube', neckGeo, matRubber));
    armSwivelPivot.add(neckMesh);
    neckGeo.dispose();

    const neckCurve = new THREE.CatmullRomCurve3(neckPts.map(p => new THREE.Vector3(p[0], p[1], p[2])));
    const ribCount = Math.round(clamp(L.neckH * 36, 10, 15, 12));
    const ribGeo = makeLatheProfile([
        [0, -0.0045], [L.rNeck * 1.24, -0.0045], [L.rNeck * 1.30, 0], [L.rNeck * 1.24, 0.0045], [0, 0.0045]
    ], lodSeg(12, 8));
    const upVec = new THREE.Vector3(0, 1, 0);
    for (let i = 1; i <= ribCount; i++) {
        const u = 0.10 + (i / (ribCount + 1)) * 0.78;
        const pt = neckCurve.getPoint(u);
        const tan = neckCurve.getTangent(u).normalize();
        const rib = makeMesh(`gooseneck_rib_${i}`, ribGeo, i % 2 === 0 ? matMetal : matKnurl);
        rib.position.copy(pt);
        rib.quaternion.setFromUnitVectors(upVec, tan);
        armSwivelPivot.add(rib);
    }
    ribGeo.dispose();

    // ---- 4. Ball-Joint Knuckle & Screen Tilt Pivot (Zeroed Rest Pose) ----
    const knucklePos = [0, L.neckH, L.knuckleZ];
    const knuckleHousing = markNamedPart(makeMesh('screen_knuckle_housing', bakeConvexEdgeHighlight(makeRoundedBox(0.036, 0.038, 0.040, 0.008, 2, L.smoothness)), matBody));
    knuckleHousing.position.set(knucklePos[0], knucklePos[1], knucklePos[2]);
    armSwivelPivot.add(knuckleHousing);

    const upperBootGeo = makeLatheProfile([
        [0, -0.016], [L.rNeck * 1.15, -0.016], [L.rNeck * 1.42, 0.004], [0, 0.004]
    ], lodSeg(12, 8));
    const upperBoot = makeMesh('gooseneck_upper_boot', upperBootGeo, matRubber);
    upperBoot.position.set(0, L.neckH - 0.014, L.knuckleZ - 0.018);
    upperBoot.rotation.x = 0.78;
    armSwivelPivot.add(upperBoot);
    upperBootGeo.dispose();

    const thumbKnobGeo = makeLatheProfile([
        [0, 0], [0.007, 0], [0.007, 0.012], [0.016, 0.014], [0.016, 0.026], [0.012, 0.030], [0, 0.030]
    ], lodSeg(14, 10));
    const thumbKnob = markNamedPart(makeMesh('knuckle_tension_knob', thumbKnobGeo, matMetal));
    thumbKnob.rotation.z = -Math.PI * 0.5;
    thumbKnob.position.set(0.016, knucklePos[1], knucklePos[2]);
    armSwivelPivot.add(thumbKnob);
    thumbKnobGeo.dispose();

    const screenTiltPivot = markNamedPart(mountPivotAtLocal('screen_tilt_pivot', armSwivelPivot, knucklePos, {
        role: 'hinge_tilt', kind: 'rigid_pivot', axes: ['x'], limitsDeg: { x: [-45, 45] }, defaultOpenRatio: tiltAmount
    }));
    const screenOff = makeOffsetGroup(screenTiltPivot, 'screen_tilt_offset', { rot: [-(tiltAmount - 0.15) * 0.42, 0, 0] });

    // ---- 5. Primary Acoustic Hoop, Stretched Mesh & Tension Clips ----
    const stemMesh = makeMesh('hoop_mount_stem', bakeConvexEdgeHighlight(makeRoundedBox(0.026, 0.044, 0.022, 0.005, 1, 2.5)), matKnurl);
    stemMesh.position.set(0, 0.024, 0);
    screenOff.add(stemMesh);

    const hoopY = L.hoopLiftY;
    makeStrutBetween('hoop_brace_l', [-0.008, 0.032, 0], [-0.034, hoopY - L.rHoop + 0.014, 0], 0.0055, matMetal, { parent: screenOff, embed: 0.008 });
    makeStrutBetween('hoop_brace_r', [0.008, 0.032, 0], [0.034, hoopY - L.rHoop + 0.014, 0], 0.0055, matMetal, { parent: screenOff, embed: 0.008 });

    const ringPts = [];
    const ringSegs = lodSeg(32, 20);
    for (let i = 0; i < ringSegs; i++) {
        const a = (i / ringSegs) * Math.PI * 2;
        ringPts.push([Math.cos(a) * L.rHoop, hoopY + Math.sin(a) * L.rHoop, 0]);
    }
    const primaryHoopGeo = makeTaperedTube(ringPts, L.rHoopTube, {
        closed: true, tubularSeg: ringSegs, radialSeg: lodSeg(12, 8), profile: 'round'
    });
    const primaryHoop = markNamedPart(makeMesh('pop_filter_outer_hoop', primaryHoopGeo, matBody));
    screenOff.add(primaryHoop);
    primaryHoopGeo.dispose();

    const innerTrimPts = [];
    for (let i = 0; i < ringSegs; i++) {
        const a = (i / ringSegs) * Math.PI * 2;
        innerTrimPts.push([Math.cos(a) * (L.rHoop - 0.010), hoopY + Math.sin(a) * (L.rHoop - 0.010), 0.006]);
    }
    const innerTrimGeo = makeTaperedTube(innerTrimPts, 0.005, { closed: true, tubularSeg: ringSegs, radialSeg: 8 });
    const innerTrim = makeMesh('pop_filter_front_bezel', innerTrimGeo, matMetal);
    screenOff.add(innerTrim);
    innerTrimGeo.dispose();

    const rearTrimPts = innerTrimPts.map(p => [p[0], p[1], -0.006]);
    const rearTrimGeo = makeTaperedTube(rearTrimPts, 0.0045, { closed: true, tubularSeg: ringSegs, radialSeg: 8 });
    const rearTrim = makeMesh('pop_filter_rear_bezel', rearTrimGeo, matKnurl);
    screenOff.add(rearTrim);
    rearTrimGeo.dispose();

    const discGeo = makeLatheProfile([
        [0, -L.discThick * 0.5],
        [L.rDisc, -L.discThick * 0.5],
        [L.rDisc, L.discThick * 0.5],
        [0, L.discThick * 0.5]
    ], lodSeg(28, 18));
    const meshDisc = markNamedPart(makeMesh('pop_filter_mesh_disc', discGeo, matMeshCore));
    meshDisc.rotation.x = Math.PI * 0.5;
    meshDisc.position.set(0, hoopY, 0);
    screenOff.add(meshDisc);
    discGeo.dispose();

    const decalDia = L.rDisc * 2 * 0.92;
    mountSurfaceDecal('pop_filter_mesh_front_decal', meshDisc, decalMeshFace, [decalDia, decalDia], {
        face: '+z', shape: 'circle', surfaceOffset: 0.0025
    });
    mountSurfaceDecal('pop_filter_mesh_rear_decal', meshDisc, decalMeshFace, [decalDia, decalDia], {
        face: '-z', shape: 'circle', surfaceOffset: 0.0025
    });

    const clipGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.018, 0.022, 0.032, 0.004, 1, 2.5));
    const rivetGeo = new THREE.SphereGeometry(0.004, 8, 6);
    const clipAngles = [Math.PI * 0.25, Math.PI * 0.75, Math.PI * 1.25, Math.PI * 1.75];
    for (const [idx, ang] of clipAngles.entries()) {
        const cx = Math.cos(ang) * L.rHoop;
        const cy = hoopY + Math.sin(ang) * L.rHoop;
        const clip = makeMesh(`hoop_tension_clip_${idx + 1}`, clipGeo, matRubber);
        clip.position.set(cx, cy, 0);
        clip.rotation.z = ang;
        const rivet = makeMesh(`hoop_clip_rivet_${idx + 1}`, rivetGeo, matMetal);
        rivet.position.set(Math.cos(ang) * (L.rHoop + 0.006), hoopY + Math.sin(ang) * (L.rHoop + 0.006), 0.014);
        screenOff.add(clip, rivet);
    }
    clipGeo.dispose();
    rivetGeo.dispose();

    // ---- 6. Optional Dual-Layer Acoustic Metal Guard & ON-AIR Studio Badge ----
    if (hasDualLayerShield) {
        const guardPts = [];
        for (let i = 0; i < ringSegs; i++) {
            const a = (i / ringSegs) * Math.PI * 2;
            guardPts.push([Math.cos(a) * (L.rHoop * 0.94), hoopY + Math.sin(a) * (L.rHoop * 0.94), L.dualOffsetZ]);
        }
        const guardRingGeo = makeTaperedTube(guardPts, 0.0075, { closed: true, tubularSeg: ringSegs, radialSeg: 8 });
        const guardRing = markNamedPart(makeMesh('dual_layer_guard_ring', guardRingGeo, matMetal));
        screenOff.add(guardRing);
        guardRingGeo.dispose();

        const spacerAngles = [Math.PI * 0.5, Math.PI * 1.167, Math.PI * 1.833];
        for (const [idx, ang] of spacerAngles.entries()) {
            const rSp = L.rHoop * 0.96;
            makeStrutBetween(
                `dual_layer_spacer_${idx + 1}`,
                [Math.cos(ang) * rSp, hoopY + Math.sin(ang) * rSp, 0.002],
                [Math.cos(ang) * (L.rHoop * 0.94), hoopY + Math.sin(ang) * (L.rHoop * 0.94), L.dualOffsetZ],
                0.0042, matKnurl, { parent: screenOff, embed: 0.004 }
            );
        }

        const badgeHousing = markNamedPart(makeMesh('on_air_led_housing', bakeConvexEdgeHighlight(makeRoundedBox(0.056, 0.022, 0.026, 0.005, 2, L.smoothness)), matBody));
        badgeHousing.position.set(0, hoopY + L.rHoop + 0.012, 0.004);
        screenOff.add(badgeHousing);
        mountSurfaceDecal('on_air_front_decal', badgeHousing, decalOnAir, [0.046, 0.014], { face: '+z', surfaceOffset: 0.0035 });

        const ledStrip = makeMesh('on_air_status_lens', makeRoundedBox(0.036, 0.006, 0.008, 0.002, 1, 2.5), matGlow, false);
        ledStrip.position.set(0, hoopY + L.rHoop + 0.024, 0.004);
        screenOff.add(ledStrip);
    }

    // ---- 7. Sockets & Analytical Colliders ----
    addSocket('top_stack', screenOff, [0, hoopY, L.dualOffsetZ + 0.020], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });

    addAutoCollider(baseGroup, { name: 'col_filter_base', type: 'box', parentNode: baseGroup, layer: 'prop' });
    addAutoCollider(screenOff, { name: 'col_filter_screen', type: 'box', parentNode: screenOff, layer: 'prop' });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'bottom-only',
        rigMetrics: {}
    });
}