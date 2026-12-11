// Asset: vintage_barbershop_chair | Pack: retail_shop | OpenPoly3D V1.0 Recipe
// Archetype: ergonomic_furniture | Rig: hinge_mechanism | Pivot: bottom-center

export const meta = {
    id: 'vintage_barbershop_chair',
    name: 'Vintage Barbershop Chair',
    pack: 'retail_shop',
    archetype: 'ergonomic_furniture',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.68, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['seating', 'recline_chair', 'hydraulic_lift', 'swivel_chair'],
    sceneTags: ['chair', 'barbershop', 'vintage', 'furniture', 'leather', 'chrome', 'salon', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'oxblood_chrome', options: ['oxblood_chrome', 'emerald_brass', 'saddle_copper'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        seatWidth: { type: 'number', group: 'proportion', default: 0.56, min: 0.48, max: 0.64, step: 0.04 },
        hasHeadrestAndCalfPad: { type: 'boolean', group: 'structure', default: true },
        reclineAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Oxblood & Chrome Classic',
            values: { colorway: 'oxblood_chrome', accentColor: '', seatWidth: 0.56, hasHeadrestAndCalfPad: true, reclineAmount: 0.0, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Trim Chair',
            values: { colorway: 'saddle_copper', accentColor: '', seatWidth: 0.48, hasHeadrestAndCalfPad: false, reclineAmount: 0.0, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Grand Shave Recline',
            values: { colorway: 'emerald_brass', accentColor: '', seatWidth: 0.64, hasHeadrestAndCalfPad: true, reclineAmount: 0.8, nightMode: false, scale: 1.15 }
        },
        night_or_state: {
            label: 'After-Hours Lounge',
            values: { colorway: 'oxblood_chrome', accentColor: '#FF9E2C', seatWidth: 0.52, hasHeadrestAndCalfPad: true, reclineAmount: 0.4, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Open-Back Salon Cut',
            values: { colorway: 'emerald_brass', accentColor: '#00E5FF', seatWidth: 0.60, hasHeadrestAndCalfPad: false, reclineAmount: 0.6, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['vintage_barber_pole', 'barbershop_mirror_station', 'vintage_rolling_trolley', 'classic_leather_waiting_bench'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeBeveledExtrude, makeTaperedTube, makeStrutBetween,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['oxblood_chrome', 'emerald_brass', 'saddle_copper'], 'oxblood_chrome');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const seatWidth = clamp(options.seatWidth, 0.48, 0.64, 0.56);
    const hasHeadrestAndCalfPad = options.hasHeadrestAndCalfPad !== undefined ? Boolean(options.hasHeadrestAndCalfPad) : true;
    const reclineAmount = clamp(options.reclineAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, seatWidth, hasHeadrestAndCalfPad, reclineAmount, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        oxblood_chrome: {
            leather: '#7B1F28', tuft: '#58141C', enamel: '#EFE6D5',
            metal: '#C4D0DA', iron: '#2C313A', rubber: '#22252B',
            crestAccent: '#D4A24C', glow: '#FF9E2C'
        },
        emerald_brass: {
            leather: '#1F5442', tuft: '#14392C', enamel: '#F3EBD8',
            metal: '#D4A24C', iron: '#2B2622', rubber: '#202226',
            crestAccent: '#E8C574', glow: '#FFD166'
        },
        saddle_copper: {
            leather: '#7E4725', tuft: '#593017', enamel: '#E4DACB',
            metal: '#C77D54', iron: '#292C33', rubber: '#23252A',
            crestAccent: '#D9AE6C', glow: '#FF8C42'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.oxblood_chrome;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        seatW: seatWidth * S,
        seatD: 0.52 * S,
        seatY: 0.50 * S,
        cushionH: 0.115 * S,
        seatPanH: 0.058 * S,
        seatBaseY: 0.327 * S,
        rBase: 0.33 * S,
        baseH: 0.082 * S,
        rColumn: 0.082 * S,
        rPiston: 0.044 * S,
        backW: seatWidth * 0.90 * S,
        backH: 0.50 * S,
        backThick: 0.105 * S,
        backHingeY: 0.465 * S,
        backHingeZ: -0.228 * S,
        armY: 0.695 * S,
        armX: (seatWidth * 0.5 + 0.045) * S,
        armD: 0.45 * S,
        calfHingeY: 0.415 * S,
        calfHingeZ: 0.245 * S,
        footrestZ: 0.49 * S,
        footrestY: 0.145 * S,
        headrestStroke: 0.13 * S,
        smoothness: Math.max(2.15, Math.min(2.55, roleProfile.smoothness || 2.3))
    });

    const matLeather = makeMat('mat_chair_leather', 'primary_surface', {
        color: pal.leather, roughness: 0.72, metalness: 0.04, microKind: 'leather', weathering: 'subtle'
    });
    const matTuft = makeMat('mat_chair_tuft', 'cloth_accent', {
        color: pal.tuft, roughness: 0.78, metalness: 0.02, microKind: 'leather'
    });
    const matEnamel = makeMat('mat_chair_enamel', 'secondary_trim', {
        color: pal.enamel, roughness: 0.34, metalness: 0.08, clearcoat: 0.35, clearcoatRoughness: 0.22
    });
    const matChrome = makeMat('mat_chair_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92
    });
    const matIron = makeMat('mat_chair_iron', 'metal_hardware', {
        color: pal.iron, roughness: 0.50, metalness: 0.48, hdrMetalness: 0.78, microKind: 'metal'
    });
    const matRubber = makeMat('mat_chair_rubber', 'secondary_trim', {
        color: pal.rubber, roughness: 0.88, metalness: 0.02, microKind: 'rubber'
    });
    const matGlow = makeMat('mat_chair_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.16,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.16,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    const matCrestDecal = makeCanvasDecal('mat_barber_crest', (ctx, w, h) => {
        const cx = w * 0.5, cy = h * 0.5, r = w * 0.46;
        ctx.fillStyle = '#1E222A';
        ctx.beginPath();
        ctx.arc(cx, cy, r, 0, Math.PI * 2);
        ctx.fill();

        ctx.strokeStyle = pal.crestAccent;
        ctx.lineWidth = w * 0.032;
        ctx.beginPath();
        ctx.arc(cx, cy, r * 0.91, 0, Math.PI * 2);
        ctx.stroke();

        ctx.strokeStyle = '#EFE6D5';
        ctx.lineWidth = w * 0.012;
        ctx.beginPath();
        ctx.arc(cx, cy, r * 0.80, 0, Math.PI * 2);
        ctx.stroke();

        ctx.save();
        ctx.beginPath();
        ctx.arc(cx, cy, r * 0.44, 0, Math.PI * 2);
        ctx.clip();
        ctx.fillStyle = '#F6F1E7';
        ctx.fillRect(cx - r * 0.5, cy - r * 0.5, r, r);
        ctx.translate(cx, cy);
        ctx.rotate(-0.48);
        const stripeColors = ['#C93B4B', '#2F6FD6'];
        for (let i = -4; i <= 4; i++) {
            ctx.fillStyle = stripeColors[((i % 2) + 2) % 2];
            ctx.fillRect(-r, i * w * 0.085, r * 2, w * 0.036);
        }
        ctx.restore();

        ctx.strokeStyle = pal.crestAccent;
        ctx.lineWidth = w * 0.02;
        ctx.beginPath();
        ctx.arc(cx, cy, r * 0.44, 0, Math.PI * 2);
        ctx.stroke();

        ctx.fillStyle = '#EFE6D5';
        ctx.font = `bold ${Math.round(w * 0.085)}px serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('ROYAL BARBER', cx, cy - r * 0.61, w * 0.62);
        ctx.fillStyle = pal.crestAccent;
        ctx.font = `bold ${Math.round(w * 0.075)}px serif`;
        ctx.fillText('EST. 1924', cx, cy + r * 0.62, w * 0.48);
    }, { size: 512, clipCircle: true, roughness: 0.34, metalness: 0.25 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.oxblood_chrome;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_chair_leather) matByName.mat_chair_leather.color.set(p.leather);
        if (matByName.mat_chair_tuft) matByName.mat_chair_tuft.color.set(p.tuft);
        if (matByName.mat_chair_enamel) matByName.mat_chair_enamel.color.set(p.enamel);
        if (matByName.mat_chair_metal) matByName.mat_chair_metal.color.set(p.metal);
        if (matByName.mat_chair_iron) matByName.mat_chair_iron.color.set(p.iron);
        if (matByName.mat_chair_glow) {
            matByName.mat_chair_glow.color.set(g);
            setDayEmissive(matByName.mat_chair_glow, g, 0.16);
            setNightEmissive(matByName.mat_chair_glow, g, 1.45);
        }
    });

    // ---- 1. Hydraulic Cast-Iron & Chrome Pedestal Base ----
    const baseRubberGeo = makeLatheProfile([
        [0, 0], [L.rBase + 0.008 * S, 0], [L.rBase + 0.010 * S, 0.014 * S],
        [L.rBase - 0.012 * S, 0.020 * S], [0, 0.020 * S]
    ], 24);
    const baseRubber = markNamedPart(makeMesh('chair_base_rubber_ring', baseRubberGeo, matRubber));
    animGroup.add(baseRubber);

    const baseAccentRingGeo = makeLatheProfile([
        [0, 0.014 * S], [L.rBase + 0.002 * S, 0.014 * S], [L.rBase + 0.002 * S, 0.024 * S], [0, 0.024 * S]
    ], 24);
    const baseAccentRing = makeMesh('chair_base_glow_ring', baseAccentRingGeo, matGlow, false);
    animGroup.add(baseAccentRing);

    const baseDomeGeo = makeLatheProfile([
        [0, 0.020 * S], [L.rBase - 0.004 * S, 0.020 * S], [L.rBase - 0.010 * S, 0.044 * S],
        [L.rBase * 0.78, 0.064 * S], [L.rBase * 0.56, L.baseH], [L.rColumn + 0.024 * S, L.baseH + 0.018 * S],
        [0, L.baseH + 0.018 * S]
    ], 24);
    const baseDome = markNamedPart(makeMesh('chair_pedestal_base', baseDomeGeo, matChrome));
    animGroup.add(baseDome);

    const pumpHousingGeo = makeLatheProfile([
        [0, L.baseH], [L.rColumn + 0.016 * S, L.baseH], [L.rColumn + 0.018 * S, L.baseH + 0.032 * S],
        [L.rColumn, L.baseH + 0.042 * S], [L.rColumn * 0.96, L.seatBaseY - 0.042 * S],
        [L.rColumn + 0.012 * S, L.seatBaseY - 0.034 * S], [L.rColumn + 0.012 * S, L.seatBaseY - 0.018 * S],
        [L.rPiston + 0.014 * S, L.seatBaseY - 0.014 * S], [0, L.seatBaseY - 0.014 * S]
    ], 20);
    const pumpHousing = markNamedPart(makeMesh('chair_hydraulic_housing', pumpHousingGeo, matIron));
    animGroup.add(pumpHousing);

    const pumpCollarGeo = makeLatheProfile([
        [0, L.seatBaseY - 0.044 * S], [L.rColumn + 0.018 * S, L.seatBaseY - 0.044 * S],
        [L.rColumn + 0.020 * S, L.seatBaseY - 0.026 * S], [L.rPiston + 0.016 * S, L.seatBaseY - 0.016 * S],
        [0, L.seatBaseY - 0.016 * S]
    ], 20);
    const pumpCollar = makeMesh('chair_hydraulic_collar', pumpCollarGeo, matChrome);
    animGroup.add(pumpCollar);

    // Hydraulic foot pump lever (rear-mounted U-bar)
    const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [0, L.baseH + 0.075 * S, -L.rColumn * 0.85], {
        role: 'hydraulic_pump_lever', kind: 'rigid_pivot', axes: ['x'],
        limitsDeg: { x: [0, 18] }, defaultOpenRatio: reclineAmount * 0.35
    }));
    const leverOff = makeOffsetGroup(leverPivot, 'lever_press_offset', { rot: [reclineAmount * 0.12, 0, 0] });
    const leverBarGeo = makeTaperedTube([
        [-0.14 * S, 0.008 * S, -0.02 * S], [-0.15 * S, 0.004 * S, -0.17 * S],
        [-0.08 * S, 0.0, -0.22 * S], [0.08 * S, 0.0, -0.22 * S],
        [0.15 * S, 0.004 * S, -0.17 * S], [0.14 * S, 0.008 * S, -0.02 * S]
    ], 0.012 * S, 20, 8);
    const leverBar = makeMesh('chair_pump_pedal_bar', leverBarGeo, matChrome);
    const leverTread = makeMesh('chair_pump_pedal_tread', makeRoundedBox(0.18 * S, 0.022 * S, 0.042 * S, 0.008 * S, 2, 2.4), matRubber);
    leverTread.position.set(0, 0.004 * S, -0.22 * S);
    const leverBoss = makeMesh('chair_pump_lever_boss', makeRoundedBox(0.08 * S, 0.044 * S, 0.056 * S, 0.010 * S, 2, 2.4), matIron);
    leverBoss.position.set(0, 0.006 * S, -0.015 * S);
    leverOff.add(leverBar, leverTread, leverBoss);

    baseRubberGeo.dispose(); baseAccentRingGeo.dispose(); baseDomeGeo.dispose();
    pumpHousingGeo.dispose(); pumpCollarGeo.dispose(); leverBarGeo.dispose();

    // ---- 2. Swiveling Upper Seat Assembly ----
    const swivelPivot = markNamedPart(mountPivotAtLocal('swivel_pivot', animGroup, [0, L.seatBaseY, 0], {
        role: 'swivel_seat', kind: 'rigid_pivot', axes: ['y'], limitsDeg: { y: [-180, 180] }
    }));

    // Central hydraulic piston shaft descending cleanly into the pump housing
    const pistonGeo = makeLatheProfile([
        [0, -0.085 * S], [L.rPiston, -0.085 * S], [L.rPiston, 0.035 * S], [0, 0.035 * S]
    ], 16);
    const pistonShaft = makeMesh('chair_hydraulic_piston', pistonGeo, matChrome);
    swivelPivot.add(pistonShaft);
    pistonGeo.dispose();

    // Heavy Art Deco under-seat carriage + enamel side shrouds
    const seatCarriage = markNamedPart(makeMesh(
        'chair_seat_carriage',
        bakeConvexEdgeHighlight(makeRoundedBox(L.seatW * 0.94, L.seatPanH, L.seatD * 0.94, 0.018 * S, 2, 2.4)),
        matChrome
    ));
    seatCarriage.position.set(0, L.seatPanH * 0.5, 0);
    swivelPivot.add(seatCarriage);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const shroud = makeMesh(
            `chair_side_enamel_shroud_${tag}`,
            makeRecessedPanel(0.036 * S, L.seatPanH * 1.15, L.seatD * 0.80, 0.012 * S, 0.012 * S, 0.005 * S, { upAxis: sgn > 0 ? '+x' : '-x' }),
            matEnamel
        );
        shroud.position.set(sgn * (L.seatW * 0.47 + 0.010 * S), L.seatPanH * 0.55, -0.01 * S);
        swivelPivot.add(shroud);
    }

    // Plump tufted leather seat cushion + piping welt + tuft buttons
    const seatCushionY = L.seatPanH + L.cushionH * 0.5 - 0.006 * S;
    const seatCushion = markNamedPart(makeMesh(
        'chair_seat_cushion',
        makeRoundedBox(L.seatW, L.cushionH, L.seatD, 0.044 * S, 3, 2.15),
        matLeather
    ));
    seatCushion.position.set(0, seatCushionY, 0.006 * S);
    swivelPivot.add(seatCushion);

    const seatWeltGeo = makeTaperedTube([
        [-L.seatW * 0.45, seatCushionY + L.cushionH * 0.34, L.seatD * 0.44],
        [L.seatW * 0.45, seatCushionY + L.cushionH * 0.34, L.seatD * 0.44],
        [L.seatW * 0.46, seatCushionY + L.cushionH * 0.34, -L.seatD * 0.42],
        [-L.seatW * 0.46, seatCushionY + L.cushionH * 0.34, -L.seatD * 0.42]
    ], 0.009 * S, 24, 6, { closed: true });
    const seatWelt = makeMesh('chair_seat_piping', seatWeltGeo, matTuft);
    swivelPivot.add(seatWelt);
    seatWeltGeo.dispose();

    const rButton = 0.014 * S;
    const buttonGeo = makeLatheProfile([[0, 0], [rButton, 0.004 * S], [rButton * 0.85, 0.012 * S], [0, 0.014 * S]], 10);
    for (const bx of [-L.seatW * 0.24, 0, L.seatW * 0.24]) {
        for (const bz of [-L.seatD * 0.16, L.seatD * 0.14]) {
            const btn = makeMesh('chair_seat_tuft_btn', buttonGeo, matTuft, false);
            btn.position.set(bx, seatCushionY + L.cushionH * 0.46, bz);
            swivelPivot.add(btn);
        }
    }

    // ---- 3. Sculpted Art Deco Armrests & Asymmetric Barber Hardware ----
    const armLocalY = L.armY - L.seatBaseY;
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const ax = sgn * L.armX;
        const armRailGeo = makeTaperedTube([
            [sgn * (L.seatW * 0.45), L.seatPanH * 0.5, L.seatD * 0.36],
            [ax, L.seatPanH * 0.62, L.seatD * 0.38],
            [ax, armLocalY - 0.032 * S, L.seatD * 0.40],
            [ax, armLocalY - 0.022 * S, 0.04 * S],
            [ax, armLocalY - 0.028 * S, -L.seatD * 0.42],
            [ax, L.seatPanH * 0.65, -L.seatD * 0.42],
            [sgn * (L.seatW * 0.45), L.seatPanH * 0.5, -L.seatD * 0.38]
        ], 0.018 * S, 26, 8);
        const armRail = markNamedPart(makeMesh(`chair_arm_frame_${tag}`, armRailGeo, matChrome));

        const armPad = markNamedPart(makeMesh(
            `chair_arm_pad_${tag}`,
            makeRoundedBox(0.072 * S, 0.046 * S, L.armD * 0.78, 0.018 * S, 2, 2.2),
            matLeather
        ));
        armPad.position.set(ax, armLocalY + 0.004 * S, -0.01 * S);

        const armInlay = makeMesh(
            `chair_arm_enamel_inlay_${tag}`,
            makeRoundedBox(0.024 * S, 0.075 * S, L.armD * 0.62, 0.009 * S, 2, 2.4),
            matEnamel
        );
        armInlay.position.set(ax + sgn * 0.008 * S, armLocalY - 0.088 * S, -0.01 * S);
        swivelPivot.add(armRail, armPad, armInlay);
        armRailGeo.dispose();
    }

    // Asymmetric Detail A (Right side, -X): Vintage Chrome Recline Handle
    const reclineHandleGeo = makeTaperedTube([
        [-L.seatW * 0.46, L.seatPanH * 0.55, -0.05 * S],
        [-L.armX - 0.042 * S, L.seatPanH * 0.55, -0.05 * S],
        [-L.armX - 0.048 * S, L.seatPanH * 0.55 + 0.06 * S, 0.07 * S]
    ], 0.011 * S, 12, 8);
    const reclineHandle = markNamedPart(makeMesh('chair_recline_handle', reclineHandleGeo, matChrome));
    const reclineKnobGeo = makeLatheProfile([[0, 0], [0.020 * S, 0.008 * S], [0.022 * S, 0.026 * S], [0, 0.036 * S]], 12);
    const reclineKnob = makeMesh('chair_recline_knob', reclineKnobGeo, matTuft);
    reclineKnob.position.set(-L.armX - 0.048 * S, L.seatPanH * 0.55 + 0.058 * S, 0.075 * S);
    reclineKnob.rotation.x = Math.PI * 0.42;
    swivelPivot.add(reclineHandle, reclineKnob);
    reclineHandleGeo.dispose(); reclineKnobGeo.dispose();

    // Asymmetric Detail B (Left side, +X): Chrome Towel Loop & Clipper Hook
    const towelBarGeo = makeTaperedTube([
        [L.armX + 0.012 * S, armLocalY - 0.04 * S, -0.10 * S],
        [L.armX + 0.058 * S, armLocalY - 0.04 * S, -0.10 * S],
        [L.armX + 0.058 * S, armLocalY - 0.04 * S, 0.12 * S],
        [L.armX + 0.012 * S, armLocalY - 0.04 * S, 0.12 * S]
    ], 0.0085 * S, 16, 8);
    const towelBar = markNamedPart(makeMesh('chair_towel_bar', towelBarGeo, matChrome));
    swivelPivot.add(towelBar);
    towelBarGeo.dispose();

    // ---- 4. Sculpted Art Deco Footrest Assembly ----
    const footLocalY = L.footrestY - L.seatBaseY;
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const armFootGeo = makeTaperedTube([
            [sgn * (L.seatW * 0.36), L.seatPanH * 0.38, L.seatD * 0.36],
            [sgn * (L.seatW * 0.34), footLocalY + 0.10 * S, L.footrestZ - 0.12 * S],
            [sgn * (L.seatW * 0.32), footLocalY + 0.006 * S, L.footrestZ - 0.02 * S]
        ], 0.015 * S, 16, 8);
        const footStrut = makeMesh(`chair_footrest_strut_${tag}`, armFootGeo, matChrome);
        swivelPivot.add(footStrut);
        armFootGeo.dispose();

        // Rubber bumper feet hovering safely above floor for smooth 360 swivel
        const footPad = makeMesh(`chair_footrest_bumper_${tag}`, makeRoundedBox(0.036 * S, 0.038 * S, 0.036 * S, 0.010 * S, 1, 2.5), matRubber);
        footPad.position.set(sgn * (L.seatW * 0.30), footLocalY - 0.028 * S, L.footrestZ + 0.02 * S);
        swivelPivot.add(footPad);
    }

    const footW = L.seatW * 0.78;
    const footPts = [
        [-footW * 0.5, -0.075 * S], [footW * 0.5, -0.075 * S],
        [footW * 0.44, 0.095 * S], [-footW * 0.44, 0.095 * S]
    ];
    const footPlateGeo = makeBeveledExtrude(footPts, 0.024 * S, 0.008 * S, { axis: 'y', cornerRadius: 0.026 * S, bevelSegments: 2 });
    const footPlate = markNamedPart(makeMesh('chair_footrest_plate', footPlateGeo, matChrome));
    footPlate.position.set(0, footLocalY, L.footrestZ);
    swivelPivot.add(footPlate);
    footPlateGeo.dispose();

    for (let i = -2; i <= 2; i++) {
        const rib = makeMesh('chair_footrest_rib', makeRoundedBox(footW * 0.72, 0.010 * S, 0.014 * S, 0.003 * S, 1, 2.5), matIron);
        rib.position.set(0, footLocalY + 0.016 * S, L.footrestZ + i * 0.028 * S);
        swivelPivot.add(rib);
    }

    // ---- 5. Articulated Reclining Backrest + Rear Enamel Shell & Crest ----
    const backrestPivot = markNamedPart(mountPivotAtLocal('backrest_pivot', swivelPivot, [0, L.backHingeY - L.seatBaseY, L.backHingeZ], {
        role: 'recline_hinge', kind: 'rigid_pivot', axes: ['x'],
        limitsDeg: { x: [-42, 0] }, defaultOpenRatio: reclineAmount
    }));
    const backrestOff = makeOffsetGroup(backrestPivot, 'backrest_recline_offset', { rot: [-reclineAmount * 0.68, 0, 0] });

    // Chrome hinge knuckles bridging seat carriage to backrest
    for (const sgn of [-1, 1]) {
        const knuckle = makeMesh(`chair_back_hinge_${sgn > 0 ? 'l' : 'r'}`, makeRoundedBox(0.038 * S, 0.068 * S, 0.062 * S, 0.014 * S, 2, 2.4), matChrome);
        knuckle.position.set(sgn * (L.backW * 0.46), 0.01 * S, 0);
        backrestOff.add(knuckle);
    }

    // Rear glazed porcelain-enamel shell with recessed molding (back_34 hero detail)
    const backShell = markNamedPart(makeMesh(
        'chair_backrest_enamel_shell',
        makeRecessedPanel(L.backW * 0.96, L.backH * 0.94, 0.044 * S, 0.036 * S, 0.016 * S, 0.009 * S, { upAxis: '-z' }),
        matEnamel
    ));
    backShell.position.set(0, L.backH * 0.50, -0.048 * S);
    backrestOff.add(backShell);

    // Circular barber crest plaque & subtle night-glow halo on rear shell
    const crestPlaque = makeMesh(
        'chair_rear_crest_plaque',
        makeRoundedBox(0.165 * S, 0.165 * S, 0.016 * S, 0.006 * S, 2, 2.5),
        matEnamel
    );
    crestPlaque.position.set(0, L.backH * 0.52, -0.066 * S);
    backrestOff.add(crestPlaque);

    const crestHaloGeo = makeLatheProfile([
        [0, 0], [0.088 * S, 0], [0.088 * S, 0.008 * S], [0.074 * S, 0.008 * S], [0, 0.008 * S]
    ], 24);
    const crestHalo = makeMesh('chair_rear_crest_glow', crestHaloGeo, matGlow, false);
    crestHalo.rotation.x = -Math.PI * 0.5;
    crestHalo.position.set(0, L.backH * 0.52, -0.062 * S);
    backrestOff.add(crestHalo);
    crestHaloGeo.dispose();

    mountSurfaceDecal('chair_barber_crest_decal', crestPlaque, matCrestDecal, [0.145 * S, 0.145 * S], {
        face: '-z', shape: 'circle', surfaceOffset: 0.0045
    });

    // Chrome perimeter bolster frame + rear barber swivel push-handle
    const backFrameGeo = makeTaperedTube([
        [-L.backW * 0.47, 0.03 * S, -0.025 * S],
        [-L.backW * 0.47, L.backH * 0.92, -0.025 * S],
        [-L.backW * 0.36, L.backH * 1.00, -0.025 * S],
        [L.backW * 0.36, L.backH * 1.00, -0.025 * S],
        [L.backW * 0.47, L.backH * 0.92, -0.025 * S],
        [L.backW * 0.47, 0.03 * S, -0.025 * S]
    ], 0.016 * S, 24, 8);
    const backFrame = makeMesh('chair_backrest_chrome_frame', backFrameGeo, matChrome);
    backrestOff.add(backFrame);
    backFrameGeo.dispose();

    const pushHandleGeo = makeTaperedTube([
        [-L.backW * 0.30, L.backH * 0.84, -0.056 * S],
        [-L.backW * 0.30, L.backH * 0.84, -0.105 * S],
        [L.backW * 0.30, L.backH * 0.84, -0.105 * S],
        [L.backW * 0.30, L.backH * 0.84, -0.056 * S]
    ], 0.010 * S, 16, 8);
    const pushHandle = markNamedPart(makeMesh('chair_rear_push_handle', pushHandleGeo, matChrome));
    backrestOff.add(pushHandle);
    pushHandleGeo.dispose();

    // Plump tufted leather backrest cushion
    const backCushion = markNamedPart(makeMesh(
        'chair_backrest_cushion',
        makeRoundedBox(L.backW * 0.92, L.backH * 0.90, L.backThick, 0.042 * S, 3, 2.15),
        matLeather
    ));
    backCushion.position.set(0, L.backH * 0.50, 0.012 * S);
    backrestOff.add(backCushion);

    for (const bx of [-L.backW * 0.22, 0, L.backW * 0.22]) {
        for (const by of [L.backH * 0.32, L.backH * 0.66]) {
            const btn = makeMesh('chair_back_tuft_btn', buttonGeo, matTuft, false);
            btn.rotation.x = Math.PI * 0.5;
            btn.position.set(bx, by, 0.012 * S + L.backThick * 0.45);
            backrestOff.add(btn);
        }
    }
    buttonGeo.dispose();

    // ---- 6. Optional Structure: Extendable Headrest + Articulated Calf Rest ----
    if (hasHeadrestAndCalfPad) {
        const headrestCollar = makeMesh(
            'chair_headrest_collar',
            makeRoundedBox(0.15 * S, 0.028 * S, 0.048 * S, 0.008 * S, 2, 2.4),
            matChrome
        );
        headrestCollar.position.set(0, L.backH * 1.00, -0.016 * S);
        backrestOff.add(headrestCollar);

        const headrestPivot = markNamedPart(mountPivotAtLocal('headrest_pivot', backrestOff, [0, L.backH * 1.01, -0.016 * S], {
            role: 'headrest_slide', kind: 'prismatic_slide', axes: ['y'],
            limitsMeters: { y: [0, L.headrestStroke] }, defaultOpenRatio: reclineAmount * 0.65
        }));
        const headrestOff = makeOffsetGroup(headrestPivot, 'headrest_slide_offset', { pos: [0, reclineAmount * L.headrestStroke * 0.65, 0] });

        for (const sgn of [-1, 1]) {
            makeStrutBetween(
                `chair_headrest_rod_${sgn > 0 ? 'l' : 'r'}`,
                [sgn * 0.042 * S, -0.045 * S, 0],
                [sgn * 0.042 * S, 0.115 * S, 0.014 * S],
                0.0085 * S, matChrome, { parent: headrestOff, embed: 0.010 * S }
            );
        }

        const headrestPad = markNamedPart(makeMesh(
            'chair_headrest_cushion',
            makeRoundedBox(L.backW * 0.56, 0.115 * S, 0.095 * S, 0.040 * S, 3, 2.15),
            matLeather
        ));
        headrestPad.position.set(0, 0.145 * S, 0.024 * S);
        const headrestBack = makeMesh(
            'chair_headrest_shell',
            makeRoundedBox(L.backW * 0.52, 0.095 * S, 0.030 * S, 0.014 * S, 2, 2.3),
            matChrome
        );
        headrestBack.position.set(0, 0.145 * S, -0.014 * S);
        headrestOff.add(headrestPad, headrestBack);

        // Articulated padded calf rest hinged under front seat lip
        const calfPivot = markNamedPart(mountPivotAtLocal('calfrest_pivot', swivelPivot, [0, L.calfHingeY - L.seatBaseY, L.calfHingeZ], {
            role: 'calfrest_hinge', kind: 'rigid_pivot', axes: ['x'],
            limitsDeg: { x: [-58, 0] }, defaultOpenRatio: reclineAmount
        }));
        const calfOff = makeOffsetGroup(calfPivot, 'calfrest_lift_offset', { rot: [-reclineAmount * 0.85, 0, 0] });

        for (const sgn of [-1, 1]) {
            makeStrutBetween(
                `chair_calf_bracket_${sgn > 0 ? 'l' : 'r'}`,
                [sgn * (L.seatW * 0.30), 0.010 * S, -0.015 * S],
                [sgn * (L.seatW * 0.30), -0.155 * S, 0.018 * S],
                0.011 * S, matChrome, { parent: calfOff, embed: 0.012 * S }
            );
        }

        const calfPad = markNamedPart(makeMesh(
            'chair_calf_pad',
            makeRoundedBox(L.seatW * 0.78, 0.145 * S, 0.072 * S, 0.028 * S, 2, 2.2),
            matLeather
        ));
        calfPad.position.set(0, -0.135 * S, 0.036 * S);
        const calfBack = makeMesh(
            'chair_calf_back_plate',
            makeRoundedBox(L.seatW * 0.72, 0.125 * S, 0.022 * S, 0.008 * S, 2, 2.4),
            matEnamel
        );
        calfBack.position.set(0, -0.135 * S, 0.004 * S);
        calfOff.add(calfPad, calfBack);
    }

    // ---- 7. Sockets & Colliders ----
    addSocket('seat_point', swivelPivot, [0, L.seatY - L.seatBaseY, 0.02 * S], [0, 0, 0], {
        accepts: ['character_rider', 'prop_small', 'pickup']
    });
    addSocket('slot_1', swivelPivot, [L.armX + 0.058 * S, armLocalY - 0.04 * S, 0.01 * S], [0, Math.PI * 0.5, 0], {
        accepts: ['tool', 'prop_small', 'pickup']
    });

    addAutoCollider([baseRubber, baseDome, pumpHousing], { name: 'col_chair_base', type: 'box', parentNode: animGroup, layer: 'prop' });
    addAutoCollider([seatCarriage, seatCushion, footPlate], { name: 'col_chair_seat', type: 'box', parentNode: swivelPivot, layer: 'prop' });
    addAutoCollider([backShell, backCushion], { name: 'col_chair_backrest', type: 'box', parentNode: backrestOff, layer: 'prop' });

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