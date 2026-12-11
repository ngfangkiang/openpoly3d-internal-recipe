// Asset: card_floor_plank | Pack: platformer | OpenPoly3D V1.0 Recipe
// Modular 2.0m x 2.0m playing-card inlaid timber floor plank with underside joists, beveled card medallion, and optional brass curb rails.
// Pivot: top-center (y = 0 walkable plane) | alignMode: locked | rigClass: static_diorama

export const meta = {
    id: 'card_floor_plank',
    name: 'Card Floor Plank',
    pack: 'platformer',
    archetype: 'modular_2m_kit',
    rigClass: 'static_diorama',
    pivot: 'top-center',
    shading: 'hybrid',
    gridSnap: 2.0,
    placement: { surface: 'floor', clearanceRadius: 1.0, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_2m_snap', 'walkable_floor', 'tiling_platform'],
    sceneTags: ['card', 'floor', 'plank', 'platformer', 'modular', 'tabletop', 'wonderland'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 42, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'royal_crimson', options: ['royal_crimson', 'ivory_spade', 'emerald_club'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        plankThickness: { type: 'number', group: 'proportion', default: 0.14, min: 0.10, max: 0.20, step: 0.02 },
        plankRows: { type: 'number', group: 'structure', default: 5, min: 4, max: 6, step: 1 },
        hasEdgeRails: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: { label: 'Royal Heart Deck', values: { colorway: 'royal_crimson', accentColor: '', plankThickness: 0.14, plankRows: 5, hasEdgeRails: true, nightMode: false } },
        compact_min: { label: 'Slim Bare Plank', values: { colorway: 'ivory_spade', accentColor: '', plankThickness: 0.10, plankRows: 4, hasEdgeRails: false, nightMode: false } },
        grand_max: { label: 'Heavy Gilded Deck', values: { colorway: 'royal_crimson', accentColor: '#FFD166', plankThickness: 0.20, plankRows: 6, hasEdgeRails: true, nightMode: false } },
        night_or_state: { label: 'Luminous Spade Night', values: { colorway: 'ivory_spade', accentColor: '#00E5FF', plankThickness: 0.16, plankRows: 5, hasEdgeRails: true, nightMode: true } },
        alt_silhouette: { label: 'Emerald Club Plank', values: { colorway: 'emerald_club', accentColor: '#FF3B6B', plankThickness: 0.14, plankRows: 6, hasEdgeRails: false, nightMode: false } }
    },
    relatedAssets: ['card_guard_barrier', 'checkered_bridge_span', 'playing_card_arch_gate', 'royal_dice_bouncer'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, clampInt, pick, resolveHex, strictLayout,
        inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeCanvasDecal, mountSurfaceDecal,
        makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeFaceted,
        bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['royal_crimson', 'ivory_spade', 'emerald_club'], 'royal_crimson');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const plankThickness = clamp(options.plankThickness, 0.10, 0.20, 0.14);
    const plankRows = clampInt(options.plankRows, 4, 6, 5);
    const hasEdgeRails = options.hasEdgeRails !== undefined ? Boolean(options.hasEdgeRails) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, plankThickness, plankRows, hasEdgeRails, nightMode });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: 'modular_2m_kit', sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        royal_crimson: {
            wood: '#9C6B3F', woodDark: '#6B4424', cardBg: '#FFF6E5',
            suit: '#C93B4B', brass: '#D4A24C', iron: '#3A414A',
            gem: '#FF3B6B', rank: 'A', suitKind: 'heart'
        },
        ivory_spade: {
            wood: '#8A674A', woodDark: '#593F2B', cardBg: '#F4F2EC',
            suit: '#262C36', brass: '#C9A85C', iron: '#2E343D',
            gem: '#00E5FF', rank: 'K', suitKind: 'spade'
        },
        emerald_club: {
            wood: '#7E5E3B', woodDark: '#4F3922', cardBg: '#F7F3E3',
            suit: '#2E7D4F', brass: '#D6AC52', iron: '#343C42',
            gem: '#FF9E2C', rank: 'Q', suitKind: 'club'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.royal_crimson;
    const gemHex = resolveHex(accentColor, pal.gem);
    const smoothVal = clamp(roleProfile.smoothness, 2.2, 2.6, 2.4);

    const L = strictLayout({
        tileW: 2.0,
        tileD: 2.0,
        plankH: plankThickness * 0.48,
        slabH: plankThickness * 0.64,
        joistH: plankThickness * 0.44,
        plankGap: 0.010,
        cardW: 1.06,
        cardD: 1.42,
        frameH: 0.024,
        railW: 1.988,
        railH: 0.044,
        railD: 0.092,
        rRivet: 0.017,
        rGem: 0.042
    });

    const matWood = makeMat('mat_plank_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.74, metalness: 0.02,
        microKind: 'wood', weathering: roleProfile.weatheringPreset
    });
    const matWoodDark = makeMat('mat_plank_subdeck', 'wood_natural', {
        color: pal.woodDark, roughness: 0.84, metalness: 0.02,
        microKind: 'wood', weathering: roleProfile.weatheringPreset
    });
    const matCardBase = makeMat('mat_card_enamel', 'primary_surface', {
        color: pal.cardBg, roughness: 0.44, metalness: 0.04,
        surfaceFinish: 'satin'
    });
    const matBrass = makeMat('mat_card_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88
    });
    const matIron = makeMat('mat_plank_iron', 'metal_hardware', {
        color: pal.iron, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.84
    });
    const matGem = makeMat('mat_suit_gem', 'emissive_core', {
        color: gemHex, roughness: 0.12, metalness: 0.12,
        emissive: gemHex, emissiveIntensity: nightMode ? 1.55 : 0.30,
        dayEmissive: gemHex, dayEmissiveIntensity: 0.30,
        nightEmissive: gemHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    const matCardDecal = makeCanvasDecal('mat_card_face_decal', (ctx, w, h) => {
        ctx.fillStyle = pal.cardBg;
        ctx.fillRect(0, 0, w, h);

        ctx.strokeStyle = pal.brass;
        ctx.lineWidth = 14;
        ctx.strokeRect(20, 20, w - 40, h - 40);

        ctx.strokeStyle = pal.suit;
        ctx.lineWidth = 5;
        ctx.strokeRect(36, 36, w - 72, h - 72);

        const drawSuit = (cx, cy, s, color) => {
            ctx.save();
            ctx.translate(cx, cy);
            ctx.fillStyle = color;
            ctx.beginPath();
            if (pal.suitKind === 'heart') {
                ctx.moveTo(0, s * 0.72);
                ctx.bezierCurveTo(-s * 1.05, s * 0.05, -s * 0.92, -s * 0.88, 0, -s * 0.28);
                ctx.bezierCurveTo(s * 0.92, -s * 0.88, s * 1.05, s * 0.05, 0, s * 0.72);
            } else if (pal.suitKind === 'spade') {
                ctx.moveTo(0, -s * 0.78);
                ctx.bezierCurveTo(s * 0.96, -s * 0.08, s * 0.92, s * 0.65, 0, s * 0.32);
                ctx.bezierCurveTo(-s * 0.92, s * 0.65, -s * 0.96, -s * 0.08, 0, -s * 0.78);
                ctx.fill();
                ctx.beginPath();
                ctx.moveTo(0, s * 0.15);
                ctx.lineTo(s * 0.26, s * 0.76);
                ctx.lineTo(-s * 0.26, s * 0.76);
            } else {
                ctx.arc(0, -s * 0.36, s * 0.34, 0, Math.PI * 2);
                ctx.arc(-s * 0.36, s * 0.12, s * 0.34, 0, Math.PI * 2);
                ctx.arc(s * 0.36, s * 0.12, s * 0.34, 0, Math.PI * 2);
                ctx.fill();
                ctx.beginPath();
                ctx.moveTo(0, s * 0.12);
                ctx.lineTo(s * 0.24, s * 0.76);
                ctx.lineTo(-s * 0.24, s * 0.76);
            }
            ctx.closePath();
            ctx.fill();
            ctx.restore();
        };

        ctx.strokeStyle = pal.brass;
        ctx.lineWidth = 6;
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.5, w * 0.26, 0, Math.PI * 2);
        ctx.stroke();

        drawSuit(w * 0.5, h * 0.5, w * 0.18, pal.suit);

        ctx.fillStyle = pal.suit;
        ctx.font = 'bold 64px Georgia, serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(pal.rank, 82, 86, 68);
        drawSuit(82, 146, 22, pal.suit);

        ctx.save();
        ctx.translate(w - 82, h - 86);
        ctx.rotate(Math.PI);
        ctx.fillText(pal.rank, 0, 0, 68);
        drawSuit(0, 60, 22, pal.suit);
        ctx.restore();
    }, { width: 512, height: 512, roughness: 0.42, metalness: 0.04, transparent: false });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.royal_crimson;
        const g = rHex(applied.accentColor, p.gem);
        if (matByName.mat_plank_wood) matByName.mat_plank_wood.color.set(p.wood);
        if (matByName.mat_plank_subdeck) matByName.mat_plank_subdeck.color.set(p.woodDark);
        if (matByName.mat_card_enamel) matByName.mat_card_enamel.color.set(p.cardBg);
        if (matByName.mat_card_brass) matByName.mat_card_brass.color.set(p.brass);
        if (matByName.mat_plank_iron) matByName.mat_plank_iron.color.set(p.iron);
        if (matByName.mat_suit_gem) {
            matByName.mat_suit_gem.color.set(g);
            setDayEmissive(matByName.mat_suit_gem, g, 0.30);
            setNightEmissive(matByName.mat_suit_gem, g, 1.55);
        }
    });

    const subDeckH = L.slabH - L.plankH + 0.014;
    const subDeck = markNamedPart(makeMesh(
        'deck_sub_base',
        makeRoundedBox(L.tileW - 0.024, subDeckH, L.tileD - 0.024, 0.008, 1, smoothVal),
        matWoodDark
    ));
    subDeck.position.set(0, -L.slabH + subDeckH * 0.5, 0);
    animGroup.add(subDeck);

    const rowSpan = (L.tileD - L.plankGap * (plankRows - 1)) / plankRows;
    const plankGeo = makeRoundedBox(L.tileW, L.plankH, rowSpan, 0.010, {
        segments: 2, smoothness: smoothVal, flatAxes: ['x']
    });
    const rivetGeo = new THREE.CylinderGeometry(L.rRivet, L.rRivet * 1.12, 0.016, 6);

    for (let i = 0; i < plankRows; i++) {
        const zPos = -L.tileD * 0.5 + rowSpan * 0.5 + i * (rowSpan + L.plankGap);
        const plank = markNamedPart(makeMesh(`plank_row_${i + 1}`, plankGeo, i % 2 === 0 ? matWood : matWoodDark));
        plank.position.set(0, -L.plankH * 0.5, zPos);
        animGroup.add(plank);

        for (const [ri, rx] of [-0.74, 0.74].entries()) {
            const rivet = makeMesh(`plank_rivet_${i + 1}_${ri + 1}`, rivetGeo, matIron);
            rivet.position.set(rx + (rand() - 0.5) * 0.012, 0.003, zPos + (rand() - 0.5) * 0.016);
            rivet.rotation.y = rand() * Math.PI;
            animGroup.add(rivet);
        }
    }
    plankGeo.dispose();

    const joistGeo = makeRoundedBox(L.tileW - 0.04, L.joistH, 0.11, 0.010, 1, smoothVal);
    for (const [ji, jz] of [-0.66, 0.0, 0.66].entries()) {
        const joist = markNamedPart(makeMesh(`under_joist_${ji + 1}`, joistGeo, matWoodDark));
        joist.position.set(0, -L.slabH - L.joistH * 0.5 + 0.014, jz);
        animGroup.add(joist);
    }
    joistGeo.dispose();

    const braceH = L.joistH - 0.016;
    const braceGeo = makeRoundedBox(0.088, braceH, 1.32, 0.008, 1, smoothVal);
    for (const [bi, bx] of [-0.58, 0.58].entries()) {
        const brace = makeMesh(`under_brace_${bi + 1}`, braceGeo, matWood);
        brace.position.set(bx, -L.slabH - braceH * 0.5 + 0.012, 0);
        animGroup.add(brace);
    }
    braceGeo.dispose();

    const gussetGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.15, 0.018, 0.15, 0.004, 1, 2.6));
    let gIdx = 0;
    for (const gx of [-0.58, 0.58]) {
        for (const gz of [-0.66, 0.66]) {
            gIdx++;
            const gusset = makeMesh(`joist_gusset_${gIdx}`, gussetGeo, matIron);
            gusset.position.set(gx, -L.slabH - L.joistH + 0.010, gz);
            animGroup.add(gusset);
        }
    }
    gussetGeo.dispose();

    const cardFrame = markNamedPart(makeMesh(
        'card_inlay_frame',
        bakeConvexEdgeHighlight(makeRecessedPanel(L.cardW, L.frameH, L.cardD, 0.056, 0.012, 0.006, { upAxis: '+y' })),
        matBrass
    ));
    cardFrame.position.set(0, 0.000, 0);
    animGroup.add(cardFrame);

    const cardPlate = markNamedPart(makeMesh(
        'card_inlay_plate',
        makeRoundedBox(L.cardW - 0.118, 0.014, L.cardD - 0.118, 0.004, 1, smoothVal),
        matCardBase
    ));
    cardPlate.position.set(0, 0.000, 0);
    animGroup.add(cardPlate);

    mountSurfaceDecal('card_face_decal', cardPlate, matCardDecal, [L.cardW - 0.132, L.cardD - 0.132], {
        face: '+y', surfaceOffset: 0.0045, conformToSurface: 'auto', parent: animGroup
    });

    const pipPts = [[0, 0.072], [0.054, 0], [0, -0.072], [-0.054, 0]];
    const pipGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(pipPts, 0.018, 0.005, { axis: 'y', cornerRadius: 0.008 }));
    const gemGeo = makeFaceted(new THREE.OctahedronGeometry(L.rGem, 0));
    const pipCorners = [
        { tag: 'fl', x: -L.cardW * 0.5 - 0.008, z: L.cardD * 0.5 + 0.008 },
        { tag: 'br', x: L.cardW * 0.5 + 0.008, z: -L.cardD * 0.5 - 0.008 }
    ];
    for (const pc of pipCorners) {
        const pip = markNamedPart(makeMesh(`suit_pip_${pc.tag}`, pipGeo, matBrass));
        pip.position.set(pc.x, 0.004, pc.z);
        const gem = markNamedPart(makeMesh(`suit_gem_${pc.tag}`, gemGeo, matGem, false));
        gem.position.set(pc.x, 0.022, pc.z);
        gem.scale.set(1.0, 0.55, 1.0);
        animGroup.add(pip, gem);
    }
    pipGeo.dispose();
    gemGeo.dispose();

    if (hasEdgeRails) {
        const railGeo = makeRoundedBox(L.railW, L.railH, L.railD, 0.012, 2, smoothVal);
        const trimGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.railW - 0.06, 0.012, L.railD - 0.024, 0.004, 1, 2.6));
        for (const [ei, ez] of [[-1, -0.946], [1, 0.946]]) {
            const tag = ei > 0 ? 'front' : 'back';
            const rail = markNamedPart(makeMesh(`edge_rail_${tag}`, railGeo, matWoodDark));
            rail.position.set(0, L.railH * 0.5 - 0.010, ez);
            const trim = makeMesh(`edge_trim_${tag}`, trimGeo, matBrass);
            trim.position.set(0, L.railH - 0.008, ez);
            animGroup.add(rail, trim);
        }
        railGeo.dispose();
        trimGeo.dispose();

        const bracketPts = [[-0.08, -0.08], [0.08, -0.08], [0.08, -0.02], [-0.02, -0.02], [-0.02, 0.08], [-0.08, 0.08]];
        const bracketGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(bracketPts, 0.024, 0.005, { axis: 'y', cornerRadius: 0.008 }));
        const corners = [
            { tag: 'fl', x: -0.905, z: 0.905, ry: Math.PI * 0.5 },
            { tag: 'fr', x: 0.905, z: 0.905, ry: Math.PI },
            { tag: 'bl', x: -0.905, z: -0.905, ry: 0 },
            { tag: 'br', x: 0.905, z: -0.905, ry: -Math.PI * 0.5 }
        ];
        for (const c of corners) {
            const br = markNamedPart(makeMesh(`corner_bracket_${c.tag}`, bracketGeo, matBrass));
            br.position.set(c.x, L.railH - 0.004, c.z);
            br.rotation.y = c.ry;
            const cr = makeMesh(`corner_rivet_${c.tag}`, rivetGeo, matIron);
            cr.position.set(c.x, L.railH + 0.011, c.z);
            animGroup.add(br, cr);
        }
        bracketGeo.dispose();
    }
    rivetGeo.dispose();

    addSocket('snap_left', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('tile_center', animGroup, [0, 0.012, 0], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addAutoCollider(animGroup, { name: 'col_floor_plank', type: 'box', parentNode: animGroup, layer: 'architecture' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}