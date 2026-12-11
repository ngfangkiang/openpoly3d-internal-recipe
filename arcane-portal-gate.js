// Asset: arcane_portal_gate | Pack: fantasy_elven | OpenPoly3D V1.0 Recipe
// Monumental walkable elven arcane portal gate with rotating rune ring, recessed rune niches,
// asymmetric crystal cluster & hanging brass lantern, and active/dormant energy vortex.
export const meta = {
    id: 'arcane_portal_gate',
    name: 'Arcane Portal Gate',
    pack: 'fantasy_elven',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 3.6, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['portal_gateway', 'walkable_arch', 'night_beacon', 'equippable_sockets'],
    sceneTags: ['portal', 'gate', 'archway', 'fantasy', 'elven', 'arcane', 'magic', 'monument', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'elven_moonstone', options: ['elven_moonstone', 'obsidian_arcane', 'solar_sanctum'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        archWidth: { type: 'number', group: 'proportion', default: 4.4, min: 3.8, max: 5.2, step: 0.2 },
        hasBraziersAndCrystals: { type: 'boolean', group: 'structure', default: true },
        portalActive: { type: 'boolean', group: 'state', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Moonstone Elven Gate', values: { colorway: 'elven_moonstone', accentColor: '', archWidth: 4.4, hasBraziersAndCrystals: true, portalActive: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Sanctum Waygate', values: { colorway: 'solar_sanctum', accentColor: '', archWidth: 3.8, hasBraziersAndCrystals: false, portalActive: true, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Grand Citadel Portal', values: { colorway: 'elven_moonstone', accentColor: '', archWidth: 5.2, hasBraziersAndCrystals: true, portalActive: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Midnight Rift Gate', values: { colorway: 'obsidian_arcane', accentColor: '#00E5FF', archWidth: 4.6, hasBraziersAndCrystals: true, portalActive: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Dormant Ruin Arch', values: { colorway: 'obsidian_arcane', accentColor: '#FF3B6B', archWidth: 4.8, hasBraziersAndCrystals: false, portalActive: false, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['elven_waystone_obelisk', 'arcane_rune_brazier', 'elven_crystal_lantern_post', 'ancient_portal_pedestal'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, rand,
        makeMat, makeMesh, makeGroup, makeRoundedBox, makeRecessedPanel,
        makeLatheProfile, makeTaperedTube, makeSmoothBlob, makeFaceted,
        makeStrutBetween, makeShockwaveRingGeo, makeVfxAlphaGradient,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        drawCivilizationMotif, mountPivotAtLocal, placeOnPlinth,
        inferWorldTerrainRoleProfile, registerStyleUpdater, registerMaterialEffect,
        markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['elven_moonstone', 'obsidian_arcane', 'solar_sanctum'], 'elven_moonstone');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const archWidth = clamp(options.archWidth, 3.8, 5.2, 4.4);
    const hasBraziersAndCrystals = options.hasBraziersAndCrystals !== undefined ? Boolean(options.hasBraziersAndCrystals) : true;
    const portalActive = options.portalActive !== undefined ? Boolean(options.portalActive) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, archWidth, hasBraziersAndCrystals, portalActive, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        elven_moonstone: { stone: '#DDE2E8', darkStone: '#6E7886', trim: '#D4A24C', moss: '#4C9A56', crystal: '#5FD8FF', glow: '#00E5FF', flame: '#3AF0FF' },
        obsidian_arcane: { stone: '#3F4554', darkStone: '#272C37', trim: '#B8C4D0', moss: '#3B6E5C', crystal: '#C96BFF', glow: '#B84CFF', flame: '#FF3B6B' },
        solar_sanctum: { stone: '#E4D4BA', darkStone: '#8A765E', trim: '#D9A043', moss: '#6A9446', crystal: '#FFB84D', glow: '#FF9E2C', flame: '#FFAE38' }
    };
    const pal = PALETTES[colorway] || PALETTES.elven_moonstone;
    const glowHex = resolveHex(accentColor, pal.glow);

    const archW = archWidth * S;
    const pierW = 0.92 * S;
    const pierD = 1.08 * S;
    const pierH = 2.95 * S;
    const plinthH = 0.28 * S;
    const tier2H = 0.22 * S;
    const deckY = plinthH + tier2H - 0.02 * S;
    const pierCenterX = archW * 0.5 - pierW * 0.5;
    const apertureHalfW = Math.max(0.95 * S, pierCenterX - pierW * 0.5);
    const archSpringY = deckY + pierH - 0.08 * S;
    const archRise = apertureHalfW * 1.18 + 0.35 * S;
    const crownTopY = archSpringY + archRise + 0.56 * S;
    const rPortal = Math.min(apertureHalfW * 0.88, 1.38 * S);
    const portalCenterY = deckY + rPortal + 0.52 * S;

    const L = strictLayout({
        S, archW, pierW, pierD, pierH,
        plinthW: archW + 2.25 * S, plinthH, plinthD: 3.9 * S,
        tier2W: archW + 1.35 * S, tier2H, tier2D: 2.95 * S,
        deckY, pierCenterX, apertureHalfW, archSpringY, archRise, crownTopY,
        rPortal, portalCenterY,
        rRing: rPortal + 0.16 * S,
        hasBraziersAndCrystals, portalActive
    });

    const matStone = makeMat('mat_gate_stone', 'stone_mineral', {
        color: pal.stone, roughness: 0.88, metalness: 0.02,
        weathering: roleProfile.weatheringPreset || 'subtle', aoMode: 'warm'
    });
    const matDarkStone = makeMat('mat_gate_dark_stone', 'stone_mineral', {
        color: pal.darkStone, roughness: 0.90, metalness: 0.04,
        weathering: roleProfile.weatheringPreset || 'subtle', aoMode: 'cool'
    });
    const matTrim = makeMat('mat_gate_trim', 'metal_hardware', {
        color: pal.trim, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
    });
    const matMoss = makeMat('mat_gate_moss', 'primary_surface', {
        color: pal.moss, roughness: 0.82, metalness: 0.02
    });
    const matCrystal = makeMat('mat_gate_crystal', 'glass_clear', {
        color: pal.crystal, roughness: 0.12, metalness: 0.14,
        emissive: glowHex, emissiveIntensity: nightMode ? 0.85 : 0.25,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.25,
        nightEmissive: glowHex, nightEmissiveIntensity: 0.85, nightUseAccent: true
    });
    const matGlow = makeMat('mat_gate_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : (portalActive ? 0.65 : 0.18),
        dayEmissive: glowHex, dayEmissiveIntensity: portalActive ? 0.65 : 0.18,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.65, nightUseAccent: true
    });
    const vortexTex = makeVfxAlphaGradient('voronoi_caustics', {
        size: 256, wrap: 'repeat', seed: 42,
        colorRamp: ['#FFFFFF', glowHex, pal.crystal, '#1B2A55']
    });
    const matVortex = makeMat('mat_gate_vortex', 'emissive_core', {
        color: glowHex, map: vortexTex, transparent: true, opacity: 0.72,
        depthWrite: false, roughness: 0.10, metalness: 0.05, side: THREE.DoubleSide,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.85,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.85,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true,
        renderOrder: 4
    });
    registerMaterialEffect(matVortex, { scrollUV: [0.06, 0.08], pulseHz: 0.85, pulseAmpRange: [0.75, 1.35] });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.elven_moonstone;
        const g = rHex(applied.accentColor, p.glow);
        const active = applied.portalActive !== undefined ? Boolean(applied.portalActive) : true;
        if (matByName.mat_gate_stone) matByName.mat_gate_stone.color.set(p.stone);
        if (matByName.mat_gate_dark_stone) matByName.mat_gate_dark_stone.color.set(p.darkStone);
        if (matByName.mat_gate_trim) matByName.mat_gate_trim.color.set(p.trim);
        if (matByName.mat_gate_moss) matByName.mat_gate_moss.color.set(p.moss);
        if (matByName.mat_gate_crystal) {
            matByName.mat_gate_crystal.color.set(p.crystal);
            setDayEmissive(matByName.mat_gate_crystal, g, 0.25);
            setNightEmissive(matByName.mat_gate_crystal, g, 0.85);
        }
        if (matByName.mat_gate_glow) {
            matByName.mat_gate_glow.color.set(g);
            setDayEmissive(matByName.mat_gate_glow, g, active ? 0.65 : 0.18);
            setNightEmissive(matByName.mat_gate_glow, g, 1.65);
        }
        if (matByName.mat_gate_vortex) {
            matByName.mat_gate_vortex.color.set(g);
            setDayEmissive(matByName.mat_gate_vortex, g, 0.85);
            setNightEmissive(matByName.mat_gate_vortex, g, 1.55);
        }
    });

    const plinth = markNamedPart(makeMesh('portal_plinth_base', makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.09 * S, 2, 2.45), matDarkStone));
    plinth.position.set(0, L.plinthH * 0.5, 0);
    animGroup.add(plinth);

    const tier2 = markNamedPart(makeMesh('portal_plinth_dais', makeRoundedBox(L.tier2W, L.tier2H, L.tier2D, 0.07 * S, 2, 2.45, 0.96), matStone));
    tier2.position.set(0, L.plinthH + L.tier2H * 0.5 - 0.02 * S, 0);
    animGroup.add(tier2);

    const daisTrim = makeMesh('portal_dais_trim', makeRoundedBox(L.tier2W + 0.08 * S, 0.06 * S, L.tier2D + 0.08 * S, 0.02 * S, 1, 2.5), matTrim);
    daisTrim.position.set(0, L.plinthH + 0.03 * S, 0);
    animGroup.add(daisTrim);

    const stepW = L.apertureHalfW * 1.95;
    const stepLowGeo = makeRoundedBox(stepW + 0.28 * S, 0.16 * S, 0.52 * S, 0.04 * S, 2, 2.45);
    const stepHighGeo = makeRoundedBox(stepW, 0.18 * S, 0.44 * S, 0.04 * S, 2, 2.45);
    for (const sz of [1, -1]) {
        const tag = sz > 0 ? 'front' : 'back';
        const sLow = makeMesh(`portal_step_${tag}_low`, stepLowGeo, matStone);
        sLow.position.set(0, L.plinthH + 0.06 * S, sz * (L.tier2D * 0.5 + 0.20 * S));
        const sHigh = makeMesh(`portal_step_${tag}_high`, stepHighGeo, matDarkStone);
        sHigh.position.set(0, L.plinthH + 0.16 * S, sz * (L.tier2D * 0.5 - 0.04 * S));
        animGroup.add(sLow, sHigh);
    }
    stepLowGeo.dispose();
    stepHighGeo.dispose();

    const pierGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.pierW, L.pierH, L.pierD, 0.07 * S, 2, 2.45, 0.90));
    const pierFootGeo = makeRoundedBox(L.pierW + 0.22 * S, 0.36 * S, L.pierD + 0.22 * S, 0.05 * S, 2, 2.45);
    const pierCapGeo = makeRoundedBox(L.pierW + 0.24 * S, 0.30 * S, L.pierD + 0.24 * S, 0.05 * S, 2, 2.45);
    const pierBandGeo = makeRoundedBox(L.pierW + 0.10 * S, 0.12 * S, L.pierD + 0.10 * S, 0.03 * S, 1, 2.5);
    const nicheGeo = makeRecessedPanel(0.56 * S, 1.32 * S, 0.18 * S, 0.07 * S, 0.08 * S, 0.02 * S);
    const buttressGeo = makeRoundedBox(0.52 * S, 1.55 * S, 0.82 * S, 0.06 * S, 2, 2.45, 0.72);

    const matRuneTablet = makeCanvasDecal('mat_gate_rune_tablet', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#1E2430';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.trim;
        ctx2d.lineWidth = 10;
        ctx2d.strokeRect(14, 14, w - 28, h - 28);
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 9;
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.5, 44);
        ctx2d.lineTo(w * 0.5, h - 44);
        ctx2d.moveTo(w * 0.26, h * 0.26);
        ctx2d.lineTo(w * 0.5, h * 0.16);
        ctx2d.lineTo(w * 0.74, h * 0.26);
        ctx2d.moveTo(w * 0.24, h * 0.52);
        ctx2d.lineTo(w * 0.5, h * 0.40);
        ctx2d.lineTo(w * 0.76, h * 0.52);
        ctx2d.lineTo(w * 0.5, h * 0.64);
        ctx2d.closePath();
        ctx2d.stroke();
        ctx2d.fillStyle = glowHex;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.80, 22, 0, Math.PI * 2);
        ctx2d.fill();
    }, {
        width: 256, height: 512, roughness: 0.34, metalness: 0.20,
        dayEmissive: glowHex, dayEmissiveIntensity: portalActive ? 0.45 : 0.10,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.35, nightUseAccent: true
    });

    const pierMeshes = {};
    const buttressMeshes = {};
    for (const sgn of [1, -1]) {
        const side = sgn > 0 ? 'l' : 'r';
        const px = sgn * L.pierCenterX;
        const pier = markNamedPart(makeMesh(`portal_pier_${side}`, pierGeo, matStone));
        pier.position.set(px, L.deckY + L.pierH * 0.5, 0);
        animGroup.add(pier);
        pierMeshes[side] = pier;

        const foot = makeMesh(`portal_pier_base_${side}`, pierFootGeo, matDarkStone);
        foot.position.set(px, L.deckY + 0.16 * S, 0);
        const cap = makeMesh(`portal_pier_cap_${side}`, pierCapGeo, matDarkStone);
        cap.position.set(px, L.archSpringY + 0.04 * S, 0);
        const capTrim = makeMesh(`portal_pier_trim_${side}`, pierBandGeo, matTrim);
        capTrim.position.set(px, L.archSpringY - 0.14 * S, 0);
        animGroup.add(foot, cap, capTrim);

        const nicheOffsetZ = L.pierD * 0.5 * 0.96 + 0.025 * S;
        for (const sz of [1, -1]) {
            const fTag = sz > 0 ? 'f' : 'b';
            const niche = makeMesh(`portal_rune_niche_${side}_${fTag}`, nicheGeo, matDarkStone);
            niche.position.set(px, L.deckY + L.pierH * 0.50, sz * nicheOffsetZ);
            if (sz < 0) niche.rotation.y = Math.PI;
            animGroup.add(niche);
            if (sz > 0) {
                mountSurfaceDecal(`portal_rune_decal_${side}`, niche, matRuneTablet, [0.38 * S, 1.08 * S], {
                    face: '+z', insideRecess: true, recessDepth: 0.08 * S, surfaceOffset: 0.008 * S, parent: animGroup
                });
            }
        }

        const buttress = makeMesh(`portal_buttress_${side}`, buttressGeo, matDarkStone);
        buttress.position.set(px + sgn * (L.pierW * 0.58), L.deckY + 0.75 * S, 0);
        animGroup.add(buttress);
        buttressMeshes[side] = buttress;

        makeStrutBetween(
            `portal_buttress_strut_${side}`,
            [px + sgn * (L.pierW * 0.68), L.deckY + 1.38 * S, 0],
            [px + sgn * (L.pierW * 0.36), L.archSpringY - 0.25 * S, 0],
            [0.09 * S, 0.075 * S], matTrim, { parent: animGroup, embed: 0.06 * S }
        );
    }
    pierGeo.dispose();
    pierFootGeo.dispose();
    pierCapGeo.dispose();
    pierBandGeo.dispose();
    nicheGeo.dispose();
    buttressGeo.dispose();

    const archPts = [];
    const archRadii = [];
    const trimPts = [];
    const trimRadii = [];
    const archSteps = 22;
    for (let i = 0; i <= archSteps; i++) {
        const u = i / archSteps;
        const theta = Math.PI * (1 - u);
        const pointBoost = Math.pow(Math.sin(theta), 1.8) * 0.24 * S;
        const ax = Math.cos(theta) * L.pierCenterX;
        const ay = L.archSpringY - 0.08 * S + Math.sin(theta) * L.archRise + pointBoost;
        archPts.push([ax, ay, 0]);
        archRadii.push((0.40 + 0.06 * Math.sin(theta)) * S);

        const rTrimX = L.pierCenterX + 0.36 * S;
        const tx = Math.cos(theta) * rTrimX;
        const ty = L.archSpringY - 0.05 * S + Math.sin(theta) * (L.archRise + 0.34 * S) + pointBoost * 1.15;
        trimPts.push([tx, ty, 0]);
        trimRadii.push((0.10 + 0.025 * Math.sin(theta)) * S);
    }
    const archGeo = bakeConvexEdgeHighlight(makeTaperedTube(archPts, archRadii, 28, 8, {
        profile: 'rect', squareness: 0.74, normalHint: [0, 0, 1], capEnds: true
    }));
    const archMain = markNamedPart(makeMesh('portal_arch_main', archGeo, matStone));
    animGroup.add(archMain);

    const archTrimGeo = makeTaperedTube(trimPts, trimRadii, 28, 8, {
        profile: 'rect', squareness: 0.65, normalHint: [0, 0, 1], capEnds: true
    });
    const archTrim = markNamedPart(makeMesh('portal_arch_brass_crest', archTrimGeo, matTrim));
    animGroup.add(archTrim);

    const crownApexY = L.archSpringY + L.archRise + 0.22 * S;
    const keystone = markNamedPart(makeMesh('portal_keystone', bakeConvexEdgeHighlight(makeRoundedBox(0.92 * S, 1.05 * S, 1.16 * S, 0.07 * S, 2, 2.45, 1.16)), matDarkStone));
    keystone.position.set(0, crownApexY + 0.04 * S, 0);
    animGroup.add(keystone);

    const matFiligree = makeCanvasDecal('mat_gate_filigree', (ctx2d, w, h) => {
        drawCivilizationMotif(ctx2d, w, h, 'elven_filigree', {
            bgColor: pal.darkStone, primaryColor: pal.trim, accentColor: glowHex
        });
    }, { width: 512, height: 512, roughness: 0.32, metalness: 0.24 });
    mountSurfaceDecal('portal_keystone_emblem_f', keystone, matFiligree, [0.58 * S, 0.58 * S], { face: '+z', surfaceOffset: 0.012 * S, parent: animGroup });
    mountSurfaceDecal('portal_keystone_emblem_b', keystone, matFiligree, [0.58 * S, 0.58 * S], { face: '-z', surfaceOffset: 0.012 * S, parent: animGroup });

    const finialBase = makeMesh('portal_crown_collar', makeLatheProfile([[0, 0], [0.28 * S, 0], [0.34 * S, 0.14 * S], [0.22 * S, 0.28 * S], [0, 0.28 * S]], 12), matTrim);
    finialBase.position.set(0, crownApexY + 0.52 * S, 0);
    const finialGemGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
        [0, 0], [0.14 * S, 0.16 * S], [0.24 * S, 0.42 * S], [0.10 * S, 0.72 * S], [0, 0.88 * S]
    ], 6)));
    const finialGem = markNamedPart(makeMesh('portal_crown_crystal', finialGemGeo, matCrystal));
    finialGem.position.set(0, crownApexY + 0.72 * S, 0);
    animGroup.add(finialBase, finialGem);
    finialGemGeo.dispose();

    const ringPivot = mountPivotAtLocal('ring_inner_pivot', animGroup, [0, L.portalCenterY, 0], {
        role: 'vfx_spinner', kind: 'rigid_pivot', order: 'XYZ', axes: ['z'],
        limitsDeg: { z: [-360, 360] }, idleMotion: { spinRpm: 10, spinAxis: 'z' }
    });
    const ringPts = [];
    const ringSegs = 28;
    for (let i = 0; i < ringSegs; i++) {
        const ang = (i / ringSegs) * Math.PI * 2;
        ringPts.push([Math.cos(ang) * L.rRing, Math.sin(ang) * L.rRing, 0]);
    }
    const ringGeo = makeTaperedTube(ringPts, 0.095 * S, 32, 8, {
        profile: 'rect', squareness: 0.70, closed: true, normalHint: [0, 0, 1]
    });
    const runeRingMesh = markNamedPart(makeMesh('portal_rotating_rune_ring', ringGeo, matTrim));
    ringPivot.add(runeRingMesh);

    const chevGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 0.30 * S, 0.26 * S, 0.04 * S, 1, 2.5, 0.78));
    const chevGemGeo = makeRoundedBox(0.11 * S, 0.14 * S, 0.29 * S, 0.02 * S, 1, 2.5);
    for (let ci = 0; ci < 6; ci++) {
        const ang = (ci / 6) * Math.PI * 2 + Math.PI / 6;
        const cx = Math.cos(ang) * L.rRing;
        const cy = Math.sin(ang) * L.rRing;
        const chev = makeMesh(`portal_chevron_${ci + 1}`, chevGeo, matDarkStone);
        chev.position.set(cx, cy, 0);
        chev.rotation.z = ang - Math.PI * 0.5;
        const cGem = makeMesh(`portal_chevron_gem_${ci + 1}`, chevGemGeo, matGlow, false);
        cGem.position.set(cx, cy, 0);
        cGem.rotation.z = ang - Math.PI * 0.5;
        ringPivot.add(chev, cGem);
    }
    chevGeo.dispose();
    chevGemGeo.dispose();

    const corePivot = mountPivotAtLocal('core_pivot', animGroup, [0, L.portalCenterY, 0], {
        role: 'energy_core', kind: 'rigid_pivot', order: 'XYZ', axes: ['z'],
        limitsDeg: { z: [-360, 360] }, idleMotion: { spinRpm: -16, spinAxis: 'z' }
    });
    const focusGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
        [0, -0.22 * S], [0.16 * S, 0], [0, 0.22 * S]
    ], 6)));
    const focusGem = markNamedPart(makeMesh('portal_core_focus', focusGeo, portalActive ? matGlow : matCrystal, false));
    focusGem.userData.allowFloat = true;
    corePivot.add(focusGem);
    focusGeo.dispose();

    if (portalActive) {
        const discGeo = makeLatheProfile([
            [0, -0.02 * S], [L.rPortal, -0.02 * S], [L.rPortal, 0.02 * S], [0, 0.02 * S]
        ], 24);
        discGeo.rotateX(Math.PI * 0.5);
        const vortexDisc = markNamedPart(makeMesh('portal_vortex_membrane', discGeo, matVortex, false));
        vortexDisc.userData.allowFloat = true;
        corePivot.add(vortexDisc);
        discGeo.dispose();

        const waveGeo = makeShockwaveRingGeo(L.rPortal * 0.72, L.rPortal * 0.96, 0.07 * S, {
            radialSeg: 24, ringSeg: 2, waveCount: 6, waveAmp: 0.024 * S
        });
        waveGeo.rotateX(Math.PI * 0.5);
        const vortexRing = makeMesh('portal_vortex_ripple', waveGeo, matGlow, false);
        vortexRing.userData.allowFloat = true;
        corePivot.add(vortexRing);
        waveGeo.dispose();
    }

    const asymCrystalX = -(L.pierCenterX + L.pierW * 0.78);
    const asymCrystalZ = -0.32 * S;
    const crystalBaseCollar = makeMesh('asym_crystal_collar', makeSmoothBlob(0.38 * S, { wSeg: 10, hSeg: 8, amp: 0.14, scaleX: 1.25, scaleY: 0.52, scaleZ: 1.15, seed: 17 }), matDarkStone);
    crystalBaseCollar.position.set(asymCrystalX, L.plinthH + 0.14 * S, asymCrystalZ);
    animGroup.add(crystalBaseCollar);

    const shardSpecs = [
        { name: 'asym_crystal_main', h: 1.38 * S, r: 0.18 * S, dx: 0, dz: 0, rx: 0.08, rz: 0.18 },
        { name: 'asym_crystal_sub1', h: 0.92 * S, r: 0.14 * S, dx: -0.22 * S, dz: 0.14 * S, rx: 0.22, rz: 0.34 },
        { name: 'asym_crystal_sub2', h: 0.76 * S, r: 0.12 * S, dx: 0.18 * S, dz: -0.18 * S, rx: -0.18, rz: -0.14 }
    ];
    for (const sh of shardSpecs) {
        const sGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
            [0, 0], [sh.r, 0.08 * sh.h], [sh.r * 0.84, 0.72 * sh.h], [0, sh.h]
        ], 6)));
        const shard = makeMesh(sh.name, sGeo, matCrystal);
        shard.position.set(asymCrystalX + sh.dx, L.plinthH + 0.12 * S, asymCrystalZ + sh.dz);
        shard.rotation.set(sh.rx, rand() * 0.6, sh.rz);
        animGroup.add(shard);
        sGeo.dispose();
    }

    const mossGeo = makeSmoothBlob(0.28 * S, { wSeg: 10, hSeg: 8, amp: 0.16, scaleX: 1.3, scaleY: 0.65, scaleZ: 1.15, seed: 31 });
    for (const [mi, mx, mz] of [
        [1, asymCrystalX + 0.28 * S, asymCrystalZ + 0.38 * S],
        [2, L.pierCenterX + L.pierW * 0.62, -0.58 * S]
    ]) {
        const moss = makeMesh(`portal_moss_tuft_${mi}`, mossGeo, matMoss);
        moss.position.set(mx, L.plinthH + 0.12 * S, mz);
        moss.rotation.y = (mi * 1.1) + (rand() - 0.5) * 0.3;
        animGroup.add(moss);
    }
    mossGeo.dispose();

    const postX = L.pierCenterX + L.pierW * 0.84;
    const postZ = 0.58 * S;
    const postBase = makeMesh('asym_lantern_base', makeRoundedBox(0.36 * S, 0.24 * S, 0.36 * S, 0.05 * S, 2, 2.4), matDarkStone);
    postBase.position.set(postX, L.plinthH + 0.10 * S, postZ);
    const postTopY = L.plinthH + 2.48 * S;
    makeStrutBetween('asym_lantern_post', [postX, L.plinthH + 0.16 * S, postZ], [postX, postTopY, postZ], [0.065 * S, 0.048 * S], matTrim, { parent: animGroup, embed: 0.04 * S });
    const hookX = postX - 0.42 * S;
    makeStrutBetween('asym_lantern_arm', [postX, postTopY - 0.06 * S, postZ], [hookX, postTopY - 0.06 * S, postZ], 0.032 * S, matTrim, { parent: animGroup, embed: 0.03 * S });
    makeStrutBetween('asym_lantern_brace', [postX, postTopY - 0.44 * S, postZ], [hookX + 0.12 * S, postTopY - 0.06 * S, postZ], 0.024 * S, matTrim, { parent: animGroup, embed: 0.03 * S });
    makeStrutBetween('asym_lantern_chain', [hookX, postTopY - 0.06 * S, postZ], [hookX, postTopY - 0.32 * S, postZ], 0.016 * S, matTrim, { parent: animGroup, embed: 0.02 * S });

    const lanternCap = makeMesh('asym_lantern_cap', makeLatheProfile([[0, 0], [0.19 * S, 0], [0.12 * S, 0.14 * S], [0, 0.20 * S]], 8), matTrim);
    lanternCap.position.set(hookX, postTopY - 0.46 * S, postZ);
    const lanternGlass = markNamedPart(makeMesh('asym_lantern_glow', makeLatheProfile([[0, 0], [0.13 * S, 0.04 * S], [0.15 * S, 0.24 * S], [0.12 * S, 0.32 * S], [0, 0.32 * S]], 8), matGlow, false));
    lanternGlass.position.set(hookX, postTopY - 0.76 * S, postZ);
    const lanternFoot = makeMesh('asym_lantern_foot', makeLatheProfile([[0, 0], [0.10 * S, 0.06 * S], [0.14 * S, 0.10 * S], [0, 0.10 * S]], 8), matTrim);
    lanternFoot.position.set(hookX, postTopY - 0.84 * S, postZ);
    animGroup.add(postBase, lanternCap, lanternGlass, lanternFoot);

    if (hasBraziersAndCrystals) {
        const bowlGeo = makeLatheProfile([
            [0, 0], [0.26 * S, 0], [0.22 * S, 0.56 * S], [0.40 * S, 0.74 * S], [0.36 * S, 0.88 * S], [0.26 * S, 0.84 * S], [0, 0.80 * S]
        ], 12);
        const flameGeo = makeFaceted(makeSmoothBlob(0.20 * S, { wSeg: 8, hSeg: 7, amp: 0.16, scaleX: 0.9, scaleY: 1.55, scaleZ: 0.9, seed: 53 }));
        for (const sgn of [1, -1]) {
            const side = sgn > 0 ? 'l' : 'r';
            const brazierGroup = makeGroup(`portal_brazier_${side}`);
            const bowl = makeMesh(`portal_brazier_bowl_${side}`, bowlGeo, matDarkStone);
            const rim = makeMesh(`portal_brazier_rim_${side}`, makeLatheProfile([[0, 0.72 * S], [0.42 * S, 0.74 * S], [0.42 * S, 0.82 * S], [0, 0.82 * S]], 12), matTrim);
            const flame = makeMesh(`portal_brazier_flame_${side}`, flameGeo, matGlow, false);
            flame.position.set(0, 0.96 * S, 0);
            brazierGroup.add(bowl, rim, flame);
            placeOnPlinth(brazierGroup, plinth, { xRatio: sgn * 0.82, zRatio: 0.76, margin: 0.18 * S, embed: 0.03 * S });
            animGroup.add(brazierGroup);
        }
        bowlGeo.dispose();
        flameGeo.dispose();

        const bollardGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.42 * S, 0.94 * S, 0.42 * S, 0.06 * S, 2, 2.45, 0.82));
        const bolCapGeo = makeRoundedBox(0.32 * S, 0.14 * S, 0.32 * S, 0.03 * S, 1, 2.5);
        for (const sgn of [1, -1]) {
            const side = sgn > 0 ? 'l' : 'r';
            const bolGroup = makeGroup(`portal_rear_bollard_${side}`);
            const bol = makeMesh(`portal_bollard_body_${side}`, bollardGeo, matStone);
            bol.position.set(0, 0.47 * S, 0);
            const bCap = makeMesh(`portal_bollard_cap_${side}`, bolCapGeo, matTrim);
            bCap.position.set(0, 0.96 * S, 0);
            bolGroup.add(bol, bCap);
            placeOnPlinth(bolGroup, plinth, { xRatio: sgn * 0.80, zRatio: -0.78, margin: 0.18 * S, embed: 0.03 * S });
            animGroup.add(bolGroup);
        }
        bollardGeo.dispose();
        bolCapGeo.dispose();
    }

    addSocket('front_entry', animGroup, [0, L.deckY, L.plinthD * 0.5 + 0.22 * S], [0, 0, 0], { accepts: ['vfx_status', 'prop_small'] });
    addSocket('roof_mount', animGroup, [0, crownApexY + 1.62 * S, 0], [0, 0, 0], { accepts: ['vfx_status', 'prop_small'] });
    addSocket('portal_core_fx', corePivot, [0, 0, 0], [0, 0, 0], { accepts: ['vfx_status', 'vfx_impact'] });

    addAutoCollider([plinth, tier2], { name: 'col_portal_plinth', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider([pierMeshes.l, buttressMeshes.l], { name: 'col_portal_pier_l', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider([pierMeshes.r, buttressMeshes.r], { name: 'col_portal_pier_r', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider([archMain, keystone], { name: 'col_portal_arch_crown', type: 'box', parentNode: animGroup, layer: 'architecture' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}