// Asset: sculpted_sand_tower | Pack: arid_desert | OpenPoly3D V1.0 Recipe
// Vinyl-Chibi Sculpted Sand Tower with stepped battered tiers, spiral relief, asymmetric side turret, and pennant/brazier spire.
export const meta = {
    id: 'sculpted_sand_tower',
    name: 'Sculpted Sand Tower',
    pack: 'arid_desert',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 2.6, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['building_exterior', 'night_windows', 'equippable_sockets'],
    sceneTags: ['tower', 'sandcastle', 'sand', 'desert', 'fortress', 'diorama', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'golden_dune', options: ['golden_dune', 'coral_beach', 'amber_canyon'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        towerHeight: { type: 'number', group: 'proportion', default: 5.2, min: 4.0, max: 6.4, step: 0.6 },
        hasSideTurret: { type: 'boolean', group: 'structure', default: true },
        spireStyle: { type: 'select', group: 'structure', default: 'conical_pennant', options: ['conical_pennant', 'crowned_brazier'] },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Golden Dune Citadel', values: { colorway: 'golden_dune', accentColor: '', towerHeight: 5.2, hasSideTurret: true, spireStyle: 'conical_pennant', nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Coastal Sand Keep', values: { colorway: 'coral_beach', accentColor: '', towerHeight: 4.0, hasSideTurret: false, spireStyle: 'conical_pennant', nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Grand Canyon Spire', values: { colorway: 'amber_canyon', accentColor: '', towerHeight: 6.4, hasSideTurret: true, spireStyle: 'crowned_brazier', nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Lantern Lit Beacon', values: { colorway: 'golden_dune', accentColor: '#FF9E2C', towerHeight: 5.2, hasSideTurret: true, spireStyle: 'crowned_brazier', nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Coral Watch Beacon', values: { colorway: 'coral_beach', accentColor: '#00E5FF', towerHeight: 4.6, hasSideTurret: false, spireStyle: 'crowned_brazier', nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['desert_oasis_well', 'sandstone_arch_gate', 'driftwood_beach_lantern', 'carved_dune_obelisk'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout, lodSeg,
        inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
        makeLatheProfile, makeTaperedTube, makeSmoothBlob, makeSubdividedSheet,
        makeStrutBetween, wrapRibbonOnSurface, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        bindAutoSkinByAxis, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['golden_dune', 'coral_beach', 'amber_canyon'], 'golden_dune');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const towerHeight = clamp(options.towerHeight, 4.0, 6.4, 5.2);
    const hasSideTurret = options.hasSideTurret !== undefined ? Boolean(options.hasSideTurret) : true;
    const spireStyle = pick(options.spireStyle, ['conical_pennant', 'crowned_brazier'], 'conical_pennant');
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, towerHeight, hasSideTurret, spireStyle, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        golden_dune: { sand: '#E4C38A', trim: '#C6985C', base: '#D1A96E', wood: '#8A5F38', cloth: '#C93B4B', shell: '#F7E7D5', glow: '#FF9E2C' },
        coral_beach: { sand: '#EED6B0', trim: '#D6A478', base: '#D9BC91', wood: '#9A7856', cloth: '#2F6FD6', shell: '#FFF0E6', glow: '#00E5FF' },
        amber_canyon: { sand: '#D99E68', trim: '#B37345', base: '#C28554', wood: '#6E4726', cloth: '#3B8C5A', shell: '#F2DCC2', glow: '#FF9E2C' }
    };
    const pal = PALETTES[colorway] || PALETTES.golden_dune;
    const glowHex = resolveHex(accentColor, pal.glow);

    const hScale = towerHeight / 5.2;
    const L = strictLayout({
        S,
        plinthH: 0.34 * S,
        rPlinthBot: 2.25 * S,
        rPlinthTop: 1.88 * S,
        lowerH: 2.05 * hScale * S,
        rLowerBot: 1.32 * S,
        rLowerTop: 1.08 * S,
        corniceH: 0.24 * S,
        rCornice: 1.24 * S,
        upperH: 1.55 * hScale * S,
        rUpperBot: 1.02 * S,
        rUpperTop: 0.90 * S,
        parapetH: 0.42 * S,
        rParapet: 1.08 * S,
        spireH: 1.28 * hScale * S,
        rTurretBot: 0.62 * S,
        rTurretTop: 0.50 * S,
        turretH: 2.35 * hScale * S,
        turretX: 1.18 * S,
        turretZ: 0.48 * S
    });

    const matSand = makeMat('mat_sand_main', 'primary_surface', {
        color: pal.sand, roughness: 0.88, metalness: 0.02,
        microKind: roleProfile.primaryMicroKind || 'stone', weathering: 'subtle'
    });
    const matTrim = makeMat('mat_sand_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.80, metalness: 0.03,
        microKind: 'stone', weathering: 'subtle'
    });
    const matBase = makeMat('mat_sand_base', 'stone_mineral', {
        color: pal.base, roughness: 0.90, metalness: 0.02,
        microKind: 'stone', weathering: 'subtle'
    });
    const matWood = makeMat('mat_sand_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.72, metalness: 0.03, microKind: 'wood'
    });
    const matCloth = makeMat('mat_sand_cloth', 'cloth_accent', {
        color: pal.cloth, roughness: 0.76, metalness: 0.02,
        microKind: 'cloth_fold', side: THREE.DoubleSide
    });
    const matBrass = makeMat('mat_sand_brass', 'metal_hardware', {
        color: '#D4A24C', roughness: 0.28, metalness: 0.55, hdrMetalness: 0.88
    });
    const matShell = makeMat('mat_sand_shell', 'organic_skin', {
        color: pal.shell, roughness: 0.38, metalness: 0.08
    });
    const matGlow = makeMat('mat_sand_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.22,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.golden_dune;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_sand_main) matByName.mat_sand_main.color.set(p.sand);
        if (matByName.mat_sand_trim) matByName.mat_sand_trim.color.set(p.trim);
        if (matByName.mat_sand_base) matByName.mat_sand_base.color.set(p.base);
        if (matByName.mat_sand_wood) matByName.mat_sand_wood.color.set(p.wood);
        if (matByName.mat_sand_cloth) matByName.mat_sand_cloth.color.set(p.cloth);
        if (matByName.mat_sand_shell) matByName.mat_sand_shell.color.set(p.shell);
        if (matByName.mat_sand_glow) {
            matByName.mat_sand_glow.color.set(g);
            setDayEmissive(matByName.mat_sand_glow, g, 0.22);
            setNightEmissive(matByName.mat_sand_glow, g, 1.55);
        }
    });

    const segDrum = lodSeg(24, 14);
    const segSmall = lodSeg(14, 8);

    const plinthGeo = makeLatheProfile([
        [0, 0],
        [L.rPlinthBot, 0],
        [L.rPlinthBot * 0.98, L.plinthH * 0.35],
        [L.rPlinthTop * 1.04, L.plinthH * 0.78],
        [L.rPlinthTop, L.plinthH],
        [0, L.plinthH]
    ], segDrum);
    const plinthMesh = markNamedPart(makeMesh('sand_dune_plinth', plinthGeo, matBase));
    animGroup.add(plinthMesh);

    const baseY = L.plinthH - 0.03 * S;
    const collarGeo = makeLatheProfile([
        [0, 0],
        [L.rLowerBot + 0.20 * S, 0],
        [L.rLowerBot + 0.16 * S, 0.18 * S],
        [L.rLowerBot + 0.08 * S, 0.28 * S],
        [0, 0.28 * S]
    ], lodSeg(12, 8));
    const collarMesh = makeMesh('sand_foundation_collar', collarGeo, matTrim);
    collarMesh.position.set(0, baseY, 0);
    animGroup.add(collarMesh);

    const lowerDrumGeo = makeLatheProfile([
        [0, 0],
        [L.rLowerBot, 0],
        [L.rLowerBot * 0.97, L.lowerH * 0.24],
        [L.rLowerBot * 0.94, L.lowerH * 0.28],
        [L.rLowerBot * 0.95, L.lowerH * 0.32],
        [L.rLowerBot * 0.88, L.lowerH * 0.64],
        [L.rLowerBot * 0.85, L.lowerH * 0.68],
        [L.rLowerBot * 0.86, L.lowerH * 0.72],
        [L.rLowerTop, L.lowerH],
        [0, L.lowerH]
    ], segDrum);
    const lowerDrum = markNamedPart(makeMesh('sand_lower_drum', lowerDrumGeo, matSand));
    lowerDrum.position.set(0, baseY, 0);
    animGroup.add(lowerDrum);

    const corniceY = baseY + L.lowerH - 0.04 * S;
    const corniceGeo = makeLatheProfile([
        [0, 0],
        [L.rLowerTop * 0.98, 0],
        [L.rCornice, L.corniceH * 0.42],
        [L.rCornice * 1.02, L.corniceH * 0.72],
        [L.rCornice * 0.95, L.corniceH],
        [0, L.corniceH]
    ], segDrum);
    const corniceMesh = markNamedPart(makeMesh('sand_mid_cornice', corniceGeo, matTrim));
    corniceMesh.position.set(0, corniceY, 0);
    animGroup.add(corniceMesh);

    const upperBaseY = corniceY + L.corniceH - 0.04 * S;
    const upperDrumGeo = makeLatheProfile([
        [0, 0],
        [L.rUpperBot, 0],
        [L.rUpperBot * 0.96, L.upperH * 0.45],
        [L.rUpperBot * 0.92, L.upperH * 0.50],
        [L.rUpperBot * 0.93, L.upperH * 0.55],
        [L.rUpperTop, L.upperH],
        [0, L.upperH]
    ], segDrum);
    const upperDrum = markNamedPart(makeMesh('sand_upper_drum', upperDrumGeo, matSand));
    upperDrum.position.set(0, upperBaseY, 0);
    animGroup.add(upperDrum);

    const lowerRibbonGeo = wrapRibbonOnSurface(
        (y) => {
            const t = clamp((y - baseY) / L.lowerH, 0, 1, 0);
            return L.rLowerBot * (1 - t) + L.rLowerTop * t;
        },
        baseY + 0.34 * S,
        corniceY - 0.06 * S,
        { turns: 1.35, samples: lodSeg(40, 24), thickness: 0.085 * S, width: 0.14 * S, embed: 0.018 * S, startDeg: 35, profile: 'strap' }
    );
    const lowerRibbon = makeMesh('sand_spiral_relief_lower', lowerRibbonGeo, matTrim);
    animGroup.add(lowerRibbon);

    const upperRibbonGeo = wrapRibbonOnSurface(
        (y) => {
            const t = clamp((y - upperBaseY) / L.upperH, 0, 1, 0);
            return L.rUpperBot * (1 - t) + L.rUpperTop * t;
        },
        upperBaseY + 0.12 * S,
        upperBaseY + L.upperH - 0.12 * S,
        { turns: 1.0, samples: lodSeg(32, 20), thickness: 0.072 * S, width: 0.12 * S, embed: 0.016 * S, startDeg: 140, profile: 'strap' }
    );
    const upperRibbon = makeMesh('sand_spiral_relief_upper', upperRibbonGeo, matTrim);
    animGroup.add(upperRibbon);

    const parapetBaseY = upperBaseY + L.upperH - 0.04 * S;
    const parapetRimGeo = makeLatheProfile([
        [0, 0],
        [L.rUpperTop * 0.96, 0],
        [L.rParapet, L.parapetH * 0.45],
        [L.rParapet * 1.02, L.parapetH * 0.85],
        [L.rParapet * 0.94, L.parapetH],
        [L.rParapet * 0.78, L.parapetH],
        [L.rParapet * 0.76, L.parapetH * 0.55],
        [0, L.parapetH * 0.55]
    ], segDrum);
    const parapetRim = markNamedPart(makeMesh('sand_parapet_crown', parapetRimGeo, matTrim));
    parapetRim.position.set(0, parapetBaseY, 0);
    animGroup.add(parapetRim);

    const merlonCount = 8;
    const merlonGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.32 * S, 0.34 * S, 0.24 * S, 0.045 * S, 2, 2.45, 0.90));
    const rMerlon = L.rParapet * 0.87;
    const merlonY = parapetBaseY + L.parapetH + 0.13 * S;
    for (let i = 0; i < merlonCount; i++) {
        const ang = (i / merlonCount) * Math.PI * 2 + Math.PI / merlonCount;
        const m = makeMesh(`sand_merlon_${i + 1}`, merlonGeo, matSand);
        m.position.set(Math.sin(ang) * rMerlon, merlonY, Math.cos(ang) * rMerlon);
        m.rotation.set((rand() - 0.5) * 0.04, ang, (rand() - 0.5) * 0.04);
        animGroup.add(m);
    }
    merlonGeo.dispose();

    const deckTopY = parapetBaseY + L.parapetH * 0.55;
    let roofMountY = deckTopY + 0.25 * S;

    if (spireStyle === 'conical_pennant') {
        const spireBaseY = deckTopY - 0.02 * S;
        const rSpireBot = L.rParapet * 0.72;
        const spireGeo = makeLatheProfile([
            [0, 0],
            [rSpireBot, 0],
            [rSpireBot * 0.78, L.spireH * 0.28],
            [rSpireBot * 0.46, L.spireH * 0.62],
            [rSpireBot * 0.18, L.spireH * 0.88],
            [0.06 * S, L.spireH],
            [0, L.spireH]
        ], segDrum);
        const spireMesh = markNamedPart(makeMesh('sand_conical_spire', spireGeo, matSand));
        spireMesh.position.set(0, spireBaseY, 0);
        animGroup.add(spireMesh);

        for (let r = 0; r < 4; r++) {
            const ang = (r / 4) * Math.PI * 2 + Math.PI * 0.25;
            const ribPts = [
                [Math.sin(ang) * rSpireBot * 0.96, spireBaseY + 0.02 * S, Math.cos(ang) * rSpireBot * 0.96],
                [Math.sin(ang) * rSpireBot * 0.62, spireBaseY + L.spireH * 0.45, Math.cos(ang) * rSpireBot * 0.62],
                [Math.sin(ang) * rSpireBot * 0.14, spireBaseY + L.spireH * 0.92, Math.cos(ang) * rSpireBot * 0.14]
            ];
            const ribMesh = makeMesh(`spire_rib_${r + 1}`, makeTaperedTube(ribPts, [0.065 * S, 0.045 * S, 0.028 * S], 10, 8), matTrim);
            animGroup.add(ribMesh);
        }

        const poleBotY = spireBaseY + L.spireH - 0.08 * S;
        const poleTopY = poleBotY + 0.96 * S;
        const flagPole = markNamedPart(makeMesh('spire_flagpole', makeTaperedTube([[0, poleBotY, 0], [0, poleTopY, 0]], [0.042 * S, 0.028 * S], 8, 8), matWood));
        animGroup.add(flagPole);

        const finialOrb = makeMesh('spire_finial_orb', makeSmoothBlob(0.085 * S, { wSeg: 10, hSeg: 8, amp: 0.03 }), matBrass);
        finialOrb.position.set(0, poleTopY + 0.04 * S, 0);
        animGroup.add(finialOrb);

        const flagGeo = makeSubdividedSheet(0.76 * S, 0.36 * S, 0.018 * S, {
            segX: 8, segY: 4, topWidthRatio: 1.0, bottomWidthRatio: 0.72,
            curveZ: 0.06 * S, pleatAmp: 0.025 * S, pleatCount: 2, centered: false
        });
        flagGeo.translate(0.015 * S, -0.36 * S, 0);
        const flagRig = bindAutoSkinByAxis('spire_pennant_flag', flagGeo, matCloth, {
            boneCount: 3, bonePrefix: 'flag', axis: 'x', pinRoot: true, parent: animGroup, shadow: true
        });
        flagRig.group.position.set(0, poleTopY - 0.06 * S, 0);
        if (flagRig.mesh) flagRig.mesh.receiveShadow = false;
        roofMountY = poleTopY + 0.12 * S;
    } else {
        const pedBaseY = deckTopY - 0.02 * S;
        const pedH = 0.56 * S;
        const brazierGeo = makeLatheProfile([
            [0, 0],
            [0.54 * S, 0],
            [0.40 * S, pedH * 0.42],
            [0.56 * S, pedH * 0.78],
            [0.62 * S, pedH],
            [0.44 * S, pedH],
            [0.36 * S, pedH * 0.78],
            [0, pedH * 0.78]
        ], segSmall);
        const brazierMesh = markNamedPart(makeMesh('sand_crown_brazier', brazierGeo, matTrim));
        brazierMesh.position.set(0, pedBaseY, 0);
        animGroup.add(brazierMesh);

        const emberCore = markNamedPart(makeMesh('brazier_ember_core', makeSmoothBlob(0.32 * S, { wSeg: 12, hSeg: 10, amp: 0.14, scaleX: 1.05, scaleY: 0.78, scaleZ: 1.05 }), matGlow, false));
        emberCore.position.set(0, pedBaseY + pedH + 0.06 * S, 0);
        animGroup.add(emberCore);

        const pinGeo = makeLatheProfile([
            [0, 0], [0.16 * S, 0], [0.11 * S, 0.44 * S], [0.03 * S, 0.68 * S], [0, 0.68 * S]
        ], 10);
        for (let p = 0; p < 4; p++) {
            const ang = (p / 4) * Math.PI * 2 + Math.PI * 0.25;
            const px = Math.sin(ang) * 0.54 * S;
            const pz = Math.cos(ang) * 0.54 * S;
            const prong = makeMesh(`brazier_prong_${p + 1}`, makeTaperedTube([
                [px * 0.86, pedBaseY + pedH * 0.68, pz * 0.86],
                [px * 1.12, pedBaseY + pedH * 1.08, pz * 1.12],
                [px * 0.92, pedBaseY + pedH * 1.42, pz * 0.92]
            ], [0.032 * S, 0.026 * S, 0.018 * S], 8, 6), matBrass);
            animGroup.add(prong);

            const pinn = makeMesh(`crown_pinnacle_${p + 1}`, pinGeo, matSand);
            pinn.position.set(Math.sin(ang) * L.rParapet * 0.85, parapetBaseY + L.parapetH - 0.02 * S, Math.cos(ang) * L.rParapet * 0.85);
            animGroup.add(pinn);
        }
        pinGeo.dispose();
        roofMountY = pedBaseY + pedH + 0.36 * S;
    }

    const portalW = 1.02 * S;
    const portalH = 1.38 * S;
    const portalD = 0.52 * S;
    const portalZ = L.rLowerBot - 0.08 * S;
    const portalHousing = markNamedPart(makeMesh('sand_portal_housing', makeRecessedPanel(portalW, portalH, portalD, 0.14 * S, 0.22 * S, 0.03 * S), matTrim));
    portalHousing.position.set(0, baseY + portalH * 0.5, portalZ);
    animGroup.add(portalHousing);

    const doorPanel = makeMesh('sand_portal_door', makeRoundedBox(portalW - 0.32 * S, portalH - 0.28 * S, 0.10 * S, 0.02 * S, 1, 2.5), matWood);
    doorPanel.position.set(0, baseY + (portalH - 0.28 * S) * 0.5 + 0.08 * S, portalZ + portalD * 0.5 - 0.20 * S);
    animGroup.add(doorPanel);

    const doorHandle = makeMesh('sand_door_ring', makeSmoothBlob(0.055 * S, { wSeg: 8, hSeg: 6, amp: 0.02 }), matBrass);
    doorHandle.position.set(0.18 * S, baseY + 0.62 * S, portalZ + portalD * 0.5 - 0.12 * S);
    animGroup.add(doorHandle);

    const portalCrown = makeMesh('sand_portal_lintel', bakeConvexEdgeHighlight(makeRoundedBox(portalW + 0.16 * S, 0.18 * S, portalD + 0.12 * S, 0.04 * S, 2, 2.45)), matSand);
    portalCrown.position.set(0, baseY + portalH + 0.06 * S, portalZ + 0.02 * S);
    animGroup.add(portalCrown);

    const stepSlab = makeMesh('sand_entry_step', makeRoundedBox(portalW + 0.20 * S, 0.14 * S, 0.42 * S, 0.03 * S, 2, 2.45), matTrim);
    stepSlab.position.set(0, baseY + 0.07 * S, portalZ + portalD * 0.5 + 0.16 * S);
    animGroup.add(stepSlab);

    const plaqueMedallion = makeMesh('sand_motif_plaque', makeLatheProfile([
        [0, 0], [0.28 * S, 0], [0.27 * S, 0.08 * S], [0.23 * S, 0.10 * S], [0, 0.10 * S]
    ], segSmall), matShell);
    plaqueMedallion.rotation.x = Math.PI * 0.5;
    plaqueMedallion.position.set(0, baseY + portalH + 0.34 * S, L.rLowerBot * 0.90 + 0.04 * S);
    animGroup.add(plaqueMedallion);

    const motifMat = makeCanvasDecal('mat_sand_sunburst_motif', (ctx2d, w, h) => {
        drawCivilizationMotif(ctx2d, w, h, 'desert_sunburst', { bgColor: pal.trim, primaryColor: '#F5D07A', accentColor: pal.cloth });
    }, { width: 512, height: 512, roughness: 0.36, metalness: 0.14, clipCircle: true });
    mountSurfaceDecal('sand_sunburst_decal', plaqueMedallion, motifMat, [0.42 * S, 0.42 * S], {
        face: '+z', shape: 'circle', surfaceOffset: 0.008 * S, parent: animGroup
    });

    const winFrameGeo = makeRecessedPanel(0.46 * S, 0.62 * S, 0.24 * S, 0.08 * S, 0.12 * S, 0.02 * S);
    const winCoreGeo = makeRoundedBox(0.28 * S, 0.44 * S, 0.06 * S, 0.015 * S, 1, 2.5);
    const winSillGeo = makeRoundedBox(0.56 * S, 0.08 * S, 0.28 * S, 0.02 * S, 1, 2.5);
    const winUpperY = upperBaseY + L.upperH * 0.52;
    const rAtUpperWin = L.rUpperBot * 0.48 + L.rUpperTop * 0.52;
    const winSpecs = [
        [1, 0, winUpperY, rAtUpperWin + 0.02 * S, 0],
        [2, 0, winUpperY, -(rAtUpperWin + 0.02 * S), Math.PI],
        [3, rAtUpperWin + 0.02 * S, winUpperY, 0, Math.PI * 0.5],
        [4, -(rAtUpperWin + 0.02 * S), winUpperY, 0, -Math.PI * 0.5],
        [5, 0, baseY + L.lowerH * 0.56, -(L.rLowerBot * 0.44 + L.rLowerTop * 0.56 + 0.02 * S), Math.PI]
    ];
    for (const [wi, wx, wy, wz, ry] of winSpecs) {
        const wf = makeMesh(`sand_window_frame_${wi}`, winFrameGeo, matTrim);
        wf.position.set(wx, wy, wz);
        wf.rotation.y = ry;
        const wc = makeMesh(`sand_window_glow_${wi}`, winCoreGeo, matGlow, false);
        wc.position.set(wx + Math.sin(ry) * 0.02 * S, wy, wz + Math.cos(ry) * 0.02 * S);
        wc.rotation.y = ry;
        const ws = makeMesh(`sand_window_sill_${wi}`, winSillGeo, matSand);
        ws.position.set(wx + Math.sin(ry) * 0.05 * S, wy - 0.32 * S, wz + Math.cos(ry) * 0.05 * S);
        ws.rotation.y = ry;
        animGroup.add(wf, wc, ws);
    }
    winFrameGeo.dispose(); winCoreGeo.dispose(); winSillGeo.dispose();

    const buttressPts = [
        [0, 0], [0.58 * S, 0], [0.44 * S, 0.52 * S], [0.20 * S, 1.35 * S], [0, 1.52 * S]
    ];
    const buttressGeo = makeBeveledExtrude(buttressPts, 0.24 * S, 0.03 * S, { axis: 'x', cornerRadius: 0.03 * S });
    for (const [bi, ang] of [[1, Math.PI * 0.78], [2, -Math.PI * 0.72]]) {
        const bMesh = makeMesh(`sand_rear_buttress_${bi}`, buttressGeo, matTrim);
        bMesh.position.set(Math.sin(ang) * (L.rLowerBot - 0.10 * S), baseY, Math.cos(ang) * (L.rLowerBot - 0.10 * S));
        bMesh.rotation.y = ang;
        animGroup.add(bMesh);
    }
    buttressGeo.dispose();

    const bracketY = upperBaseY + L.upperH * 0.74;
    const armStartX = -(L.rUpperTop - 0.04 * S);
    const armEndX = armStartX - 0.62 * S;
    makeStrutBetween('lantern_beam_top', [armStartX, bracketY, 0.28 * S], [armEndX, bracketY, 0.28 * S], 0.042 * S, matWood, { parent: animGroup, embed: 0.04 * S });
    makeStrutBetween('lantern_beam_brace', [armStartX, bracketY - 0.44 * S, 0.28 * S], [armEndX + 0.14 * S, bracketY, 0.28 * S], 0.034 * S, matWood, { parent: animGroup, embed: 0.03 * S });
    makeStrutBetween('lantern_chain', [armEndX + 0.06 * S, bracketY, 0.28 * S], [armEndX + 0.06 * S, bracketY - 0.24 * S, 0.28 * S], 0.015 * S, matBrass, { parent: animGroup, embed: 0.015 * S });

    const lanternCap = makeMesh('lantern_brass_cap', makeLatheProfile([[0, 0], [0.16 * S, 0], [0.10 * S, 0.11 * S], [0, 0.13 * S]], 10), matBrass);
    lanternCap.position.set(armEndX + 0.06 * S, bracketY - 0.34 * S, 0.28 * S);
    const lanternCore = markNamedPart(makeMesh('lantern_glow_core', makeLatheProfile([[0, 0], [0.11 * S, 0], [0.12 * S, 0.12 * S], [0.10 * S, 0.22 * S], [0, 0.22 * S]], 10), matGlow, false));
    lanternCore.position.set(armEndX + 0.06 * S, bracketY - 0.55 * S, 0.28 * S);
    const lanternBase = makeMesh('lantern_brass_base', makeLatheProfile([[0, 0], [0.12 * S, 0.04 * S], [0.14 * S, 0.09 * S], [0, 0.09 * S]], 10), matBrass);
    lanternBase.position.set(armEndX + 0.06 * S, bracketY - 0.62 * S, 0.28 * S);
    animGroup.add(lanternCap, lanternCore, lanternBase);

    const boulderGeo = makeSmoothBlob(0.28 * S, { wSeg: 10, hSeg: 8, amp: 0.14, scaleX: 1.2, scaleY: 0.72, scaleZ: 1.05 });
    for (const [ri, rx, rz, sc] of [
        [1, -1.25 * S, 0.92 * S, 1.0],
        [2, -0.96 * S, 1.18 * S, 0.72],
        [3, 0.88 * S, -1.22 * S, 0.92]
    ]) {
        const rock = makeMesh(`sand_dune_boulder_${ri}`, boulderGeo, matTrim);
        rock.position.set(rx, L.plinthH + 0.08 * S * sc, rz);
        rock.scale.setScalar(sc);
        rock.rotation.y = ri * 1.1;
        animGroup.add(rock);
    }
    boulderGeo.dispose();

    const turretNodes = [];
    if (hasSideTurret) {
        const turretDrumGeo = makeLatheProfile([
            [0, 0],
            [L.rTurretBot, 0],
            [L.rTurretBot * 0.94, L.turretH * 0.50],
            [L.rTurretTop, L.turretH],
            [0, L.turretH]
        ], segSmall);
        const turretDrum = markNamedPart(makeMesh('sand_side_turret', turretDrumGeo, matSand));
        turretDrum.position.set(L.turretX, baseY, L.turretZ);
        animGroup.add(turretDrum);
        turretNodes.push(turretDrum);

        const bridgeWall = makeMesh('sand_turret_bridge', makeRoundedBox(0.72 * S, L.turretH * 0.72, 0.54 * S, 0.05 * S, 2, 2.45), matTrim);
        bridgeWall.position.set(L.turretX * 0.64, baseY + L.turretH * 0.36, L.turretZ * 0.64);
        bridgeWall.rotation.y = Math.atan2(L.turretX, L.turretZ) - Math.PI * 0.5;
        animGroup.add(bridgeWall);

        const tCrownY = baseY + L.turretH - 0.03 * S;
        const tCrownGeo = makeLatheProfile([
            [0, 0], [L.rTurretTop * 0.96, 0], [L.rTurretTop * 1.16, 0.18 * S], [L.rTurretTop * 1.08, 0.28 * S], [0, 0.28 * S]
        ], segSmall);
        const tCrown = makeMesh('sand_turret_crown', tCrownGeo, matTrim);
        tCrown.position.set(L.turretX, tCrownY, L.turretZ);
        animGroup.add(tCrown);

        const tRoofGeo = makeLatheProfile([
            [0, 0], [L.rTurretTop * 1.02, 0], [L.rTurretTop * 0.62, 0.42 * S], [0.04 * S, 0.82 * S], [0, 0.82 * S]
        ], segSmall);
        const tRoof = markNamedPart(makeMesh('sand_turret_cap', tRoofGeo, matSand));
        tRoof.position.set(L.turretX, tCrownY + 0.24 * S, L.turretZ);
        animGroup.add(tRoof);
        turretNodes.push(tRoof);

        const tFinial = makeMesh('sand_turret_finial', makeSmoothBlob(0.075 * S, { wSeg: 8, hSeg: 6, amp: 0.03 }), matBrass);
        tFinial.position.set(L.turretX, tCrownY + 1.08 * S, L.turretZ);
        animGroup.add(tFinial);

        const tMerlonGeo = makeRoundedBox(0.18 * S, 0.22 * S, 0.14 * S, 0.03 * S, 1, 2.45);
        for (let m = 0; m < 6; m++) {
            const ang = (m / 6) * Math.PI * 2;
            const tm = makeMesh(`turret_merlon_${m + 1}`, tMerlonGeo, matSand);
            tm.position.set(L.turretX + Math.sin(ang) * L.rTurretTop * 1.02, tCrownY + 0.34 * S, L.turretZ + Math.cos(ang) * L.rTurretTop * 1.02);
            tm.rotation.y = ang;
            animGroup.add(tm);
        }
        tMerlonGeo.dispose();
    }

    addSocket('front_entry', animGroup, [0, L.plinthH, portalZ + portalD * 0.5 + 0.34 * S], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('roof_mount', animGroup, [0, roofMountY, 0], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('wall_mount', animGroup, [0, baseY + portalH + 0.34 * S, L.rLowerBot * 0.90 + 0.16 * S], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });

    addAutoCollider(plinthMesh, { name: 'col_sand_plinth', type: 'box', parentNode: animGroup, layer: 'terrain' });
    addAutoCollider([lowerDrum, upperDrum, parapetRim], { name: 'col_sand_tower_main', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'architecture' });
    if (turretNodes.length > 0) {
        addAutoCollider(turretNodes, { name: 'col_sand_side_turret', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'architecture' });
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