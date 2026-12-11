// Asset: greed_cliff_portal | Pack: medieval_kingdom | OpenPoly3D V1.0 Recipe
// Sculpted basalt cliff face housing a horned Greed corruption portal, pulsing rune vortex,
// chained monolith spire, blighted cliff tree, corrupted shrine brazier, and 512px seal lintel.

export const meta = {
    id: 'greed_cliff_portal',
    name: 'Greed Cliff Portal',
    pack: 'medieval_kingdom',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 3.8, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['building_exterior', 'night_beacon', 'equippable_sockets'],
    sceneTags: ['portal', 'cliff', 'greed', 'medieval', 'fantasy', 'ruin', 'monument', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'obsidian_violet', options: ['obsidian_violet', 'blood_moon', 'abyssal_teal'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        cliffHeight: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 },
        hasCorruptionSpikes: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Obsidian Violet Maw', values: { colorway: 'obsidian_violet', accentColor: '', cliffHeight: 1.0, hasCorruptionSpikes: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Dormant Stone Gate', values: { colorway: 'obsidian_violet', accentColor: '', cliffHeight: 0.85, hasCorruptionSpikes: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Blood Moon Citadel Maw', values: { colorway: 'blood_moon', accentColor: '', cliffHeight: 1.15, hasCorruptionSpikes: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Awakened Blood Rift', values: { colorway: 'obsidian_violet', accentColor: '#FF3B6B', cliffHeight: 1.05, hasCorruptionSpikes: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Abyssal Ruined Arch', values: { colorway: 'abyssal_teal', accentColor: '#00E5FF', cliffHeight: 0.95, hasCorruptionSpikes: false, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['greed_portal_guardian', 'medieval_stone_watchtower', 'corrupted_cliff_brazier', 'kingdom_iron_palisade'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout, inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeTaperedTube,
        makeImplicitBlob, makeFaceted, bakeConvexEdgeHighlight,
        makeErodedVortexGeo, makeShockwaveRingGeo, makeVfxAlphaGradient,
        makeBranchingTree, makeStrutBetween,
        makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        mountPivotAtLocal, registerStyleUpdater, registerMaterialEffect, markNamedPart,
        addSocket, addAutoCollider, addCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['obsidian_violet', 'blood_moon', 'abyssal_teal'], 'obsidian_violet');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const cliffHeight = clamp(options.cliffHeight, 0.85, 1.15, 1.0);
    const hasCorruptionSpikes = options.hasCorruptionSpikes !== undefined ? Boolean(options.hasCorruptionSpikes) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, cliffHeight, hasCorruptionSpikes, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        obsidian_violet: {
            cliff: '#3E434E', cliffDark: '#262933', moss: '#43584A', bark: '#4A3A34',
            iron: '#323741', voidHex: '#181024', glow: '#D93BFF', crystal: '#B833F5'
        },
        blood_moon: {
            cliff: '#463D42', cliffDark: '#2A2226', moss: '#52443E', bark: '#3E2D28',
            iron: '#2E3138', voidHex: '#210C14', glow: '#FF3B5C', crystal: '#E82E54'
        },
        abyssal_teal: {
            cliff: '#37464F', cliffDark: '#1F2A32', moss: '#355A55', bark: '#3B4244',
            iron: '#2F3A42', voidHex: '#0B1E26', glow: '#00E5FF', crystal: '#18C8E0'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.obsidian_violet;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        cliffHeight,
        plinthW: 6.4 * S,
        plinthH: 0.42 * S,
        plinthD: 4.8 * S,
        cliffW: 5.1 * S,
        cliffH: 5.4 * S * cliffHeight,
        cliffD: 3.1 * S,
        cliffCenterZ: -0.35 * S,
        portalW: 2.55 * S,
        portalH: 3.05 * S * cliffHeight,
        portalD: 0.92 * S,
        portalCenterY: 0.42 * S + 1.56 * S * cliffHeight,
        rCore: 0.88 * S,
        wallTaper: roleProfile.wallTaper || 0.86
    });

    const matCliff = makeMat('mat_gcp_cliff', 'stone_mineral', { color: pal.cliff, roughness: 0.90, metalness: 0.03 });
    const matCliffDark = makeMat('mat_gcp_obsidian', 'stone_mineral', { color: pal.cliffDark, roughness: 0.86, metalness: 0.05 });
    const matMoss = makeMat('mat_gcp_moss', 'primary_surface', { color: pal.moss, roughness: 0.84, metalness: 0.02 });
    const matBark = makeMat('mat_gcp_bark', 'wood_natural', { color: pal.bark, roughness: 0.88, metalness: 0.02, microKind: 'bark' });
    const matIron = makeMat('mat_gcp_iron', 'metal_hardware', { color: pal.iron, roughness: 0.30, metalness: 0.56, hdrMetalness: 0.88 });
    const matVoid = makeMat('mat_gcp_void', 'secondary_trim', { color: pal.voidHex, roughness: 0.12, metalness: 0.24, clearcoat: 0.45 });
    const matCrystal = makeMat('mat_gcp_crystal', 'emissive_core', {
        color: pal.crystal, roughness: 0.16, metalness: 0.14,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.15 : 0.30,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.30, nightEmissive: glowHex, nightEmissiveIntensity: 1.15, nightUseAccent: true
    });
    const matGlow = makeMat('mat_gcp_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.50,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.50, nightEmissive: glowHex, nightEmissiveIntensity: 1.65, nightUseAccent: true
    });

    const vortexTex = makeVfxAlphaGradient('rune_ring', {
        size: 256, wrap: 'repeat', seed: 19, colorRamp: [pal.voidHex, pal.crystal, glowHex, '#FFF0FF']
    });
    const matVortex = makeMat('mat_gcp_vortex', 'emissive_core', {
        color: glowHex, map: vortexTex, alphaTest: 0.35, side: THREE.DoubleSide,
        roughness: 0.18, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.65,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.65, nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });
    registerMaterialEffect(matVortex, { scrollUV: [0.0, 0.38], pulseHz: 0.85, pulseAmpRange: [0.85, 1.45] });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.obsidian_violet;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_gcp_cliff) matByName.mat_gcp_cliff.color.set(p.cliff);
        if (matByName.mat_gcp_obsidian) matByName.mat_gcp_obsidian.color.set(p.cliffDark);
        if (matByName.mat_gcp_moss) matByName.mat_gcp_moss.color.set(p.moss);
        if (matByName.mat_gcp_void) matByName.mat_gcp_void.color.set(p.voidHex);
        if (matByName.mat_gcp_crystal) {
            matByName.mat_gcp_crystal.color.set(p.crystal);
            setDayEmissive(matByName.mat_gcp_crystal, g, 0.30);
            setNightEmissive(matByName.mat_gcp_crystal, g, 1.15);
        }
        if (matByName.mat_gcp_glow) {
            matByName.mat_gcp_glow.color.set(g);
            setDayEmissive(matByName.mat_gcp_glow, g, 0.50);
            setNightEmissive(matByName.mat_gcp_glow, g, 1.65);
        }
        if (matByName.mat_gcp_vortex) {
            matByName.mat_gcp_vortex.color.set(g);
            setDayEmissive(matByName.mat_gcp_vortex, g, 0.65);
            setNightEmissive(matByName.mat_gcp_vortex, g, 1.55);
        }
    });

    // 1. Stepped Basalt Plinth & Ruined Causeway
    const plinth = markNamedPart(makeMesh('cliff_plinth_base', bakeConvexEdgeHighlight(makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.14 * S, 2, 2.4, 0.95)), matCliffDark));
    plinth.position.set(0, L.plinthH * 0.5, 0);
    animGroup.add(plinth);

    const plinthShelf = makeMesh('cliff_plinth_moss_shelf', makeRoundedBox(L.plinthW - 0.34 * S, 0.14 * S, L.plinthD - 0.34 * S, 0.06 * S, 2, 2.35), matMoss);
    plinthShelf.position.set(0, L.plinthH + 0.04 * S, -0.04 * S);
    animGroup.add(plinthShelf);

    const step1 = makeMesh('portal_approach_step_1', bakeConvexEdgeHighlight(makeRoundedBox(2.45 * S, 0.16 * S, 0.92 * S, 0.04 * S, 2, 2.5)), matCliff);
    step1.position.set(0, L.plinthH + 0.08 * S, 1.68 * S);
    const step2 = makeMesh('portal_approach_step_2', bakeConvexEdgeHighlight(makeRoundedBox(2.12 * S, 0.16 * S, 0.68 * S, 0.04 * S, 2, 2.5)), matCliffDark);
    step2.position.set(0, L.plinthH + 0.22 * S, 1.38 * S);
    animGroup.add(step1, step2);

    // 2. Primary Sculpted Cliff Face (Main Crag, Buttresses, Overhang, Rear Strata)
    const cliffBaseY = L.plinthH - 0.04 * S;
    const cliffCore = markNamedPart(makeMesh(
        'cliff_mass_core',
        bakeConvexEdgeHighlight(makeRoundedBox(L.cliffW, L.cliffH, L.cliffD, 0.24 * S, 2, 2.35, 0.78)),
        matCliff
    ));
    cliffCore.position.set(0, cliffBaseY + L.cliffH * 0.5, L.cliffCenterZ);
    animGroup.add(cliffCore);

    const cragGeoL = bakeConvexEdgeHighlight(makeFaceted(makeImplicitBlob([
        { op: 'add', pos: [0, 0.0, 0], rx: 1.05 * S, ry: 2.15 * S * cliffHeight, rz: 1.15 * S },
        { op: 'add', pos: [-0.35 * S, -0.95 * S * cliffHeight, 0.32 * S], rx: 0.92 * S, ry: 1.10 * S * cliffHeight, rz: 0.95 * S },
        { op: 'add', pos: [0.22 * S, 1.45 * S * cliffHeight, -0.18 * S], rx: 0.72 * S, ry: 0.92 * S * cliffHeight, rz: 0.78 * S },
        { op: 'sub', pos: [0.58 * S, 0.25 * S * cliffHeight, 0.72 * S], r: 0.52 * S }
    ], { resolution: 20, blend: 0.26, noiseAmp: 0.05, noiseFreq: 2.0, seed: 11 })));
    const cliffButtressL = markNamedPart(makeMesh('cliff_buttress_l', cragGeoL, matCliffDark));
    cliffButtressL.position.set(-1.95 * S, cliffBaseY + 2.15 * S * cliffHeight, L.cliffCenterZ + 0.22 * S);
    animGroup.add(cliffButtressL);
    cragGeoL.dispose();

    const cragGeoR = bakeConvexEdgeHighlight(makeFaceted(makeImplicitBlob([
        { op: 'add', pos: [0, 0.0, 0], rx: 1.02 * S, ry: 1.92 * S * cliffHeight, rz: 1.10 * S },
        { op: 'add', pos: [0.38 * S, -0.82 * S * cliffHeight, 0.25 * S], rx: 0.88 * S, ry: 0.98 * S * cliffHeight, rz: 0.92 * S },
        { op: 'add', pos: [-0.15 * S, 1.25 * S * cliffHeight, -0.22 * S], rx: 0.68 * S, ry: 0.85 * S * cliffHeight, rz: 0.72 * S },
        { op: 'sub', pos: [-0.54 * S, 0.15 * S * cliffHeight, 0.68 * S], r: 0.48 * S }
    ], { resolution: 20, blend: 0.26, noiseAmp: 0.05, noiseFreq: 2.1, seed: 23 })));
    const cliffButtressR = markNamedPart(makeMesh('cliff_buttress_r', cragGeoR, matCliff));
    cliffButtressR.position.set(1.92 * S, cliffBaseY + 1.95 * S * cliffHeight, L.cliffCenterZ + 0.18 * S);
    animGroup.add(cliffButtressR);
    cragGeoR.dispose();

    const cliffBrow = markNamedPart(makeMesh(
        'cliff_overhang_brow',
        bakeConvexEdgeHighlight(makeRoundedBox(3.75 * S, 1.05 * S * cliffHeight, 1.65 * S, 0.16 * S, 2, 2.3, 0.84)),
        matCliffDark
    ));
    cliffBrow.position.set(0, cliffBaseY + L.cliffH - 0.58 * S * cliffHeight, L.cliffCenterZ + 0.78 * S);
    cliffBrow.rotation.x = 0.08;
    animGroup.add(cliffBrow);

    const crownRidge = makeMesh(
        'cliff_crown_ridge',
        bakeConvexEdgeHighlight(makeRoundedBox(3.25 * S, 0.78 * S * cliffHeight, 1.75 * S, 0.14 * S, 2, 2.35, 0.72)),
        matCliff
    );
    crownRidge.position.set(-0.22 * S, cliffBaseY + L.cliffH + 0.24 * S * cliffHeight, L.cliffCenterZ - 0.06 * S);
    animGroup.add(crownRidge);

    const topMossCap = makeMesh('cliff_top_moss_cap', makeRoundedBox(2.95 * S, 0.16 * S, 1.48 * S, 0.06 * S, 2, 2.3), matMoss);
    topMossCap.position.set(-0.22 * S, cliffBaseY + L.cliffH + 0.62 * S * cliffHeight, L.cliffCenterZ - 0.06 * S);
    animGroup.add(topMossCap);

    // Back-3/4 sculpted basalt strata & glowing rear volcanic fissure
    const rearTier1 = markNamedPart(makeMesh('cliff_rear_strata_1', bakeConvexEdgeHighlight(makeRoundedBox(4.15 * S, 2.65 * S * cliffHeight, 0.92 * S, 0.16 * S, 2, 2.35, 0.84)), matCliffDark));
    rearTier1.position.set(0.18 * S, cliffBaseY + 1.32 * S * cliffHeight, L.cliffCenterZ - L.cliffD * 0.5 - 0.26 * S);
    const rearTier2 = makeMesh('cliff_rear_strata_2', bakeConvexEdgeHighlight(makeRoundedBox(2.85 * S, 1.85 * S * cliffHeight, 0.72 * S, 0.14 * S, 2, 2.35, 0.78)), matCliff);
    rearTier2.position.set(-0.55 * S, cliffBaseY + 3.25 * S * cliffHeight, L.cliffCenterZ - L.cliffD * 0.5 - 0.16 * S);
    const rearFissure = makeMesh('cliff_rear_fissure_glow', makeRoundedBox(0.18 * S, 1.65 * S * cliffHeight, 0.12 * S, 0.03 * S, 1, 2.4), matGlow, false);
    rearFissure.position.set(0.52 * S, cliffBaseY + 1.55 * S * cliffHeight, L.cliffCenterZ - L.cliffD * 0.5 - 0.70 * S);
    rearFissure.rotation.z = -0.14;
    animGroup.add(rearTier1, rearTier2, rearFissure);

    // 3. Recessed Portal Archway, Horned Frame, Keystone Seal & Vortex Core
    const portalFrontZ = L.cliffCenterZ + L.cliffD * 0.5 + 0.12 * S;
    const portalRecess = markNamedPart(makeMesh(
        'portal_recess_chamber',
        makeRecessedPanel(L.portalW, L.portalH, L.portalD, 0.34 * S, 0.62 * S, 0.06 * S),
        matCliffDark
    ));
    portalRecess.position.set(0, L.portalCenterY, portalFrontZ);
    animGroup.add(portalRecess);

    const voidMirror = makeMesh('portal_void_mirror', makeRoundedBox(L.portalW - 0.76 * S, L.portalH - 0.74 * S, 0.08 * S, 0.03 * S, 1, 2.5), matVoid, false);
    voidMirror.position.set(0, L.portalCenterY, portalFrontZ - 0.12 * S);
    animGroup.add(voidMirror);

    const keystone = markNamedPart(makeMesh(
        'portal_keystone_lintel',
        bakeConvexEdgeHighlight(makeRoundedBox(1.52 * S, 0.62 * S, 0.42 * S, 0.06 * S, 2, 2.45, 1.12)),
        matCliff
    ));
    keystone.position.set(0, L.portalCenterY + L.portalH * 0.5 + 0.18 * S, portalFrontZ + 0.34 * S);
    animGroup.add(keystone);

    const sealDecalMat = makeCanvasDecal('mat_gcp_seal_decal', (ctx2d, w, h) => {
        drawCivilizationMotif(ctx2d, w, h, 'medieval_heraldry', { bgColor: pal.cliffDark, primaryColor: glowHex, accentColor: pal.crystal });
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 14;
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.25, h * 0.66);
        ctx2d.lineTo(w * 0.34, h * 0.32);
        ctx2d.lineTo(w * 0.50, h * 0.54);
        ctx2d.lineTo(w * 0.66, h * 0.32);
        ctx2d.lineTo(w * 0.75, h * 0.66);
        ctx2d.closePath();
        ctx2d.stroke();
    }, {
        width: 512, height: 256, roughness: 0.36, metalness: 0.16,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.28, nightEmissive: glowHex, nightEmissiveIntensity: 1.15, nightUseAccent: true
    });
    mountSurfaceDecal('portal_keystone_seal', keystone, sealDecalMat, [1.14 * S, 0.44 * S], {
        face: '+z', surfaceOffset: 0.014 * S, parent: animGroup
    });

    // Sculpted obsidian fang ribs framing left & right of portal maw
    for (const sgn of [-1, 1]) {
        const ribPts = [
            [sgn * 1.16 * S, cliffBaseY + 0.08 * S, portalFrontZ + 0.32 * S],
            [sgn * 1.48 * S, L.portalCenterY - 0.25 * S, portalFrontZ + 0.54 * S],
            [sgn * 1.32 * S, L.portalCenterY + L.portalH * 0.38, portalFrontZ + 0.60 * S],
            [sgn * 0.68 * S, L.portalCenterY + L.portalH * 0.58, portalFrontZ + 0.50 * S]
        ];
        const ribGeo = makeTaperedTube(ribPts, [0.24 * S, 0.20 * S, 0.15 * S, 0.07 * S], 12, 7, { profile: 'd_trim', normalHint: [0, 0, 1] });
        const ribMesh = markNamedPart(makeMesh(`portal_fang_rib_${sgn > 0 ? 'l' : 'r'}`, ribGeo, matCliffDark));
        animGroup.add(ribMesh);
        ribGeo.dispose();

        const ironCollar = makeMesh(`portal_rib_collar_${sgn > 0 ? 'l' : 'r'}`, makeRoundedBox(0.46 * S, 0.22 * S, 0.46 * S, 0.04 * S, 1, 2.5), matIron);
        ironCollar.position.set(sgn * 1.38 * S, L.portalCenterY - 0.45 * S, portalFrontZ + 0.46 * S);
        animGroup.add(ironCollar);

        const runeBar = makeMesh(`portal_jamb_rune_${sgn > 0 ? 'l' : 'r'}`, makeRoundedBox(0.08 * S, 1.45 * S * cliffHeight, 0.08 * S, 0.02 * S, 1, 2.4), matGlow, false);
        runeBar.position.set(sgn * (L.portalW * 0.5 - 0.16 * S), L.portalCenterY, portalFrontZ + L.portalD * 0.5 + 0.03 * S);
        animGroup.add(runeBar);
    }

    // Core Pivot: Spinning Eroded Greed Vortex + Rune Ring
    const corePivot = mountPivotAtLocal('core_pivot', animGroup, [0, L.portalCenterY, portalFrontZ + 0.08 * S], {
        role: 'energy_core', kind: 'rigid_pivot', order: 'XYZ', axes: ['z'],
        idleMotion: { spinRpm: 14, spinAxis: 'z' }
    });
    markNamedPart(corePivot);

    const vortexGeo = makeErodedVortexGeo(L.rCore * 0.34, L.rCore * 1.02, 0.46 * S, {
        radialSeg: 20, heightSeg: 6, twistTurns: 0.75, waistPinch: 0.76
    });
    const vortexMesh = markNamedPart(makeMesh('portal_vortex_swirl', vortexGeo, matVortex, false));
    vortexMesh.rotation.x = Math.PI * 0.5;
    vortexMesh.userData.allowFloat = true;
    corePivot.add(vortexMesh);
    vortexGeo.dispose();

    const ringGeo = makeShockwaveRingGeo(L.rCore * 0.72, L.rCore * 1.04, 0.10 * S, {
        radialSeg: 22, ringSeg: 4, waveCount: 6, waveAmp: 0.03 * S
    });
    const ringMesh = makeMesh('portal_vortex_ring', ringGeo, matGlow, false);
    ringMesh.rotation.x = Math.PI * 0.5;
    ringMesh.position.z = 0.06 * S;
    ringMesh.userData.allowFloat = true;
    corePivot.add(ringMesh);
    ringGeo.dispose();

    const coreOrb = makeMesh('portal_vortex_eye', new THREE.OctahedronGeometry(0.24 * S, 1), matGlow, false);
    coreOrb.position.set(0, 0, 0.10 * S);
    coreOrb.scale.set(0.85, 1.35, 0.55);
    coreOrb.userData.allowFloat = true;
    corePivot.add(coreOrb);

    // 4. Asymmetric Hero Features: Upper-Left Gnarled Dead Tree + Right Corrupted Shrine Brazier
    const deadTree = makeBranchingTree('cliff_blighted_tree', matBark, {
        trunkHeight: 1.55 * S, baseRadius: 0.16 * S, rootFlare: 1.6, branchCount: 4, subBranches: 1, lean: 0.18, seed: 77
    });
    deadTree.group.position.set(-1.32 * S, cliffBaseY + L.cliffH + 0.22 * S * cliffHeight, L.cliffCenterZ - 0.18 * S);
    deadTree.group.rotation.y = 0.55;
    markNamedPart(deadTree.group);
    animGroup.add(deadTree.group);

    // Right-flank corrupted iron shrine brazier (clamped strictly inside plinth)
    const brazierX = 2.15 * S, brazierZ = 1.48 * S;
    const brazierBase = markNamedPart(makeMesh('cliff_corrupted_brazier_r', bakeConvexEdgeHighlight(makeRoundedBox(0.68 * S, 0.78 * S, 0.68 * S, 0.06 * S, 2, 2.45, 0.82)), matCliffDark));
    brazierBase.position.set(brazierX, L.plinthH + 0.35 * S, brazierZ);
    const brazierBowl = makeMesh('cliff_brazier_bowl_r', bakeConvexEdgeHighlight(makeRoundedBox(0.76 * S, 0.32 * S, 0.76 * S, 0.06 * S, 2, 2.45, 1.25)), matIron);
    brazierBowl.position.set(brazierX, L.plinthH + 0.86 * S, brazierZ);
    const brazierFlame = makeMesh('cliff_brazier_ember_r', makeFaceted(new THREE.OctahedronGeometry(0.26 * S, 0)), matGlow, false);
    brazierFlame.position.set(brazierX, L.plinthH + 1.12 * S, brazierZ);
    brazierFlame.scale.set(0.85, 1.35, 0.85);
    animGroup.add(brazierBase, brazierBowl, brazierFlame);

    // 5. Optional Structure Knob: Chained Left Monolith, Corruption Veins & Jagged Crystal Clusters
    if (hasCorruptionSpikes) {
        const monoX = -2.28 * S, monoZ = 1.35 * S;
        const monolith = markNamedPart(makeMesh(
            'cliff_hero_obelisk_l',
            bakeConvexEdgeHighlight(makeRoundedBox(0.72 * S, 2.75 * S * cliffHeight, 0.72 * S, 0.07 * S, 2, 2.45, 0.66)),
            matCliffDark
        ));
        monolith.position.set(monoX, L.plinthH + 1.32 * S * cliffHeight, monoZ);
        monolith.rotation.z = 0.09;
        monolith.rotation.y = 0.24;
        animGroup.add(monolith);

        const monoBand = makeMesh('obelisk_iron_band_l', makeRoundedBox(0.66 * S, 0.18 * S, 0.66 * S, 0.03 * S, 1, 2.5), matIron);
        monoBand.position.set(monoX - 0.08 * S, L.plinthH + 1.95 * S * cliffHeight, monoZ);
        monoBand.rotation.z = 0.09;
        monoBand.rotation.y = 0.24;
        animGroup.add(monoBand);

        const monoRune = makeMesh('obelisk_rune_core_l', makeRoundedBox(0.14 * S, 0.68 * S, 0.14 * S, 0.02 * S, 1, 2.4), matGlow, false);
        monoRune.position.set(monoX - 0.04 * S, L.plinthH + 1.45 * S * cliffHeight, monoZ + 0.30 * S);
        monoRune.rotation.z = 0.09;
        animGroup.add(monoRune);

        // Twin iron anchor chains bridging monolith to cliff buttress
        makeStrutBetween('obelisk_chain_upper', [monoX + 0.14 * S, L.plinthH + 1.95 * S * cliffHeight, monoZ - 0.12 * S], [-1.72 * S, L.plinthH + 2.45 * S * cliffHeight, portalFrontZ - 0.15 * S], 0.038 * S, matIron, { parent: animGroup, embed: 0.04 * S });
        makeStrutBetween('obelisk_chain_lower', [monoX + 0.18 * S, L.plinthH + 1.15 * S * cliffHeight, monoZ - 0.14 * S], [-1.68 * S, L.plinthH + 1.38 * S * cliffHeight, portalFrontZ - 0.10 * S], 0.034 * S, matIron, { parent: animGroup, embed: 0.04 * S });

        // Pulsing Greed corruption veins snaking across cliff shoulders
        for (const sgn of [-1, 1]) {
            const veinPts = [
                [sgn * 1.15 * S, L.portalCenterY + L.portalH * 0.36, portalFrontZ + 0.26 * S],
                [sgn * 1.85 * S, L.portalCenterY + L.portalH * 0.20, portalFrontZ + 0.12 * S],
                [sgn * 2.18 * S, L.plinthH + 1.10 * S, portalFrontZ - 0.12 * S],
                [sgn * 2.35 * S, L.plinthH + 0.06 * S, 0.52 * S]
            ];
            const veinGeo = makeTaperedTube(veinPts, [0.11 * S, 0.08 * S, 0.06 * S, 0.04 * S], 12, 6);
            animGroup.add(makeMesh(`greed_corruption_vein_${sgn > 0 ? 'l' : 'r'}`, veinGeo, matCrystal, false));
            veinGeo.dispose();
        }

        // Jagged Greed crystal clusters grounded on plinth & upper brow
        const crystalSpecs = [
            ['crystal_flank_l1', -1.48 * S, L.plinthH + 0.42 * S, 1.62 * S, 0.22 * S, 0.92 * S, 0.18, -0.14],
            ['crystal_flank_l2', -1.78 * S, L.plinthH + 0.28 * S, 1.85 * S, 0.16 * S, 0.62 * S, 0.26, 0.22],
            ['crystal_flank_r1', 1.54 * S, L.plinthH + 0.46 * S, 1.72 * S, 0.24 * S, 0.98 * S, -0.16, 0.18],
            ['crystal_flank_r2', 1.82 * S, L.plinthH + 0.26 * S, 1.94 * S, 0.15 * S, 0.58 * S, -0.28, -0.15],
            ['crystal_brow_l', -1.12 * S, cliffBaseY + L.cliffH - 0.08 * S * cliffHeight, portalFrontZ + 0.15 * S, 0.20 * S, 0.86 * S, 0.28, 0.16],
            ['crystal_brow_r', 1.24 * S, cliffBaseY + L.cliffH - 0.16 * S * cliffHeight, portalFrontZ + 0.12 * S, 0.22 * S, 0.94 * S, -0.26, -0.12]
        ];
        const shardBaseGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.ConeGeometry(1, 1, 5)));
        for (const [cname, cx, cy, cz, rShard, hShard, rz, rx] of crystalSpecs) {
            const shard = makeMesh(cname, shardBaseGeo, matCrystal, false);
            shard.scale.set(rShard, hShard, rShard);
            shard.position.set(cx, cy, cz);
            shard.rotation.set(rx, rand() * Math.PI, rz);
            animGroup.add(shard);
        }
        shardBaseGeo.dispose();
    }

    // 6. Grounded Basalt Scatter Boulders on Plinth Flanks
    const boulderGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.DodecahedronGeometry(0.38 * S, 0)));
    for (const [bi, bx, bz, bScale] of [
        [1, -2.42 * S, 0.22 * S, 1.15],
        [2, 2.48 * S, 0.35 * S, 1.05],
        [3, -2.28 * S, -1.55 * S, 1.25],
        [4, 2.32 * S, -1.62 * S, 1.10]
    ]) {
        const rock = makeMesh(`cliff_scatter_rock_${bi}`, boulderGeo, bi % 2 === 0 ? matCliff : matCliffDark);
        rock.scale.set(bScale, bScale * 0.72, bScale * 0.92);
        rock.position.set(bx, L.plinthH + 0.16 * S * bScale, bz);
        rock.rotation.set((rand() - 0.5) * 0.12, rand() * Math.PI * 2, (rand() - 0.5) * 0.12);
        animGroup.add(rock);
    }
    boulderGeo.dispose();

    // 7. Standard Sockets & Analytical Colliders
    addSocket('front_entry', animGroup, [0, L.plinthH + 0.16 * S, L.plinthD * 0.5 + 0.12 * S], [0, 0, 0], { accepts: ['vfx_status', 'prop_small'] });
    addSocket('roof_mount', animGroup, [-0.22 * S, cliffBaseY + L.cliffH + 0.72 * S * cliffHeight, L.cliffCenterZ - 0.06 * S], [0, 0, 0], { accepts: ['vfx_status', 'prop_small'] });
    addSocket('portal_core_fx', corePivot, [0, 0, 0.18 * S], [0, 0, 0], { accepts: ['vfx_impact', 'vfx_status'] });

    addAutoCollider([plinth, cliffCore, cliffButtressL, cliffButtressR], {
        name: 'col_cliff_main', type: 'box', parentNode: animGroup, layer: 'architecture'
    });
    addCollider({
        name: 'col_cliff_overhang', type: 'box', parentNode: animGroup,
        center: [0, cliffBaseY + L.cliffH - 0.45 * S * cliffHeight, L.cliffCenterZ + 0.65 * S],
        halfExtents: [1.95 * S, 0.65 * S * cliffHeight, 0.92 * S],
        layer: 'architecture'
    });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}