// Asset: urban_barber_chair | Pack: retail_shop | OpenPoly3D V1.0 Recipe
// Blueprint: Vintage urban hydraulic barber chair with swivel base, reclining tufted backrest, cantilevered calf/footrest, and optional headrest & barber tray.
// Rig: hinge_mechanism (swivel_pivot, backrest_pivot, footrest_pivot, lever_pivot, pump_pedal_pivot) | Align: bottom-only

export const meta = {
    id: 'urban_barber_chair',
    name: 'Urban Barber Chair',
    pack: 'retail_shop',
    archetype: 'ergonomic_furniture',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.65, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['seating', 'reclinable_backrest', 'swivel_chair', 'hydraulic_lift'],
    sceneTags: ['barber', 'chair', 'salon', 'urban', 'vintage', 'furniture', 'retail', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'oxblood_chrome', options: ['oxblood_chrome', 'matte_noir_brass', 'emerald_copper'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        seatWidth: { type: 'number', group: 'proportion', default: 0.54, min: 0.48, max: 0.62, step: 0.02 },
        hasHeadrestAndTray: { type: 'boolean', group: 'structure', default: true },
        reclineAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Classic Oxblood & Chrome', values: { colorway: 'oxblood_chrome', accentColor: '', seatWidth: 0.54, hasHeadrestAndTray: true, reclineAmount: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Street Barber', values: { colorway: 'matte_noir_brass', accentColor: '', seatWidth: 0.48, hasHeadrestAndTray: false, reclineAmount: 0.0, nightMode: false, scale: 0.90 } },
        grand_max: { label: 'Grand Reclined Emerald', values: { colorway: 'emerald_copper', accentColor: '', seatWidth: 0.62, hasHeadrestAndTray: true, reclineAmount: 0.8, nightMode: false, scale: 1.10 } },
        night_or_state: { label: 'Late-Night Fade Lounge', values: { colorway: 'oxblood_chrome', accentColor: '#FF9E2C', seatWidth: 0.56, hasHeadrestAndTray: true, reclineAmount: 0.4, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Noir Minimalist Cut', values: { colorway: 'matte_noir_brass', accentColor: '#00E5FF', seatWidth: 0.52, hasHeadrestAndTray: false, reclineAmount: 0.6, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['barber_mirror_station', 'spinning_barber_pole', 'barber_towel_warmer', 'salon_waiting_bench'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube, makeStrutBetween,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight, registerStyleUpdater,
        markNamedPart, addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['oxblood_chrome', 'matte_noir_brass', 'emerald_copper'], 'oxblood_chrome');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const seatWidth = clamp(options.seatWidth, 0.48, 0.62, 0.54);
    const hasHeadrestAndTray = options.hasHeadrestAndTray !== undefined ? Boolean(options.hasHeadrestAndTray) : true;
    const reclineAmount = clamp(options.reclineAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, seatWidth, hasHeadrestAndTray, reclineAmount, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        oxblood_chrome: {
            leather: '#7C222B', piping: '#D8C3A5', metal: '#C6D0DA', castIron: '#2B3038',
            wood: '#6E4726', towel: '#F4EDE2', rubber: '#22262C', glow: '#FF9E2C'
        },
        matte_noir_brass: {
            leather: '#282C33', piping: '#D4A24C', metal: '#D4A24C', castIron: '#1F2329',
            wood: '#5A3A22', towel: '#E8DFD1', rubber: '#181B20', glow: '#FF9E2C'
        },
        emerald_copper: {
            leather: '#1F5C48', piping: '#E0C8A0', metal: '#C87D55', castIron: '#252B2E',
            wood: '#7A4F2B', towel: '#F2ECE1', rubber: '#1E2226', glow: '#00E5FF'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.oxblood_chrome;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        rBase: 0.315 * S,
        baseH: 0.132 * S,
        rPump: 0.072 * S,
        rPiston: 0.046 * S,
        swivelY: 0.365 * S,
        seatW: seatWidth * S,
        seatD: 0.50 * S,
        seatThick: 0.105 * S,
        seatTopLocalY: 0.125 * S,
        backH: 0.52 * S,
        backThick: 0.095 * S,
        armH: 0.255 * S,
        armLen: 0.44 * S,
        calfLen: 0.30 * S,
        footW: (seatWidth * 0.78) * S,
        rTube: 0.017 * S,
        rBolster: 0.044 * S,
        rKnob: 0.020 * S,
        smooth: roleProfile.smoothness || 2.35
    });

    const matLeather = makeMat('mat_barber_leather', 'primary_surface', {
        color: pal.leather, roughness: 0.72, metalness: 0.03, microKind: 'leather', aoMode: 'warm'
    });
    const matPiping = makeMat('mat_barber_piping', 'secondary_trim', {
        color: pal.piping, roughness: 0.76, metalness: 0.03, microKind: 'leather', aoMode: 'warm'
    });
    const matChrome = makeMat('mat_barber_chrome', 'metal_hardware', {
        color: pal.metal, roughness: 0.22, metalness: 0.56, hdrMetalness: 0.92, surfaceFinish: 'glossy'
    });
    const matCastIron = makeMat('mat_barber_cast_iron', 'metal_hardware', {
        color: pal.castIron, roughness: 0.44, metalness: 0.48, hdrMetalness: 0.80
    });
    const matRubber = makeMat('mat_barber_rubber', 'secondary_trim', {
        color: pal.rubber, roughness: 0.88, metalness: 0.02, microKind: 'rubber'
    });
    const matWood = makeMat('mat_barber_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.68, metalness: 0.02
    });
    const matTowel = makeMat('mat_barber_towel', 'cloth_accent', {
        color: pal.towel, roughness: 0.86, metalness: 0.0, microKind: 'cloth_fold', aoMode: 'warm'
    });
    const matGlow = makeMat('mat_barber_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.15,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.15,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    const matCrestDecal = makeCanvasDecal('mat_barber_crest_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        const cx = w * 0.5, cy = h * 0.5, r = w * 0.44;
        ctx.fillStyle = '#1E2228';
        ctx.beginPath();
        ctx.arc(cx, cy, r, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#D4A24C';
        ctx.lineWidth = w * 0.036;
        ctx.beginPath();
        ctx.arc(cx, cy, r * 0.92, 0, Math.PI * 2);
        ctx.stroke();
        ctx.lineWidth = w * 0.012;
        ctx.beginPath();
        ctx.arc(cx, cy, r * 0.80, 0, Math.PI * 2);
        ctx.stroke();
        ctx.strokeStyle = '#E8DFD1';
        ctx.lineWidth = w * 0.022;
        ctx.beginPath();
        ctx.moveTo(cx - r * 0.36, cy - r * 0.24);
        ctx.lineTo(cx + r * 0.36, cy + r * 0.24);
        ctx.moveTo(cx + r * 0.36, cy - r * 0.24);
        ctx.lineTo(cx - r * 0.36, cy + r * 0.24);
        ctx.stroke();
        ctx.fillStyle = '#D4A24C';
        ctx.font = `bold ${Math.round(w * 0.11)}px serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('URBAN', cx, cy - r * 0.46, r * 1.15);
        ctx.fillText('BARBER', cx, cy + r * 0.48, r * 1.25);
    }, { width: 256, height: 256, clipCircle: true, roughness: 0.32, metalness: 0.35 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.oxblood_chrome;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_barber_leather) matByName.mat_barber_leather.color.set(p.leather);
        if (matByName.mat_barber_piping) matByName.mat_barber_piping.color.set(p.piping);
        if (matByName.mat_barber_chrome) matByName.mat_barber_chrome.color.set(p.metal);
        if (matByName.mat_barber_cast_iron) matByName.mat_barber_cast_iron.color.set(p.castIron);
        if (matByName.mat_barber_wood) matByName.mat_barber_wood.color.set(p.wood);
        if (matByName.mat_barber_towel) matByName.mat_barber_towel.color.set(p.towel);
        if (matByName.mat_barber_glow) {
            matByName.mat_barber_glow.color.set(g);
            setDayEmissive(matByName.mat_barber_glow, g, 0.15);
            setNightEmissive(matByName.mat_barber_glow, g, 1.45);
        }
    });

    // 1. Floor Base & Hydraulic Pedestal
    const rubberRingGeo = makeLatheProfile([
        [0, 0], [L.rBase, 0], [L.rBase, 0.016 * S], [L.rBase - 0.014 * S, 0.024 * S], [0, 0.024 * S]
    ], 24);
    const rubberBase = markNamedPart(makeMesh('base_rubber_ring', rubberRingGeo, matRubber));
    animGroup.add(rubberBase);
    rubberRingGeo.dispose();

    const baseBellGeo = makeLatheProfile([
        [0, 0.016 * S], [L.rBase - 0.010 * S, 0.016 * S], [L.rBase - 0.014 * S, 0.044 * S],
        [L.rBase * 0.84, 0.068 * S], [L.rBase * 0.72, 0.088 * S], [L.rBase * 0.44, 0.114 * S],
        [L.rPump + 0.024 * S, L.baseH], [0, L.baseH]
    ], 24);
    const baseBell = markNamedPart(makeMesh('hydraulic_base_bell', baseBellGeo, matChrome));
    animGroup.add(baseBell);
    baseBellGeo.dispose();

    const ledRingGeo = new THREE.TorusGeometry(L.rBase - 0.016 * S, 0.006 * S, 8, 28);
    const ledRing = makeMesh('base_ambient_led', ledRingGeo, matGlow, false);
    ledRing.rotation.x = Math.PI * 0.5;
    ledRing.position.set(0, 0.024 * S, 0);
    animGroup.add(ledRing);

    const pumpHousingGeo = makeLatheProfile([
        [0, L.baseH - 0.012 * S], [L.rPump + 0.010 * S, L.baseH - 0.012 * S],
        [L.rPump + 0.010 * S, L.baseH + 0.028 * S], [L.rPump, L.baseH + 0.036 * S],
        [L.rPump, 0.305 * S], [L.rPump + 0.010 * S, 0.312 * S],
        [L.rPump + 0.010 * S, 0.332 * S], [0, 0.332 * S]
    ], 20);
    const pumpHousing = markNamedPart(makeMesh('hydraulic_pump_housing', pumpHousingGeo, matChrome));
    animGroup.add(pumpHousing);
    pumpHousingGeo.dispose();

    const pistonGeo = makeLatheProfile([
        [0, 0.315 * S], [L.rPiston, 0.315 * S], [L.rPiston, L.swivelY + 0.025 * S], [0, L.swivelY + 0.025 * S]
    ], 16);
    const pistonCol = makeMesh('hydraulic_piston_column', pistonGeo, matCastIron);
    animGroup.add(pistonCol);
    pistonGeo.dispose();

    const pumpJewel = makeMesh('pump_status_jewel', new THREE.SphereGeometry(0.012 * S, 8, 6), matGlow, false);
    pumpJewel.position.set(0, 0.24 * S, L.rPump + 0.004 * S);
    animGroup.add(pumpJewel);

    // Rear U-shaped hydraulic foot pump pedal
    const pumpPedalPivot = markNamedPart(mountPivotAtLocal('pump_pedal_pivot', animGroup, [0, 0.165 * S, -L.rPump + 0.005 * S], {
        role: 'hydraulic_pedal', kind: 'rigid_pivot', axes: ['x'], limitsDeg: { x: [-18, 8] }
    }));
    const pedalTubeGeo = makeTaperedTube([
        [-0.085 * S, 0, 0.01 * S],
        [-0.145 * S, -0.025 * S, -0.14 * S],
        [-0.145 * S, -0.045 * S, -0.265 * S],
        [0, -0.045 * S, -0.285 * S],
        [0.145 * S, -0.045 * S, -0.265 * S],
        [0.145 * S, -0.025 * S, -0.14 * S],
        [0.085 * S, 0, 0.01 * S]
    ], 0.012 * S, 18, 8);
    const pedalBar = makeMesh('pump_pedal_bar', pedalTubeGeo, matChrome);
    const pedalPad = makeMesh('pump_pedal_rubber_pad', makeRoundedBox(0.24 * S, 0.026 * S, 0.032 * S, 0.008 * S, 2, 2.4), matRubber);
    pedalPad.position.set(0, -0.045 * S, -0.282 * S);
    pumpPedalPivot.add(pedalBar, pedalPad);

    // 2. Swivel Seat Assembly
    const swivelPivot = markNamedPart(mountPivotAtLocal('swivel_pivot', animGroup, [0, L.swivelY, 0], {
        role: 'chair_swivel', kind: 'rigid_pivot', axes: ['y'], limitsDeg: { y: [-180, 180] }
    }));

    const chassisPan = markNamedPart(makeMesh('seat_chassis_pan', bakeConvexEdgeHighlight(makeRoundedBox(L.seatW * 0.88, 0.056 * S, L.seatD * 0.86, 0.016 * S, 2, 2.5)), matCastIron));
    chassisPan.position.set(0, 0.024 * S, -0.01 * S);
    swivelPivot.add(chassisPan);

    const seatCushion = markNamedPart(makeMesh('seat_cushion_main', makeRoundedBox(L.seatW, L.seatThick, L.seatD, 0.042 * S, 3, 2.2), matLeather));
    seatCushion.position.set(0, L.seatTopLocalY - L.seatThick * 0.5, 0.0);
    swivelPivot.add(seatCushion);

    const bolsterGeo = makeLatheProfile([
        [0, -L.seatW * 0.47], [L.rBolster * 0.82, -L.seatW * 0.47], [L.rBolster, -L.seatW * 0.42],
        [L.rBolster, L.seatW * 0.42], [L.rBolster * 0.82, L.seatW * 0.47], [0, L.seatW * 0.47]
    ], 14);
    const frontBolster = makeMesh('seat_front_bolster', bolsterGeo, matLeather);
    frontBolster.rotation.z = -Math.PI * 0.5;
    frontBolster.position.set(0, L.seatTopLocalY - L.rBolster * 0.86, L.seatD * 0.46);
    swivelPivot.add(frontBolster);
    bolsterGeo.dispose();

    // Seat perimeter contrast piping welt
    const hw = L.seatW * 0.485, hd = L.seatD * 0.465, py = L.seatTopLocalY - 0.012 * S;
    const pipingGeo = makeTaperedTube([
        [-hw, py, -hd], [hw, py, -hd], [hw, py, hd], [-hw, py, hd]
    ], 0.0085 * S, 20, 6, { closed: true });
    const seatPiping = makeMesh('seat_piping_welt', pipingGeo, matPiping);
    swivelPivot.add(seatPiping);

    // Tufted leather buttons on seat
    const tuftGeo = new THREE.SphereGeometry(0.011 * S, 8, 6);
    for (const bx of [-0.12 * S, 0.12 * S]) {
        for (const bz of [-0.09 * S, 0.08 * S]) {
            const btn = makeMesh(`seat_tuft_${bx > 0 ? 'l' : 'r'}_${bz > 0 ? 'f' : 'b'}`, tuftGeo, matPiping, false);
            btn.scale.set(1, 0.45, 1);
            btn.position.set(bx, L.seatTopLocalY - 0.001 * S, bz);
            swivelPivot.add(btn);
        }
    }

    // Left & Right Sculpted Chrome Armrests with Walnut/Leather Pads
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const ax = sgn * (L.seatW * 0.5 + 0.032 * S);
        const armRailGeo = makeTaperedTube([
            [sgn * (L.seatW * 0.36), 0.022 * S, 0.14 * S],
            [ax, 0.032 * S, 0.17 * S],
            [ax, L.armH - 0.025 * S, 0.19 * S],
            [ax, L.armH, 0.11 * S],
            [ax, L.armH, -0.17 * S],
            [ax, 0.032 * S, -0.19 * S],
            [sgn * (L.seatW * 0.36), 0.022 * S, -0.15 * S]
        ], L.rTube, 22, 8);
        const armRail = markNamedPart(makeMesh(`armrest_frame_${tag}`, armRailGeo, matChrome));

        const armWoodBase = makeMesh(`armrest_wood_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.072 * S, 0.020 * S, L.armLen * 0.78, 0.007 * S, 2, 2.5)), matWood);
        armWoodBase.position.set(ax, L.armH + 0.016 * S, -0.02 * S);

        const armPad = markNamedPart(makeMesh(`armrest_pad_${tag}`, makeRoundedBox(0.068 * S, 0.034 * S, L.armLen * 0.74, 0.016 * S, 2, 2.25), matLeather));
        armPad.position.set(ax, L.armH + 0.038 * S, -0.02 * S);

        const sideShield = makeMesh(`armrest_side_plate_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.016 * S, 0.095 * S, 0.28 * S, 0.006 * S, 2, 2.5)), matChrome);
        sideShield.position.set(ax - sgn * 0.012 * S, 0.105 * S, -0.01 * S);

        swivelPivot.add(armRail, armWoodBase, armPad, sideShield);
    }

    // Right-side (-X) Chrome Recline Lever
    const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', swivelPivot, [-(L.seatW * 0.5 + 0.044 * S), 0.075 * S, -0.09 * S], {
        role: 'recline_lever', kind: 'rigid_pivot', axes: ['x'], limitsDeg: { x: [-36, 20] }
    }));
    const leverOff = makeOffsetGroup(leverPivot, 'lever_pull_offset', { rot: [-reclineAmount * 0.48, 0, 0] });
    makeStrutBetween('recline_lever_rod', [0, 0, 0], [-0.028 * S, 0.145 * S, 0.065 * S], 0.009 * S, matChrome, { parent: leverOff, embed: 0.008 * S });
    const leverKnob = makeMesh('recline_lever_knob', new THREE.SphereGeometry(L.rKnob, 12, 10), matWood);
    leverKnob.position.set(-0.028 * S, 0.150 * S, 0.068 * S);
    const leverHub = makeMesh('recline_lever_hub', makeRoundedBox(0.026 * S, 0.044 * S, 0.044 * S, 0.008 * S, 1, 2.5), matCastIron);
    leverOff.add(leverKnob, leverHub);

    // Optional Left-side (+X) Barber Clipper Tray / Holster (Hero Asymmetry)
    if (hasHeadrestAndTray) {
        const trayX = L.seatW * 0.5 + 0.098 * S;
        makeStrutBetween('barber_tray_bracket', [L.seatW * 0.5 + 0.030 * S, L.armH - 0.06 * S, 0.04 * S], [trayX - 0.03 * S, L.armH - 0.045 * S, 0.04 * S], 0.010 * S, matChrome, { parent: swivelPivot, embed: 0.012 * S });
        const trayPan = markNamedPart(makeMesh('barber_side_tray', makeRecessedPanel(0.115 * S, 0.028 * S, 0.19 * S, 0.012 * S, 0.018 * S, 0.005 * S, { upAxis: '+y' }), matChrome));
        trayPan.position.set(trayX, L.armH - 0.040 * S, 0.04 * S);
        const trayMat = makeMesh('barber_tray_mat', makeRoundedBox(0.088 * S, 0.006 * S, 0.160 * S, 0.003 * S, 1, 2.6), matRubber);
        trayMat.position.set(trayX, L.armH - 0.042 * S, 0.04 * S);
        swivelPivot.add(trayPan, trayMat);
    }

    // 3. Reclining Backrest Assembly (-X tilts backward toward -Z)
    const backrestPivot = markNamedPart(mountPivotAtLocal('backrest_pivot', swivelPivot, [0, 0.085 * S, -L.seatD * 0.44], {
        role: 'backrest_recline', kind: 'rigid_pivot', axes: ['x'],
        limitsDeg: { x: [-48, 5] }, defaultOpenRatio: reclineAmount
    }));
    const backrestOff = makeOffsetGroup(backrestPivot, 'backrest_recline_offset', { rot: [-(0.12 + reclineAmount * 0.62), 0, 0] });

    // Cast-chrome rear backrest shell with recessed rear bay & vintage barber crest
    const backShell = markNamedPart(makeMesh('backrest_chrome_shell', bakeConvexEdgeHighlight(makeRecessedPanel(L.seatW * 0.92, L.backH, 0.044 * S, 0.036 * S, 0.018 * S, 0.008 * S, { face: '-z' })), matChrome));
    backShell.position.set(0, L.backH * 0.5 + 0.02 * S, -0.036 * S);
    backrestOff.add(backShell);

    const crestPlate = makeMesh('backrest_rear_crest_plate', makeLatheProfile([
        [0, -0.006 * S], [0.072 * S, -0.006 * S], [0.068 * S, 0.006 * S], [0, 0.006 * S]
    ], 18), matCastIron);
    crestPlate.rotation.x = Math.PI * 0.5;
    crestPlate.position.set(0, L.backH * 0.62 + 0.02 * S, -0.056 * S);
    backrestOff.add(crestPlate);
    mountSurfaceDecal('backrest_crest_decal', crestPlate, matCrestDecal, [0.122 * S, 0.122 * S], {
        face: '-z', shape: 'circle', surfaceOffset: 0.0045, conformToSurface: 'auto', parent: backrestOff
    });

    // Main padded leather backrest & 3 horizontal tuck-and-roll bolsters
    const backCushion = markNamedPart(makeMesh('backrest_cushion_main', makeRoundedBox(L.seatW * 0.88, L.backH * 0.94, L.backThick, 0.036 * S, 3, 2.2), matLeather));
    backCushion.position.set(0, L.backH * 0.5 + 0.02 * S, 0.022 * S);
    backrestOff.add(backCushion);

    for (let i = 0; i < 3; i++) {
        const ribY = (0.145 + i * 0.135) * S;
        const rib = makeMesh(`backrest_rib_${i + 1}`, makeRoundedBox(L.seatW * 0.78, 0.102 * S, 0.044 * S, 0.020 * S, 2, 2.2), matLeather);
        rib.position.set(0, ribY, 0.056 * S);
        backrestOff.add(rib);
    }

    // Side lumbar bolsters & chrome horseshoe trim frame
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const wing = makeMesh(`backrest_bolster_${tag}`, makeRoundedBox(0.064 * S, L.backH * 0.84, 0.088 * S, 0.026 * S, 2, 2.25), matLeather);
        wing.position.set(sgn * (L.seatW * 0.43), L.backH * 0.48 + 0.02 * S, 0.042 * S);
        backrestOff.add(wing);
    }

    const hoopW = L.seatW * 0.48;
    const hoopGeo = makeTaperedTube([
        [-hoopW, 0.02 * S, -0.015 * S],
        [-hoopW, L.backH * 0.90, -0.015 * S],
        [-hoopW * 0.78, L.backH + 0.035 * S, -0.015 * S],
        [0, L.backH + 0.046 * S, -0.015 * S],
        [hoopW * 0.78, L.backH + 0.035 * S, -0.015 * S],
        [hoopW, L.backH * 0.90, -0.015 * S],
        [hoopW, 0.02 * S, -0.015 * S]
    ], 0.014 * S, 20, 8);
    const backHoop = makeMesh('backrest_chrome_hoop', hoopGeo, matChrome);
    backrestOff.add(backHoop);

    // Optional Telescoping Headrest & Rear Barber Towel Bar
    if (hasHeadrestAndTray) {
        const hrBaseY = L.backH + 0.03 * S;
        const hrTopY = hrBaseY + 0.155 * S;
        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            makeStrutBetween(`headrest_post_${tag}`, [sgn * 0.058 * S, hrBaseY - 0.04 * S, -0.010 * S], [sgn * 0.058 * S, hrTopY, 0.008 * S], 0.009 * S, matChrome, { parent: backrestOff, embed: 0.010 * S });
        }
        const hrCollar = makeMesh('headrest_lock_collar', makeRoundedBox(0.165 * S, 0.026 * S, 0.038 * S, 0.008 * S, 2, 2.5), matCastIron);
        hrCollar.position.set(0, hrBaseY + 0.012 * S, -0.006 * S);

        const hrPillow = markNamedPart(makeMesh('headrest_pillow', makeRoundedBox(L.seatW * 0.46, 0.115 * S, 0.092 * S, 0.040 * S, 3, 2.2), matLeather));
        hrPillow.position.set(0, hrTopY + 0.036 * S, 0.024 * S);
        const hrPipe = makeMesh('headrest_piping', makeRoundedBox(L.seatW * 0.472, 0.020 * S, 0.096 * S, 0.008 * S, 2, 2.4), matPiping);
        hrPipe.position.set(0, hrTopY + 0.036 * S, 0.024 * S);
        backrestOff.add(hrCollar, hrPillow, hrPipe);

        // Rear chrome barber towel rail + folded cotton towel
        const railW = L.seatW * 0.34, railY = L.backH * 0.30 + 0.02 * S;
        const towelRailGeo = makeTaperedTube([
            [-railW, railY, -0.048 * S],
            [-railW, railY, -0.105 * S],
            [railW, railY, -0.105 * S],
            [railW, railY, -0.048 * S]
        ], 0.0095 * S, 16, 8);
        const towelRail = makeMesh('rear_towel_rail', towelRailGeo, matChrome);
        const foldedTowel = markNamedPart(makeMesh('rear_barber_towel', makeRoundedBox(railW * 1.35, 0.17 * S, 0.036 * S, 0.014 * S, 2, 2.2), matTowel));
        foldedTowel.position.set(0.015 * S, railY - 0.072 * S, -0.105 * S);
        backrestOff.add(towelRail, foldedTowel);
    }

    // 4. Articulated Calf-Rest & Cantilevered Footrest (-X lifts forward & upward)
    const footrestPivot = markNamedPart(mountPivotAtLocal('footrest_pivot', swivelPivot, [0, 0.018 * S, L.seatD * 0.44], {
        role: 'footrest_lift', kind: 'rigid_pivot', axes: ['x'],
        limitsDeg: { x: [-55, 5] }, defaultOpenRatio: reclineAmount
    }));
    const footrestOff = makeOffsetGroup(footrestPivot, 'footrest_lift_offset', { rot: [-reclineAmount * 0.68, 0, 0] });

    const footDropY = -0.255 * S;
    const footFwdZ = 0.215 * S;
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const fx = sgn * (L.footW * 0.44);
        makeStrutBetween(`footrest_arm_${tag}`, [fx, 0.012 * S, -0.015 * S], [fx, footDropY + 0.015 * S, footFwdZ - 0.055 * S], 0.013 * S, matChrome, { parent: footrestOff, embed: 0.012 * S });
    }

    const calfPad = markNamedPart(makeMesh('calf_rest_pad', makeRoundedBox(L.footW * 0.92, 0.145 * S, 0.056 * S, 0.022 * S, 2, 2.25), matLeather));
    calfPad.position.set(0, -0.095 * S, 0.068 * S);
    calfPad.rotation.x = -0.46;
    footrestOff.add(calfPad);

    const footPlate = markNamedPart(makeMesh('footrest_step_plate', bakeConvexEdgeHighlight(makeRoundedBox(L.footW, 0.024 * S, 0.165 * S, 0.008 * S, 2, 2.45)), matChrome));
    footPlate.position.set(0, footDropY, footFwdZ);
    footrestOff.add(footPlate);

    for (let t = -1; t <= 1; t++) {
        const tread = makeMesh(`footrest_tread_${t + 2}`, makeRoundedBox(L.footW * 0.84, 0.010 * S, 0.024 * S, 0.004 * S, 1, 2.5), matRubber);
        tread.position.set(0, footDropY + 0.014 * S, footFwdZ + t * 0.044 * S);
        footrestOff.add(tread);
    }

    const heelLoopGeo = makeTaperedTube([
        [-L.footW * 0.44, footDropY + 0.005 * S, footFwdZ - 0.06 * S],
        [-L.footW * 0.44, footDropY + 0.065 * S, footFwdZ - 0.08 * S],
        [L.footW * 0.44, footDropY + 0.065 * S, footFwdZ - 0.08 * S],
        [L.footW * 0.44, footDropY + 0.005 * S, footFwdZ - 0.06 * S]
    ], 0.010 * S, 14, 8);
    const heelLoop = makeMesh('footrest_heel_bar', heelLoopGeo, matChrome);
    footrestOff.add(heelLoop);

    // 5. Sockets & Analytical Colliders
    addSocket('seat_point', swivelPivot, [0, L.seatTopLocalY, 0.02 * S], [0, 0, 0], {
        accepts: ['character_rider', 'prop_small', 'pickup']
    });
    if (hasHeadrestAndTray) {
        addSocket('cup_slot', swivelPivot, [L.seatW * 0.5 + 0.098 * S, L.armH - 0.036 * S, 0.04 * S], [0, 0, 0], {
            accepts: ['prop_small', 'pickup', 'tool']
        });
    }

    addAutoCollider([rubberBase, baseBell, pumpHousing], { name: 'col_barber_pedestal', type: 'capsule', parentNode: animGroup, layer: 'prop' });
    addAutoCollider(swivelPivot, { name: 'col_barber_seat', type: 'box', parentNode: swivelPivot, layer: 'prop' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}