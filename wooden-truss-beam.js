// Asset: wooden_truss_beam | Pack: modular_building_kit | OpenPoly3D V1.0 Recipe
// 2.0m grid-locked modular structural timber roof/ceiling truss with forged iron gussets & optional lantern.

export const meta = {
    id: 'wooden_truss_beam',
    name: 'Wooden Truss Beam',
    pack: 'modular_building_kit',
    archetype: 'modular_2m_kit',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 2.0,
    placement: { surface: 'floor', clearanceRadius: 1.0, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_2m_snap', 'structural_truss', 'tiling_beam'],
    sceneTags: ['wood', 'truss', 'beam', 'modular', 'timber', 'architecture', 'roof'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 22, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'warm_oak', options: ['warm_oak', 'smoked_timber', 'barn_cedar'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        trussHeight: { type: 'number', group: 'proportion', default: 0.92, min: 0.68, max: 1.24, step: 0.08 },
        trussStyle: { type: 'select', group: 'structure', default: 'king_post', options: ['king_post', 'queen_post', 'howe_flat'] },
        hasIronGussets: { type: 'boolean', group: 'structure', default: true },
        hasHangingLantern: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: {
            label: 'King Post Oak Truss',
            values: { colorway: 'warm_oak', accentColor: '', trussHeight: 0.92, trussStyle: 'king_post', hasIronGussets: true, hasHangingLantern: true, nightMode: false }
        },
        compact_min: {
            label: 'Low Pegged Flat Beam',
            values: { colorway: 'warm_oak', accentColor: '', trussHeight: 0.68, trussStyle: 'howe_flat', hasIronGussets: false, hasHangingLantern: false, nightMode: false }
        },
        grand_max: {
            label: 'Tall Queen Post Truss',
            values: { colorway: 'barn_cedar', accentColor: '', trussHeight: 1.24, trussStyle: 'queen_post', hasIronGussets: true, hasHangingLantern: true, nightMode: false }
        },
        night_or_state: {
            label: 'Lit Night Hall Truss',
            values: { colorway: 'smoked_timber', accentColor: '#FF9E2C', trussHeight: 1.00, trussStyle: 'king_post', hasIronGussets: true, hasHangingLantern: true, nightMode: true }
        },
        alt_silhouette: {
            label: 'Smoked Howe Bridge Truss',
            values: { colorway: 'smoked_timber', accentColor: '#00E5FF', trussHeight: 0.84, trussStyle: 'howe_flat', hasIronGussets: true, hasHangingLantern: false, nightMode: false }
        }
    },
    relatedAssets: ['timber_support_column', 'pitched_shingle_roof_2m', 'stone_corbel_wall_2m', 'iron_beam_chandelier'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, rand,
        inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeBeveledExtrude, makeTaperedTube,
        makeLatheProfile, makeFaceted, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['warm_oak', 'smoked_timber', 'barn_cedar'], 'warm_oak');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const trussHeight = clamp(options.trussHeight, 0.68, 1.24, 0.92);
    const trussStyle = pick(options.trussStyle, ['king_post', 'queen_post', 'howe_flat'], 'king_post');
    const hasIronGussets = options.hasIronGussets !== undefined ? Boolean(options.hasIronGussets) : true;
    const hasHangingLantern = options.hasHangingLantern !== undefined ? Boolean(options.hasHangingLantern) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, trussHeight, trussStyle, hasIronGussets, hasHangingLantern, nightMode });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags,
        colorway
    });

    const PALETTES = {
        warm_oak: { wood: '#9C6B3F', woodDark: '#6E4726', iron: '#3A414A', brass: '#D4A24C', ember: '#FF9E2C', stamp: '#3E2614' },
        smoked_timber: { wood: '#5E4635', woodDark: '#3E2D22', iron: '#2C323B', brass: '#C49A48', ember: '#FF9E2C', stamp: '#261A12' },
        barn_cedar: { wood: '#A85838', woodDark: '#733822', iron: '#363C44', brass: '#D9A74E', ember: '#FFAE42', stamp: '#472114' }
    };
    const pal = PALETTES[colorway] || PALETTES.warm_oak;
    const emberHex = resolveHex(accentColor, pal.ember);

    const L = strictLayout({
        spanW: 2.0,
        halfSpan: 1.0,
        trussH: trussHeight,
        chordH: 0.18,
        chordD: 0.22,
        rafterH: 0.15,
        rafterD: 0.196,
        postW: 0.14,
        postD: 0.172,
        strutThick: 0.104,
        strutD: 0.148,
        plateThick: 0.016,
        rBolt: 0.017,
        rPeg: 0.016,
        eaveMaxX: 0.994,
        eaveBotY: 0.098,
        smoothness: clamp(roleProfile.smoothness, 2.2, 2.6, 2.4)
    });

    const matWood = makeMat('mat_truss_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.76, metalness: 0.02,
        microTexture: true, microKind: 'wood', aoYRange: [0, L.trussH], weathering: 'subtle'
    });
    const matWoodDark = makeMat('mat_truss_wood_dark', 'wood_natural', {
        color: pal.woodDark, roughness: 0.70, metalness: 0.03,
        microTexture: true, microKind: 'wood', aoYRange: [0, L.trussH], weathering: 'subtle'
    });
    const matIron = makeMat('mat_truss_iron', 'metal_hardware', {
        color: pal.iron, roughness: 0.30, metalness: 0.56, hdrMetalness: 0.88,
        microTexture: true, microKind: 'metal', aoYRange: [0, L.trussH], weathering: 'subtle'
    });
    const matBrass = makeMat('mat_truss_brass', 'secondary_trim', {
        color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.90,
        aoYRange: [0, L.trussH]
    });
    const matGlass = makeMat('mat_truss_glass', 'glass_clear', {
        color: '#D8EEF8', roughness: 0.10, metalness: 0.12,
        transparent: true, opacity: 0.48, depthWrite: false
    });
    const matEmber = makeMat('mat_truss_ember', 'emissive_core', {
        color: emberHex, roughness: 0.14, metalness: 0.04,
        emissive: emberHex, emissiveIntensity: nightMode ? 1.65 : 0.28,
        dayEmissive: emberHex, dayEmissiveIntensity: 0.28,
        nightEmissive: emberHex, nightEmissiveIntensity: 1.65,
        nightUseAccent: true
    });

    const stampDecalMat = makeCanvasDecal('mat_truss_stamp_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.strokeStyle = pal.stamp;
        ctx.fillStyle = pal.stamp;
        ctx.lineWidth = 6;
        ctx.strokeRect(10, 10, w - 20, h - 20);
        ctx.lineWidth = 2;
        ctx.strokeRect(18, 18, w - 36, h - 36);
        ctx.font = 'bold 34px monospace';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('TIMBER 2.0M', w * 0.5, h * 0.39, w - 52);
        ctx.font = 'bold 22px monospace';
        ctx.fillText('GUILD GRADE A', w * 0.5, h * 0.68, w - 52);
    }, { width: 256, height: 128, roughness: 0.82, metalness: 0.0, alphaTest: 0.25 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.warm_oak;
        const eHex = rHex(applied.accentColor, p.ember);
        if (matByName.mat_truss_wood) matByName.mat_truss_wood.color.set(p.wood);
        if (matByName.mat_truss_wood_dark) matByName.mat_truss_wood_dark.color.set(p.woodDark);
        if (matByName.mat_truss_iron) matByName.mat_truss_iron.color.set(p.iron);
        if (matByName.mat_truss_brass) matByName.mat_truss_brass.color.set(p.brass);
        if (matByName.mat_truss_ember) {
            matByName.mat_truss_ember.color.set(eHex);
            setDayEmissive(matByName.mat_truss_ember, eHex, 0.28);
            setNightEmissive(matByName.mat_truss_ember, eHex, 1.65);
        }
    });

    const addTimberStrut = (name, xA, yA, xB, yB, thick, depth, mat, zOff = 0) => {
        const dx = xB - xA;
        const dy = yB - yA;
        const len = Math.hypot(dx, dy);
        const geo = bakeConvexEdgeHighlight(makeRoundedBox(len + 0.05, thick, depth, 0.010, 1, L.smoothness));
        const mesh = makeMesh(name, geo, mat);
        mesh.position.set((xA + xB) * 0.5, (yA + yB) * 0.5, zOff);
        mesh.rotation.z = Math.atan2(dy, dx);
        animGroup.add(mesh);
        return mesh;
    };

    const evalRafterMidY = (absX) => {
        const t = clamp((L.eaveMaxX - absX) / L.eaveMaxX, 0, 1, 0.5);
        const yTop = (L.eaveBotY + L.rafterH * 0.92) + t * (L.trussH - (L.eaveBotY + L.rafterH * 0.92));
        const tBot = clamp((0.82 - absX) / 0.82, 0, 1, 0.5);
        const yBot = L.eaveBotY + tBot * ((L.trussH - L.rafterH * 1.08) - L.eaveBotY);
        return (yTop + yBot) * 0.5;
    };

    const bottomChordGeo = bakeConvexEdgeHighlight(makeRoundedBox(
        L.spanW, L.chordH, L.chordD, 0.012,
        { segments: 2, smoothness: L.smoothness, flatAxes: ['x'] }
    ));
    const bottomChord = markNamedPart(makeMesh('truss_bottom_chord', bottomChordGeo, matWood));
    bottomChord.position.set(0, L.chordH * 0.5, 0);
    animGroup.add(bottomChord);

    mountSurfaceDecal('truss_carpenter_stamp', bottomChord, stampDecalMat, [0.34, 0.11], {
        face: '+z', surfaceOffset: 0.0045, offsetUV: [0.46, 0.0], conformToSurface: 'auto'
    });

    const moldingGeo = makeRoundedBox(1.86, 0.036, 0.016, 0.005, 1, 2.5);
    for (const sgn of [-1, 1]) {
        const side = sgn > 0 ? 'f' : 'b';
        const strip = makeMesh(`bottom_relief_molding_${side}`, moldingGeo, matWoodDark);
        strip.position.set(0, 0.038, sgn * (L.chordD * 0.5 + 0.004));
        animGroup.add(strip);
    }
    moldingGeo.dispose();

    const corbelGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
        [[-0.14, 0.0], [0.14, 0.0], [0.14, 0.11], [-0.04, 0.11], [-0.14, 0.04]],
        L.chordD + 0.024, 0.008, { axis: 'z', cornerRadius: 0.008 }
    ));
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const corbel = markNamedPart(makeMesh(`end_corbel_${tag}`, corbelGeo, matWoodDark));
        corbel.position.set(sgn * (L.eaveMaxX - 0.144), 0.0, 0);
        if (sgn < 0) corbel.rotation.y = Math.PI;
        animGroup.add(corbel);
    }
    corbelGeo.dispose();

    const pegGeo = new THREE.CylinderGeometry(L.rPeg, L.rPeg, L.chordD + 0.032, 6);
    pegGeo.rotateX(Math.PI * 0.5);
    const boltGeo = new THREE.CylinderGeometry(L.rBolt, L.rBolt, 0.018, 6);
    boltGeo.rotateX(Math.PI * 0.5);

    const addBoltPair = (prefix, x, y, halfZ) => {
        for (const sgn of [-1, 1]) {
            const side = sgn > 0 ? 'f' : 'b';
            const bolt = makeMesh(`${prefix}_bolt_${side}`, boltGeo, matBrass);
            bolt.position.set(x, y, sgn * (halfZ + 0.007));
            animGroup.add(bolt);
        }
    };

    const addPeg = (name, x, y) => {
        const peg = makeMesh(name, pegGeo, matWoodDark);
        peg.position.set(x, y, 0);
        peg.rotation.z = (rand() - 0.5) * 0.4;
        animGroup.add(peg);
    };

    const cleatGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11, 0.052, L.rafterD + 0.034, 0.008, 1, 2.4));

    if (trussStyle === 'howe_flat') {
        const topChordGeo = bakeConvexEdgeHighlight(makeRoundedBox(
            L.spanW, L.rafterH, L.rafterD, 0.012,
            { segments: 2, smoothness: L.smoothness, flatAxes: ['x'] }
        ));
        const topChord = markNamedPart(makeMesh('truss_top_chord', topChordGeo, matWood));
        topChord.position.set(0, L.trussH - L.rafterH * 0.5, 0);
        animGroup.add(topChord);

        const postH = L.trussH - L.chordH * 0.55 - L.rafterH * 0.55;
        const postY = L.chordH * 0.55 + postH * 0.5;
        const postGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postW, postH, L.postD, 0.010, 1, L.smoothness));
        const postXs = [-0.82, 0.0, 0.82];
        for (let i = 0; i < postXs.length; i++) {
            const pMesh = markNamedPart(makeMesh(`howe_post_${i + 1}`, postGeo, matWoodDark));
            pMesh.position.set(postXs[i], postY, 0);
            animGroup.add(pMesh);
        }
        postGeo.dispose();

        const yBotNode = L.chordH * 0.78;
        const yTopNode = L.trussH - L.rafterH * 0.78;
        addTimberStrut('howe_diag_1', -0.80, yBotNode, -0.41, yTopNode, L.strutThick, L.strutD, matWood);
        addTimberStrut('howe_diag_2', -0.41, yTopNode, 0.0, yBotNode, L.strutThick, L.strutD, matWood);
        addTimberStrut('howe_diag_3', 0.0, yBotNode, 0.41, yTopNode, L.strutThick, L.strutD, matWood);
        addTimberStrut('howe_diag_4', 0.41, yTopNode, 0.80, yBotNode, L.strutThick, L.strutD, matWood);

        for (const [ci, cx] of [[1, -0.62], [2, 0.0], [3, 0.62]]) {
            const cleat = makeMesh(`top_purlin_cleat_${ci}`, cleatGeo, matWoodDark);
            cleat.position.set(cx, L.trussH + 0.016, 0);
            animGroup.add(cleat);
        }

        const collarGeo = makeRoundedBox(0.18, 0.048, L.chordD + 0.022, 0.008, 1, 2.5);
        for (const [ji, jx] of [[1, -0.82], [2, 0.0], [3, 0.82]]) {
            const collar = makeMesh(`joint_collar_${ji}`, collarGeo, matWoodDark);
            collar.position.set(jx, L.chordH + 0.014, 0);
            animGroup.add(collar);
        }
        collarGeo.dispose();

        if (hasIronGussets) {
            const gussetGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
                [[-0.14, -0.07], [0.14, -0.07], [0.09, 0.09], [-0.09, 0.09]],
                L.plateThick, 0.004, { axis: 'z', cornerRadius: 0.008 }
            ));
            const nodes = [
                ['center_bot', 0.0, L.chordH * 0.68, L.chordD * 0.5],
                ['mid_top_l', -0.41, L.trussH - L.rafterH * 0.62, L.rafterD * 0.5],
                ['mid_top_r', 0.41, L.trussH - L.rafterH * 0.62, L.rafterD * 0.5]
            ];
            for (const [tag, nx, ny, hz] of nodes) {
                for (const sgn of [-1, 1]) {
                    const side = sgn > 0 ? 'f' : 'b';
                    const plate = makeMesh(`iron_gusset_${tag}_${side}`, gussetGeo, matIron);
                    plate.position.set(nx, ny, sgn * (hz + L.plateThick * 0.5));
                    if (ny > L.trussH * 0.5) plate.rotation.z = Math.PI;
                    animGroup.add(plate);
                }
                addBoltPair(`gusset_${tag}_a`, nx - 0.055, ny, hz + L.plateThick);
                addBoltPair(`gusset_${tag}_b`, nx + 0.055, ny, hz + L.plateThick);
            }
            gussetGeo.dispose();
        } else {
            const pegCoords = [
                [-0.82, L.chordH * 0.55], [0.0, L.chordH * 0.55], [0.82, L.chordH * 0.55],
                [-0.82, L.trussH - L.rafterH * 0.5], [-0.41, L.trussH - L.rafterH * 0.5],
                [0.0, L.trussH - L.rafterH * 0.5], [0.41, L.trussH - L.rafterH * 0.5], [0.82, L.trussH - L.rafterH * 0.5]
            ];
            for (let i = 0; i < pegCoords.length; i++) {
                addPeg(`truss_oak_peg_${i + 1}`, pegCoords[i][0], pegCoords[i][1]);
            }
        }
    } else {
        const rafterPtsR = [
            [0.82, L.eaveBotY],
            [L.eaveMaxX, L.eaveBotY],
            [L.eaveMaxX, L.eaveBotY + L.rafterH * 0.92],
            [0.003, L.trussH],
            [0.003, L.trussH - L.rafterH * 1.08]
        ];
        const rafterPtsL = rafterPtsR.map(([px, py]) => [-px, py]).reverse();
        const rafterGeoR = bakeConvexEdgeHighlight(makeBeveledExtrude(rafterPtsR, L.rafterD, 0.010, { axis: 'z', cornerRadius: 0.008 }));
        const rafterGeoL = bakeConvexEdgeHighlight(makeBeveledExtrude(rafterPtsL, L.rafterD, 0.010, { axis: 'z', cornerRadius: 0.008 }));
        const rafterR = markNamedPart(makeMesh('truss_rafter_r', rafterGeoR, matWood));
        const rafterL = markNamedPart(makeMesh('truss_rafter_l', rafterGeoL, matWood));
        animGroup.add(rafterL, rafterR);

        const ridgeCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.22, 0.14, L.rafterD + 0.026, 0.012, 2, L.smoothness));
        const ridgeCap = markNamedPart(makeMesh('truss_ridge_cap', ridgeCapGeo, matWoodDark));
        ridgeCap.position.set(0, L.trussH - 0.045, 0);
        animGroup.add(ridgeCap);

        const slopeAng = Math.atan2(L.trussH - (L.eaveBotY + L.rafterH * 0.92), L.eaveMaxX);
        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            for (const [ci, cx] of [[1, 0.34], [2, 0.72]]) {
                const t = (L.eaveMaxX - cx) / L.eaveMaxX;
                const ySlopeTop = (L.eaveBotY + L.rafterH * 0.92) + t * (L.trussH - (L.eaveBotY + L.rafterH * 0.92));
                const cleat = makeMesh(`rafter_purlin_cleat_${tag}_${ci}`, cleatGeo, matWoodDark);
                cleat.position.set(sgn * cx, ySlopeTop + 0.016, 0);
                cleat.rotation.z = -sgn * slopeAng;
                animGroup.add(cleat);
            }
        }

        if (trussStyle === 'king_post') {
            const kingH = (L.trussH - L.rafterH * 0.55) - L.chordH * 0.65;
            const kingPost = markNamedPart(makeMesh(
                'truss_king_post',
                bakeConvexEdgeHighlight(makeRoundedBox(L.postW, kingH, L.postD, 0.010, 2, L.smoothness)),
                matWoodDark
            ));
            kingPost.position.set(0, L.chordH * 0.65 + kingH * 0.5, 0);
            animGroup.add(kingPost);

            const strutTargetY = evalRafterMidY(0.46) - 0.014;
            addTimberStrut('king_strut_l', 0.02, L.chordH + 0.045, 0.46, strutTargetY, L.strutThick, L.strutD, matWood);
            addTimberStrut('king_strut_r', -0.02, L.chordH + 0.045, -0.46, strutTargetY, L.strutThick, L.strutD, matWood);

            if (hasIronGussets) {
                const apexPlateGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
                    [[-0.17, -0.09], [0.17, -0.09], [0.0, 0.11]],
                    L.plateThick, 0.004, { axis: 'z', cornerRadius: 0.008 }
                ));
                const tPlateGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
                    [[-0.18, -0.06], [0.18, -0.06], [0.18, 0.02], [0.075, 0.02], [0.075, 0.15], [-0.075, 0.15], [-0.075, 0.02], [-0.18, 0.02]],
                    L.plateThick, 0.004, { axis: 'z', cornerRadius: 0.008 }
                ));
                for (const sgn of [-1, 1]) {
                    const side = sgn > 0 ? 'f' : 'b';
                    const aPlate = markNamedPart(makeMesh(`iron_apex_gusset_${side}`, apexPlateGeo, matIron));
                    aPlate.position.set(0, L.trussH - 0.145, sgn * (L.rafterD * 0.5 + L.plateThick * 0.5 + 0.004));
                    animGroup.add(aPlate);

                    const bPlate = markNamedPart(makeMesh(`iron_center_tplate_${side}`, tPlateGeo, matIron));
                    bPlate.position.set(0, L.chordH * 0.62, sgn * (L.chordD * 0.5 + L.plateThick * 0.5));
                    animGroup.add(bPlate);
                }
                apexPlateGeo.dispose();
                tPlateGeo.dispose();

                addBoltPair('apex_l', -0.065, L.trussH - 0.19, L.rafterD * 0.5 + L.plateThick + 0.004);
                addBoltPair('apex_r', 0.065, L.trussH - 0.19, L.rafterD * 0.5 + L.plateThick + 0.004);
                addBoltPair('center_l', -0.11, L.chordH * 0.56, L.chordD * 0.5 + L.plateThick);
                addBoltPair('center_r', 0.11, L.chordH * 0.56, L.chordD * 0.5 + L.plateThick);
                addBoltPair('center_up', 0.0, L.chordH + 0.08, L.chordD * 0.5 + L.plateThick);
            } else {
                const pegCoords = [
                    [0.0, L.chordH * 0.55], [0.0, L.trussH - 0.15],
                    [-0.46, evalRafterMidY(0.46)], [0.46, evalRafterMidY(0.46)],
                    [-0.84, L.chordH * 0.62], [0.84, L.chordH * 0.62]
                ];
                for (let i = 0; i < pegCoords.length; i++) {
                    addPeg(`truss_oak_peg_${i + 1}`, pegCoords[i][0], pegCoords[i][1]);
                }
            }
        } else {
            const qX = 0.34;
            const qTopY = evalRafterMidY(qX) - 0.01;
            const qPostH = qTopY - L.chordH * 0.65;
            const qPostGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postW * 0.92, qPostH, L.postD, 0.010, 1, L.smoothness));
            for (const sgn of [-1, 1]) {
                const tag = sgn > 0 ? 'l' : 'r';
                const qPost = markNamedPart(makeMesh(`queen_post_${tag}`, qPostGeo, matWoodDark));
                qPost.position.set(sgn * qX, L.chordH * 0.65 + qPostH * 0.5, 0);
                animGroup.add(qPost);
            }
            qPostGeo.dispose();

            const strainY = qTopY - 0.08;
            const strainBeam = markNamedPart(makeMesh(
                'queen_straining_beam',
                bakeConvexEdgeHighlight(makeRoundedBox(qX * 2 + 0.08, L.strutThick * 1.15, L.strutD + 0.012, 0.010, 1, L.smoothness)),
                matWood
            ));
            strainBeam.position.set(0, strainY, 0);
            animGroup.add(strainBeam);

            addTimberStrut('queen_xbrace_a', -qX, L.chordH + 0.03, qX, strainY - 0.02, L.strutThick * 0.82, L.strutD * 0.82, matWood, 0.012);
            addTimberStrut('queen_xbrace_b', qX, L.chordH + 0.03, -qX, strainY - 0.02, L.strutThick * 0.82, L.strutD * 0.82, matWood, -0.012);
            addTimberStrut('queen_outer_l', qX, L.chordH + 0.04, 0.68, evalRafterMidY(0.68) - 0.015, L.strutThick * 0.88, L.strutD * 0.92, matWood);
            addTimberStrut('queen_outer_r', -qX, L.chordH + 0.04, -0.68, evalRafterMidY(0.68) - 0.015, L.strutThick * 0.88, L.strutD * 0.92, matWood);

            if (hasIronGussets) {
                const qPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.18, 0.16, L.plateThick, 0.006, 1, 2.6));
                for (const sgn of [-1, 1]) {
                    const tag = sgn > 0 ? 'l' : 'r';
                    for (const fSgn of [-1, 1]) {
                        const side = fSgn > 0 ? 'f' : 'b';
                        const qp = makeMesh(`iron_queen_plate_${tag}_${side}`, qPlateGeo, matIron);
                        qp.position.set(sgn * qX, L.chordH * 0.72, fSgn * (L.chordD * 0.5 + L.plateThick * 0.5));
                        animGroup.add(qp);
                    }
                    addBoltPair(`queen_${tag}`, sgn * qX, L.chordH * 0.72, L.chordD * 0.5 + L.plateThick);
                }
                qPlateGeo.dispose();
            } else {
                const pegCoords = [
                    [-qX, L.chordH * 0.55], [qX, L.chordH * 0.55],
                    [-qX, strainY], [qX, strainY],
                    [-0.84, L.chordH * 0.62], [0.84, L.chordH * 0.62]
                ];
                for (let i = 0; i < pegCoords.length; i++) {
                    addPeg(`truss_oak_peg_${i + 1}`, pegCoords[i][0], pegCoords[i][1]);
                }
            }
        }
    }

    if (hasIronGussets) {
        const shoeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.16, 0.11, L.chordD + 0.036, 0.008, 1, 2.6));
        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const shoe = markNamedPart(makeMesh(`iron_eave_shoe_${tag}`, shoeGeo, matIron));
            shoe.position.set(sgn * 0.84, L.chordH * 0.52, 0);
            animGroup.add(shoe);
            addBoltPair(`shoe_${tag}`, sgn * 0.84, L.chordH * 0.52, L.chordD * 0.5 + 0.018);
        }
        shoeGeo.dispose();
    }

    if (hasHangingLantern) {
        const lanternX = trussStyle === 'queen_post' ? 0.0 : -0.22;
        const bracketY = L.chordH + 0.24;
        const mountPlate = markNamedPart(makeMesh('lantern_wall_plate', makeRoundedBox(0.08, 0.14, 0.022, 0.006, 1, 2.6), matIron));
        mountPlate.position.set(lanternX, bracketY - 0.02, L.chordD * 0.5 + 0.006);
        animGroup.add(mountPlate);

        const armPts = [
            [lanternX, bracketY + 0.02, L.chordD * 0.5 + 0.005],
            [lanternX, bracketY + 0.08, L.chordD * 0.5 + 0.12],
            [lanternX, bracketY + 0.07, L.chordD * 0.5 + 0.22],
            [lanternX, bracketY + 0.01, L.chordD * 0.5 + 0.24]
        ];
        const armGeo = makeTaperedTube(armPts, [0.014, 0.012, 0.010, 0.009], 10, 8, { capEnds: true });
        const armMesh = markNamedPart(makeMesh('lantern_hook_arm', armGeo, matIron));
        animGroup.add(armMesh);

        const lanZ = L.chordD * 0.5 + 0.24;
        const lanTopY = bracketY - 0.01;
        const ringGeo = new THREE.TorusGeometry(0.022, 0.006, 6, 10);
        const hangRing = makeMesh('lantern_hang_ring', ringGeo, matBrass);
        hangRing.position.set(lanternX, lanTopY, lanZ);
        animGroup.add(hangRing);
        ringGeo.dispose();

        const capGeo = makeLatheProfile([
            [0.0, 0.055], [0.022, 0.052], [0.068, 0.012], [0.076, 0.0], [0.0, 0.0]
        ], 8);
        const lanCap = markNamedPart(makeMesh('lantern_brass_cap', capGeo, matBrass));
        lanCap.position.set(lanternX, lanTopY - 0.072, lanZ);
        animGroup.add(lanCap);

        const bodyGlassGeo = makeLatheProfile([
            [0.0, 0.0], [0.048, 0.0], [0.058, 0.065], [0.054, 0.135], [0.0, 0.135]
        ], 8);
        const lanGlass = markNamedPart(makeMesh('lantern_glass_body', bodyGlassGeo, matGlass, false));
        lanGlass.position.set(lanternX, lanTopY - 0.205, lanZ);
        animGroup.add(lanGlass);

        const lanBase = makeMesh('lantern_iron_base', makeRoundedBox(0.11, 0.026, 0.11, 0.008, 1, 2.4), matIron);
        lanBase.position.set(lanternX, lanTopY - 0.214, lanZ);
        animGroup.add(lanBase);

        const emberGeo = makeFaceted(new THREE.OctahedronGeometry(0.032, 0));
        const lanEmber = markNamedPart(makeMesh('lantern_ember_core', emberGeo, matEmber, false));
        lanEmber.position.set(lanternX, lanTopY - 0.142, lanZ);
        animGroup.add(lanEmber);
    }

    cleatGeo.dispose();
    pegGeo.dispose();
    boltGeo.dispose();

    addSocket('snap_left', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('top_stack', animGroup, [0, L.trussH, 0], [0, 0, 0], { accepts: ['prop_small'] });
    addAutoCollider(animGroup, { name: 'col_truss_main', type: 'box', parentNode: animGroup, layer: 'architecture' });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'locked',
        rigMetrics: {}
    });
}