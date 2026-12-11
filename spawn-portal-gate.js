// Asset: spawn_portal_gate | Pack: tower_defense | OpenPoly3D V1.0 Recipe
// Monumental arcane spawn portal gate with stepped dais, tapered rune pillars, dual counter-rotating focus rings, and glowing vortex core.
// Rig: rotary_mechanism (ring_outer_pivot, ring_inner_pivot, core_pivot) | Sockets: front_entry, roof_mount, vfx_origin, port_a, port_b

export const meta = {
    id: 'spawn_portal_gate',
    name: 'Spawn Portal Gate',
    pack: 'tower_defense',
    archetype: 'nature_structure',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 3.4, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['portal_spawner', 'rotating_rings', 'night_beacon', 'equippable_sockets'],
    sceneTags: ['portal', 'gate', 'spawn', 'tower_defense', 'arcane', 'archway', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'obsidian_arcane', options: ['obsidian_arcane', 'sandstone_solar', 'frost_citadel'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        gateSpan: { type: 'number', group: 'proportion', default: 4.4, min: 3.6, max: 5.2, step: 0.4 },
        pillarTiers: { type: 'number', group: 'structure', default: 2, min: 1, max: 3, step: 1 },
        hasBraziersAndBanner: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Obsidian Arcane Gate', values: { colorway: 'obsidian_arcane', accentColor: '', gateSpan: 4.4, pillarTiers: 2, hasBraziersAndBanner: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Outpost Arch', values: { colorway: 'obsidian_arcane', accentColor: '', gateSpan: 3.6, pillarTiers: 1, hasBraziersAndBanner: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Grand Solar Citadel Gate', values: { colorway: 'sandstone_solar', accentColor: '', gateSpan: 5.2, pillarTiers: 3, hasBraziersAndBanner: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Frost Night Rift', values: { colorway: 'frost_citadel', accentColor: '#00E5FF', gateSpan: 4.4, pillarTiers: 3, hasBraziersAndBanner: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Wide Bare Monolith Gate', values: { colorway: 'sandstone_solar', accentColor: '#FF9E2C', gateSpan: 4.8, pillarTiers: 1, hasBraziersAndBanner: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['arcane_defense_tower', 'enemy_spawn_obelisk', 'stone_fortress_wall', 'energy_crystal_node'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, clampInt, pick, resolveHex, strictLayout,
        inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
        makeLatheProfile, makeTaperedTube, makeSubdividedSheet, makeShockwaveRingGeo,
        makeStrutBetween, makeFaceted, bakeConvexEdgeHighlight,
        makeVfxAlphaGradient, makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        mountPivotAtLocal, registerStyleUpdater, registerMaterialEffect,
        markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['obsidian_arcane', 'sandstone_solar', 'frost_citadel'], 'obsidian_arcane');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const gateSpan = clamp(options.gateSpan, 3.6, 5.2, 4.4);
    const pillarTiers = clampInt(options.pillarTiers, 1, 3, 2);
    const hasBraziersAndBanner = options.hasBraziersAndBanner !== undefined ? Boolean(options.hasBraziersAndBanner) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, gateSpan, pillarTiers, hasBraziersAndBanner, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        obsidian_arcane: {
            stone: '#5B6270', stoneDark: '#3E4450', brass: '#D4A24C', iron: '#353B45',
            cloth: '#7A2E6E', core: '#FF3B6B', halo: '#9D4EDD', flame: '#FF9E2C'
        },
        sandstone_solar: {
            stone: '#C6A87C', stoneDark: '#8F734E', brass: '#E2B44F', iron: '#443E3A',
            cloth: '#B83A3A', core: '#FF9E2C', halo: '#FFD166', flame: '#FF7A1A'
        },
        frost_citadel: {
            stone: '#7E8FA3', stoneDark: '#4D5E73', brass: '#B8C4D0', iron: '#344152',
            cloth: '#2F6FD6', core: '#00E5FF', halo: '#8FD3F4', flame: '#5CE1FF'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.obsidian_arcane;
    const coreHex = resolveHex(accentColor, pal.core);
    const flameHex = resolveHex(accentColor, pal.flame);

    const archInnerHalfW = (gateSpan * 0.32) * S;
    const pillarW = 0.86 * S;
    const pillarD = 0.96 * S;
    const pillarX = archInnerHalfW + pillarW * 0.5;
    const plinthH1 = 0.24 * S;
    const plinthH2 = 0.18 * S;
    const daisTopY = plinthH1 + plinthH2;
    const pillarH = (2.65 + (pillarTiers - 1) * 0.26) * S;
    const archRise = archInnerHalfW * 0.92;
    const portalCenterY = daisTopY + pillarH * 0.56;
    const rVortex = Math.min(archInnerHalfW - 0.22 * S, pillarH * 0.44);
    const apexTopY = daisTopY + pillarH + archRise + 0.72 * S;

    const L = strictLayout({
        S,
        pillarTiers,
        plinthW: (gateSpan + 1.55) * S,
        plinthH1,
        plinthH2,
        plinthD: 3.55 * S,
        daisW: (gateSpan + 0.85) * S,
        daisD: 2.55 * S,
        daisTopY,
        archInnerHalfW,
        pillarW,
        pillarD,
        pillarX,
        pillarH,
        pillarTopY: daisTopY + pillarH,
        archRise,
        portalCenterY,
        rVortex,
        rOuterRing: rVortex + 0.14 * S,
        rInnerRing: rVortex * 0.74,
        apexTopY
    });

    const matStone = makeMat('mat_portal_stone', 'stone_mineral', {
        color: pal.stone, roughness: roleProfile.roughnessLadder.primary || 0.88, metalness: 0.03,
        weathering: 'subtle', aoBottom: 0.68
    });
    const matStoneDark = makeMat('mat_portal_stone_dark', 'stone_mineral', {
        color: pal.stoneDark, roughness: 0.84, metalness: 0.05, weathering: 'subtle', aoBottom: 0.64
    });
    const matBrass = makeMat('mat_portal_brass', 'secondary_trim', {
        color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.88
    });
    const matIron = makeMat('mat_portal_iron', 'metal_hardware', {
        color: pal.iron, roughness: 0.30, metalness: 0.55, hdrMetalness: 0.86
    });
    const matCloth = makeMat('mat_portal_cloth', 'cloth_accent', {
        color: pal.cloth, roughness: 0.80, metalness: 0.02, microKind: 'cloth_fold', side: THREE.DoubleSide
    });
    const matCore = makeMat('mat_portal_core', 'emissive_core', {
        color: coreHex, roughness: 0.14, metalness: 0.12,
        emissive: coreHex, emissiveIntensity: nightMode ? 1.65 : 0.48,
        dayEmissive: coreHex, dayEmissiveIntensity: 0.48,
        nightEmissive: coreHex, nightEmissiveIntensity: 1.65, nightUseAccent: true
    });
    const matFlame = makeMat('mat_portal_flame', 'emissive_core', {
        color: flameHex, roughness: 0.16, metalness: 0.05,
        emissive: flameHex, emissiveIntensity: nightMode ? 1.75 : 0.55,
        dayEmissive: flameHex, dayEmissiveIntensity: 0.55,
        nightEmissive: flameHex, nightEmissiveIntensity: 1.75, nightUseAccent: true
    });

    const texVortex = makeVfxAlphaGradient('rune_ring', {
        size: 256, wrap: 'repeat', steps: 4, seed: 42,
        colorRamp: ['#FFFFFF', coreHex, pal.halo, '#1A1030']
    });
    const matVortex = makeMat('mat_portal_vortex', 'emissive_core', {
        color: '#FFFFFF', map: texVortex, alphaTest: 0.35, side: THREE.DoubleSide,
        roughness: 0.18, metalness: 0.06,
        emissive: coreHex, emissiveIntensity: nightMode ? 1.55 : 0.52,
        dayEmissive: coreHex, dayEmissiveIntensity: 0.52,
        nightEmissive: coreHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });
    registerMaterialEffect(matVortex, { scrollUV: [0.0, 0.32], pulseHz: 0.85, pulseAmpRange: [0.78, 1.32] });

    const texHalo = makeVfxAlphaGradient('fresnel_ring', {
        size: 256, wrap: 'clamp', steps: 4, seed: 19,
        colorRamp: ['#FFFFFF', pal.halo, coreHex, '#0B0818']
    });
    const matHalo = makeMat('mat_portal_halo', 'glass_clear', {
        color: pal.halo, map: texHalo, transparent: true, opacity: 0.38, depthWrite: false,
        side: THREE.DoubleSide, roughness: 0.12, metalness: 0.08,
        emissive: pal.halo, emissiveIntensity: nightMode ? 1.25 : 0.36,
        dayEmissive: pal.halo, dayEmissiveIntensity: 0.36,
        nightEmissive: pal.halo, nightEmissiveIntensity: 1.25, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.obsidian_arcane;
        const cHex = rHex(applied.accentColor, p.core);
        const fHex = rHex(applied.accentColor, p.flame);
        if (matByName.mat_portal_stone) matByName.mat_portal_stone.color.set(p.stone);
        if (matByName.mat_portal_stone_dark) matByName.mat_portal_stone_dark.color.set(p.stoneDark);
        if (matByName.mat_portal_brass) matByName.mat_portal_brass.color.set(p.brass);
        if (matByName.mat_portal_iron) matByName.mat_portal_iron.color.set(p.iron);
        if (matByName.mat_portal_cloth) matByName.mat_portal_cloth.color.set(p.cloth);
        if (matByName.mat_portal_core) {
            matByName.mat_portal_core.color.set(cHex);
            setDayEmissive(matByName.mat_portal_core, cHex, 0.48);
            setNightEmissive(matByName.mat_portal_core, cHex, 1.65);
        }
        if (matByName.mat_portal_flame) {
            matByName.mat_portal_flame.color.set(fHex);
            setDayEmissive(matByName.mat_portal_flame, fHex, 0.55);
            setNightEmissive(matByName.mat_portal_flame, fHex, 1.75);
        }
        if (matByName.mat_portal_vortex) {
            setDayEmissive(matByName.mat_portal_vortex, cHex, 0.52);
            setNightEmissive(matByName.mat_portal_vortex, cHex, 1.55);
        }
        if (matByName.mat_portal_halo) {
            matByName.mat_portal_halo.color.set(p.halo);
            setDayEmissive(matByName.mat_portal_halo, p.halo, 0.36);
            setNightEmissive(matByName.mat_portal_halo, p.halo, 1.25);
        }
    });

    // 1. Stepped Plinth, Dais & Front/Rear Approach Steps
    const plinthBase = markNamedPart(makeMesh('portal_plinth_base',
        bakeConvexEdgeHighlight(makeRoundedBox(L.plinthW, L.plinthH1, L.plinthD, 0.08 * S, 2, 2.45)), matStoneDark));
    plinthBase.position.set(0, L.plinthH1 * 0.5, 0);
    animGroup.add(plinthBase);

    const plinthDais = markNamedPart(makeMesh('portal_plinth_dais',
        bakeConvexEdgeHighlight(makeRoundedBox(L.daisW, L.plinthH2 + 0.02 * S, L.daisD, 0.06 * S, 2, 2.45)), matStone));
    plinthDais.position.set(0, L.plinthH1 + L.plinthH2 * 0.5 - 0.01 * S, 0);
    animGroup.add(plinthDais);

    const stepW = L.archInnerHalfW * 1.72;
    const stepGeo = bakeConvexEdgeHighlight(makeRoundedBox(stepW, L.plinthH2 * 0.85, 0.42 * S, 0.04 * S, 2, 2.5));
    for (const sz of [-1, 1]) {
        const tag = sz > 0 ? 'front' : 'rear';
        const step = makeMesh(`portal_step_${tag}`, stepGeo, matStone);
        step.position.set(0, L.plinthH1 + L.plinthH2 * 0.36, sz * (L.daisD * 0.5 + 0.16 * S));
        animGroup.add(step);
    }
    stepGeo.dispose();

    const rPad = Math.min(L.archInnerHalfW * 0.82, L.daisD * 0.38);
    const padProfile = [
        [0, 0], [rPad, 0], [rPad, 0.05 * S], [rPad * 0.88, 0.065 * S], [0, 0.065 * S]
    ];
    const thresholdPad = markNamedPart(makeMesh('portal_threshold_pad',
        bakeConvexEdgeHighlight(makeLatheProfile(padProfile, 16)), matBrass));
    thresholdPad.position.set(0, L.daisTopY - 0.015 * S, 0);
    animGroup.add(thresholdPad);

    const padDecalMat = makeCanvasDecal('mat_portal_pad_rune', (ctx2d, w, h) => {
        drawCivilizationMotif(ctx2d, w, h, 'elven_filigree', {
            bgColor: pal.stoneDark, primaryColor: pal.brass, accentColor: coreHex
        });
    }, {
        width: 512, height: 512, clipCircle: true, roughness: 0.34, metalness: 0.25,
        dayEmissive: coreHex, dayEmissiveIntensity: 0.28, nightEmissive: coreHex, nightEmissiveIntensity: 1.15, nightUseAccent: true
    });
    const padDecalDiam = rPad * 1.62;
    mountSurfaceDecal('portal_threshold_rune', thresholdPad, padDecalMat, [padDecalDiam, padDecalDiam], {
        face: '+y', shape: 'circle', surfaceOffset: 0.006 * S, parent: animGroup
    });

    // 2. Twin Monolith Pillars, Recessed Rune Niches, Collars & Buttresses
    const pillarNodesL = [];
    const pillarNodesR = [];
    const footGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.pillarW + 0.22 * S, 0.44 * S, L.pillarD + 0.22 * S, 0.06 * S, 2, 2.45, 0.90));
    const shaftGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.pillarW, L.pillarH, L.pillarD, 0.07 * S, 2, 2.45, 0.88));
    const capGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.pillarW + 0.16 * S, 0.28 * S, L.pillarD + 0.16 * S, 0.05 * S, 2, 2.5, 1.08));
    const nicheH = L.pillarH * 0.56;
    const nicheGeo = makeRecessedPanel(L.pillarW * 0.52, nicheH, 0.14 * S, 0.065 * S, 0.08 * S, 0.015 * S);
    const runeStripGeo = makeRoundedBox(L.pillarW * 0.16, nicheH * 0.78, 0.05 * S, 0.015 * S, 1, 2.6);
    const collarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.pillarW + 0.12 * S, 0.14 * S, L.pillarD + 0.12 * S, 0.03 * S, 2, 2.55));
    const buttressPts = [
        [0, 0], [0.58 * S, 0], [0.46 * S, 0.42 * S], [0.16 * S, L.pillarH * 0.58], [0, L.pillarH * 0.62]
    ];
    const buttressGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(buttressPts, 0.34 * S, 0.03 * S, { cornerRadius: 0.025 * S }));
    const finialProfile = [[0, 0], [0.16 * S, 0.06 * S], [0.12 * S, 0.34 * S], [0, 0.64 * S]];
    const finialGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile(finialProfile, 6)));

    for (const sx of [-1, 1]) {
        const side = sx > 0 ? 'l' : 'r';
        const px = sx * L.pillarX;
        const bucket = sx > 0 ? pillarNodesL : pillarNodesR;

        const foot = makeMesh(`portal_pillar_foot_${side}`, footGeo, matStoneDark);
        foot.position.set(px, L.daisTopY + 0.20 * S, 0);
        animGroup.add(foot);
        bucket.push(foot);

        const shaft = markNamedPart(makeMesh(`portal_pillar_shaft_${side}`, shaftGeo, matStone));
        shaft.position.set(px, L.daisTopY + L.pillarH * 0.5 - 0.02 * S, 0);
        animGroup.add(shaft);
        bucket.push(shaft);

        const cap = makeMesh(`portal_pillar_cap_${side}`, capGeo, matBrass);
        cap.position.set(px, L.pillarTopY - 0.04 * S, 0);
        animGroup.add(cap);
        bucket.push(cap);

        const nicheY = L.daisTopY + L.pillarH * 0.52;
        const taperAtNiche = 1 - 0.12 * ((nicheY - L.daisTopY) / L.pillarH);
        const wallZAtNiche = L.pillarD * 0.5 * taperAtNiche;
        const wallSlope = Math.atan2(L.pillarD * 0.5 * 0.12, L.pillarH);

        for (const sz of [-1, 1]) {
            const faceTag = sz > 0 ? 'f' : 'b';
            const niche = makeMesh(`portal_niche_${side}_${faceTag}`, nicheGeo, matIron);
            niche.position.set(px, nicheY, sz * (wallZAtNiche + 0.04 * S));
            niche.rotation.set(0, sz > 0 ? 0 : Math.PI, 0);
            niche.rotateX(-wallSlope);
            animGroup.add(niche);

            const runeStrip = makeMesh(`portal_rune_strip_${side}_${faceTag}`, runeStripGeo, matCore, false);
            runeStrip.position.set(px, nicheY, sz * (wallZAtNiche + 0.055 * S));
            runeStrip.rotation.set(0, sz > 0 ? 0 : Math.PI, 0);
            runeStrip.rotateX(-wallSlope);
            animGroup.add(runeStrip);
        }

        for (let t = 0; t < L.pillarTiers; t++) {
            const frac = (t + 1) / (L.pillarTiers + 1);
            const cy = L.daisTopY + 0.36 * S + frac * (L.pillarH - 0.68 * S);
            const cScale = 1 - 0.10 * frac;
            const collar = makeMesh(`portal_collar_${side}_${t + 1}`, collarGeo, t % 2 === 0 ? matBrass : matIron);
            collar.position.set(px, cy, 0);
            collar.scale.set(cScale, 1, cScale);
            animGroup.add(collar);
        }

        if (L.pillarTiers >= 2) {
            const buttress = makeMesh(`portal_buttress_${side}`, buttressGeo, matStoneDark);
            buttress.position.set(px + sx * (L.pillarW * 0.42), L.daisTopY - 0.02 * S, 0);
            if (sx < 0) buttress.rotation.y = Math.PI;
            animGroup.add(buttress);
            bucket.push(buttress);

            makeStrutBetween(
                `portal_conduit_${side}`,
                [px + sx * (L.pillarW * 0.58), L.daisTopY + 0.38 * S, 0],
                [px + sx * (L.pillarW * 0.44), L.daisTopY + L.pillarH * 0.72, 0],
                0.055 * S, matBrass, { parent: animGroup, embed: 0.04 * S }
            );
        }

        if (L.pillarTiers >= 3) {
            const finialBase = makeMesh(`portal_finial_base_${side}`,
                bakeConvexEdgeHighlight(makeRoundedBox(0.32 * S, 0.16 * S, 0.32 * S, 0.03 * S, 1, 2.5)), matIron);
            finialBase.position.set(px + sx * 0.24 * S, L.pillarTopY + 0.12 * S, 0);
            animGroup.add(finialBase);

            const finial = makeMesh(`portal_finial_crystal_${side}`, finialGeo, matCore, false);
            finial.position.set(px + sx * 0.24 * S, L.pillarTopY + 0.18 * S, 0);
            finial.rotation.z = -sx * 0.14;
            animGroup.add(finial);
        }
    }
    footGeo.dispose(); shaftGeo.dispose(); capGeo.dispose(); nicheGeo.dispose();
    runeStripGeo.dispose(); collarGeo.dispose(); buttressGeo.dispose(); finialGeo.dispose();

    // 3. Sculpted Archway Crown, Inner Trim, Keystone & Crest Decals
    const archPts = [];
    const archInnerPts = [];
    const archSteps = 16;
    const archSpanX = L.pillarX;
    const archBaseY = L.pillarTopY - 0.06 * S;
    for (let i = 0; i <= archSteps; i++) {
        const u = i / archSteps;
        const ang = Math.PI * (1 - u);
        const ax = Math.cos(ang) * archSpanX;
        const ay = archBaseY + Math.sin(ang) * L.archRise;
        archPts.push([ax, ay, 0]);
        archInnerPts.push([Math.cos(ang) * (archSpanX - 0.28 * S), archBaseY + Math.sin(ang) * (L.archRise - 0.26 * S), 0]);
    }
    const archCrown = markNamedPart(makeMesh('portal_arch_crown',
        bakeConvexEdgeHighlight(makeTaperedTube(archPts, 0.36 * S, 24, 10, {
            profile: 'rect', squareness: 0.72, aspect: 1.15, normalHint: [0, 0, 1], capEnds: true
        })), matStone));
    animGroup.add(archCrown);

    const archInnerTrim = makeMesh('portal_arch_inner_trim',
        bakeConvexEdgeHighlight(makeTaperedTube(archInnerPts, 0.12 * S, 22, 8, {
            profile: 'rect', squareness: 0.65, aspect: 1.35, normalHint: [0, 0, 1], capEnds: true
        })), matBrass);
    animGroup.add(archInnerTrim);

    const keystoneY = archBaseY + L.archRise + 0.08 * S;
    const keystone = markNamedPart(makeMesh('portal_keystone',
        bakeConvexEdgeHighlight(makeRoundedBox(0.96 * S, 0.88 * S, L.pillarD + 0.18 * S, 0.06 * S, 2, 2.45, 1.12)), matStoneDark));
    keystone.position.set(0, keystoneY, 0);
    animGroup.add(keystone);

    const apexCrest = markNamedPart(makeMesh('portal_apex_crest',
        bakeConvexEdgeHighlight(makeRoundedBox(0.48 * S, 0.36 * S, 0.48 * S, 0.05 * S, 2, 2.5, 0.76)), matBrass));
    apexCrest.position.set(0, keystoneY + 0.56 * S, 0);
    animGroup.add(apexCrest);

    const crestDecalMat = makeCanvasDecal('mat_portal_keystone_crest', (ctx2d, w, h) => {
        drawCivilizationMotif(ctx2d, w, h, 'cyber_hex', {
            bgColor: pal.stoneDark, primaryColor: pal.brass, accentColor: coreHex
        });
    }, {
        width: 512, height: 512, roughness: 0.34, metalness: 0.24,
        dayEmissive: coreHex, dayEmissiveIntensity: 0.25, nightEmissive: coreHex, nightEmissiveIntensity: 1.15, nightUseAccent: true
    });
    mountSurfaceDecal('portal_keystone_crest_f', keystone, crestDecalMat, [0.54 * S, 0.54 * S], { face: '+z', surfaceOffset: 0.01 * S, parent: animGroup });
    mountSurfaceDecal('portal_keystone_crest_b', keystone, crestDecalMat, [0.54 * S, 0.54 * S], { face: '-z', surfaceOffset: 0.01 * S, parent: animGroup });

    // 4. Rotary Portal Mechanism: Outer Ring, Inner Counter-Ring & Vortex Core
    const ringOuterPivot = mountPivotAtLocal('ring_outer_pivot', animGroup, [0, L.portalCenterY, 0], {
        role: 'vfx_spinner', kind: 'rigid_pivot', order: 'XYZ', axes: ['z'],
        limitsDeg: { z: [-360, 360] },
        idleMotion: { spinRpm: 12, spinAxis: 'z' }
    });
    const ringInnerPivot = mountPivotAtLocal('ring_inner_pivot', animGroup, [0, L.portalCenterY, 0], {
        role: 'vfx_spinner', kind: 'rigid_pivot', order: 'XYZ', axes: ['z'],
        limitsDeg: { z: [-360, 360] },
        idleMotion: { spinRpm: -20, spinAxis: 'z' }
    });
    const corePivot = mountPivotAtLocal('core_pivot', animGroup, [0, L.portalCenterY, 0], {
        role: 'energy_core', kind: 'rigid_pivot', order: 'XYZ', axes: ['z'],
        limitsDeg: { z: [-360, 360] },
        idleMotion: { spinRpm: 28, spinAxis: 'z', bobAmpMeters: 0.03 * S, bobHz: 0.8 }
    });

    const outerRingPts = [];
    const innerRingPts = [];
    const ringSegs = 24;
    for (let i = 0; i < ringSegs; i++) {
        const a = (i / ringSegs) * Math.PI * 2;
        outerRingPts.push([Math.cos(a) * L.rOuterRing, Math.sin(a) * L.rOuterRing, 0]);
        innerRingPts.push([Math.cos(a) * L.rInnerRing, Math.sin(a) * L.rInnerRing, 0]);
    }

    const outerRingMesh = markNamedPart(makeMesh('portal_ring_outer',
        bakeConvexEdgeHighlight(makeTaperedTube(outerRingPts, 0.075 * S, 32, 8, {
            profile: 'rect', squareness: 0.65, closed: true, normalHint: [0, 0, 1]
        })), matIron));
    outerRingMesh.userData.allowFloat = true;
    ringOuterPivot.add(outerRingMesh);

    const nodeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.16 * S, 0.22 * S, 0.18 * S, 0.025 * S, 1, 2.5));
    const gemGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([[0, -0.09 * S], [0.065 * S, 0], [0, 0.09 * S]], 6)));
    for (let i = 0; i < 8; i++) {
        const a = (i / 8) * Math.PI * 2;
        const node = makeMesh(`ring_outer_node_${i + 1}`, nodeGeo, matBrass);
        node.position.set(Math.cos(a) * L.rOuterRing, Math.sin(a) * L.rOuterRing, 0);
        node.rotation.z = a - Math.PI * 0.5;
        node.userData.allowFloat = true;
        ringOuterPivot.add(node);
        if (i % 2 === 0) {
            const gem = makeMesh(`ring_outer_gem_${i / 2 + 1}`, gemGeo, matCore, false);
            gem.position.set(Math.cos(a) * (L.rOuterRing + 0.11 * S), Math.sin(a) * (L.rOuterRing + 0.11 * S), 0);
            gem.rotation.z = a - Math.PI * 0.5;
            gem.userData.allowFloat = true;
            ringOuterPivot.add(gem);
        }
    }
    nodeGeo.dispose(); gemGeo.dispose();

    const innerRingMesh = markNamedPart(makeMesh('portal_ring_inner',
        bakeConvexEdgeHighlight(makeTaperedTube(innerRingPts, 0.048 * S, 28, 8, {
            profile: 'rect', squareness: 0.6, closed: true, normalHint: [0, 0, 1]
        })), matBrass));
    innerRingMesh.userData.allowFloat = true;
    ringInnerPivot.add(innerRingMesh);

    const prongGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([[0, 0], [0.06 * S, 0.04 * S], [0, 0.24 * S]], 6)));
    for (let i = 0; i < 4; i++) {
        const a = (i / 4) * Math.PI * 2 + Math.PI * 0.25;
        const prong = makeMesh(`ring_inner_prong_${i + 1}`, prongGeo, matIron);
        prong.position.set(Math.cos(a) * L.rInnerRing, Math.sin(a) * L.rInnerRing, 0);
        prong.rotation.z = a + Math.PI * 0.5;
        prong.userData.allowFloat = true;
        ringInnerPivot.add(prong);
    }
    prongGeo.dispose();

    const vortexDiscGeo = makeShockwaveRingGeo(0.14 * S, L.rVortex * 0.96, 0.03 * S, {
        radialSeg: 28, ringSeg: 4, waveCount: 6, waveAmp: 0.03 * S, vfxFadeEnds: false
    });
    const vortexDisc = markNamedPart(makeMesh('portal_vortex_disc', vortexDiscGeo, matVortex, false));
    vortexDisc.rotation.x = Math.PI * 0.5;
    vortexDisc.receiveShadow = false;
    vortexDisc.userData.allowFloat = true;
    corePivot.add(vortexDisc);

    const haloDiscGeo = makeShockwaveRingGeo(0.06 * S, L.rVortex * 0.82, 0.02 * S, {
        radialSeg: 24, ringSeg: 3, waveCount: 4, waveAmp: 0.02 * S, vfxFadeEnds: false
    });
    const vortexHalo = makeMesh('portal_vortex_halo', haloDiscGeo, matHalo, false);
    vortexHalo.rotation.x = Math.PI * 0.5;
    vortexHalo.receiveShadow = false;
    vortexHalo.userData.allowFloat = true;
    corePivot.add(vortexHalo);

    const coreCrystalProfile = [
        [0, -0.32 * S], [0.16 * S, -0.06 * S], [0.18 * S, 0.06 * S], [0, 0.34 * S]
    ];
    const coreCrystal = markNamedPart(makeMesh('portal_core_crystal',
        bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile(coreCrystalProfile, 6))), matCore, false));
    coreCrystal.userData.allowFloat = true;
    corePivot.add(coreCrystal);

    // 5. Flanking Plinth Braziers & Hero Asymmetric Banner + Side Crystal Cluster
    if (hasBraziersAndBanner) {
        const brazierX = Math.min(L.pillarX + 0.14 * S, L.plinthW * 0.5 - 0.36 * S);
        const brazierZ = L.plinthD * 0.5 - 0.42 * S;
        const pedProfile = [
            [0, 0], [0.24 * S, 0], [0.22 * S, 0.12 * S], [0.14 * S, 0.44 * S],
            [0.26 * S, 0.58 * S], [0.28 * S, 0.72 * S], [0.18 * S, 0.72 * S], [0, 0.62 * S]
        ];
        const pedGeo = bakeConvexEdgeHighlight(makeLatheProfile(pedProfile, 12));
        const flameProfile = [[0, 0], [0.14 * S, 0.08 * S], [0.11 * S, 0.24 * S], [0, 0.44 * S]];
        const flameGeo = makeFaceted(makeLatheProfile(flameProfile, 7));

        for (const sx of [-1, 1]) {
            const side = sx > 0 ? 'l' : 'r';
            const bx = sx * brazierX;
            const ped = markNamedPart(makeMesh(`portal_brazier_${side}`, pedGeo, matIron));
            ped.position.set(bx, L.plinthH1 - 0.02 * S, brazierZ);
            animGroup.add(ped);

            const flame = makeMesh(`portal_brazier_flame_${side}`, flameGeo, matFlame, false);
            flame.position.set(bx, L.plinthH1 + 0.60 * S, brazierZ);
            flame.rotation.y = rand() * Math.PI;
            animGroup.add(flame);
        }
        pedGeo.dispose(); flameGeo.dispose();

        // Hero Asymmetry Left (+X): Forged War-Banner Mast
        const bannerX = Math.min(L.pillarX + L.pillarW * 0.5 + 0.32 * S, L.plinthW * 0.5 - 0.28 * S);
        const bannerZ = -L.plinthD * 0.5 + 0.48 * S;
        const bannerBase = makeMesh('portal_banner_base',
            bakeConvexEdgeHighlight(makeRoundedBox(0.36 * S, 0.26 * S, 0.36 * S, 0.04 * S, 1, 2.5)), matStoneDark);
        bannerBase.position.set(bannerX, L.plinthH1 + 0.11 * S, bannerZ);
        animGroup.add(bannerBase);

        const poleTopY = L.daisTopY + L.pillarH * 0.94;
        makeStrutBetween('portal_banner_pole',
            [bannerX, L.plinthH1 + 0.18 * S, bannerZ],
            [bannerX, poleTopY, bannerZ],
            0.042 * S, matIron, { parent: animGroup, embed: 0.03 * S });
        makeStrutBetween('portal_banner_crossbar',
            [bannerX - 0.36 * S, poleTopY - 0.16 * S, bannerZ + 0.04 * S],
            [bannerX + 0.36 * S, poleTopY - 0.16 * S, bannerZ + 0.04 * S],
            0.028 * S, matBrass, { parent: animGroup, embed: 0.02 * S });

        const bannerSheet = markNamedPart(makeMesh('portal_war_banner',
            makeSubdividedSheet(0.62 * S, 1.38 * S, 0.022 * S, {
                segX: 6, segY: 10, topWidthRatio: 1.0, bottomWidthRatio: 0.72,
                curveZ: 0.08 * S, pleatAmp: 0.024 * S, pleatCount: 2, centered: false
            }), matCloth));
        bannerSheet.position.set(bannerX, poleTopY - 0.18 * S, bannerZ + 0.04 * S);
        bannerSheet.receiveShadow = false;
        animGroup.add(bannerSheet);

        // Hero Asymmetry Right (-X): Arcane Crystal Cluster & Conduit
        const clusterX = -Math.min(L.pillarX + L.pillarW * 0.5 + 0.26 * S, L.plinthW * 0.5 - 0.32 * S);
        const clusterZ = -L.plinthD * 0.5 + 0.52 * S;
        const clusterCollar = makeMesh('portal_cluster_collar',
            bakeConvexEdgeHighlight(makeLatheProfile([[0, 0], [0.28 * S, 0], [0.24 * S, 0.16 * S], [0, 0.16 * S]], 10)), matBrass);
        clusterCollar.position.set(clusterX, L.plinthH1 - 0.01 * S, clusterZ);
        animGroup.add(clusterCollar);

        const shardProfile = [[0, 0], [0.14 * S, 0.08 * S], [0.11 * S, 0.42 * S], [0, 0.78 * S]];
        const shardGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile(shardProfile, 6)));
        for (const [si, dx, dz, sc, rx, rz] of [
            [1, 0, 0, 1.0, 0.08, -0.10],
            [2, -0.11 * S, 0.09 * S, 0.72, 0.22, 0.18],
            [3, 0.10 * S, -0.08 * S, 0.64, -0.18, -0.22]
        ]) {
            const shard = makeMesh(`portal_crystal_shard_${si}`, shardGeo, matCore, false);
            shard.position.set(clusterX + dx, L.plinthH1 + 0.08 * S, clusterZ + dz);
            shard.scale.setScalar(sc);
            shard.rotation.set(rx, rand() * Math.PI, rz);
            animGroup.add(shard);
        }
        shardGeo.dispose();

        makeStrutBetween('portal_cluster_conduit',
            [clusterX, L.plinthH1 + 0.28 * S, clusterZ],
            [-L.pillarX, L.daisTopY + 0.64 * S, -L.pillarD * 0.28],
            0.04 * S, matIron, { parent: animGroup, embed: 0.04 * S });
    }

    // 6. Standard Sockets & Walk-Through-Safe Analytical Colliders
    addSocket('front_entry', animGroup, [0, L.daisTopY, L.plinthD * 0.5 + 0.15 * S], [0, 0, 0], { accepts: ['vfx_status', 'prop_small'] });
    addSocket('roof_mount', animGroup, [0, L.apexTopY, 0], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('vfx_origin', corePivot, [0, 0, 0], [0, 0, 0], { accepts: ['vfx_status', 'vfx_impact'] });
    addSocket('port_a', animGroup, [L.pillarX + L.pillarW * 0.5, L.daisTopY + 0.72 * S, 0], [0, Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addSocket('port_b', animGroup, [-(L.pillarX + L.pillarW * 0.5), L.daisTopY + 0.72 * S, 0], [0, -Math.PI * 0.5, 0], { accepts: ['pipe_port'] });

    addAutoCollider([plinthBase, plinthDais], { name: 'col_portal_plinth', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider(pillarNodesL, { name: 'col_portal_pillar_l', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider(pillarNodesR, { name: 'col_portal_pillar_r', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider([archCrown, keystone, apexCrest], { name: 'col_portal_arch_crown', type: 'box', parentNode: animGroup, layer: 'architecture' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}