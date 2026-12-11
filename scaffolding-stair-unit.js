// Asset: scaffolding_stair_unit | Pack: modular_building_kit | OpenPoly3D V1.0 Recipe
// 2.0m grid-locked modular industrial scaffolding stair unit with timber/steel landing, cross-bracing & worklight.
// Zero-dependency modular recipe compiled via scripts/pack.mjs.

export const meta = {
    id: 'scaffolding_stair_unit',
    name: 'Scaffolding Stair Unit',
    pack: 'modular_building_kit',
    archetype: 'modular_2m_kit',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 2.0,
    placement: { surface: 'floor', clearanceRadius: 1.0, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_2m_snap', 'climbable_stairs', 'elevated_walkway'],
    sceneTags: ['scaffolding', 'stair', 'construction', 'industrial', 'modular', 'platform', 'warehouse'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 22, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'safety_yellow', options: ['safety_yellow', 'galvanized_steel', 'site_orange'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        deckHeight: { type: 'number', group: 'proportion', default: 2.0, min: 1.8, max: 2.4, step: 0.2 },
        stepCount: { type: 'number', group: 'proportion', default: 7, min: 6, max: 9, step: 1 },
        bracingStyle: { type: 'select', group: 'structure', default: 'full_x_brace', options: ['full_x_brace', 'k_brace', 'minimal_frame'] },
        hasWorkLight: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: { label: 'Safety Yellow Bay', values: { colorway: 'safety_yellow', accentColor: '', deckHeight: 2.0, stepCount: 7, bracingStyle: 'full_x_brace', hasWorkLight: true, nightMode: false } },
        compact_min: { label: 'Low Bare Frame', values: { colorway: 'galvanized_steel', accentColor: '', deckHeight: 1.8, stepCount: 6, bracingStyle: 'minimal_frame', hasWorkLight: false, nightMode: false } },
        grand_max: { label: 'Tall Site Tower', values: { colorway: 'site_orange', accentColor: '', deckHeight: 2.4, stepCount: 9, bracingStyle: 'full_x_brace', hasWorkLight: true, nightMode: false } },
        night_or_state: { label: 'Night Worklight Bay', values: { colorway: 'safety_yellow', accentColor: '#FF9E2C', deckHeight: 2.0, stepCount: 8, bracingStyle: 'full_x_brace', hasWorkLight: true, nightMode: true } },
        alt_silhouette: { label: 'Galvanized K-Brace', values: { colorway: 'galvanized_steel', accentColor: '#00E5FF', deckHeight: 2.2, stepCount: 7, bracingStyle: 'k_brace', hasWorkLight: false, nightMode: false } }
    },
    relatedAssets: ['scaffolding_walkway_bay', 'scaffolding_corner_tower', 'construction_safety_barrier', 'industrial_tool_crate'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeStrutBetween, makeRoundedBox, makeLatheProfile,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['safety_yellow', 'galvanized_steel', 'site_orange'], 'safety_yellow');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const deckHeight = clamp(options.deckHeight, 1.8, 2.4, 2.0);
    const stepCount = clampInt(options.stepCount, 6, 9, 7);
    const bracingStyle = pick(options.bracingStyle, ['full_x_brace', 'k_brace', 'minimal_frame'], 'full_x_brace');
    const hasWorkLight = options.hasWorkLight !== undefined ? Boolean(options.hasWorkLight) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, deckHeight, stepCount, bracingStyle, hasWorkLight, nightMode });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        safety_yellow: { steel: '#AEB9C5', paint: '#E8B325', tread: '#3C434D', clamp: '#353C46', wood: '#9C6B3F', light: '#FFF0C2' },
        galvanized_steel: { steel: '#BAC5D0', paint: '#4B6B8A', tread: '#39404A', clamp: '#313740', wood: '#8B623D', light: '#DFF6FF' },
        site_orange: { steel: '#A8B3BF', paint: '#D96426', tread: '#3B414B', clamp: '#343A43', wood: '#9E6E42', light: '#FFE5B4' }
    };
    const pal = PALETTES[colorway] || PALETTES.safety_yellow;
    const lightHex = resolveHex(accentColor, pal.light);

    const L = strictLayout({
        unitW: 2.0,
        postX: 0.91,
        postZ: 0.66,
        deckH: deckHeight,
        railH: 0.96,
        totalH: deckHeight + 0.96,
        baseLedgerY: 0.16,
        midLedgerY: deckHeight * 0.5,
        midRailY: deckHeight + 0.48,
        rPost: 0.030,
        rRail: 0.022,
        rBrace: 0.017,
        rJack: 0.018,
        basePlateW: 0.148,
        basePlateH: 0.022,
        deckStartX: 0.24,
        deckEndX: 0.94,
        deckThick: 0.048,
        toeBoardH: 0.14,
        stairZCenter: 0.22,
        stairW: 0.78,
        stairStartX: -0.82,
        stairEndX: 0.24,
        stairStartY: 0.12,
        stairSteps: stepCount
    });

    const matSteel = makeMat('mat_scaff_steel', 'metal_hardware', {
        color: pal.steel, roughness: 0.30, metalness: 0.56, hdrMetalness: 0.86,
        weathering: roleProfile.weatheringPreset, aoYRange: [0, L.totalH]
    });
    const matPaint = makeMat('mat_scaff_paint', 'primary_surface', {
        color: pal.paint, roughness: 0.44, metalness: 0.10,
        weathering: roleProfile.weatheringPreset, aoYRange: [0, L.totalH]
    });
    const matTread = makeMat('mat_scaff_tread', 'secondary_trim', {
        color: pal.tread, roughness: 0.78, metalness: 0.16, microTexture: true, microKind: 'knurled_grip'
    });
    const matClamp = makeMat('mat_scaff_clamp', 'metal_hardware', {
        color: pal.clamp, roughness: 0.36, metalness: 0.54, hdrMetalness: 0.84
    });
    const matWood = makeMat('mat_scaff_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.74, metalness: 0.02, microTexture: true, microKind: 'wood'
    });
    const matLight = makeMat('mat_scaff_light', 'emissive_core', {
        color: lightHex, roughness: 0.12, metalness: 0.05,
        emissive: lightHex, emissiveIntensity: nightMode ? 1.60 : 0.25,
        dayEmissive: lightHex, dayEmissiveIntensity: 0.25,
        nightEmissive: lightHex, nightEmissiveIntensity: 1.60, nightUseAccent: true
    });

    const matSign = makeCanvasDecal('mat_scaff_sign', (ctx, w, h) => {
        ctx.fillStyle = '#F2C12E';
        ctx.fillRect(0, 0, w, h);
        ctx.fillStyle = '#1E232A';
        for (let i = -h; i < w + h; i += 44) {
            ctx.beginPath();
            ctx.moveTo(i, 0); ctx.lineTo(i + 22, 0); ctx.lineTo(i - 10, 36); ctx.lineTo(i - 32, 36); ctx.closePath(); ctx.fill();
            ctx.beginPath();
            ctx.moveTo(i, h - 36); ctx.lineTo(i + 22, h - 36); ctx.lineTo(i - 10, h); ctx.lineTo(i - 32, h); ctx.closePath(); ctx.fill();
        }
        ctx.strokeStyle = '#1E232A';
        ctx.lineWidth = 8;
        ctx.strokeRect(14, 44, w - 28, h - 88);
        ctx.fillStyle = '#1E232A';
        ctx.font = 'bold 46px sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText('CAUTION', w * 0.5, 114, w - 60);
        ctx.font = 'bold 30px sans-serif';
        ctx.fillText('MAX LOAD 450 KG', w * 0.5, 168, w - 60);
        ctx.font = 'bold 22px sans-serif';
        ctx.fillText('HARD HAT & HARNESS AREA', w * 0.5, 204, w - 60);
    }, { width: 512, height: 256, roughness: 0.46, metalness: 0.06, transparent: false });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.safety_yellow;
        const lHex = rHex(applied.accentColor, p.light);
        if (matByName.mat_scaff_steel) matByName.mat_scaff_steel.color.set(p.steel);
        if (matByName.mat_scaff_paint) matByName.mat_scaff_paint.color.set(p.paint);
        if (matByName.mat_scaff_tread) matByName.mat_scaff_tread.color.set(p.tread);
        if (matByName.mat_scaff_clamp) matByName.mat_scaff_clamp.color.set(p.clamp);
        if (matByName.mat_scaff_wood) matByName.mat_scaff_wood.color.set(p.wood);
        if (matByName.mat_scaff_light) {
            matByName.mat_scaff_light.color.set(lHex);
            setDayEmissive(matByName.mat_scaff_light, lHex, 0.25);
            setNightEmissive(matByName.mat_scaff_light, lHex, 1.60);
        }
    });

    // 1. Four Corner Screw-Jack Baseplates, Vertical Standards, Rosette Couplers & Exact 2.000m Mating Stubs
    const basePlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.basePlateW, L.basePlateH, L.basePlateW, 0.005, 1, 2.5));
    const jackGeo = makeLatheProfile([
        [0, 0], [0.026, 0], [0.026, 0.018], [L.rJack, 0.022], [L.rJack, 0.068],
        [0.042, 0.072], [0.042, 0.094], [L.rJack, 0.098], [L.rJack, 0.145], [0, 0.145]
    ], 12);
    const postGeo = makeLatheProfile([
        [0, 0], [L.rPost, 0], [L.rPost, L.totalH - 0.12], [L.rPost * 0.86, L.totalH - 0.10],
        [L.rPost * 0.86, L.totalH - 0.07], [0, L.totalH - 0.07]
    ], 12);
    const rosetteGeo = makeLatheProfile([
        [0, -0.014], [0.056, -0.014], [0.058, 0], [0.056, 0.014], [0, 0.014]
    ], 12);
    const stubGeo = makeRoundedBox(0.10, 0.048, 0.048, 0.005, { segments: 1, smoothness: 2.5, flatAxes: ['x'] });

    const rosetteYs = [L.baseLedgerY, L.midLedgerY, L.deckH, L.midRailY, L.totalH - 0.12];
    const stubYs = [L.baseLedgerY, L.deckH, L.totalH - 0.12];

    const corners = [
        { sx: -1, sz: 1, tag: 'fr' },
        { sx: 1, sz: 1, tag: 'fl' },
        { sx: -1, sz: -1, tag: 'br' },
        { sx: 1, sz: -1, tag: 'bl' }
    ];

    for (const c of corners) {
        const px = c.sx * L.postX;
        const pz = c.sz * L.postZ;

        const plate = markNamedPart(makeMesh(`base_plate_${c.tag}`, basePlateGeo, matClamp));
        plate.position.set(px, L.basePlateH * 0.5, pz);
        animGroup.add(plate);

        const jack = makeMesh(`screw_jack_${c.tag}`, jackGeo, matSteel);
        jack.position.set(px, L.basePlateH - 0.004, pz);
        animGroup.add(jack);

        const post = markNamedPart(makeMesh(`scaffold_post_${c.tag}`, postGeo, matSteel));
        post.position.set(px, 0.12, pz);
        animGroup.add(post);

        for (let ri = 0; ri < rosetteYs.length; ri++) {
            const ros = makeMesh(`rosette_${c.tag}_${ri + 1}`, rosetteGeo, matClamp);
            ros.position.set(px, rosetteYs[ri], pz);
            animGroup.add(ros);
        }

        for (let si = 0; si < stubYs.length; si++) {
            const stub = makeMesh(`snap_stub_${c.tag}_${si + 1}`, stubGeo, matClamp);
            stub.position.set(c.sx * (L.unitW * 0.5 - 0.05), stubYs[si], pz);
            animGroup.add(stub);
        }
    }
    basePlateGeo.dispose();
    jackGeo.dispose();
    postGeo.dispose();
    rosetteGeo.dispose();
    stubGeo.dispose();

    // 2. Horizontal Ledgers, Transoms & Upper Guardrails
    const addBar = (name, pA, pB, r, mat) => {
        const bar = makeStrutBetween(name, pA, pB, r, mat, { embed: 0.018, radialSeg: 10, parent: animGroup });
        return bar;
    };

    // Base perimeter ledgers
    addBar('ledger_base_rear', [-L.postX, L.baseLedgerY, -L.postZ], [L.postX, L.baseLedgerY, -L.postZ], L.rRail, matSteel);
    addBar('ledger_base_front', [-L.postX, L.baseLedgerY, L.postZ], [L.postX, L.baseLedgerY, L.postZ], L.rRail, matSteel);
    addBar('transom_base_r', [-L.postX, L.baseLedgerY, -L.postZ], [-L.postX, L.baseLedgerY, L.postZ], L.rRail, matSteel);
    addBar('transom_base_l', [L.postX, L.baseLedgerY, -L.postZ], [L.postX, L.baseLedgerY, L.postZ], L.rRail, matSteel);

    // Upper deck support ledgers & transoms
    const deckBeamY = L.deckH - L.deckThick - L.rRail + 0.008;
    addBar('ledger_deck_rear', [-L.postX, deckBeamY, -L.postZ], [L.postX, deckBeamY, -L.postZ], L.rRail, matSteel);
    addBar('ledger_deck_front', [L.deckStartX - 0.04, deckBeamY, L.postZ], [L.postX, deckBeamY, L.postZ], L.rRail, matSteel);
    addBar('transom_deck_l', [L.postX, deckBeamY, -L.postZ], [L.postX, deckBeamY, L.postZ], L.rRail, matSteel);
    addBar('transom_deck_mid', [L.deckStartX, deckBeamY, -L.postZ], [L.deckStartX, deckBeamY, L.postZ], L.rRail, matSteel);
    addBar('transom_deck_r', [-L.postX, deckBeamY, -L.postZ], [-L.postX, deckBeamY, L.postZ], L.rRail, matSteel);

    // Mid-height rear ledger & front landing post support
    addBar('ledger_mid_rear', [-L.postX, L.midLedgerY, -L.postZ], [L.postX, L.midLedgerY, -L.postZ], L.rRail * 0.9, matSteel);
    addBar('post_deck_edge_f', [L.deckStartX, L.baseLedgerY, L.postZ], [L.deckStartX, L.totalH - 0.12, L.postZ], L.rRail * 1.08, matSteel);

    // Upper safety guardrails (safety painted)
    markNamedPart(addBar('guardrail_top_rear', [-L.postX, L.totalH - 0.12, -L.postZ], [L.postX, L.totalH - 0.12, -L.postZ], L.rRail, matPaint));
    addBar('guardrail_mid_rear', [-L.postX, L.midRailY, -L.postZ], [L.postX, L.midRailY, -L.postZ], L.rRail * 0.92, matPaint);
    markNamedPart(addBar('guardrail_top_front_l', [L.deckStartX, L.totalH - 0.12, L.postZ], [L.postX, L.totalH - 0.12, L.postZ], L.rRail, matPaint));
    addBar('guardrail_mid_front_l', [L.deckStartX, L.midRailY, L.postZ], [L.postX, L.midRailY, L.postZ], L.rRail * 0.92, matPaint);
    addBar('guardrail_top_r', [-L.postX, L.totalH - 0.12, -L.postZ], [-L.postX, L.totalH - 0.12, L.postZ], L.rRail, matPaint);

    // 3. Structural Bracing (Structure Knob)
    if (bracingStyle === 'full_x_brace') {
        addBar('brace_rear_a', [-L.postX, L.baseLedgerY, -L.postZ + 0.012], [L.postX, L.deckH, -L.postZ + 0.012], L.rBrace, matPaint);
        addBar('brace_rear_b', [L.postX, L.baseLedgerY, -L.postZ - 0.012], [-L.postX, L.deckH, -L.postZ - 0.012], L.rBrace, matPaint);
        addBar('brace_side_l_a', [L.postX + 0.012, L.baseLedgerY, -L.postZ], [L.postX + 0.012, L.deckH, L.postZ], L.rBrace, matSteel);
        addBar('brace_side_l_b', [L.postX - 0.012, L.baseLedgerY, L.postZ], [L.postX - 0.012, L.deckH, -L.postZ], L.rBrace, matSteel);
        addBar('brace_side_r_diag', [-L.postX, L.baseLedgerY, -L.postZ], [-L.postX, L.deckH, L.postZ], L.rBrace, matSteel);
    } else if (bracingStyle === 'k_brace') {
        addBar('kbrace_rear_a', [-L.postX, L.baseLedgerY, -L.postZ], [0, L.deckH, -L.postZ], L.rBrace, matPaint);
        addBar('kbrace_rear_b', [L.postX, L.baseLedgerY, -L.postZ], [0, L.deckH, -L.postZ], L.rBrace, matPaint);
        addBar('kbrace_side_l_a', [L.postX, L.baseLedgerY, -L.postZ], [L.postX, L.midLedgerY, L.postZ], L.rBrace, matSteel);
        addBar('kbrace_side_l_b', [L.postX, L.deckH, -L.postZ], [L.postX, L.midLedgerY, L.postZ], L.rBrace, matSteel);
    } else {
        addBar('brace_min_rear', [-L.postX, L.baseLedgerY, -L.postZ], [L.postX, L.deckH, -L.postZ], L.rBrace, matSteel);
    }

    // 4. Upper Landing Deck Planks, Toe-Boards & Lower Entry Pad
    const deckW = L.deckEndX - L.deckStartX;
    const deckCenterX = (L.deckStartX + L.deckEndX) * 0.5;
    const plankCount = 4;
    const plankZSpan = L.postZ * 2 - 0.08;
    const plankGap = 0.014;
    const plankD = (plankZSpan - plankGap * (plankCount - 1)) / plankCount;
    const plankGeo = bakeConvexEdgeHighlight(makeRoundedBox(deckW, L.deckThick, plankD, 0.008, 1, 2.5));
    const endCapGeo = makeRoundedBox(0.036, L.deckThick + 0.006, plankD + 0.004, 0.005, 1, 2.5);

    for (let pi = 0; pi < plankCount; pi++) {
        const pz = -plankZSpan * 0.5 + plankD * 0.5 + pi * (plankD + plankGap);
        const plank = markNamedPart(makeMesh(`deck_plank_${pi + 1}`, plankGeo, matWood));
        plank.position.set(deckCenterX, L.deckH - L.deckThick * 0.5, pz);
        animGroup.add(plank);

        const capL = makeMesh(`deck_cap_l_${pi + 1}`, endCapGeo, matClamp);
        capL.position.set(L.deckEndX - 0.016, L.deckH - L.deckThick * 0.5, pz);
        const capR = makeMesh(`deck_cap_r_${pi + 1}`, endCapGeo, matClamp);
        capR.position.set(L.deckStartX + 0.016, L.deckH - L.deckThick * 0.5, pz);
        animGroup.add(capL, capR);
    }
    plankGeo.dispose();
    endCapGeo.dispose();

    // Safety Toe-Boards on upper deck rear & front edges
    const toeRear = markNamedPart(makeMesh('toe_board_rear', makeRoundedBox(L.postX * 2 - 0.08, L.toeBoardH, 0.026, 0.005, 1, 2.5), matPaint));
    toeRear.position.set(0, L.deckH + L.toeBoardH * 0.5 - 0.008, -L.postZ + 0.038);
    const toeFront = makeMesh('toe_board_front', makeRoundedBox(deckW - 0.02, L.toeBoardH, 0.026, 0.005, 1, 2.5), matPaint);
    toeFront.position.set(deckCenterX, L.deckH + L.toeBoardH * 0.5 - 0.008, L.postZ - 0.038);
    animGroup.add(toeRear, toeFront);

    // Lower entry grating pad anchoring the stair foot
    const entryPad = markNamedPart(makeMesh('stair_entry_pad', makeRoundedBox(0.32, 0.034, L.stairW + 0.06, 0.006, 1, 2.5), matTread));
    entryPad.position.set(L.stairStartX - 0.04, 0.017, L.stairZCenter);
    animGroup.add(entryPad);

    // 5. Inclined Stair Stringers, Anti-Slip Treads, Nosing Strips & Stair Handrails
    const strZFront = L.stairZCenter + L.stairW * 0.5;
    const strZRear = L.stairZCenter - L.stairW * 0.5;
    const stairRunX = L.stairEndX - L.stairStartX;
    const stairRiseY = L.deckH - L.stairStartY;
    const stairLen = Math.hypot(stairRunX, stairRiseY);
    const stairAngleZ = Math.atan2(stairRiseY, stairRunX);

    const stringerGeo = bakeConvexEdgeHighlight(makeRoundedBox(stairLen + 0.10, 0.11, 0.032, 0.006, 1, 2.6));
    for (const [si, sz] of [[1, strZFront], [2, strZRear]]) {
        const str = markNamedPart(makeMesh(`stair_stringer_${si}`, stringerGeo, matPaint));
        str.position.set((L.stairStartX + L.stairEndX) * 0.5, (L.stairStartY + L.deckH) * 0.5 - 0.03, sz);
        str.rotation.z = stairAngleZ;
        animGroup.add(str);
    }
    stringerGeo.dispose();

    const treadDepthX = Math.min(0.23, (stairRunX / L.stairSteps) * 1.12);
    const treadGeo = bakeConvexEdgeHighlight(makeRoundedBox(treadDepthX, 0.034, L.stairW - 0.036, 0.006, 1, 2.5));
    const nosingGeo = makeRoundedBox(0.024, 0.016, L.stairW - 0.044, 0.004, 1, 2.4);

    for (let i = 0; i < L.stairSteps; i++) {
        const u = (i + 0.5) / L.stairSteps;
        const sx = L.stairStartX + u * stairRunX;
        const sy = L.stairStartY + ((i + 1) / (L.stairSteps + 1)) * (L.deckH - L.stairStartY);

        const tread = makeMesh(`stair_tread_${i + 1}`, treadGeo, matTread);
        tread.position.set(sx, sy, L.stairZCenter);
        animGroup.add(tread);

        const nosing = makeMesh(`stair_nosing_${i + 1}`, nosingGeo, matPaint);
        nosing.position.set(sx - treadDepthX * 0.5 + 0.008, sy + 0.014, L.stairZCenter);
        animGroup.add(nosing);
    }
    treadGeo.dispose();
    nosingGeo.dispose();

    // Twin inclined stair handrails + balusters
    const handH = 0.80;
    for (const [hi, hz] of [[1, strZFront], [2, strZRear]]) {
        markNamedPart(addBar(`stair_handrail_${hi}`,
            [L.stairStartX - 0.04, L.stairStartY + handH, hz],
            [L.stairEndX + 0.02, L.deckH + handH, hz],
            L.rRail * 0.88, matPaint));
        addBar(`stair_baluster_low_${hi}`,
            [L.stairStartX + 0.04, L.stairStartY + 0.04, hz],
            [L.stairStartX + 0.04, L.stairStartY + handH + 0.06, hz],
            L.rBrace * 0.85, matSteel);
        addBar(`stair_baluster_mid_${hi}`,
            [(L.stairStartX + L.stairEndX) * 0.5, (L.stairStartY + L.deckH) * 0.5 - 0.02, hz],
            [(L.stairStartX + L.stairEndX) * 0.5, (L.stairStartY + L.deckH) * 0.5 + handH, hz],
            L.rBrace * 0.85, matSteel);
    }

    // 6. Safety Signboard & Decal on Front Upper Guardrail
    const signBoard = markNamedPart(makeMesh('safety_sign_plate', makeRoundedBox(0.46, 0.24, 0.022, 0.005, 1, 2.5), matClamp));
    signBoard.position.set(deckCenterX, L.midRailY + 0.24, L.postZ + 0.022);
    animGroup.add(signBoard);
    mountSurfaceDecal('safety_sign_decal', signBoard, matSign, [0.43, 0.21], {
        face: '+z', surfaceOffset: 0.0045, conformToSurface: 'auto', parent: animGroup
    });

    // 7. Hero Asymmetric Focal Detail: Upper Landing Tool Tray & Grease Bucket
    const trayMesh = markNamedPart(makeMesh('landing_tool_tray', makeRoundedBox(0.30, 0.055, 0.18, 0.008, 1, 2.5), matClamp));
    trayMesh.position.set(L.deckEndX - 0.24, L.deckH + 0.022, -L.postZ + 0.16);
    animGroup.add(trayMesh);

    const bucketGeo = makeLatheProfile([
        [0, 0], [0.064, 0], [0.074, 0.14], [0.078, 0.15], [0.072, 0.155], [0, 0.155]
    ], 12);
    const bucketMesh = makeMesh('landing_grease_bucket', bucketGeo, matPaint);
    bucketMesh.position.set(L.deckEndX - 0.16, L.deckH - 0.004, -L.postZ + 0.16);
    animGroup.add(bucketMesh);
    bucketGeo.dispose();

    const wrenchMesh = makeMesh('landing_wrench', makeRoundedBox(0.18, 0.016, 0.036, 0.004, 1, 2.4), matSteel);
    wrenchMesh.position.set(L.deckEndX - 0.30, L.deckH + 0.052, -L.postZ + 0.16);
    wrenchMesh.rotation.y = 0.28;
    animGroup.add(wrenchMesh);

    // 8. Optional Dual-Head LED Worklight Mast (Structure Knob + Night Mode Accent)
    if (hasWorkLight) {
        const mastX = L.postX - 0.02;
        const mastZ = -L.postZ;
        const mastTopY = L.totalH + 0.34;
        addBar('worklight_mast', [mastX, L.totalH - 0.16, mastZ], [mastX, mastTopY, mastZ], 0.018, matClamp);
        addBar('worklight_crossbar', [mastX - 0.14, mastTopY - 0.02, mastZ], [mastX + 0.06, mastTopY - 0.02, mastZ], 0.014, matClamp);

        const housingGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.13, 0.095, 0.072, 0.010, 1, 2.5));
        const lensGeo = makeRoundedBox(0.105, 0.072, 0.014, 0.004, 1, 2.4);
        for (const [li, lx] of [[1, mastX - 0.11], [2, mastX + 0.03]]) {
            const head = markNamedPart(makeMesh(`worklight_head_${li}`, housingGeo, matPaint));
            head.position.set(lx, mastTopY + 0.03, mastZ + 0.012);
            head.rotation.x = 0.32;
            animGroup.add(head);

            const lens = makeMesh(`worklight_lens_${li}`, lensGeo, matLight, false);
            lens.position.set(lx, mastTopY + 0.018, mastZ + 0.048);
            lens.rotation.x = 0.32;
            animGroup.add(lens);
        }
        housingGeo.dispose();
        lensGeo.dispose();
    }

    // 9. Standard Sockets & Analytical Physics Colliders (OBB Stair Ramp + Deck + Base)
    addSocket('snap_left', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('top_stack', animGroup, [deckCenterX, L.deckH, 0], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });

    addCollider({
        name: 'col_upper_deck', type: 'box', parentNode: animGroup,
        center: [deckCenterX, L.deckH - L.deckThick * 0.5, 0],
        halfExtents: [deckW * 0.5, L.deckThick * 0.5 + 0.02, L.postZ],
        layer: 'architecture'
    });
    addCollider({
        name: 'col_stair_ramp', type: 'box', parentNode: animGroup,
        center: [(L.stairStartX + L.stairEndX) * 0.5, (L.stairStartY + L.deckH) * 0.5, L.stairZCenter],
        rot: [0, 0, stairAngleZ],
        halfExtents: [stairLen * 0.5, 0.07, L.stairW * 0.5],
        layer: 'architecture'
    });
    addCollider({
        name: 'col_rear_frame', type: 'box', parentNode: animGroup,
        center: [0, L.totalH * 0.5, -L.postZ],
        halfExtents: [L.unitW * 0.5, L.totalH * 0.5, 0.06],
        layer: 'architecture'
    });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}