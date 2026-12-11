// Asset: traditional_geta_sandals | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Traditional Japanese wooden geta sandals pair with woven tatami inlay, plump brocade hanao V-straps,
// selectable tooth styles (futaba / ippon / pokkuri), brass shrine bell charm, and optional genkan entry mat.

export const meta = {
    id: 'traditional_geta_sandals',
    name: 'Traditional Japanese Geta Sandals',
    pack: 'loot_pack',
    archetype: 'loot_pickup',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.28, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['collectible_pickup', 'footwear_prop'],
    sceneTags: ['geta', 'sandals', 'feudal_japan', 'footwear', 'wood', 'loot', 'pickup', 'vinyl_chibi'],
    region: ['east_asia'],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'kyoto_crimson', options: ['kyoto_crimson', 'cedar_indigo', 'obsidian_gold'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        toothStyle: { type: 'select', group: 'structure', default: 'futaba', options: ['futaba', 'ippon', 'pokkuri'] },
        toothHeight: { type: 'number', group: 'proportion', default: 0.062, min: 0.042, max: 0.115, step: 0.01 },
        hasEntryMat: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Kyoto Crimson Futaba', values: { colorway: 'kyoto_crimson', accentColor: '', toothStyle: 'futaba', toothHeight: 0.062, hasEntryMat: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Low Cedar Indigo', values: { colorway: 'cedar_indigo', accentColor: '', toothStyle: 'futaba', toothHeight: 0.042, hasEntryMat: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Grand Tengu Ippon', values: { colorway: 'kyoto_crimson', accentColor: '', toothStyle: 'ippon', toothHeight: 0.112, hasEntryMat: true, nightMode: false, scale: 1.2 } },
        night_or_state: { label: 'Night Festival Pokkuri', values: { colorway: 'obsidian_gold', accentColor: '#FF9E2C', toothStyle: 'pokkuri', toothHeight: 0.082, hasEntryMat: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Mountain Monk Bare Ippon', values: { colorway: 'cedar_indigo', accentColor: '#00E5FF', toothStyle: 'ippon', toothHeight: 0.092, hasEntryMat: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['feudal_tatami_floor_cushion', 'japanese_paper_lantern', 'lacquered_bento_box', 'shrine_omamori_charm'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        inferPropVfxRoleProfile, makeGroup, makeMat, makeMesh, mountPivotAtLocal,
        makeRoundedBox, makeBeveledExtrude, makeLatheProfile, makeTaperedTube, makeFaceted,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['kyoto_crimson', 'cedar_indigo', 'obsidian_gold'], 'kyoto_crimson');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const toothStyle = pick(options.toothStyle, ['futaba', 'ippon', 'pokkuri'], 'futaba');
    const toothHeight = clamp(options.toothHeight, 0.042, 0.115, 0.062);
    const hasEntryMat = options.hasEntryMat !== undefined ? Boolean(options.hasEntryMat) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.25, 1.0);

    setAppliedOptions({ colorway, accentColor, toothStyle, toothHeight, hasEntryMat, nightMode, scale: S });

    const PALETTES = {
        kyoto_crimson: { wood: '#B68554', lacquer: '#2B1B18', tatami: '#D4BE88', hanao: '#C93B4B', brass: '#D4A24C', rubber: '#2D3036', charm: '#FF9E2C' },
        cedar_indigo: { wood: '#9C6B3F', lacquer: '#2A231E', tatami: '#C8B480', hanao: '#2F5597', brass: '#C4A462', rubber: '#282B30', charm: '#00E5FF' },
        obsidian_gold: { wood: '#3A3230', lacquer: '#1B181A', tatami: '#B9A474', hanao: '#8F2438', brass: '#E2B44F', rubber: '#222428', charm: '#FF9E2C' }
    };
    const pal = PALETTES[colorway] || PALETTES.kyoto_crimson;
    const charmHex = resolveHex(accentColor, pal.charm);

    const roleProfile = inferPropVfxRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype, sceneTags: meta.sceneTags
    });

    const L = strictLayout({
        S,
        matW: 0.44 * S,
        matD: 0.36 * S,
        matH: 0.020 * S,
        sandalBaseY: hasEntryMat ? 0.020 * S : 0,
        pairHalfGap: 0.088 * S,
        daiW: 0.118 * S,
        daiL: 0.275 * S,
        daiH: 0.026 * S,
        haH: toothHeight * S,
        treadH: 0.008 * S,
        rStrap: 0.0115 * S,
        rKnot: 0.015 * S,
        rBell: 0.015 * S,
        rBead: 0.0085 * S,
        rRivet: 0.0038 * S,
        centerY: (hasEntryMat ? 0.020 * S : 0) + (toothHeight * S + 0.026 * S) * 0.55
    });

    const matWood = makeMat('mat_geta_wood', 'wood_natural', {
        color: pal.wood, roughness: colorway === 'obsidian_gold' ? 0.46 : 0.72, metalness: 0.03,
        microKind: 'wood', weathering: roleProfile.weatheringPreset
    });
    const matLacquer = makeMat('mat_geta_lacquer', 'primary_surface', {
        color: pal.lacquer, roughness: 0.28, metalness: 0.06, hdrClearcoat: 0.72, hdrClearcoatRoughness: 0.16
    });
    const matTatami = makeMat('mat_geta_tatami', 'secondary_trim', {
        color: pal.tatami, roughness: 0.86, metalness: 0.0, microKind: 'woven_basket'
    });
    const matHanao = makeMat('mat_geta_hanao', 'cloth_accent', {
        color: pal.hanao, roughness: 0.68, metalness: 0.04, microKind: 'cloth_fold'
    });
    const matRubber = makeMat('mat_geta_rubber', 'stone_mineral', {
        color: pal.rubber, roughness: 0.90, metalness: 0.02, microKind: 'rubber'
    });
    const matBrass = makeMat('mat_geta_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
    });
    const matCharm = makeMat('mat_geta_charm', 'emissive_core', {
        color: charmHex, roughness: 0.12, metalness: 0.10,
        emissive: charmHex, emissiveIntensity: nightMode ? 1.35 : 0.20,
        dayEmissive: charmHex, dayEmissiveIntensity: 0.20,
        nightEmissive: charmHex, nightEmissiveIntensity: 1.35, nightUseAccent: true
    });

    const matCrest = makeCanvasDecal('mat_geta_crest', (ctx2d, w, h) => {
        const cx = w * 0.5, cy = h * 0.5, r = w * 0.44;
        ctx2d.fillStyle = '#241816';
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, r, 0, Math.PI * 2);
        ctx2d.fill();
        ctx2d.strokeStyle = pal.brass;
        ctx2d.lineWidth = w * 0.045;
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, r * 0.84, 0, Math.PI * 2);
        ctx2d.stroke();
        ctx2d.fillStyle = pal.hanao;
        for (let i = 0; i < 5; i++) {
            const a = (i / 5) * Math.PI * 2 - Math.PI * 0.5;
            ctx2d.save();
            ctx2d.translate(cx + Math.cos(a) * r * 0.36, cy + Math.sin(a) * r * 0.36);
            ctx2d.rotate(a + Math.PI * 0.5);
            ctx2d.beginPath();
            ctx2d.ellipse(0, 0, r * 0.15, r * 0.24, 0, 0, Math.PI * 2);
            ctx2d.fill();
            ctx2d.restore();
        }
        ctx2d.fillStyle = pal.brass;
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, r * 0.14, 0, Math.PI * 2);
        ctx2d.fill();
    }, { size: 256, clipCircle: true, roughness: 0.35, metalness: 0.15 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.kyoto_crimson;
        const g = rHex(applied.accentColor, p.charm);
        if (matByName.mat_geta_wood) {
            matByName.mat_geta_wood.color.set(p.wood);
            matByName.mat_geta_wood.roughness = applied.colorway === 'obsidian_gold' ? 0.46 : 0.72;
        }
        if (matByName.mat_geta_lacquer) matByName.mat_geta_lacquer.color.set(p.lacquer);
        if (matByName.mat_geta_tatami) matByName.mat_geta_tatami.color.set(p.tatami);
        if (matByName.mat_geta_hanao) matByName.mat_geta_hanao.color.set(p.hanao);
        if (matByName.mat_geta_brass) matByName.mat_geta_brass.color.set(p.brass);
        if (matByName.mat_geta_charm) {
            matByName.mat_geta_charm.color.set(g);
            setDayEmissive(matByName.mat_geta_charm, g, 0.20);
            setNightEmissive(matByName.mat_geta_charm, g, 1.35);
        }
    });

    if (hasEntryMat) {
        const matBase = markNamedPart(makeMesh(
            'genkan_tatami_mat',
            makeRoundedBox(L.matW, L.matH, L.matD, 0.006 * S, 2, 2.35),
            matTatami
        ));
        matBase.position.set(0, L.matH * 0.5, 0);
        animGroup.add(matBase);

        const trimGeo = makeRoundedBox(0.030 * S, L.matH + 0.004 * S, L.matD + 0.006 * S, 0.005 * S, 2, 2.35);
        for (const sx of [-1, 1]) {
            const tag = sx > 0 ? 'l' : 'r';
            const trim = makeMesh(`genkan_mat_border_${tag}`, trimGeo, matHanao);
            trim.position.set(sx * (L.matW * 0.5 - 0.012 * S), (L.matH + 0.004 * S) * 0.5, 0);
            animGroup.add(trim);
            for (const sz of [-1, 1]) {
                const clasp = makeMesh(
                    `genkan_mat_clasp_${tag}_${sz > 0 ? 'f' : 'b'}`,
                    bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, L.matH + 0.007 * S, 0.022 * S, 0.004 * S, 1, 2.4)),
                    matBrass
                );
                clasp.position.set(sx * (L.matW * 0.5 - 0.012 * S), (L.matH + 0.007 * S) * 0.5, sz * (L.matD * 0.5 - 0.008 * S));
                animGroup.add(clasp);
            }
        }
        trimGeo.dispose();
    }

    const daiHalfW = L.daiW * 0.5;
    const daiHalfL = L.daiL * 0.5;
    const daiPts = [
        [-daiHalfW * 0.88, -daiHalfL],
        [daiHalfW * 0.88, -daiHalfL],
        [daiHalfW, -daiHalfL * 0.25],
        [daiHalfW * 1.02, daiHalfL * 0.45],
        [daiHalfW * 0.90, daiHalfL],
        [-daiHalfW * 0.90, daiHalfL],
        [-daiHalfW * 1.02, daiHalfL * 0.45],
        [-daiHalfW, -daiHalfL * 0.25]
    ];
    const inlayPts = daiPts.map(([x, z]) => [x * 0.84, z * 0.89]);
    const rimPts = daiPts.map(([x, z]) => [x * 0.92, z * 0.94]);

    const rivetGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const sandalGroup = markNamedPart(makeGroup(`geta_sandal_${side}`));
        sandalGroup.position.set(sgn * L.pairHalfGap, L.sandalBaseY, sgn * 0.018 * S);
        sandalGroup.rotation.y = side === 'l' ? 0.07 : -0.09;
        animGroup.add(sandalGroup);

        const daiGeo = makeBeveledExtrude(daiPts, L.daiH, 0.0045 * S, {
            axis: 'y', cornerRadius: 0.018 * S, cornerSegments: 4, bevelSegments: 2, smoothBevel: true
        });
        const daiMesh = markNamedPart(makeMesh(`geta_dai_${side}`, daiGeo, matWood));
        daiMesh.position.set(0, L.haH + L.daiH * 0.5, 0);
        sandalGroup.add(daiMesh);
        daiGeo.dispose();

        const rimGeo = makeBeveledExtrude(rimPts, 0.005 * S, 0.002 * S, {
            axis: 'y', cornerRadius: 0.016 * S, cornerSegments: 3, bevelSegments: 1
        });
        const rimMesh = makeMesh(`geta_lacquer_rim_${side}`, rimGeo, matLacquer);
        rimMesh.position.set(0, L.haH + L.daiH + 0.0015 * S, 0);
        sandalGroup.add(rimMesh);
        rimGeo.dispose();

        const inlayGeo = makeBeveledExtrude(inlayPts, 0.006 * S, 0.002 * S, {
            axis: 'y', cornerRadius: 0.014 * S, cornerSegments: 3, bevelSegments: 1
        });
        const inlayMesh = markNamedPart(makeMesh(`geta_tatami_inlay_${side}`, inlayGeo, matTatami));
        inlayMesh.position.set(0, L.haH + L.daiH + 0.0035 * S, 0);
        sandalGroup.add(inlayMesh);
        inlayGeo.dispose();

        mountSurfaceDecal(`geta_heel_crest_${side}`, inlayMesh, matCrest, [0.052 * S, 0.052 * S], {
            face: '+y', shape: 'circle', surfaceOffset: 0.0045 * S, offsetUV: [0, 0.068 * S], parent: sandalGroup
        });

        for (const [endTag, zSign] of [['toe', 1], ['heel', -1]]) {
            const plate = makeMesh(
                `geta_${endTag}_guard_${side}`,
                bakeConvexEdgeHighlight(makeRoundedBox(L.daiW * 0.58, L.daiH * 0.62, 0.010 * S, 0.003 * S, 1, 2.4)),
                matBrass
            );
            plate.position.set(0, L.haH + L.daiH * 0.5, zSign * (daiHalfL + 0.0025 * S));
            sandalGroup.add(plate);
            for (const rx of [-1, 1]) {
                const riv = makeMesh(`geta_${endTag}_rivet_${rx > 0 ? 'a' : 'b'}_${side}`, rivetGeo, matBrass);
                riv.position.set(rx * L.daiW * 0.21, L.haH + L.daiH * 0.5, zSign * (daiHalfL + 0.0072 * S));
                sandalGroup.add(riv);
            }
        }

        const haBodyH = L.haH - L.treadH + 0.009 * S;
        if (toothStyle === 'futaba') {
            const toothZList = [L.daiL * 0.23, -L.daiL * 0.25];
            const toothPts = [
                [-0.013 * S, 0], [0.013 * S, 0], [0.016 * S, haBodyH], [-0.016 * S, haBodyH]
            ];
            for (const [ti, tz] of toothZList.entries()) {
                const tag = ti === 0 ? 'front' : 'rear';
                const haGeo = makeBeveledExtrude(toothPts, L.daiW * 0.88, 0.003 * S, {
                    axis: 'x', cornerRadius: 0.003 * S, bevelSegments: 1
                });
                const haMesh = markNamedPart(makeMesh(`geta_ha_${tag}_${side}`, haGeo, matWood));
                haMesh.position.set(0, L.treadH - 0.002 * S, tz);
                sandalGroup.add(haMesh);
                haGeo.dispose();

                const tread = makeMesh(
                    `geta_tread_${tag}_${side}`,
                    makeRoundedBox(L.daiW * 0.89, L.treadH, 0.028 * S, 0.003 * S, 1, 2.3),
                    matRubber
                );
                tread.position.set(0, L.treadH * 0.5, tz);
                sandalGroup.add(tread);

                const mortise = makeMesh(
                    `geta_mortise_key_${tag}_${side}`,
                    makeRoundedBox(L.daiW * 0.92, 0.009 * S, 0.040 * S, 0.003 * S, 1, 2.3),
                    matLacquer
                );
                mortise.position.set(0, L.haH - 0.002 * S, tz);
                sandalGroup.add(mortise);
            }
        } else if (toothStyle === 'ippon') {
            const centerPts = [
                [-0.019 * S, 0], [0.019 * S, 0], [0.025 * S, haBodyH], [-0.025 * S, haBodyH]
            ];
            const haGeo = makeBeveledExtrude(centerPts, L.daiW * 0.86, 0.0035 * S, {
                axis: 'x', cornerRadius: 0.004 * S, bevelSegments: 2
            });
            const haMesh = markNamedPart(makeMesh(`geta_ha_ippon_${side}`, haGeo, matWood));
            haMesh.position.set(0, L.treadH - 0.002 * S, -0.006 * S);
            sandalGroup.add(haMesh);
            haGeo.dispose();

            const tread = makeMesh(
                `geta_tread_ippon_${side}`,
                makeRoundedBox(L.daiW * 0.88, L.treadH, 0.042 * S, 0.003 * S, 1, 2.3),
                matRubber
            );
            tread.position.set(0, L.treadH * 0.5, -0.006 * S);
            sandalGroup.add(tread);

            for (const [bi, bz] of [[-1, -0.024 * S], [1, 0.012 * S]]) {
                const brace = makeMesh(
                    `geta_ippon_brace_${bi > 0 ? 'f' : 'r'}_${side}`,
                    makeRoundedBox(L.daiW * 0.80, 0.016 * S, 0.024 * S, 0.004 * S, 1, 2.4),
                    matLacquer
                );
                brace.position.set(0, L.haH - 0.006 * S, bz);
                sandalGroup.add(brace);
            }
        } else {
            const wedgePts = [
                [-daiHalfL * 0.86, 0],
                [-daiHalfL * 0.24, 0],
                [-daiHalfL * 0.14, haBodyH * 0.52],
                [daiHalfL * 0.16, haBodyH * 0.52],
                [daiHalfL * 0.26, 0],
                [daiHalfL * 0.84, 0],
                [daiHalfL * 0.90, haBodyH],
                [-daiHalfL * 0.90, haBodyH]
            ];
            const wedgeGeo = makeBeveledExtrude(wedgePts, L.daiW * 0.90, 0.004 * S, {
                axis: 'x', cornerRadius: 0.006 * S, bevelSegments: 2
            });
            const wedgeMesh = markNamedPart(makeMesh(`geta_pokkuri_wedge_${side}`, wedgeGeo, matLacquer));
            wedgeMesh.position.set(0, L.treadH - 0.002 * S, 0);
            sandalGroup.add(wedgeMesh);
            wedgeGeo.dispose();

            for (const [ti, tz] of [[0, daiHalfL * 0.55], [1, -daiHalfL * 0.55]]) {
                const tread = makeMesh(
                    `geta_pokkuri_tread_${ti === 0 ? 'f' : 'r'}_${side}`,
                    makeRoundedBox(L.daiW * 0.90, L.treadH, daiHalfL * 0.58, 0.003 * S, 1, 2.3),
                    matRubber
                );
                tread.position.set(0, L.treadH * 0.5, tz);
                sandalGroup.add(tread);
            }
        }

        const topDeckY = L.haH + L.daiH + 0.005 * S;
        const toePostX = -sgn * 0.008 * S;
        const toePostZ = L.daiL * 0.30;
        const knotY = topDeckY + 0.036 * S;

        const postGeo = makeTaperedTube([
            [toePostX, topDeckY - 0.010 * S, toePostZ + 0.004 * S],
            [toePostX, topDeckY + 0.016 * S, toePostZ],
            [toePostX, knotY, toePostZ - 0.004 * S]
        ], [0.0075 * S, 0.0085 * S, 0.0095 * S], 10, 8);
        sandalGroup.add(makeMesh(`geta_maetsubo_post_${side}`, postGeo, matHanao));
        postGeo.dispose();

        const knotGeo = makeLatheProfile([
            [0, -0.012 * S], [L.rKnot * 0.85, -0.010 * S], [L.rKnot, 0],
            [L.rKnot * 0.82, 0.011 * S], [0, 0.013 * S]
        ], 12, [1.15, 0.85, 1.0]);
        const knotMesh = markNamedPart(makeMesh(`geta_hanao_knot_${side}`, knotGeo, matHanao));
        knotMesh.position.set(toePostX, knotY + 0.004 * S, toePostZ - 0.005 * S);
        sandalGroup.add(knotMesh);
        knotGeo.dispose();

        const knotRing = makeMesh(
            `geta_knot_band_${side}`,
            bakeConvexEdgeHighlight(new THREE.TorusGeometry(L.rKnot * 0.92, 0.0032 * S, 6, 14)),
            matBrass
        );
        knotRing.position.set(toePostX, knotY + 0.002 * S, toePostZ - 0.005 * S);
        knotRing.rotation.x = Math.PI * 0.5;
        sandalGroup.add(knotRing);

        for (const strapSide of [-1, 1]) {
            const sTag = strapSide > 0 ? 'in' : 'out';
            const anchorX = strapSide * L.daiW * 0.41;
            const anchorZ = -L.daiL * 0.06;
            const strapPts = [
                [toePostX, knotY + 0.004 * S, toePostZ - 0.006 * S],
                [toePostX + strapSide * L.daiW * 0.19, topDeckY + 0.056 * S, L.daiL * 0.18],
                [strapSide * L.daiW * 0.36, topDeckY + 0.058 * S, L.daiL * 0.05],
                [anchorX, topDeckY + 0.028 * S, anchorZ + 0.012 * S],
                [anchorX * 0.96, topDeckY - 0.010 * S, anchorZ]
            ];
            const strapGeo = makeTaperedTube(
                strapPts,
                [L.rStrap * 0.82, L.rStrap * 1.15, L.rStrap * 1.22, L.rStrap * 1.05, L.rStrap * 0.78],
                16, 10, { profile: 'strap', aspect: 0.62, normalHint: [0, 1, 0] }
            );
            sandalGroup.add(markNamedPart(makeMesh(`geta_hanao_strap_${sTag}_${side}`, strapGeo, matHanao)));
            strapGeo.dispose();

            const grommet = makeMesh(
                `geta_strap_grommet_${sTag}_${side}`,
                new THREE.TorusGeometry(0.0105 * S, 0.0030 * S, 6, 12),
                matBrass
            );
            grommet.position.set(anchorX, topDeckY + 0.001 * S, anchorZ);
            grommet.rotation.x = Math.PI * 0.5;
            sandalGroup.add(grommet);
        }

        const uraKnot = makeMesh(
            `geta_ura_knot_${side}`,
            makeRoundedBox(0.026 * S, 0.010 * S, 0.024 * S, 0.004 * S, 1, 2.3),
            matHanao
        );
        uraKnot.position.set(toePostX, L.haH - 0.003 * S, toePostZ - 0.005 * S);
        sandalGroup.add(uraKnot);

        if (side === 'l') {
            const charmPivot = markNamedPart(mountPivotAtLocal(
                'core_pivot',
                sandalGroup,
                [L.daiW * 0.44, topDeckY + 0.024 * S, -L.daiL * 0.06],
                { role: 'energy_core', order: 'XYZ', axes: ['z', 'x'], limitsDeg: { z: [-25, 25], x: [-25, 25] }, idleMotion: { swayAmpDeg: 6, swayHz: 0.8 } }
            ));

            const claspRing = makeMesh('geta_charm_clasp', new THREE.TorusGeometry(0.008 * S, 0.0022 * S, 6, 12), matBrass);
            claspRing.position.set(0.006 * S, 0, 0);
            claspRing.rotation.y = Math.PI * 0.5;
            charmPivot.add(claspRing);

            const bellGeo = makeLatheProfile([
                [0, -L.rBell], [L.rBell * 0.78, -L.rBell * 0.76], [L.rBell, 0],
                [L.rBell * 0.82, L.rBell * 0.72], [L.rBell * 0.35, L.rBell], [0, L.rBell]
            ], 12);
            const bellMesh = markNamedPart(makeMesh('geta_suzu_bell', bakeConvexEdgeHighlight(bellGeo), matBrass));
            bellMesh.position.set(0.015 * S, -0.018 * S, 0);
            charmPivot.add(bellMesh);
            bellGeo.dispose();

            const spiritBead = makeMesh(
                'geta_charm_spirit_bead',
                makeFaceted(new THREE.OctahedronGeometry(L.rBead, 0)),
                matCharm,
                false
            );
            spiritBead.position.set(0.015 * S, -0.036 * S, 0);
            charmPivot.add(spiritBead);

            const tasselGeo = makeTaperedTube([
                [0.015 * S, -0.042 * S, 0],
                [0.018 * S, -0.056 * S, -0.003 * S],
                [0.020 * S, -0.068 * S, -0.005 * S]
            ], [0.0035 * S, 0.0065 * S, 0.009 * S], 8, 6);
            charmPivot.add(makeMesh('geta_charm_tassel', tasselGeo, matHanao));
            tasselGeo.dispose();
        }
    }

    rivetGeo.dispose();

    addSocket('pickup_center', animGroup, [0, L.centerY, 0], [0, 0, 0], { provides: 'pickup' });
    addAutoCollider(animGroup, { name: 'col_geta_pair', type: 'box', parentNode: animGroup, layer: 'pickup' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'auto-bottom', rigMetrics: {}
    });
}