// Asset: victory_monument_obelisk | Pack: city_pack | OpenPoly3D V1.0 Recipe
// Sub-Archetype: 16D_world_landmark | Rig: static_diorama | Height: 24–34 m
// Features: Stepped ceremonial plinth, recessed vestibule, 512px plaques, helical bronze ribbon, corner braziers, asymmetric skinned honor banner

export const meta = {
    id: 'victory_monument_obelisk',
    name: 'Victory Monument Obelisk',
    pack: 'city_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16D_world_landmark',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 6.2, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['world_landmark', 'night_beacon', 'ceremonial_plaza'],
    sceneTags: ['landmark', 'monument', 'obelisk', 'victory', 'plaza', 'city', 'architecture'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'imperial_marble', options: ['imperial_marble', 'granite_bronze', 'obsidian_gilded'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        spireRatio: { type: 'number', group: 'proportion', default: 1.0, min: 0.9, max: 1.15, step: 0.05 },
        tierSegments: { type: 'integer', group: 'structure', default: 4, min: 3, max: 5, step: 1 },
        hasFloodlights: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.9, max: 1.1, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Imperial Marble Obelisk',
            values: { colorway: 'imperial_marble', accentColor: '', spireRatio: 1.0, tierSegments: 4, hasFloodlights: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Civic Granite Memorial',
            values: { colorway: 'granite_bronze', accentColor: '', spireRatio: 0.9, tierSegments: 3, hasFloodlights: false, nightMode: false, scale: 0.92 }
        },
        grand_max: {
            label: 'Grand Triumphal Spire',
            values: { colorway: 'imperial_marble', accentColor: '#FFD166', spireRatio: 1.12, tierSegments: 5, hasFloodlights: true, nightMode: false, scale: 1.06 }
        },
        night_or_state: {
            label: 'Night Beacon Monument',
            values: { colorway: 'obsidian_gilded', accentColor: '#00E5FF', spireRatio: 1.05, tierSegments: 4, hasFloodlights: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Stepped Bronze Cenotaph',
            values: { colorway: 'granite_bronze', accentColor: '#FF9E2C', spireRatio: 0.95, tierSegments: 5, hasFloodlights: false, nightMode: false, scale: 1.04 }
        }
    },
    relatedAssets: ['triumphal_plaza_arch', 'ceremonial_fountain_basin', 'civic_lamp_colonnade', 'memorial_bronze_statue'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeLatheProfile,
        makeSubdividedSheet, makeFaceted, bakeConvexEdgeHighlight,
        wrapRibbonOnSurface, placeOnPlinth, makeCanvasDecal, mountSurfaceDecal,
        makeBonePivot, bindAutoSkinByAxis, registerJoint,
        registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['imperial_marble', 'granite_bronze', 'obsidian_gilded'], 'imperial_marble');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const spireRatio = clamp(options.spireRatio, 0.9, 1.15, 1.0);
    const tierSegments = clampInt(options.tierSegments, 3, 5, 4);
    const hasFloodlights = options.hasFloodlights !== undefined ? Boolean(options.hasFloodlights) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.9, 1.1, 1.0);

    setAppliedOptions({ colorway, accentColor, spireRatio, tierSegments, hasFloodlights, nightMode, scale: S });

    inferHeroMechVehicleRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        subArchetype: meta.subArchetype,
        rigClass: meta.rigClass,
        sceneTags: meta.sceneTags,
        colorway
    });

    const PALETTES = {
        imperial_marble: { stone: '#EBE5D8', dark: '#4C535E', bronze: '#D4A24C', banner: '#C93B4B', glow: '#FF9E2C' },
        granite_bronze: { stone: '#8B9098', dark: '#3E444D', bronze: '#B88446', banner: '#2F6FD6', glow: '#FFBE42' },
        obsidian_gilded: { stone: '#363D4A', dark: '#1F242C', bronze: '#E0B45A', banner: '#7C3AED', glow: '#00E5FF' }
    };
    const pal = PALETTES[colorway] || PALETTES.imperial_marble;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        tierSegments,
        apronW: 11.4 * S,
        apronH: 0.55 * S,
        plinthW: 9.8 * S,
        plinthH: 1.70 * S,
        tier2W: 7.0 * S,
        tier2H: 2.80 * S,
        shaftW: 4.1 * S,
        shaftH: 18.2 * S * spireRatio,
        capH: 4.1 * S * spireRatio,
        finialH: 1.45 * S,
        rPole: 0.08 * S,
        rBeacon: 0.34 * S,
        rLens: 0.22 * S
    });

    const matStone = makeMat('mat_vm_stone', 'stone_mineral', {
        color: pal.stone, roughness: 0.86, metalness: 0.02, microTexture: true, microKind: 'stone'
    });
    const matDark = makeMat('mat_vm_dark', 'stone_mineral', {
        color: pal.dark, roughness: 0.89, metalness: 0.04, microTexture: true, microKind: 'stone'
    });
    const matBronze = makeMat('mat_vm_bronze', 'metal_hardware', {
        color: pal.bronze, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90, microTexture: true, microKind: 'metal'
    });
    const matBanner = makeMat('mat_vm_banner', 'cloth_accent', {
        color: pal.banner, roughness: 0.74, metalness: 0.02, side: THREE.DoubleSide, microTexture: true, microKind: 'cloth_fold'
    });
    const matGlow = makeMat('mat_vm_beacon', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.30,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.30,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.65,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.imperial_marble;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_vm_stone) matByName.mat_vm_stone.color.set(p.stone);
        if (matByName.mat_vm_dark) matByName.mat_vm_dark.color.set(p.dark);
        if (matByName.mat_vm_bronze) matByName.mat_vm_bronze.color.set(p.bronze);
        if (matByName.mat_vm_banner) matByName.mat_vm_banner.color.set(p.banner);
        if (matByName.mat_vm_beacon) {
            matByName.mat_vm_beacon.color.set(g);
            setDayEmissive(matByName.mat_vm_beacon, g, 0.30);
            setNightEmissive(matByName.mat_vm_beacon, g, 1.65);
        }
    });

    const baseApron = markNamedPart(makeMesh(
        'victory_base_apron',
        makeRoundedBox(L.apronW, L.apronH, L.apronW, 0.12 * S, 2, 2.5),
        matStone
    ));
    baseApron.position.set(0, L.apronH * 0.5, 0);
    animGroup.add(baseApron);

    const plinthBaseY = L.apronH - 0.05 * S;
    const plinth = markNamedPart(makeMesh(
        'victory_plinth_base',
        makeRoundedBox(L.plinthW, L.plinthH, L.plinthW, 0.16 * S, 2, 2.5),
        matDark
    ));
    plinth.position.set(0, plinthBaseY + L.plinthH * 0.5, 0);
    animGroup.add(plinth);
    const plinthTopY = plinthBaseY + L.plinthH;

    const stairLowerGeo = makeRoundedBox(3.8 * S, 0.42 * S, 0.85 * S, 0.06 * S, 1, 2.5);
    const stairUpperGeo = makeRoundedBox(3.3 * S, 0.42 * S, 0.58 * S, 0.06 * S, 1, 2.5);
    for (const [tag, x, z, rotY, nx, nz] of [
        ['f', 0, L.plinthW * 0.5, 0, 0, 1],
        ['b', 0, -L.plinthW * 0.5, Math.PI, 0, -1],
        ['l', L.plinthW * 0.5, 0, Math.PI * 0.5, 1, 0],
        ['r', -L.plinthW * 0.5, 0, -Math.PI * 0.5, -1, 0]
    ]) {
        const st1 = makeMesh(`victory_stair_low_${tag}`, stairLowerGeo, matStone);
        st1.position.set(x + nx * 0.36 * S, L.apronH + 0.18 * S, z + nz * 0.36 * S);
        st1.rotation.y = rotY;
        const st2 = makeMesh(`victory_stair_high_${tag}`, stairUpperGeo, matStone);
        st2.position.set(x + nx * 0.22 * S, L.apronH + 0.58 * S, z + nz * 0.22 * S);
        st2.rotation.y = rotY;
        animGroup.add(st1, st2);
    }
    stairLowerGeo.dispose();
    stairUpperGeo.dispose();

    const reliefGeo = makeRecessedPanel(3.4 * S, 0.86 * S, 0.16 * S, 0.16 * S, 0.08 * S, 0.03 * S);
    for (const [tag, rx, rz, ry] of [
        ['b', 0, -L.plinthW * 0.5 - 0.04 * S, Math.PI],
        ['l', L.plinthW * 0.5 + 0.04 * S, 0, Math.PI * 0.5],
        ['r', -L.plinthW * 0.5 - 0.04 * S, 0, -Math.PI * 0.5]
    ]) {
        const panel = makeMesh(`victory_plinth_relief_${tag}`, reliefGeo, matBronze);
        panel.position.set(rx, plinthBaseY + L.plinthH * 0.60, rz);
        panel.rotation.y = ry;
        animGroup.add(panel);
    }
    reliefGeo.dispose();

    const tier2BaseY = plinthTopY - 0.05 * S;
    const tier2 = markNamedPart(makeMesh(
        'victory_pedestal_tier2',
        makeRoundedBox(L.tier2W, L.tier2H, L.tier2W, 0.14 * S, 2, 2.5, 0.92),
        matStone
    ));
    tier2.position.set(0, tier2BaseY + L.tier2H * 0.5, 0);
    animGroup.add(tier2);
    const tier2TopY = tier2BaseY + L.tier2H;

    const tier2Cornice = markNamedPart(makeMesh(
        'victory_tier2_cornice',
        makeRoundedBox(L.tier2W + 0.44 * S, 0.38 * S, L.tier2W + 0.44 * S, 0.08 * S, 1, 2.5),
        matBronze
    ));
    tier2Cornice.position.set(0, tier2TopY - 0.14 * S, 0);
    animGroup.add(tier2Cornice);

    const entryPortal = markNamedPart(makeMesh(
        'victory_entry_portal',
        makeRecessedPanel(2.6 * S, 2.05 * S, 0.72 * S, 0.30 * S, 0.46 * S, 0.06 * S),
        matDark
    ));
    entryPortal.position.set(0, tier2BaseY + 1.02 * S, L.tier2W * 0.5 + 0.08 * S);
    animGroup.add(entryPortal);

    const doorLeafGeo = makeRoundedBox(0.92 * S, 1.56 * S, 0.14 * S, 0.03 * S, 1, 2.5);
    for (const [dSide, sx] of [['l', 1], ['r', -1]]) {
        const doorLeaf = makeMesh(`victory_entry_door_${dSide}`, doorLeafGeo, matBronze);
        doorLeaf.position.set(sx * 0.50 * S, tier2BaseY + 0.96 * S, L.tier2W * 0.5 + 0.14 * S);
        animGroup.add(doorLeaf);
    }
    doorLeafGeo.dispose();

    const entryLintel = makeMesh(
        'victory_entry_lintel',
        makeRoundedBox(3.15 * S, 0.28 * S, 0.88 * S, 0.06 * S, 1, 2.5),
        matBronze
    );
    entryLintel.position.set(0, tier2BaseY + 2.12 * S, L.tier2W * 0.5 + 0.12 * S);
    animGroup.add(entryLintel);

    const entryColGeo = makeRoundedBox(0.32 * S, 1.98 * S, 0.32 * S, 0.06 * S, 1, 2.5);
    for (const [cSide, sx] of [['l', 1], ['r', -1]]) {
        const col = makeMesh(`victory_entry_col_${cSide}`, entryColGeo, matBronze);
        col.position.set(sx * 1.42 * S, tier2BaseY + 1.00 * S, L.tier2W * 0.5 + 0.26 * S);
        animGroup.add(col);
    }
    entryColGeo.dispose();

    const pilGeo = makeRoundedBox(0.64 * S, L.tier2H - 0.26 * S, 0.64 * S, 0.08 * S, 1, 2.5);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const pil = makeMesh(`victory_corner_pilaster_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, pilGeo, matDark);
            pil.position.set(sx * (L.tier2W * 0.47), tier2BaseY + L.tier2H * 0.5 - 0.08 * S, sz * (L.tier2W * 0.47));
            animGroup.add(pil);
        }
    }
    pilGeo.dispose();

    const matPlaqueFront = makeCanvasDecal('mat_vm_plaque_front', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#1E232B';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.bronze;
        ctx2d.lineWidth = 12;
        ctx2d.strokeRect(16, 16, w - 32, h - 32);
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 4;
        ctx2d.strokeRect(30, 30, w - 60, h - 60);
        ctx2d.fillStyle = pal.bronze;
        ctx2d.font = 'bold 58px serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('VICTORY', w * 0.5, h * 0.42, w - 96);
        ctx2d.fillStyle = glowHex;
        ctx2d.font = 'bold 28px sans-serif';
        ctx2d.fillText('MMXXVI  •  MONUMENT', w * 0.5, h * 0.72, w - 110);
    }, {
        width: 512, height: 192,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.15
    });
    mountSurfaceDecal('victory_plaque_front', tier2, matPlaqueFront, [2.75 * S, 0.72 * S], {
        face: '+z', offsetUV: [0, 0.88 * S], surfaceOffset: 0.022 * S, parent: animGroup
    });

    const matPlaqueRear = makeCanvasDecal('mat_vm_plaque_rear', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#1E232B';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.bronze;
        ctx2d.lineWidth = 12;
        ctx2d.strokeRect(16, 16, w - 32, h - 32);
        ctx2d.fillStyle = pal.bronze;
        ctx2d.font = 'bold 42px serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('HONOR & UNITY', w * 0.5, h * 0.36, w - 96);
        ctx2d.fillStyle = '#EAE4D8';
        ctx2d.font = '24px sans-serif';
        ctx2d.fillText('DEDICATED TO CIVIC TRIUMPH', w * 0.5, h * 0.68, w - 96);
    }, {
        width: 512, height: 192,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.14,
        nightEmissive: glowHex, nightEmissiveIntensity: 0.85
    });
    mountSurfaceDecal('victory_plaque_rear', tier2, matPlaqueRear, [2.9 * S, 0.82 * S], {
        face: '-z', offsetUV: [0, 0.12 * S], surfaceOffset: 0.022 * S, parent: animGroup
    });

    const urnGeo = makeLatheProfile([
        [0, 0], [0.42 * S, 0], [0.44 * S, 0.14 * S], [0.24 * S, 0.28 * S],
        [0.20 * S, 0.58 * S], [0.50 * S, 0.92 * S], [0.56 * S, 1.08 * S],
        [0.44 * S, 1.12 * S], [0.34 * S, 0.94 * S], [0, 0.92 * S]
    ], 12);
    const emberGeo = new THREE.SphereGeometry(0.28 * S, 8, 6);
    for (const [bTag, rx, rz] of [
        ['lf', 0.78, 0.78], ['rf', -0.78, 0.78], ['lb', 0.78, -0.78], ['rb', -0.78, -0.78]
    ]) {
        const urn = makeMesh(`victory_brazier_urn_${bTag}`, urnGeo, matBronze);
        placeOnPlinth(urn, tier2Cornice, { xRatio: rx, zRatio: rz, margin: 0.24 * S, embed: 0.04 * S });
        animGroup.add(urn);
        const ember = makeMesh(`victory_brazier_ember_${bTag}`, emberGeo, matGlow, false);
        ember.position.set(urn.position.x, urn.position.y + 1.04 * S, urn.position.z);
        animGroup.add(ember);
    }
    urnGeo.dispose();
    emberGeo.dispose();

    const shaftBaseY = tier2TopY - 0.06 * S;
    const shaft = markNamedPart(makeMesh(
        'victory_main_shaft',
        bakeConvexEdgeHighlight(makeRoundedBox(L.shaftW, L.shaftH, L.shaftW, 0.14 * S, 2, 2.55, 0.56)),
        matStone
    ));
    shaft.position.set(0, shaftBaseY + L.shaftH * 0.5, 0);
    animGroup.add(shaft);

    const ribbonGeo = wrapRibbonOnSurface(
        (y, t) => (L.shaftW * 0.55) * (1 - 0.44 * t) + 0.08 * S,
        shaftBaseY + 1.1 * S,
        shaftBaseY + L.shaftH - 1.1 * S,
        { turns: 1.5, samples: 30, thickness: 0.14 * S, width: 0.36 * S, embed: 0.025 * S }
    );
    animGroup.add(markNamedPart(makeMesh('victory_helical_ribbon', ribbonGeo, matBronze)));
    ribbonGeo.dispose();

    const ribGeo = makeRoundedBox(0.30 * S, L.shaftH * 0.88, 0.24 * S, 0.05 * S, 1, 2.5, 0.60);
    for (const [ri, rx, rz, ry] of [
        ['f', 0, L.shaftW * 0.41, 0],
        ['b', 0, -L.shaftW * 0.41, Math.PI],
        ['l', L.shaftW * 0.41, 0, Math.PI * 0.5],
        ['r', -L.shaftW * 0.41, 0, -Math.PI * 0.5]
    ]) {
        const rib = makeMesh(`victory_shaft_rib_${ri}`, ribGeo, matDark);
        rib.position.set(rx, shaftBaseY + L.shaftH * 0.46, rz);
        rib.rotation.y = ry;
        animGroup.add(rib);
    }
    ribGeo.dispose();

    const bandGeo = makeRoundedBox(1, 0.30 * S, 1, 0.06 * S, 1, 2.5);
    const slitGeo = makeRoundedBox(0.34 * S, 0.92 * S, 0.14 * S, 0.04 * S, 1, 2.5);
    for (let ti = 1; ti <= L.tierSegments; ti++) {
        const t = ti / (L.tierSegments + 1);
        const bw = L.shaftW * (1 - 0.44 * t) + 0.26 * S;
        const bandY = shaftBaseY + L.shaftH * t;
        const band = makeMesh(`victory_shaft_band_${ti}`, bandGeo, matBronze);
        band.scale.set(bw, 1, bw);
        band.position.set(0, bandY, 0);
        animGroup.add(band);

        const slitY = bandY - (L.shaftH / (L.tierSegments + 1)) * 0.48;
        const slitT = (slitY - shaftBaseY) / L.shaftH;
        const halfD = L.shaftW * 0.5 * (1 - 0.44 * slitT) + 0.04 * S;
        for (const [fTag, fx, fz, fry] of [
            ['f', 0, halfD, 0],
            ['b', 0, -halfD, Math.PI],
            ['l', halfD, 0, Math.PI * 0.5],
            ['r', -halfD, 0, -Math.PI * 0.5]
        ]) {
            const slit = makeMesh(`victory_shaft_slit_${ti}_${fTag}`, slitGeo, matGlow, false);
            slit.position.set(fx, slitY, fz);
            slit.rotation.y = fry;
            animGroup.add(slit);
        }
    }
    bandGeo.dispose();
    slitGeo.dispose();

    const spireY = shaftBaseY + L.shaftH;
    const crownCollar = markNamedPart(makeMesh(
        'victory_crown_collar',
        makeRoundedBox(L.shaftW * 0.66, 0.56 * S, L.shaftW * 0.66, 0.08 * S, 1, 2.5),
        matBronze
    ));
    crownCollar.position.set(0, spireY - 0.18 * S, 0);
    animGroup.add(crownCollar);

    const capGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.ConeGeometry(L.shaftW * 0.41, L.capH, 4)));
    capGeo.rotateY(Math.PI * 0.25);
    const cap = markNamedPart(makeMesh('victory_pyramidion', capGeo, matBronze));
    cap.position.set(0, spireY + L.capH * 0.5 - 0.06 * S, 0);
    animGroup.add(cap);
    capGeo.dispose();

    const finGeo = makeRoundedBox(0.24 * S, 1.45 * S, 0.48 * S, 0.05 * S, 1, 2.5, 0.45);
    for (const [fTag, fx, fz, ry] of [
        ['l', L.shaftW * 0.28, 0, 0],
        ['r', -L.shaftW * 0.28, 0, Math.PI],
        ['f', 0, L.shaftW * 0.28, Math.PI * 0.5],
        ['b', 0, -L.shaftW * 0.28, -Math.PI * 0.5]
    ]) {
        const fin = makeMesh(`victory_crown_fin_${fTag}`, finGeo, matBronze);
        fin.position.set(fx, spireY + 0.52 * S, fz);
        fin.rotation.y = ry;
        animGroup.add(fin);
    }
    finGeo.dispose();

    const finialRingGeo = new THREE.TorusGeometry(0.56 * S, 0.09 * S, 8, 18);
    const finialRing = markNamedPart(makeMesh('victory_finial_wreath', finialRingGeo, matBronze));
    finialRing.position.set(0, spireY + L.capH + 0.46 * S, 0);
    animGroup.add(finialRing);
    finialRingGeo.dispose();

    const beacon = markNamedPart(makeMesh(
        'victory_aviation_beacon',
        new THREE.SphereGeometry(L.rBeacon, 10, 8),
        matGlow,
        false
    ));
    beacon.position.set(0, spireY + L.capH + 0.46 * S, 0);
    animGroup.add(beacon);

    const poleBaseH = 6.2 * S;
    const flagPoleGeo = makeLatheProfile([
        [0, 0], [0.28 * S, 0], [0.24 * S, 0.35 * S], [0.12 * S, 0.55 * S],
        [L.rPole, poleBaseH - 0.15 * S], [0.05 * S, poleBaseH], [0, poleBaseH]
    ], 10);
    const flagPole = markNamedPart(makeMesh('victory_honor_flagpole', flagPoleGeo, matBronze));
    placeOnPlinth(flagPole, plinth, { xRatio: 0.72, zRatio: 0.62, margin: 0.38 * S, embed: 0.06 * S });
    animGroup.add(flagPole);
    flagPoleGeo.dispose();

    const poleFinial = makeMesh('victory_flagpole_finial', new THREE.SphereGeometry(0.18 * S, 8, 6), matBronze);
    poleFinial.position.set(flagPole.position.x, flagPole.position.y + poleBaseH + 0.08 * S, flagPole.position.z);
    animGroup.add(poleFinial);

    const flagPivot = makeBonePivot('flag_pivot', animGroup, [
        flagPole.position.x + L.rPole * 0.5,
        flagPole.position.y + poleBaseH - 0.85 * S,
        flagPole.position.z
    ], {
        role: 'flag_sway',
        kind: 'skinned_bone',
        order: 'XYZ',
        axes: ['y', 'z'],
        limitsDeg: { y: [-24, 24], z: [-10, 10] },
        idleMotion: { swayAmpDeg: 10, swayHz: 0.65 }
    });
    const flagW = 2.15 * S;
    const flagH = 1.25 * S;
    const flagSheetGeo = makeSubdividedSheet(flagW, flagH, 0.025 * S, {
        segX: 8, segY: 4, topWidthRatio: 1.0, bottomWidthRatio: 0.88,
        curveZ: 0.14 * S, pleatAmp: 0.06 * S, pleatCount: 2, centered: true
    });
    flagSheetGeo.translate(flagW * 0.5, 0, 0);
    const flagRig = bindAutoSkinByAxis('flag_victory_banner', flagSheetGeo, matBanner, {
        boneCount: 3, bonePrefix: 'flag', axis: 'x', pinRoot: true, parent: flagPivot, shadow: true
    });
    if (flagRig && flagRig.mesh) {
        flagRig.mesh.receiveShadow = false;
        markNamedPart(flagRig.mesh);
        for (const bone of flagRig.bones) {
            registerJoint(bone, { role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['y'], limitsDeg: { y: [-18, 18] } });
        }
    }
    flagSheetGeo.dispose();

    if (hasFloodlights) {
        const lampGeo = makeRoundedBox(0.58 * S, 0.88 * S, 0.58 * S, 0.08 * S, 1, 2.5);
        const lensGeo = new THREE.SphereGeometry(L.rLens, 8, 6);
        for (const [fTag, fx, fz] of [
            ['lf', 0.86, 0.86], ['rf', -0.86, 0.86], ['lb', 0.86, -0.86], ['rb', -0.86, -0.86]
        ]) {
            const post = makeMesh(`victory_floodlight_${fTag}`, lampGeo, matDark);
            placeOnPlinth(post, plinth, { xRatio: fx, zRatio: fz, margin: 0.26 * S, embed: 0.05 * S });
            animGroup.add(post);
            const lens = makeMesh(`victory_flood_lens_${fTag}`, lensGeo, matGlow, false);
            lens.position.set(post.position.x, post.position.y + 0.50 * S, post.position.z);
            animGroup.add(lens);
        }
        lampGeo.dispose();
        lensGeo.dispose();
    }

    addSocket('front_entry', animGroup, [0, plinthTopY, L.tier2W * 0.5 + 0.65 * S], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('roof_mount', animGroup, [0, spireY + L.capH + 1.05 * S, 0], [0, 0, 0], { accepts: ['vfx_status'] });

    addAutoCollider([baseApron, plinth, tier2], {
        name: 'col_victory_base', type: 'box', parentNode: animGroup, layer: 'architecture'
    });
    addAutoCollider([shaft, cap], {
        name: 'col_victory_shaft', type: 'box', parentNode: animGroup, layer: 'architecture'
    });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        subArchetype: meta.subArchetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'bottom-only',
        rigMetrics: {}
    });
}