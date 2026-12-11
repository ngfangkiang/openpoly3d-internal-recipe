// Asset: arena_lane_pillar | Pack: tower_defense | OpenPoly3D V1.0 Recipe
// Tactical arena lane pillar with stepped stone plinth, recessed rune channels, rotating core beacon, and asymmetric lane banner.

export const meta = {
    id: 'arena_lane_pillar',
    name: 'Arena Lane Pillar',
    pack: 'tower_defense',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.15, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['lane_marker', 'tactical_cover', 'night_beacon', 'equippable_sockets'],
    sceneTags: ['arena', 'lane', 'pillar', 'column', 'tower_defense', 'moba', 'beacon', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'azure_vanguard', options: ['azure_vanguard', 'crimson_legion', 'gilded_sanctum'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        pillarHeight: { type: 'number', group: 'proportion', default: 3.8, min: 3.2, max: 4.5, step: 0.325 },
        crownStyle: { type: 'select', group: 'structure', default: 'beacon_crystal', options: ['beacon_crystal', 'brazier_bowl', 'obelisk_spire'] },
        hasLaneBanner: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Azure Vanguard Beacon', values: { colorway: 'azure_vanguard', accentColor: '', pillarHeight: 3.8, crownStyle: 'beacon_crystal', hasLaneBanner: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Obelisk Marker', values: { colorway: 'azure_vanguard', accentColor: '', pillarHeight: 3.2, crownStyle: 'obelisk_spire', hasLaneBanner: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Grand Sanctum Monolith', values: { colorway: 'gilded_sanctum', accentColor: '', pillarHeight: 4.5, crownStyle: 'beacon_crystal', hasLaneBanner: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Crimson Night Brazier', values: { colorway: 'crimson_legion', accentColor: '#FF3B6B', pillarHeight: 3.8, crownStyle: 'brazier_bowl', hasLaneBanner: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Sanctum Brazier Column', values: { colorway: 'gilded_sanctum', accentColor: '#00E5FF', pillarHeight: 4.125, crownStyle: 'brazier_bowl', hasLaneBanner: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['arena_lane_archway', 'arena_energy_pylon', 'arena_spawn_pedestal', 'arena_barrier_wall'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeLatheProfile,
        makeTaperedTube, makeSubdividedSheet, makeSmoothBlob, makeStrutBetween,
        makeFaceted, bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        drawCivilizationMotif, mountPivotAtLocal, registerStyleUpdater,
        registerMaterialEffect, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['azure_vanguard', 'crimson_legion', 'gilded_sanctum'], 'azure_vanguard');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const pillarHeight = clamp(options.pillarHeight, 3.2, 4.5, 3.8);
    const crownStyle = pick(options.crownStyle, ['beacon_crystal', 'brazier_bowl', 'obelisk_spire'], 'beacon_crystal');
    const hasLaneBanner = options.hasLaneBanner !== undefined ? Boolean(options.hasLaneBanner) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, pillarHeight, crownStyle, hasLaneBanner, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        azure_vanguard: { stone: '#8B95A3', trim: '#4F5866', metal: '#D4A24C', iron: '#383F4A', cloth: '#2F6FD6', glow: '#00E5FF' },
        crimson_legion: { stone: '#7C7A82', trim: '#45434C', metal: '#C99245', iron: '#31343C', cloth: '#C93B4B', glow: '#FF5A36' },
        gilded_sanctum: { stone: '#DDD3C2', trim: '#7A7166', metal: '#E0B24C', iron: '#43464E', cloth: '#3B8C5A', glow: '#FFB833' }
    };
    const pal = PALETTES[colorway] || PALETTES.azure_vanguard;
    const glowHex = resolveHex(accentColor, pal.glow);

    const shaftTaper = 0.88;
    const plinthH = 0.24 * S;
    const pedH = 0.38 * S;
    const shaftBotY = plinthH + pedH - 0.03 * S;
    const capitalH = 0.34 * S;
    const crownExtraH = crownStyle === 'obelisk_spire' ? 0.92 * S : (crownStyle === 'brazier_bowl' ? 0.62 * S : 0.78 * S);
    const shaftH = Math.max(1.65 * S, pillarHeight * S - shaftBotY - capitalH - crownExtraH);
    const capitalBotY = shaftBotY + shaftH - 0.03 * S;
    const capitalTopY = capitalBotY + capitalH;
    const coreY = capitalTopY + (crownStyle === 'brazier_bowl' ? 0.30 * S : 0.42 * S);

    const L = strictLayout({
        S,
        smooth: roleProfile.smoothness || 2.38,
        plinthW: 1.72 * S, plinthH,
        pedW: 1.24 * S, pedH,
        shaftBotW: 0.90 * S, shaftTopW: 0.90 * S * shaftTaper, shaftH, shaftBotY, shaftTaper,
        capitalBotW: 1.02 * S, capitalTopW: 1.18 * S, capitalH, capitalBotY, capitalTopY,
        coreY, crownTopY: capitalTopY + crownExtraH,
        rRiv: 0.036 * S, rProng: 0.042 * S, rCrystal: 0.24 * S
    });

    const matStone = makeMat('mat_pillar_stone', 'stone_mineral', {
        color: pal.stone, roughness: 0.88, metalness: 0.02, microKind: 'stone', weathering: 'subtle'
    });
    const matTrim = makeMat('mat_pillar_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.82, metalness: 0.04, microKind: 'stone', weathering: 'subtle'
    });
    const matMetal = makeMat('mat_pillar_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88
    });
    const matIron = makeMat('mat_pillar_iron', 'metal_hardware', {
        color: pal.iron, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.84
    });
    const matCloth = makeMat('mat_pillar_cloth', 'cloth_accent', {
        color: pal.cloth, roughness: 0.78, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matCore = makeMat('mat_pillar_core', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.12,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.36,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.36,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });
    registerMaterialEffect(matCore, { pulseHz: 0.55, pulseAmpRange: [0.85, 1.18] });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.azure_vanguard;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_pillar_stone) matByName.mat_pillar_stone.color.set(p.stone);
        if (matByName.mat_pillar_trim) matByName.mat_pillar_trim.color.set(p.trim);
        if (matByName.mat_pillar_metal) matByName.mat_pillar_metal.color.set(p.metal);
        if (matByName.mat_pillar_iron) matByName.mat_pillar_iron.color.set(p.iron);
        if (matByName.mat_pillar_cloth) matByName.mat_pillar_cloth.color.set(p.cloth);
        if (matByName.mat_pillar_core) {
            matByName.mat_pillar_core.color.set(g);
            setDayEmissive(matByName.mat_pillar_core, g, 0.36);
            setNightEmissive(matByName.mat_pillar_core, g, 1.55);
        }
    });

    const basePlinth = markNamedPart(makeMesh(
        'pillar_base_plinth',
        bakeConvexEdgeHighlight(makeRoundedBox(L.plinthW, L.plinthH, L.plinthW, 0.06 * S, 2, L.smooth, 0.95)),
        matTrim
    ));
    basePlinth.position.set(0, L.plinthH * 0.5, 0);
    animGroup.add(basePlinth);

    const pedMesh = markNamedPart(makeMesh(
        'pillar_pedestal',
        bakeConvexEdgeHighlight(makeRoundedBox(L.pedW, L.pedH, L.pedW, 0.05 * S, 2, L.smooth, 0.92)),
        matStone
    ));
    pedMesh.position.set(0, L.plinthH + L.pedH * 0.5 - 0.02 * S, 0);
    animGroup.add(pedMesh);

    const buttGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.28 * S, L.pedH + 0.10 * S, 0.28 * S, 0.04 * S, 2, 2.4, 0.80));
    const buttOff = L.pedW * 0.44;
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const butt = makeMesh(`pillar_buttress_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, buttGeo, matTrim);
            butt.position.set(sx * buttOff, L.plinthH + (L.pedH + 0.10 * S) * 0.5 - 0.03 * S, sz * buttOff);
            animGroup.add(butt);
        }
    }
    buttGeo.dispose();

    const shaftMesh = markNamedPart(makeMesh(
        'pillar_main_shaft',
        bakeConvexEdgeHighlight(makeRoundedBox(L.shaftBotW, L.shaftH, L.shaftBotW, 0.06 * S, 2, L.smooth, L.shaftTaper)),
        matStone
    ));
    shaftMesh.position.set(0, L.shaftBotY + L.shaftH * 0.5, 0);
    animGroup.add(shaftMesh);

    const evalShaftHalfW = (yWorld) => {
        const t = Math.max(0, Math.min(1, (yWorld - L.shaftBotY) / L.shaftH));
        return (L.shaftBotW * 0.5) * (1 - (1 - L.shaftTaper) * t);
    };

    const collarSpecs = [
        ['pillar_collar_lower', L.shaftBotY + 0.10 * S, 0.16 * S, 0.07 * S, matMetal],
        ['pillar_collar_mid', L.shaftBotY + L.shaftH * 0.46, 0.14 * S, 0.055 * S, matIron],
        ['pillar_collar_upper', L.shaftBotY + L.shaftH - 0.12 * S, 0.16 * S, 0.065 * S, matMetal]
    ];
    const rivGeo = makeSmoothBlob(L.rRiv, { wSeg: 8, hSeg: 6, amp: 0.04, scaleX: 1, scaleY: 1, scaleZ: 0.65 });
    for (const [cName, cY, cH, cPad, cMat] of collarSpecs) {
        const cW = evalShaftHalfW(cY) * 2 + cPad * 2;
        const cMesh = markNamedPart(makeMesh(cName, bakeConvexEdgeHighlight(makeRoundedBox(cW, cH, cW, 0.03 * S, 2, 2.5)), cMat));
        cMesh.position.set(0, cY, 0);
        animGroup.add(cMesh);
        if (cName !== 'pillar_collar_mid') {
            for (const [ri, rx, rz, ryRot] of [
                ['f', 0, cW * 0.5, 0], ['b', 0, -cW * 0.5, Math.PI],
                ['l', cW * 0.5, 0, Math.PI * 0.5], ['r', -cW * 0.5, 0, -Math.PI * 0.5]
            ]) {
                const riv = makeMesh(`${cName}_rivet_${ri}`, rivGeo, matIron);
                riv.position.set(rx, cY, rz);
                riv.rotation.y = ryRot;
                animGroup.add(riv);
            }
        }
    }
    rivGeo.dispose();

    const slotH = L.shaftH * 0.62;
    const slotCenterY = L.shaftBotY + L.shaftH * 0.52;
    const slotBotY = slotCenterY - slotH * 0.5;
    const wallAtSlotBot = evalShaftHalfW(slotBotY);
    const slotSlope = Math.atan2((L.shaftBotW * 0.5) * (1 - L.shaftTaper), L.shaftH);
    const slotFrameGeo = makeRecessedPanel(0.28 * S, slotH, 0.08 * S, 0.045 * S, 0.042 * S, 0.012 * S);
    const slotGlowGeo = makeRoundedBox(0.11 * S, slotH - 0.14 * S, 0.028 * S, 0.008 * S, 1, 2.5);

    for (const [tag, dirX, dirZ, rotY] of [
        ['f', 0, 1, 0], ['b', 0, -1, Math.PI],
        ['l', 1, 0, Math.PI * 0.5], ['r', -1, 0, -Math.PI * 0.5]
    ]) {
        const distCenter = evalShaftHalfW(slotCenterY) + 0.035 * S;
        const distSafe = Math.max(distCenter, wallAtSlotBot - 0.01 * S);
        const frame = makeMesh(`pillar_rune_slot_${tag}`, slotFrameGeo, matTrim);
        frame.position.set(dirX * distSafe, slotCenterY, dirZ * distSafe);
        frame.rotation.set(0, rotY, 0);
        frame.rotateX(-slotSlope);
        animGroup.add(frame);

        const strip = makeMesh(`pillar_rune_glow_${tag}`, slotGlowGeo, matCore, false);
        strip.position.set(dirX * (distSafe + 0.012 * S), slotCenterY, dirZ * (distSafe + 0.012 * S));
        strip.rotation.set(0, rotY, 0);
        strip.rotateX(-slotSlope);
        animGroup.add(strip);
    }
    slotFrameGeo.dispose();
    slotGlowGeo.dispose();

    const shieldY = L.shaftBotY + L.shaftH * 0.46;
    const shieldW = 0.48 * S, shieldH = 0.54 * S, shieldD = 0.08 * S;
    const shieldGeo = bakeConvexEdgeHighlight(makeRoundedBox(shieldW, shieldH, shieldD, 0.03 * S, 2, 2.4));
    const shieldZ = evalShaftHalfW(shieldY) + 0.075 * S;

    const frontShield = markNamedPart(makeMesh('pillar_front_crest_plate', shieldGeo, matMetal));
    frontShield.position.set(0, shieldY, shieldZ);
    animGroup.add(frontShield);

    const backShield = makeMesh('pillar_back_crest_plate', shieldGeo, matMetal);
    backShield.position.set(0, shieldY, -shieldZ);
    animGroup.add(backShield);
    shieldGeo.dispose();

    const crestMat = makeCanvasDecal('mat_pillar_lane_crest', (ctx2d, w, h) => {
        drawCivilizationMotif(ctx2d, w, h, 'medieval_heraldry', {
            bgColor: pal.trim, primaryColor: pal.metal, accentColor: pal.cloth
        });
        ctx2d.fillStyle = glowHex;
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.5, h * 0.16);
        ctx2d.lineTo(w * 0.72, h * 0.44);
        ctx2d.lineTo(w * 0.60, h * 0.44);
        ctx2d.lineTo(w * 0.60, h * 0.62);
        ctx2d.lineTo(w * 0.40, h * 0.62);
        ctx2d.lineTo(w * 0.40, h * 0.44);
        ctx2d.lineTo(w * 0.28, h * 0.44);
        ctx2d.closePath();
        ctx2d.fill();
        ctx2d.fillStyle = '#FFF6E5';
        ctx2d.font = 'bold 54px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('LANE I', w * 0.5, h * 0.78, w * 0.78);
    }, { width: 512, height: 512, roughness: 0.36, metalness: 0.16 });

    mountSurfaceDecal('pillar_front_crest_decal', frontShield, crestMat, [shieldW * 0.80, shieldH * 0.80], {
        face: '+z', surfaceOffset: 0.005 * S, parent: animGroup
    });
    mountSurfaceDecal('pillar_back_crest_decal', backShield, crestMat, [shieldW * 0.80, shieldH * 0.80], {
        face: '-z', surfaceOffset: 0.005 * S, parent: animGroup
    });

    const capLower = markNamedPart(makeMesh(
        'pillar_capital_lower',
        bakeConvexEdgeHighlight(makeRoundedBox(L.capitalBotW, L.capitalH * 0.58, L.capitalBotW, 0.04 * S, 2, L.smooth, 1.14)),
        matTrim
    ));
    capLower.position.set(0, L.capitalBotY + L.capitalH * 0.29, 0);
    animGroup.add(capLower);

    const capUpper = markNamedPart(makeMesh(
        'pillar_capital_abacus',
        bakeConvexEdgeHighlight(makeRoundedBox(L.capitalTopW, L.capitalH * 0.46, L.capitalTopW, 0.04 * S, 2, L.smooth)),
        matStone
    ));
    capUpper.position.set(0, L.capitalBotY + L.capitalH * 0.77, 0);
    animGroup.add(capUpper);

    const capPlateGeo = makeLatheProfile([
        [0, 0], [0.42 * S, 0], [0.44 * S, 0.05 * S], [0.34 * S, 0.09 * S], [0, 0.09 * S]
    ], 16);
    const capPlate = makeMesh('pillar_crown_emitter_cup', bakeConvexEdgeHighlight(capPlateGeo), matMetal);
    capPlate.position.set(0, L.capitalTopY - 0.015 * S, 0);
    animGroup.add(capPlate);

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.coreY, 0], {
        role: 'energy_core',
        kind: 'rigid_pivot',
        order: 'XYZ',
        axes: ['y'],
        idleMotion: { spinRpm: 16, spinAxis: 'y', bobAmpMeters: 0.03, bobHz: 0.8 }
    }));

    if (crownStyle === 'beacon_crystal') {
        const crystalGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
            [0, -0.34 * S], [L.rCrystal * 0.96, -0.02 * S], [L.rCrystal * 0.68, 0.18 * S], [0, 0.38 * S]
        ], 6)));
        const crystalMesh = markNamedPart(makeMesh('pillar_beacon_crystal', crystalGeo, matCore, false));
        crystalMesh.userData.allowFloat = true;
        corePivot.add(crystalMesh);

        const haloRingGeo = makeTaperedTube([
            [0.34 * S, 0, 0], [0, 0, 0.34 * S], [-0.34 * S, 0, 0], [0, 0, -0.34 * S]
        ], 0.026 * S, { closed: true, tubularSeg: 24, radialSeg: 8 });
        const haloRing = makeMesh('pillar_beacon_halo_ring', haloRingGeo, matMetal);
        haloRing.userData.allowFloat = true;
        corePivot.add(haloRing);

        const prongOff = L.capitalTopW * 0.37;
        for (const [pi, sx, sz] of [[1, 1, 1], [2, -1, 1], [3, -1, -1], [4, 1, -1]]) {
            const prongPts = [
                [sx * prongOff, L.capitalTopY - 0.02 * S, sz * prongOff],
                [sx * (prongOff + 0.06 * S), L.capitalTopY + 0.32 * S, sz * (prongOff + 0.06 * S)],
                [sx * (prongOff - 0.06 * S), L.capitalTopY + 0.64 * S, sz * (prongOff - 0.06 * S)]
            ];
            const prong = makeMesh(`pillar_crown_prong_${pi}`, makeTaperedTube(prongPts, [L.rProng, L.rProng * 0.82, L.rProng * 0.42], 10, 8), matIron);
            animGroup.add(prong);
        }
    } else if (crownStyle === 'brazier_bowl') {
        const bowlGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, 0], [0.24 * S, 0], [0.46 * S, 0.14 * S], [0.54 * S, 0.32 * S],
            [0.44 * S, 0.34 * S], [0.36 * S, 0.18 * S], [0, 0.14 * S]
        ], 16));
        const bowlMesh = markNamedPart(makeMesh('pillar_brazier_bowl', bowlGeo, matIron));
        bowlMesh.position.set(0, L.capitalTopY + 0.04 * S, 0);
        animGroup.add(bowlMesh);

        const emberGeo = makeSmoothBlob(0.28 * S, { wSeg: 10, hSeg: 8, amp: 0.14, scaleX: 1.0, scaleY: 1.35, scaleZ: 1.0 });
        const emberCore = markNamedPart(makeMesh('pillar_brazier_flame_core', emberGeo, matCore, false));
        emberCore.position.set(0, 0.04 * S, 0);
        emberCore.userData.allowFloat = true;
        corePivot.add(emberCore);

        const rimOff = 0.44 * S;
        for (const [bi, sx, sz] of [[1, 1, 0], [2, -1, 0], [3, 0, 1], [4, 0, -1]]) {
            makeStrutBetween(`pillar_brazier_brace_${bi}`,
                [sx * L.capitalTopW * 0.38, L.capitalTopY - 0.01 * S, sz * L.capitalTopW * 0.38],
                [sx * rimOff, L.capitalTopY + 0.30 * S, sz * rimOff],
                0.032 * S, matMetal, { parent: animGroup, embed: 0.02 * S });
        }
    } else {
        const spireGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
            [0, 0], [0.36 * S, 0], [0.28 * S, 0.56 * S], [0, 0.90 * S]
        ], 4)));
        const spireMesh = markNamedPart(makeMesh('pillar_obelisk_spire', spireGeo, matStone));
        spireMesh.position.set(0, L.capitalTopY + 0.03 * S, 0);
        spireMesh.rotation.y = Math.PI * 0.25;
        animGroup.add(spireMesh);

        const orbRingGeo = makeTaperedTube([
            [0.36 * S, 0, 0], [0, 0, 0.36 * S], [-0.36 * S, 0, 0], [0, 0, -0.36 * S]
        ], 0.024 * S, { closed: true, tubularSeg: 24, radialSeg: 8 });
        const orbRing = markNamedPart(makeMesh('pillar_spire_astro_ring', orbRingGeo, matCore, false));
        orbRing.userData.allowFloat = true;
        corePivot.add(orbRing);
    }

    if (hasLaneBanner) {
        const armY = L.shaftBotY + L.shaftH * 0.78;
        const armStartX = evalShaftHalfW(armY) - 0.03 * S;
        const armEndX = armStartX + 0.72 * S;
        makeStrutBetween('pillar_banner_arm', [armStartX, armY, 0], [armEndX, armY, 0], 0.032 * S, matIron, { parent: animGroup, embed: 0.03 * S });
        makeStrutBetween('pillar_banner_brace', [armStartX, armY - 0.34 * S, 0], [armStartX + 0.42 * S, armY, 0], 0.024 * S, matIron, { parent: animGroup, embed: 0.025 * S });

        const finial = makeMesh('pillar_banner_finial', makeSmoothBlob(0.055 * S, { wSeg: 8, hSeg: 6, amp: 0.04 }), matMetal);
        finial.position.set(armEndX + 0.02 * S, armY, 0);
        animGroup.add(finial);

        const bannerW = 0.54 * S;
        const bannerH = 1.18 * S;
        const bannerCenterX = armStartX + 0.38 * S;
        const bannerTopY = armY - 0.09 * S;
        for (const [ri, rx] of [['in', bannerCenterX - bannerW * 0.34], ['out', bannerCenterX + bannerW * 0.34]]) {
            makeStrutBetween(`pillar_banner_ring_${ri}`, [rx, armY, 0], [rx, bannerTopY - 0.02 * S, 0], 0.015 * S, matMetal, { parent: animGroup, embed: 0.015 * S });
        }

        const bannerGeo = makeSubdividedSheet(bannerW, bannerH, 0.026 * S, {
            segX: 8, segY: 10, topWidthRatio: 1.0, bottomWidthRatio: 0.84,
            curveZ: 0.05 * S, pleatAmp: 0.022 * S, pleatCount: 3, centered: false
        });
        const bannerMesh = markNamedPart(makeMesh('pillar_lane_banner', bannerGeo, matCloth));
        bannerMesh.position.set(bannerCenterX, bannerTopY, 0);
        animGroup.add(bannerMesh);

        const weightBar = makeMesh('pillar_banner_weight_bar', makeRoundedBox(bannerW * 0.90, 0.045 * S, 0.045 * S, 0.012 * S, 1, 2.4), matMetal);
        weightBar.position.set(bannerCenterX, bannerTopY - bannerH + 0.02 * S, 0.045 * S);
        animGroup.add(weightBar);

        const bollardX = -(L.plinthW * 0.5 - 0.20 * S);
        const bollardZ = L.plinthW * 0.5 - 0.20 * S;
        const bollardBase = markNamedPart(makeMesh('pillar_corner_bollard', makeRoundedBox(0.24 * S, 0.44 * S, 0.24 * S, 0.03 * S, 2, 2.4, 0.88), matTrim));
        bollardBase.position.set(bollardX, L.plinthH + 0.20 * S, bollardZ);
        const bollardGem = makeMesh('pillar_corner_bollard_gem', makeFaceted(makeSmoothBlob(0.085 * S, { wSeg: 6, hSeg: 5, amp: 0.05, scaleY: 1.25 })), matCore, false);
        bollardGem.position.set(bollardX, L.plinthH + 0.46 * S, bollardZ);
        animGroup.add(bollardBase, bollardGem);
    }

    addSocket('front_entry', animGroup, [0, L.plinthH, L.plinthW * 0.5 + 0.16 * S], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('roof_mount', animGroup, [0, L.crownTopY, 0], [0, 0, 0], { accepts: ['prop_small', 'vfx_status', 'vfx_impact'] });
    addSocket('wall_mount', animGroup, [0, shieldY, shieldZ + shieldD * 0.5 + 0.01 * S], [0, 0, 0], { accepts: ['prop_small', 'shield'] });

    addAutoCollider([basePlinth, pedMesh], { name: 'col_pillar_plinth', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider([shaftMesh, capUpper], { name: 'col_pillar_shaft', type: 'box', parentNode: animGroup, layer: 'architecture' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}