// Asset: chained_titan_giant_skull | Pack: volcanic_lava | OpenPoly3D V1.0 Recipe
export const meta = {
    id: 'chained_titan_giant_skull',
    name: 'Chained Titan Giant Skull',
    pack: 'volcanic_lava',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 3.8, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['landmark_monument', 'night_embers', 'equippable_sockets'],
    sceneTags: ['volcanic', 'lava', 'titan', 'skull', 'chains', 'monument', 'ruin', 'fantasy'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 22, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'obsidian_ember', options: ['obsidian_ember', 'bleached_bone', 'ashen_jade'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        skullScale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 },
        hasBindingChains: { type: 'boolean', group: 'structure', default: true },
        hasSoulBraziers: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Obsidian Titan Reliquary', values: { colorway: 'obsidian_ember', accentColor: '', skullScale: 1.0, hasBindingChains: true, hasSoulBraziers: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Unbound Fossil Relic', values: { colorway: 'bleached_bone', accentColor: '', skullScale: 0.85, hasBindingChains: false, hasSoulBraziers: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Colossal Chained Titan', values: { colorway: 'obsidian_ember', accentColor: '', skullScale: 1.15, hasBindingChains: true, hasSoulBraziers: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Awakened Soul-Fire', values: { colorway: 'ashen_jade', accentColor: '#00E5FF', skullScale: 1.05, hasBindingChains: true, hasSoulBraziers: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Shackled Bone Monolith', values: { colorway: 'bleached_bone', accentColor: '#FF6A2A', skullScale: 1.0, hasBindingChains: true, hasSoulBraziers: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['obsidian_magma_brazier', 'titan_chain_anchor_pylon', 'volcanic_bone_bridge', 'basalt_rune_obelisk'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout,
        inferWorldTerrainRoleProfile, makeGroup, makeMat, makeMesh,
        makeRoundedBox, makeImplicitBlob, makeSmoothBlob, makeTaperedTube,
        makeLatheProfile, makeFaceted, makeStrutBetween, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['obsidian_ember', 'bleached_bone', 'ashen_jade'], 'obsidian_ember');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const skullScale = clamp(options.skullScale, 0.85, 1.15, 1.0);
    const hasBindingChains = options.hasBindingChains !== undefined ? Boolean(options.hasBindingChains) : true;
    const hasSoulBraziers = options.hasSoulBraziers !== undefined ? Boolean(options.hasSoulBraziers) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, skullScale, hasBindingChains, hasSoulBraziers, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        obsidian_ember: { bone: '#DDD2BC', boneDark: '#9B8D76', basalt: '#3A3E48', iron: '#353B45', brass: '#C89646', cavity: '#1B1D22', glow: '#FF6A1A' },
        bleached_bone: { bone: '#EFE7D6', boneDark: '#B8AA92', basalt: '#545A66', iron: '#444B56', brass: '#D4A24C', cavity: '#22242A', glow: '#FF9E2C' },
        ashen_jade: { bone: '#C8CFC8', boneDark: '#7D8782', basalt: '#2E363B', iron: '#2C343A', brass: '#9AB8A2', cavity: '#161C1E', glow: '#00E5FF' }
    };
    const pal = PALETTES[colorway] || PALETTES.obsidian_ember;
    const glowHex = resolveHex(accentColor, pal.glow);

    const kS = S * skullScale;
    const L = strictLayout({
        S,
        kS,
        plinthW: 6.2 * S,
        plinthH: 0.48 * S,
        plinthD: 5.8 * S,
        daisW: 4.8 * S,
        daisH: 0.42 * S,
        daisD: 4.5 * S,
        skullBaseY: 0.84 * S,
        craniumY: 0.84 * S + 1.85 * kS,
        craniumZ: -0.10 * kS,
        craniumRx: 1.48 * kS,
        craniumRy: 1.38 * kS,
        craniumRz: 1.52 * kS,
        pylonX: 2.38 * S,
        pylonFrontZ: 2.02 * S,
        pylonBackZ: -2.02 * S,
        pylonH: 1.65 * S
    });

    const matBone = makeMat('mat_titan_bone', 'stone_mineral', {
        color: pal.bone, roughness: 0.78, metalness: 0.03, microKind: 'horn_bone', weathering: roleProfile.weatheringPreset
    });
    const matBoneDark = makeMat('mat_titan_bone_dark', 'stone_mineral', {
        color: pal.boneDark, roughness: 0.86, metalness: 0.02, microKind: 'horn_bone'
    });
    const matBasalt = makeMat('mat_titan_basalt', 'stone_mineral', {
        color: pal.basalt, roughness: 0.90, metalness: 0.03, microKind: 'stone'
    });
    const matIron = makeMat('mat_titan_iron', 'metal_hardware', {
        color: pal.iron, roughness: 0.30, metalness: 0.56, hdrMetalness: 0.88, microKind: 'metal'
    });
    const matBrass = makeMat('mat_titan_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.90, microKind: 'metal'
    });
    const matCavity = makeMat('mat_titan_cavity', 'secondary_trim', {
        color: pal.cavity, roughness: 0.92, metalness: 0.02
    });
    const matGlow = makeMat('mat_titan_ember', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.75 : 0.45,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.45,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.75, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.obsidian_ember;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_titan_bone) matByName.mat_titan_bone.color.set(p.bone);
        if (matByName.mat_titan_bone_dark) matByName.mat_titan_bone_dark.color.set(p.boneDark);
        if (matByName.mat_titan_basalt) matByName.mat_titan_basalt.color.set(p.basalt);
        if (matByName.mat_titan_iron) matByName.mat_titan_iron.color.set(p.iron);
        if (matByName.mat_titan_brass) matByName.mat_titan_brass.color.set(p.brass);
        if (matByName.mat_titan_cavity) matByName.mat_titan_cavity.color.set(p.cavity);
        if (matByName.mat_titan_ember) {
            matByName.mat_titan_ember.color.set(g);
            setDayEmissive(matByName.mat_titan_ember, g, 0.45);
            setNightEmissive(matByName.mat_titan_ember, g, 1.75);
        }
    });

    const plinthGroup = makeGroup('titan_plinth_group');
    animGroup.add(plinthGroup);

    const plinthBase = markNamedPart(makeMesh('titan_plinth_base', bakeConvexEdgeHighlight(makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.16 * S, 2, 2.45, 0.94)), matBasalt));
    plinthBase.position.set(0, L.plinthH * 0.5, 0);
    plinthGroup.add(plinthBase);

    const plinthDais = markNamedPart(makeMesh('titan_plinth_dais', bakeConvexEdgeHighlight(makeRoundedBox(L.daisW, L.daisH, L.daisD, 0.14 * S, 2, 2.45, 0.92)), matBasalt));
    plinthDais.position.set(0, L.plinthH + L.daisH * 0.5 - 0.04 * S, 0);
    plinthGroup.add(plinthDais);

    const stepSlab = makeMesh('titan_front_step', makeRoundedBox(2.4 * S, 0.28 * S, 0.92 * S, 0.08 * S, 2, 2.5), matBasalt);
    stepSlab.position.set(0, 0.14 * S, L.plinthD * 0.5 + 0.12 * S);
    plinthGroup.add(stepSlab);

    const steleBlock = markNamedPart(makeMesh('titan_rune_stele', bakeConvexEdgeHighlight(makeRoundedBox(1.56 * S, 0.52 * S, 0.44 * S, 0.06 * S, 2, 2.5, 0.92)), matBasalt));
    steleBlock.position.set(0, L.plinthH + 0.22 * S, L.daisD * 0.5 + 0.14 * S);
    plinthGroup.add(steleBlock);

    const matRuneSeal = makeCanvasDecal('mat_titan_rune_seal', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#1E2229';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.brass;
        ctx2d.lineWidth = 14;
        ctx2d.strokeRect(18, 18, w - 36, h - 36);
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 10;
        const cx = w * 0.5;
        const cy = h * 0.5;
        ctx2d.beginPath();
        ctx2d.moveTo(cx - 140, cy);
        ctx2d.lineTo(cx - 70, cy - 48);
        ctx2d.lineTo(cx, cy);
        ctx2d.lineTo(cx + 70, cy - 48);
        ctx2d.lineTo(cx + 140, cy);
        ctx2d.moveTo(cx, cy - 58);
        ctx2d.lineTo(cx, cy + 58);
        ctx2d.moveTo(cx - 48, cy + 36);
        ctx2d.lineTo(cx + 48, cy + 36);
        ctx2d.stroke();
    }, { width: 512, height: 192, dayEmissive: glowHex, dayEmissiveIntensity: 0.35, nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true });
    mountSurfaceDecal('titan_stele_rune_decal', steleBlock, matRuneSeal, [1.26 * S, 0.38 * S], { face: '+z', surfaceOffset: 0.014 * S, parent: plinthGroup });

    const veinGeo = makeRoundedBox(0.18 * S, 0.05 * S, 1.35 * S, 0.02 * S, 1, 2.5);
    for (const [vi, vx, vz, ry] of [
        [1, -0.78 * S, 1.12 * S, 0.42],
        [2, 0.86 * S, 1.04 * S, -0.36],
        [3, -1.24 * S, -0.35 * S, 1.18],
        [4, 1.28 * S, -0.42 * S, -1.12]
    ]) {
        const vein = makeMesh(`titan_magma_vein_${vi}`, veinGeo, matGlow, false);
        vein.position.set(vx, L.plinthH + L.daisH - 0.04 * S, vz);
        vein.rotation.y = ry;
        plinthGroup.add(vein);
    }
    veinGeo.dispose();

    const boulderGeo = makeFaceted(makeSmoothBlob(0.46 * S, { wSeg: 10, hSeg: 8, amp: 0.14, scaleX: 1.2, scaleY: 0.82, scaleZ: 1.05, seed: 17 }));
    for (const [ri, rx, rz, rs] of [
        [1, -2.18 * S, 0.45 * S, 0.95],
        [2, 2.25 * S, 0.18 * S, 1.12],
        [3, -1.52 * S, -1.92 * S, 0.88],
        [4, 1.72 * S, -1.86 * S, 1.02]
    ]) {
        const rock = makeMesh(`titan_basalt_rock_${ri}`, boulderGeo, matBasalt);
        rock.position.set(rx, L.plinthH + 0.16 * S, rz);
        rock.scale.setScalar(rs);
        rock.rotation.set((rand() - 0.5) * 0.18, rand() * Math.PI * 2, (rand() - 0.5) * 0.14);
        plinthGroup.add(rock);
    }
    boulderGeo.dispose();

    const skullGroup = makeGroup('titan_skull_group');
    animGroup.add(skullGroup);

    const craniumGeo = makeImplicitBlob([
        { op: 'add', pos: [0, 0.24 * kS, -0.14 * kS], rx: 1.38 * kS, ry: 1.24 * kS, rz: 1.44 * kS, k: 0.28 },
        { op: 'add', pos: [0, -0.26 * kS, 0.72 * kS], rx: 1.14 * kS, ry: 0.74 * kS, rz: 0.96 * kS, k: 0.26 },
        { op: 'add', pos: [0.84 * kS, -0.18 * kS, 0.48 * kS], rx: 0.58 * kS, ry: 0.48 * kS, rz: 0.68 * kS, k: 0.22 },
        { op: 'add', pos: [-0.84 * kS, -0.18 * kS, 0.48 * kS], rx: 0.58 * kS, ry: 0.48 * kS, rz: 0.68 * kS, k: 0.22 },
        { op: 'add', pos: [0, 0.36 * kS, 0.92 * kS], rx: 1.08 * kS, ry: 0.36 * kS, rz: 0.56 * kS, k: 0.22 },
        { op: 'sub', pos: [0.54 * kS, -0.02 * kS, 1.32 * kS], rx: 0.44 * kS, ry: 0.38 * kS, rz: 0.52 * kS, k: 0.14 },
        { op: 'sub', pos: [-0.54 * kS, -0.02 * kS, 1.32 * kS], rx: 0.44 * kS, ry: 0.38 * kS, rz: 0.52 * kS, k: 0.14 },
        { op: 'sub', pos: [0, -0.44 * kS, 1.56 * kS], rx: 0.26 * kS, ry: 0.34 * kS, rz: 0.44 * kS, k: 0.10 }
    ], { resolution: 24, blend: 0.22, noiseAmp: 0.024, noiseFreq: 2.2, creaseAO: 0.28, seed: 41 });
    const craniumMesh = markNamedPart(makeMesh('titan_cranium_vault', craniumGeo, matBone));
    craniumMesh.position.set(0, L.craniumY, L.craniumZ);
    skullGroup.add(craniumMesh);

    const browRidgeGeo = makeTaperedTube([
        [-1.16 * kS, L.craniumY + 0.18 * kS, L.craniumZ + 0.86 * kS],
        [-0.64 * kS, L.craniumY + 0.44 * kS, L.craniumZ + 1.34 * kS],
        [0, L.craniumY + 0.24 * kS, L.craniumZ + 1.48 * kS],
        [0.64 * kS, L.craniumY + 0.44 * kS, L.craniumZ + 1.34 * kS],
        [1.16 * kS, L.craniumY + 0.18 * kS, L.craniumZ + 0.86 * kS]
    ], [0.16 * kS, 0.26 * kS, 0.24 * kS, 0.26 * kS, 0.16 * kS], 16, 8);
    skullGroup.add(markNamedPart(makeMesh('titan_brow_ridge', browRidgeGeo, matBone)));
    browRidgeGeo.dispose();

    const crownCrestGeo = makeTaperedTube([
        [0, L.craniumY + 0.46 * kS, L.craniumZ + 1.18 * kS],
        [0, L.craniumY + 1.32 * kS, L.craniumZ + 0.25 * kS],
        [0, L.craniumY + 1.24 * kS, L.craniumZ - 0.85 * kS],
        [0, L.craniumY + 0.35 * kS, L.craniumZ - 1.42 * kS]
    ], [0.16 * kS, 0.26 * kS, 0.22 * kS, 0.14 * kS], 14, 8);
    skullGroup.add(makeMesh('titan_sagittal_crest', crownCrestGeo, matBoneDark));
    crownCrestGeo.dispose();

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const zygoGeo = makeTaperedTube([
            [sgn * 0.92 * kS, L.craniumY - 0.34 * kS, L.craniumZ + 1.04 * kS],
            [sgn * 1.42 * kS, L.craniumY - 0.38 * kS, L.craniumZ + 0.44 * kS],
            [sgn * 1.26 * kS, L.craniumY - 0.22 * kS, L.craniumZ - 0.38 * kS]
        ], [0.22 * kS, 0.24 * kS, 0.18 * kS], 10, 8);
        skullGroup.add(makeMesh(`titan_zygomatic_arch_${tag}`, zygoGeo, matBone));
        zygoGeo.dispose();

        const socketBowl = makeMesh(`titan_eye_socket_${tag}`, new THREE.SphereGeometry(0.36 * kS, 12, 10), matCavity, false);
        socketBowl.scale.set(1.12, 0.88, 0.72);
        socketBowl.position.set(sgn * 0.56 * kS, L.craniumY - 0.02 * kS, L.craniumZ + 1.14 * kS);
        skullGroup.add(socketBowl);

        const eyeOrb = markNamedPart(makeMesh(`titan_eye_ember_${tag}`, new THREE.SphereGeometry(0.18 * kS, 10, 8), matGlow, false));
        eyeOrb.position.set(sgn * 0.56 * kS, L.craniumY - 0.02 * kS, L.craniumZ + 1.26 * kS);
        skullGroup.add(eyeOrb);
    }

    const nasalVoid = makeMesh('titan_nasal_cavity', makeRoundedBox(0.34 * kS, 0.48 * kS, 0.36 * kS, 0.08 * kS, 2, 2.3, 0.48), matCavity, false);
    nasalVoid.position.set(0, L.craniumY - 0.46 * kS, L.craniumZ + 1.36 * kS);
    skullGroup.add(nasalVoid);

    const maxillaBlock = markNamedPart(makeMesh('titan_maxilla_jaw', makeRoundedBox(1.78 * kS, 0.56 * kS, 1.32 * kS, 0.14 * kS, 2, 2.45, 0.88), matBone));
    maxillaBlock.position.set(0, L.craniumY - 0.82 * kS, L.craniumZ + 0.78 * kS);
    skullGroup.add(maxillaBlock);

    const mawCavity = makeMesh('titan_maw_cavity', makeRoundedBox(1.36 * kS, 0.72 * kS, 1.16 * kS, 0.12 * kS, 2, 2.4), matCavity, false);
    mawCavity.position.set(0, L.skullBaseY + 0.54 * kS, L.craniumZ + 0.62 * kS);
    skullGroup.add(mawCavity);

    const mawCore = makeMesh('titan_maw_ember_core', makeSmoothBlob(0.42 * kS, { wSeg: 10, hSeg: 8, amp: 0.12, scaleX: 1.35, scaleY: 0.55, scaleZ: 1.05, seed: 29 }), matGlow, false);
    mawCore.position.set(0, L.skullBaseY + 0.34 * kS, L.craniumZ + 0.68 * kS);
    skullGroup.add(mawCore);

    const mandibleBase = markNamedPart(makeMesh('titan_mandible_chin', makeRoundedBox(1.66 * kS, 0.44 * kS, 1.48 * kS, 0.12 * kS, 2, 2.45, 1.08), matBoneDark));
    mandibleBase.position.set(0, L.skullBaseY + 0.16 * kS, L.craniumZ + 0.78 * kS);
    mandibleBase.rotation.x = 0.12;
    skullGroup.add(mandibleBase);

    for (const sgn of [-1, 1]) {
        const ramus = makeMesh(`titan_mandible_ramus_${sgn > 0 ? 'l' : 'r'}`, makeRoundedBox(0.32 * kS, 0.96 * kS, 0.52 * kS, 0.08 * kS, 2, 2.45), matBoneDark);
        ramus.position.set(sgn * 0.84 * kS, L.skullBaseY + 0.58 * kS, L.craniumZ + 0.18 * kS);
        ramus.rotation.x = -0.18;
        skullGroup.add(ramus);
    }

    const fangGeo = makeFaceted(makeLatheProfile([
        [0, 0], [0.12 * kS, 0.04 * kS], [0.10 * kS, 0.24 * kS], [0.02 * kS, 0.44 * kS], [0, 0.46 * kS]
    ], 6));
    const upperToothAngles = [-0.62, -0.36, -0.14, 0.14, 0.36, 0.62];
    for (const [ti, ang] of upperToothAngles.entries()) {
        const isCanine = ti === 1 || ti === 4;
        const tx = Math.sin(ang) * 0.88 * kS;
        const tz = L.craniumZ + 0.66 * kS + Math.cos(ang) * 0.78 * kS;
        const tooth = makeMesh(`titan_upper_tooth_${ti + 1}`, fangGeo, matBone);
        tooth.position.set(tx, L.craniumY - 1.04 * kS, tz);
        tooth.rotation.x = Math.PI + 0.08;
        tooth.rotation.z = -ang * 0.16;
        tooth.scale.set(isCanine ? 1.15 : 0.86, isCanine ? 1.24 : 0.78, isCanine ? 1.15 : 0.86);
        skullGroup.add(tooth);
    }
    const lowerToothAngles = [-0.48, -0.18, 0.18, 0.48];
    for (const [ti, ang] of lowerToothAngles.entries()) {
        const isTusk = ti === 0 || ti === 3;
        const tx = Math.sin(ang) * 0.78 * kS;
        const tz = L.craniumZ + 0.68 * kS + Math.cos(ang) * 0.72 * kS;
        const tooth = makeMesh(`titan_lower_tooth_${ti + 1}`, fangGeo, matBone);
        tooth.position.set(tx, L.skullBaseY + 0.32 * kS, tz);
        tooth.rotation.x = 0.14;
        tooth.rotation.z = -ang * 0.18;
        tooth.scale.set(isTusk ? 1.08 : 0.78, isTusk ? 1.12 : 0.68, isTusk ? 1.08 : 0.78);
        skullGroup.add(tooth);
    }
    fangGeo.dispose();

    const hornLeftPts = [
        [0.98 * kS, L.craniumY + 0.64 * kS, L.craniumZ + 0.28 * kS],
        [1.76 * kS, L.craniumY + 1.08 * kS, L.craniumZ + 0.16 * kS],
        [2.24 * kS, L.craniumY + 1.72 * kS, L.craniumZ + 0.56 * kS],
        [1.92 * kS, L.craniumY + 2.38 * kS, L.craniumZ + 1.08 * kS]
    ];
    const hornLeftGeo = makeTaperedTube(hornLeftPts, [0.36 * kS, 0.28 * kS, 0.18 * kS, 0.04 * kS], 16, 10);
    skullGroup.add(markNamedPart(makeMesh('titan_horn_left_intact', hornLeftGeo, matBoneDark)));
    hornLeftGeo.dispose();

    const hornBandGeo = new THREE.TorusGeometry(0.32 * kS, 0.065 * kS, 8, 14);
    const hornBandL = makeMesh('titan_horn_band_l', hornBandGeo, matBrass);
    hornBandL.position.set(1.42 * kS, L.craniumY + 0.88 * kS, L.craniumZ + 0.22 * kS);
    hornBandL.rotation.set(0.18, 1.24, 0.45);
    skullGroup.add(hornBandL);

    const hornRightPts = [
        [-0.98 * kS, L.craniumY + 0.64 * kS, L.craniumZ + 0.28 * kS],
        [-1.68 * kS, L.craniumY + 1.02 * kS, L.craniumZ + 0.18 * kS],
        [-2.02 * kS, L.craniumY + 1.38 * kS, L.craniumZ + 0.36 * kS]
    ];
    const hornRightGeo = makeTaperedTube(hornRightPts, [0.36 * kS, 0.27 * kS, 0.22 * kS], 12, 10);
    skullGroup.add(markNamedPart(makeMesh('titan_horn_right_broken', hornRightGeo, matBoneDark)));
    hornRightGeo.dispose();

    const hornBandR = makeMesh('titan_horn_band_r', hornBandGeo, matBrass);
    hornBandR.position.set(-1.38 * kS, L.craniumY + 0.86 * kS, L.craniumZ + 0.22 * kS);
    hornBandR.rotation.set(0.18, -1.24, -0.45);
    skullGroup.add(hornBandR);
    hornBandGeo.dispose();

    const scarClampGeo = makeRoundedBox(0.36 * kS, 0.09 * kS, 0.08 * kS, 0.02 * kS, 1, 2.5);
    for (let si = 0; si < 3; si++) {
        const staple = makeMesh(`titan_brow_staple_${si + 1}`, scarClampGeo, matIron);
        staple.position.set((-0.44 - si * 0.14) * kS, L.craniumY + (0.64 + si * 0.18) * kS, L.craniumZ + (1.18 - si * 0.12) * kS);
        staple.rotation.set(-0.32, -0.34, 0.56);
        skullGroup.add(staple);
    }
    scarClampGeo.dispose();

    const pylonSpecs = [
        ['fl', L.pylonX, L.pylonFrontZ, -0.18, 0.14],
        ['fr', -L.pylonX, L.pylonFrontZ, 0.18, 0.14],
        ['bl', L.pylonX, L.pylonBackZ, -0.18, -0.14],
        ['br', -L.pylonX, L.pylonBackZ, 0.18, -0.14]
    ];
    const pylonGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.68 * S, L.pylonH, 0.68 * S, 0.09 * S, 2, 2.45, 0.62));
    const pylonCapGeo = makeRoundedBox(0.54 * S, 0.22 * S, 0.54 * S, 0.05 * S, 1, 2.5);
    const ringGeo = new THREE.TorusGeometry(0.24 * S, 0.065 * S, 8, 12);
    const pylonRingAnchors = {};

    for (const [tag, px, pz, tiltZ, tiltX] of pylonSpecs) {
        const pylon = markNamedPart(makeMesh(`titan_anchor_pylon_${tag}`, pylonGeo, matBasalt));
        pylon.position.set(px, L.plinthH + L.pylonH * 0.44, pz);
        pylon.rotation.set(tiltX, 0, tiltZ);
        plinthGroup.add(pylon);

        const capY = L.plinthH + L.pylonH * 0.88;
        const cap = makeMesh(`titan_pylon_collar_${tag}`, pylonCapGeo, matIron);
        cap.position.set(px - Math.sin(tiltZ) * 0.48 * S, capY, pz + Math.sin(tiltX) * 0.48 * S);
        cap.rotation.set(tiltX, 0, tiltZ);
        plinthGroup.add(cap);

        const ringPos = [
            px - Math.sign(px) * 0.28 * S,
            capY - 0.14 * S,
            pz - Math.sign(pz) * 0.24 * S
        ];
        const ring = makeMesh(`titan_pylon_ring_${tag}`, ringGeo, matBrass);
        ring.position.set(ringPos[0], ringPos[1], ringPos[2]);
        ring.lookAt(0, L.craniumY, L.craniumZ);
        plinthGroup.add(ring);
        pylonRingAnchors[tag] = ringPos;
    }
    pylonGeo.dispose();
    pylonCapGeo.dispose();

    if (hasBindingChains) {
        const cageFrontGeo = makeTaperedTube([
            [-1.36 * kS, L.craniumY + 0.14 * kS, L.craniumZ + 0.24 * kS],
            [-0.92 * kS, L.craniumY + 0.96 * kS, L.craniumZ + 0.86 * kS],
            [0, L.craniumY + 1.24 * kS, L.craniumZ + 0.94 * kS],
            [0.92 * kS, L.craniumY + 0.96 * kS, L.craniumZ + 0.86 * kS],
            [1.36 * kS, L.craniumY + 0.14 * kS, L.craniumZ + 0.24 * kS]
        ], 0.12 * kS, 16, 8, { profile: 'strap', aspect: 0.55 });
        skullGroup.add(markNamedPart(makeMesh('titan_crown_shackle_band', cageFrontGeo, matIron)));
        cageFrontGeo.dispose();

        const cageRearGeo = makeTaperedTube([
            [-1.34 * kS, L.craniumY + 0.12 * kS, L.craniumZ - 0.36 * kS],
            [-0.86 * kS, L.craniumY + 1.02 * kS, L.craniumZ - 0.78 * kS],
            [0, L.craniumY + 1.26 * kS, L.craniumZ - 0.82 * kS],
            [0.86 * kS, L.craniumY + 1.02 * kS, L.craniumZ - 0.78 * kS],
            [1.34 * kS, L.craniumY + 0.12 * kS, L.craniumZ - 0.36 * kS]
        ], 0.12 * kS, 16, 8, { profile: 'strap', aspect: 0.55 });
        skullGroup.add(makeMesh('titan_rear_shackle_band', cageRearGeo, matIron));
        cageRearGeo.dispose();

        const crownSeal = makeMesh('titan_crown_lock_medallion', makeRoundedBox(0.56 * kS, 0.22 * kS, 0.56 * kS, 0.06 * kS, 2, 2.5), matBrass);
        crownSeal.position.set(0, L.craniumY + 1.38 * kS, L.craniumZ + 0.06 * kS);
        skullGroup.add(crownSeal);

        const skullAnchors = {
            fl: [1.34 * kS, L.craniumY + 0.14 * kS, L.craniumZ + 0.36 * kS],
            fr: [-1.34 * kS, L.craniumY + 0.14 * kS, L.craniumZ + 0.36 * kS],
            bl: [1.30 * kS, L.craniumY + 0.16 * kS, L.craniumZ - 0.44 * kS],
            br: [-1.30 * kS, L.craniumY + 0.16 * kS, L.craniumZ - 0.44 * kS]
        };

        const linkGeo = new THREE.TorusGeometry(0.18 * S, 0.058 * S, 6, 10);
        linkGeo.scale(1.0, 1.48, 1.0);
        const upVec = new THREE.Vector3(0, 1, 0);
        const linkCount = 7;

        for (const [tag, sPos] of Object.entries(skullAnchors)) {
            const ePos = pylonRingAnchors[tag];
            const shackleRing = makeMesh(`titan_skull_shackle_${tag}`, ringGeo, matBrass);
            shackleRing.position.set(sPos[0], sPos[1], sPos[2]);
            shackleRing.lookAt(ePos[0], ePos[1], ePos[2]);
            skullGroup.add(shackleRing);

            const pStart = new THREE.Vector3(sPos[0], sPos[1], sPos[2]);
            const pEnd = new THREE.Vector3(ePos[0], ePos[1], ePos[2]);
            const sag = 0.28 * S;

            for (let li = 0; li < linkCount; li++) {
                const t = (li + 0.5) / linkCount;
                const tNext = Math.min(1, t + 0.08);
                const pt = new THREE.Vector3().lerpVectors(pStart, pEnd, t);
                pt.y -= Math.sin(t * Math.PI) * sag;
                const ptN = new THREE.Vector3().lerpVectors(pStart, pEnd, tNext);
                ptN.y -= Math.sin(tNext * Math.PI) * sag;
                const dir = ptN.sub(pt).normalize();

                const linkMesh = makeMesh(`titan_chain_${tag}_link_${li + 1}`, linkGeo, matIron);
                linkMesh.position.copy(pt);
                linkMesh.quaternion.setFromUnitVectors(upVec, dir);
                if (li % 2 === 1) linkMesh.rotateY(Math.PI * 0.5);
                animGroup.add(linkMesh);
            }
        }
        linkGeo.dispose();
    }
    ringGeo.dispose();

    if (hasSoulBraziers) {
        const bowlGeo = makeLatheProfile([
            [0, 0], [0.34 * S, 0.04 * S], [0.22 * S, 0.42 * S],
            [0.52 * S, 0.68 * S], [0.56 * S, 0.84 * S], [0.44 * S, 0.86 * S],
            [0.36 * S, 0.68 * S], [0, 0.64 * S]
        ], 10);
        const emberGeo = makeSmoothBlob(0.32 * S, { wSeg: 10, hSeg: 8, amp: 0.16, scaleX: 1.0, scaleY: 0.72, scaleZ: 1.0, seed: 53 });
        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const bx = sgn * 1.56 * S;
            const bz = 1.88 * S;
            const brazier = markNamedPart(makeMesh(`titan_soul_brazier_${tag}`, bowlGeo, matIron));
            brazier.position.set(bx, L.plinthH - 0.04 * S, bz);
            plinthGroup.add(brazier);

            const ember = makeMesh(`titan_brazier_ember_${tag}`, emberGeo, matGlow, false);
            ember.position.set(bx, L.plinthH + 0.72 * S, bz);
            plinthGroup.add(ember);
        }
        bowlGeo.dispose();
        emberGeo.dispose();

        const vertGeo = makeRoundedBox(0.84 * kS, 0.46 * kS, 0.54 * kS, 0.10 * kS, 2, 2.4);
        const spineFinGeo = makeRoundedBox(0.24 * kS, 0.62 * kS, 0.28 * kS, 0.05 * kS, 1, 2.45, 0.65);
        for (let vi = 0; vi < 3; vi++) {
            const vz = L.craniumZ - 1.38 * kS - vi * 0.48 * kS;
            const vy = L.skullBaseY + (0.96 - vi * 0.28) * kS;
            const vert = makeMesh(`titan_rear_vertebra_${vi + 1}`, vertGeo, matBoneDark);
            vert.position.set(0, vy, vz);
            vert.rotation.x = 0.26 + vi * 0.14;
            skullGroup.add(vert);

            const fin = makeMesh(`titan_vertebra_spine_${vi + 1}`, spineFinGeo, matBone);
            fin.position.set(0, vy + 0.34 * kS, vz - 0.12 * kS);
            fin.rotation.x = -0.32;
            skullGroup.add(fin);
        }
        vertGeo.dispose();
        spineFinGeo.dispose();

        makeStrutBetween('titan_rear_obsidian_stake', [1.12 * S, L.plinthH + 0.02 * S, -1.68 * S], [1.46 * S, L.plinthH + 2.15 * S, -1.94 * S], [0.16 * S, 0.05 * S], matBasalt, { parent: plinthGroup, embed: 0.06 * S });
    }

    addSocket('front_entry', animGroup, [0, L.plinthH, L.plinthD * 0.5 + 0.45 * S], [0, 0, 0], { accepts: ['character_npc', 'prop_small'] });
    addSocket('roof_mount', animGroup, [0, L.craniumY + 1.56 * kS, L.craniumZ], [0, 0, 0], { accepts: ['vfx_status', 'prop_small'] });
    addSocket('mouth_fx', animGroup, [0, L.skullBaseY + 0.52 * kS, L.craniumZ + 1.32 * kS], [0, 0, 0], { accepts: ['vfx_breath', 'vfx_status'] });

    addAutoCollider(plinthGroup, { name: 'col_titan_plinth', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider(skullGroup, { name: 'col_titan_skull', type: 'box', parentNode: animGroup, layer: 'architecture' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}