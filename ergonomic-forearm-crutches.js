// Asset: ergonomic_forearm_crutches | Pack: hospital_clinic | OpenPoly3D V1.0 Recipe
// Archetype: ergonomic_furniture | Rig: hinge_mechanism | Pivot: bottom-center

export const meta = {
    id: 'ergonomic_forearm_crutches',
    name: 'Ergonomic Forearm Crutches',
    pack: 'hospital_clinic',
    archetype: 'ergonomic_furniture',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.42, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['mobility_aid', 'telescoping_shaft', 'hinged_cuff', 'clinic_equipment'],
    sceneTags: ['crutches', 'medical', 'hospital', 'clinic', 'ergonomic', 'rehab', 'mobility', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'clinical_teal', options: ['clinical_teal', 'graphite_cobalt', 'pearl_coral'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        pairMode: { type: 'select', group: 'structure', default: 'pair_on_stand', options: ['pair_on_stand', 'pair_freestanding', 'single_crutch'] },
        hasShockAbsorber: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Clinic Pair on Dock', values: { colorway: 'clinical_teal', accentColor: '', pairMode: 'pair_on_stand', hasShockAbsorber: true, openAmount: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Single Lightweight Crutch', values: { colorway: 'pearl_coral', accentColor: '', pairMode: 'single_crutch', hasShockAbsorber: false, openAmount: 0.0, nightMode: false, scale: 0.88 } },
        grand_max: { label: 'Extended Pro Pair', values: { colorway: 'graphite_cobalt', accentColor: '', pairMode: 'pair_on_stand', hasShockAbsorber: true, openAmount: 0.8, nightMode: false, scale: 1.12 } },
        night_or_state: { label: 'Night Safety Reflectors', values: { colorway: 'graphite_cobalt', accentColor: '#00E5FF', pairMode: 'pair_freestanding', hasShockAbsorber: true, openAmount: 0.4, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Freestanding Rehab Pair', values: { colorway: 'pearl_coral', accentColor: '#FF9E2C', pairMode: 'pair_freestanding', hasShockAbsorber: false, openAmount: 0.2, nightMode: false, scale: 0.96 } }
    },
    relatedAssets: ['hospital_iv_stand', 'ergonomic_wheelchair', 'clinical_exam_stool', 'medical_supply_cart'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup, mountOnBounds,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeBeveledExtrude,
        makeLoftSurface, makeTaperedTube, makeStrutBetween, makeCanvasDecal,
        mountSurfaceDecal, bakeConvexEdgeHighlight, registerStyleUpdater,
        markNamedPart, addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['clinical_teal', 'graphite_cobalt', 'pearl_coral'], 'clinical_teal');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const pairMode = pick(options.pairMode, ['pair_on_stand', 'pair_freestanding', 'single_crutch'], 'pair_on_stand');
    const hasShockAbsorber = options.hasShockAbsorber !== undefined ? Boolean(options.hasShockAbsorber) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, pairMode, hasShockAbsorber, openAmount, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        clinical_teal: { body: '#2B8E94', alum: '#C6D2DC', rubber: '#323842', pad: '#1F5F66', stand: '#EDF2F6', brass: '#D4A24C', pouch: '#3A4B5C', glow: '#00E5FF' },
        graphite_cobalt: { body: '#2F6FD6', alum: '#9EA8B4', rubber: '#262B33', pad: '#1F3F7A', stand: '#D8DFE8', brass: '#D4A24C', pouch: '#2E3440', glow: '#00E5FF' },
        pearl_coral: { body: '#DF6458', alum: '#D4DCE4', rubber: '#363A42', pad: '#9E3E36', stand: '#F5EFE8', brass: '#D4A24C', pouch: '#4B5563', glow: '#FF9E2C' }
    };
    const pal = PALETTES[colorway] || PALETTES.clinical_teal;
    const glowHex = resolveHex(accentColor, pal.glow);

    const hasStand = pairMode === 'pair_on_stand';
    const isPair = pairMode !== 'single_crutch';

    const L = strictLayout({
        S,
        hasStand,
        isPair,
        hasShockAbsorber,
        smooth: roleProfile.smoothness || 2.5,
        standW: 0.46 * S,
        standH: 0.048 * S,
        standD: 0.28 * S,
        standSpineH: 0.58 * S,
        crutchBaseY: hasStand ? 0.018 * S : 0,
        pairHalfX: hasStand ? 0.138 * S : 0.145 * S,
        rFerrule: (hasShockAbsorber ? 0.041 : 0.034) * S,
        ferruleH: 0.072 * S,
        rInner: 0.0115 * S,
        rOuter: 0.0155 * S,
        lowerTubeTopY: 0.52 * S,
        collarY: 0.41 * S,
        gripY: 0.75 * S,
        gripLen: 0.132 * S,
        cuffHingeY: 0.965 * S,
        cuffHingeZ: -0.078 * S,
        rCuff: 0.056 * S,
        extendStroke: 0.11 * S
    });

    const matBody = makeMat('mat_crutch_body', 'primary_surface', {
        color: pal.body, roughness: 0.42, metalness: 0.08, aoMode: 'cool'
    });
    const matAlum = makeMat('mat_crutch_alum', 'metal_hardware', {
        color: pal.alum, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.88
    });
    const matSteel = makeMat('mat_crutch_steel', 'metal_hardware', {
        color: '#DCE4EC', roughness: 0.20, metalness: 0.58, hdrMetalness: 0.92
    });
    const matBrass = makeMat('mat_crutch_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
    });
    const matRubber = makeMat('mat_crutch_rubber', 'secondary_trim', {
        color: pal.rubber, roughness: 0.86, metalness: 0.02, microKind: 'rubber'
    });
    const matPad = makeMat('mat_crutch_pad', 'secondary_trim', {
        color: pal.pad, roughness: 0.80, metalness: 0.02, microKind: 'knurled_grip'
    });
    const matStand = makeMat('mat_clinic_stand', 'primary_surface', {
        color: pal.stand, roughness: 0.40, metalness: 0.06, aoMode: 'cool'
    });
    const matPouch = makeMat('mat_crutch_pouch', 'cloth_accent', {
        color: pal.pouch, roughness: 0.84, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matGlow = makeMat('mat_safety_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.18,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.18,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    const matPlaque = makeCanvasDecal('mat_clinic_plaque', (ctx, w, h) => {
        ctx.fillStyle = '#1E293B';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#38BDF8';
        ctx.lineWidth = 8;
        ctx.strokeRect(10, 10, w - 20, h - 20);
        ctx.fillStyle = '#0EA5E9';
        ctx.fillRect(26, 26, 44, 44);
        ctx.fillStyle = '#FFFFFF';
        ctx.fillRect(43, 33, 10, 30);
        ctx.fillRect(33, 43, 30, 10);
        ctx.font = 'bold 34px sans-serif';
        ctx.fillStyle = '#F8FAFC';
        ctx.fillText('ERGO-ASSIST PRO', 88, 56, w - 110);
        ctx.font = 'bold 20px monospace';
        ctx.fillStyle = '#94A3B8';
        ctx.fillText('MODEL FC-400  |  CLINIC MOBILITY', 88, 86, w - 110);
        for (let i = 0; i < 6; i++) {
            ctx.fillStyle = i < 4 ? '#38BDF8' : '#475569';
            ctx.fillRect(26 + i * 28, h - 30, 18, 10);
        }
    }, { width: 512, height: 140, roughness: 0.34, metalness: 0.08, transparent: false });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.clinical_teal;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_crutch_body) matByName.mat_crutch_body.color.set(p.body);
        if (matByName.mat_crutch_alum) matByName.mat_crutch_alum.color.set(p.alum);
        if (matByName.mat_crutch_rubber) matByName.mat_crutch_rubber.color.set(p.rubber);
        if (matByName.mat_crutch_pad) matByName.mat_crutch_pad.color.set(p.pad);
        if (matByName.mat_clinic_stand) matByName.mat_clinic_stand.color.set(p.stand);
        if (matByName.mat_crutch_pouch) matByName.mat_crutch_pouch.color.set(p.pouch);
        if (matByName.mat_safety_glow) {
            matByName.mat_safety_glow.color.set(g);
            setDayEmissive(matByName.mat_safety_glow, g, 0.18);
            setNightEmissive(matByName.mat_safety_glow, g, 1.45);
        }
    });

    const standNodes = [];
    if (L.hasStand) {
        const standBase = markNamedPart(makeMesh(
            'clinic_dock_base',
            bakeConvexEdgeHighlight(makeRoundedBox(L.standW, L.standH, L.standD, 0.016 * S, 2, L.smooth)),
            matStand
        ));
        standBase.position.set(0, L.standH * 0.5 + 0.008 * S, 0);
        animGroup.add(standBase);
        standNodes.push(standBase);

        const footGeo = makeLatheProfile([[0, 0], [0.022 * S, 0], [0.020 * S, 0.012 * S], [0, 0.012 * S]], 10);
        for (const sx of [-1, 1]) {
            for (const sz of [-1, 1]) {
                const foot = makeMesh(`dock_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matRubber);
                foot.position.set(sx * (L.standW * 0.40), 0, sz * (L.standD * 0.36));
                animGroup.add(foot);
            }
        }
        footGeo.dispose();

        const trayPanel = makeMesh(
            'dock_center_tray',
            makeRecessedPanel(0.145 * S, 0.020 * S, 0.165 * S, 0.014 * S, 0.014 * S, 0.004 * S, { upAxis: '+y' }),
            matBody
        );
        trayPanel.position.set(0, L.standH + 0.008 * S, 0.012 * S);
        animGroup.add(trayPanel);

        const spareTip = makeMesh(
            'dock_spare_ferrule',
            makeLatheProfile([[0, 0], [0.024 * S, 0], [0.021 * S, 0.016 * S], [0.016 * S, 0.042 * S], [0, 0.042 * S]], 10),
            matRubber
        );
        spareTip.position.set(-0.026 * S, L.standH + 0.004 * S, 0.018 * S);
        spareTip.rotation.z = 0.05;
        const hexKey = makeMesh(
            'dock_hex_key',
            makeTaperedTube([[0, 0, -0.036 * S], [0, 0, 0.024 * S], [0.018 * S, 0, 0.024 * S]], 0.004 * S, 8, 6, { capEnds: true }),
            matSteel
        );
        hexKey.position.set(0.028 * S, L.standH + 0.008 * S, 0.012 * S);
        hexKey.rotation.y = 0.22;
        animGroup.add(spareTip, hexKey);

        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const cup = makeMesh(
                `dock_ferrule_well_${tag}`,
                makeLatheProfile([
                    [0, 0], [L.rFerrule + 0.014 * S, 0], [L.rFerrule + 0.014 * S, 0.024 * S],
                    [L.rFerrule + 0.005 * S, 0.024 * S], [L.rFerrule + 0.004 * S, 0.008 * S], [0, 0.008 * S]
                ], 14),
                matRubber
            );
            cup.position.set(sgn * L.pairHalfX, L.standH + 0.002 * S, 0);
            animGroup.add(cup);
        }

        const spineZ = -L.standD * 0.36;
        const spine = markNamedPart(makeMesh(
            'clinic_dock_spine',
            bakeConvexEdgeHighlight(makeRoundedBox(0.062 * S, L.standSpineH, 0.038 * S, 0.012 * S, 2, L.smooth)),
            matStand
        ));
        spine.position.set(0, L.standH + L.standSpineH * 0.5 - 0.006 * S, spineZ);
        const spineCap = makeMesh(
            'clinic_dock_spine_cap',
            makeRoundedBox(0.072 * S, 0.026 * S, 0.048 * S, 0.009 * S, 2, L.smooth),
            matBody
        );
        spineCap.position.set(0, L.standH + L.standSpineH - 0.004 * S, spineZ);
        const rearPanel = makeMesh(
            'clinic_dock_rear_louver',
            makeRecessedPanel(0.044 * S, L.standSpineH * 0.62, 0.014 * S, 0.007 * S, 0.007 * S, 0.003 * S),
            matAlum
        );
        rearPanel.rotation.y = Math.PI;
        rearPanel.position.set(0, L.standH + L.standSpineH * 0.46, spineZ - 0.018 * S);
        animGroup.add(spine, spineCap, rearPanel);

        const barY = L.standH + L.standSpineH - 0.055 * S;
        const crossBar = makeMesh(
            'dock_cradle_bar',
            bakeConvexEdgeHighlight(makeRoundedBox(L.pairHalfX * 2 + 0.056 * S, 0.028 * S, 0.032 * S, 0.009 * S, 2, L.smooth)),
            matAlum
        );
        crossBar.position.set(0, barY, spineZ + 0.018 * S);
        animGroup.add(crossBar);

        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const cx = sgn * L.pairHalfX;
            makeStrutBetween(`dock_cradle_arm_${tag}`, [cx, barY, spineZ + 0.022 * S], [cx, barY, -0.014 * S], 0.010 * S, matAlum, { parent: animGroup, embed: 0.010 * S });
            const clipPts = [];
            for (let i = 0; i <= 10; i++) {
                const a = (-115 + (230 * i) / 10) * Math.PI / 180;
                clipPts.push([cx + Math.sin(a) * (L.rOuter + 0.007 * S), barY, -Math.cos(a) * (L.rOuter + 0.007 * S)]);
            }
            const clip = makeMesh(`dock_cradle_clip_${tag}`, makeTaperedTube(clipPts, 0.007 * S, 12, 8, { capEnds: true }), matRubber);
            animGroup.add(clip);
        }

        const plaqueFrame = makeMesh(
            'dock_front_plaque',
            makeRoundedBox(0.165 * S, 0.042 * S, 0.010 * S, 0.004 * S, 1, 2.5),
            matAlum
        );
        mountOnBounds(plaqueFrame, standBase, '+z', 0.002 * S, [0, 0, 0], animGroup);
        mountSurfaceDecal('dock_front_plaque_decal', plaqueFrame, matPlaque, [0.152 * S, 0.034 * S], { face: '+z', surfaceOffset: 0.0025 });
    }

    const buildSingleCrutch = (tag, xPos, sgn, addPouch) => {
        const crutchGroup = makeOffsetGroup(animGroup, `crutch_${tag}_root`, {
            pos: [xPos, L.crutchBaseY, 0],
            rot: [0, L.isPair ? sgn * 0.06 : 0, 0]
        });

        const ferruleProfile = L.hasShockAbsorber
            ? [
                [0, 0], [L.rFerrule, 0], [L.rFerrule, 0.010 * S],
                [L.rFerrule * 0.88, 0.016 * S], [L.rFerrule * 0.94, 0.024 * S],
                [L.rFerrule * 0.72, 0.036 * S], [L.rInner + 0.012 * S, 0.056 * S],
                [L.rInner + 0.010 * S, L.ferruleH], [0, L.ferruleH]
            ]
            : [
                [0, 0], [L.rFerrule, 0], [L.rFerrule * 0.94, 0.014 * S],
                [L.rFerrule * 0.72, 0.034 * S], [L.rInner + 0.009 * S, L.ferruleH],
                [0, L.ferruleH]
            ];
        const ferrule = markNamedPart(makeMesh(`crutch_${tag}_ferrule`, makeLatheProfile(ferruleProfile, 14), matRubber));
        const ferruleCollar = makeMesh(
            `crutch_${tag}_ferrule_collar`,
            makeLatheProfile([[0, 0], [L.rInner + 0.011 * S, 0], [L.rInner + 0.011 * S, 0.016 * S], [0, 0.016 * S]], 12),
            matAlum
        );
        ferruleCollar.position.set(0, L.ferruleH - 0.006 * S, 0);
        crutchGroup.add(ferrule, ferruleCollar);

        const lowerTube = markNamedPart(makeMesh(
            `crutch_${tag}_lower_tube`,
            makeLatheProfile([[0, L.ferruleH - 0.012 * S], [L.rInner, L.ferruleH - 0.012 * S], [L.rInner, L.lowerTubeTopY], [0, L.lowerTubeTopY]], 12),
            matSteel
        ));
        crutchGroup.add(lowerTube);

        if (L.hasShockAbsorber) {
            const bootPts = [[0, 0]];
            const bootH = 0.088 * S;
            const ribs = 4;
            for (let i = 0; i <= ribs * 2; i++) {
                const y = (i / (ribs * 2)) * bootH;
                const r = i % 2 === 0 ? L.rInner + 0.008 * S : L.rInner + 0.017 * S;
                bootPts.push([r, y]);
            }
            bootPts.push([0, bootH]);
            const shockBoot = makeMesh(`crutch_${tag}_shock_boot`, makeLatheProfile(bootPts, 12), matRubber);
            shockBoot.position.set(0, L.ferruleH + 0.004 * S, 0);
            const shockRing = makeMesh(
                `crutch_${tag}_shock_ring`,
                makeLatheProfile([[0, 0], [L.rInner + 0.016 * S, 0], [L.rInner + 0.018 * S, 0.014 * S], [L.rInner + 0.015 * S, 0.028 * S], [0, 0.028 * S]], 12),
                matBody
            );
            shockRing.position.set(0, L.ferruleH + bootH - 0.002 * S, 0);
            const damperCap = makeMesh(
                `crutch_${tag}_damper_cap`,
                makeLatheProfile([[0, 0], [L.rInner + 0.013 * S, 0], [L.rInner + 0.013 * S, 0.014 * S], [0, 0.014 * S]], 12),
                matBrass
            );
            damperCap.position.set(0, L.ferruleH + bootH + 0.024 * S, 0);
            crutchGroup.add(shockBoot, shockRing, damperCap);
        }

        const pinGeo = makeLatheProfile([[0, 0], [0.0045 * S, 0], [0.0045 * S, 0.006 * S], [0, 0.006 * S]], 8);
        for (let i = 0; i < 4; i++) {
            const py = 0.22 * S + i * 0.042 * S;
            const pin = makeMesh(`crutch_${tag}_detent_${i}`, pinGeo, matBrass);
            pin.rotation.x = Math.PI * 0.5;
            pin.position.set(0, py, L.rInner - 0.001 * S);
            crutchGroup.add(pin);
        }
        pinGeo.dispose();

        const upperPivot = markNamedPart(mountPivotAtLocal(`upper_${tag}_pivot`, crutchGroup, [0, L.collarY, 0], {
            role: 'telescoping_shaft',
            kind: 'prismatic_slide',
            axes: ['y'],
            limitsMeters: { y: [0, L.extendStroke] },
            defaultOpenRatio: openAmount
        }));
        const upperOff = makeOffsetGroup(upperPivot, `upper_${tag}_offset`, { pos: [0, openAmount * L.extendStroke, 0] });

        const lockCollar = markNamedPart(makeMesh(
            `crutch_${tag}_lock_collar`,
            makeLatheProfile([
                [0, -0.022 * S], [L.rOuter + 0.008 * S, -0.022 * S],
                [L.rOuter + 0.010 * S, 0], [L.rOuter + 0.007 * S, 0.032 * S], [0, 0.032 * S]
            ], 12),
            matBody
        ));
        const lockLever = makeMesh(
            `crutch_${tag}_lock_lever`,
            bakeConvexEdgeHighlight(makeRoundedBox(0.016 * S, 0.038 * S, 0.022 * S, 0.005 * S, 1, L.smooth)),
            matRubber
        );
        lockLever.position.set(sgn * (L.rOuter + 0.009 * S), 0.004 * S, 0.006 * S);
        lockLever.rotation.z = -sgn * 0.16;
        const lockButton = makeMesh(
            `crutch_${tag}_lock_pin`,
            makeLatheProfile([[0, 0], [0.0065 * S, 0], [0.0065 * S, 0.010 * S], [0, 0.010 * S]], 10),
            matBrass
        );
        lockButton.rotation.x = Math.PI * 0.5;
        lockButton.position.set(0, 0.004 * S, L.rOuter + 0.005 * S);
        upperOff.add(lockCollar, lockLever, lockButton);

        const shaftRelH = L.gripY - L.collarY;
        const upperTube = markNamedPart(makeMesh(
            `crutch_${tag}_upper_tube`,
            makeLatheProfile([[0, 0.010 * S], [L.rOuter, 0.010 * S], [L.rOuter, shaftRelH + 0.016 * S], [0, shaftRelH + 0.016 * S]], 14),
            matAlum
        ));
        upperOff.add(upperTube);

        const junction = markNamedPart(makeMesh(
            `crutch_${tag}_junction_housing`,
            bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, 0.072 * S, 0.064 * S, 0.014 * S, 2, L.smooth)),
            matBody
        ));
        junction.position.set(0, shaftRelH + 0.004 * S, 0.008 * S);

        const gussetGeo = makeBeveledExtrude([
            [-0.012 * S, -0.036 * S], [0.032 * S, -0.004 * S],
            [0.032 * S, 0.018 * S], [-0.018 * S, 0.024 * S]
        ], 0.026 * S, 0.004 * S, { axis: 'x', cornerRadius: 0.005 * S, bevelSegments: 2 });
        const gusset = makeMesh(`crutch_${tag}_junction_gusset`, gussetGeo, matAlum);
        gusset.position.set(0, shaftRelH - 0.010 * S, 0.014 * S);
        upperOff.add(junction, gusset);

        const gripPath = [
            [0, shaftRelH + 0.008 * S, 0.016 * S],
            [0, shaftRelH + 0.014 * S, 0.056 * S],
            [0, shaftRelH + 0.018 * S, 0.098 * S],
            [0, shaftRelH + 0.020 * S, 0.016 * S + L.gripLen]
        ];
        const gripStations = [
            { t: 0.0, profile: 'circle', scaleX: 0.016 * S, scaleY: 0.017 * S },
            { t: 0.20, profile: 'circle', scaleX: 0.018 * S, scaleY: 0.020 * S },
            { t: 0.52, profile: 'circle', scaleX: 0.024 * S, scaleY: 0.021 * S },
            { t: 0.84, profile: 'circle', scaleX: 0.020 * S, scaleY: 0.019 * S },
            { t: 1.0, profile: 'circle', scaleX: 0.013 * S, scaleY: 0.013 * S }
        ];
        const gripMesh = markNamedPart(makeMesh(
            `crutch_${tag}_ergo_grip`,
            makeLoftSurface(gripPath, gripStations, { tubularSeg: 14, radialSeg: 12, normalHint: [1, 0, 0], binormalHint: [0, 1, 0], smoothCapNormals: true }),
            matRubber
        ));
        const palmPad = makeMesh(
            `crutch_${tag}_palm_pad`,
            makeRoundedBox(0.036 * S, 0.012 * S, 0.072 * S, 0.005 * S, 2, L.smooth),
            matPad
        );
        palmPad.position.set(0, shaftRelH + 0.032 * S, 0.082 * S);
        palmPad.rotation.x = -0.06;

        const gripBezel = makeMesh(
            `crutch_${tag}_grip_bezel`,
            makeLatheProfile([[0, 0], [0.0165 * S, 0], [0.0165 * S, 0.014 * S], [0, 0.014 * S]], 12),
            matAlum
        );
        gripBezel.rotation.x = Math.PI * 0.5;
        gripBezel.position.set(0, shaftRelH + 0.019 * S, 0.016 * S + L.gripLen - 0.008 * S);

        const frontReflector = makeMesh(
            `crutch_${tag}_grip_reflector`,
            makeLatheProfile([[0, 0], [0.0115 * S, 0], [0.010 * S, 0.006 * S], [0, 0.008 * S]], 12),
            matGlow, false
        );
        frontReflector.rotation.x = Math.PI * 0.5;
        frontReflector.position.set(0, shaftRelH + 0.019 * S, 0.016 * S + L.gripLen + 0.005 * S);
        upperOff.add(gripMesh, palmPad, gripBezel, frontReflector);

        const cuffRelY = L.cuffHingeY - L.collarY;
        const postPts = [
            [0, shaftRelH + 0.018 * S, -0.002 * S],
            [0, shaftRelH + (cuffRelY - shaftRelH) * 0.45, L.cuffHingeZ * 0.44],
            [0, cuffRelY - 0.006 * S, L.cuffHingeZ + 0.004 * S]
        ];
        const forearmPost = markNamedPart(makeMesh(
            `crutch_${tag}_forearm_post`,
            makeTaperedTube(postPts, [0.0155 * S, 0.0145 * S, 0.0140 * S], 14, 10, { profile: 'round', capEnds: true }),
            matAlum
        ));
        upperOff.add(forearmPost);

        if (addPouch) {
            const pouchY = shaftRelH - 0.075 * S;
            const clipBand = makeMesh(
                `crutch_${tag}_pouch_clip`,
                makeLatheProfile([[0, 0], [L.rOuter + 0.006 * S, 0], [L.rOuter + 0.006 * S, 0.022 * S], [0, 0.022 * S]], 10),
                matRubber
            );
            clipBand.position.set(0, pouchY, 0);
            const pouchBody = makeMesh(
                `crutch_${tag}_pouch_body`,
                makeRoundedBox(0.038 * S, 0.092 * S, 0.056 * S, 0.010 * S, 2, L.smooth),
                matPouch
            );
            pouchBody.position.set(sgn * (L.rOuter + 0.024 * S), pouchY - 0.012 * S, -0.006 * S);
            pouchBody.rotation.z = -sgn * 0.08;
            const pouchFlap = makeMesh(
                `crutch_${tag}_pouch_flap`,
                makeRoundedBox(0.042 * S, 0.026 * S, 0.058 * S, 0.008 * S, 1, L.smooth),
                matBody
            );
            pouchFlap.position.set(sgn * (L.rOuter + 0.025 * S), pouchY + 0.024 * S, -0.006 * S);
            pouchFlap.rotation.z = -sgn * 0.08;
            upperOff.add(clipBand, pouchBody, pouchFlap);
        }

        const cuffPivot = markNamedPart(mountPivotAtLocal(`cuff_${tag}_pivot`, upperOff, [0, cuffRelY, L.cuffHingeZ], {
            role: 'cuff_hinge',
            kind: 'rigid_pivot',
            axes: ['x'],
            limitsDeg: { x: [-35, 25] },
            defaultOpenRatio: openAmount
        }));
        const cuffOff = makeOffsetGroup(cuffPivot, `cuff_${tag}_offset`, { rot: [-openAmount * 0.40, 0, 0] });

        const knuckle = makeMesh(
            `crutch_${tag}_cuff_knuckle`,
            makeLatheProfile([[0, -0.024 * S], [0.018 * S, -0.024 * S], [0.018 * S, 0.024 * S], [0, 0.024 * S]], 12),
            matBody
        );
        knuckle.rotation.z = Math.PI * 0.5;
        cuffOff.add(knuckle);

        const boltGeo = makeLatheProfile([[0, 0], [0.009 * S, 0], [0.009 * S, 0.006 * S], [0, 0.006 * S]], 10);
        for (const bx of [-1, 1]) {
            const bolt = makeMesh(`crutch_${tag}_cuff_bolt_${bx > 0 ? 'l' : 'r'}`, boltGeo, matBrass);
            bolt.rotation.z = bx > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
            bolt.position.set(bx * 0.023 * S, 0, 0);
            cuffOff.add(bolt);
        }
        boltGeo.dispose();

        const cuffPts = [];
        const linerPts = [];
        const cuffCenterY = 0.036 * S;
        const rInnerCuff = L.rCuff - 0.009 * S;
        for (let i = 0; i <= 16; i++) {
            const a = (-122 + (244 * i) / 16) * Math.PI / 180;
            cuffPts.push([Math.sin(a) * L.rCuff, cuffCenterY + (1 - Math.cos(a)) * 0.012 * S, L.rCuff - Math.cos(a) * L.rCuff + 0.008 * S]);
        }
        for (let i = 0; i <= 14; i++) {
            const a = (-108 + (216 * i) / 14) * Math.PI / 180;
            linerPts.push([Math.sin(a) * rInnerCuff, cuffCenterY + (1 - Math.cos(a)) * 0.010 * S, L.rCuff - Math.cos(a) * rInnerCuff + 0.008 * S]);
        }

        const cuffShell = markNamedPart(makeMesh(
            `crutch_${tag}_cuff_shell`,
            makeTaperedTube(cuffPts, 0.0105 * S, 18, 10, { profile: 'd_trim', aspect: 3.4, normalHint: [0, 1, 0], capEnds: true }),
            matBody
        ));
        const cuffLiner = makeMesh(
            `crutch_${tag}_cuff_liner`,
            makeTaperedTube(linerPts, 0.0075 * S, 16, 8, { profile: 'd_trim', aspect: 2.8, normalHint: [0, 1, 0], capEnds: true }),
            matPad
        );
        cuffOff.add(cuffShell, cuffLiner);

        for (let i = -1; i <= 1; i++) {
            const rib = makeMesh(
                `crutch_${tag}_cuff_rib_${i + 1}`,
                makeRoundedBox(0.012 * S, 0.068 * S, 0.010 * S, 0.003 * S, 1, L.smooth),
                matAlum
            );
            rib.position.set(i * 0.018 * S, cuffCenterY, -0.003 * S);
            cuffOff.add(rib);
        }

        const rearReflector = makeMesh(
            `crutch_${tag}_cuff_reflector`,
            makeRoundedBox(0.048 * S, 0.014 * S, 0.008 * S, 0.003 * S, 1, 2.5),
            matGlow, false
        );
        rearReflector.position.set(0, cuffCenterY + 0.022 * S, -0.007 * S);
        cuffOff.add(rearReflector);

        const strapPts = [
            [sgn * L.rCuff * 0.96, cuffCenterY + 0.004 * S, L.rCuff * 0.92],
            [sgn * (L.rCuff + 0.014 * S), cuffCenterY - 0.006 * S, L.rCuff * 0.62],
            [sgn * (L.rCuff * 0.88), cuffCenterY - 0.010 * S, L.rCuff * 0.34]
        ];
        const cuffStrap = makeMesh(
            `crutch_${tag}_cuff_strap`,
            makeTaperedTube(strapPts, 0.006 * S, 10, 6, { profile: 'strap', aspect: 2.4, normalHint: [0, 1, 0], capEnds: true }),
            matRubber
        );
        cuffOff.add(cuffStrap);

        addSocket(`grip_${tag}`, upperOff, [0, shaftRelH + 0.018 * S, 0.082 * S], [0, 0, 0], { provides: 'tool' });
        return { crutchGroup, upperOff, cuffOff };
    };

    if (L.isPair) {
        const left = buildSingleCrutch('l', L.pairHalfX, 1, true);
        const right = buildSingleCrutch('r', -L.pairHalfX, -1, false);
        addSocket('interior_socket', left.cuffOff, [0, 0.036 * S, L.rCuff + 0.008 * S], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
        addAutoCollider(left.crutchGroup, { name: 'col_crutch_l', type: 'box', parentNode: left.crutchGroup, layer: 'prop' });
        addAutoCollider(right.crutchGroup, { name: 'col_crutch_r', type: 'box', parentNode: right.crutchGroup, layer: 'prop' });
    } else {
        const single = buildSingleCrutch('l', 0, 1, true);
        addSocket('interior_socket', single.cuffOff, [0, 0.036 * S, L.rCuff + 0.008 * S], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
        addAutoCollider(single.crutchGroup, { name: 'col_crutch_main', type: 'box', parentNode: single.crutchGroup, layer: 'prop' });
    }

    if (L.hasStand && standNodes.length > 0) {
        addAutoCollider(standNodes, { name: 'col_clinic_dock', type: 'box', parentNode: animGroup, layer: 'prop' });
    }

    addSocket('tabletop_center', animGroup, [0, L.gripY + L.crutchBaseY, 0.06 * S], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });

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