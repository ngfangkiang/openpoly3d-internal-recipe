// Asset: tattoo_parlor_bed | Pack: retail_shop | OpenPoly3D V1.0 Recipe
// Hydraulic reclining tattoo parlor bed with tufted leather cushions, sliding sterile supply drawer, rear manifold & studio ring lamp.
export const meta = {
    id: 'tattoo_parlor_bed',
    name: 'Tattoo Parlor Bed',
    pack: 'retail_shop',
    archetype: 'ergonomic_furniture',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.05, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['reclining_bed', 'hydraulic_chair', 'ergonomic_seating', 'openable_drawer'],
    sceneTags: ['tattoo', 'parlor', 'bed', 'chair', 'hydraulic', 'leather', 'studio', 'furniture', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'obsidian_chrome', options: ['obsidian_chrome', 'oxblood_brass', 'emerald_ink'] },
        bedWidth: { type: 'number', group: 'proportion', default: 0.72, min: 0.62, max: 0.84, step: 0.04 },
        hasArmrestsAndTray: { type: 'boolean', group: 'structure', default: true },
        reclineAmount: { type: 'number', group: 'state', default: 0.35, min: 0.0, max: 1.0, step: 0.05 },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Obsidian Studio Chair',
            values: { colorway: 'obsidian_chrome', bedWidth: 0.72, hasArmrestsAndTray: true, reclineAmount: 0.35, openAmount: 0.0, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Upright Chair',
            values: { colorway: 'obsidian_chrome', bedWidth: 0.62, hasArmrestsAndTray: false, reclineAmount: 0.0, openAmount: 0.0, nightMode: false, scale: 0.90 }
        },
        grand_max: {
            label: 'Wide Flat Oxblood Bed',
            values: { colorway: 'oxblood_brass', bedWidth: 0.84, hasArmrestsAndTray: true, reclineAmount: 1.0, openAmount: 0.8, nightMode: false, scale: 1.10 }
        },
        night_or_state: {
            label: 'Late Night Ink Session',
            values: { colorway: 'emerald_ink', bedWidth: 0.76, hasArmrestsAndTray: true, reclineAmount: 0.65, openAmount: 0.4, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Minimalist Flat Lounge',
            values: { colorway: 'oxblood_brass', bedWidth: 0.68, hasArmrestsAndTray: false, reclineAmount: 0.85, openAmount: 0.2, nightMode: false, scale: 1.05 }
        }
    },
    relatedAssets: ['tattoo_ink_cart', 'tattoo_armrest_stand', 'parlor_neon_sign', 'artist_rolling_stool'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup, mountOnBounds,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube,
        makeStrutBetween, buildTelescopingPiston, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['obsidian_chrome', 'oxblood_brass', 'emerald_ink'], 'obsidian_chrome');
    const bedWidth = clamp(options.bedWidth, 0.62, 0.84, 0.72);
    const hasArmrestsAndTray = options.hasArmrestsAndTray !== undefined ? Boolean(options.hasArmrestsAndTray) : true;
    const reclineAmount = clamp(options.reclineAmount, 0.0, 1.0, 0.35);
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, bedWidth, hasArmrestsAndTray, reclineAmount, openAmount, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        obsidian_chrome: {
            leather: '#282C34', bolster: '#353B46', frame: '#2B303A',
            metal: '#C2CDD8', trim: '#D4A24C', rubber: '#1E2228',
            glow: '#00E5FF', inkA: '#C93B4B', inkB: '#2F6FD6', inkC: '#3B8C5A'
        },
        oxblood_brass: {
            leather: '#6B242B', bolster: '#4F1A20', frame: '#2B2628',
            metal: '#D4A24C', trim: '#B8C4D0', rubber: '#221E20',
            glow: '#FF9E2C', inkA: '#FF3B6B', inkB: '#D4A24C', inkC: '#2F6FD6'
        },
        emerald_ink: {
            leather: '#214E3E', bolster: '#17382C', frame: '#252C30',
            metal: '#B8C4D0', trim: '#D4A24C', rubber: '#1B2024',
            glow: '#FF3B6B', inkA: '#00E5FF', inkB: '#FF9E2C', inkC: '#C93B4B'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.obsidian_chrome;
    const glowHex = resolveHex(options.accentColor, pal.glow);

    const L = strictLayout({
        S,
        bedW: bedWidth * S,
        seatD: 0.56 * S,
        seatThick: 0.115 * S,
        seatTopY: 0.50 * S,
        hingeY: 0.43 * S,
        baseW: 0.56 * S,
        baseD: 0.86 * S,
        baseH: 0.058 * S,
        footH: 0.022 * S,
        colBotY: 0.072 * S,
        colTopY: 0.34 * S,
        chassisW: Math.max(0.46, bedWidth * 0.72) * S,
        chassisH: 0.11 * S,
        chassisD: 0.54 * S,
        chassisY: 0.365 * S,
        backLen: 0.68 * S,
        backThick: 0.105 * S,
        legLen: 0.44 * S,
        legThick: 0.095 * S,
        drawerW: Math.max(0.32, bedWidth * 0.50) * S,
        drawerH: 0.082 * S,
        drawerD: 0.40 * S,
        drawerStroke: 0.28 * S,
        reclineBackRad: -(0.22 + reclineAmount * (Math.PI * 0.5 - 0.22)),
        reclineLegRad: -(0.16 + reclineAmount * (Math.PI * 0.5 - 0.16)),
        smooth: clamp(roleProfile.smoothness, 2.2, 2.55, 2.35)
    });

    const matLeather = makeMat('mat_bed_leather', 'primary_surface', {
        color: pal.leather, roughness: 0.68, metalness: 0.03, microKind: 'leather', weathering: 'subtle'
    });
    const matBolster = makeMat('mat_bed_bolster', 'secondary_trim', {
        color: pal.bolster, roughness: 0.74, metalness: 0.02, microKind: 'leather'
    });
    const matFrame = makeMat('mat_bed_frame', 'metal_hardware', {
        color: pal.frame, roughness: 0.36, metalness: 0.52, hdrMetalness: 0.84, weathering: 'subtle'
    });
    const matMetal = makeMat('mat_bed_chrome', 'metal_hardware', {
        color: pal.metal, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92
    });
    const matTrim = makeMat('mat_bed_trim', 'metal_hardware', {
        color: pal.trim, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.88
    });
    const matRubber = makeMat('mat_bed_rubber', 'secondary_trim', {
        color: pal.rubber, roughness: 0.88, metalness: 0.02, microKind: 'rubber'
    });
    const matPaper = makeMat('mat_bed_paper', 'cloth_accent', {
        color: '#EEF5FB', roughness: 0.84, metalness: 0.0, microKind: 'cloth_fold'
    });
    const matInkA = makeMat('mat_ink_red', 'secondary_trim', { color: pal.inkA, roughness: 0.18, metalness: 0.08 });
    const matInkB = makeMat('mat_ink_blue', 'secondary_trim', { color: pal.inkB, roughness: 0.18, metalness: 0.08 });
    const matInkC = makeMat('mat_ink_green', 'secondary_trim', { color: pal.inkC, roughness: 0.18, metalness: 0.08 });
    const matGlow = makeMat('mat_bed_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.22,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    const decalPlaque = makeCanvasDecal('mat_bed_plaque', (ctx, w, h) => {
        ctx.fillStyle = '#1E232A';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#D4A24C';
        ctx.lineWidth = 10;
        ctx.strokeRect(10, 10, w - 20, h - 20);
        ctx.fillStyle = '#D4A24C';
        ctx.font = 'bold 46px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('INK CRAFT PRO', w * 0.5, h * 0.38, w - 48);
        ctx.fillStyle = '#B8C4D0';
        ctx.font = 'bold 26px sans-serif';
        ctx.fillText('HYDRAULIC SERIES 09', w * 0.5, h * 0.68, w - 56);
    }, { width: 512, height: 192, roughness: 0.34, metalness: 0.35, transparent: false });

    const decalGauge = makeCanvasDecal('mat_hydraulic_gauge', (ctx, w, h) => {
        const cx = w * 0.5, cy = h * 0.5, r = w * 0.44;
        ctx.fillStyle = '#EEF5FB';
        ctx.beginPath();
        ctx.arc(cx, cy, r, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#2B303A';
        ctx.lineWidth = 10;
        ctx.stroke();
        for (let i = 0; i <= 8; i++) {
            const ang = Math.PI * 0.78 + (i / 8) * Math.PI * 1.44;
            ctx.strokeStyle = i >= 6 ? '#C93B4B' : '#2B303A';
            ctx.lineWidth = i % 2 === 0 ? 6 : 3;
            ctx.beginPath();
            ctx.moveTo(cx + Math.cos(ang) * r * 0.68, cy + Math.sin(ang) * r * 0.68);
            ctx.lineTo(cx + Math.cos(ang) * r * 0.88, cy + Math.sin(ang) * r * 0.88);
            ctx.stroke();
        }
        ctx.strokeStyle = '#C93B4B';
        ctx.lineWidth = 7;
        ctx.beginPath();
        ctx.moveTo(cx, cy);
        ctx.lineTo(cx + r * 0.52, cy - r * 0.42);
        ctx.stroke();
        ctx.fillStyle = '#2B303A';
        ctx.beginPath();
        ctx.arc(cx, cy, 12, 0, Math.PI * 2);
        ctx.fill();
        ctx.font = 'bold 24px sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText('BAR', cx, cy + r * 0.52, w * 0.5);
    }, { size: 256, roughness: 0.16, metalness: 0.1, clipCircle: true });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.obsidian_chrome;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_bed_leather) matByName.mat_bed_leather.color.set(p.leather);
        if (matByName.mat_bed_bolster) matByName.mat_bed_bolster.color.set(p.bolster);
        if (matByName.mat_bed_frame) matByName.mat_bed_frame.color.set(p.frame);
        if (matByName.mat_bed_chrome) matByName.mat_bed_chrome.color.set(p.metal);
        if (matByName.mat_bed_trim) matByName.mat_bed_trim.color.set(p.trim);
        if (matByName.mat_bed_rubber) matByName.mat_bed_rubber.color.set(p.rubber);
        if (matByName.mat_bed_glow) {
            matByName.mat_bed_glow.color.set(g);
            setDayEmissive(matByName.mat_bed_glow, g, 0.22);
            setNightEmissive(matByName.mat_bed_glow, g, 1.55);
        }
    });

    // 1. Heavy Hydraulic Base, Leveling Feet & Foot Pump Pedal
    const basePlate = markNamedPart(makeMesh('hydraulic_base_plate', bakeConvexEdgeHighlight(makeRoundedBox(L.baseW, L.baseH, L.baseD, 0.022 * S, 2, L.smooth)), matFrame));
    basePlate.position.set(0, L.footH + L.baseH * 0.5 - 0.004 * S, 0);
    animGroup.add(basePlate);

    const baseRim = makeMesh('hydraulic_base_trim', makeRoundedBox(L.baseW - 0.04 * S, 0.014 * S, L.baseD - 0.04 * S, 0.012 * S, 2, 2.5), matMetal);
    baseRim.position.set(0, L.footH + L.baseH + 0.002 * S, 0);
    animGroup.add(baseRim);

    const baseLedStrip = makeMesh('base_status_led', makeRoundedBox(L.baseW * 0.42, 0.012 * S, 0.012 * S, 0.004 * S, 1, 2.5), matGlow, false);
    baseLedStrip.position.set(0, L.footH + L.baseH * 0.5, L.baseD * 0.5 + 0.004 * S);
    animGroup.add(baseLedStrip);

    const footGeo = makeLatheProfile([[0, 0], [0.036 * S, 0], [0.038 * S, 0.008 * S], [0.028 * S, L.footH + 0.008 * S], [0, L.footH + 0.008 * S]], 10);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const foot = makeMesh(`base_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matRubber);
            foot.position.set(sx * (L.baseW * 0.5 - 0.065 * S), 0, sz * (L.baseD * 0.5 - 0.08 * S));
            animGroup.add(foot);
        }
    }
    footGeo.dispose();

    const shroudGeo = makeLatheProfile([
        [0, 0], [0.145 * S, 0], [0.142 * S, 0.028 * S], [0.105 * S, 0.055 * S],
        [0.095 * S, 0.145 * S], [0.082 * S, 0.155 * S], [0, 0.155 * S]
    ], 14);
    const hydraulicShroud = markNamedPart(makeMesh('hydraulic_shroud', shroudGeo, matMetal));
    hydraulicShroud.position.set(0, L.colBotY, -0.02 * S);
    animGroup.add(hydraulicShroud);
    shroudGeo.dispose();

    const pistonGeo = makeLatheProfile([[0, 0], [0.058 * S, 0], [0.058 * S, 0.14 * S], [0, 0.14 * S]], 12);
    const hydraulicPiston = makeMesh('hydraulic_lift_piston', pistonGeo, matTrim);
    hydraulicPiston.position.set(0, L.colBotY + 0.14 * S, -0.02 * S);
    animGroup.add(hydraulicPiston);
    pistonGeo.dispose();

    const pedalBarGeo = makeTaperedTube([
        [-0.14 * S, L.colBotY + 0.065 * S, -0.06 * S],
        [-0.17 * S, L.colBotY + 0.055 * S, -0.34 * S],
        [0.0, L.colBotY + 0.055 * S, -0.37 * S],
        [0.17 * S, L.colBotY + 0.055 * S, -0.34 * S],
        [0.14 * S, L.colBotY + 0.065 * S, -0.06 * S]
    ], 0.013 * S, 18, 8);
    const pedalBar = markNamedPart(makeMesh('hydraulic_foot_pedal', pedalBarGeo, matMetal));
    animGroup.add(pedalBar);

    const pedalPad = makeMesh('hydraulic_pedal_pad', makeRoundedBox(0.24 * S, 0.022 * S, 0.048 * S, 0.008 * S, 1, 2.5), matRubber);
    pedalPad.position.set(0, L.colBotY + 0.055 * S, -0.365 * S);
    animGroup.add(pedalPad);

    // 2. Under-Seat Steel Chassis, Rear Service Manifold & Prismatic Supply Drawer
    const chassisBox = markNamedPart(makeMesh('seat_chassis_box', bakeConvexEdgeHighlight(makeRoundedBox(L.chassisW, L.chassisH, L.chassisD, 0.016 * S, 2, 2.5)), matFrame));
    chassisBox.position.set(0, L.chassisY, 0);
    animGroup.add(chassisBox);

    const rearManifold = markNamedPart(makeMesh('rear_service_manifold', makeRecessedPanel(L.chassisW * 0.78, L.chassisH * 0.86, 0.032 * S, 0.014 * S, 0.014 * S, 0.004 * S, { upAxis: '-z' }), matMetal));
    rearManifold.position.set(0, L.chassisY, -L.chassisD * 0.5 - 0.012 * S);
    animGroup.add(rearManifold);

    const rGauge = 0.030 * S;
    const gaugeGeo = makeLatheProfile([[0, 0], [rGauge, 0], [rGauge, 0.022 * S], [rGauge * 0.86, 0.024 * S], [0, 0.024 * S]], 12);
    const gaugeBody = makeMesh('hydraulic_pressure_gauge', gaugeGeo, matTrim);
    gaugeBody.rotation.x = -Math.PI * 0.5;
    gaugeBody.position.set(L.chassisW * 0.24, L.chassisY + 0.005 * S, -L.chassisD * 0.5 - 0.018 * S);
    animGroup.add(gaugeBody);
    gaugeGeo.dispose();
    mountSurfaceDecal('decal_pressure_gauge', gaugeBody, decalGauge, [rGauge * 1.65, rGauge * 1.65], {
        face: '+y', shape: 'circle', surfaceOffset: 0.0035 * S, parent: gaugeBody
    });

    const hoseGeo = makeTaperedTube([
        [-L.chassisW * 0.22, L.chassisY - 0.01 * S, -L.chassisD * 0.5 - 0.01 * S],
        [-L.chassisW * 0.26, L.chassisY - 0.10 * S, -L.chassisD * 0.5 - 0.06 * S],
        [-0.08 * S, L.colBotY + 0.09 * S, -0.14 * S],
        [-0.05 * S, L.colBotY + 0.06 * S, -0.05 * S]
    ], 0.010 * S, 14, 7);
    const hydraulicHose = makeMesh('rear_hydraulic_hose', hoseGeo, matRubber);
    animGroup.add(hydraulicHose);

    const drawerPivot = markNamedPart(mountPivotAtLocal('drawer_supply_pivot', animGroup, [0, L.chassisY - 0.004 * S, L.chassisD * 0.5 - 0.01 * S], {
        role: 'drawer_slide', kind: 'prismatic_slide', axes: ['z'],
        limitsMeters: { z: [0, L.drawerStroke] }, defaultOpenRatio: openAmount
    }));
    const drawerOff = makeOffsetGroup(drawerPivot, 'drawer_supply_offset', { pos: [0, 0, openAmount * L.drawerStroke] });
    const drawerTray = markNamedPart(makeMesh('supply_drawer_box', makeRecessedPanel(L.drawerW, L.drawerH, L.drawerD, 0.016 * S, L.drawerH * 0.76, 0.005 * S, { upAxis: '+y' }), matMetal));
    drawerTray.position.set(0, 0, -L.drawerD * 0.5);
    const drawerFront = makeMesh('supply_drawer_front', bakeConvexEdgeHighlight(makeRoundedBox(L.drawerW + 0.016 * S, L.drawerH + 0.010 * S, 0.022 * S, 0.007 * S, 2, 2.5)), matFrame);
    drawerFront.position.set(0, 0, 0.008 * S);
    const drawerHandle = makeMesh('supply_drawer_handle', bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.016 * S, 0.022 * S, 0.005 * S, 1, 2.5)), matTrim);
    drawerHandle.position.set(0, 0, 0.024 * S);
    drawerOff.add(drawerTray, drawerFront, drawerHandle);

    const rBottle = 0.016 * S;
    const bottleGeo = makeLatheProfile([[0, 0], [rBottle, 0], [rBottle, 0.042 * S], [rBottle * 0.45, 0.052 * S], [rBottle * 0.45, 0.064 * S], [0, 0.064 * S]], 8);
    const inkMats = [matInkA, matInkB, matInkC];
    for (let i = 0; i < 3; i++) {
        const b = makeMesh(`drawer_ink_bottle_${i + 1}`, bottleGeo, inkMats[i]);
        b.position.set((i - 1) * 0.052 * S, -L.drawerH * 0.36, -L.drawerD * 0.32);
        drawerOff.add(b);
    }

    // 3. Plush Tufted Seat Cushion & Side Bolsters
    const seatCushion = markNamedPart(makeMesh('bed_seat_cushion', makeRoundedBox(L.bedW, L.seatThick, L.seatD, 0.042 * S, 3, 2.25), matLeather));
    seatCushion.position.set(0, L.seatTopY - L.seatThick * 0.5, 0);
    animGroup.add(seatCushion);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const bolster = makeMesh(`seat_bolster_${tag}`, makeRoundedBox(0.088 * S, L.seatThick * 0.82, L.seatD * 0.90, 0.032 * S, 2, 2.2), matBolster);
        bolster.position.set(sgn * (L.bedW * 0.5 - 0.034 * S), L.seatTopY - L.seatThick * 0.38, 0);
        animGroup.add(bolster);
    }
    const seatSeam = makeMesh('seat_tuft_seam', makeRoundedBox(L.bedW * 0.78, 0.012 * S, 0.022 * S, 0.005 * S, 1, 2.4), matBolster);
    seatSeam.position.set(0, L.seatTopY - 0.002 * S, -0.02 * S);
    animGroup.add(seatSeam);

    // 4. Articulated Reclining Backrest + Horseshoe Headrest + Rear Plaque
    const backrestPivot = markNamedPart(mountPivotAtLocal('backrest_pivot', animGroup, [0, L.hingeY, -L.seatD * 0.5 + 0.015 * S], {
        role: 'recline_backrest', kind: 'rigid_pivot', order: 'XYZ', axes: ['x'],
        limitsDeg: { x: [-90, 0] }, defaultOpenRatio: reclineAmount
    }));
    const backrestOff = makeOffsetGroup(backrestPivot, 'backrest_recline_offset', { rot: [L.reclineBackRad, 0, 0] });

    const backShell = markNamedPart(makeMesh('backrest_rear_shell', bakeConvexEdgeHighlight(makeRoundedBox(L.bedW * 0.88, L.backLen * 0.92, 0.034 * S, 0.014 * S, 2, 2.5)), matFrame));
    backShell.position.set(0, L.backLen * 0.50, -L.backThick * 0.44);
    const backRecess = makeMesh('backrest_rear_panel', makeRecessedPanel(L.bedW * 0.68, L.backLen * 0.62, 0.024 * S, 0.020 * S, 0.012 * S, 0.004 * S, { upAxis: '-z' }), matFrame);
    backRecess.position.set(0, L.backLen * 0.50, -L.backThick * 0.58);
    const backCushion = markNamedPart(makeMesh('backrest_cushion', makeRoundedBox(L.bedW * 0.96, L.backLen, L.backThick, 0.042 * S, 3, 2.25), matLeather));
    backCushion.position.set(0, L.backLen * 0.50, 0.014 * S);
    backrestOff.add(backShell, backRecess, backCushion);

    const plaqueFrame = makeMesh('backrest_plaque_frame', makeRoundedBox(0.24 * S, 0.092 * S, 0.014 * S, 0.005 * S, 1, 2.5), matTrim);
    mountOnBounds(plaqueFrame, backRecess, '-z', 0.002 * S, [0, 0.06 * S, 0], backrestOff);
    mountSurfaceDecal('decal_studio_plaque', plaqueFrame, decalPlaque, [0.215 * S, 0.078 * S], {
        face: '-z', surfaceOffset: 0.004 * S, parent: plaqueFrame
    });

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const bBolster = makeMesh(`backrest_bolster_${tag}`, makeRoundedBox(0.085 * S, L.backLen * 0.82, L.backThick * 0.88, 0.030 * S, 2, 2.2), matBolster);
        bBolster.position.set(sgn * (L.bedW * 0.46 - 0.028 * S), L.backLen * 0.48, 0.028 * S);
        const hingeKnuckle = makeMesh(`backrest_hinge_${tag}`, makeRoundedBox(0.036 * S, 0.072 * S, 0.072 * S, 0.012 * S, 2, 2.4), matMetal);
        hingeKnuckle.position.set(sgn * (L.chassisW * 0.48), 0.01 * S, -0.01 * S);
        const headRod = makeMesh(`headrest_rod_${tag}`, makeRoundedBox(0.018 * S, 0.11 * S, 0.018 * S, 0.006 * S, 1, 2.5), matMetal);
        headRod.position.set(sgn * 0.085 * S, L.backLen + 0.03 * S, 0.005 * S);
        backrestOff.add(bBolster, hingeKnuckle, headRod);
    }

    const headPillowBase = markNamedPart(makeMesh('headrest_cradle_pillow', makeRoundedBox(L.bedW * 0.54, 0.16 * S, 0.095 * S, 0.036 * S, 3, 2.2), matBolster));
    headPillowBase.position.set(0, L.backLen + 0.11 * S, 0.022 * S);
    const headPillowCrown = makeMesh('headrest_face_ring', makeTaperedTube([
        [-0.085 * S, L.backLen + 0.065 * S, 0.068 * S],
        [-0.105 * S, L.backLen + 0.135 * S, 0.074 * S],
        [0.0, L.backLen + 0.172 * S, 0.076 * S],
        [0.105 * S, L.backLen + 0.135 * S, 0.074 * S],
        [0.085 * S, L.backLen + 0.065 * S, 0.068 * S]
    ], 0.028 * S, 16, 8), matLeather);
    backrestOff.add(headPillowBase, headPillowCrown);

    // Coupled Hydraulic Recline Actuator
    buildTelescopingPiston(
        'recline_piston',
        animGroup, [0, L.chassisY - 0.02 * S, -L.chassisD * 0.36],
        backrestOff, [0, L.backLen * 0.36, -L.backThick * 0.56],
        [0.022 * S, 0.013 * S],
        { cylinder: matFrame, rod: matMetal },
        { embed: 0.016 * S, maxStrokeRatio: 1.85 }
    );

    // 5. Articulated Legrest + Foot Extension Bolster
    const legrestPivot = markNamedPart(mountPivotAtLocal('legrest_pivot', animGroup, [0, L.hingeY, L.seatD * 0.5 - 0.015 * S], {
        role: 'recline_legrest', kind: 'rigid_pivot', order: 'XYZ', axes: ['x'],
        limitsDeg: { x: [-90, 0] }, defaultOpenRatio: reclineAmount
    }));
    const legrestOff = makeOffsetGroup(legrestPivot, 'legrest_recline_offset', { rot: [L.reclineLegRad, 0, 0] });

    const legCushion = markNamedPart(makeMesh('legrest_cushion', makeRoundedBox(L.bedW * 0.90, L.legLen, L.legThick, 0.036 * S, 3, 2.25), matLeather));
    legCushion.position.set(0, -L.legLen * 0.50, 0.016 * S);
    const legFrame = makeMesh('legrest_underframe', makeRoundedBox(L.bedW * 0.74, L.legLen * 0.86, 0.028 * S, 0.010 * S, 2, 2.5), matFrame);
    legFrame.position.set(0, -L.legLen * 0.48, -L.legThick * 0.44);
    legrestOff.add(legCushion, legFrame);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const extRod = makeMesh(`footrest_ext_rod_${tag}`, makeRoundedBox(0.018 * S, 0.12 * S, 0.018 * S, 0.006 * S, 1, 2.5), matMetal);
        extRod.position.set(sgn * (L.bedW * 0.28), -L.legLen - 0.03 * S, 0.004 * S);
        legrestOff.add(extRod);
    }
    const footBolster = markNamedPart(makeMesh('footrest_ankle_bolster', makeRoundedBox(L.bedW * 0.82, 0.088 * S, 0.088 * S, 0.032 * S, 2, 2.2), matBolster));
    footBolster.position.set(0, -L.legLen - 0.09 * S, 0.014 * S);
    legrestOff.add(footBolster);

    // 6. Optional Armrests, Asymmetric Side Ink Tray & Studio Ring Lamp
    let trayTopPos = [0, L.seatTopY, 0];
    if (hasArmrestsAndTray) {
        const armX = L.bedW * 0.5 + 0.078 * S;
        const armY = L.seatTopY + 0.175 * S;
        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const armTube = makeTaperedTube([
                [sgn * (L.chassisW * 0.44), L.chassisY + 0.01 * S, 0.04 * S],
                [sgn * armX, L.chassisY + 0.02 * S, 0.04 * S],
                [sgn * armX, armY - 0.025 * S, 0.04 * S]
            ], 0.016 * S, 14, 8);
            const armBracket = makeMesh(`armrest_bracket_${tag}`, armTube, matMetal);
            const armPad = markNamedPart(makeMesh(`armrest_pad_${tag}`, makeRoundedBox(0.11 * S, 0.048 * S, 0.38 * S, 0.020 * S, 2, 2.25), matBolster));
            armPad.position.set(sgn * armX, armY, 0.04 * S);
            animGroup.add(armBracket, armPad);
        }

        // Right-side (-X) Artist Sterile Ink Tray + Supplies
        const trayX = -(L.bedW * 0.5 + 0.25 * S);
        const trayY = L.seatTopY + 0.14 * S;
        const trayZ = 0.06 * S;
        makeStrutBetween('ink_tray_arm', [-L.chassisW * 0.44, L.chassisY + 0.01 * S, trayZ], [trayX, trayY - 0.015 * S, trayZ], 0.013 * S, matMetal, { parent: animGroup, embed: 0.015 * S });
        const inkTray = markNamedPart(makeMesh('artist_ink_tray', makeRecessedPanel(0.24 * S, 0.028 * S, 0.32 * S, 0.014 * S, 0.018 * S, 0.004 * S, { upAxis: '+y' }), matMetal));
        inkTray.position.set(trayX, trayY, trayZ);
        animGroup.add(inkTray);

        for (let i = 0; i < 3; i++) {
            const tb = makeMesh(`tray_ink_bottle_${i + 1}`, bottleGeo, inkMats[i]);
            tb.position.set(trayX - 0.055 * S, trayY - 0.004 * S, trayZ - 0.075 * S + i * 0.055 * S);
            animGroup.add(tb);
        }
        const rRoll = 0.036 * S;
        const rollGeo = makeLatheProfile([[0, 0], [rRoll, 0], [rRoll, 0.11 * S], [rRoll * 0.42, 0.11 * S], [0, 0.11 * S]], 12);
        const towelRoll = makeMesh('tray_paper_towel', rollGeo, matPaper);
        towelRoll.position.set(trayX + 0.048 * S, trayY - 0.004 * S, trayZ + 0.055 * S);
        animGroup.add(towelRoll);
        rollGeo.dispose();

        const gunBody = makeMesh('tattoo_machine_body', makeRoundedBox(0.032 * S, 0.032 * S, 0.095 * S, 0.008 * S, 1, 2.5), matTrim);
        gunBody.position.set(trayX + 0.042 * S, trayY + 0.012 * S, trayZ - 0.068 * S);
        gunBody.rotation.y = 0.35;
        animGroup.add(gunBody);
        trayTopPos = [trayX, trayY + 0.005 * S, trayZ];

        // Left-side (+X) Articulated Studio Ring Lamp
        const lampStartX = L.chassisW * 0.44;
        const lampHeadX = L.bedW * 0.5 + 0.14 * S;
        const lampHeadY = L.seatTopY + 0.78 * S;
        const lampHeadZ = -0.14 * S;
        const gooseGeo = makeTaperedTube([
            [lampStartX, L.chassisY + 0.02 * S, -0.16 * S],
            [L.bedW * 0.5 + 0.22 * S, L.seatTopY + 0.22 * S, -0.20 * S],
            [L.bedW * 0.5 + 0.26 * S, L.seatTopY + 0.62 * S, -0.22 * S],
            [lampHeadX, lampHeadY, lampHeadZ]
        ], [0.015 * S, 0.013 * S, 0.011 * S, 0.010 * S], 20, 8);
        const lampArm = markNamedPart(makeMesh('studio_lamp_gooseneck', gooseGeo, matFrame));
        animGroup.add(lampArm);

        const rLamp = 0.115 * S;
        const lampGroup = new THREE.Group();
        lampGroup.name = 'studio_ring_lamp_head';
        lampGroup.position.set(lampHeadX - 0.03 * S, lampHeadY - 0.02 * S, lampHeadZ + 0.03 * S);
        lampGroup.rotation.set(0.45, 0.25, 0.35);
        const lampRingHousing = makeMesh('ring_lamp_housing', new THREE.TorusGeometry(rLamp, 0.018 * S, 8, 20), matFrame);
        const lampRingGlow = makeMesh('ring_lamp_diffuser', new THREE.TorusGeometry(rLamp * 0.94, 0.010 * S, 6, 20), matGlow, false);
        lampRingGlow.position.set(0, 0, 0.012 * S);
        lampGroup.add(lampRingHousing, lampRingGlow);
        animGroup.add(lampGroup);
    }
    bottleGeo.dispose();

    // 7. Sockets & Analytical Colliders
    addSocket('seat_point', animGroup, [0, L.seatTopY, 0.02 * S], [0, 0, 0], {
        accepts: ['character_rider', 'prop_small', 'pickup']
    });
    addSocket('tabletop_center', animGroup, trayTopPos, [0, 0, 0], {
        accepts: ['prop_small', 'pickup']
    });
    addSocket('interior_socket', drawerOff, [0, -0.01 * S, -L.drawerD * 0.42], [0, 0, 0], {
        accepts: ['pickup', 'prop_small']
    });

    addAutoCollider([basePlate, chassisBox, seatCushion], { name: 'col_bed_base', type: 'box', parentNode: animGroup, layer: 'prop' });
    addAutoCollider([backCushion, headPillowBase], { name: 'col_bed_backrest', type: 'box', parentNode: backrestOff, layer: 'prop' });
    addAutoCollider([legCushion, footBolster], { name: 'col_bed_legrest', type: 'box', parentNode: legrestOff, layer: 'prop' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}