// Asset: arena_book_stand | Pack: museum_gallery | OpenPoly3D V1.0 Recipe
// Ceremonial gladiator arena chronicle lectern with sliding ledger drawer, hinged sloped book-rest, open illuminated tome, and optional twin side sconce lanterns.
// Archetype: ergonomic_furniture | Rig: hinge_mechanism | Pivot: bottom-center (bottom-only)

export const meta = {
    id: 'arena_book_stand',
    name: 'Arena Book Stand',
    pack: 'museum_gallery',
    archetype: 'ergonomic_furniture',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.68, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['lectern_stand', 'openable_drawer', 'hinged_lectern_lid', 'tome_display', 'surface_placement'],
    sceneTags: ['arena', 'book_stand', 'lectern', 'tome', 'pedestal', 'furniture', 'museum', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'gladiator_crimson', options: ['gladiator_crimson', 'obsidian_gold', 'imperial_ivory'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        standWidth: { type: 'number', group: 'proportion', default: 0.76, min: 0.62, max: 0.92, step: 0.06 },
        hasSideLanterns: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Gladiator Chronicle Stand',
            values: { colorway: 'gladiator_crimson', accentColor: '', standWidth: 0.76, hasSideLanterns: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Arena Lectern',
            values: { colorway: 'imperial_ivory', accentColor: '', standWidth: 0.62, hasSideLanterns: false, openAmount: 0.0, nightMode: false, scale: 0.90 }
        },
        grand_max: {
            label: 'Grand Champion Podium',
            values: { colorway: 'obsidian_gold', accentColor: '', standWidth: 0.92, hasSideLanterns: true, openAmount: 0.8, nightMode: false, scale: 1.10 }
        },
        night_or_state: {
            label: 'Torchlit Arena Vigil',
            values: { colorway: 'gladiator_crimson', accentColor: '#FF9E2C', standWidth: 0.76, hasSideLanterns: true, openAmount: 0.4, nightMode: true, scale: 1.05 }
        },
        alt_silhouette: {
            label: 'Imperial Marble Stand',
            values: { colorway: 'imperial_ivory', accentColor: '#00E5FF', standWidth: 0.80, hasSideLanterns: false, openAmount: 0.2, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['arena_champion_trophy', 'arena_banner_pillar', 'arena_weapon_rack', 'arena_herald_bench'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeGroup, mountPivotAtLocal, makeOffsetGroup, mountOnBounds,
        makeRoundedBox, makeBeveledExtrude, makeRecessedPanel, makeLatheProfile,
        makeTaperedTube, makeCurvedPatch, makeStrutBetween,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['gladiator_crimson', 'obsidian_gold', 'imperial_ivory'], 'gladiator_crimson');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const standWidth = clamp(options.standWidth, 0.62, 0.92, 0.76);
    const hasSideLanterns = options.hasSideLanterns !== undefined ? Boolean(options.hasSideLanterns) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, standWidth, hasSideLanterns, openAmount, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        gladiator_crimson: {
            stone: '#7A808A', wood: '#6A4124', woodDark: '#4D2E18', brass: '#D4A24C',
            iron: '#363C45', velvet: '#A82A3A', leather: '#5A321F', parchment: '#F3E7CC', glow: '#FF9E2C'
        },
        obsidian_gold: {
            stone: '#3D424B', wood: '#2F333B', woodDark: '#21252C', brass: '#E0B254',
            iron: '#262B33', velvet: '#2F5FA8', leather: '#3B2820', parchment: '#EFE3C6', glow: '#FFB84D'
        },
        imperial_ivory: {
            stone: '#D6D0C4', wood: '#966A42', woodDark: '#734E2E', brass: '#CFA04E',
            iron: '#48505C', velvet: '#3B7C54', leather: '#6B4226', parchment: '#FAF1DC', glow: '#00E5FF'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.gladiator_crimson;
    const glowHex = resolveHex(accentColor, pal.glow);

    const deskW = standWidth * S;
    const deskD = 0.56 * S;
    const baseW = deskW + 0.08 * S;
    const baseD = deskD + 0.08 * S;
    const plinthH = 0.11 * S;
    const collarH = 0.045 * S;
    const waistH = 0.76 * S;
    const waistThick = 0.048 * S;
    const pedBotY = plinthH + collarH - 0.010 * S;
    const pedTopY = waistH - waistThick + 0.010 * S;
    const pedH = pedTopY - pedBotY;
    const pedW = deskW * 0.78;
    const pedD = 0.42 * S;
    const housingW = deskW * 0.88;
    const housingH = 0.145 * S;
    const housingD = deskD * 0.86;
    const housingY = waistH + housingH * 0.5 - 0.008 * S;
    const drawerW = housingW - 0.095 * S;
    const drawerH = housingH - 0.042 * S;
    const drawerD = housingD * 0.74;
    const drawerStroke = 0.24 * S;
    const lecternBaseY = waistH + housingH - 0.014 * S;
    const lecternW = deskW * 0.94;
    const lecternD = deskD * 0.92;
    const slopeRad = 0.34;
    const cradleFrontH = 0.068 * S;
    const cradleRearH = cradleFrontH + lecternD * Math.tan(slopeRad);
    const lidHingeZ = -lecternD * 0.5 + 0.018 * S;
    const lidHingeY = lecternBaseY + cradleRearH + 0.008 * S;
    const lidLen = lecternD / Math.cos(slopeRad) + 0.045 * S;
    const lidThick = 0.032 * S;

    const L = strictLayout({
        S, deskW, deskD, baseW, baseD, plinthH, collarH,
        waistH, waistThick, pedBotY, pedTopY, pedH, pedW, pedD,
        housingW, housingH, housingD, housingY,
        drawerW, drawerH, drawerD, drawerStroke,
        lecternBaseY, lecternW, lecternD, slopeRad, cradleFrontH, cradleRearH,
        lidHingeZ, lidHingeY, lidLen, lidThick,
        smooth: roleProfile.smoothness || 2.4
    });

    const matStone = makeMat('mat_arena_stone', 'stone_mineral', {
        color: pal.stone, roughness: 0.88, metalness: 0.02, microKind: 'stone', weathering: 'subtle'
    });
    const matWood = makeMat('mat_arena_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.72, metalness: 0.03, microKind: 'wood', weathering: 'subtle'
    });
    const matWoodDark = makeMat('mat_arena_wood_dark', 'secondary_trim', {
        color: pal.woodDark, roughness: 0.76, metalness: 0.03, microKind: 'wood'
    });
    const matBrass = makeMat('mat_arena_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90, microKind: 'metal'
    });
    const matIron = makeMat('mat_arena_iron', 'metal_hardware', {
        color: pal.iron, roughness: 0.34, metalness: 0.52, hdrMetalness: 0.85, microKind: 'metal'
    });
    const matVelvet = makeMat('mat_arena_velvet', 'cloth_accent', {
        color: pal.velvet, roughness: 0.86, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matLeather = makeMat('mat_tome_leather', 'secondary_trim', {
        color: pal.leather, roughness: 0.68, metalness: 0.04, microKind: 'leather'
    });
    const matParchment = makeMat('mat_tome_parchment', 'primary_surface', {
        color: pal.parchment, roughness: 0.78, metalness: 0.01
    });
    const matGlass = makeMat('mat_lantern_glass', 'glass_clear', {
        color: '#CBE8F6', roughness: 0.10, metalness: 0.12, transparent: true, opacity: 0.42,
        depthWrite: false, side: THREE.FrontSide
    });
    const matGlow = makeMat('mat_arena_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.30,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.30,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.65,
        nightUseAccent: true
    });

    const decalCrestMat = makeCanvasDecal('decal_arena_crest', (ctx, w, h) => {
        ctx.fillStyle = '#261A14';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#D4A24C';
        ctx.lineWidth = w * 0.035;
        ctx.strokeRect(w * 0.05, h * 0.06, w * 0.90, h * 0.88);
        ctx.strokeStyle = '#F2CF7E';
        ctx.lineWidth = w * 0.012;
        ctx.strokeRect(w * 0.10, h * 0.12, w * 0.80, h * 0.76);
        ctx.strokeStyle = '#E6B85C';
        ctx.lineWidth = w * 0.028;
        ctx.beginPath();
        ctx.moveTo(w * 0.32, h * 0.68); ctx.lineTo(w * 0.68, h * 0.24);
        ctx.moveTo(w * 0.68, h * 0.68); ctx.lineTo(w * 0.32, h * 0.24);
        ctx.stroke();
        ctx.fillStyle = '#C93B4B';
        ctx.beginPath();
        ctx.moveTo(w * 0.50, h * 0.26);
        ctx.lineTo(w * 0.62, h * 0.36);
        ctx.lineTo(w * 0.59, h * 0.58);
        ctx.lineTo(w * 0.50, h * 0.67);
        ctx.lineTo(w * 0.41, h * 0.58);
        ctx.lineTo(w * 0.38, h * 0.36);
        ctx.closePath();
        ctx.fill();
        ctx.strokeStyle = '#F2CF7E';
        ctx.lineWidth = w * 0.016;
        ctx.stroke();
        ctx.fillStyle = '#FFF2D6';
        ctx.font = `bold ${Math.round(h * 0.13)}px Georgia, serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('ARENA CHRONICLE', w * 0.5, h * 0.80, w * 0.76);
    }, { width: 512, height: 384, roughness: 0.32, metalness: 0.40, transparent: false });

    const decalPageLeftMat = makeCanvasDecal('decal_tome_page_l', (ctx, w, h) => {
        ctx.fillStyle = '#F5E9CE';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#8C5B32';
        ctx.lineWidth = w * 0.022;
        ctx.strokeRect(w * 0.07, h * 0.06, w * 0.86, h * 0.88);
        ctx.fillStyle = '#A82A3A';
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.28, w * 0.16, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#D4A24C';
        ctx.lineWidth = w * 0.02;
        ctx.stroke();
        ctx.fillStyle = '#FFF4DC';
        ctx.font = `bold ${Math.round(h * 0.09)}px Georgia, serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('IV', w * 0.5, h * 0.28, w * 0.24);
        ctx.fillStyle = '#3C281B';
        ctx.font = `bold ${Math.round(h * 0.065)}px Georgia, serif`;
        ctx.fillText('CHAMPION ROSTER', w * 0.5, h * 0.52, w * 0.74);
        ctx.fillStyle = '#5C4230';
        for (let i = 0; i < 6; i++) {
            const ly = h * (0.60 + i * 0.052);
            ctx.fillRect(w * 0.16, ly, w * (i % 2 === 0 ? 0.68 : 0.54), h * 0.018);
        }
    }, { width: 512, height: 512, roughness: 0.82, metalness: 0.02, transparent: false });

    const decalPageRightMat = makeCanvasDecal('decal_tome_page_r', (ctx, w, h) => {
        ctx.fillStyle = '#F5E9CE';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#8C5B32';
        ctx.lineWidth = w * 0.022;
        ctx.strokeRect(w * 0.07, h * 0.06, w * 0.86, h * 0.88);
        ctx.fillStyle = '#3C281B';
        ctx.font = `bold ${Math.round(h * 0.068)}px Georgia, serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('TOURNAMENT BRACKET', w * 0.5, h * 0.15, w * 0.76);
        ctx.strokeStyle = '#5A3A22';
        ctx.lineWidth = w * 0.016;
        ctx.beginPath();
        ctx.moveTo(w * 0.16, h * 0.26); ctx.lineTo(w * 0.36, h * 0.26); ctx.lineTo(w * 0.36, h * 0.40); ctx.lineTo(w * 0.16, h * 0.40);
        ctx.moveTo(w * 0.36, h * 0.33); ctx.lineTo(w * 0.62, h * 0.33);
        ctx.moveTo(w * 0.16, h * 0.50); ctx.lineTo(w * 0.36, h * 0.50); ctx.lineTo(w * 0.36, h * 0.64); ctx.lineTo(w * 0.16, h * 0.64);
        ctx.moveTo(w * 0.36, h * 0.57); ctx.lineTo(w * 0.62, h * 0.57);
        ctx.moveTo(w * 0.62, h * 0.33); ctx.lineTo(w * 0.62, h * 0.57);
        ctx.moveTo(w * 0.62, h * 0.45); ctx.lineTo(w * 0.84, h * 0.45);
        ctx.stroke();
        ctx.fillStyle = '#B82B3B';
        ctx.beginPath();
        ctx.arc(w * 0.74, h * 0.78, w * 0.085, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#5C4230';
        for (let i = 0; i < 3; i++) {
            ctx.fillRect(w * 0.16, h * (0.72 + i * 0.055), w * 0.42, h * 0.018);
        }
    }, { width: 512, height: 512, roughness: 0.82, metalness: 0.02, transparent: false });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.gladiator_crimson;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_arena_stone) matByName.mat_arena_stone.color.set(p.stone);
        if (matByName.mat_arena_wood) matByName.mat_arena_wood.color.set(p.wood);
        if (matByName.mat_arena_wood_dark) matByName.mat_arena_wood_dark.color.set(p.woodDark);
        if (matByName.mat_arena_brass) matByName.mat_arena_brass.color.set(p.brass);
        if (matByName.mat_arena_iron) matByName.mat_arena_iron.color.set(p.iron);
        if (matByName.mat_arena_velvet) matByName.mat_arena_velvet.color.set(p.velvet);
        if (matByName.mat_tome_leather) matByName.mat_tome_leather.color.set(p.leather);
        if (matByName.mat_tome_parchment) matByName.mat_tome_parchment.color.set(p.parchment);
        if (matByName.mat_arena_glow) {
            matByName.mat_arena_glow.color.set(g);
            setDayEmissive(matByName.mat_arena_glow, g, 0.30);
            setNightEmissive(matByName.mat_arena_glow, g, 1.65);
        }
    });

    // 1. Tiered Arena Plinth Base & Corner Brass Feet
    const basePlinth = markNamedPart(makeMesh(
        'stand_base_plinth',
        bakeConvexEdgeHighlight(makeRoundedBox(L.baseW, L.plinthH, L.baseD, 0.024 * S, 2, L.smooth)),
        matStone
    ));
    basePlinth.position.set(0, L.plinthH * 0.5, 0);
    animGroup.add(basePlinth);

    const baseCollar = markNamedPart(makeMesh(
        'stand_base_collar',
        bakeConvexEdgeHighlight(makeRoundedBox(L.baseW - 0.06 * S, L.collarH, L.baseD - 0.06 * S, 0.014 * S, 2, L.smooth)),
        matBrass
    ));
    baseCollar.position.set(0, L.plinthH + L.collarH * 0.5 - 0.008 * S, 0);
    animGroup.add(baseCollar);

    const footGeo = makeLatheProfile([
        [0, 0], [0.040 * S, 0], [0.044 * S, 0.018 * S],
        [0.034 * S, 0.045 * S], [0.028 * S, 0.075 * S], [0, 0.075 * S]
    ], 10);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
            const foot = makeMesh(`stand_foot_${tag}`, footGeo, matBrass);
            foot.position.set(sx * (L.baseW * 0.5 - 0.042 * S), 0, sz * (L.baseD * 0.5 - 0.042 * S));
            animGroup.add(foot);
        }
    }
    footGeo.dispose();

    // 2. Central Pedestal, Fluted Corner Columns & 4-Sided Wainscoting
    const pedCore = markNamedPart(makeMesh(
        'stand_pedestal_core',
        makeRoundedBox(L.pedW, L.pedH, L.pedD, 0.016 * S, 2, L.smooth, 0.94),
        matWood
    ));
    pedCore.position.set(0, L.pedBotY + L.pedH * 0.5, 0);
    animGroup.add(pedCore);

    const colLen = L.pedH + 0.016 * S;
    const colGeo = makeLatheProfile([
        [0, 0], [0.036 * S, 0], [0.038 * S, 0.032 * S],
        [0.025 * S, 0.055 * S], [0.023 * S, colLen * 0.50], [0.026 * S, colLen - 0.055 * S],
        [0.038 * S, colLen - 0.032 * S], [0.036 * S, colLen], [0, colLen]
    ], 12);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
            const col = markNamedPart(makeMesh(`stand_column_${tag}`, colGeo, matStone));
            col.position.set(sx * (L.pedW * 0.5 + 0.008 * S), L.pedBotY - 0.008 * S, sz * (L.pedD * 0.5 + 0.008 * S));
            animGroup.add(col);
        }
    }
    colGeo.dispose();

    const frontWainscot = markNamedPart(makeMesh(
        'stand_front_wainscot',
        makeRecessedPanel(L.pedW * 0.78, L.pedH * 0.78, 0.036 * S, 0.032 * S, 0.018 * S, 0.007 * S, { upAxis: '+z' }),
        matWoodDark
    ));
    frontWainscot.position.set(0, L.pedBotY + L.pedH * 0.5, L.pedD * 0.5 + 0.008 * S);
    animGroup.add(frontWainscot);

    const plaqueW = L.pedW * 0.56;
    const plaqueH = L.pedH * 0.34;
    const plaqueFrame = markNamedPart(makeMesh(
        'stand_front_plaque',
        bakeConvexEdgeHighlight(makeRoundedBox(plaqueW, plaqueH, 0.020 * S, 0.007 * S, 2, 2.5)),
        matBrass
    ));
    mountOnBounds(plaqueFrame, frontWainscot, '+z', 0.002 * S, [0, 0.04 * S, 0], animGroup);
    mountSurfaceDecal('decal_arena_crest_face', plaqueFrame, decalCrestMat, [plaqueW * 0.86, plaqueH * 0.82], {
        face: '+z', surfaceOffset: 0.0045, conformToSurface: 'auto'
    });

    const rivetGeo = makeLatheProfile([[0, 0], [0.011 * S, 0], [0.009 * S, 0.008 * S], [0, 0.010 * S]], 8);
    for (const sx of [-1, 1]) {
        for (const sy of [-1, 1]) {
            const riv = makeMesh(`plaque_rivet_${sx > 0 ? 'l' : 'r'}_${sy > 0 ? 't' : 'b'}`, rivetGeo, matIron);
            riv.rotation.x = Math.PI * 0.5;
            riv.position.set(
                sx * (plaqueW * 0.44),
                plaqueFrame.position.y + sy * (plaqueH * 0.40),
                plaqueFrame.position.z + 0.010 * S
            );
            animGroup.add(riv);
        }
    }

    const sideRingPts = [];
    const ringSegs = 12;
    const rSideRing = 0.042 * S;
    for (let i = 0; i <= ringSegs; i++) {
        const a = (i / ringSegs) * Math.PI * 2;
        sideRingPts.push([0, Math.sin(a) * rSideRing, Math.cos(a) * rSideRing]);
    }
    const sideRingGeo = makeTaperedTube(sideRingPts, 0.0085 * S, 16, 8, { closed: true });
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const sidePanel = makeMesh(
            `stand_side_panel_${tag}`,
            makeRecessedPanel(0.032 * S, L.pedH * 0.72, L.pedD * 0.68, 0.026 * S, 0.016 * S, 0.006 * S, { upAxis: sgn > 0 ? '+x' : '-x' }),
            matWoodDark
        );
        sidePanel.position.set(sgn * (L.pedW * 0.5 + 0.006 * S), L.pedBotY + L.pedH * 0.5, 0);
        const boss = makeMesh(`stand_side_boss_${tag}`, makeRoundedBox(0.018 * S, 0.054 * S, 0.054 * S, 0.007 * S, 1, 2.5), matBrass);
        boss.position.set(sgn * (L.pedW * 0.5 + 0.022 * S), L.pedBotY + L.pedH * 0.54, 0);
        const ring = makeMesh(`stand_side_ring_${tag}`, sideRingGeo, matIron);
        ring.position.set(sgn * (L.pedW * 0.5 + 0.034 * S), L.pedBotY + L.pedH * 0.50, 0);
        ring.rotation.z = sgn * 0.14;
        animGroup.add(sidePanel, boss, ring);
    }
    sideRingGeo.dispose();

    // Rear Service Panel & Louvers (BACK 3/4 Polish)
    const rearPanel = markNamedPart(makeMesh(
        'stand_rear_panel',
        makeRecessedPanel(L.pedW * 0.78, L.pedH * 0.78, 0.036 * S, 0.032 * S, 0.018 * S, 0.007 * S, { upAxis: '-z' }),
        matWoodDark
    ));
    rearPanel.position.set(0, L.pedBotY + L.pedH * 0.5, -(L.pedD * 0.5 + 0.008 * S));
    animGroup.add(rearPanel);

    for (let i = 0; i < 3; i++) {
        const louver = makeMesh(`stand_rear_louver_${i + 1}`, makeRoundedBox(L.pedW * 0.48, 0.022 * S, 0.016 * S, 0.004 * S, 1, 2.5), matBrass);
        louver.position.set(0, L.pedBotY + L.pedH * (0.34 + i * 0.11), -(L.pedD * 0.5 + 0.022 * S));
        louver.rotation.x = 0.28;
        animGroup.add(louver);
    }
    const rearLockPlate = makeMesh('stand_rear_lock_plate', bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.088 * S, 0.016 * S, 0.005 * S, 1, 2.5)), matIron);
    rearLockPlate.position.set(0, L.pedBotY + L.pedH * 0.72, -(L.pedD * 0.5 + 0.022 * S));
    animGroup.add(rearLockPlate);

    // 3. Waist Cornice Ledge & Recessed Ledger Drawer Housing
    const waistLedge = markNamedPart(makeMesh(
        'stand_waist_ledge',
        bakeConvexEdgeHighlight(makeRoundedBox(L.deskW, L.waistThick, L.deskD, 0.016 * S, 2, L.smooth)),
        matWood
    ));
    waistLedge.position.set(0, L.waistH - L.waistThick * 0.5, 0);
    animGroup.add(waistLedge);

    const waistTrimBand = makeMesh(
        'stand_waist_brass_band',
        makeRoundedBox(L.deskW - 0.03 * S, 0.016 * S, L.deskD - 0.03 * S, 0.006 * S, 1, 2.5),
        matBrass
    );
    waistTrimBand.position.set(0, L.waistH - L.waistThick - 0.004 * S, 0);
    animGroup.add(waistTrimBand);

    const drawerHousing = markNamedPart(makeMesh(
        'stand_drawer_housing',
        makeRecessedPanel(L.housingW, L.housingH, L.housingD, 0.034 * S, L.housingD * 0.78, 0.008 * S, { upAxis: '+z' }),
        matWood
    ));
    drawerHousing.position.set(0, L.housingY, 0);
    animGroup.add(drawerHousing);

    // Articulated Sliding Ledger Drawer (prismatic_slide)
    const drawerPivot = markNamedPart(mountPivotAtLocal(
        'drawer_ledger_pivot',
        animGroup,
        [0, L.housingY, L.housingD * 0.5 - 0.012 * S],
        {
            role: 'drawer_slide', kind: 'prismatic_slide', axes: ['z'],
            limitsMeters: { z: [0, L.drawerStroke] }, defaultOpenRatio: openAmount
        }
    ));
    const drawerOff = makeOffsetGroup(drawerPivot, 'drawer_slide_offset', { rot: [0, 0, 0], pos: [0, 0, openAmount * L.drawerStroke] });

    const drawerBox = markNamedPart(makeMesh(
        'drawer_ledger_box',
        makeRecessedPanel(L.drawerW, L.drawerH, L.drawerD, 0.018 * S, L.drawerH * 0.76, 0.005 * S, { upAxis: '+y' }),
        matWoodDark
    ));
    drawerBox.position.set(0, 0, -L.drawerD * 0.5);

    const drawerFront = makeMesh(
        'drawer_ledger_front',
        bakeConvexEdgeHighlight(makeRoundedBox(L.drawerW + 0.022 * S, L.drawerH + 0.014 * S, 0.024 * S, 0.007 * S, 2, 2.5)),
        matWood
    );
    drawerFront.position.set(0, 0, 0.006 * S);

    const drawerPull = makeMesh(
        'drawer_ledger_pull',
        bakeConvexEdgeHighlight(makeRoundedBox(0.115 * S, 0.022 * S, 0.024 * S, 0.006 * S, 1, 2.5)),
        matBrass
    );
    drawerPull.position.set(0, 0, 0.026 * S);

    // Rolled Arena Match Scroll inside Drawer
    const scrollLen = L.drawerW * 0.58;
    const scrollGeo = makeLatheProfile([
        [0, -scrollLen * 0.5], [0.022 * S, -scrollLen * 0.5],
        [0.024 * S, 0], [0.022 * S, scrollLen * 0.5], [0, scrollLen * 0.5]
    ], 10);
    const scrollBody = makeMesh('drawer_scroll_body', scrollGeo, matParchment);
    scrollBody.rotation.set(0, (rand() - 0.5) * 0.08, Math.PI * 0.5);
    scrollBody.position.set(-0.02 * S, -L.drawerH * 0.14, -L.drawerD * 0.46);
    const scrollTie = makeMesh('drawer_scroll_tie', makeRoundedBox(0.024 * S, 0.052 * S, 0.052 * S, 0.008 * S, 1, 2.5), matVelvet);
    scrollTie.position.copy(scrollBody.position);
    drawerOff.add(drawerBox, drawerFront, drawerPull, scrollBody, scrollTie);
    scrollGeo.dispose();

    // 4. Sloped Lectern Cradle & Hinged Reading Lid (lid_pivot)
    const halfLD = L.lecternD * 0.5;
    const cradlePts = [
        [-halfLD, 0],
        [halfLD, 0],
        [halfLD, L.cradleFrontH],
        [-halfLD, L.cradleRearH]
    ];
    const lecternCradle = markNamedPart(makeMesh(
        'stand_lectern_cradle',
        bakeConvexEdgeHighlight(makeBeveledExtrude(cradlePts, L.lecternW, 0.009 * S, { axis: 'x', cornerRadius: 0.008 * S })),
        matWood
    ));
    lecternCradle.position.set(0, L.lecternBaseY, 0);
    animGroup.add(lecternCradle);

    // Recessed velvet compartment under the hinged lid
    const wellSlopeMidY = L.lecternBaseY + (L.cradleFrontH + L.cradleRearH) * 0.5 - 0.016 * S;
    const lecternWell = makeMesh(
        'stand_lectern_well',
        makeRecessedPanel(L.lecternW - 0.09 * S, 0.044 * S, L.lidLen - 0.12 * S, 0.024 * S, 0.032 * S, 0.005 * S, { upAxis: '+y' }),
        matVelvet
    );
    lecternWell.position.set(0, wellSlopeMidY, 0);
    lecternWell.rotation.x = L.slopeRad;
    animGroup.add(lecternWell);

    // Rear Brass Strap Hinges
    const hingeBarrelGeo = makeLatheProfile([[0, -0.045 * S], [0.013 * S, -0.045 * S], [0.013 * S, 0.045 * S], [0, 0.045 * S]], 8);
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const hBarrel = makeMesh(`lectern_hinge_${tag}`, hingeBarrelGeo, matBrass);
        hBarrel.rotation.z = Math.PI * 0.5;
        hBarrel.position.set(sgn * (L.lecternW * 0.30), L.lidHingeY, L.lidHingeZ);
        animGroup.add(hBarrel);
    }
    hingeBarrelGeo.dispose();

    const lidPivot = markNamedPart(mountPivotAtLocal(
        'lid_pivot',
        animGroup,
        [0, L.lidHingeY, L.lidHingeZ],
        {
            role: 'lectern_lid', kind: 'rigid_pivot', order: 'XYZ', axes: ['x'],
            limitsDeg: { x: [-55, 0] }, defaultOpenRatio: openAmount
        }
    ));
    const lidOff = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 0.42, 0, 0], pos: [0, 0, 0] });

    const slopeFrame = makeGroup('lectern_slope_frame');
    slopeFrame.rotation.x = L.slopeRad;
    lidOff.add(slopeFrame);

    const lidW = L.lecternW + 0.06 * S;
    const lidCenterZ = L.lidLen * 0.5 - 0.018 * S;
    const lidDeck = markNamedPart(makeMesh(
        'lectern_lid_deck',
        bakeConvexEdgeHighlight(makeRoundedBox(lidW, L.lidThick, L.lidLen, 0.012 * S, 2, L.smooth)),
        matWood
    ));
    lidDeck.position.set(0, L.lidThick * 0.5, lidCenterZ);

    const velvetPad = makeMesh(
        'lectern_velvet_pad',
        makeRoundedBox(lidW - 0.09 * S, 0.012 * S, L.lidLen - 0.09 * S, 0.005 * S, 1, 2.5),
        matVelvet
    );
    velvetPad.position.set(0, L.lidThick + 0.004 * S, lidCenterZ);

    const bookLip = markNamedPart(makeMesh(
        'lectern_book_lip',
        bakeConvexEdgeHighlight(makeRoundedBox(lidW - 0.03 * S, 0.038 * S, 0.030 * S, 0.009 * S, 2, 2.5)),
        matWoodDark
    ));
    bookLip.position.set(0, L.lidThick + 0.018 * S, L.lidLen - 0.036 * S);

    const bookLipRail = makeMesh(
        'lectern_book_lip_rail',
        makeRoundedBox(lidW - 0.08 * S, 0.014 * S, 0.016 * S, 0.005 * S, 1, 2.5),
        matBrass
    );
    bookLipRail.position.set(0, L.lidThick + 0.037 * S, L.lidLen - 0.036 * S);
    slopeFrame.add(lidDeck, velvetPad, bookLip, bookLipRail);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const cap = makeMesh(`lectern_lip_cap_${tag}`, makeRoundedBox(0.034 * S, 0.044 * S, 0.036 * S, 0.008 * S, 1, 2.5), matBrass);
        cap.position.set(sgn * (lidW * 0.5 - 0.024 * S), L.lidThick + 0.020 * S, L.lidLen - 0.036 * S);
        slopeFrame.add(cap);
    }

    // 5. Open Illuminated Arena Chronicle Tome on the Lectern Desk
    const tomeBaseY = L.lidThick + 0.010 * S;
    const tomeZ = lidCenterZ + 0.012 * S;
    const pageW = Math.min(lidW * 0.37, 0.27 * S);
    const pageD = Math.min(L.lidLen * 0.62, 0.34 * S);
    const pageThick = 0.032 * S;

    const tomeSpine = markNamedPart(makeMesh(
        'tome_leather_spine',
        makeRoundedBox(0.048 * S, 0.030 * S, pageD + 0.034 * S, 0.012 * S, 2, 2.3),
        matLeather
    ));
    tomeSpine.position.set(0, tomeBaseY + 0.013 * S, tomeZ);
    slopeFrame.add(tomeSpine);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const wingTilt = -sgn * 0.065;
        const cover = markNamedPart(makeMesh(
            `tome_cover_${tag}`,
            bakeConvexEdgeHighlight(makeRoundedBox(pageW + 0.024 * S, 0.016 * S, pageD + 0.032 * S, 0.006 * S, 2, 2.5)),
            matLeather
        ));
        cover.position.set(sgn * (pageW * 0.5 + 0.018 * S), tomeBaseY + 0.012 * S, tomeZ);
        cover.rotation.z = wingTilt;

        const pages = markNamedPart(makeMesh(
            `tome_pages_${tag}`,
            makeRoundedBox(pageW, pageThick, pageD, 0.006 * S, 2, 2.4),
            matParchment
        ));
        pages.position.set(sgn * (pageW * 0.5 + 0.014 * S), tomeBaseY + 0.034 * S, tomeZ);
        pages.rotation.z = wingTilt;

        const topSheet = makeMesh(
            `tome_top_sheet_${tag}`,
            makeCurvedPatch(pageW * 0.94, pageD * 0.94, 0.004 * S, 0.14, 0.0, { segX: 6, segY: 2 }),
            matParchment
        );
        topSheet.rotation.set(-Math.PI * 0.5, 0, wingTilt);
        topSheet.position.set(sgn * (pageW * 0.5 + 0.014 * S), tomeBaseY + 0.052 * S, tomeZ);

        slopeFrame.add(cover, pages, topSheet);

        mountSurfaceDecal(
            `decal_tome_page_${tag}_face`,
            pages,
            sgn > 0 ? decalPageLeftMat : decalPageRightMat,
            [pageW * 0.88, pageD * 0.88],
            { face: '+y', surfaceOffset: 0.0055, conformToSurface: 'auto' }
        );

        for (const sz of [-1, 1]) {
            const boss = makeMesh(`tome_boss_${tag}_${sz > 0 ? 'f' : 'b'}`, makeRoundedBox(0.032 * S, 0.020 * S, 0.032 * S, 0.005 * S, 1, 2.5), matBrass);
            boss.position.set(
                sgn * (pageW + 0.016 * S),
                tomeBaseY + 0.018 * S,
                tomeZ + sz * (pageD * 0.5 + 0.002 * S)
            );
            slopeFrame.add(boss);
        }
    }

    // Asymmetric Focal Accent: Silk Ribbon Bookmark & Wax Seal Medallion
    const ribbonPts = [
        [-0.015 * S, tomeBaseY + 0.050 * S, tomeZ + 0.02 * S],
        [-0.045 * S, tomeBaseY + 0.054 * S, tomeZ + pageD * 0.28],
        [-0.068 * S, tomeBaseY + 0.044 * S, tomeZ + pageD * 0.52],
        [-0.082 * S, tomeBaseY + 0.018 * S, tomeZ + pageD * 0.62]
    ];
    const ribbonBookmark = markNamedPart(makeMesh(
        'tome_ribbon_bookmark',
        makeTaperedTube(ribbonPts, [0.009 * S, 0.012 * S, 0.014 * S, 0.016 * S], 12, 6, { profile: 'ribbon', aspect: 0.25, normalHint: [0, 1, 0] }),
        matVelvet
    ));
    const ribbonTassel = makeMesh('tome_ribbon_tassel', makeRoundedBox(0.022 * S, 0.010 * S, 0.028 * S, 0.004 * S, 1, 2.5), matBrass);
    ribbonTassel.position.set(-0.082 * S, tomeBaseY + 0.016 * S, tomeZ + pageD * 0.63);
    slopeFrame.add(ribbonBookmark, ribbonTassel);

    // 6. Optional Twin Arena Side Sconce Lanterns (Structure Knob)
    if (hasSideLanterns) {
        const cupGeo = makeLatheProfile([
            [0, 0], [0.020 * S, 0], [0.046 * S, 0.028 * S],
            [0.052 * S, 0.040 * S], [0.040 * S, 0.042 * S], [0, 0.032 * S]
        ], 10);
        const capGeo = makeLatheProfile([
            [0, 0], [0.058 * S, 0], [0.048 * S, 0.022 * S],
            [0.022 * S, 0.052 * S], [0.012 * S, 0.078 * S], [0, 0.086 * S]
        ], 10);
        const glassGeo = makeLatheProfile([
            [0, 0], [0.036 * S, 0], [0.042 * S, 0.055 * S],
            [0.038 * S, 0.110 * S], [0, 0.110 * S]
        ], 8);
        const emberGeo = makeLatheProfile([
            [0, 0], [0.018 * S, 0.014 * S], [0.022 * S, 0.042 * S],
            [0.010 * S, 0.072 * S], [0, 0.084 * S]
        ], 8);

        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const anchorX = sgn * (L.housingW * 0.5 - 0.010 * S);
            const lanX = sgn * (L.deskW * 0.5 + 0.105 * S);
            const lanBaseY = L.waistH + 0.13 * S;
            const lanZ = -0.04 * S;

            const bracketPts = [
                [anchorX, L.housingY - 0.01 * S, lanZ],
                [sgn * (L.deskW * 0.5 + 0.04 * S), L.housingY - 0.02 * S, lanZ],
                [lanX, L.housingY + 0.03 * S, lanZ],
                [lanX, lanBaseY + 0.015 * S, lanZ]
            ];
            const bracket = markNamedPart(makeMesh(
                `lantern_bracket_${tag}`,
                makeTaperedTube(bracketPts, [0.014 * S, 0.012 * S, 0.011 * S, 0.010 * S], 12, 8),
                matIron
            ));
            const mountPlate = makeMesh(`lantern_plate_${tag}`, makeRoundedBox(0.020 * S, 0.072 * S, 0.068 * S, 0.005 * S, 1, 2.5), matBrass);
            mountPlate.position.set(sgn * (L.housingW * 0.5 + 0.004 * S), L.housingY - 0.01 * S, lanZ);

            const cup = makeMesh(`lantern_cup_${tag}`, cupGeo, matBrass);
            cup.position.set(lanX, lanBaseY, lanZ);

            const ember = makeMesh(`lantern_ember_${tag}`, emberGeo, matGlow, false);
            ember.position.set(lanX, lanBaseY + 0.036 * S, lanZ);

            const glass = makeMesh(`lantern_glass_${tag}`, glassGeo, matGlass, false);
            glass.position.set(lanX, lanBaseY + 0.034 * S, lanZ);

            const cap = makeMesh(`lantern_cap_${tag}`, capGeo, matBrass);
            cap.position.set(lanX, lanBaseY + 0.140 * S, lanZ);

            animGroup.add(bracket, mountPlate, cup, ember, glass, cap);

            for (let k = 0; k < 4; k++) {
                const ang = (k / 4) * Math.PI * 2 + Math.PI * 0.25;
                const rx = lanX + Math.cos(ang) * 0.044 * S;
                const rz = lanZ + Math.sin(ang) * 0.044 * S;
                makeStrutBetween(
                    `lantern_rib_${tag}_${k + 1}`,
                    [rx, lanBaseY + 0.034 * S, rz],
                    [rx, lanBaseY + 0.146 * S, rz],
                    0.0045 * S,
                    matIron,
                    { parent: animGroup, embed: 0.006 * S, radialSeg: 6 }
                );
            }
        }
        cupGeo.dispose();
        capGeo.dispose();
        glassGeo.dispose();
        emberGeo.dispose();
    }
    rivetGeo.dispose();

    // 7. Standard Sockets & Analytical Colliders
    addSocket('tabletop_center', animGroup, [0, L.waistH, L.deskD * 0.36], [0, 0, 0], {
        accepts: ['prop_small', 'pickup']
    });
    addSocket('top_stack', slopeFrame, [0, tomeBaseY + 0.045 * S, tomeZ], [0, 0, 0], {
        accepts: ['tome', 'prop_small', 'pickup']
    });
    addSocket('interior_socket', drawerOff, [0, -0.015 * S, -L.drawerD * 0.44], [0, 0, 0], {
        accepts: ['pickup', 'prop_small', 'tome']
    });
    addSocket('slot_1', animGroup, [0, L.plinthH + L.collarH, L.baseD * 0.42], [0, 0, 0], {
        accepts: ['prop_small', 'pickup', 'vfx_status']
    });

    addAutoCollider([basePlinth, pedCore, waistLedge, drawerHousing], {
        name: 'col_stand_pedestal', type: 'box', parentNode: animGroup, layer: 'prop'
    });
    addAutoCollider([lecternCradle, lidDeck], {
        name: 'col_stand_lectern_top', type: 'box', parentNode: animGroup, layer: 'prop'
    });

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