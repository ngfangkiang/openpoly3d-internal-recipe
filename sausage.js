// Asset: sausage | Pack: food_pack | OpenPoly3D V1.0 Recipe
// Archetype: loot_pickup | Rig: handheld_showcase | Culinary Vinyl Chibi Platter
export const meta = {
    id: 'sausage',
    name: 'Artisan Grilled Sausage',
    pack: 'food_pack',
    archetype: 'loot_pickup',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.28, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['collectible_pickup', 'consumable_food'],
    sceneTags: ['sausage', 'food', 'grilled', 'bratwurst', 'culinary', 'pickup', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
    parameters: {
        style: { type: 'select', group: 'style', default: 'smoked_bratwurst', options: ['smoked_bratwurst', 'spicy_chorizo', 'herb_banger'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        linkCount: { type: 'number', group: 'proportion', default: 2, min: 1, max: 3, step: 1 },
        hasBoardAndGarnish: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Smoked Bratwurst Platter', values: { style: 'smoked_bratwurst', accentColor: '', linkCount: 2, hasBoardAndGarnish: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Single Campfire Link', values: { style: 'herb_banger', accentColor: '', linkCount: 1, hasBoardAndGarnish: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Feast Triple Platter', values: { style: 'spicy_chorizo', accentColor: '', linkCount: 3, hasBoardAndGarnish: true, nightMode: false, scale: 1.20 } },
        night_or_state: { label: 'Sizzling Night Grill', values: { style: 'spicy_chorizo', accentColor: '#FF9E2C', linkCount: 2, hasBoardAndGarnish: true, nightMode: true, scale: 1.05 } },
        alt_silhouette: { label: 'Skewer Twin Links', values: { style: 'smoked_bratwurst', accentColor: '#E8B830', linkCount: 2, hasBoardAndGarnish: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['roasted_turkey_leg', 'artisan_pretzel_basket', 'craft_rootbeer_mug', 'skillet_breakfast_plate'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, clampInt, pick, resolveHex, strictLayout, inferPropVfxRoleProfile,
        makeMat, makeMesh, makeGroup, makeRoundedBox, makeLatheProfile, makeTaperedTube, makeSmoothBlob,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const style = pick(options.style, ['smoked_bratwurst', 'spicy_chorizo', 'herb_banger'], 'smoked_bratwurst');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const linkCount = clampInt(options.linkCount, 1, 3, 2);
    const hasBoardAndGarnish = options.hasBoardAndGarnish !== undefined ? Boolean(options.hasBoardAndGarnish) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.25, 1.0);

    setAppliedOptions({ style, accentColor, linkCount, hasBoardAndGarnish, nightMode, scale: S });

    const roleProfile = inferPropVfxRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags
    });

    const PALETTES = {
        smoked_bratwurst: { casing: '#B85A34', char: '#3B1E12', sauce: '#E5B22B', herb: '#468B3C', board: '#9C6B3F', ember: '#FF9E2C' },
        spicy_chorizo: { casing: '#A83224', char: '#2E140E', sauce: '#F07824', herb: '#3E8036', board: '#865831', ember: '#FF6B2B' },
        herb_banger: { casing: '#C87846', char: '#4A2818', sauce: '#DFB93C', herb: '#529C44', board: '#A8794B', ember: '#FFB347' }
    };
    const pal = PALETTES[style] || PALETTES.smoked_bratwurst;
    const sauceHex = resolveHex(accentColor, pal.sauce);
    const emberHex = resolveHex(accentColor, pal.ember);

    const L = strictLayout({
        S,
        linkCount,
        hasBoardAndGarnish,
        rLink: 0.034 * S,
        linkLen: 0.255 * S,
        linkBow: 0.034 * S,
        boardW: 0.48 * S,
        boardD: 0.32 * S,
        boardH: 0.026 * S,
        handleLen: 0.088 * S,
        handleW: 0.078 * S,
        rRamekin: 0.046 * S,
        ramekinH: 0.038 * S,
        rTomato: 0.021 * S,
        rSkewer: 0.0052 * S,
        rGrommet: 0.014 * S,
        baseY: hasBoardAndGarnish ? 0.022 * S : 0.0,
        centerY: (hasBoardAndGarnish ? 0.068 : 0.048) * S
    });

    const matCasing = makeMat('mat_sausage_casing', 'organic_skin', {
        color: pal.casing, roughness: 0.34, metalness: 0.04,
        aoMode: 'warm', microKind: 'hide_wrinkle', weathering: roleProfile.weatheringPreset
    });
    const matChar = makeMat('mat_grill_char', 'secondary_trim', {
        color: pal.char, roughness: 0.88, metalness: 0.0, microKind: 'stone'
    });
    const matSauce = makeMat('mat_mustard_glaze', 'cloth_accent', {
        color: sauceHex, roughness: 0.14, metalness: 0.04, clearcoat: 0.72, clearcoatRoughness: 0.12
    });
    const matTwine = makeMat('mat_butcher_twine', 'cloth_accent', {
        color: '#E8D8BC', roughness: 0.86, metalness: 0.0, microKind: 'cloth_fold'
    });
    const matBoard = makeMat('mat_oak_board', 'wood_natural', {
        color: pal.board, roughness: 0.78, metalness: 0.02, microKind: 'wood', aoMode: 'warm'
    });
    const matCeramic = makeMat('mat_ceramic_ramekin', 'stone_mineral', {
        color: '#F5EFE4', roughness: 0.18, metalness: 0.05, clearcoat: 0.55, clearcoatRoughness: 0.16
    });
    const matHerb = makeMat('mat_fresh_herb', 'organic_skin', {
        color: pal.herb, roughness: 0.48, metalness: 0.02, aoMode: 'warm'
    });
    const matTomato = makeMat('mat_grilled_tomato', 'organic_skin', {
        color: '#D93829', roughness: 0.22, metalness: 0.04, clearcoat: 0.60, clearcoatRoughness: 0.14
    });
    const matBrass = makeMat('mat_brass_hardware', 'metal_hardware', {
        color: '#D4A24C', roughness: 0.26, metalness: 0.56, hdrMetalness: 0.88
    });
    const matEmber = makeMat('mat_sizzle_ember', 'emissive_core', {
        color: emberHex, roughness: 0.22, metalness: 0.05,
        emissive: emberHex, emissiveIntensity: nightMode ? 1.25 : 0.06,
        dayEmissive: emberHex, dayEmissiveIntensity: 0.06,
        nightEmissive: emberHex, nightEmissiveIntensity: 1.25, nightUseAccent: true
    });

    const matStampDecal = makeCanvasDecal('mat_board_stamp_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        const cx = w * 0.5, cy = h * 0.5, rad = w * 0.44;
        ctx.strokeStyle = '#4A2B16';
        ctx.lineWidth = w * 0.045;
        ctx.beginPath();
        ctx.arc(cx, cy, rad, 0, Math.PI * 2);
        ctx.stroke();
        ctx.lineWidth = w * 0.02;
        ctx.beginPath();
        ctx.arc(cx, cy, rad * 0.80, 0, Math.PI * 2);
        ctx.stroke();
        ctx.fillStyle = '#4A2B16';
        ctx.font = `bold ${Math.round(w * 0.17)}px sans-serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('GRILL', cx, cy - h * 0.10, w * 0.62);
        ctx.font = `bold ${Math.round(w * 0.13)}px sans-serif`;
        ctx.fillText('PRIME', cx, cy + h * 0.12, w * 0.58);
    }, { size: 256, roughness: 0.82, metalness: 0.0, clipCircle: true, transparent: true });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.style] || PALETTES.smoked_bratwurst;
        const sHex = rHex(applied.accentColor, p.sauce);
        const eHex = rHex(applied.accentColor, p.ember);
        if (matByName.mat_sausage_casing) matByName.mat_sausage_casing.color.set(p.casing);
        if (matByName.mat_grill_char) matByName.mat_grill_char.color.set(p.char);
        if (matByName.mat_mustard_glaze) matByName.mat_mustard_glaze.color.set(sHex);
        if (matByName.mat_fresh_herb) matByName.mat_fresh_herb.color.set(p.herb);
        if (matByName.mat_oak_board) matByName.mat_oak_board.color.set(p.board);
        if (matByName.mat_sizzle_ember) {
            matByName.mat_sizzle_ember.color.set(eHex);
            setDayEmissive(matByName.mat_sizzle_ember, eHex, 0.06);
            setNightEmissive(matByName.mat_sizzle_ember, eHex, 1.25);
        }
    });

    const evalSpine = (u) => {
        const t = (u - 0.5) * 2;
        return [
            t * (L.linkLen * 0.5),
            Math.sin(u * Math.PI) * 0.004 * S,
            (1 - t * t) * L.linkBow
        ];
    };

    const evalLinkRadius = (u) => {
        const d = Math.min(u, 1 - u);
        if (d < 0.06) return L.rLink * (0.24 + (d / 0.06) * 0.44);
        if (d < 0.16) return L.rLink * (0.68 + ((d - 0.06) / 0.10) * 0.26);
        return L.rLink * (0.94 + Math.sin(u * Math.PI) * 0.10);
    };

    const buildSausageLink = (idx, pos, rotY, tiltZ, addMustard) => {
        const linkGrp = makeGroup(`sausage_link_${idx}_grp`);
        linkGrp.position.set(pos[0], pos[1], pos[2]);
        linkGrp.rotation.set((rand() - 0.5) * 0.05, rotY, tiltZ);
        animGroup.add(linkGrp);

        const spinePts = [];
        const spineRadii = [];
        const steps = 12;
        for (let i = 0; i <= steps; i++) {
            const u = i / steps;
            spinePts.push(evalSpine(u));
            spineRadii.push(evalLinkRadius(u));
        }
        const bodyGeo = makeTaperedTube(spinePts, spineRadii, 18, 12, { capEnds: true });
        linkGrp.add(markNamedPart(makeMesh(`sausage_body_${idx}`, bodyGeo, matCasing)));
        bodyGeo.dispose();

        for (const [endTag, uEnd, dirX] of [['l', 0, -1], ['r', 1, 1]]) {
            const p0 = evalSpine(uEnd);
            const pNear = evalSpine(uEnd === 0 ? 0.04 : 0.96);
            const tx = p0[0] - pNear[0];
            const tz = p0[2] - pNear[2];
            const tLen = Math.hypot(tx, tz) || 1;
            const ux = tx / tLen, uz = tz / tLen;

            const knotPts = [
                [p0[0] - ux * 0.004 * S, p0[1], p0[2] - uz * 0.004 * S],
                [p0[0] + ux * 0.008 * S, p0[1] + 0.001 * S, p0[2] + uz * 0.008 * S],
                [p0[0] + ux * 0.017 * S, p0[1] - 0.001 * S, p0[2] + uz * 0.017 * S],
                [p0[0] + ux * 0.023 * S, p0[1], p0[2] + uz * 0.023 * S]
            ];
            const knotGeo = makeTaperedTube(knotPts, [L.rLink * 0.24, L.rLink * 0.34, L.rLink * 0.26, L.rLink * 0.11], 8, 8, { capEnds: true });
            linkGrp.add(makeMesh(`sausage_knot_${idx}_${endTag}`, knotGeo, matCasing));
            knotGeo.dispose();

            const tieGeo = makeLatheProfile([
                [0, -0.0045 * S], [L.rLink * 0.36, -0.0045 * S], [L.rLink * 0.40, 0],
                [L.rLink * 0.36, 0.0045 * S], [0, 0.0045 * S]
            ], 10);
            const tieMesh = makeMesh(`sausage_twine_${idx}_${endTag}`, tieGeo, matTwine);
            tieMesh.position.set(p0[0] + ux * 0.003 * S, p0[1], p0[2] + uz * 0.003 * S);
            tieMesh.rotation.set(0, -Math.atan2(uz, ux), Math.PI * 0.5 * dirX);
            linkGrp.add(tieMesh);
            tieGeo.dispose();
        }

        const searUs = [0.22, 0.36, 0.50, 0.64, 0.78];
        for (let s = 0; s < searUs.length; s++) {
            const uCenter = searUs[s];
            const searPts = [];
            for (let k = 0; k <= 6; k++) {
                const f = (k / 6) - 0.5;
                const u = uCenter + f * 0.065;
                const sp = evalSpine(u);
                const r = evalLinkRadius(u) - 0.0006 * S;
                const ang = f * Math.PI * 0.78;
                searPts.push([sp[0], sp[1] + Math.cos(ang) * r, sp[2] + Math.sin(ang) * r]);
            }
            const searGeo = makeTaperedTube(searPts, [0.0018 * S, 0.0038 * S, 0.0042 * S, 0.0042 * S, 0.0042 * S, 0.0038 * S, 0.0018 * S], 8, 6, { capEnds: true });
            linkGrp.add(makeMesh(`sausage_sear_${idx}_${s + 1}`, searGeo, matChar));
            searGeo.dispose();
        }

        if (addMustard) {
            const mustPts = [];
            const mSteps = 22;
            for (let m = 0; m <= mSteps; m++) {
                const frac = m / mSteps;
                const u = 0.16 + frac * 0.68;
                const sp = evalSpine(u);
                const r = evalLinkRadius(u);
                const lat = Math.sin(frac * Math.PI * 7.0) * (r * 0.48);
                const yTop = Math.sqrt(Math.max(0.00001, r * r - lat * lat));
                mustPts.push([sp[0], sp[1] + yTop + 0.0015 * S, sp[2] + lat]);
            }
            const mustGeo = makeTaperedTube(mustPts, 0.0046 * S, 24, 6, { capEnds: true });
            linkGrp.add(markNamedPart(makeMesh(`sausage_mustard_drizzle_${idx}`, mustGeo, matSauce)));
            mustGeo.dispose();
        }

        const speckGeo = makeSmoothBlob(0.0042 * S, { wSeg: 6, hSeg: 5, amp: 0.16, scaleY: 0.55, seed: 31 + idx * 7 });
        for (const [fi, fu, fang, isEmber] of [
            [1, 0.28, -0.32, true],
            [2, 0.44, 0.28, false],
            [3, 0.58, -0.22, true],
            [4, 0.72, 0.36, false]
        ]) {
            const sp = evalSpine(fu);
            const r = evalLinkRadius(fu) + 0.0005 * S;
            const speck = makeMesh(`sausage_seasoning_${idx}_${fi}`, speckGeo, isEmber ? matEmber : matHerb);
            speck.position.set(sp[0], sp[1] + Math.cos(fang) * r, sp[2] + Math.sin(fang) * r);
            linkGrp.add(speck);
        }
        speckGeo.dispose();
    };

    if (L.hasBoardAndGarnish) {
        const boardGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.boardW, L.boardH, L.boardD, 0.012 * S, 2, 2.35));
        const boardMesh = markNamedPart(makeMesh('platter_oak_board', boardGeo, matBoard));
        boardMesh.position.set(0, L.boardH * 0.5, 0);
        animGroup.add(boardMesh);
        boardGeo.dispose();

        const handleGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.handleLen, L.boardH * 0.84, L.handleW, 0.010 * S, 2, 2.4));
        const handleMesh = makeMesh('platter_board_handle', handleGeo, matBoard);
        handleMesh.position.set(-L.boardW * 0.5 - L.handleLen * 0.38, L.boardH * 0.5, 0);
        animGroup.add(handleMesh);
        handleGeo.dispose();

        const gromGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [L.rGrommet * 0.52, -L.boardH * 0.46], [L.rGrommet, -L.boardH * 0.46],
            [L.rGrommet, L.boardH * 0.46], [L.rGrommet * 0.52, L.boardH * 0.46],
            [L.rGrommet * 0.52, -L.boardH * 0.46]
        ], 14));
        const gromMesh = makeMesh('platter_handle_grommet', gromGeo, matBrass);
        gromMesh.position.set(-L.boardW * 0.5 - L.handleLen * 0.58, L.boardH * 0.5, 0);
        animGroup.add(gromMesh);
        gromGeo.dispose();

        mountSurfaceDecal('platter_brand_stamp', boardMesh, matStampDecal, [0.068 * S, 0.068 * S], {
            face: '+y', shape: 'circle', surfaceOffset: 0.0045,
            offsetUV: [-0.155 * S, -0.095 * S]
        });

        const ramX = -0.155 * S, ramZ = -0.082 * S;
        const ramGeo = makeLatheProfile([
            [0, 0], [L.rRamekin * 0.78, 0], [L.rRamekin, L.ramekinH * 0.85],
            [L.rRamekin * 1.04, L.ramekinH], [L.rRamekin * 0.84, L.ramekinH],
            [L.rRamekin * 0.78, L.ramekinH * 0.25], [0, L.ramekinH * 0.22]
        ], 18);
        const ramMesh = markNamedPart(makeMesh('platter_sauce_ramekin', ramGeo, matCeramic));
        ramMesh.position.set(ramX, L.boardH - 0.004 * S, ramZ);
        animGroup.add(ramMesh);
        ramGeo.dispose();

        const dipGeo = makeSmoothBlob(L.rRamekin * 0.80, { wSeg: 12, hSeg: 8, amp: 0.08, scaleY: 0.36, seed: 19 });
        const dipMesh = makeMesh('platter_mustard_dip', dipGeo, matSauce);
        dipMesh.position.set(ramX, L.boardH + L.ramekinH * 0.68, ramZ);
        animGroup.add(dipMesh);
        dipGeo.dispose();

        for (const [ti, tx, tz, tScale] of [[1, 0.158, -0.086, 1.0], [2, 0.192, -0.052, 0.88]]) {
            const tomGeo = makeSmoothBlob(L.rTomato * tScale, { wSeg: 10, hSeg: 8, amp: 0.07, scaleY: 0.82, seed: 40 + ti });
            const tomMesh = makeMesh(`platter_tomato_${ti}`, tomGeo, matTomato);
            tomMesh.position.set(tx * S, L.boardH + L.rTomato * tScale * 0.66, tz * S);
            animGroup.add(tomMesh);
            tomGeo.dispose();

            const calyxGeo = makeSmoothBlob(0.007 * S, { wSeg: 6, hSeg: 5, amp: 0.22, scaleY: 0.45, seed: 60 + ti });
            const calyx = makeMesh(`platter_tomato_calyx_${ti}`, calyxGeo, matHerb);
            calyx.position.set(tx * S, L.boardH + L.rTomato * tScale * 1.40, tz * S);
            animGroup.add(calyx);
            calyxGeo.dispose();
        }

        const sprigPts = [
            [0.095 * S, L.boardH + 0.004 * S, 0.105 * S],
            [0.145 * S, L.boardH + 0.009 * S, 0.095 * S],
            [0.195 * S, L.boardH + 0.012 * S, 0.078 * S]
        ];
        const stemGeo = makeTaperedTube(sprigPts, [0.0038 * S, 0.0030 * S, 0.0018 * S], 8, 6, { capEnds: true });
        animGroup.add(makeMesh('platter_rosemary_stem', stemGeo, matHerb));
        stemGeo.dispose();

        const leafGeo = makeSmoothBlob(0.010 * S, { wSeg: 6, hSeg: 5, amp: 0.10, scaleX: 1.8, scaleY: 0.32, scaleZ: 0.65, seed: 73 });
        for (const [li, lx, lz, lyaw] of [
            [1, 0.120, 0.108, 0.45],
            [2, 0.145, 0.088, -0.55],
            [3, 0.170, 0.094, 0.50],
            [4, 0.188, 0.072, -0.35]
        ]) {
            const leaf = makeMesh(`platter_herb_leaf_${li}`, leafGeo, matHerb);
            leaf.position.set(lx * S, L.boardH + 0.010 * S, lz * S);
            leaf.rotation.set(0.12, lyaw, 0.08);
            animGroup.add(leaf);
        }
        leafGeo.dispose();
    }

    const linkLayouts = {
        1: [[0.0, L.baseY + L.rLink, 0.0, 0.06, 0.0, true]],
        2: [
            [0.015 * S, L.baseY + L.rLink, 0.028 * S, 0.12, -0.02, true],
            [0.028 * S, L.baseY + L.rLink * 1.92, -0.022 * S, -0.18, 0.04, true]
        ],
        3: [
            [0.005 * S, L.baseY + L.rLink, 0.046 * S, 0.10, -0.02, false],
            [0.022 * S, L.baseY + L.rLink, -0.030 * S, -0.14, 0.02, true],
            [0.012 * S, L.baseY + L.rLink * 2.52, 0.008 * S, 0.05, -0.03, true]
        ]
    };
    const chosenLinks = linkLayouts[L.linkCount] || linkLayouts[2];
    for (let i = 0; i < chosenLinks.length; i++) {
        const [lx, ly, lz, ry, rz, hasMust] = chosenLinks[i];
        buildSausageLink(i + 1, [lx, ly, lz], ry, rz, hasMust);
    }

    const topLinkY = chosenLinks[chosenLinks.length - 1][1];
    const skewStart = [0.055 * S, topLinkY - 0.012 * S, 0.005 * S];
    const skewEnd = [0.105 * S, topLinkY + 0.105 * S, -0.022 * S];
    const skewerGeo = makeTaperedTube([skewStart, skewEnd], [L.rSkewer * 0.55, L.rSkewer], 8, 8, { capEnds: true });
    animGroup.add(markNamedPart(makeMesh('sausage_skewer_pin', skewerGeo, matBoard)));
    skewerGeo.dispose();

    const ferruleGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0], [L.rSkewer * 1.55, 0], [L.rSkewer * 1.55, 0.014 * S], [0, 0.014 * S]
    ], 10));
    const ferruleMesh = makeMesh('sausage_skewer_ferrule', ferruleGeo, matBrass);
    ferruleMesh.position.set(skewEnd[0] - 0.006 * S, skewEnd[1] - 0.014 * S, skewEnd[2] + 0.004 * S);
    ferruleMesh.rotation.set(-0.22, 0, -0.40);
    animGroup.add(ferruleMesh);
    ferruleGeo.dispose();

    const knobGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.024 * S, 0.022 * S, 0.016 * S, 0.006 * S, 2, 2.4));
    const knobMesh = makeMesh('sausage_skewer_knob', knobGeo, matBrass);
    knobMesh.position.set(skewEnd[0], skewEnd[1] + 0.004 * S, skewEnd[2]);
    knobMesh.rotation.set(-0.22, 0, -0.40);
    animGroup.add(knobMesh);
    knobGeo.dispose();

    addSocket('pickup_center', animGroup, [0, L.centerY, 0], [0, 0, 0], { provides: 'pickup' });
    addAutoCollider(animGroup, { name: 'col_sausage_main', type: 'box', parentNode: animGroup, layer: 'pickup' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'auto-bottom', rigMetrics: {}
    });
}