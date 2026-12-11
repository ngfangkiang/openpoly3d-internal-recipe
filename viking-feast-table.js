// Asset: viking_feast_table | Pack: interior | OpenPoly3D V1.0 Recipe
// Blueprint: Hewn 3-plank Nordic banquet table, sled-runner trestle legs with wedged through-tenon stretcher,
// forged-iron corner straps, sliding map drawer (prismatic_slide), and toggleable Viking feast props.

export const meta = {
    id: 'viking_feast_table',
    name: 'Viking Feast Table',
    pack: 'interior',
    archetype: 'ergonomic_furniture',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.15, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['banquet_table', 'openable_drawer', 'surface_placement', 'nordic_prop'],
    sceneTags: ['viking', 'nordic', 'table', 'banquet', 'mead_hall', 'furniture', 'wood', 'iron', 'vinyl_chibi'],
    region: ['nordic'],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'mead_hall_oak', options: ['mead_hall_oak', 'frost_birch', 'charred_ash'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        tableLength: { type: 'number', group: 'proportion', default: 1.80, min: 1.40, max: 2.20, step: 0.20 },
        hasFeastProps: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Mead Hall Oak Feast', values: { colorway: 'mead_hall_oak', accentColor: '', tableLength: 1.80, hasFeastProps: true, openAmount: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Frost Birch', values: { colorway: 'frost_birch', accentColor: '', tableLength: 1.40, hasFeastProps: false, openAmount: 0.0, nightMode: false, scale: 0.90 } },
        grand_max: { label: 'Grand Jarl Banquet', values: { colorway: 'charred_ash', accentColor: '', tableLength: 2.20, hasFeastProps: true, openAmount: 0.8, nightMode: false, scale: 1.10 } },
        night_or_state: { label: 'Candlelit Great Hall', values: { colorway: 'mead_hall_oak', accentColor: '#FF9E2C', tableLength: 2.00, hasFeastProps: true, openAmount: 0.4, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Clean Nordic Timber', values: { colorway: 'frost_birch', accentColor: '#00E5FF', tableLength: 1.60, hasFeastProps: false, openAmount: 0.2, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['viking_mead_bench', 'viking_jarl_throne', 'viking_wall_shield_rack', 'viking_iron_chandelier'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout, lodSeg,
        inferSpatialPropRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup,
        makeRoundedBox, makeBeveledExtrude, makeRecessedPanel, makeLatheProfile,
        makeTaperedTube, makeSubdividedSheet, makeSmoothBlob, makeStrutBetween,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['mead_hall_oak', 'frost_birch', 'charred_ash'], 'mead_hall_oak');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const tableLength = clamp(options.tableLength, 1.40, 2.20, 1.80);
    const hasFeastProps = options.hasFeastProps !== undefined ? Boolean(options.hasFeastProps) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, tableLength, hasFeastProps, openAmount, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        mead_hall_oak: { wood: '#8C5B32', darkWood: '#5A371C', iron: '#343B44', brass: '#D4A24C', cloth: '#9E2F3B', glow: '#FF9E2C' },
        frost_birch: { wood: '#C4A47A', darkWood: '#7A5E42', iron: '#3E4752', brass: '#C6B07A', cloth: '#2D5F8A', glow: '#78E0FF' },
        charred_ash: { wood: '#4D423A', darkWood: '#2E2621', iron: '#2A2F36', brass: '#D99B38', cloth: '#3B6E52', glow: '#FF7B2C' }
    };
    const pal = PALETTES[colorway] || PALETTES.mead_hall_oak;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        tableW: tableLength * S,
        tableH: 0.76 * S,
        tableD: 0.92 * S,
        topThick: 0.072 * S,
        apronH: 0.135 * S,
        legH: (0.76 - 0.072) * S,
        trestleX: (tableLength * 0.5 - 0.25) * S,
        trestleFootH: 0.078 * S,
        stretcherY: 0.22 * S,
        drawerW: 0.46 * S,
        drawerH: 0.108 * S,
        drawerD: 0.52 * S,
        drawerStroke: 0.30 * S,
        plankGap: 0.006 * S,
        smoothness: clamp(roleProfile.smoothness, 2.2, 2.6, 2.35)
    });

    const matWood = makeMat('mat_viking_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.74, metalness: 0.03, weathering: 'subtle'
    });
    const matDarkWood = makeMat('mat_viking_wood_dark', 'secondary_trim', {
        color: pal.darkWood, roughness: 0.78, metalness: 0.03, microKind: 'wood', weathering: 'subtle'
    });
    const matIron = makeMat('mat_viking_iron', 'metal_hardware', {
        color: pal.iron, roughness: 0.30, metalness: 0.55, hdrMetalness: 0.86, weathering: 'subtle'
    });
    const matBrass = makeMat('mat_viking_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
    });
    const matCloth = makeMat('mat_viking_cloth', 'cloth_accent', {
        color: pal.cloth, roughness: 0.86, metalness: 0.01, microKind: 'cloth_fold'
    });
    const matWax = makeMat('mat_viking_wax', 'primary_surface', {
        color: '#F4E7CE', roughness: 0.46, metalness: 0.02
    });
    const matHorn = makeMat('mat_viking_horn', 'organic_skin', {
        color: '#D8C39E', roughness: 0.44, metalness: 0.03, microKind: 'horn_bone'
    });
    const matBread = makeMat('mat_viking_bread', 'primary_surface', {
        color: '#C78942', roughness: 0.82, metalness: 0.01, microKind: 'cork'
    });
    const matMead = makeMat('mat_viking_mead', 'glass_clear', {
        color: '#E59A28', roughness: 0.14, metalness: 0.08
    });
    const matGlow = makeMat('mat_viking_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.30,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.30,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.65, nightUseAccent: true
    });

    const runeDecalMat = makeCanvasDecal('mat_viking_rune_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.strokeStyle = '#3B2312';
        ctx.lineWidth = 6;
        ctx.strokeRect(18, 22, w - 36, h - 44);
        ctx.strokeStyle = '#C9973E';
        ctx.lineWidth = 3;
        ctx.strokeRect(28, 32, w - 56, h - 64);

        const cx = w * 0.5;
        const cy = h * 0.5;
        ctx.strokeStyle = '#D4A24C';
        ctx.lineWidth = 4;
        for (const r of [34, 52]) {
            ctx.beginPath();
            ctx.arc(cx, cy, r, 0, Math.PI * 2);
            ctx.stroke();
        }
        for (let i = 0; i < 8; i++) {
            const a = (i * Math.PI) / 4;
            ctx.beginPath();
            ctx.moveTo(cx + Math.cos(a) * 14, cy + Math.sin(a) * 14);
            ctx.lineTo(cx + Math.cos(a) * 52, cy + Math.sin(a) * 52);
            ctx.stroke();
        }

        const runeXs = [72, 118, 164, w - 164, w - 118, w - 72];
        ctx.strokeStyle = '#4A2C16';
        ctx.lineWidth = 5;
        for (let i = 0; i < runeXs.length; i++) {
            const rx = runeXs[i];
            ctx.beginPath();
            ctx.moveTo(rx, cy - 28);
            ctx.lineTo(rx, cy + 28);
            if (i % 3 === 0) {
                ctx.moveTo(rx, cy - 12); ctx.lineTo(rx + 18, cy - 26);
                ctx.moveTo(rx, cy + 4); ctx.lineTo(rx + 16, cy - 10);
            } else if (i % 3 === 1) {
                ctx.moveTo(rx - 14, cy - 22); ctx.lineTo(rx + 14, cy + 22);
                ctx.moveTo(rx + 14, cy - 22); ctx.lineTo(rx - 14, cy + 22);
            } else {
                ctx.moveTo(rx, cy - 26); ctx.lineTo(rx + 16, cy - 6); ctx.lineTo(rx, cy + 10);
            }
            ctx.stroke();
        }
    }, {
        width: 512, height: 192, roughness: 0.72, metalness: 0.10,
        transparent: true, alphaTest: 0.15,
        dayEmissive: '#000000', dayEmissiveIntensity: 0.0,
        nightEmissive: glowHex, nightEmissiveIntensity: 0.35, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.mead_hall_oak;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_viking_wood) matByName.mat_viking_wood.color.set(p.wood);
        if (matByName.mat_viking_wood_dark) matByName.mat_viking_wood_dark.color.set(p.darkWood);
        if (matByName.mat_viking_iron) matByName.mat_viking_iron.color.set(p.iron);
        if (matByName.mat_viking_brass) matByName.mat_viking_brass.color.set(p.brass);
        if (matByName.mat_viking_cloth) matByName.mat_viking_cloth.color.set(p.cloth);
        if (matByName.mat_viking_glow) {
            matByName.mat_viking_glow.color.set(g);
            setDayEmissive(matByName.mat_viking_glow, g, 0.30);
            setNightEmissive(matByName.mat_viking_glow, g, 1.65);
        }
        if (matByName.mat_viking_rune_decal) {
            setNightEmissive(matByName.mat_viking_rune_decal, g, 0.35);
        }
    });

    const topCenterY = L.tableH - L.topThick * 0.5;
    const plankD = (L.tableD - L.plankGap * 2) / 3;

    const subDeck = makeMesh('table_subdeck', makeRoundedBox(L.tableW - 0.06 * S, L.topThick * 0.52, L.tableD - 0.06 * S, 0.010 * S, 1, 2.5), matDarkWood);
    subDeck.position.set(0, topCenterY - L.topThick * 0.22, 0);
    animGroup.add(subDeck);

    const plankSpecs = [
        { name: 'table_plank_back', z: -(plankD + L.plankGap), dy: 0.0012 * S },
        { name: 'table_plank_center', z: 0, dy: 0 },
        { name: 'table_plank_front', z: plankD + L.plankGap, dy: -0.0010 * S }
    ];
    let centerPlankMesh = null;
    for (const ps of plankSpecs) {
        const plank = markNamedPart(makeMesh(ps.name, bakeConvexEdgeHighlight(makeRoundedBox(L.tableW, L.topThick, plankD, 0.016 * S, 2, L.smoothness)), matWood));
        plank.position.set(0, topCenterY + ps.dy, ps.z);
        plank.rotation.z = (rand() - 0.5) * 0.004;
        animGroup.add(plank);
        if (ps.name === 'table_plank_center') centerPlankMesh = plank;
    }

    if (centerPlankMesh) {
        mountSurfaceDecal('table_rune_carving', centerPlankMesh, runeDecalMat, [L.tableW * 0.52, plankD * 0.78], {
            face: '+y', surfaceOffset: 0.0045 * S, conformToSurface: 'auto'
        });
    }

    const rRivet = 0.011 * S;
    const rivetGeo = makeLatheProfile([[0, 0], [rRivet, 0], [rRivet * 0.92, rRivet * 0.55], [rRivet * 0.45, rRivet * 0.92], [0, rRivet]], lodSeg(8, 6));
    for (const sx of [-1, 1]) {
        const sideTag = sx > 0 ? 'l' : 'r';
        const bandX = sx * (L.tableW * 0.5 - 0.042 * S);
        const endStrap = markNamedPart(makeMesh(`iron_end_strap_${sideTag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.098 * S, L.topThick + 0.016 * S, L.tableD + 0.016 * S, 0.008 * S, 2, 2.5)), matIron));
        endStrap.position.set(bandX, topCenterY, 0);
        animGroup.add(endStrap);

        for (const sz of [-0.34, 0, 0.34]) {
            const topRivet = makeMesh(`brass_rivet_top_${sideTag}_${sz > 0 ? 'f' : sz < 0 ? 'b' : 'm'}`, rivetGeo, matBrass);
            topRivet.position.set(bandX, L.tableH + 0.007 * S, sz * L.tableD);
            animGroup.add(topRivet);
        }
        for (const sz of [-1, 1]) {
            const sideRivet = makeMesh(`brass_rivet_edge_${sideTag}_${sz > 0 ? 'f' : 'b'}`, rivetGeo, matBrass);
            sideRivet.position.set(bandX, topCenterY, sz * (L.tableD * 0.5 + 0.007 * S));
            sideRivet.rotation.x = sz * Math.PI * 0.5;
            animGroup.add(sideRivet);
        }
    }

    const apronY = L.tableH - L.topThick - L.apronH * 0.5 + 0.008 * S;
    const apronBack = markNamedPart(makeMesh('table_apron_back', makeRecessedPanel(L.tableW - 0.30 * S, L.apronH, 0.048 * S, 0.024 * S, 0.018 * S, 0.006 * S), matDarkWood));
    apronBack.rotation.y = Math.PI;
    apronBack.position.set(0, apronY, -L.tableD * 0.5 + 0.095 * S);
    animGroup.add(apronBack);

    const bossGeo = makeLatheProfile([[0, 0], [0.036 * S, 0], [0.034 * S, 0.010 * S], [0.020 * S, 0.024 * S], [0, 0.028 * S]], lodSeg(10, 6));
    for (const sx of [-1, 1]) {
        const tag = sx > 0 ? 'l' : 'r';
        const rearBoss = makeMesh(`rear_shield_boss_${tag}`, bossGeo, matIron);
        rearBoss.position.set(sx * (L.tableW * 0.24), apronY, -L.tableD * 0.5 + 0.072 * S);
        rearBoss.rotation.x = -Math.PI * 0.5;
        animGroup.add(rearBoss);
    }
    bossGeo.dispose();

    const frontSideSpan = (L.tableW - 0.30 * S - L.drawerW - 0.04 * S) * 0.5;
    if (frontSideSpan > 0.06 * S) {
        for (const sx of [-1, 1]) {
            const tag = sx > 0 ? 'l' : 'r';
            const fApron = makeMesh(`table_apron_front_${tag}`, makeRoundedBox(frontSideSpan, L.apronH, 0.044 * S, 0.008 * S, 1, 2.5), matDarkWood);
            fApron.position.set(sx * (L.drawerW * 0.5 + 0.02 * S + frontSideSpan * 0.5), apronY, L.tableD * 0.5 - 0.095 * S);
            animGroup.add(fApron);
        }
    }

    const footHalfD = L.tableD * 0.44;
    const footPts = [
        [-footHalfD, 0],
        [footHalfD, 0],
        [footHalfD + 0.036 * S, 0.048 * S],
        [footHalfD + 0.012 * S, L.trestleFootH + 0.022 * S],
        [footHalfD - 0.055 * S, L.trestleFootH],
        [-footHalfD + 0.055 * S, L.trestleFootH],
        [-footHalfD - 0.012 * S, L.trestleFootH + 0.022 * S],
        [-footHalfD - 0.036 * S, 0.048 * S]
    ];
    const footGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(footPts, 0.115 * S, 0.010 * S, { axis: 'x', bevelSegments: 2 }));

    const legBotY = L.trestleFootH - 0.016 * S;
    const legSpanH = L.legH - legBotY + 0.018 * S;
    const legGeo = makeLatheProfile([
        [0, 0],
        [0.052 * S, 0],
        [0.056 * S, legSpanH * 0.14],
        [0.038 * S, legSpanH * 0.34],
        [0.048 * S, legSpanH * 0.52],
        [0.036 * S, legSpanH * 0.72],
        [0.054 * S, legSpanH * 0.90],
        [0.058 * S, legSpanH],
        [0, legSpanH]
    ], lodSeg(12, 8));

    const collarGeo = makeLatheProfile([
        [0, 0],
        [0.056 * S, 0],
        [0.058 * S, 0.028 * S],
        [0.056 * S, 0.052 * S],
        [0, 0.052 * S]
    ], lodSeg(12, 8));

    for (const sx of [-1, 1]) {
        const sideTag = sx > 0 ? 'l' : 'r';
        const tx = sx * L.trestleX;

        const foot = markNamedPart(makeMesh(`trestle_foot_${sideTag}`, footGeo, matDarkWood));
        foot.position.set(tx, 0, 0);
        animGroup.add(foot);

        const bolster = markNamedPart(makeMesh(`trestle_bolster_${sideTag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.118 * S, 0.092 * S, L.tableD - 0.12 * S, 0.012 * S, 2, 2.5)), matDarkWood));
        bolster.position.set(tx, L.tableH - L.topThick - 0.038 * S, 0);
        animGroup.add(bolster);

        for (const sz of [-1, 1]) {
            const zTag = sz > 0 ? 'f' : 'b';
            const lz = sz * (L.tableD * 0.25);
            const post = markNamedPart(makeMesh(`trestle_post_${sideTag}_${zTag}`, legGeo, matWood));
            post.position.set(tx, legBotY, lz);
            const ironCollar = makeMesh(`trestle_collar_${sideTag}_${zTag}`, collarGeo, matIron);
            ironCollar.position.set(tx, legBotY + legSpanH * 0.48, lz);
            animGroup.add(post, ironCollar);
        }

        const crossBeam = makeMesh(`trestle_mid_tie_${sideTag}`, makeRoundedBox(0.084 * S, 0.088 * S, L.tableD * 0.56, 0.010 * S, 1, 2.5), matDarkWood);
        crossBeam.position.set(tx, L.stretcherY, 0);
        animGroup.add(crossBeam);

        const wedge = makeMesh(`tenon_wedge_${sideTag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.034 * S, 0.145 * S, 0.042 * S, 0.006 * S, 1, 2.5, 0.72)), matWood);
        wedge.position.set(tx + sx * 0.082 * S, L.stretcherY + 0.008 * S, 0);
        wedge.rotation.z = -sx * 0.14;
        animGroup.add(wedge);

        makeStrutBetween(
            `knee_brace_${sideTag}`,
            [tx - sx * 0.22 * S, L.stretcherY + 0.01 * S, 0],
            [tx - sx * 0.02 * S, L.tableH - L.topThick - 0.05 * S, 0],
            [0.032 * S, 0.028 * S],
            matDarkWood,
            { parent: animGroup, embed: 0.022 * S, radialSeg: 8 }
        );
    }
    footGeo.dispose();
    legGeo.dispose();
    collarGeo.dispose();

    const stretcherLen = L.trestleX * 2 + 0.24 * S;
    const mainStretcher = markNamedPart(makeMesh('table_main_stretcher', bakeConvexEdgeHighlight(makeRoundedBox(stretcherLen, 0.082 * S, 0.082 * S, 0.012 * S, 2, 2.5)), matWood));
    mainStretcher.position.set(0, L.stretcherY, 0);
    animGroup.add(mainStretcher);

    const drawerPivot = markNamedPart(mountPivotAtLocal('drawer_main_pivot', animGroup, [0, apronY, L.tableD * 0.5 - 0.095 * S], {
        role: 'drawer_slide', kind: 'prismatic_slide', axes: ['z'],
        limitsMeters: { z: [0, L.drawerStroke] }, defaultOpenRatio: openAmount
    }));
    const drawerOff = makeOffsetGroup(drawerPivot, 'drawer_slide_offset', { pos: [0, 0, openAmount * L.drawerStroke] });
    const drawerBox = markNamedPart(makeMesh('table_drawer_box', makeRecessedPanel(L.drawerW, L.drawerH, L.drawerD, 0.022 * S, L.drawerH * 0.76, 0.006 * S, { upAxis: '+y' }), matDarkWood));
    drawerBox.position.set(0, 0, -L.drawerD * 0.5);
    const drawerFront = makeMesh('table_drawer_front', bakeConvexEdgeHighlight(makeRoundedBox(L.drawerW + 0.018 * S, L.drawerH + 0.014 * S, 0.028 * S, 0.008 * S, 2, 2.5)), matWood);
    drawerFront.position.set(0, 0, 0.008 * S);
    const escutcheon = makeMesh('drawer_escutcheon', bakeConvexEdgeHighlight(makeRoundedBox(0.086 * S, 0.056 * S, 0.012 * S, 0.006 * S, 1, 2.5)), matIron);
    escutcheon.position.set(0, 0, 0.024 * S);
    const ringGeo = new THREE.TorusGeometry(0.026 * S, 0.0065 * S, 8, 16);
    const drawerRing = makeMesh('drawer_pull_ring', ringGeo, matBrass);
    drawerRing.position.set(0, -0.014 * S, 0.036 * S);
    drawerRing.rotation.x = 0.22;
    ringGeo.dispose();

    const scrollGeo = makeLatheProfile([[0, 0], [0.022 * S, 0], [0.022 * S, 0.28 * S], [0, 0.28 * S]], lodSeg(10, 6));
    const drawerScroll = makeMesh('drawer_raid_map_scroll', scrollGeo, matWax);
    drawerScroll.rotation.z = Math.PI * 0.5;
    drawerScroll.rotation.y = 0.14;
    drawerScroll.position.set(0.14 * S, -0.016 * S, -L.drawerD * 0.48);
    scrollGeo.dispose();

    drawerOff.add(drawerBox, drawerFront, escutcheon, drawerRing, drawerScroll);

    if (hasFeastProps) {
        const runnerX = -L.tableW * 0.14;
        const runnerW = 0.36 * S;
        const runnerTop = markNamedPart(makeMesh('feast_cloth_runner_top', makeRoundedBox(runnerW, 0.010 * S, L.tableD + 0.016 * S, 0.005 * S, 1, 2.5), matCloth));
        runnerTop.position.set(runnerX, L.tableH + 0.005 * S, 0);
        animGroup.add(runnerTop);

        const drapeGeo = makeSubdividedSheet(runnerW, 0.18 * S, 0.009 * S, {
            segX: 8, segY: 6, topWidthRatio: 1.0, bottomWidthRatio: 0.94,
            curveZ: 0.012 * S, pleatAmp: 0.006 * S, pleatCount: 3, centered: false
        });
        for (const sz of [-1, 1]) {
            const drape = makeMesh(`feast_runner_drape_${sz > 0 ? 'f' : 'b'}`, drapeGeo, matCloth);
            drape.position.set(runnerX, L.tableH + 0.004 * S, sz * (L.tableD * 0.5 + 0.012 * S));
            if (sz < 0) drape.rotation.y = Math.PI;
            animGroup.add(drape);
        }
        drapeGeo.dispose();

        const candX = -L.tableW * 0.28;
        const candZ = -L.tableD * 0.18;
        const candBaseGeo = makeLatheProfile([
            [0, 0], [0.088 * S, 0], [0.082 * S, 0.020 * S], [0.032 * S, 0.044 * S],
            [0.022 * S, 0.155 * S], [0.034 * S, 0.180 * S], [0.020 * S, 0.215 * S],
            [0.042 * S, 0.230 * S], [0, 0.230 * S]
        ], lodSeg(12, 8));
        const candStand = markNamedPart(makeMesh('feast_candelabra_stand', candBaseGeo, matIron));
        candStand.position.set(candX, L.tableH + 0.008 * S, candZ);
        animGroup.add(candStand);
        candBaseGeo.dispose();

        const cupGeo = makeLatheProfile([[0, 0], [0.036 * S, 0.004 * S], [0.042 * S, 0.018 * S], [0.034 * S, 0.020 * S], [0, 0.010 * S]], lodSeg(10, 6));
        const flameGeo = makeLatheProfile([[0, 0], [0.012 * S, 0.010 * S], [0.009 * S, 0.028 * S], [0, 0.046 * S]], lodSeg(8, 6));
        const candleOffsets = [
            { tag: 'c', dx: 0, dy: 0.228 * S, h: 0.115 * S },
            { tag: 'l', dx: 0.115 * S, dy: 0.195 * S, h: 0.088 * S },
            { tag: 'r', dx: -0.115 * S, dy: 0.195 * S, h: 0.096 * S }
        ];
        for (const co of candleOffsets) {
            if (co.dx !== 0) {
                const armGeo = makeTaperedTube([
                    [candX, L.tableH + 0.145 * S, candZ],
                    [candX + co.dx * 0.55, L.tableH + 0.125 * S, candZ],
                    [candX + co.dx, L.tableH + co.dy + 0.008 * S, candZ]
                ], [0.010 * S, 0.008 * S, 0.008 * S], 10, 6);
                animGroup.add(makeMesh(`candelabra_arm_${co.tag}`, armGeo, matIron));
                armGeo.dispose();
                const cup = makeMesh(`candelabra_cup_${co.tag}`, cupGeo, matIron);
                cup.position.set(candX + co.dx, L.tableH + co.dy, candZ);
                animGroup.add(cup);
            }
            const cGeo = makeLatheProfile([[0, 0], [0.020 * S, 0], [0.018 * S, co.h], [0, co.h]], lodSeg(10, 6));
            const candle = makeMesh(`feast_candle_${co.tag}`, cGeo, matWax);
            candle.position.set(candX + co.dx, L.tableH + co.dy + 0.008 * S, candZ);
            const flame = makeMesh(`feast_flame_${co.tag}`, flameGeo, matGlow, false);
            flame.position.set(candX + co.dx, L.tableH + co.dy + co.h + 0.004 * S, candZ);
            animGroup.add(candle, flame);
            cGeo.dispose();
        }
        cupGeo.dispose();
        flameGeo.dispose();

        const tankX = L.tableW * 0.26;
        const tankZ = L.tableD * 0.16;
        const tankBodyGeo = makeLatheProfile([
            [0, 0], [0.056 * S, 0], [0.064 * S, 0.068 * S], [0.058 * S, 0.145 * S],
            [0.048 * S, 0.145 * S], [0.048 * S, 0.126 * S], [0, 0.126 * S]
        ], lodSeg(12, 8));
        const tankard = markNamedPart(makeMesh('feast_mead_tankard', tankBodyGeo, matDarkWood));
        tankard.position.set(tankX, L.tableH, tankZ);
        const meadCapGeo = makeLatheProfile([[0, 0], [0.048 * S, 0], [0.048 * S, 0.012 * S], [0, 0.015 * S]], lodSeg(10, 6));
        const meadCap = makeMesh('feast_tankard_mead', meadCapGeo, matMead);
        meadCap.position.set(tankX, L.tableH + 0.122 * S, tankZ);
        const tankHandleGeo = makeTaperedTube([
            [tankX + 0.052 * S, L.tableH + 0.118 * S, tankZ],
            [tankX + 0.095 * S, L.tableH + 0.095 * S, tankZ],
            [tankX + 0.092 * S, L.tableH + 0.048 * S, tankZ],
            [tankX + 0.052 * S, L.tableH + 0.032 * S, tankZ]
        ], 0.010 * S, 10, 6);
        const tankHandle = makeMesh('feast_tankard_handle', tankHandleGeo, matIron);
        animGroup.add(tankard, meadCap, tankHandle);
        for (const hy of [0.032 * S, 0.112 * S]) {
            const hoopGeo = makeLatheProfile([[0, 0], [0.065 * S, 0], [0.065 * S, 0.015 * S], [0, 0.015 * S]], lodSeg(12, 8));
            const hoop = makeMesh(`tankard_hoop_${hy > 0.06 * S ? 'top' : 'bot'}`, hoopGeo, matBrass);
            hoop.position.set(tankX, L.tableH + hy, tankZ);
            animGroup.add(hoop);
            hoopGeo.dispose();
        }
        tankBodyGeo.dispose();
        meadCapGeo.dispose();
        tankHandleGeo.dispose();

        const hornX = L.tableW * 0.24;
        const hornZ = -L.tableD * 0.18;
        const hornGeo = makeTaperedTube([
            [hornX - 0.11 * S, L.tableH + 0.062 * S, hornZ],
            [hornX - 0.02 * S, L.tableH + 0.044 * S, hornZ + 0.02 * S],
            [hornX + 0.07 * S, L.tableH + 0.068 * S, hornZ + 0.01 * S],
            [hornX + 0.12 * S, L.tableH + 0.125 * S, hornZ - 0.01 * S]
        ], [0.038 * S, 0.028 * S, 0.016 * S, 0.005 * S], 14, 8);
        const hornMesh = markNamedPart(makeMesh('feast_drinking_horn', hornGeo, matHorn));
        const hornStand = makeMesh('feast_horn_stand', makeRoundedBox(0.14 * S, 0.046 * S, 0.058 * S, 0.008 * S, 1, 2.5), matIron);
        hornStand.position.set(hornX - 0.01 * S, L.tableH + 0.022 * S, hornZ + 0.01 * S);
        animGroup.add(hornMesh, hornStand);
        hornGeo.dispose();

        const plateX = 0.04 * S;
        const plateZ = L.tableD * 0.12;
        const trencherGeo = makeLatheProfile([
            [0, 0], [0.135 * S, 0], [0.152 * S, 0.020 * S], [0.132 * S, 0.024 * S],
            [0.112 * S, 0.012 * S], [0, 0.012 * S]
        ], lodSeg(14, 8));
        const trencher = markNamedPart(makeMesh('feast_wooden_trencher', trencherGeo, matWood));
        trencher.position.set(plateX, L.tableH, plateZ);
        const loafGeo = makeSmoothBlob(0.088 * S, { wSeg: 12, hSeg: 8, amp: 0.08, freq: 2.4, scaleX: 1.25, scaleY: 0.58, scaleZ: 0.85, seed: 17 });
        const loaf = makeMesh('feast_bread_loaf', loafGeo, matBread);
        loaf.position.set(plateX - 0.01 * S, L.tableH + 0.042 * S, plateZ);
        loaf.rotation.y = 0.35;
        animGroup.add(trencher, loaf);
        trencherGeo.dispose();
        loafGeo.dispose();
    }

    addSocket('tabletop_center', animGroup, [0, L.tableH, 0], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('slot_1', animGroup, [-L.tableW * 0.30, L.tableH, L.tableD * 0.18], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('slot_2', animGroup, [L.tableW * 0.30, L.tableH, -L.tableD * 0.14], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('interior_socket', drawerOff, [0, -0.015 * S, -L.drawerD * 0.45], [0, 0, 0], { accepts: ['pickup', 'prop_small'] });

    addAutoCollider(animGroup, { name: 'col_viking_table_main', type: 'box', parentNode: animGroup, layer: 'prop' });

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