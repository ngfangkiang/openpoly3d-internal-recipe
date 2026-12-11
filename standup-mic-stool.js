// Asset: standup_mic_stool | Pack: music_stage | OpenPoly3D V1.0 Recipe
// Blueprint: Vinyl-Chibi Comedy Club Stool + Telescoping Articulated Standup Mic + Floor XLR DI Box
export const meta = {
    id: 'standup_mic_stool',
    name: 'Standup Mic Stool',
    pack: 'music_stage',
    archetype: 'ergonomic_furniture',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.72, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['seating_stool', 'articulated_mic_stand', 'stage_performance'],
    sceneTags: ['stool', 'microphone', 'standup', 'comedy', 'music_stage', 'furniture', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'comedy_club', options: ['comedy_club', 'jazz_velvet', 'neon_openmic'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        micStyle: { type: 'select', group: 'structure', default: 'retro_bullet', options: ['retro_bullet', 'modern_dynamic'] },
        hasStageProps: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.25, min: 0.0, max: 1.0, step: 0.15 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.88, max: 1.08, step: 0.04 }
    },
    presets: {
        default_hero: {
            label: 'Classic Comedy Club',
            values: { colorway: 'comedy_club', accentColor: '', micStyle: 'retro_bullet', hasStageProps: true, openAmount: 0.25, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Minimal Open-Mic Rig',
            values: { colorway: 'neon_openmic', accentColor: '', micStyle: 'modern_dynamic', hasStageProps: false, openAmount: 0.0, nightMode: false, scale: 0.88 }
        },
        grand_max: {
            label: 'Jazz Velvet Headliner',
            values: { colorway: 'jazz_velvet', accentColor: '', micStyle: 'retro_bullet', hasStageProps: true, openAmount: 0.85, nightMode: false, scale: 1.08 }
        },
        night_or_state: {
            label: 'Late Night Live Set',
            values: { colorway: 'neon_openmic', accentColor: '#FF3B6B', micStyle: 'retro_bullet', hasStageProps: true, openAmount: 0.50, nightMode: true, scale: 0.96 }
        },
        alt_silhouette: {
            label: 'Modern Dynamic Stage',
            values: { colorway: 'jazz_velvet', accentColor: '#00E5FF', micStyle: 'modern_dynamic', hasStageProps: true, openAmount: 0.65, nightMode: false, scale: 1.02 }
        }
    },
    relatedAssets: ['comedy_brick_backdrop', 'stage_spotlight_truss', 'acoustic_guitar_stand', 'club_neon_marquee'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, lodSeg,
        inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeGroup, mountPivotAtLocal, makeOffsetGroup,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube, makeStrutBetween,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['comedy_club', 'jazz_velvet', 'neon_openmic'], 'comedy_club');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const micStyle = pick(options.micStyle, ['retro_bullet', 'modern_dynamic'], 'retro_bullet');
    const hasStageProps = options.hasStageProps !== undefined ? Boolean(options.hasStageProps) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.25);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.88, 1.08, 1.0);

    setAppliedOptions({ colorway, accentColor, micStyle, hasStageProps, openAmount, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        comedy_club: {
            wood: '#7E4C2B', seat: '#9E2A38', piping: '#E6C79C',
            iron: '#2E333B', chrome: '#C6D1DC', brass: '#D4A24C',
            rubber: '#252930', board: '#5A3A22', glow: '#FF9E2C'
        },
        jazz_velvet: {
            wood: '#4B3224', seat: '#244A7C', piping: '#D8B982',
            iron: '#242830', chrome: '#CFD6DE', brass: '#DFB15B',
            rubber: '#1F2329', board: '#3D2A1E', glow: '#FFD166'
        },
        neon_openmic: {
            wood: '#3E444F', seat: '#C93B4B', piping: '#EEF5FB',
            iron: '#1F242C', chrome: '#B8C4D0', brass: '#98A4B4',
            rubber: '#1B1E24', board: '#2F3540', glow: '#00E5FF'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.comedy_club;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        smooth: roleProfile.smoothness || 2.35,
        stoolX: -0.22 * S,
        stoolZ: -0.05 * S,
        stoolH: 0.50 * S,
        rSeat: 0.195 * S,
        cushionH: 0.088 * S,
        seatBaseH: 0.028 * S,
        rLegTop: 0.125 * S,
        rLegBot: 0.182 * S,
        footRingY: 0.165 * S,
        rFootRing: 0.160 * S,
        micX: 0.25 * S,
        micZ: 0.08 * S,
        rMicBase: 0.165 * S,
        micBaseH: 0.046 * S,
        lowerShaftH: 0.72 * S,
        upperShaftH: 0.44 * S,
        micStroke: 0.20 * S,
        boomLen: 0.34 * S,
        boomBackLen: 0.11 * S,
        diX: 0.03 * S,
        diZ: -0.27 * S,
        diW: 0.18 * S,
        diH: 0.068 * S,
        diD: 0.135 * S
    });

    const matWood = makeMat('mat_stool_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.72, metalness: 0.03, weathering: roleProfile.weatheringPreset
    });
    const matSeat = makeMat('mat_stool_seat', 'cloth_accent', {
        color: pal.seat, roughness: 0.68, metalness: 0.04, microKind: 'leather', normalScale: 0.55
    });
    const matPiping = makeMat('mat_stool_piping', 'secondary_trim', {
        color: pal.piping, roughness: 0.56, metalness: 0.04, microKind: 'leather'
    });
    const matIron = makeMat('mat_stand_iron', 'primary_surface', {
        color: pal.iron, roughness: 0.54, metalness: 0.44, hdrMetalness: 0.78, microKind: 'metal'
    });
    const matChrome = makeMat('mat_stand_chrome', 'metal_hardware', {
        color: pal.chrome, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92, microKind: 'metal'
    });
    const matBrass = makeMat('mat_accent_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
    });
    const matRubber = makeMat('mat_stage_rubber', 'secondary_trim', {
        color: pal.rubber, roughness: 0.88, metalness: 0.02, microKind: 'rubber', normalScale: 0.6
    });
    const matKnurl = makeMat('mat_mic_knurl', 'metal_hardware', {
        color: pal.iron, roughness: 0.46, metalness: 0.48, hdrMetalness: 0.80, microKind: 'knurled_grip', normalScale: 0.85
    });
    const matBoard = makeMat('mat_prop_board', 'wood_natural', {
        color: pal.board, roughness: 0.76, metalness: 0.02
    });
    const matGlass = makeMat('mat_tumbler_glass', 'glass_clear', {
        color: '#CFEAF7', roughness: 0.10, metalness: 0.12,
        transparent: true, opacity: 0.34, depthWrite: false, side: THREE.FrontSide, renderOrder: 6
    });
    const matWater = makeMat('mat_tumbler_water', 'primary_surface', {
        color: '#8FD3F4', roughness: 0.12, metalness: 0.14
    });
    const matGlow = makeMat('mat_stage_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.28,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.65,
        nightUseAccent: true
    });

    const matDiDecal = makeCanvasDecal('decal_di_box', (ctx, w, h) => {
        ctx.fillStyle = '#1C2028';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#D4A24C';
        ctx.lineWidth = 6;
        ctx.strokeRect(8, 8, w - 16, h - 16);
        ctx.fillStyle = '#EEF5FB';
        ctx.font = 'bold 34px sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText('CH 01 · STAGE MIC', w * 0.5, h * 0.44, w - 32);
        ctx.fillStyle = '#FF9E2C';
        ctx.font = 'bold 24px monospace';
        ctx.fillText('48V PHANTOM · LIVE', w * 0.5, h * 0.78, w - 32);
    }, {
        width: 256, height: 128, roughness: 0.35, metalness: 0.1,
        transparent: false, nightEmissive: glowHex, nightEmissiveIntensity: 0.35
    });

    const matSetlistDecal = makeCanvasDecal('decal_setlist_card', (ctx, w, h) => {
        ctx.fillStyle = '#FFF6E5';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#D6C4A6';
        ctx.lineWidth = 6;
        ctx.strokeRect(6, 6, w - 12, h - 12);
        ctx.fillStyle = '#C93B4B';
        ctx.font = 'bold 28px sans-serif';
        ctx.textAlign = 'left';
        ctx.fillText("TONIGHT'S SET", 22, 46, w - 44);
        ctx.strokeStyle = '#C93B4B';
        ctx.lineWidth = 3;
        ctx.beginPath(); ctx.moveTo(22, 58); ctx.lineTo(w - 22, 58); ctx.stroke();
        ctx.fillStyle = '#2A2E38';
        ctx.font = 'bold 22px sans-serif';
        const lines = ['1. Crowd Work', '2. Airport Delay', '3. Coffee Shop', '4. Callback Bit', '5. Big Closer!'];
        lines.forEach((txt, idx) => {
            ctx.fillText(txt, 24, 96 + idx * 36, w - 48);
        });
    }, { width: 256, height: 320, roughness: 0.84, metalness: 0.0, transparent: false });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.comedy_club;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_stool_wood) matByName.mat_stool_wood.color.set(p.wood);
        if (matByName.mat_stool_seat) matByName.mat_stool_seat.color.set(p.seat);
        if (matByName.mat_stool_piping) matByName.mat_stool_piping.color.set(p.piping);
        if (matByName.mat_stand_iron) matByName.mat_stand_iron.color.set(p.iron);
        if (matByName.mat_stand_chrome) matByName.mat_stand_chrome.color.set(p.chrome);
        if (matByName.mat_accent_brass) matByName.mat_accent_brass.color.set(p.brass);
        if (matByName.mat_stage_rubber) matByName.mat_stage_rubber.color.set(p.rubber);
        if (matByName.mat_prop_board) matByName.mat_prop_board.color.set(p.board);
        if (matByName.mat_stage_glow) {
            matByName.mat_stage_glow.color.set(g);
            setDayEmissive(matByName.mat_stage_glow, g, 0.28);
            setNightEmissive(matByName.mat_stage_glow, g, 1.65);
        }
    });

    // ---- [1] COMEDY CLUB STOOL ----
    const stoolRoot = markNamedPart(makeGroup('stool_frame_group'));
    stoolRoot.position.set(L.stoolX, 0, L.stoolZ);
    animGroup.add(stoolRoot);

    const underSeatY = L.stoolH - L.cushionH - L.seatBaseH;
    const hubGeo = makeLatheProfile([
        [0, 0], [0.135 * S, 0], [0.145 * S, 0.012 * S],
        [0.145 * S, 0.036 * S], [0.120 * S, 0.044 * S], [0, 0.044 * S]
    ], lodSeg(14, 10));
    const stoolHub = markNamedPart(makeMesh('stool_under_hub', hubGeo, matIron));
    stoolHub.position.set(0, underSeatY - 0.036 * S, 0);
    stoolRoot.add(stoolHub);
    hubGeo.dispose();

    const legAngles = [Math.PI * 0.25, Math.PI * 0.75, -Math.PI * 0.75, -Math.PI * 0.25];
    const legTags = ['fl', 'bl', 'br', 'fr'];
    const footPts = [];
    const ringPts = [];

    for (let i = 0; i < 4; i++) {
        const ang = legAngles[i];
        const tag = legTags[i];
        const ca = Math.cos(ang), sa = Math.sin(ang);
        const topPt = [ca * L.rLegTop, underSeatY - 0.008 * S, sa * L.rLegTop];
        const botPt = [ca * L.rLegBot, 0.022 * S, sa * L.rLegBot];
        footPts.push([ca * L.rLegBot, 0, sa * L.rLegBot]);

        const legMesh = markNamedPart(makeStrutBetween(
            `stool_leg_${tag}`, botPt, topPt, [0.016 * S, 0.023 * S], matWood,
            { parent: stoolRoot, embedA: 0.006 * S, embedB: 0.018 * S, radialSeg: lodSeg(10, 8) }
        ));
        void legMesh;

        const ferruleBot = [ca * L.rLegBot, 0.012 * S, sa * L.rLegBot];
        const ferruleTop = [
            ca * (L.rLegBot - (L.rLegBot - L.rLegTop) * 0.14),
            0.068 * S,
            sa * (L.rLegBot - (L.rLegBot - L.rLegTop) * 0.14)
        ];
        makeStrutBetween(`stool_ferrule_${tag}`, ferruleBot, ferruleTop, [0.018 * S, 0.019 * S], matBrass, {
            parent: stoolRoot, embed: 0.004 * S, radialSeg: lodSeg(10, 8)
        });

        const glideGeo = makeLatheProfile([
            [0, 0], [0.021 * S, 0], [0.022 * S, 0.010 * S], [0.018 * S, 0.018 * S], [0, 0.018 * S]
        ], lodSeg(10, 8));
        const glide = makeMesh(`stool_foot_glide_${tag}`, glideGeo, matRubber);
        glide.position.set(ca * L.rLegBot, 0, sa * L.rLegBot);
        stoolRoot.add(glide);
        glideGeo.dispose();

        const ringFrac = L.footRingY / underSeatY;
        const rAtRing = L.rLegBot + (L.rLegTop - L.rLegBot) * ringFrac;
        const bracePt = [ca * rAtRing, L.footRingY, sa * rAtRing];
        ringPts.push(bracePt);
        makeStrutBetween(`stool_brace_${tag}`, [0, L.footRingY + 0.015 * S, 0], bracePt, 0.011 * S, matIron, {
            parent: stoolRoot, embed: 0.012 * S, radialSeg: 8
        });
    }

    const centerBraceHubGeo = makeLatheProfile([
        [0, 0], [0.032 * S, 0], [0.034 * S, 0.028 * S], [0, 0.028 * S]
    ], lodSeg(12, 8));
    const centerBraceHub = makeMesh('stool_brace_center_hub', centerBraceHubGeo, matIron);
    centerBraceHub.position.set(0, L.footRingY + 0.002 * S, 0);
    stoolRoot.add(centerBraceHub);
    centerBraceHubGeo.dispose();

    const ringCircle = [];
    const ringSegs = lodSeg(24, 16);
    for (let i = 0; i < ringSegs; i++) {
        const a = (i / ringSegs) * Math.PI * 2;
        ringCircle.push([Math.cos(a) * L.rFootRing, L.footRingY, Math.sin(a) * L.rFootRing]);
    }
    const footRingGeo = makeTaperedTube(ringCircle, 0.012 * S, ringSegs, 8, { closed: true });
    const footRing = markNamedPart(makeMesh('stool_chrome_footring', footRingGeo, matChrome));
    stoolRoot.add(footRing);
    footRingGeo.dispose();

    // Swiveling Stool Seat Pivot (Zeroed Rest Pose)
    const seatPivot = markNamedPart(mountPivotAtLocal('stool_seat_pivot', stoolRoot, [0, underSeatY, 0], {
        role: 'seat_swivel', kind: 'rigid_pivot', order: 'YXZ', axes: ['y'],
        limitsDeg: { y: [-180, 180] }, defaultOpenRatio: openAmount
    }));
    const seatSwivelRad = (openAmount - 0.25) * 0.42;
    const seatOff = makeOffsetGroup(seatPivot, 'stool_seat_offset', { rot: [0, seatSwivelRad, 0] });

    const seatBaseGeo = makeLatheProfile([
        [0, 0], [L.rSeat * 0.94, 0], [L.rSeat * 0.98, 0.008 * S],
        [L.rSeat * 0.98, L.seatBaseH], [0, L.seatBaseH]
    ], lodSeg(20, 14));
    const seatBase = markNamedPart(makeMesh('stool_seat_base', seatBaseGeo, matWood));
    seatOff.add(seatBase);
    seatBaseGeo.dispose();

    const cushionGeo = makeLatheProfile([
        [0, L.seatBaseH - 0.004 * S],
        [L.rSeat * 0.98, L.seatBaseH - 0.004 * S],
        [L.rSeat * 1.03, L.seatBaseH + L.cushionH * 0.34],
        [L.rSeat * 1.01, L.seatBaseH + L.cushionH * 0.72],
        [L.rSeat * 0.88, L.seatBaseH + L.cushionH * 0.95],
        [L.rSeat * 0.50, L.seatBaseH + L.cushionH * 1.01],
        [0.025 * S, L.seatBaseH + L.cushionH * 0.96],
        [0, L.seatBaseH + L.cushionH * 0.94]
    ], lodSeg(22, 14));
    const seatCushion = markNamedPart(makeMesh('stool_vinyl_cushion', cushionGeo, matSeat));
    seatOff.add(seatCushion);
    cushionGeo.dispose();

    const pipingPts = [];
    for (let i = 0; i < ringSegs; i++) {
        const a = (i / ringSegs) * Math.PI * 2;
        pipingPts.push([Math.cos(a) * L.rSeat * 0.96, L.seatBaseH + L.cushionH * 0.84, Math.sin(a) * L.rSeat * 0.96]);
    }
    const pipingGeo = makeTaperedTube(pipingPts, 0.0085 * S, ringSegs, 6, { closed: true });
    const seatPiping = makeMesh('stool_cushion_piping', pipingGeo, matPiping);
    seatOff.add(seatPiping);
    pipingGeo.dispose();

    const tuftBtnGeo = makeLatheProfile([
        [0, 0], [0.020 * S, 0], [0.021 * S, 0.008 * S], [0.012 * S, 0.015 * S], [0, 0.016 * S]
    ], 10);
    const tuftBtn = makeMesh('stool_tuft_button', tuftBtnGeo, matPiping);
    tuftBtn.position.set(0, L.seatBaseH + L.cushionH * 0.92, 0);
    seatOff.add(tuftBtn);
    tuftBtnGeo.dispose();

    const studGeo = makeLatheProfile([[0, 0], [0.0085 * S, 0], [0.009 * S, 0.005 * S], [0, 0.008 * S]], 6);
    for (let i = 0; i < 8; i++) {
        const a = (i / 8) * Math.PI * 2;
        const stud = makeMesh(`stool_brass_stud_${i}`, studGeo, matBrass);
        stud.position.set(Math.cos(a) * (L.rSeat * 0.975), L.seatBaseH * 0.55, Math.sin(a) * (L.rSeat * 0.975));
        stud.rotation.set(0, -a, -Math.PI * 0.5);
        seatOff.add(stud);
    }
    studGeo.dispose();

    // ---- [2] STANDUP MICROPHONE STAND & ARTICULATED BOOM ----
    const micRoot = markNamedPart(makeGroup('mic_stand_group'));
    micRoot.position.set(L.micX, 0, L.micZ);
    animGroup.add(micRoot);

    const micBaseGeo = makeLatheProfile([
        [0, 0], [L.rMicBase, 0], [L.rMicBase, 0.012 * S],
        [L.rMicBase * 0.94, 0.024 * S], [L.rMicBase * 0.72, 0.036 * S],
        [0.048 * S, L.micBaseH], [0, L.micBaseH]
    ], lodSeg(20, 14));
    const micBase = markNamedPart(makeMesh('mic_cast_iron_base', micBaseGeo, matIron));
    micRoot.add(micBase);
    micBaseGeo.dispose();

    const baseRubberPts = [];
    for (let i = 0; i < ringSegs; i++) {
        const a = (i / ringSegs) * Math.PI * 2;
        baseRubberPts.push([Math.cos(a) * (L.rMicBase * 0.985), 0.008 * S, Math.sin(a) * (L.rMicBase * 0.985)]);
    }
    const baseRubberGeo = makeTaperedTube(baseRubberPts, 0.009 * S, ringSegs, 6, { closed: true });
    const baseRubber = makeMesh('mic_base_rubber_ring', baseRubberGeo, matRubber);
    micRoot.add(baseRubber);
    baseRubberGeo.dispose();

    const baseCollarGeo = makeLatheProfile([
        [0, 0], [0.036 * S, 0], [0.034 * S, 0.030 * S],
        [0.024 * S, 0.056 * S], [0.020 * S, 0.068 * S], [0, 0.068 * S]
    ], lodSeg(14, 10));
    const baseCollar = makeMesh('mic_base_collar', baseCollarGeo, matChrome);
    baseCollar.position.set(0, L.micBaseH - 0.008 * S, 0);
    micRoot.add(baseCollar);
    baseCollarGeo.dispose();

    const lowerShaftGeo = makeLatheProfile([
        [0, 0], [0.0145 * S, 0], [0.0145 * S, L.lowerShaftH], [0, L.lowerShaftH]
    ], lodSeg(12, 8));
    const lowerShaft = markNamedPart(makeMesh('mic_lower_shaft', lowerShaftGeo, matIron));
    lowerShaft.position.set(0, L.micBaseH + 0.035 * S, 0);
    micRoot.add(lowerShaft);
    lowerShaftGeo.dispose();

    const clutchY = L.micBaseH + 0.035 * S + L.lowerShaftH;
    const clutchGeo = makeLatheProfile([
        [0, -0.026 * S], [0.024 * S, -0.026 * S], [0.028 * S, -0.010 * S],
        [0.028 * S, 0.018 * S], [0.022 * S, 0.032 * S], [0, 0.032 * S]
    ], lodSeg(14, 10));
    const heightClutch = markNamedPart(makeMesh('mic_height_clutch', clutchGeo, matKnurl));
    heightClutch.position.set(0, clutchY, 0);
    micRoot.add(heightClutch);
    clutchGeo.dispose();

    // Telescoping Upper Shaft (Prismatic Slide Pivot)
    const telePivot = markNamedPart(mountPivotAtLocal('mic_telescoping_pivot', micRoot, [0, clutchY, 0], {
        role: 'mic_height_slide', kind: 'prismatic_slide', axes: ['y'],
        limitsMeters: { y: [0, L.micStroke] }, defaultOpenRatio: openAmount
    }));
    const teleOff = makeOffsetGroup(telePivot, 'mic_telescoping_offset', { pos: [0, openAmount * L.micStroke, 0] });

    const upperShaftGeo = makeLatheProfile([
        [0, -0.18 * S], [0.0105 * S, -0.18 * S], [0.0105 * S, L.upperShaftH], [0, L.upperShaftH]
    ], lodSeg(12, 8));
    const upperShaft = markNamedPart(makeMesh('mic_upper_shaft', upperShaftGeo, matChrome));
    teleOff.add(upperShaft);
    upperShaftGeo.dispose();

    const boomClamp = markNamedPart(makeMesh(
        'mic_boom_clamp_hub',
        bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.062 * S, 0.054 * S, 0.012 * S, 2, L.smooth)),
        matIron
    ));
    boomClamp.position.set(0, L.upperShaftH, 0);
    teleOff.add(boomClamp);

    const clampKnobGeo = makeLatheProfile([
        [0, 0], [0.012 * S, 0], [0.010 * S, 0.028 * S], [0.022 * S, 0.034 * S],
        [0.022 * S, 0.052 * S], [0, 0.052 * S]
    ], 10);
    const clampKnob = makeMesh('mic_boom_clamp_knob', clampKnobGeo, matBrass);
    clampKnob.position.set(0.024 * S, L.upperShaftH, 0);
    clampKnob.rotation.z = -Math.PI * 0.5;
    teleOff.add(clampKnob);
    clampKnobGeo.dispose();

    // Articulated Boom Arm Hinge Pivot
    const boomPivot = markNamedPart(mountPivotAtLocal('mic_boom_pivot', teleOff, [0, L.upperShaftH + 0.008 * S, 0], {
        role: 'boom_arm_pitch', kind: 'rigid_pivot', order: 'XYZ', axes: ['x'],
        limitsDeg: { x: [-40, 35] }, defaultOpenRatio: openAmount
    }));
    const boomPitchRad = -0.34 + openAmount * 0.42;
    const boomOff = makeOffsetGroup(boomPivot, 'mic_boom_offset', { rot: [boomPitchRad, -0.26, 0] });

    const boomArm = markNamedPart(makeStrutBetween(
        'mic_boom_arm_tube',
        [0, 0, -L.boomBackLen],
        [0, 0, L.boomLen],
        0.009 * S, matChrome,
        { parent: boomOff, embed: 0.004 * S, radialSeg: 10 }
    ));
    void boomArm;

    const counterWeightGeo = makeLatheProfile([
        [0, 0], [0.022 * S, 0], [0.024 * S, 0.028 * S], [0.018 * S, 0.044 * S], [0, 0.044 * S]
    ], 10);
    const counterWeight = makeMesh('mic_boom_counterweight', counterWeightGeo, matRubber);
    counterWeight.position.set(0, 0, -L.boomBackLen + 0.015 * S);
    counterWeight.rotation.x = -Math.PI * 0.5;
    boomOff.add(counterWeight);
    counterWeightGeo.dispose();

    // Articulated Mic Clip Hinge Pivot
    const clipPivot = markNamedPart(mountPivotAtLocal('mic_clip_pivot', boomOff, [0, 0, L.boomLen], {
        role: 'mic_head_tilt', kind: 'rigid_pivot', order: 'XYZ', axes: ['x'],
        limitsDeg: { x: [-35, 35] }, defaultOpenRatio: openAmount
    }));
    const clipOff = makeOffsetGroup(clipPivot, 'mic_clip_offset', { rot: [-boomPitchRad * 0.65 - 0.12, 0, 0] });

    const clipYoke = makeMesh('mic_clip_yoke', makeRoundedBox(0.036 * S, 0.048 * S, 0.032 * S, 0.008 * S, 2, L.smooth), matRubber);
    clipYoke.position.set(0, 0.020 * S, 0);
    const clipCradleGeo = makeLatheProfile([
        [0, -0.028 * S], [0.024 * S, -0.028 * S], [0.026 * S, 0], [0.024 * S, 0.028 * S], [0, 0.028 * S]
    ], 10);
    const clipCradle = makeMesh('mic_clip_cradle', clipCradleGeo, matRubber);
    clipCradle.position.set(0, 0.052 * S, 0.004 * S);
    clipCradle.rotation.x = Math.PI * 0.5;
    clipOff.add(clipYoke, clipCradle);
    clipCradleGeo.dispose();

    const micHeadGroup = markNamedPart(makeGroup('mic_vocal_assembly'));
    micHeadGroup.position.set(0, 0.054 * S, 0.006 * S);
    clipOff.add(micHeadGroup);

    if (micStyle === 'retro_bullet') {
        const retroStemGeo = makeLatheProfile([
            [0, -0.058 * S], [0.016 * S, -0.058 * S], [0.022 * S, -0.020 * S],
            [0.026 * S, 0.014 * S], [0, 0.014 * S]
        ], lodSeg(14, 10));
        const retroStem = makeMesh('mic_retro_stem', retroStemGeo, matChrome);
        retroStem.rotation.x = Math.PI * 0.5;
        micHeadGroup.add(retroStem);
        retroStemGeo.dispose();

        const retroHead = markNamedPart(makeMesh(
            'mic_retro_capsule',
            bakeConvexEdgeHighlight(makeRoundedBox(0.064 * S, 0.086 * S, 0.068 * S, 0.024 * S, 3, 2.2)),
            matChrome
        ));
        retroHead.position.set(0, 0.018 * S, 0.044 * S);
        micHeadGroup.add(retroHead);

        const foamCore = makeMesh(
            'mic_retro_acoustic_core',
            makeRoundedBox(0.052 * S, 0.072 * S, 0.058 * S, 0.018 * S, 2, 2.2),
            matIron
        );
        foamCore.position.set(0, 0.018 * S, 0.048 * S);
        micHeadGroup.add(foamCore);

        for (let r = -1; r <= 1; r++) {
            const rib = makeMesh(
                `mic_retro_grille_rib_${r + 1}`,
                makeRoundedBox(0.070 * S, 0.009 * S, 0.072 * S, 0.0035 * S, 1, 2.5),
                matBrass
            );
            rib.position.set(0, 0.018 * S + r * 0.022 * S, 0.044 * S);
            micHeadGroup.add(rib);
        }

        const micLed = makeMesh('mic_status_led', new THREE.SphereGeometry(0.0065 * S, 8, 6), matGlow, false);
        micLed.position.set(0, -0.016 * S, 0.050 * S);
        micHeadGroup.add(micLed);
    } else {
        const dynBodyGeo = makeLatheProfile([
            [0, -0.072 * S], [0.014 * S, -0.072 * S], [0.017 * S, -0.024 * S],
            [0.022 * S, 0.042 * S], [0.024 * S, 0.062 * S], [0, 0.062 * S]
        ], lodSeg(14, 10));
        const dynBody = markNamedPart(makeMesh('mic_dynamic_body', dynBodyGeo, matKnurl));
        dynBody.rotation.x = Math.PI * 0.5;
        micHeadGroup.add(dynBody);
        dynBodyGeo.dispose();

        const grilleGeo = makeLatheProfile([
            [0, 0.056 * S], [0.022 * S, 0.056 * S], [0.034 * S, 0.080 * S],
            [0.032 * S, 0.106 * S], [0.018 * S, 0.122 * S], [0, 0.126 * S]
        ], lodSeg(16, 12));
        const dynGrille = markNamedPart(makeMesh('mic_dynamic_grille', grilleGeo, matChrome));
        dynGrille.rotation.x = Math.PI * 0.5;
        micHeadGroup.add(dynGrille);
        grilleGeo.dispose();

        const grilleBandPts = [];
        for (let i = 0; i < 16; i++) {
            const a = (i / 16) * Math.PI * 2;
            grilleBandPts.push([Math.cos(a) * 0.0345 * S, Math.sin(a) * 0.0345 * S, 0.088 * S]);
        }
        const grilleBandGeo = makeTaperedTube(grilleBandPts, 0.004 * S, 16, 6, { closed: true });
        const grilleBand = makeMesh('mic_dynamic_band', grilleBandGeo, matBrass);
        micHeadGroup.add(grilleBand);
        grilleBandGeo.dispose();

        const micSwitch = makeMesh('mic_dynamic_switch', makeRoundedBox(0.010 * S, 0.009 * S, 0.024 * S, 0.003 * S, 1, 2.5), matGlow, false);
        micSwitch.position.set(0, 0.020 * S, 0.012 * S);
        micHeadGroup.add(micSwitch);
    }

    const xlrPlugGeo = makeLatheProfile([
        [0, -0.098 * S], [0.011 * S, -0.098 * S], [0.014 * S, -0.066 * S], [0, -0.066 * S]
    ], 10);
    const xlrPlug = makeMesh('mic_xlr_plug', xlrPlugGeo, matRubber);
    xlrPlug.rotation.x = Math.PI * 0.5;
    micHeadGroup.add(xlrPlug);
    xlrPlugGeo.dispose();

    // ---- [3] STAGE PROPS: DRINK HOLDER, SETLIST CLIPBOARD, FLOOR DI BOX & COILED XLR CABLE ----
    let cupSocketParent = seatOff;
    let cupSocketPos = [L.rSeat * 0.58, L.seatBaseH + L.cushionH, L.rSeat * 0.35];

    if (hasStageProps) {
        const propClampY = L.micBaseH + L.lowerShaftH * 0.68;
        const drinkClamp = makeMesh('mic_drink_clamp', makeRoundedBox(0.044 * S, 0.040 * S, 0.040 * S, 0.008 * S, 2, L.smooth), matIron);
        drinkClamp.position.set(0, propClampY, 0);
        micRoot.add(drinkClamp);

        const holderArm = makeStrutBetween('mic_drink_arm', [0, propClampY, 0], [-0.095 * S, propClampY, 0.045 * S], 0.008 * S, matChrome, {
            parent: micRoot, embed: 0.008 * S, radialSeg: 8
        });
        void holderArm;

        const drinkGroup = markNamedPart(makeGroup('mic_drink_holder_group'));
        drinkGroup.position.set(-0.095 * S, propClampY, 0.045 * S);
        micRoot.add(drinkGroup);

        const basketGeo = makeLatheProfile([
            [0, -0.054 * S], [0.044 * S, -0.054 * S], [0.048 * S, -0.044 * S],
            [0.048 * S, 0.012 * S], [0.042 * S, 0.012 * S], [0.042 * S, -0.044 * S], [0, -0.044 * S]
        ], lodSeg(14, 10));
        const drinkBasket = makeMesh('mic_drink_basket', basketGeo, matIron);
        drinkGroup.add(drinkBasket);
        basketGeo.dispose();

        const glassGeo = makeLatheProfile([
            [0, -0.042 * S], [0.032 * S, -0.042 * S], [0.039 * S, 0.068 * S],
            [0.035 * S, 0.068 * S], [0.028 * S, -0.034 * S], [0, -0.034 * S]
        ], lodSeg(14, 10));
        const tumblerGlass = markNamedPart(makeMesh('stage_water_tumbler', glassGeo, matGlass, false));
        drinkGroup.add(tumblerGlass);
        glassGeo.dispose();

        const waterGeo = makeLatheProfile([
            [0, -0.034 * S], [0.027 * S, -0.034 * S], [0.033 * S, 0.034 * S], [0, 0.034 * S]
        ], lodSeg(12, 8));
        const tumblerWater = makeMesh('stage_tumbler_water', waterGeo, matWater);
        drinkGroup.add(tumblerWater);
        waterGeo.dispose();

        cupSocketParent = drinkGroup;
        cupSocketPos = [0, -0.040 * S, 0];

        // Angled Setlist Clipboard on Stand Shaft
        const setlistY = L.micBaseH + L.lowerShaftH * 0.88;
        const setlistClamp = makeMesh('setlist_shaft_clamp', makeRoundedBox(0.040 * S, 0.036 * S, 0.040 * S, 0.008 * S, 1, L.smooth), matIron);
        setlistClamp.position.set(0, setlistY, 0);
        micRoot.add(setlistClamp);

        makeStrutBetween('setlist_mount_arm', [0, setlistY, 0], [0.088 * S, setlistY + 0.024 * S, -0.036 * S], 0.007 * S, matChrome, {
            parent: micRoot, embed: 0.008 * S, radialSeg: 8
        });

        const setlistGroup = markNamedPart(makeGroup('stage_setlist_group'));
        setlistGroup.position.set(0.088 * S, setlistY + 0.024 * S, -0.036 * S);
        setlistGroup.rotation.set(-0.36, -0.42, 0.04);
        micRoot.add(setlistGroup);

        const setlistBoard = makeMesh(
            'stage_setlist_board',
            bakeConvexEdgeHighlight(makeRoundedBox(0.145 * S, 0.185 * S, 0.014 * S, 0.005 * S, 2, L.smooth)),
            matBoard
        );
        const setlistClip = makeMesh('stage_setlist_clip', makeRoundedBox(0.056 * S, 0.020 * S, 0.022 * S, 0.004 * S, 1, 2.5), matBrass);
        setlistClip.position.set(0, 0.082 * S, 0.008 * S);
        setlistGroup.add(setlistBoard, setlistClip);
        mountSurfaceDecal('setlist_paper_decal', setlistBoard, matSetlistDecal, [0.122 * S, 0.150 * S], {
            face: '+z', surfaceOffset: 0.0045, offsetUV: [0, -0.008 * S], conformToSurface: 'auto', parent: setlistGroup
        });

        // Stage Floor XLR DI Box (Back-3/4 & Top-Down Focal Detail + Night Emissive)
        const diGroup = markNamedPart(makeGroup('stage_xlr_di_group'));
        diGroup.position.set(L.diX, 0, L.diZ);
        diGroup.rotation.y = 0.24;
        animGroup.add(diGroup);

        const diBody = markNamedPart(makeMesh(
            'stage_di_box_body',
            bakeConvexEdgeHighlight(makeRoundedBox(L.diW, L.diH, L.diD, 0.010 * S, 2, L.smooth)),
            matIron
        ));
        diBody.position.set(0, L.diH * 0.5, 0);
        diGroup.add(diBody);

        const diTopRecess = makeMesh(
            'stage_di_top_panel',
            makeRecessedPanel(L.diW * 0.86, 0.016 * S, L.diD * 0.82, 0.014 * S, 0.008 * S, 0.003 * S, { upAxis: '+y' }),
            matRubber
        );
        diTopRecess.position.set(0, L.diH + 0.004 * S, 0);
        diGroup.add(diTopRecess);

        mountSurfaceDecal('di_box_front_decal', diBody, matDiDecal, [L.diW * 0.80, L.diH * 0.62], {
            face: '+z', surfaceOffset: 0.0045, conformToSurface: 'auto', parent: diGroup
        });

        const jackGeo = makeLatheProfile([
            [0, 0], [0.014 * S, 0], [0.014 * S, 0.014 * S], [0.009 * S, 0.018 * S], [0, 0.018 * S]
        ], 10);
        for (const sgn of [-1, 1]) {
            const jack = makeMesh(`stage_di_xlr_jack_${sgn > 0 ? 'l' : 'r'}`, jackGeo, matChrome);
            jack.position.set(sgn * 0.044 * S, L.diH * 0.52, -L.diD * 0.5);
            jack.rotation.x = -Math.PI * 0.5;
            diGroup.add(jack);
        }
        jackGeo.dispose();

        const diLed = makeMesh('stage_di_phantom_led', new THREE.SphereGeometry(0.008 * S, 8, 6), matGlow, false);
        diLed.position.set(L.diW * 0.30, L.diH + 0.010 * S, L.diD * 0.22);
        const diStrip = makeMesh('stage_di_live_strip', makeRoundedBox(0.048 * S, 0.007 * S, 0.014 * S, 0.0025 * S, 1, 2.5), matGlow, false);
        diStrip.position.set(-L.diW * 0.14, L.diH + 0.010 * S, L.diD * 0.22);
        diGroup.add(diLed, diStrip);

        // Coiled Stage XLR Cable Connecting Mic Stand Base to Floor DI Box
        const cablePts = [
            [L.micX, L.micBaseH + 0.24 * S, L.micZ - 0.018 * S],
            [L.micX + 0.025 * S, L.micBaseH + 0.08 * S, L.micZ - 0.032 * S],
            [L.micX + 0.07 * S, 0.010 * S, L.micZ - 0.14 * S],
            [L.micX - 0.04 * S, 0.010 * S, L.diZ - 0.04 * S],
            [L.diX + 0.07 * S, 0.012 * S, L.diZ - 0.08 * S],
            [L.diX + 0.04 * S, L.diH * 0.52, L.diZ - L.diD * 0.48]
        ];
        const cableGeo = makeTaperedTube(cablePts, 0.0075 * S, lodSeg(26, 18), 6);
        const stageCable = markNamedPart(makeMesh('stage_xlr_cable', cableGeo, matRubber));
        animGroup.add(stageCable);
        cableGeo.dispose();
    }

    // ---- [4] SOCKETS & ANALYTICAL COLLIDERS ----
    addSocket('seat_point', seatOff, [0, L.seatBaseH + L.cushionH, 0], [0, 0, 0], {
        accepts: ['character_rider', 'prop_small', 'pickup']
    });
    addSocket('top_stack', seatOff, [0, L.seatBaseH + L.cushionH, 0], [0, 0, 0], {
        accepts: ['prop_small', 'pickup']
    });
    addSocket('cup_slot', cupSocketParent, cupSocketPos, [0, 0, 0], {
        accepts: ['pickup', 'prop_small']
    });
    addSocket('mic_fx', micHeadGroup, [0, 0.02 * S, 0.11 * S], [0, 0, 0], {
        accepts: ['vfx_status']
    });

    addCollider({
        name: 'col_stool_body', type: 'capsule', parentNode: animGroup,
        center: [L.stoolX, L.stoolH * 0.5, L.stoolZ],
        radius: L.rSeat * 1.02, height: L.stoolH, axis: 'y', layer: 'prop'
    });
    addCollider({
        name: 'col_mic_stand', type: 'box', parentNode: animGroup,
        center: [L.micX, (L.micBaseH + L.lowerShaftH + L.upperShaftH) * 0.5, L.micZ + 0.06 * S],
        halfExtents: [L.rMicBase * 1.05, (L.micBaseH + L.lowerShaftH + L.upperShaftH) * 0.5, L.rMicBase * 1.35],
        layer: 'prop'
    });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}