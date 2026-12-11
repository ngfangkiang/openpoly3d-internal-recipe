// Asset: rts_gold_vein | Pack: rts_base | OpenPoly3D V1.0 Recipe
// Archetype: nature_structure | Rig: static_diorama | Pivot: bottom-center

export const meta = {
    id: 'rts_gold_vein',
    name: 'RTS Gold Vein',
    pack: 'rts_base',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.9, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['resource_node', 'harvestable', 'night_glow', 'equippable_sockets'],
    sceneTags: ['rts', 'gold', 'vein', 'ore', 'mineral', 'resource', 'mining', 'rock', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'imperial_gold', options: ['imperial_gold', 'obsidian_amber', 'frozen_pyrite'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        veinRichness: { type: 'number', group: 'proportion', default: 1.0, min: 0.75, max: 1.3, step: 0.05 },
        hasMiningRig: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Imperial Gold Vein', values: { colorway: 'imperial_gold', accentColor: '', veinRichness: 1.0, hasMiningRig: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Depleted Outcrop', values: { colorway: 'imperial_gold', accentColor: '', veinRichness: 0.75, hasMiningRig: false, nightMode: false, scale: 0.8 } },
        grand_max: { label: 'Rich Motherlode', values: { colorway: 'obsidian_amber', accentColor: '', veinRichness: 1.3, hasMiningRig: true, nightMode: false, scale: 1.2 } },
        night_or_state: { label: 'Lantern Shift Mine', values: { colorway: 'obsidian_amber', accentColor: '#FF9E2C', veinRichness: 1.1, hasMiningRig: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Wild Frost Pyrite', values: { colorway: 'frozen_pyrite', accentColor: '#00E5FF', veinRichness: 1.2, hasMiningRig: false, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['rts_ore_refinery', 'rts_harvester_drone', 'rts_command_center', 'rts_crystal_cluster'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout,
        inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
        makeLatheProfile, makeSmoothBlob, makeImplicitBlob, makeTaperedTube,
        makeStrutBetween, makeFaceted, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['imperial_gold', 'obsidian_amber', 'frozen_pyrite'], 'imperial_gold');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const veinRichness = clamp(options.veinRichness, 0.75, 1.3, 1.0);
    const hasMiningRig = options.hasMiningRig !== undefined ? Boolean(options.hasMiningRig) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, veinRichness, hasMiningRig, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        imperial_gold: {
            soil: '#6E5B49', rock: '#6D7684', rockDark: '#4D5562',
            gold: '#E6B84C', coreGlow: '#FFBE3B', moss: '#56A846',
            timber: '#8A5C34', iron: '#3A414A', decalBg: '#4E3420'
        },
        obsidian_amber: {
            soil: '#4B444D', rock: '#3E434E', rockDark: '#2A2E36',
            gold: '#F0A432', coreGlow: '#FF9E2C', moss: '#7A6B45',
            timber: '#6E4726', iron: '#2F353E', decalBg: '#36271C'
        },
        frozen_pyrite: {
            soil: '#5E6E7E', rock: '#7F90A3', rockDark: '#566575',
            gold: '#DFC764', coreGlow: '#00E5FF', moss: '#B8D4E6',
            timber: '#755A44', iron: '#434E5B', decalBg: '#2F4052'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.imperial_gold;
    const glowHex = resolveHex(accentColor, pal.coreGlow);

    const L = strictLayout({
        S,
        veinRichness,
        plinthW: 2.85 * S,
        plinthH: 0.18 * S,
        plinthD: 2.65 * S,
        terraceW: 2.38 * S,
        terraceH: 0.14 * S,
        terraceD: 2.18 * S,
        terraceTopY: 0.28 * S,
        massifH: (1.15 + 0.18 * veinRichness) * S,
        spireMaxH: (1.05 * veinRichness) * S,
        peakY: (0.28 + 1.15 + 0.62 * veinRichness) * S
    });

    const matSoil = makeMat('mat_vein_soil', 'stone_mineral', {
        color: pal.soil, roughness: 0.90, metalness: 0.02, weathering: roleProfile.weatheringPreset
    });
    const matRock = makeMat('mat_vein_rock', 'stone_mineral', {
        color: pal.rock, roughness: 0.86, metalness: 0.04, weathering: roleProfile.weatheringPreset
    });
    const matRockDark = makeMat('mat_vein_rock_dark', 'stone_mineral', {
        color: pal.rockDark, roughness: 0.88, metalness: 0.04
    });
    const matGold = makeMat('mat_vein_gold', 'metal_hardware', {
        color: pal.gold, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90, surfaceFinish: 'glossy'
    });
    const matGoldCore = makeMat('mat_vein_gold_core', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.35,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.18,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.18,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });
    const matMoss = makeMat('mat_vein_moss', 'primary_surface', {
        color: pal.moss, roughness: 0.84, metalness: 0.02
    });
    const matTimber = makeMat('mat_vein_timber', 'wood_natural', {
        color: pal.timber, roughness: 0.74, metalness: 0.02
    });
    const matIron = makeMat('mat_vein_iron', 'metal_hardware', {
        color: pal.iron, roughness: 0.30, metalness: 0.54, hdrMetalness: 0.86
    });
    const matLanternGlass = makeMat('mat_vein_lantern_glass', 'glass_clear', {
        color: '#FFF2CC', roughness: 0.12, metalness: 0.10,
        transparent: true, opacity: 0.50, depthWrite: false, transparentLayer: 'outer'
    });

    const matGuildDecal = makeCanvasDecal('mat_vein_guild_decal', (ctx2d, w, h) => {
        ctx2d.fillStyle = pal.decalBg;
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.gold;
        ctx2d.lineWidth = 18;
        ctx2d.strokeRect(24, 24, w - 48, h - 48);
        ctx2d.fillStyle = pal.gold;
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.5, h * 0.18);
        ctx2d.lineTo(w * 0.74, h * 0.44);
        ctx2d.lineTo(w * 0.62, h * 0.66);
        ctx2d.lineTo(w * 0.38, h * 0.66);
        ctx2d.lineTo(w * 0.26, h * 0.44);
        ctx2d.closePath();
        ctx2d.fill();
        ctx2d.strokeStyle = '#FFF4C8';
        ctx2d.lineWidth = 8;
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.5, h * 0.18);
        ctx2d.lineTo(w * 0.5, h * 0.66);
        ctx2d.moveTo(w * 0.26, h * 0.44);
        ctx2d.lineTo(w * 0.74, h * 0.44);
        ctx2d.stroke();
        ctx2d.fillStyle = '#FFF6E5';
        ctx2d.font = 'bold 54px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('AU-07', w * 0.5, h * 0.81, w * 0.78);
    }, { width: 512, height: 512, roughness: 0.42, metalness: 0.18 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.imperial_gold;
        const g = rHex(applied.accentColor, p.coreGlow);
        if (matByName.mat_vein_soil) matByName.mat_vein_soil.color.set(p.soil);
        if (matByName.mat_vein_rock) matByName.mat_vein_rock.color.set(p.rock);
        if (matByName.mat_vein_rock_dark) matByName.mat_vein_rock_dark.color.set(p.rockDark);
        if (matByName.mat_vein_gold) matByName.mat_vein_gold.color.set(p.gold);
        if (matByName.mat_vein_moss) matByName.mat_vein_moss.color.set(p.moss);
        if (matByName.mat_vein_timber) matByName.mat_vein_timber.color.set(p.timber);
        if (matByName.mat_vein_iron) matByName.mat_vein_iron.color.set(p.iron);
        if (matByName.mat_vein_gold_core) {
            matByName.mat_vein_gold_core.color.set(g);
            setDayEmissive(matByName.mat_vein_gold_core, g, 0.18);
            setNightEmissive(matByName.mat_vein_gold_core, g, 1.45);
        }
    });

    const plinth = markNamedPart(makeMesh(
        'vein_earth_plinth',
        makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.07 * S, 2, 2.45, 0.94),
        matSoil
    ));
    plinth.position.set(0, L.plinthH * 0.5, 0);
    animGroup.add(plinth);

    const terrace = markNamedPart(makeMesh(
        'vein_stone_terrace',
        bakeConvexEdgeHighlight(makeRoundedBox(L.terraceW, L.terraceH, L.terraceD, 0.05 * S, 2, 2.4, 0.92)),
        matRockDark
    ));
    terrace.position.set(0.04 * S, L.plinthH + L.terraceH * 0.5 - 0.02 * S, -0.04 * S);
    animGroup.add(terrace);

    const massifGeo = bakeConvexEdgeHighlight(makeFaceted(makeImplicitBlob([
        { op: 'add', pos: [0, 0.42 * S, -0.04 * S], r: [0.68 * S, 0.58 * S, 0.62 * S] },
        { op: 'add', pos: [-0.36 * S, 0.28 * S, -0.22 * S], r: [0.46 * S, 0.42 * S, 0.44 * S] },
        { op: 'add', pos: [0.38 * S, 0.34 * S, -0.18 * S], r: [0.48 * S, 0.52 * S, 0.46 * S] },
        { op: 'add', pos: [0.06 * S, 0.68 * S, -0.14 * S], r: [0.42 * S, 0.44 * S, 0.40 * S] },
        { op: 'sub', pos: [-0.08 * S, 0.48 * S, 0.44 * S], r: 0.26 * S }
    ], { resolution: 22, blend: 0.16 * S, noiseAmp: 0.032 * S, noiseFreq: 3.1, seed: 41 })));
    const massif = markNamedPart(makeMesh('vein_central_massif', massifGeo, matRock));
    massif.position.set(0.02 * S, L.terraceTopY - 0.04 * S, -0.06 * S);
    animGroup.add(massif);

    const boulderSpecs = [
        { id: 'fl', pos: [-0.62 * S, L.terraceTopY + 0.16 * S, 0.22 * S], r: 0.38 * S, sx: 1.18, sy: 0.86, sz: 1.05, mat: matRock, ry: 0.45 },
        { id: 'fr', pos: [0.64 * S, L.terraceTopY + 0.14 * S, 0.26 * S], r: 0.34 * S, sx: 1.12, sy: 0.78, sz: 1.08, mat: matRockDark, ry: -0.52 },
        { id: 'bl', pos: [-0.56 * S, L.terraceTopY + 0.22 * S, -0.54 * S], r: 0.42 * S, sx: 1.10, sy: 1.02, sz: 0.96, mat: matRockDark, ry: 1.15 },
        { id: 'br', pos: [0.58 * S, L.terraceTopY + 0.26 * S, -0.48 * S], r: 0.44 * S, sx: 1.05, sy: 1.14, sz: 0.98, mat: matRock, ry: -0.88 }
    ];
    for (const b of boulderSpecs) {
        const bGeo = bakeConvexEdgeHighlight(makeFaceted(makeSmoothBlob(b.r, {
            wSeg: 9, hSeg: 7, amp: 0.13, scaleX: b.sx, scaleY: b.sy, scaleZ: b.sz, seed: Math.floor(rand() * 900) + 10
        })));
        const bMesh = makeMesh(`vein_boulder_${b.id}`, bGeo, b.mat);
        bMesh.position.set(b.pos[0], b.pos[1], b.pos[2]);
        bMesh.rotation.set((rand() - 0.5) * 0.08, b.ry, (rand() - 0.5) * 0.08);
        animGroup.add(bMesh);
    }

    const spireSpecs = [
        { id: 'hero_center', pos: [0.04 * S, L.terraceTopY + 0.42 * S, -0.06 * S], h: L.spireMaxH * 1.12, rBot: 0.24 * S, rMid: 0.21 * S, rot: [0.10, 0.25, -0.08] },
        { id: 'front_left', pos: [-0.34 * S, L.terraceTopY + 0.28 * S, 0.18 * S], h: L.spireMaxH * 0.84, rBot: 0.19 * S, rMid: 0.16 * S, rot: [0.36, -0.42, 0.34] },
        { id: 'front_right', pos: [0.38 * S, L.terraceTopY + 0.26 * S, 0.16 * S], h: L.spireMaxH * 0.88, rBot: 0.20 * S, rMid: 0.17 * S, rot: [0.32, 0.54, -0.36] },
        { id: 'back_crest', pos: [-0.14 * S, L.terraceTopY + 0.44 * S, -0.34 * S], h: L.spireMaxH * 0.96, rBot: 0.21 * S, rMid: 0.18 * S, rot: [-0.30, 0.85, 0.18] },
        { id: 'side_spur', pos: [0.48 * S, L.terraceTopY + 0.34 * S, -0.28 * S], h: L.spireMaxH * 0.76, rBot: 0.17 * S, rMid: 0.14 * S, rot: [-0.26, -0.70, -0.42] }
    ];
    for (const sp of spireSpecs) {
        const spGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
            [0, -0.14 * S],
            [sp.rBot * 0.85, -0.12 * S],
            [sp.rBot, 0.06 * S],
            [sp.rMid, sp.h * 0.66],
            [sp.rMid * 0.56, sp.h * 0.88],
            [0, sp.h]
        ], 6)));
        const spMesh = markNamedPart(makeMesh(`gold_spire_${sp.id}`, spGeo, matGold));
        spMesh.position.set(sp.pos[0], sp.pos[1], sp.pos[2]);
        spMesh.rotation.set(sp.rot[0], sp.rot[1], sp.rot[2]);
        animGroup.add(spMesh);
    }

    const seamSpecs = [
        { id: 'front', pos: [-0.04 * S, L.terraceTopY + 0.30 * S, 0.38 * S], r: 0.20 * S, sx: 1.4, sy: 0.72, sz: 0.82 },
        { id: 'left', pos: [-0.54 * S, L.terraceTopY + 0.32 * S, -0.12 * S], r: 0.18 * S, sx: 0.86, sy: 0.88, sz: 1.32 },
        { id: 'right', pos: [0.56 * S, L.terraceTopY + 0.30 * S, -0.02 * S], r: 0.19 * S, sx: 0.92, sy: 0.80, sz: 1.28 },
        { id: 'back', pos: [0.16 * S, L.terraceTopY + 0.38 * S, -0.52 * S], r: 0.21 * S, sx: 1.35, sy: 0.82, sz: 0.88 }
    ];
    for (const sm of seamSpecs) {
        const smGeo = bakeConvexEdgeHighlight(makeFaceted(makeSmoothBlob(sm.r, {
            wSeg: 8, hSeg: 6, amp: 0.15, scaleX: sm.sx, scaleY: sm.sy, scaleZ: sm.sz, seed: Math.floor(rand() * 900) + 100
        })));
        const smMesh = makeMesh(`gold_ore_seam_${sm.id}`, smGeo, matGold);
        smMesh.position.set(sm.pos[0], sm.pos[1], sm.pos[2]);
        smMesh.rotation.set((rand() - 0.5) * 0.2, rand() * Math.PI, (rand() - 0.5) * 0.2);
        animGroup.add(smMesh);
    }

    const coreCrystalSpecs = [
        { id: '1', pos: [0.02 * S, L.terraceTopY + 0.44 * S, 0.24 * S], h: 0.36 * S * veinRichness, r: 0.085 * S, rot: [0.42, 0.15, -0.10] },
        { id: '2', pos: [-0.22 * S, L.terraceTopY + 0.50 * S, -0.02 * S], h: 0.32 * S * veinRichness, r: 0.075 * S, rot: [0.14, 0.65, 0.38] },
        { id: '3', pos: [0.22 * S, L.terraceTopY + 0.46 * S, -0.34 * S], h: 0.30 * S * veinRichness, r: 0.072 * S, rot: [-0.36, -0.45, -0.22] }
    ];
    for (const cc of coreCrystalSpecs) {
        const ccGeo = makeFaceted(makeLatheProfile([
            [0, -0.06 * S],
            [cc.r * 0.85, -0.04 * S],
            [cc.r, cc.h * 0.58],
            [0, cc.h]
        ], 5));
        const ccMesh = makeMesh(`gold_core_crystal_${cc.id}`, ccGeo, matGoldCore, false);
        ccMesh.position.set(cc.pos[0], cc.pos[1], cc.pos[2]);
        ccMesh.rotation.set(cc.rot[0], cc.rot[1], cc.rot[2]);
        animGroup.add(ccMesh);
    }

    const looseNuggetCoords = [
        [0.24 * S, L.terraceTopY + 0.05 * S, 0.72 * S, 0.11 * S],
        [0.44 * S, L.terraceTopY + 0.04 * S, 0.62 * S, 0.09 * S],
        [-0.18 * S, L.terraceTopY + 0.04 * S, 0.78 * S, 0.10 * S],
        [0.06 * S, L.plinthH + 0.04 * S, 0.96 * S, 0.08 * S]
    ];
    for (const [ni, [nx, ny, nz, rNug]] of looseNuggetCoords.entries()) {
        const nGeo = bakeConvexEdgeHighlight(makeFaceted(makeSmoothBlob(rNug, {
            wSeg: 7, hSeg: 5, amp: 0.18, scaleX: 1.25, scaleY: 0.72, scaleZ: 1.05, seed: 300 + ni * 17
        })));
        const nMesh = makeMesh(`gold_loose_nugget_${ni + 1}`, nGeo, matGold);
        nMesh.position.set(nx, ny, nz);
        nMesh.rotation.y = rand() * Math.PI * 2;
        animGroup.add(nMesh);
    }

    const mossSpecs = [
        { id: '1', pos: [-0.94 * S, L.plinthH + 0.08 * S, -0.42 * S], r: 0.22 * S },
        { id: '2', pos: [0.96 * S, L.plinthH + 0.08 * S, -0.34 * S], r: 0.20 * S },
        { id: '3', pos: [-0.14 * S, L.plinthH + 0.09 * S, -0.92 * S], r: 0.24 * S }
    ];
    for (const ms of mossSpecs) {
        const mGeo = makeSmoothBlob(ms.r, {
            wSeg: 9, hSeg: 7, amp: 0.14, scaleX: 1.35, scaleY: 0.64, scaleZ: 1.15, seed: 510 + Number(ms.id) * 29
        });
        const mMesh = makeMesh(`vein_moss_tuft_${ms.id}`, mGeo, matMoss);
        mMesh.position.set(ms.pos[0], ms.pos[1], ms.pos[2]);
        animGroup.add(mMesh);
    }

    const rigColliderTargets = [];

    if (hasMiningRig) {
        const braceBaseY = L.terraceTopY - 0.02 * S;
        const braceTop = [-0.66 * S, L.terraceTopY + 0.96 * S, -0.08 * S];
        makeStrutBetween('mining_brace_post_f', [-0.96 * S, braceBaseY, 0.24 * S], braceTop, 0.055 * S, matTimber, { parent: animGroup, embed: 0.04 * S });
        makeStrutBetween('mining_brace_post_b', [-0.96 * S, braceBaseY, -0.44 * S], braceTop, 0.055 * S, matTimber, { parent: animGroup, embed: 0.04 * S });
        makeStrutBetween('mining_brace_tie', [-0.88 * S, L.terraceTopY + 0.42 * S, 0.16 * S], [-0.88 * S, L.terraceTopY + 0.42 * S, -0.36 * S], 0.038 * S, matTimber, { parent: animGroup, embed: 0.03 * S });
        const braceCap = markNamedPart(makeMesh('mining_brace_iron_cap', bakeConvexEdgeHighlight(makeRoundedBox(0.18 * S, 0.14 * S, 0.18 * S, 0.02 * S, 1, 2.5)), matIron));
        braceCap.position.set(braceTop[0], braceTop[1], braceTop[2]);
        animGroup.add(braceCap);
        rigColliderTargets.push(braceCap);

        const crateW = 0.56 * S, crateH = 0.42 * S, crateD = 0.48 * S;
        const crateX = -0.82 * S, crateZ = 0.68 * S;
        const crateBody = markNamedPart(makeMesh(
            'mining_supply_crate',
            makeRecessedPanel(crateW, crateH, crateD, 0.06 * S, 0.05 * S, 0.018 * S, { upAxis: '+y' }),
            matTimber
        ));
        crateBody.position.set(crateX, L.plinthH + crateH * 0.5 - 0.01 * S, crateZ);
        crateBody.rotation.y = 0.22;
        animGroup.add(crateBody);
        rigColliderTargets.push(crateBody);

        const crateBand = makeMesh('mining_crate_iron_band', makeRoundedBox(crateW + 0.03 * S, 0.07 * S, crateD + 0.03 * S, 0.012 * S, 1, 2.5), matIron);
        crateBand.position.set(crateX, L.plinthH + crateH * 0.26, crateZ);
        crateBand.rotation.y = 0.22;
        animGroup.add(crateBand);

        mountSurfaceDecal('mining_crate_emblem', crateBody, matGuildDecal, [0.30 * S, 0.26 * S], {
            face: '+z', surfaceOffset: 0.006 * S, conformToSurface: 'auto', parent: animGroup
        });

        for (const [ci, dx, dz] of [[1, -0.09 * S, -0.04 * S], [2, 0.10 * S, 0.05 * S]]) {
            const cNug = makeMesh(
                `mining_crate_gold_${ci}`,
                bakeConvexEdgeHighlight(makeFaceted(makeSmoothBlob(0.11 * S, { wSeg: 7, hSeg: 5, amp: 0.16, scaleX: 1.2, scaleY: 0.78, scaleZ: 1.0, seed: 700 + ci * 13 }))),
                matGold
            );
            cNug.position.set(crateX + dx, L.plinthH + crateH - 0.02 * S, crateZ + dz);
            animGroup.add(cNug);
        }

        const postX = 0.88 * S, postZ = 0.66 * S;
        const postTopY = L.plinthH + 1.24 * S;
        const lanternX = postX - 0.26 * S;
        makeStrutBetween('survey_lantern_post', [postX, L.plinthH - 0.02 * S, postZ], [postX, postTopY, postZ], 0.052 * S, matTimber, { parent: animGroup, embed: 0.03 * S });
        makeStrutBetween('survey_lantern_arm', [postX + 0.04 * S, postTopY - 0.06 * S, postZ], [lanternX - 0.05 * S, postTopY - 0.06 * S, postZ], 0.036 * S, matIron, { parent: animGroup, embed: 0.02 * S });
        makeStrutBetween('survey_lantern_brace', [postX, postTopY - 0.34 * S, postZ], [postX - 0.18 * S, postTopY - 0.06 * S, postZ], 0.026 * S, matIron, { parent: animGroup, embed: 0.02 * S });
        makeStrutBetween('survey_lantern_chain', [lanternX, postTopY - 0.06 * S, postZ], [lanternX, postTopY - 0.22 * S, postZ], 0.012 * S, matIron, { parent: animGroup, embed: 0.015 * S });

        const lanternCapY = postTopY - 0.24 * S;
        const lanternCap = markNamedPart(makeMesh('survey_lantern_cap', makeLatheProfile([
            [0, 0], [0.13 * S, 0], [0.11 * S, 0.04 * S], [0.04 * S, 0.09 * S], [0, 0.10 * S]
        ], 8), matIron));
        lanternCap.position.set(lanternX, lanternCapY, postZ);
        const lanternBase = makeMesh('survey_lantern_base', makeLatheProfile([
            [0, -0.04 * S], [0.10 * S, -0.04 * S], [0.12 * S, 0.02 * S], [0, 0.02 * S]
        ], 8), matIron);
        lanternBase.position.set(lanternX, lanternCapY - 0.22 * S, postZ);
        const lanternGlass = makeMesh('survey_lantern_glass', makeLatheProfile([
            [0, 0], [0.092 * S, 0], [0.102 * S, 0.10 * S], [0.092 * S, 0.20 * S], [0, 0.20 * S]
        ], 10), matLanternGlass, false);
        lanternGlass.position.set(lanternX, lanternCapY - 0.20 * S, postZ);
        const lanternBulb = makeMesh('survey_lantern_bulb', makeSmoothBlob(0.052 * S, { wSeg: 8, hSeg: 6, amp: 0.04, scaleY: 1.35 }), matGoldCore, false);
        lanternBulb.position.set(lanternX, lanternCapY - 0.10 * S, postZ);
        animGroup.add(lanternCap, lanternBase, lanternGlass, lanternBulb);
        rigColliderTargets.push(lanternCap, lanternBase);

        const pickOrigin = [-0.36 * S, L.terraceTopY + 0.56 * S, 0.36 * S];
        const pickHandle = markNamedPart(makeMesh(
            'mining_pickaxe_handle',
            makeTaperedTube([[0, -0.34 * S, 0], [0, 0.02 * S, 0], [0, 0.34 * S, 0]], [0.024 * S, 0.026 * S, 0.028 * S], 8, 8),
            matTimber
        ));
        pickHandle.position.set(pickOrigin[0], pickOrigin[1], pickOrigin[2]);
        pickHandle.rotation.set(0.38, 0.26, -0.52);
        animGroup.add(pickHandle);

        const pickHeadPts = [
            [-0.28 * S, -0.04 * S], [-0.12 * S, 0.05 * S], [0, 0.07 * S],
            [0.12 * S, 0.05 * S], [0.28 * S, -0.04 * S], [0.12 * S, -0.01 * S],
            [0, -0.03 * S], [-0.12 * S, -0.01 * S]
        ];
        const pickHead = makeMesh(
            'mining_pickaxe_head',
            bakeConvexEdgeHighlight(makeBeveledExtrude(pickHeadPts, 0.055 * S, 0.012 * S, { cornerRadius: 0.012 * S })),
            matIron
        );
        pickHead.position.set(0, 0.26 * S, 0);
        pickHandle.add(pickHead);
    }

    addSocket('front_entry', animGroup, [0, L.plinthH, L.plinthD * 0.5 + 0.18 * S], [0, 0, 0], {
        accepts: ['character_driver', 'character_rider', 'tool', 'prop_small']
    });
    addSocket('roof_mount', animGroup, [0, L.peakY, 0], [0, 0, 0], {
        accepts: ['vfx_status', 'prop_small']
    });
    addSocket('harvest_point_1', animGroup, [-0.52 * S, L.plinthH, L.plinthD * 0.48], [0, 0.28, 0], {
        accepts: ['tool', 'vfx_impact']
    });
    addSocket('harvest_point_2', animGroup, [0.54 * S, L.plinthH, L.plinthD * 0.46], [0, -0.28, 0], {
        accepts: ['tool', 'vfx_impact']
    });

    addAutoCollider([plinth, terrace], { name: 'col_vein_plinth', type: 'box', parentNode: animGroup, layer: 'terrain' });
    addAutoCollider([massif], { name: 'col_vein_massif', type: 'box', parentNode: animGroup, layer: 'terrain' });
    if (hasMiningRig && rigColliderTargets.length > 0) {
        addAutoCollider(rigColliderTargets, { name: 'col_vein_mining_rig', type: 'box', parentNode: animGroup, layer: 'prop' });
    }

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