// Asset: chrome_bar_stool | Pack: interior | OpenPoly3D V1.0 Recipe
// Sculpted retro-modern chrome bar stool with pneumatic lift, 360 swivel seat, and dual base/backrest silhouettes.

export const meta = {
    id: 'chrome_bar_stool',
    name: 'Chrome Bar Stool',
    pack: 'interior',
    archetype: 'ergonomic_furniture',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.48, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['seating_stool', 'swivel_seat', 'pneumatic_lift'],
    sceneTags: ['bar_stool', 'chrome', 'seating', 'diner', 'furniture', 'interior', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'diner_crimson', options: ['diner_crimson', 'midnight_noir', 'mint_retro', 'cognac_lounge'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        baseStyle: { type: 'select', group: 'structure', default: 'trumpet_pedestal', options: ['trumpet_pedestal', 'four_leg_chrome'] },
        hasBackrest: { type: 'boolean', group: 'structure', default: true },
        liftAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Diner Crimson Chrome', values: { colorway: 'diner_crimson', accentColor: '', baseStyle: 'trumpet_pedestal', hasBackrest: true, liftAmount: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Mint Backless', values: { colorway: 'mint_retro', accentColor: '', baseStyle: 'trumpet_pedestal', hasBackrest: false, liftAmount: 0.0, nightMode: false, scale: 0.88 } },
        grand_max: { label: 'Elevated Four-Leg Lounge', values: { colorway: 'cognac_lounge', accentColor: '', baseStyle: 'four_leg_chrome', hasBackrest: true, liftAmount: 0.8, nightMode: false, scale: 1.12 } },
        night_or_state: { label: 'Midnight Neon Lounge', values: { colorway: 'midnight_noir', accentColor: '#00E5FF', baseStyle: 'trumpet_pedestal', hasBackrest: true, liftAmount: 0.4, nightMode: true, scale: 1.05 } },
        alt_silhouette: { label: 'Retro Diner 4-Leg Stool', values: { colorway: 'diner_crimson', accentColor: '#FF9E2C', baseStyle: 'four_leg_chrome', hasBackrest: false, liftAmount: 0.2, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['retro_diner_counter', 'neon_jukebox_console', 'chrome_bistro_table', 'vintage_espresso_machine'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup,
        makeRoundedBox, makeLatheProfile, makeTaperedTube, makeCurvedPatch, makeBeveledExtrude, makeStrutBetween,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['diner_crimson', 'midnight_noir', 'mint_retro', 'cognac_lounge'], 'diner_crimson');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const baseStyle = pick(options.baseStyle, ['trumpet_pedestal', 'four_leg_chrome'], 'trumpet_pedestal');
    const hasBackrest = options.hasBackrest !== undefined ? Boolean(options.hasBackrest) : true;
    const liftAmount = clamp(options.liftAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, baseStyle, hasBackrest, liftAmount, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        diner_crimson: { cushion: '#C93B4B', piping: '#F6EFE2', chrome: '#DCE4EC', steel: '#464E58', rubber: '#262A30', glow: '#FF9E2C' },
        midnight_noir: { cushion: '#2B313C', piping: '#D4A24C', chrome: '#D6E0EA', steel: '#3B424C', rubber: '#1F2329', glow: '#00E5FF' },
        mint_retro: { cushion: '#4FA892', piping: '#FFF6E5', chrome: '#E0E8F0', steel: '#4C5662', rubber: '#292E35', glow: '#76FFDF' },
        cognac_lounge: { cushion: '#9E5B34', piping: '#E6CFA8', chrome: '#D4DCE4', steel: '#42474F', rubber: '#262423', glow: '#FFB347' }
    };
    const pal = PALETTES[colorway] || PALETTES.diner_crimson;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        seatH: 0.72 * S,
        rBase: 0.225 * S,
        rSeat: 0.205 * S,
        seatThick: 0.105 * S,
        bandH: 0.054 * S,
        rColOuter: 0.036 * S,
        rColInner: 0.024 * S,
        liftStroke: 0.12 * S,
        liftBaseY: 0.44 * S,
        swivelLocalY: 0.175 * S,
        seatTopLocalY: 0.125 * S,
        footrestY: 0.265 * S,
        rFootRing: 0.205 * S,
        backPostH: 0.255 * S,
        backW: 0.34 * S,
        backH: 0.155 * S,
        badgeD: 0.072 * S
    });

    const matChrome = makeMat('mat_stool_chrome', 'metal_hardware', {
        color: pal.chrome, roughness: 0.16, metalness: 0.58,
        hdrMetalness: 0.92, hdrClearcoat: 0.35, hdrClearcoatRoughness: 0.08,
        weathering: roleProfile.weatheringPreset
    });
    const matSteel = makeMat('mat_stool_steel', 'metal_hardware', {
        color: pal.steel, roughness: 0.32, metalness: 0.54, hdrMetalness: 0.86
    });
    const matCushion = makeMat('mat_stool_cushion', 'primary_surface', {
        color: pal.cushion, roughness: 0.48, metalness: 0.04,
        microKind: 'leather', surfaceFinish: 'satin'
    });
    const matPiping = makeMat('mat_stool_piping', 'secondary_trim', {
        color: pal.piping, roughness: 0.52, metalness: 0.02, microKind: 'leather'
    });
    const matRubber = makeMat('mat_stool_rubber', 'secondary_trim', {
        color: pal.rubber, roughness: 0.86, metalness: 0.02, microKind: 'rubber'
    });
    const matGlow = makeMat('mat_stool_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.14,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.14,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    const matEmblem = makeCanvasDecal('mat_stool_emblem', (ctx, w, h) => {
        const cx = w * 0.5, cy = h * 0.5, r = w * 0.46;
        ctx.fillStyle = '#1E242D';
        ctx.beginPath(); ctx.arc(cx, cy, r, 0, Math.PI * 2); ctx.fill();
        ctx.strokeStyle = '#DCE4EC';
        ctx.lineWidth = w * 0.055;
        ctx.beginPath(); ctx.arc(cx, cy, r * 0.88, 0, Math.PI * 2); ctx.stroke();
        ctx.strokeStyle = pal.cushion;
        ctx.lineWidth = w * 0.025;
        ctx.beginPath(); ctx.arc(cx, cy, r * 0.72, 0, Math.PI * 2); ctx.stroke();
        ctx.fillStyle = '#FFF6E5';
        ctx.font = `bold ${Math.round(w * 0.21)}px sans-serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('50s', cx, cy - h * 0.08, w * 0.62);
        ctx.fillStyle = '#D4A24C';
        ctx.font = `bold ${Math.round(w * 0.11)}px sans-serif`;
        ctx.fillText('CHROME', cx, cy + h * 0.15, w * 0.64);
    }, { size: 256, clipCircle: true, roughness: 0.22, metalness: 0.35 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.diner_crimson;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_stool_cushion) matByName.mat_stool_cushion.color.set(p.cushion);
        if (matByName.mat_stool_piping) matByName.mat_stool_piping.color.set(p.piping);
        if (matByName.mat_stool_chrome) matByName.mat_stool_chrome.color.set(p.chrome);
        if (matByName.mat_stool_steel) matByName.mat_stool_steel.color.set(p.steel);
        if (matByName.mat_stool_rubber) matByName.mat_stool_rubber.color.set(p.rubber);
        if (matByName.mat_stool_glow) {
            matByName.mat_stool_glow.color.set(g);
            setDayEmissive(matByName.mat_stool_glow, g, 0.14);
            setNightEmissive(matByName.mat_stool_glow, g, 1.45);
        }
    });

    const makeCircleLoop = (radius, yVal, segs = 24) => {
        const pts = [];
        for (let i = 0; i < segs; i++) {
            const a = (i / segs) * Math.PI * 2;
            pts.push([Math.cos(a) * radius, yVal, Math.sin(a) * radius]);
        }
        return pts;
    };

    const makeDiscPts = (radius, segs = 20) => {
        const pts = [];
        for (let i = 0; i < segs; i++) {
            const a = (i / segs) * Math.PI * 2;
            pts.push([Math.cos(a) * radius, Math.sin(a) * radius]);
        }
        return pts;
    };

    // --- 1. Base Structure (Trumpet Pedestal vs Four-Leg Retro Chrome) ---
    if (baseStyle === 'trumpet_pedestal') {
        const bumperGeo = makeLatheProfile([
            [0, 0], [L.rBase + 0.006 * S, 0], [L.rBase + 0.008 * S, 0.008 * S],
            [L.rBase + 0.002 * S, 0.015 * S], [0, 0.015 * S]
        ], 24);
        const bumper = markNamedPart(makeMesh('stool_floor_bumper', bumperGeo, matRubber));
        animGroup.add(bumper);
        bumperGeo.dispose();

        const trumpetGeo = makeLatheProfile([
            [0, 0.010 * S], [L.rBase, 0.010 * S], [L.rBase * 0.96, 0.026 * S],
            [L.rBase * 0.78, 0.044 * S], [L.rBase * 0.48, 0.068 * S],
            [L.rColOuter * 1.65, 0.092 * S], [L.rColOuter * 1.24, 0.114 * S],
            [0, 0.114 * S]
        ], 26);
        const trumpet = markNamedPart(makeMesh('stool_trumpet_base', trumpetGeo, matChrome));
        animGroup.add(trumpet);
        trumpetGeo.dispose();

        const baseCollarGeo = makeLatheProfile([
            [0, 0.106 * S], [L.rColOuter * 1.38, 0.106 * S], [L.rColOuter * 1.32, 0.128 * S],
            [L.rColOuter * 1.12, 0.138 * S], [0, 0.138 * S]
        ], 20);
        const baseCollar = makeMesh('stool_base_collar', baseCollarGeo, matChrome);
        animGroup.add(baseCollar);
        baseCollarGeo.dispose();

        const outerColGeo = makeLatheProfile([
            [0, 0.08 * S], [L.rColOuter, 0.08 * S], [L.rColOuter, L.liftBaseY + 0.012 * S],
            [0, L.liftBaseY + 0.012 * S]
        ], 20);
        const outerCol = markNamedPart(makeMesh('stool_outer_column', outerColGeo, matChrome));
        animGroup.add(outerCol);
        outerColGeo.dispose();

        const gasketGeo = makeLatheProfile([
            [0, L.liftBaseY - 0.004 * S], [L.rColOuter * 1.14, L.liftBaseY - 0.004 * S],
            [L.rColOuter * 1.12, L.liftBaseY + 0.014 * S], [L.rColInner * 1.12, L.liftBaseY + 0.022 * S],
            [0, L.liftBaseY + 0.022 * S]
        ], 18);
        const gasket = makeMesh('stool_column_gasket', gasketGeo, matRubber);
        animGroup.add(gasket);
        gasketGeo.dispose();

        const baseGlowGeo = makeTaperedTube(makeCircleLoop(L.rBase * 0.94, 0.013 * S, 24), 0.0055 * S, 24, 6, { closed: true });
        const baseGlow = makeMesh('stool_base_glow_ring', baseGlowGeo, matGlow, false);
        animGroup.add(baseGlow);
        baseGlowGeo.dispose();
    } else {
        const spiderY = L.liftBaseY + 0.08 * S;
        const spiderHub = markNamedPart(makeMesh('stool_spider_hub', bakeConvexEdgeHighlight(makeRoundedBox(0.15 * S, 0.032 * S, 0.15 * S, 0.010 * S, 2, 2.5)), matSteel));
        spiderHub.position.set(0, spiderY, 0);
        animGroup.add(spiderHub);

        const outerColGeo = makeLatheProfile([
            [0, spiderY - 0.14 * S], [L.rColOuter * 0.92, spiderY - 0.14 * S],
            [L.rColOuter * 0.92, spiderY + 0.02 * S], [0, spiderY + 0.02 * S]
        ], 18);
        const outerCol = markNamedPart(makeMesh('stool_center_column', outerColGeo, matSteel));
        animGroup.add(outerCol);
        outerColGeo.dispose();

        const glideGeo = makeLatheProfile([
            [0, 0], [0.021 * S, 0], [0.022 * S, 0.014 * S], [0.016 * S, 0.026 * S], [0, 0.026 * S]
        ], 12);
        const legAngles = [Math.PI * 0.25, Math.PI * 0.75, Math.PI * 1.25, Math.PI * 1.75];
        const legTags = ['fl', 'bl', 'br', 'fr'];
        for (let i = 0; i < 4; i++) {
            const ang = legAngles[i];
            const ca = Math.cos(ang), sa = Math.sin(ang);
            const rFoot = L.rBase * 1.06;
            const rMid = L.rFootRing;
            const rTop = 0.056 * S;
            const legPts = [
                [ca * rFoot, 0.012 * S, sa * rFoot],
                [ca * (rFoot * 0.92), 0.16 * S, sa * (rFoot * 0.92)],
                [ca * (rMid * 0.95), L.footrestY + 0.05 * S, sa * (rMid * 0.95)],
                [ca * (rTop * 1.65), spiderY - 0.04 * S, sa * (rTop * 1.65)],
                [ca * rTop, spiderY + 0.005 * S, sa * rTop]
            ];
            const legGeo = makeTaperedTube(legPts, 0.0135 * S, 16, 10);
            const leg = markNamedPart(makeMesh(`stool_leg_${legTags[i]}`, legGeo, matChrome));
            animGroup.add(leg);
            legGeo.dispose();

            const glide = makeMesh(`stool_glide_${legTags[i]}`, glideGeo, matRubber);
            glide.position.set(ca * rFoot, 0, sa * rFoot);
            animGroup.add(glide);

            makeStrutBetween(
                `stool_leg_brace_${legTags[i]}`,
                [0, spiderY - 0.11 * S, 0],
                [ca * (rMid * 0.84), spiderY - 0.16 * S, sa * (rMid * 0.84)],
                0.0085 * S, matChrome, { parent: animGroup, embed: 0.012 * S }
            );
        }
        glideGeo.dispose();

        const ringLowGeo = makeTaperedTube(makeCircleLoop(L.rFootRing * 0.98, L.footrestY - 0.045 * S, 28), 0.0115 * S, 28, 10, { closed: true });
        const ringHighGeo = makeTaperedTube(makeCircleLoop(L.rFootRing * 0.91, L.footrestY + 0.012 * S, 28), 0.0115 * S, 28, 10, { closed: true });
        const ringLow = markNamedPart(makeMesh('stool_footring_low', ringLowGeo, matChrome));
        const ringHigh = markNamedPart(makeMesh('stool_footring_high', ringHighGeo, matChrome));
        animGroup.add(ringLow, ringHigh);
        ringLowGeo.dispose();
        ringHighGeo.dispose();
    }

    // --- 2. Pneumatic Lift Joint (prismatic_slide) + Floating Footrest ---
    const seatLiftPivot = markNamedPart(mountPivotAtLocal('seat_lift_pivot', animGroup, [0, L.liftBaseY, 0], {
        role: 'pneumatic_lift', kind: 'prismatic_slide', axes: ['y'],
        limitsMeters: { y: [0, L.liftStroke] }, defaultOpenRatio: liftAmount
    }));
    const seatLiftOff = makeOffsetGroup(seatLiftPivot, 'seat_lift_offset', { pos: [0, liftAmount * L.liftStroke, 0] });

    const innerPistonGeo = makeLatheProfile([
        [0, -0.22 * S], [L.rColInner, -0.22 * S], [L.rColInner, L.swivelLocalY + 0.02 * S],
        [0, L.swivelLocalY + 0.02 * S]
    ], 18);
    const innerPiston = markNamedPart(makeMesh('stool_inner_piston', innerPistonGeo, matChrome));
    seatLiftOff.add(innerPiston);
    innerPistonGeo.dispose();

    if (baseStyle === 'trumpet_pedestal') {
        const restLocalY = -0.155 * S;
        const restCollarGeo = makeLatheProfile([
            [0, restLocalY - 0.022 * S], [L.rColOuter * 1.12, restLocalY - 0.022 * S],
            [L.rColOuter * 1.18, restLocalY], [L.rColOuter * 1.12, restLocalY + 0.022 * S],
            [0, restLocalY + 0.022 * S]
        ], 18);
        const restCollar = makeMesh('stool_footrest_collar', restCollarGeo, matChrome);
        seatLiftOff.add(restCollar);
        restCollarGeo.dispose();

        const barPts = [
            [-0.145 * S, restLocalY, 0.04 * S],
            [-0.155 * S, restLocalY, 0.145 * S],
            [-0.085 * S, restLocalY, 0.185 * S],
            [0.085 * S, restLocalY, 0.185 * S],
            [0.155 * S, restLocalY, 0.145 * S],
            [0.145 * S, restLocalY, 0.04 * S]
        ];
        const footrestGeo = makeTaperedTube(barPts, 0.0115 * S, 20, 10);
        const footrestBar = markNamedPart(makeMesh('stool_footrest_bar', footrestGeo, matChrome));
        seatLiftOff.add(footrestBar);
        footrestGeo.dispose();

        const treadGeo = makeTaperedTube([
            [-0.082 * S, restLocalY, 0.185 * S],
            [0, restLocalY, 0.189 * S],
            [0.082 * S, restLocalY, 0.185 * S]
        ], 0.0135 * S, 10, 8);
        const treadMesh = makeMesh('stool_footrest_tread', treadGeo, matRubber);
        seatLiftOff.add(treadMesh);
        treadGeo.dispose();

        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            makeStrutBetween(
                `stool_footrest_arm_${tag}`,
                [sgn * (L.rColOuter * 0.85), restLocalY, 0.01 * S],
                [sgn * 0.145 * S, restLocalY, 0.048 * S],
                0.0105 * S, matChrome, { parent: seatLiftOff, embed: 0.014 * S }
            );
        }
    }

    // --- 3. Swivel Seat Joint (360° Y) + Pneumatic Lever + Sculpted Cushion ---
    const seatSwivelPivot = markNamedPart(mountPivotAtLocal('seat_swivel_pivot', seatLiftOff, [0, L.swivelLocalY, 0], {
        role: 'swivel_seat', kind: 'rigid_pivot', axes: ['y'],
        limitsDeg: { y: [-360, 360] }
    }));
    const seatSwivelOff = makeOffsetGroup(seatSwivelPivot, 'seat_swivel_offset', { rot: [0, 0, 0] });

    const swivelPlate = markNamedPart(makeMesh('stool_swivel_plate', bakeConvexEdgeHighlight(makeRoundedBox(0.18 * S, 0.024 * S, 0.18 * S, 0.008 * S, 2, 2.5)), matSteel));
    swivelPlate.position.set(0, 0.004 * S, 0);
    seatSwivelOff.add(swivelPlate);

    const boltGeo = makeLatheProfile([[0, 0], [0.0085 * S, 0], [0.0085 * S, 0.010 * S], [0, 0.010 * S]], 6);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const b = makeMesh(`stool_under_bolt_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, boltGeo, matChrome);
            b.position.set(sx * 0.064 * S, -0.010 * S, sz * 0.064 * S);
            seatSwivelOff.add(b);
        }
    }
    boltGeo.dispose();

    const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', seatSwivelOff, [-0.072 * S, -0.004 * S, 0.018 * S], {
        role: 'lift_lever', kind: 'rigid_pivot', axes: ['z'],
        limitsDeg: { z: [-22, 0] }, defaultOpenRatio: liftAmount
    }));
    const leverOff = makeOffsetGroup(leverPivot, 'lever_offset', { rot: [0, 0, -liftAmount * 0.24] });
    const leverBracket = makeMesh('stool_lever_bracket', makeRoundedBox(0.032 * S, 0.022 * S, 0.028 * S, 0.005 * S, 1, 2.5), matSteel);
    const leverRodGeo = makeTaperedTube([[0, 0, 0], [-0.065 * S, -0.012 * S, 0], [-0.115 * S, -0.018 * S, 0]], 0.006 * S, 10, 8);
    const leverRod = markNamedPart(makeMesh('stool_lever_rod', leverRodGeo, matChrome));
    const leverPaddle = makeMesh('stool_lever_paddle', makeRoundedBox(0.056 * S, 0.014 * S, 0.028 * S, 0.006 * S, 2, 2.4), matRubber);
    leverPaddle.position.set(-0.132 * S, -0.019 * S, 0);
    leverOff.add(leverBracket, leverRod, leverPaddle);
    leverRodGeo.dispose();

    const seatGlowGeo = makeTaperedTube(makeCircleLoop(L.rSeat * 0.78, 0.016 * S, 24), 0.006 * S, 24, 6, { closed: true });
    const seatGlow = makeMesh('stool_seat_glow_collar', seatGlowGeo, matGlow, false);
    seatSwivelOff.add(seatGlow);
    seatGlowGeo.dispose();

    // Ribbed Chrome Perimeter Band
    const bandY0 = 0.014 * S;
    const chromeBandGeo = makeLatheProfile([
        [0, bandY0], [L.rSeat * 0.94, bandY0], [L.rSeat * 0.995, bandY0 + 0.007 * S],
        [L.rSeat * 1.005, bandY0 + 0.016 * S], [L.rSeat * 0.988, bandY0 + 0.024 * S],
        [L.rSeat * 1.008, bandY0 + 0.034 * S], [L.rSeat * 0.988, bandY0 + 0.043 * S],
        [L.rSeat * 1.002, bandY0 + L.bandH], [0, bandY0 + L.bandH]
    ], 28);
    const chromeBand = markNamedPart(makeMesh('stool_seat_chrome_band', chromeBandGeo, matChrome));
    seatSwivelOff.add(chromeBand);
    chromeBandGeo.dispose();

    // Plump Vinyl Diner Cushion
    const cushY0 = bandY0 + L.bandH - 0.008 * S;
    const cushTop = L.seatTopLocalY;
    const cushionGeo = makeLatheProfile([
        [0, cushY0], [L.rSeat * 0.97, cushY0], [L.rSeat * 1.015, cushY0 + 0.018 * S],
        [L.rSeat * 1.010, cushY0 + 0.040 * S], [L.rSeat * 0.94, cushTop - 0.012 * S],
        [L.rSeat * 0.72, cushTop - 0.003 * S], [L.rSeat * 0.35, cushTop],
        [0, cushTop - 0.004 * S]
    ], 28);
    const seatCushion = markNamedPart(makeMesh('stool_seat_cushion', cushionGeo, matCushion));
    seatSwivelOff.add(seatCushion);
    cushionGeo.dispose();

    const pipeBotGeo = makeTaperedTube(makeCircleLoop(L.rSeat * 0.995, cushY0 + 0.008 * S, 28), 0.0055 * S, 28, 8, { closed: true });
    const pipeTopGeo = makeTaperedTube(makeCircleLoop(L.rSeat * 0.915, cushTop - 0.011 * S, 28), 0.0055 * S, 28, 8, { closed: true });
    const pipeBot = makeMesh('stool_seat_piping_bot', pipeBotGeo, matPiping);
    const pipeTop = makeMesh('stool_seat_piping_top', pipeTopGeo, matPiping);
    seatSwivelOff.add(pipeBot, pipeTop);
    pipeBotGeo.dispose();
    pipeTopGeo.dispose();

    const tuftGeo = makeLatheProfile([
        [0, cushTop - 0.006 * S], [0.018 * S, cushTop - 0.006 * S],
        [0.016 * S, cushTop + 0.004 * S], [0, cushTop + 0.006 * S]
    ], 14);
    const seatTuft = makeMesh('stool_seat_tuft_button', tuftGeo, matPiping);
    seatSwivelOff.add(seatTuft);
    tuftGeo.dispose();

    for (let i = 0; i < 4; i++) {
        const ang = i * Math.PI * 0.5 + Math.PI * 0.25;
        const ca = Math.cos(ang), sa = Math.sin(ang);
        const ribPts = [
            [ca * 0.022 * S, cushTop - 0.002 * S, sa * 0.022 * S],
            [ca * (L.rSeat * 0.50), cushTop + 0.001 * S, sa * (L.rSeat * 0.50)],
            [ca * (L.rSeat * 0.89), cushTop - 0.010 * S, sa * (L.rSeat * 0.89)]
        ];
        const ribGeo = makeTaperedTube(ribPts, 0.0032 * S, 8, 6);
        seatSwivelOff.add(makeMesh(`stool_seat_stitch_${i + 1}`, ribGeo, matPiping));
        ribGeo.dispose();
    }

    // --- 4. Optional Curved Chrome & Vinyl Backrest (+ Rear Emblem Medallion) ---
    const discGeo = makeBeveledExtrude(makeDiscPts(L.badgeD * 0.5, 20), 0.012 * S, 0.003 * S, { axis: 'z', bevelSegments: 2 });
    if (hasBackrest) {
        const backZ = -L.rSeat - 0.026 * S;
        const backMidY = L.seatTopLocalY + L.backPostH * 0.72;
        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const bx = sgn * 0.088 * S;
            const brk = makeMesh(`stool_back_bracket_${tag}`, makeRoundedBox(0.036 * S, 0.022 * S, 0.072 * S, 0.006 * S, 1, 2.5), matSteel);
            brk.position.set(bx, 0.006 * S, -L.rSeat * 0.52);
            seatSwivelOff.add(brk);

            const postPts = [
                [bx, 0.008 * S, -L.rSeat * 0.58],
                [bx, 0.012 * S, -L.rSeat - 0.012 * S],
                [bx * 1.06, 0.075 * S, backZ - 0.014 * S],
                [bx * 1.12, L.seatTopLocalY + 0.06 * S, backZ - 0.018 * S],
                [bx * 1.14, backMidY + 0.01 * S, backZ - 0.010 * S]
            ];
            const postGeo = makeTaperedTube(postPts, 0.011 * S, 18, 10);
            const post = markNamedPart(makeMesh(`stool_back_post_${tag}`, postGeo, matChrome));
            seatSwivelOff.add(post);
            postGeo.dispose();
        }

        const padGeo = makeCurvedPatch(L.backW, L.backH, 0.044 * S, -1.65 / S, 0.18 / S, { segX: 16, segY: 8, oval: 0.35 });
        const backPad = markNamedPart(makeMesh('stool_backrest_pad', padGeo, matCushion));
        backPad.position.set(0, backMidY, backZ + 0.026 * S);
        seatSwivelOff.add(backPad);
        padGeo.dispose();

        const shellGeo = makeCurvedPatch(L.backW * 0.94, L.backH * 0.90, 0.014 * S, -1.65 / S, 0.14 / S, { segX: 14, segY: 6, oval: 0.35 });
        const backShell = markNamedPart(makeMesh('stool_backrest_shell', shellGeo, matChrome));
        backShell.position.set(0, backMidY, backZ - 0.006 * S);
        seatSwivelOff.add(backShell);
        shellGeo.dispose();

        const rivetGeo = makeLatheProfile([[0, 0], [0.0075 * S, 0], [0.0065 * S, 0.005 * S], [0, 0.007 * S]], 10);
        for (const sx of [-1, 1]) {
            for (const sy of [-1, 1]) {
                const riv = makeMesh(`stool_back_rivet_${sx > 0 ? 'l' : 'r'}_${sy > 0 ? 't' : 'b'}`, rivetGeo, matSteel);
                riv.rotation.x = -Math.PI * 0.5;
                riv.position.set(sx * 0.105 * S, backMidY + sy * 0.036 * S, backZ - 0.002 * S);
                seatSwivelOff.add(riv);
            }
        }
        rivetGeo.dispose();

        const medallion = markNamedPart(makeMesh('stool_rear_medallion', discGeo, matChrome));
        medallion.position.set(0, backMidY, backZ - 0.015 * S);
        seatSwivelOff.add(medallion);
        mountSurfaceDecal('stool_badge_decal', medallion, matEmblem, [L.badgeD * 0.86, L.badgeD * 0.86], {
            face: '-z', shape: 'circle', surfaceOffset: 0.0045, parent: seatSwivelOff
        });
    } else {
        const medallion = markNamedPart(makeMesh('stool_rear_medallion', discGeo, matChrome));
        medallion.position.set(0, bandY0 + L.bandH * 0.5, -L.rSeat - 0.004 * S);
        seatSwivelOff.add(medallion);
        mountSurfaceDecal('stool_badge_decal', medallion, matEmblem, [L.badgeD * 0.86, L.badgeD * 0.86], {
            face: '-z', shape: 'circle', surfaceOffset: 0.0045, parent: seatSwivelOff
        });
    }
    discGeo.dispose();

    // --- 5. Sockets & Analytical Colliders ---
    addSocket('seat_point', seatSwivelOff, [0, L.seatTopLocalY, 0], [0, 0, 0], { accepts: ['character_rider', 'prop_small'] });
    addSocket('top_stack', seatSwivelOff, [0, L.seatTopLocalY, 0], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });

    addAutoCollider(animGroup, { name: 'col_stool_main', type: 'capsule', parentNode: animGroup, axis: 'y', layer: 'prop' });
    addAutoCollider(seatSwivelOff, { name: 'col_stool_seat', type: 'box', parentNode: seatSwivelOff, layer: 'prop' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}