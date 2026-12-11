// Asset: evergaol_circular_stone_ring | Pack: medieval_kingdom | OpenPoly3D V1.0 Recipe
// Ancient circular stone arena ring with sentinel monoliths, recessed rune piers, and sunken arcane portal seal.
// Rig: static_diorama | Archetype: nature_structure | Shading: hybrid

export const meta = {
    id: 'evergaol_circular_stone_ring',
    name: 'Evergaol Circular Stone Ring',
    pack: 'medieval_kingdom',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 4.8, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['ancient_monument', 'portal_seal', 'night_beacon'],
    sceneTags: ['evergaol', 'stone_ring', 'ruin', 'monument', 'portal', 'medieval', 'fantasy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'basalt_gold', options: ['basalt_gold', 'mossy_granite', 'astral_obsidian'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        ringRadius: { type: 'number', group: 'proportion', default: 3.4, min: 2.8, max: 4.0, step: 0.3 },
        pillarCount: { type: 'integer', group: 'structure', default: 8, min: 6, max: 12, step: 2 },
        hasPortalSeals: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Basalt Gold Evergaol', values: { colorway: 'basalt_gold', accentColor: '', ringRadius: 3.4, pillarCount: 8, hasPortalSeals: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Weathered Ruin Ring', values: { colorway: 'mossy_granite', accentColor: '', ringRadius: 2.8, pillarCount: 6, hasPortalSeals: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Grand Sentinel Circle', values: { colorway: 'basalt_gold', accentColor: '', ringRadius: 4.0, pillarCount: 12, hasPortalSeals: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Awakened Astral Seal', values: { colorway: 'astral_obsidian', accentColor: '#7B61FF', ringRadius: 3.4, pillarCount: 10, hasPortalSeals: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Dormant Mossy Arena', values: { colorway: 'mossy_granite', accentColor: '#3BF2C4', ringRadius: 3.7, pillarCount: 8, hasPortalSeals: false, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['ancient_imp_seal_statue', 'weathered_waygate_arch', 'runic_brazier_pedestal', 'mossy_megalith_cairn'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, clampInt, pick, resolveHex, strictLayout,
        inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeLatheProfile, makeRecessedPanel,
        makeSmoothBlob, makeFaceted, makeStrutBetween,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        registerStyleUpdater, registerMaterialEffect, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['basalt_gold', 'mossy_granite', 'astral_obsidian'], 'basalt_gold');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const ringRadius = clamp(options.ringRadius, 2.8, 4.0, 3.4);
    const pillarCount = clampInt(options.pillarCount, 6, 12, 8);
    const hasPortalSeals = options.hasPortalSeals !== undefined ? Boolean(options.hasPortalSeals) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, ringRadius, pillarCount, hasPortalSeals, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        basalt_gold: {
            stone: '#6B727E', basalt: '#434954', earth: '#4E473D',
            moss: '#4D7342', bronze: '#C89B4B', iron: '#343A42', glow: '#FFAA33'
        },
        mossy_granite: {
            stone: '#808782', basalt: '#545B56', earth: '#575044',
            moss: '#488244', bronze: '#9E8B5A', iron: '#3B4240', glow: '#3BF2C4'
        },
        astral_obsidian: {
            stone: '#4A5063', basalt: '#2A2E3B', earth: '#34323D',
            moss: '#3B5C63', bronze: '#A8B4C8', iron: '#252934', glow: '#7B61FF'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.basalt_gold;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        rRing: ringRadius * S,
        rPlinthOuter: (ringRadius + 1.18) * S,
        rPlinthMid: (ringRadius + 0.88) * S,
        rArenaFloor: (ringRadius - 0.34) * S,
        plinthH: 0.30 * S,
        floorY: 0.28 * S,
        curbH: 0.44 * S,
        curbThick: 0.56 * S,
        rSealBase: 1.38 * S,
        rSealFlat: 1.16 * S,
        sealH: 0.16 * S,
        sealTopY: 0.28 * S + 0.16 * S,
        rPillarOrbit: (ringRadius + 0.54) * S,
        pillarH: 2.15 * S,
        pierW: 0.72 * S,
        pierH: 1.62 * S,
        pierD: 0.72 * S,
        entryHalfW: 0.92 * S,
        pillarCount,
        hasPortalSeals
    });

    const matStone = makeMat('mat_eg_stone', 'stone_mineral', {
        color: pal.stone, roughness: 0.88, metalness: 0.02,
        microKind: 'stone', weathering: roleProfile.weatheringPreset
    });
    const matBasalt = makeMat('mat_eg_basalt', 'stone_mineral', {
        color: pal.basalt, roughness: 0.84, metalness: 0.04,
        microKind: 'stone', weathering: roleProfile.weatheringPreset
    });
    const matEarth = makeMat('mat_eg_earth', 'primary_surface', {
        color: pal.earth, roughness: 0.92, metalness: 0.0, aoBottom: 0.52
    });
    const matMoss = makeMat('mat_eg_moss', 'primary_surface', {
        color: pal.moss, roughness: 0.80, metalness: 0.02, aoBottom: 0.58
    });
    const matBronze = makeMat('mat_eg_bronze', 'metal_hardware', {
        color: pal.bronze, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88
    });
    const matIron = makeMat('mat_eg_iron', 'metal_hardware', {
        color: pal.iron, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.84
    });
    const matGlow = makeMat('mat_eg_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.28,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });
    registerMaterialEffect(matGlow, { pulseHz: 0.55, pulseAmpRange: [0.85, 1.32] });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.basalt_gold;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_eg_stone) matByName.mat_eg_stone.color.set(p.stone);
        if (matByName.mat_eg_basalt) matByName.mat_eg_basalt.color.set(p.basalt);
        if (matByName.mat_eg_earth) matByName.mat_eg_earth.color.set(p.earth);
        if (matByName.mat_eg_moss) matByName.mat_eg_moss.color.set(p.moss);
        if (matByName.mat_eg_bronze) matByName.mat_eg_bronze.color.set(p.bronze);
        if (matByName.mat_eg_iron) matByName.mat_eg_iron.color.set(p.iron);
        if (matByName.mat_eg_glow) {
            matByName.mat_eg_glow.color.set(g);
            setDayEmissive(matByName.mat_eg_glow, g, 0.28);
            setNightEmissive(matByName.mat_eg_glow, g, 1.55);
        }
    });

    // 1. Stepped Circular Diorama Plinth & Sunken Arena Floor
    const earthGeo = makeLatheProfile([
        [0, 0],
        [L.rPlinthOuter, 0],
        [L.rPlinthOuter - 0.14 * S, 0.14 * S],
        [L.rPlinthMid, 0.18 * S],
        [L.rPlinthMid - 0.10 * S, L.plinthH],
        [0, L.plinthH]
    ], 32, null, 38);
    const earthPlinth = markNamedPart(makeMesh('evergaol_earth_plinth', earthGeo, matEarth));
    animGroup.add(earthPlinth);
    earthGeo.dispose();

    const floorGeo = makeLatheProfile([
        [0, L.plinthH - 0.04 * S],
        [L.rArenaFloor + 0.14 * S, L.plinthH - 0.04 * S],
        [L.rArenaFloor + 0.10 * S, L.floorY + 0.03 * S],
        [L.rArenaFloor, L.floorY + 0.03 * S],
        [0, L.floorY + 0.03 * S]
    ], 32, null, 35);
    const arenaFloor = markNamedPart(makeMesh('evergaol_arena_floor', floorGeo, matBasalt));
    animGroup.add(arenaFloor);
    floorGeo.dispose();

    // Inner concentric carved stone apron ring
    const apronGeo = makeLatheProfile([
        [0, L.floorY],
        [L.rArenaFloor * 0.72, L.floorY],
        [L.rArenaFloor * 0.70, L.floorY + 0.055 * S],
        [0, L.floorY + 0.055 * S]
    ], 28, null, 32);
    const arenaApron = makeMesh('evergaol_inner_apron', apronGeo, matStone);
    animGroup.add(arenaApron);
    apronGeo.dispose();

    // 2. Segmented Circular Curbstone Ring (with +Z Entrance Opening)
    const curbSegments = 18;
    const entryHalfAng = Math.atan2(L.entryHalfW, L.rRing) + 0.06;
    const arcLen = (2 * Math.PI * L.rRing) / curbSegments;
    const curbBlockW = arcLen * 0.88;
    const curbGeo = bakeConvexEdgeHighlight(makeRoundedBox(curbBlockW, L.curbH, L.curbThick, 0.06 * S, 2, 2.4, 0.90));
    const clampGeo = makeRoundedBox(0.18 * S, 0.06 * S, 0.10 * S, 0.015 * S, 1, 2.5);

    for (let i = 0; i < curbSegments; i++) {
        const ang = (i / curbSegments) * Math.PI * 2;
        const normAng = Math.atan2(Math.sin(ang), Math.cos(ang));
        // Leave clean front entrance gap centered at +Z (ang = 0 -> x = sin(ang), z = cos(ang))
        if (Math.abs(normAng) < entryHalfAng) continue;
        const rJitter = (rand() - 0.5) * 0.04 * S;
        const hJitter = (rand() - 0.5) * 0.05 * S;
        const tiltX = (rand() - 0.5) * 0.055;
        const tiltZ = (rand() - 0.5) * 0.055;
        const bx = Math.sin(ang) * (L.rRing + rJitter);
        const bz = Math.cos(ang) * (L.rRing + rJitter);
        const blk = makeMesh(`evergaol_curb_stone_${i + 1}`, curbGeo, i % 3 === 0 ? matBasalt : matStone);
        blk.position.set(bx, L.floorY + L.curbH * 0.5 - 0.04 * S + hJitter, bz);
        blk.rotation.set(tiltX, ang, tiltZ);
        animGroup.add(blk);

        // Occasional iron staple clamp bridging adjacent blocks
        if (i % 4 === 1) {
            const cAng = ang + (Math.PI / curbSegments);
            const clp = makeMesh(`evergaol_iron_clamp_${i + 1}`, clampGeo, matIron);
            clp.position.set(Math.sin(cAng) * L.rRing, L.floorY + L.curbH - 0.03 * S, Math.cos(cAng) * L.rRing);
            clp.rotation.y = cAng;
            animGroup.add(clp);
        }
    }
    curbGeo.dispose();
    clampGeo.dispose();

    // 3. Front Entrance Stepped Threshold (+Z) & Twin Rune Piers
    const step1 = markNamedPart(makeMesh(
        'evergaol_entry_step_lower',
        makeRoundedBox(L.entryHalfW * 2.15, 0.18 * S, 0.72 * S, 0.04 * S, 2, 2.45),
        matStone
    ));
    step1.position.set(0, 0.09 * S, L.rRing + 0.54 * S);
    const step2 = markNamedPart(makeMesh(
        'evergaol_entry_step_upper',
        makeRoundedBox(L.entryHalfW * 1.88, 0.18 * S, 0.62 * S, 0.04 * S, 2, 2.45),
        matBasalt
    ));
    step2.position.set(0, 0.25 * S, L.rRing + 0.06 * S);
    animGroup.add(step1, step2);

    const pierGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.pierW, L.pierH, L.pierD, 0.07 * S, 2, 2.45, 0.84));
    const pierCapGeo = makeRoundedBox(L.pierW * 1.12, 0.18 * S, L.pierD * 1.12, 0.04 * S, 2, 2.5);
    const pierRecessGeo = makeRecessedPanel(0.48 * S, 0.72 * S, 0.14 * S, 0.07 * S, 0.09 * S, 0.018 * S);

    const matPierRune = makeCanvasDecal('mat_eg_pier_rune', (ctx2d, w, h) => {
        drawCivilizationMotif(ctx2d, w, h, 'medieval_heraldry', {
            bgColor: pal.basalt, primaryColor: pal.bronze, accentColor: glowHex
        });
    }, {
        width: 512, height: 512, roughness: 0.42, metalness: 0.22,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.18,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.15, nightUseAccent: true
    });

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const px = sgn * (L.entryHalfW + L.pierW * 0.42);
        const pz = L.rRing - 0.04 * S;
        const pier = markNamedPart(makeMesh(`evergaol_entry_pier_${tag}`, pierGeo, matStone));
        pier.position.set(px, L.floorY + L.pierH * 0.5 - 0.06 * S, pz);
        animGroup.add(pier);

        const cap = makeMesh(`evergaol_entry_cap_${tag}`, pierCapGeo, matBasalt);
        cap.position.set(px, L.floorY + L.pierH - 0.02 * S, pz);
        animGroup.add(cap);

        const recess = makeMesh(`evergaol_pier_niche_${tag}`, pierRecessGeo, matBasalt);
        recess.position.set(px, L.floorY + L.pierH * 0.52, pz + L.pierD * 0.48);
        animGroup.add(recess);

        mountSurfaceDecal(`evergaol_pier_rune_${tag}`, recess, matPierRune, [0.34 * S, 0.52 * S], {
            face: '+z', insideRecess: true, recessDepth: 0.09 * S, surfaceOffset: 0.008 * S, parent: animGroup
        });
    }
    pierGeo.dispose();
    pierCapGeo.dispose();
    pierRecessGeo.dispose();

    // 4. Outer Sentinel Stone Monoliths / Evergaol Standing Stones (pillarCount)
    const collarGeo = makeLatheProfile([
        [0, 0],
        [0.44 * S, 0],
        [0.40 * S, 0.18 * S],
        [0.34 * S, 0.30 * S],
        [0, 0.30 * S]
    ], 12, null, 30);
    const capRockGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.ConeGeometry(0.28 * S, 0.42 * S, 6)));
    const bandRingGeo = makeLatheProfile([
        [0, 0],
        [0.31 * S, 0],
        [0.33 * S, 0.05 * S],
        [0.31 * S, 0.10 * S],
        [0, 0.10 * S]
    ], 12, null, 28);

    const brokenIndex = Math.floor(L.pillarCount * 0.65);
    for (let p = 0; p < L.pillarCount; p++) {
        // Distribute monoliths around back & sides, clear of front +Z entrance corridor
        const frac = (p + 0.5) / L.pillarCount;
        const startAng = entryHalfAng + 0.24;
        const spanAng = Math.PI * 2 - startAng * 2;
        const ang = startAng + frac * spanAng;
        const px = Math.sin(ang) * L.rPillarOrbit;
        const pz = Math.cos(ang) * L.rPillarOrbit;

        const isBroken = p === brokenIndex;
        const hScale = isBroken ? 0.56 : (0.86 + rand() * 0.30);
        const curH = L.pillarH * hScale;

        const collar = makeMesh(`evergaol_monolith_base_${p + 1}`, collarGeo, matBasalt);
        collar.position.set(px, L.plinthH - 0.14 * S, pz);
        animGroup.add(collar);

        const shaftGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.54 * S, curH, 0.46 * S, 0.08 * S, 2, 2.4, 0.72));
        const shaft = makeMesh(`evergaol_monolith_shaft_${p + 1}`, shaftGeo, p % 2 === 0 ? matStone : matBasalt);
        shaft.position.set(px, L.plinthH + curH * 0.5 - 0.08 * S, pz);
        shaft.rotation.set(
            isBroken ? 0.14 : (rand() - 0.5) * 0.06,
            ang + Math.PI,
            isBroken ? -0.10 : (rand() - 0.5) * 0.06
        );
        animGroup.add(shaft);
        shaftGeo.dispose();

        if (!isBroken) {
            const band = makeMesh(`evergaol_monolith_band_${p + 1}`, bandRingGeo, matBronze);
            band.position.set(px, L.plinthH + curH * 0.68, pz);
            animGroup.add(band);

            const cap = makeMesh(`evergaol_monolith_cap_${p + 1}`, capRockGeo, matBasalt);
            cap.position.set(px, L.plinthH + curH + 0.08 * S, pz);
            cap.rotation.y = ang;
            animGroup.add(cap);
        } else {
            // Hero Asymmetric Fallen Capstone resting cleanly inside plinth footprint
            const fallenCap = markNamedPart(makeMesh(
                'evergaol_fallen_monolith_top',
                bakeConvexEdgeHighlight(makeRoundedBox(0.46 * S, 0.78 * S, 0.42 * S, 0.07 * S, 2, 2.4, 0.78)),
                matStone
            ));
            const fx = Math.sin(ang + 0.16) * (L.rPillarOrbit - 0.22 * S);
            const fz = Math.cos(ang + 0.16) * (L.rPillarOrbit - 0.22 * S);
            fallenCap.position.set(fx, L.plinthH + 0.18 * S, fz);
            fallenCap.rotation.set(Math.PI * 0.44, ang + 0.6, 0.25);
            animGroup.add(fallenCap);
        }
    }
    collarGeo.dispose();
    capRockGeo.dispose();
    bandRingGeo.dispose();

    // 5. Hero Asymmetric Entrance Brazier Stand (+X flanking entrance)
    const brazierX = L.entryHalfW + L.pierW + 0.42 * S;
    const brazierZ = L.rRing + 0.36 * S;
    const brazierFoot = markNamedPart(makeMesh(
        'evergaol_brazier_pedestal',
        makeLatheProfile([
            [0, 0], [0.28 * S, 0], [0.22 * S, 0.22 * S],
            [0.14 * S, 0.84 * S], [0.34 * S, 1.06 * S],
            [0.30 * S, 1.14 * S], [0, 1.02 * S]
        ], 12, null, 32),
        matIron
    ));
    brazierFoot.position.set(brazierX, L.plinthH - 0.12 * S, brazierZ);
    animGroup.add(brazierFoot);

    const emberCore = makeMesh('evergaol_brazier_embers', makeSmoothBlob(0.18 * S, { wSeg: 10, hSeg: 8, amp: 0.14, scaleY: 0.75 }), matGlow, false);
    emberCore.position.set(brazierX, L.plinthH + 0.96 * S, brazierZ);
    animGroup.add(emberCore);

    // Asymmetric Moss Cushions tucked around outer stones
    const mossGeo = makeSmoothBlob(0.36 * S, { wSeg: 10, hSeg: 8, amp: 0.15, scaleX: 1.35, scaleY: 0.52, scaleZ: 1.15 });
    for (const [mi, ma, mr] of [
        [1, -2.15, L.rPillarOrbit - 0.12 * S],
        [2, 1.85, L.rPillarOrbit - 0.08 * S],
        [3, -0.78, L.rPillarOrbit - 0.10 * S]
    ]) {
        const m = makeMesh(`evergaol_moss_cluster_${mi}`, mossGeo, matMoss);
        m.position.set(Math.sin(ma) * mr, L.plinthH + 0.04 * S, Math.cos(ma) * mr);
        m.rotation.y = ma;
        animGroup.add(m);
    }
    mossGeo.dispose();

    // 6. Central Sunken Arcane Portal Seal & Ritual Key Pedestal (hasPortalSeals)
    if (L.hasPortalSeals) {
        const sealGeo = makeLatheProfile([
            [0, 0],
            [L.rSealBase, 0],
            [L.rSealBase - 0.08 * S, L.sealH * 0.55],
            [L.rSealFlat, L.sealH],
            [0, L.sealH]
        ], 24, null, 30);
        const sealPlinth = markNamedPart(makeMesh('evergaol_central_seal_dais', sealGeo, matBasalt));
        sealPlinth.position.set(0, L.floorY - 0.02 * S, 0);
        animGroup.add(sealPlinth);
        sealGeo.dispose();

        // Bronze containment ring framing the seal perimeter
        const ringTrimGeo = makeLatheProfile([
            [L.rSealFlat - 0.06 * S, 0],
            [L.rSealFlat + 0.06 * S, 0],
            [L.rSealFlat + 0.04 * S, 0.05 * S],
            [L.rSealFlat - 0.04 * S, 0.05 * S],
            [L.rSealFlat - 0.06 * S, 0]
        ], 28, null, 25);
        const ringTrim = markNamedPart(makeMesh('evergaol_seal_bronze_ring', ringTrimGeo, matBronze));
        ringTrim.position.set(0, L.sealTopY - 0.03 * S, 0);
        animGroup.add(ringTrim);
        ringTrimGeo.dispose();

        // 512px Circular Arcane Evergaol Seal Sigil Decal (clipCircle + shape: 'circle')
        const matSealDecal = makeCanvasDecal('mat_eg_seal_sigil', (ctx2d, w, h) => {
            const cx = w * 0.5, cy = h * 0.5, rad = w * 0.46;
            ctx2d.fillStyle = pal.basalt;
            ctx2d.beginPath();
            ctx2d.arc(cx, cy, rad, 0, Math.PI * 2);
            ctx2d.fill();

            ctx2d.strokeStyle = pal.bronze;
            ctx2d.lineWidth = 10;
            ctx2d.beginPath();
            ctx2d.arc(cx, cy, rad * 0.92, 0, Math.PI * 2);
            ctx2d.stroke();

            ctx2d.strokeStyle = glowHex;
            ctx2d.lineWidth = 7;
            ctx2d.beginPath();
            ctx2d.arc(cx, cy, rad * 0.72, 0, Math.PI * 2);
            ctx2d.stroke();
            ctx2d.beginPath();
            ctx2d.arc(cx, cy, rad * 0.36, 0, Math.PI * 2);
            ctx2d.stroke();

            // 8-point astronomical seal spokes & rune ticks
            for (let k = 0; k < 8; k++) {
                const a = (k / 8) * Math.PI * 2;
                ctx2d.beginPath();
                ctx2d.moveTo(cx + Math.cos(a) * rad * 0.36, cy + Math.sin(a) * rad * 0.36);
                ctx2d.lineTo(cx + Math.cos(a) * rad * 0.90, cy + Math.sin(a) * rad * 0.90);
                ctx2d.stroke();
            }
            ctx2d.fillStyle = glowHex;
            ctx2d.beginPath();
            ctx2d.arc(cx, cy, rad * 0.14, 0, Math.PI * 2);
            ctx2d.fill();
        }, {
            width: 512, height: 512, clipCircle: true, roughness: 0.30, metalness: 0.18,
            dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
            nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
        });
        const sealDecalD = L.rSealFlat * 1.80;
        mountSurfaceDecal('evergaol_seal_sigil', sealPlinth, matSealDecal, [sealDecalD, sealDecalD], {
            face: '+y', shape: 'circle', surfaceOffset: 0.012 * S, parent: animGroup
        });

        // 4 Radial Stone Lock Clamps + Glowing Rune Nodes anchoring the seal
        const lockGeo = makeRoundedBox(0.32 * S, 0.18 * S, 0.56 * S, 0.04 * S, 2, 2.45);
        const nodeGeo = makeFaceted(new THREE.OctahedronGeometry(0.085 * S, 0));
        for (let k = 0; k < 4; k++) {
            const a = (k * Math.PI * 0.5) + Math.PI * 0.25;
            const lx = Math.sin(a) * (L.rSealBase + 0.06 * S);
            const lz = Math.cos(a) * (L.rSealBase + 0.06 * S);
            const lock = makeMesh(`evergaol_seal_clamp_${k + 1}`, lockGeo, matStone);
            lock.position.set(lx, L.floorY + 0.07 * S, lz);
            lock.rotation.y = a;
            animGroup.add(lock);

            const node = makeMesh(`evergaol_seal_rune_node_${k + 1}`, nodeGeo, matGlow, false);
            node.position.set(lx, L.floorY + 0.19 * S, lz);
            animGroup.add(node);
        }
        lockGeo.dispose();
        nodeGeo.dispose();

        // Asymmetric Ritual Imp-Keystone Pedestal inside the ring (-X, +Z quadrant)
        const keyX = -0.96 * S;
        const keyZ = 1.46 * S;
        const keyPedestal = markNamedPart(makeMesh(
            'evergaol_ritual_key_pedestal',
            bakeConvexEdgeHighlight(makeRoundedBox(0.44 * S, 0.92 * S, 0.44 * S, 0.06 * S, 2, 2.4, 0.82)),
            matStone
        ));
        keyPedestal.position.set(keyX, L.floorY + 0.44 * S, keyZ);
        keyPedestal.rotation.y = 0.35;
        animGroup.add(keyPedestal);

        const keyCap = makeMesh('evergaol_ritual_key_cap', makeRoundedBox(0.52 * S, 0.12 * S, 0.52 * S, 0.03 * S, 1, 2.5), matBronze);
        keyCap.position.set(keyX, L.floorY + 0.92 * S, keyZ);
        keyCap.rotation.y = 0.35;
        animGroup.add(keyCap);

        const keyCrystal = makeMesh('evergaol_ritual_key_crystal', makeFaceted(new THREE.OctahedronGeometry(0.14 * S, 0)), matGlow, false);
        keyCrystal.position.set(keyX, L.floorY + 1.10 * S, keyZ);
        keyCrystal.scale.set(0.85, 1.55, 0.85);
        animGroup.add(keyCrystal);

        makeStrutBetween(
            'evergaol_key_conduit',
            [keyX, L.floorY + 0.04 * S, keyZ],
            [keyX * 0.48, L.floorY + 0.04 * S, keyZ * 0.48],
            0.035 * S, matBronze, { parent: animGroup, embed: 0.04 * S }
        );
    }

    // 7. Standard Sockets & Analytical Collider
    addSocket('front_entry', animGroup, [0, L.floorY, L.rRing + 0.62 * S], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('roof_mount', animGroup, [0, L.hasPortalSeals ? L.sealTopY + 0.08 * S : L.floorY + 0.08 * S, 0], [0, 0, 0], { accepts: ['vfx_status', 'vfx_impact', 'prop_small'] });
    addSocket('tile_center', animGroup, [0, L.hasPortalSeals ? L.sealTopY + 0.04 * S : L.floorY + 0.04 * S, 0], [0, 0, 0], { accepts: ['vfx_status', 'pickup'] });
    addAutoCollider(animGroup, { name: 'col_evergaol_ring', type: 'box', parentNode: animGroup, layer: 'architecture' });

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