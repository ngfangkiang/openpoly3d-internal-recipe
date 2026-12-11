// Asset: minion_spawning_pit | Pack: rts_base | OpenPoly3D V1.0 Recipe
export const meta = {
    id: 'minion_spawning_pit',
    name: 'Minion Spawning Pit',
    pack: 'rts_base',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 2.6, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['spawner_structure', 'night_glow', 'equippable_sockets', 'hinged_grate'],
    sceneTags: ['spawner', 'minion', 'pit', 'dungeon', 'rts', 'fantasy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'obsidian_fel', options: ['obsidian_fel', 'blood_iron', 'arcane_amethyst'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        pitWidth: { type: 'number', group: 'proportion', default: 3.4, min: 2.8, max: 4.2, step: 0.2 },
        pylonCount: { type: 'number', group: 'structure', default: 4, min: 2, max: 4, step: 2 },
        hasIronGrate: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Obsidian Fel Pit', values: { colorway: 'obsidian_fel', accentColor: '', pitWidth: 3.4, pylonCount: 4, hasIronGrate: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Lesser Imp Hatchery', values: { colorway: 'obsidian_fel', accentColor: '', pitWidth: 2.8, pylonCount: 2, hasIronGrate: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Grand Hellforge Pit', values: { colorway: 'blood_iron', accentColor: '', pitWidth: 4.2, pylonCount: 4, hasIronGrate: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Awakened Arcane Rift', values: { colorway: 'arcane_amethyst', accentColor: '#FF3B6B', pitWidth: 3.6, pylonCount: 4, hasIronGrate: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Twin-Pylon War Pit', values: { colorway: 'blood_iron', accentColor: '#FF9E2C', pitWidth: 3.8, pylonCount: 2, hasIronGrate: true, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['goblin_siege_barracks', 'dark_crystal_obelisk', 'iron_cage_totem', 'obsidian_rally_banner'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, rand, strictLayout, inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
        makeLatheProfile, makeTaperedTube, makeSmoothBlob, makeSubdividedSheet,
        makeErodedVortexGeo, makeFaceted, makeStrutBetween, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        mountPivotAtLocal, makeOffsetGroup, registerStyleUpdater, registerMaterialEffect,
        markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['obsidian_fel', 'blood_iron', 'arcane_amethyst'], 'obsidian_fel');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const pitWidth = clamp(options.pitWidth, 2.8, 4.2, 3.4);
    const pylonCount = clampInt(options.pylonCount, 2, 4, 4) >= 3 ? 4 : 2;
    const hasIronGrate = options.hasIronGrate !== undefined ? Boolean(options.hasIronGrate) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, pitWidth, pylonCount, hasIronGrate, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        obsidian_fel: { stone: '#58606E', trim: '#3D434F', iron: '#343A44', brass: '#C99A49', cloth: '#2B6E52', glow: '#00E5FF', ember: '#3BF59C' },
        blood_iron: { stone: '#5E5558', trim: '#3F363A', iron: '#363238', brass: '#D49A42', cloth: '#9E2A3B', glow: '#FF9E2C', ember: '#FF5A2C' },
        arcane_amethyst: { stone: '#5B5970', trim: '#3C3952', iron: '#353848', brass: '#D1A654', cloth: '#5F3582', glow: '#FF3B6B', ember: '#B55CFF' }
    };
    const pal = PALETTES[colorway] || PALETTES.obsidian_fel;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        pylonCount,
        hasIronGrate,
        plinthW: (pitWidth + 1.15) * S,
        plinthH: 0.26 * S,
        plinthD: (pitWidth + 1.05) * S,
        curbW: pitWidth * S,
        curbH: 0.62 * S,
        curbD: (pitWidth * 0.94) * S,
        curbBorder: 0.34 * S,
        pitDepth: 0.46 * S,
        pylonW: 0.44 * S,
        pylonH: 2.15 * S,
        rRing: (pitWidth * 0.34) * S,
        rCore: 0.22 * S,
        rSealDisc: (pitWidth * 0.28) * S,
        rBrazier: 0.24 * S,
        rPole: 0.042 * S,
        rBar: 0.032 * S
    });

    const smooth = clamp(roleProfile.smoothness, 2.25, 2.55, 2.42);
    const matStone = makeMat('mat_pit_stone', 'stone_mineral', { color: pal.stone, roughness: 0.88, metalness: 0.03, weathering: 'subtle' });
    const matDarkStone = makeMat('mat_pit_trim_stone', 'secondary_trim', { color: pal.trim, roughness: 0.84, metalness: 0.05, weathering: 'subtle' });
    const matIron = makeMat('mat_pit_iron', 'metal_hardware', { color: pal.iron, roughness: 0.30, metalness: 0.56, hdrMetalness: 0.88 });
    const matBrass = makeMat('mat_pit_brass', 'metal_hardware', { color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.90 });
    const matCloth = makeMat('mat_pit_banner_cloth', 'cloth_accent', { color: pal.cloth, roughness: 0.78, metalness: 0.02, microKind: 'cloth_fold' });
    const matGlow = makeMat('mat_pit_core_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.12,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.45,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.45,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });
    const matEmber = makeMat('mat_pit_ember', 'emissive_core', {
        color: pal.ember, roughness: 0.22, metalness: 0.08,
        emissive: pal.ember, emissiveIntensity: nightMode ? 1.35 : 0.38,
        dayEmissive: pal.ember, dayEmissiveIntensity: 0.38,
        nightEmissive: pal.ember, nightEmissiveIntensity: 1.35, nightUseAccent: true
    });

    registerMaterialEffect(matGlow, { pulseHz: 0.85, pulseAmpRange: [0.85, 1.25] });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.obsidian_fel;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_pit_stone) matByName.mat_pit_stone.color.set(p.stone);
        if (matByName.mat_pit_trim_stone) matByName.mat_pit_trim_stone.color.set(p.trim);
        if (matByName.mat_pit_iron) matByName.mat_pit_iron.color.set(p.iron);
        if (matByName.mat_pit_brass) matByName.mat_pit_brass.color.set(p.brass);
        if (matByName.mat_pit_banner_cloth) matByName.mat_pit_banner_cloth.color.set(p.cloth);
        if (matByName.mat_pit_core_glow) {
            matByName.mat_pit_core_glow.color.set(g);
            setDayEmissive(matByName.mat_pit_core_glow, g, 0.45);
            setNightEmissive(matByName.mat_pit_core_glow, g, 1.55);
        }
        if (matByName.mat_pit_ember) {
            matByName.mat_pit_ember.color.set(p.ember);
            setDayEmissive(matByName.mat_pit_ember, p.ember, 0.38);
            setNightEmissive(matByName.mat_pit_ember, p.ember, 1.35);
        }
    });

    // 1. Primary Plinth & Hollow Summoning Pit Curb
    const plinth = markNamedPart(makeMesh('pit_plinth_base', makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.09 * S, 2, smooth, 0.96), matStone));
    plinth.position.set(0, L.plinthH * 0.5, 0);
    animGroup.add(plinth);

    const curbBaseY = L.plinthH - 0.02 * S;
    const pitCurb = markNamedPart(makeMesh('pit_curb_wall', makeRecessedPanel(L.curbW, L.curbH, L.curbD, L.curbBorder, L.pitDepth, 0.045 * S, { upAxis: '+y' }), matStone));
    pitCurb.position.set(0, curbBaseY + L.curbH * 0.5, 0);
    animGroup.add(pitCurb);

    const curbTopY = curbBaseY + L.curbH;
    const pitFloorY = curbTopY - L.pitDepth;

    // Stepped stone collar skirting around curb base (non-coplanar, +0.08*S wider)
    const skirtMesh = makeMesh('pit_curb_skirt', makeRoundedBox(L.curbW + 0.14 * S, 0.18 * S, L.curbD + 0.14 * S, 0.04 * S, 2, smooth), matDarkStone);
    skirtMesh.position.set(0, curbBaseY + 0.09 * S, 0);
    animGroup.add(skirtMesh);

    // Iron rim bumper bands on all 4 outer sides of the pit curb (stepped proud)
    const bandGeoX = bakeConvexEdgeHighlight(makeRoundedBox(L.curbW - 0.16 * S, 0.09 * S, 0.06 * S, 0.018 * S, 1, 2.5));
    const bandGeoZ = bakeConvexEdgeHighlight(makeRoundedBox(0.06 * S, 0.09 * S, L.curbD - 0.16 * S, 0.018 * S, 1, 2.5));
    for (const sz of [-1, 1]) {
        const b = makeMesh(`curb_iron_band_${sz > 0 ? 'f' : 'b'}`, bandGeoX, matIron);
        b.position.set(0, curbTopY - 0.10 * S, sz * (L.curbD * 0.5 + 0.02 * S));
        animGroup.add(b);
    }
    for (const sx of [-1, 1]) {
        const b = makeMesh(`curb_iron_band_${sx > 0 ? 'l' : 'r'}`, bandGeoZ, matIron);
        b.position.set(sx * (L.curbW * 0.5 + 0.02 * S), curbTopY - 0.10 * S, 0);
        animGroup.add(b);
    }
    bandGeoX.dispose(); bandGeoZ.dispose();

    // 2. Interior Summoning Seal Disc, Circular Rune Decal & Rising Vortex Funnel
    const sealDiscGeo = makeLatheProfile([
        [0, 0], [L.rSealDisc, 0], [L.rSealDisc * 0.96, 0.06 * S], [0, 0.06 * S]
    ], 24, null, 40);
    const sealDisc = markNamedPart(makeMesh('pit_seal_disc', sealDiscGeo, matDarkStone));
    sealDisc.position.set(0, pitFloorY - 0.01 * S, 0);
    animGroup.add(sealDisc);

    const runeDecalMat = makeCanvasDecal('mat_pit_rune_circle', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#1B1F2A';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 14;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.43, 0, Math.PI * 2);
        ctx2d.stroke();
        ctx2d.lineWidth = 8;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.30, 0, Math.PI * 2);
        ctx2d.stroke();
        for (let k = 0; k < 6; k++) {
            const a = (k / 6) * Math.PI * 2;
            const aNext = ((k + 2) / 6) * Math.PI * 2;
            ctx2d.beginPath();
            ctx2d.moveTo(w * 0.5 + Math.cos(a) * w * 0.41, h * 0.5 + Math.sin(a) * h * 0.41);
            ctx2d.lineTo(w * 0.5 + Math.cos(aNext) * w * 0.41, h * 0.5 + Math.sin(aNext) * h * 0.41);
            ctx2d.stroke();
        }
        ctx2d.fillStyle = glowHex;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.09, 0, Math.PI * 2);
        ctx2d.fill();
    }, {
        width: 512, height: 512, clipCircle: true, roughness: 0.25, metalness: 0.15,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.35,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.35, nightUseAccent: true
    });
    const sealDia = L.rSealDisc * 1.82;
    mountSurfaceDecal('pit_floor_sigil', sealDisc, runeDecalMat, [sealDia, sealDia], {
        face: '+y', shape: 'circle', surfaceOffset: 0.006 * S, parent: animGroup
    });

    const vortexGeo = makeErodedVortexGeo(L.rSealDisc * 0.58, L.rSealDisc * 0.92, 0.34 * S, {
        radialSeg: 18, heightSeg: 6, twistTurns: 0.65, waistPinch: 0.72
    });
    const vortexMesh = markNamedPart(makeMesh('pit_summon_vortex', vortexGeo, matGlow, false));
    vortexMesh.position.set(0, pitFloorY + 0.04 * S, 0);
    animGroup.add(vortexMesh);

    // 3. Front Spawn Ramp (+Z) & Flanking Cheek-Walls
    const rampW = L.curbW * 0.44;
    const rampZ0 = L.curbD * 0.5;
    const rampLen = 0.58 * S;
    const rampPts = [
        [0, 0],
        [rampLen, 0],
        [rampLen, 0.12 * S],
        [0.08 * S, L.curbH * 0.78],
        [0, L.curbH * 0.78]
    ];
    const rampGeo = makeBeveledExtrude(rampPts, rampW, 0.03 * S, { axis: 'x', cornerRadius: 0.025 * S });
    const rampMesh = markNamedPart(makeMesh('spawn_exit_ramp', rampGeo, matDarkStone));
    rampMesh.position.set(0, curbBaseY, rampZ0 - 0.04 * S);
    animGroup.add(rampMesh);

    const cheekGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.18 * S, L.curbH * 0.66, rampLen + 0.10 * S, 0.03 * S, 2, smooth, 0.88));
    for (const sx of [-1, 1]) {
        const cheek = makeMesh(`ramp_cheek_${sx > 0 ? 'l' : 'r'}`, cheekGeo, matStone);
        cheek.position.set(sx * (rampW * 0.5 + 0.09 * S), curbBaseY + L.curbH * 0.33, rampZ0 + rampLen * 0.44);
        animGroup.add(cheek);
    }
    cheekGeo.dispose();

    // 4. Corner / Flanking Rune Pylons (structure knob: 2 or 4)
    const pylonCoords = L.pylonCount === 4
        ? [
            [1, 1, 'fl'], [-1, 1, 'fr'], [1, -1, 'bl'], [-1, -1, 'br']
        ]
        : [
            [1, -1, 'bl'], [-1, -1, 'br']
        ];
    const pylonX = Math.min(L.curbW * 0.5 - 0.04 * S, L.plinthW * 0.5 - L.pylonW * 0.56);
    const pylonZ = Math.min(L.curbD * 0.5 - 0.04 * S, L.plinthD * 0.5 - L.pylonW * 0.56);
    const pylonShaftGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.pylonW, L.pylonH, L.pylonW, 0.045 * S, 2, smooth, 0.76));
    const pylonFootGeo = makeRoundedBox(L.pylonW * 1.24, 0.24 * S, L.pylonW * 1.24, 0.035 * S, 2, smooth);
    const pylonCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.pylonW * 0.96, 0.16 * S, L.pylonW * 0.96, 0.03 * S, 2, 2.5));
    const crystalGeo = makeFaceted(makeLatheProfile([
        [0, 0], [0.11 * S, 0.16 * S], [0.09 * S, 0.34 * S], [0, 0.48 * S]
    ], 6));

    for (const [sx, sz, tag] of pylonCoords) {
        const px = sx * pylonX;
        const pz = sz * pylonZ;
        const foot = makeMesh(`pylon_foot_${tag}`, pylonFootGeo, matDarkStone);
        foot.position.set(px, curbBaseY + 0.12 * S, pz);
        const shaft = markNamedPart(makeMesh(`pylon_shaft_${tag}`, pylonShaftGeo, matStone));
        shaft.position.set(px, curbBaseY + L.pylonH * 0.5 + 0.04 * S, pz);
        shaft.rotation.z = -sx * (0.03 + rand() * 0.02);
        const cap = makeMesh(`pylon_crown_${tag}`, pylonCapGeo, matIron);
        cap.position.set(px, curbBaseY + L.pylonH + 0.04 * S, pz);
        const crystal = makeMesh(`pylon_crystal_${tag}`, crystalGeo, matGlow, false);
        crystal.position.set(px, curbBaseY + L.pylonH + 0.08 * S, pz);
        animGroup.add(foot, shaft, cap, crystal);
    }
    pylonShaftGeo.dispose(); pylonFootGeo.dispose(); pylonCapGeo.dispose(); crystalGeo.dispose();

    // 5. Autonomous Rotary Arcane Summoning Ring & Central Energy Core
    const ringPivotY = curbTopY + 0.44 * S;
    const ringPivot = markNamedPart(mountPivotAtLocal('ring_outer_pivot', animGroup, [0, ringPivotY, 0], {
        role: 'vfx_spinner',
        kind: 'rigid_pivot',
        order: 'XYZ',
        axes: ['y'],
        idleMotion: { spinRpm: 16, spinAxis: 'y', bobAmpMeters: 0.03 * S, bobHz: 0.7 }
    }));

    const ringPts = [];
    for (let i = 0; i < 24; i++) {
        const a = (i / 24) * Math.PI * 2;
        ringPts.push([Math.cos(a) * L.rRing, 0, Math.sin(a) * L.rRing]);
    }
    const ringMesh = markNamedPart(makeMesh('summoning_ring_hoop', makeTaperedTube(ringPts, 0.055 * S, 36, 8, { closed: true, profile: 'd_trim', normalHint: [0, 1, 0] }), matBrass));
    ringMesh.userData.allowFloat = true;
    ringPivot.add(ringMesh);

    const nodeGemGeo = makeFaceted(makeRoundedBox(0.11 * S, 0.14 * S, 0.11 * S, 0.02 * S, 1, 2.4));
    for (let k = 0; k < 4; k++) {
        const a = (k / 4) * Math.PI * 2 + Math.PI * 0.25;
        const rn = makeMesh(`ring_rune_node_${k + 1}`, nodeGemGeo, matGlow, false);
        rn.position.set(Math.cos(a) * L.rRing, 0, Math.sin(a) * L.rRing);
        rn.rotation.y = -a;
        rn.userData.allowFloat = true;
        ringPivot.add(rn);
    }
    nodeGemGeo.dispose();

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, ringPivotY + 0.26 * S, 0], {
        role: 'energy_core',
        kind: 'rigid_pivot',
        order: 'XYZ',
        axes: ['y'],
        idleMotion: { spinRpm: -24, spinAxis: 'y', bobAmpMeters: 0.05 * S, bobHz: 1.05 }
    }));
    const coreShardGeo = makeFaceted(makeLatheProfile([
        [0, -L.rCore * 1.45], [L.rCore, 0], [0, L.rCore * 1.55]
    ], 6));
    const coreShard = markNamedPart(makeMesh('summoning_core_shard', coreShardGeo, matGlow, false));
    coreShard.userData.allowFloat = true;
    corePivot.add(coreShard);

    const collarPts = [];
    for (let i = 0; i < 16; i++) {
        const a = (i / 16) * Math.PI * 2;
        collarPts.push([Math.cos(a) * (L.rCore * 1.38), 0, Math.sin(a) * (L.rCore * 1.38)]);
    }
    const coreCollar = makeMesh('core_brass_collar', makeTaperedTube(collarPts, 0.028 * S, 24, 6, { closed: true }), matBrass);
    coreCollar.rotation.x = 0.35;
    coreCollar.userData.allowFloat = true;
    corePivot.add(coreCollar);

    // 6. Optional Hinged Iron Pit Grate (structure knob)
    if (L.hasIronGrate) {
        const grateW = L.curbW - L.curbBorder * 1.75;
        const grateD = L.curbD - L.curbBorder * 1.75;
        const hingeZ = -(L.curbD * 0.5 - L.curbBorder * 0.85);
        const gratePivot = markNamedPart(mountPivotAtLocal('grate_pivot', animGroup, [0, curbTopY + 0.04 * S, hingeZ], {
            role: 'lid_hinge',
            kind: 'rigid_pivot',
            order: 'XYZ',
            axes: ['x'],
            limitsDeg: { x: [-95, 0] }
        }));
        const grateOffset = makeOffsetGroup(gratePivot, 'grate_offset', { rot: [-0.46, 0, 0] });

        const knuckleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.16 * S, 0.12 * S, 0.16 * S, 0.025 * S, 1, 2.5));
        for (const sx of [-1, 1]) {
            const kn = makeMesh(`grate_hinge_${sx > 0 ? 'l' : 'r'}`, knuckleGeo, matIron);
            kn.position.set(sx * (grateW * 0.36), curbTopY + 0.02 * S, hingeZ - 0.04 * S);
            animGroup.add(kn);
        }
        knuckleGeo.dispose();

        // Perimeter frame bars (stepped height so X/Z bars never Z-fight)
        const frameSideGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.09 * S, 0.075 * S, grateD, 0.018 * S, 1, 2.5));
        const frameFrontGeo = bakeConvexEdgeHighlight(makeRoundedBox(grateW - 0.14 * S, 0.062 * S, 0.09 * S, 0.015 * S, 1, 2.5));
        for (const sx of [-1, 1]) {
            const fs = makeMesh(`grate_frame_${sx > 0 ? 'l' : 'r'}`, frameSideGeo, matIron);
            fs.position.set(sx * (grateW * 0.5 - 0.045 * S), 0, grateD * 0.5);
            grateOffset.add(fs);
        }
        for (const [tag, fz] of [['rear', 0.045 * S], ['front', grateD - 0.045 * S]]) {
            const ff = makeMesh(`grate_frame_${tag}`, frameFrontGeo, matIron);
            ff.position.set(0, 0, fz);
            grateOffset.add(ff);
        }
        frameSideGeo.dispose(); frameFrontGeo.dispose();

        const barZGeo = makeRoundedBox(L.rBar * 1.8, L.rBar * 1.8, grateD - 0.10 * S, 0.01 * S, 1, 2.5);
        for (let b = -1; b <= 1; b++) {
            const bz = makeMesh(`grate_bar_z_${b + 2}`, barZGeo, matIron);
            bz.position.set(b * (grateW * 0.24), 0.008 * S, grateD * 0.5);
            grateOffset.add(bz);
        }
        barZGeo.dispose();

        const barXGeo = makeRoundedBox(grateW - 0.12 * S, L.rBar * 1.5, L.rBar * 1.5, 0.008 * S, 1, 2.5);
        for (const frac of [0.34, 0.66]) {
            const bx = makeMesh(`grate_bar_x_${frac < 0.5 ? '1' : '2'}`, barXGeo, matBrass);
            bx.position.set(0, -0.010 * S, grateD * frac);
            grateOffset.add(bx);
        }
        barXGeo.dispose();

        // Rear mooring chains connecting back pylons to curb rear
        for (const sx of [-1, 1]) {
            makeStrutBetween(
                `rear_anchor_chain_${sx > 0 ? 'l' : 'r'}`,
                [sx * pylonX, curbBaseY + L.pylonH * 0.45, -pylonZ],
                [sx * (grateW * 0.36), curbTopY + 0.02 * S, hingeZ - 0.06 * S],
                0.024 * S, matIron, { parent: animGroup, embed: 0.025 * S }
            );
        }
    }

    // 7. Hero Asymmetry: Left-Rear War Banner Standard (+X, -Z) & Right-Front Iron Brazier (-X, +Z)
    const bannerX = Math.min(L.plinthW * 0.5 - 0.28 * S, L.curbW * 0.5 + 0.26 * S);
    const bannerZ = -L.curbD * 0.22;
    const poleH = 2.55 * S;
    const poleGeo = makeLatheProfile([
        [0, 0], [L.rPole * 1.5, 0], [L.rPole * 1.1, 0.18 * S], [L.rPole, poleH], [L.rPole * 1.8, poleH + 0.10 * S], [0, poleH + 0.26 * S]
    ], 10);
    const bannerPole = markNamedPart(makeMesh('faction_banner_pole', poleGeo, matIron));
    bannerPole.position.set(bannerX, curbBaseY, bannerZ);
    bannerPole.rotation.z = -0.05;
    animGroup.add(bannerPole);

    const crossBar = makeMesh('faction_banner_crossbar', bakeConvexEdgeHighlight(makeRoundedBox(0.76 * S, 0.065 * S, 0.065 * S, 0.015 * S, 1, 2.5)), matBrass);
    crossBar.position.set(bannerX + 0.08 * S, curbBaseY + poleH - 0.14 * S, bannerZ + 0.04 * S);
    animGroup.add(crossBar);

    const bannerSheetGeo = makeSubdividedSheet(0.64 * S, 1.18 * S, 0.022 * S, {
        segX: 6, segY: 8, topWidthRatio: 1.0, bottomWidthRatio: 0.84,
        curveZ: 0.07 * S, pleatAmp: 0.018 * S, pleatCount: 2, centered: false
    });
    const bannerCloth = markNamedPart(makeMesh('faction_banner_cloth', bannerSheetGeo, matCloth));
    bannerCloth.position.set(bannerX + 0.08 * S, curbBaseY + poleH - 0.16 * S, bannerZ + 0.05 * S);
    animGroup.add(bannerCloth);

    const bannerCrestMat = makeCanvasDecal('mat_banner_crest', (ctx2d, w, h) => {
        drawCivilizationMotif(ctx2d, w, h, 'medieval_heraldry', {
            bgColor: pal.cloth, primaryColor: pal.brass, accentColor: glowHex
        });
    }, { width: 512, height: 512, roughness: 0.62, metalness: 0.12 });
    mountSurfaceDecal('banner_front_crest', bannerCloth, bannerCrestMat, [0.42 * S, 0.42 * S], {
        face: '+z', offsetUV: [0, 0.08 * S], surfaceOffset: 0.016 * S, parent: animGroup
    });

    // Right-Front Clamped Iron Fire Brazier (-X, +Z)
    const brazX = -Math.min(L.plinthW * 0.5 - L.rBrazier - 0.08 * S, L.curbW * 0.5 + 0.18 * S);
    const brazZ = Math.min(L.plinthD * 0.5 - L.rBrazier - 0.08 * S, L.curbD * 0.36);
    const brazierGeo = makeLatheProfile([
        [0, 0], [L.rBrazier * 0.78, 0], [L.rBrazier * 0.46, 0.32 * S],
        [L.rBrazier * 1.08, 0.56 * S], [L.rBrazier * 0.96, 0.68 * S],
        [L.rBrazier * 0.72, 0.54 * S], [0, 0.50 * S]
    ], 14, null, 38);
    const brazierMesh = markNamedPart(makeMesh('pit_side_brazier', brazierGeo, matIron));
    brazierMesh.position.set(brazX, curbBaseY, brazZ);
    animGroup.add(brazierMesh);

    const emberBlob = makeMesh('brazier_ember_core', makeSmoothBlob(L.rBrazier * 0.62, { wSeg: 10, hSeg: 8, amp: 0.14, scaleX: 1.0, scaleY: 0.65, scaleZ: 1.0 }), matEmber, false);
    emberBlob.position.set(brazX, curbBaseY + 0.58 * S, brazZ);
    animGroup.add(emberBlob);

    // 8. Back-3/4 Polish: Rear Carved Rune Tablet & Corner Brass Studs
    const tabletMesh = markNamedPart(makeMesh('rear_rune_tablet', makeRecessedPanel(0.92 * S, 0.46 * S, 0.16 * S, 0.08 * S, 0.08 * S, 0.018 * S, { upAxis: '-z' }), matDarkStone));
    tabletMesh.position.set(0, curbBaseY + L.curbH * 0.52, -(L.curbD * 0.5 + 0.05 * S));
    animGroup.add(tabletMesh);

    const tabletDecalMat = makeCanvasDecal('mat_rear_tablet_glyph', (ctx2d, w, h) => {
        drawCivilizationMotif(ctx2d, w, h, 'arid_hieroglyph', {
            bgColor: pal.trim, primaryColor: pal.brass, accentColor: glowHex
        });
    }, { width: 512, height: 256, roughness: 0.45, metalness: 0.18 });
    mountSurfaceDecal('rear_tablet_glyph', tabletMesh, tabletDecalMat, [0.68 * S, 0.28 * S], {
        face: '-z', insideRecess: true, surfaceOffset: 0.006 * S, parent: animGroup
    });

    // Chunky 1.5x Brass Rivet Studs around Curb Rim
    const studGeo = makeLatheProfile([[0, 0], [0.055 * S, 0], [0.048 * S, 0.032 * S], [0, 0.046 * S]], 8);
    for (const sx of [-0.32, 0.32]) {
        for (const sz of [-1, 1]) {
            const st = makeMesh(`curb_brass_stud_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, studGeo, matBrass);
            st.position.set(sx * L.curbW, curbTopY - 0.01 * S, sz * (L.curbD * 0.5 - L.curbBorder * 0.48));
            animGroup.add(st);
        }
    }
    studGeo.dispose();

    // 9. Sockets & Analytical Colliders
    addSocket('front_entry', animGroup, [0, L.plinthH, L.plinthD * 0.5 + 0.12 * S], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('roof_mount', animGroup, [0, ringPivotY + 0.68 * S, 0], [0, 0, 0], { accepts: ['vfx_status', 'prop_small'] });
    addSocket('vfx_emitter', animGroup, [0, pitFloorY + 0.12 * S, 0], [0, 0, 0], { accepts: ['vfx_status', 'vfx_impact'] });

    addAutoCollider(plinth, { name: 'col_pit_plinth', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider(pitCurb, { name: 'col_pit_curb', type: 'box', parentNode: animGroup, layer: 'architecture' });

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