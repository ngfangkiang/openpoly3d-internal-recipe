// Asset: laboratory_lab_stool | Pack: hospital_clinic | OpenPoly3D V1.0 Recipe
export const meta = {
    id: 'laboratory_lab_stool',
    name: 'Laboratory Lab Stool',
    pack: 'hospital_clinic',
    archetype: 'ergonomic_furniture',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.36, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['seating_stool', 'pneumatic_lift', 'swivel_seat', 'clinical_lab'],
    sceneTags: ['stool', 'lab', 'laboratory', 'clinic', 'medical', 'furniture', 'seating', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'clinical_white', options: ['clinical_white', 'biohazard_slate', 'sterile_teal'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        hasBackrest: { type: 'boolean', group: 'structure', default: true },
        hasFootring: { type: 'boolean', group: 'structure', default: true },
        liftRatio: { type: 'number', group: 'state', default: 0.2, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Clinical Pro Lab Stool', values: { colorway: 'clinical_white', accentColor: '', hasBackrest: true, hasFootring: true, liftRatio: 0.2, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Low Stool', values: { colorway: 'sterile_teal', accentColor: '', hasBackrest: false, hasFootring: false, liftRatio: 0.0, nightMode: false, scale: 0.90 } },
        grand_max: { label: 'High Bench Drafting Stool', values: { colorway: 'biohazard_slate', accentColor: '', hasBackrest: true, hasFootring: true, liftRatio: 0.8, nightMode: false, scale: 1.10 } },
        night_or_state: { label: 'Night Lab ESD Monitor', values: { colorway: 'biohazard_slate', accentColor: '#00E5FF', hasBackrest: true, hasFootring: false, liftRatio: 0.4, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Backless Footring Stool', values: { colorway: 'sterile_teal', accentColor: '#38E8B0', hasBackrest: false, hasFootring: true, liftRatio: 0.6, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['clinical_lab_workbench', 'medical_instrument_cart', 'biosafety_fume_hood', 'sterile_supply_cabinet'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube, makeCurvedPatch, makeStrutBetween,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['clinical_white', 'biohazard_slate', 'sterile_teal'], 'clinical_white');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const hasBackrest = options.hasBackrest !== undefined ? Boolean(options.hasBackrest) : true;
    const hasFootring = options.hasFootring !== undefined ? Boolean(options.hasFootring) : true;
    const liftRatio = clamp(options.liftRatio, 0.0, 1.0, 0.2);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, hasBackrest, hasFootring, liftRatio, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        clinical_white: { cushion: '#2B5B84', shell: '#EBF0F5', chrome: '#C8D3DE', darkMetal: '#353C46', rubber: '#262B32', glow: '#00E5FF' },
        biohazard_slate: { cushion: '#323A45', shell: '#505A68', chrome: '#B8C4D0', darkMetal: '#232830', rubber: '#1C2026', glow: '#FF9E2C' },
        sterile_teal: { cushion: '#2A7B76', shell: '#E2ECEC', chrome: '#C6D2DC', darkMetal: '#313A42', rubber: '#252C30', glow: '#38E8B0' }
    };
    const pal = PALETTES[colorway] || PALETTES.clinical_white;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        rBase: 0.275 * S,
        rWheel: 0.025 * S,
        wheelW: 0.024 * S,
        casterTopY: 0.072 * S,
        hubBaseY: 0.068 * S,
        hubTopY: 0.145 * S,
        rCylOuter: 0.026 * S,
        rCylInner: 0.016 * S,
        outerCylTopY: 0.300 * S,
        liftStroke: 0.140 * S,
        pistonHeadY: 0.060 * S,
        footringY: 0.205 * S,
        rFootring: 0.195 * S,
        rSeat: 0.188 * S,
        cushionTopY: 0.115 * S,
        backCenterY: 0.305 * S,
        backW: 0.320 * S,
        backH: 0.165 * S
    });

    const matCushion = makeMat('mat_stool_cushion', 'primary_surface', {
        color: pal.cushion, roughness: 0.72, metalness: 0.02,
        microKind: 'leather', weathering: roleProfile.weatheringPreset
    });
    const matShell = makeMat('mat_stool_shell', 'secondary_trim', {
        color: pal.shell, roughness: 0.42, metalness: 0.04,
        weathering: roleProfile.weatheringPreset
    });
    const matChrome = makeMat('mat_stool_chrome', 'metal_hardware', {
        color: pal.chrome, roughness: 0.22, metalness: 0.56, hdrMetalness: 0.92
    });
    const matDarkMetal = makeMat('mat_stool_dark_metal', 'metal_hardware', {
        color: pal.darkMetal, roughness: 0.34, metalness: 0.52, hdrMetalness: 0.85
    });
    const matRubber = makeMat('mat_stool_rubber', 'secondary_trim', {
        color: pal.rubber, roughness: 0.86, metalness: 0.02, microKind: 'rubber'
    });
    const matGlow = makeMat('mat_stool_led', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.50 : 0.25,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.25,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.50, nightUseAccent: true
    });

    const decalBadge = makeCanvasDecal('mat_stool_badge', (ctx, w, h) => {
        ctx.fillStyle = '#1D242E';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#00E5FF';
        ctx.lineWidth = Math.max(4, w * 0.014);
        ctx.strokeRect(12, 12, w - 24, h - 24);
        ctx.fillStyle = '#00E5FF';
        ctx.fillRect(28, 28, w - 56, h * 0.22);
        ctx.fillStyle = '#11161D';
        ctx.font = `bold ${Math.round(h * 0.13)}px sans-serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('CLINICAL LAB // ESD SAFE', w * 0.5, 28 + h * 0.11, w - 72);
        ctx.fillStyle = '#EBF2F7';
        ctx.font = `bold ${Math.round(h * 0.16)}px monospace`;
        ctx.fillText('UNIT ST-04', w * 0.5, h * 0.50, w - 64);
        ctx.fillStyle = '#9FB3C8';
        ctx.font = `${Math.round(h * 0.09)}px monospace`;
        ctx.fillText('ISO-5 CLEANROOM · MAX 140KG', w * 0.5, h * 0.68, w - 64);
        for (let i = 0; i < 18; i++) {
            const bx = 48 + i * ((w - 96) / 18);
            const bw = (i % 3 === 0 ? 9 : 4);
            ctx.fillStyle = i % 2 === 0 ? '#D8E3EC' : '#6A7D90';
            ctx.fillRect(bx, h * 0.78, bw, h * 0.11);
        }
    }, {
        width: 512, height: 256, roughness: 0.35, metalness: 0.08,
        transparent: false, nightEmissive: glowHex, nightEmissiveIntensity: 0.22, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.clinical_white;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_stool_cushion) matByName.mat_stool_cushion.color.set(p.cushion);
        if (matByName.mat_stool_shell) matByName.mat_stool_shell.color.set(p.shell);
        if (matByName.mat_stool_chrome) matByName.mat_stool_chrome.color.set(p.chrome);
        if (matByName.mat_stool_dark_metal) matByName.mat_stool_dark_metal.color.set(p.darkMetal);
        if (matByName.mat_stool_rubber) matByName.mat_stool_rubber.color.set(p.rubber);
        if (matByName.mat_stool_led) {
            matByName.mat_stool_led.color.set(g);
            setDayEmissive(matByName.mat_stool_led, g, 0.25);
            setNightEmissive(matByName.mat_stool_led, g, 1.50);
        }
        if (matByName.mat_stool_badge) {
            setNightEmissive(matByName.mat_stool_badge, g, 0.22);
        }
    });

    // 1. 5-Star Base Hub, Casters & Pneumatic Outer Cylinder
    const hubGeo = makeLatheProfile([
        [0, L.hubBaseY],
        [0.044 * S, L.hubBaseY],
        [0.052 * S, L.hubBaseY + 0.018 * S],
        [0.048 * S, L.hubTopY - 0.018 * S],
        [0.036 * S, L.hubTopY],
        [0, L.hubTopY]
    ], 16);
    const baseHub = markNamedPart(makeMesh('stool_base_hub', hubGeo, matChrome));
    animGroup.add(baseHub);
    hubGeo.dispose();

    const hubCapGeo = makeLatheProfile([
        [0, L.hubTopY - 0.004 * S],
        [0.039 * S, L.hubTopY - 0.004 * S],
        [0.036 * S, L.hubTopY + 0.014 * S],
        [0.029 * S, L.hubTopY + 0.022 * S],
        [0, L.hubTopY + 0.022 * S]
    ], 16);
    const hubCap = makeMesh('stool_hub_shroud', hubCapGeo, matShell);
    animGroup.add(hubCap);
    hubCapGeo.dispose();

    const esdRingPts = [];
    for (let i = 0; i < 16; i++) {
        const a = (i / 16) * Math.PI * 2;
        esdRingPts.push([Math.cos(a) * 0.037 * S, L.hubTopY + 0.012 * S, Math.sin(a) * 0.037 * S]);
    }
    const esdHubRing = makeMesh('stool_hub_esd_ring', makeTaperedTube(esdRingPts, 0.0032 * S, 20, 6, { closed: true }), matGlow, false);
    animGroup.add(esdHubRing);

    const outerCylGeo = makeLatheProfile([
        [0, L.hubBaseY + 0.012 * S],
        [L.rCylOuter, L.hubBaseY + 0.012 * S],
        [L.rCylOuter, L.outerCylTopY - 0.014 * S],
        [L.rCylOuter + 0.004 * S, L.outerCylTopY - 0.010 * S],
        [L.rCylOuter + 0.004 * S, L.outerCylTopY],
        [0, L.outerCylTopY]
    ], 16);
    const outerCyl = markNamedPart(makeMesh('stool_pneumatic_barrel', outerCylGeo, matDarkMetal));
    animGroup.add(outerCyl);
    outerCylGeo.dispose();

    const cylCollarGeo = makeLatheProfile([
        [0, L.outerCylTopY - 0.004 * S],
        [L.rCylOuter + 0.006 * S, L.outerCylTopY - 0.004 * S],
        [L.rCylOuter + 0.005 * S, L.outerCylTopY + 0.014 * S],
        [0, L.outerCylTopY + 0.014 * S]
    ], 14);
    const cylCollar = makeMesh('stool_barrel_collar', cylCollarGeo, matChrome);
    animGroup.add(cylCollar);
    cylCollarGeo.dispose();

    const socketGeo = makeLatheProfile([
        [0, L.casterTopY - 0.018 * S],
        [0.018 * S, L.casterTopY - 0.018 * S],
        [0.022 * S, L.casterTopY + 0.014 * S],
        [0, L.casterTopY + 0.018 * S]
    ], 10);
    const wheelGeo = makeLatheProfile([
        [0, -L.wheelW * 0.5],
        [L.rWheel * 0.86, -L.wheelW * 0.5],
        [L.rWheel, -L.wheelW * 0.34],
        [L.rWheel, L.wheelW * 0.34],
        [L.rWheel * 0.86, L.wheelW * 0.5],
        [0, L.wheelW * 0.5]
    ], 14);
    const wheelHubGeo = makeLatheProfile([
        [0, -L.wheelW * 0.54],
        [L.rWheel * 0.48, -L.wheelW * 0.54],
        [L.rWheel * 0.48, L.wheelW * 0.54],
        [0, L.wheelW * 0.54]
    ], 10);

    for (let i = 0; i < 5; i++) {
        const ang = i * (Math.PI * 2 / 5) + Math.PI / 5;
        const cx = Math.cos(ang), cz = Math.sin(ang);
        const endX = cx * L.rBase, endZ = cz * L.rBase;

        const armPts = [
            [cx * 0.032 * S, L.hubTopY - 0.022 * S, cz * 0.032 * S],
            [cx * (L.rBase * 0.46), L.hubBaseY + 0.044 * S, cz * (L.rBase * 0.46)],
            [cx * (L.rBase * 0.84), L.casterTopY + 0.014 * S, cz * (L.rBase * 0.84)],
            [endX, L.casterTopY + 0.002 * S, endZ]
        ];
        const armMesh = markNamedPart(makeMesh(
            `stool_star_leg_${i + 1}`,
            makeTaperedTube(armPts, [0.022 * S, 0.019 * S, 0.016 * S, 0.015 * S], 12, 8, { profile: 'd_trim', aspect: 0.72, normalHint: [0, 1, 0] }),
            matChrome
        ));
        animGroup.add(armMesh);

        const tipSock = makeMesh(`stool_caster_socket_${i + 1}`, socketGeo, matChrome);
        tipSock.position.set(endX, 0, endZ);
        animGroup.add(tipSock);

        const forkX = endX + cx * 0.008 * S, forkZ = endZ + cz * 0.008 * S;
        makeStrutBetween(
            `stool_caster_stem_${i + 1}`,
            [endX, L.casterTopY, endZ],
            [forkX, L.rWheel, forkZ],
            0.0085 * S, matDarkMetal, { parent: animGroup, embed: 0.010 * S }
        );

        const hood = makeMesh(`stool_caster_hood_${i + 1}`, makeRoundedBox(0.032 * S, 0.024 * S, 0.044 * S, 0.008 * S, 1, 2.4), matShell);
        hood.position.set(forkX, L.rWheel + 0.022 * S, forkZ);
        hood.rotation.y = -ang + Math.PI * 0.5;
        animGroup.add(hood);

        const wheel = makeMesh(`stool_caster_wheel_${i + 1}`, wheelGeo, matRubber);
        wheel.position.set(forkX, L.rWheel, forkZ);
        wheel.rotation.set(0, -ang + Math.PI * 0.5, Math.PI * 0.5);
        const wheelHub = makeMesh(`stool_caster_hub_${i + 1}`, wheelHubGeo, matChrome);
        wheelHub.position.set(forkX, L.rWheel, forkZ);
        wheelHub.rotation.set(0, -ang + Math.PI * 0.5, Math.PI * 0.5);
        animGroup.add(wheel, wheelHub);
    }
    socketGeo.dispose();
    wheelGeo.dispose();
    wheelHubGeo.dispose();

    // 2. Optional Chrome Footring Assembly
    if (hasFootring) {
        const ringClampGeo = makeLatheProfile([
            [0, L.footringY - 0.022 * S],
            [L.rCylOuter + 0.012 * S, L.footringY - 0.022 * S],
            [L.rCylOuter + 0.014 * S, L.footringY + 0.022 * S],
            [0, L.footringY + 0.022 * S]
        ], 14);
        const ringClamp = markNamedPart(makeMesh('stool_footring_clamp', ringClampGeo, matDarkMetal));
        animGroup.add(ringClamp);
        ringClampGeo.dispose();

        const clampKnob = makeMesh('stool_footring_knob', bakeConvexEdgeHighlight(makeRoundedBox(0.026 * S, 0.024 * S, 0.030 * S, 0.008 * S, 1, 2.5)), matRubber);
        clampKnob.position.set(L.rCylOuter + 0.022 * S, L.footringY, 0);
        animGroup.add(clampKnob);

        const footringPts = [];
        for (let i = 0; i < 24; i++) {
            const a = (i / 24) * Math.PI * 2;
            footringPts.push([Math.cos(a) * L.rFootring, L.footringY, Math.sin(a) * L.rFootring]);
        }
        const footringMesh = markNamedPart(makeMesh('stool_footring_hoop', makeTaperedTube(footringPts, 0.0105 * S, 32, 10, { closed: true }), matChrome));
        animGroup.add(footringMesh);

        for (let i = 0; i < 5; i++) {
            const a = i * (Math.PI * 2 / 5) + Math.PI / 5;
            makeStrutBetween(
                `stool_footring_spoke_${i + 1}`,
                [Math.cos(a) * (L.rCylOuter + 0.006 * S), L.footringY, Math.sin(a) * (L.rCylOuter + 0.006 * S)],
                [Math.cos(a) * L.rFootring, L.footringY, Math.sin(a) * L.rFootring],
                0.0072 * S, matChrome, { parent: animGroup, embed: 0.010 * S }
            );
        }
    }

    // 3. Pneumatic Lift Prismatic Joint + Swivel Seat Pivot + Lever Hinge
    const liftPivot = markNamedPart(mountPivotAtLocal('lift_pivot', animGroup, [0, L.outerCylTopY, 0], {
        role: 'pneumatic_lift', kind: 'prismatic_slide', axes: ['y'],
        limitsMeters: { y: [0, L.liftStroke] }, defaultOpenRatio: liftRatio
    }));
    const liftOff = makeOffsetGroup(liftPivot, 'lift_slide_offset', { pos: [0, liftRatio * L.liftStroke, 0] });

    const rodGeo = makeLatheProfile([
        [0, -0.190 * S],
        [L.rCylInner, -0.190 * S],
        [L.rCylInner, L.pistonHeadY + 0.015 * S],
        [0, L.pistonHeadY + 0.015 * S]
    ], 14);
    const pistonRod = markNamedPart(makeMesh('stool_piston_rod', rodGeo, matChrome));
    liftOff.add(pistonRod);
    rodGeo.dispose();

    const seatPivot = markNamedPart(mountPivotAtLocal('seat_pivot', liftOff, [0, L.pistonHeadY, 0], {
        role: 'seat_swivel', kind: 'rigid_pivot', order: 'YXZ', axes: ['y'],
        limitsDeg: { y: [-360, 360] }
    }));
    const seatOff = makeOffsetGroup(seatPivot, 'seat_swivel_offset', { rot: [0, 0, 0] });

    const mechBox = markNamedPart(makeMesh('stool_underseat_mech', bakeConvexEdgeHighlight(makeRoundedBox(0.145 * S, 0.044 * S, 0.165 * S, 0.010 * S, 2, 2.5)), matDarkMetal));
    mechBox.position.set(0, -0.008 * S, -0.006 * S);
    seatOff.add(mechBox);

    const boltGeo = makeLatheProfile([[0, 0], [0.007 * S, 0], [0.007 * S, 0.010 * S], [0, 0.010 * S]], 6);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const bolt = makeMesh(`stool_mech_bolt_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, boltGeo, matChrome);
            bolt.position.set(sx * 0.052 * S, -0.032 * S, sz * 0.058 * S - 0.006 * S);
            seatOff.add(bolt);
        }
    }
    boltGeo.dispose();

    const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', seatOff, [-0.062 * S, -0.012 * S, 0.015 * S], {
        role: 'pneumatic_lever', kind: 'rigid_pivot', order: 'XYZ', axes: ['z'],
        limitsDeg: { z: [-22, 0] }, defaultOpenRatio: liftRatio
    }));
    const leverOff = makeOffsetGroup(leverPivot, 'lever_actuate_offset', { rot: [0, 0, -liftRatio * 0.28] });
    makeStrutBetween('stool_lever_rod', [0.012 * S, 0, 0], [-0.115 * S, -0.008 * S, 0.012 * S], 0.006 * S, matChrome, { parent: leverOff, embed: 0.008 * S });
    const leverPaddle = markNamedPart(makeMesh('stool_lever_paddle', bakeConvexEdgeHighlight(makeRoundedBox(0.052 * S, 0.016 * S, 0.042 * S, 0.006 * S, 2, 2.4)), matRubber));
    leverPaddle.position.set(-0.132 * S, -0.010 * S, 0.014 * S);
    leverOff.add(leverPaddle);

    // Seat Pan, Bumper Rim & Contoured Vinyl Cushion
    const panGeo = makeLatheProfile([
        [0, 0.008 * S],
        [0.095 * S, 0.010 * S],
        [L.rSeat * 0.86, 0.024 * S],
        [L.rSeat, 0.044 * S],
        [L.rSeat, 0.054 * S],
        [0, 0.054 * S]
    ], 24);
    const seatPan = markNamedPart(makeMesh('stool_seat_pan', panGeo, matShell));
    seatOff.add(seatPan);
    panGeo.dispose();

    const bumperPts = [];
    const seamPts = [];
    for (let i = 0; i < 24; i++) {
        const a = (i / 24) * Math.PI * 2;
        bumperPts.push([Math.cos(a) * (L.rSeat + 0.004 * S), 0.050 * S, Math.sin(a) * (L.rSeat + 0.004 * S)]);
        seamPts.push([Math.cos(a) * (L.rSeat - 0.020 * S), L.cushionTopY - 0.006 * S, Math.sin(a) * (L.rSeat - 0.020 * S)]);
    }
    const bumperRing = makeMesh('stool_seat_bumper', makeTaperedTube(bumperPts, 0.0075 * S, 32, 8, { closed: true }), matRubber);
    const cushionSeam = makeMesh('stool_cushion_seam', makeTaperedTube(seamPts, 0.0035 * S, 28, 6, { closed: true }), matShell);
    seatOff.add(bumperRing, cushionSeam);

    const cushionGeo = makeLatheProfile([
        [0, 0.048 * S],
        [L.rSeat - 0.002 * S, 0.048 * S],
        [L.rSeat, 0.068 * S],
        [L.rSeat - 0.006 * S, 0.092 * S],
        [L.rSeat - 0.026 * S, L.cushionTopY - 0.004 * S],
        [L.rSeat * 0.56, L.cushionTopY],
        [L.rSeat * 0.24, L.cushionTopY - 0.005 * S],
        [0, L.cushionTopY - 0.007 * S]
    ], 26);
    const seatCushion = markNamedPart(makeMesh('stool_seat_cushion', cushionGeo, matCushion));
    seatOff.add(seatCushion);
    cushionGeo.dispose();

    const frontBezel = makeMesh('stool_front_status_bezel', makeRecessedPanel(0.064 * S, 0.018 * S, 0.018 * S, 0.005 * S, 0.007 * S, 0.003 * S), matDarkMetal);
    frontBezel.position.set(0, 0.028 * S, L.rSeat * 0.80);
    const frontLed = makeMesh('stool_front_esd_led', makeRoundedBox(0.044 * S, 0.007 * S, 0.006 * S, 0.002 * S, 1, 2.4), matGlow, false);
    frontLed.position.set(0, 0.028 * S, L.rSeat * 0.80 + 0.006 * S);
    seatOff.add(frontBezel, frontLed);

    const rearMechPlate = makeMesh('stool_rear_spec_plate', bakeConvexEdgeHighlight(makeRoundedBox(0.092 * S, 0.032 * S, 0.012 * S, 0.003 * S, 1, 2.4)), matShell);
    rearMechPlate.position.set(0, -0.006 * S, -0.088 * S);
    seatOff.add(rearMechPlate);
    if (!hasBackrest) {
        mountSurfaceDecal('stool_rear_mech_decal', rearMechPlate, decalBadge, [0.078 * S, 0.026 * S], { face: '-z', surfaceOffset: 0.0045, conformToSurface: 'auto', parent: seatOff });
    }

    // 4. Optional Ergonomic Contoured Lumbar Backrest
    if (hasBackrest) {
        const backZ = -(L.rSeat + 0.036 * S);
        const spinePts = [
            [0, -0.006 * S, -0.045 * S],
            [0, -0.004 * S, backZ + 0.012 * S],
            [0, 0.048 * S, backZ - 0.012 * S],
            [0, 0.175 * S, backZ - 0.018 * S],
            [0, L.backCenterY, backZ + 0.002 * S]
        ];
        const spineBar = markNamedPart(makeMesh(
            'stool_backrest_spine',
            makeTaperedTube(spinePts, [0.022 * S, 0.022 * S, 0.020 * S, 0.018 * S, 0.018 * S], 18, 8, { profile: 'rect', aspect: 0.48, normalHint: [0, 0, 1] }),
            matChrome
        ));
        seatOff.add(spineBar);

        const tensionKnobGeo = makeLatheProfile([
            [0, -0.022 * S],
            [0.015 * S, -0.022 * S],
            [0.024 * S, -0.008 * S],
            [0.024 * S, 0.012 * S],
            [0.014 * S, 0.018 * S],
            [0, 0.018 * S]
        ], 10);
        const tensionKnob = makeMesh('stool_tension_knob', tensionKnobGeo, matRubber);
        tensionKnob.rotation.x = Math.PI * 0.5;
        tensionKnob.position.set(0, 0.022 * S, backZ - 0.028 * S);
        seatOff.add(tensionKnob);
        tensionKnobGeo.dispose();

        const lumbarSlider = makeMesh('stool_lumbar_slider', bakeConvexEdgeHighlight(makeRoundedBox(0.088 * S, 0.072 * S, 0.034 * S, 0.008 * S, 2, 2.5)), matDarkMetal);
        lumbarSlider.position.set(0, L.backCenterY, backZ - 0.006 * S);
        seatOff.add(lumbarSlider);

        const backShell = markNamedPart(makeMesh(
            'stool_backrest_shell',
            makeCurvedPatch(L.backW, L.backH, 0.022 * S, -1.65 / S, -0.35 / S, { segX: 14, segY: 8, oval: 0.68 }),
            matShell
        ));
        backShell.position.set(0, L.backCenterY, backZ + 0.014 * S);
        seatOff.add(backShell);

        const backCushion = markNamedPart(makeMesh(
            'stool_backrest_cushion',
            makeCurvedPatch(L.backW * 0.92, L.backH * 0.88, 0.034 * S, -1.65 / S, -0.35 / S, { segX: 14, segY: 8, oval: 0.72 }),
            matCushion
        ));
        backCushion.position.set(0, L.backCenterY, backZ + 0.034 * S);
        seatOff.add(backCushion);

        const rearPlaque = makeMesh('stool_back_id_plaque', bakeConvexEdgeHighlight(makeRoundedBox(0.118 * S, 0.058 * S, 0.014 * S, 0.004 * S, 1, 2.5)), matDarkMetal);
        rearPlaque.position.set(0, L.backCenterY, backZ - 0.024 * S);
        seatOff.add(rearPlaque);
        mountSurfaceDecal('stool_back_id_decal', rearPlaque, decalBadge, [0.104 * S, 0.048 * S], { face: '-z', surfaceOffset: 0.0045, conformToSurface: 'auto', parent: seatOff });
    }

    // 5. Standard Sockets & Analytical Colliders
    addSocket('seat_point', seatOff, [0, L.cushionTopY, 0], [0, 0, 0], { accepts: ['character_rider', 'prop_small'] });
    addSocket('top_stack', seatOff, [0, L.cushionTopY, 0], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addAutoCollider([baseHub, outerCyl], { name: 'col_stool_base', type: 'box', parentNode: animGroup, pad: 0.02 * S, layer: 'prop' });
    addAutoCollider(seatOff, { name: 'col_stool_seat', type: 'box', parentNode: seatOff, pad: 0.01 * S, layer: 'prop' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}