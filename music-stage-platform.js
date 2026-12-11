// Asset: music_stage_platform | Pack: music_stage | OpenPoly3D V1.0 Recipe
// Modular concert riser with sliding gear drawer, rear patch-bay doors, PA stacks, wedge monitors & lighting truss
// Archetype: ergonomic_furniture | Rig: hinge_mechanism | Pivot: bottom-center

export const meta = {
    id: 'music_stage_platform',
    name: 'Music Stage Platform',
    pack: 'music_stage',
    archetype: 'ergonomic_furniture',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.85, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['stage_platform', 'openable_drawer', 'rear_service_bay', 'lighting_truss', 'surface_placement'],
    sceneTags: ['music', 'stage', 'concert', 'platform', 'truss', 'speaker', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'obsidian_neon', options: ['obsidian_neon', 'festival_amber', 'cyber_violet'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        widthSpan: { type: 'number', group: 'proportion', default: 3.00, min: 2.40, max: 3.60, step: 0.30 },
        hasTrussRig: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Live Club Stage', values: { colorway: 'obsidian_neon', accentColor: '', widthSpan: 3.00, hasTrussRig: true, openAmount: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Acoustic Riser', values: { colorway: 'festival_amber', accentColor: '', widthSpan: 2.40, hasTrussRig: false, openAmount: 0.0, nightMode: false, scale: 0.90 } },
        grand_max: { label: 'Arena Headliner Stage', values: { colorway: 'cyber_violet', accentColor: '', widthSpan: 3.60, hasTrussRig: true, openAmount: 0.8, nightMode: false, scale: 1.10 } },
        night_or_state: { label: 'Encore Night Show', values: { colorway: 'obsidian_neon', accentColor: '#FF3B6B', widthSpan: 3.00, hasTrussRig: true, openAmount: 0.3, nightMode: true, scale: 1.05 } },
        alt_silhouette: { label: 'Open-Air Wide Deck', values: { colorway: 'festival_amber', accentColor: '#00E5FF', widthSpan: 3.30, hasTrussRig: false, openAmount: 0.2, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['stage_dj_console', 'concert_line_array_tower', 'vintage_electric_guitar_stand', 'studio_drum_riser_kit'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
        makeGroup, makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup,
        makeRoundedBox, makeBeveledExtrude, makeRecessedPanel, makeLatheProfile, makeStrutBetween,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['obsidian_neon', 'festival_amber', 'cyber_violet'], 'obsidian_neon');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const widthSpan = clamp(options.widthSpan, 2.40, 3.60, 3.00);
    const hasTrussRig = options.hasTrussRig !== undefined ? Boolean(options.hasTrussRig) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, widthSpan, hasTrussRig, openAmount, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        obsidian_neon: { deck: '#2E333B', wood: '#7C5332', skirt: '#232730', iron: '#3A414A', steel: '#B8C4D0', brass: '#D4A24C', glow: '#00E5FF' },
        festival_amber: { deck: '#383430', wood: '#9C6B3F', skirt: '#4A2C2A', iron: '#3F3A36', steel: '#C6CDD4', brass: '#E0AA4A', glow: '#FF9E2C' },
        cyber_violet: { deck: '#272936', wood: '#5A4358', skirt: '#2B223D', iron: '#31364A', steel: '#B4C6D8', brass: '#D49A54', glow: '#FF3B6B' }
    };
    const pal = PALETTES[colorway] || PALETTES.obsidian_neon;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        deckW: widthSpan * S,
        deckD: 1.96 * S,
        deckH: 0.72 * S,
        deckThick: 0.11 * S,
        legH: 0.625 * S,
        stairW: 0.72 * S,
        stairD: 0.54 * S,
        drawerW: 0.76 * S,
        drawerH: 0.34 * S,
        drawerD: 0.62 * S,
        drawerStroke: 0.44 * S,
        patchW: 0.92 * S,
        patchH: 0.42 * S,
        patchD: 0.24 * S,
        trussTopY: 2.48 * S,
        trussSpanX: (widthSpan * 0.5 - 0.18) * S,
        trussZ: -0.66 * S,
        rLeg: 0.042 * S,
        rTruss: 0.022 * S,
        rPole: 0.016 * S,
        rSpot: 0.072 * S
    });

    const smooth = roleProfile.smoothness || 2.45;
    const matDeck = makeMat('mat_stage_deck', 'primary_surface', { color: pal.deck, roughness: 0.84, metalness: 0.03, microKind: 'rubber' });
    const matWood = makeMat('mat_stage_wood', 'wood_natural', { color: pal.wood, roughness: 0.72, metalness: 0.02 });
    const matSkirt = makeMat('mat_stage_skirt', 'secondary_trim', { color: pal.skirt, roughness: 0.88, metalness: 0.02, microKind: 'cloth_fold' });
    const matIron = makeMat('mat_stage_iron', 'metal_hardware', { color: pal.iron, roughness: 0.34, metalness: 0.50, hdrMetalness: 0.84 });
    const matSteel = makeMat('mat_truss_steel', 'metal_hardware', { color: pal.steel, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90 });
    const matBrass = makeMat('mat_stage_brass', 'metal_hardware', { color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.92 });
    const matGlow = makeMat('mat_stage_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.06,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.30,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.30,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });
    const matGlass = makeMat('mat_stage_glass', 'glass_clear', {
        color: '#8FD3F4', roughness: 0.10, metalness: 0.12,
        transparent: true, opacity: 0.34, depthWrite: false, side: THREE.FrontSide
    });

    const matDecalLed = makeCanvasDecal('mat_stage_led_screen', (ctx, w, h) => {
        ctx.fillStyle = '#141822';
        ctx.fillRect(0, 0, w, h);
        const cols = 16;
        const padX = 28;
        const barW = (w - padX * 2) / cols - 6;
        const heights = [0.28, 0.45, 0.72, 0.58, 0.86, 0.94, 0.68, 0.82, 0.90, 0.62, 0.78, 0.52, 0.70, 0.42, 0.55, 0.30];
        for (let i = 0; i < cols; i++) {
            const bh = (h - 76) * heights[i];
            const bx = padX + i * (barW + 6);
            const segs = Math.max(3, Math.round(bh / 14));
            for (let s = 0; s < segs; s++) {
                const sy = h - 30 - (s + 1) * 14;
                ctx.fillStyle = s > segs * 0.72 ? '#FFF6E5' : (s > segs * 0.38 ? glowHex : '#2F6FD6');
                ctx.fillRect(bx, sy, barW, 10);
            }
        }
        ctx.fillStyle = '#FFF6E5';
        ctx.font = 'bold 30px sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText('LIVE SOUND STAGE', w * 0.5, 42, w - 48);
    }, {
        width: 512, height: 256, transparent: false, roughness: 0.18, metalness: 0.08,
        emissive: '#FFFFFF', emissiveIntensity: nightMode ? 1.10 : 0.24,
        dayEmissive: '#FFFFFF', dayEmissiveIntensity: 0.24,
        nightEmissive: '#FFFFFF', nightEmissiveIntensity: 1.10
    });

    const matDecalPatch = makeCanvasDecal('mat_stage_patch_bay', (ctx, w, h) => {
        ctx.fillStyle = '#1E222B';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#6C7686';
        ctx.lineWidth = 4;
        ctx.strokeRect(10, 10, w - 20, h - 20);
        ctx.fillStyle = '#D4A24C';
        ctx.font = 'bold 18px sans-serif';
        ctx.textAlign = 'left';
        ctx.fillText('DMX / XLR PATCH', 22, 36, w - 44);
        for (let row = 0; row < 2; row++) {
            for (let col = 0; col < 6; col++) {
                const cx = 36 + col * 36;
                const cy = 78 + row * 56;
                ctx.fillStyle = '#0D1016';
                ctx.beginPath();
                ctx.arc(cx, cy, 12, 0, Math.PI * 2);
                ctx.fill();
                ctx.strokeStyle = row === 0 ? glowHex : '#D4A24C';
                ctx.lineWidth = 2.5;
                ctx.stroke();
            }
        }
        ctx.fillStyle = '#56A846';
        ctx.fillRect(24, h - 38, 18, 12);
        ctx.fillStyle = '#C93B4B';
        ctx.fillRect(52, h - 38, 18, 12);
        ctx.fillStyle = '#B8C4D0';
        ctx.font = 'bold 14px sans-serif';
        ctx.fillText('AC 240V · MAIN', 84, h - 27, w - 104);
    }, {
        width: 256, height: 192, transparent: false, roughness: 0.28, metalness: 0.14,
        dayEmissive: '#FFFFFF', dayEmissiveIntensity: 0.12,
        nightEmissive: '#FFFFFF', nightEmissiveIntensity: 0.45
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.obsidian_neon;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_stage_deck) matByName.mat_stage_deck.color.set(p.deck);
        if (matByName.mat_stage_wood) matByName.mat_stage_wood.color.set(p.wood);
        if (matByName.mat_stage_skirt) matByName.mat_stage_skirt.color.set(p.skirt);
        if (matByName.mat_stage_iron) matByName.mat_stage_iron.color.set(p.iron);
        if (matByName.mat_truss_steel) matByName.mat_truss_steel.color.set(p.steel);
        if (matByName.mat_stage_brass) matByName.mat_stage_brass.color.set(p.brass);
        if (matByName.mat_stage_glow) {
            matByName.mat_stage_glow.color.set(g);
            setDayEmissive(matByName.mat_stage_glow, g, 0.30);
            setNightEmissive(matByName.mat_stage_glow, g, 1.55);
        }
    });

    const stageBaseGroup = makeGroup('stage_base_group');
    animGroup.add(stageBaseGroup);

    const deckMesh = markNamedPart(makeMesh('stage_main_deck', bakeConvexEdgeHighlight(makeRoundedBox(L.deckW, L.deckThick, L.deckD, 0.026 * S, 2, smooth)), matDeck));
    deckMesh.position.set(0, L.deckH - L.deckThick * 0.5, 0);
    stageBaseGroup.add(deckMesh);

    const rimBullnose = markNamedPart(makeMesh('stage_bullnose_rim', bakeConvexEdgeHighlight(makeRoundedBox(L.deckW + 0.028 * S, 0.048 * S, L.deckD + 0.028 * S, 0.014 * S, 2, 2.5)), matSteel));
    rimBullnose.position.set(0, L.deckH - L.deckThick * 0.5 - 0.008 * S, 0);
    stageBaseGroup.add(rimBullnose);

    const frontLedStrip = markNamedPart(makeMesh('stage_front_led_strip', makeRoundedBox(L.deckW - 0.34 * S, 0.020 * S, 0.016 * S, 0.006 * S, 1, 2.5), matGlow, false));
    frontLedStrip.position.set(0, L.deckH - L.deckThick * 0.5 - 0.008 * S, L.deckD * 0.5 + 0.018 * S);
    stageBaseGroup.add(frontLedStrip);

    const bumperGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, 0.095 * S, 0.14 * S, 0.022 * S, 2, 2.4));
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
            const bumper = makeMesh(`stage_corner_bumper_${tag}`, bumperGeo, matBrass);
            bumper.position.set(sx * (L.deckW * 0.5 - 0.045 * S), L.deckH - L.deckThick * 0.5, sz * (L.deckD * 0.5 - 0.045 * S));
            stageBaseGroup.add(bumper);
        }
    }
    bumperGeo.dispose();

    const legGeo = makeLatheProfile([
        [0, 0], [L.rLeg * 1.38, 0], [L.rLeg * 1.38, 0.032 * S], [L.rLeg * 0.92, 0.055 * S],
        [L.rLeg * 0.92, L.legH * 0.45], [L.rLeg * 1.08, L.legH * 0.48], [L.rLeg * 1.08, L.legH], [0, L.legH]
    ], 10);
    const legColsX = [-L.deckW * 0.5 + 0.14 * S, 0, L.deckW * 0.5 - 0.14 * S];
    const legRowsZ = [-L.deckD * 0.5 + 0.14 * S, L.deckD * 0.5 - 0.14 * S];
    for (const [ix, lx] of legColsX.entries()) {
        for (const [iz, lz] of legRowsZ.entries()) {
            const leg = markNamedPart(makeMesh(`stage_leg_${ix}_${iz}`, legGeo, matIron));
            leg.position.set(lx, 0, lz);
            stageBaseGroup.add(leg);
        }
        makeStrutBetween(`stage_cross_beam_${ix}`, [lx, L.legH - 0.06 * S, legRowsZ[0]], [lx, L.legH - 0.06 * S, legRowsZ[1]], 0.026 * S, matIron, { parent: stageBaseGroup, embed: 0.02 * S });
        if (ix !== 1) {
            makeStrutBetween(`stage_side_brace_${ix}`, [lx, 0.14 * S, legRowsZ[0]], [lx, 0.14 * S, legRowsZ[1]], 0.018 * S, matSteel, { parent: stageBaseGroup, embed: 0.02 * S });
        }
    }
    legGeo.dispose();

    for (const [iz, lz] of legRowsZ.entries()) {
        makeStrutBetween(`stage_long_beam_${iz}`, [legColsX[0], L.legH - 0.06 * S, lz], [legColsX[2], L.legH - 0.06 * S, lz], 0.028 * S, matIron, { parent: stageBaseGroup, embed: 0.02 * S });
    }

    const skirtH = L.deckH - L.deckThick - 0.07 * S;
    const skirtY = 0.055 * S + skirtH * 0.5;
    for (const sgn of [-1, 1]) {
        const sideSkirt = makeMesh(`stage_skirt_${sgn > 0 ? 'l' : 'r'}`, makeRecessedPanel(0.06 * S, skirtH, L.deckD - 0.36 * S, 0.055 * S, 0.026 * S, 0.010 * S, { upAxis: sgn > 0 ? '+x' : '-x' }), matSkirt);
        sideSkirt.position.set(sgn * (L.deckW * 0.5 - 0.14 * S), skirtY, 0);
        stageBaseGroup.add(sideSkirt);
    }

    const frontSkirtL = makeMesh('stage_skirt_front_l', makeRecessedPanel(L.deckW * 0.44, skirtH, 0.06 * S, 0.055 * S, 0.024 * S, 0.010 * S, { upAxis: '+z' }), matSkirt);
    frontSkirtL.position.set(L.deckW * 0.24, skirtY, L.deckD * 0.5 - 0.14 * S);
    stageBaseGroup.add(frontSkirtL);

    const drawerX = -L.deckW * 0.24;
    const drawerY = 0.12 * S + L.drawerH * 0.5;
    const drawerBay = makeMesh('stage_drawer_bay', makeRecessedPanel(L.drawerW + 0.09 * S, L.drawerH + 0.09 * S, 0.18 * S, 0.042 * S, 0.14 * S, 0.010 * S, { upAxis: '+z' }), matIron);
    drawerBay.position.set(drawerX, drawerY, L.deckD * 0.5 - 0.19 * S);
    stageBaseGroup.add(drawerBay);

    const drawerPivot = markNamedPart(mountPivotAtLocal('drawer_gear_pivot', animGroup, [drawerX, drawerY, L.deckD * 0.5 - 0.11 * S], {
        role: 'drawer_slide', kind: 'prismatic_slide', axes: ['z'],
        limitsMeters: { z: [0, L.drawerStroke] }, defaultOpenRatio: openAmount
    }));
    const drawerOff = makeOffsetGroup(drawerPivot, 'drawer_gear_offset', { pos: [0, 0, openAmount * L.drawerStroke] });
    const drawerBox = markNamedPart(makeMesh('gear_drawer_box', makeRecessedPanel(L.drawerW, L.drawerH, L.drawerD, 0.028 * S, L.drawerH * 0.78, 0.008 * S, { upAxis: '+y' }), matWood));
    drawerBox.position.set(0, 0, -L.drawerD * 0.5);
    const drawerFace = makeMesh('gear_drawer_face', bakeConvexEdgeHighlight(makeRoundedBox(L.drawerW + 0.024 * S, L.drawerH + 0.018 * S, 0.032 * S, 0.010 * S, 2, 2.5)), matIron);
    drawerFace.position.set(0, 0, 0.012 * S);
    const drawerHandle = makeMesh('gear_drawer_handle', bakeConvexEdgeHighlight(makeRoundedBox(0.22 * S, 0.036 * S, 0.032 * S, 0.009 * S, 1, 2.6)), matBrass);
    drawerHandle.position.set(0, 0.01 * S, 0.036 * S);
    const cableCoil = makeMesh('gear_drawer_cable_coil', makeLatheProfile([[0.055 * S, 0], [0.12 * S, 0], [0.12 * S, 0.045 * S], [0.055 * S, 0.045 * S], [0.055 * S, 0]], 12), matDeck);
    cableCoil.position.set(-0.14 * S, -L.drawerH * 0.28, -L.drawerD * 0.48);
    drawerOff.add(drawerBox, drawerFace, drawerHandle, cableCoil);

    const stairX = L.deckW * 0.26;
    const stairStartZ = L.deckD * 0.5 - 0.04 * S;
    const stepCount = 3;
    const stepRise = L.deckH / (stepCount + 1);
    const stepRun = L.stairD / stepCount;
    for (let i = 0; i < stepCount; i++) {
        const sy = (i + 1) * stepRise;
        const sz = stairStartZ + (stepCount - i - 0.5) * stepRun;
        const tread = markNamedPart(makeMesh(`stage_stair_tread_${i + 1}`, bakeConvexEdgeHighlight(makeRoundedBox(L.stairW, 0.055 * S, stepRun - 0.014 * S, 0.012 * S, 2, 2.5)), matWood));
        tread.position.set(stairX, sy - 0.028 * S, sz);
        const nose = makeMesh(`stage_stair_nose_${i + 1}`, makeRoundedBox(L.stairW - 0.04 * S, 0.016 * S, 0.018 * S, 0.005 * S, 1, 2.5), matBrass);
        nose.position.set(stairX, sy - 0.008 * S, sz + (stepRun - 0.014 * S) * 0.5 + 0.004 * S);
        stageBaseGroup.add(tread, nose);
    }
    for (const sgn of [-1, 1]) {
        const sx = stairX + sgn * (L.stairW * 0.5 + 0.018 * S);
        makeStrutBetween(`stage_stair_stringer_${sgn > 0 ? 'l' : 'r'}`, [sx, 0.02 * S, stairStartZ + L.stairD - 0.03 * S], [sx, L.deckH - 0.07 * S, stairStartZ - 0.04 * S], 0.028 * S, matIron, { parent: stageBaseGroup, embed: 0.02 * S });
        makeStrutBetween(`stage_stair_post_${sgn > 0 ? 'l' : 'r'}`, [sx, 0, stairStartZ + L.stairD - 0.03 * S], [sx, 0.16 * S, stairStartZ + L.stairD - 0.03 * S], 0.022 * S, matSteel, { parent: stageBaseGroup, embed: 0.015 * S });
    }

    const patchY = 0.10 * S + L.patchH * 0.5;
    const rearBayZ = -L.deckD * 0.5 + 0.15 * S;
    const rearPatchBay = markNamedPart(makeMesh('stage_rear_patch_bay', makeRecessedPanel(L.patchW + 0.10 * S, L.patchH + 0.08 * S, L.patchD, 0.045 * S, L.patchD * 0.72, 0.010 * S, { upAxis: '-z' }), matIron));
    rearPatchBay.position.set(0, patchY, rearBayZ);
    const patchPanel = makeMesh('stage_rear_amp_rack', makeRoundedBox(L.patchW - 0.08 * S, L.patchH - 0.06 * S, 0.04 * S, 0.008 * S, 1, 2.5), matDeck);
    patchPanel.position.set(0, patchY, rearBayZ + 0.04 * S);
    stageBaseGroup.add(rearPatchBay, patchPanel);
    mountSurfaceDecal('stage_rear_patch_decal', patchPanel, matDecalPatch, [L.patchW - 0.14 * S, L.patchH - 0.12 * S], { face: '-z', surfaceOffset: 0.0045, conformToSurface: 'auto', parent: stageBaseGroup });

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const rearSidePanel = makeMesh(`stage_rear_louver_${tag}`, makeRecessedPanel(L.deckW * 0.28, skirtH * 0.88, 0.06 * S, 0.045 * S, 0.022 * S, 0.008 * S, { upAxis: '-z' }), matSkirt);
        rearSidePanel.position.set(sgn * (L.deckW * 0.31), skirtY, -L.deckD * 0.5 + 0.14 * S);
        stageBaseGroup.add(rearSidePanel);

        const doorW = L.patchW * 0.48;
        const hingeX = sgn * (L.patchW * 0.5);
        const doorPivot = markNamedPart(mountPivotAtLocal(`door_patch_${tag}_pivot`, animGroup, [hingeX, patchY, rearBayZ - L.patchD * 0.5 - 0.012 * S], {
            role: 'service_door', kind: 'rigid_pivot', order: 'XYZ', axes: ['y'],
            limitsDeg: { y: sgn > 0 ? [0, 105] : [-105, 0] }, defaultOpenRatio: openAmount
        }));
        const doorOff = makeOffsetGroup(doorPivot, `door_patch_${tag}_offset`, { rot: [0, sgn * openAmount * 1.45, 0] });
        const doorLeaf = makeMesh(`rear_service_door_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(doorW, L.patchH - 0.02 * S, 0.026 * S, 0.008 * S, 2, 2.5)), matIron);
        doorLeaf.position.set(-sgn * (doorW * 0.5 + 0.006 * S), 0, -0.006 * S);
        const doorLatch = makeMesh(`rear_door_latch_${tag}`, makeRoundedBox(0.032 * S, 0.095 * S, 0.022 * S, 0.006 * S, 1, 2.5), matBrass);
        doorLatch.position.set(-sgn * (doorW - 0.04 * S), 0, -0.022 * S);
        doorOff.add(doorLeaf, doorLatch);
    }

    const wedgePts = [[-0.18 * S, 0], [0.16 * S, 0], [0.16 * S, 0.21 * S], [0.06 * S, 0.23 * S], [-0.18 * S, 0.075 * S]];
    const wedgeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(wedgePts, 0.42 * S, 0.016 * S, { axis: 'x', cornerRadius: 0.022 * S, bevelSegments: 2 }));
    const wedgeGrilleGeo = makeRoundedBox(0.34 * S, 0.018 * S, 0.24 * S, 0.006 * S, 1, 2.5);
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const monGroup = makeGroup(`stage_monitor_${tag}`);
        monGroup.position.set(sgn * L.deckW * 0.23, L.deckH - 0.004 * S, L.deckD * 0.5 - 0.25 * S);
        monGroup.rotation.y = -sgn * 0.16;
        const monBody = markNamedPart(makeMesh(`monitor_wedge_${tag}`, wedgeGeo, matIron));
        const monGrille = makeMesh(`monitor_grille_${tag}`, wedgeGrilleGeo, matSkirt);
        monGrille.position.set(0, 0.155 * S, -0.048 * S);
        monGrille.rotation.x = -0.54;
        const monBadge = makeMesh(`monitor_badge_${tag}`, makeRoundedBox(0.08 * S, 0.022 * S, 0.014 * S, 0.004 * S, 1, 2.5), matBrass);
        monBadge.position.set(0, 0.042 * S, 0.168 * S);
        monGroup.add(monBody, monGrille, monBadge);
        animGroup.add(monGroup);
    }
    wedgeGeo.dispose();
    wedgeGrilleGeo.dispose();

    const micX = 0.08 * S;
    const micZ = L.deckD * 0.20;
    const micBaseGeo = makeLatheProfile([[0, 0], [0.125 * S, 0], [0.118 * S, 0.028 * S], [0.04 * S, 0.052 * S], [0, 0.052 * S]], 12);
    const micBase = markNamedPart(makeMesh('stage_mic_base', micBaseGeo, matIron));
    micBase.position.set(micX, L.deckH - 0.004 * S, micZ);
    animGroup.add(micBase);
    micBaseGeo.dispose();
    makeStrutBetween('stage_mic_pole', [micX, L.deckH + 0.03 * S, micZ], [micX, L.deckH + 1.18 * S, micZ], L.rPole * 0.72, matSteel, { parent: animGroup, embed: 0.01 * S });
    makeStrutBetween('stage_mic_boom', [micX - 0.14 * S, L.deckH + 1.10 * S, micZ - 0.10 * S], [micX + 0.08 * S, L.deckH + 1.24 * S, micZ + 0.16 * S], L.rPole * 0.55, matIron, { parent: animGroup });
    const micHeadGeo = makeLatheProfile([[0, 0], [0.014 * S, 0], [0.018 * S, 0.075 * S], [0.032 * S, 0.102 * S], [0.028 * S, 0.132 * S], [0, 0.142 * S]], 10);
    const micHead = markNamedPart(makeMesh('stage_mic_capsule', micHeadGeo, matSteel));
    micHead.position.set(micX + 0.08 * S, L.deckH + 1.24 * S, micZ + 0.16 * S);
    micHead.rotation.set(1.25, 0.2, 0);
    animGroup.add(micHead);
    micHeadGeo.dispose();

    const speakerConeGeo = makeLatheProfile([[0, 0], [0.035 * S, 0.016 * S], [0.125 * S, 0.002 * S], [0.135 * S, 0.018 * S], [0.115 * S, 0.022 * S], [0, 0.004 * S]], 12);
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const spkX = sgn * (L.deckW * 0.5 - 0.28 * S);
        const spkZ = -L.deckD * 0.14;
        const spkGroup = makeGroup(`pa_stack_${tag}`);
        spkGroup.position.set(spkX, L.deckH - 0.004 * S, spkZ);
        spkGroup.rotation.y = -sgn * 0.22;

        const subCab = markNamedPart(makeMesh(`pa_subwoofer_${tag}`, makeRecessedPanel(0.46 * S, 0.48 * S, 0.44 * S, 0.042 * S, 0.045 * S, 0.014 * S, { upAxis: '+z' }), matIron));
        subCab.position.set(0, 0.24 * S, 0);
        const subCone = makeMesh(`pa_sub_cone_${tag}`, speakerConeGeo, matSkirt);
        subCone.rotation.x = Math.PI * 0.5;
        subCone.position.set(0, 0.24 * S, 0.185 * S);
        const subCap = makeMesh(`pa_sub_dustcap_${tag}`, new THREE.SphereGeometry(0.042 * S, 8, 6), matBrass);
        subCap.position.set(0, 0.24 * S, 0.20 * S);
        spkGroup.add(subCab, subCone, subCap);

        makeStrutBetween(`pa_spacer_pole_${tag}`, [0, 0.45 * S, 0], [0, 0.80 * S, 0], 0.022 * S, matSteel, { parent: spkGroup, embed: 0.02 * S });

        const topCab = markNamedPart(makeMesh(`pa_top_speaker_${tag}`, makeRecessedPanel(0.38 * S, 0.52 * S, 0.34 * S, 0.036 * S, 0.038 * S, 0.012 * S, { upAxis: '+z' }), matWood));
        topCab.position.set(0, 1.04 * S, 0);
        const midCone = makeMesh(`pa_mid_cone_${tag}`, speakerConeGeo, matSkirt);
        midCone.scale.set(0.76, 0.76, 0.76);
        midCone.rotation.x = Math.PI * 0.5;
        midCone.position.set(0, 0.94 * S, 0.145 * S);
        const hornTweet = makeMesh(`pa_horn_tweeter_${tag}`, makeRecessedPanel(0.22 * S, 0.12 * S, 0.04 * S, 0.024 * S, 0.028 * S, 0.006 * S, { upAxis: '+z' }), matIron);
        hornTweet.position.set(0, 1.16 * S, 0.145 * S);
        const spkLed = makeMesh(`pa_status_led_${tag}`, makeRoundedBox(0.055 * S, 0.016 * S, 0.014 * S, 0.004 * S, 1, 2.5), matGlow, false);
        spkLed.position.set(0, 0.82 * S, 0.172 * S);
        spkGroup.add(topCab, midCone, hornTweet, spkLed);
        animGroup.add(spkGroup);
    }
    speakerConeGeo.dispose();

    let trussGroup = null;
    if (hasTrussRig) {
        trussGroup = makeGroup('stage_truss_rig');
        animGroup.add(trussGroup);

        const trussBaseY = L.deckH - 0.004 * S;
        const towerSpanZ = 0.22 * S;
        const towerBays = 5;
        const bayH = (L.trussTopY - trussBaseY) / towerBays;

        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const tx = sgn * L.trussSpanX;
            const basePlate = markNamedPart(makeMesh(`truss_baseplate_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 0.036 * S, 0.36 * S, 0.010 * S, 2, 2.5)), matIron));
            basePlate.position.set(tx, trussBaseY + 0.018 * S, L.trussZ);
            trussGroup.add(basePlate);

            for (const sz of [-1, 1]) {
                const cz = L.trussZ + sz * towerSpanZ * 0.5;
                makeStrutBetween(`truss_chord_${tag}_${sz > 0 ? 'f' : 'b'}`, [tx, trussBaseY + 0.02 * S, cz], [tx, L.trussTopY, cz], L.rTruss, matSteel, { parent: trussGroup, embed: 0.015 * S });
            }
            for (let b = 0; b < towerBays; b++) {
                const y0 = trussBaseY + 0.03 * S + b * bayH;
                const y1 = trussBaseY + 0.03 * S + (b + 1) * bayH;
                const zA = L.trussZ + (b % 2 === 0 ? -1 : 1) * towerSpanZ * 0.5;
                const zB = L.trussZ + (b % 2 === 0 ? 1 : -1) * towerSpanZ * 0.5;
                makeStrutBetween(`truss_diag_${tag}_${b}`, [tx, y0, zA], [tx, y1, zB], L.rTruss * 0.58, matSteel, { parent: trussGroup, embed: 0.012 * S });
            }

            const cornerCube = markNamedPart(makeMesh(`truss_corner_block_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.16 * S, 0.22 * S, towerSpanZ + 0.08 * S, 0.018 * S, 2, 2.5)), matIron));
            cornerCube.position.set(tx, L.trussTopY - 0.06 * S, L.trussZ);
            trussGroup.add(cornerCube);
        }

        const topY = L.trussTopY;
        const botY = L.trussTopY - 0.16 * S;
        for (const sz of [-1, 1]) {
            const bz = L.trussZ + sz * towerSpanZ * 0.5;
            makeStrutBetween(`truss_bridge_top_${sz > 0 ? 'f' : 'b'}`, [-L.trussSpanX, topY, bz], [L.trussSpanX, topY, bz], L.rTruss, matSteel, { parent: trussGroup, embed: 0.02 * S });
            makeStrutBetween(`truss_bridge_bot_${sz > 0 ? 'f' : 'b'}`, [-L.trussSpanX, botY, bz], [L.trussSpanX, botY, bz], L.rTruss, matSteel, { parent: trussGroup, embed: 0.02 * S });
        }

        const bridgeBays = 6;
        const bridgeStep = (L.trussSpanX * 2) / bridgeBays;
        for (let i = 0; i < bridgeBays; i++) {
            const x0 = -L.trussSpanX + i * bridgeStep;
            const x1 = x0 + bridgeStep;
            const yA = i % 2 === 0 ? botY : topY;
            const yB = i % 2 === 0 ? topY : botY;
            makeStrutBetween(`truss_bridge_brace_f_${i}`, [x0, yA, L.trussZ + towerSpanZ * 0.5], [x1, yB, L.trussZ + towerSpanZ * 0.5], L.rTruss * 0.56, matSteel, { parent: trussGroup, embed: 0.01 * S });
            makeStrutBetween(`truss_bridge_brace_b_${i}`, [x0, yB, L.trussZ - towerSpanZ * 0.5], [x1, yA, L.trussZ - towerSpanZ * 0.5], L.rTruss * 0.56, matSteel, { parent: trussGroup, embed: 0.01 * S });
        }

        const screenW = Math.min(L.deckW * 0.56, 1.72 * S);
        const screenH = 0.78 * S;
        const screenY = L.trussTopY - 0.62 * S;
        const screenFrame = markNamedPart(makeMesh('stage_led_backdrop', bakeConvexEdgeHighlight(makeRoundedBox(screenW, screenH, 0.075 * S, 0.022 * S, 2, 2.5)), matIron));
        screenFrame.position.set(0, screenY, L.trussZ - 0.02 * S);
        trussGroup.add(screenFrame);
        mountSurfaceDecal('stage_led_backdrop_decal', screenFrame, matDecalLed, [screenW - 0.12 * S, screenH - 0.12 * S], { face: '+z', surfaceOffset: 0.0045, conformToSurface: 'auto', parent: trussGroup });
        for (const sgn of [-1, 1]) {
            makeStrutBetween(`screen_hanger_${sgn > 0 ? 'l' : 'r'}`, [sgn * screenW * 0.34, screenY + screenH * 0.45, L.trussZ - 0.02 * S], [sgn * screenW * 0.34, botY, L.trussZ - 0.02 * S], 0.016 * S, matSteel, { parent: trussGroup, embed: 0.015 * S });
            const rearFin = makeMesh(`screen_heatsink_${sgn > 0 ? 'l' : 'r'}`, makeRoundedBox(screenW * 0.34, screenH * 0.55, 0.032 * S, 0.008 * S, 1, 2.5), matDeck);
            rearFin.position.set(sgn * screenW * 0.24, screenY, L.trussZ - 0.068 * S);
            trussGroup.add(rearFin);
        }

        const spotCanGeo = makeLatheProfile([
            [0, -0.09 * S], [L.rSpot * 0.68, -0.09 * S], [L.rSpot * 0.85, -0.04 * S],
            [L.rSpot, 0.06 * S], [L.rSpot * 1.08, 0.11 * S], [L.rSpot * 0.90, 0.11 * S], [0, 0.075 * S]
        ], 12);
        const spotLensGeo = makeLatheProfile([[0, 0], [L.rSpot * 0.84, 0], [L.rSpot * 0.84, 0.018 * S], [0, 0.024 * S]], 10);

        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const sx = sgn * (L.trussSpanX * 0.72);
            const sz = L.trussZ + towerSpanZ * 0.5 + 0.05 * S;
            makeStrutBetween(`spot_clamp_${tag}`, [sx, botY, L.trussZ + towerSpanZ * 0.5], [sx, botY - 0.09 * S, sz], 0.015 * S, matBrass, { parent: trussGroup, embed: 0.012 * S });

            const spotPivot = markNamedPart(mountPivotAtLocal(`spot_${tag}_pivot`, animGroup, [sx, botY - 0.11 * S, sz], {
                role: 'spotlight_tilt', kind: 'rigid_pivot', order: 'XYZ', axes: ['x'],
                limitsDeg: { x: [-35, 45] }
            }));
            const spotOff = makeOffsetGroup(spotPivot, `spot_${tag}_offset`, { rot: [0.52, -sgn * 0.22, 0] });
            const can = makeMesh(`stage_spot_can_${tag}`, spotCanGeo, matIron);
            can.rotation.x = Math.PI * 0.5;
            const emitter = makeMesh(`stage_spot_emitter_${tag}`, spotLensGeo, matGlow, false);
            emitter.rotation.x = Math.PI * 0.5;
            emitter.position.set(0, 0, 0.082 * S);
            const lensGlass = makeMesh(`stage_spot_lens_${tag}`, spotLensGeo, matGlass, false);
            lensGlass.rotation.x = Math.PI * 0.5;
            lensGlass.position.set(0, 0, 0.098 * S);
            spotOff.add(can, emitter, lensGlass);
        }
        spotCanGeo.dispose();
        spotLensGeo.dispose();
    }

    addSocket('tabletop_center', animGroup, [0, L.deckH, 0.05 * S], [0, 0, 0], { accepts: ['prop_small', 'pickup', 'vfx_status'] });
    addSocket('slot_1', animGroup, [L.deckW * 0.26, L.deckH, -0.05 * S], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('slot_2', animGroup, [-L.deckW * 0.26, L.deckH, -0.05 * S], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('interior_socket', drawerOff, [0.12 * S, -L.drawerH * 0.22, -L.drawerD * 0.46], [0, 0, 0], { accepts: ['pickup', 'prop_small'] });

    addAutoCollider(stageBaseGroup, { name: 'col_stage_platform', type: 'box', parentNode: animGroup, layer: 'architecture' });
    if (trussGroup) {
        addAutoCollider(trussGroup, { name: 'col_stage_truss', type: 'box', parentNode: animGroup, layer: 'prop' });
    }

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}