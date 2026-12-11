// Asset: arcane_grimoire | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Archetype: loot_pickup (#6) | Rig: handheld_showcase (+ lid_pivot, core_pivot, ring_1_pivot, tassel_1..3_bone)
// Vinyl Chibi arcane spellbook with hinged cover, faceted crystal medallion, illuminated pages & skinned silk bookmark.

export const meta = {
    id: 'arcane_grimoire',
    name: 'Arcane Spellbook Grimoire',
    pack: 'loot_pack',
    archetype: 'loot_pickup',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.30, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['collectible_pickup', 'arcane_tome', 'openable_cover'],
    sceneTags: ['grimoire', 'spellbook', 'tome', 'magic', 'loot', 'pickup', 'mage', 'fantasy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
    parameters: {
        rarity: { type: 'select', group: 'style', default: 'epic', options: ['rare', 'epic', 'legendary'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        tomeThickness: { type: 'number', group: 'proportion', default: 0.11, min: 0.07, max: 0.16, step: 0.01 },
        hasLockClaspAndRibbon: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.18, min: 0.0, max: 0.65, step: 0.05 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Arcane Grimoire', values: { rarity: 'epic', accentColor: '', tomeThickness: 0.11, hasLockClaspAndRibbon: true, openAmount: 0.18, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Pocket Spellbook', values: { rarity: 'rare', accentColor: '', tomeThickness: 0.07, hasLockClaspAndRibbon: false, openAmount: 0.0, nightMode: false, scale: 0.80 } },
        grand_max: { label: 'Grand Archmage Codex', values: { rarity: 'legendary', accentColor: '', tomeThickness: 0.16, hasLockClaspAndRibbon: true, openAmount: 0.35, nightMode: false, scale: 1.22 } },
        night_or_state: { label: 'Awakened Astral Tome', values: { rarity: 'epic', accentColor: '#00E5FF', tomeThickness: 0.12, hasLockClaspAndRibbon: true, openAmount: 0.48, nightMode: true, scale: 1.05 } },
        alt_silhouette: { label: 'Unbound Crimson Compendium', values: { rarity: 'legendary', accentColor: '#FF3B6B', tomeThickness: 0.09, hasLockClaspAndRibbon: false, openAmount: 0.55, nightMode: false, scale: 0.95 } }
    },
    relatedAssets: ['golden_elixir_flask', 'stylized_treasure_chest', 'golden_arcane_vortex_rune', 'golden_vinyl_mage'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeRoundedBox, makeLatheProfile, makeTaperedTube,
        makeBeveledExtrude, makeFaceted, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, makeOffsetGroup, mountPivotAtLocal,
        registerJoint, makeSkinnedTube, registerStyleUpdater, markNamedPart,
        inferPropVfxRoleProfile, addSocket, addAutoCollider, animGroup,
        setAppliedOptions, finalizeAsset
    } = K;

    const rarity = pick(options.rarity, ['rare', 'epic', 'legendary'], 'epic');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const tomeThickness = clamp(options.tomeThickness, 0.07, 0.16, 0.11);
    const hasLockClaspAndRibbon = options.hasLockClaspAndRibbon !== undefined ? Boolean(options.hasLockClaspAndRibbon) : true;
    const openAmount = clamp(options.openAmount, 0.0, 0.65, 0.18);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.25, 1.0);

    setAppliedOptions({ rarity, accentColor, tomeThickness, hasLockClaspAndRibbon, openAmount, nightMode, scale: S });

    const roleProfile = inferPropVfxRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, rarity
    });

    const PALETTES = {
        rare: { leather: '#2D457A', spine: '#1E2F56', brass: '#9FAAB8', ribbon: '#2F6FD6', wax: '#B8334A', gem: '#2F81F7' },
        epic: { leather: '#4D2B6E', spine: '#321A4A', brass: '#D4A24C', ribbon: '#C93B4B', wax: '#C93B4B', gem: '#A371F7' },
        legendary: { leather: '#7A2036', spine: '#4E1222', brass: '#E6B84C', ribbon: '#D9822B', wax: '#9E1F32', gem: '#FF3B6B' }
    };
    const pal = PALETTES[rarity] || PALETTES.epic;
    const gemHex = resolveHex(accentColor, pal.gem);

    const footClear = 0.006 * S;
    const boardT = 0.022 * S;
    const pageH = tomeThickness * S;
    const bookW = 0.34 * S;
    const bookD = 0.42 * S;
    const spineZ = -bookD * 0.5;
    const foreZ = bookD * 0.5;
    const pageBotY = footClear + boardT - 0.003 * S;
    const pageTopY = pageBotY + pageH;
    const totalH = pageTopY + boardT;

    const L = strictLayout({
        S,
        footClear,
        boardT,
        pageH,
        bookW,
        bookD,
        spineZ,
        foreZ,
        pageW: bookW - 0.036 * S,
        pageD: bookD - 0.034 * S,
        pageBotY,
        pageTopY,
        totalH,
        hingeY: pageTopY,
        hingeZ: spineZ + 0.012 * S,
        rSpine: (pageH + boardT * 1.65) * 0.5,
        rBezel: 0.068 * S,
        rGem: 0.040 * S,
        rRiv: 0.0085 * S,
        rSeal: 0.026 * S,
        rHalo: 0.072 * S,
        openRad: openAmount * (Math.PI * 0.52)
    });

    const matLeather = makeMat('mat_grimoire_leather', 'primary_surface', {
        color: pal.leather, roughness: 0.72, metalness: 0.04,
        microKind: 'leather', weathering: roleProfile.weatheringPreset
    });
    const matSpine = makeMat('mat_grimoire_spine', 'secondary_trim', {
        color: pal.spine, roughness: 0.78, metalness: 0.03,
        microKind: 'leather', weathering: roleProfile.weatheringPreset
    });
    const matBrass = makeMat('mat_grimoire_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
    });
    const matParchment = makeMat('mat_grimoire_parchment', 'wood_natural', {
        color: '#EFE0C0', roughness: 0.88, metalness: 0.0, microKind: 'cloth_fold'
    });
    const matParchmentEdge = makeMat('mat_grimoire_parchment_edge', 'stone_mineral', {
        color: '#DCC79E', roughness: 0.84, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matRibbon = makeMat('mat_grimoire_ribbon', 'cloth_accent', {
        color: pal.ribbon, roughness: 0.56, metalness: 0.04, microKind: 'cloth_fold'
    });
    const matWax = makeMat('mat_grimoire_wax', 'organic_skin', {
        color: pal.wax, roughness: 0.42, metalness: 0.04, aoMode: 'warm'
    });
    const matGem = makeMat('mat_grimoire_gem', 'emissive_core', {
        color: gemHex, roughness: 0.10, metalness: 0.18,
        emissive: gemHex, emissiveIntensity: nightMode ? 1.55 : 0.42,
        dayEmissive: gemHex, dayEmissiveIntensity: 0.42,
        nightEmissive: gemHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });
    const matGlass = makeMat('mat_grimoire_glass', 'glass_clear', {
        color: '#D8F3FF', roughness: 0.08, metalness: 0.12,
        transparent: true, opacity: 0.34, side: THREE.FrontSide, depthWrite: false
    });

    const matCoverTitleDecal = makeCanvasDecal('mat_grimoire_title_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.strokeStyle = '#E6B84C';
        ctx.lineWidth = 8;
        ctx.strokeRect(18, 18, w - 36, h - 36);
        ctx.lineWidth = 3;
        ctx.strokeRect(30, 30, w - 60, h - 60);
        ctx.fillStyle = '#F5D67B';
        ctx.font = 'bold 48px serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('ARCANA CODEX', w * 0.5, h * 0.52, w - 96);
    }, { width: 512, height: 128, roughness: 0.34, metalness: 0.45, alphaTest: 0.15 });

    const matCoverRuneDecal = makeCanvasDecal('mat_grimoire_rune_bar_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.strokeStyle = '#E6B84C';
        ctx.lineWidth = 5;
        ctx.beginPath();
        ctx.moveTo(28, h * 0.5);
        ctx.lineTo(w - 28, h * 0.5);
        ctx.stroke();
        const runes = ['*', '+', 'O', '*', '+', 'O', '*'];
        ctx.fillStyle = '#F5D67B';
        ctx.font = 'bold 42px serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        for (let i = 0; i < runes.length; i++) {
            const rx = 64 + (i / (runes.length - 1)) * (w - 128);
            ctx.beginPath();
            ctx.arc(rx, h * 0.5, 22, 0, Math.PI * 2);
            ctx.fillStyle = '#321A4A';
            ctx.fill();
            ctx.stroke();
            ctx.fillStyle = '#F5D67B';
            ctx.fillText(runes[i], rx, h * 0.52, 34);
        }
    }, { width: 512, height: 128, roughness: 0.36, metalness: 0.42, alphaTest: 0.15 });

    const matPageDecal = makeCanvasDecal('mat_grimoire_page_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.strokeStyle = '#6E4726';
        ctx.lineWidth = 6;
        ctx.strokeRect(24, 24, w - 48, h - 48);
        ctx.strokeStyle = '#9C3B4B';
        ctx.lineWidth = 5;
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.42, w * 0.26, 0, Math.PI * 2);
        ctx.stroke();
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.42, w * 0.19, 0, Math.PI * 2);
        ctx.stroke();
        ctx.beginPath();
        for (let i = 0; i < 6; i++) {
            const a = (i / 6) * Math.PI * 2 - Math.PI * 0.5;
            const px = w * 0.5 + Math.cos(a) * w * 0.26;
            const py = h * 0.42 + Math.sin(a) * w * 0.26;
            if (i === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
        }
        ctx.closePath();
        ctx.stroke();
        ctx.fillStyle = '#5A3A22';
        ctx.font = 'bold 26px serif';
        ctx.textAlign = 'center';
        ctx.fillText('LUX AETERNA', w * 0.5, h * 0.78, w - 110);
        for (let line = 0; line < 3; line++) {
            const ly = h * 0.84 + line * 18;
            ctx.fillRect(w * 0.20, ly, w * 0.60, 4);
        }
    }, { width: 512, height: 512, roughness: 0.84, metalness: 0.02, alphaTest: 0.12 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.rarity] || PALETTES.epic;
        const g = rHex(applied.accentColor, p.gem);
        if (matByName.mat_grimoire_leather) matByName.mat_grimoire_leather.color.set(p.leather);
        if (matByName.mat_grimoire_spine) matByName.mat_grimoire_spine.color.set(p.spine);
        if (matByName.mat_grimoire_brass) matByName.mat_grimoire_brass.color.set(p.brass);
        if (matByName.mat_grimoire_ribbon) matByName.mat_grimoire_ribbon.color.set(p.ribbon);
        if (matByName.mat_grimoire_wax) matByName.mat_grimoire_wax.color.set(p.wax);
        if (matByName.mat_grimoire_gem) {
            matByName.mat_grimoire_gem.color.set(g);
            setDayEmissive(matByName.mat_grimoire_gem, g, 0.42);
            setNightEmissive(matByName.mat_grimoire_gem, g, 1.55);
        }
    });

    // ---- 1. Bottom Cover Board & Brass Corner Feet ----
    const botBoardGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bookW, L.boardT, L.bookD, 0.008 * S, 2, 2.35));
    const botBoard = markNamedPart(makeMesh('grimoire_bottom_board', botBoardGeo, matLeather));
    botBoard.position.set(0, L.footClear + L.boardT * 0.5, 0);
    animGroup.add(botBoard);
    botBoardGeo.dispose();

    const cornerLShape = [
        [0, 0], [0.072 * S, 0], [0.072 * S, 0.024 * S],
        [0.024 * S, 0.024 * S], [0.024 * S, 0.072 * S], [0, 0.072 * S]
    ];
    const botCornerGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(cornerLShape, L.boardT + 0.011 * S, 0.003 * S, { axis: 'y', bevelSegments: 2 }));
    const cornerConfigs = [
        [-1, -1, 0],
        [1, -1, -Math.PI * 0.5],
        [1, 1, Math.PI],
        [-1, 1, Math.PI * 0.5]
    ];
    for (let i = 0; i < cornerConfigs.length; i++) {
        const [sx, sz, ry] = cornerConfigs[i];
        const bc = makeMesh(`grimoire_bottom_corner_${i + 1}`, botCornerGeo, matBrass);
        bc.position.set(sx * (L.bookW * 0.5 + 0.006 * S), 0, sz * (L.bookD * 0.5 + 0.006 * S));
        bc.rotation.y = ry;
        animGroup.add(bc);
    }
    botCornerGeo.dispose();

    // ---- 2. Sculpted Curved Leather Spine & 5 Raised Binding Hubs (-Z) ----
    const spineMidY = L.footClear + L.boardT + L.pageH * 0.5;
    const spineGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, -L.bookW * 0.5 - 0.002 * S],
        [L.rSpine, -L.bookW * 0.5],
        [L.rSpine * 1.04, 0],
        [L.rSpine, L.bookW * 0.5],
        [0, L.bookW * 0.5 + 0.002 * S]
    ], 16, [0.58, 1.0, 1.0]));
    const spineMesh = markNamedPart(makeMesh('grimoire_spine_body', spineGeo, matSpine));
    spineMesh.rotation.z = Math.PI * 0.5;
    spineMesh.position.set(0, spineMidY, L.spineZ + 0.006 * S);
    animGroup.add(spineMesh);
    spineGeo.dispose();

    const hubGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, -0.009 * S], [L.rSpine * 1.12, -0.007 * S],
        [L.rSpine * 1.18, 0], [L.rSpine * 1.12, 0.007 * S], [0, 0.009 * S]
    ], 14, [0.64, 1.0, 1.0]));
    const studGeo = new THREE.SphereGeometry(L.rRiv * 0.95, 8, 6);
    for (let i = 0; i < 5; i++) {
        const hx = -L.bookW * 0.36 + (i / 4) * (L.bookW * 0.72);
        const hub = makeMesh(`grimoire_spine_hub_${i + 1}`, hubGeo, matLeather);
        hub.rotation.z = Math.PI * 0.5;
        hub.position.set(hx, spineMidY, L.spineZ + 0.004 * S);
        animGroup.add(hub);

        const stud = makeMesh(`grimoire_spine_stud_${i + 1}`, studGeo, matBrass);
        stud.position.set(hx, spineMidY, L.spineZ - L.rSpine * 0.62);
        animGroup.add(stud);
    }
    hubGeo.dispose();
    studGeo.dispose();

    // ---- 3. Stepped Multi-Layer Parchment Page Block ----
    const tierH = L.pageH / 3;
    const tierSpecs = [
        { name: 'grimoire_page_tier_1', y: L.pageBotY + tierH * 0.5, inset: 0.002 * S, mat: matParchmentEdge },
        { name: 'grimoire_page_tier_2', y: L.pageBotY + tierH * 1.5, inset: 0.008 * S, mat: matParchment },
        { name: 'grimoire_page_tier_3', y: L.pageBotY + tierH * 2.5, inset: 0.002 * S, mat: matParchment }
    ];
    let topPageMesh = null;
    for (const ts of tierSpecs) {
        const pGeo = makeRoundedBox(L.pageW - ts.inset * 2, tierH + 0.002 * S, L.pageD - ts.inset * 2, 0.004 * S, 1, 2.2);
        const pMesh = markNamedPart(makeMesh(ts.name, pGeo, ts.mat));
        pMesh.position.set(0, ts.y, 0.002 * S);
        animGroup.add(pMesh);
        pGeo.dispose();
        topPageMesh = pMesh;
    }

    if (openAmount > 0.05 && topPageMesh) {
        mountSurfaceDecal('grimoire_page_rune_decal', topPageMesh, matPageDecal, [L.pageW * 0.84, L.pageD * 0.84], {
            face: '+y', shape: 'rect', surfaceOffset: 0.0045, conformToSurface: 'auto', parent: animGroup
        });
    }

    // ---- 4. Articulated Hinged Front Cover (lid_pivot -> lid_offset) ----
    const lidPivot = mountPivotAtLocal('lid_pivot', animGroup, [0, L.hingeY, L.hingeZ], {
        role: 'cover_hinge', kind: 'rigid_pivot', order: 'XYZ', axes: ['x'],
        limitsDeg: { x: [-95, 0] }, defaultOpenRatio: openAmount
    });
    const lidOffset = makeOffsetGroup(lidPivot, 'lid_offset', { rot: [-L.openRad, 0, 0] });

    const coverCenterZ = L.bookD * 0.5 - 0.012 * S;
    const topBoardGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bookW, L.boardT, L.bookD, 0.008 * S, 2, 2.35));
    const topBoard = markNamedPart(makeMesh('grimoire_top_board', topBoardGeo, matLeather));
    topBoard.position.set(0, L.boardT * 0.5, coverCenterZ);
    lidOffset.add(topBoard);
    topBoardGeo.dispose();

    const endpaperGeo = makeRoundedBox(L.bookW - 0.032 * S, 0.004 * S, L.bookD - 0.032 * S, 0.002 * S, 1, 2.2);
    const endpaper = makeMesh('grimoire_inner_endpaper', endpaperGeo, matSpine);
    endpaper.position.set(0, 0.001 * S, coverCenterZ);
    lidOffset.add(endpaper);
    endpaperGeo.dispose();

    mountSurfaceDecal('grimoire_cover_title_decal', topBoard, matCoverTitleDecal, [L.bookW * 0.56, L.bookD * 0.14], {
        face: '+y', shape: 'rect', surfaceOffset: 0.0045, offsetUV: [0, -L.bookD * 0.30], conformToSurface: 'auto', parent: lidOffset
    });
    mountSurfaceDecal('grimoire_cover_rune_decal', topBoard, matCoverRuneDecal, [L.bookW * 0.56, L.bookD * 0.12], {
        face: '+y', shape: 'rect', surfaceOffset: 0.0045, offsetUV: [0, L.bookD * 0.30], conformToSurface: 'auto', parent: lidOffset
    });

    const topCornerGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(cornerLShape, L.boardT + 0.010 * S, 0.003 * S, { axis: 'y', bevelSegments: 2 }));
    const rivetGeo = new THREE.SphereGeometry(L.rRiv, 8, 6);
    for (let i = 0; i < cornerConfigs.length; i++) {
        const [sx, sz, ry] = cornerConfigs[i];
        const tc = makeMesh(`grimoire_top_corner_${i + 1}`, topCornerGeo, matBrass);
        tc.position.set(sx * (L.bookW * 0.5 + 0.006 * S), -0.003 * S, coverCenterZ + sz * (L.bookD * 0.5 + 0.006 * S));
        tc.rotation.y = ry;
        lidOffset.add(tc);

        const riv = makeMesh(`grimoire_top_rivet_${i + 1}`, rivetGeo, matBrass);
        riv.position.set(sx * (L.bookW * 0.5 - 0.014 * S), L.boardT + 0.009 * S, coverCenterZ + sz * (L.bookD * 0.5 - 0.014 * S));
        lidOffset.add(riv);
    }
    topCornerGeo.dispose();
    rivetGeo.dispose();

    const hingeStrapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.034 * S, 0.012 * S, 0.072 * S, 0.003 * S, 1, 2.3));
    for (const [tag, hx] of [['l', L.bookW * 0.28], ['r', -L.bookW * 0.28]]) {
        const hs = makeMesh(`grimoire_hinge_strap_${tag}`, hingeStrapGeo, matBrass);
        hs.position.set(hx, L.boardT + 0.004 * S, 0.022 * S);
        lidOffset.add(hs);
    }
    hingeStrapGeo.dispose();

    // ---- 5. Octagonal Brass Medallion, Core Pivot & Faceted Arcane Crystal ----
    const bezelPts = [];
    for (let i = 0; i < 8; i++) {
        const a = (i / 8) * Math.PI * 2 + Math.PI / 8;
        bezelPts.push([Math.cos(a) * L.rBezel, Math.sin(a) * L.rBezel]);
    }
    const bezelHole = [];
    for (let i = 7; i >= 0; i--) {
        const a = (i / 8) * Math.PI * 2 + Math.PI / 8;
        bezelHole.push([Math.cos(a) * L.rBezel * 0.64, Math.sin(a) * L.rBezel * 0.64]);
    }
    const bezelGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(bezelPts, 0.016 * S, 0.004 * S, {
        axis: 'y', bevelSegments: 2, holes: [bezelHole]
    }));
    const bezelMesh = markNamedPart(makeMesh('grimoire_medallion_bezel', bezelGeo, matBrass));
    bezelMesh.position.set(0, L.boardT - 0.002 * S, coverCenterZ);
    lidOffset.add(bezelMesh);
    bezelGeo.dispose();

    const clawGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.014 * S, 0.024 * S, 0.022 * S, 0.004 * S, 1, 2.2));
    for (let i = 0; i < 4; i++) {
        const a = (i * 0.5 + 0.25) * Math.PI;
        const claw = makeMesh(`grimoire_medallion_claw_${i + 1}`, clawGeo, matBrass);
        claw.position.set(Math.cos(a) * L.rBezel * 0.68, L.boardT + 0.010 * S, coverCenterZ + Math.sin(a) * L.rBezel * 0.68);
        claw.rotation.y = -a;
        lidOffset.add(claw);
    }
    clawGeo.dispose();

    const corePivot = mountPivotAtLocal('core_pivot', lidOffset, [0, L.boardT + 0.016 * S, coverCenterZ], {
        role: 'energy_core', kind: 'rigid_pivot', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: 12, spinAxis: 'y', bobAmpMeters: 0.005 * S, bobHz: 0.9 }
    });

    const gemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rGem, 0)));
    const gemMesh = markNamedPart(makeMesh('grimoire_arcane_crystal', gemGeo, matGem, false));
    gemMesh.scale.set(1.0, 0.68, 1.0);
    corePivot.add(gemMesh);
    gemGeo.dispose();

    const lensGeo = makeLatheProfile([
        [0, 0.002 * S], [L.rBezel * 0.62, 0.002 * S],
        [L.rBezel * 0.56, 0.018 * S], [L.rBezel * 0.30, 0.028 * S], [0, 0.031 * S]
    ], 16);
    const lensMesh = makeMesh('grimoire_crystal_lens', lensGeo, matGlass, false);
    lensMesh.position.set(0, -0.004 * S, 0);
    corePivot.add(lensMesh);
    lensGeo.dispose();

    // Asymmetric focal accent: tilted crimson wax seal on front-right cover quadrant
    const sealGeo = makeLatheProfile([
        [0, 0], [L.rSeal, 0], [L.rSeal * 1.06, 0.005 * S],
        [L.rSeal * 0.88, 0.010 * S], [L.rSeal * 0.72, 0.008 * S], [0, 0.009 * S]
    ], 14);
    const sealMesh = markNamedPart(makeMesh('grimoire_wax_seal', sealGeo, matWax));
    sealMesh.position.set(-L.bookW * 0.30, L.boardT - 0.001 * S, coverCenterZ + L.bookD * 0.14);
    sealMesh.rotation.y = (rand() - 0.5) * 0.4;
    lidOffset.add(sealMesh);
    sealGeo.dispose();

    // ---- 6. Optional Structure: Fore-Edge Brass Clasp, Floating Rune Halo & Skinned Bookmark Ribbon ----
    if (hasLockClaspAndRibbon) {
        const claspBaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, L.pageH * 0.62, 0.026 * S, 0.006 * S, 2, 2.3));
        const claspBase = markNamedPart(makeMesh('grimoire_clasp_base', claspBaseGeo, matBrass));
        claspBase.position.set(0, L.pageBotY + L.pageH * 0.45, L.foreZ + 0.008 * S);
        animGroup.add(claspBase);
        claspBaseGeo.dispose();

        const claspGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.013 * S, 0)));
        const claspGem = makeMesh('grimoire_clasp_gem', claspGemGeo, matGem, false);
        claspGem.position.set(0, L.pageBotY + L.pageH * 0.45, L.foreZ + 0.022 * S);
        claspGem.scale.set(0.9, 1.15, 0.65);
        animGroup.add(claspGem);
        claspGemGeo.dispose();

        const tongueGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.046 * S, 0.014 * S, 0.056 * S, 0.004 * S, 1, 2.3));
        const claspTongue = makeMesh('grimoire_clasp_tongue', tongueGeo, matBrass);
        claspTongue.position.set(0, L.boardT * 0.5, L.bookD + 0.002 * S);
        lidOffset.add(claspTongue);
        tongueGeo.dispose();

        const ringPivot = mountPivotAtLocal('ring_1_pivot', corePivot, [0, 0.052 * S, 0], {
            role: 'vfx_spinner', kind: 'rigid_pivot', order: 'XYZ', axes: ['y'],
            idleMotion: { spinRpm: 18, spinAxis: 'y', bobAmpMeters: 0.008 * S, bobHz: 0.8 }
        });
        const haloGeo = makeTaperedTube([
            [L.rHalo, 0, 0], [0, 0, L.rHalo], [-L.rHalo, 0, 0], [0, 0, -L.rHalo]
        ], 0.0055 * S, 24, 6, { profile: 'ribbon', closed: true, normalHint: [0, 1, 0] });
        const haloMesh = markNamedPart(makeMesh('grimoire_rune_halo', haloGeo, matGem, false));
        haloMesh.userData.allowFloat = true;
        ringPivot.add(haloMesh);
        haloGeo.dispose();

        const tasselPivot = mountPivotAtLocal('tassel_pivot', animGroup, [L.bookW * 0.22, L.pageBotY + L.pageH * 0.48, L.foreZ - 0.020 * S], {
            role: 'cloth_anchor', kind: 'rigid_pivot', order: 'XYZ', axes: ['x', 'y'],
            limitsDeg: { x: [-25, 25], y: [-35, 35] }
        });
        const dropY = -(L.pageBotY + L.pageH * 0.48 - 0.014 * S);
        const ribbonPts = [
            [0, 0, 0],
            [0.006 * S, -0.008 * S, 0.036 * S],
            [0.018 * S, dropY * 0.58, 0.064 * S],
            [0.032 * S, dropY, 0.098 * S]
        ];
        const ribbonRig = makeSkinnedTube('grimoire_bookmark_ribbon', ribbonPts, [0.016 * S, 0.015 * S, 0.014 * S, 0.012 * S], matRibbon, {
            boneCount: 3, bonePrefix: 'tassel', parent: tasselPivot,
            profile: 'ribbon', aspect: 0.22, normalHint: [0, 1, 0], tubularSeg: 14, radialSeg: 6
        });
        for (const b of ribbonRig.bones) {
            registerJoint(b, {
                role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ',
                axes: ['x', 'y', 'z'], limitsDeg: { x: [-20, 25], y: [-25, 25], z: [-15, 15] }
            });
        }
        const beadGeo = makeLatheProfile([
            [0, -0.012 * S], [0.011 * S, -0.006 * S], [0.013 * S, 0],
            [0.009 * S, 0.009 * S], [0, 0.012 * S]
        ], 10);
        const tasselBead = makeMesh('grimoire_ribbon_tassel', beadGeo, matBrass);
        tasselBead.position.set(...ribbonRig.tipLocalPos);
        ribbonRig.tipBone.add(tasselBead);
        beadGeo.dispose();
    }

    // ---- 7. Standard Sockets & Physics Collider ----
    addSocket('pickup_center', animGroup, [0, L.totalH * 0.5, 0], [0, 0, 0], { provides: 'pickup' });
    addSocket('tome_grip', animGroup, [0, L.totalH * 0.5, L.hingeZ + 0.01 * S], [0, 0, 0], { provides: 'tome' });
    addSocket('arcane_vfx', corePivot, [0, 0.048 * S, 0], [0, 0, 0], { accepts: ['vfx_status', 'vfx_trail'] });
    addAutoCollider(animGroup, { name: 'col_grimoire_main', type: 'box', parentNode: animGroup, layer: 'pickup' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'auto-bottom', rigMetrics: {}
    });
}