// Asset: pool_hall_cue_rack | Pack: interior | OpenPoly3D V1.0 Recipe
export const meta = {
    id: 'pool_hall_cue_rack',
    name: 'Pool Hall Cue Rack',
    pack: 'interior',
    archetype: 'ergonomic_furniture',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.62, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['storage_rack', 'openable_drawer', 'billiard_fixture'],
    sceneTags: ['pool_hall', 'billiards', 'cue_rack', 'furniture', 'wood', 'brass', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'mahogany_baize', options: ['mahogany_baize', 'walnut_brass', 'ebony_crimson'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        cueSlots: { type: 'number', group: 'proportion', default: 6, min: 4, max: 8, step: 2 },
        hasTopLamp: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Classic Mahogany Rack', values: { colorway: 'mahogany_baize', accentColor: '', cueSlots: 6, hasTopLamp: true, openAmount: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact 4-Cue Stand', values: { colorway: 'walnut_brass', accentColor: '', cueSlots: 4, hasTopLamp: false, openAmount: 0.0, nightMode: false, scale: 0.90 } },
        grand_max: { label: 'Grand 8-Cue Club Rack', values: { colorway: 'ebony_crimson', accentColor: '', cueSlots: 8, hasTopLamp: true, openAmount: 0.8, nightMode: false, scale: 1.10 } },
        night_or_state: { label: 'Late Night Pool Hall', values: { colorway: 'mahogany_baize', accentColor: '#FF9E2C', cueSlots: 6, hasTopLamp: true, openAmount: 0.5, nightMode: true, scale: 1.05 } },
        alt_silhouette: { label: 'Open Walnut Caddy', values: { colorway: 'walnut_brass', accentColor: '#00E5FF', cueSlots: 6, hasTopLamp: false, openAmount: 0.2, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['billiard_pool_table', 'pool_hall_bar_stool', 'vintage_score_chalkboard', 'brass_pool_table_lamp'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, clampInt, pick, resolveHex, strictLayout,
        inferSpatialPropRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup, mountOnBounds,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeBeveledExtrude,
        makeTaperedTube, makeStrutBetween, makeCanvasDecal, mountSurfaceDecal,
        bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['mahogany_baize', 'walnut_brass', 'ebony_crimson'], 'mahogany_baize');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const cueSlots = clampInt(options.cueSlots, 4, 8, 6);
    const slotCount = cueSlots % 2 === 0 ? cueSlots : Math.min(8, cueSlots + 1);
    const hasTopLamp = options.hasTopLamp !== undefined ? Boolean(options.hasTopLamp) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, cueSlots: slotCount, hasTopLamp, openAmount, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        mahogany_baize: {
            wood: '#6E3524', woodDark: '#472015', maple: '#E4C796',
            baize: '#216B43', brass: '#D4A24C', iron: '#343A42',
            grip: '#2B2523', shade: '#1B6E46', glow: '#FF9E2C'
        },
        walnut_brass: {
            wood: '#7A4F2B', woodDark: '#52331A', maple: '#E8CFA2',
            baize: '#265B8A', brass: '#D9AE5B', iron: '#3A414A',
            grip: '#4B2E1E', shade: '#245885', glow: '#FFD27A'
        },
        ebony_crimson: {
            wood: '#333036', woodDark: '#201E24', maple: '#DFC498',
            baize: '#962834', brass: '#C9D2DC', iron: '#252A32',
            grip: '#1E1D22', shade: '#8C2330', glow: '#FF6B4A'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.mahogany_baize;
    const glowHex = resolveHex(accentColor, pal.glow);

    const rackWBase = 0.24 + slotCount * 0.10;
    const L = strictLayout({
        S,
        slotCount,
        rackW: rackWBase * S,
        rackD: 0.38 * S,
        footH: 0.065 * S,
        plinthH: 0.045 * S,
        cabH: 0.35 * S,
        topThick: 0.042 * S,
        shelfY: 0.502 * S,
        uprightH: 1.06 * S,
        crownY: 1.562 * S,
        crownH: 0.11 * S,
        backZ: -0.135 * S,
        cueZ: -0.025 * S,
        ballZ: 0.105 * S,
        clipRailY: 1.18 * S,
        drawerW: (rackWBase - 0.16) * S,
        drawerH: 0.22 * S,
        drawerD: 0.27 * S,
        drawerStroke: 0.22 * S,
        rPost: 0.026 * S,
        rCueButt: 0.017 * S,
        rCueTip: 0.007 * S,
        rBall: 0.027 * S,
        smooth: roleProfile.smoothness || 2.35
    });

    const matWood = makeMat('mat_rack_wood', 'wood_natural', { color: pal.wood, roughness: 0.70, metalness: 0.02 });
    const matWoodDark = makeMat('mat_rack_wood_dark', 'wood_natural', { color: pal.woodDark, roughness: 0.76, metalness: 0.02 });
    const matMaple = makeMat('mat_cue_maple', 'wood_natural', { color: pal.maple, roughness: 0.56, metalness: 0.02 });
    const matBaize = makeMat('mat_rack_baize', 'cloth_accent', { color: pal.baize, roughness: 0.88, metalness: 0.0, microKind: 'cloth_fold' });
    const matBrass = makeMat('mat_rack_brass', 'metal_hardware', { color: pal.brass, roughness: 0.25, metalness: 0.56, hdrMetalness: 0.90 });
    const matIron = makeMat('mat_rack_iron', 'metal_hardware', { color: pal.iron, roughness: 0.34, metalness: 0.52, hdrMetalness: 0.84 });
    const matGrip = makeMat('mat_cue_grip', 'secondary_trim', { color: pal.grip, roughness: 0.78, metalness: 0.02, microKind: 'leather' });
    const matChalk = makeMat('mat_chalk_blue', 'stone_mineral', { color: '#2F7FD6', roughness: 0.90, metalness: 0.0 });
    const matShade = makeMat('mat_lamp_shade', 'secondary_trim', { color: pal.shade, roughness: 0.16, metalness: 0.08, clearcoat: 0.65, clearcoatRoughness: 0.12 });
    const matIvory = makeMat('mat_ball_ivory', 'primary_surface', { color: '#F6EFE2', roughness: 0.12, metalness: 0.05 });
    const matGlow = makeMat('mat_lamp_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.25,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.25,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    const BALL_HEXES = ['#F6EFE2', '#E5B82E', '#2A63C7', '#C9363A', '#6A3A9C', '#E06D2B', '#277A48', '#22252B'];
    const ballMats = BALL_HEXES.map((hex, i) => makeMat(`mat_pool_ball_${i}`, 'primary_surface', {
        color: hex, roughness: 0.11, metalness: 0.06
    }));

    const matPlaqueDecal = makeCanvasDecal('mat_rack_plaque_decal', (ctx, w, h) => {
        ctx.fillStyle = '#231914';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#D4A24C';
        ctx.lineWidth = 6;
        ctx.strokeRect(8, 8, w - 16, h - 16);
        ctx.strokeStyle = '#9C7230';
        ctx.lineWidth = 2;
        ctx.strokeRect(16, 16, w - 32, h - 32);
        ctx.fillStyle = '#F2D28B';
        ctx.font = 'bold 34px Georgia, serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('BILLIARDS CLUB', w * 0.5, h * 0.44, w - 56);
        ctx.fillStyle = '#C99B4E';
        ctx.font = 'bold 18px sans-serif';
        ctx.fillText('EST. 1924  ·  CUE & BALL STAND', w * 0.5, h * 0.76, w - 64);
    }, { width: 512, height: 128, roughness: 0.36, metalness: 0.25, transparent: false });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.mahogany_baize;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_rack_wood) matByName.mat_rack_wood.color.set(p.wood);
        if (matByName.mat_rack_wood_dark) matByName.mat_rack_wood_dark.color.set(p.woodDark);
        if (matByName.mat_cue_maple) matByName.mat_cue_maple.color.set(p.maple);
        if (matByName.mat_rack_baize) matByName.mat_rack_baize.color.set(p.baize);
        if (matByName.mat_rack_brass) matByName.mat_rack_brass.color.set(p.brass);
        if (matByName.mat_rack_iron) matByName.mat_rack_iron.color.set(p.iron);
        if (matByName.mat_cue_grip) matByName.mat_cue_grip.color.set(p.grip);
        if (matByName.mat_lamp_shade) matByName.mat_lamp_shade.color.set(p.shade);
        if (matByName.mat_lamp_glow) {
            matByName.mat_lamp_glow.color.set(g);
            setDayEmissive(matByName.mat_lamp_glow, g, 0.25);
            setNightEmissive(matByName.mat_lamp_glow, g, 1.55);
        }
    });

    // 1. Feet, Plinth & Lower Cabinet Carcase
    const footGeo = makeLatheProfile([
        [0, 0], [0.020 * S, 0], [0.024 * S, 0.012 * S], [0.032 * S, 0.036 * S],
        [0.024 * S, L.footH + 0.012 * S], [0, L.footH + 0.012 * S]
    ], 12);
    const ferruleGeo = makeLatheProfile([
        [0, 0], [0.0215 * S, 0], [0.0255 * S, 0.014 * S], [0.024 * S, 0.018 * S], [0, 0.018 * S]
    ], 12);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
            const fx = sx * (L.rackW * 0.5 - 0.065 * S);
            const fz = sz * (L.rackD * 0.5 - 0.065 * S);
            const foot = markNamedPart(makeMesh(`rack_foot_${tag}`, footGeo, matWoodDark));
            foot.position.set(fx, 0, fz);
            const fer = makeMesh(`rack_foot_ferrule_${tag}`, ferruleGeo, matBrass);
            fer.position.set(fx, 0, fz);
            animGroup.add(foot, fer);
        }
    }
    footGeo.dispose(); ferruleGeo.dispose();

    const plinthMesh = markNamedPart(makeMesh('rack_base_plinth', makeRoundedBox(L.rackW, L.plinthH, L.rackD, 0.012 * S, 2, L.smooth), matWoodDark));
    plinthMesh.position.set(0, L.footH + L.plinthH * 0.5, 0);
    animGroup.add(plinthMesh);

    const cabCenterY = L.footH + L.plinthH + L.cabH * 0.5;
    const cabW = L.rackW - 0.036 * S;
    const cabD = L.rackD - 0.032 * S;
    const cabCarcase = markNamedPart(makeMesh('rack_cabinet_carcase', makeRecessedPanel(cabW, L.cabH, cabD, 0.055 * S, cabD * 0.78, 0.008 * S, { upAxis: '+z' }), matWood));
    cabCarcase.position.set(0, cabCenterY, 0);
    animGroup.add(cabCarcase);

    for (const sx of [-1, 1]) {
        const tag = sx > 0 ? 'l' : 'r';
        const sideWainscot = makeMesh(`rack_cab_side_${tag}`, makeRecessedPanel(0.022 * S, L.cabH - 0.06 * S, cabD - 0.06 * S, 0.024 * S, 0.010 * S, 0.005 * S, { upAxis: sx > 0 ? '+x' : '-x' }), matWoodDark);
        sideWainscot.position.set(sx * (cabW * 0.5 + 0.004 * S), cabCenterY, 0);
        animGroup.add(sideWainscot);
    }

    const cabBackPanel = markNamedPart(makeMesh('rack_cab_back_panel', makeRecessedPanel(cabW - 0.06 * S, L.cabH - 0.05 * S, 0.022 * S, 0.028 * S, 0.010 * S, 0.005 * S, { upAxis: '-z' }), matWoodDark));
    cabBackPanel.position.set(0, cabCenterY, -cabD * 0.5 - 0.004 * S);
    animGroup.add(cabBackPanel);

    const shelfMesh = markNamedPart(makeMesh('rack_counter_shelf', bakeConvexEdgeHighlight(makeRoundedBox(L.rackW + 0.024 * S, L.topThick, L.rackD + 0.024 * S, 0.014 * S, 2, L.smooth)), matWood));
    shelfMesh.position.set(0, L.shelfY - L.topThick * 0.5, 0);
    animGroup.add(shelfMesh);

    const baizePad = makeMesh('rack_counter_baize', makeRoundedBox(L.rackW - 0.08 * S, 0.008 * S, L.rackD - 0.12 * S, 0.004 * S, 1, 2.5), matBaize);
    baizePad.position.set(0, L.shelfY + 0.003 * S, -0.01 * S);
    animGroup.add(baizePad);

    // 2. Articulated Chalk & Tip Accessory Drawer (prismatic_slide)
    const drawerPivot = markNamedPart(mountPivotAtLocal('drawer_chalk_pivot', animGroup, [0, cabCenterY, cabD * 0.5 - 0.015 * S], {
        role: 'drawer_slide', kind: 'prismatic_slide', axes: ['z'],
        limitsMeters: { z: [0, L.drawerStroke] }, defaultOpenRatio: openAmount
    }));
    const drawerOff = makeOffsetGroup(drawerPivot, 'drawer_chalk_offset', { pos: [0, 0, openAmount * L.drawerStroke] });
    const drawerBox = markNamedPart(makeMesh('rack_drawer_box', makeRecessedPanel(L.drawerW, L.drawerH, L.drawerD, 0.018 * S, L.drawerH * 0.78, 0.005 * S, { upAxis: '+y' }), matWoodDark));
    drawerBox.position.set(0, 0, -L.drawerD * 0.5);
    const drawerLiner = makeMesh('rack_drawer_liner', makeRoundedBox(L.drawerW - 0.044 * S, 0.008 * S, L.drawerD - 0.044 * S, 0.003 * S, 1, 2.5), matBaize);
    drawerLiner.position.set(0, -L.drawerH * 0.5 + 0.036 * S, -L.drawerD * 0.5);
    const drawerFront = makeMesh('rack_drawer_front', bakeConvexEdgeHighlight(makeRoundedBox(L.drawerW + 0.022 * S, L.drawerH + 0.018 * S, 0.026 * S, 0.008 * S, 2, L.smooth)), matWood);
    drawerFront.position.set(0, 0, 0.010 * S);
    const drawerPull = makeMesh('rack_drawer_pull', bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.024 * S, 0.026 * S, 0.007 * S, 2, 2.5)), matBrass);
    drawerPull.position.set(0, 0.004 * S, 0.030 * S);
    drawerOff.add(drawerBox, drawerLiner, drawerFront, drawerPull);

    for (let i = 0; i < 3; i++) {
        const chalkIn = makeMesh(`drawer_chalk_cube_${i}`, makeRoundedBox(0.026 * S, 0.026 * S, 0.004 * S, 1, 2.4), matChalk);
        chalkIn.position.set((-0.07 + i * 0.048) * S, -L.drawerH * 0.5 + 0.052 * S, -0.08 * S + (rand() - 0.5) * 0.015 * S);
        chalkIn.rotation.y = (rand() - 0.5) * 0.35;
        drawerOff.add(chalkIn);
    }
    const spareBridge = makeMesh('drawer_brass_bridge', makeRoundedBox(0.085 * S, 0.014 * S, 0.055 * S, 0.005 * S, 1, 2.4), matBrass);
    spareBridge.position.set(0.08 * S, -L.drawerH * 0.5 + 0.046 * S, -0.10 * S);
    spareBridge.rotation.y = 0.25;
    drawerOff.add(spareBridge);

    // 3. Turned Uprights, Recessed Backboard & Rear Carpentry
    const postX = L.rackW * 0.5 - 0.055 * S;
    const postGeo = makeLatheProfile([
        [0, 0], [L.rPost * 1.35, 0], [L.rPost * 1.35, 0.04 * S], [L.rPost * 0.95, 0.08 * S],
        [L.rPost * 1.15, 0.14 * S], [L.rPost * 0.92, L.uprightH * 0.48], [L.rPost * 1.18, L.uprightH * 0.52],
        [L.rPost * 0.92, L.uprightH * 0.56], [L.rPost * 0.92, L.uprightH - 0.06 * S],
        [L.rPost * 1.32, L.uprightH - 0.02 * S], [L.rPost * 1.32, L.uprightH + 0.015 * S], [0, L.uprightH + 0.015 * S]
    ], 14);
    const ringGeo = makeLatheProfile([
        [0, 0], [L.rPost * 1.24, 0], [L.rPost * 1.32, 0.012 * S], [L.rPost * 1.24, 0.024 * S], [0, 0.024 * S]
    ], 14);

    for (const sx of [-1, 1]) {
        const tag = sx > 0 ? 'l' : 'r';
        const post = markNamedPart(makeMesh(`rack_upright_${tag}`, postGeo, matWood));
        post.position.set(sx * postX, L.shelfY - 0.012 * S, L.backZ + 0.045 * S);
        const rBot = makeMesh(`rack_post_ring_bot_${tag}`, ringGeo, matBrass);
        rBot.position.set(sx * postX, L.shelfY + 0.02 * S, L.backZ + 0.045 * S);
        const rMid = makeMesh(`rack_post_ring_mid_${tag}`, ringGeo, matBrass);
        rMid.position.set(sx * postX, L.clipRailY - 0.012 * S, L.backZ + 0.045 * S);
        animGroup.add(post, rBot, rMid);
    }
    postGeo.dispose(); ringGeo.dispose();

    const backW = L.rackW - 0.12 * S;
    const backH = L.uprightH - 0.02 * S;
    const backboard = markNamedPart(makeMesh('rack_backboard', makeRecessedPanel(backW, backH, 0.036 * S, 0.048 * S, 0.014 * S, 0.006 * S, { upAxis: '+z' }), matWoodDark));
    backboard.position.set(0, L.shelfY + backH * 0.5, L.backZ);
    animGroup.add(backboard);

    const backFelt = makeMesh('rack_backboard_baize', makeRoundedBox(backW - 0.11 * S, backH - 0.11 * S, 0.008 * S, 0.004 * S, 1, 2.5), matBaize);
    backFelt.position.set(0, L.shelfY + backH * 0.5, L.backZ + 0.008 * S);
    animGroup.add(backFelt);

    // Back-3/4 carpentry detail: rear panel trim, cleats & brass brackets
    const rearRailTop = makeMesh('rack_rear_cleat_top', makeRoundedBox(backW - 0.04 * S, 0.055 * S, 0.022 * S, 0.006 * S, 1, 2.4), matWood);
    rearRailTop.position.set(0, L.crownY - 0.12 * S, L.backZ - 0.022 * S);
    const rearRailMid = makeMesh('rack_rear_cleat_mid', makeRoundedBox(backW - 0.04 * S, 0.050 * S, 0.022 * S, 0.006 * S, 1, 2.4), matWood);
    rearRailMid.position.set(0, L.clipRailY, L.backZ - 0.022 * S);
    animGroup.add(rearRailTop, rearRailMid);
    for (const sx of [-1, 1]) {
        const tag = sx > 0 ? 'l' : 'r';
        const brk = makeMesh(`rack_rear_bracket_${tag}`, makeRoundedBox(0.05 * S, 0.05 * S, 0.016 * S, 0.004 * S, 1, 2.4), matBrass);
        brk.position.set(sx * (backW * 0.5 - 0.045 * S), L.crownY - 0.12 * S, L.backZ - 0.028 * S);
        animGroup.add(brk);
    }

    // 4. Cue Retention Bar, Butt Cups & Sculpted Pool Cues
    const clipRail = markNamedPart(makeMesh('rack_cue_clip_rail', bakeConvexEdgeHighlight(makeRoundedBox(L.rackW - 0.06 * S, 0.048 * S, 0.145 * S, 0.010 * S, 2, L.smooth)), matWood));
    clipRail.position.set(0, L.clipRailY, L.backZ + 0.072 * S);
    animGroup.add(clipRail);

    const cupGeo = makeLatheProfile([
        [0, 0], [L.rCueButt * 1.45, 0], [L.rCueButt * 1.45, 0.018 * S],
        [L.rCueButt * 1.12, 0.018 * S], [L.rCueButt * 1.05, 0.006 * S], [0, 0.006 * S]
    ], 12);
    const cueButtGeo = makeLatheProfile([
        [0, 0], [L.rCueButt * 0.92, 0], [L.rCueButt, 0.016 * S],
        [L.rCueButt * 0.96, 0.18 * S], [L.rCueButt * 0.84, 0.44 * S], [0, 0.44 * S]
    ], 12);
    const cueShaftGeo = makeLatheProfile([
        [0, 0.43 * S], [L.rCueButt * 0.84, 0.43 * S], [L.rCueTip * 1.25, 0.96 * S],
        [L.rCueTip * 1.05, 1.015 * S], [0, 1.015 * S]
    ], 12);
    const cueTipGeo = makeLatheProfile([
        [0, 1.012 * S], [L.rCueTip * 1.05, 1.012 * S], [L.rCueTip * 0.96, 1.036 * S],
        [L.rCueTip * 0.65, 1.044 * S], [0, 1.046 * S]
    ], 10);
    const clipCollarGeo = makeLatheProfile([
        [0, 0], [L.rCueTip * 2.15, 0], [L.rCueTip * 2.15, 0.022 * S], [0, 0.022 * S]
    ], 10);

    const cueSpanW = L.rackW - 0.24 * S;
    for (let i = 0; i < L.slotCount; i++) {
        const u = L.slotCount > 1 ? i / (L.slotCount - 1) : 0.5;
        const cx = (-0.5 + u) * cueSpanW;
        const cup = makeMesh(`rack_butt_cup_${i}`, cupGeo, matBrass);
        cup.position.set(cx, L.shelfY + 0.004 * S, L.cueZ);
        const clip = makeMesh(`rack_cue_clip_${i}`, clipCollarGeo, matBrass);
        clip.position.set(cx, L.clipRailY - 0.011 * S, L.cueZ);
        animGroup.add(cup, clip);

        const cueGrp = new THREE.Group();
        cueGrp.name = `pool_cue_unit_${i}`;
        cueGrp.position.set(cx, L.shelfY + 0.008 * S, L.cueZ);
        cueGrp.rotation.y = (rand() - 0.5) * 0.5;
        const buttMat = i % 2 === 0 ? matGrip : matWoodDark;
        const butt = markNamedPart(makeMesh(`pool_cue_butt_${i}`, cueButtGeo, buttMat));
        const shaft = makeMesh(`pool_cue_shaft_${i}`, cueShaftGeo, matMaple);
        const tip = makeMesh(`pool_cue_tip_${i}`, cueTipGeo, matChalk);
        const jointRing = makeMesh(`pool_cue_ring_${i}`, clipCollarGeo, matBrass);
        jointRing.position.set(0, 0.425 * S, 0);
        cueGrp.add(butt, shaft, tip, jointRing);

        if (i === L.slotCount - 1) {
            const bridgeHead = makeMesh('pool_cue_bridge_head', makeRoundedBox(0.072 * S, 0.044 * S, 0.016 * S, 0.005 * S, 1, 2.4), matBrass);
            bridgeHead.position.set(0, 1.032 * S, 0);
            cueGrp.add(bridgeHead);
        }
        animGroup.add(cueGrp);
    }
    cupGeo.dispose(); cueButtGeo.dispose(); cueShaftGeo.dispose(); cueTipGeo.dispose(); clipCollarGeo.dispose();

    // 5. Front Billiard Ball Display Rail, Chalk Cubes & Side-Hung Triangle Rack
    const ballRailW = L.rackW - 0.14 * S;
    const ballRail = markNamedPart(makeMesh('rack_ball_display_rail', makeRecessedPanel(ballRailW, 0.024 * S, 0.068 * S, 0.012 * S, 0.012 * S, 0.004 * S, { upAxis: '+y' }), matWoodDark));
    ballRail.position.set(0, L.shelfY + 0.012 * S, L.ballZ);
    animGroup.add(ballRail);

    const ballGeo = new THREE.SphereGeometry(L.rBall, 14, 10);
    const ballCount = Math.min(BALL_HEXES.length, L.slotCount + 2);
    const ballSpanW = ballRailW - 0.08 * S;
    for (let i = 0; i < ballCount; i++) {
        const u = ballCount > 1 ? i / (ballCount - 1) : 0.5;
        const bx = (-0.5 + u) * ballSpanW;
        const ball = makeMesh(`rack_pool_ball_${i}`, ballGeo, ballMats[i % ballMats.length]);
        ball.position.set(bx, L.shelfY + 0.016 * S + L.rBall * 0.85, L.ballZ);
        animGroup.add(ball);
    }
    ballGeo.dispose();

    const counterChalk = makeMesh('rack_counter_chalk', makeRoundedBox(0.026 * S, 0.026 * S, 0.026 * S, 0.004 * S, 1, 2.4), matChalk);
    counterChalk.position.set(L.rackW * 0.5 - 0.055 * S, L.shelfY + 0.015 * S, 0.01 * S);
    counterChalk.rotation.y = 0.35;
    animGroup.add(counterChalk);

    // Side-hung wooden triangle rack (macro silhouette asymmetry on -X side)
    const hookX = -(postX + L.rPost * 1.15);
    const hookY = L.clipRailY - 0.12 * S;
    const hookZ = L.backZ + 0.045 * S;
    const brassPeg = makeMesh('rack_triangle_peg', makeRoundedBox(0.045 * S, 0.016 * S, 0.016 * S, 0.005 * S, 1, 2.5), matBrass);
    brassPeg.position.set(hookX - 0.014 * S, hookY, hookZ);
    animGroup.add(brassPeg);

    const triR = 0.145 * S;
    const triOuter = [[0, triR], [-triR * 0.866, -triR * 0.5], [triR * 0.866, -triR * 0.5]];
    const triInner = [[0, triR * 0.68], [-triR * 0.58, -triR * 0.34], [triR * 0.58, -triR * 0.34]];
    const triGeo = makeBeveledExtrude(triOuter, 0.024 * S, 0.005 * S, { axis: 'x', cornerRadius: 0.018 * S, holes: [triInner] });
    const triRack = markNamedPart(makeMesh('rack_ball_triangle', triGeo, matWood));
    triRack.position.set(hookX - 0.022 * S, hookY - triR * 0.72, hookZ);
    triRack.rotation.x = 0.08;
    animGroup.add(triRack);

    // 6. Crown Cornice, Brass Scoreboard Plaque & Abacus Beads
    const crownBase = markNamedPart(makeMesh('rack_crown_header', bakeConvexEdgeHighlight(makeRoundedBox(L.rackW + 0.04 * S, L.crownH, 0.24 * S, 0.014 * S, 2, L.smooth, 1.05)), matWood));
    crownBase.position.set(0, L.crownY + L.crownH * 0.5, L.backZ + 0.075 * S);
    animGroup.add(crownBase);

    const crownTrim = makeMesh('rack_crown_molding', makeRoundedBox(L.rackW + 0.07 * S, 0.026 * S, 0.27 * S, 0.008 * S, 2, L.smooth), matWoodDark);
    crownTrim.position.set(0, L.crownY + L.crownH + 0.010 * S, L.backZ + 0.075 * S);
    animGroup.add(crownTrim);

    const plaqueW = Math.min(L.rackW * 0.76, 0.52 * S);
    const plaqueH = 0.078 * S;
    const plaqueFrame = markNamedPart(makeMesh('rack_header_plaque', makeRoundedBox(plaqueW, plaqueH, 0.016 * S, 0.005 * S, 1, 2.5), matBrass));
    mountOnBounds(plaqueFrame, crownBase, '+z', 0.002 * S, [0, 0, 0], animGroup);
    mountSurfaceDecal('rack_plaque_decal', plaqueFrame, matPlaqueDecal, [plaqueW * 0.90, plaqueH * 0.84], {
        face: '+z', surfaceOffset: 0.0045
    });

    // Abacus scoring wire under crown
    const abacusY = L.crownY - 0.026 * S;
    const abacusZ = L.backZ + 0.165 * S;
    makeStrutBetween('rack_abacus_wire', [-L.rackW * 0.36, abacusY, abacusZ], [L.rackW * 0.36, abacusY, abacusZ], 0.004 * S, matBrass, { parent: animGroup, embed: 0.01 * S });
    const beadGeo = new THREE.SphereGeometry(0.010 * S, 8, 6);
    for (let b = 0; b < 6; b++) {
        const bx = b < 3 ? (-L.rackW * 0.30 + b * 0.024 * S) : (L.rackW * 0.30 - (b - 3) * 0.024 * S);
        const bead = makeMesh(`rack_score_bead_${b}`, beadGeo, b < 3 ? matBrass : matIvory);
        bead.position.set(bx, abacusY, abacusZ);
        animGroup.add(bead);
    }
    beadGeo.dispose();

    // 7. Optional Crown Brass Banker's Lamp (structure knob)
    if (hasTopLamp) {
        const lampBaseY = L.crownY + L.crownH + 0.022 * S;
        const lampZ = L.backZ + 0.08 * S;
        const shadeW = Math.min(L.rackW * 0.54, 0.36 * S);
        for (const sx of [-1, 1]) {
            const tag = sx > 0 ? 'l' : 'r';
            const ax = sx * (shadeW * 0.38);
            const mountFoot = makeMesh(`lamp_mount_${tag}`, makeRoundedBox(0.044 * S, 0.022 * S, 0.044 * S, 0.007 * S, 1, 2.5), matBrass);
            mountFoot.position.set(ax, lampBaseY + 0.008 * S, lampZ);
            animGroup.add(mountFoot);
            const armGeo = makeTaperedTube([
                [ax, lampBaseY + 0.012 * S, lampZ],
                [ax, lampBaseY + 0.13 * S, lampZ + 0.02 * S],
                [ax, lampBaseY + 0.15 * S, lampZ + 0.12 * S],
                [ax, lampBaseY + 0.105 * S, lampZ + 0.155 * S]
            ], 0.009 * S, 12, 8);
            const arm = makeMesh(`lamp_gooseneck_${tag}`, armGeo, matBrass);
            animGroup.add(arm);
        }
        const lampShade = markNamedPart(makeMesh('rack_banker_lamp_shade', bakeConvexEdgeHighlight(makeRoundedBox(shadeW, 0.068 * S, 0.105 * S, 0.018 * S, 2, 2.3, 0.82)), matShade));
        lampShade.position.set(0, lampBaseY + 0.098 * S, lampZ + 0.165 * S);
        lampShade.rotation.x = 0.22;
        const lampBulb = makeMesh('rack_lamp_filament', makeRoundedBox(shadeW * 0.78, 0.022 * S, 0.026 * S, 0.009 * S, 1, 2.5), matGlow, false);
        lampBulb.position.set(0, lampBaseY + 0.072 * S, lampZ + 0.165 * S);
        animGroup.add(lampShade, lampBulb);
    }

    // 8. Standard Sockets & Analytical Collider
    addSocket('tabletop_center', animGroup, [0, L.shelfY, 0.02 * S], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('interior_socket', drawerOff, [0, -0.02 * S, -L.drawerD * 0.45], [0, 0, 0], { accepts: ['pickup', 'prop_small'] });
    addSocket('slot_1', animGroup, [-L.rackW * 0.5 + 0.055 * S, L.shelfY, 0.02 * S], [0, 0, 0], { accepts: ['pickup', 'prop_small'] });
    addAutoCollider(animGroup, { name: 'col_cue_rack_main', type: 'box', parentNode: animGroup, layer: 'prop' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}