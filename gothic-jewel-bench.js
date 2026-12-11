// Asset: gothic_jewel_bench | Pack: interior | OpenPoly3D V1.0 Recipe
// Archetype: ergonomic_furniture | Rig: hinge_mechanism | Pivot: bottom-center

export const meta = {
    id: 'gothic_jewel_bench',
    name: 'Gothic Jewel Bench',
    pack: 'interior',
    archetype: 'ergonomic_furniture',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.95, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['seating_bench', 'openable_drawer', 'jewel_accent', 'surface_placement'],
    sceneTags: ['bench', 'gothic', 'jewel', 'seating', 'furniture', 'interior', 'ornate', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'crimson_obsidian', options: ['crimson_obsidian', 'amethyst_walnut', 'emerald_ivory'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        benchWidth: { type: 'number', group: 'proportion', default: 1.32, min: 1.04, max: 1.60, step: 0.14 },
        hasGothicBackrest: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Crimson Obsidian Bench', values: { colorway: 'crimson_obsidian', accentColor: '', benchWidth: 1.32, hasGothicBackrest: true, openAmount: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Backless Bench', values: { colorway: 'emerald_ivory', accentColor: '', benchWidth: 1.04, hasGothicBackrest: false, openAmount: 0.0, nightMode: false, scale: 0.90 } },
        grand_max: { label: 'Grand Cathedral Settee', values: { colorway: 'amethyst_walnut', accentColor: '', benchWidth: 1.60, hasGothicBackrest: true, openAmount: 0.8, nightMode: false, scale: 1.10 } },
        night_or_state: { label: 'Midnight Reliquary Glow', values: { colorway: 'crimson_obsidian', accentColor: '#FF3B6B', benchWidth: 1.46, hasGothicBackrest: true, openAmount: 0.4, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Gallery Backless Settee', values: { colorway: 'amethyst_walnut', accentColor: '#00E5FF', benchWidth: 1.32, hasGothicBackrest: false, openAmount: 0.2, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['gothic_velvet_armchair', 'gothic_candelabra_stand', 'gothic_jewel_vitrine', 'gothic_stained_mirror'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup,
        makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeLatheProfile,
        makeStrutBetween, makeFaceted, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['crimson_obsidian', 'amethyst_walnut', 'emerald_ivory'], 'crimson_obsidian');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const benchWidth = clamp(options.benchWidth, 1.04, 1.60, 1.32);
    const hasGothicBackrest = options.hasGothicBackrest !== undefined ? Boolean(options.hasGothicBackrest) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, benchWidth, hasGothicBackrest, openAmount, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        crimson_obsidian: { wood: '#2B242B', velvet: '#8E1F36', brass: '#D4A24C', iron: '#3A414A', gem: '#FF3B6B' },
        amethyst_walnut: { wood: '#4D3324', velvet: '#5C2C7A', brass: '#D8B15B', iron: '#353944', gem: '#B85CFF' },
        emerald_ivory: { wood: '#3A322C', velvet: '#1F6B52', brass: '#DEC072', iron: '#454C56', gem: '#24E0A8' }
    };
    const pal = PALETTES[colorway] || PALETTES.crimson_obsidian;
    const gemHex = resolveHex(accentColor, pal.gem);

    const benchW = benchWidth * S;
    const benchD = 0.56 * S;
    const seatH = 0.46 * S;
    const cushionH = 0.088 * S;
    const deckH = 0.044 * S;
    const seatBaseY = seatH - cushionH - deckH;
    const apronH = 0.132 * S;
    const apronY = seatBaseY - apronH * 0.5 + 0.012 * S;
    const legH = seatBaseY + 0.016 * S;
    const legOffX = benchW * 0.5 - 0.078 * S;
    const legOffZ = benchD * 0.5 - 0.072 * S;
    const drawerW = clamp(benchW * 0.46, 0.42 * S, 0.68 * S, 0.56 * S);
    const drawerH = apronH - 0.024 * S;
    const drawerD = benchD - 0.14 * S;
    const drawerStroke = 0.24 * S;
    const armH = 0.22 * S;
    const backH = 0.54 * S;

    const L = strictLayout({
        S, benchW, benchD, seatH, cushionH, deckH, seatBaseY,
        apronH, apronY, legH, legOffX, legOffZ,
        drawerW, drawerH, drawerD, drawerStroke, armH, backH,
        stretcherY: 0.125 * S,
        rBolster: 0.052 * S,
        rButton: 0.014 * S,
        rGemHero: 0.042 * S,
        rGemArm: 0.028 * S,
        rGemSmall: 0.018 * S,
        rMedallion: 0.068 * S,
        smooth: roleProfile.smoothness || 2.35
    });

    const matWood = makeMat('mat_bench_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.72, metalness: 0.03, weathering: roleProfile.weatheringPreset || 'subtle'
    });
    const matVelvet = makeMat('mat_bench_velvet', 'cloth_accent', {
        color: pal.velvet, roughness: 0.88, metalness: 0.0, microKind: 'cloth_fold'
    });
    const matBrass = makeMat('mat_bench_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
    });
    const matIron = makeMat('mat_bench_iron', 'secondary_trim', {
        color: pal.iron, roughness: 0.44, metalness: 0.50, hdrMetalness: 0.82
    });
    const matGem = makeMat('mat_bench_gem', 'emissive_core', {
        color: gemHex, roughness: 0.10, metalness: 0.18, hdrClearcoat: 0.92,
        emissive: gemHex, emissiveIntensity: nightMode ? 1.45 : 0.22,
        dayEmissive: gemHex, dayEmissiveIntensity: 0.22,
        nightEmissive: gemHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    const crestDecalMat = makeCanvasDecal('mat_gothic_crest_decal', (ctx, w, h) => {
        const cx = w * 0.5, cy = h * 0.5, r = w * 0.44;
        ctx.fillStyle = '#241D24';
        ctx.beginPath(); ctx.arc(cx, cy, r, 0, Math.PI * 2); ctx.fill();
        ctx.strokeStyle = '#D4A24C';
        ctx.lineWidth = w * 0.032;
        ctx.beginPath(); ctx.arc(cx, cy, r * 0.88, 0, Math.PI * 2); ctx.stroke();
        ctx.lineWidth = w * 0.018;
        for (let i = 0; i < 8; i++) {
            const a = (i / 8) * Math.PI * 2;
            ctx.beginPath();
            ctx.moveTo(cx + Math.cos(a) * r * 0.22, cy + Math.sin(a) * r * 0.22);
            ctx.lineTo(cx + Math.cos(a) * r * 0.82, cy + Math.sin(a) * r * 0.82);
            ctx.stroke();
            ctx.beginPath();
            ctx.arc(cx + Math.cos(a) * r * 0.55, cy + Math.sin(a) * r * 0.55, r * 0.14, 0, Math.PI * 2);
            ctx.stroke();
        }
        ctx.fillStyle = '#FF3B6B';
        ctx.beginPath();
        ctx.moveTo(cx, cy - r * 0.28); ctx.lineTo(cx + r * 0.20, cy);
        ctx.lineTo(cx, cy + r * 0.28); ctx.lineTo(cx - r * 0.20, cy);
        ctx.closePath(); ctx.fill();
    }, { size: 256, clipCircle: true, roughness: 0.34, metalness: 0.45 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.crimson_obsidian;
        const g = rHex(applied.accentColor, p.gem);
        if (matByName.mat_bench_wood) matByName.mat_bench_wood.color.set(p.wood);
        if (matByName.mat_bench_velvet) matByName.mat_bench_velvet.color.set(p.velvet);
        if (matByName.mat_bench_brass) matByName.mat_bench_brass.color.set(p.brass);
        if (matByName.mat_bench_iron) matByName.mat_bench_iron.color.set(p.iron);
        if (matByName.mat_bench_gem) {
            matByName.mat_bench_gem.color.set(g);
            setDayEmissive(matByName.mat_bench_gem, g, 0.22);
            setNightEmissive(matByName.mat_bench_gem, g, 1.45);
        }
    });

    const baseGroupMeshes = [];

    // 1. Turned Gothic Baluster Legs, Brass Ferrules & Continuous H-Stretcher
    const legGeo = makeLatheProfile([
        [0, 0], [0.024 * S, 0], [0.032 * S, 0.030 * S], [0.022 * S, 0.075 * S],
        [0.034 * S, 0.125 * S], [0.024 * S, 0.175 * S], [0.029 * S, L.legH * 0.78],
        [0.038 * S, L.legH], [0, L.legH]
    ], 12);
    const ferruleGeo = makeLatheProfile([
        [0, 0], [0.026 * S, 0], [0.035 * S, 0.032 * S], [0.025 * S, 0.056 * S], [0, 0.056 * S]
    ], 12);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
            const lx = sx * L.legOffX;
            const lz = sz * L.legOffZ;
            const leg = markNamedPart(makeMesh(`bench_leg_${tag}`, legGeo, matWood));
            leg.position.set(lx, 0, lz);
            const fer = makeMesh(`bench_ferrule_${tag}`, ferruleGeo, matBrass);
            fer.position.set(lx, 0, lz);
            animGroup.add(leg, fer);
            baseGroupMeshes.push(leg);
        }
        const sideTag = sx > 0 ? 'l' : 'r';
        makeStrutBetween(
            `bench_stretcher_${sideTag}`,
            [sx * L.legOffX, L.stretcherY, -L.legOffZ],
            [sx * L.legOffX, L.stretcherY, L.legOffZ],
            0.017 * S, matIron, { parent: animGroup, embed: 0.016 * S }
        );
    }
    legGeo.dispose();
    ferruleGeo.dispose();

    makeStrutBetween(
        'bench_stretcher_center',
        [-L.legOffX, L.stretcherY, 0],
        [L.legOffX, L.stretcherY, 0],
        0.019 * S, matIron, { parent: animGroup, embed: 0.018 * S }
    );
    const bossGeo = makeLatheProfile([
        [0, -0.026 * S], [0.024 * S, -0.022 * S], [0.038 * S, 0],
        [0.024 * S, 0.022 * S], [0.012 * S, 0.044 * S], [0, 0.052 * S]
    ], 12);
    const stretcherBoss = makeMesh('bench_stretcher_boss', bossGeo, matBrass);
    stretcherBoss.position.set(0, L.stretcherY, 0);
    animGroup.add(stretcherBoss);
    bossGeo.dispose();

    // 2. Gothic Carved Apron Frame, Recessed Drawer Cavity & Rear Paneling
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const sideApron = makeMesh(
            `bench_apron_side_${tag}`,
            makeRecessedPanel(0.040 * S, L.apronH, L.benchD - 0.14 * S, 0.022 * S, 0.016 * S, 0.005 * S, { face: sgn > 0 ? '+x' : '-x' }),
            matWood
        );
        sideApron.position.set(sgn * (L.benchW * 0.5 - 0.072 * S), L.apronY, 0);
        animGroup.add(sideApron);
    }

    const rearApron = markNamedPart(makeMesh(
        'bench_apron_rear',
        makeRecessedPanel(L.benchW - 0.12 * S, L.apronH, 0.042 * S, 0.026 * S, 0.016 * S, 0.006 * S, { face: '-z' }),
        matWood
    ));
    rearApron.position.set(0, L.apronY, -L.benchD * 0.5 + 0.068 * S);
    animGroup.add(rearApron);

    const rearRail = makeMesh('bench_rear_brass_rail', makeRoundedBox(L.benchW - 0.22 * S, 0.014 * S, 0.016 * S, 0.004 * S, 1, 2.5), matBrass);
    rearRail.position.set(0, L.apronY, -L.benchD * 0.5 + 0.048 * S);
    animGroup.add(rearRail);

    const stileW = Math.max(0.10 * S, (L.benchW - L.drawerW - 0.18 * S) * 0.5);
    const gemSmallGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rGemSmall, 0)));
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const sx = sgn * (L.drawerW * 0.5 + stileW * 0.5 + 0.012 * S);
        const stile = makeMesh(
            `bench_front_stile_${tag}`,
            makeRecessedPanel(stileW, L.apronH, 0.042 * S, 0.018 * S, 0.014 * S, 0.005 * S, { face: '+z' }),
            matWood
        );
        stile.position.set(sx, L.apronY, L.benchD * 0.5 - 0.068 * S);
        const stileGem = makeMesh(`bench_front_gem_${tag}`, gemSmallGeo, matGem);
        stileGem.scale.set(0.85, 1.25, 0.55);
        stileGem.position.set(sx, L.apronY, L.benchD * 0.5 - 0.046 * S);
        animGroup.add(stile, stileGem);
    }

    const drawerHousing = makeMesh(
        'bench_drawer_housing',
        makeRecessedPanel(L.drawerW + 0.032 * S, L.apronH - 0.008 * S, L.drawerD + 0.030 * S, 0.016 * S, L.drawerD + 0.010 * S, 0.005 * S, { face: '+z' }),
        matWood
    );
    drawerHousing.position.set(0, L.apronY, L.benchD * 0.5 - 0.068 * S - (L.drawerD + 0.030 * S) * 0.5);
    animGroup.add(drawerHousing);

    // 3. Sliding Velvet Jewel Drawer (Prismatic Slide Rig)
    const drawerPivot = markNamedPart(mountPivotAtLocal('drawer_jewel_pivot', animGroup, [0, L.apronY, L.benchD * 0.5 - 0.062 * S], {
        role: 'drawer_slide', kind: 'prismatic_slide', axes: ['z'],
        limitsMeters: { z: [0, L.drawerStroke] }, defaultOpenRatio: openAmount
    }));
    const drawerOff = makeOffsetGroup(drawerPivot, 'drawer_slide_offset', [0, 0, 0], [0, 0, openAmount * L.drawerStroke]);

    const drawerBox = markNamedPart(makeMesh(
        'bench_drawer_box',
        makeRecessedPanel(L.drawerW, L.drawerH, L.drawerD, 0.018 * S, L.drawerH * 0.76, 0.005 * S, { upAxis: '+y' }),
        matWood
    ));
    drawerBox.position.set(0, 0, -L.drawerD * 0.5);

    const drawerTray = makeMesh(
        'bench_drawer_velvet_tray',
        makeRoundedBox(L.drawerW - 0.048 * S, 0.016 * S, L.drawerD - 0.048 * S, 0.005 * S, 1, 2.4),
        matVelvet
    );
    drawerTray.position.set(0, -L.drawerH * 0.24, -L.drawerD * 0.5);

    for (let i = -1; i <= 1; i++) {
        const stashGem = makeMesh(`bench_drawer_gem_${i + 2}`, gemSmallGeo, matGem);
        stashGem.scale.set(1.1, 0.72, 1.1);
        stashGem.rotation.y = i * 0.45;
        stashGem.position.set(i * 0.11 * S, -L.drawerH * 0.12, -L.drawerD * 0.42);
        drawerOff.add(stashGem);
    }

    const drawerFront = makeMesh(
        'bench_drawer_front',
        bakeConvexEdgeHighlight(makeRoundedBox(L.drawerW + 0.018 * S, L.drawerH + 0.014 * S, 0.024 * S, 0.007 * S, 2, 2.5)),
        matWood
    );
    drawerFront.position.set(0, 0, 0.008 * S);

    const escutcheon = makeMesh(
        'bench_drawer_escutcheon',
        bakeConvexEdgeHighlight(makeBeveledExtrude([
            [0, 0.032 * S], [0.056 * S, 0.014 * S], [0.056 * S, -0.014 * S],
            [0, -0.032 * S], [-0.056 * S, -0.014 * S], [-0.056 * S, 0.014 * S]
        ], 0.010 * S, 0.003 * S)),
        matBrass
    );
    escutcheon.position.set(0, 0, 0.022 * S);

    const pullRingGeo = new THREE.TorusGeometry(0.020 * S, 0.0055 * S, 8, 16);
    const drawerPull = makeMesh('bench_drawer_pull', pullRingGeo, matBrass);
    drawerPull.position.set(0, -0.008 * S, 0.034 * S);
    drawerPull.rotation.x = 0.22;
    drawerOff.add(drawerBox, drawerTray, drawerFront, escutcheon, drawerPull);
    pullRingGeo.dispose();

    // 4. Molded Seat Deck, Plump Tufted Velvet Cushion & Bolster Rolls
    const seatDeck = markNamedPart(makeMesh(
        'bench_seat_deck',
        bakeConvexEdgeHighlight(makeRoundedBox(L.benchW, L.deckH, L.benchD, 0.016 * S, 2, L.smooth)),
        matWood
    ));
    seatDeck.position.set(0, L.seatBaseY + L.deckH * 0.5, 0);
    baseGroupMeshes.push(seatDeck);

    const seatTrim = makeMesh(
        'bench_seat_brass_trim',
        makeRoundedBox(L.benchW + 0.014 * S, 0.014 * S, L.benchD + 0.014 * S, 0.006 * S, 1, 2.5),
        matBrass
    );
    seatTrim.position.set(0, L.seatBaseY + L.deckH * 0.45, 0);
    animGroup.add(seatDeck, seatTrim);

    const cushionW = L.benchW - 0.14 * S;
    const cushionD = L.benchD - 0.08 * S;
    const cushion = markNamedPart(makeMesh(
        'bench_seat_cushion',
        makeRoundedBox(cushionW, L.cushionH, cushionD, 0.036 * S, 3, 2.15),
        matVelvet
    ));
    cushion.position.set(0, L.seatH - L.cushionH * 0.5, 0.006 * S);
    animGroup.add(cushion);
    baseGroupMeshes.push(cushion);

    const btnGeo = makeLatheProfile([[0, 0], [L.rButton, 0.003 * S], [L.rButton * 0.85, 0.010 * S], [0, 0.013 * S]], 10);
    for (const bx of [-cushionW * 0.26, 0, cushionW * 0.26]) {
        for (const bz of [-cushionD * 0.20, cushionD * 0.20]) {
            const btn = makeMesh(`bench_tuft_${bx > 0 ? 'l' : bx < 0 ? 'r' : 'c'}_${bz > 0 ? 'f' : 'b'}`, btnGeo, matBrass);
            btn.position.set(bx, L.seatH - 0.006 * S, bz + 0.006 * S);
            animGroup.add(btn);
        }
    }
    btnGeo.dispose();

    const bolsterLen = cushionD - 0.06 * S;
    const bolsterGeo = makeLatheProfile([
        [0, -bolsterLen * 0.5], [L.rBolster * 0.72, -bolsterLen * 0.48], [L.rBolster, -bolsterLen * 0.36],
        [L.rBolster, bolsterLen * 0.36], [L.rBolster * 0.72, bolsterLen * 0.48], [0, bolsterLen * 0.5]
    ], 14);
    bolsterGeo.rotateX(Math.PI * 0.5);
    const bolsterCapGeo = makeLatheProfile([[0, 0], [L.rBolster * 0.64, 0], [L.rBolster * 0.55, 0.014 * S], [0, 0.018 * S]], 12);
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const bx = sgn * (cushionW * 0.5 - L.rBolster * 1.15);
        const by = L.seatH + L.rBolster * 0.68;
        const bolster = makeMesh(`bench_bolster_${tag}`, bolsterGeo, matVelvet);
        bolster.position.set(bx, by, 0.006 * S);
        animGroup.add(bolster);
        for (const sz of [-1, 1]) {
            const cap = makeMesh(`bench_bolster_cap_${tag}_${sz > 0 ? 'f' : 'b'}`, bolsterCapGeo, matBrass);
            cap.rotation.x = sz > 0 ? Math.PI * 0.5 : -Math.PI * 0.5;
            cap.position.set(bx, by, 0.006 * S + sz * (bolsterLen * 0.49));
            animGroup.add(cap);
        }
    }
    bolsterGeo.dispose();
    bolsterCapGeo.dispose();

    // 5. Gothic Pointed-Arch Armrests & Glowing Crown Jewels
    const armArchGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-L.benchD * 0.36, 0], [-L.benchD * 0.36, L.armH * 0.72],
        [-L.benchD * 0.16, L.armH * 0.90], [0, L.armH * 0.96],
        [L.benchD * 0.16, L.armH * 0.90], [L.benchD * 0.36, L.armH * 0.72],
        [L.benchD * 0.36, 0]
    ], 0.024 * S, 0.006 * S, {
        axis: 'x',
        holes: [[
            [-L.benchD * 0.22, 0.032 * S], [-L.benchD * 0.22, L.armH * 0.52],
            [0, L.armH * 0.74], [L.benchD * 0.22, L.armH * 0.52], [L.benchD * 0.22, 0.032 * S]
        ]]
    }));
    const armBezelGeo = makeLatheProfile([
        [0, 0], [0.022 * S, 0], [0.032 * S, 0.024 * S], [0.028 * S, 0.044 * S], [0.018 * S, 0.044 * S], [0, 0.026 * S]
    ], 12);
    const armGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rGemArm, 0)));

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const ax = sgn * (L.benchW * 0.5 - 0.042 * S);
        const armArch = markNamedPart(makeMesh(`bench_arm_tracery_${tag}`, armArchGeo, matIron));
        armArch.position.set(ax, L.seatBaseY + L.deckH - 0.010 * S, 0);

        const armCap = makeMesh(
            `bench_arm_rail_${tag}`,
            bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.034 * S, L.benchD - 0.06 * S, 0.012 * S, 2, 2.4)),
            matWood
        );
        armCap.position.set(ax, L.seatBaseY + L.deckH + L.armH, 0);

        for (const sz of [-1, 1]) {
            const post = makeMesh(
                `bench_arm_post_${tag}_${sz > 0 ? 'f' : 'b'}`,
                makeRoundedBox(0.044 * S, L.armH + 0.02 * S, 0.044 * S, 0.010 * S, 2, 2.4),
                matWood
            );
            post.position.set(ax, L.seatBaseY + L.deckH + L.armH * 0.5 - 0.008 * S, sz * (L.benchD * 0.5 - 0.068 * S));
            animGroup.add(post);
        }

        const bezel = makeMesh(`bench_arm_bezel_${tag}`, armBezelGeo, matBrass);
        bezel.position.set(ax, L.seatBaseY + L.deckH + L.armH + 0.012 * S, L.benchD * 0.5 - 0.068 * S);
        const armGem = markNamedPart(makeMesh(`bench_arm_gem_${tag}`, armGemGeo, matGem));
        armGem.scale.set(0.95, 1.32, 0.95);
        armGem.position.set(ax, L.seatBaseY + L.deckH + L.armH + 0.058 * S, L.benchD * 0.5 - 0.068 * S);

        animGroup.add(armArch, armCap, bezel, armGem);
    }
    armArchGeo.dispose();
    armBezelGeo.dispose();
    armGemGeo.dispose();

    // 6. Optional Ornate Gothic Pointed-Arch Backrest & Crest Jewel
    if (hasGothicBackrest) {
        const backMeshes = [];
        const backZ = -L.benchD * 0.5 + 0.058 * S;
        const backBotY = L.seatBaseY + L.deckH - 0.012 * S;
        const backSpanW = L.benchW - 0.10 * S;
        const finialGeo = makeLatheProfile([
            [0, 0], [0.026 * S, 0], [0.032 * S, 0.028 * S], [0.018 * S, 0.058 * S],
            [0.024 * S, 0.088 * S], [0.010 * S, 0.135 * S], [0, 0.165 * S]
        ], 12);

        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const px = sgn * (L.benchW * 0.5 - 0.052 * S);
            const post = markNamedPart(makeMesh(
                `bench_back_post_${tag}`,
                makeRoundedBox(0.052 * S, L.backH * 0.84, 0.052 * S, 0.012 * S, 2, 2.4),
                matWood
            ));
            post.position.set(px, backBotY + L.backH * 0.42, backZ);
            const finial = makeMesh(`bench_back_finial_${tag}`, finialGeo, matBrass);
            finial.position.set(px, backBotY + L.backH * 0.83, backZ);
            animGroup.add(post, finial);
            backMeshes.push(post, finial);
        }
        finialGeo.dispose();

        const archHalfW = backSpanW * 0.5;
        const archFrameGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
            [-archHalfW, 0], [-archHalfW, L.backH * 0.68], [-archHalfW * 0.72, L.backH * 0.82],
            [-archHalfW * 0.34, L.backH * 0.92], [0, L.backH * 1.06],
            [archHalfW * 0.34, L.backH * 0.92], [archHalfW * 0.72, L.backH * 0.82],
            [archHalfW, L.backH * 0.68], [archHalfW, 0]
        ], 0.044 * S, 0.010 * S));
        const backArch = markNamedPart(makeMesh('bench_back_arch_frame', archFrameGeo, matWood));
        backArch.position.set(0, backBotY, backZ);
        animGroup.add(backArch);
        backMeshes.push(backArch);
        archFrameGeo.dispose();

        const backCushion = markNamedPart(makeMesh(
            'bench_back_cushion',
            makeRoundedBox(backSpanW * 0.80, L.backH * 0.56, 0.052 * S, 0.022 * S, 2, 2.2),
            matVelvet
        ));
        backCushion.position.set(0, backBotY + L.backH * 0.40, backZ + 0.024 * S);
        animGroup.add(backCushion);

        const rearWainscot = makeMesh(
            'bench_back_rear_wainscot',
            makeRecessedPanel(backSpanW * 0.82, L.backH * 0.58, 0.024 * S, 0.026 * S, 0.012 * S, 0.005 * S, { face: '-z' }),
            matWood
        );
        rearWainscot.position.set(0, backBotY + L.backH * 0.40, backZ - 0.026 * S);
        animGroup.add(rearWainscot);

        const rearMedallionGeo = makeLatheProfile([
            [0, 0], [L.rMedallion, 0], [L.rMedallion, 0.012 * S], [L.rMedallion * 0.92, 0.016 * S], [0, 0.016 * S]
        ], 18);
        rearMedallionGeo.rotateX(-Math.PI * 0.5);
        const rearMedallion = makeMesh('bench_rear_medallion', rearMedallionGeo, matBrass);
        rearMedallion.position.set(0, backBotY + L.backH * 0.42, backZ - 0.034 * S);
        animGroup.add(rearMedallion);
        rearMedallionGeo.dispose();

        mountSurfaceDecal(
            'bench_rear_crest_decal', rearMedallion, crestDecalMat,
            [L.rMedallion * 1.72, L.rMedallion * 1.72],
            { face: '-z', shape: 'circle', surfaceOffset: 0.0045 }
        );

        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const mullion = makeMesh(
                `bench_back_mullion_${tag}`,
                makeRoundedBox(0.022 * S, L.backH * 0.62, 0.020 * S, 0.006 * S, 1, 2.5),
                matBrass
            );
            mullion.position.set(sgn * backSpanW * 0.24, backBotY + L.backH * 0.42, backZ + 0.046 * S);
            animGroup.add(mullion);
        }

        const crestBezelGeo = makeLatheProfile([
            [0, 0], [0.056 * S, 0], [0.062 * S, 0.016 * S], [0.048 * S, 0.026 * S], [0, 0.026 * S]
        ], 14);
        crestBezelGeo.rotateX(Math.PI * 0.5);
        const crestBezel = makeMesh('bench_crest_bezel', crestBezelGeo, matBrass);
        crestBezel.position.set(0, backBotY + L.backH * 0.86, backZ + 0.020 * S);

        const heroGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rGemHero, 0)));
        const crestGem = markNamedPart(makeMesh('bench_crest_hero_gem', heroGemGeo, matGem));
        crestGem.scale.set(0.88, 1.38, 0.62);
        crestGem.position.set(0, backBotY + L.backH * 0.86, backZ + 0.048 * S);

        animGroup.add(crestBezel, crestGem);
        crestBezelGeo.dispose();
        heroGemGeo.dispose();

        addAutoCollider(backMeshes, { name: 'col_bench_backrest', type: 'box', parentNode: animGroup, layer: 'prop' });
    }

    gemSmallGeo.dispose();

    // 7. Standard Sockets & Analytical Colliders
    addSocket('seat_point', animGroup, [0, L.seatH, 0.02 * S], [0, 0, 0], { accepts: ['character_rider', 'prop_small', 'pickup'] });
    addSocket('top_stack', animGroup, [0, L.seatH + 0.005 * S, 0], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('interior_socket', drawerOff, [0, -0.015 * S, -L.drawerD * 0.44], [0, 0, 0], { accepts: ['pickup', 'prop_small'] });
    addAutoCollider(baseGroupMeshes, { name: 'col_bench_base', type: 'box', parentNode: animGroup, layer: 'prop' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}