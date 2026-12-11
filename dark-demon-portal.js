// Asset: dark_demon_portal | Pack: volcanic_lava | OpenPoly3D V1.0 Recipe
// Archetype: nature_structure | Rig: static_diorama (autonomous rotary VFX rings & core_pivot)
// Features: Stepped basalt dais, horned obsidian ogive arch, counter-spinning vortex, chains, braziers & asymmetric runestone/banner

export const meta = {
    id: 'dark_demon_portal',
    name: 'Dark Demon Portal',
    pack: 'volcanic_lava',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 3.2, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['portal_gateway', 'rotary_vfx', 'night_glow', 'equippable_sockets'],
    sceneTags: ['portal', 'demon', 'dark_fantasy', 'volcanic', 'obsidian', 'gateway', 'ritual', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 22, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'abyssal_crimson', options: ['abyssal_crimson', 'fel_emerald', 'void_amethyst'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        portalHeight: { type: 'number', group: 'proportion', default: 4.4, min: 3.6, max: 5.2, step: 0.4 },
        hasChainsAndBraziers: { type: 'boolean', group: 'structure', default: true },
        hornStyle: { type: 'select', group: 'structure', default: 'twin_swept', options: ['twin_swept', 'crowned_spikes', 'shattered_ruin'] },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Abyssal Crimson Gate',
            values: { colorway: 'abyssal_crimson', accentColor: '', portalHeight: 4.4, hasChainsAndBraziers: true, hornStyle: 'twin_swept', nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Shattered Ruin Rift',
            values: { colorway: 'abyssal_crimson', accentColor: '', portalHeight: 3.6, hasChainsAndBraziers: false, hornStyle: 'shattered_ruin', nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Grand Void Citadel Gate',
            values: { colorway: 'void_amethyst', accentColor: '', portalHeight: 5.2, hasChainsAndBraziers: true, hornStyle: 'crowned_spikes', nightMode: false, scale: 1.15 }
        },
        night_or_state: {
            label: 'Fel Awakening (Night)',
            values: { colorway: 'fel_emerald', accentColor: '#2BFF88', portalHeight: 4.8, hasChainsAndBraziers: true, hornStyle: 'twin_swept', nightMode: true, scale: 1.05 }
        },
        alt_silhouette: {
            label: 'Crowned Spire Monolith',
            values: { colorway: 'void_amethyst', accentColor: '#B84DFF', portalHeight: 4.0, hasChainsAndBraziers: false, hornStyle: 'crowned_spikes', nightMode: false, scale: 0.95 }
        }
    },
    relatedAssets: ['obsidian_ritual_brazier', 'demon_runestone_obelisk', 'abyssal_soul_lantern', 'volcanic_lava_bridge'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout, lodSeg,
        makeGroup, mountPivotAtLocal, registerJoint, makeMat, makeMesh, makeStrutBetween,
        makeRoundedBox, makeBeveledExtrude, makeRecessedPanel, makeLatheProfile,
        makeTaperedTube, makeSubdividedSheet, makeFaceted, bakeConvexEdgeHighlight,
        makeVfxAlphaGradient, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, registerMaterialEffect, inferWorldTerrainRoleProfile,
        placeOnPlinth, markNamedPart, addSocket, addCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['abyssal_crimson', 'fel_emerald', 'void_amethyst'], 'abyssal_crimson');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const portalHeight = clamp(options.portalHeight, 3.6, 5.2, 4.4);
    const hasChainsAndBraziers = options.hasChainsAndBraziers !== undefined ? Boolean(options.hasChainsAndBraziers) : true;
    const hornStyle = pick(options.hornStyle, ['twin_swept', 'crowned_spikes', 'shattered_ruin'], 'twin_swept');
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, portalHeight, hasChainsAndBraziers, hornStyle, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        abyssal_crimson: {
            obsidian: '#2B2933', trimStone: '#443E4D', horn: '#5B4B49',
            iron: '#343942', bronze: '#B87D3B', cloth: '#7A1F2B',
            glow: '#FF3B4E', glowDeep: '#8F1124', glowHot: '#FF9E3D'
        },
        fel_emerald: {
            obsidian: '#252E2D', trimStone: '#3B4845', horn: '#535748',
            iron: '#31383A', bronze: '#9E8A42', cloth: '#1E5238',
            glow: '#2BFF88', glowDeep: '#0D7A43', glowHot: '#B8FF6B'
        },
        void_amethyst: {
            obsidian: '#262335', trimStone: '#3E3754', horn: '#594D66',
            iron: '#353746', bronze: '#A8824A', cloth: '#4C246E',
            glow: '#B84DFF', glowDeep: '#52148A', glowHot: '#FF70D9'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.abyssal_crimson;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        plinthW: 5.4 * S, plinthD: 3.6 * S,
        tier1H: 0.24 * S, tier2H: 0.20 * S, tier3H: 0.18 * S,
        deckY: (0.24 + 0.20 + 0.18) * S,
        gateHalfSpan: 1.48 * S,
        pillarW: 0.92 * S, pillarD: 1.04 * S,
        pillarH: (portalHeight - 1.15) * S,
        archRise: 1.28 * S,
        archCenterY: (0.62 + (portalHeight - 1.15) * 0.56) * S,
        rOuterRing: 1.18 * S,
        rInnerRing: 0.92 * S,
        smooth: roleProfile.smoothness || 2.4
    });

    const matObsidian = makeMat('mat_portal_obsidian', 'stone_mineral', {
        color: pal.obsidian, roughness: 0.86, metalness: 0.04, microKind: 'stone', weathering: 'subtle'
    });
    const matTrimStone = makeMat('mat_portal_trim_stone', 'secondary_trim', {
        color: pal.trimStone, roughness: 0.78, metalness: 0.06, microKind: 'stone', weathering: 'subtle'
    });
    const matHorn = makeMat('mat_portal_horn', 'organic_skin', {
        color: pal.horn, roughness: 0.56, metalness: 0.04, microKind: 'horn_bone'
    });
    const matIron = makeMat('mat_portal_iron', 'metal_hardware', {
        color: pal.iron, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88
    });
    const matBronze = makeMat('mat_portal_bronze', 'metal_hardware', {
        color: pal.bronze, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.90
    });
    const matCloth = makeMat('mat_portal_cloth', 'cloth_accent', {
        color: pal.cloth, roughness: 0.82, metalness: 0.02, microKind: 'cloth_fold', side: THREE.DoubleSide
    });
    const matCoreGlow = makeMat('mat_portal_core_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.12,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.85 : 0.72,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.72,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.85, nightUseAccent: true
    });
    const matEmber = makeMat('mat_portal_ember', 'emissive_core', {
        color: pal.glowHot, roughness: 0.18, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.52,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.52,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    const vortexTex = makeVfxAlphaGradient('rune_ring', {
        size: 256, wrap: 'clamp', colorRamp: ['#14081A', pal.glowDeep, glowHex, pal.glowHot]
    });
    const matVortex = makeMat('mat_portal_vortex', 'emissive_core', {
        color: '#FFFFFF', map: vortexTex, alphaTest: 0.35, side: THREE.DoubleSide,
        roughness: 0.18, metalness: 0.06,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.65,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.65,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });
    registerMaterialEffect(matVortex, { scrollUV: [0.0, 0.25], pulseHz: 0.85, pulseAmpRange: [0.85, 1.35] });

    const drawDemonSigil = (ctx2d, w, h) => {
        ctx2d.clearRect(0, 0, w, h);
        const cx = w * 0.5, cy = h * 0.5, rMax = Math.min(w, h) * 0.44;
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = Math.max(4, w * 0.022);
        ctx2d.beginPath(); ctx2d.arc(cx, cy, rMax, 0, Math.PI * 2); ctx2d.stroke();
        ctx2d.lineWidth = Math.max(3, w * 0.014);
        ctx2d.beginPath(); ctx2d.arc(cx, cy, rMax * 0.76, 0, Math.PI * 2); ctx2d.stroke();
        for (let i = 0; i < 6; i++) {
            const a0 = (i / 6) * Math.PI * 2 - Math.PI * 0.5;
            const a1 = ((i + 2) / 6) * Math.PI * 2 - Math.PI * 0.5;
            ctx2d.beginPath();
            ctx2d.moveTo(cx + Math.cos(a0) * rMax * 0.74, cy + Math.sin(a0) * rMax * 0.74);
            ctx2d.lineTo(cx + Math.cos(a1) * rMax * 0.74, cy + Math.sin(a1) * rMax * 0.74);
            ctx2d.stroke();
        }
        ctx2d.fillStyle = pal.glowHot;
        ctx2d.beginPath(); ctx2d.arc(cx, cy, rMax * 0.16, 0, Math.PI * 2); ctx2d.fill();
        ctx2d.fillStyle = glowHex;
        ctx2d.font = `bold ${Math.round(w * 0.08)}px sans-serif`;
        ctx2d.textAlign = 'center'; ctx2d.textBaseline = 'middle';
        ctx2d.fillText('IX · ABYSS · IX', cx, cy + rMax * 0.88, rMax * 1.45);
    };

    const matFloorRune = makeCanvasDecal('mat_portal_floor_rune', drawDemonSigil, {
        width: 512, height: 512, clipCircle: true, roughness: 0.26, metalness: 0.12,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.35 : 0.42,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.42,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.35, nightUseAccent: true
    });

    const matPlaqueRune = makeCanvasDecal('mat_portal_plaque_rune', (ctx2d, w, h) => {
        ctx2d.clearRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.bronze;
        ctx2d.lineWidth = 10;
        ctx2d.strokeRect(18, 18, w - 36, h - 36);
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 8;
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.5, h * 0.14); ctx2d.lineTo(w * 0.76, h * 0.5);
        ctx2d.lineTo(w * 0.5, h * 0.86); ctx2d.lineTo(w * 0.24, h * 0.5); ctx2d.closePath();
        ctx2d.stroke();
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.5, h * 0.24); ctx2d.lineTo(w * 0.5, h * 0.76);
        ctx2d.moveTo(w * 0.30, h * 0.5); ctx2d.lineTo(w * 0.70, h * 0.5);
        ctx2d.stroke();
        ctx2d.fillStyle = pal.glowHot;
        ctx2d.font = `bold ${Math.round(w * 0.09)}px sans-serif`;
        ctx2d.textAlign = 'center'; ctx2d.textBaseline = 'middle';
        ctx2d.fillText('VEX', w * 0.5, h * 0.90, w * 0.72);
    }, {
        width: 256, height: 512, roughness: 0.30, metalness: 0.15,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.25 : 0.35,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.35,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.25, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.abyssal_crimson;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_portal_obsidian) matByName.mat_portal_obsidian.color.set(p.obsidian);
        if (matByName.mat_portal_trim_stone) matByName.mat_portal_trim_stone.color.set(p.trimStone);
        if (matByName.mat_portal_horn) matByName.mat_portal_horn.color.set(p.horn);
        if (matByName.mat_portal_cloth) matByName.mat_portal_cloth.color.set(p.cloth);
        if (matByName.mat_portal_bronze) matByName.mat_portal_bronze.color.set(p.bronze);
        for (const [mName, dayI, nightI] of [
            ['mat_portal_core_glow', 0.72, 1.85],
            ['mat_portal_ember', 0.52, 1.55],
            ['mat_portal_vortex', 0.65, 1.45],
            ['mat_portal_floor_rune', 0.42, 1.35],
            ['mat_portal_plaque_rune', 0.35, 1.25]
        ]) {
            const m = matByName[mName];
            if (!m) continue;
            if (mName === 'mat_portal_core_glow') m.color.set(g);
            if (mName === 'mat_portal_ember') m.color.set(p.glowHot);
            setDayEmissive(m, g, dayI);
            setNightEmissive(m, g, nightI);
        }
    });

    // 1. Stepped Volcanic Obsidian Dais & Front Ritual Stairs
    const tier1 = markNamedPart(makeMesh('portal_plinth_base', bakeConvexEdgeHighlight(makeRoundedBox(L.plinthW, L.tier1H, L.plinthD, 0.08 * S, 2, L.smooth, 0.96)), matObsidian));
    tier1.position.set(0, L.tier1H * 0.5, 0);
    animGroup.add(tier1);

    const tier2W = L.plinthW - 0.58 * S, tier2D = L.plinthD - 0.52 * S;
    const tier2 = markNamedPart(makeMesh('portal_plinth_mid', bakeConvexEdgeHighlight(makeRoundedBox(tier2W, L.tier2H, tier2D, 0.06 * S, 2, L.smooth, 0.97)), matTrimStone));
    tier2.position.set(0, L.tier1H + L.tier2H * 0.5 - 0.01 * S, -0.04 * S);
    animGroup.add(tier2);

    const tier3W = tier2W - 0.56 * S, tier3D = tier2D - 0.48 * S;
    const tier3 = markNamedPart(makeMesh('portal_plinth_deck', bakeConvexEdgeHighlight(makeRoundedBox(tier3W, L.tier3H, tier3D, 0.05 * S, 2, L.smooth)), matObsidian));
    tier3.position.set(0, L.tier1H + L.tier2H + L.tier3H * 0.5 - 0.02 * S, -0.06 * S);
    animGroup.add(tier3);

    for (let si = 0; si < 3; si++) {
        const sw = (2.25 - si * 0.24) * S;
        const sh = (0.18 + si * 0.18) * S;
        const sd = 0.34 * S;
        const sz = L.plinthD * 0.5 - 0.16 * S - si * 0.30 * S;
        const step = makeMesh(`portal_stair_${si + 1}`, bakeConvexEdgeHighlight(makeRoundedBox(sw, sh, sd, 0.03 * S, 2, 2.5)), si === 1 ? matTrimStone : matObsidian);
        step.position.set(0, sh * 0.5, sz);
        animGroup.add(step);
    }

    // Glowing magma fissure channels inset cleanly along the dais threshold
    for (const sgn of [-1, 1]) {
        const fissure = makeMesh(`dais_magma_vein_${sgn > 0 ? 'l' : 'r'}`, makeRoundedBox(0.95 * S, 0.04 * S, 0.08 * S, 0.012 * S, 1, 2.4), matEmber, false);
        fissure.position.set(sgn * (L.gateHalfSpan * 0.62), L.deckY - 0.018 * S, 0.55 * S);
        fissure.rotation.y = sgn * 0.34;
        animGroup.add(fissure);
    }

    // Circular ritual floor rune decal on top of the deck
    mountSurfaceDecal('portal_floor_sigil', tier3, matFloorRune, [1.56 * S, 1.56 * S], {
        face: '+y', shape: 'circle', surfaceOffset: 0.006 * S, offsetUV: [0, -0.35 * S], parent: animGroup
    });

    // 2. Twin Battered Obsidian Gate Pillars, Iron Collars & Flying Buttresses
    const pillarBaseY = L.deckY - 0.03 * S;
    const pillarTopY = pillarBaseY + L.pillarH;
    const pillarMeshes = {};

    for (const sgn of [-1, 1]) {
        const side = sgn > 0 ? 'l' : 'r';
        const px = sgn * L.gateHalfSpan;

        const plinthPad = makeMesh(`pillar_plinth_${side}`, bakeConvexEdgeHighlight(makeRoundedBox(L.pillarW + 0.24 * S, 0.42 * S, L.pillarD + 0.24 * S, 0.05 * S, 2, 2.5, 0.94)), matTrimStone);
        plinthPad.position.set(px, pillarBaseY + 0.21 * S, 0);
        animGroup.add(plinthPad);

        const shaft = markNamedPart(makeMesh(`portal_pillar_${side}`, bakeConvexEdgeHighlight(makeRoundedBox(L.pillarW, L.pillarH, L.pillarD, 0.07 * S, 2, L.smooth, 0.88)), matObsidian));
        shaft.position.set(px, pillarBaseY + L.pillarH * 0.5, 0);
        animGroup.add(shaft);
        pillarMeshes[side] = shaft;

        // Stepped forged-iron collar bands + bronze rivets
        for (const [bi, frac] of [[1, 0.24], [2, 0.72], [3, 0.96]]) {
            const taper = 1 - 0.12 * frac;
            const bw = L.pillarW * taper + 0.12 * S;
            const bd = L.pillarD * taper + 0.12 * S;
            const by = pillarBaseY + L.pillarH * frac;
            const band = makeMesh(`pillar_iron_band_${side}_${bi}`, bakeConvexEdgeHighlight(makeRoundedBox(bw, 0.16 * S, bd, 0.025 * S, 2, 2.6)), bi === 2 ? matBronze : matIron);
            band.position.set(px, by, 0);
            animGroup.add(band);
        }

        // Front & Back protruding recessed rune tablets on each pillar (4-view polish)
        for (const [fz, fTag, fName] of [[1, 'f', '+z'], [-1, 'b', '-z']]) {
            const tabletY = pillarBaseY + L.pillarH * 0.48;
            const taperMid = 1 - 0.12 * 0.48;
            const tabZ = fz * (L.pillarD * 0.5 * taperMid + 0.05 * S);
            const tablet = makeMesh(`pillar_rune_tablet_${side}_${fTag}`, makeRecessedPanel(0.46 * S, 0.92 * S, 0.12 * S, 0.06 * S, 0.05 * S, 0.015 * S, { upAxis: fName }), matTrimStone);
            tablet.position.set(px, tabletY, tabZ);
            animGroup.add(tablet);
            if (fz > 0) {
                mountSurfaceDecal(`pillar_sigil_${side}`, tablet, matPlaqueRune, [0.30 * S, 0.68 * S], {
                    face: '+z', insideRecess: true, recessDepth: 0.05 * S, surfaceOffset: 0.006 * S, parent: animGroup
                });
            }
        }

        // Rear flying buttress strut bracing each pillar onto the rear dais (back_34 detail)
        makeStrutBetween(
            `rear_buttress_${side}`,
            [px + sgn * 0.22 * S, pillarBaseY + 0.12 * S, -tier3D * 0.42],
            [px, pillarBaseY + L.pillarH * 0.68, -L.pillarD * 0.34],
            [0.14 * S, 0.09 * S], matObsidian, { parent: animGroup, embed: 0.06 * S }
        );
    }

    // 3. Pointed Demonic Ogive Arch Span & Faceted Keystone Crest
    const archPtsL = [], archPtsR = [];
    const archSteps = 10;
    for (let i = 0; i <= archSteps; i++) {
        const t = i / archSteps;
        const ax = L.gateHalfSpan * (1 - t);
        const ay = pillarTopY - 0.12 * S + Math.sin(t * Math.PI * 0.5) * L.archRise + 0.16 * S * Math.pow(t, 2.2);
        archPtsL.push([ax, ay, 0]);
        archPtsR.push([-ax, ay, 0]);
    }
    const archRadii = archPtsL.map((_, i) => (0.42 - 0.08 * (i / archSteps)) * S);
    const archSpanL = markNamedPart(makeMesh('portal_arch_span_l', bakeConvexEdgeHighlight(makeTaperedTube(archPtsL, archRadii, lodSeg(16, 10), lodSeg(10, 6), { profile: 'rect', squareness: 0.65, aspect: 1.15 })), matObsidian));
    const archSpanR = markNamedPart(makeMesh('portal_arch_span_r', bakeConvexEdgeHighlight(makeTaperedTube(archPtsR, archRadii, lodSeg(16, 10), lodSeg(10, 6), { profile: 'rect', squareness: 0.65, aspect: 1.15 })), matObsidian));
    animGroup.add(archSpanL, archSpanR);

    // Jagged dorsal spine teeth along the arch top (front, back & top-down silhouette)
    for (const sgn of [-1, 1]) {
        for (let ti = 1; ti <= 3; ti++) {
            const t = ti / 4.2;
            const tx = sgn * L.gateHalfSpan * (1 - t);
            const ty = pillarTopY - 0.12 * S + Math.sin(t * Math.PI * 0.5) * L.archRise + 0.16 * S * Math.pow(t, 2.2) + 0.28 * S;
            const toothGeo = bakeConvexEdgeHighlight(makeFaceted(makeRoundedBox(0.18 * S, 0.42 * S, 0.26 * S, 0.03 * S, 1, 2.2, 0.35)));
            const tooth = makeMesh(`arch_spine_tooth_${sgn > 0 ? 'l' : 'r'}_${ti}`, toothGeo, matTrimStone);
            tooth.position.set(tx, ty, 0);
            tooth.rotation.z = -sgn * (0.55 - t * 0.38);
            animGroup.add(tooth);
        }
    }

    const apexY = pillarTopY + L.archRise + 0.06 * S;
    const keystoneShape = [
        [-0.58 * S, -0.42 * S], [0.58 * S, -0.42 * S], [0.72 * S, 0.18 * S],
        [0.36 * S, 0.72 * S], [0, 0.96 * S], [-0.36 * S, 0.72 * S], [-0.72 * S, 0.18 * S]
    ];
    const keystone = markNamedPart(makeMesh('portal_arch_keystone', bakeConvexEdgeHighlight(makeBeveledExtrude(keystoneShape, 0.94 * S, 0.06 * S, { cornerRadius: 0.04 * S })), matObsidian));
    keystone.position.set(0, apexY, 0);
    animGroup.add(keystone);

    // Rear keystone seal decal for back_34 visual richness
    mountSurfaceDecal('keystone_rear_seal', keystone, matFloorRune, [0.64 * S, 0.64 * S], {
        face: '-z', shape: 'circle', surfaceOffset: 0.008 * S, offsetUV: [0, 0.08 * S], parent: animGroup
    });

    // 4. Keystone Energy Core (Standard core_pivot contract)
    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, apexY + 0.12 * S, 0.48 * S], {
        role: 'energy_core', kind: 'rigid_pivot', order: 'XYZ', axes: ['z'],
        limitsDeg: { z: [-360, 360] }, idleMotion: { spinRpm: 12, spinAxis: 'z' }
    }));
    const coreGemGeo = bakeConvexEdgeHighlight(makeFaceted(makeRoundedBox(0.32 * S, 0.46 * S, 0.24 * S, 0.08 * S, 1, 2.0, 0.65)));
    const coreGem = makeMesh('keystone_abyssal_eye', coreGemGeo, matCoreGlow, false);
    corePivot.add(coreGem);

    const clawGeo = makeRoundedBox(0.08 * S, 0.28 * S, 0.16 * S, 0.02 * S, 1, 2.4, 0.5);
    for (const sgn of [-1, 1]) {
        const claw = makeMesh(`keystone_eye_claw_${sgn > 0 ? 'l' : 'r'}`, clawGeo, matBronze);
        claw.position.set(sgn * 0.22 * S, apexY + 0.12 * S, 0.46 * S);
        claw.rotation.z = sgn * 0.26;
        animGroup.add(claw);
    }
    clawGeo.dispose();

    // 5. Horn / Crown Silhouette Variants (Structure Knob)
    if (hornStyle === 'twin_swept') {
        for (const sgn of [-1, 1]) {
            const hPts = [
                [sgn * (L.gateHalfSpan + 0.18 * S), pillarTopY - 0.28 * S, 0],
                [sgn * (L.gateHalfSpan + 0.88 * S), pillarTopY + 0.18 * S, 0.16 * S],
                [sgn * (L.gateHalfSpan + 1.18 * S), pillarTopY + 0.96 * S, 0.34 * S],
                [sgn * (L.gateHalfSpan + 0.86 * S), pillarTopY + 1.62 * S, 0.42 * S]
            ];
            const hRad = [0.24 * S, 0.17 * S, 0.10 * S, 0.024 * S];
            const horn = markNamedPart(makeMesh(`demon_horn_${sgn > 0 ? 'l' : 'r'}`, makeTaperedTube(hPts, hRad, lodSeg(18, 10), lodSeg(10, 6)), matHorn));
            animGroup.add(horn);

            const cuff = makeMesh(`horn_iron_cuff_${sgn > 0 ? 'l' : 'r'}`, bakeConvexEdgeHighlight(makeLatheProfile([
                [0, -0.09 * S], [0.29 * S, -0.09 * S], [0.31 * S, 0], [0.27 * S, 0.09 * S], [0, 0.09 * S]
            ], lodSeg(12, 8))), matBronze);
            cuff.position.set(sgn * (L.gateHalfSpan + 0.30 * S), pillarTopY - 0.18 * S, 0.04 * S);
            cuff.rotation.z = -sgn * 1.05;
            animGroup.add(cuff);
        }
    } else if (hornStyle === 'crowned_spikes') {
        for (const [si, sx, sy, rotZ, hLen] of [
            [1, 0, apexY + 0.96 * S, 0, 1.12 * S],
            [2, 0.64 * S, apexY + 0.62 * S, -0.34, 0.88 * S],
            [3, -0.64 * S, apexY + 0.62 * S, 0.34, 0.88 * S],
            [4, L.gateHalfSpan + 0.15 * S, pillarTopY + 0.25 * S, -0.48, 0.96 * S],
            [5, -(L.gateHalfSpan + 0.15 * S), pillarTopY + 0.25 * S, 0.48, 0.96 * S]
        ]) {
            const spikeGeo = bakeConvexEdgeHighlight(makeFaceted(makeRoundedBox(0.24 * S, hLen, 0.28 * S, 0.03 * S, 1, 2.2, 0.18)));
            const spike = makeMesh(`crown_obsidian_spike_${si}`, spikeGeo, si === 1 ? matBronze : matHorn);
            spike.position.set(sx, sy + hLen * 0.36, 0);
            spike.rotation.z = rotZ;
            animGroup.add(spike);
        }
    } else {
        // shattered_ruin: broken stub horns + levitating shattered obsidian shards
        for (const sgn of [-1, 1]) {
            const stub = makeMesh(`broken_horn_stub_${sgn > 0 ? 'l' : 'r'}`, bakeConvexEdgeHighlight(makeFaceted(makeRoundedBox(0.32 * S, 0.56 * S, 0.34 * S, 0.04 * S, 1, 2.2, 0.62))), matHorn);
            stub.position.set(sgn * (L.gateHalfSpan + 0.28 * S), pillarTopY - 0.05 * S, 0.06 * S);
            stub.rotation.z = -sgn * 0.82;
            animGroup.add(stub);
        }
    }

    // Levitating Arcane Shards orbiting upper arch (explicitly allowFloat = true)
    const shardCount = hornStyle === 'shattered_ruin' ? 6 : 4;
    for (let k = 0; k < shardCount; k++) {
        const ang = (k / (shardCount - 1)) * Math.PI * 0.84 + Math.PI * 0.08;
        const rOrbit = (L.gateHalfSpan + 0.68 * S) + (k % 2) * 0.26 * S;
        const shardGeo = bakeConvexEdgeHighlight(makeFaceted(makeRoundedBox(0.16 * S, 0.36 * S, 0.14 * S, 0.02 * S, 1, 2.1, 0.35)));
        const shard = makeMesh(`floating_rune_shard_${k + 1}`, shardGeo, k % 2 === 0 ? matObsidian : matCoreGlow);
        shard.position.set(Math.cos(ang) * rOrbit, pillarTopY - 0.15 * S + Math.sin(ang) * (L.archRise + 0.55 * S), (k % 2 === 0 ? 0.18 : -0.16) * S);
        shard.rotation.set((rand() - 0.5) * 0.5, rand() * Math.PI, (rand() - 0.5) * 0.6);
        shard.userData.allowFloat = true;
        animGroup.add(shard);
    }

    // 6. Counter-Spinning Abyssal Portal Vortex Rings
    const ringOuterPivot = markNamedPart(mountPivotAtLocal('ring_outer_pivot', animGroup, [0, L.archCenterY, 0], {
        role: 'vfx_spinner', kind: 'rigid_pivot', order: 'XYZ', axes: ['z'],
        limitsDeg: { z: [-360, 360] }, idleMotion: { spinRpm: 8, spinAxis: 'z' }
    }));

    const outerPts = [];
    const ringSegs = lodSeg(24, 14);
    for (let i = 0; i < ringSegs; i++) {
        const a = (i / ringSegs) * Math.PI * 2;
        outerPts.push([Math.cos(a) * L.rOuterRing, Math.sin(a) * L.rOuterRing * 1.18, 0]);
    }
    const outerRingMesh = makeMesh('vortex_outer_iron_ring', makeTaperedTube(outerPts, 0.065 * S, ringSegs, 8, { closed: true, profile: 'd_trim', normalHint: [0, 0, 1] }), matIron);
    outerRingMesh.userData.allowFloat = true;
    ringOuterPivot.add(outerRingMesh);

    const nodeGeo = bakeConvexEdgeHighlight(makeFaceted(makeRoundedBox(0.12 * S, 0.18 * S, 0.10 * S, 0.02 * S, 1, 2.2, 0.6)));
    for (let ni = 0; ni < 8; ni++) {
        const a = (ni / 8) * Math.PI * 2;
        const rn = makeMesh(`vortex_rune_node_${ni + 1}`, nodeGeo, ni % 2 === 0 ? matCoreGlow : matBronze, false);
        rn.position.set(Math.cos(a) * L.rOuterRing, Math.sin(a) * L.rOuterRing * 1.18, 0);
        rn.rotation.z = a + Math.PI * 0.5;
        rn.userData.allowFloat = true;
        ringOuterPivot.add(rn);
    }
    nodeGeo.dispose();

    const ringInnerPivot = markNamedPart(mountPivotAtLocal('ring_inner_pivot', animGroup, [0, L.archCenterY, 0], {
        role: 'vfx_spinner', kind: 'rigid_pivot', order: 'XYZ', axes: ['z'],
        limitsDeg: { z: [-360, 360] }, idleMotion: { spinRpm: -16, spinAxis: 'z' }
    }));

    // Opaque-core + MASKed swirling vortex membrane (visible from both +Z and -Z)
    const vortexDiscGeo = new THREE.CircleGeometry(L.rInnerRing * 1.18, lodSeg(24, 16));
    vortexDiscGeo.scale(0.92, 1.12, 1.0);
    const vortexDisc = makeMesh('portal_vortex_membrane', vortexDiscGeo, matVortex, false);
    vortexDisc.receiveShadow = false;
    vortexDisc.userData.allowFloat = true;
    ringInnerPivot.add(vortexDisc);

    // 3D sculpted abyssal swirl tendril pairs on both faces
    for (const fz of [-1, 1]) {
        const swirlPts = [];
        for (let si = 0; si <= 14; si++) {
            const u = si / 14;
            const ang = u * Math.PI * 2.6 + (fz > 0 ? 0 : Math.PI);
            const r = L.rInnerRing * (1.02 - u * 0.84);
            swirlPts.push([Math.cos(ang) * r * 0.90, Math.sin(ang) * r * 1.10, fz * (0.04 + 0.08 * Math.sin(u * Math.PI)) * S]);
        }
        const swirlRad = swirlPts.map((_, i) => (0.055 * (1 - i / 16) + 0.012) * S);
        const swirl = makeMesh(`vortex_swirl_tendril_${fz > 0 ? 'f' : 'b'}`, makeTaperedTube(swirlPts, swirlRad, lodSeg(18, 10), 6), matCoreGlow, false);
        swirl.userData.allowFloat = true;
        ringInnerPivot.add(swirl);
    }

    // 7. Structure Knob: Iron Chains, Twin Fire Braziers & Hero Asymmetric Props
    if (hasChainsAndBraziers) {
        const brazierProfile = [
            [0, 0], [0.28 * S, 0], [0.24 * S, 0.14 * S], [0.13 * S, 0.34 * S],
            [0.16 * S, 0.62 * S], [0.36 * S, 0.86 * S], [0.40 * S, 0.98 * S],
            [0.32 * S, 0.98 * S], [0.24 * S, 0.82 * S], [0, 0.82 * S]
        ];
        const brazierGeo = makeLatheProfile(brazierProfile, lodSeg(14, 10));
        const emberGeo = bakeConvexEdgeHighlight(makeFaceted(makeRoundedBox(0.38 * S, 0.24 * S, 0.38 * S, 0.06 * S, 1, 2.0, 0.55)));

        for (const sgn of [-1, 1]) {
            const side = sgn > 0 ? 'l' : 'r';
            // Brazier seated strictly inside plinth footprint via placeOnPlinth
            const brazierGroup = makeGroup(`ritual_brazier_${side}`);
            const bowl = makeMesh(`brazier_bowl_${side}`, brazierGeo, matIron);
            const coals = makeMesh(`brazier_embers_${side}`, emberGeo, matEmber, false);
            coals.position.set(0, 0.90 * S, 0);
            brazierGroup.add(bowl, coals);
            placeOnPlinth(brazierGroup, tier1, { xRatio: sgn * 0.78, zRatio: 0.68, margin: 0.42 * S, embed: 0.02 * S });
            animGroup.add(brazierGroup);

            // Heavy iron chain & anchor bollard linking pillar shoulder to plinth edge
            const bolX = sgn * (L.plinthW * 0.42);
            const bolZ = -0.32 * S;
            const bollard = makeMesh(`chain_bollard_${side}`, bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 0.44 * S, 0.24 * S, 0.04 * S, 2, 2.4, 0.82)), matIron);
            bollard.position.set(bolX, L.tier1H + 0.18 * S, bolZ);
            animGroup.add(bollard);

            const pTop = [sgn * (L.gateHalfSpan + L.pillarW * 0.40), pillarBaseY + L.pillarH * 0.72, -0.10 * S];
            const pBot = [bolX, L.tier1H + 0.34 * S, bolZ];
            makeStrutBetween(`iron_chain_span_${side}`, pTop, pBot, 0.036 * S, matIron, { parent: animGroup, embed: 0.04 * S });
            for (let li = 1; li <= 4; li++) {
                const u = li / 5;
                const link = makeMesh(`chain_link_${side}_${li}`, makeRoundedBox(0.09 * S, 0.13 * S, 0.07 * S, 0.02 * S, 1, 2.4), matBronze);
                link.position.set(pTop[0] + (pBot[0] - pTop[0]) * u, pTop[1] + (pBot[1] - pTop[1]) * u, pTop[2] + (pBot[2] - pTop[2]) * u);
                link.rotation.y = (li % 2) * Math.PI * 0.5;
                animGroup.add(link);
            }
        }
        brazierGeo.dispose(); emberGeo.dispose();

        // Hero Asymmetry 1 (Left-Rear +X): Tilted Runestone Obelisk & Ember Crystal
        const obelisk = markNamedPart(makeMesh('side_runestone_obelisk', bakeConvexEdgeHighlight(makeFaceted(makeRoundedBox(0.46 * S, 1.52 * S, 0.38 * S, 0.04 * S, 1, 2.2, 0.56))), matTrimStone));
        obelisk.position.set(L.plinthW * 0.36, L.tier1H + 0.70 * S, -L.plinthD * 0.30);
        obelisk.rotation.set(0.05, -0.32, -0.08);
        animGroup.add(obelisk);
        mountSurfaceDecal('obelisk_front_rune', obelisk, matPlaqueRune, [0.24 * S, 0.58 * S], {
            face: '+z', surfaceOffset: 0.008 * S, parent: animGroup
        });

        const crystal = makeMesh('side_ember_crystal', bakeConvexEdgeHighlight(makeFaceted(makeRoundedBox(0.22 * S, 0.62 * S, 0.22 * S, 0.03 * S, 1, 2.1, 0.32))), matCoreGlow, false);
        crystal.position.set(L.plinthW * 0.30, L.tier1H + 0.28 * S, -L.plinthD * 0.18);
        crystal.rotation.set(0.18, 0.4, 0.22);
        animGroup.add(crystal);

        // Hero Asymmetry 2 (Right-Front -X): Forged Iron Ritual Banner Standard
        const poleX = -L.plinthW * 0.38, poleZ = -L.plinthD * 0.28;
        const poleH = 2.45 * S;
        const pole = makeMesh('ritual_banner_pole', makeLatheProfile([
            [0, 0], [0.06 * S, 0], [0.045 * S, poleH * 0.92], [0.09 * S, poleH * 0.96], [0, poleH]
        ], 10), matIron);
        pole.position.set(poleX, L.tier1H - 0.02 * S, poleZ);
        animGroup.add(pole);

        const crossY = L.tier1H + poleH * 0.84;
        makeStrutBetween('ritual_banner_crossbar', [poleX - 0.34 * S, crossY, poleZ], [poleX + 0.34 * S, crossY, poleZ], 0.026 * S, matBronze, { parent: animGroup, embed: 0.02 * S });

        const bannerGeo = makeSubdividedSheet(0.56 * S, 1.18 * S, 0.025 * S, {
            segX: 6, segY: 8, topWidthRatio: 1.0, bottomWidthRatio: 0.72,
            curveZ: 0.14 * S, pleatAmp: 0.03 * S, pleatCount: 2, centered: false
        });
        const bannerMesh = markNamedPart(makeMesh('ritual_banner_cloth', bannerGeo, matCloth));
        bannerMesh.receiveShadow = false;
        bannerMesh.position.set(poleX, crossY - 0.02 * S, poleZ + 0.02 * S);
        animGroup.add(bannerMesh);
    }

    // 8. Standard Sockets & Walkable Analytical Colliders
    addSocket('front_entry', animGroup, [0, L.deckY, L.plinthD * 0.5 + 0.15 * S], [0, 0, 0], { accepts: ['vfx_status', 'prop_small'] });
    addSocket('roof_mount', animGroup, [0, apexY + 0.96 * S, 0], [0, 0, 0], { accepts: ['vfx_status', 'prop_small'] });
    addSocket('vfx_portal_core', corePivot, [0, 0, 0.14 * S], [0, 0, 0], { accepts: ['vfx_impact', 'vfx_status'] });

    addCollider({ name: 'col_portal_plinth', type: 'box', parentNode: animGroup, center: [0, L.deckY * 0.5, 0], halfExtents: [L.plinthW * 0.5, L.deckY * 0.5, L.plinthD * 0.5], layer: 'architecture' });
    addCollider({ name: 'col_pillar_l', type: 'box', parentNode: animGroup, center: [L.gateHalfSpan, pillarBaseY + L.pillarH * 0.5, 0], halfExtents: [L.pillarW * 0.55, L.pillarH * 0.5, L.pillarD * 0.55], layer: 'architecture' });
    addCollider({ name: 'col_pillar_r', type: 'box', parentNode: animGroup, center: [-L.gateHalfSpan, pillarBaseY + L.pillarH * 0.5, 0], halfExtents: [L.pillarW * 0.55, L.pillarH * 0.5, L.pillarD * 0.55], layer: 'architecture' });
    addCollider({ name: 'col_arch_crown', type: 'box', parentNode: animGroup, center: [0, apexY + 0.15 * S, 0], halfExtents: [L.gateHalfSpan + 0.35 * S, 0.65 * S, 0.58 * S], layer: 'architecture' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}