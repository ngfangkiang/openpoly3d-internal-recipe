// Asset: giant_pinecone | Pack: nature | OpenPoly3D V1.0 Recipe
// Blueprint: Vinyl-chibi giant woodland pinecone on a mossy diorama plinth with golden-angle phyllotaxis scales, gnarled twig, pine sprig & glowing sap.
// Rig: static_diorama | Anchors: front_entry, roof_mount, tile_center | Colliders: col_pinecone_plinth, col_pinecone_body

export const meta = {
    id: 'giant_pinecone',
    name: 'Giant Forest Pinecone',
    pack: 'nature',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.45, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['nature_prop', 'diorama_hero', 'night_bioluminescence', 'equippable_sockets'],
    sceneTags: ['pinecone', 'nature', 'forest', 'woodland', 'giant', 'diorama', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        season: { type: 'select', group: 'style', default: 'autumn_cedar', options: ['autumn_cedar', 'frost_spruce', 'emerald_moss'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        coneHeight: { type: 'number', group: 'proportion', default: 2.1, min: 1.6, max: 2.6, step: 0.2 },
        scaleSpread: { type: 'number', group: 'proportion', default: 0.55, min: 0.25, max: 0.85, step: 0.15 },
        hasForestFloorAccents: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Autumn Cedar Cone',
            values: { season: 'autumn_cedar', accentColor: '', coneHeight: 2.1, scaleSpread: 0.55, hasForestFloorAccents: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Closed Young Cone',
            values: { season: 'autumn_cedar', accentColor: '', coneHeight: 1.6, scaleSpread: 0.25, hasForestFloorAccents: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Ancient Bloom Cone',
            values: { season: 'emerald_moss', accentColor: '', coneHeight: 2.6, scaleSpread: 0.85, hasForestFloorAccents: true, nightMode: false, scale: 1.2 }
        },
        night_or_state: {
            label: 'Moonlit Frost Cone',
            values: { season: 'frost_spruce', accentColor: '#00E5FF', coneHeight: 2.1, scaleSpread: 0.70, hasForestFloorAccents: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Tall Bare Spruce Cone',
            values: { season: 'frost_spruce', accentColor: '#FF9E2C', coneHeight: 2.4, scaleSpread: 0.40, hasForestFloorAccents: false, nightMode: false, scale: 1.05 }
        }
    },
    relatedAssets: ['giant_woodland_acorn', 'mossy_cedar_stump', 'glowing_forest_mushroom_cluster', 'ancient_pine_tree'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout, lodSeg,
        inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeLatheProfile, makeBeveledExtrude, makeRoundedBox,
        makeTaperedTube, makeSmoothBlob, makeFaceted, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const season = pick(options.season, ['autumn_cedar', 'frost_spruce', 'emerald_moss'], 'autumn_cedar');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const coneHeight = clamp(options.coneHeight, 1.6, 2.6, 2.1);
    const scaleSpread = clamp(options.scaleSpread, 0.25, 0.85, 0.55);
    const hasForestFloorAccents = options.hasForestFloorAccents !== undefined ? Boolean(options.hasForestFloorAccents) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ season, accentColor, coneHeight, scaleSpread, hasForestFloorAccents, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, season
    });

    const PALETTES = {
        autumn_cedar: {
            scaleMain: '#8C5832', scaleTip: '#C68B53', coreWood: '#4F2E1A',
            soil: '#5E4B3C', stone: '#7A828E', moss: '#4E9440', needle: '#2E6F40',
            shroomCap: '#C93B4B', shroomStalk: '#F4E6D0', glow: '#FF9E2C'
        },
        frost_spruce: {
            scaleMain: '#695344', scaleTip: '#DCE8F2', coreWood: '#3E2F26',
            soil: '#57626E', stone: '#8B96A4', moss: '#5C8A78', needle: '#376B5E',
            shroomCap: '#4E82B4', shroomStalk: '#EEF5FB', glow: '#00E5FF'
        },
        emerald_moss: {
            scaleMain: '#765231', scaleTip: '#99A85B', coreWood: '#462C19',
            soil: '#4D4234', stone: '#6D7A74', moss: '#56A846', needle: '#2A7842',
            shroomCap: '#D97B29', shroomStalk: '#F7EDD9', glow: '#7CFF6B'
        }
    };
    const pal = PALETTES[season] || PALETTES.autumn_cedar;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        coneH: coneHeight * S,
        rCoreMax: (0.44 + scaleSpread * 0.06) * S,
        rPlinth: (1.08 + scaleSpread * 0.14) * S,
        plinthH: 0.26 * S,
        scaleLenBase: (0.42 + scaleSpread * 0.12) * S,
        scaleWBase: (0.31 + scaleSpread * 0.04) * S,
        scaleThick: 0.075 * S,
        spreadFactor: scaleSpread,
        hasAccents: hasForestFloorAccents ? 1 : 0,
        stemLen: 0.34 * S
    });

    const matSoil = makeMat('mat_pinecone_soil', 'stone_mineral', {
        color: pal.soil, roughness: 0.90, metalness: 0.02, weathering: roleProfile.weatheringPreset
    });
    const matStone = makeMat('mat_pinecone_stone', 'stone_mineral', {
        color: pal.stone, roughness: 0.88, metalness: 0.02
    });
    const matCore = makeMat('mat_pinecone_core', 'wood_natural', {
        color: pal.coreWood, roughness: 0.84, metalness: 0.02, microKind: 'bark'
    });
    const matScaleMain = makeMat('mat_pinecone_scale', 'wood_natural', {
        color: pal.scaleMain, roughness: 0.72, metalness: 0.03, microKind: 'bark', aoBottom: 0.56, aoTop: 1.04
    });
    const matScaleTip = makeMat('mat_pinecone_scale_tip', 'secondary_trim', {
        color: pal.scaleTip, roughness: 0.54, metalness: 0.04, microKind: 'wood', aoBottom: 0.65, aoTop: 1.06
    });
    const matMoss = makeMat('mat_pinecone_moss', 'primary_surface', {
        color: pal.moss, roughness: 0.82, metalness: 0.02, aoBottom: 0.55, aoTop: 1.05
    });
    const matNeedle = makeMat('mat_pinecone_needle', 'primary_surface', {
        color: pal.needle, roughness: 0.76, metalness: 0.02
    });
    const matShroomCap = makeMat('mat_pinecone_shroom_cap', 'cloth_accent', {
        color: pal.shroomCap, roughness: 0.42, metalness: 0.04
    });
    const matShroomStalk = makeMat('mat_pinecone_shroom_stalk', 'organic_skin', {
        color: pal.shroomStalk, roughness: 0.58, metalness: 0.02
    });
    const matSap = makeMat('mat_pinecone_sap_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.22,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
        nightUseAccent: true
    });

    const emblemMat = makeCanvasDecal('mat_pinecone_botanical_emblem', (ctx2d, w, h) => {
        ctx2d.clearRect(0, 0, w, h);
        const cx = w * 0.5, cy = h * 0.5, rOuter = w * 0.44;
        ctx2d.fillStyle = pal.coreWood;
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, rOuter, 0, Math.PI * 2);
        ctx2d.fill();
        ctx2d.strokeStyle = pal.scaleTip;
        ctx2d.lineWidth = w * 0.045;
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, rOuter * 0.86, 0, Math.PI * 2);
        ctx2d.stroke();
        ctx2d.fillStyle = pal.moss;
        for (let i = -2; i <= 2; i++) {
            const ang = -Math.PI * 0.5 + i * 0.34;
            ctx2d.save();
            ctx2d.translate(cx, cy + h * 0.14);
            ctx2d.rotate(ang);
            ctx2d.beginPath();
            ctx2d.ellipse(0, -h * 0.16, w * 0.045, h * 0.16, 0, 0, Math.PI * 2);
            ctx2d.fill();
            ctx2d.restore();
        }
        ctx2d.fillStyle = glowHex;
        ctx2d.beginPath();
        ctx2d.arc(cx, cy - h * 0.02, w * 0.075, 0, Math.PI * 2);
        ctx2d.fill();
    }, { width: 512, height: 512, clipCircle: true, roughness: 0.36, metalness: 0.12 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.season] || PALETTES.autumn_cedar;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_pinecone_scale) matByName.mat_pinecone_scale.color.set(p.scaleMain);
        if (matByName.mat_pinecone_scale_tip) matByName.mat_pinecone_scale_tip.color.set(p.scaleTip);
        if (matByName.mat_pinecone_core) matByName.mat_pinecone_core.color.set(p.coreWood);
        if (matByName.mat_pinecone_soil) matByName.mat_pinecone_soil.color.set(p.soil);
        if (matByName.mat_pinecone_stone) matByName.mat_pinecone_stone.color.set(p.stone);
        if (matByName.mat_pinecone_moss) matByName.mat_pinecone_moss.color.set(p.moss);
        if (matByName.mat_pinecone_needle) matByName.mat_pinecone_needle.color.set(p.needle);
        if (matByName.mat_pinecone_shroom_cap) matByName.mat_pinecone_shroom_cap.color.set(p.shroomCap);
        if (matByName.mat_pinecone_shroom_stalk) matByName.mat_pinecone_shroom_stalk.color.set(p.shroomStalk);
        if (matByName.mat_pinecone_sap_glow) {
            matByName.mat_pinecone_sap_glow.color.set(g);
            setDayEmissive(matByName.mat_pinecone_sap_glow, g, 0.22);
            setNightEmissive(matByName.mat_pinecone_sap_glow, g, 1.45);
        }
    });

    // 1. Diorama Forest-Floor Plinth (Watertight Lathe)
    const plinthProfile = [
        [0, 0],
        [L.rPlinth * 0.96, 0],
        [L.rPlinth * 1.0, L.plinthH * 0.28],
        [L.rPlinth * 0.94, L.plinthH * 0.78],
        [L.rPlinth * 0.78, L.plinthH * 0.96],
        [0, L.plinthH]
    ];
    const plinthGeo = makeLatheProfile(plinthProfile, lodSeg(20, 12));
    const plinthMesh = markNamedPart(makeMesh('pinecone_plinth_base', plinthGeo, matSoil));
    animGroup.add(plinthMesh);

    const mossBedGeo = makeSmoothBlob(L.rPlinth * 0.72, {
        wSeg: lodSeg(14, 10), hSeg: lodSeg(10, 8), amp: 0.08, freq: 2.2,
        scaleX: 1.04, scaleY: 0.14, scaleZ: 0.98, seed: 11
    });
    const mossBed = markNamedPart(makeMesh('pinecone_moss_bed', mossBedGeo, matMoss));
    mossBed.position.set(0, L.plinthH + 0.015 * S, 0);
    animGroup.add(mossBed);

    // 2. Central Woody Cone Core (Ovoid Watertight Lathe)
    const coreBaseY = L.plinthH - 0.03 * S;
    const corePts = [[0, 0]];
    const coreSteps = 10;
    for (let i = 0; i <= coreSteps; i++) {
        const t = i / coreSteps;
        const y = t * L.coneH;
        const rFactor = Math.sin(Math.pow(t, 0.76) * Math.PI);
        const r = Math.max(0.04 * S, L.rCoreMax * (0.28 + 0.72 * rFactor));
        corePts.push([r, y]);
    }
    corePts.push([0, L.coneH + 0.02 * S]);
    const coreGeo = makeLatheProfile(corePts, lodSeg(16, 10));
    const coreMesh = markNamedPart(makeMesh('pinecone_woody_core', coreGeo, matCore));
    coreMesh.position.set(0, coreBaseY, 0);
    animGroup.add(coreMesh);

    // 3. Sculpted Chunky Vinyl-Chibi Pinecone Scales (Golden-Angle Phyllotaxis)
    const scaleContour = [
        [-0.26, 0.0],
        [-0.48, 0.34],
        [-0.42, 0.74],
        [-0.18, 0.95],
        [0.0, 1.0],
        [0.18, 0.95],
        [0.42, 0.74],
        [0.48, 0.34],
        [0.26, 0.0]
    ];
    const scalePts = scaleContour.map(([ux, uy]) => [ux * L.scaleWBase, uy * L.scaleLenBase]);
    const scaleGeo = bakeConvexEdgeHighlight(
        makeBeveledExtrude(scalePts, L.scaleThick, 0.024 * S, {
            axis: 'z', cornerRadius: 0.035 * S, bevelSegments: 2, smoothBevel: true
        }),
        0.16
    );
    const umboGeo = makeRoundedBox(L.scaleWBase * 0.44, L.scaleLenBase * 0.24, L.scaleThick * 0.82, 0.022 * S, 1, 2.4, 0.76);

    const goldenAngle = 2.399963229728653;
    const totalScales = 46;
    const sapAttachList = [];

    for (let i = 0; i < totalScales; i++) {
        const u = (i + 0.5) / totalScales;
        const yLocal = (0.06 + u * 0.87) * L.coneH;
        const rEnv = Math.sin(Math.pow(u, 0.76) * Math.PI);
        const rCoreAtU = L.rCoreMax * (0.28 + 0.72 * rEnv);
        const theta = i * goldenAngle + (rand() - 0.5) * 0.06;

        const sizeScale = (0.58 + 0.52 * Math.sin(Math.pow(u, 0.72) * Math.PI)) * (1.0 - 0.18 * u);
        const widthScale = sizeScale * (1.05 - 0.14 * u);
        const openPitch = (0.34 + L.spreadFactor * 0.74) * (1.12 - 0.62 * u) + (rand() - 0.5) * 0.05;

        const rMount = Math.max(0.02 * S, rCoreAtU - 0.065 * S);
        const sx = Math.sin(theta) * rMount;
        const sz = Math.cos(theta) * rMount;
        const sy = coreBaseY + yLocal;

        const isTipTier = (i % 3 === 0) || u > 0.78;
        const scaleMesh = makeMesh(`pinecone_scale_${i + 1}`, scaleGeo, isTipTier ? matScaleTip : matScaleMain);
        scaleMesh.position.set(sx, sy, sz);
        scaleMesh.rotation.order = 'YXZ';
        scaleMesh.rotation.set(openPitch, theta, (rand() - 0.5) * 0.07);
        scaleMesh.scale.set(widthScale, sizeScale, 0.85 + 0.2 * (1 - u));
        if (i === 0 || i === 22 || i === totalScales - 1) markNamedPart(scaleMesh);
        animGroup.add(scaleMesh);

        if (i % 4 === 1 && u > 0.14 && u < 0.84) {
            const umboDist = L.scaleLenBase * sizeScale * 0.74;
            const ux = sx + Math.sin(theta) * Math.sin(openPitch) * umboDist;
            const uz = sz + Math.cos(theta) * Math.sin(openPitch) * umboDist;
            const uy = sy + Math.cos(openPitch) * umboDist;
            const umbo = makeMesh(`pinecone_scale_umbo_${i + 1}`, umboGeo, matScaleTip);
            umbo.position.set(ux, uy, uz);
            umbo.rotation.order = 'YXZ';
            umbo.rotation.set(openPitch + 0.12, theta, 0);
            umbo.scale.setScalar(sizeScale * 0.92);
            animGroup.add(umbo);
        }

        if (i === 11 || i === 19 || i === 27 || i === 35) {
            const sapDist = L.scaleLenBase * sizeScale * 0.66;
            sapAttachList.push([
                sx + Math.sin(theta) * (Math.sin(openPitch) * sapDist + 0.015 * S),
                sy + Math.cos(openPitch) * sapDist + 0.012 * S,
                sz + Math.cos(theta) * (Math.sin(openPitch) * sapDist + 0.015 * S),
                theta
            ]);
        }
    }
    scaleGeo.dispose();
    umboGeo.dispose();

    // 4. Crown Rosette Cap, Asymmetric Gnarled Top Twig & Plump Pine Sprig
    const crownCapGeo = makeSmoothBlob(L.rCoreMax * 0.34, {
        wSeg: lodSeg(10, 8), hSeg: lodSeg(8, 6), amp: 0.12, scaleX: 1.0, scaleY: 0.82, scaleZ: 1.0, seed: 29
    });
    const crownCap = markNamedPart(makeMesh('pinecone_crown_rosette', crownCapGeo, matScaleTip));
    crownCap.position.set(0, coreBaseY + L.coneH - 0.04 * S, 0);
    animGroup.add(crownCap);

    const stemPts = [
        [0, coreBaseY + L.coneH - 0.08 * S, 0],
        [0.03 * S, coreBaseY + L.coneH + L.stemLen * 0.42, -0.02 * S],
        [0.11 * S, coreBaseY + L.coneH + L.stemLen * 0.85, 0.04 * S],
        [0.17 * S, coreBaseY + L.coneH + L.stemLen, 0.07 * S]
    ];
    const stemGeo = makeTaperedTube(stemPts, [0.095 * S, 0.072 * S, 0.058 * S, 0.048 * S], lodSeg(12, 8), lodSeg(10, 6));
    const stemMesh = markNamedPart(makeMesh('pinecone_crown_twig', stemGeo, matCore));
    animGroup.add(stemMesh);

    const sprigGeo = makeLatheProfile([
        [0, 0], [0.045 * S, 0.05 * S], [0.095 * S, 0.22 * S],
        [0.085 * S, 0.42 * S], [0.032 * S, 0.56 * S], [0, 0.60 * S]
    ], lodSeg(10, 6));
    const sprigOrigin = [0.06 * S, coreBaseY + L.coneH + L.stemLen * 0.48, 0.01 * S];
    for (const [si, rx, ry, rz, sc] of [
        [1, 0.72, 0.55, -0.35, 1.05],
        [2, 0.92, 1.15, -0.18, 0.92],
        [3, 0.62, -0.15, -0.58, 0.86]
    ]) {
        const sprig = makeMesh(`pinecone_needle_sprig_${si}`, sprigGeo, matNeedle);
        sprig.position.set(sprigOrigin[0], sprigOrigin[1], sprigOrigin[2]);
        sprig.rotation.set(rx, ry, rz);
        sprig.scale.setScalar(sc);
        if (si === 1) markNamedPart(sprig);
        animGroup.add(sprig);
    }
    sprigGeo.dispose();

    // 5. Glowing Amber Sap / Frost Crystal Droplets (Localized <= 10% Emissive)
    const sapGeo = makeLatheProfile([
        [0, 0], [0.052 * S, 0.03 * S], [0.062 * S, 0.075 * S],
        [0.042 * S, 0.13 * S], [0.014 * S, 0.175 * S], [0, 0.19 * S]
    ], lodSeg(10, 6));
    for (let si = 0; si < sapAttachList.length; si++) {
        const [ax, ay, az, ath] = sapAttachList[si];
        const sap = makeMesh(`pinecone_sap_drop_${si + 1}`, sapGeo, matSap, false);
        sap.position.set(ax, ay, az);
        sap.rotation.set(0.32, ath, 0);
        sap.scale.setScalar(0.85 + (si % 2) * 0.22);
        if (si === 0) markNamedPart(sap);
        animGroup.add(sap);
    }
    sapGeo.dispose();

    // 6. Optional Forest-Floor Accents (Clamped Inside Plinth Footprint)
    if (hasForestFloorAccents) {
        const rClampMax = L.rPlinth * 0.78;

        // Asymmetric Moss Cushions (Front-Left, Back-Right, Back-Left)
        const cushionGeo = makeSmoothBlob(0.22 * S, {
            wSeg: lodSeg(10, 8), hSeg: lodSeg(8, 6), amp: 0.14, scaleX: 1.25, scaleY: 0.62, scaleZ: 1.05, seed: 43
        });
        for (const [mi, ang, distFrac, sc] of [
            [1, 2.35, 0.76, 1.08],
            [2, -2.15, 0.74, 0.96],
            [3, 0.82, 0.72, 0.88]
        ]) {
            const rad = Math.min(rClampMax - 0.14 * S, L.rPlinth * distFrac);
            const m = makeMesh(`pinecone_moss_tuft_${mi}`, cushionGeo, matMoss);
            m.position.set(Math.sin(ang) * rad, L.plinthH + 0.04 * S, Math.cos(ang) * rad);
            m.rotation.y = ang;
            m.scale.setScalar(sc);
            animGroup.add(m);
        }
        cushionGeo.dispose();

        // Miniature Woodland Mushroom Trio (Front-Right Hero Accent)
        const shroomBaseX = -Math.min(rClampMax - 0.18 * S, L.rPlinth * 0.56);
        const shroomBaseZ = Math.min(rClampMax - 0.18 * S, L.rPlinth * 0.44);
        const capGeo = makeLatheProfile([
            [0, 0.02 * S], [0.11 * S, 0.0], [0.15 * S, 0.04 * S],
            [0.12 * S, 0.11 * S], [0.055 * S, 0.15 * S], [0, 0.165 * S]
        ], lodSeg(12, 8));
        const spotGeo = makeSmoothBlob(0.022 * S, { wSeg: 6, hSeg: 5, amp: 0.05, scaleY: 0.65 });
        for (const [ki, dx, dz, hStalk, tiltZ, capScale] of [
            [1, 0, 0, 0.24 * S, -0.14, 1.0],
            [2, -0.12 * S, 0.09 * S, 0.17 * S, -0.26, 0.74],
            [3, 0.11 * S, 0.08 * S, 0.14 * S, 0.22, 0.62]
        ]) {
            const mx = shroomBaseX + dx, mz = shroomBaseZ + dz;
            const stalkGeo = makeTaperedTube([
                [mx, L.plinthH - 0.02 * S, mz],
                [mx + tiltZ * 0.06 * S, L.plinthH + hStalk * 0.55, mz + 0.01 * S],
                [mx + tiltZ * 0.14 * S, L.plinthH + hStalk, mz + 0.02 * S]
            ], [0.046 * S * capScale, 0.032 * S * capScale, 0.028 * S * capScale], 8, 8);
            const stalk = makeMesh(`pinecone_shroom_stalk_${ki}`, stalkGeo, matShroomStalk);
            const cap = makeMesh(`pinecone_shroom_cap_${ki}`, capGeo, matShroomCap);
            cap.position.set(mx + tiltZ * 0.14 * S, L.plinthH + hStalk - 0.02 * S, mz + 0.02 * S);
            cap.rotation.z = tiltZ;
            cap.scale.setScalar(capScale);
            if (ki === 1) {
                markNamedPart(cap);
                const spot = makeMesh('pinecone_shroom_glow_spot', spotGeo, matSap, false);
                spot.position.set(cap.position.x - 0.03 * S, cap.position.y + 0.145 * S, cap.position.z + 0.05 * S);
                animGroup.add(spot);
            }
            animGroup.add(stalk, cap);
        }
        capGeo.dispose();
        spotGeo.dispose();

        // Carved Trail-Marker Stone with Botanical Emblem Decal (Front-Left)
        const markerStoneGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.34 * S, 0.30 * S, 0.20 * S, 0.045 * S, 2, 2.3, 0.88));
        const markerStone = markNamedPart(makeMesh('pinecone_marker_stone', markerStoneGeo, matStone));
        const stoneX = Math.min(rClampMax - 0.20 * S, L.rPlinth * 0.52);
        const stoneZ = Math.min(rClampMax - 0.20 * S, L.rPlinth * 0.48);
        markerStone.position.set(stoneX, L.plinthH + 0.12 * S, stoneZ);
        markerStone.rotation.set(-0.14, 0.42, 0.04);
        animGroup.add(markerStone);

        mountSurfaceDecal('pinecone_botanical_crest', markerStone, emblemMat, [0.22 * S, 0.22 * S], {
            face: '+z', shape: 'circle', surfaceOffset: 0.006 * S, conformToSurface: 'auto', parent: animGroup
        });

        // Back-View Storytelling Pebbles (Ensures Back-3/4 Polish)
        const pebbleGeo = makeFaceted(makeSmoothBlob(0.14 * S, {
            wSeg: 8, hSeg: 6, amp: 0.12, scaleX: 1.35, scaleY: 0.65, scaleZ: 1.0, seed: 77
        }));
        for (const [pi, px, pz, ry, sc] of [
            [1, -0.34 * S, -L.rPlinth * 0.62, 0.5, 1.1],
            [2, 0.42 * S, -L.rPlinth * 0.58, -0.8, 0.85]
        ]) {
            const peb = makeMesh(`pinecone_pebble_${pi}`, pebbleGeo, matStone);
            peb.position.set(px, L.plinthH + 0.04 * S, pz);
            peb.rotation.y = ry;
            peb.scale.setScalar(sc);
            animGroup.add(peb);
        }
        pebbleGeo.dispose();
    }

    // 7. Standard Sockets & Analytical Colliders
    addSocket('front_entry', animGroup, [0, L.plinthH, L.rPlinth * 0.72], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('roof_mount', animGroup, [0, coreBaseY + L.coneH + 0.08 * S, 0], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('tile_center', animGroup, [0, L.plinthH, 0], [0, 0, 0], { accepts: ['vfx_status'] });

    addAutoCollider(plinthMesh, { name: 'col_pinecone_plinth', type: 'box', parentNode: animGroup, layer: 'terrain' });
    addAutoCollider(coreMesh, { name: 'col_pinecone_body', type: 'capsule', parentNode: animGroup, pad: 0.22 * S, layer: 'foliage' });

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