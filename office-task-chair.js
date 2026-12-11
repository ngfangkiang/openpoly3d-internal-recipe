// Asset: office_task_chair | Pack: office_tech | OpenPoly3D V1.0 Recipe
// Archetype: ergonomic_furniture (#10) | Rig: hinge_mechanism | Pivot: bottom-center (+Z front)
// Articulated 5-star ergonomic task chair with swivel, reclining backrest, height lever, lumbar dial, and optional 4D armrests & headrest.

export const meta = {
    id: 'office_task_chair',
    name: 'Office Task Chair',
    pack: 'office_tech',
    archetype: 'ergonomic_furniture',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.42, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['seating', 'swivel_chair', 'reclining_backrest', 'height_adjustable'],
    sceneTags: ['chair', 'office', 'ergonomic', 'furniture', 'seating', 'workstation', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'graphite_mesh', options: ['graphite_mesh', 'arctic_silver', 'studio_terracotta'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        seatHeight: { type: 'number', group: 'proportion', default: 0.46, min: 0.42, max: 0.50, step: 0.02 },
        chairConfig: { type: 'select', group: 'structure', default: 'executive_full', options: ['executive_full', 'task_midback', 'armless_studio'] },
        reclineAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.90, max: 1.10, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Executive Graphite',
            values: { colorway: 'graphite_mesh', accentColor: '', seatHeight: 0.46, chairConfig: 'executive_full', reclineAmount: 0.0, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Armless Studio',
            values: { colorway: 'arctic_silver', accentColor: '', seatHeight: 0.43, chairConfig: 'armless_studio', reclineAmount: 0.0, nightMode: false, scale: 0.92 }
        },
        grand_max: {
            label: 'Terracotta Reclined',
            values: { colorway: 'studio_terracotta', accentColor: '', seatHeight: 0.49, chairConfig: 'executive_full', reclineAmount: 0.6, nightMode: false, scale: 1.08 }
        },
        night_or_state: {
            label: 'Late Night Sprint',
            values: { colorway: 'graphite_mesh', accentColor: '#00E5FF', seatHeight: 0.46, chairConfig: 'task_midback', reclineAmount: 0.4, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Arctic Mid-Back Task',
            values: { colorway: 'arctic_silver', accentColor: '#FF9E2C', seatHeight: 0.45, chairConfig: 'task_midback', reclineAmount: 0.2, nightMode: false, scale: 0.96 }
        }
    },
    relatedAssets: ['standing_ergonomic_desk', 'dual_monitor_arm', 'rolling_file_pedestal', 'acoustic_office_pod'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup,
        makeRoundedBox, makeLatheProfile, makeTaperedTube, makeCurvedPatch, makeStrutBetween,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['graphite_mesh', 'arctic_silver', 'studio_terracotta'], 'graphite_mesh');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const seatHeight = clamp(options.seatHeight, 0.42, 0.50, 0.46);
    const chairConfig = pick(options.chairConfig, ['executive_full', 'task_midback', 'armless_studio'], 'executive_full');
    const reclineAmount = clamp(options.reclineAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.90, 1.10, 1.0);

    setAppliedOptions({ colorway, accentColor, seatHeight, chairConfig, reclineAmount, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const hasArmrests = chairConfig !== 'armless_studio';
    const hasHeadrest = chairConfig === 'executive_full';

    const PALETTES = {
        graphite_mesh: { fabric: '#39404A', cushion: '#2B313A', shell: '#252A32', metal: '#B8C4D0', caster: '#1E2229', glow: '#00E5FF' },
        arctic_silver: { fabric: '#C9D3DE', cushion: '#DCE3EC', shell: '#E7EDF4', metal: '#A8B6C4', caster: '#353C46', glow: '#2F6FD6' },
        studio_terracotta: { fabric: '#B85A42', cushion: '#9E4732', shell: '#333842', metal: '#C9B38C', caster: '#22262E', glow: '#FF9E2C' }
    };
    const pal = PALETTES[colorway] || PALETTES.graphite_mesh;
    const glowHex = resolveHex(accentColor, pal.glow);

    const seatHWorld = seatHeight * S;
    const seatThickVal = 0.072 * S;
    const housingHVal = 0.068 * S;
    const pistonTopYVal = seatHWorld - seatThickVal - housingHVal * 0.65;

    const L = strictLayout({
        S,
        seatH: seatHWorld,
        seatW: 0.49 * S,
        seatD: 0.47 * S,
        seatThick: seatThickVal,
        rBase: 0.30 * S,
        rCaster: 0.028 * S,
        rHub: 0.052 * S,
        rPistonOuter: 0.028 * S,
        rPistonInner: 0.017 * S,
        hubY: 0.125 * S,
        legTipY: 0.088 * S,
        pistonMidY: 0.255 * S,
        pistonTopY: pistonTopYVal,
        housingW: 0.20 * S,
        housingH: housingHVal,
        housingD: 0.24 * S,
        seatLocalTopY: seatHWorld - pistonTopYVal,
        armX: 0.275 * S,
        armLocalY: (seatHWorld - pistonTopYVal) + 0.205 * S,
        backW: 0.46 * S,
        backH: 0.56 * S,
        backPivotLocalY: 0.008 * S,
        backPivotLocalZ: -0.115 * S,
        reclineRad: reclineAmount * (24 * Math.PI / 180),
        smoothness: roleProfile.smoothness || 2.45
    });

    const matFabric = makeMat('mat_chair_fabric', 'primary_surface', {
        color: pal.fabric, roughness: 0.84, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matCushion = makeMat('mat_chair_cushion', 'cloth_accent', {
        color: pal.cushion, roughness: 0.76, metalness: 0.02, microKind: 'leather'
    });
    const matShell = makeMat('mat_chair_shell', 'secondary_trim', {
        color: pal.shell, roughness: 0.44, metalness: 0.06, microKind: 'rubber'
    });
    const matMetal = makeMat('mat_chair_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
    });
    const matCaster = makeMat('mat_chair_caster', 'secondary_trim', {
        color: pal.caster, roughness: 0.88, metalness: 0.02, microKind: 'rubber'
    });
    const matGlow = makeMat('mat_chair_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.22,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    const matDialDecal = makeCanvasDecal('mat_chair_lumbar_dial', (ctx, w, h) => {
        const cx = w * 0.5, cy = h * 0.5, r = w * 0.44;
        ctx.fillStyle = '#1E232B';
        ctx.beginPath();
        ctx.arc(cx, cy, r, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#B8C4D0';
        ctx.lineWidth = w * 0.04;
        ctx.beginPath();
        ctx.arc(cx, cy, r * 0.86, 0, Math.PI * 2);
        ctx.stroke();
        ctx.strokeStyle = glowHex;
        ctx.lineWidth = w * 0.032;
        ctx.beginPath();
        ctx.arc(cx, cy, r * 0.64, -Math.PI * 0.75, Math.PI * 0.35);
        ctx.stroke();
        ctx.fillStyle = '#EEF5FB';
        ctx.font = `700 ${Math.round(w * 0.15)}px sans-serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('ERGO', cx, cy - h * 0.05, w * 0.56);
        ctx.fillStyle = '#B8C4D0';
        ctx.font = `600 ${Math.round(w * 0.095)}px sans-serif`;
        ctx.fillText('TENSION', cx, cy + h * 0.14, w * 0.56);
    }, { size: 256, clipCircle: true, roughness: 0.32, metalness: 0.18 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.graphite_mesh;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_chair_fabric) matByName.mat_chair_fabric.color.set(p.fabric);
        if (matByName.mat_chair_cushion) matByName.mat_chair_cushion.color.set(p.cushion);
        if (matByName.mat_chair_shell) matByName.mat_chair_shell.color.set(p.shell);
        if (matByName.mat_chair_metal) matByName.mat_chair_metal.color.set(p.metal);
        if (matByName.mat_chair_caster) matByName.mat_chair_caster.color.set(p.caster);
        if (matByName.mat_chair_glow) {
            matByName.mat_chair_glow.color.set(g);
            setDayEmissive(matByName.mat_chair_glow, g, 0.22);
            setNightEmissive(matByName.mat_chair_glow, g, 1.45);
        }
    });

    // ---- 1. 5-Star Base, Twin-Wheel Casters & Pneumatic Gas Lift ----
    const hubGeo = makeLatheProfile([
        [0, 0.078 * S],
        [L.rHub * 0.86, 0.078 * S],
        [L.rHub, 0.105 * S],
        [L.rHub * 0.94, 0.142 * S],
        [L.rPistonOuter * 1.25, 0.165 * S],
        [0, 0.165 * S]
    ], 14);
    const baseHub = markNamedPart(makeMesh('chair_base_hub', hubGeo, matMetal));
    animGroup.add(baseHub);
    hubGeo.dispose();

    const outerCylGeo = makeLatheProfile([
        [0, 0.145 * S],
        [L.rPistonOuter, 0.145 * S],
        [L.rPistonOuter, L.pistonMidY],
        [L.rPistonOuter * 0.85, L.pistonMidY + 0.012 * S],
        [0, L.pistonMidY + 0.012 * S]
    ], 14);
    const gasOuter = markNamedPart(makeMesh('chair_gas_lift_outer', outerCylGeo, matShell));
    animGroup.add(gasOuter);
    outerCylGeo.dispose();

    const ringGeo = makeLatheProfile([
        [0, L.pistonMidY - 0.008 * S],
        [L.rPistonOuter * 1.14, L.pistonMidY - 0.008 * S],
        [L.rPistonOuter * 1.14, L.pistonMidY + 0.016 * S],
        [0, L.pistonMidY + 0.016 * S]
    ], 14);
    const gasRing = makeMesh('chair_gas_lift_ring', ringGeo, matMetal);
    animGroup.add(gasRing);
    ringGeo.dispose();

    const innerCylGeo = makeLatheProfile([
        [0, L.pistonMidY - 0.018 * S],
        [L.rPistonInner, L.pistonMidY - 0.018 * S],
        [L.rPistonInner, L.pistonTopY + 0.022 * S],
        [0, L.pistonTopY + 0.022 * S]
    ], 14);
    const gasInner = markNamedPart(makeMesh('chair_gas_lift_piston', innerCylGeo, matMetal));
    animGroup.add(gasInner);
    innerCylGeo.dispose();

    const wheelGeo = makeLatheProfile([
        [0, -0.024 * S],
        [L.rCaster * 0.78, -0.024 * S],
        [L.rCaster, -0.020 * S],
        [L.rCaster, -0.006 * S],
        [L.rCaster * 0.65, -0.004 * S],
        [L.rCaster * 0.65, 0.004 * S],
        [L.rCaster, 0.006 * S],
        [L.rCaster, 0.020 * S],
        [L.rCaster * 0.78, 0.024 * S],
        [0, 0.024 * S]
    ], 12);
    const tipCapGeo = makeLatheProfile([
        [0, -0.016 * S],
        [0.020 * S, -0.016 * S],
        [0.023 * S, 0.008 * S],
        [0.016 * S, 0.018 * S],
        [0, 0.018 * S]
    ], 10);

    for (let i = 0; i < 5; i++) {
        const ang = (i * 2 * Math.PI) / 5 + Math.PI / 5;
        const dx = Math.sin(ang), dz = Math.cos(ang);
        const tipX = dx * L.rBase, tipZ = dz * L.rBase;

        const legGeo = makeTaperedTube([
            [dx * 0.028 * S, L.hubY, dz * 0.028 * S],
            [tipX * 0.56, L.hubY - 0.014 * S, tipZ * 0.56],
            [tipX, L.legTipY, tipZ]
        ], [0.024 * S, 0.020 * S, 0.017 * S], 8, 8, { profile: 'rect', aspect: 0.72, squareness: 0.45, capEnds: true });
        const legMesh = makeMesh(`chair_spider_leg_${i + 1}`, bakeConvexEdgeHighlight(legGeo), matMetal);
        animGroup.add(legMesh);

        const tipCap = makeMesh(`chair_spider_tip_${i + 1}`, tipCapGeo, matMetal);
        tipCap.position.set(tipX, L.legTipY, tipZ);
        animGroup.add(tipCap);

        const wheel = makeMesh(`chair_caster_wheel_${i + 1}`, wheelGeo, matCaster);
        wheel.position.set(tipX, L.rCaster, tipZ);
        wheel.rotation.set(0, ang, Math.PI * 0.5);
        animGroup.add(wheel);

        const hood = makeMesh(`chair_caster_hood_${i + 1}`, makeRoundedBox(0.056 * S, 0.032 * S, 0.062 * S, 0.010 * S, 1, 2.5), matShell);
        hood.position.set(tipX, L.rCaster + 0.018 * S, tipZ);
        hood.rotation.y = ang;
        animGroup.add(hood);

        makeStrutBetween(`chair_caster_stem_${i + 1}`, [tipX, L.rCaster + 0.020 * S, tipZ], [tipX, L.legTipY, tipZ], 0.009 * S, matMetal, { parent: animGroup, embed: 0.010 * S });
    }
    wheelGeo.dispose();
    tipCapGeo.dispose();

    // ---- 2. Swivel Pivot, Tilt Mechanism, Height Lever & Sculpted Seat ----
    const swivelPivot = markNamedPart(mountPivotAtLocal('swivel_pivot', animGroup, [0, L.pistonTopY, 0], {
        role: 'chair_swivel', kind: 'rigid_pivot', order: 'YXZ', axes: ['y'], limitsDeg: { y: [-180, 180] }
    }));

    const tiltHousing = markNamedPart(makeMesh('chair_tilt_housing', bakeConvexEdgeHighlight(makeRoundedBox(L.housingW, L.housingH, L.housingD, 0.014 * S, 2, 2.5)), matShell));
    tiltHousing.position.set(0, 0.008 * S, -0.01 * S);
    swivelPivot.add(tiltHousing);

    const knobGeo = makeLatheProfile([
        [0, -0.056 * S],
        [0.024 * S, -0.056 * S],
        [0.028 * S, -0.036 * S],
        [0.022 * S, -0.012 * S],
        [0.016 * S, 0.014 * S],
        [0, 0.014 * S]
    ], 12);
    const tensionKnob = makeMesh('chair_tension_knob', knobGeo, matShell);
    tensionKnob.position.set(0, -0.012 * S, 0.068 * S);
    tensionKnob.rotation.x = 0.28;
    swivelPivot.add(tensionKnob);
    knobGeo.dispose();

    const statusLed = makeMesh('chair_status_led', makeRoundedBox(0.068 * S, 0.010 * S, 0.012 * S, 0.004 * S, 1, 2.6), matGlow, false);
    statusLed.position.set(0, 0.008 * S, L.housingD * 0.5 - 0.008 * S);
    swivelPivot.add(statusLed);

    const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', swivelPivot, [-L.housingW * 0.44, 0.002 * S, 0.025 * S], {
        role: 'height_lever', kind: 'rigid_pivot', order: 'XYZ', axes: ['z'], limitsDeg: { z: [-18, 18] }
    }));
    makeStrutBetween('chair_lever_rod', [0, 0, 0], [-0.145 * S, 0.008 * S, 0], 0.006 * S, matMetal, { parent: leverPivot, embed: 0.010 * S });
    const leverPaddle = makeMesh('chair_lever_paddle', makeRoundedBox(0.062 * S, 0.014 * S, 0.038 * S, 0.006 * S, 1, 2.5), matShell);
    leverPaddle.position.set(-0.165 * S, 0.008 * S, 0);
    leverPivot.add(leverPaddle);

    const seatPan = markNamedPart(makeMesh('chair_seat_pan', makeRoundedBox(L.seatW * 0.94, 0.032 * S, L.seatD * 0.92, 0.014 * S, 2, 2.5), matShell));
    seatPan.position.set(0, L.seatLocalTopY - L.seatThick - 0.002 * S, 0.015 * S);
    swivelPivot.add(seatPan);

    const seatCushion = markNamedPart(makeMesh('chair_seat_cushion', makeRoundedBox(L.seatW, L.seatThick, L.seatD, 0.030 * S, 3, 2.25), matCushion));
    seatCushion.position.set(0, L.seatLocalTopY - L.seatThick * 0.5, 0.018 * S);
    swivelPivot.add(seatCushion);

    const waterfallGeo = makeTaperedTube([
        [-L.seatW * 0.44, L.seatLocalTopY - L.seatThick * 0.52, 0.018 * S + L.seatD * 0.46],
        [0, L.seatLocalTopY - L.seatThick * 0.46, 0.018 * S + L.seatD * 0.49],
        [L.seatW * 0.44, L.seatLocalTopY - L.seatThick * 0.52, 0.018 * S + L.seatD * 0.46]
    ], [0.028 * S, 0.032 * S, 0.028 * S], 10, 10, { profile: 'round', capEnds: true });
    const seatWaterfall = makeMesh('chair_seat_waterfall', waterfallGeo, matCushion);
    swivelPivot.add(seatWaterfall);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const bolster = makeMesh(`chair_seat_bolster_${tag}`, makeRoundedBox(0.068 * S, 0.026 * S, L.seatD * 0.72, 0.012 * S, 2, 2.3), matFabric);
        bolster.position.set(sgn * (L.seatW * 0.41), L.seatLocalTopY - 0.006 * S, -0.01 * S);
        bolster.rotation.z = sgn * 0.14;
        swivelPivot.add(bolster);
    }

    // ---- 3. 4D Adjustable Armrests (Structure Knob) ----
    if (hasArmrests) {
        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            makeStrutBetween(`chair_arm_bracket_${tag}`, [sgn * (L.housingW * 0.42), 0.008 * S, -0.015 * S], [sgn * L.armX, 0.008 * S, -0.015 * S], 0.015 * S, matMetal, { parent: swivelPivot, embed: 0.014 * S });

            const postGeo = makeTaperedTube([
                [sgn * L.armX, 0.004 * S, -0.015 * S],
                [sgn * (L.armX + 0.018 * S), (L.armLocalY) * 0.48, -0.005 * S],
                [sgn * (L.armX + 0.018 * S), L.armLocalY - 0.012 * S, 0.012 * S]
            ], [0.018 * S, 0.016 * S, 0.015 * S], 8, 8, { profile: 'rect', aspect: 0.75, squareness: 0.45, capEnds: true });
            const armPost = markNamedPart(makeMesh(`chair_arm_post_${tag}`, bakeConvexEdgeHighlight(postGeo), matMetal));
            swivelPivot.add(armPost);

            const collar = makeMesh(`chair_arm_collar_${tag}`, makeRoundedBox(0.044 * S, 0.068 * S, 0.050 * S, 0.010 * S, 1, 2.5), matShell);
            collar.position.set(sgn * (L.armX + 0.018 * S), L.armLocalY * 0.56, 0.002 * S);
            swivelPivot.add(collar);

            const btn = makeMesh(`chair_arm_button_${tag}`, makeRoundedBox(0.012 * S, 0.022 * S, 0.024 * S, 0.004 * S, 1, 2.5), matMetal);
            btn.position.set(sgn * (L.armX + 0.040 * S), L.armLocalY * 0.56, 0.002 * S);
            swivelPivot.add(btn);

            const pad = markNamedPart(makeMesh(`chair_arm_pad_${tag}`, makeRoundedBox(0.088 * S, 0.028 * S, 0.255 * S, 0.012 * S, 2, 2.35), matShell));
            pad.position.set(sgn * (L.armX + 0.018 * S), L.armLocalY, 0.024 * S);
            swivelPivot.add(pad);
        }
    }

    // ---- 4. Articulated Backrest, Y-Wishbone Spine, Curved Mesh & Lumbar Dial ----
    const backrestPivot = markNamedPart(mountPivotAtLocal('backrest_pivot', swivelPivot, [0, L.backPivotLocalY, L.backPivotLocalZ], {
        role: 'backrest_recline', kind: 'rigid_pivot', order: 'XYZ', axes: ['x'],
        limitsDeg: { x: [-28, 4] }, defaultOpenRatio: reclineAmount
    }));
    const backrestOff = makeOffsetGroup(backrestPivot, 'backrest_recline_offset', { rot: [-L.reclineRad, 0, 0] });

    const spineGeo = makeTaperedTube([
        [0, 0, 0.012 * S],
        [0, 0.025 * S, -0.095 * S],
        [0, L.backH * 0.28, -0.125 * S],
        [0, L.backH * 0.58, -0.118 * S],
        [0, L.backH * 0.90, -0.105 * S]
    ], [0.028 * S, 0.026 * S, 0.024 * S, 0.020 * S, 0.016 * S], 12, 8, { profile: 'rect', aspect: 0.65, squareness: 0.48, capEnds: true });
    const backSpine = markNamedPart(makeMesh('chair_back_spine', bakeConvexEdgeHighlight(spineGeo), matMetal));
    backrestOff.add(backSpine);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const wishGeo = makeTaperedTube([
            [0, L.backH * 0.44, -0.120 * S],
            [sgn * L.backW * 0.22, L.backH * 0.68, -0.114 * S],
            [sgn * L.backW * 0.41, L.backH * 0.90, -0.082 * S]
        ], [0.016 * S, 0.014 * S, 0.013 * S], 8, 8, { profile: 'rect', aspect: 0.68, capEnds: true });
        backrestOff.add(makeMesh(`chair_back_wishbone_${tag}`, bakeConvexEdgeHighlight(wishGeo), matMetal));

        const railGeo = makeTaperedTube([
            [sgn * L.backW * 0.42, L.backH * 0.14, -0.056 * S],
            [sgn * L.backW * 0.46, L.backH * 0.46, -0.050 * S],
            [sgn * L.backW * 0.44, L.backH * 0.78, -0.062 * S],
            [sgn * L.backW * 0.36, L.backH * 0.98, -0.072 * S]
        ], [0.018 * S, 0.019 * S, 0.018 * S, 0.016 * S], 10, 8, { profile: 'round', capEnds: true });
        backrestOff.add(makeMesh(`chair_back_frame_${tag}`, railGeo, matShell));
    }

    const topRailGeo = makeTaperedTube([
        [-L.backW * 0.36, L.backH * 0.98, -0.072 * S],
        [0, L.backH * 1.02, -0.092 * S],
        [L.backW * 0.36, L.backH * 0.98, -0.072 * S]
    ], [0.016 * S, 0.018 * S, 0.016 * S], 10, 8, { profile: 'round', capEnds: true });
    backrestOff.add(makeMesh('chair_back_frame_top', topRailGeo, matShell));

    const botRailGeo = makeTaperedTube([
        [-L.backW * 0.42, L.backH * 0.14, -0.056 * S],
        [0, L.backH * 0.12, -0.092 * S],
        [L.backW * 0.42, L.backH * 0.14, -0.056 * S]
    ], [0.018 * S, 0.020 * S, 0.018 * S], 10, 8, { profile: 'round', capEnds: true });
    backrestOff.add(makeMesh('chair_back_frame_bot', botRailGeo, matShell));

    const meshBackGeo = makeCurvedPatch(L.backW * 0.86, L.backH * 0.84, 0.020 * S, -0.13, 0.05, { segX: 10, segY: 12, oval: 0.16 });
    const meshBack = markNamedPart(makeMesh('chair_back_mesh', meshBackGeo, matFabric));
    meshBack.position.set(0, L.backH * 0.56, -0.088 * S);
    backrestOff.add(meshBack);

    const lumbarPad = markNamedPart(makeMesh('chair_lumbar_pad', makeRoundedBox(L.backW * 0.72, 0.105 * S, 0.036 * S, 0.016 * S, 2, 2.3), matCushion));
    lumbarPad.position.set(0, L.backH * 0.30, -0.076 * S);
    backrestOff.add(lumbarPad);

    const lumbarBridge = makeMesh('chair_lumbar_housing', bakeConvexEdgeHighlight(makeRoundedBox(0.16 * S, 0.11 * S, 0.044 * S, 0.014 * S, 2, 2.5)), matShell);
    lumbarBridge.position.set(0, L.backH * 0.30, -0.122 * S);
    backrestOff.add(lumbarBridge);

    mountSurfaceDecal('chair_lumbar_dial_decal', lumbarBridge, matDialDecal, [0.072 * S, 0.072 * S], {
        face: '-z', shape: 'circle', surfaceOffset: 0.0045, parent: backrestOff
    });

    const lumbarLed = makeMesh('chair_lumbar_led', makeRoundedBox(0.056 * S, 0.010 * S, 0.010 * S, 0.004 * S, 1, 2.6), matGlow, false);
    lumbarLed.position.set(0, L.backH * 0.415, -0.126 * S);
    backrestOff.add(lumbarLed);

    // ---- 5. Articulated Headrest (Structure Knob) ----
    if (hasHeadrest) {
        const headrestPivot = markNamedPart(mountPivotAtLocal('headrest_pivot', backrestOff, [0, L.backH * 0.99, -0.095 * S], {
            role: 'headrest_tilt', kind: 'rigid_pivot', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-18, 18] }
        }));
        const hrStemGeo = makeTaperedTube([
            [0, -0.025 * S, 0],
            [0, 0.055 * S, -0.012 * S],
            [0, 0.120 * S, 0.016 * S]
        ], [0.016 * S, 0.014 * S, 0.014 * S], 8, 8, { profile: 'rect', aspect: 0.65, capEnds: true });
        headrestPivot.add(makeMesh('chair_headrest_stem', bakeConvexEdgeHighlight(hrStemGeo), matMetal));

        const hrShell = makeMesh('chair_headrest_shell', makeRoundedBox(0.24 * S, 0.105 * S, 0.028 * S, 0.012 * S, 2, 2.4), matShell);
        hrShell.position.set(0, 0.125 * S, 0.018 * S);
        hrShell.rotation.x = 0.12;
        headrestPivot.add(hrShell);

        const hrPad = markNamedPart(makeMesh('chair_headrest_pad', makeRoundedBox(0.265 * S, 0.122 * S, 0.054 * S, 0.022 * S, 2, 2.25), matCushion));
        hrPad.position.set(0, 0.125 * S, 0.044 * S);
        hrPad.rotation.x = 0.12;
        headrestPivot.add(hrPad);
    }

    // ---- 6. Sockets & Analytical Colliders ----
    addSocket('seat_point', swivelPivot, [0, L.seatLocalTopY, 0.02 * S], [0, 0, 0], {
        accepts: ['character_driver', 'character_rider', 'prop_small', 'pickup']
    });
    addSocket('back_hook', backrestOff, [0, L.backH * 0.92, -0.132 * S], [0, Math.PI, 0], {
        accepts: ['backpack', 'cape_gear', 'prop_small']
    });

    addAutoCollider([baseHub, gasOuter, gasInner], { name: 'col_chair_base', type: 'box', parentNode: animGroup, layer: 'prop' });
    addAutoCollider(swivelPivot, { name: 'col_chair_upper', type: 'box', parentNode: swivelPivot, layer: 'prop' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}