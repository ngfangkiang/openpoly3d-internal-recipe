// Asset: enchanted_spell_tome | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Archetype: loot_pickup (#6) | Rig: handheld_showcase | Pivot: bottom-center (auto-bottom)
// Vinyl-chibi arcane grimoire with hinged cover, illuminated pages, skinned silk ribbon & hovering crystal halo.

export const meta = {
    id: 'enchanted_spell_tome',
    name: 'Enchanted Spell Tome',
    pack: 'loot_pack',
    archetype: 'loot_pickup',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.32, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['collectible_pickup', 'arcane_grimoire', 'openable_cover'],
    sceneTags: ['tome', 'spellbook', 'grimoire', 'magic', 'arcane', 'loot', 'pickup', 'fantasy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
    parameters: {
        rarity: { type: 'select', group: 'style', default: 'epic', options: ['rare', 'epic', 'legendary'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        tomeThickness: { type: 'number', group: 'proportion', default: 1.0, min: 0.75, max: 1.35, step: 0.05 },
        openAmount: { type: 'number', group: 'state', default: 0.28, min: 0.0, max: 0.85, step: 0.05 },
        hasArcaneHalo: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Arcane Grimoire',
            values: { rarity: 'epic', accentColor: '', tomeThickness: 1.0, openAmount: 0.28, hasArcaneHalo: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Apprentice Pocket Codex',
            values: { rarity: 'rare', accentColor: '', tomeThickness: 0.75, openAmount: 0.0, hasArcaneHalo: false, nightMode: false, scale: 0.80 }
        },
        grand_max: {
            label: 'Archmage Grand Folio',
            values: { rarity: 'legendary', accentColor: '', tomeThickness: 1.35, openAmount: 0.55, hasArcaneHalo: true, nightMode: false, scale: 1.22 }
        },
        night_or_state: {
            label: 'Astral Night Ritual',
            values: { rarity: 'epic', accentColor: '#00E5FF', tomeThickness: 1.10, openAmount: 0.45, hasArcaneHalo: true, nightMode: true, scale: 1.05 }
        },
        alt_silhouette: {
            label: 'Open Crimson Compendium',
            values: { rarity: 'legendary', accentColor: '#FF3B6B', tomeThickness: 0.90, openAmount: 0.75, hasArcaneHalo: false, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['golden_elixir_flask', 'arcane_crystal_staff', 'stylized_treasure_chest', 'golden_arcane_vortex_rune'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, rand,
        inferPropVfxRoleProfile, makeGroup, makeOffsetGroup, mountPivotAtLocal,
        registerJoint, registerStyleUpdater, markNamedPart,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeLatheProfile,
        makeTaperedTube, makeFaceted, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, makeSkinnedTube,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const rarity = pick(options.rarity, ['rare', 'epic', 'legendary'], 'epic');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const tomeThickness = clamp(options.tomeThickness, 0.75, 1.35, 1.0);
    const openAmount = clamp(options.openAmount, 0.0, 0.85, 0.28);
    const hasArcaneHalo = options.hasArcaneHalo !== undefined ? Boolean(options.hasArcaneHalo) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.25, 1.0);

    setAppliedOptions({ rarity, accentColor, tomeThickness, openAmount, hasArcaneHalo, nightMode, scale: S });

    const roleProfile = inferPropVfxRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags,
        rarity
    });

    const PALETTES = {
        rare: { leather: '#2B4C7E', leatherTrim: '#1E355A', metal: '#A8B8C8', ribbon: '#3B8C5A', glow: '#00E5FF', wax: '#2F6FD6' },
        epic: { leather: '#4B286D', leatherTrim: '#31174B', metal: '#D4A24C', ribbon: '#C93B4B', glow: '#B36BFF', wax: '#B83245' },
        legendary: { leather: '#7A1F2E', leatherTrim: '#4E121D', metal: '#E8B84B', ribbon: '#2F6FD6', glow: '#FF9E2C', wax: '#D48A28' }
    };
    const pal = PALETTES[rarity] || PALETTES.epic;
    const glowHex = resolveHex(accentColor, pal.glow);

    const openRad = openAmount * 0.82;
    const bookW = 0.285 * S;
    const bookD = 0.365 * S;
    const coverT = 0.022 * S;
    const footH = 0.016 * S;
    const pageH = 0.076 * S * tomeThickness;
    const coverPivotY = footH + coverT + pageH;
    const coverEdgeTopY = coverPivotY + bookW * Math.sin(openRad) + coverT;

    const L = strictLayout({
        S,
        tomeThickness,
        openRad,
        bookW,
        bookD,
        coverT,
        footH,
        pageH,
        pageW: bookW - 0.030 * S,
        pageD: bookD - 0.032 * S,
        coverPivotY,
        totalBookH: coverPivotY + coverT,
        rSpine: (pageH + coverT * 2) * 0.52,
        rFoot: 0.018 * S,
        rRivet: 0.0075 * S,
        rHub: 0.011 * S,
        rGem: 0.022 * S,
        rCore: 0.036 * S,
        rRing: 0.088 * S,
        sigilSize: 0.165 * S,
        coreY: coverEdgeTopY + 0.095 * S,
        ribbonX: 0.048 * S,
        ribbonY: footH + coverT + pageH * 0.42,
        ribbonZ: bookD * 0.5 - 0.018 * S
    });

    const matLeather = makeMat('mat_tome_leather', 'primary_surface', {
        color: pal.leather, roughness: 0.72, metalness: 0.03,
        microTexture: true, microKind: 'leather', normalScale: 0.55,
        weathering: roleProfile.weatheringPreset || 'subtle', aoMode: 'warm'
    });
    const matLeatherDark = makeMat('mat_tome_leather_dark', 'primary_surface', {
        color: pal.leatherTrim, roughness: 0.76, metalness: 0.02,
        microTexture: true, microKind: 'leather', normalScale: 0.45, aoMode: 'warm'
    });
    const matPages = makeMat('mat_tome_pages', 'secondary_trim', {
        color: '#F3E5C8', roughness: 0.88, metalness: 0.0,
        microTexture: true, microKind: 'cloth_fold', normalScale: 0.35, aoMode: 'warm'
    });
    const matPageGilt = makeMat('mat_tome_gilt', 'metal_hardware', {
        color: '#DFB660', roughness: 0.32, metalness: 0.52, hdrMetalness: 0.86
    });
    const matMetal = makeMat('mat_tome_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90,
        weathering: 'subtle'
    });
    const matRibbon = makeMat('mat_tome_ribbon', 'cloth_accent', {
        color: pal.ribbon, roughness: 0.76, metalness: 0.02,
        microTexture: true, microKind: 'cloth', normalScale: 0.4, aoMode: 'warm'
    });
    const matWax = makeMat('mat_tome_wax', 'organic_skin', {
        color: pal.wax, roughness: 0.42, metalness: 0.04, aoMode: 'warm'
    });
    const matCrystal = makeMat('mat_tome_crystal', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.18,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.45,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.45,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });
    const matRuneRing = makeMat('mat_tome_rune_ring', 'emissive_core', {
        color: glowHex, roughness: 0.18, metalness: 0.25, aoAxis: 'radial_y',
        emissive: glowHex, emissiveIntensity: nightMode ? 1.35 : 0.32,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.32,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.35, nightUseAccent: true
    });

    const matCoverDecal = makeCanvasDecal('decal_cover_sigil', (ctx, w, h) => {
        const cx = w * 0.5, cy = h * 0.5, r = w * 0.44;
        ctx.clearRect(0, 0, w, h);
        ctx.strokeStyle = '#F5D37A';
        ctx.lineWidth = w * 0.024;
        ctx.beginPath();
        ctx.arc(cx, cy, r, 0, Math.PI * 2);
        ctx.stroke();

        ctx.lineWidth = w * 0.012;
        ctx.beginPath();
        ctx.arc(cx, cy, r * 0.80, 0, Math.PI * 2);
        ctx.stroke();

        ctx.save();
        ctx.translate(cx, cy);
        for (let k = 0; k < 2; k++) {
            ctx.beginPath();
            for (let i = 0; i < 4; i++) {
                const a = (i * Math.PI) * 0.5 + k * Math.PI * 0.25;
                const px = Math.cos(a) * r * 0.78;
                const py = Math.sin(a) * r * 0.78;
                if (i === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
            }
            ctx.closePath();
            ctx.stroke();
        }
        ctx.fillStyle = '#FFF2C2';
        for (let i = 0; i < 8; i++) {
            const a = (i * Math.PI) * 0.25;
            ctx.beginPath();
            ctx.arc(Math.cos(a) * r * 0.90, Math.sin(a) * r * 0.90, w * 0.016, 0, Math.PI * 2);
            ctx.fill();
        }
        ctx.fillStyle = glowHex;
        ctx.beginPath();
        ctx.arc(0, 0, r * 0.22, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#FFF6D6';
        ctx.lineWidth = w * 0.016;
        ctx.stroke();
        ctx.restore();
    }, {
        size: 512, clipCircle: true, roughness: 0.34, metalness: 0.35,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.25 : 0.22,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.25, nightUseAccent: true
    });

    const matPageDecal = makeCanvasDecal('decal_page_diagram', (ctx, w, h) => {
        ctx.fillStyle = '#F6E8CC';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#8C5E32';
        ctx.lineWidth = 8;
        ctx.strokeRect(24, 24, w - 48, h - 48);
        ctx.lineWidth = 3;
        ctx.strokeRect(38, 38, w - 76, h - 76);

        ctx.strokeStyle = '#5D3A7A';
        ctx.lineWidth = 5;
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.42, w * 0.22, 0, Math.PI * 2);
        ctx.stroke();
        ctx.beginPath();
        for (let i = 0; i < 3; i++) {
            const a = -Math.PI * 0.5 + (i * Math.PI * 2) / 3;
            const px = w * 0.5 + Math.cos(a) * w * 0.20;
            const py = h * 0.42 + Math.sin(a) * w * 0.20;
            if (i === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
        }
        ctx.closePath();
        ctx.stroke();

        ctx.fillStyle = '#4A2C1D';
        ctx.font = 'bold 34px serif';
        ctx.textAlign = 'center';
        ctx.fillText('LIBER ARCANA', w * 0.5, h * 0.14, w - 110);

        ctx.fillStyle = '#6E4A2E';
        for (let row = 0; row < 4; row++) {
            const ry = h * 0.72 + row * 28;
            ctx.fillRect(74, ry, (w - 148) * (row === 3 ? 0.65 : 1.0), 8);
        }
    }, {
        size: 512, roughness: 0.86, metalness: 0.0,
        dayEmissive: '#000000', dayEmissiveIntensity: 0.0,
        nightEmissive: glowHex, nightEmissiveIntensity: 0.35, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.rarity] || PALETTES.epic;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_tome_leather) matByName.mat_tome_leather.color.set(p.leather);
        if (matByName.mat_tome_leather_dark) matByName.mat_tome_leather_dark.color.set(p.leatherTrim);
        if (matByName.mat_tome_metal) matByName.mat_tome_metal.color.set(p.metal);
        if (matByName.mat_tome_ribbon) matByName.mat_tome_ribbon.color.set(p.ribbon);
        if (matByName.mat_tome_wax) matByName.mat_tome_wax.color.set(p.wax);
        if (matByName.mat_tome_crystal) {
            matByName.mat_tome_crystal.color.set(g);
            setDayEmissive(matByName.mat_tome_crystal, g, 0.45);
            setNightEmissive(matByName.mat_tome_crystal, g, 1.55);
        }
        if (matByName.mat_tome_rune_ring) {
            matByName.mat_tome_rune_ring.color.set(g);
            setDayEmissive(matByName.mat_tome_rune_ring, g, 0.32);
            setNightEmissive(matByName.mat_tome_rune_ring, g, 1.35);
        }
        if (matByName.decal_cover_sigil) {
            setDayEmissive(matByName.decal_cover_sigil, g, 0.22);
            setNightEmissive(matByName.decal_cover_sigil, g, 1.25);
        }
        if (matByName.decal_page_diagram) {
            setDayEmissive(matByName.decal_page_diagram, '#000000', 0.0);
            setNightEmissive(matByName.decal_page_diagram, g, 0.35);
        }
    });

    const bookBodyGroup = makeGroup('tome_body_group');
    animGroup.add(bookBodyGroup);

    // 1. Four brass bun feet anchoring the tome cleanly at y = 0
    const footGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0], [L.rFoot * 0.72, 0], [L.rFoot, L.footH * 0.48],
        [L.rFoot * 0.78, L.footH + 0.008 * S], [0, L.footH + 0.008 * S]
    ], 12));
    const footOffsets = [
        [-L.bookW * 0.38, -L.bookD * 0.40],
        [L.bookW * 0.38, -L.bookD * 0.40],
        [-L.bookW * 0.38, L.bookD * 0.40],
        [L.bookW * 0.38, L.bookD * 0.40]
    ];
    for (const [idx, [fx, fz]] of footOffsets.entries()) {
        const foot = makeMesh(`tome_brass_foot_${idx + 1}`, footGeo, matMetal);
        foot.position.set(fx, 0, fz);
        bookBodyGroup.add(foot);
    }
    footGeo.dispose();

    // 2. Back leather cover board
    const backCoverGeo = makeRoundedBox(L.bookW, L.coverT, L.bookD, 0.007 * S, 2, 2.35);
    const backCover = markNamedPart(makeMesh('tome_back_cover', backCoverGeo, matLeather));
    backCover.position.set(0, L.footH + L.coverT * 0.5, 0);
    bookBodyGroup.add(backCover);
    backCoverGeo.dispose();

    // 3. Layered parchment page block (3 subtly stepped tiers for authentic book pages)
    const pageMainGeo = makeRoundedBox(L.pageW, L.pageH, L.pageD, 0.004 * S, 2, 2.55);
    const pageMain = markNamedPart(makeMesh('tome_page_block', pageMainGeo, matPages));
    pageMain.position.set(0.006 * S, L.footH + L.coverT + L.pageH * 0.5 - 0.002 * S, 0);
    bookBodyGroup.add(pageMain);
    pageMainGeo.dispose();

    const giltEdgeGeo = makeRoundedBox(0.008 * S, L.pageH * 0.84, L.pageD * 0.94, 0.002 * S, 1, 2.6);
    const giltEdge = makeMesh('tome_page_gilt_edge', giltEdgeGeo, matPageGilt);
    giltEdge.position.set(0.006 * S + L.pageW * 0.5 - 0.001 * S, L.footH + L.coverT + L.pageH * 0.5, 0);
    bookBodyGroup.add(giltEdge);
    giltEdgeGeo.dispose();

    const pageGrooveGeo = makeRoundedBox(L.pageW * 0.98, 0.004 * S, L.pageD * 0.98, 0.0015 * S, 1, 2.6);
    for (let i = 1; i <= 2; i++) {
        const py = L.footH + L.coverT + (L.pageH * i) / 3;
        const groove = makeMesh(`tome_page_layer_${i}`, pageGrooveGeo, matPageGilt);
        groove.position.set(0.009 * S, py, 0);
        bookBodyGroup.add(groove);
    }
    pageGrooveGeo.dispose();

    // Mount illuminated spell diagram onto top of the page block
    mountSurfaceDecal('tome_page_diagram_decal', pageMain, matPageDecal, [L.pageW * 0.78, L.pageD * 0.78], {
        face: '+y', shape: 'rect', surfaceOffset: 0.0045 * S, conformToSurface: 'auto', parent: bookBodyGroup
    });

    // 4. Sculpted curved spine on -X with 5 raised leather hubs & brass endcaps (rich back_34 detail)
    const spineH = L.pageH + L.coverT * 2.08;
    const spineGeo = makeRoundedBox(L.rSpine * 0.92, spineH, L.bookD + 0.008 * S, 0.016 * S, 2, 2.15);
    const spineMesh = markNamedPart(makeMesh('tome_leather_spine', spineGeo, matLeatherDark));
    spineMesh.position.set(-L.bookW * 0.5 - L.rSpine * 0.16, L.footH + spineH * 0.5 - 0.001 * S, 0);
    bookBodyGroup.add(spineMesh);
    spineGeo.dispose();

    const hubGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.rSpine * 0.98, spineH * 1.04, 0.020 * S, 0.007 * S, 2, 2.25));
    for (let i = 0; i < 5; i++) {
        const hz = -L.bookD * 0.36 + (i * L.bookD * 0.72) / 4;
        const hub = makeMesh(`tome_spine_hub_${i + 1}`, hubGeo, i === 0 || i === 4 ? matMetal : matLeather);
        hub.position.set(-L.bookW * 0.5 - L.rSpine * 0.22, L.footH + spineH * 0.5, hz);
        bookBodyGroup.add(hub);
    }
    hubGeo.dispose();

    const endcapGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.rSpine * 1.04, spineH * 1.06, 0.022 * S, 0.006 * S, 2, 2.4));
    for (const [idx, sgnZ] of [-1, 1].entries()) {
        const cap = makeMesh(`tome_spine_endcap_${idx + 1}`, endcapGeo, matMetal);
        cap.position.set(-L.bookW * 0.5 - L.rSpine * 0.18, L.footH + spineH * 0.5, sgnZ * (L.bookD * 0.5 - 0.004 * S));
        bookBodyGroup.add(cap);
    }
    endcapGeo.dispose();

    // Spine hinge knuckles bridging spine to front cover
    const knuckleGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, -0.016 * S], [L.rHub, -0.016 * S], [L.rHub * 1.15, 0], [L.rHub, 0.016 * S], [0, 0.016 * S]
    ], 10));
    knuckleGeo.rotateX(Math.PI * 0.5);
    for (const [idx, kz] of [-L.bookD * 0.26, 0, L.bookD * 0.26].entries()) {
        const kn = makeMesh(`tome_hinge_knuckle_${idx + 1}`, knuckleGeo, matMetal);
        kn.position.set(-L.bookW * 0.5, L.coverPivotY, kz);
        bookBodyGroup.add(kn);
    }
    knuckleGeo.dispose();

    // Back-cover brass corner protectors (+X side)
    const backCornerGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.052 * S, L.coverT + 0.008 * S, 0.052 * S, 0.005 * S, 2, 2.4));
    for (const [idx, sgnZ] of [-1, 1].entries()) {
        const bc = makeMesh(`tome_back_corner_${idx + 1}`, backCornerGeo, matMetal);
        bc.position.set(L.bookW * 0.5 - 0.020 * S, L.footH + L.coverT * 0.5, sgnZ * (L.bookD * 0.5 - 0.020 * S));
        bookBodyGroup.add(bc);
    }
    backCornerGeo.dispose();

    // 5. Articulated Front Cover Pivot (Zeroed Rest Pose -> preview angle sunk into cover_offset)
    const coverPivot = mountPivotAtLocal('cover_pivot', animGroup, [-L.bookW * 0.5, L.coverPivotY, 0], {
        role: 'hinge_lid',
        kind: 'rigid_pivot',
        order: 'XYZ',
        axes: ['z'],
        limitsDeg: { z: [0, 75] }
    });
    const coverOffset = makeOffsetGroup(coverPivot, 'cover_offset', { rot: [0, 0, L.openRad] });

    // Front cover with recessed ornamental leather frame
    const frontCoverGeo = makeRecessedPanel(L.bookW, L.coverT, L.bookD, 0.030 * S, 0.006 * S, 0.005 * S, { upAxis: '+y' });
    const frontCover = markNamedPart(makeMesh('tome_front_cover', frontCoverGeo, matLeather));
    frontCover.position.set(L.bookW * 0.5, L.coverT * 0.5, 0);
    coverOffset.add(frontCover);
    frontCoverGeo.dispose();

    // Inner embossed leather medallion backing for crisp decal mounting
    const innerPlateGeo = makeRoundedBox(L.bookW - 0.068 * S, 0.008 * S, L.bookD - 0.072 * S, 0.003 * S, 1, 2.5);
    const innerPlate = makeMesh('tome_cover_inner_plate', innerPlateGeo, matLeatherDark);
    innerPlate.position.set(L.bookW * 0.5, L.coverT - 0.004 * S, 0);
    coverOffset.add(innerPlate);
    innerPlateGeo.dispose();

    // 512px Arcane Sigil Decal cleanly mounted on the recessed front cover plate
    mountSurfaceDecal('tome_cover_sigil_decal', innerPlate, matCoverDecal, [L.sigilSize, L.sigilSize], {
        face: '+y', shape: 'circle', surfaceOffset: 0.0045 * S, conformToSurface: 'auto', parent: coverOffset
    });

    // Four ornate brass corner guards + chunky 1.5x domed rivets on front cover
    const cornerGuardGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.058 * S, L.coverT + 0.010 * S, 0.058 * S, 0.006 * S, 2, 2.35));
    const rivetGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);
    const frontCornerCoords = [
        [0.024 * S, -L.bookD * 0.5 + 0.024 * S],
        [L.bookW - 0.024 * S, -L.bookD * 0.5 + 0.024 * S],
        [0.024 * S, L.bookD * 0.5 - 0.024 * S],
        [L.bookW - 0.024 * S, L.bookD * 0.5 - 0.024 * S]
    ];
    for (const [idx, [cx, cz]] of frontCornerCoords.entries()) {
        const cg = makeMesh(`tome_front_corner_${idx + 1}`, cornerGuardGeo, matMetal);
        cg.position.set(cx, L.coverT * 0.5 + 0.001 * S, cz);
        coverOffset.add(cg);

        const rv = makeMesh(`tome_corner_rivet_${idx + 1}`, rivetGeo, matMetal);
        rv.position.set(cx, L.coverT + 0.006 * S, cz);
        coverOffset.add(rv);
    }
    cornerGuardGeo.dispose();
    rivetGeo.dispose();

    // Chunky brass fore-edge clasp lock + faceted gem & asymmetric crimson wax seal
    const claspStrapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.046 * S, L.coverT + 0.014 * S, 0.054 * S, 0.006 * S, 2, 2.3));
    const claspStrap = markNamedPart(makeMesh('tome_brass_clasp', claspStrapGeo, matMetal));
    claspStrap.position.set(L.bookW - 0.012 * S, L.coverT * 0.5 + 0.002 * S, 0);
    coverOffset.add(claspStrap);
    claspStrapGeo.dispose();

    const claspGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rGem * 0.72, 0)));
    const claspGem = makeMesh('tome_clasp_gem', claspGemGeo, matCrystal);
    claspGem.position.set(L.bookW - 0.010 * S, L.coverT + 0.010 * S, 0);
    claspGem.scale.set(0.85, 0.58, 1.05);
    coverOffset.add(claspGem);
    claspGemGeo.dispose();

    // Asymmetric wax seal tucked below the clasp on the front cover
    const waxSealGeo = makeLatheProfile([
        [0, 0], [0.022 * S, 0], [0.024 * S, 0.006 * S], [0.018 * S, 0.010 * S], [0, 0.009 * S]
    ], 12);
    const waxSeal = makeMesh('tome_wax_seal', waxSealGeo, matWax);
    waxSeal.position.set(L.bookW - 0.044 * S, L.coverT - 0.001 * S, 0.068 * S);
    waxSeal.rotation.y = (rand() - 0.5) * 0.3;
    coverOffset.add(waxSeal);
    waxSealGeo.dispose();

    // 6. Skinned Silk Bookmark Ribbon draping from +Z page edge (stays safely above y = 0)
    const tasselPivot = mountPivotAtLocal('tassel_pivot', animGroup, [L.ribbonX, L.ribbonY, L.ribbonZ], {
        role: 'cloth_anchor',
        kind: 'rigid_pivot',
        order: 'XYZ',
        axes: ['x', 'y'],
        limitsDeg: { x: [-15, 25], y: [-20, 20] }
    });
    const ribPts = [
        [0, 0, -0.018 * S],
        [0.004 * S, -0.008 * S, 0.022 * S],
        [0.016 * S, -L.ribbonY + 0.018 * S, 0.056 * S],
        [0.028 * S, -L.ribbonY + 0.014 * S, 0.094 * S]
    ];
    const ribRig = makeSkinnedTube('tome_silk_ribbon', ribPts, [0.014 * S, 0.015 * S, 0.016 * S, 0.015 * S], matRibbon, {
        boneCount: 3, bonePrefix: 'tassel', parent: tasselPivot, pinRoot: true,
        profile: 'ribbon', aspect: 0.22, normalHint: [0, 1, 0], tubularSeg: 14, radialSeg: 8
    });
    markNamedPart(ribRig.mesh);
    for (const bone of ribRig.bones) {
        registerJoint(bone, {
            role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ',
            axes: ['x', 'y', 'z'], limitsDeg: { x: [-18, 18], y: [-22, 22], z: [-18, 18] }
        });
    }
    const tasselCapGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, -0.010 * S], [0.009 * S, -0.010 * S], [0.007 * S, 0.010 * S], [0, 0.012 * S]
    ], 10));
    tasselCapGeo.rotateX(Math.PI * 0.5);
    const tasselTip = makeMesh('tome_ribbon_tassel', tasselCapGeo, matMetal);
    tasselTip.position.set(ribRig.tipLocalPos[0], ribRig.tipLocalPos[1], ribRig.tipLocalPos[2]);
    ribRig.tipBone.add(tasselTip);
    tasselCapGeo.dispose();

    // 7. Structure Knob: Hovering Arcane Crystal Core + Orbiting Rune Ring (Zero Cover Clip)
    if (hasArcaneHalo) {
        const corePivot = mountPivotAtLocal('core_pivot', animGroup, [0.015 * S, L.coreY, 0], {
            role: 'energy_core',
            kind: 'rigid_pivot',
            order: 'XYZ',
            axes: ['y'],
            idleMotion: { spinRpm: 14, spinAxis: 'y', bobAmpMeters: 0.015, bobHz: 0.9 }
        });

        const coreGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rCore, 0)));
        const coreMesh = markNamedPart(makeMesh('tome_arcane_core', coreGeo, matCrystal, false));
        coreMesh.scale.set(0.76, 1.38, 0.76);
        coreMesh.userData.allowFloat = true;
        corePivot.add(coreMesh);
        coreGeo.dispose();

        const coreBandGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [L.rCore * 0.88, -0.006 * S], [L.rCore * 1.12, 0], [L.rCore * 0.88, 0.006 * S]
        ], 12));
        const coreBand = makeMesh('tome_core_band', coreBandGeo, matMetal, false);
        coreBand.userData.allowFloat = true;
        corePivot.add(coreBand);
        coreBandGeo.dispose();

        const ring1Pivot = mountPivotAtLocal('ring_1_pivot', animGroup, [0.015 * S, L.coreY, 0], {
            role: 'vfx_spinner',
            kind: 'rigid_pivot',
            order: 'XYZ',
            axes: ['y'],
            idleMotion: { spinRpm: 22, spinAxis: 'y', bobAmpMeters: 0.010, bobHz: 0.8 }
        });
        const ring1Offset = makeOffsetGroup(ring1Pivot, 'ring_1_offset', { rot: [0.22, 0, -0.14] });

        const ringPts = [];
        for (let i = 0; i < 24; i++) {
            const a = (i / 24) * Math.PI * 2;
            ringPts.push([Math.cos(a) * L.rRing, 0, Math.sin(a) * L.rRing]);
        }
        const haloRingGeo = makeTaperedTube(ringPts, 0.006 * S, 24, 6, { closed: true, profile: 'strap', aspect: 0.55 });
        const haloRing = markNamedPart(makeMesh('tome_orbit_ring', haloRingGeo, matRuneRing, false));
        haloRing.userData.allowFloat = true;
        ring1Offset.add(haloRing);
        haloRingGeo.dispose();

        const shardGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.012 * S, 0)));
        for (let i = 0; i < 4; i++) {
            const a = (i * Math.PI) * 0.5 + Math.PI * 0.25;
            const shard = makeMesh(`tome_orbit_shard_${i + 1}`, shardGeo, i % 2 === 0 ? matCrystal : matMetal, false);
            shard.position.set(Math.cos(a) * L.rRing, 0, Math.sin(a) * L.rRing);
            shard.scale.set(0.7, 1.35, 0.7);
            shard.userData.allowFloat = true;
            ring1Offset.add(shard);
        }
        shardGeo.dispose();
    }

    // 8. Standard Hardware Sockets & Physics Collider
    addSocket('pickup_center', animGroup, [0, L.totalBookH * 0.5, 0], [0, 0, 0], { provides: 'pickup' });
    addSocket('tome_grip', animGroup, [-L.bookW * 0.5, L.totalBookH * 0.5, 0], [0, 0, 0], { provides: 'tome' });
    addAutoCollider(bookBodyGroup, { name: 'col_tome_body', type: 'box', parentNode: animGroup, layer: 'pickup' });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'auto-bottom',
        rigMetrics: {}
    });
}