// Asset: giant_orange | Pack: nature | OpenPoly3D V1.0 Recipe
export const meta = {
    id: 'giant_orange',
    name: 'Giant Orange',
    pack: 'nature',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.55, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['landmark_prop', 'night_glow', 'equippable_sockets'],
    sceneTags: ['fruit', 'orange', 'citrus', 'giant', 'orchard', 'nature', 'diorama', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'valencia_gold', options: ['valencia_gold', 'blood_ruby', 'yuzu_sun'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        fruitRadius: { type: 'number', group: 'proportion', default: 0.88, min: 0.72, max: 1.04, step: 0.04 },
        leafClusters: { type: 'integer', group: 'structure', default: 4, min: 2, max: 6, step: 1 },
        hasSliceAndLantern: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Valencia Harvest Hero', values: { colorway: 'valencia_gold', accentColor: '', fruitRadius: 0.88, leafClusters: 4, hasSliceAndLantern: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Young Orchard Yuzu', values: { colorway: 'yuzu_sun', accentColor: '', fruitRadius: 0.72, leafClusters: 2, hasSliceAndLantern: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Grand Prize Citrus', values: { colorway: 'valencia_gold', accentColor: '', fruitRadius: 1.04, leafClusters: 6, hasSliceAndLantern: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Lantern Grove Night', values: { colorway: 'blood_ruby', accentColor: '#FF9E2C', fruitRadius: 0.88, leafClusters: 5, hasSliceAndLantern: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Bare Blood Orange', values: { colorway: 'blood_ruby', accentColor: '#FFB84D', fruitRadius: 0.96, leafClusters: 3, hasSliceAndLantern: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['giant_strawberry', 'orchard_harvest_cart', 'citrus_grove_tree', 'wooden_fruit_crate'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, clampInt, pick, resolveHex, strictLayout, lodSeg,
        inferWorldTerrainRoleProfile, makeMat, makeMesh,
        makeRoundedBox, makeLatheProfile, makeBeveledExtrude, makeTaperedTube,
        makeSmoothBlob, makeStrutBetween, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, registerStyleUpdater,
        markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['valencia_gold', 'blood_ruby', 'yuzu_sun'], 'valencia_gold');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const fruitRadius = clamp(options.fruitRadius, 0.72, 1.04, 0.88);
    const leafClusters = clampInt(options.leafClusters, 2, 6, 4);
    const hasSliceAndLantern = options.hasSliceAndLantern !== undefined ? Boolean(options.hasSliceAndLantern) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, fruitRadius, leafClusters, hasSliceAndLantern, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        valencia_gold: { rind: '#F57C1F', pulp: '#FF982E', leaf: '#3B8C45', leafAlt: '#4EA352', glow: '#FF9E2C', tag: '#C93B4B' },
        blood_ruby: { rind: '#D64228', pulp: '#B8253A', leaf: '#2E6F40', leafAlt: '#3F8651', glow: '#FF7A38', tag: '#8E2836' },
        yuzu_sun: { rind: '#F2BC29', pulp: '#FFD95A', leaf: '#4B9642', leafAlt: '#63AD52', glow: '#FFD152', tag: '#2F6FD6' }
    };
    const pal = PALETTES[colorway] || PALETTES.valencia_gold;
    const glowHex = resolveHex(accentColor, pal.glow);

    const rFruit = fruitRadius * S;
    const fruitH = rFruit * 1.88;
    const plinthH = 0.24 * S;
    const rPlinth = rFruit + 0.56 * S;
    const fruitBaseY = plinthH + 0.04 * S;
    const stemBaseY = fruitBaseY + fruitH - 0.07 * S;
    const stemH = 0.34 * S;

    const L = strictLayout({
        S,
        rFruit,
        fruitH,
        plinthH,
        rPlinth,
        fruitBaseY,
        fruitCenterY: fruitBaseY + fruitH * 0.5,
        stemBaseY,
        stemH,
        stemTopY: stemBaseY + stemH,
        rCradle: rFruit * 0.78,
        rStem: 0.055 * S,
        rWedge: 0.34 * S,
        rBaby: 0.14 * S
    });

    const matRind = makeMat('mat_orange_rind', 'primary_surface', {
        color: pal.rind, roughness: 0.42, metalness: 0.03,
        microKind: 'leather', normalScale: 0.52,
        aoMode: 'warm', aoBottom: 0.56, aoTop: 1.04
    });
    const matPith = makeMat('mat_orange_pith', 'secondary_trim', {
        color: '#FFF3DC', roughness: 0.78, metalness: 0.02, aoMode: 'warm'
    });
    const matPulp = makeMat('mat_orange_pulp', 'organic_skin', {
        color: pal.pulp, roughness: 0.15, metalness: 0.05, aoMode: 'warm'
    });
    const matLeaf = makeMat('mat_citrus_leaf', 'primary_surface', {
        color: pal.leaf, roughness: 0.36, metalness: 0.04,
        aoMode: 'warm', aoBottom: 0.62, aoTop: 1.05
    });
    const matLeafAlt = makeMat('mat_citrus_leaf_alt', 'secondary_trim', {
        color: pal.leafAlt, roughness: 0.38, metalness: 0.04, aoMode: 'warm'
    });
    const matStem = makeMat('mat_calyx_stem', 'wood_natural', {
        color: '#6E4726', roughness: 0.76, metalness: 0.02, microKind: 'bark'
    });
    const matTimber = makeMat('mat_orchard_timber', 'wood_natural', {
        color: '#9C6B3F', roughness: 0.72, metalness: 0.02, microKind: 'wood',
        weathering: roleProfile.weatheringPreset
    });
    const matSoil = makeMat('mat_orchard_moss', 'stone_mineral', {
        color: '#5B7048', roughness: 0.88, metalness: 0.02, microKind: 'stone'
    });
    const matStone = makeMat('mat_orchard_pebble', 'stone_mineral', {
        color: '#7A828E', roughness: 0.86, metalness: 0.02, microKind: 'stone'
    });
    const matBrass = makeMat('mat_orchard_brass', 'metal_hardware', {
        color: '#D4A24C', roughness: 0.26, metalness: 0.56, hdrMetalness: 0.88
    });
    const matBlossom = makeMat('mat_citrus_blossom', 'cloth_accent', {
        color: '#FFF7E8', roughness: 0.56, metalness: 0.02
    });
    const matGlass = makeMat('mat_lantern_glass', 'glass_clear', {
        color: '#BCE8FF', roughness: 0.10, metalness: 0.10,
        transparent: true, opacity: 0.36, depthWrite: false, side: THREE.FrontSide
    });
    const matGlow = makeMat('mat_lantern_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.26,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.26,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    const stickerMat = makeCanvasDecal('mat_orchard_sticker', (ctx2d, w, h) => {
        ctx2d.clearRect(0, 0, w, h);
        const cx = w * 0.5, cy = h * 0.5, rad = w * 0.45;
        ctx2d.fillStyle = '#FFF6E5';
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, rad, 0, Math.PI * 2);
        ctx2d.fill();
        ctx2d.lineWidth = w * 0.04;
        ctx2d.strokeStyle = pal.tag;
        ctx2d.stroke();
        ctx2d.fillStyle = pal.rind;
        ctx2d.beginPath();
        ctx2d.arc(cx, cy - h * 0.06, rad * 0.34, 0, Math.PI * 2);
        ctx2d.fill();
        ctx2d.fillStyle = pal.leaf;
        ctx2d.beginPath();
        ctx2d.ellipse(cx + rad * 0.12, cy - rad * 0.44, rad * 0.20, rad * 0.09, -0.4, 0, Math.PI * 2);
        ctx2d.fill();
        ctx2d.fillStyle = '#3A2618';
        ctx2d.font = `bold ${Math.round(w * 0.12)}px sans-serif`;
        ctx2d.textAlign = 'center';
        ctx2d.fillText('PRIZE', cx, cy + rad * 0.48, w * 0.65);
        ctx2d.fillStyle = pal.tag;
        ctx2d.font = `bold ${Math.round(w * 0.09)}px sans-serif`;
        ctx2d.fillText('NO.1 CITRUS', cx, cy + rad * 0.72, w * 0.70);
    }, { width: 256, height: 256, clipCircle: true, roughness: 0.34, metalness: 0.06 });

    const plaqueMat = makeCanvasDecal('mat_harvest_plaque', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#5A381E';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#D4A24C';
        ctx2d.lineWidth = 14;
        ctx2d.strokeRect(16, 16, w - 32, h - 32);
        ctx2d.fillStyle = '#FFF3DC';
        ctx2d.font = 'bold 64px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('SUN ORCHARD', w * 0.5, h * 0.48, w - 72);
        ctx2d.fillStyle = '#FFBE42';
        ctx2d.font = 'bold 42px sans-serif';
        ctx2d.fillText('GIANT HARVEST', w * 0.5, h * 0.78, w - 72);
    }, { width: 512, height: 256, transparent: false, roughness: 0.52, metalness: 0.08 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.valencia_gold;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_orange_rind) matByName.mat_orange_rind.color.set(p.rind);
        if (matByName.mat_orange_pulp) matByName.mat_orange_pulp.color.set(p.pulp);
        if (matByName.mat_citrus_leaf) matByName.mat_citrus_leaf.color.set(p.leaf);
        if (matByName.mat_citrus_leaf_alt) matByName.mat_citrus_leaf_alt.color.set(p.leafAlt);
        if (matByName.mat_lantern_glow) {
            matByName.mat_lantern_glow.color.set(g);
            setDayEmissive(matByName.mat_lantern_glow, g, 0.26);
            setNightEmissive(matByName.mat_lantern_glow, g, 1.55);
        }
    });

    // 1. Stepped Mossy Orchard Plinth & Timber Harvest Cradle
    const plinthPts = [
        [0, 0],
        [L.rPlinth * 1.03, 0],
        [L.rPlinth * 1.04, L.plinthH * 0.35],
        [L.rPlinth * 0.98, L.plinthH * 0.85],
        [L.rPlinth * 0.90, L.plinthH],
        [0, L.plinthH]
    ];
    const plinth = markNamedPart(makeMesh('orchard_plinth_base', makeLatheProfile(plinthPts, lodSeg(24, 16)), matSoil));
    animGroup.add(plinth);

    const rimPts = [
        [0, 0],
        [L.rPlinth * 1.06, 0],
        [L.rPlinth * 1.07, 0.08 * S],
        [L.rPlinth * 1.01, 0.11 * S],
        [L.rPlinth * 0.95, 0.11 * S],
        [L.rPlinth * 0.95, 0],
        [0, 0]
    ];
    const plinthRim = makeMesh('orchard_plinth_rim', makeLatheProfile(rimPts, lodSeg(24, 16)), matTimber);
    plinthRim.position.y = 0.008 * S;
    animGroup.add(plinthRim);

    const chockGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.46 * S, 0.22 * S, 0.22 * S, 0.04 * S, 2, 2.45));
    const rivetGeo = makeSmoothBlob(0.026 * S, { wSeg: 8, hSeg: 6, amp: 0.04 });
    for (let i = 0; i < 4; i++) {
        const ang = (i * Math.PI * 0.5) + Math.PI * 0.25;
        const chock = makeMesh(`cradle_chock_${i + 1}`, chockGeo, matTimber);
        chock.position.set(Math.cos(ang) * L.rCradle * 0.86, L.plinthH + 0.08 * S, Math.sin(ang) * L.rCradle * 0.86);
        chock.rotation.y = -ang + Math.PI * 0.5;
        chock.rotation.x = 0.22;
        animGroup.add(chock);
        for (const sx of [-0.15 * S, 0.15 * S]) {
            const rv = makeMesh(`cradle_rivet_${i + 1}_${sx > 0 ? 'l' : 'r'}`, rivetGeo, matBrass);
            rv.position.set(
                chock.position.x + Math.cos(-ang + Math.PI * 0.5) * sx + Math.cos(ang) * 0.095 * S,
                chock.position.y + 0.03 * S,
                chock.position.z - Math.sin(-ang + Math.PI * 0.5) * sx + Math.sin(ang) * 0.095 * S
            );
            animGroup.add(rv);
        }
    }
    chockGeo.dispose();
    rivetGeo.dispose();

    const plaqueBoard = markNamedPart(makeMesh('harvest_tag_plaque', bakeConvexEdgeHighlight(makeRoundedBox(0.56 * S, 0.28 * S, 0.08 * S, 0.02 * S, 2, 2.5)), matTimber));
    plaqueBoard.position.set(0, L.plinthH + 0.13 * S, L.rPlinth * 0.78);
    plaqueBoard.rotation.x = -0.26;
    animGroup.add(plaqueBoard);
    mountSurfaceDecal('harvest_tag_face', plaqueBoard, plaqueMat, [0.50 * S, 0.23 * S], { face: '+z', surfaceOffset: 0.005 * S, parent: animGroup });

    // 2. Hero Giant Orange Body (Oblate Sculpted Citrus Lathe + Navel + Calyx)
    const orangePts = [[0, 0.03 * S]];
    const latSteps = 18;
    for (let i = 0; i <= latSteps; i++) {
        const t = i / latSteps;
        const theta = t * Math.PI;
        const sinT = Math.sin(theta);
        const cosT = Math.cos(theta);
        const bulge = 1.0 + 0.045 * Math.sin(t * Math.PI) - 0.035 * Math.pow(t - 0.5, 2);
        const r = Math.max(0.001, L.rFruit * sinT * bulge);
        let y = L.fruitH * 0.5 * (1 - cosT);
        if (t < 0.08) y += 0.03 * S * (1 - t / 0.08);
        if (t > 0.90) y -= 0.065 * S * ((t - 0.90) / 0.10);
        orangePts.push([r, y]);
    }
    orangePts.push([0, L.fruitH - 0.07 * S]);

    const orangeBody = markNamedPart(makeMesh('giant_orange_body', makeLatheProfile(orangePts, lodSeg(30, 20)), matRind));
    orangeBody.position.y = L.fruitBaseY;
    animGroup.add(orangeBody);

    mountSurfaceDecal('orange_prize_sticker', orangeBody, stickerMat, [0.28 * S, 0.28 * S], {
        face: '+z', shape: 'circle', offsetUV: [-0.22 * S, 0.24 * S],
        surfaceOffset: 0.006 * S, conformToSurface: 'auto', alignToNormal: 'auto', parent: animGroup
    });

    const calyxCollar = makeMesh('orange_calyx_hub', makeSmoothBlob(0.11 * S, { wSeg: 10, hSeg: 8, amp: 0.06, scaleY: 0.45 }), matLeaf);
    calyxCollar.position.set(0, L.stemBaseY + 0.015 * S, 0);
    animGroup.add(calyxCollar);

    for (let s = 0; s < 5; s++) {
        const ang = (s / 5) * Math.PI * 2 + 0.25;
        const sepalPts = [
            [0, 0, 0],
            [Math.cos(ang) * 0.11 * S, 0.018 * S, Math.sin(ang) * 0.11 * S],
            [Math.cos(ang) * 0.21 * S, -0.025 * S, Math.sin(ang) * 0.21 * S]
        ];
        const sepalGeo = makeTaperedTube(sepalPts, [0.052 * S, 0.042 * S, 0.012 * S], lodSeg(8, 6), lodSeg(8, 6), { profile: 'ribbon', aspect: 0.42, normalHint: [0, 1, 0] });
        const sepal = makeMesh(`orange_calyx_sepal_${s + 1}`, sepalGeo, matLeaf);
        sepal.position.set(0, L.stemBaseY + 0.015 * S, 0);
        animGroup.add(sepal);
    }

    const stemPts = [
        [0, 0, 0],
        [0.025 * S, L.stemH * 0.42, -0.018 * S],
        [0.08 * S, L.stemH * 0.82, -0.04 * S],
        [0.12 * S, L.stemH, -0.05 * S]
    ];
    const stemMesh = markNamedPart(makeMesh('orange_woody_stem', makeTaperedTube(stemPts, [L.rStem * 1.15, L.rStem * 0.88, L.rStem * 0.92, L.rStem * 1.06], lodSeg(12, 8), lodSeg(10, 8)), matStem));
    stemMesh.position.set(0, L.stemBaseY - 0.02 * S, 0);
    animGroup.add(stemMesh);

    // 3. Sculpted Citrus Leaf Crown (Variable Structure Knob: leafClusters = 2..6)
    const leaf2D = [
        [0, 0],
        [0.14 * S, 0.11 * S],
        [0.34 * S, 0.15 * S],
        [0.54 * S, 0.09 * S],
        [0.68 * S, 0],
        [0.54 * S, -0.09 * S],
        [0.34 * S, -0.15 * S],
        [0.14 * S, -0.11 * S]
    ];
    const leafGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(leaf2D, 0.028 * S, 0.012 * S, { axis: 'y', cornerRadius: 0.02 * S }));
    for (let i = 0; i < leafClusters; i++) {
        const ang = (i / leafClusters) * Math.PI * 2 + 0.35;
        const tierLift = (i % 2 === 0) ? 0.10 * S : 0.18 * S;
        const leafMatUse = (i % 2 === 0) ? matLeaf : matLeafAlt;
        const leafScale = (i % 2 === 0) ? 1.0 : 0.84;
        const petStart = [0.02 * S * Math.cos(ang), L.stemBaseY + tierLift, 0.02 * S * Math.sin(ang)];
        const petEnd = [Math.cos(ang) * 0.14 * S, L.stemBaseY + tierLift + 0.04 * S, Math.sin(ang) * 0.14 * S];
        makeStrutBetween(`citrus_leaf_petiole_${i + 1}`, petStart, petEnd, [0.022 * S, 0.016 * S], matStem, { parent: animGroup, embed: 0.02 * S });

        const leaf = makeMesh(`citrus_leaf_${i + 1}`, leafGeo, leafMatUse);
        leaf.position.set(petEnd[0], petEnd[1], petEnd[2]);
        leaf.rotation.set(0, -ang, -0.22 - (i % 2) * 0.14 + (rand() - 0.5) * 0.08);
        leaf.rotateX((rand() - 0.5) * 0.18);
        leaf.scale.set(leafScale, 1, leafScale);
        animGroup.add(leaf);
    }
    leafGeo.dispose();

    // Citrus Blossoms on Stem Shoulder
    const petalGeo = makeSmoothBlob(0.058 * S, { wSeg: 8, hSeg: 6, amp: 0.05, scaleX: 1.35, scaleY: 0.38, scaleZ: 0.85 });
    const stamenGeo = makeSmoothBlob(0.036 * S, { wSeg: 8, hSeg: 6, amp: 0.06, scaleY: 0.72 });
    for (const [bi, bx, by, bz, tiltZ] of [
        [1, -0.15 * S, L.stemBaseY + 0.10 * S, 0.14 * S, 0.25],
        [2, 0.18 * S, L.stemBaseY + 0.08 * S, -0.16 * S, -0.28]
    ]) {
        makeStrutBetween(`blossom_pedicel_${bi}`, [0.01 * S, L.stemBaseY + 0.05 * S, 0], [bx, by, bz], 0.015 * S, matLeaf, { parent: animGroup, embed: 0.02 * S });
        for (let p = 0; p < 5; p++) {
            const pa = (p / 5) * Math.PI * 2;
            const pet = makeMesh(`blossom_${bi}_petal_${p + 1}`, petalGeo, matBlossom);
            pet.position.set(bx + Math.cos(pa) * 0.062 * S, by + 0.01 * S, bz + Math.sin(pa) * 0.062 * S);
            pet.rotation.set(0, -pa, tiltZ);
            animGroup.add(pet);
        }
        const stam = makeMesh(`blossom_${bi}_stamen`, stamenGeo, matGlow);
        stam.position.set(bx, by + 0.026 * S, bz);
        animGroup.add(stam);
    }
    petalGeo.dispose();
    stamenGeo.dispose();

    // 4. Back-3/4 & Top-Down Diorama Details (Mini Step Crate, Baby Tangerines, Pebbles)
    const backCrate = markNamedPart(makeMesh('orchard_step_crate', bakeConvexEdgeHighlight(makeRoundedBox(0.46 * S, 0.26 * S, 0.34 * S, 0.03 * S, 2, 2.5)), matTimber));
    backCrate.position.set(-0.36 * S, L.plinthH + 0.12 * S, -(L.rFruit * 0.76 + 0.22 * S));
    backCrate.rotation.y = 0.28;
    animGroup.add(backCrate);

    const babyGeo = makeSmoothBlob(L.rBaby, { wSeg: 12, hSeg: 10, amp: 0.04, scaleY: 0.86 });
    const babyStemGeo = makeSmoothBlob(0.024 * S, { wSeg: 6, hSeg: 6, amp: 0.05, scaleY: 1.4 });
    for (const [ti, tx, tz] of [
        [1, 0.34 * S, -(L.rFruit * 0.82 + 0.18 * S)],
        [2, 0.56 * S, -(L.rFruit * 0.68 + 0.16 * S)]
    ]) {
        const baby = makeMesh(`baby_tangerine_${ti}`, babyGeo, matRind);
        baby.position.set(tx, L.plinthH + L.rBaby * 0.78, tz);
        const bStem = makeMesh(`baby_tangerine_stem_${ti}`, babyStemGeo, matLeaf);
        bStem.position.set(tx, L.plinthH + L.rBaby * 1.56, tz);
        animGroup.add(baby, bStem);
    }
    babyGeo.dispose();
    babyStemGeo.dispose();

    const pebbleGeo = makeSmoothBlob(0.11 * S, { wSeg: 8, hSeg: 6, amp: 0.12, scaleX: 1.35, scaleY: 0.56, scaleZ: 1.1 });
    for (const [pi, px, pz, pr] of [
        [1, -0.78 * S, 0.42 * S, 0.5],
        [2, 0.82 * S, -0.34 * S, 1.3],
        [3, -0.20 * S, -L.rPlinth * 0.76, 2.1]
    ]) {
        const peb = makeMesh(`orchard_pebble_${pi}`, pebbleGeo, matStone);
        peb.position.set(px, L.plinthH + 0.03 * S, pz);
        peb.rotation.y = pr;
        animGroup.add(peb);
    }
    pebbleGeo.dispose();

    // 5. Hero Asymmetric Citrus Wedge Slice & Orchard Firefly Lantern (Toggleable Structure Knob)
    if (hasSliceAndLantern) {
        const wx = L.rFruit * 0.68 + 0.18 * S;
        const wz = L.rFruit * 0.52 + 0.14 * S;
        const wedgeGrp = K.makeGroup('citrus_wedge_group');
        wedgeGrp.position.set(wx, L.plinthH + 0.02 * S, wz);
        wedgeGrp.rotation.set(-0.24, -0.58, 0.14);
        animGroup.add(wedgeGrp);

        const rindPts = [];
        const pithPts = [];
        const segSteps = 10;
        for (let i = 0; i <= segSteps; i++) {
            const a = Math.PI + (i / segSteps) * Math.PI;
            rindPts.push([Math.cos(a) * L.rWedge, Math.sin(a) * L.rWedge + L.rWedge]);
            pithPts.push([Math.cos(a) * L.rWedge * 0.86, Math.sin(a) * L.rWedge * 0.86 + L.rWedge]);
        }
        const wedgeRind = markNamedPart(makeMesh('orange_wedge_rind', makeBeveledExtrude(rindPts, 0.15 * S, 0.018 * S, { axis: 'z', cornerRadius: 0.015 * S }), matRind));
        const wedgePith = makeMesh('orange_wedge_pith', makeBeveledExtrude(pithPts, 0.166 * S, 0.012 * S, { axis: 'z', cornerRadius: 0.012 * S }), matPith);
        wedgeGrp.add(wedgeRind, wedgePith);

        for (let seg = 0; seg < 5; seg++) {
            const a0 = Math.PI + 0.12 + (seg / 5) * (Math.PI - 0.24);
            const a1 = Math.PI + 0.12 + ((seg + 1) / 5) * (Math.PI - 0.24) - 0.07;
            const am = (a0 + a1) * 0.5;
            const pR = L.rWedge * 0.78;
            const pulpPts = [
                [Math.cos(am) * 0.04 * S, Math.sin(am) * 0.04 * S + L.rWedge],
                [Math.cos(a0) * pR, Math.sin(a0) * pR + L.rWedge],
                [Math.cos(am) * pR * 1.03, Math.sin(am) * pR * 1.03 + L.rWedge],
                [Math.cos(a1) * pR, Math.sin(a1) * pR + L.rWedge]
            ];
            const pulpMesh = makeMesh(`orange_wedge_pulp_${seg + 1}`, makeBeveledExtrude(pulpPts, 0.184 * S, 0.008 * S, { axis: 'z', cornerRadius: 0.01 * S }), matPulp);
            wedgeGrp.add(pulpMesh);
        }

        // Orchard Firefly Lantern Post (Front-Left Asymmetric Focal Accent)
        const postX = -(L.rFruit * 0.68 + 0.24 * S);
        const postZ = L.rFruit * 0.44 + 0.14 * S;
        const postTopY = L.plinthH + 1.18 * S;
        makeStrutBetween('lantern_timber_post', [postX, L.plinthH - 0.02 * S, postZ], [postX + 0.04 * S, postTopY, postZ], [0.052 * S, 0.040 * S], matTimber, { parent: animGroup, embed: 0.03 * S });
        const armTip = [postX + 0.34 * S, postTopY - 0.04 * S, postZ + 0.06 * S];
        makeStrutBetween('lantern_bracket_arm', [postX + 0.02 * S, postTopY - 0.06 * S, postZ], armTip, 0.024 * S, matBrass, { parent: animGroup, embed: 0.02 * S });
        makeStrutBetween('lantern_hang_chain', armTip, [armTip[0], armTip[1] - 0.14 * S, armTip[2]], 0.012 * S, matBrass, { parent: animGroup, embed: 0.015 * S });

        const lanY = armTip[1] - 0.25 * S;
        const lanCap = makeMesh('lantern_brass_cap', makeLatheProfile([[0, 0], [0.105 * S, 0], [0.095 * S, 0.04 * S], [0.04 * S, 0.08 * S], [0, 0.09 * S]], 12), matBrass);
        lanCap.position.set(armTip[0], lanY + 0.09 * S, armTip[2]);
        const lanBase = makeMesh('lantern_brass_base', makeLatheProfile([[0, 0], [0.095 * S, 0], [0.105 * S, 0.035 * S], [0, 0.045 * S]], 12), matBrass);
        lanBase.position.set(armTip[0], lanY - 0.12 * S, armTip[2]);
        const lanGlass = markNamedPart(makeMesh('lantern_jar_glass', makeLatheProfile([[0, 0], [0.088 * S, 0], [0.096 * S, 0.09 * S], [0.084 * S, 0.18 * S], [0, 0.18 * S]], 14), matGlass, false));
        lanGlass.position.set(armTip[0], lanY - 0.09 * S, armTip[2]);
        const lanCore = markNamedPart(makeMesh('lantern_firefly_core', makeSmoothBlob(0.048 * S, { wSeg: 10, hSeg: 8, amp: 0.08, scaleY: 1.25 }), matGlow, false));
        lanCore.position.set(armTip[0], lanY, armTip[2]);
        animGroup.add(lanCap, lanBase, lanGlass, lanCore);
    }

    addSocket('front_entry', animGroup, [0, L.plinthH, L.rPlinth * 0.88], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('roof_mount', animGroup, [0.12 * S, L.stemTopY, -0.05 * S], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });

    addAutoCollider(orangeBody, { name: 'col_giant_orange_body', type: 'sphere', parentNode: animGroup, layer: 'foliage' });
    addAutoCollider(plinth, { name: 'col_orchard_plinth', type: 'box', parentNode: animGroup, layer: 'terrain' });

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