// Asset: arena_monster_den | Pack: greco_roman | OpenPoly3D V1.0 Recipe
// Fortified gladiator arena monster den with sliding iron portcullis, recessed beast alcove, twin braziers, and roof hoist.
// Archetype: #15 nature_structure | Rig: static_diorama + prismatic portcullis_pivot

export const meta = {
    id: 'arena_monster_den',
    name: 'Arena Monster Den',
    pack: 'greco_roman',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 3.6, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['building_exterior', 'night_windows', 'equippable_sockets', 'articulated_portcullis'],
    sceneTags: ['arena', 'monster_den', 'colosseum', 'gladiator', 'beast_cage', 'building', 'greco_roman', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'travertine_crimson', options: ['travertine_crimson', 'obsidian_ember', 'sandstone_cobalt'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        denWidth: { type: 'number', group: 'proportion', default: 4.6, min: 4.0, max: 5.2, step: 0.3 },
        gateOpenAmount: { type: 'number', group: 'state', default: 0.15, min: 0.0, max: 1.0, step: 0.05 },
        hasWatchBrazierAndHoist: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Colosseum Crimson Den',
            values: { colorway: 'travertine_crimson', accentColor: '', denWidth: 4.6, gateOpenAmount: 0.15, hasWatchBrazierAndHoist: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Beast Vault',
            values: { colorway: 'travertine_crimson', accentColor: '', denWidth: 4.0, gateOpenAmount: 0.0, hasWatchBrazierAndHoist: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Grand Imperial Den',
            values: { colorway: 'sandstone_cobalt', accentColor: '', denWidth: 5.2, gateOpenAmount: 0.35, hasWatchBrazierAndHoist: true, nightMode: false, scale: 1.15 }
        },
        night_or_state: {
            label: 'Night Pit Unchained',
            values: { colorway: 'obsidian_ember', accentColor: '#FF5A1F', denWidth: 4.6, gateOpenAmount: 0.65, hasWatchBrazierAndHoist: true, nightMode: true, scale: 1.05 }
        },
        alt_silhouette: {
            label: 'Wide Bare Pit Bunker',
            values: { colorway: 'sandstone_cobalt', accentColor: '#FF9E2C', denWidth: 4.9, gateOpenAmount: 0.0, hasWatchBrazierAndHoist: false, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['colosseum_gladiator_gate', 'arena_war_chariot', 'armored_arena_manticore', 'gladiator_weapon_rack'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
        makeLatheProfile, makeTaperedTube, makeSmoothBlob, makeSubdividedSheet,
        makeStrutBetween, bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        drawCivilizationMotif, mountPivotAtLocal, makeOffsetGroup, registerStyleUpdater,
        markNamedPart, addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['travertine_crimson', 'obsidian_ember', 'sandstone_cobalt'], 'travertine_crimson');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const denWidth = clamp(options.denWidth, 4.0, 5.2, 4.6);
    const gateOpenAmount = clamp(options.gateOpenAmount, 0.0, 1.0, 0.15);
    const hasWatchBrazierAndHoist = options.hasWatchBrazierAndHoist !== undefined ? Boolean(options.hasWatchBrazierAndHoist) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, denWidth, gateOpenAmount, hasWatchBrazierAndHoist, nightMode, scale: S });

    inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        travertine_crimson: { stone: '#C9BEA8', stoneDark: '#7C7468', timber: '#6E4726', bronze: '#D4A24C', banner: '#B8323E', glow: '#FF8A24' },
        obsidian_ember: { stone: '#585D66', stoneDark: '#363A42', timber: '#4B3426', bronze: '#C48A3E', banner: '#8C2A24', glow: '#FF5A1F' },
        sandstone_cobalt: { stone: '#D6BC8D', stoneDark: '#8C7552', timber: '#754C29', bronze: '#D9AE54', banner: '#2E5EA8', glow: '#FFAE34' }
    };
    const pal = PALETTES[colorway] || PALETTES.travertine_crimson;
    const glowHex = resolveHex(accentColor, pal.glow);

    const plinthH = 0.28 * S;
    const wallBaseY = plinthH - 0.02 * S;
    const wallH = 3.05 * S;
    const wallD = 3.65 * S;
    const wallW = denWidth * S;
    const archW = 2.04 * S;
    const archH = 2.02 * S;
    const gateH = 1.66 * S;
    const gateSlideMax = 1.24 * S;

    const L = strictLayout({
        S,
        plinthW: wallW + 1.15 * S,
        plinthH,
        plinthD: wallD + 1.25 * S,
        wallW,
        wallH,
        wallD,
        wallBaseY,
        roofY: wallBaseY + wallH,
        parapetH: 0.44 * S,
        archW,
        archH,
        archD: 0.72 * S,
        gateW: archW - 0.44 * S,
        gateH,
        gateSlideMax,
        gateBaseY: wallBaseY + 0.14 * S,
        gateZ: wallD * 0.5 + 0.18 * S,
        rBar: 0.036 * S,
        rPost: 0.055 * S,
        rBowl: 0.24 * S,
        rEye: 0.075 * S
    });

    const matStone = makeMat('mat_den_stone', 'stone_mineral', { color: pal.stone, roughness: 0.88, metalness: 0.02, microKind: 'stone' });
    const matStoneDark = makeMat('mat_den_stone_dark', 'stone_mineral', { color: pal.stoneDark, roughness: 0.90, metalness: 0.03, microKind: 'stone' });
    const matVoid = makeMat('mat_den_alcove_void', 'stone_mineral', { color: '#1B191E', roughness: 0.92, metalness: 0.02 });
    const matTimber = makeMat('mat_den_timber', 'wood_natural', { color: pal.timber, roughness: 0.74, metalness: 0.02, microKind: 'wood' });
    const matIron = makeMat('mat_den_iron', 'metal_hardware', { color: '#383E48', roughness: 0.30, metalness: 0.56, hdrMetalness: 0.88, microKind: 'metal' });
    const matBronze = makeMat('mat_den_bronze', 'secondary_trim', { color: pal.bronze, roughness: 0.26, metalness: 0.58, hdrMetalness: 0.90, microKind: 'metal' });
    const matBanner = makeMat('mat_den_banner', 'cloth_accent', { color: pal.banner, roughness: 0.78, metalness: 0.02, microKind: 'cloth_fold' });
    const matBone = makeMat('mat_den_bone', 'organic_skin', { color: '#E8DEC8', roughness: 0.56, metalness: 0.03, microKind: 'horn_bone' });
    const matEmber = makeMat('mat_den_ember', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.35,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.35, nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    const crestMat = makeCanvasDecal('mat_den_arena_crest', (ctx2d, w, h) => {
        drawCivilizationMotif(ctx2d, w, h, 'medieval_heraldry', { bgColor: pal.stoneDark, primaryColor: pal.bronze, accentColor: pal.banner });
        ctx2d.fillStyle = '#FFF6E5';
        ctx2d.font = `bold ${Math.round(h * 0.22)}px serif`;
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('VIII', w * 0.5, h * 0.52, w * 0.62);
    }, { width: 512, height: 512, roughness: 0.42, metalness: 0.16 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.travertine_crimson;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_den_stone) matByName.mat_den_stone.color.set(p.stone);
        if (matByName.mat_den_stone_dark) matByName.mat_den_stone_dark.color.set(p.stoneDark);
        if (matByName.mat_den_timber) matByName.mat_den_timber.color.set(p.timber);
        if (matByName.mat_den_bronze) matByName.mat_den_bronze.color.set(p.bronze);
        if (matByName.mat_den_banner) matByName.mat_den_banner.color.set(p.banner);
        if (matByName.mat_den_ember) {
            matByName.mat_den_ember.color.set(g);
            setDayEmissive(matByName.mat_den_ember, g, 0.35);
            setNightEmissive(matByName.mat_den_ember, g, 1.55);
        }
    });

    // 1. Stepped Arena Plinth & Ramp Threshold
    const plinth = markNamedPart(makeMesh('den_plinth_base', makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.08 * S, 2, 2.4), matStoneDark));
    plinth.position.set(0, L.plinthH * 0.5, 0);
    animGroup.add(plinth);

    const plinthStep = makeMesh('den_plinth_step', makeRoundedBox(L.wallW + 0.34 * S, 0.14 * S, L.wallD + 0.38 * S, 0.04 * S, 2, 2.45), matStone);
    plinthStep.position.set(0, L.plinthH + 0.05 * S, 0);
    animGroup.add(plinthStep);

    const entryApron = makeMesh('den_entry_apron', makeRoundedBox(L.archW + 0.46 * S, 0.10 * S, 0.68 * S, 0.03 * S, 2, 2.4), matStoneDark);
    entryApron.position.set(0, L.plinthH + 0.03 * S, L.wallD * 0.5 + 0.26 * S);
    animGroup.add(entryApron);

    // 2. Primary Tapered Bastion Body, Dado & Corner Buttresses
    const mainBastion = markNamedPart(makeMesh('den_main_bastion', makeRoundedBox(L.wallW, L.wallH, L.wallD, 0.07 * S, 2, 2.4, 0.92), matStone));
    mainBastion.position.set(0, L.wallBaseY + L.wallH * 0.5, 0);
    animGroup.add(mainBastion);

    const stoneDado = makeMesh('den_stone_dado', makeRoundedBox(L.wallW + 0.12 * S, 0.62 * S, L.wallD + 0.12 * S, 0.05 * S, 2, 2.45, 0.96), matStoneDark);
    stoneDado.position.set(0, L.wallBaseY + 0.31 * S, 0);
    animGroup.add(stoneDado);

    const buttressGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.54 * S, L.wallH + 0.08 * S, 0.54 * S, 0.05 * S, 2, 2.45, 0.86));
    const bandGeo = makeRoundedBox(0.60 * S, 0.12 * S, 0.60 * S, 0.025 * S, 1, 2.5);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const bx = sx * (L.wallW * 0.48);
            const bz = sz * (L.wallD * 0.48);
            const pier = makeMesh(`den_buttress_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, buttressGeo, matStoneDark);
            pier.position.set(bx, L.wallBaseY + L.wallH * 0.5, bz);
            const band = makeMesh(`den_buttress_band_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, bandGeo, matIron);
            band.position.set(bx, L.wallBaseY + L.wallH * 0.52, bz);
            animGroup.add(pier, band);
        }
    }
    buttressGeo.dispose();
    bandGeo.dispose();

    // 3. Cornice, Battlemented Parapet & Roof Pit Skylight Grate (Top-Down Polish)
    const cornice = markNamedPart(makeMesh('den_upper_cornice', bakeConvexEdgeHighlight(makeRoundedBox(L.wallW + 0.24 * S, 0.24 * S, L.wallD + 0.24 * S, 0.05 * S, 2, 2.45)), matStoneDark));
    cornice.position.set(0, L.roofY - 0.04 * S, 0);
    animGroup.add(cornice);

    const roofDeck = makeMesh('den_roof_deck', makeRoundedBox(L.wallW - 0.18 * S, 0.14 * S, L.wallD - 0.18 * S, 0.03 * S, 1, 2.5), matStone);
    roofDeck.position.set(0, L.roofY + 0.05 * S, 0);
    animGroup.add(roofDeck);

    const merlonGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.56 * S, L.parapetH, 0.34 * S, 0.04 * S, 2, 2.45));
    const merlonSideGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.34 * S, L.parapetH, 0.56 * S, 0.04 * S, 2, 2.45));
    const merlonY = L.roofY + 0.06 * S + L.parapetH * 0.5;
    for (const sz of [-1, 1]) {
        const mz = sz * (L.wallD * 0.45);
        for (const [mi, mx] of [-L.wallW * 0.38, -L.wallW * 0.14, L.wallW * 0.14, L.wallW * 0.38].entries()) {
            const m = makeMesh(`den_merlon_${sz > 0 ? 'f' : 'b'}_${mi}`, merlonGeo, matStone);
            m.position.set(mx, merlonY, mz);
            animGroup.add(m);
        }
    }
    for (const sx of [-1, 1]) {
        const mx = sx * (L.wallW * 0.45);
        for (const [mi, mz] of [-L.wallD * 0.24, 0, L.wallD * 0.24].entries()) {
            const m = makeMesh(`den_merlon_${sx > 0 ? 'l' : 'r'}_${mi}`, merlonSideGeo, matStone);
            m.position.set(mx, merlonY, mz);
            animGroup.add(m);
        }
    }
    merlonGeo.dispose();
    merlonSideGeo.dispose();

    const roofPitFrame = markNamedPart(makeMesh('den_roof_skylight_pit', makeRecessedPanel(1.68 * S, 0.24 * S, 1.48 * S, 0.18 * S, 0.18 * S, 0.025 * S, { upAxis: '+y' }), matStoneDark));
    roofPitFrame.position.set(-0.28 * S, L.roofY + 0.18 * S, -0.08 * S);
    animGroup.add(roofPitFrame);

    const roofPitVoid = makeMesh('den_roof_pit_void', makeRoundedBox(1.26 * S, 0.04 * S, 1.08 * S, 0.01 * S, 1, 2.5), matVoid, false);
    roofPitVoid.position.set(-0.28 * S, L.roofY + 0.12 * S, -0.08 * S);
    animGroup.add(roofPitVoid);

    const grateBarGeo = makeRoundedBox(0.055 * S, 0.055 * S, 1.38 * S, 0.012 * S, 1, 2.5);
    for (const [gi, gx] of [-0.46 * S, -0.23 * S, 0, 0.23 * S, 0.46 * S].entries()) {
        const gb = makeMesh(`den_roof_grate_bar_${gi}`, grateBarGeo, matIron);
        gb.position.set(-0.28 * S + gx, L.roofY + 0.24 * S, -0.08 * S);
        animGroup.add(gb);
    }
    grateBarGeo.dispose();

    // 4. Deep Recessed Monster Gate Alcove, Sculpted Archway & Glowing Beast Eyes
    const alcoveFrame = markNamedPart(makeMesh('den_gate_alcove', makeRecessedPanel(L.archW, L.archH, L.archD, 0.24 * S, 0.54 * S, 0.03 * S), matStoneDark));
    alcoveFrame.position.set(0, L.wallBaseY + L.archH * 0.5 + 0.06 * S, L.wallD * 0.5 + 0.06 * S);
    animGroup.add(alcoveFrame);

    const alcoveVoid = makeMesh('den_alcove_interior', makeRoundedBox(L.archW - 0.52 * S, L.archH - 0.48 * S, 0.08 * S, 0.02 * S, 1, 2.5), matVoid, false);
    alcoveVoid.position.set(0, L.wallBaseY + L.archH * 0.5 + 0.06 * S, L.wallD * 0.5 - 0.08 * S);
    animGroup.add(alcoveVoid);

    const eyeGeo = makeSmoothBlob(L.rEye, { wSeg: 10, hSeg: 8, amp: 0.08, scaleX: 1.45, scaleY: 0.72, scaleZ: 0.8 });
    for (const sx of [-1, 1]) {
        const eye = makeMesh(`den_monster_eye_${sx > 0 ? 'l' : 'r'}`, eyeGeo, matEmber, false);
        eye.position.set(sx * 0.24 * S, L.wallBaseY + 1.06 * S, L.wallD * 0.5 - 0.01 * S);
        eye.rotation.z = sx * -0.18;
        animGroup.add(eye);
    }
    eyeGeo.dispose();

    // Heavy Portcullis Hood & Pediment Lintel above Arch
    const gateHood = markNamedPart(makeMesh('den_portcullis_hood', bakeConvexEdgeHighlight(makeRoundedBox(L.archW + 0.36 * S, 0.62 * S, 0.64 * S, 0.05 * S, 2, 2.45)), matStone));
    gateHood.position.set(0, L.wallBaseY + L.archH + 0.32 * S, L.wallD * 0.5 + 0.14 * S);
    animGroup.add(gateHood);

    const keystonePts = [
        [-0.24 * S, -0.22 * S],
        [0.24 * S, -0.22 * S],
        [0.34 * S, 0.24 * S],
        [-0.34 * S, 0.24 * S]
    ];
    const keystone = makeMesh('den_arch_keystone', makeBeveledExtrude(keystonePts, 0.24 * S, 0.03 * S, { cornerRadius: 0.02 * S }), matStoneDark);
    keystone.position.set(0, L.wallBaseY + L.archH + 0.02 * S, L.wallD * 0.5 + 0.42 * S);
    animGroup.add(keystone);

    mountSurfaceDecal('den_arena_crest_plaque', gateHood, crestMat, [0.54 * S, 0.54 * S], {
        face: '+z', offsetUV: [0, 0.02 * S], surfaceOffset: 0.014 * S, parent: animGroup
    });

    // Sculpted Beast Skull & Twin Curved Horns Trophy on Gate Hood
    const skullBoss = makeMesh('den_trophy_skull', makeSmoothBlob(0.24 * S, { wSeg: 12, hSeg: 10, amp: 0.12, scaleX: 1.15, scaleY: 0.92, scaleZ: 0.85 }), matBone);
    skullBoss.position.set(0, L.wallBaseY + L.archH + 0.68 * S, L.wallD * 0.5 + 0.34 * S);
    animGroup.add(skullBoss);

    for (const sx of [-1, 1]) {
        const hornPts = [
            [sx * 0.14 * S, L.wallBaseY + L.archH + 0.72 * S, L.wallD * 0.5 + 0.30 * S],
            [sx * 0.48 * S, L.wallBaseY + L.archH + 0.86 * S, L.wallD * 0.5 + 0.38 * S],
            [sx * 0.76 * S, L.wallBaseY + L.archH + 1.12 * S, L.wallD * 0.5 + 0.46 * S],
            [sx * 0.68 * S, L.wallBaseY + L.archH + 1.38 * S, L.wallD * 0.5 + 0.52 * S]
        ];
        const horn = makeMesh(`den_trophy_horn_${sx > 0 ? 'l' : 'r'}`, makeTaperedTube(hornPts, [0.09 * S, 0.072 * S, 0.045 * S, 0.014 * S], 12, 8), matBone);
        animGroup.add(horn);
    }

    // 5. Articulated Iron Portcullis Gate (Prismatic Slide Pivot)
    const portcullisPivot = markNamedPart(mountPivotAtLocal('portcullis_pivot', animGroup, [0, L.gateBaseY, L.gateZ], {
        role: 'portcullis_slide',
        kind: 'prismatic_slide',
        axes: ['y'],
        limitsMeters: { y: [0, L.gateSlideMax] },
        defaultOpenRatio: gateOpenAmount
    }));
    const portcullisOffset = makeOffsetGroup(portcullisPivot, 'portcullis_open_offset', {
        rot: [0, 0, 0],
        pos: [0, gateOpenAmount * L.gateSlideMax, 0]
    });

    const crossBarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.gateW, 0.11 * S, 0.10 * S, 0.02 * S, 1, 2.5));
    for (const [ci, cy] of [0.16 * S, L.gateH * 0.52, L.gateH - 0.10 * S].entries()) {
        const cb = makeMesh(`portcullis_crossbar_${ci}`, crossBarGeo, matIron);
        cb.position.set(0, cy, 0);
        portcullisOffset.add(cb);
    }
    crossBarGeo.dispose();

    const vBarGeo = makeRoundedBox(L.rBar * 2, L.gateH, L.rBar * 2, 0.014 * S, 1, 2.5);
    const spikeGeo = makeLatheProfile([[0, 0], [L.rBar * 1.15, 0], [L.rBar * 0.85, -0.05 * S], [0, -0.18 * S]], 8);
    const rivetGeo = makeSmoothBlob(0.028 * S, { wSeg: 6, hSeg: 5, amp: 0.02 });
    const barCount = 5;
    for (let bi = 0; bi < barCount; bi++) {
        const bx = -L.gateW * 0.42 + (bi / (barCount - 1)) * (L.gateW * 0.84);
        const vb = makeMesh(`portcullis_bar_${bi}`, vBarGeo, matIron);
        vb.position.set(bx, L.gateH * 0.5, 0);
        const sp = makeMesh(`portcullis_spike_${bi}`, spikeGeo, matIron);
        sp.position.set(bx, 0.02 * S, 0);
        const rv = makeMesh(`portcullis_rivet_${bi}`, rivetGeo, matBronze);
        rv.position.set(bx, L.gateH * 0.52, 0.055 * S);
        portcullisOffset.add(vb, sp, rv);
    }
    vBarGeo.dispose();
    spikeGeo.dispose();
    rivetGeo.dispose();

    // 6. Side Barred Ventilation Grates & Back Keeper Service Hatch (4-View Detail)
    const sideWinY = L.wallBaseY + 1.72 * S;
    const taperAtSide = 1 - 0.08 * ((sideWinY - L.wallBaseY) / L.wallH);
    const sideGrateBarGeo = makeRoundedBox(0.045 * S, 0.68 * S, 0.045 * S, 0.01 * S, 1, 2.5);
    for (const sx of [-1, 1]) {
        const faceAxis = sx > 0 ? '+x' : '-x';
        const wx = sx * (L.wallW * 0.5 * taperAtSide + 0.08 * S);
        const grateFrame = makeMesh(`den_side_grate_${sx > 0 ? 'l' : 'r'}`, makeRecessedPanel(0.24 * S, 0.86 * S, 1.06 * S, 0.11 * S, 0.15 * S, 0.02 * S, { upAxis: faceAxis }), matStoneDark);
        grateFrame.position.set(wx, sideWinY, -0.05 * S);
        const grateVoid = makeMesh(`den_side_grate_void_${sx > 0 ? 'l' : 'r'}`, makeRoundedBox(0.04 * S, 0.62 * S, 0.82 * S, 0.01 * S, 1, 2.5), matVoid, false);
        grateVoid.position.set(wx - sx * 0.02 * S, sideWinY, -0.05 * S);
        animGroup.add(grateFrame, grateVoid);
        for (const [gi, gz] of [-0.26 * S, 0, 0.26 * S].entries()) {
            const sb = makeMesh(`den_side_bar_${sx > 0 ? 'l' : 'r'}_${gi}`, sideGrateBarGeo, matIron);
            sb.position.set(wx + sx * 0.04 * S, sideWinY, -0.05 * S + gz);
            animGroup.add(sb);
        }
    }
    sideGrateBarGeo.dispose();

    const rearDoorY = L.wallBaseY + 0.92 * S;
    const rearTaper = 1 - 0.08 * ((rearDoorY - L.wallBaseY) / L.wallH);
    const rearHatch = markNamedPart(makeMesh('den_rear_keeper_hatch', makeRecessedPanel(1.18 * S, 1.56 * S, 0.26 * S, 0.12 * S, 0.16 * S, 0.02 * S, { upAxis: '-z' }), matStoneDark));
    rearHatch.position.set(0, rearDoorY, -(L.wallD * 0.5 * rearTaper + 0.06 * S));
    const rearDoorLeaf = makeMesh('den_rear_iron_door', bakeConvexEdgeHighlight(makeRoundedBox(0.92 * S, 1.32 * S, 0.10 * S, 0.02 * S, 1, 2.5)), matTimber);
    rearDoorLeaf.position.set(0, rearDoorY, -(L.wallD * 0.5 * rearTaper + 0.04 * S));
    const rearStrapGeo = makeRoundedBox(0.90 * S, 0.10 * S, 0.04 * S, 0.01 * S, 1, 2.5);
    for (const [ri, ry] of [-0.36 * S, 0.36 * S].entries()) {
        const rs = makeMesh(`den_rear_door_strap_${ri}`, rearStrapGeo, matIron);
        rs.position.set(0, rearDoorY + ry, -(L.wallD * 0.5 * rearTaper + 0.10 * S));
        animGroup.add(rs);
    }
    rearStrapGeo.dispose();
    animGroup.add(rearHatch, rearDoorLeaf);

    // 7. Twin Plinth-Clamped Roman Fire Braziers (Clamped Inside Plinth Footprint)
    const brazierPedGeo = makeRoundedBox(0.46 * S, 0.62 * S, 0.46 * S, 0.04 * S, 2, 2.45, 0.86);
    const brazierBowlGeo = makeLatheProfile([
        [0, 0],
        [L.rBowl * 0.55, 0],
        [L.rBowl * 0.95, 0.12 * S],
        [L.rBowl * 1.12, 0.22 * S],
        [L.rBowl * 0.96, 0.24 * S],
        [L.rBowl * 0.68, 0.12 * S],
        [0, 0.10 * S]
    ], 12);
    const emberGeo = makeSmoothBlob(L.rBowl * 0.72, { wSeg: 10, hSeg: 8, amp: 0.18, scaleX: 1.0, scaleY: 0.65, scaleZ: 1.0 });
    const brazierX = Math.min(L.archW * 0.5 + 0.52 * S, L.plinthW * 0.5 - 0.34 * S);
    const brazierZ = Math.min(L.wallD * 0.5 + 0.32 * S, L.plinthD * 0.5 - 0.34 * S);
    for (const sx of [-1, 1]) {
        const ped = makeMesh(`den_brazier_pedestal_${sx > 0 ? 'l' : 'r'}`, brazierPedGeo, matStoneDark);
        ped.position.set(sx * brazierX, L.plinthH + 0.29 * S, brazierZ);
        const bowl = markNamedPart(makeMesh(`den_brazier_bowl_${sx > 0 ? 'l' : 'r'}`, brazierBowlGeo, matBronze));
        bowl.position.set(sx * brazierX, L.plinthH + 0.58 * S, brazierZ);
        const embers = makeMesh(`den_brazier_embers_${sx > 0 ? 'l' : 'r'}`, emberGeo, matEmber, false);
        embers.position.set(sx * brazierX, L.plinthH + 0.76 * S, brazierZ);
        animGroup.add(ped, bowl, embers);
    }
    brazierPedGeo.dispose();
    brazierBowlGeo.dispose();
    emberGeo.dispose();

    // 8. Hero Asymmetric Extensions: Roof Beast-Feeding Chain Hoist + Arena War Banner Mast
    if (hasWatchBrazierAndHoist) {
        const hoistX = L.wallW * 0.26;
        const hoistZ = 0.08 * S;
        const deckTopY = L.roofY + 0.12 * S;
        const apexPt = [hoistX + 0.58 * S, deckTopY + 1.62 * S, hoistZ];

        makeStrutBetween('hoist_leg_front', [hoistX - 0.12 * S, deckTopY, hoistZ + 0.44 * S], apexPt, L.rPost, matTimber, { parent: animGroup, embed: 0.04 * S });
        makeStrutBetween('hoist_leg_back', [hoistX - 0.12 * S, deckTopY, hoistZ - 0.44 * S], apexPt, L.rPost, matTimber, { parent: animGroup, embed: 0.04 * S });
        makeStrutBetween('hoist_backstay', [hoistX - 0.68 * S, deckTopY, hoistZ], apexPt, L.rPost * 0.82, matTimber, { parent: animGroup, embed: 0.04 * S });
        makeStrutBetween('hoist_crossbeam', [hoistX - 0.12 * S, deckTopY + 0.56 * S, hoistZ + 0.40 * S], [hoistX - 0.12 * S, deckTopY + 0.56 * S, hoistZ - 0.40 * S], L.rPost * 0.75, matTimber, { parent: animGroup, embed: 0.03 * S });

        const winchDrum = markNamedPart(makeMesh('den_hoist_winch', makeLatheProfile([[0, -0.34 * S], [0.16 * S, -0.34 * S], [0.16 * S, 0.34 * S], [0, 0.34 * S]], 12), matIron));
        winchDrum.position.set(hoistX - 0.12 * S, deckTopY + 0.56 * S, hoistZ);
        winchDrum.rotation.x = Math.PI * 0.5;
        animGroup.add(winchDrum);

        const pulleyRing = makeMesh('den_hoist_pulley', makeRoundedBox(0.18 * S, 0.22 * S, 0.16 * S, 0.04 * S, 1, 2.5), matBronze);
        pulleyRing.position.set(apexPt[0], apexPt[1] - 0.08 * S, apexPt[2]);
        animGroup.add(pulleyRing);

        const hookBottomY = deckTopY + 0.42 * S;
        makeStrutBetween('hoist_drop_chain', [apexPt[0], apexPt[1] - 0.12 * S, apexPt[2]], [apexPt[0], hookBottomY, apexPt[2]], 0.022 * S, matIron, { parent: animGroup, embed: 0.02 * S });
        const feedCage = makeMesh('den_hoist_weight_ring', makeRoundedBox(0.28 * S, 0.24 * S, 0.28 * S, 0.05 * S, 2, 2.4), matIron);
        feedCage.position.set(apexPt[0], hookBottomY - 0.10 * S, apexPt[2]);
        animGroup.add(feedCage);

        // Asymmetric Arena War Banner Mast on Front-Left Corner (-X)
        const mastX = -(L.wallW * 0.42);
        const mastZ = L.wallD * 0.44;
        const mastTopY = L.roofY + 2.38 * S;
        makeStrutBetween('arena_banner_mast', [mastX, L.roofY - 0.06 * S, mastZ], [mastX, mastTopY, mastZ], 0.048 * S, matTimber, { parent: animGroup, embed: 0.04 * S });
        makeStrutBetween('arena_banner_crossbar', [mastX - 0.42 * S, mastTopY - 0.24 * S, mastZ + 0.04 * S], [mastX + 0.42 * S, mastTopY - 0.24 * S, mastZ + 0.04 * S], 0.028 * S, matBronze, { parent: animGroup, embed: 0.02 * S });

        const mastFinial = makeMesh('arena_banner_finial', makeLatheProfile([[0, 0], [0.08 * S, 0.06 * S], [0.05 * S, 0.16 * S], [0, 0.26 * S]], 10), matBronze);
        mastFinial.position.set(mastX, mastTopY - 0.02 * S, mastZ);
        animGroup.add(mastFinial);

        const bannerSheet = markNamedPart(makeMesh('arena_war_banner', makeSubdividedSheet(0.68 * S, 1.48 * S, 0.028 * S, {
            segX: 8, segY: 12, topWidthRatio: 1.0, bottomWidthRatio: 0.62, curveZ: 0.08 * S, pleatAmp: 0.024 * S, pleatCount: 3, centered: false
        }), matBanner));
        bannerSheet.position.set(mastX, mastTopY - 0.26 * S, mastZ + 0.06 * S);
        animGroup.add(bannerSheet);
    }

    // 9. Standard Sockets & Analytical Colliders
    addSocket('front_entry', animGroup, [0, L.plinthH, L.wallD * 0.5 + 0.46 * S], [0, 0, 0], { accepts: ['character_rider', 'vfx_impact'] });
    addSocket('roof_mount', animGroup, [-0.28 * S, L.roofY + 0.28 * S, -0.08 * S], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('wall_mount', animGroup, [0, L.wallBaseY + L.archH + 0.34 * S, L.wallD * 0.5 + 0.48 * S], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });

    addAutoCollider([mainBastion, cornice, alcoveFrame, gateHood], { name: 'col_den_main', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider([plinth, plinthStep], { name: 'col_den_plinth', type: 'box', parentNode: animGroup, layer: 'architecture' });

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