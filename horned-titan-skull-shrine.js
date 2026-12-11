// Asset: horned_titan_skull_shrine | Pack: volcanic_lava | OpenPoly3D V1.0 Recipe
// Blueprint: Monumental stepped basalt shrine cradling a sculpted horned titan skull,
// recessed volcanic rune altar, rear fossilized spine buttresses, and optional chained braziers.

export const meta = {
    id: 'horned_titan_skull_shrine',
    name: 'Horned Titan Skull Shrine',
    pack: 'volcanic_lava',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 3.4, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['shrine_altar', 'night_beacon', 'equippable_sockets'],
    sceneTags: ['shrine', 'skull', 'titan', 'volcanic', 'altar', 'monument', 'fantasy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'obsidian_ember', options: ['obsidian_ember', 'ash_bone_violet', 'basalt_jade'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        hornSpread: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 },
        hasBraziersAndChains: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Obsidian Ember Shrine', values: { colorway: 'obsidian_ember', accentColor: '', hornSpread: 1.0, hasBraziersAndChains: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Ruined Ash Altar', values: { colorway: 'ash_bone_violet', accentColor: '', hornSpread: 0.85, hasBraziersAndChains: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Grand Titan Sanctum', values: { colorway: 'obsidian_ember', accentColor: '', hornSpread: 1.2, hasBraziersAndChains: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Soulfire Night Shrine', values: { colorway: 'basalt_jade', accentColor: '#00E5FF', hornSpread: 1.05, hasBraziersAndChains: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Wide-Horned Relic', values: { colorway: 'ash_bone_violet', accentColor: '#FF3B6B', hornSpread: 1.15, hasBraziersAndChains: false, nightMode: false, scale: 0.95 } }
    },
    relatedAssets: ['obsidian_lava_brazier', 'volcanic_rune_obelisk', 'basalt_dragon_bridge', 'magma_crystal_cluster'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, rand, strictLayout, inferWorldTerrainRoleProfile,
        makeGroup, makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeLatheProfile,
        makeTaperedTube, makeSmoothBlob, makeImplicitBlob, makeSubdividedSheet, makeStrutBetween,
        makeFaceted, bakeConvexEdgeHighlight, placeOnPlinth, makeCanvasDecal, mountSurfaceDecal,
        drawCivilizationMotif, registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['obsidian_ember', 'ash_bone_violet', 'basalt_jade'], 'obsidian_ember');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const hornSpread = clamp(options.hornSpread, 0.85, 1.2, 1.0);
    const hasBraziersAndChains = options.hasBraziersAndChains !== undefined ? Boolean(options.hasBraziersAndChains) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, hornSpread, hasBraziersAndChains, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        obsidian_ember: { basalt: '#3A3F4A', obsidian: '#22262E', bone: '#E4D8C4', horn: '#4B372E', brass: '#D4A24C', cloth: '#9E2F3B', glow: '#FF7A24' },
        ash_bone_violet: { basalt: '#484552', obsidian: '#2A2636', bone: '#DDD5D8', horn: '#3E3245', brass: '#C7A66B', cloth: '#6A2E6E', glow: '#D43BFF' },
        basalt_jade: { basalt: '#323E42', obsidian: '#1E282C', bone: '#DCE3DA', horn: '#2E403B', brass: '#C9AA5B', cloth: '#2B6E5C', glow: '#00E5B8' }
    };
    const pal = PALETTES[colorway] || PALETTES.obsidian_ember;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S, hornSpread, hasBraziersAndChains,
        plinthW: 5.2 * S, plinthH: 0.42 * S, plinthD: 4.9 * S,
        daisW: 3.7 * S, daisH: 0.36 * S, daisD: 3.4 * S,
        cradleW: 2.35 * S, cradleH: 0.96 * S, cradleD: 2.15 * S,
        skullY: 2.28 * S, skullZ: -0.22 * S,
        altarW: 1.24 * S, altarH: 0.94 * S, altarD: 0.92 * S, altarZ: 1.28 * S,
        rEye: 0.125 * S, rHornBase: 0.25 * S
    });

    const matBasalt = makeMat('mat_shrine_basalt', 'stone_mineral', { color: pal.basalt, roughness: 0.89, metalness: 0.03, weathering: roleProfile.weatheringPreset });
    const matObsidian = makeMat('mat_shrine_obsidian', 'stone_mineral', { color: pal.obsidian, roughness: 0.54, metalness: 0.14 });
    const matBone = makeMat('mat_titan_bone', 'organic_skin', { color: pal.bone, roughness: 0.62, metalness: 0.02, microKind: 'horn_bone' });
    const matHorn = makeMat('mat_titan_horn', 'secondary_trim', { color: pal.horn, roughness: 0.50, metalness: 0.05, microKind: 'horn_bone' });
    const matBrass = makeMat('mat_shrine_brass', 'metal_hardware', { color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90 });
    const matIron = makeMat('mat_shrine_iron', 'metal_hardware', { color: '#363C46', roughness: 0.30, metalness: 0.54, hdrMetalness: 0.86 });
    const matCloth = makeMat('mat_shrine_cloth', 'cloth_accent', { color: pal.cloth, roughness: 0.82, metalness: 0.02, microKind: 'cloth_fold', side: THREE.DoubleSide });
    const matEmber = makeMat('mat_shrine_ember', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.75 : 0.38,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.38, nightEmissive: glowHex, nightEmissiveIntensity: 1.75, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.obsidian_ember;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_shrine_basalt) matByName.mat_shrine_basalt.color.set(p.basalt);
        if (matByName.mat_shrine_obsidian) matByName.mat_shrine_obsidian.color.set(p.obsidian);
        if (matByName.mat_titan_bone) matByName.mat_titan_bone.color.set(p.bone);
        if (matByName.mat_titan_horn) matByName.mat_titan_horn.color.set(p.horn);
        if (matByName.mat_shrine_brass) matByName.mat_shrine_brass.color.set(p.brass);
        if (matByName.mat_shrine_cloth) matByName.mat_shrine_cloth.color.set(p.cloth);
        if (matByName.mat_shrine_ember) {
            matByName.mat_shrine_ember.color.set(g);
            setDayEmissive(matByName.mat_shrine_ember, g, 0.38);
            setNightEmissive(matByName.mat_shrine_ember, g, 1.75);
        }
    });

    const baseGroup = makeGroup('shrine_base_group');
    const skullGroup = makeGroup('shrine_skull_group');
    const altarGroup = makeGroup('shrine_altar_group');
    animGroup.add(baseGroup, skullGroup, altarGroup);

    const plinth = markNamedPart(makeMesh('shrine_plinth_base', bakeConvexEdgeHighlight(makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.12 * S, 2, 2.45, 0.94)), matBasalt));
    plinth.position.set(0, L.plinthH * 0.5, 0);
    baseGroup.add(plinth);

    const daisY = L.plinthH - 0.02 * S;
    const dais = markNamedPart(makeMesh('shrine_plinth_dais', bakeConvexEdgeHighlight(makeRoundedBox(L.daisW, L.daisH, L.daisD, 0.10 * S, 2, 2.45, 0.92)), matObsidian));
    dais.position.set(0, daisY + L.daisH * 0.5, -0.18 * S);
    baseGroup.add(dais);

    const step1 = makeMesh('shrine_step_lower', makeRoundedBox(2.2 * S, 0.24 * S, 0.68 * S, 0.05 * S, 2, 2.5), matBasalt);
    step1.position.set(0, 0.12 * S, L.plinthD * 0.5 + 0.16 * S);
    const step2 = makeMesh('shrine_step_upper', makeRoundedBox(1.82 * S, 0.22 * S, 0.54 * S, 0.05 * S, 2, 2.5), matObsidian);
    step2.position.set(0, L.plinthH + 0.09 * S, L.daisD * 0.5 - 0.18 * S + 0.16 * S);
    baseGroup.add(step1, step2);

    const cornerStoneGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.46 * S, 0.58 * S, 0.46 * S, 0.07 * S, 2, 2.4, 0.84));
    for (const [cx, cz, tag] of [[-0.82, 0.80, 'rf'], [0.82, 0.80, 'lf'], [-0.82, -0.82, 'rb'], [0.82, -0.82, 'lb']]) {
        const cs = makeMesh(`shrine_corner_stone_${tag}`, cornerStoneGeo, matBasalt);
        placeOnPlinth(cs, plinth, { xRatio: cx, zRatio: cz, margin: 0.18 * S, embed: 0.05 * S });
        cs.rotation.y = (rand() - 0.5) * 0.12;
        baseGroup.add(cs);
    }
    cornerStoneGeo.dispose();

    const rockGeo = bakeConvexEdgeHighlight(makeFaceted(makeSmoothBlob(0.42 * S, { wSeg: 9, hSeg: 7, amp: 0.18, scaleX: 1.25, scaleY: 0.78, scaleZ: 1.05, seed: 17 })));
    for (const [ri, rx, rz, ry, sc] of [
        [1, -1.72 * S, -1.45 * S, 0.4, 1.05],
        [2, 1.75 * S, -1.35 * S, -0.7, 0.92],
        [3, -0.95 * S, -1.85 * S, 1.1, 0.85]
    ]) {
        const rk = makeMesh(`shrine_basalt_rock_${ri}`, rockGeo, matBasalt);
        rk.scale.setScalar(sc);
        rk.position.set(rx, L.plinthH + 0.18 * S * sc, rz);
        rk.rotation.y = ry;
        baseGroup.add(rk);
    }
    rockGeo.dispose();

    const daisTopY = daisY + L.daisH;
    const cradle = markNamedPart(makeMesh('shrine_skull_cradle', bakeConvexEdgeHighlight(makeRoundedBox(L.cradleW, L.cradleH, L.cradleD, 0.14 * S, 2, 2.4, 0.82)), matBasalt));
    cradle.position.set(0, daisTopY + L.cradleH * 0.5 - 0.04 * S, L.skullZ - 0.12 * S);
    skullGroup.add(cradle);

    const cradleCollar = makeMesh('shrine_cradle_trim', makeRoundedBox(L.cradleW * 0.92, 0.18 * S, L.cradleD * 0.92, 0.05 * S, 2, 2.5), matBrass);
    cradleCollar.position.set(0, daisTopY + L.cradleH - 0.08 * S, L.skullZ - 0.12 * S);
    skullGroup.add(cradleCollar);

    const craniumGeo = makeImplicitBlob([
        { op: 'add', pos: [0, 0.24 * S, -0.08 * S], rx: 0.82 * S, ry: 0.74 * S, rz: 0.86 * S, k: 0.14 * S },
        { op: 'add', pos: [-0.42 * S, 0.24 * S, 0.48 * S], rx: 0.34 * S, ry: 0.22 * S, rz: 0.34 * S, k: 0.12 * S },
        { op: 'add', pos: [0.42 * S, 0.24 * S, 0.48 * S], rx: 0.34 * S, ry: 0.22 * S, rz: 0.34 * S, k: 0.12 * S },
        { op: 'add', pos: [-0.62 * S, -0.14 * S, 0.22 * S], rx: 0.34 * S, ry: 0.26 * S, rz: 0.38 * S, k: 0.12 * S },
        { op: 'add', pos: [0.62 * S, -0.14 * S, 0.22 * S], rx: 0.34 * S, ry: 0.26 * S, rz: 0.38 * S, k: 0.12 * S },
        { op: 'add', pos: [0, -0.26 * S, 0.56 * S], rx: 0.46 * S, ry: 0.34 * S, rz: 0.44 * S, k: 0.12 * S },
        { op: 'add', pos: [-0.68 * S, 0.34 * S, 0.02 * S], r: 0.34 * S, k: 0.12 * S },
        { op: 'add', pos: [0.68 * S, 0.34 * S, 0.02 * S], r: 0.34 * S, k: 0.12 * S },
        { op: 'add', pos: [0, 0.16 * S, -0.68 * S], rx: 0.48 * S, ry: 0.46 * S, rz: 0.38 * S, k: 0.12 * S },
        { op: 'sub', pos: [-0.34 * S, 0.02 * S, 0.68 * S], rx: 0.22 * S, ry: 0.20 * S, rz: 0.28 * S, k: 0.07 * S },
        { op: 'sub', pos: [0.34 * S, 0.02 * S, 0.68 * S], rx: 0.22 * S, ry: 0.20 * S, rz: 0.28 * S, k: 0.07 * S },
        { op: 'sub', pos: [0, -0.26 * S, 0.90 * S], rx: 0.13 * S, ry: 0.18 * S, rz: 0.22 * S, k: 0.06 * S }
    ], { resolution: 24, blend: 0.12 * S, noiseAmp: 0.014 * S, noiseFreq: 2.8, creaseAO: 0.26, seed: 31 });
    const cranium = markNamedPart(makeMesh('titan_skull_cranium', craniumGeo, matBone));
    cranium.position.set(0, L.skullY, L.skullZ);
    skullGroup.add(cranium);

    const snoutBridge = makeMesh('titan_skull_snout_bridge', makeRoundedBox(0.56 * S, 0.36 * S, 0.48 * S, 0.08 * S, 2, 2.4, 0.78), matBone);
    snoutBridge.position.set(0, L.skullY - 0.34 * S, L.skullZ + 0.68 * S);
    skullGroup.add(snoutBridge);

    const eyeGeo = new THREE.SphereGeometry(L.rEye, 12, 10);
    for (const sgn of [-1, 1]) {
        const eye = markNamedPart(makeMesh(`titan_eye_ember_${sgn > 0 ? 'l' : 'r'}`, eyeGeo, matEmber, false));
        eye.position.set(sgn * 0.33 * S, L.skullY + 0.02 * S, L.skullZ + 0.56 * S);
        skullGroup.add(eye);
    }
    eyeGeo.dispose();

    const fangGeo = makeLatheProfile([[0, 0], [0.075 * S, 0.02 * S], [0.068 * S, 0.14 * S], [0.036 * S, 0.28 * S], [0, 0.36 * S]], 10);
    for (const [fi, fx, fz, fScale, tiltX] of [
        [1, -0.26 * S, 0.78 * S, 1.05, 0.10],
        [2, -0.14 * S, 0.86 * S, 0.84, 0.06],
        [3, -0.045 * S, 0.89 * S, 0.72, 0.04],
        [4, 0.045 * S, 0.89 * S, 0.72, 0.04],
        [5, 0.14 * S, 0.86 * S, 0.84, 0.06],
        [6, 0.26 * S, 0.78 * S, 1.05, 0.10]
    ]) {
        const fang = makeMesh(`titan_fang_${fi}`, fangGeo, matBone);
        fang.scale.setScalar(fScale);
        fang.rotation.set(Math.PI + tiltX, 0, 0);
        fang.position.set(fx, L.skullY - 0.42 * S, L.skullZ + fz);
        skullGroup.add(fang);
    }
    fangGeo.dispose();

    const crownPts = [];
    for (let i = 0; i <= 8; i++) {
        const ang = (-0.42 + (i / 8) * 0.84) * Math.PI;
        crownPts.push([Math.sin(ang) * 0.82 * S, L.skullY + 0.38 * S - Math.abs(Math.sin(ang)) * 0.06 * S, L.skullZ + Math.cos(ang) * 0.78 * S]);
    }
    const browCrown = markNamedPart(makeMesh('titan_brow_crown', makeTaperedTube(crownPts, 0.075 * S, 16, 8, { profile: 'd_trim', aspect: 1.5, normalHint: [0, 1, 0] }), matBrass));
    skullGroup.add(browCrown);

    const gemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.11 * S, 0)));
    const browGem = makeMesh('titan_brow_rune_gem', gemGeo, matEmber, false);
    browGem.scale.set(0.85, 1.35, 0.65);
    browGem.position.set(0, L.skullY + 0.42 * S, L.skullZ + 0.82 * S);
    skullGroup.add(browGem);
    gemGeo.dispose();

    const rivetGeo = new THREE.SphereGeometry(0.042 * S, 8, 6);
    for (const rx of [-0.46 * S, -0.22 * S, 0.22 * S, 0.46 * S]) {
        const rv = makeMesh(`titan_crown_rivet_${rx > 0 ? 'l' : 'r'}_${Math.round(Math.abs(rx) * 100)}`, rivetGeo, matBrass);
        rv.position.set(rx, L.skullY + 0.38 * S, L.skullZ + Math.sqrt(Math.max(0.1, (0.80 * S) ** 2 - rx * rx)));
        skullGroup.add(rv);
    }
    rivetGeo.dispose();

    const crestGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 0.56 * S, 0.88 * S, 0.06 * S, 2, 2.4, 0.72));
    const occipitalCrest = makeMesh('titan_occipital_crest', crestGeo, matBone);
    occipitalCrest.position.set(0, L.skullY + 0.58 * S, L.skullZ - 0.34 * S);
    occipitalCrest.rotation.x = -0.24;
    skullGroup.add(occipitalCrest);
    crestGeo.dispose();

    const vertGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.56 * S, 0.34 * S, 0.44 * S, 0.07 * S, 2, 2.4, 0.86));
    for (let vi = 0; vi < 3; vi++) {
        const vy = L.skullY - 0.36 * S - vi * 0.42 * S;
        const vz = L.skullZ - 0.84 * S - vi * 0.16 * S;
        const vert = makeMesh(`titan_spine_vertebra_${vi + 1}`, vertGeo, matBone);
        vert.scale.set(1 - vi * 0.08, 1, 1);
        vert.position.set(0, vy, vz);
        vert.rotation.x = 0.22;
        skullGroup.add(vert);
    }
    vertGeo.dispose();

    for (const sgn of [-1, 1]) {
        makeStrutBetween(
            `shrine_rear_buttress_${sgn > 0 ? 'l' : 'r'}`,
            [sgn * 0.72 * S, daisTopY + 0.12 * S, L.skullZ - 1.28 * S],
            [sgn * 0.46 * S, L.skullY + 0.06 * S, L.skullZ - 0.64 * S],
            [0.14 * S, 0.10 * S],
            matObsidian,
            { parent: skullGroup, embed: 0.08 * S, radialSeg: 8 }
        );
    }

    const hornCollarAnchors = {};
    const hs = L.hornSpread;
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const hornPts = [
            [sgn * 0.58 * S, L.skullY + 0.36 * S, L.skullZ - 0.02 * S],
            [sgn * (1.12 * hs) * S, L.skullY + 0.54 * S, L.skullZ - 0.10 * S],
            [sgn * (1.68 * hs) * S, L.skullY + 0.96 * S, L.skullZ + 0.06 * S],
            [sgn * (1.92 * hs) * S, L.skullY + 1.62 * S, L.skullZ + 0.34 * S],
            [sgn * (1.66 * hs) * S, L.skullY + 2.28 * S, L.skullZ + 0.64 * S],
            [sgn * (1.28 * hs) * S, L.skullY + 2.68 * S, L.skullZ + 0.78 * S]
        ];
        const hornRadii = [L.rHornBase, 0.22 * S, 0.175 * S, 0.125 * S, 0.072 * S, 0.022 * S];
        const hornMesh = markNamedPart(makeMesh(`titan_horn_${tag}`, makeTaperedTube(hornPts, hornRadii, 24, 12, { capEnds: true }), matHorn));
        skullGroup.add(hornMesh);

        hornCollarAnchors[tag] = [hornPts[2][0], hornPts[2][1], hornPts[2][2]];
        const ringGeo = new THREE.TorusGeometry(0.21 * S, 0.052 * S, 8, 16);
        const r1 = makeMesh(`titan_horn_ring_${tag}_1`, ringGeo, matBrass);
        r1.position.set(hornPts[1][0], hornPts[1][1], hornPts[1][2]);
        r1.rotation.set(0.18, sgn * 0.25, sgn * 1.15);
        const r2 = makeMesh(`titan_horn_ring_${tag}_2`, ringGeo, matBrass);
        r2.scale.setScalar(0.84);
        r2.position.set(hornPts[2][0], hornPts[2][1], hornPts[2][2]);
        r2.rotation.set(0.35, sgn * 0.18, sgn * 0.65);
        skullGroup.add(r1, r2);
        ringGeo.dispose();
    }

    const altarBaseY = daisTopY - 0.02 * S;
    const altar = markNamedPart(makeMesh('shrine_altar_pedestal', bakeConvexEdgeHighlight(makeRoundedBox(L.altarW, L.altarH, L.altarD, 0.07 * S, 2, 2.45, 0.88)), matObsidian));
    altar.position.set(0, altarBaseY + L.altarH * 0.5, L.altarZ);
    altarGroup.add(altar);

    const altarCap = makeMesh('shrine_altar_cap', bakeConvexEdgeHighlight(makeRoundedBox(L.altarW + 0.14 * S, 0.14 * S, L.altarD + 0.14 * S, 0.04 * S, 2, 2.5)), matBrass);
    altarCap.position.set(0, altarBaseY + L.altarH + 0.04 * S, L.altarZ);
    altarGroup.add(altarCap);

    const altarRecess = makeMesh('shrine_altar_recess', makeRecessedPanel(0.76 * S, 0.56 * S, 0.14 * S, 0.08 * S, 0.07 * S, 0.015 * S), matBasalt);
    altarRecess.position.set(0, altarBaseY + L.altarH * 0.52, L.altarZ + L.altarD * 0.5 + 0.02 * S);
    altarGroup.add(altarRecess);

    const matRunePlaque = makeCanvasDecal('mat_shrine_rune_plaque', (ctx2d, w, h) => {
        drawCivilizationMotif(ctx2d, w, h, 'arid_hieroglyph', { bgColor: '#1E222A', primaryColor: pal.brass, accentColor: glowHex });
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 10;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.22, 0, Math.PI * 2);
        ctx2d.stroke();
    }, {
        width: 512, height: 512, roughness: 0.34, metalness: 0.20,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.25, nightEmissive: glowHex, nightEmissiveIntensity: 1.35, nightUseAccent: true
    });
    mountSurfaceDecal('shrine_altar_rune_decal', altarRecess, matRunePlaque, [0.54 * S, 0.38 * S], {
        face: '+z', insideRecess: true, recessDepth: 0.065 * S, surfaceOffset: 0.008 * S, parent: altarGroup
    });

    const basinGeo = makeLatheProfile([
        [0, 0], [0.28 * S, 0], [0.40 * S, 0.12 * S], [0.44 * S, 0.22 * S],
        [0.34 * S, 0.24 * S], [0.24 * S, 0.14 * S], [0, 0.12 * S]
    ], 16);
    const altarBasin = markNamedPart(makeMesh('shrine_altar_basin', basinGeo, matIron));
    altarBasin.position.set(0, altarBaseY + L.altarH + 0.09 * S, L.altarZ);
    altarGroup.add(altarBasin);
    basinGeo.dispose();

    const altarCore = markNamedPart(makeMesh('shrine_altar_ember_core', new THREE.SphereGeometry(0.18 * S, 12, 10), matEmber, false));
    altarCore.scale.set(1.15, 0.72, 1.15);
    altarCore.position.set(0, altarBaseY + L.altarH + 0.24 * S, L.altarZ);
    altarGroup.add(altarCore);

    const asymmStele = markNamedPart(makeMesh('shrine_asymm_rune_stele', bakeConvexEdgeHighlight(makeRoundedBox(0.46 * S, 1.65 * S, 0.32 * S, 0.06 * S, 2, 2.4, 0.68)), matObsidian));
    placeOnPlinth(asymmStele, plinth, { xRatio: -0.78, zRatio: -0.36, margin: 0.22 * S, embed: 0.08 * S });
    asymmStele.rotation.set(0.06, 0.28, 0.10);
    baseGroup.add(asymmStele);

    const steleSlit = makeMesh('shrine_stele_ember_slit', makeRoundedBox(0.09 * S, 0.82 * S, 0.08 * S, 0.02 * S, 1, 2.5), matEmber, false);
    steleSlit.position.set(asymmStele.position.x + 0.06 * S, asymmStele.position.y + 0.06 * S, asymmStele.position.z + 0.13 * S);
    steleSlit.rotation.copy(asymmStele.rotation);
    baseGroup.add(steleSlit);

    const relicPad = makeMesh('shrine_asymm_relic_pad', makeRoundedBox(0.56 * S, 0.16 * S, 0.56 * S, 0.04 * S, 2, 2.5), matObsidian);
    placeOnPlinth(relicPad, plinth, { xRatio: 0.76, zRatio: 0.14, margin: 0.22 * S, embed: 0.04 * S });
    baseGroup.add(relicPad);

    const relicFangGeo = makeLatheProfile([[0, 0], [0.12 * S, 0.04 * S], [0.095 * S, 0.32 * S], [0.048 * S, 0.58 * S], [0, 0.72 * S]], 10);
    const relicFang = makeMesh('shrine_asymm_relic_fang', relicFangGeo, matBone);
    relicFang.position.set(relicPad.position.x, relicPad.position.y + 0.06 * S, relicPad.position.z);
    relicFang.rotation.set(0.24, -0.35, -0.18);
    baseGroup.add(relicFang);
    relicFangGeo.dispose();

    if (hasBraziersAndChains) {
        const pedGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.58 * S, 0.88 * S, 0.58 * S, 0.07 * S, 2, 2.45, 0.84));
        const bowlGeo = makeLatheProfile([
            [0, 0], [0.22 * S, 0.02 * S], [0.36 * S, 0.18 * S], [0.38 * S, 0.28 * S],
            [0.28 * S, 0.28 * S], [0.18 * S, 0.16 * S], [0, 0.14 * S]
        ], 14);
        const coalGeo = makeSmoothBlob(0.18 * S, { wSeg: 9, hSeg: 7, amp: 0.16, scaleX: 1.15, scaleY: 0.72, scaleZ: 1.15, seed: 9 });

        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const ped = markNamedPart(makeMesh(`shrine_brazier_pedestal_${tag}`, pedGeo, matBasalt));
            placeOnPlinth(ped, plinth, { xRatio: sgn * 0.74, zRatio: 0.64, margin: 0.24 * S, embed: 0.06 * S });
            baseGroup.add(ped);

            const bowl = makeMesh(`shrine_brazier_bowl_${tag}`, bowlGeo, matIron);
            bowl.position.set(ped.position.x, ped.position.y + 0.42 * S, ped.position.z);
            baseGroup.add(bowl);

            const coal = makeMesh(`shrine_brazier_coal_${tag}`, coalGeo, matEmber, false);
            coal.position.set(ped.position.x, ped.position.y + 0.60 * S, ped.position.z);
            baseGroup.add(coal);

            const hA = hornCollarAnchors[tag];
            const bA = [ped.position.x, ped.position.y + 0.36 * S, ped.position.z];
            const mid1 = [hA[0] * 0.68 + bA[0] * 0.32, hA[1] * 0.64 + bA[1] * 0.36 - 0.32 * S, hA[2] * 0.68 + bA[2] * 0.32];
            const mid2 = [hA[0] * 0.32 + bA[0] * 0.68, hA[1] * 0.36 + bA[1] * 0.64 - 0.28 * S, hA[2] * 0.32 + bA[2] * 0.68];
            const chain = markNamedPart(makeMesh(`shrine_ritual_chain_${tag}`, makeTaperedTube([hA, mid1, mid2, bA], 0.036 * S, 16, 8, { capEnds: true }), matIron));
            skullGroup.add(chain);
        }
        pedGeo.dispose(); bowlGeo.dispose(); coalGeo.dispose();

        const poleBaseX = L.plinthW * 0.39;
        const poleBaseZ = -L.plinthD * 0.34;
        const poleTopY = L.plinthH + 2.55 * S;
        makeStrutBetween('shrine_banner_pole', [poleBaseX, L.plinthH - 0.05 * S, poleBaseZ], [poleBaseX + 0.08 * S, poleTopY, poleBaseZ], 0.055 * S, matIron, { parent: baseGroup, embed: 0.04 * S });
        makeStrutBetween('shrine_banner_crossbar', [poleBaseX + 0.08 * S - 0.38 * S, poleTopY - 0.14 * S, poleBaseZ], [poleBaseX + 0.08 * S + 0.38 * S, poleTopY - 0.14 * S, poleBaseZ], 0.035 * S, matBrass, { parent: baseGroup, embed: 0.03 * S });

        const bannerGeo = makeSubdividedSheet(0.66 * S, 1.38 * S, 0.025 * S, {
            segX: 6, segY: 8, topWidthRatio: 1.0, bottomWidthRatio: 0.72, curveZ: 0.14 * S, pleatAmp: 0.035 * S, pleatCount: 2, centered: false
        });
        const bannerCloth = markNamedPart(makeMesh('shrine_ritual_banner', bannerGeo, matCloth));
        bannerCloth.position.set(poleBaseX + 0.08 * S, poleTopY - 0.16 * S, poleBaseZ + 0.04 * S);
        bannerCloth.receiveShadow = false;
        baseGroup.add(bannerCloth);
        bannerGeo.dispose();
    }

    addSocket('front_entry', animGroup, [0, 0, L.plinthD * 0.5 + 0.62 * S], [0, 0, 0], { accepts: ['character_npc'] });
    addSocket('roof_mount', animGroup, [0, L.skullY + 0.98 * S, L.skullZ - 0.10 * S], [0, 0, 0], { accepts: ['vfx_status', 'prop_small'] });
    addSocket('tabletop_center', animGroup, [0, altarBaseY + L.altarH + 0.34 * S, L.altarZ], [0, 0, 0], { accepts: ['pickup', 'prop_small', 'tome'] });

    addAutoCollider(baseGroup, { name: 'col_shrine_plinth', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider(skullGroup, { name: 'col_shrine_skull', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider(altarGroup, { name: 'col_shrine_altar', type: 'box', parentNode: animGroup, layer: 'architecture' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}