// Asset: urban_bar_stool | Pack: interior | OpenPoly3D V1.0 Recipe
// Industrial-loft swivel bar stool with splayed tubular steel legs, footrest ring, pneumatic spindle, contoured leather cushion, and optional curved backrest.

export const meta = {
    id: 'urban_bar_stool',
    name: 'Urban Bar Stool',
    pack: 'interior',
    archetype: 'ergonomic_furniture',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.32, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['seating_stool', 'swivel_seat', 'height_lever'],
    sceneTags: ['bar_stool', 'stool', 'furniture', 'interior', 'urban', 'industrial', 'loft', 'seating', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'loft_espresso', options: ['loft_espresso', 'bistro_brass', 'neon_slate'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        seatHeight: { type: 'number', group: 'proportion', default: 0.72, min: 0.56, max: 0.82, step: 0.02 },
        hasBackrest: { type: 'boolean', group: 'structure', default: true },
        swivelAngle: { type: 'number', group: 'state', default: 0, min: -45, max: 45, step: 15 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Loft Espresso Stool', values: { colorway: 'loft_espresso', accentColor: '', seatHeight: 0.72, hasBackrest: true, swivelAngle: 0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Counter Stool', values: { colorway: 'bistro_brass', accentColor: '', seatHeight: 0.58, hasBackrest: false, swivelAngle: 0, nightMode: false, scale: 0.90 } },
        grand_max: { label: 'Tall Bar Stool', values: { colorway: 'loft_espresso', accentColor: '', seatHeight: 0.80, hasBackrest: true, swivelAngle: 15, nightMode: false, scale: 1.10 } },
        night_or_state: { label: 'After-Hours Lounge', values: { colorway: 'neon_slate', accentColor: '#FF9E2C', seatHeight: 0.74, hasBackrest: true, swivelAngle: -15, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Backless Bistro Stool', values: { colorway: 'bistro_brass', accentColor: '#00E5FF', seatHeight: 0.70, hasBackrest: false, swivelAngle: 30, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['urban_bar_counter', 'industrial_pendant_lamp', 'bistro_high_table', 'loft_lounge_booth'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
        makeGroup, makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup,
        makeRoundedBox, makeLatheProfile, makeTaperedTube, makeCurvedPatch, makeStrutBetween,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['loft_espresso', 'bistro_brass', 'neon_slate'], 'loft_espresso');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const seatHeight = clamp(options.seatHeight, 0.56, 0.82, 0.72);
    const hasBackrest = options.hasBackrest !== undefined ? Boolean(options.hasBackrest) : true;
    const swivelAngle = clamp(options.swivelAngle, -45, 45, 0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, seatHeight, hasBackrest, swivelAngle, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        loft_espresso: { iron: '#2E333B', leather: '#6E3F26', wood: '#946137', brass: '#D4A24C', rubber: '#22252B', glow: '#FF9E2C' },
        bistro_brass: { iron: '#38404A', leather: '#8E3038', wood: '#BA8552', brass: '#DFB158', rubber: '#252930', glow: '#FFD56B' },
        neon_slate: { iron: '#252B36', leather: '#2E4F72', wood: '#5A6372', brass: '#B8C4D0', rubber: '#1C2028', glow: '#00E5FF' }
    };
    const pal = PALETTES[colorway] || PALETTES.loft_espresso;
    const glowHex = resolveHex(accentColor, pal.glow);

    const seatY = seatHeight * S;
    const cushionH = 0.072 * S;
    const panH = 0.028 * S;
    const swivelY = seatY - cushionH - panH + 0.008 * S;
    const hubY = swivelY - 0.026 * S;
    const footrestY = Math.max(0.20 * S, seatY * 0.34);
    const rBaseFoot = 0.228 * S;
    const rTopHub = 0.112 * S;
    const tRing = (footrestY - 0.020 * S) / Math.max(0.10 * S, hubY - 0.020 * S);
    const rFootRing = rBaseFoot + (rTopHub - rBaseFoot) * tRing;

    const L = strictLayout({
        S,
        seatY,
        cushionH,
        panH,
        swivelY,
        hubY,
        footrestY,
        rSeat: 0.188 * S,
        rPan: 0.172 * S,
        rBaseFoot,
        rTopHub,
        rFootRing,
        rFootTube: 0.0125 * S,
        rLegBot: 0.0165 * S,
        rLegTop: 0.0215 * S,
        rSpindle: 0.026 * S,
        backH: 0.145 * S,
        backW: 0.35 * S,
        backCenterY: panH + cushionH + 0.195 * S,
        backZ: -0.222 * S,
        swivelRad: (swivelAngle * Math.PI) / 180,
        smoothness: roleProfile.smoothness || 2.45
    });

    const matIron = makeMat('mat_stool_iron', 'primary_surface', {
        color: pal.iron, roughness: 0.42, metalness: 0.52, hdrMetalness: 0.84, microKind: 'metal', weathering: 'subtle'
    });
    const matLeather = makeMat('mat_stool_leather', 'cloth_accent', {
        color: pal.leather, roughness: 0.74, metalness: 0.02, microKind: 'leather'
    });
    const matWood = makeMat('mat_stool_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.70, metalness: 0.02
    });
    const matBrass = makeMat('mat_stool_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
    });
    const matRubber = makeMat('mat_stool_rubber', 'secondary_trim', {
        color: pal.rubber, roughness: 0.88, metalness: 0.02, microKind: 'rubber'
    });
    const matGlow = makeMat('mat_stool_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.18,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.18,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    const matPlaqueDecal = makeCanvasDecal('mat_stool_plaque_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.strokeStyle = '#3B2814';
        ctx.lineWidth = 4;
        ctx.strokeRect(8, 8, w - 16, h - 16);
        ctx.fillStyle = '#2B1B0C';
        ctx.font = 'bold 28px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('URBAN LOFT', w * 0.5, h * 0.40, w - 28);
        ctx.font = 'bold 16px sans-serif';
        ctx.fillText('FOUNDRY · NO. 04', w * 0.5, h * 0.72, w - 32);
    }, { width: 256, height: 128, roughness: 0.34, metalness: 0.45 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.loft_espresso;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_stool_iron) matByName.mat_stool_iron.color.set(p.iron);
        if (matByName.mat_stool_leather) matByName.mat_stool_leather.color.set(p.leather);
        if (matByName.mat_stool_wood) matByName.mat_stool_wood.color.set(p.wood);
        if (matByName.mat_stool_brass) matByName.mat_stool_brass.color.set(p.brass);
        if (matByName.mat_stool_rubber) matByName.mat_stool_rubber.color.set(p.rubber);
        if (matByName.mat_stool_glow) {
            matByName.mat_stool_glow.color.set(g);
            setDayEmissive(matByName.mat_stool_glow, g, 0.18);
            setNightEmissive(matByName.mat_stool_glow, g, 1.45);
        }
    });

    // --- 1. Stationary Base Frame (Splayed Legs, Leveling Feet, Footrest Ring, Spindle) ---
    const baseGroup = makeGroup('stool_base_frame');
    animGroup.add(baseGroup);

    const footPadGeo = makeLatheProfile([
        [0, 0], [0.025 * S, 0], [0.026 * S, 0.012 * S], [0.021 * S, 0.026 * S], [0, 0.026 * S]
    ], 12);
    const ferruleGeo = makeLatheProfile([
        [0, 0.020 * S], [0.0205 * S, 0.020 * S], [0.0215 * S, 0.056 * S], [0.0185 * S, 0.062 * S], [0, 0.062 * S]
    ], 12);
    const clampGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.036 * S, 0.044 * S, 0.008 * S, 2, L.smoothness));

    const legAngles = [
        { tag: 'fl', ang: Math.PI * 0.25 },
        { tag: 'fr', ang: Math.PI * 0.75 },
        { tag: 'br', ang: -Math.PI * 0.75 },
        { tag: 'bl', ang: -Math.PI * 0.25 }
    ];

    for (const { tag, ang } of legAngles) {
        const cx = Math.cos(ang);
        const cz = Math.sin(ang);
        const pBot = [cx * L.rBaseFoot, 0.020 * S, cz * L.rBaseFoot];
        const pTop = [cx * L.rTopHub, L.hubY, cz * L.rTopHub];
        const pRing = [cx * L.rFootRing, L.footrestY, cz * L.rFootRing];

        const legMesh = markNamedPart(makeStrutBetween(`stool_leg_${tag}`, pBot, pTop, [L.rLegBot, L.rLegTop], matIron, {
            parent: baseGroup, embedA: 0.010 * S, embedB: 0.018 * S, radialSeg: 10
        }));
        void legMesh;

        const pad = makeMesh(`foot_pad_${tag}`, footPadGeo, matRubber);
        pad.position.set(pBot[0], 0, pBot[2]);
        const fer = makeMesh(`foot_ferrule_${tag}`, ferruleGeo, matBrass);
        fer.position.set(pBot[0], 0, pBot[2]);

        const clampMesh = makeMesh(`footrest_clamp_${tag}`, clampGeo, matIron);
        clampMesh.position.set(pRing[0], pRing[1], pRing[2]);
        clampMesh.rotation.y = -ang + Math.PI * 0.5;

        const bolt = makeMesh(`footrest_bolt_${tag}`, new THREE.CylinderGeometry(0.007 * S, 0.007 * S, 0.014 * S, 6), matBrass);
        bolt.position.set(pRing[0] + cx * 0.020 * S, pRing[1], pRing[2] + cz * 0.020 * S);
        bolt.rotation.z = Math.PI * 0.5;
        bolt.rotation.y = -ang;

        baseGroup.add(pad, fer, clampMesh, bolt);

        makeStrutBetween(`footrest_spoke_${tag}`, pRing, [0, L.footrestY, 0], 0.0115 * S, matIron, {
            parent: baseGroup, embed: 0.016 * S, radialSeg: 8
        });
    }
    footPadGeo.dispose();
    ferruleGeo.dispose();
    clampGeo.dispose();

    const footrestGeo = new THREE.TorusGeometry(L.rFootRing, L.rFootTube, 10, 28);
    footrestGeo.rotateX(Math.PI * 0.5);
    const footrestMesh = markNamedPart(makeMesh('footrest_ring', footrestGeo, matIron));
    footrestMesh.position.set(0, L.footrestY, 0);
    baseGroup.add(footrestMesh);

    const scuffPts = [];
    for (let i = 0; i <= 10; i++) {
        const a = Math.PI * 0.5 + (-0.58 + (i / 10) * 1.16);
        scuffPts.push([Math.cos(a) * L.rFootRing, L.footrestY, Math.sin(a) * L.rFootRing]);
    }
    const scuffGuard = makeMesh('footrest_scuff_guard', makeTaperedTube(scuffPts, L.rFootTube + 0.004 * S, 14, 10), matBrass);
    baseGroup.add(scuffGuard);

    const lowerHubGeo = makeLatheProfile([
        [0, L.footrestY - 0.030 * S], [0.044 * S, L.footrestY - 0.030 * S],
        [0.050 * S, L.footrestY], [0.044 * S, L.footrestY + 0.032 * S],
        [0.032 * S, L.footrestY + 0.042 * S], [0, L.footrestY + 0.042 * S]
    ], 14);
    const lowerHub = markNamedPart(makeMesh('stool_lower_hub', lowerHubGeo, matIron));

    const housingTopY = L.swivelY - 0.068 * S;
    const housingGeo = makeLatheProfile([
        [0, L.footrestY + 0.025 * S], [0.034 * S, L.footrestY + 0.025 * S],
        [0.034 * S, housingTopY], [0.030 * S, housingTopY + 0.008 * S], [0, housingTopY + 0.008 * S]
    ], 14);
    const spindleHousing = markNamedPart(makeMesh('stool_spindle_housing', housingGeo, matIron));

    const collarGeo = makeLatheProfile([
        [0, housingTopY - 0.010 * S], [0.042 * S, housingTopY - 0.010 * S],
        [0.045 * S, housingTopY + 0.006 * S], [0.042 * S, housingTopY + 0.022 * S],
        [0.032 * S, housingTopY + 0.026 * S], [0, housingTopY + 0.026 * S]
    ], 16);
    const lockCollar = markNamedPart(makeMesh('stool_lock_collar', collarGeo, matBrass));

    const screwGeo = makeLatheProfile([
        [0, housingTopY + 0.012 * S], [L.rSpindle, housingTopY + 0.012 * S],
        [L.rSpindle * 0.90, housingTopY + 0.026 * S], [L.rSpindle, housingTopY + 0.040 * S],
        [L.rSpindle * 0.90, housingTopY + 0.054 * S], [L.rSpindle, L.swivelY + 0.014 * S],
        [0, L.swivelY + 0.014 * S]
    ], 14);
    const spindleScrew = markNamedPart(makeMesh('stool_spindle_screw', screwGeo, matBrass));

    const spiderGeo = makeLatheProfile([
        [0, L.hubY - 0.024 * S], [L.rTopHub + 0.014 * S, L.hubY - 0.020 * S],
        [L.rTopHub + 0.018 * S, L.hubY + 0.010 * S], [L.rTopHub * 0.72, L.swivelY + 0.006 * S],
        [0, L.swivelY + 0.006 * S]
    ], 14);
    const upperSpider = markNamedPart(makeMesh('stool_upper_spider', spiderGeo, matIron));

    baseGroup.add(lowerHub, spindleHousing, lockCollar, spindleScrew, upperSpider);
    lowerHubGeo.dispose();
    housingGeo.dispose();
    collarGeo.dispose();
    screwGeo.dispose();
    spiderGeo.dispose();

    // --- 2. Articulated Swivel Seat Assembly ---
    const seatSwivelPivot = markNamedPart(mountPivotAtLocal('seat_swivel_pivot', animGroup, [0, L.swivelY, 0], {
        role: 'seat_swivel', kind: 'rigid_pivot', order: 'XYZ', axes: ['y'],
        limitsDeg: { y: [-360, 360] }
    }));
    const seatOff = makeOffsetGroup(seatSwivelPivot, 'seat_swivel_offset', { rot: [0, L.swivelRad, 0] });

    const panGeo = makeLatheProfile([
        [0, 0], [L.rPan * 0.76, 0], [L.rPan * 0.94, L.panH * 0.35],
        [L.rPan, L.panH], [0, L.panH]
    ], 20);
    const seatPan = markNamedPart(makeMesh('stool_seat_pan', panGeo, matIron));

    const ledGeo = new THREE.TorusGeometry(L.rPan * 0.78, 0.0055 * S, 8, 24);
    ledGeo.rotateX(Math.PI * 0.5);
    const ledRing = makeMesh('stool_underseat_led', ledGeo, matGlow, false);
    ledRing.position.set(0, 0.004 * S, 0);

    const woodRimGeo = makeLatheProfile([
        [0, L.panH * 0.55], [L.rSeat * 0.98, L.panH * 0.55],
        [L.rSeat * 1.02, L.panH + 0.010 * S], [L.rSeat * 0.98, L.panH + 0.024 * S],
        [0, L.panH + 0.024 * S]
    ], 22);
    const seatWoodRim = markNamedPart(makeMesh('stool_wood_rim', woodRimGeo, matWood));

    const cushBotY = L.panH + 0.014 * S;
    const cushTopY = L.panH + L.cushionH;
    const cushionGeo = makeLatheProfile([
        [0, cushBotY], [L.rSeat * 0.94, cushBotY],
        [L.rSeat, cushBotY + L.cushionH * 0.34],
        [L.rSeat * 0.96, cushBotY + L.cushionH * 0.72],
        [L.rSeat * 0.72, cushTopY],
        [L.rSeat * 0.30, cushTopY - 0.005 * S],
        [0, cushTopY - 0.008 * S]
    ], 22);
    const seatCushion = markNamedPart(makeMesh('stool_seat_cushion', cushionGeo, matLeather));

    const pipingGeo = new THREE.TorusGeometry(L.rSeat * 0.975, 0.0065 * S, 8, 24);
    pipingGeo.rotateX(Math.PI * 0.5);
    const seatPiping = makeMesh('stool_seat_piping', pipingGeo, matBrass);
    seatPiping.position.set(0, cushBotY + L.cushionH * 0.58, 0);

    const tuftGeo = makeLatheProfile([
        [0, cushTopY - 0.010 * S], [0.016 * S, cushTopY - 0.010 * S],
        [0.018 * S, cushTopY - 0.003 * S], [0.011 * S, cushTopY + 0.002 * S], [0, cushTopY + 0.002 * S]
    ], 12);
    const seatTuft = makeMesh('stool_seat_tuft', tuftGeo, matBrass);

    seatOff.add(seatPan, ledRing, seatWoodRim, seatCushion, seatPiping, seatTuft);
    panGeo.dispose();
    woodRimGeo.dispose();
    cushionGeo.dispose();
    tuftGeo.dispose();

    // Pneumatic Height-Adjustment Lever (Right Side, -X)
    const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', seatOff, [-L.rPan * 0.58, L.panH * 0.45, 0.018 * S], {
        role: 'height_lever', kind: 'rigid_pivot', order: 'XYZ', axes: ['z'],
        limitsDeg: { z: [-18, 12] }
    }));
    const leverArm = makeMesh('stool_lever_arm', bakeConvexEdgeHighlight(makeRoundedBox(0.115 * S, 0.014 * S, 0.018 * S, 0.004 * S, 1, 2.5)), matIron);
    leverArm.position.set(-0.048 * S, 0, 0);
    const leverKnob = makeMesh('stool_lever_knob', bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, 0.022 * S, 0.036 * S, 0.008 * S, 2, 2.5)), matBrass);
    leverKnob.position.set(-0.110 * S, -0.004 * S, 0);
    leverPivot.add(leverArm, leverKnob);

    // Forged Urban Bag Hook (Left Side, +X — Asymmetric Accent)
    const hookPlate = makeMesh('stool_bag_hook_plate', bakeConvexEdgeHighlight(makeRoundedBox(0.018 * S, 0.026 * S, 0.042 * S, 0.005 * S, 1, 2.5)), matBrass);
    hookPlate.position.set(L.rPan * 0.88, L.panH * 0.42, 0);
    const hookPts = [
        [L.rPan * 0.86, L.panH * 0.40, 0],
        [L.rPan * 1.04, L.panH * 0.25, 0],
        [L.rPan * 1.07, -0.024 * S, 0],
        [L.rPan * 1.15, -0.038 * S, 0],
        [L.rPan * 1.21, -0.018 * S, 0]
    ];
    const hookCurve = markNamedPart(makeMesh('stool_bag_hook', makeTaperedTube(hookPts, 0.007 * S, 12, 8), matBrass));
    const hookTip = makeMesh('stool_bag_hook_tip', new THREE.SphereGeometry(0.0105 * S, 8, 6), matBrass);
    hookTip.position.set(L.rPan * 1.21, -0.018 * S, 0);
    seatOff.add(hookPlate, hookCurve, hookTip);

    // --- 3. Optional Curved Industrial-Loft Backrest ---
    if (hasBackrest) {
        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const sx = sgn * 0.092 * S;
            const stayPts = [
                [sx * 0.82, L.panH * 0.45, -L.rPan * 0.56],
                [sx * 0.92, L.panH * 0.50, -L.rSeat - 0.022 * S],
                [sx, L.panH + L.cushionH * 0.85, L.backZ - 0.012 * S],
                [sx, L.backCenterY - 0.015 * S, L.backZ - 0.006 * S],
                [sx, L.backCenterY + 0.022 * S, L.backZ + 0.004 * S]
            ];
            const stayMesh = markNamedPart(makeMesh(`backrest_stay_${tag}`, makeTaperedTube(stayPts, 0.0125 * S, 14, 8, {
                profile: 'rect', aspect: 0.45, normalHint: [0, 0, 1]
            }), matIron));
            seatOff.add(stayMesh);

            for (const byOff of [-0.026 * S, 0.026 * S]) {
                const rivet = makeMesh(`backrest_bolt_${tag}_${byOff > 0 ? 't' : 'b'}`, new THREE.CylinderGeometry(0.0085 * S, 0.0085 * S, 0.012 * S, 6), matBrass);
                rivet.rotation.x = Math.PI * 0.5;
                rivet.position.set(sx, L.backCenterY + byOff, L.backZ - 0.014 * S);
                seatOff.add(rivet);
            }
        }

        const backShellGeo = makeCurvedPatch(L.backW, L.backH, 0.020 * S, -0.056 * S, 0.008 * S, { segX: 12, segY: 6, oval: 0.28 });
        const backShell = markNamedPart(makeMesh('backrest_wood_shell', backShellGeo, matWood));
        backShell.position.set(0, L.backCenterY, L.backZ);

        const backPadGeo = makeCurvedPatch(L.backW * 0.90, L.backH * 0.84, 0.026 * S, -0.050 * S, 0.008 * S, { segX: 12, segY: 6, oval: 0.30 });
        const backPad = markNamedPart(makeMesh('backrest_leather_pad', backPadGeo, matLeather));
        backPad.position.set(0, L.backCenterY, L.backZ + 0.020 * S);

        const plaqueFrame = makeMesh('backrest_maker_plaque', bakeConvexEdgeHighlight(makeRoundedBox(0.096 * S, 0.040 * S, 0.008 * S, 0.003 * S, 1, 2.5)), matBrass);
        plaqueFrame.position.set(0, L.backCenterY, L.backZ - 0.012 * S);

        seatOff.add(backShell, backPad, plaqueFrame);
        mountSurfaceDecal('backrest_plaque_decal', plaqueFrame, matPlaqueDecal, [0.086 * S, 0.032 * S], {
            face: '-z', surfaceOffset: 0.0045, parent: seatOff
        });
    }

    // --- 4. Sockets & Colliders ---
    addSocket('seat_point', seatOff, [0, L.panH + L.cushionH, 0], [0, 0, 0], { accepts: ['character_rider', 'prop_small', 'pickup'] });
    addSocket('bag_hook_slot', seatOff, [L.rPan * 1.15, -0.034 * S, 0], [0, Math.PI * 0.5, 0], { accepts: ['prop_small', 'pickup'] });

    addAutoCollider(baseGroup, { name: 'col_stool_base', type: 'capsule', parentNode: animGroup, layer: 'prop' });
    addAutoCollider(seatOff, { name: 'col_stool_seat', type: 'box', parentNode: seatOff, layer: 'prop' });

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