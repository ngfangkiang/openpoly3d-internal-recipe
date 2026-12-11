// Asset: timber_tavern_table | Pack: interior | OpenPoly3D V1.0 Recipe
// Archetype: ergonomic_furniture | Rig: hinge_mechanism (prismatic_slide drawer)
// Hero: Planked oak tavern trestle table with wedged through-tenon stretcher, forged iron straps, sliding coin drawer, and optional brass lantern & ale tableware

export const meta = {
    id: 'timber_tavern_table',
    name: 'Timber Tavern Table',
    pack: 'interior',
    archetype: 'ergonomic_furniture',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.05, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['tavern_dining_table', 'openable_drawer', 'surface_placement', 'seating_anchor'],
    sceneTags: ['tavern', 'table', 'timber', 'furniture', 'medieval', 'interior', 'wood', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'hearth_oak', options: ['hearth_oak', 'smoked_walnut', 'nordic_pine'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        widthSpan: { type: 'number', group: 'proportion', default: 1.65, min: 1.30, max: 2.00, step: 0.15 },
        hasTableware: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Hearth Oak Feast Table', values: { colorway: 'hearth_oak', accentColor: '', widthSpan: 1.65, hasTableware: true, openAmount: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Pine Taproom Table', values: { colorway: 'nordic_pine', accentColor: '', widthSpan: 1.30, hasTableware: false, openAmount: 0.0, nightMode: false, scale: 0.90 } },
        grand_max: { label: 'Grand Banquet Walnut Table', values: { colorway: 'smoked_walnut', accentColor: '', widthSpan: 2.00, hasTableware: true, openAmount: 0.8, nightMode: false, scale: 1.10 } },
        night_or_state: { label: 'Candlelit Tavern Night', values: { colorway: 'hearth_oak', accentColor: '#FF9E2C', widthSpan: 1.65, hasTableware: true, openAmount: 0.4, nightMode: true, scale: 1.05 } },
        alt_silhouette: { label: 'Bare Smoked Oak Table', values: { colorway: 'smoked_walnut', accentColor: '#FF6B35', widthSpan: 1.80, hasTableware: false, openAmount: 0.2, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['tavern_timber_bench', 'oak_ale_barrel', 'tavern_hearth_fireplace', 'hanging_tavern_sign'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup, mountOnBounds,
        makeRoundedBox, makeBeveledExtrude, makeRecessedPanel, makeLatheProfile,
        makeTaperedTube, makeSmoothBlob, makeStrutBetween, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['hearth_oak', 'smoked_walnut', 'nordic_pine'], 'hearth_oak');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const widthSpan = clamp(options.widthSpan, 1.30, 2.00, 1.65);
    const hasTableware = options.hasTableware !== undefined ? Boolean(options.hasTableware) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, widthSpan, hasTableware, openAmount, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        hearth_oak: { wood: '#9C6B3F', darkWood: '#6E4726', iron: '#3A414A', brass: '#D4A24C', cloth: '#A83B3F', wax: '#FFF6E5', glow: '#FF9E2C' },
        smoked_walnut: { wood: '#66432A', darkWood: '#422918', iron: '#2C323B', brass: '#C79244', cloth: '#2F6351', wax: '#F6ECD8', glow: '#FF8A2B' },
        nordic_pine: { wood: '#C99D66', darkWood: '#8E643B', iron: '#4F5864', brass: '#D9AE59', cloth: '#355D8E', wax: '#FFF9ED', glow: '#FFB84D' }
    };
    const pal = PALETTES[colorway] || PALETTES.hearth_oak;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        tableW: widthSpan * S,
        tableH: 0.76 * S,
        tableD: 0.84 * S,
        plankThick: 0.064 * S,
        plankCount: 4,
        breadboardW: 0.088 * S,
        apronH: 0.132 * S,
        apronInsetZ: 0.105 * S,
        trestleX: widthSpan * 0.5 * S - 0.23 * S,
        footLen: 0.74 * S,
        footH: 0.076 * S,
        footW: 0.118 * S,
        bolsterH: 0.074 * S,
        bolsterW: 0.112 * S,
        stretcherY: 0.21 * S,
        stretcherH: 0.082 * S,
        stretcherD: 0.062 * S,
        drawerW: 0.46 * S,
        drawerH: 0.106 * S,
        drawerD: 0.48 * S,
        drawerStroke: 0.28 * S,
        rRivet: 0.0085 * S,
        smooth: clamp(roleProfile.smoothness, 2.2, 2.55, 2.35)
    });

    const matWood = makeMat('mat_tavern_wood', 'wood_natural', { color: pal.wood, roughness: 0.74, metalness: 0.02, microKind: 'wood', weathering: 'subtle' });
    const matDarkWood = makeMat('mat_tavern_wood_dark', 'wood_natural', { color: pal.darkWood, roughness: 0.78, metalness: 0.02, microKind: 'wood', weathering: 'subtle' });
    const matIron = makeMat('mat_tavern_iron', 'metal_hardware', { color: pal.iron, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86, microKind: 'metal' });
    const matBrass = makeMat('mat_tavern_brass', 'metal_hardware', { color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92 });
    const matCloth = makeMat('mat_tavern_cloth', 'cloth_accent', { color: pal.cloth, roughness: 0.86, metalness: 0.01, microKind: 'cloth_fold' });
    const matWax = makeMat('mat_tavern_wax', 'secondary_trim', { color: pal.wax, roughness: 0.46, metalness: 0.02 });
    const matCheese = makeMat('mat_tavern_cheese', 'secondary_trim', { color: '#E8B84B', roughness: 0.62, metalness: 0.01 });
    const matGlass = makeMat('mat_tavern_glass', 'glass_clear', {
        color: '#CFEAF7', roughness: 0.12, metalness: 0.15, transparent: true, opacity: 0.42, depthWrite: false, side: THREE.FrontSide
    });
    const matFlame = makeMat('mat_tavern_flame', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.02,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.35,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.35, nightEmissive: glowHex, nightEmissiveIntensity: 1.65, nightUseAccent: true
    });

    const matPlaqueDecal = makeCanvasDecal('decal_tavern_plaque', (ctx, w, h) => {
        ctx.fillStyle = '#3B2818';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#D4A24C';
        ctx.lineWidth = 10;
        ctx.strokeRect(10, 10, w - 20, h - 20);
        ctx.fillStyle = '#F2CF7E';
        ctx.font = 'bold 46px Georgia, serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('BOAR & BARREL', w * 0.5, h * 0.44, w - 44);
        ctx.font = 'bold 24px Georgia, serif';
        ctx.fillStyle = '#D4A24C';
        ctx.fillText('EST. 1428', w * 0.5, h * 0.74, w - 60);
    }, { width: 256, height: 128, roughness: 0.38, metalness: 0.35, transparent: false });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.hearth_oak;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_tavern_wood) matByName.mat_tavern_wood.color.set(p.wood);
        if (matByName.mat_tavern_wood_dark) matByName.mat_tavern_wood_dark.color.set(p.darkWood);
        if (matByName.mat_tavern_iron) matByName.mat_tavern_iron.color.set(p.iron);
        if (matByName.mat_tavern_brass) matByName.mat_tavern_brass.color.set(p.brass);
        if (matByName.mat_tavern_cloth) matByName.mat_tavern_cloth.color.set(p.cloth);
        if (matByName.mat_tavern_wax) matByName.mat_tavern_wax.color.set(p.wax);
        if (matByName.mat_tavern_flame) {
            matByName.mat_tavern_flame.color.set(g);
            setDayEmissive(matByName.mat_tavern_flame, g, 0.35);
            setNightEmissive(matByName.mat_tavern_flame, g, 1.65);
        }
    });

    const rivetGeo = makeLatheProfile([[0, 0], [L.rRivet, 0], [L.rRivet * 0.92, L.rRivet * 0.55], [0, L.rRivet * 0.95]], 8);
    const addRivet = (name, parent, pos, rot = [0, 0, 0]) => {
        const m = makeMesh(name, rivetGeo, matIron);
        m.position.set(pos[0], pos[1], pos[2]);
        m.rotation.set(rot[0], rot[1], rot[2]);
        parent.add(m);
        return m;
    };

    const innerTopW = L.tableW - L.breadboardW * 2 + 0.012 * S;
    const plankGap = 0.005 * S;
    const plankD = (L.tableD - plankGap * (L.plankCount - 1)) / L.plankCount;
    const topCenterY = L.tableH - L.plankThick * 0.5;

    for (let i = 0; i < L.plankCount; i++) {
        const pz = -L.tableD * 0.5 + plankD * 0.5 + i * (plankD + plankGap);
        const plankGeo = bakeConvexEdgeHighlight(makeRoundedBox(innerTopW, L.plankThick, plankD, 0.014 * S, 2, L.smooth));
        const plank = markNamedPart(makeMesh(`table_plank_${i}`, plankGeo, i % 2 === 0 ? matWood : matDarkWood));
        plank.position.set(0, topCenterY + (rand() - 0.5) * 0.002 * S, pz);
        plank.rotation.set((rand() - 0.5) * 0.006, 0, (rand() - 0.5) * 0.004);
        animGroup.add(plank);
    }

    const breadGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.breadboardW, L.plankThick + 0.006 * S, L.tableD + 0.008 * S, 0.016 * S, 2, L.smooth));
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const bx = sgn * (L.tableW * 0.5 - L.breadboardW * 0.5);
        const bb = markNamedPart(makeMesh(`table_breadboard_${tag}`, breadGeo, matDarkWood));
        bb.position.set(bx, topCenterY, 0);
        animGroup.add(bb);

        for (const sz of [-1, 1]) {
            const cTag = `${tag}_${sz > 0 ? 'f' : 'b'}`;
            const strapW = L.breadboardW + 0.022 * S;
            const strapH = L.plankThick + 0.016 * S;
            const strapD = 0.088 * S;
            const strap = makeMesh(`iron_corner_strap_${cTag}`, bakeConvexEdgeHighlight(makeRoundedBox(strapW, strapH, strapD, 0.007 * S, 2, 2.5)), matIron);
            strap.position.set(bx + sgn * 0.004 * S, topCenterY, sz * (L.tableD * 0.5 - strapD * 0.42));
            animGroup.add(strap);
            addRivet(`rivet_top_${cTag}`, animGroup, [bx, topCenterY + strapH * 0.5 - 0.001 * S, sz * (L.tableD * 0.5 - 0.036 * S)]);
            addRivet(`rivet_side_${cTag}`, animGroup, [bx + sgn * (strapW * 0.5 + 0.003 * S), topCenterY, sz * (L.tableD * 0.5 - 0.036 * S)], [0, 0, -sgn * Math.PI * 0.5]);
        }
    }
    breadGeo.dispose();

    const footProfile = [
        [-L.footLen * 0.5, 0],
        [-L.footLen * 0.26, 0],
        [-L.footLen * 0.18, L.footH * 0.34],
        [L.footLen * 0.18, L.footH * 0.34],
        [L.footLen * 0.26, 0],
        [L.footLen * 0.5, 0],
        [L.footLen * 0.46, L.footH * 0.65],
        [L.footLen * 0.32, L.footH],
        [-L.footLen * 0.32, L.footH],
        [-L.footLen * 0.46, L.footH * 0.65]
    ];
    const footGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(footProfile, L.footW, 0.010 * S, { axis: 'x', cornerRadius: 0.012 * S, bevelSegments: 2 }));
    const postBotY = L.footH - 0.018 * S;
    const bolsterTopY = L.tableH - L.plankThick + 0.016 * S;
    const postH = bolsterTopY - L.bolsterH * 0.5 - postBotY + 0.02 * S;
    const postGeo = makeLatheProfile([
        [0, 0], [0.068 * S, 0], [0.066 * S, postH * 0.10], [0.052 * S, postH * 0.18],
        [0.058 * S, postH * 0.36], [0.044 * S, postH * 0.56], [0.060 * S, postH * 0.78],
        [0.054 * S, postH * 0.90], [0.068 * S, postH], [0, postH]
    ], 8);
    const bolsterGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bolsterW, L.bolsterH, L.footLen - 0.04 * S, 0.012 * S, 2, L.smooth));
    const ironBandGeo = makeLatheProfile([[0, 0], [0.062 * S, 0], [0.062 * S, 0.036 * S], [0, 0.036 * S]], 8);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const tx = sgn * L.trestleX;
        const foot = markNamedPart(makeMesh(`trestle_foot_${tag}`, footGeo, matDarkWood));
        foot.position.set(tx, 0, 0);
        const post = markNamedPart(makeMesh(`trestle_post_${tag}`, postGeo, matWood));
        post.position.set(tx, postBotY, 0);
        const bolster = markNamedPart(makeMesh(`trestle_bolster_${tag}`, bolsterGeo, matDarkWood));
        bolster.position.set(tx, bolsterTopY - L.bolsterH * 0.5, 0);
        const band = makeMesh(`trestle_iron_band_${tag}`, ironBandGeo, matIron);
        band.position.set(tx, L.stretcherY - 0.018 * S, 0);
        animGroup.add(foot, post, bolster, band);

        for (const sz of [-1, 1]) {
            const bTag = `${tag}_${sz > 0 ? 'f' : 'b'}`;
            makeStrutBetween(
                `trestle_knee_brace_${bTag}`,
                [tx, postBotY + postH * 0.48, sz * 0.032 * S],
                [tx, bolsterTopY - L.bolsterH * 0.65, sz * (L.footLen * 0.34)],
                [0.024 * S, 0.024 * S], matDarkWood, { parent: animGroup, embed: 0.022 * S, radialSeg: 6 }
            );
        }
    }
    footGeo.dispose(); postGeo.dispose(); bolsterGeo.dispose(); ironBandGeo.dispose();

    const stretcherLen = L.trestleX * 2 + 0.24 * S;
    const stretcher = markNamedPart(makeMesh('trestle_stretcher_main', bakeConvexEdgeHighlight(makeRoundedBox(stretcherLen, L.stretcherH, L.stretcherD, 0.010 * S, 2, L.smooth)), matDarkWood));
    stretcher.position.set(0, L.stretcherY, 0);
    animGroup.add(stretcher);

    const wedgeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.024 * S, 0.132 * S, 0.030 * S, 0.005 * S, 1, 2.4, 0.68));
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const wedge = makeMesh(`trestle_tusk_wedge_${tag}`, wedgeGeo, matWood);
        wedge.position.set(sgn * (L.trestleX + 0.088 * S), L.stretcherY + 0.004 * S, 0);
        wedge.rotation.z = -sgn * 0.14;
        animGroup.add(wedge);

        makeStrutBetween(
            `stretcher_gusset_${tag}`,
            [sgn * (L.trestleX - 0.03 * S), L.stretcherY + L.stretcherH * 0.25, 0],
            [sgn * (L.trestleX - 0.24 * S), L.tableH - L.plankThick - L.apronH * 0.5, 0],
            0.022 * S, matDarkWood, { parent: animGroup, embed: 0.022 * S, radialSeg: 6 }
        );
    }
    wedgeGeo.dispose();

    const apronY = L.tableH - L.plankThick - L.apronH * 0.5 + 0.008 * S;
    const apronSpanW = L.trestleX * 2 - L.bolsterW * 0.4;
    const apronBack = markNamedPart(makeMesh('table_apron_back', makeRecessedPanel(apronSpanW, L.apronH, 0.044 * S, 0.024 * S, 0.018 * S, 0.006 * S, { face: '-z' }), matWood));
    apronBack.position.set(0, apronY, -L.tableD * 0.5 + L.apronInsetZ);
    animGroup.add(apronBack);

    const rearRail = makeMesh('rear_mug_hook_rail', makeRoundedBox(apronSpanW * 0.54, 0.022 * S, 0.016 * S, 0.004 * S, 1, 2.5), matIron);
    rearRail.position.set(0, apronY - 0.01 * S, -L.tableD * 0.5 + L.apronInsetZ - 0.030 * S);
    animGroup.add(rearRail);
    for (const hx of [-apronSpanW * 0.20, 0, apronSpanW * 0.20]) {
        const hookGeo = makeTaperedTube([
            [hx, apronY - 0.01 * S, -L.tableD * 0.5 + L.apronInsetZ - 0.032 * S],
            [hx, apronY - 0.045 * S, -L.tableD * 0.5 + L.apronInsetZ - 0.042 * S],
            [hx, apronY - 0.056 * S, -L.tableD * 0.5 + L.apronInsetZ - 0.058 * S],
            [hx, apronY - 0.036 * S, -L.tableD * 0.5 + L.apronInsetZ - 0.064 * S]
        ], 0.0055 * S, 8, 6);
        animGroup.add(makeMesh(`rear_iron_hook_${hx.toFixed(2)}`, hookGeo, matIron));
        hookGeo.dispose();
    }

    const frontFlankW = Math.max(0.16 * S, (apronSpanW - L.drawerW - 0.04 * S) * 0.5);
    let frontFlankLeft = null;
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const flank = makeMesh(`table_apron_front_${tag}`, makeRoundedBox(frontFlankW, L.apronH, 0.038 * S, 0.008 * S, 1, 2.5), matWood);
        flank.position.set(sgn * (L.drawerW * 0.5 + 0.02 * S + frontFlankW * 0.5), apronY, L.tableD * 0.5 - L.apronInsetZ);
        animGroup.add(flank);
        if (sgn > 0) frontFlankLeft = flank;
    }

    if (frontFlankLeft) {
        const plaqueW = Math.min(0.18 * S, frontFlankW * 0.78);
        const plaqueH = 0.072 * S;
        const plaqueFrame = makeMesh('tavern_plaque_frame', bakeConvexEdgeHighlight(makeRoundedBox(plaqueW, plaqueH, 0.012 * S, 0.004 * S, 1, 2.5)), matBrass);
        mountOnBounds(plaqueFrame, frontFlankLeft, '+z', -0.002 * S, [0, 0, 0], animGroup);
        mountSurfaceDecal('tavern_plaque_face', plaqueFrame, matPlaqueDecal, [plaqueW * 0.88, plaqueH * 0.84], { face: '+z', surfaceOffset: 0.0045 });
    }

    const drawerPivot = markNamedPart(mountPivotAtLocal('drawer_main_pivot', animGroup, [0, apronY, L.tableD * 0.5 - L.apronInsetZ], {
        role: 'drawer_slide', kind: 'prismatic_slide', axes: ['z'],
        limitsMeters: { z: [0, L.drawerStroke] }, defaultOpenRatio: openAmount
    }));
    const drawerOff = makeOffsetGroup(drawerPivot, 'drawer_slide_offset', { pos: [0, 0, openAmount * L.drawerStroke] });
    const drawerBox = markNamedPart(makeMesh('tavern_drawer_box', makeRecessedPanel(L.drawerW, L.drawerH, L.drawerD, 0.022 * S, L.drawerH * 0.76, 0.006 * S, { upAxis: '+y' }), matWood));
    drawerBox.position.set(0, 0, -L.drawerD * 0.5);
    const drawerFront = makeMesh('tavern_drawer_front', bakeConvexEdgeHighlight(makeRoundedBox(L.drawerW + 0.022 * S, L.drawerH + 0.014 * S, 0.024 * S, 0.008 * S, 2, L.smooth)), matDarkWood);
    drawerFront.position.set(0, 0, 0.010 * S);
    const escutcheon = makeMesh('drawer_escutcheon', bakeConvexEdgeHighlight(makeRoundedBox(0.088 * S, 0.044 * S, 0.010 * S, 0.004 * S, 1, 2.5)), matIron);
    escutcheon.position.set(0, 0, 0.024 * S);
    const pullRing = makeMesh('drawer_pull_ring', new THREE.TorusGeometry(0.022 * S, 0.0055 * S, 8, 14), matBrass);
    pullRing.position.set(0, -0.012 * S, 0.032 * S);
    pullRing.rotation.x = 0.25;
    drawerOff.add(drawerBox, drawerFront, escutcheon, pullRing);

    const coinGeo = makeLatheProfile([[0, 0], [0.016 * S, 0], [0.016 * S, 0.005 * S], [0, 0.005 * S]], 10);
    for (let c = 0; c < 3; c++) {
        const coin = makeMesh(`drawer_gold_coin_${c}`, coinGeo, matBrass);
        coin.position.set(-0.08 * S + c * 0.014 * S, -L.drawerH * 0.28 + c * 0.0055 * S, -L.drawerD * 0.34);
        drawerOff.add(coin);
    }
    coinGeo.dispose();

    if (hasTableware) {
        const runnerX = -L.tableW * 0.25;
        const runnerW = 0.28 * S;
        const runnerTop = markNamedPart(makeMesh('tavern_table_runner_top', makeRoundedBox(runnerW, 0.008 * S, L.tableD + 0.018 * S, 0.003 * S, 1, 2.5), matCloth));
        runnerTop.position.set(runnerX, L.tableH + 0.004 * S, 0);
        animGroup.add(runnerTop);
        for (const sz of [-1, 1]) {
            const rTag = sz > 0 ? 'f' : 'b';
            const drape = makeMesh(`tavern_runner_drape_${rTag}`, makeRoundedBox(runnerW, 0.14 * S, 0.008 * S, 0.003 * S, 1, 2.5), matCloth);
            drape.position.set(runnerX, L.tableH - 0.066 * S, sz * (L.tableD * 0.5 + 0.012 * S));
            drape.rotation.x = -sz * 0.05;
            const trimBand = makeMesh(`tavern_runner_trim_${rTag}`, makeRoundedBox(runnerW + 0.004 * S, 0.014 * S, 0.012 * S, 0.003 * S, 1, 2.5), matBrass);
            trimBand.position.set(runnerX, L.tableH - 0.124 * S, sz * (L.tableD * 0.5 + 0.015 * S));
            animGroup.add(drape, trimBand);
        }

        const lx = L.tableW * 0.27;
        const lz = -L.tableD * 0.17;
        const lanternBase = markNamedPart(makeMesh('tavern_lantern_base', makeLatheProfile([[0, 0], [0.072 * S, 0], [0.068 * S, 0.018 * S], [0.056 * S, 0.030 * S], [0, 0.030 * S]], 8), matBrass));
        lanternBase.position.set(lx, L.tableH, lz);
        const lanternGlass = makeMesh('tavern_lantern_glass', makeLatheProfile([[0, 0], [0.048 * S, 0], [0.054 * S, 0.145 * S], [0, 0.145 * S]], 8), matGlass, false);
        lanternGlass.position.set(lx, L.tableH + 0.028 * S, lz);
        const candle = makeMesh('tavern_lantern_candle', makeLatheProfile([[0, 0], [0.020 * S, 0], [0.019 * S, 0.078 * S], [0, 0.082 * S]], 10), matWax);
        candle.position.set(lx, L.tableH + 0.026 * S, lz);
        const flame = makeMesh('tavern_lantern_flame', makeLatheProfile([[0, 0], [0.011 * S, 0.012 * S], [0.008 * S, 0.030 * S], [0, 0.044 * S]], 8), matFlame, false);
        flame.position.set(lx, L.tableH + 0.104 * S, lz);
        const lanternCap = makeMesh('tavern_lantern_cap', makeLatheProfile([[0, 0], [0.074 * S, 0], [0.066 * S, 0.016 * S], [0.026 * S, 0.062 * S], [0.022 * S, 0.078 * S], [0, 0.082 * S]], 8), matIron);
        lanternCap.position.set(lx, L.tableH + 0.168 * S, lz);
        const lanternRing = makeMesh('tavern_lantern_ring', new THREE.TorusGeometry(0.022 * S, 0.0045 * S, 6, 12), matBrass);
        lanternRing.position.set(lx, L.tableH + 0.264 * S, lz);
        animGroup.add(lanternBase, lanternGlass, candle, flame, lanternCap, lanternRing);

        for (let i = 0; i < 4; i++) {
            const ang = (i + 0.5) * Math.PI * 0.5;
            const px = Math.cos(ang) * 0.058 * S;
            const pz = Math.sin(ang) * 0.058 * S;
            makeStrutBetween(`lantern_cage_strut_${i}`, [lx + px, L.tableH + 0.024 * S, lz + pz], [lx + px * 1.06, L.tableH + 0.172 * S, lz + pz * 1.06], 0.005 * S, matIron, { parent: animGroup, radialSeg: 6 });
        }

        const mx = -L.tableW * 0.24;
        const mz = L.tableD * 0.13;
        const tankard = markNamedPart(makeMesh('tavern_ale_tankard', makeLatheProfile([[0, 0], [0.052 * S, 0], [0.047 * S, 0.075 * S], [0.043 * S, 0.142 * S], [0, 0.142 * S]], 10), matDarkWood));
        tankard.position.set(mx, L.tableH, mz);
        const hoopBot = makeMesh('tankard_hoop_bot', makeLatheProfile([[0, 0], [0.053 * S, 0], [0.052 * S, 0.016 * S], [0, 0.016 * S]], 10), matIron);
        hoopBot.position.set(mx, L.tableH + 0.022 * S, mz);
        const hoopTop = makeMesh('tankard_hoop_top', makeLatheProfile([[0, 0], [0.046 * S, 0], [0.045 * S, 0.016 * S], [0, 0.016 * S]], 10), matIron);
        hoopTop.position.set(mx, L.tableH + 0.106 * S, mz);
        const foam = makeMesh('tankard_foam', makeSmoothBlob(0.044 * S, { wSeg: 10, hSeg: 7, amp: 0.14, freq: 3.2, scaleY: 0.42, seed: 17 }), matWax);
        foam.position.set(mx, L.tableH + 0.144 * S, mz);
        const handleGeo = makeTaperedTube([
            [mx + 0.042 * S, L.tableH + 0.118 * S, mz],
            [mx + 0.082 * S, L.tableH + 0.112 * S, mz],
            [mx + 0.086 * S, L.tableH + 0.068 * S, mz],
            [mx + 0.076 * S, L.tableH + 0.032 * S, mz],
            [mx + 0.046 * S, L.tableH + 0.028 * S, mz]
        ], 0.0085 * S, 10, 6);
        const handle = makeMesh('tankard_handle', handleGeo, matDarkWood);
        animGroup.add(tankard, hoopBot, hoopTop, foam, handle);
        handleGeo.dispose();

        const tx = L.tableW * 0.04;
        const tz = -L.tableD * 0.06;
        const trencher = makeMesh('tavern_wooden_trencher', makeLatheProfile([[0, 0], [0.112 * S, 0], [0.128 * S, 0.018 * S], [0.114 * S, 0.022 * S], [0.092 * S, 0.011 * S], [0, 0.011 * S]], 12), matWood);
        trencher.position.set(tx, L.tableH, tz);
        const cheeseGeo = makeBeveledExtrude([[0, 0], [0.092 * S, -0.026 * S], [0.082 * S, 0.056 * S]], 0.046 * S, 0.006 * S, { axis: 'y', cornerRadius: 0.008 * S });
        const cheese = makeMesh('tavern_cheese_wedge', cheeseGeo, matCheese);
        cheese.position.set(tx - 0.036 * S, L.tableH + 0.032 * S, tz - 0.012 * S);
        cheese.rotation.y = 0.45;
        animGroup.add(trencher, cheese);
        cheeseGeo.dispose();
    }

    rivetGeo.dispose();

    addSocket('tabletop_center', animGroup, [0, L.tableH, 0], [0, 0, 0], { accepts: ['prop_small', 'pickup', 'tome'] });
    addSocket('cup_slot', animGroup, [L.tableW * 0.28, L.tableH, L.tableD * 0.22], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('seat_point_1', animGroup, [-L.tableW * 0.24, 0.45 * S, L.tableD * 0.5 + 0.34 * S], [0, Math.PI, 0], { accepts: ['character_rider'] });
    addSocket('seat_point_2', animGroup, [L.tableW * 0.24, 0.45 * S, L.tableD * 0.5 + 0.34 * S], [0, Math.PI, 0], { accepts: ['character_rider'] });
    addSocket('interior_socket', drawerOff, [0, -0.02 * S, -L.drawerD * 0.45], [0, 0, 0], { accepts: ['pickup', 'prop_small'] });

    addAutoCollider(animGroup, { name: 'col_tavern_table_main', type: 'box', parentNode: animGroup, layer: 'prop' });
    addAutoCollider(drawerOff, { name: 'col_tavern_drawer', type: 'box', parentNode: drawerOff, layer: 'prop' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}