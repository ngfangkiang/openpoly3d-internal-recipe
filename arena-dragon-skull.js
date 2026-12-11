// Asset: arena_dragon_skull | Pack: volcanic_lava | OpenPoly3D V1.0 Recipe
// Monumental volcanic boss-arena dragon skull centerpiece with articulated jaw, shattered horn asymmetry, and arena braziers.
export const meta = {
    id: 'arena_dragon_skull',
    name: 'Arena Dragon Skull',
    pack: 'volcanic_lava',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 3.1, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['arena_landmark', 'night_embers', 'equippable_sockets', 'hinged_jaw'],
    sceneTags: ['arena', 'dragon', 'skull', 'volcanic', 'boss', 'fantasy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'obsidian_ember', options: ['obsidian_ember', 'bleach_bone_sand', 'frost_wyrm_ash'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        hornSpan: { type: 'number', group: 'proportion', default: 1.0, min: 0.75, max: 1.35, step: 0.1 },
        hasArenaChainsAndBraziers: { type: 'boolean', group: 'structure', default: true },
        jawOpenRatio: { type: 'number', group: 'state', default: 0.4, min: 0.0, max: 1.0, step: 0.05 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Obsidian Ember Arena', values: { colorway: 'obsidian_ember', accentColor: '', hornSpan: 1.0, hasArenaChainsAndBraziers: true, jawOpenRatio: 0.4, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Bleached Bone Relic', values: { colorway: 'bleach_bone_sand', accentColor: '', hornSpan: 0.75, hasArenaChainsAndBraziers: false, jawOpenRatio: 0.1, nightMode: false, scale: 0.8 } },
        grand_max: { label: 'Colossal Elder Wyrm', values: { colorway: 'obsidian_ember', accentColor: '#FF5A1F', hornSpan: 1.35, hasArenaChainsAndBraziers: true, jawOpenRatio: 0.75, nightMode: false, scale: 1.25 } },
        night_or_state: { label: 'Frost Wyrm Night Maw', values: { colorway: 'frost_wyrm_ash', accentColor: '#00E5FF', hornSpan: 1.1, hasArenaChainsAndBraziers: true, jawOpenRatio: 0.85, nightMode: true, scale: 1.05 } },
        alt_silhouette: { label: 'Bare Sand Trophy', values: { colorway: 'bleach_bone_sand', accentColor: '#FF9E2C', hornSpan: 1.25, hasArenaChainsAndBraziers: false, jawOpenRatio: 0.0, nightMode: false, scale: 0.95 } }
    },
    relatedAssets: ['volcanic_arena_brazier', 'obsidian_gladiator_pillar', 'dragonbone_war_banner', 'magma_pit_grate_floor'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeRoundedBox, makeBeveledExtrude, makeLatheProfile,
        makeTaperedTube, makeSmoothBlob, makeFaceted, makeCreatureHeadLoft, evalCreatureHeadPoint,
        makeSubdividedSheet, makeStrutBetween, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        mountPivotAtLocal, makeOffsetGroup, registerStyleUpdater, registerMaterialEffect,
        markNamedPart, addSocket, addAutoCollider, inferWorldTerrainRoleProfile,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['obsidian_ember', 'bleach_bone_sand', 'frost_wyrm_ash'], 'obsidian_ember');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const hornSpan = clamp(options.hornSpan, 0.75, 1.35, 1.0);
    const hasArenaChainsAndBraziers = options.hasArenaChainsAndBraziers !== undefined ? Boolean(options.hasArenaChainsAndBraziers) : true;
    const jawOpenRatio = clamp(options.jawOpenRatio, 0.0, 1.0, 0.4);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.25, 1.0);

    setAppliedOptions({ colorway, accentColor, hornSpan, hasArenaChainsAndBraziers, jawOpenRatio, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        obsidian_ember: { bone: '#DDD3C2', boneDark: '#9A8C7A', horn: '#473D39', stone: '#3E424B', stoneTrim: '#555B66', iron: '#343A44', brass: '#D4A24C', banner: '#A82E3B', glow: '#FF6B1A' },
        bleach_bone_sand: { bone: '#EFE7D6', boneDark: '#B8A88E', horn: '#6E5A46', stone: '#8E7B64', stoneTrim: '#A9957B', iron: '#433F3C', brass: '#D9A84E', banner: '#C93B4B', glow: '#FF9E2C' },
        frost_wyrm_ash: { bone: '#D5DEE6', boneDark: '#8D9BA8', horn: '#3C4A5A', stone: '#495462', stoneTrim: '#637182', iron: '#353F4B', brass: '#9AB2C4', banner: '#2F6FD6', glow: '#00E5FF' }
    };
    const pal = PALETTES[colorway] || PALETTES.obsidian_ember;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        hornSpan,
        plinth1W: 4.7 * S, plinth1H: 0.26 * S, plinth1D: 4.95 * S,
        plinth2W: 4.05 * S, plinth2H: 0.22 * S, plinth2D: 4.30 * S,
        plinth3W: 3.18 * S, plinth3H: 0.16 * S, plinth3D: 3.32 * S,
        plinthTopY: 0.60 * S,
        headLen: 2.68 * S, craniumW: 1.66 * S, craniumH: 1.16 * S,
        snoutW: 0.88 * S, snoutH: 0.60 * S, snoutDrop: -0.05 * S,
        skullY: 1.48 * S, skullZ: -0.66 * S, skullPitch: -0.10,
        jawPivotY: 1.06 * S, jawPivotZ: -0.46 * S, jawLen: 1.72 * S,
        jawOpenRad: 0.02 + jawOpenRatio * 0.22,
        rHornBase: 0.22 * S,
        rEyeOrb: 0.13 * S,
        rBrazier: 0.34 * S
    });

    const matBone = makeMat('mat_dragon_bone', 'organic_skin', { color: pal.bone, roughness: 0.62, metalness: 0.03, microKind: 'horn_bone', weathering: roleProfile.weatheringPreset || 'subtle' });
    const matBoneShadow = makeMat('mat_dragon_bone_dark', 'secondary_trim', { color: pal.boneDark, roughness: 0.72, metalness: 0.02, microKind: 'horn_bone' });
    const matHorn = makeMat('mat_dragon_horn', 'secondary_trim', { color: pal.horn, roughness: 0.44, metalness: 0.06, microKind: 'horn_bone' });
    const matStone = makeMat('mat_arena_basalt', 'stone_mineral', { color: pal.stone, roughness: 0.88, metalness: 0.02, weathering: 'subtle' });
    const matStoneTrim = makeMat('mat_arena_stone_trim', 'stone_mineral', { color: pal.stoneTrim, roughness: 0.82, metalness: 0.03 });
    const matIron = makeMat('mat_arena_iron', 'metal_hardware', { color: pal.iron, roughness: 0.30, metalness: 0.56, hdrMetalness: 0.88, microKind: 'metal' });
    const matBrass = makeMat('mat_arena_brass', 'metal_hardware', { color: pal.brass, roughness: 0.26, metalness: 0.58, hdrMetalness: 0.90 });
    const matBanner = makeMat('mat_arena_banner', 'cloth_accent', { color: pal.banner, roughness: 0.84, metalness: 0.02, microKind: 'cloth_fold', side: THREE.DoubleSide });
    const matEmber = makeMat('mat_arena_ember_core', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.06,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.85 : 0.48,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.48,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.85, nightUseAccent: true
    });
    registerMaterialEffect(matEmber, { pulseHz: 0.85, pulseAmpRange: [0.85, 1.25] });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.obsidian_ember;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_dragon_bone) matByName.mat_dragon_bone.color.set(p.bone);
        if (matByName.mat_dragon_bone_dark) matByName.mat_dragon_bone_dark.color.set(p.boneDark);
        if (matByName.mat_dragon_horn) matByName.mat_dragon_horn.color.set(p.horn);
        if (matByName.mat_arena_basalt) matByName.mat_arena_basalt.color.set(p.stone);
        if (matByName.mat_arena_stone_trim) matByName.mat_arena_stone_trim.color.set(p.stoneTrim);
        if (matByName.mat_arena_iron) matByName.mat_arena_iron.color.set(p.iron);
        if (matByName.mat_arena_brass) matByName.mat_arena_brass.color.set(p.brass);
        if (matByName.mat_arena_banner) matByName.mat_arena_banner.color.set(p.banner);
        if (matByName.mat_arena_ember_core) {
            matByName.mat_arena_ember_core.color.set(g);
            setDayEmissive(matByName.mat_arena_ember_core, g, 0.48);
            setNightEmissive(matByName.mat_arena_ember_core, g, 1.85);
        }
    });

    // 1. Stepped Volcanic Basalt Arena Plinth (strict >= 15mm tier insets to prevent Z-fighting)
    const plinth1 = markNamedPart(makeMesh('arena_plinth_base', bakeConvexEdgeHighlight(makeFaceted(makeRoundedBox(L.plinth1W, L.plinth1H, L.plinth1D, 0.09 * S, 2, 2.35, 0.96))), matStone));
    plinth1.position.set(0, L.plinth1H * 0.5, 0);
    animGroup.add(plinth1);

    const plinth2 = markNamedPart(makeMesh('arena_plinth_mid', bakeConvexEdgeHighlight(makeFaceted(makeRoundedBox(L.plinth2W, L.plinth2H, L.plinth2D, 0.08 * S, 2, 2.4, 0.95))), matStoneTrim));
    plinth2.position.set(0, L.plinth1H - 0.02 * S + L.plinth2H * 0.5, 0);
    animGroup.add(plinth2);

    const plinth3 = markNamedPart(makeMesh('arena_plinth_dais', bakeConvexEdgeHighlight(makeRoundedBox(L.plinth3W, L.plinth3H, L.plinth3D, 0.06 * S, 2, 2.45)), matStone));
    plinth3.position.set(0, L.plinthTopY - L.plinth3H * 0.5, 0);
    animGroup.add(plinth3);

    const frontStep = makeMesh('arena_front_step', bakeConvexEdgeHighlight(makeRoundedBox(1.76 * S, 0.14 * S, 0.62 * S, 0.04 * S, 2, 2.4)), matStoneTrim);
    frontStep.position.set(0, L.plinth1H + 0.07 * S, L.plinth2D * 0.5 + 0.10 * S);
    animGroup.add(frontStep);

    // Basalt cradle supporting rear cranium solidly onto plinth dais
    const cradleGeo = bakeConvexEdgeHighlight(makeFaceted(makeSmoothBlob(0.76 * S, { wSeg: 10, hSeg: 8, amp: 0.14, scaleX: 1.45, scaleY: 0.88, scaleZ: 1.25, seed: 11 })));
    const skullCradle = markNamedPart(makeMesh('arena_skull_cradle', cradleGeo, matStone));
    skullCradle.position.set(0, L.plinthTopY + 0.34 * S, L.skullZ - 0.14 * S);
    animGroup.add(skullCradle);

    // Subtle volcanic rocks scattered inside plinth bounds
    const rockGeo = bakeConvexEdgeHighlight(makeFaceted(makeSmoothBlob(0.26 * S, { wSeg: 8, hSeg: 6, amp: 0.18, scaleX: 1.2, scaleY: 0.72, scaleZ: 1.05, seed: 23 })));
    for (const [ri, rx, rz, rs] of [
        [1, -1.68 * S, 0.85 * S, 1.05],
        [2, 1.72 * S, 0.62 * S, 0.92],
        [3, -1.42 * S, -1.55 * S, 1.12],
        [4, 1.54 * S, -1.48 * S, 0.88]
    ]) {
        const rock = makeMesh(`arena_basalt_rock_${ri}`, rockGeo, matStoneTrim);
        rock.position.set(rx, L.plinth1H + L.plinth2H - 0.04 * S + 0.10 * S * rs, rz);
        rock.rotation.set((rand() - 0.5) * 0.16, rand() * Math.PI * 2, (rand() - 0.5) * 0.16);
        rock.scale.setScalar(rs);
        animGroup.add(rock);
    }
    rockGeo.dispose();

    // Magma fissures & central maw ember hearth seated on dais
    const fissureGeo = makeTaperedTube([[0, 0, -0.55 * S], [0.22 * S, 0, -0.10 * S], [-0.14 * S, 0, 0.38 * S], [0.16 * S, 0, 0.86 * S]], [0.025 * S, 0.045 * S, 0.038 * S, 0.02 * S], 10, 6, { profile: 'ribbon', aspect: 0.35, normalHint: [0, 1, 0] });
    for (const sgn of [-1, 1]) {
        const fis = makeMesh(`arena_magma_fissure_${sgn > 0 ? 'l' : 'r'}`, fissureGeo, matEmber, false);
        fis.position.set(sgn * 0.92 * S, L.plinthTopY + 0.012 * S, 0.35 * S);
        fis.rotation.y = sgn * 0.32;
        animGroup.add(fis);
    }
    fissureGeo.dispose();

    const hearthBowl = markNamedPart(makeMesh('arena_maw_hearth', makeLatheProfile([
        [0, 0], [0.62 * S, 0], [0.70 * S, 0.12 * S], [0.64 * S, 0.22 * S], [0.46 * S, 0.22 * S], [0.38 * S, 0.12 * S], [0, 0.12 * S]
    ], 12), matStoneTrim));
    hearthBowl.position.set(0, L.plinthTopY - 0.02 * S, 0.42 * S);
    animGroup.add(hearthBowl);

    const hearthCore = markNamedPart(makeMesh('arena_maw_ember_core', makeSmoothBlob(0.42 * S, { wSeg: 10, hSeg: 7, amp: 0.14, scaleX: 1.05, scaleY: 0.42, scaleZ: 1.05, seed: 7 }), matEmber, false));
    hearthCore.position.set(0, L.plinthTopY + 0.14 * S, 0.42 * S);
    animGroup.add(hearthCore);

    // 2. Hero Sculpted Dragon Cranium (angled slightly upward for roaring silhouette)
    const headSpec = {
        headProfile: 'draconic',
        headLen: L.headLen,
        craniumW: L.craniumW,
        craniumH: L.craniumH,
        snoutW: L.snoutW,
        snoutH: L.snoutH,
        snoutDrop: L.snoutDrop,
        browRidge: 0.18 * S,
        orbitIndent: 0.14 * S,
        cheekboneFlare: 0.22 * S,
        tubularSeg: 18,
        radialSeg: 16
    };
    const craniumGroup = new THREE.Group();
    craniumGroup.name = 'dragon_cranium_group';
    craniumGroup.position.set(0, L.skullY, L.skullZ);
    craniumGroup.rotation.set(L.skullPitch, 0, 0);
    animGroup.add(craniumGroup);

    const craniumGeo = bakeConvexEdgeHighlight(makeCreatureHeadLoft(headSpec), 0.12);
    const craniumMesh = markNamedPart(makeMesh('dragon_cranium', craniumGeo, matBone));
    craniumGroup.add(craniumMesh);

    // Sculpted upper maxilla flange & dark palate underside
    const palateMesh = makeMesh('dragon_upper_palate', makeRoundedBox(L.snoutW * 0.92, 0.14 * S, L.headLen * 0.56, 0.04 * S, 2, 2.4, 0.78), matBoneShadow);
    palateMesh.position.set(0, -L.craniumH * 0.30, L.headLen * 0.36);
    craniumGroup.add(palateMesh);

    // Recessed dark eye sockets & glowing ember orbs
    const orbitRingGeo = makeLatheProfile([
        [0, 0], [0.22 * S, 0], [0.26 * S, 0.08 * S], [0.20 * S, 0.14 * S], [0, 0.10 * S]
    ], 10);
    const eyeOrbGeo = makeSmoothBlob(L.rEyeOrb, { wSeg: 10, hSeg: 8, amp: 0.05, seed: 3 });
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const orbitPt = evalCreatureHeadPoint(headSpec, 0.44, sgn * 62, -0.02 * S);
        const socketRim = makeMesh(`dragon_orbit_rim_${tag}`, orbitRingGeo, matBoneShadow);
        socketRim.position.set(orbitPt[0], orbitPt[1], orbitPt[2]);
        socketRim.rotation.set(0.15, sgn * 0.32, -sgn * Math.PI * 0.5);
        craniumGroup.add(socketRim);

        const eyeOrb = markNamedPart(makeMesh(`dragon_eye_ember_${tag}`, eyeOrbGeo, matEmber, false));
        eyeOrb.position.set(orbitPt[0] + sgn * 0.04 * S, orbitPt[1] - 0.01 * S, orbitPt[2] + 0.05 * S);
        craniumGroup.add(eyeOrb);

        // Heavy armored brow ridge crest over each eye
        const browStart = evalCreatureHeadPoint(headSpec, 0.34, sgn * 44, -0.03 * S);
        const browMid = evalCreatureHeadPoint(headSpec, 0.50, sgn * 48, 0.09 * S);
        const browEnd = evalCreatureHeadPoint(headSpec, 0.68, sgn * 36, 0.01 * S);
        const browGeo = bakeConvexEdgeHighlight(makeTaperedTube([browStart, browMid, browEnd], [0.11 * S, 0.14 * S, 0.06 * S], 10, 8, { profile: 'd_trim', aspect: 1.15 }));
        const browMesh = makeMesh(`dragon_brow_ridge_${tag}`, browGeo, matBone);
        craniumGroup.add(browMesh);

        // Swept cheekbone jugal spikes
        const cheekRoot = evalCreatureHeadPoint(headSpec, 0.24, sgn * 84, -0.04 * S);
        const cheekGeo = bakeConvexEdgeHighlight(makeTaperedTube([
            cheekRoot,
            [cheekRoot[0] + sgn * 0.32 * S, cheekRoot[1] - 0.04 * S, cheekRoot[2] - 0.24 * S],
            [cheekRoot[0] + sgn * 0.52 * S, cheekRoot[1] + 0.04 * S, cheekRoot[2] - 0.56 * S]
        ], [0.13 * S, 0.085 * S, 0.018 * S], 10, 8));
        craniumGroup.add(makeMesh(`dragon_cheek_spike_${tag}`, cheekGeo, matHorn));

        // Flared nostril ridge
        const nosePt = evalCreatureHeadPoint(headSpec, 0.84, sgn * 38, -0.01 * S);
        const nostril = makeMesh(`dragon_nostril_${tag}`, makeRoundedBox(0.11 * S, 0.10 * S, 0.18 * S, 0.03 * S, 1, 2.3), matBoneShadow);
        nostril.position.set(nosePt[0], nosePt[1], nosePt[2]);
        nostril.rotation.y = sgn * 0.28;
        craniumGroup.add(nostril);
    }
    orbitRingGeo.dispose();
    eyeOrbGeo.dispose();

    // Nasal horn & dorsal sagittal bone crest spikes (top-down & silhouette polish)
    const nasalRoot = evalCreatureHeadPoint(headSpec, 0.80, 0, -0.04 * S);
    const nasalHornGeo = bakeConvexEdgeHighlight(makeTaperedTube([
        nasalRoot,
        [0, nasalRoot[1] + 0.24 * S, nasalRoot[2] + 0.04 * S],
        [0, nasalRoot[1] + 0.44 * S, nasalRoot[2] - 0.14 * S]
    ], [0.11 * S, 0.068 * S, 0.016 * S], 10, 8));
    craniumGroup.add(markNamedPart(makeMesh('dragon_nasal_horn', nasalHornGeo, matHorn)));

    for (let si = 0; si < 4; si++) {
        const u = 0.20 + si * 0.15;
        const spRoot = evalCreatureHeadPoint(headSpec, u, 0, -0.03 * S);
        const hSpike = (0.28 - si * 0.035) * S;
        const spGeo = makeTaperedTube([
            spRoot,
            [0, spRoot[1] + hSpike * 0.65, spRoot[2] - 0.08 * S],
            [0, spRoot[1] + hSpike, spRoot[2] - 0.20 * S]
        ], [0.085 * S, 0.05 * S, 0.012 * S], 8, 7);
        craniumGroup.add(makeMesh(`dragon_crest_spike_${si + 1}`, spGeo, matBoneShadow));
    }

    // 3. Sweeping Primary & Secondary Dragon Horns (Hero Asymmetry: right horn battle-shattered!)
    const hornCollarGeo = makeLatheProfile([
        [0, 0], [L.rHornBase * 1.18, 0], [L.rHornBase * 1.28, 0.08 * S], [L.rHornBase * 1.12, 0.16 * S], [0, 0.16 * S]
    ], 10);
    const span = L.hornSpan;

    // Left primary horn (full sweeping elder horn)
    const hornRootL = evalCreatureHeadPoint(headSpec, 0.18, 36, -0.06 * S);
    const hornPtsL = [
        hornRootL,
        [hornRootL[0] + 0.46 * S * span, hornRootL[1] + 0.44 * S * span, hornRootL[2] - 0.48 * S * span],
        [hornRootL[0] + 0.92 * S * span, hornRootL[1] + 0.96 * S * span, hornRootL[2] - 0.92 * S * span],
        [hornRootL[0] + 1.18 * S * span, hornRootL[1] + 1.48 * S * span, hornRootL[2] - 0.72 * S * span],
        [hornRootL[0] + 1.06 * S * span, hornRootL[1] + 1.84 * S * span, hornRootL[2] - 0.36 * S * span]
    ];
    craniumGroup.add(markNamedPart(makeMesh('dragon_horn_primary_l', bakeConvexEdgeHighlight(makeTaperedTube(hornPtsL, [L.rHornBase, 0.17 * S, 0.12 * S, 0.07 * S, 0.018 * S], 16, 10)), matHorn)));

    // Right primary horn (asymmetric battle-shattered horn with iron war-band!)
    const hornRootR = evalCreatureHeadPoint(headSpec, 0.18, -36, -0.06 * S);
    const hornPtsR = [
        hornRootR,
        [hornRootR[0] - 0.44 * S * span, hornRootR[1] + 0.42 * S * span, hornRootR[2] - 0.46 * S * span],
        [hornRootR[0] - 0.78 * S * span, hornRootR[1] + 0.80 * S * span, hornRootR[2] - 0.76 * S * span]
    ];
    craniumGroup.add(markNamedPart(makeMesh('dragon_horn_primary_r_broken', bakeConvexEdgeHighlight(makeTaperedTube(hornPtsR, [L.rHornBase, 0.165 * S, 0.115 * S], 12, 10)), matHorn)));

    const hornBandR = makeMesh('dragon_horn_warband_r', makeRoundedBox(0.28 * S, 0.14 * S, 0.28 * S, 0.04 * S, 2, 2.3), matBrass);
    hornBandR.position.set(hornPtsR[1][0], hornPtsR[1][1], hornPtsR[1][2]);
    hornBandR.rotation.set(0.42, 0.35, 0.48);
    craniumGroup.add(hornBandR);

    for (const [sgn, rootPt] of [[1, hornRootL], [-1, hornRootR]]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const collar = makeMesh(`dragon_horn_collar_${tag}`, hornCollarGeo, matBoneShadow);
        collar.position.set(rootPt[0], rootPt[1], rootPt[2]);
        collar.rotation.set(-0.68, sgn * 0.42, -sgn * 0.48);
        craniumGroup.add(collar);

        // Secondary lower temporal horns
        const secRoot = evalCreatureHeadPoint(headSpec, 0.16, sgn * 62, -0.05 * S);
        const secGeo = makeTaperedTube([
            secRoot,
            [secRoot[0] + sgn * 0.42 * S * span, secRoot[1] + 0.10 * S, secRoot[2] - 0.36 * S * span],
            [secRoot[0] + sgn * 0.74 * S * span, secRoot[1] + 0.26 * S, secRoot[2] - 0.64 * S * span]
        ], [0.13 * S, 0.08 * S, 0.016 * S], 10, 8);
        craniumGroup.add(makeMesh(`dragon_horn_secondary_${tag}`, secGeo, matHorn));
    }
    hornCollarGeo.dispose();

    // Upper sculpted fangs embedded cleanly along maxilla rim
    const fangGeo = makeLatheProfile([[0, 0], [0.068 * S, 0], [0.048 * S, -0.14 * S], [0.014 * S, -0.28 * S], [0, -0.32 * S]], 8);
    for (const sgn of [-1, 1]) {
        for (const [fi, fz, fx, fScale] of [
            [1, L.headLen * 0.68, sgn * 0.34 * S, 1.15],
            [2, L.headLen * 0.50, sgn * 0.42 * S, 0.92],
            [3, L.headLen * 0.32, sgn * 0.46 * S, 0.78]
        ]) {
            const fang = makeMesh(`dragon_fang_upper_${sgn > 0 ? 'l' : 'r'}_${fi}`, fangGeo, matBone);
            fang.position.set(fx, -L.craniumH * 0.28, fz);
            fang.scale.setScalar(fScale);
            fang.rotation.z = sgn * 0.08;
            craniumGroup.add(fang);
        }
    }

    // Back-3/4 Detail: Fractured cervical vertebrae trailing from occipital rear onto basalt plinth
    const vertGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.74 * S, 0.52 * S, 0.36 * S, 0.08 * S, 2, 2.35));
    const vertSpineGeo = makeRoundedBox(0.16 * S, 0.38 * S, 0.20 * S, 0.04 * S, 2, 2.4);
    for (let vi = 0; vi < 3; vi++) {
        const vz = L.skullZ - 0.48 * S - vi * 0.36 * S;
        const vy = L.plinthTopY + (0.48 - vi * 0.11) * S;
        const vScale = 1.0 - vi * 0.12;
        const vert = makeMesh(`dragon_vertebra_${vi + 1}`, vertGeo, matBone);
        vert.position.set((vi % 2 === 0 ? 1 : -1) * 0.04 * S, vy, vz);
        vert.rotation.set(0.18 + vi * 0.08, (vi - 1) * 0.08, 0);
        vert.scale.setScalar(vScale);
        animGroup.add(vert);

        const vSp = makeMesh(`dragon_vertebra_spine_${vi + 1}`, vertSpineGeo, matBoneShadow);
        vSp.position.set((vi % 2 === 0 ? 1 : -1) * 0.04 * S, vy + 0.30 * S * vScale, vz - 0.04 * S);
        vSp.rotation.x = -0.32;
        vSp.scale.setScalar(vScale);
        animGroup.add(vSp);
    }
    vertGeo.dispose();
    vertSpineGeo.dispose();

    // 4. Articulated Lower Dragon Jaw (Zeroed jaw_pivot -> jaw_offset holding jawOpenRad)
    const jawPivot = mountPivotAtLocal('jaw_pivot', animGroup, [0, L.jawPivotY, L.jawPivotZ], {
        role: 'jaw_hinge', kind: 'rigid_pivot', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-4, 24] }
    });
    const jawOffset = makeOffsetGroup(jawPivot, 'jaw_offset', { rot: [L.jawOpenRad, 0, 0] });

    const jawSidePts = [
        [0, 0.16 * S], [L.jawLen * 0.35, 0.08 * S], [L.jawLen * 0.78, 0.06 * S],
        [L.jawLen, 0.14 * S], [L.jawLen * 0.94, -0.14 * S], [L.jawLen * 0.42, -0.18 * S], [0, -0.12 * S]
    ];
    const jawSideGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(jawSidePts, 0.18 * S, 0.03 * S, { axis: 'x', cornerRadius: 0.04 * S }));
    for (const sgn of [-1, 1]) {
        const ramus = makeMesh(`dragon_jaw_ramus_${sgn > 0 ? 'l' : 'r'}`, jawSideGeo, matBone);
        ramus.position.set(sgn * 0.42 * S, 0, 0);
        ramus.rotation.y = -sgn * 0.14;
        jawOffset.add(ramus);
    }
    jawSideGeo.dispose();

    const chinBlock = markNamedPart(makeMesh('dragon_jaw_chin', bakeConvexEdgeHighlight(makeRoundedBox(0.68 * S, 0.28 * S, 0.56 * S, 0.06 * S, 2, 2.35, 0.84)), matBone));
    chinBlock.position.set(0, -0.02 * S, L.jawLen * 0.86);
    jawOffset.add(chinBlock);

    const chinSpike = makeMesh('dragon_chin_spike', makeTaperedTube([[0, -0.10 * S, L.jawLen * 0.86], [0, -0.22 * S, L.jawLen * 1.02]], [0.09 * S, 0.02 * S], 6, 7), matHorn);
    jawOffset.add(chinSpike);

    // Lower fangs pointing upward from jaw
    for (const sgn of [-1, 1]) {
        for (const [fi, fz, fx, fScale] of [
            [1, L.jawLen * 0.82, sgn * 0.24 * S, 0.96],
            [2, L.jawLen * 0.60, sgn * 0.33 * S, 0.80]
        ]) {
            const lFang = makeMesh(`dragon_fang_lower_${sgn > 0 ? 'l' : 'r'}_${fi}`, fangGeo, matBone);
            lFang.position.set(fx, 0.06 * S, fz);
            lFang.rotation.set(Math.PI, 0, -sgn * 0.10);
            lFang.scale.setScalar(fScale);
            jawOffset.add(lFang);
        }
    }
    fangGeo.dispose();

    // 5. 512px Arena Heraldic Rune Plaque on Front Plinth Step
    const plaqueMat = makeCanvasDecal('mat_arena_plaque_decal', (ctx2d, w, h) => {
        drawCivilizationMotif(ctx2d, w, h, 'medieval_heraldry', { bgColor: pal.stone, primaryColor: pal.brass, accentColor: glowHex });
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 10;
        ctx2d.strokeRect(22, 22, w - 44, h - 44);
    }, { width: 512, height: 256, roughness: 0.42, metalness: 0.24 });
    mountSurfaceDecal('arena_step_plaque', frontStep, plaqueMat, [1.24 * S, 0.11 * S], { face: '+z', surfaceOffset: 0.008 * S, parent: animGroup });

    // 6. Optional Structure Assembly: Arena Anchor Chains, Flanking Fire Braziers & Battle Spear Banner
    if (hasArenaChainsAndBraziers) {
        const brazierGeo = makeLatheProfile([
            [0, 0], [L.rBrazier * 0.85, 0], [L.rBrazier * 0.62, 0.20 * S], [L.rBrazier * 0.48, 0.56 * S],
            [L.rBrazier * 1.12, 0.78 * S], [L.rBrazier * 1.04, 0.92 * S], [L.rBrazier * 0.78, 0.84 * S], [0, 0.76 * S]
        ], 10);
        const coalGeo = makeSmoothBlob(L.rBrazier * 0.68, { wSeg: 8, hSeg: 6, amp: 0.16, scaleX: 1.0, scaleY: 0.58, scaleZ: 1.0, seed: 19 });
        const ringGeo = makeRoundedBox(0.24 * S, 0.14 * S, 0.24 * S, 0.04 * S, 2, 2.4);

        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            // Clamped strictly inside plinth2 bounds (|x| <= 4.05/2 - 0.40 = 1.625, |z| <= 4.30/2 - 0.40 = 1.75)
            const bx = sgn * 1.48 * S;
            const bz = 1.46 * S;
            const by = L.plinth1H + L.plinth2H - 0.03 * S;
            const brazier = markNamedPart(makeMesh(`arena_brazier_${tag}`, brazierGeo, matIron));
            brazier.position.set(bx, by, bz);
            animGroup.add(brazier);

            const coals = makeMesh(`arena_brazier_coals_${tag}`, coalGeo, matEmber, false);
            coals.position.set(bx, by + 0.84 * S, bz);
            animGroup.add(coals);

            // Forged anchor ring & heavy chain bolting cranium flank down to basalt plinth
            const anchorX = sgn * 1.56 * S;
            const anchorZ = -0.58 * S;
            const anchor = makeMesh(`arena_chain_anchor_${tag}`, ringGeo, matBrass);
            anchor.position.set(anchorX, by + 0.06 * S, anchorZ);
            animGroup.add(anchor);

            const skullHookPos = [sgn * 0.82 * S, L.skullY - 0.05 * S, L.skullZ - 0.04 * S];
            const anchorPos = [anchorX, by + 0.10 * S, anchorZ];
            makeStrutBetween(`arena_shackle_chain_${tag}`, skullHookPos, anchorPos, 0.045 * S, matIron, { parent: animGroup, embed: 0.04 * S });

            for (let ci = 1; ci <= 3; ci++) {
                const t = ci / 4;
                const link = makeMesh(`arena_chain_link_${tag}_${ci}`, makeRoundedBox(0.11 * S, 0.16 * S, 0.08 * S, 0.03 * S, 1, 2.3), matIron);
                link.position.set(
                    skullHookPos[0] + (anchorPos[0] - skullHookPos[0]) * t,
                    skullHookPos[1] + (anchorPos[1] - skullHookPos[1]) * t,
                    skullHookPos[2] + (anchorPos[2] - skullHookPos[2]) * t
                );
                link.rotation.set(0.3, ci * 0.9, sgn * 0.52);
                animGroup.add(link);
            }
        }
        brazierGeo.dispose();
        coalGeo.dispose();
        ringGeo.dispose();

        // Asymmetric battle banner spear planted cleanly on the left rear plinth corner
        const poleBase = [1.46 * S, L.plinth1H + L.plinth2H - 0.04 * S, -1.36 * S];
        const poleTip = [1.62 * S, L.plinthTopY + 2.58 * S, -1.48 * S];
        makeStrutBetween('arena_banner_spear', poleBase, poleTip, [0.042 * S, 0.028 * S], matIron, { parent: animGroup, embed: 0.04 * S });

        const spearHead = makeMesh('arena_spear_finial', makeLatheProfile([[0, 0], [0.08 * S, 0.06 * S], [0.05 * S, 0.24 * S], [0, 0.38 * S]], 6), matBrass);
        spearHead.position.set(poleTip[0], poleTip[1] - 0.04 * S, poleTip[2]);
        spearHead.rotation.z = -0.07;
        animGroup.add(spearHead);

        const crossBar = makeMesh('arena_banner_crossbar', makeRoundedBox(0.76 * S, 0.06 * S, 0.06 * S, 0.02 * S, 1, 2.4), matBrass);
        crossBar.position.set(poleTip[0] - 0.02 * S, poleTip[1] - 0.34 * S, poleTip[2] + 0.02 * S);
        crossBar.rotation.y = 0.28;
        animGroup.add(crossBar);

        const bannerCloth = markNamedPart(makeMesh('arena_war_banner', makeSubdividedSheet(0.64 * S, 1.32 * S, 0.025 * S, {
            segX: 6, segY: 8, topWidthRatio: 1.0, bottomWidthRatio: 0.72, curveZ: 0.14 * S, pleatAmp: 0.03 * S, pleatCount: 2, centered: false
        }), matBanner));
        bannerCloth.position.set(poleTip[0] - 0.02 * S, poleTip[1] - 0.36 * S, poleTip[2] + 0.03 * S);
        bannerCloth.rotation.y = 0.28;
        animGroup.add(bannerCloth);
    }

    // 7. Standard Sockets & Analytical Colliders
    addSocket('front_entry', animGroup, [0, L.plinth1H + 0.14 * S, L.plinth2D * 0.5 + 0.36 * S], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('roof_mount', animGroup, [0, L.skullY + L.craniumH * 0.62, L.skullZ + 0.12 * S], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('mouth_fx', jawOffset, [0, 0.18 * S, L.jawLen * 0.56], [0, 0, 0], { accepts: ['vfx_breath'] });

    addAutoCollider([plinth1, plinth2, plinth3], { name: 'col_arena_plinth', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider(craniumGroup, { name: 'col_dragon_cranium', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider(jawOffset, { name: 'col_dragon_jaw', type: 'box', parentNode: jawOffset, layer: 'prop' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}