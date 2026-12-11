// Asset: alien_nest | Pack: alien_exoplanet | OpenPoly3D V1.0 Recipe
// Blueprint: Vinyl-chibi bioluminescent exoplanet brood nest with recessed crater bowl, carapace ribs, clustered eggs, spore stalks, and asymmetric tendril arch.

export const meta = {
    id: 'alien_nest',
    name: 'Bioluminescent Alien Nest',
    pack: 'alien_exoplanet',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 2.15, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['biome_landmark', 'night_glow', 'equippable_sockets'],
    sceneTags: ['alien', 'nest', 'exoplanet', 'bioluminescent', 'organic', 'eggs', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'xenon_violet', options: ['xenon_violet', 'abyssal_teal', 'crimson_hive'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        nestRadius: { type: 'number', group: 'proportion', default: 1.55, min: 1.25, max: 1.95, step: 0.15 },
        eggCount: { type: 'number', group: 'structure', default: 5, min: 3, max: 7, step: 1 },
        hasTendrilArch: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Xenon Violet Brood', values: { colorway: 'xenon_violet', accentColor: '', nestRadius: 1.55, eggCount: 5, hasTendrilArch: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Small Spore Clutch', values: { colorway: 'abyssal_teal', accentColor: '', nestRadius: 1.25, eggCount: 3, hasTendrilArch: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Crimson Queen Hive', values: { colorway: 'crimson_hive', accentColor: '', nestRadius: 1.95, eggCount: 7, hasTendrilArch: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Bioluminescent Night', values: { colorway: 'xenon_violet', accentColor: '#00E5FF', nestRadius: 1.55, eggCount: 6, hasTendrilArch: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Open Abyssal Crater', values: { colorway: 'abyssal_teal', accentColor: '#FF3B6B', nestRadius: 1.70, eggCount: 4, hasTendrilArch: false, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['alien_spore_tree', 'alien_crystal_cluster', 'alien_hive_spire', 'alien_acid_pool'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, clampInt, pick, resolveHex, strictLayout, lodSeg,
        inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeLatheProfile, makeRoundedBox, makeSmoothBlob,
        makeTaperedTube, makeFaceted, makeStrutBetween,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        packObjectsInBounds,
        registerStyleUpdater, registerMaterialEffect, markNamedPart,
        addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['xenon_violet', 'abyssal_teal', 'crimson_hive'], 'xenon_violet');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const nestRadius = clamp(options.nestRadius, 1.25, 1.95, 1.55);
    const eggCount = clampInt(options.eggCount, 3, 7, 5);
    const hasTendrilArch = options.hasTendrilArch !== undefined ? Boolean(options.hasTendrilArch) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, nestRadius, eggCount, hasTendrilArch, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        xenon_violet: { chitin: '#4B3A5E', rib: '#2D213B', membrane: '#734E8C', egg: '#D7E6D8', glow: '#00E5FF', resin: '#39B8B0' },
        abyssal_teal: { chitin: '#2F4D59', rib: '#1C303A', membrane: '#4A7580', egg: '#E2EBD9', glow: '#66FF99', resin: '#2E9E7A' },
        crimson_hive: { chitin: '#5C323B', rib: '#361A22', membrane: '#8A4450', egg: '#F0DEC8', glow: '#FF9E2C', resin: '#C95B3B' }
    };
    const pal = PALETTES[colorway] || PALETTES.xenon_violet;
    const glowHex = resolveHex(accentColor, pal.glow);

    const rPlinth = nestRadius * S;
    const L = strictLayout({
        S,
        rPlinth,
        rInner: rPlinth * 0.64,
        rRim: rPlinth * 0.82,
        bowlFloorY: 0.22 * S,
        rimY: 0.56 * S,
        archH: (hasTendrilArch ? 1.85 : 0.72) * S,
        rEggBase: 0.23 * S,
        eggH: 0.58 * S,
        eggCount,
        hasTendrilArch
    });

    const matChitin = makeMat('mat_nest_chitin', 'stone_mineral', {
        color: pal.chitin, roughness: 0.88, metalness: 0.03, microKind: 'hide_wrinkle', weathering: roleProfile.weatheringPreset
    });
    const matRib = makeMat('mat_nest_rib', 'organic_skin', {
        color: pal.rib, roughness: 0.52, metalness: 0.06, microKind: 'horn_bone'
    });
    const matMembrane = makeMat('mat_nest_membrane', 'secondary_trim', {
        color: pal.membrane, roughness: 0.44, metalness: 0.04, microKind: 'scales'
    });
    const matEgg = makeMat('mat_nest_egg_shell', 'organic_skin', {
        color: pal.egg, roughness: 0.26, metalness: 0.05, clearcoat: 0.42, clearcoatRoughness: 0.20
    });
    const matResin = makeMat('mat_nest_resin', 'glass_clear', {
        color: pal.resin, roughness: 0.12, metalness: 0.12,
        transparent: true, opacity: 0.74, depthWrite: false, side: THREE.FrontSide
    });
    const matGlow = makeMat('mat_nest_core_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.28,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });
    registerMaterialEffect(matGlow, { pulseHz: 0.85, pulseAmpRange: [0.65, 1.35] });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.xenon_violet;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_nest_chitin) matByName.mat_nest_chitin.color.set(p.chitin);
        if (matByName.mat_nest_rib) matByName.mat_nest_rib.color.set(p.rib);
        if (matByName.mat_nest_membrane) matByName.mat_nest_membrane.color.set(p.membrane);
        if (matByName.mat_nest_egg_shell) matByName.mat_nest_egg_shell.color.set(p.egg);
        if (matByName.mat_nest_resin) matByName.mat_nest_resin.color.set(p.resin);
        if (matByName.mat_nest_core_glow) {
            matByName.mat_nest_core_glow.color.set(g);
            setDayEmissive(matByName.mat_nest_core_glow, g, 0.28);
            setNightEmissive(matByName.mat_nest_core_glow, g, 1.55);
        }
    });

    // 1. Primary Sculpted Crater Plinth & Recessed Brood Bowl (watertight closed LatheProfile)
    const craterPts = [
        [0, 0],
        [L.rPlinth * 0.96, 0],
        [L.rPlinth * 1.02, 0.14 * S],
        [L.rPlinth * 0.95, 0.34 * S],
        [L.rRim * 1.04, L.rimY * 0.94],
        [L.rRim * 0.94, L.rimY],
        [L.rInner * 1.05, L.rimY * 0.84],
        [L.rInner * 0.92, L.bowlFloorY + 0.08 * S],
        [L.rInner * 0.60, L.bowlFloorY],
        [0, L.bowlFloorY - 0.02 * S]
    ];
    const craterBase = markNamedPart(makeMesh('nest_crater_base', makeLatheProfile(craterPts, lodSeg(20, 12)), matChitin));
    animGroup.add(craterBase);

    // Inner fleshy membrane lip lining the upper crater rim
    const lipPts = [
        [0, L.bowlFloorY + 0.008 * S],
        [L.rInner * 0.88, L.bowlFloorY + 0.015 * S],
        [L.rInner * 0.96, L.bowlFloorY + 0.14 * S],
        [L.rInner * 1.01, L.rimY * 0.78],
        [L.rInner * 0.90, L.rimY * 0.72],
        [L.rInner * 0.78, L.bowlFloorY + 0.035 * S],
        [0, L.bowlFloorY + 0.022 * S]
    ];
    const innerMembrane = markNamedPart(makeMesh('nest_inner_membrane', makeLatheProfile(lipPts, lodSeg(18, 10)), matMembrane));
    animGroup.add(innerMembrane);

    // Translucent bioluminescent brood resin pool stepped cleanly above bowl floor
    const poolPts = [
        [0, L.bowlFloorY + 0.036 * S],
        [L.rInner * 0.80, L.bowlFloorY + 0.036 * S],
        [L.rInner * 0.82, L.bowlFloorY + 0.058 * S],
        [L.rInner * 0.65, L.bowlFloorY + 0.064 * S],
        [0, L.bowlFloorY + 0.068 * S]
    ];
    const resinPool = markNamedPart(makeMesh('nest_resin_pool', makeLatheProfile(poolPts, lodSeg(16, 10)), matResin, false));
    animGroup.add(resinPool);

    // 2. Organic Perimeter Buttress Lobes (chunky vinyl silhouette & grounding)
    const buttressGeo = makeSmoothBlob(0.36 * S, { wSeg: lodSeg(10, 8), hSeg: lodSeg(8, 6), amp: 0.16, freq: 2.2, scaleX: 1.28, scaleY: 0.78, scaleZ: 1.15, seed: 11 });
    for (let i = 0; i < 6; i++) {
        const ang = (i / 6) * Math.PI * 2 + 0.25;
        const dist = L.rPlinth * (0.76 + (i % 2) * 0.07);
        const lobe = makeMesh(`nest_rim_buttress_${i + 1}`, buttressGeo, i % 2 === 0 ? matChitin : matMembrane);
        const sc = 0.88 + (i % 3) * 0.14;
        lobe.scale.set(sc, sc * 0.92, sc);
        lobe.position.set(Math.cos(ang) * dist, 0.26 * S, Math.sin(ang) * dist);
        lobe.rotation.set((rand() - 0.5) * 0.10, ang + 0.4, (rand() - 0.5) * 0.10);
        animGroup.add(lobe);
    }
    buttressGeo.dispose();

    // 3. Sculpted Carapace Ribs curving over the crater rim
    const ribCount = 8;
    for (let i = 0; i < ribCount; i++) {
        const ang = (i / ribCount) * Math.PI * 2 + 0.18;
        const tall = i % 2 === 0 ? 1.0 : 0.74;
        const rOut = L.rPlinth * 0.88;
        const rMid = L.rPlinth * 0.94;
        const rTop = L.rRim * 0.86;
        const cx = Math.cos(ang), cz = Math.sin(ang);
        const pts = [
            [cx * rOut, 0.08 * S, cz * rOut],
            [cx * rMid, 0.44 * S * tall, cz * rMid],
            [cx * (L.rRim * 0.98), (0.76 * tall + 0.10) * S, cz * (L.rRim * 0.98)],
            [cx * rTop, (0.92 * tall + 0.14) * S, cz * rTop]
        ];
        const radii = [0.11 * S, 0.095 * S, 0.068 * S, 0.028 * S];
        const ribGeo = bakeConvexEdgeHighlight(makeTaperedTube(pts, radii, lodSeg(12, 8), lodSeg(8, 6), { profile: 'd_trim', aspect: 1.15 }));
        const rib = makeMesh(`nest_carapace_rib_${i + 1}`, ribGeo, matRib);
        animGroup.add(rib);
    }

    // 4. Clustered Alien Eggs packed non-overlapping inside the brood bowl
    const eggItems = [];
    for (let i = 0; i < L.eggCount; i++) {
        const sizeScale = i === 0 ? 1.18 : (0.86 + (i % 3) * 0.10);
        eggItems.push({ id: `egg_${i + 1}`, radius: L.rEggBase * sizeScale });
    }
    const packedEggs = packObjectsInBounds(eggItems, L.rInner * 1.38, L.rInner * 1.38, 0.04 * S);

    const eggPts = [
        [0, 0],
        [L.rEggBase * 0.62, 0.04 * S],
        [L.rEggBase * 0.98, L.eggH * 0.28],
        [L.rEggBase * 0.94, L.eggH * 0.56],
        [L.rEggBase * 0.66, L.eggH * 0.82],
        [L.rEggBase * 0.28, L.eggH * 0.96],
        [0, L.eggH]
    ];
    const eggGeo = makeLatheProfile(eggPts, lodSeg(16, 10));
    const eggBandPts = [
        [0, L.eggH * 0.44],
        [L.rEggBase * 1.03, L.eggH * 0.46],
        [L.rEggBase * 1.06, L.eggH * 0.52],
        [L.rEggBase * 1.01, L.eggH * 0.58],
        [0, L.eggH * 0.60]
    ];
    const eggBandGeo = makeLatheProfile(eggBandPts, lodSeg(14, 10));
    const eggCrownGeo = makeSmoothBlob(L.rEggBase * 0.24, { wSeg: 8, hSeg: 6, amp: 0.14, scaleX: 1.15, scaleY: 0.55, scaleZ: 1.15 });

    packedEggs.forEach((slot, idx) => {
        const sc = idx === 0 ? 1.14 : (0.86 + (idx % 3) * 0.09);
        const tiltX = (idx === 0 ? 0.05 : (rand() - 0.5) * 0.26);
        const tiltZ = (idx === 0 ? -0.04 : (rand() - 0.5) * 0.26);
        const eggY = L.bowlFloorY - 0.01 * S;

        const egg = makeMesh(`alien_egg_${idx + 1}`, eggGeo, matEgg);
        if (idx === 0) markNamedPart(egg);
        egg.position.set(slot.x, eggY, slot.z);
        egg.scale.set(sc, sc, sc);
        egg.rotation.set(tiltX, rand() * Math.PI * 2, tiltZ);
        animGroup.add(egg);

        const band = makeMesh(`alien_egg_glow_band_${idx + 1}`, eggBandGeo, matGlow, false);
        band.position.copy(egg.position);
        band.scale.copy(egg.scale);
        band.rotation.copy(egg.rotation);
        animGroup.add(band);

        const crown = makeMesh(`alien_egg_calyx_${idx + 1}`, eggCrownGeo, matMembrane);
        crown.position.set(
            slot.x + Math.sin(tiltZ) * (-L.eggH * sc * 0.92),
            eggY + L.eggH * sc * 0.94,
            slot.z + Math.sin(tiltX) * (L.eggH * sc * 0.92)
        );
        crown.scale.set(sc, sc, sc);
        animGroup.add(crown);
    });
    eggGeo.dispose();
    eggBandGeo.dispose();
    eggCrownGeo.dispose();

    // 5. Asymmetric Side Brood-Vent Chimney & Faceted Bioluminescent Crystal Shards
    const ventAng = -Math.PI * 0.72;
    const ventX = Math.cos(ventAng) * L.rRim * 0.96;
    const ventZ = Math.sin(ventAng) * L.rRim * 0.96;
    const ventPts = [
        [0, 0],
        [0.24 * S, 0],
        [0.22 * S, 0.36 * S],
        [0.16 * S, 0.78 * S],
        [0.20 * S, 0.92 * S],
        [0.13 * S, 0.95 * S],
        [0.11 * S, 0.76 * S],
        [0, 0.72 * S]
    ];
    const broodVent = markNamedPart(makeMesh('nest_brood_vent', makeLatheProfile(ventPts, lodSeg(14, 10)), matRib));
    broodVent.position.set(ventX, 0.14 * S, ventZ);
    broodVent.rotation.set(0.08, 0, -0.10);
    animGroup.add(broodVent);

    const ventCore = makeMesh('nest_brood_vent_glow', makeSmoothBlob(0.095 * S, { wSeg: 8, hSeg: 6, amp: 0.08, scaleY: 0.75 }), matGlow, false);
    ventCore.position.set(ventX + 0.06 * S, 0.96 * S, ventZ + 0.05 * S);
    animGroup.add(ventCore);

    const crystalRaw = makeLatheProfile([
        [0, 0], [0.11 * S, 0.05 * S], [0.13 * S, 0.24 * S], [0.08 * S, 0.56 * S], [0, 0.72 * S]
    ], 6);
    const crystalGeo = bakeConvexEdgeHighlight(makeFaceted(crystalRaw, true));
    const crystalSpecs = [
        [0.52, 0.88, 1.05, 0.16, -0.12],
        [0.78, 0.92, 0.72, 0.24, 0.14],
        [2.35, 0.86, 0.94, -0.18, 0.18],
        [-0.42, 0.90, 0.84, -0.15, -0.20],
        [-2.75, 0.86, 0.78, 0.14, 0.16]
    ];
    crystalSpecs.forEach(([ang, rFrac, sc, rx, rz], idx) => {
        const cx = Math.cos(ang) * L.rPlinth * rFrac;
        const cz = Math.sin(ang) * L.rPlinth * rFrac;
        const shard = makeMesh(`nest_crystal_${idx + 1}`, crystalGeo, matGlow, false);
        shard.position.set(cx, 0.24 * S, cz);
        shard.scale.set(sc, sc, sc);
        shard.rotation.set(rx, ang, rz);
        animGroup.add(shard);
    });
    crystalGeo.dispose();

    // 6. Grounded Bioluminescent Spore Stalks around the back & flanks
    const capGeo = makeSmoothBlob(0.16 * S, { wSeg: 10, hSeg: 8, amp: 0.12, scaleX: 1.25, scaleY: 0.62, scaleZ: 1.25 });
    const sporeSpecs = [
        [1.18, 0.82, 0.54],
        [1.45, 0.86, 0.38],
        [-1.08, 0.84, 0.48],
        [-1.38, 0.80, 0.34]
    ];
    sporeSpecs.forEach(([ang, rFrac, hFrac], idx) => {
        const bx = Math.cos(ang) * L.rPlinth * rFrac;
        const bz = Math.sin(ang) * L.rPlinth * rFrac;
        const topX = bx * 1.08, topZ = bz * 1.08;
        const topY = (0.34 + hFrac) * S;
        const stalkGeo = makeTaperedTube([
            [bx, 0.20 * S, bz],
            [(bx + topX) * 0.52, (0.28 + hFrac * 0.5) * S, (bz + topZ) * 0.52],
            [topX, topY, topZ]
        ], [0.055 * S, 0.042 * S, 0.032 * S], 10, 6);
        animGroup.add(makeMesh(`nest_spore_stalk_${idx + 1}`, stalkGeo, matMembrane));
        const cap = makeMesh(`nest_spore_cap_${idx + 1}`, capGeo, idx % 2 === 0 ? matGlow : matMembrane, idx % 2 !== 0);
        cap.position.set(topX, topY + 0.02 * S, topZ);
        cap.scale.setScalar(0.85 + (idx % 2) * 0.22);
        animGroup.add(cap);
    });
    capGeo.dispose();

    // 7. Hero Asymmetric Overarching Tendril Arch + Hanging Spore Bulbs
    if (L.hasTendrilArch) {
        const mainArchPts = [
            [L.rRim * 0.86, 0.22 * S, -L.rRim * 0.56],
            [L.rRim * 0.96, 1.02 * S, -L.rRim * 0.52],
            [L.rRim * 0.38, 1.72 * S, -L.rRim * 0.32],
            [-L.rRim * 0.22, 1.84 * S, -L.rRim * 0.14],
            [-L.rRim * 0.62, 1.48 * S, 0.06 * S]
        ];
        const mainArch = markNamedPart(makeMesh(
            'nest_tendril_arch_main',
            bakeConvexEdgeHighlight(makeTaperedTube(mainArchPts, [0.16 * S, 0.13 * S, 0.10 * S, 0.075 * S, 0.035 * S], lodSeg(16, 10), lodSeg(8, 6))),
            matRib
        ));
        animGroup.add(mainArch);

        const secArchPts = [
            [-L.rRim * 0.82, 0.20 * S, -L.rRim * 0.54],
            [-L.rRim * 0.88, 0.86 * S, -L.rRim * 0.44],
            [-L.rRim * 0.36, 1.38 * S, -L.rRim * 0.28],
            [0.16 * S, 1.44 * S, -L.rRim * 0.18]
        ];
        const secArch = markNamedPart(makeMesh(
            'nest_tendril_arch_secondary',
            bakeConvexEdgeHighlight(makeTaperedTube(secArchPts, [0.13 * S, 0.10 * S, 0.075 * S, 0.032 * S], lodSeg(14, 10), lodSeg(8, 6))),
            matChitin
        ));
        animGroup.add(secArch);

        const bulbPts = [
            [0, 0], [0.06 * S, 0.05 * S], [0.11 * S, 0.15 * S], [0.09 * S, 0.26 * S], [0.03 * S, 0.34 * S], [0, 0.36 * S]
        ];
        const bulbGeo = makeLatheProfile(bulbPts, lodSeg(12, 8));
        const hangAnchors = [
            [[L.rRim * 0.28, 1.72 * S, -L.rRim * 0.28], [L.rRim * 0.28, 1.36 * S, -L.rRim * 0.28]],
            [[-L.rRim * 0.34, 1.38 * S, -L.rRim * 0.26], [-L.rRim * 0.34, 1.06 * S, -L.rRim * 0.26]]
        ];
        hangAnchors.forEach(([pTop, pBot], idx) => {
            makeStrutBetween(`nest_bulb_tether_${idx + 1}`, pTop, pBot, 0.018 * S, matMembrane, { parent: animGroup, embed: 0.025 * S });
            const bulb = makeMesh(`nest_hanging_bulb_${idx + 1}`, bulbGeo, matGlow, false);
            bulb.position.set(pBot[0], pBot[1] - 0.32 * S, pBot[2]);
            animGroup.add(bulb);
        });
        bulbGeo.dispose();
    }

    // 8. Front Sculpted Chitin Crest & 512px Bioluminescent Cellular Decal
    const frontCrest = markNamedPart(makeMesh(
        'nest_front_crest',
        makeRoundedBox(0.46 * S, 0.34 * S, 0.18 * S, 0.04 * S, 2, 2.4),
        matRib
    ));
    frontCrest.position.set(0, 0.30 * S, L.rPlinth * 0.90);
    frontCrest.rotation.x = -0.18;
    animGroup.add(frontCrest);

    const bioGlyphMat = makeCanvasDecal('mat_nest_bio_glyph', (ctx2d, w, h) => {
        ctx2d.clearRect(0, 0, w, h);
        const cx = w * 0.5, cy = h * 0.5, r = w * 0.44;
        ctx2d.fillStyle = pal.rib;
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, r, 0, Math.PI * 2);
        ctx2d.fill();
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = w * 0.045;
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, r * 0.78, 0, Math.PI * 2);
        ctx2d.stroke();
        for (let k = 0; k < 6; k++) {
            const a = (k / 6) * Math.PI * 2;
            ctx2d.fillStyle = glowHex;
            ctx2d.beginPath();
            ctx2d.arc(cx + Math.cos(a) * r * 0.46, cy + Math.sin(a) * r * 0.46, r * 0.11, 0, Math.PI * 2);
            ctx2d.fill();
        }
        ctx2d.fillStyle = '#FFFFFF';
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, r * 0.16, 0, Math.PI * 2);
        ctx2d.fill();
    }, {
        width: 512, height: 512, clipCircle: true, roughness: 0.22, metalness: 0.10,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.35,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });
    mountSurfaceDecal('nest_front_bio_medallion', frontCrest, bioGlyphMat, [0.26 * S, 0.26 * S], {
        face: '+z', shape: 'circle', surfaceOffset: 0.005 * S, parent: animGroup
    });

    // 9. Sockets & Analytical Colliders
    addSocket('front_entry', animGroup, [0, 0.04 * S, L.rPlinth + 0.12 * S], [0, 0, 0], { accepts: ['pickup', 'prop_small'] });
    addSocket('roof_mount', animGroup, [0, L.archH + 0.08 * S, 0], [0, 0, 0], { accepts: ['vfx_status', 'prop_small'] });
    addSocket('nest_center', animGroup, [0, L.bowlFloorY + 0.08 * S, 0], [0, 0, 0], { accepts: ['pickup', 'vfx_status'] });
    addAutoCollider(animGroup, { name: 'col_alien_nest_main', type: 'box', parentNode: animGroup, layer: 'terrain' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}