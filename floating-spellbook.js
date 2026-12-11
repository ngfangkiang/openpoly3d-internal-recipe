// Asset: floating_spellbook | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Archetype: loot_pickup | Rig: handheld_showcase | Style: vinyl_chibi
// Articulated levitating grimoire with hinged covers, illuminated pages, skinned silk bookmark, arcane core, and orbiting rune ring.

export const meta = {
    id: 'floating_spellbook',
    name: 'Floating Spellbook',
    pack: 'loot_pack',
    archetype: 'loot_pickup',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.34, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['collectible_pickup', 'arcane_tome', 'floating_relic'],
    sceneTags: ['spellbook', 'grimoire', 'tome', 'magic', 'floating', 'arcane', 'loot', 'pickup', 'fantasy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
    parameters: {
        rarity: { type: 'select', group: 'style', default: 'epic', options: ['rare', 'epic', 'legendary'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        openAmount: { type: 'number', group: 'proportion', default: 0.78, min: 0.15, max: 1.0, step: 0.05 },
        hasOrbitingRunes: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Arcane Grimoire', values: { rarity: 'epic', accentColor: '', openAmount: 0.78, hasOrbitingRunes: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Pocket Codex', values: { rarity: 'rare', accentColor: '', openAmount: 0.25, hasOrbitingRunes: false, nightMode: false, scale: 0.80 } },
        grand_max: { label: 'Archmage Tome', values: { rarity: 'legendary', accentColor: '', openAmount: 0.95, hasOrbitingRunes: true, nightMode: false, scale: 1.22 } },
        night_or_state: { label: 'Astral Midnight Rite', values: { rarity: 'epic', accentColor: '#00E5FF', openAmount: 0.82, hasOrbitingRunes: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Crimson Relic Folio', values: { rarity: 'legendary', accentColor: '#FF3B6B', openAmount: 0.60, hasOrbitingRunes: false, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['golden_elixir_flask', 'arcane_crystal_staff', 'stylized_treasure_chest', 'golden_arcane_vortex_rune'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeOffsetGroup, mountPivotAtLocal, registerJoint,
        makeRoundedBox, makeLatheProfile, makeTaperedTube, makeCurvedPatch, makeFaceted,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal, makeSkinnedTube,
        inferPropVfxRoleProfile, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const rarity = pick(options.rarity, ['rare', 'epic', 'legendary'], 'epic');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const openAmount = clamp(options.openAmount, 0.15, 1.0, 0.78);
    const hasOrbitingRunes = options.hasOrbitingRunes !== undefined ? Boolean(options.hasOrbitingRunes) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.25, 1.0);

    setAppliedOptions({ rarity, accentColor, openAmount, hasOrbitingRunes, nightMode, scale: S });

    const roleProfile = inferPropVfxRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, rarity
    });

    const PALETTES = {
        rare: { leather: '#244A7C', trim: '#193257', metal: '#B8C4D0', ribbon: '#2F6FD6', glow: '#00E5FF' },
        epic: { leather: '#522C75', trim: '#381B54', metal: '#D4A24C', ribbon: '#C93B4B', glow: '#B36BFF' },
        legendary: { leather: '#7A2034', trim: '#4D1220', metal: '#E6B84C', ribbon: '#D4A24C', glow: '#FF9E2C' }
    };
    const pal = PALETTES[rarity] || PALETTES.epic;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        rSeal: 0.168 * S,
        rSealTop: 0.148 * S,
        sealH: 0.018 * S,
        bookY: 0.185 * S,
        pitchRad: 0.34,
        spineW: 0.052 * S,
        spineThick: 0.028 * S,
        coverW: 0.144 * S,
        coverThick: 0.018 * S,
        bookH: 0.214 * S,
        pageInsetX: 0.014 * S,
        pageInsetZ: 0.014 * S,
        pageBlockH: 0.022 * S,
        coreHoverY: 0.132 * S,
        rCore: 0.026 * S,
        coreH: 0.052 * S,
        rGimbal: 0.044 * S,
        rOrbitRing: 0.248 * S,
        rStud: 0.008 * S,
        foldAngle: (1 - openAmount) * 1.08 + 0.16
    });

    const markFloat = (mesh) => {
        if (mesh && mesh.userData) mesh.userData.allowFloat = true;
        return mesh;
    };

    const matStone = makeMat('mat_seal_stone', 'stone_mineral', {
        color: '#484E5A', roughness: 0.88, metalness: 0.02, weathering: roleProfile.weatheringPreset
    });
    const matLeather = makeMat('mat_book_leather', 'primary_surface', {
        color: pal.leather, roughness: 0.72, metalness: 0.03, microKind: 'leather'
    });
    const matTrim = makeMat('mat_book_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.64, metalness: 0.05, microKind: 'leather'
    });
    const matBrass = makeMat('mat_book_brass', 'metal_hardware', {
        color: pal.metal, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90, aoAxis: 'radial_y'
    });
    const matParchment = makeMat('mat_book_parchment', 'cloth_accent', {
        color: '#F4E6C8', roughness: 0.85, metalness: 0.0, microKind: 'cloth'
    });
    const matRibbon = makeMat('mat_book_ribbon', 'cloth_accent', {
        color: pal.ribbon, roughness: 0.78, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matCore = makeMat('mat_arcane_core', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.18,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.42,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.42,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });

    const matSealDecal = makeCanvasDecal('mat_seal_rune_decal', (ctx, w, h) => {
        const cx = w * 0.5, cy = h * 0.5, r = w * 0.44;
        ctx.clearRect(0, 0, w, h);
        ctx.strokeStyle = glowHex;
        ctx.lineWidth = 7;
        ctx.beginPath(); ctx.arc(cx, cy, r, 0, Math.PI * 2); ctx.stroke();
        ctx.lineWidth = 4;
        ctx.beginPath(); ctx.arc(cx, cy, r * 0.80, 0, Math.PI * 2); ctx.stroke();
        ctx.beginPath(); ctx.arc(cx, cy, r * 0.34, 0, Math.PI * 2); ctx.stroke();
        for (let i = 0; i < 6; i++) {
            const a1 = (i * Math.PI) / 3;
            const a2 = ((i + 2) * Math.PI) / 3;
            ctx.beginPath();
            ctx.moveTo(cx + Math.cos(a1) * r * 0.78, cy + Math.sin(a1) * r * 0.78);
            ctx.lineTo(cx + Math.cos(a2) * r * 0.78, cy + Math.sin(a2) * r * 0.78);
            ctx.stroke();
        }
        ctx.fillStyle = '#FFF6E5';
        for (let i = 0; i < 8; i++) {
            const a = (i * Math.PI) / 4;
            ctx.beginPath();
            ctx.arc(cx + Math.cos(a) * r * 0.90, cy + Math.sin(a) * r * 0.90, 6, 0, Math.PI * 2);
            ctx.fill();
        }
    }, {
        size: 512, clipCircle: true, roughness: 0.45, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.25 : 0.30,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.30,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.25, nightUseAccent: true
    });

    const matPageLeftDecal = makeCanvasDecal('mat_page_left_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.strokeStyle = '#7A4A28';
        ctx.lineWidth = 6;
        ctx.strokeRect(24, 24, w - 48, h - 48);
        ctx.strokeStyle = glowHex;
        ctx.lineWidth = 5;
        ctx.beginPath(); ctx.arc(w * 0.5, h * 0.42, w * 0.25, 0, Math.PI * 2); ctx.stroke();
        ctx.beginPath(); ctx.arc(w * 0.5, h * 0.42, w * 0.14, 0, Math.PI * 2); ctx.stroke();
        for (let i = 0; i < 8; i++) {
            const a = (i * Math.PI) / 4;
            ctx.beginPath();
            ctx.moveTo(w * 0.5 + Math.cos(a) * w * 0.14, h * 0.42 + Math.sin(a) * w * 0.14);
            ctx.lineTo(w * 0.5 + Math.cos(a) * w * 0.25, h * 0.42 + Math.sin(a) * w * 0.25);
            ctx.stroke();
        }
        ctx.fillStyle = '#5A3A22';
        for (let r = 0; r < 4; r++) {
            ctx.fillRect(58, h * 0.72 + r * 24, w - 116 - (r % 2) * 44, 8);
        }
    }, {
        size: 512, roughness: 0.80, metalness: 0.02,
        emissive: glowHex, emissiveIntensity: nightMode ? 0.85 : 0.18,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.18,
        nightEmissive: glowHex, nightEmissiveIntensity: 0.85, nightUseAccent: true
    });

    const matPageRightDecal = makeCanvasDecal('mat_page_right_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.strokeStyle = '#7A4A28';
        ctx.lineWidth = 6;
        ctx.strokeRect(24, 24, w - 48, h - 48);
        ctx.fillStyle = '#C93B4B';
        ctx.fillRect(56, 56, 72, 72);
        ctx.strokeStyle = '#D4A24C';
        ctx.lineWidth = 5;
        ctx.strokeRect(56, 56, 72, 72);
        ctx.fillStyle = '#FFF6E5';
        ctx.font = 'bold 48px Georgia, serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('A', 92, 94, 54);
        ctx.fillStyle = '#5A3A22';
        for (let i = 0; i < 3; i++) ctx.fillRect(148, 66 + i * 24, w - 208, 8);
        for (let i = 0; i < 4; i++) ctx.fillRect(56, 168 + i * 26, w - 116 - (i === 3 ? 60 : 0), 8);
        ctx.strokeStyle = glowHex;
        ctx.lineWidth = 6;
        ctx.beginPath();
        ctx.moveTo(w * 0.5, h * 0.62);
        ctx.lineTo(w * 0.68, h * 0.78);
        ctx.lineTo(w * 0.5, h * 0.90);
        ctx.lineTo(w * 0.32, h * 0.78);
        ctx.closePath();
        ctx.stroke();
    }, {
        size: 512, roughness: 0.80, metalness: 0.02,
        emissive: glowHex, emissiveIntensity: nightMode ? 0.85 : 0.18,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.18,
        nightEmissive: glowHex, nightEmissiveIntensity: 0.85, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.rarity] || PALETTES.epic;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_book_leather) matByName.mat_book_leather.color.set(p.leather);
        if (matByName.mat_book_trim) matByName.mat_book_trim.color.set(p.trim);
        if (matByName.mat_book_brass) matByName.mat_book_brass.color.set(p.metal);
        if (matByName.mat_book_ribbon) matByName.mat_book_ribbon.color.set(p.ribbon);
        if (matByName.mat_arcane_core) {
            matByName.mat_arcane_core.color.set(g);
            setDayEmissive(matByName.mat_arcane_core, g, 0.42);
            setNightEmissive(matByName.mat_arcane_core, g, 1.55);
        }
        if (matByName.mat_seal_rune_decal) {
            setDayEmissive(matByName.mat_seal_rune_decal, g, 0.30);
            setNightEmissive(matByName.mat_seal_rune_decal, g, 1.25);
        }
        if (matByName.mat_page_left_decal) {
            setDayEmissive(matByName.mat_page_left_decal, g, 0.18);
            setNightEmissive(matByName.mat_page_left_decal, g, 0.85);
        }
        if (matByName.mat_page_right_decal) {
            setDayEmissive(matByName.mat_page_right_decal, g, 0.18);
            setNightEmissive(matByName.mat_page_right_decal, g, 0.85);
        }
    });

    const sealGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0], [L.rSeal, 0], [L.rSeal, L.sealH * 0.45],
        [L.rSealTop, L.sealH], [0, L.sealH]
    ], 16));
    const sealMesh = markNamedPart(makeMesh('levitation_seal_plinth', sealGeo, matStone));
    animGroup.add(sealMesh);
    sealGeo.dispose();

    const sealRimGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [L.rSealTop * 0.94, L.sealH * 0.65], [L.rSeal * 1.03, L.sealH * 0.55],
        [L.rSeal * 1.03, L.sealH * 1.15], [L.rSealTop * 0.96, L.sealH * 1.20]
    ], 16));
    animGroup.add(makeMesh('levitation_seal_rim', sealRimGeo, matBrass));
    sealRimGeo.dispose();

    const decalDia = L.rSealTop * 1.80;
    mountSurfaceDecal('seal_rune_decal', sealMesh, matSealDecal, [decalDia, decalDia], {
        face: '+y', shape: 'circle', surfaceOffset: 0.0045, parent: animGroup
    });

    const studGeo = new THREE.SphereGeometry(L.rStud, 8, 6);
    for (let i = 0; i < 4; i++) {
        const a = i * Math.PI * 0.5;
        const stud = makeMesh(`seal_cardinal_stud_${i + 1}`, studGeo, matBrass);
        stud.position.set(Math.cos(a) * L.rSeal * 0.98, L.sealH * 1.15, Math.sin(a) * L.rSeal * 0.98);
        animGroup.add(stud);
    }

    const bookPivot = mountPivotAtLocal('book_pivot', animGroup, [0, L.bookY, 0], {
        role: 'floating_tome', kind: 'rigid_pivot', order: 'YXZ', axes: ['y'],
        limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: 0, spinAxis: 'y', bobAmpMeters: 0.026, bobHz: 0.65 }
    });
    const bookTiltOffset = makeOffsetGroup(bookPivot, 'book_tilt_offset', { rot: [L.pitchRad, 0, 0] });

    const spineGeo = makeRoundedBox(L.spineW, L.spineThick, L.bookH, 0.011 * S, 2, 2.35);
    bookTiltOffset.add(markFloat(markNamedPart(makeMesh('grimoire_spine', spineGeo, matLeather))));
    spineGeo.dispose();

    const ribGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.spineW * 1.08, 0.010 * S, 0.014 * S, 0.004 * S, 2, 2.4));
    for (let i = 0; i < 5; i++) {
        const zRib = (-0.36 + i * 0.18) * L.bookH;
        const rib = markFloat(makeMesh(`spine_band_rib_${i + 1}`, ribGeo, i === 2 ? matBrass : matTrim));
        rib.position.set(0, -L.spineThick * 0.44, zRib);
        bookTiltOffset.add(rib);
    }
    ribGeo.dispose();

    const spineBezelGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.028 * S, 0.010 * S, 0.036 * S, 0.005 * S, 2, 2.3));
    const spineBezel = markFloat(makeMesh('spine_crest_bezel', spineBezelGeo, matBrass));
    spineBezel.position.set(0, -L.spineThick * 0.52, 0);
    bookTiltOffset.add(spineBezel);
    spineBezelGeo.dispose();

    const spineGemGeo = makeFaceted(new THREE.OctahedronGeometry(0.011 * S, 0));
    const spineGem = markFloat(makeMesh('spine_crest_gem', spineGemGeo, matCore, false));
    spineGem.scale.set(0.95, 0.65, 1.35);
    spineGem.position.set(0, -L.spineThick * 0.62, 0);
    bookTiltOffset.add(spineGem);
    spineGemGeo.dispose();

    const tasselPivot = mountPivotAtLocal('tassel_pivot', bookTiltOffset, [0, -0.006 * S, L.bookH * 0.46], {
        role: 'cloth_chain', kind: 'rigid_pivot', order: 'XYZ', axes: ['x', 'z'],
        limitsDeg: { x: [-25, 35], z: [-25, 25] }
    });
    const tasselRes = makeSkinnedTube('bookmark_ribbon', [
        [0, 0, -0.012 * S],
        [0.005 * S, -0.032 * S, 0.020 * S],
        [-0.006 * S, -0.074 * S, 0.036 * S],
        [0.004 * S, -0.118 * S, 0.028 * S]
    ], [0.006 * S, 0.007 * S, 0.008 * S, 0.005 * S], matRibbon, {
        boneCount: 3, bonePrefix: 'tassel', parent: tasselPivot,
        profile: 'ribbon', aspect: 2.2, normalHint: [0, 0, 1]
    });
    markFloat(tasselRes.mesh);
    tasselRes.mesh.receiveShadow = false;
    for (const b of tasselRes.bones) {
        registerJoint(b, { role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-22, 22], z: [-22, 22] } });
    }
    const charmGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, -0.016 * S], [0.010 * S, -0.004 * S], [0.006 * S, 0.008 * S], [0, 0.010 * S]
    ], 10));
    const charmMesh = markFloat(makeMesh('bookmark_brass_charm', charmGeo, matBrass));
    charmMesh.position.set(...tasselRes.tipLocalPos);
    tasselRes.tipBone.add(charmMesh);
    charmGeo.dispose();

    const coverBoardGeo = makeRoundedBox(L.coverW, L.coverThick, L.bookH, 0.007 * S, 2, 2.35);
    const backFrameGeo = makeRoundedBox(L.coverW * 0.78, 0.008 * S, L.bookH * 0.78, 0.005 * S, 2, 2.3);
    const cornerCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.038 * S, L.coverThick + 0.008 * S, 0.038 * S, 0.006 * S, 2, 2.3));
    const pageW = L.coverW - L.pageInsetX * 1.4;
    const pageD = L.bookH - L.pageInsetZ * 2.0;
    const pageBlockGeo = makeRoundedBox(pageW, L.pageBlockH, pageD, 0.005 * S, 2, 2.4);
    const topSheetGeo = makeCurvedPatch(pageW * 0.96, pageD * 0.96, 0.004 * S, 0.12, 0.0, { segX: 8, segY: 4 });
    topSheetGeo.rotateX(-Math.PI * 0.5);

    for (const [side, sgn, pageDecalMat] of [['l', 1, matPageLeftDecal], ['r', -1, matPageRightDecal]]) {
        const covPivot = mountPivotAtLocal(`cover_${side}_pivot`, bookTiltOffset, [sgn * L.spineW * 0.42, 0, 0], {
            role: 'book_cover_hinge', kind: 'rigid_pivot', order: 'XYZ', axes: ['z'],
            limitsDeg: side === 'l' ? { z: [-10, 75] } : { z: [-75, 10] }
        });
        const covOffset = makeOffsetGroup(covPivot, `cover_${side}_offset`, { rot: [0, 0, sgn * L.foldAngle] });

        const board = markFloat(markNamedPart(makeMesh(`cover_${side}_board`, coverBoardGeo, matLeather)));
        board.position.set(sgn * L.coverW * 0.5, 0, 0);
        covOffset.add(board);

        const backPanel = markFloat(makeMesh(`cover_${side}_outer_inlay`, backFrameGeo, matTrim));
        backPanel.position.set(sgn * L.coverW * 0.52, -L.coverThick * 0.42, 0);
        covOffset.add(backPanel);

        for (const [ci, zSign] of [['top', -1], ['bot', 1]]) {
            const cap = markFloat(makeMesh(`cover_${side}_corner_${ci}`, cornerCapGeo, matBrass));
            cap.position.set(sgn * (L.coverW - 0.015 * S), 0, zSign * (L.bookH * 0.5 - 0.015 * S));
            covOffset.add(cap);
            const rivet = markFloat(makeMesh(`cover_${side}_rivet_${ci}`, studGeo, matBrass));
            rivet.position.set(sgn * (L.coverW - 0.022 * S), -L.coverThick * 0.62, zSign * (L.bookH * 0.5 - 0.022 * S));
            rivet.scale.setScalar(0.75);
            covOffset.add(rivet);
        }

        const claspGeo = bakeConvexEdgeHighlight(makeRoundedBox(
            side === 'r' ? 0.032 * S : 0.018 * S, 0.014 * S, 0.044 * S, 0.005 * S, 2, 2.3
        ));
        const clasp = markFloat(makeMesh(`cover_${side}_clasp`, claspGeo, matBrass));
        clasp.position.set(sgn * (L.coverW + (side === 'r' ? 0.008 : 0.002) * S), 0.004 * S, 0);
        covOffset.add(clasp);
        claspGeo.dispose();

        const pBlock = markFloat(markNamedPart(makeMesh(`pages_${side}_block`, pageBlockGeo, matParchment)));
        pBlock.position.set(sgn * (pageW * 0.5 + 0.004 * S), L.coverThick * 0.5 + L.pageBlockH * 0.46, 0);
        covOffset.add(pBlock);

        const pSheet = markFloat(makeMesh(`pages_${side}_illuminated`, topSheetGeo, matParchment));
        pSheet.position.set(sgn * (pageW * 0.5 + 0.004 * S), L.coverThick * 0.5 + L.pageBlockH + 0.003 * S, 0);
        covOffset.add(pSheet);

        mountSurfaceDecal(`pages_${side}_glyph_decal`, pBlock, pageDecalMat, [pageW * 0.88, pageD * 0.88], {
            face: '+y', surfaceOffset: 0.0075, parent: covOffset
        });
    }
    coverBoardGeo.dispose();
    backFrameGeo.dispose();
    cornerCapGeo.dispose();
    pageBlockGeo.dispose();
    topSheetGeo.dispose();

    if (openAmount >= 0.45) {
        const flutterGeo = makeCurvedPatch(pageW * 0.90, pageD * 0.92, 0.0035 * S, 0.35, 0.0, { segX: 8, segY: 4 });
        flutterGeo.rotateX(-Math.PI * 0.5);
        for (const [fi, angZ, liftY] of [[1, 0.58, 0.032], [2, -0.36, 0.038]]) {
            const fp = markFloat(makeMesh(`flutter_page_${fi}`, flutterGeo, matParchment));
            fp.position.set(Math.sin(angZ) * 0.022 * S, liftY * S + 0.020 * S, 0);
            fp.rotation.z = angZ;
            bookTiltOffset.add(fp);
        }
        flutterGeo.dispose();
    }

    if (hasOrbitingRunes) {
        const corePivot = mountPivotAtLocal('core_pivot', bookTiltOffset, [0, L.coreHoverY, 0], {
            role: 'energy_core', kind: 'rigid_pivot', order: 'XYZ', axes: ['y'],
            limitsDeg: { y: [-360, 360] },
            idleMotion: { spinRpm: 24, spinAxis: 'y', bobAmpMeters: 0.015, bobHz: 1.2 }
        });

        const crystalGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
            [0, -L.coreH], [L.rCore, 0], [0, L.coreH]
        ], 6)));
        corePivot.add(markFloat(markNamedPart(makeMesh('arcane_core_crystal', crystalGeo, matCore, false))));
        crystalGeo.dispose();

        const gimbalPts = [];
        for (let i = 0; i < 20; i++) {
            const a = (i / 20) * Math.PI * 2;
            gimbalPts.push([Math.cos(a) * L.rGimbal, 0, Math.sin(a) * L.rGimbal]);
        }
        const gimbalGeo = makeTaperedTube(gimbalPts, 0.0045 * S, 20, 6, { closed: true, profile: 'strap' });
        for (const [gi, rx, rz] of [[1, 0.48, 0.25], [2, -0.45, -0.52]]) {
            const gRing = markFloat(makeMesh(`core_gimbal_ring_${gi}`, gimbalGeo, matBrass));
            gRing.rotation.set(rx, 0, rz);
            corePivot.add(gRing);
        }
        gimbalGeo.dispose();

        const ring1Pivot = mountPivotAtLocal('ring_1_pivot', animGroup, [0, L.bookY + 0.038 * S, 0], {
            role: 'vfx_spinner', kind: 'rigid_pivot', order: 'XYZ', axes: ['y'],
            limitsDeg: { y: [-360, 360] },
            idleMotion: { spinRpm: 16, spinAxis: 'y' }
        });
        const ring1Tilt = makeOffsetGroup(ring1Pivot, 'ring_1_tilt', { rot: [0.16, 0, -0.14] });

        const orbitPts = [];
        for (let i = 0; i < 28; i++) {
            const a = (i / 28) * Math.PI * 2;
            orbitPts.push([Math.cos(a) * L.rOrbitRing, 0, Math.sin(a) * L.rOrbitRing]);
        }
        const orbitGeo = bakeConvexEdgeHighlight(makeTaperedTube(orbitPts, 0.0065 * S, 28, 6, { closed: true, profile: 'strap' }));
        ring1Tilt.add(markFloat(markNamedPart(makeMesh('orbit_arcane_ring', orbitGeo, matBrass))));
        orbitGeo.dispose();

        const shardBezelGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.024 * S, 0.032 * S, 0.016 * S, 0.004 * S, 2, 2.3));
        const shardGemGeo = makeFaceted(new THREE.OctahedronGeometry(0.013 * S, 0));
        for (let i = 0; i < 4; i++) {
            const a = (i * Math.PI) * 0.5;
            const px = Math.cos(a) * L.rOrbitRing;
            const pz = Math.sin(a) * L.rOrbitRing;
            const bezel = markFloat(makeMesh(`orbit_rune_bezel_${i + 1}`, shardBezelGeo, matBrass));
            bezel.position.set(px, 0, pz);
            bezel.rotation.y = -a + Math.PI * 0.5;
            ring1Tilt.add(bezel);

            const gem = markFloat(makeMesh(`orbit_rune_gem_${i + 1}`, shardGemGeo, matCore, false));
            gem.position.set(px, 0, pz);
            gem.scale.set(0.85, 1.45, 0.85);
            ring1Tilt.add(gem);
        }
        shardBezelGeo.dispose();
        shardGemGeo.dispose();
    }

    studGeo.dispose();

    addSocket('pickup_center', animGroup, [0, L.bookY, 0], [0, 0, 0], { provides: 'pickup' });
    addSocket('vfx_core', bookTiltOffset, [0, L.coreHoverY, 0], [0, 0, 0], { accepts: ['vfx_status', 'vfx_trail'] });
    addAutoCollider(animGroup, { name: 'col_spellbook_main', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'pickup' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'auto-bottom', rigMetrics: {}
    });
}