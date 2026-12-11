// Asset: roof_truss_wooden | Pack: modular_building_kit | OpenPoly3D V1.0 Recipe
// Archetype: modular_2m_kit (2.000m locked grid) | Rig: static_diorama
// Sculpted oak roof truss with King-Post / Queen-Post / Hammerbeam styles, forged iron gussets & beam lantern

export const meta = {
    id: 'roof_truss_wooden',
    name: 'Wooden Roof Truss',
    pack: 'modular_building_kit',
    archetype: 'modular_2m_kit',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 2.0,
    placement: { surface: 'floor', clearanceRadius: 1.0, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_2m_snap', 'structural_roof_beam', 'tiling_bay'],
    sceneTags: ['wood', 'truss', 'roof', 'timber', 'modular', 'medieval', 'architecture'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'warm_oak', options: ['warm_oak', 'aged_cedar', 'charred_pine'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        trussHeight: { type: 'number', group: 'proportion', default: 1.25, min: 0.95, max: 1.55, step: 0.15 },
        trussStyle: { type: 'select', group: 'structure', default: 'king_post', options: ['king_post', 'queen_post', 'hammerbeam'] },
        hasIronGussets: { type: 'boolean', group: 'structure', default: true },
        hasLantern: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: {
            label: 'Oak King-Post Truss',
            values: { colorway: 'warm_oak', accentColor: '', trussHeight: 1.25, trussStyle: 'king_post', hasIronGussets: true, hasLantern: true, nightMode: false }
        },
        compact_min: {
            label: 'Low Bare Timber Truss',
            values: { colorway: 'warm_oak', accentColor: '', trussHeight: 0.95, trussStyle: 'king_post', hasIronGussets: false, hasLantern: false, nightMode: false }
        },
        grand_max: {
            label: 'Steep Queen-Post Hall Truss',
            values: { colorway: 'aged_cedar', accentColor: '', trussHeight: 1.55, trussStyle: 'queen_post', hasIronGussets: true, hasLantern: true, nightMode: false }
        },
        night_or_state: {
            label: 'Charred Lantern Night',
            values: { colorway: 'charred_pine', accentColor: '#FF9E2C', trussHeight: 1.40, trussStyle: 'king_post', hasIronGussets: true, hasLantern: true, nightMode: true }
        },
        alt_silhouette: {
            label: 'Cedar Hammerbeam Truss',
            values: { colorway: 'aged_cedar', accentColor: '#D4A24C', trussHeight: 1.25, trussStyle: 'hammerbeam', hasIronGussets: true, hasLantern: false, nightMode: false }
        }
    },
    relatedAssets: ['timber_wall_module', 'stone_arch_pillar', 'pitched_roof_shingle_panel', 'iron_hanging_chandelier'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeStrutBetween, makeRoundedBox, makeBeveledExtrude,
        makeLatheProfile, makeCanvasDecal, mountSurfaceDecal,
        bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        addSocket, addCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['warm_oak', 'aged_cedar', 'charred_pine'], 'warm_oak');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const trussHeight = clamp(options.trussHeight, 0.95, 1.55, 1.25);
    const trussStyle = pick(options.trussStyle, ['king_post', 'queen_post', 'hammerbeam'], 'king_post');
    const hasIronGussets = options.hasIronGussets !== undefined ? Boolean(options.hasIronGussets) : true;
    const hasLantern = options.hasLantern !== undefined ? Boolean(options.hasLantern) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, trussHeight, trussStyle, hasIronGussets, hasLantern, nightMode });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        warm_oak: { woodMain: '#9C6B3F', woodTrim: '#B58352', woodDark: '#6E4726', iron: '#363C45', brass: '#D4A24C', glow: '#FF9E2C' },
        aged_cedar: { woodMain: '#8A5236', woodTrim: '#A46A49', woodDark: '#5B3421', iron: '#3A3E46', brass: '#C89646', glow: '#FFB347' },
        charred_pine: { woodMain: '#4F4239', woodTrim: '#6A584C', woodDark: '#352B25', iron: '#2A2F36', brass: '#D4A24C', glow: '#FF9E2C' }
    };
    const pal = PALETTES[colorway] || PALETTES.warm_oak;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        spanW: 2.0,
        trussH: trussHeight,
        beamH: 0.16,
        beamD: 0.22,
        rafterH: 0.14,
        rafterD: 0.18,
        postW: 0.14,
        postD: 0.16,
        strutW: 0.10,
        strutD: 0.13,
        purlinW: 0.11,
        purlinH: 0.10,
        purlinD: 0.44,
        heelX: 0.91,
        heelY: 0.11,
        apexY: trussHeight - 0.07,
        gussetD: 0.016,
        rPeg: 0.014,
        rBolt: 0.013,
        rLantern: 0.068
    });

    const smooth = roleProfile.smoothness || 2.45;
    const matWoodMain = makeMat('mat_truss_wood_main', 'wood_natural', {
        color: pal.woodMain, roughness: 0.76, metalness: 0.02,
        microTexture: true, microKind: 'wood', aoYRange: [0, L.trussH]
    });
    const matWoodTrim = makeMat('mat_truss_wood_trim', 'wood_natural', {
        color: pal.woodTrim, roughness: 0.72, metalness: 0.03,
        microTexture: true, microKind: 'wood', aoYRange: [0, L.trussH]
    });
    const matWoodDark = makeMat('mat_truss_wood_dark', 'wood_natural', {
        color: pal.woodDark, roughness: 0.80, metalness: 0.02,
        microTexture: true, microKind: 'wood', aoYRange: [0, L.trussH]
    });
    const matIron = makeMat('mat_truss_iron', 'metal_hardware', {
        color: pal.iron, roughness: 0.30, metalness: 0.56, hdrMetalness: 0.88,
        microTexture: true, microKind: 'metal'
    });
    const matBrass = makeMat('mat_truss_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.90
    });
    const matGlow = makeMat('mat_truss_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.35,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.35,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.65, nightUseAccent: true
    });

    const matMark = makeCanvasDecal('mat_truss_mark', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.strokeStyle = '#3B2314';
        ctx.fillStyle = '#3B2314';
        ctx.lineWidth = 4;
        ctx.strokeRect(10, 12, w - 20, h - 24);
        ctx.beginPath();
        ctx.moveTo(46, h - 30);
        ctx.lineTo(68, 28);
        ctx.lineTo(90, h - 30);
        ctx.closePath();
        ctx.stroke();
        ctx.font = 'bold 34px Georgia, serif';
        ctx.textAlign = 'left';
        ctx.textBaseline = 'middle';
        ctx.fillText('IV · OAK', 106, h * 0.52, w - 124);
    }, { width: 256, height: 128, roughness: 0.78, metalness: 0.02, alphaTest: 0.25 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.warm_oak;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_truss_wood_main) matByName.mat_truss_wood_main.color.set(p.woodMain);
        if (matByName.mat_truss_wood_trim) matByName.mat_truss_wood_trim.color.set(p.woodTrim);
        if (matByName.mat_truss_wood_dark) matByName.mat_truss_wood_dark.color.set(p.woodDark);
        if (matByName.mat_truss_iron) matByName.mat_truss_iron.color.set(p.iron);
        if (matByName.mat_truss_brass) matByName.mat_truss_brass.color.set(p.brass);
        if (matByName.mat_truss_glow) {
            matByName.mat_truss_glow.color.set(g);
            setDayEmissive(matByName.mat_truss_glow, g, 0.35);
            setNightEmissive(matByName.mat_truss_glow, g, 1.65);
        }
    });

    const evalRafterY = (ax) => L.apexY - (ax / L.heelX) * (L.apexY - L.heelY);
    const rafterDx = L.heelX;
    const rafterDy = L.apexY - L.heelY;
    const rafterLen = Math.hypot(rafterDx, rafterDy);
    const pitchRad = Math.atan2(rafterDy, rafterDx);

    // 1. Bottom Tie-Beam (strict 2.000m flat X mating ends)
    const tieBeam = markNamedPart(makeMesh(
        'tie_beam_main',
        makeRoundedBox(L.spanW, L.beamH, L.beamD, 0.012, { segments: 2, smoothness: smooth, flatAxes: ['x'] }),
        matWoodMain
    ));
    tieBeam.position.set(0, L.beamH * 0.5, 0);
    animGroup.add(tieBeam);

    // Bottom chamfer moldings inset strictly within |x| <= 0.990m (unobstructed front face for decal)
    const lipGeo = makeRoundedBox(1.96, 0.028, 0.018, 0.006, 1, 2.5);
    for (const [tag, zs] of [['f', 1], ['b', -1]]) {
        const lip = makeMesh(`tie_beam_molding_${tag}`, lipGeo, matWoodDark);
        lip.position.set(0, 0.018, zs * (L.beamD * 0.5 + 0.006));
        animGroup.add(lip);
    }
    lipGeo.dispose();

    // Bearing shoes at left/right wall-plate seats (inset |x| <= 0.97m)
    const padGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.20, L.beamH + 0.016, L.beamD + 0.036, 0.012, 2, 2.5));
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const pad = markNamedPart(makeMesh(`bearing_shoe_${tag}`, padGeo, matWoodDark));
        pad.position.set(sgn * 0.86, (L.beamH + 0.016) * 0.5, 0);
        animGroup.add(pad);
    }
    padGeo.dispose();

    // 2. Principal Pitched Rafters + Mid Purlins & Cleats
    const rafterGeo = makeRoundedBox(rafterLen, L.rafterH, L.rafterD, 0.012, 2, smooth);
    const purlinGeo = makeRoundedBox(L.purlinW, L.purlinH, L.purlinD, 0.010, 2, smooth);
    const cleatGeo = makeRoundedBox(0.08, 0.055, L.rafterD + 0.024, 0.008, 1, 2.5);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const rafter = markNamedPart(makeMesh(`principal_rafter_${tag}`, rafterGeo, matWoodTrim));
        rafter.position.set(sgn * rafterDx * 0.5, (L.heelY + L.apexY) * 0.5, 0);
        rafter.rotation.z = -sgn * pitchRad;
        animGroup.add(rafter);

        const midX = sgn * L.heelX * 0.52;
        const midY = evalRafterY(Math.abs(midX));
        const nx = sgn * Math.sin(pitchRad);
        const ny = Math.cos(pitchRad);

        const purlin = markNamedPart(makeMesh(`purlin_mid_${tag}`, purlinGeo, matWoodMain));
        purlin.position.set(midX + nx * (L.rafterH * 0.5 + L.purlinH * 0.36), midY + ny * (L.rafterH * 0.5 + L.purlinH * 0.36), 0);
        purlin.rotation.z = -sgn * pitchRad;
        animGroup.add(purlin);

        const cleat = makeMesh(`purlin_cleat_${tag}`, cleatGeo, matWoodDark);
        cleat.position.set(midX + sgn * 0.075 * Math.cos(pitchRad) + nx * (L.rafterH * 0.5 + 0.016), midY - 0.075 * Math.sin(pitchRad) + ny * (L.rafterH * 0.5 + 0.016), 0);
        cleat.rotation.z = -sgn * pitchRad;
        animGroup.add(cleat);
    }
    rafterGeo.dispose();
    purlinGeo.dispose();
    cleatGeo.dispose();

    // 3. Ridge Crown Block & Ridge Purlin
    const ridgePts = [[-0.12, -0.09], [0.12, -0.09], [0.12, 0.01], [0, 0.085], [-0.12, 0.01]];
    const ridgeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(ridgePts, L.rafterD + 0.024, 0.010, { axis: 'z', cornerRadius: 0.008 }));
    const ridgeBlock = markNamedPart(makeMesh('ridge_crown_block', ridgeGeo, matWoodDark));
    ridgeBlock.position.set(0, L.apexY, 0);
    animGroup.add(ridgeBlock);
    ridgeGeo.dispose();

    const ridgePurlin = markNamedPart(makeMesh('ridge_purlin', makeRoundedBox(0.12, 0.11, L.purlinD, 0.010, 2, smooth), matWoodMain));
    ridgePurlin.position.set(0, L.apexY + 0.01, 0);
    animGroup.add(ridgePurlin);

    // Helper for angled square-hewn timber struts
    const addTimberStrut = (name, pA, pB, w, d, mat) => {
        const dx = pB[0] - pA[0];
        const dy = pB[1] - pA[1];
        const len = Math.hypot(dx, dy) + 0.04;
        const m = makeMesh(name, makeRoundedBox(len, w, d, 0.009, 1, 2.5), mat);
        m.position.set((pA[0] + pB[0]) * 0.5, (pA[1] + pB[1]) * 0.5, 0);
        m.rotation.z = Math.atan2(dy, dx);
        animGroup.add(m);
        return m;
    };

    // 4. Internal Bracing by Truss Style (king_post | queen_post | hammerbeam)
    let lanternAnchorY = Math.max(L.beamH + 0.36, L.trussH * 0.56);
    let lanternHangCenter = false;

    if (trussStyle === 'king_post') {
        const kingH = L.apexY - L.beamH + 0.04;
        const kingPost = markNamedPart(makeMesh('king_post', makeRoundedBox(L.postW, kingH, L.postD, 0.010, 2, smooth), matWoodMain));
        kingPost.position.set(0, L.beamH - 0.02 + kingH * 0.5, 0);
        animGroup.add(kingPost);

        const strutTargetX = 0.44;
        const strutTargetY = evalRafterY(strutTargetX);
        const strutBaseY = L.beamH + Math.min(0.18, (L.apexY - L.beamH) * 0.22);
        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            markNamedPart(addTimberStrut(`web_strut_${tag}`, [0, strutBaseY], [sgn * strutTargetX, strutTargetY], L.strutW, L.strutD, matWoodTrim));
        }

        // Sculpted curved knee braces in outer heel pockets
        const bracePts = [[0, 0], [0.22, 0], [0.20, 0.06], [0.06, 0.14], [0, 0.16]];
        const braceGeo = makeBeveledExtrude(bracePts, L.strutD, 0.008, { axis: 'z', cornerRadius: 0.008 });
        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const brace = makeMesh(`heel_knee_brace_${tag}`, braceGeo, matWoodDark);
            brace.position.set(sgn * 0.62, L.beamH - 0.01, 0);
            if (sgn > 0) brace.rotation.y = Math.PI;
            animGroup.add(brace);
        }
        braceGeo.dispose();
    } else if (trussStyle === 'queen_post') {
        const qx = 0.34;
        const qTopY = evalRafterY(qx);
        const qH = qTopY - L.beamH + 0.04;
        const qGeo = makeRoundedBox(L.postW * 0.90, qH, L.postD, 0.010, 2, smooth);
        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const qp = markNamedPart(makeMesh(`queen_post_${tag}`, qGeo, matWoodMain));
            qp.position.set(sgn * qx, L.beamH - 0.02 + qH * 0.5, 0);
            animGroup.add(qp);

            const outerX = 0.64;
            addTimberStrut(`outer_strut_${tag}`, [sgn * qx, L.beamH + 0.10], [sgn * outerX, evalRafterY(outerX)], L.strutW * 0.9, L.strutD, matWoodTrim);
        }
        qGeo.dispose();

        const collarY = qTopY - 0.07;
        const collar = markNamedPart(makeMesh('collar_beam', makeRoundedBox(qx * 2 + 0.06, 0.12, L.postD - 0.016, 0.010, 2, smooth), matWoodTrim));
        collar.position.set(0, collarY, 0);
        animGroup.add(collar);

        const crownH = L.apexY - collarY + 0.02;
        const crown = makeMesh('crown_post', makeRoundedBox(L.postW * 0.82, crownH, L.strutD, 0.009, 1, 2.5), matWoodDark);
        crown.position.set(0, collarY + crownH * 0.5, 0);
        animGroup.add(crown);

        lanternAnchorY = collarY - 0.05;
        lanternHangCenter = true;
    } else {
        // Hammerbeam cathedral-style timber truss
        const hx = 0.42;
        const hTopY = evalRafterY(hx);
        const corbelPts = [[0, 0], [0.28, 0], [0.28, 0.05], [0.16, 0.09], [0.06, 0.20], [0, 0.22]];
        const corbelGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(corbelPts, L.strutD + 0.012, 0.008, { axis: 'z', cornerRadius: 0.010 }));
        const hPostH = hTopY - (L.beamH + 0.14) + 0.04;
        const hPostGeo = makeRoundedBox(L.postW * 0.88, hPostH, L.postD, 0.010, 2, smooth);

        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const corbel = markNamedPart(makeMesh(`hammer_corbel_${tag}`, corbelGeo, matWoodDark));
            corbel.position.set(sgn * 0.68, L.beamH - 0.01, 0);
            if (sgn > 0) corbel.rotation.y = Math.PI;
            animGroup.add(corbel);

            const hp = markNamedPart(makeMesh(`hammer_post_${tag}`, hPostGeo, matWoodMain));
            hp.position.set(sgn * hx, L.beamH + 0.14 + hPostH * 0.5, 0);
            animGroup.add(hp);

            addTimberStrut(`hammer_arch_rib_${tag}`, [sgn * hx, L.beamH + 0.18], [0, hTopY - 0.05], L.strutW * 0.92, L.strutD, matWoodTrim);
        }
        corbelGeo.dispose();
        hPostGeo.dispose();

        const collarY = hTopY - 0.04;
        const collar = markNamedPart(makeMesh('hammer_collar_beam', makeRoundedBox(hx * 2 + 0.08, 0.11, L.postD - 0.016, 0.010, 2, smooth), matWoodTrim));
        collar.position.set(0, collarY, 0);
        animGroup.add(collar);

        const crownH = L.apexY - collarY + 0.02;
        const crown = makeMesh('hammer_crown_post', makeRoundedBox(L.postW * 0.80, crownH, L.strutD, 0.009, 1, 2.5), matWoodDark);
        crown.position.set(0, collarY + crownH * 0.5, 0);
        animGroup.add(crown);

        lanternAnchorY = collarY - 0.05;
        lanternHangCenter = true;
    }

    // 5. Oak Mortise-and-Tenon Dowel Pegs (front & back detail)
    const pegGeo = new THREE.CylinderGeometry(L.rPeg, L.rPeg, L.rafterD + 0.042, 6);
    pegGeo.rotateX(Math.PI * 0.5);
    const pegCoords = [
        [0, L.apexY - 0.04],
        [-0.76, L.beamH * 0.55],
        [0.76, L.beamH * 0.55],
        [-0.44, evalRafterY(0.44)],
        [0.44, evalRafterY(0.44)],
        [0, L.beamH * 0.72]
    ];
    for (let i = 0; i < pegCoords.length; i++) {
        const peg = makeMesh(`timber_peg_${i + 1}`, pegGeo, matWoodDark);
        peg.position.set(pegCoords[i][0], pegCoords[i][1], 0);
        animGroup.add(peg);
    }
    pegGeo.dispose();

    // 6. Optional Forged Iron Gusset Plates, Ridge Saddle & Rivet Bolts
    if (hasIronGussets) {
        const apexGussetPts = [[-0.20, -0.10], [0.20, -0.10], [0.06, 0.055], [-0.06, 0.055]];
        const apexGussetGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(apexGussetPts, L.gussetD, 0.004, { axis: 'z', cornerRadius: 0.006 }));
        const baseStirrupGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.22, 0.14, L.gussetD, 0.005, 1, 2.8));
        const heelStrapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.18, 0.065, L.beamD + 0.028, 0.006, 1, 2.8));
        const boltGeo = new THREE.CylinderGeometry(L.rBolt, L.rBolt, 0.016, 6);
        boltGeo.rotateX(Math.PI * 0.5);

        for (const [tag, zs] of [['f', 1], ['b', -1]]) {
            const ag = markNamedPart(makeMesh(`iron_apex_gusset_${tag}`, apexGussetGeo, matIron));
            ag.position.set(0, L.apexY - 0.04, zs * (L.rafterD * 0.5 + 0.018));
            animGroup.add(ag);

            const bs = makeMesh(`iron_base_stirrup_${tag}`, baseStirrupGeo, matIron);
            bs.position.set(0, L.beamH + 0.04, zs * (L.beamD * 0.5 + 0.008));
            animGroup.add(bs);

            for (const [bi, bx, by] of [[1, -0.11, L.apexY - 0.09], [2, 0.11, L.apexY - 0.09], [3, -0.06, L.beamH + 0.04], [4, 0.06, L.beamH + 0.04]]) {
                const bolt = makeMesh(`iron_bolt_${tag}_${bi}`, boltGeo, matBrass);
                bolt.position.set(bx, by, zs * (L.beamD * 0.5 + 0.018));
                animGroup.add(bolt);
            }
        }

        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const hs = markNamedPart(makeMesh(`iron_heel_strap_${tag}`, heelStrapGeo, matIron));
            hs.position.set(sgn * 0.72, L.beamH * 0.5, 0);
            animGroup.add(hs);
        }

        const ridgeSaddle = makeMesh('iron_ridge_saddle', bakeConvexEdgeHighlight(makeRoundedBox(0.15, 0.024, L.purlinD - 0.04, 0.005, 1, 2.8)), matIron);
        ridgeSaddle.position.set(0, L.apexY + 0.068, 0);
        animGroup.add(ridgeSaddle);

        apexGussetGeo.dispose();
        baseStirrupGeo.dispose();
        heelStrapGeo.dispose();
        boltGeo.dispose();
    }

    // 7. Optional Hanging Forged-Iron Beam Lantern (physically anchored in all 3 styles)
    if (hasLantern) {
        const lanZ = lanternHangCenter ? 0 : 0.16;
        const lanTopY = lanternAnchorY - (lanternHangCenter ? 0.05 : 0.04);

        if (!lanternHangCenter) {
            const wallPlate = makeMesh('lantern_post_plate', makeRoundedBox(0.065, 0.14, 0.022, 0.006, 1, 2.6), matIron);
            wallPlate.position.set(0, lanternAnchorY, L.postD * 0.5 + 0.006);
            animGroup.add(wallPlate);

            makeStrutBetween('lantern_arm_top', [0, lanternAnchorY + 0.02, L.postD * 0.5], [0, lanternAnchorY + 0.02, lanZ], 0.010, matIron, { embed: 0.015, radialSeg: 6, parent: animGroup });
            makeStrutBetween('lantern_arm_brace', [0, lanternAnchorY - 0.05, L.postD * 0.5], [0, lanternAnchorY + 0.02, lanZ - 0.02], 0.008, matIron, { embed: 0.012, radialSeg: 6, parent: animGroup });
        } else {
            const ceilPlate = makeMesh('lantern_collar_plate', makeRoundedBox(0.08, 0.024, 0.08, 0.005, 1, 2.6), matIron);
            ceilPlate.position.set(0, lanternAnchorY, 0);
            animGroup.add(ceilPlate);
        }

        makeStrutBetween('lantern_drop_rod', [0, lanternAnchorY + (lanternHangCenter ? 0 : 0.02), lanZ], [0, lanTopY - 0.02, lanZ], 0.008, matIron, { embed: 0.012, radialSeg: 6, parent: animGroup });

        const capPts = [[0, 0.055], [0.022, 0.045], [0.072, 0.010], [0.082, 0], [0, 0]];
        const capGeo = makeLatheProfile(capPts, 8);
        const lanCap = markNamedPart(makeMesh('lantern_cap', capGeo, matIron));
        lanCap.position.set(0, lanTopY - 0.045, lanZ);
        animGroup.add(lanCap);
        capGeo.dispose();

        const lanCore = markNamedPart(makeMesh('lantern_glow_core', makeRoundedBox(L.rLantern * 1.45, 0.12, L.rLantern * 1.45, 0.016, 2, 2.2), matGlow, false));
        lanCore.position.set(0, lanTopY - 0.11, lanZ);
        animGroup.add(lanCore);

        const lanBase = makeMesh('lantern_base_cup', makeRoundedBox(0.135, 0.032, 0.135, 0.008, 1, 2.6), matBrass);
        lanBase.position.set(0, lanTopY - 0.18, lanZ);
        animGroup.add(lanBase);
    }

    // 8. Carpenter's Assembly Mark Decal on unobstructed tie-beam front face
    mountSurfaceDecal('truss_mark_decal', tieBeam, matMark, [0.34, 0.10], {
        face: '+z', surfaceOffset: 0.0045, offsetUV: [0, 0.008]
    });

    // 9. Standard 2m Modular Snap Sockets & Analytical OBB Colliders
    addSocket('snap_left', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('roof_mount', animGroup, [0, L.trussH, 0], [0, 0, 0], { accepts: ['prop_small'] });

    addCollider({
        name: 'col_tie_beam', type: 'box', parentNode: animGroup,
        center: [0, L.beamH * 0.5, 0], halfExtents: [L.spanW * 0.5, L.beamH * 0.5, L.beamD * 0.5],
        layer: 'architecture'
    });
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        addCollider({
            name: `col_rafter_${tag}`, type: 'box', parentNode: animGroup,
            center: [sgn * rafterDx * 0.5, (L.heelY + L.apexY) * 0.5, 0],
            rot: [0, 0, -sgn * pitchRad],
            halfExtents: [rafterLen * 0.5, L.rafterH * 0.5, L.purlinD * 0.5],
            layer: 'architecture'
        });
    }

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}