// Asset: avocado | Pack: food_pack | OpenPoly3D V1.0 Recipe
// Archetype: loot_pickup (culinary_food) | Rig: handheld_showcase | Pivot: bottom-center
// Blueprint: Vinyl-chibi Hass/Fuerte/Tropical avocado with halved pit, fanned slices, whole fruit & artisan platter.

export const meta = {
    id: 'avocado',
    name: 'Stylized Avocado',
    pack: 'food_pack',
    archetype: 'loot_pickup',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.28, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['collectible_pickup', 'consumable_food'],
    sceneTags: ['avocado', 'fruit', 'food', 'produce', 'culinary', 'healthy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
    parameters: {
        ripeness: { type: 'select', group: 'style', default: 'ripe_hass', options: ['ripe_hass', 'fresh_fuerte', 'golden_tropical'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        cutStyle: { type: 'select', group: 'structure', default: 'halved_with_pit', options: ['halved_with_pit', 'whole_fruit', 'sliced_fan'] },
        hasPlatterAndGarnish: { type: 'boolean', group: 'structure', default: true },
        plumpness: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.20, step: 0.05 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.80, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Ripe Hass Halves',
            values: { ripeness: 'ripe_hass', accentColor: '', cutStyle: 'halved_with_pit', hasPlatterAndGarnish: true, plumpness: 1.0, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Whole Fresh Fruit',
            values: { ripeness: 'fresh_fuerte', accentColor: '', cutStyle: 'whole_fruit', hasPlatterAndGarnish: false, plumpness: 0.85, nightMode: false, scale: 0.80 }
        },
        grand_max: {
            label: 'Grand Sliced Platter',
            values: { ripeness: 'ripe_hass', accentColor: '', cutStyle: 'sliced_fan', hasPlatterAndGarnish: true, plumpness: 1.15, nightMode: false, scale: 1.20 }
        },
        night_or_state: {
            label: 'Luminous Dew Harvest',
            values: { ripeness: 'golden_tropical', accentColor: '#FF9E2C', cutStyle: 'halved_with_pit', hasPlatterAndGarnish: true, plumpness: 1.05, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Standalone Fan Slices',
            values: { ripeness: 'fresh_fuerte', accentColor: '#FF5252', cutStyle: 'sliced_fan', hasPlatterAndGarnish: false, plumpness: 0.95, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['artisan_sourdough_toast', 'fresh_lime_pitcher', 'rustic_guacamole_bowl', 'cozy_wooden_cutting_board'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, rand, strictLayout, inferPropVfxRoleProfile,
        makeGroup, makeMat, makeMesh,
        makeLatheProfile, makeLoftSurface, makeBeveledExtrude, makeRoundedBox,
        makeRecessedPanel, makeTaperedTube, makeCurvedPatch, makeFaceted,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const ripeness = pick(options.ripeness, ['ripe_hass', 'fresh_fuerte', 'golden_tropical'], 'ripe_hass');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const cutStyle = pick(options.cutStyle, ['halved_with_pit', 'whole_fruit', 'sliced_fan'], 'halved_with_pit');
    const hasPlatterAndGarnish = options.hasPlatterAndGarnish !== undefined ? Boolean(options.hasPlatterAndGarnish) : true;
    const plumpness = clamp(options.plumpness, 0.85, 1.20, 1.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.80, 1.25, 1.0);

    setAppliedOptions({ ripeness, accentColor, cutStyle, hasPlatterAndGarnish, plumpness, nightMode, scale: S });

    inferPropVfxRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags
    });

    const PALETTES = {
        ripe_hass: {
            skin: '#2B3824', rim: '#68A334', flesh: '#DCE46E', hollow: '#BCC452',
            pit: '#7A3E1E', leaf: '#3B8C4A', stem: '#6E4C2E',
            board: '#9C6B3F', limeRind: '#4A9C38', limePulp: '#B8E04A',
            accent: '#E85D4A', dew: '#D8F8FF', nightGlow: '#FF9E2C'
        },
        fresh_fuerte: {
            skin: '#2F6130', rim: '#58A83E', flesh: '#E4EE88', hollow: '#C4D066',
            pit: '#8B4E24', leaf: '#459B52', stem: '#7A5634',
            board: '#B48454', limeRind: '#3E8F32', limePulp: '#C6EA58',
            accent: '#FF6B4A', dew: '#E0FAFF', nightGlow: '#7CFF6B'
        },
        golden_tropical: {
            skin: '#4B6626', rim: '#88B432', flesh: '#F0DC6C', hollow: '#D2BC4C',
            pit: '#62321A', leaf: '#4C9A42', stem: '#684628',
            board: '#7A4F2C', limeRind: '#58A430', limePulp: '#D8EC5A',
            accent: '#FF9E2C', dew: '#FFF4C8', nightGlow: '#FF9E2C'
        }
    };
    const pal = PALETTES[ripeness] || PALETTES.ripe_hass;
    const accentHex = resolveHex(accentColor, pal.accent);
    const glowHex = resolveHex(accentColor, pal.nightGlow);

    const L = strictLayout({
        S,
        rBelly: 0.105 * plumpness * S,
        fruitH: 0.295 * S,
        halfD: 0.088 * plumpness * S,
        rPit: 0.052 * plumpness * S,
        rStem: 0.017 * S,
        boardW: 0.44 * S,
        boardH: 0.036 * S,
        boardD: 0.34 * S,
        boardBorder: 0.028 * S,
        boardRecess: 0.010 * S,
        handleLen: 0.115 * S,
        handleW: 0.078 * S,
        rLime: 0.056 * S,
        baseY: hasPlatterAndGarnish ? (0.036 - 0.010) * S : 0,
        centerY: (hasPlatterAndGarnish ? 0.14 : 0.12) * S
    });

    const matSkin = makeMat('mat_avocado_skin', 'organic_skin', {
        color: pal.skin, roughness: 0.80, metalness: 0.02,
        microKind: 'hide_wrinkle', normalScale: 1.35, aoMode: 'warm'
    });
    const matFleshRim = makeMat('mat_avocado_rim', 'organic_skin', {
        color: pal.rim, roughness: 0.48, metalness: 0.02, aoMode: 'warm'
    });
    const matFlesh = makeMat('mat_avocado_flesh', 'organic_skin', {
        color: pal.flesh, roughness: 0.40, metalness: 0.02, aoMode: 'warm'
    });
    const matHollow = makeMat('mat_avocado_hollow', 'organic_skin', {
        color: pal.hollow, roughness: 0.56, metalness: 0.02, aoMode: 'warm'
    });
    const matPit = makeMat('mat_avocado_pit', 'wood_natural', {
        color: pal.pit, roughness: 0.14, metalness: 0.04,
        clearcoat: 0.72, clearcoatRoughness: 0.12, microKind: 'wood', normalScale: 0.45
    });
    const matStem = makeMat('mat_avocado_stem', 'wood_natural', {
        color: pal.stem, roughness: 0.86, metalness: 0.0, microKind: 'bark'
    });
    const matLeaf = makeMat('mat_avocado_leaf', 'organic_skin', {
        color: pal.leaf, roughness: 0.34, metalness: 0.02, aoMode: 'warm'
    });
    const matBoard = makeMat('mat_serving_board', 'wood_natural', {
        color: pal.board, roughness: 0.76, metalness: 0.02, microKind: 'wood', normalScale: 0.85
    });
    const matBrass = makeMat('mat_board_grommet', 'metal_hardware', {
        color: '#D4A24C', roughness: 0.26, metalness: 0.56, hdrMetalness: 0.88
    });
    const matLimeRind = makeMat('mat_lime_rind', 'organic_skin', {
        color: pal.limeRind, roughness: 0.62, metalness: 0.02, microKind: 'cork', normalScale: 0.7, aoMode: 'warm'
    });
    const matLimePith = makeMat('mat_lime_pith', 'organic_skin', {
        color: '#F4F8E0', roughness: 0.70, metalness: 0.0, aoMode: 'warm'
    });
    const matLimePulp = makeMat('mat_lime_pulp', 'organic_skin', {
        color: pal.limePulp, roughness: 0.16, metalness: 0.04,
        clearcoat: 0.55, clearcoatRoughness: 0.14, aoMode: 'warm'
    });
    const matSalt = makeMat('mat_sea_salt', 'stone_mineral', {
        color: '#FAF6EE', roughness: 0.18, metalness: 0.06
    });
    const matChili = makeMat('mat_chili_flake', 'cloth_accent', {
        color: accentHex, roughness: 0.44, metalness: 0.02
    });
    const matDew = makeMat('mat_dew_core', 'emissive_core', {
        color: pal.dew, roughness: 0.10, metalness: 0.06,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.35 : 0.06,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.06,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.35, nightUseAccent: true
    });

    const matStickerDecal = makeCanvasDecal('mat_produce_sticker', (ctx, w, h) => {
        const cx = w * 0.5, cy = h * 0.5, r = w * 0.46;
        ctx.fillStyle = '#FFF6E5';
        ctx.beginPath();
        ctx.arc(cx, cy, r, 0, Math.PI * 2);
        ctx.fill();
        ctx.lineWidth = w * 0.055;
        ctx.strokeStyle = '#3B8C4A';
        ctx.beginPath();
        ctx.arc(cx, cy, r * 0.86, 0, Math.PI * 2);
        ctx.stroke();
        ctx.fillStyle = '#2E6F40';
        ctx.font = `bold ${Math.round(w * 0.16)}px sans-serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('ORGANIC', cx, cy - h * 0.14, w * 0.68);
        ctx.fillStyle = '#D4822A';
        ctx.font = `bold ${Math.round(w * 0.21)}px sans-serif`;
        ctx.fillText('HASS', cx, cy + h * 0.08, w * 0.64);
        ctx.fillStyle = '#5A3A22';
        ctx.font = `bold ${Math.round(w * 0.11)}px sans-serif`;
        ctx.fillText('#4225', cx, cy + h * 0.28, w * 0.50);
    }, { width: 256, height: 256, clipCircle: true, roughness: 0.30, metalness: 0.04 });

    const matBoardStamp = makeCanvasDecal('mat_board_stamp', (ctx, w, h) => {
        const cx = w * 0.5, cy = h * 0.5, r = w * 0.44;
        ctx.strokeStyle = '#4A2C14';
        ctx.lineWidth = w * 0.05;
        ctx.beginPath();
        ctx.arc(cx, cy, r, 0, Math.PI * 2);
        ctx.stroke();
        ctx.fillStyle = '#4A2C14';
        ctx.beginPath();
        ctx.ellipse(cx, cy, r * 0.28, r * 0.42, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#9C6B3F';
        ctx.beginPath();
        ctx.arc(cx, cy + r * 0.10, r * 0.14, 0, Math.PI * 2);
        ctx.fill();
    }, { width: 256, height: 256, clipCircle: true, roughness: 0.82, metalness: 0.0 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.ripeness] || PALETTES.ripe_hass;
        const aHex = rHex(applied.accentColor, p.accent);
        const gHex = rHex(applied.accentColor, p.nightGlow);
        if (matByName.mat_avocado_skin) matByName.mat_avocado_skin.color.set(p.skin);
        if (matByName.mat_avocado_rim) matByName.mat_avocado_rim.color.set(p.rim);
        if (matByName.mat_avocado_flesh) matByName.mat_avocado_flesh.color.set(p.flesh);
        if (matByName.mat_avocado_hollow) matByName.mat_avocado_hollow.color.set(p.hollow);
        if (matByName.mat_avocado_pit) matByName.mat_avocado_pit.color.set(p.pit);
        if (matByName.mat_avocado_leaf) matByName.mat_avocado_leaf.color.set(p.leaf);
        if (matByName.mat_avocado_stem) matByName.mat_avocado_stem.color.set(p.stem);
        if (matByName.mat_serving_board) matByName.mat_serving_board.color.set(p.board);
        if (matByName.mat_lime_rind) matByName.mat_lime_rind.color.set(p.limeRind);
        if (matByName.mat_lime_pulp) matByName.mat_lime_pulp.color.set(p.limePulp);
        if (matByName.mat_chili_flake) matByName.mat_chili_flake.color.set(aHex);
        if (matByName.mat_dew_core) {
            matByName.mat_dew_core.color.set(p.dew);
            setDayEmissive(matByName.mat_dew_core, gHex, 0.06);
            setNightEmissive(matByName.mat_dew_core, gHex, 1.35);
        }
    });

    const makePearProfile = (scaleW, scaleH, count = 20) => {
        const pts = [];
        const halfH = scaleH * 0.5;
        for (let i = 0; i < count; i++) {
            const ang = (i / count) * Math.PI * 2;
            const t = Math.sin(ang);
            const rx = scaleW * (0.86 - 0.26 * t - 0.06 * t * t);
            pts.push([Math.cos(ang) * rx, t * halfH]);
        }
        return pts;
    };

    const makeLeafAssembly = (prefix, len, wid, parent, pos, rot) => {
        const leafGrp = makeGroup(`${prefix}_grp`);
        leafGrp.position.set(pos[0], pos[1], pos[2]);
        leafGrp.rotation.set(rot[0], rot[1], rot[2]);
        const bladeGeo = makeCurvedPatch(wid, len, 0.005 * S, 0.22, -0.35, { segX: 5, segY: 7, oval: 0.94 });
        const blade = makeMesh(`${prefix}_blade`, bladeGeo, matLeaf);
        blade.position.set(0, len * 0.45, 0);
        leafGrp.add(blade);
        bladeGeo.dispose();

        const veinGeo = makeTaperedTube(
            [[0, 0, 0], [0, len * 0.45, 0.004 * S], [0, len * 0.88, -0.004 * S]],
            [0.0045 * S, 0.003 * S, 0.0012 * S], 6, 5
        );
        leafGrp.add(makeMesh(`${prefix}_vein`, veinGeo, matStem));
        veinGeo.dispose();
        parent.add(leafGrp);
        return leafGrp;
    };

    const buildAvocadoHalf = (prefix, withPit, addLeaves, addSticker) => {
        const grp = makeGroup(`${prefix}_grp`);
        const unitPear = makePearProfile(L.rBelly, L.fruitH, 20);
        const rimPear = makePearProfile(L.rBelly * 0.91, L.fruitH * 0.92, 20);
        const corePear = makePearProfile(L.rBelly * 0.78, L.fruitH * 0.80, 20);
        const pitY = -L.fruitH * 0.12;

        const skinGeo = makeLoftSurface(
            [[0, 0, -L.halfD], [0, 0, -L.halfD * 0.72], [0, 0, -L.halfD * 0.35], [0, 0, 0]],
            [
                { t: 0.0, profile: unitPear, scaleX: 0.18, scaleY: 0.18 },
                { t: 0.22, profile: unitPear, scaleX: 0.64, scaleY: 0.66 },
                { t: 0.62, profile: unitPear, scaleX: 0.94, scaleY: 0.95 },
                { t: 1.0, profile: unitPear, scaleX: 1.0, scaleY: 1.0 }
            ],
            { tubularSeg: 10, radialSeg: 20, normalHint: [1, 0, 0], binormalHint: [0, 1, 0], smoothCapNormals: true }
        );
        const skinMesh = markNamedPart(makeMesh(`${prefix}_skin`, skinGeo, matSkin));
        grp.add(skinMesh);
        skinGeo.dispose();

        const rimGeo = makeBeveledExtrude(rimPear, 0.012 * S, 0.004 * S, { axis: 'z', bevelSegments: 2, smoothBevel: true });
        const rimMesh = makeMesh(`${prefix}_flesh_rim`, rimGeo, matFleshRim);
        rimMesh.position.set(0, 0, 0.002 * S);
        grp.add(rimMesh);
        rimGeo.dispose();

        const coreGeo = makeBeveledExtrude(corePear, 0.010 * S, 0.004 * S, { axis: 'z', bevelSegments: 2, smoothBevel: true });
        const coreMesh = markNamedPart(makeMesh(`${prefix}_flesh_core`, coreGeo, matFlesh));
        coreMesh.position.set(0, 0, 0.010 * S);
        grp.add(coreMesh);
        coreGeo.dispose();

        const cradleGeo = makeLatheProfile([
            [L.rPit * 0.76, 0], [L.rPit * 1.08, 0], [L.rPit * 1.14, 0.009 * S], [L.rPit * 0.86, 0.010 * S], [L.rPit * 0.76, 0]
        ], 16);
        const cradleMesh = makeMesh(`${prefix}_pit_cradle`, cradleGeo, matHollow);
        cradleMesh.rotation.x = Math.PI * 0.5;
        cradleMesh.position.set(0, pitY, 0.012 * S);
        grp.add(cradleMesh);
        cradleGeo.dispose();

        if (withPit) {
            const pitGeo = makeLatheProfile([
                [0, -L.rPit * 1.08], [L.rPit * 0.62, -L.rPit * 0.96], [L.rPit * 0.98, -L.rPit * 0.35],
                [L.rPit * 0.94, L.rPit * 0.25], [L.rPit * 0.66, L.rPit * 0.82], [L.rPit * 0.28, L.rPit * 1.12],
                [0, L.rPit * 1.18]
            ], 18, [0.92, 1.0, 0.88]);
            const pitMesh = markNamedPart(makeMesh(`${prefix}_pit`, pitGeo, matPit));
            pitMesh.position.set(0, pitY, 0.018 * S);
            grp.add(pitMesh);
            pitGeo.dispose();

            const hilumGeo = new THREE.SphereGeometry(L.rPit * 0.16, 8, 6);
            const hilumMesh = makeMesh(`${prefix}_pit_hilum`, hilumGeo, matStem);
            hilumMesh.position.set(0, pitY + L.rPit * 1.04, 0.022 * S);
            hilumMesh.scale.set(1.2, 0.55, 0.9);
            grp.add(hilumMesh);
            hilumGeo.dispose();
        } else {
            const hollowGeo = makeLatheProfile([
                [0, 0.002 * S], [L.rPit * 0.74, 0.004 * S], [L.rPit * 0.92, 0.012 * S],
                [L.rPit * 0.72, 0.013 * S], [0, 0.006 * S]
            ], 16);
            const hollowMesh = makeMesh(`${prefix}_pit_hollow`, hollowGeo, matHollow);
            hollowMesh.rotation.x = Math.PI * 0.5;
            hollowMesh.position.set(0, pitY, 0.009 * S);
            grp.add(hollowMesh);
            hollowGeo.dispose();
        }

        const stemGeo = makeLatheProfile([
            [0, -0.004 * S], [L.rStem * 0.95, -0.004 * S], [L.rStem * 0.72, 0.018 * S], [0, 0.022 * S]
        ], 10);
        const stemMesh = makeMesh(`${prefix}_stem_nub`, stemGeo, matStem);
        stemMesh.position.set(0, L.fruitH * 0.48, -L.halfD * 0.24);
        stemMesh.rotation.x = -0.18;
        grp.add(stemMesh);
        stemGeo.dispose();

        if (addLeaves) {
            makeLeafAssembly(`${prefix}_leaf_a`, 0.095 * S, 0.044 * S, grp,
                [0.012 * S, L.fruitH * 0.48, -L.halfD * 0.26], [-0.45, 0.35, -0.82]);
            makeLeafAssembly(`${prefix}_leaf_b`, 0.072 * S, 0.034 * S, grp,
                [-0.010 * S, L.fruitH * 0.47, -L.halfD * 0.30], [-0.58, -0.42, 0.92]);
        }

        if (addSticker) {
            mountSurfaceDecal(`${prefix}_produce_decal`, skinMesh, matStickerDecal, [0.056 * S, 0.056 * S], {
                face: '-z', shape: 'circle', surfaceOffset: 0.0045, conformToSurface: 'auto',
                offsetUV: [0, 0.02 * S], parent: grp
            });
        }

        return { group: grp, skinMesh, coreMesh };
    };

    if (hasPlatterAndGarnish) {
        const boardGeo = makeRecessedPanel(L.boardW, L.boardH, L.boardD, L.boardBorder, L.boardRecess, 0.007 * S, { upAxis: '+y' });
        const boardMesh = markNamedPart(makeMesh('platter_board', boardGeo, matBoard));
        boardMesh.position.set(0, L.boardH * 0.5, 0);
        animGroup.add(boardMesh);
        boardGeo.dispose();

        const handleGeo = makeRoundedBox(L.handleLen, L.boardH * 0.78, L.handleW, 0.014 * S, 2, 2.35);
        const handleMesh = makeMesh('platter_handle', handleGeo, matBoard);
        handleMesh.position.set(-L.boardW * 0.5 - L.handleLen * 0.38, L.boardH * 0.44, 0);
        animGroup.add(handleMesh);
        handleGeo.dispose();

        const gromGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0.012 * S, -0.015 * S], [0.021 * S, -0.015 * S], [0.021 * S, 0.015 * S],
            [0.012 * S, 0.015 * S], [0.012 * S, -0.015 * S]
        ], 14));
        const gromMesh = makeMesh('platter_handle_grommet', gromGeo, matBrass);
        gromMesh.position.set(-L.boardW * 0.5 - L.handleLen * 0.62, L.boardH * 0.44, 0);
        animGroup.add(gromMesh);
        gromGeo.dispose();

        mountSurfaceDecal('platter_brand_stamp', handleMesh, matBoardStamp, [0.044 * S, 0.044 * S], {
            face: '+y', shape: 'circle', surfaceOffset: 0.0045, offsetUV: [0.016 * S, 0], parent: animGroup
        });

        const limeGrp = makeGroup('garnish_lime_wedge');
        const limeRindPts = [];
        const limePithPts = [];
        const limePulpPts = [];
        const arcSegs = 12;
        for (let i = 0; i <= arcSegs; i++) {
            const a = Math.PI + (i / arcSegs) * Math.PI;
            limeRindPts.push([Math.cos(a) * L.rLime, Math.sin(a) * L.rLime]);
            limePithPts.push([Math.cos(a) * L.rLime * 0.88, Math.sin(a) * L.rLime * 0.88]);
            limePulpPts.push([Math.cos(a) * L.rLime * 0.78, Math.sin(a) * L.rLime * 0.78]);
        }
        limeRindPts.push([0, 0.006 * S]);
        limePithPts.push([0, 0.004 * S]);
        limePulpPts.push([0, 0.002 * S]);

        const rindGeo = makeBeveledExtrude(limeRindPts, 0.032 * S, 0.004 * S, { axis: 'z', bevelSegments: 2 });
        limeGrp.add(markNamedPart(makeMesh('lime_wedge_rind', rindGeo, matLimeRind)));
        rindGeo.dispose();

        const pithGeo = makeBeveledExtrude(limePithPts, 0.038 * S, 0.002 * S, { axis: 'z', bevelSegments: 1 });
        limeGrp.add(makeMesh('lime_wedge_pith', pithGeo, matLimePith));
        pithGeo.dispose();

        const pulpGeo = makeBeveledExtrude(limePulpPts, 0.044 * S, 0.002 * S, { axis: 'z', bevelSegments: 1 });
        limeGrp.add(makeMesh('lime_wedge_pulp', pulpGeo, matLimePulp));
        pulpGeo.dispose();

        limeGrp.position.set(L.boardW * 0.30, L.baseY + L.rLime * 0.86, L.boardD * 0.24);
        limeGrp.rotation.set(0.22, -0.58, 0.14);
        animGroup.add(limeGrp);

        const herbGrp = makeGroup('garnish_herb_sprig');
        const herbStemGeo = makeTaperedTube(
            [[0, 0, 0], [0.025 * S, 0.012 * S, -0.018 * S], [0.052 * S, 0.016 * S, -0.042 * S]],
            [0.0038 * S, 0.0028 * S, 0.0018 * S], 6, 5
        );
        herbGrp.add(makeMesh('herb_sprig_stem', herbStemGeo, matLeaf));
        herbStemGeo.dispose();
        makeLeafAssembly('herb_leaf_1', 0.042 * S, 0.030 * S, herbGrp, [0.015 * S, 0.008 * S, -0.010 * S], [-1.15, 0.4, -0.6]);
        makeLeafAssembly('herb_leaf_2', 0.038 * S, 0.028 * S, herbGrp, [0.035 * S, 0.012 * S, -0.026 * S], [-1.20, -0.5, 0.7]);
        makeLeafAssembly('herb_leaf_3', 0.034 * S, 0.025 * S, herbGrp, [0.050 * S, 0.015 * S, -0.040 * S], [-1.10, 0.1, -0.2]);
        herbGrp.position.set(-L.boardW * 0.32, L.baseY + 0.003 * S, L.boardD * 0.25);
        animGroup.add(herbGrp);

        const crystalGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.0075 * S, 0)));
        const spiceSpecs = [
            ['sea_salt_1', -0.05, 0.10, matSalt, 1.0],
            ['sea_salt_2', 0.06, 0.11, matSalt, 0.85],
            ['sea_salt_3', 0.12, -0.09, matSalt, 0.92],
            ['chili_flake_1', -0.02, 0.12, matChili, 0.88],
            ['chili_flake_2', 0.09, 0.07, matChili, 0.82]
        ];
        for (const [spName, sx, sz, spMat, sc] of spiceSpecs) {
            const sp = makeMesh(spName, crystalGeo, spMat);
            sp.position.set(sx * S, L.baseY + 0.004 * S, sz * S);
            sp.rotation.set(rand() * 1.4, rand() * 3.1, rand() * 1.4);
            sp.scale.set(sc * 1.2, sc * 0.55, sc);
            animGroup.add(sp);
        }
        crystalGeo.dispose();
    }

    const dewGeo = new THREE.SphereGeometry(0.0075 * S, 8, 6);

    if (cutStyle === 'whole_fruit') {
        const wholeGrp = makeGroup('avocado_whole_grp');
        const wholeGeo = makeLatheProfile([
            [0, 0], [L.rBelly * 0.52, 0.010 * S], [L.rBelly * 0.92, L.fruitH * 0.18],
            [L.rBelly * 1.02, L.fruitH * 0.36], [L.rBelly * 0.90, L.fruitH * 0.56],
            [L.rBelly * 0.68, L.fruitH * 0.76], [L.rBelly * 0.42, L.fruitH * 0.93],
            [L.rStem * 1.1, L.fruitH], [0, L.fruitH]
        ], 22, [1.0, 1.0, 0.94]);
        const wholeMesh = markNamedPart(makeMesh('avocado_whole_body', wholeGeo, matSkin));
        wholeGrp.add(wholeMesh);
        wholeGeo.dispose();

        const calyxGeo = makeLatheProfile([
            [0, 0], [L.rStem * 1.35, 0], [L.rStem * 1.05, 0.014 * S], [0, 0.016 * S]
        ], 12);
        const calyxMesh = makeMesh('avocado_stem_calyx', calyxGeo, matStem);
        calyxMesh.position.set(0, L.fruitH - 0.005 * S, 0);
        wholeGrp.add(calyxMesh);
        calyxGeo.dispose();

        const twigGeo = makeTaperedTube(
            [[0, L.fruitH + 0.005 * S, 0], [0.008 * S, L.fruitH + 0.032 * S, -0.004 * S], [0.018 * S, L.fruitH + 0.052 * S, -0.010 * S]],
            [L.rStem * 0.62, L.rStem * 0.48, L.rStem * 0.42], 8, 7
        );
        wholeGrp.add(markNamedPart(makeMesh('avocado_stem_twig', twigGeo, matStem)));
        twigGeo.dispose();

        const capGeo = makeLatheProfile([
            [0, 0], [L.rStem * 0.46, 0], [L.rStem * 0.36, 0.007 * S], [0, 0.008 * S]
        ], 10);
        const capMesh = makeMesh('avocado_stem_cut_cap', capGeo, matBoard);
        capMesh.position.set(0.018 * S, L.fruitH + 0.051 * S, -0.010 * S);
        capMesh.rotation.set(-0.24, 0, -0.32);
        wholeGrp.add(capMesh);
        capGeo.dispose();

        makeLeafAssembly('avocado_whole_leaf_1', 0.115 * S, 0.052 * S, wholeGrp,
            [0.010 * S, L.fruitH + 0.014 * S, 0.004 * S], [0.35, 0.42, -0.95]);
        makeLeafAssembly('avocado_whole_leaf_2', 0.088 * S, 0.040 * S, wholeGrp,
            [-0.008 * S, L.fruitH + 0.010 * S, -0.006 * S], [-0.28, -0.55, 1.02]);

        const bumpGeo = new THREE.SphereGeometry(0.012 * S, 8, 6);
        for (const [bi, az, yFrac] of [[1, 0.4, 0.42], [2, 1.8, 0.34], [3, 3.2, 0.50], [4, 4.7, 0.28]]) {
            const rad = L.rBelly * (yFrac < 0.45 ? 0.96 : 0.84);
            const bump = makeMesh(`avocado_skin_nodule_${bi}`, bumpGeo, matSkin);
            bump.position.set(Math.cos(az) * rad, L.fruitH * yFrac, Math.sin(az) * rad * 0.94);
            bump.scale.set(1.1, 0.85, 0.65);
            wholeGrp.add(bump);
        }
        bumpGeo.dispose();

        const blossomGeo = makeLatheProfile([
            [0, 0], [0.014 * S, 0], [0.010 * S, 0.006 * S], [0, 0.005 * S]
        ], 10);
        const blossomMesh = makeMesh('avocado_blossom_scar', blossomGeo, matStem);
        blossomMesh.position.set(0, 0.001 * S, 0);
        wholeGrp.add(blossomMesh);
        blossomGeo.dispose();

        mountSurfaceDecal('avocado_whole_sticker', wholeMesh, matStickerDecal, [0.058 * S, 0.058 * S], {
            face: '+z', shape: 'circle', surfaceOffset: 0.0045, conformToSurface: 'auto',
            offsetUV: [0.018 * S, 0.032 * S], parent: wholeGrp
        });

        for (const [di, dx, dy, dz, ds] of [
            [1, 0.048, 0.72, 0.056, 1.0],
            [2, -0.058, 0.56, 0.068, 0.82],
            [3, 0.024, 0.98, 0.030, 0.90]
        ]) {
            const dew = makeMesh(`avocado_dew_${di}`, dewGeo, matDew);
            dew.position.set(dx * S, L.fruitH * dy, dz * S);
            dew.scale.set(ds, ds * 0.75, ds);
            wholeGrp.add(dew);
        }

        wholeGrp.position.set(0, L.baseY - 0.004 * S, 0);
        wholeGrp.rotation.set(0.06, 0.18, -0.08);
        animGroup.add(wholeGrp);
    } else if (cutStyle === 'halved_with_pit') {
        const heroHalf = buildAvocadoHalf('avocado_hero', true, false, false);
        heroHalf.group.rotation.set(-Math.PI * 0.42, 0.16, -0.10);
        heroHalf.group.position.set(0.068 * S, L.baseY + L.halfD * 0.92, 0.042 * S);
        animGroup.add(heroHalf.group);

        const compHalf = buildAvocadoHalf('avocado_companion', false, true, true);
        compHalf.group.rotation.set(-Math.PI * 0.16, -0.36, 0.14);
        compHalf.group.position.set(-0.088 * S, L.baseY + L.fruitH * 0.44, -0.042 * S);
        animGroup.add(compHalf.group);

        for (const [di, dx, dy, dz, ds] of [
            [1, 0.044, 0.085, 0.072, 1.0],
            [2, 0.095, 0.072, 0.018, 0.85],
            [3, -0.075, 0.245, -0.015, 0.92]
        ]) {
            const dew = makeMesh(`avocado_dew_${di}`, dewGeo, matDew);
            dew.position.set(dx * S, L.baseY + dy * S, dz * S);
            dew.scale.set(ds, ds * 0.72, ds);
            animGroup.add(dew);
        }
    } else {
        const heroHalf = buildAvocadoHalf('avocado_hero', true, true, true);
        heroHalf.group.rotation.set(-Math.PI * 0.36, 0.24, -0.08);
        heroHalf.group.position.set(-0.085 * S, L.baseY + L.halfD * 1.05, -0.012 * S);
        animGroup.add(heroHalf.group);

        const buildCrescentSlice = (idx, pos, rotY, tiltX) => {
            const sliceGrp = makeGroup(`avocado_slice_${idx}_grp`);
            const outerR = 0.088 * plumpness * S;
            const innerR = 0.042 * plumpness * S;
            const skinPts = [];
            const rimPts = [];
            const corePts = [];
            const steps = 10;
            for (let i = 0; i <= steps; i++) {
                const a = -0.25 + (i / steps) * (Math.PI + 0.50);
                skinPts.push([Math.cos(a) * outerR, Math.sin(a) * outerR]);
                rimPts.push([Math.cos(a) * (outerR - 0.008 * S), Math.sin(a) * (outerR - 0.008 * S)]);
                corePts.push([Math.cos(a) * (outerR - 0.016 * S), Math.sin(a) * (outerR - 0.016 * S)]);
            }
            for (let i = steps; i >= 0; i--) {
                const a = -0.25 + (i / steps) * (Math.PI + 0.50);
                skinPts.push([Math.cos(a) * innerR, Math.sin(a) * innerR]);
                rimPts.push([Math.cos(a) * (innerR + 0.002 * S), Math.sin(a) * (innerR + 0.002 * S)]);
                corePts.push([Math.cos(a) * (innerR + 0.005 * S), Math.sin(a) * (innerR + 0.005 * S)]);
            }

            const sSkinGeo = makeBeveledExtrude(skinPts, 0.018 * S, 0.003 * S, { axis: 'z', bevelSegments: 2 });
            sliceGrp.add(makeMesh(`avocado_slice_${idx}_skin`, sSkinGeo, matSkin));
            sSkinGeo.dispose();

            const sRimGeo = makeBeveledExtrude(rimPts, 0.024 * S, 0.002 * S, { axis: 'z', bevelSegments: 1 });
            sliceGrp.add(makeMesh(`avocado_slice_${idx}_rim`, sRimGeo, matFleshRim));
            sRimGeo.dispose();

            const sCoreGeo = makeBeveledExtrude(corePts, 0.030 * S, 0.002 * S, { axis: 'z', bevelSegments: 1 });
            sliceGrp.add(markNamedPart(makeMesh(`avocado_slice_${idx}_flesh`, sCoreGeo, matFlesh)));
            sCoreGeo.dispose();

            sliceGrp.rotation.set(-Math.PI * 0.5 + tiltX, rotY, 0);
            sliceGrp.position.set(pos[0], pos[1], pos[2]);
            animGroup.add(sliceGrp);
        };

        buildCrescentSlice(1, [0.072 * S, L.baseY + 0.018 * S, -0.055 * S], -0.42, 0.12);
        buildCrescentSlice(2, [0.098 * S, L.baseY + 0.024 * S, 0.005 * S], -0.15, 0.16);
        buildCrescentSlice(3, [0.082 * S, L.baseY + 0.020 * S, 0.068 * S], 0.18, 0.10);

        for (const [di, dx, dy, dz, ds] of [
            [1, -0.070, 0.105, 0.018, 1.0],
            [2, 0.088, 0.044, 0.008, 0.85],
            [3, 0.072, 0.040, -0.052, 0.78]
        ]) {
            const dew = makeMesh(`avocado_dew_${di}`, dewGeo, matDew);
            dew.position.set(dx * S, L.baseY + dy * S, dz * S);
            dew.scale.set(ds, ds * 0.70, ds);
            animGroup.add(dew);
        }
    }

    dewGeo.dispose();

    addSocket('pickup_center', animGroup, [0, L.centerY, 0], [0, 0, 0], { provides: 'pickup' });
    addAutoCollider(animGroup, { name: 'col_avocado_main', type: 'box', parentNode: animGroup, layer: 'pickup' });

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