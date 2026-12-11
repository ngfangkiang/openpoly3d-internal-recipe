// Asset: rafflesia_giant_flower | Pack: nature | OpenPoly3D V1.0 Recipe
// Sculpted vinyl-chibi giant rainforest Rafflesia on a mossy diorama mound with 5 fleshy lofted petals,
// raised blister warts, recessed central diaphragm chamber, horn processes, and asymmetric bud/vine cluster.

export const meta = {
    id: 'rafflesia_giant_flower',
    name: 'Rafflesia Giant Flower',
    pack: 'nature',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.15, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['foliage_prop', 'botanical_landmark', 'night_bioluminescence'],
    sceneTags: ['flower', 'rafflesia', 'tropical', 'rainforest', 'nature', 'botanical', 'vinyl_chibi'],
    region: ['southeast_asia'],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'crimson_arnoldii', options: ['crimson_arnoldii', 'amber_cantleyi', 'violet_twilight'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bloomDiameter: { type: 'number', group: 'proportion', default: 1.15, min: 0.85, max: 1.45, step: 0.15 },
        petalCurl: { type: 'number', group: 'proportion', default: 0.55, min: 0.25, max: 0.85, step: 0.15 },
        hasBudsAndVines: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Borneo Crimson Bloom', values: { colorway: 'crimson_arnoldii', accentColor: '', bloomDiameter: 1.15, petalCurl: 0.55, hasBudsAndVines: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Young Forest Sprout', values: { colorway: 'crimson_arnoldii', accentColor: '', bloomDiameter: 0.85, petalCurl: 0.25, hasBudsAndVines: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Monarch Giant Bloom', values: { colorway: 'amber_cantleyi', accentColor: '', bloomDiameter: 1.45, petalCurl: 0.70, hasBudsAndVines: true, nightMode: false, scale: 1.2 } },
        night_or_state: { label: 'Moonlit Spore Glow', values: { colorway: 'violet_twilight', accentColor: '#FF5E9C', bloomDiameter: 1.15, petalCurl: 0.65, hasBudsAndVines: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Solo Cupped Blossom', values: { colorway: 'amber_cantleyi', accentColor: '#FFE8B8', bloomDiameter: 1.30, petalCurl: 0.85, hasBudsAndVines: false, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['tropical_pitcher_plant', 'rainforest_buttress_tree', 'glowing_jungle_mushroom_cluster', 'mossy_forest_log_bridge'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout, lodSeg,
        inferWorldTerrainRoleProfile,
        makeGroup, makeMat, makeMesh, makeLatheProfile, makeLoftSurface,
        makeTaperedTube, makeSmoothBlob, makeImplicitBlob, makeGroundFoliageClump,
        makeFoliageAlphaTexture, makeCanvasDecal, mountSurfaceDecal,
        bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['crimson_arnoldii', 'amber_cantleyi', 'violet_twilight'], 'crimson_arnoldii');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bloomDiameter = clamp(options.bloomDiameter, 0.85, 1.45, 1.15);
    const petalCurl = clamp(options.petalCurl, 0.25, 0.85, 0.55);
    const hasBudsAndVines = options.hasBudsAndVines !== undefined ? Boolean(options.hasBudsAndVines) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, bloomDiameter, petalCurl, hasBudsAndVines, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        crimson_arnoldii: {
            petal: '#B8342E', petalDeep: '#6B1C1E', wart: '#F6DFC2', bract: '#4B2822',
            chamber: '#3A1116', moss: '#3F7D3B', soil: '#4B382A', vine: '#6E4C2F', glow: '#FF9E3B'
        },
        amber_cantleyi: {
            petal: '#C95428', petalDeep: '#7A2A16', wart: '#FFF0D0', bract: '#523020',
            chamber: '#441912', moss: '#4A8639', soil: '#523E2E', vine: '#735032', glow: '#FFC24A'
        },
        violet_twilight: {
            petal: '#7B2D6E', petalDeep: '#431545', wart: '#F3D4EB', bract: '#38203A',
            chamber: '#240B29', moss: '#2E6E54', soil: '#3C313A', vine: '#5B4152', glow: '#FF5E9C'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.crimson_arnoldii;
    const glowHex = resolveHex(accentColor, pal.glow);
    const wartHex = resolveHex(accentColor, pal.wart);

    const rBloom = bloomDiameter * 0.5 * S;
    const L = strictLayout({
        S,
        rBloom,
        petalCurl,
        rPlinth: Math.max(rBloom * 1.18, 0.72 * S),
        plinthH: 0.16 * S,
        mossH: 0.065 * S,
        rCalyx: rBloom * 0.42,
        calyxH: 0.20 * S,
        bloomBaseY: 0.175 * S,
        rDiaphragmOuter: rBloom * 0.44,
        rDiaphragmInner: rBloom * 0.25,
        diaphragmH: 0.18 * S,
        rDisc: rBloom * 0.19,
        discTopY: 0.275 * S,
        petalLen: rBloom * 0.86,
        petalMaxHalfW: rBloom * 0.39,
        petalThick: 0.056 * S
    });

    const matSoil = makeMat('mat_rafflesia_soil', 'stone_mineral', {
        color: pal.soil, roughness: 0.90, metalness: 0.01, microKind: 'stone',
        weathering: roleProfile.weatheringPreset
    });
    const matMoss = makeMat('mat_rafflesia_moss', 'primary_surface', {
        color: pal.moss, roughness: 0.86, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matRock = makeMat('mat_rafflesia_rock', 'stone_mineral', {
        color: '#6E7880', roughness: 0.85, metalness: 0.02, microKind: 'stone'
    });
    const matVine = makeMat('mat_rafflesia_vine', 'wood_natural', {
        color: pal.vine, roughness: 0.80, metalness: 0.02, microKind: 'bark'
    });
    const matBract = makeMat('mat_rafflesia_bract', 'secondary_trim', {
        color: pal.bract, roughness: 0.64, metalness: 0.03, microKind: 'leather'
    });
    const matPetal = makeMat('mat_rafflesia_petal', 'organic_skin', {
        color: pal.petal, roughness: 0.44, metalness: 0.03, microKind: 'hide_wrinkle',
        aoBottom: 0.72, aoTop: 1.04
    });
    const matDiaphragm = makeMat('mat_rafflesia_diaphragm', 'organic_skin', {
        color: pal.petalDeep, roughness: 0.40, metalness: 0.04, microKind: 'hide_wrinkle'
    });
    const matWart = makeMat('mat_rafflesia_wart', 'secondary_trim', {
        color: wartHex, roughness: 0.34, metalness: 0.04
    });
    const matChamber = makeMat('mat_rafflesia_chamber', 'organic_skin', {
        color: pal.chamber, roughness: 0.22, metalness: 0.06
    });
    const matFern = makeMat('mat_rafflesia_fern', 'cloth_accent', {
        color: '#FFFFFF',
        map: makeFoliageAlphaTexture('fern_frond', { size: 256, baseColor: '#2D6B36', tipColor: '#69B552' }),
        alphaTest: 0.35, side: THREE.DoubleSide, roughness: 0.56, metalness: 0.02, aoBottom: 0.48
    });
    const matSporeGlow = makeMat('mat_rafflesia_spore_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.06,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.16,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.16,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.crimson_arnoldii;
        const g = rHex(applied.accentColor, p.glow);
        const w = rHex(applied.accentColor, p.wart);
        if (matByName.mat_rafflesia_petal) matByName.mat_rafflesia_petal.color.set(p.petal);
        if (matByName.mat_rafflesia_diaphragm) matByName.mat_rafflesia_diaphragm.color.set(p.petalDeep);
        if (matByName.mat_rafflesia_wart) matByName.mat_rafflesia_wart.color.set(w);
        if (matByName.mat_rafflesia_bract) matByName.mat_rafflesia_bract.color.set(p.bract);
        if (matByName.mat_rafflesia_chamber) matByName.mat_rafflesia_chamber.color.set(p.chamber);
        if (matByName.mat_rafflesia_moss) matByName.mat_rafflesia_moss.color.set(p.moss);
        if (matByName.mat_rafflesia_soil) matByName.mat_rafflesia_soil.color.set(p.soil);
        if (matByName.mat_rafflesia_vine) matByName.mat_rafflesia_vine.color.set(p.vine);
        if (matByName.mat_rafflesia_spore_glow) {
            matByName.mat_rafflesia_spore_glow.color.set(g);
            setDayEmissive(matByName.mat_rafflesia_spore_glow, g, 0.16);
            setNightEmissive(matByName.mat_rafflesia_spore_glow, g, 1.45);
        }
    });

    // 1. Forest-Floor Miniature Plinth & Velvety Moss Mound
    const plinthPts = [
        [0, 0],
        [L.rPlinth * 0.94, 0],
        [L.rPlinth, L.plinthH * 0.28],
        [L.rPlinth * 0.98, L.plinthH * 0.72],
        [L.rPlinth * 0.88, L.plinthH],
        [0, L.plinthH * 1.04]
    ];
    const plinthMesh = markNamedPart(makeMesh('rafflesia_soil_plinth', makeLatheProfile(plinthPts, lodSeg(24, 14)), matSoil));
    animGroup.add(plinthMesh);

    const mossPts = [
        [0, L.plinthH * 0.78],
        [L.rPlinth * 0.86, L.plinthH * 0.82],
        [L.rPlinth * 0.89, L.plinthH + L.mossH * 0.35],
        [L.rPlinth * 0.78, L.plinthH + L.mossH * 0.88],
        [L.rPlinth * 0.45, L.plinthH + L.mossH * 1.15],
        [0, L.plinthH + L.mossH * 1.25]
    ];
    const mossMesh = markNamedPart(makeMesh('rafflesia_moss_mound', makeLatheProfile(mossPts, lodSeg(24, 14)), matMoss));
    animGroup.add(mossMesh);

    // 2. Dark Leathery Calyx Cup & Overlapping Basal Bracts
    const bloomGroup = makeGroup('rafflesia_bloom_group');
    animGroup.add(bloomGroup);

    const calyxPts = [
        [0, L.bloomBaseY - 0.04 * S],
        [L.rCalyx * 0.76, L.bloomBaseY - 0.02 * S],
        [L.rCalyx * 1.04, L.bloomBaseY + L.calyxH * 0.45],
        [L.rCalyx * 1.14, L.bloomBaseY + L.calyxH * 0.95],
        [L.rCalyx * 0.92, L.bloomBaseY + L.calyxH * 1.04],
        [0, L.bloomBaseY + L.calyxH * 0.85]
    ];
    const calyxMesh = markNamedPart(makeMesh('rafflesia_calyx_cup', makeLatheProfile(calyxPts, lodSeg(20, 12)), matBract));
    bloomGroup.add(calyxMesh);

    const bractGeo = makeSmoothBlob(L.rCalyx * 0.46, { wSeg: lodSeg(8, 6), hSeg: lodSeg(6, 5), amp: 0.08, scaleX: 1.15, scaleY: 0.72, scaleZ: 0.42, seed: 11 });
    for (let b = 0; b < 6; b++) {
        const ang = (b / 6) * Math.PI * 2 + 0.26;
        const bract = makeMesh(`rafflesia_bract_${b + 1}`, bractGeo, matBract);
        bract.position.set(
            Math.sin(ang) * L.rCalyx * 0.88,
            L.bloomBaseY + L.calyxH * 0.34 + (b % 2) * 0.015 * S,
            Math.cos(ang) * L.rCalyx * 0.88
        );
        bract.rotation.set(0.32 + (rand() - 0.5) * 0.08, ang, (rand() - 0.5) * 0.08);
        bloomGroup.add(bract);
    }
    bractGeo.dispose();

    // 3. Five Massive Fleshy Perigone Lobes (Lofted Petals) + Raised Creamy Warts
    const petalProfile = [];
    const profSeg = 12;
    for (let k = 0; k < profSeg; k++) {
        const a = (k / profSeg) * Math.PI * 2;
        const cx = Math.cos(a);
        const sy = Math.sin(a);
        const cup = sy > 0 ? -0.20 * (1 - cx * cx) : -0.14 * (1 - cx * cx);
        petalProfile.push([cx, sy + cup]);
    }

    const evalPetalSpine = (t) => {
        const z = L.rDiaphragmOuter * 0.62 + t * L.petalLen;
        const archH = (0.14 + 0.10 * (1 - L.petalCurl)) * S;
        const tipDrop = (0.04 + 0.22 * L.petalCurl) * S;
        const y = L.bloomBaseY + L.calyxH * 0.68 + Math.sin(t * Math.PI * 0.82) * archH - Math.pow(t, 2.2) * tipDrop;
        return [0, y, z];
    };

    const petalPath = [];
    for (let s = 0; s <= 6; s++) petalPath.push(evalPetalSpine(s / 6));

    const petalStations = [
        { t: 0.0, profile: petalProfile, scaleX: L.petalMaxHalfW * 0.44, scaleY: L.petalThick * 0.82 },
        { t: 0.24, profile: petalProfile, scaleX: L.petalMaxHalfW * 0.84, scaleY: L.petalThick * 1.05 },
        { t: 0.56, profile: petalProfile, scaleX: L.petalMaxHalfW * 1.02, scaleY: L.petalThick * 0.96 },
        { t: 0.82, profile: petalProfile, scaleX: L.petalMaxHalfW * 0.78, scaleY: L.petalThick * 0.74 },
        { t: 0.96, profile: petalProfile, scaleX: L.petalMaxHalfW * 0.36, scaleY: L.petalThick * 0.46 },
        { t: 1.0, profile: petalProfile, scaleX: L.petalMaxHalfW * 0.14, scaleY: L.petalThick * 0.26 }
    ];

    const petalGeo = bakeConvexEdgeHighlight(makeLoftSurface(petalPath, petalStations, {
        tubularSeg: lodSeg(12, 8), radialSeg: lodSeg(12, 8),
        normalHint: [1, 0, 0], binormalHint: [0, 1, 0], smoothStep: true, smoothCapNormals: true
    }), 0.06, 0.35);

    const wartGeo = makeSmoothBlob(0.032 * S, { wSeg: lodSeg(6, 5), hSeg: lodSeg(5, 4), amp: 0.10, scaleX: 1.25, scaleY: 0.52, scaleZ: 1.15, seed: 23 });
    const wartCoords = [
        [0.30, -0.34, 0.95], [0.34, 0.30, 0.85], [0.50, 0.02, 1.15],
        [0.58, -0.44, 0.90], [0.62, 0.42, 0.92], [0.76, -0.14, 0.78], [0.78, 0.22, 0.72]
    ];

    for (let i = 0; i < 5; i++) {
        const pYaw = (i / 5) * Math.PI * 2 + 0.18;
        const pGroup = makeGroup(`rafflesia_petal_unit_${i + 1}`);
        pGroup.rotation.set((rand() - 0.5) * 0.05, pYaw, (rand() - 0.5) * 0.05);
        pGroup.position.y = (i % 2) * 0.008 * S;
        bloomGroup.add(pGroup);

        const petalMesh = markNamedPart(makeMesh(`rafflesia_petal_${i + 1}`, petalGeo, matPetal));
        pGroup.add(petalMesh);

        for (let wi = 0; wi < wartCoords.length; wi++) {
            const [wt, wSide, wScale] = wartCoords[wi];
            const [, sy, sz] = evalPetalSpine(wt);
            const halfWAtT = L.petalMaxHalfW * (0.52 + 0.50 * Math.sin(wt * Math.PI));
            const thickAtT = L.petalThick * (0.98 - 0.36 * wt);
            const wart = makeMesh(`rafflesia_wart_${i + 1}_${wi + 1}`, wartGeo, matWart, false);
            wart.position.set(wSide * halfWAtT, sy + thickAtT * 0.68, sz);
            wart.scale.setScalar(wScale * (0.85 + rand() * 0.32));
            wart.rotation.y = rand() * Math.PI;
            pGroup.add(wart);
        }
    }
    petalGeo.dispose();
    wartGeo.dispose();

    // 4. Central Diaphragm Dome, Collar Rim & Recessed Floral Chamber
    const diaBaseY = L.bloomBaseY + L.calyxH * 0.58;
    const diaPts = [
        [0, diaBaseY - 0.02 * S],
        [L.rDiaphragmOuter * 0.84, diaBaseY],
        [L.rDiaphragmOuter * 1.02, diaBaseY + L.diaphragmH * 0.46],
        [L.rDiaphragmOuter * 0.92, diaBaseY + L.diaphragmH * 0.94],
        [L.rDiaphragmInner * 1.16, diaBaseY + L.diaphragmH * 1.08],
        [L.rDiaphragmInner * 0.96, diaBaseY + L.diaphragmH * 0.94],
        [L.rDiaphragmInner * 0.90, diaBaseY + L.diaphragmH * 0.25],
        [0, diaBaseY + L.diaphragmH * 0.16]
    ];
    const diaphragmMesh = markNamedPart(makeMesh('rafflesia_diaphragm_dome', makeLatheProfile(diaPts, lodSeg(24, 14)), matDiaphragm));
    bloomGroup.add(diaphragmMesh);

    const lipBeadGeo = makeSmoothBlob(0.026 * S, { wSeg: 6, hSeg: 5, amp: 0.08, scaleX: 1.3, scaleY: 0.65, scaleZ: 1.1, seed: 41 });
    for (let c = 0; c < 10; c++) {
        const ang = (c / 10) * Math.PI * 2;
        const bead = makeMesh(`rafflesia_collar_spot_${c + 1}`, lipBeadGeo, matWart, false);
        bead.position.set(
            Math.sin(ang) * (L.rDiaphragmOuter * 0.78),
            diaBaseY + L.diaphragmH * 0.98,
            Math.cos(ang) * (L.rDiaphragmOuter * 0.78)
        );
        bead.rotation.y = ang;
        bloomGroup.add(bead);
    }
    lipBeadGeo.dispose();

    // 5. Central Column Disc, Botanical Canvas Decal & Horn Processes
    const discPts = [
        [0, diaBaseY + 0.01 * S],
        [L.rDisc * 0.92, diaBaseY + 0.02 * S],
        [L.rDisc * 1.04, L.discTopY - 0.025 * S],
        [L.rDisc * 0.96, L.discTopY],
        [0, L.discTopY]
    ];
    const discMesh = markNamedPart(makeMesh('rafflesia_central_disc', makeLatheProfile(discPts, lodSeg(20, 12)), matChamber));
    bloomGroup.add(discMesh);

    const matDiscDecal = makeCanvasDecal('mat_rafflesia_disc_decal', (ctx2d, w, h) => {
        const cx = w * 0.5, cy = h * 0.5, r = w * 0.48;
        const grad = ctx2d.createRadialGradient(cx, cy, r * 0.08, cx, cy, r);
        grad.addColorStop(0, '#591A22');
        grad.addColorStop(0.58, '#3B1016');
        grad.addColorStop(1, '#26090D');
        ctx2d.fillStyle = grad;
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = 'rgba(246, 223, 194, 0.34)';
        ctx2d.lineWidth = 4;
        for (let k = 0; k < 18; k++) {
            const a = (k / 18) * Math.PI * 2;
            ctx2d.beginPath();
            ctx2d.moveTo(cx + Math.cos(a) * r * 0.22, cy + Math.sin(a) * r * 0.22);
            ctx2d.lineTo(cx + Math.cos(a) * r * 0.88, cy + Math.sin(a) * r * 0.88);
            ctx2d.stroke();
        }
        ctx2d.fillStyle = 'rgba(255, 196, 132, 0.55)';
        for (let k = 0; k < 12; k++) {
            const a = (k / 12) * Math.PI * 2;
            ctx2d.beginPath();
            ctx2d.arc(cx + Math.cos(a) * r * 0.62, cy + Math.sin(a) * r * 0.62, 10, 0, Math.PI * 2);
            ctx2d.fill();
        }
    }, { width: 512, height: 512, clipCircle: true, roughness: 0.26, metalness: 0.05 });

    mountSurfaceDecal('rafflesia_disc_pattern', discMesh, matDiscDecal, [L.rDisc * 1.72, L.rDisc * 1.72], {
        face: '+y', shape: 'circle', surfaceOffset: 0.005 * S, parent: bloomGroup
    });

    const spikeH = 0.115 * S;
    const spikePts = [
        [0, 0], [0.026 * S, 0], [0.022 * S, spikeH * 0.45],
        [0.014 * S, spikeH * 0.82], [0.007 * S, spikeH], [0, spikeH]
    ];
    const spikeGeo = makeLatheProfile(spikePts, lodSeg(8, 6));
    const tipGeo = makeSmoothBlob(0.013 * S, { wSeg: 6, hSeg: 5, amp: 0.06, scaleY: 1.25 });

    for (let sp = 0; sp < 8; sp++) {
        const isCenter = sp === 0;
        const ang = ((sp - 1) / 7) * Math.PI * 2;
        const dist = isCenter ? 0 : L.rDisc * 0.52;
        const sx = Math.sin(ang) * dist;
        const sz = Math.cos(ang) * dist;
        const hMul = isCenter ? 1.18 : 0.86 + (sp % 2) * 0.16;

        const spike = makeMesh(`rafflesia_process_${sp + 1}`, spikeGeo, matDiaphragm);
        spike.position.set(sx, L.discTopY - 0.012 * S, sz);
        spike.scale.set(1, hMul, 1);
        if (!isCenter) spike.rotation.set(Math.cos(ang) * 0.18, 0, -Math.sin(ang) * 0.18);
        bloomGroup.add(spike);

        const tip = makeMesh(`rafflesia_spore_tip_${sp + 1}`, tipGeo, matSporeGlow, false);
        tip.position.set(
            sx + (isCenter ? 0 : Math.sin(ang) * spikeH * hMul * 0.16),
            L.discTopY - 0.012 * S + spikeH * hMul * 0.96,
            sz + (isCenter ? 0 : Math.cos(ang) * spikeH * hMul * 0.16)
        );
        bloomGroup.add(tip);
    }
    spikeGeo.dispose();
    tipGeo.dispose();

    // 6. Asymmetric Rainforest Storytelling (Unopened Bud, Host Tetrastigma Vine, Rocks, Ferns, Toadstools)
    if (hasBudsAndVines) {
        const budX = -L.rPlinth * 0.46;
        const budZ = L.rPlinth * 0.44;
        const budY = L.plinthH + L.mossH * 0.42;
        const budGroup = makeGroup('rafflesia_unopened_bud');
        budGroup.position.set(budX, budY, budZ);
        budGroup.rotation.set(0.14, 0.65, 0.18);
        animGroup.add(budGroup);

        const budCupPts = [
            [0, -0.02 * S], [0.11 * S, 0], [0.15 * S, 0.07 * S],
            [0.13 * S, 0.13 * S], [0, 0.12 * S]
        ];
        budGroup.add(markNamedPart(makeMesh('rafflesia_bud_calyx', makeLatheProfile(budCupPts, lodSeg(14, 10)), matBract)));

        const budCore = makeMesh('rafflesia_bud_core', makeSmoothBlob(0.115 * S, { wSeg: 10, hSeg: 8, amp: 0.06, scaleY: 0.92, seed: 55 }), matPetal);
        budCore.position.set(0, 0.125 * S, 0);
        budGroup.add(budCore);

        const budPetalGeo = makeSmoothBlob(0.088 * S, { wSeg: 8, hSeg: 6, amp: 0.07, scaleX: 1.15, scaleY: 1.05, scaleZ: 0.56, seed: 61 });
        for (let bp = 0; bp < 4; bp++) {
            const ba = (bp / 4) * Math.PI * 2 + 0.4;
            const bPetal = makeMesh(`rafflesia_bud_lobe_${bp + 1}`, budPetalGeo, matDiaphragm);
            bPetal.position.set(Math.sin(ba) * 0.068 * S, 0.13 * S, Math.cos(ba) * 0.068 * S);
            bPetal.rotation.set(-0.22, ba, 0);
            budGroup.add(bPetal);
        }
        budPetalGeo.dispose();

        // Host Tetrastigma Woody Liana Vine snaking across the mound
        const vinePts = [
            [-L.rPlinth * 0.72, L.plinthH + 0.01 * S, L.rPlinth * 0.20],
            [budX * 0.92, budY + 0.01 * S, budZ * 0.88],
            [-L.rCalyx * 0.85, L.plinthH + L.mossH * 0.82, L.rCalyx * 0.72],
            [L.rCalyx * 0.45, L.plinthH + L.mossH * 0.90, L.rCalyx * 0.92],
            [L.rPlinth * 0.62, L.plinthH + L.mossH * 0.42, L.rPlinth * 0.25],
            [L.rPlinth * 0.74, L.plinthH + 0.01 * S, -L.rPlinth * 0.28]
        ];
        const vineRadii = [0.026 * S, 0.044 * S, 0.048 * S, 0.042 * S, 0.036 * S, 0.022 * S];
        const vineMesh = markNamedPart(makeMesh('rafflesia_host_vine', makeTaperedTube(vinePts, vineRadii, lodSeg(18, 12), lodSeg(8, 6)), matVine));
        animGroup.add(vineMesh);

        // Mossy Rainforest Boulders on Back-Left for Back-3/4 Polish
        const rockGeo = makeImplicitBlob([
            { op: 'add', pos: [0, 0.08 * S, 0], r: 0.16 * S },
            { op: 'add', pos: [0.11 * S, 0.05 * S, 0.05 * S], r: 0.11 * S },
            { op: 'add', pos: [-0.09 * S, 0.04 * S, -0.06 * S], r: 0.10 * S }
        ], { resolution: 14, blend: 0.06 * S, noiseAmp: 0.018 * S, seed: 73 });
        const rockMain = markNamedPart(makeMesh('rafflesia_moss_rock_1', rockGeo, matRock));
        rockMain.position.set(L.rPlinth * 0.44, L.plinthH + 0.01 * S, -L.rPlinth * 0.42);
        rockMain.rotation.y = 0.85;
        animGroup.add(rockMain);

        const rockSmall = makeMesh('rafflesia_moss_rock_2', makeSmoothBlob(0.095 * S, { wSeg: 8, hSeg: 6, amp: 0.14, scaleX: 1.3, scaleY: 0.72, scaleZ: 1.05, seed: 82 }), matRock);
        rockSmall.position.set(-L.rPlinth * 0.42, L.plinthH + 0.04 * S, -L.rPlinth * 0.48);
        rockSmall.rotation.y = -0.5;
        animGroup.add(rockSmall);

        // Grounded Understory Fern Clumps
        const fernPlacements = [
            [L.rPlinth * 0.56, -L.rPlinth * 0.18, 0.34 * S, 0.28 * S, 0.4],
            [-L.rPlinth * 0.58, -L.rPlinth * 0.24, 0.32 * S, 0.26 * S, 2.2],
            [0.08 * S, -L.rPlinth * 0.62, 0.30 * S, 0.24 * S, 3.8]
        ];
        for (let fi = 0; fi < fernPlacements.length; fi++) {
            const [fx, fz, fw, fh, fry] = fernPlacements[fi];
            const fern = makeGroundFoliageClump(`rafflesia_fern_${fi + 1}`, matFern, {
                blades: 6, width: fw, height: fh, tiltDeg: 38, shadow: false
            });
            fern.position.set(fx, L.plinthH + L.mossH * 0.35, fz);
            fern.rotation.y = fry;
            animGroup.add(fern);
        }

        // Pair of Tiny Rainforest Toadstools tucked beside the Host Vine
        const stemGeo = makeLatheProfile([[0, 0], [0.012 * S, 0], [0.009 * S, 0.06 * S], [0, 0.06 * S]], 7);
        const capGeo = makeLatheProfile([[0, 0], [0.036 * S, 0.002 * S], [0.032 * S, 0.022 * S], [0.016 * S, 0.034 * S], [0, 0.038 * S]], 10);
        for (const [si, sx, sz, sc, tilt] of [
            [1, L.rPlinth * 0.52, L.rPlinth * 0.34, 1.0, 0.14],
            [2, L.rPlinth * 0.44, L.rPlinth * 0.42, 0.72, -0.18]
        ]) {
            const shroom = makeGroup(`rafflesia_shroom_${si}`);
            shroom.position.set(sx, L.plinthH + L.mossH * 0.28, sz);
            shroom.rotation.z = tilt;
            shroom.scale.setScalar(sc);
            shroom.add(makeMesh(`rafflesia_shroom_stem_${si}`, stemGeo, matWart, false));
            const cap = makeMesh(`rafflesia_shroom_cap_${si}`, capGeo, matSporeGlow, false);
            cap.position.y = 0.052 * S;
            shroom.add(cap);
            animGroup.add(shroom);
        }
        stemGeo.dispose();
        capGeo.dispose();
    }

    // 7. Standard Sockets & Analytical Colliders
    addSocket('front_entry', animGroup, [0, L.plinthH * 0.72, L.rPlinth * 0.92], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('tile_center', animGroup, [0, L.discTopY + 0.08 * S, 0], [0, 0, 0], { accepts: ['vfx_status', 'vfx_impact', 'prop_small'] });

    addAutoCollider([plinthMesh, mossMesh], { name: 'col_rafflesia_plinth', type: 'box', parentNode: animGroup, layer: 'terrain' });
    addAutoCollider(bloomGroup, { name: 'col_rafflesia_bloom', type: 'box', parentNode: animGroup, layer: 'foliage' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}