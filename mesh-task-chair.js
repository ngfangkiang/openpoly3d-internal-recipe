// Asset: mesh_task_chair | Pack: office_tech | OpenPoly3D V1.0 Recipe
// Archetype: ergonomic_furniture (seating_lounge) | Rig: hinge_mechanism
// Features: 5-star caster base, swivel synchro-tilt, S-curve mesh backrest, rear Y-spine, optional headrest

export const meta = {
    id: 'mesh_task_chair',
    name: 'Mesh Task Chair',
    pack: 'office_tech',
    archetype: 'ergonomic_furniture',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.42, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['seating', 'swivel_chair', 'ergonomic_recline', 'office_workstation'],
    sceneTags: ['chair', 'mesh_chair', 'task_chair', 'office', 'ergonomic', 'furniture', 'seating', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'graphite_chrome', options: ['graphite_chrome', 'arctic_sage', 'midnight_amber'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        seatHeight: { type: 'number', group: 'proportion', default: 0.46, min: 0.43, max: 0.51, step: 0.02 },
        hasHeadrest: { type: 'boolean', group: 'structure', default: true },
        reclineAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.25 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.90, max: 1.10, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Graphite Pro Task Chair',
            values: { colorway: 'graphite_chrome', accentColor: '', seatHeight: 0.46, hasHeadrest: true, reclineAmount: 0.0, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Studio Task',
            values: { colorway: 'arctic_sage', accentColor: '', seatHeight: 0.44, hasHeadrest: false, reclineAmount: 0.0, nightMode: false, scale: 0.90 }
        },
        grand_max: {
            label: 'Executive Reclined Max',
            values: { colorway: 'midnight_amber', accentColor: '', seatHeight: 0.50, hasHeadrest: true, reclineAmount: 1.0, nightMode: false, scale: 1.05 }
        },
        night_or_state: {
            label: 'Late Night Focus Mode',
            values: { colorway: 'midnight_amber', accentColor: '#00E5FF', seatHeight: 0.48, hasHeadrest: true, reclineAmount: 0.5, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Mid-Back Arctic Sage',
            values: { colorway: 'arctic_sage', accentColor: '#FF9E2C', seatHeight: 0.46, hasHeadrest: false, reclineAmount: 0.25, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['golden_artisan_desk', 'standing_workstation_desk', 'ergonomic_monitor_arm', 'mobile_file_pedestal'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube,
        makeCurvedPatch, makeStrutBetween, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['graphite_chrome', 'arctic_sage', 'midnight_amber'], 'graphite_chrome');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const seatHeight = clamp(options.seatHeight, 0.43, 0.51, 0.46);
    const hasHeadrest = options.hasHeadrest !== undefined ? Boolean(options.hasHeadrest) : true;
    const reclineAmount = clamp(options.reclineAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.90, 1.10, 1.0);

    setAppliedOptions({ colorway, accentColor, seatHeight, hasHeadrest, reclineAmount, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        graphite_chrome: {
            mesh: '#3E4550', frame: '#262B33', metal: '#C2CDD8',
            trim: '#323842', pad: '#2C313A', glow: '#00E5FF', badgeBg: '#1D2229', badgeInk: '#D6E0EA'
        },
        arctic_sage: {
            mesh: '#6E8F85', frame: '#E4E9EE', metal: '#B8C4D0',
            trim: '#4F6660', pad: '#D0D8DF', glow: '#56E5B8', badgeBg: '#2D3A36', badgeInk: '#E8F4F0'
        },
        midnight_amber: {
            mesh: '#2A3140', frame: '#1B202A', metal: '#D4A24C',
            trim: '#3B4252', pad: '#232834', glow: '#FF9E2C', badgeBg: '#181C24', badgeInk: '#FFD28A'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.graphite_chrome;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        seatTopY: seatHeight * S,
        rWheel: 0.028 * S,
        wheelW: 0.044 * S,
        casterStemH: 0.036 * S,
        hubY: 0.115 * S,
        rHub: 0.054 * S,
        baseR: 0.305 * S,
        rCylOuter: 0.028 * S,
        rCylInner: 0.017 * S,
        mechH: 0.072 * S,
        mechW: 0.21 * S,
        mechD: 0.23 * S,
        seatW: 0.50 * S,
        seatD: 0.47 * S,
        seatThick: 0.062 * S,
        armX: 0.295 * S,
        armLiftH: 0.21 * S,
        armPadW: 0.088 * S,
        armPadH: 0.028 * S,
        armPadD: 0.245 * S,
        backW: 0.47 * S,
        backH: 0.54 * S,
        reclinePivotY: seatHeight * S - 0.068 * S,
        reclinePivotZ: -0.155 * S,
        headW: 0.27 * S,
        headH: 0.135 * S,
        headLiftY: 0.105 * S,
        smooth: roleProfile.smoothness || 2.45
    });

    const mechCenterY = L.seatTopY - L.seatThick - L.mechH * 0.5 + 0.012 * S;
    const cylTopY = mechCenterY - L.mechH * 0.35;
    const casterAxleY = L.rWheel;
    const casterTopY = casterAxleY + L.rWheel + L.casterStemH * 0.5;

    const matMesh = makeMat('mat_chair_mesh', 'cloth_accent', {
        color: pal.mesh, roughness: 0.86, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matFrame = makeMat('mat_chair_frame', 'primary_surface', {
        color: pal.frame, roughness: 0.48, metalness: 0.06, microKind: 'rubber'
    });
    const matMetal = makeMat('mat_chair_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
    });
    const matTrim = makeMat('mat_chair_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.78, metalness: 0.02, microKind: 'rubber'
    });
    const matGlow = makeMat('mat_chair_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.18,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.18,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    const decalBadge = makeCanvasDecal('decal_chair_spine_badge', (ctx, w, h) => {
        ctx.fillStyle = pal.badgeBg;
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = pal.badgeInk;
        ctx.lineWidth = Math.max(4, w * 0.025);
        ctx.strokeRect(12, 12, w - 24, h - 24);
        ctx.fillStyle = pal.badgeInk;
        ctx.font = `bold ${Math.round(h * 0.34)}px sans-serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('ERGO-PRO', w * 0.5, h * 0.40, w * 0.82);
        ctx.font = `600 ${Math.round(h * 0.19)}px monospace`;
        ctx.fillStyle = glowHex;
        ctx.fillText('SYNCHRO TILT · MESH', w * 0.5, h * 0.72, w * 0.84);
    }, { width: 256, height: 128, roughness: 0.35, metalness: 0.15, transparent: false });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.graphite_chrome;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_chair_mesh) matByName.mat_chair_mesh.color.set(p.mesh);
        if (matByName.mat_chair_frame) matByName.mat_chair_frame.color.set(p.frame);
        if (matByName.mat_chair_metal) matByName.mat_chair_metal.color.set(p.metal);
        if (matByName.mat_chair_trim) matByName.mat_chair_trim.color.set(p.trim);
        if (matByName.mat_chair_glow) {
            matByName.mat_chair_glow.color.set(g);
            setDayEmissive(matByName.mat_chair_glow, g, 0.18);
            setNightEmissive(matByName.mat_chair_glow, g, 1.45);
        }
    });

    // ---- 1. Five-Star Caster Base & Pneumatic Gas Lift (animGroup) ----
    const hubGeo = makeLatheProfile([
        [0, L.hubY - 0.028 * S],
        [L.rHub * 0.78, L.hubY - 0.028 * S],
        [L.rHub, L.hubY - 0.008 * S],
        [L.rHub * 0.94, L.hubY + 0.028 * S],
        [L.rCylOuter * 1.15, L.hubY + 0.042 * S],
        [0, L.hubY + 0.042 * S]
    ], 14);
    const baseHub = markNamedPart(makeMesh('chair_base_hub', bakeConvexEdgeHighlight(hubGeo), matMetal));
    animGroup.add(baseHub);
    hubGeo.dispose();

    const wheelGeo = makeLatheProfile([
        [0, -L.wheelW * 0.5],
        [L.rWheel * 0.72, -L.wheelW * 0.5],
        [L.rWheel, -L.wheelW * 0.42],
        [L.rWheel, -L.wheelW * 0.12],
        [L.rWheel * 0.78, -L.wheelW * 0.08],
        [L.rWheel * 0.78, L.wheelW * 0.08],
        [L.rWheel, L.wheelW * 0.12],
        [L.rWheel, L.wheelW * 0.42],
        [L.rWheel * 0.72, L.wheelW * 0.5],
        [0, L.wheelW * 0.5]
    ], 14);
    const hoodGeo = makeRoundedBox(L.wheelW + 0.012 * S, L.rWheel * 1.15, L.rWheel * 2.15, 0.008 * S, 2, L.smooth);
    const stemGeo = makeLatheProfile([
        [0, 0], [0.012 * S, 0], [0.014 * S, L.casterStemH], [0, L.casterStemH]
    ], 10);

    for (let i = 0; i < 5; i++) {
        const ang = (i * Math.PI * 2) / 5 + Math.PI / 5;
        const dirX = Math.sin(ang);
        const dirZ = Math.cos(ang);
        const tipX = dirX * L.baseR;
        const tipZ = dirZ * L.baseR;

        const legPts = [
            [dirX * L.rHub * 0.55, L.hubY + 0.004 * S, dirZ * L.rHub * 0.55],
            [dirX * L.baseR * 0.45, L.hubY + 0.002 * S, dirZ * L.baseR * 0.45],
            [dirX * L.baseR * 0.84, casterTopY + 0.022 * S, dirZ * L.baseR * 0.84],
            [tipX, casterTopY + 0.008 * S, tipZ]
        ];
        const legGeo = makeTaperedTube(legPts, [0.026 * S, 0.023 * S, 0.019 * S, 0.018 * S], 10, 8, {
            profile: 'd_trim', aspect: 0.78, normalHint: [0, 1, 0]
        });
        const legMesh = makeMesh(`chair_base_leg_${i + 1}`, bakeConvexEdgeHighlight(legGeo), matMetal);
        animGroup.add(legMesh);
        legGeo.dispose();

        const casterStem = makeMesh(`chair_caster_stem_${i + 1}`, stemGeo, matFrame);
        casterStem.position.set(tipX, casterAxleY + L.rWheel * 0.65, tipZ);
        const casterHood = makeMesh(`chair_caster_hood_${i + 1}`, hoodGeo, matFrame);
        casterHood.position.set(tipX, casterAxleY + L.rWheel * 0.35, tipZ);
        casterHood.rotation.y = ang;
        const casterWheel = makeMesh(`chair_caster_wheel_${i + 1}`, wheelGeo, matTrim);
        casterWheel.position.set(tipX, casterAxleY, tipZ);
        casterWheel.rotation.order = 'YXZ';
        casterWheel.rotation.y = ang;
        casterWheel.rotation.z = Math.PI * 0.5;
        animGroup.add(casterStem, casterHood, casterWheel);
    }
    wheelGeo.dispose();
    hoodGeo.dispose();
    stemGeo.dispose();

    const sleeveBotY = L.hubY - 0.012 * S;
    const sleeveTopY = sleeveBotY + (cylTopY - sleeveBotY) * 0.56;
    const cylOuterGeo = makeLatheProfile([
        [0, sleeveBotY], [L.rCylOuter, sleeveBotY], [L.rCylOuter, sleeveTopY],
        [L.rCylOuter * 0.85, sleeveTopY + 0.008 * S], [0, sleeveTopY + 0.008 * S]
    ], 14);
    const cylOuter = markNamedPart(makeMesh('chair_gas_lift_sleeve', cylOuterGeo, matFrame));
    const cylRodGeo = makeLatheProfile([
        [0, sleeveTopY - 0.018 * S], [L.rCylInner, sleeveTopY - 0.018 * S],
        [L.rCylInner, cylTopY + 0.028 * S], [0, cylTopY + 0.028 * S]
    ], 12);
    const cylRod = makeMesh('chair_gas_lift_piston', cylRodGeo, matMetal);
    animGroup.add(cylOuter, cylRod);
    cylOuterGeo.dispose();
    cylRodGeo.dispose();

    // ---- 2. Swivel Pivot, Synchro-Tilt Mechanism, Seat & Armrests ----
    const swivelPivot = markNamedPart(mountPivotAtLocal('swivel_pivot', animGroup, [0, mechCenterY, 0], {
        role: 'chair_swivel', kind: 'rigid_pivot', order: 'YXZ',
        axes: ['y'], limitsDeg: { y: [-180, 180] }
    }));

    const mechBox = markNamedPart(makeMesh('chair_tilt_mechanism', bakeConvexEdgeHighlight(makeRoundedBox(L.mechW, L.mechH, L.mechD, 0.016 * S, 2, L.smooth)), matFrame));
    swivelPivot.add(mechBox);

    const rKnob = 0.028 * S;
    const knobGeo = makeLatheProfile([
        [0, 0], [rKnob * 0.72, 0], [rKnob * 0.72, 0.032 * S],
        [rKnob, 0.040 * S], [rKnob, 0.088 * S], [rKnob * 0.82, 0.096 * S], [0, 0.096 * S]
    ], 12);
    const tensionKnob = makeMesh('chair_tension_knob', knobGeo, matTrim);
    tensionKnob.position.set(0, -L.mechH * 0.35, L.mechD * 0.38);
    tensionKnob.rotation.x = Math.PI * 0.62;
    const knobLedGeo = makeLatheProfile([
        [0, 0.034 * S], [rKnob * 0.92, 0.034 * S], [rKnob * 0.92, 0.044 * S], [0, 0.044 * S]
    ], 12);
    const knobLed = makeMesh('chair_tension_led_ring', knobLedGeo, matGlow, false);
    knobLed.position.copy(tensionKnob.position);
    knobLed.rotation.copy(tensionKnob.rotation);
    swivelPivot.add(tensionKnob, knobLed);
    knobGeo.dispose();
    knobLedGeo.dispose();

    // Pneumatic height control lever (hinge_mechanism)
    const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', swivelPivot, [-L.mechW * 0.45, -0.008 * S, 0.02 * S], {
        role: 'height_lever', kind: 'rigid_pivot', order: 'XYZ',
        axes: ['z'], limitsDeg: { z: [-18, 18] }
    }));
    makeStrutBetween('chair_lever_rod', [0.015 * S, 0, 0], [-0.14 * S, -0.012 * S, 0.01 * S], 0.0065 * S, matMetal, { parent: leverPivot, embed: 0.010 * S });
    const leverPaddle = makeMesh('chair_lever_paddle', makeRoundedBox(0.056 * S, 0.014 * S, 0.036 * S, 0.006 * S, 2, L.smooth), matTrim);
    leverPaddle.position.set(-0.155 * S, -0.012 * S, 0.01 * S);
    leverPivot.add(leverPaddle);

    // Seat frame, recessed pan, woven mesh cushion & waterfall front bolster
    const seatLocalY = L.seatTopY - mechCenterY;
    const seatShell = markNamedPart(makeMesh('chair_seat_frame', makeRecessedPanel(
        L.seatW, L.seatThick, L.seatD, 0.034 * S, L.seatThick * 0.56, 0.014 * S, { upAxis: '+y' }
    ), matFrame));
    seatShell.position.set(0, seatLocalY - L.seatThick * 0.5, 0.02 * S);
    swivelPivot.add(seatShell);

    const seatMeshCushion = markNamedPart(makeMesh('chair_seat_mesh_cushion', makeRoundedBox(
        L.seatW - 0.052 * S, 0.044 * S, L.seatD - 0.052 * S, 0.020 * S, 3, 2.2
    ), matMesh));
    seatMeshCushion.position.set(0, seatLocalY - 0.020 * S, 0.02 * S);
    swivelPivot.add(seatMeshCushion);

    const waterfallPts = [
        [-L.seatW * 0.45, seatLocalY - 0.026 * S, L.seatD * 0.5 + 0.012 * S],
        [-L.seatW * 0.22, seatLocalY - 0.018 * S, L.seatD * 0.5 + 0.022 * S],
        [L.seatW * 0.22, seatLocalY - 0.018 * S, L.seatD * 0.5 + 0.022 * S],
        [L.seatW * 0.45, seatLocalY - 0.026 * S, L.seatD * 0.5 + 0.012 * S]
    ];
    const waterfallGeo = makeTaperedTube(waterfallPts, [0.020 * S, 0.025 * S, 0.025 * S, 0.020 * S], 12, 10);
    const waterfallMesh = makeMesh('chair_seat_waterfall_bolster', waterfallGeo, matMesh);
    swivelPivot.add(waterfallMesh);
    waterfallGeo.dispose();

    // T-Armrests (Left +X & Right -X)
    for (const sgn of [1, -1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const armPts = [
            [sgn * (L.mechW * 0.38), -0.004 * S, -0.02 * S],
            [sgn * (L.seatW * 0.5 + 0.015 * S), -0.004 * S, -0.01 * S],
            [sgn * L.armX, 0.045 * S, -0.005 * S],
            [sgn * L.armX, seatLocalY + L.armLiftH - 0.045 * S, 0.01 * S]
        ];
        const armBracketGeo = makeTaperedTube(armPts, [0.022 * S, 0.020 * S, 0.018 * S, 0.017 * S], 12, 8, {
            profile: 'rect', aspect: 1.35, normalHint: [0, 0, 1]
        });
        const armBracket = markNamedPart(makeMesh(`chair_arm_bracket_${tag}`, bakeConvexEdgeHighlight(armBracketGeo), matMetal));
        const armSleeve = makeMesh(`chair_arm_sleeve_${tag}`, makeRoundedBox(0.044 * S, 0.11 * S, 0.052 * S, 0.010 * S, 2, L.smooth), matFrame);
        armSleeve.position.set(sgn * L.armX, seatLocalY + L.armLiftH - 0.072 * S, 0.01 * S);
        const armTrigger = makeMesh(`chair_arm_trigger_${tag}`, makeRoundedBox(0.012 * S, 0.032 * S, 0.022 * S, 0.004 * S, 1, 2.5), matMetal);
        armTrigger.position.set(sgn * (L.armX + 0.022 * S), seatLocalY + L.armLiftH - 0.040 * S, 0.01 * S);
        const armPad = markNamedPart(makeMesh(`chair_armpad_${tag}`, makeRoundedBox(L.armPadW, L.armPadH, L.armPadD, 0.014 * S, 2, 2.3), matTrim));
        armPad.position.set(sgn * L.armX, seatLocalY + L.armLiftH, 0.028 * S);
        swivelPivot.add(armBracket, armSleeve, armTrigger, armPad);
        armBracketGeo.dispose();
    }

    // ---- 3. Reclining Backrest Pivot, Rear Y-Spine, Mesh Frame & Headrest ----
    const backrestPivot = markNamedPart(mountPivotAtLocal('backrest_pivot', swivelPivot, [0, L.reclinePivotY - mechCenterY, L.reclinePivotZ], {
        role: 'backrest_recline', kind: 'rigid_pivot', order: 'XYZ',
        axes: ['x'], limitsDeg: { x: [-28, 6] }, defaultOpenRatio: reclineAmount
    }));
    const backrestOff = makeOffsetGroup(backrestPivot, 'backrest_recline_offset', { rot: [-reclineAmount * 0.42, 0, 0] });

    // Die-cast aluminum Y-spine (hero BACK 3/4 focal architecture)
    const spineTrunkPts = [
        [0, 0.004 * S, 0.035 * S],
        [0, 0.025 * S, -0.075 * S],
        [0, 0.16 * S, -0.118 * S],
        [0, 0.34 * S, -0.105 * S]
    ];
    const spineTrunkGeo = makeTaperedTube(spineTrunkPts, [0.034 * S, 0.030 * S, 0.028 * S, 0.026 * S], 12, 8, {
        profile: 'd_trim', aspect: 0.72, normalHint: [0, 0, -1]
    });
    const spineTrunk = markNamedPart(makeMesh('chair_rear_spine_trunk', bakeConvexEdgeHighlight(spineTrunkGeo), matMetal));
    backrestOff.add(spineTrunk);
    spineTrunkGeo.dispose();

    for (const sgn of [1, -1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const yArmPts = [
            [sgn * 0.012 * S, 0.32 * S, -0.106 * S],
            [sgn * (L.backW * 0.24), 0.44 * S, -0.112 * S],
            [sgn * (L.backW * 0.44), 0.54 * S, -0.095 * S]
        ];
        const yArmGeo = makeTaperedTube(yArmPts, [0.022 * S, 0.018 * S, 0.015 * S], 10, 8, {
            profile: 'd_trim', aspect: 0.75, normalHint: [0, 0, -1]
        });
        const yArmMesh = makeMesh(`chair_rear_spine_arm_${tag}`, bakeConvexEdgeHighlight(yArmGeo), matMetal);
        backrestOff.add(yArmMesh);
        yArmGeo.dispose();
    }

    // Rear spine emblem plate + decal + localized night LED accent
    const badgePlate = markNamedPart(makeMesh('chair_rear_badge_plate', makeRoundedBox(0.115 * S, 0.058 * S, 0.018 * S, 0.006 * S, 2, L.smooth), matFrame));
    badgePlate.position.set(0, 0.335 * S, -0.128 * S);
    backrestOff.add(badgePlate);
    mountSurfaceDecal('decal_rear_badge', badgePlate, decalBadge, [0.096 * S, 0.044 * S], {
        face: '-z', surfaceOffset: 0.0045, conformToSurface: 'auto', parent: backrestOff
    });
    const spineLed = makeMesh('chair_rear_status_led', makeRoundedBox(0.068 * S, 0.009 * S, 0.010 * S, 0.003 * S, 1, 2.5), matGlow, false);
    spineLed.position.set(0, 0.292 * S, -0.130 * S);
    backrestOff.add(spineLed);

    // S-curved ergonomic perimeter backrest frame
    const backBaseY = 0.125 * S;
    const backTopY = backBaseY + L.backH;
    for (const sgn of [1, -1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const railPts = [
            [sgn * (L.backW * 0.42), backBaseY, -0.072 * S],
            [sgn * (L.backW * 0.49), backBaseY + L.backH * 0.28, -0.052 * S],
            [sgn * (L.backW * 0.48), backBaseY + L.backH * 0.65, -0.078 * S],
            [sgn * (L.backW * 0.44), backTopY - 0.025 * S, -0.088 * S]
        ];
        const railGeo = makeTaperedTube(railPts, [0.020 * S, 0.022 * S, 0.021 * S, 0.019 * S], 14, 10);
        const railMesh = markNamedPart(makeMesh(`chair_back_rail_${tag}`, railGeo, matFrame));
        backrestOff.add(railMesh);
        railGeo.dispose();
    }

    const topArchPts = [
        [-L.backW * 0.45, backTopY - 0.026 * S, -0.088 * S],
        [-L.backW * 0.22, backTopY + 0.010 * S, -0.096 * S],
        [L.backW * 0.22, backTopY + 0.010 * S, -0.096 * S],
        [L.backW * 0.45, backTopY - 0.026 * S, -0.088 * S]
    ];
    const topArchGeo = makeTaperedTube(topArchPts, [0.019 * S, 0.022 * S, 0.022 * S, 0.019 * S], 12, 10);
    const topArch = makeMesh('chair_back_top_arch', topArchGeo, matFrame);

    const botArchPts = [
        [-L.backW * 0.43, backBaseY, -0.072 * S],
        [-L.backW * 0.18, backBaseY - 0.008 * S, -0.082 * S],
        [L.backW * 0.18, backBaseY - 0.008 * S, -0.082 * S],
        [L.backW * 0.43, backBaseY, -0.072 * S]
    ];
    const botArchGeo = makeTaperedTube(botArchPts, [0.020 * S, 0.022 * S, 0.022 * S, 0.020 * S], 12, 10);
    const botArch = makeMesh('chair_back_bottom_bar', botArchGeo, matFrame);
    backrestOff.add(topArch, botArch);
    topArchGeo.dispose();
    botArchGeo.dispose();

    // Breathable curved mesh backrest panel
    const backMeshGeo = makeCurvedPatch(L.backW - 0.042 * S, L.backH - 0.026 * S, 0.018 * S, 0.32, -0.14, {
        segX: 12, segY: 14, oval: 0.14
    });
    const backMeshPanel = markNamedPart(makeMesh('chair_back_mesh_panel', backMeshGeo, matMesh));
    backMeshPanel.position.set(0, backBaseY + L.backH * 0.50, -0.074 * S);
    backrestOff.add(backMeshPanel);
    backMeshGeo.dispose();

    // Adjustable lumbar support pad + side grip clips
    const lumbarGeo = makeCurvedPatch(L.backW * 0.80, 0.095 * S, 0.024 * S, 0.34, 0.08, {
        segX: 10, segY: 6, oval: 0.10
    });
    const lumbarPad = markNamedPart(makeMesh('chair_lumbar_support', lumbarGeo, matTrim));
    lumbarPad.position.set(0, backBaseY + L.backH * 0.28, -0.094 * S);
    backrestOff.add(lumbarPad);
    lumbarGeo.dispose();

    for (const sgn of [1, -1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const clip = makeMesh(`chair_lumbar_clip_${tag}`, makeRoundedBox(0.036 * S, 0.052 * S, 0.038 * S, 0.008 * S, 2, L.smooth), matMetal);
        clip.position.set(sgn * (L.backW * 0.45), backBaseY + L.backH * 0.28, -0.068 * S);
        backrestOff.add(clip);
    }

    // Optional articulated headrest (structure knob)
    if (hasHeadrest) {
        const headrestPivot = markNamedPart(mountPivotAtLocal('headrest_pivot', backrestOff, [0, backTopY + 0.005 * S, -0.095 * S], {
            role: 'headrest_tilt', kind: 'rigid_pivot', order: 'XYZ',
            axes: ['x'], limitsDeg: { x: [-20, 20] }
        }));
        for (const sgn of [1, -1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            makeStrutBetween(
                `chair_headrest_strut_${tag}`,
                [sgn * 0.052 * S, -0.014 * S, 0.002 * S],
                [sgn * 0.056 * S, L.headLiftY, 0.022 * S],
                0.011 * S, matMetal, { parent: headrestPivot, embed: 0.012 * S }
            );
        }
        const headFrame = makeMesh('chair_headrest_frame', makeRoundedBox(L.headW + 0.018 * S, L.headH + 0.014 * S, 0.036 * S, 0.016 * S, 2, L.smooth), matFrame);
        headFrame.position.set(0, L.headLiftY + 0.020 * S, 0.022 * S);
        headFrame.rotation.x = 0.16;
        const headCushion = markNamedPart(makeMesh('chair_headrest_mesh', makeRoundedBox(L.headW, L.headH, 0.044 * S, 0.022 * S, 3, 2.2), matMesh));
        headCushion.position.set(0, L.headLiftY + 0.020 * S, 0.034 * S);
        headCushion.rotation.x = 0.16;
        headrestPivot.add(headFrame, headCushion);
    }

    // ---- 4. Sockets & Analytical Colliders ----
    addSocket('seat_point', swivelPivot, [0, seatLocalY, 0.02 * S], [0, 0, 0], {
        accepts: ['character_rider', 'prop_small', 'pickup']
    });
    addSocket('top_stack', swivelPivot, [0, seatLocalY + 0.004 * S, 0.02 * S], [0, 0, 0], {
        accepts: ['prop_small', 'pickup']
    });

    addAutoCollider([baseHub, cylOuter], { name: 'col_chair_base', type: 'box', parentNode: animGroup, layer: 'prop', pad: 0.02 * S });
    addAutoCollider([seatShell, seatMeshCushion], { name: 'col_chair_seat', type: 'box', parentNode: swivelPivot, layer: 'prop' });
    addAutoCollider(backrestOff, { name: 'col_chair_backrest', type: 'box', parentNode: backrestOff, layer: 'prop' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}