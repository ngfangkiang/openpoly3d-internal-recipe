// Asset: arena_monster_den | Pack: medieval_kingdom | OpenPoly3D V1.0 Recipe
// Blueprint: Chunky vinyl-chibi fortified arena monster den with sliding iron portcullis, recessed beast lair, braziers, trophy horns & skinned war banner.
// Rig: static_diorama + autonomous prismatic portcullis_pivot & skinned banner_1..3_bone chain.

export const meta = {
    id: 'arena_monster_den',
    name: 'Arena Monster Den',
    pack: 'medieval_kingdom',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 3.8, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['building_exterior', 'articulated_portcullis', 'night_braziers', 'equippable_sockets'],
    sceneTags: ['arena', 'monster', 'den', 'colosseum', 'fortress', 'medieval', 'fantasy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'colosseum_sandstone', options: ['colosseum_sandstone', 'obsidian_pit', 'iron_citadel'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        denWidth: { type: 'number', group: 'proportion', default: 4.8, min: 4.2, max: 5.4, step: 0.3 },
        hasTrophyHornsAndBanner: { type: 'boolean', group: 'structure', default: true },
        gateOpenRatio: { type: 'number', group: 'state', default: 0.25, min: 0.0, max: 1.0, step: 0.25 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Colosseum Beast Den',
            values: { colorway: 'colosseum_sandstone', accentColor: '', denWidth: 4.8, hasTrophyHornsAndBanner: true, gateOpenRatio: 0.25, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Holding Cell',
            values: { colorway: 'colosseum_sandstone', accentColor: '', denWidth: 4.2, hasTrophyHornsAndBanner: false, gateOpenRatio: 0.0, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Grand Iron Menagerie',
            values: { colorway: 'iron_citadel', accentColor: '', denWidth: 5.4, hasTrophyHornsAndBanner: true, gateOpenRatio: 0.5, nightMode: false, scale: 1.15 }
        },
        night_or_state: {
            label: 'Obsidian Night Pit',
            values: { colorway: 'obsidian_pit', accentColor: '#FF5A1F', denWidth: 4.8, hasTrophyHornsAndBanner: true, gateOpenRatio: 0.75, nightMode: true, scale: 1.05 }
        },
        alt_silhouette: {
            label: 'Wide Unadorned Vault',
            values: { colorway: 'iron_citadel', accentColor: '#FF9E2C', denWidth: 5.1, hasTrophyHornsAndBanner: false, gateOpenRatio: 1.0, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['arena_gladiator_pillar', 'arena_spiked_barricade', 'arena_beast_cage_cart', 'arena_champion_brazier'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
        makeLatheProfile, makeTaperedTube, makeSmoothBlob, makeSubdividedSheet, makeStrutBetween,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        inferWorldTerrainRoleProfile, mountPivotAtLocal, makeOffsetGroup, bindAutoSkinByAxis,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['colosseum_sandstone', 'obsidian_pit', 'iron_citadel'], 'colosseum_sandstone');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const denWidth = clamp(options.denWidth, 4.2, 5.4, 4.8);
    const hasTrophyHornsAndBanner = options.hasTrophyHornsAndBanner !== undefined ? Boolean(options.hasTrophyHornsAndBanner) : true;
    const gateOpenRatio = clamp(options.gateOpenRatio, 0.0, 1.0, 0.25);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, denWidth, hasTrophyHornsAndBanner, gateOpenRatio, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags,
        colorway
    });

    const PALETTES = {
        colosseum_sandstone: {
            stone: '#B8A286', stoneDark: '#7C6D5C', sand: '#D9BC8C', timber: '#6B4628',
            iron: '#393F48', brass: '#D4A24C', bone: '#EDE4D3', cloth: '#B8333D',
            ember: '#FF8C24', eye: '#FF3B30'
        },
        obsidian_pit: {
            stone: '#484C56', stoneDark: '#2E313A', sand: '#6E645C', timber: '#4C3322',
            iron: '#2C313A', brass: '#C48A3E', bone: '#DFD6C7', cloth: '#8E2942',
            ember: '#FF5A1F', eye: '#FF3B6B'
        },
        iron_citadel: {
            stone: '#7B8490', stoneDark: '#525A66', sand: '#B7AA96', timber: '#5C3C24',
            iron: '#343B44', brass: '#CFA049', bone: '#EAE3D6', cloth: '#2F5FA8',
            ember: '#FF9E2C', eye: '#FFB020'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.colosseum_sandstone;
    const glowHex = resolveHex(accentColor, pal.ember);
    const eyeHex = resolveHex(accentColor, pal.eye);

    const L = strictLayout({
        S,
        plinthW: (denWidth + 1.45) * S,
        plinthH: 0.28 * S,
        plinthD: 5.15 * S,
        wallW: denWidth * S,
        wallH: 2.85 * S,
        wallD: 3.45 * S,
        wallTaper: Math.min(0.92, roleProfile.wallTaper || 0.92),
        dadoH: 0.62 * S,
        portalW: Math.min(2.38, denWidth * 0.48) * S,
        portalH: 2.18 * S,
        portalD: 0.58 * S,
        recessD: 0.42 * S,
        gateSlideMax: 1.28 * S,
        corniceH: 0.24 * S,
        merlonH: 0.46 * S,
        hasTrophyHornsAndBanner,
        gateOpenRatio
    });

    const matStone = makeMat('mat_den_stone', 'stone_mineral', { color: pal.stone, roughness: 0.90, metalness: 0.02, microKind: 'stone' });
    const matStoneDark = makeMat('mat_den_stone_dark', 'stone_mineral', { color: pal.stoneDark, roughness: 0.88, metalness: 0.02, microKind: 'stone' });
    const matSand = makeMat('mat_den_sand', 'stone_mineral', { color: pal.sand, roughness: 0.92, metalness: 0.0 });
    const matTimber = makeMat('mat_den_timber', 'wood_natural', { color: pal.timber, roughness: 0.74, metalness: 0.03, microKind: 'wood' });
    const matIron = makeMat('mat_den_iron', 'metal_hardware', { color: pal.iron, roughness: 0.30, metalness: 0.56, hdrMetalness: 0.88, microKind: 'metal' });
    const matBrass = makeMat('mat_den_brass', 'metal_hardware', { color: pal.brass, roughness: 0.26, metalness: 0.58, hdrMetalness: 0.90 });
    const matBone = makeMat('mat_den_bone', 'organic_skin', { color: pal.bone, roughness: 0.58, metalness: 0.02, microKind: 'horn_bone' });
    const matCloth = makeMat('mat_den_cloth', 'cloth_accent', { color: pal.cloth, roughness: 0.78, metalness: 0.02, microKind: 'cloth_fold', side: THREE.DoubleSide });
    const matCaveDark = makeMat('mat_den_cave_dark', 'secondary_trim', { color: '#141218', roughness: 0.94, metalness: 0.0 });
    const matEmber = makeMat('mat_den_ember', 'emissive_core', {
        color: glowHex, roughness: 0.18, metalness: 0.04,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.38,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.38, nightEmissive: glowHex, nightEmissiveIntensity: 1.65, nightUseAccent: true
    });
    const matEyeGlow = makeMat('mat_den_eye_glow', 'emissive_core', {
        color: eyeHex, roughness: 0.10, metalness: 0.08,
        emissive: eyeHex, emissiveIntensity: nightMode ? 1.85 : 0.62,
        dayEmissive: eyeHex, dayEmissiveIntensity: 0.62, nightEmissive: eyeHex, nightEmissiveIntensity: 1.85, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.colosseum_sandstone;
        const g = rHex(applied.accentColor, p.ember);
        const e = rHex(applied.accentColor, p.eye);
        if (matByName.mat_den_stone) matByName.mat_den_stone.color.set(p.stone);
        if (matByName.mat_den_stone_dark) matByName.mat_den_stone_dark.color.set(p.stoneDark);
        if (matByName.mat_den_sand) matByName.mat_den_sand.color.set(p.sand);
        if (matByName.mat_den_timber) matByName.mat_den_timber.color.set(p.timber);
        if (matByName.mat_den_iron) matByName.mat_den_iron.color.set(p.iron);
        if (matByName.mat_den_brass) matByName.mat_den_brass.color.set(p.brass);
        if (matByName.mat_den_bone) matByName.mat_den_bone.color.set(p.bone);
        if (matByName.mat_den_cloth) matByName.mat_den_cloth.color.set(p.cloth);
        if (matByName.mat_den_ember) {
            matByName.mat_den_ember.color.set(g);
            setDayEmissive(matByName.mat_den_ember, g, 0.38);
            setNightEmissive(matByName.mat_den_ember, g, 1.65);
        }
        if (matByName.mat_den_eye_glow) {
            matByName.mat_den_eye_glow.color.set(e);
            setDayEmissive(matByName.mat_den_eye_glow, e, 0.62);
            setNightEmissive(matByName.mat_den_eye_glow, e, 1.85);
        }
    });

    // 1. Plinth & Arena Sand Forecourt
    const plinth = markNamedPart(makeMesh('den_plinth', makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.09 * S, 2, 2.4), matStoneDark));
    plinth.position.set(0, L.plinthH * 0.5, 0);
    animGroup.add(plinth);

    const sandPad = makeMesh('den_arena_sand', makeRoundedBox(L.plinthW - 0.36 * S, 0.06 * S, L.plinthD - 0.36 * S, 0.03 * S, 1, 2.5), matSand);
    sandPad.position.set(0, L.plinthH + 0.015 * S, 0);
    animGroup.add(sandPad);

    const wallBaseY = L.plinthH - 0.02 * S;
    const bastZ = -0.22 * S;

    // 2. Main Fortified Bastion & Corner Buttresses
    const bastion = markNamedPart(makeMesh('den_main_bastion', makeRoundedBox(L.wallW, L.wallH, L.wallD, 0.09 * S, 2, 2.45, L.wallTaper), matStone));
    bastion.position.set(0, wallBaseY + L.wallH * 0.5, bastZ);
    animGroup.add(bastion);

    const dado = makeMesh('den_stone_dado', makeRoundedBox(L.wallW + 0.14 * S, L.dadoH, L.wallD + 0.14 * S, 0.06 * S, 2, 2.5, 0.96), matStoneDark);
    dado.position.set(0, wallBaseY + L.dadoH * 0.5, bastZ);
    animGroup.add(dado);

    const buttressGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.54 * S, L.wallH * 0.94, 0.54 * S, 0.05 * S, 2, 2.5, 0.84));
    const buttressCapGeo = makeRoundedBox(0.62 * S, 0.16 * S, 0.62 * S, 0.04 * S, 1, 2.5);
    const bandGeo = makeRoundedBox(0.59 * S, 0.10 * S, 0.59 * S, 0.02 * S, 1, 2.6);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
            const bx = sx * (L.wallW * 0.48);
            const bz = bastZ + sz * (L.wallD * 0.48);
            const bt = makeMesh(`den_buttress_${tag}`, buttressGeo, matStoneDark);
            bt.position.set(bx, wallBaseY + L.wallH * 0.47, bz);
            const cap = makeMesh(`den_buttress_cap_${tag}`, buttressCapGeo, matStone);
            cap.position.set(bx, wallBaseY + L.wallH * 0.95, bz);
            const band = makeMesh(`den_buttress_band_${tag}`, bandGeo, matIron);
            band.position.set(bx, wallBaseY + L.wallH * 0.56, bz);
            animGroup.add(bt, cap, band);
        }
    }
    buttressGeo.dispose(); buttressCapGeo.dispose(); bandGeo.dispose();

    // 3. Projecting Fortified Gatehouse Alcove & Glowing Monster Eyes Inside
    const frontWallZ = bastZ + L.wallD * 0.5;
    const portalCenterZ = frontWallZ + 0.18 * S;
    const portalY = wallBaseY + L.portalH * 0.5;

    const gateAlcove = markNamedPart(makeMesh('den_gate_alcove', makeRecessedPanel(L.portalW, L.portalH, L.portalD, 0.24 * S, L.recessD, 0.03 * S), matStoneDark));
    gateAlcove.position.set(0, portalY, portalCenterZ);
    animGroup.add(gateAlcove);

    const recessBackZ = portalCenterZ + L.portalD * 0.5 - L.recessD;
    const caveBackdrop = makeMesh('den_cave_backdrop', makeRoundedBox(L.portalW - 0.50 * S, L.portalH - 0.48 * S, 0.06 * S, 0.01 * S, 1, 2.6), matCaveDark, false);
    caveBackdrop.position.set(0, portalY, recessBackZ + 0.025 * S);
    animGroup.add(caveBackdrop);

    const beastBrow = makeMesh('den_shadow_beast_brow', makeSmoothBlob(0.46 * S, { wSeg: 10, hSeg: 8, amp: 0.08, scaleX: 1.45, scaleY: 0.72, scaleZ: 0.55 }), matCaveDark, false);
    beastBrow.position.set(0, wallBaseY + 0.96 * S, recessBackZ + 0.09 * S);
    animGroup.add(beastBrow);

    const rEye = 0.075 * S;
    const eyeGeo = makeSmoothBlob(rEye, { wSeg: 8, hSeg: 6, amp: 0.04, scaleX: 1.35, scaleY: 0.68, scaleZ: 0.75 });
    for (const sx of [-1, 1]) {
        const eye = makeMesh(`den_monster_eye_${sx > 0 ? 'l' : 'r'}`, eyeGeo, matEyeGlow, false);
        eye.position.set(sx * 0.24 * S, wallBaseY + 0.98 * S, recessBackZ + 0.21 * S);
        eye.rotation.z = sx * -0.22;
        animGroup.add(eye);
    }
    eyeGeo.dispose();

    const thresholdStep = makeMesh('den_threshold_step', makeRoundedBox(L.portalW + 0.28 * S, 0.11 * S, 0.56 * S, 0.03 * S, 1, 2.5), matStone);
    thresholdStep.position.set(0, L.plinthH + 0.045 * S, portalCenterZ + L.portalD * 0.5 + 0.14 * S);
    animGroup.add(thresholdStep);

    const lintelBeam = markNamedPart(makeMesh('den_gate_lintel', bakeConvexEdgeHighlight(makeRoundedBox(L.portalW + 0.42 * S, 0.42 * S, L.portalD + 0.14 * S, 0.04 * S, 2, 2.45)), matStone));
    lintelBeam.position.set(0, wallBaseY + L.portalH + 0.18 * S, portalCenterZ + 0.02 * S);
    animGroup.add(lintelBeam);

    // 4. Articulated Sliding Iron Portcullis (Prismatic Slide Pivot + Offset Sink)
    const gateZ = portalCenterZ + L.portalD * 0.5 - 0.10 * S;
    const gateW = L.portalW - 0.52 * S;
    const gateH = L.portalH - 0.34 * S;
    const portcullisPivot = mountPivotAtLocal('portcullis_pivot', animGroup, [0, wallBaseY + 0.06 * S, gateZ], {
        role: 'portcullis_gate',
        kind: 'prismatic_slide',
        axes: ['y'],
        slideAxis: [0, 1, 0],
        limitsMeters: { y: [0, L.gateSlideMax] },
        defaultOpenRatio: L.gateOpenRatio
    });
    const portcullisOffset = makeOffsetGroup(portcullisPivot, 'portcullis_offset', {
        rot: [0, 0, 0],
        pos: [0, L.gateOpenRatio * L.gateSlideMax, 0]
    });

    const crossbarGeo = bakeConvexEdgeHighlight(makeRoundedBox(gateW, 0.11 * S, 0.09 * S, 0.02 * S, 1, 2.6));
    for (const [ci, cy] of [[1, 0.26 * S], [2, gateH * 0.54], [3, gateH - 0.08 * S]]) {
        const cb = makeMesh(`portcullis_crossbar_${ci}`, crossbarGeo, matIron);
        cb.position.set(0, cy, 0);
        portcullisOffset.add(cb);
    }
    crossbarGeo.dispose();

    const rBar = 0.036 * S;
    const barGeo = makeRoundedBox(rBar * 2, gateH - 0.12 * S, rBar * 2, 0.012 * S, 1, 2.6);
    const spikeGeo = makeLatheProfile([[0, 0], [rBar * 1.15, 0.16 * S], [rBar * 0.9, 0.22 * S], [0, 0.22 * S]], 8);
    const barCount = 5;
    for (let i = 0; i < barCount; i++) {
        const bx = -gateW * 0.42 + (i / (barCount - 1)) * (gateW * 0.84);
        const bar = makeMesh(`portcullis_bar_${i + 1}`, barGeo, matIron);
        bar.position.set(bx, gateH * 0.5 + 0.06 * S, 0);
        const spk = makeMesh(`portcullis_spike_${i + 1}`, spikeGeo, matIron);
        spk.position.set(bx, 0.02 * S, 0);
        portcullisOffset.add(bar, spk);
    }
    barGeo.dispose(); spikeGeo.dispose();

    // 5. Roof Cornice, Recessed Deck, Battlement Merlons & Winch Housing
    const roofY = wallBaseY + L.wallH;
    const topWallW = L.wallW * L.wallTaper;
    const topWallD = L.wallD * L.wallTaper;

    const cornice = markNamedPart(makeMesh('den_roof_cornice', makeRoundedBox(topWallW + 0.34 * S, L.corniceH, topWallD + 0.34 * S, 0.05 * S, 2, 2.45), matStoneDark));
    cornice.position.set(0, roofY + L.corniceH * 0.5 - 0.02 * S, bastZ);
    animGroup.add(cornice);

    const deckY = roofY + L.corniceH - 0.02 * S;
    const roofDeck = makeMesh('den_roof_deck', makeRoundedBox(topWallW - 0.12 * S, 0.08 * S, topWallD - 0.12 * S, 0.02 * S, 1, 2.5), matStone);
    roofDeck.position.set(0, deckY + 0.02 * S, bastZ);
    animGroup.add(roofDeck);

    const merlonW = 0.66 * S;
    const merlonD = 0.34 * S;
    const merlonGeo = bakeConvexEdgeHighlight(makeRoundedBox(merlonW, L.merlonH, merlonD, 0.04 * S, 1, 2.5, 0.92));
    const edgeX = topWallW * 0.5 + 0.02 * S;
    const edgeZ = topWallD * 0.5 + 0.02 * S;
    const merlonSpecs = [
        ['f_l', topWallW * 0.34, bastZ + edgeZ, 0],
        ['f_r', -topWallW * 0.34, bastZ + edgeZ, 0],
        ['b_l', topWallW * 0.34, bastZ - edgeZ, 0],
        ['b_c', 0, bastZ - edgeZ, 0],
        ['b_r', -topWallW * 0.34, bastZ - edgeZ, 0],
        ['s_l1', edgeX, bastZ + topWallD * 0.22, Math.PI * 0.5],
        ['s_l2', edgeX, bastZ - topWallD * 0.22, Math.PI * 0.5],
        ['s_r1', -edgeX, bastZ + topWallD * 0.22, Math.PI * 0.5],
        ['s_r2', -edgeX, bastZ - topWallD * 0.22, Math.PI * 0.5]
    ];
    for (const [mTag, mx, mz, ry] of merlonSpecs) {
        const m = makeMesh(`den_merlon_${mTag}`, merlonGeo, matStone);
        m.position.set(mx, deckY + L.merlonH * 0.5 - 0.02 * S, mz);
        m.rotation.y = ry;
        animGroup.add(m);
    }
    merlonGeo.dispose();

    const winchHouse = markNamedPart(makeMesh('den_winch_house', makeRoundedBox(L.portalW * 0.78, 0.78 * S, 0.92 * S, 0.05 * S, 2, 2.45, 0.90), matStoneDark));
    winchHouse.position.set(0, deckY + 0.37 * S, bastZ + topWallD * 0.34);
    animGroup.add(winchHouse);

    const winchCap = makeMesh('den_winch_cap', makeRoundedBox(L.portalW * 0.86, 0.14 * S, 1.04 * S, 0.04 * S, 1, 2.5), matStone);
    winchCap.position.set(0, deckY + 0.79 * S, bastZ + topWallD * 0.34);
    animGroup.add(winchCap);

    const rDrum = 0.14 * S;
    const drumGeo = makeLatheProfile([[0, -0.46 * S], [rDrum, -0.46 * S], [rDrum, 0.46 * S], [0, 0.46 * S]], 12);
    const winchDrum = makeMesh('den_winch_drum', drumGeo, matTimber);
    winchDrum.rotation.z = Math.PI * 0.5;
    winchDrum.position.set(0, deckY + 0.38 * S, bastZ + topWallD * 0.34 - 0.52 * S);
    animGroup.add(winchDrum);
    for (const sx of [-1, 1]) {
        makeStrutBetween(`winch_bracket_${sx > 0 ? 'l' : 'r'}`, [sx * 0.44 * S, deckY + 0.38 * S, bastZ + topWallD * 0.34 - 0.16 * S], [sx * 0.44 * S, deckY + 0.38 * S, bastZ + topWallD * 0.34 - 0.56 * S], 0.04 * S, matIron, { parent: animGroup, embed: 0.02 * S });
    }
    drumGeo.dispose();

    // 6. Side Barred Vents & Rear Feeding Hatch (Back-3/4 Polish)
    const ventY = wallBaseY + 1.82 * S;
    const taperAtVent = 1 - (1 - L.wallTaper) * ((ventY - wallBaseY) / L.wallH);
    const sideSlope = Math.atan2(L.wallW * 0.5 * (1 - L.wallTaper), L.wallH);
    const ventFrameGeo = makeRecessedPanel(0.22 * S, 0.86 * S, 1.12 * S, 0.11 * S, 0.14 * S, 0.02 * S, { upAxis: '+x' });
    const ventBarGeo = makeRoundedBox(0.036 * S, 0.64 * S, 0.036 * S, 0.01 * S, 1, 2.6);
    for (const sx of [-1, 1]) {
        const vx = sx * (L.wallW * 0.5 * taperAtVent + 0.07 * S);
        const vf = makeMesh(`den_side_vent_${sx > 0 ? 'l' : 'r'}`, ventFrameGeo, matStoneDark);
        vf.position.set(vx, ventY, bastZ);
        vf.rotation.y = sx > 0 ? 0 : Math.PI;
        vf.rotation.z = sx * sideSlope;
        animGroup.add(vf);
        for (const dz of [-0.26 * S, 0, 0.26 * S]) {
            const vb = makeMesh(`den_vent_bar_${sx > 0 ? 'l' : 'r'}_${dz === 0 ? 'c' : dz > 0 ? 'f' : 'b'}`, ventBarGeo, matIron);
            vb.position.set(vx + sx * 0.03 * S, ventY, bastZ + dz);
            animGroup.add(vb);
        }
    }
    ventFrameGeo.dispose(); ventBarGeo.dispose();

    const hatchY = wallBaseY + 1.24 * S;
    const taperAtHatch = 1 - (1 - L.wallTaper) * ((hatchY - wallBaseY) / L.wallH);
    const backWallZ = bastZ - L.wallD * 0.5 * taperAtHatch;
    const rearHatch = markNamedPart(makeMesh('den_rear_hatch', makeRecessedPanel(1.36 * S, 1.28 * S, 0.24 * S, 0.12 * S, 0.14 * S, 0.02 * S, { upAxis: '-z' }), matTimber));
    rearHatch.position.set(0, hatchY, backWallZ - 0.08 * S);
    animGroup.add(rearHatch);

    const strapGeo = makeRoundedBox(1.22 * S, 0.10 * S, 0.05 * S, 0.015 * S, 1, 2.6);
    for (const [si, dy] of [[1, 0.34 * S], [2, -0.34 * S]]) {
        const st = makeMesh(`den_rear_strap_${si}`, strapGeo, matIron);
        st.position.set(0, hatchY + dy, backWallZ - 0.18 * S);
        animGroup.add(st);
    }
    strapGeo.dispose();

    // 7. Flanking Arena Fire Braziers (Clamped Strictly Inside Plinth)
    const brazX = Math.min(L.plinthW * 0.5 - 0.48 * S, L.portalW * 0.5 + 0.72 * S);
    const brazZ = Math.min(L.plinthD * 0.5 - 0.48 * S, portalCenterZ + L.portalD * 0.5 + 0.28 * S);
    const pedGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.56 * S, 0.76 * S, 0.56 * S, 0.05 * S, 2, 2.45, 0.84));
    const bowlGeo = makeLatheProfile([
        [0, 0], [0.16 * S, 0], [0.22 * S, 0.08 * S], [0.38 * S, 0.28 * S],
        [0.42 * S, 0.36 * S], [0.34 * S, 0.36 * S], [0.26 * S, 0.18 * S], [0, 0.16 * S]
    ], 12);
    const emberGeo = makeSmoothBlob(0.24 * S, { wSeg: 10, hSeg: 8, amp: 0.14, scaleX: 1.12, scaleY: 0.62, scaleZ: 1.12 });
    const flameGeo = makeSmoothBlob(0.16 * S, { wSeg: 8, hSeg: 8, amp: 0.18, scaleX: 0.82, scaleY: 1.48, scaleZ: 0.82 });
    for (const sx of [-1, 1]) {
        const side = sx > 0 ? 'l' : 'r';
        const ped = markNamedPart(makeMesh(`den_brazier_ped_${side}`, pedGeo, matStoneDark));
        ped.position.set(sx * brazX, L.plinthH + 0.36 * S, brazZ);
        const bowl = makeMesh(`den_brazier_bowl_${side}`, bowlGeo, matIron);
        bowl.position.set(sx * brazX, L.plinthH + 0.72 * S, brazZ);
        const ember = makeMesh(`den_brazier_ember_${side}`, emberGeo, matEmber, false);
        ember.position.set(sx * brazX, L.plinthH + 0.96 * S, brazZ);
        const flame = makeMesh(`den_brazier_flame_${side}`, flameGeo, matEmber, false);
        flame.position.set(sx * brazX, L.plinthH + 1.14 * S, brazZ);
        animGroup.add(ped, bowl, ember, flame);
    }
    pedGeo.dispose(); bowlGeo.dispose(); emberGeo.dispose(); flameGeo.dispose();

    // 8. 512px Civilization Motif Decals (Front Keystone Plaque + Rear Warning Plate)
    const crestPlaque = makeMesh('den_lintel_plaque', makeRoundedBox(0.68 * S, 0.56 * S, 0.12 * S, 0.03 * S, 1, 2.5), matStoneDark);
    crestPlaque.position.set(0, wallBaseY + L.portalH + 0.18 * S, portalCenterZ + L.portalD * 0.5 + 0.08 * S);
    animGroup.add(crestPlaque);

    const crestMat = makeCanvasDecal('mat_den_crest_decal', (ctx2d, w, h) => {
        drawCivilizationMotif(ctx2d, w, h, 'medieval_heraldry', { bgColor: pal.stoneDark, primaryColor: pal.brass, accentColor: pal.cloth });
        ctx2d.fillStyle = '#FFF6E5';
        ctx2d.font = 'bold 54px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('DEN IV', w * 0.5, h * 0.86, w * 0.72);
    }, { width: 512, height: 512, roughness: 0.42, metalness: 0.20 });
    mountSurfaceDecal('den_crest_decal', crestPlaque, crestMat, [0.54 * S, 0.44 * S], { face: '+z', surfaceOffset: 0.012 * S, parent: animGroup });

    const rearWarnMat = makeCanvasDecal('mat_den_rear_warn', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#2B2420';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.brass;
        ctx2d.lineWidth = 22;
        ctx2d.strokeRect(20, 20, w - 40, h - 40);
        ctx2d.fillStyle = pal.ember;
        ctx2d.font = 'bold 82px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('BEAST', w * 0.5, h * 0.46, w * 0.78);
        ctx2d.fillStyle = '#EDE4D3';
        ctx2d.font = 'bold 56px sans-serif';
        ctx2d.fillText('FEEDING', w * 0.5, h * 0.74, w * 0.78);
    }, { width: 512, height: 512, roughness: 0.48, metalness: 0.14 });
    mountSurfaceDecal('den_rear_warn_decal', rearHatch, rearWarnMat, [0.84 * S, 0.46 * S], { face: '-z', insideRecess: true, surfaceOffset: 0.012 * S, parent: animGroup });

    // 9. Scatter Arena Rocks on Plinth (Clamped)
    const rockGeo = makeSmoothBlob(0.18 * S, { wSeg: 8, hSeg: 6, amp: 0.22, scaleX: 1.3, scaleY: 0.65, scaleZ: 1.05 });
    const rockSpots = [
        [L.wallW * 0.48, bastZ - L.wallD * 0.56],
        [-L.wallW * 0.46, bastZ - L.wallD * 0.54],
        [brazX - 0.52 * S, brazZ - 0.12 * S]
    ];
    for (const [ri, [rx, rz]] of rockSpots.entries()) {
        const clampedX = clamp(rx, -(L.plinthW * 0.5 - 0.34 * S), L.plinthW * 0.5 - 0.34 * S, 0);
        const clampedZ = clamp(rz, -(L.plinthD * 0.5 - 0.34 * S), L.plinthD * 0.5 - 0.34 * S, 0);
        const rk = makeMesh(`den_scatter_rock_${ri + 1}`, rockGeo, matStoneDark);
        rk.position.set(clampedX, L.plinthH + 0.06 * S, clampedZ);
        rk.rotation.y = (rand() - 0.5) * 2.2;
        animGroup.add(rk);
    }
    rockGeo.dispose();

    // 10. Structure Knob: Hero Trophy Horns, Skinned War Banner (+X) & Tether Barricade (-X)
    if (L.hasTrophyHornsAndBanner) {
        const skullY = wallBaseY + L.portalH + 0.56 * S;
        const skullZ = portalCenterZ + L.portalD * 0.5 - 0.02 * S;
        const skull = markNamedPart(makeMesh('den_trophy_skull', makeSmoothBlob(0.32 * S, { wSeg: 10, hSeg: 8, amp: 0.12, scaleX: 1.25, scaleY: 0.88, scaleZ: 0.86 }), matBone));
        skull.position.set(0, skullY, skullZ);
        animGroup.add(skull);

        const browGeo = makeBeveledExtrude([[-0.34 * S, 0], [0, 0.24 * S], [0.34 * S, 0], [0.24 * S, -0.18 * S], [-0.24 * S, -0.18 * S]], 0.16 * S, 0.025 * S, { cornerRadius: 0.04 * S });
        const skullBrow = makeMesh('den_trophy_brow', browGeo, matBone);
        skullBrow.position.set(0, skullY - 0.04 * S, skullZ + 0.12 * S);
        animGroup.add(skullBrow);
        browGeo.dispose();

        for (const sx of [-1, 1]) {
            const hornPts = [
                [sx * 0.18 * S, skullY + 0.04 * S, skullZ - 0.06 * S],
                [sx * 0.62 * S, skullY + 0.22 * S, skullZ + 0.16 * S],
                [sx * 0.98 * S, skullY + 0.56 * S, skullZ + 0.34 * S],
                [sx * 0.88 * S, skullY + 0.94 * S, skullZ + 0.24 * S]
            ];
            const hornGeo = makeTaperedTube(hornPts, [0.115 * S, 0.092 * S, 0.056 * S, 0.016 * S], 14, 10);
            const horn = markNamedPart(makeMesh(`den_trophy_horn_${sx > 0 ? 'l' : 'r'}`, hornGeo, matBone));
            animGroup.add(horn);
        }

        // Asymmetric War Banner on Left Parapet (+X) with Skinned Cloth Chain
        const poleX = topWallW * 0.44;
        const poleZ = bastZ + topWallD * 0.36;
        const poleTopY = deckY + 2.38 * S;
        makeStrutBetween('den_banner_pole', [poleX, deckY - 0.06 * S, poleZ], [poleX, poleTopY, poleZ], 0.042 * S, matIron, { parent: animGroup, embed: 0.04 * S });
        makeStrutBetween('den_banner_crossbar', [poleX - 0.06 * S, poleTopY - 0.16 * S, poleZ], [poleX + 0.88 * S, poleTopY - 0.16 * S, poleZ], 0.028 * S, matIron, { parent: animGroup, embed: 0.02 * S });

        const finialGeo = makeLatheProfile([[0, 0], [0.075 * S, 0.06 * S], [0.055 * S, 0.16 * S], [0, 0.28 * S]], 10);
        const finial = makeMesh('den_banner_finial', finialGeo, matBrass);
        finial.position.set(poleX, poleTopY - 0.02 * S, poleZ);
        animGroup.add(finial);
        finialGeo.dispose();

        const bannerPivot = mountPivotAtLocal('banner_pivot', animGroup, [poleX + 0.44 * S, poleTopY - 0.18 * S, poleZ], {
            role: 'cloth_banner',
            kind: 'rigid_pivot',
            order: 'XYZ',
            axes: ['x', 'z'],
            limitsDeg: { x: [-25, 25], z: [-15, 15] }
        });
        const bannerGeo = makeSubdividedSheet(0.76 * S, 1.48 * S, 0.024 * S, {
            segX: 6, segY: 10, topWidthRatio: 1.0, bottomWidthRatio: 0.72,
            curveZ: 0.10 * S, wrapCurvX: 0.45, pleatAmp: 0.026 * S, pleatCount: 3, centered: false
        });
        const bannerRig = bindAutoSkinByAxis('den_war_banner', bannerGeo, matCloth, {
            boneCount: 3, bonePrefix: 'banner', axis: 'y', invert: true, pinRoot: true, parent: bannerPivot
        });
        if (bannerRig && bannerRig.mesh) {
            bannerRig.mesh.receiveShadow = false;
            markNamedPart(bannerRig.mesh);
        }

        // Asymmetric Right Flank (-X) Spiked Timber Barricade & Heavy Iron Tether Chain
        const rackX = -(L.wallW * 0.5 + 0.32 * S);
        const clampedRackX = Math.max(-(L.plinthW * 0.5 - 0.30 * S), rackX);
        makeStrutBetween('den_rack_post_f', [clampedRackX, L.plinthH - 0.02 * S, bastZ + 0.52 * S], [clampedRackX, L.plinthH + 1.05 * S, bastZ + 0.48 * S], 0.065 * S, matTimber, { parent: animGroup, embed: 0.03 * S });
        makeStrutBetween('den_rack_post_b', [clampedRackX, L.plinthH - 0.02 * S, bastZ - 0.52 * S], [clampedRackX, L.plinthH + 1.05 * S, bastZ - 0.48 * S], 0.065 * S, matTimber, { parent: animGroup, embed: 0.03 * S });
        makeStrutBetween('den_rack_rail', [clampedRackX, L.plinthH + 0.86 * S, bastZ - 0.58 * S], [clampedRackX, L.plinthH + 0.86 * S, bastZ + 0.58 * S], 0.052 * S, matTimber, { parent: animGroup, embed: 0.02 * S });

        const chainPts = [
            [-(L.wallW * 0.48), wallBaseY + 1.08 * S, bastZ + 0.14 * S],
            [clampedRackX + 0.08 * S, wallBaseY + 0.62 * S, bastZ + 0.08 * S],
            [clampedRackX, wallBaseY + 0.82 * S, bastZ - 0.04 * S]
        ];
        const tetherChain = makeMesh('den_tether_chain', makeTaperedTube(chainPts, 0.032 * S, 12, 8), matIron);
        animGroup.add(tetherChain);

        const shackle = makeMesh('den_iron_shackle', makeRoundedBox(0.18 * S, 0.22 * S, 0.18 * S, 0.04 * S, 1, 2.5), matBrass);
        shackle.position.set(clampedRackX, L.plinthH + 0.86 * S, bastZ - 0.04 * S);
        animGroup.add(shackle);
    }

    // 11. Mandatory Sockets & Analytical Colliders
    addSocket('front_entry', animGroup, [0, L.plinthH + 0.10 * S, portalCenterZ + L.portalD * 0.5 + 0.34 * S], [0, 0, 0], { accepts: ['vfx_status', 'prop_small'] });
    addSocket('roof_mount', animGroup, [0, deckY + 0.86 * S, bastZ + topWallD * 0.34], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('vfx_emitter', animGroup, [0, wallBaseY + 1.02 * S, portalCenterZ + L.portalD * 0.5 + 0.08 * S], [0, 0, 0], { accepts: ['vfx_breath', 'vfx_status'] });

    addAutoCollider(plinth, { name: 'col_den_plinth', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider([bastion, cornice, winchHouse], { name: 'col_den_bastion', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider([gateAlcove, lintelBeam], { name: 'col_den_gatehouse', type: 'box', parentNode: animGroup, layer: 'architecture' });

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