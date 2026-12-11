// Asset: sfp_fiber_transceiver | Pack: ecommerce_product | OpenPoly3D V1.0 Recipe
// Blueprint: Duplex LC SFP+ optical fiber transceiver showcase with hinged bail latch,
// exposed 20-pin gold-finger PCB rear edge connector, EMI spring clips, and display plinth.

export const meta = {
    id: 'sfp_fiber_transceiver',
    name: 'SFP+ Fiber Transceiver Module',
    pack: 'ecommerce_product',
    archetype: 'web3d_showcase',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.72, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['web3d_showcase', 'hinge_latch', 'optical_port'],
    sceneTags: ['networking', 'fiber', 'sfp', 'transceiver', 'hardware', 'ecommerce', 'showcase'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 28, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'sr_aqua_10g', options: ['sr_aqua_10g', 'lr_blue_10g', 'er_amber_40k'] },
        bodyLength: { type: 'number', group: 'proportion', default: 1.05, min: 0.90, max: 1.25, step: 0.05 },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.20, step: 0.05 },
        hasPedestal: { type: 'boolean', group: 'structure', default: true },
        hasDustPlug: { type: 'boolean', group: 'structure', default: false },
        latchOpen: { type: 'number', group: 'state', default: 0.15, min: 0.0, max: 1.0, step: 0.05 },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: { label: '10G-SR Aqua Showcase', values: { colorway: 'sr_aqua_10g', bodyLength: 1.05, scale: 1.0, hasPedestal: true, hasDustPlug: false, latchOpen: 0.15, nightMode: false } },
        compact_min: { label: '10G-LR Bare Capped', values: { colorway: 'lr_blue_10g', bodyLength: 0.90, scale: 0.85, hasPedestal: false, hasDustPlug: true, latchOpen: 0.0, nightMode: false } },
        grand_max: { label: '10G-ER Long-Haul Pro', values: { colorway: 'er_amber_40k', bodyLength: 1.25, scale: 1.18, hasPedestal: true, hasDustPlug: false, latchOpen: 0.35, nightMode: false } },
        night_or_state: { label: 'Active Laser Telemetry', values: { colorway: 'sr_aqua_10g', bodyLength: 1.10, scale: 1.0, hasPedestal: true, hasDustPlug: false, latchOpen: 0.55, nightMode: true } },
        alt_silhouette: { label: '10G-LR Dust-Plugged', values: { colorway: 'lr_blue_10g', bodyLength: 1.00, scale: 1.0, hasPedestal: true, hasDustPlug: true, latchOpen: 0.0, nightMode: false } }
    },
    relatedAssets: ['lc_duplex_fiber_patch_cord', 'managed_rack_network_switch', 'fiber_optic_media_converter', 'server_blade_storage_caddy'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, strictLayout,
        inferSpatialPropRoleProfile, makeMat, makeMesh, makeOffsetGroup,
        mountPivotAtLocal, mountOnBounds, makeRoundedBox, makeRecessedPanel,
        makeLatheProfile, makeTaperedTube, makeFaceted, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, registerStyleUpdater,
        markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['sr_aqua_10g', 'lr_blue_10g', 'er_amber_40k'], 'sr_aqua_10g');
    const bodyLength = clamp(options.bodyLength, 0.90, 1.25, 1.05);
    const S = clamp(options.scale, 0.85, 1.20, 1.0);
    const hasPedestal = options.hasPedestal !== undefined ? Boolean(options.hasPedestal) : true;
    const hasDustPlug = options.hasDustPlug !== undefined ? Boolean(options.hasDustPlug) : false;
    const latchOpen = clamp(options.latchOpen, 0.0, 1.0, 0.15);
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, bodyLength, scale: S, hasPedestal, hasDustPlug, latchOpen, nightMode });

    const PALETTES = {
        sr_aqua_10g: {
            chassis: '#C4CDD6', trim: '#3D4652', latch: '#00B8D4', gold: '#D8A642',
            pcb: '#1D523A', rubber: '#222730', glow: '#00E5FF',
            code: 'SFP+ 10G-SR', spec: '850nm · 300m MMF', reach: '10Gbps OM3/OM4'
        },
        lr_blue_10g: {
            chassis: '#B4C0CC', trim: '#333C48', latch: '#2F6FD6', gold: '#D8A642',
            pcb: '#1A4B38', rubber: '#20252E', glow: '#3B9EFF',
            code: 'SFP+ 10G-LR', spec: '1310nm · 10km SMF', reach: '10Gbps OS2 DDM'
        },
        er_amber_40k: {
            chassis: '#8A94A0', trim: '#2E343E', latch: '#D4A24C', gold: '#E0B24C',
            pcb: '#183D32', rubber: '#1D2129', glow: '#FF9E2C',
            code: 'SFP+ 10G-ER', spec: '1550nm · 40km SMF', reach: '10Gbps Extended'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.sr_aqua_10g;

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
        sceneTags: meta.sceneTags, colorway
    });

    const L = strictLayout({
        S,
        plinthW: 0.62 * S,
        plinthH: 0.11 * S,
        plinthD: 0.92 * S,
        cradleH: 0.14 * S,
        bodyW: 0.34 * S,
        bodyH: 0.22 * S,
        bodyD: bodyLength * S,
        collarW: 0.365 * S,
        collarH: 0.242 * S,
        collarD: 0.14 * S,
        rearShroudD: 0.20 * S,
        pcbW: 0.24 * S,
        pcbH: 0.026 * S,
        pcbD: 0.22 * S,
        lockWedgeH: 0.026 * S,
        rFerrule: 0.026 * S,
        rHinge: 0.022 * S,
        rBail: 0.015 * S
    });

    const sfpCenterY = hasPedestal
        ? (L.plinthH + L.cradleH + L.bodyH * 0.5)
        : (L.bodyH * 0.5 + L.lockWedgeH);
    const bodyFrontZ = L.bodyD * 0.5;
    const bodyRearZ = -L.bodyD * 0.5;
    const collarFrontZ = bodyFrontZ + L.collarD * 0.52;

    const matChassis = makeMat('mat_sfp_chassis', 'primary_surface', {
        color: pal.chassis, roughness: 0.28, metalness: 0.54, hdrMetalness: 0.88,
        microKind: 'panel_lines', weathering: 'subtle'
    });
    const matTrim = makeMat('mat_sfp_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.44, metalness: 0.38, hdrMetalness: 0.72,
        microKind: 'metal'
    });
    const matLatch = makeMat('mat_sfp_latch', 'cloth_accent', {
        color: pal.latch, roughness: 0.34, metalness: 0.22, hdrClearcoat: 0.55
    });
    const matGold = makeMat('mat_sfp_gold', 'metal_hardware', {
        color: pal.gold, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92
    });
    const matPcb = makeMat('mat_sfp_pcb', 'secondary_trim', {
        color: pal.pcb, roughness: 0.62, metalness: 0.06, microKind: 'panel_lines'
    });
    const matRubber = makeMat('mat_sfp_rubber', 'secondary_trim', {
        color: pal.rubber, roughness: 0.86, metalness: 0.02, microKind: 'rubber'
    });
    const matLens = makeMat('mat_sfp_lens', 'glass_clear', {
        color: '#8FD3F4', roughness: 0.08, metalness: 0.12,
        transparent: true, opacity: 0.72, depthWrite: false
    });
    const matGlow = makeMat('mat_sfp_glow', 'emissive_core', {
        color: pal.glow, roughness: 0.12, metalness: 0.06,
        emissive: pal.glow, emissiveIntensity: nightMode ? 1.50 : 0.30,
        dayEmissive: pal.glow, dayEmissiveIntensity: 0.30,
        nightEmissive: pal.glow, nightEmissiveIntensity: 1.50, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.sr_aqua_10g;
        if (matByName.mat_sfp_chassis) matByName.mat_sfp_chassis.color.set(p.chassis);
        if (matByName.mat_sfp_trim) matByName.mat_sfp_trim.color.set(p.trim);
        if (matByName.mat_sfp_latch) matByName.mat_sfp_latch.color.set(p.latch);
        if (matByName.mat_sfp_glow) {
            matByName.mat_sfp_glow.color.set(p.glow);
            setDayEmissive(matByName.mat_sfp_glow, p.glow, 0.30);
            setNightEmissive(matByName.mat_sfp_glow, p.glow, 1.50);
        }
    });

    if (hasPedestal) {
        const plinth = markNamedPart(makeMesh(
            'showcase_plinth',
            makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.026 * S, 3, 2.6),
            matRubber
        ));
        plinth.position.set(0, L.plinthH * 0.5, 0);
        animGroup.add(plinth);

        const footGeo = makeRoundedBox(0.095 * S, 0.022 * S, 0.095 * S, 0.008 * S, 2, roleProfile.smoothness);
        for (const sx of [-1, 1]) {
            for (const sz of [-1, 1]) {
                const foot = makeMesh(`showcase_plinth_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matTrim);
                foot.position.set(sx * (L.plinthW * 0.39), 0.011 * S, sz * (L.plinthD * 0.41));
                animGroup.add(foot);
            }
        }
        footGeo.dispose();

        const cradleGeo = makeRoundedBox(L.bodyW * 0.72, L.cradleH + 0.028 * S, 0.068 * S, 0.012 * S, 2, 2.5);
        for (const [idx, cz] of [-0.26 * S, 0.24 * S].entries()) {
            const cradle = makeMesh(`showcase_cradle_${idx === 0 ? 'rear' : 'front'}`, cradleGeo, matTrim);
            cradle.position.set(0, L.plinthH + L.cradleH * 0.5, cz);
            animGroup.add(cradle);

            const pad = makeMesh(
                `showcase_cradle_pad_${idx === 0 ? 'rear' : 'front'}`,
                makeRoundedBox(L.bodyW * 0.78, 0.022 * S, 0.082 * S, 0.006 * S, 2, 2.4),
                matLatch
            );
            pad.position.set(0, L.plinthH + L.cradleH - 0.006 * S, cz);
            animGroup.add(pad);
        }
        cradleGeo.dispose();

        const plaqueHousing = markNamedPart(makeMesh(
            'showcase_plaque_bezel',
            makeRoundedBox(0.36 * S, 0.072 * S, 0.036 * S, 0.009 * S, 2, 2.6),
            matTrim
        ));
        mountOnBounds(plaqueHousing, plinth, '+z', 0.010 * S, [0, 0, 0], animGroup);

        const matPlaque = makeCanvasDecal('mat_sfp_plaque_decal', (ctx2d, w, h) => {
            ctx2d.fillStyle = '#0F141C';
            ctx2d.fillRect(0, 0, w, h);
            ctx2d.strokeStyle = pal.latch;
            ctx2d.lineWidth = 7;
            ctx2d.strokeRect(10, 10, w - 20, h - 20);
            ctx2d.fillStyle = '#FFFFFF';
            ctx2d.font = 'bold 46px monospace';
            ctx2d.textAlign = 'left';
            ctx2d.fillText(pal.code, 34, 72, w - 68);
            ctx2d.fillStyle = pal.glow;
            ctx2d.font = 'bold 28px monospace';
            ctx2d.fillText(pal.spec, 34, 118, w - 68);
        }, {
            width: 512, height: 144, transparent: false,
            dayEmissive: pal.glow, dayEmissiveIntensity: 0.28,
            nightEmissive: pal.glow, nightEmissiveIntensity: 1.25, nightUseAccent: true
        });
        mountSurfaceDecal('showcase_plaque_face', plaqueHousing, matPlaque, [0.31 * S, 0.052 * S], {
            face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup
        });
    }

    const chassisMain = markNamedPart(makeMesh(
        'sfp_chassis_main',
        bakeConvexEdgeHighlight(makeRoundedBox(L.bodyW, L.bodyH, L.bodyD, 0.022 * S, 3, 2.55)),
        matChassis
    ));
    chassisMain.position.set(0, sfpCenterY, 0);
    animGroup.add(chassisMain);

    const frontCollar = markNamedPart(makeMesh(
        'sfp_front_collar',
        bakeConvexEdgeHighlight(makeRoundedBox(L.collarW, L.collarH, L.collarD, 0.018 * S, 2, 2.55)),
        matChassis
    ));
    frontCollar.position.set(0, sfpCenterY, bodyFrontZ + L.collarD * 0.04);
    animGroup.add(frontCollar);

    const cageRecess = markNamedPart(makeMesh(
        'sfp_front_cage_recess',
        makeRecessedPanel(L.bodyW * 0.86, L.bodyH * 0.78, 0.068 * S, 0.024 * S, 0.052 * S, 0.006 * S, { upAxis: '+z' }),
        matTrim
    ));
    cageRecess.position.set(0, sfpCenterY, collarFrontZ - 0.024 * S);
    animGroup.add(cageRecess);

    const lcDivider = makeMesh(
        'sfp_lc_divider',
        makeRoundedBox(0.022 * S, L.bodyH * 0.64, 0.056 * S, 0.004 * S, 2, 2.4),
        matTrim
    );
    lcDivider.position.set(0, sfpCenterY, collarFrontZ - 0.018 * S);
    animGroup.add(lcDivider);

    const ferruleGeo = makeLatheProfile([
        [0, 0], [L.rFerrule * 1.15, 0], [L.rFerrule * 1.15, 0.022 * S],
        [L.rFerrule * 0.85, 0.036 * S], [0, 0.036 * S]
    ], 12);
    ferruleGeo.rotateX(Math.PI * 0.5);

    const lensGeo = new THREE.CylinderGeometry(L.rFerrule * 0.62, L.rFerrule * 0.62, 0.008 * S, 10);
    lensGeo.rotateX(Math.PI * 0.5);

    const boreOffsetX = 0.072 * S;
    for (const [idx, sx] of [-1, 1].entries()) {
        const tag = idx === 0 ? 'rx' : 'tx';
        const sleeve = makeMesh(
            `sfp_lc_sleeve_${tag}`,
            makeRoundedBox(0.092 * S, 0.098 * S, 0.038 * S, 0.008 * S, 2, 2.4),
            matRubber
        );
        sleeve.position.set(sx * boreOffsetX, sfpCenterY, collarFrontZ - 0.026 * S);
        animGroup.add(sleeve);

        const ferrule = makeMesh(`sfp_lc_ferrule_${tag}`, ferruleGeo, matGlow, false);
        ferrule.position.set(sx * boreOffsetX, sfpCenterY, collarFrontZ - 0.036 * S);
        animGroup.add(ferrule);

        const lens = makeMesh(`sfp_lc_lens_${tag}`, lensGeo, matLens, false);
        lens.position.set(sx * boreOffsetX, sfpCenterY, collarFrontZ + 0.002 * S);
        animGroup.add(lens);
    }
    ferruleGeo.dispose();
    lensGeo.dispose();

    const emiClipGeo = makeRoundedBox(0.044 * S, 0.018 * S, 0.068 * S, 0.004 * S, 2, 2.4);
    const emiZ = bodyFrontZ - 0.055 * S;
    for (const sx of [-0.09 * S, 0, 0.09 * S]) {
        const topClip = makeMesh(`sfp_emi_clip_top_${sx === 0 ? 'c' : sx > 0 ? 'l' : 'r'}`, emiClipGeo, matGold);
        topClip.position.set(sx, sfpCenterY + L.bodyH * 0.5 + 0.006 * S, emiZ);
        animGroup.add(topClip);

        const botClip = makeMesh(`sfp_emi_clip_bot_${sx === 0 ? 'c' : sx > 0 ? 'l' : 'r'}`, emiClipGeo, matGold);
        botClip.position.set(sx, sfpCenterY - L.bodyH * 0.5 - 0.006 * S, emiZ);
        animGroup.add(botClip);
    }
    emiClipGeo.dispose();

    const sideClipGeo = makeRoundedBox(0.018 * S, 0.064 * S, 0.068 * S, 0.004 * S, 2, 2.4);
    for (const sx of [-1, 1]) {
        const sClip = makeMesh(`sfp_emi_clip_${sx > 0 ? 'l' : 'r'}`, sideClipGeo, matGold);
        sClip.position.set(sx * (L.bodyW * 0.5 + 0.006 * S), sfpCenterY, emiZ);
        animGroup.add(sClip);

        const rail = makeMesh(
            `sfp_guide_rail_${sx > 0 ? 'l' : 'r'}`,
            makeRoundedBox(0.018 * S, 0.036 * S, L.bodyD * 0.72, 0.005 * S, 2, 2.4),
            matTrim
        );
        rail.position.set(sx * (L.bodyW * 0.5 + 0.006 * S), sfpCenterY - L.bodyH * 0.24, -0.06 * S);
        animGroup.add(rail);
    }
    sideClipGeo.dispose();

    const finGeo = makeRoundedBox(L.bodyW * 0.84, 0.022 * S, 0.024 * S, 0.005 * S, 2, 2.4);
    for (let i = 0; i < 4; i++) {
        const fin = makeMesh(`sfp_heatsink_fin_${i + 1}`, finGeo, matTrim);
        fin.position.set(0, sfpCenterY + L.bodyH * 0.5 + 0.006 * S, bodyRearZ + (0.09 + i * 0.058) * S);
        animGroup.add(fin);
    }
    finGeo.dispose();

    const lockWedge = makeMesh(
        'sfp_bottom_lock_wedge',
        makeRoundedBox(0.088 * S, L.lockWedgeH + 0.012 * S, 0.11 * S, 0.006 * S, 2, 2.3),
        matTrim
    );
    lockWedge.position.set(0, sfpCenterY - L.bodyH * 0.5 - L.lockWedgeH * 0.35, bodyFrontZ - 0.14 * S);
    animGroup.add(lockWedge);

    const shroudZ = bodyRearZ - L.rearShroudD * 0.42;
    const shroudTop = makeMesh('sfp_rear_shroud_top', makeRoundedBox(L.bodyW * 0.94, 0.026 * S, L.rearShroudD, 0.006 * S, 2, 2.4), matTrim);
    shroudTop.position.set(0, sfpCenterY + L.bodyH * 0.5 - 0.016 * S, shroudZ);
    const shroudBot = makeMesh('sfp_rear_shroud_bot', makeRoundedBox(L.bodyW * 0.94, 0.026 * S, L.rearShroudD, 0.006 * S, 2, 2.4), matTrim);
    shroudBot.position.set(0, sfpCenterY - L.bodyH * 0.5 + 0.016 * S, shroudZ);
    animGroup.add(shroudTop, shroudBot);

    const sideWallGeo = makeRoundedBox(0.026 * S, L.bodyH * 0.88, L.rearShroudD, 0.006 * S, 2, 2.4);
    for (const sx of [-1, 1]) {
        const sWall = makeMesh(`sfp_rear_shroud_${sx > 0 ? 'l' : 'r'}`, sideWallGeo, matTrim);
        sWall.position.set(sx * (L.bodyW * 0.5 - 0.018 * S), sfpCenterY, shroudZ);
        animGroup.add(sWall);
    }
    sideWallGeo.dispose();

    const pcbBoard = markNamedPart(makeMesh(
        'sfp_pcb_edge_card',
        makeRoundedBox(L.pcbW, L.pcbH, L.pcbD, 0.004 * S, 2, 2.4),
        matPcb
    ));
    pcbBoard.position.set(0, sfpCenterY, bodyRearZ - L.pcbD * 0.42);
    animGroup.add(pcbBoard);

    const fingerGeo = makeRoundedBox(0.018 * S, 0.008 * S, 0.13 * S, 0.002 * S, 1, 2.2);
    const fingerZ = bodyRearZ - L.pcbD * 0.52;
    for (let i = 0; i < 6; i++) {
        const fx = (-0.090 + i * 0.036) * S;
        const fTop = makeMesh(`sfp_gold_finger_t_${i + 1}`, fingerGeo, matGold);
        fTop.position.set(fx, sfpCenterY + L.pcbH * 0.5 + 0.004 * S, fingerZ);
        animGroup.add(fTop);

        const fBot = makeMesh(`sfp_gold_finger_b_${i + 1}`, fingerGeo, matGold);
        fBot.position.set(fx, sfpCenterY - L.pcbH * 0.5 - 0.004 * S, fingerZ);
        animGroup.add(fBot);
    }
    fingerGeo.dispose();

    const matTopLabel = makeCanvasDecal('mat_sfp_top_label', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#F3F6FA';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.fillStyle = pal.latch;
        ctx2d.fillRect(0, 0, w, 54);
        ctx2d.fillStyle = '#FFFFFF';
        ctx2d.font = 'bold 34px monospace';
        ctx2d.textAlign = 'left';
        ctx2d.fillText(pal.code, 22, 38, w - 44);
        ctx2d.fillStyle = '#18202B';
        ctx2d.font = 'bold 28px monospace';
        ctx2d.fillText(pal.spec, 22, 102, w - 44);
        ctx2d.font = '24px monospace';
        ctx2d.fillText(pal.reach, 22, 142, w - 44);
        ctx2d.fillText('CLASS 1 LASER PRODUCT', 22, 180, w - 44);
        ctx2d.fillStyle = '#11161F';
        for (let b = 0; b < 24; b++) {
            const bw = (b % 3 === 0) ? 8 : 4;
            ctx2d.fillRect(24 + b * 18, 200, bw, 36);
        }
    }, { width: 512, height: 256, roughness: 0.52, metalness: 0.02, transparent: false });
    mountSurfaceDecal('sfp_top_label_decal', chassisMain, matTopLabel, [L.bodyW * 0.78, L.bodyD * 0.48], {
        face: '+y', surfaceOffset: 0.0045 * S, offsetUV: [0, -0.06 * S], parent: animGroup
    });

    const hingeY = sfpCenterY - L.collarH * 0.34;
    const hingeZ = collarFrontZ + 0.004 * S;
    const hingeGeo = new THREE.CylinderGeometry(L.rHinge, L.rHinge, 0.032 * S, 10);
    hingeGeo.rotateZ(Math.PI * 0.5);
    for (const sx of [-1, 1]) {
        const knuckle = makeMesh(`sfp_bail_hinge_${sx > 0 ? 'l' : 'r'}`, hingeGeo, matGold);
        knuckle.position.set(sx * (L.collarW * 0.46), hingeY, hingeZ);
        animGroup.add(knuckle);
    }
    hingeGeo.dispose();

    const bailPivot = markNamedPart(mountPivotAtLocal('bail_latch_pivot', animGroup, [0, hingeY, hingeZ], {
        role: 'hinge_latch', order: 'XYZ', axes: ['x'], limitsDeg: { x: [0, 95] }, defaultOpenRatio: latchOpen
    }));
    const openRad = latchOpen * (Math.PI * 0.48);
    const bailOffset = makeOffsetGroup(bailPivot, 'bail_latch_offset', { rot: [openRad, 0, 0] });

    const bailHalfW = L.collarW * 0.48;
    const bailH = L.collarH * 0.74;
    const bailZ = 0.048 * S;
    const bailCurvePts = [
        [-bailHalfW, 0, 0],
        [-bailHalfW, 0, bailZ * 0.85],
        [-bailHalfW * 0.92, bailH, bailZ],
        [bailHalfW * 0.92, bailH, bailZ],
        [bailHalfW, 0, bailZ * 0.85],
        [bailHalfW, 0, 0]
    ];
    const bailWire = makeMesh(
        'sfp_bail_wire',
        makeTaperedTube(bailCurvePts, L.rBail, 20, 8, { profile: 'round' }),
        matLatch
    );
    const bailTab = makeMesh(
        'sfp_bail_thumb_tab',
        makeRoundedBox(0.14 * S, 0.038 * S, 0.046 * S, 0.009 * S, 2, 2.5),
        matLatch
    );
    bailTab.position.set(0, bailH + 0.008 * S, bailZ + 0.008 * S);
    bailOffset.add(bailWire, bailTab);

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, sfpCenterY + L.collarH * 0.5 + 0.016 * S, bodyFrontZ + 0.01 * S], {
        role: 'energy_core', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: 12, spinAxis: 'y', bobAmpMeters: 0.005 * S, bobHz: 0.85 }
    }));
    corePivot.add(makeMesh(
        'sfp_status_led_prism',
        bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.028 * S, 0))),
        matGlow,
        false
    ));

    if (hasDustPlug) {
        const plugBridge = markNamedPart(makeMesh(
            'sfp_dust_plug_bridge',
            makeRoundedBox(0.22 * S, 0.088 * S, 0.044 * S, 0.012 * S, 2, 2.5),
            matRubber
        ));
        plugBridge.position.set(0, sfpCenterY, collarFrontZ + 0.022 * S);
        const plugTab = makeMesh(
            'sfp_dust_plug_tab',
            makeRoundedBox(0.072 * S, 0.024 * S, 0.086 * S, 0.006 * S, 2, 2.4),
            matRubber
        );
        plugTab.position.set(0, sfpCenterY, collarFrontZ + 0.068 * S);
        animGroup.add(plugBridge, plugTab);

        const pinGeo = new THREE.CylinderGeometry(0.032 * S, 0.028 * S, 0.056 * S, 10);
        pinGeo.rotateX(Math.PI * 0.5);
        for (const sx of [-1, 1]) {
            const pin = makeMesh(`sfp_dust_plug_pin_${sx > 0 ? 'l' : 'r'}`, pinGeo, matRubber);
            pin.position.set(sx * boreOffsetX, sfpCenterY, collarFrontZ - 0.006 * S);
            animGroup.add(pin);
        }
        pinGeo.dispose();
    }

    addSocket('label_anchor', animGroup, [0, sfpCenterY + L.collarH * 0.5 + 0.14 * S, 0], [0, 0, 0], {
        accepts: ['vfx_status']
    });
    addSocket('custom_lc_port', animGroup, [0, sfpCenterY, collarFrontZ + 0.012 * S], [0, 0, 0], {
        accepts: ['pipe_port'], provides: 'prop_small'
    });

    addAutoCollider(animGroup, { name: 'col_sfp_main', type: 'box', parentNode: animGroup, layer: 'prop' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'auto-bottom', rigMetrics: {}
    });
}