// Asset: vampire_waygate | Pack: victorian_gothic | OpenPoly3D V1.0 Recipe
// Gothic miniature diorama portal archway with ogive stone ribs, bat-wing spires, and rune vortex core.
// Rig: static_diorama + beacon_core | Pivot: bottom-center | Align: bottom-only

export const meta = {
    id: 'vampire_waygate',
    name: 'Vampire Waygate',
    pack: 'victorian_gothic',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 3.6, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['portal_waygate', 'night_beacon', 'equippable_sockets'],
    sceneTags: ['vampire', 'waygate', 'portal', 'gothic', 'victorian_gothic', 'archway', 'fantasy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'crimson_obsidian', options: ['crimson_obsidian', 'moonlit_amethyst', 'ashen_gold'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        archHeight: { type: 'number', group: 'proportion', default: 4.8, min: 4.0, max: 5.6, step: 0.4 },
        hasBatSpiresAndBraziers: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Crimson Obsidian Gate', values: { colorway: 'crimson_obsidian', accentColor: '', archHeight: 4.8, hasBatSpiresAndBraziers: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Crypt Arch', values: { colorway: 'ashen_gold', accentColor: '', archHeight: 4.0, hasBatSpiresAndBraziers: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Grand Blood Cathedral Gate', values: { colorway: 'crimson_obsidian', accentColor: '', archHeight: 5.6, hasBatSpiresAndBraziers: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Blood Moon Active Portal', values: { colorway: 'moonlit_amethyst', accentColor: '#FF3B6B', archHeight: 5.2, hasBatSpiresAndBraziers: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Weathered Ruin Portal', values: { colorway: 'moonlit_amethyst', accentColor: '#00E5FF', archHeight: 4.8, hasBatSpiresAndBraziers: false, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['vampire_crypt_mausoleum', 'gothic_iron_brazier', 'blood_moon_obelisk', 'vampire_lord_statue'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, rand,
        inferWorldTerrainRoleProfile, makeMat, makeMesh, makeGroup,
        makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeLatheProfile,
        makeImplicitBlob, makeFaceted, makeStrutBetween, makeShockwaveRingGeo,
        makeVfxAlphaGradient, makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        placeOnPlinth, bakeConvexEdgeHighlight, registerStyleUpdater, registerMaterialEffect,
        mountPivotAtLocal, markNamedPart, addSocket, addCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['crimson_obsidian', 'moonlit_amethyst', 'ashen_gold'], 'crimson_obsidian');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const archHeight = clamp(options.archHeight, 4.0, 5.6, 4.8);
    const hasBatSpiresAndBraziers = options.hasBatSpiresAndBraziers !== undefined ? Boolean(options.hasBatSpiresAndBraziers) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, archHeight, hasBatSpiresAndBraziers, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        crimson_obsidian: { stone: '#363844', trim: '#535666', iron: '#262830', brass: '#C89646', crystal: '#B81D38', glow: '#FF3B6B' },
        moonlit_amethyst: { stone: '#3D3B4F', trim: '#625E7A', iron: '#242430', brass: '#B8C4D0', crystal: '#7C3AED', glow: '#C04DFF' },
        ashen_gold: { stone: '#686A73', trim: '#8A8C96', iron: '#343740', brass: '#D4A24C', crystal: '#C93B4B', glow: '#FF6B4A' }
    };
    const pal = PALETTES[colorway] || PALETTES.crimson_obsidian;
    const glowHex = resolveHex(accentColor, pal.glow);

    const plinthH = 0.28 * S;
    const tier2H = 0.22 * S;
    const deckY = plinthH + tier2H - 0.02 * S;
    const pillarH = archHeight * 0.62 * S;
    const archRise = archHeight * 0.42 * S;
    const gateSpanX = 2.65 * S;
    const archTopY = deckY + pillarH + archRise;
    const spireH = 1.28 * S;

    const L = strictLayout({
        S,
        plinthW: 5.5 * S, plinthH, plinthD: 4.2 * S,
        tier2W: 4.55 * S, tier2H, tier2D: 3.15 * S,
        deckY,
        pillarW: 0.96 * S, pillarD: 1.08 * S, pillarH,
        pillarX: gateSpanX * 0.5 + 0.46 * S,
        gateSpanX, archRise, archDepth: 0.78 * S,
        archSpringY: deckY + pillarH - 0.14 * S,
        archTopY,
        portalCenterY: deckY + (pillarH + archRise * 0.55) * 0.5,
        spireH,
        spireTopY: archTopY + spireH,
        rPortal: Math.min(gateSpanX * 0.44, pillarH * 0.46),
        hasBatSpiresAndBraziers
    });

    const matStone = makeMat('mat_wg_stone', 'stone_mineral', {
        color: pal.stone, roughness: roleProfile.roughnessLadder.primary || 0.88, metalness: 0.03,
        microKind: 'stone', weathering: 'subtle'
    });
    const matTrimStone = makeMat('mat_wg_trim_stone', 'secondary_trim', {
        color: pal.trim, roughness: 0.82, metalness: 0.04, microKind: 'stone'
    });
    const matIron = makeMat('mat_wg_iron', 'metal_hardware', {
        color: pal.iron, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88, microKind: 'metal'
    });
    const matBrass = makeMat('mat_wg_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.90
    });
    const matCrystal = makeMat('mat_wg_crystal', 'glass_clear', {
        color: pal.crystal, roughness: 0.12, metalness: 0.18,
        emissive: glowHex, emissiveIntensity: nightMode ? 0.55 : 0.14,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.14, nightEmissive: glowHex, nightEmissiveIntensity: 0.55, nightUseAccent: true
    });
    const matGlow = makeMat('mat_wg_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.06,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.60 : 0.36,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.36, nightEmissive: glowHex, nightEmissiveIntensity: 1.60, nightUseAccent: true
    });

    const vortexAlphaTex = makeVfxAlphaGradient('rune_ring', {
        size: 256, wrap: 'clamp', steps: 6, colorRamp: ['#240618', pal.crystal, glowHex, '#FFE4EE']
    });
    const matVortex = makeMat('mat_wg_vortex', 'emissive_core', {
        color: glowHex, map: vortexAlphaTex, alphaTest: 0.35, side: THREE.DoubleSide,
        roughness: 0.16, metalness: 0.04,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.40,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.40, nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });
    registerMaterialEffect(matVortex, { pulseHz: 0.65, pulseAmpRange: [0.85, 1.20] });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.crimson_obsidian;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_wg_stone) matByName.mat_wg_stone.color.set(p.stone);
        if (matByName.mat_wg_trim_stone) matByName.mat_wg_trim_stone.color.set(p.trim);
        if (matByName.mat_wg_iron) matByName.mat_wg_iron.color.set(p.iron);
        if (matByName.mat_wg_brass) matByName.mat_wg_brass.color.set(p.brass);
        if (matByName.mat_wg_crystal) {
            matByName.mat_wg_crystal.color.set(p.crystal);
            setDayEmissive(matByName.mat_wg_crystal, g, 0.14);
            setNightEmissive(matByName.mat_wg_crystal, g, 0.55);
        }
        if (matByName.mat_wg_glow) {
            matByName.mat_wg_glow.color.set(g);
            setDayEmissive(matByName.mat_wg_glow, g, 0.36);
            setNightEmissive(matByName.mat_wg_glow, g, 1.60);
        }
        if (matByName.mat_wg_vortex) {
            matByName.mat_wg_vortex.color.set(g);
            setDayEmissive(matByName.mat_wg_vortex, g, 0.40);
            setNightEmissive(matByName.mat_wg_vortex, g, 1.45);
        }
    });

    // 1. Stepped Gothic Diorama Plinth & Approach Steps
    const plinth = markNamedPart(makeMesh('waygate_plinth_base', makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.08 * S, 2, 2.45), matStone));
    plinth.position.set(0, L.plinthH * 0.5, 0);
    animGroup.add(plinth);

    const tier2 = markNamedPart(makeMesh('waygate_plinth_tier2', makeRoundedBox(L.tier2W, L.tier2H, L.tier2D, 0.06 * S, 2, 2.5, 0.96), matTrimStone));
    tier2.position.set(0, L.plinthH + L.tier2H * 0.5 - 0.02 * S, 0);
    animGroup.add(tier2);

    const step1 = makeMesh('waygate_front_step_1', makeRoundedBox(2.55 * S, 0.14 * S, 0.56 * S, 0.03 * S, 2, 2.5), matTrimStone);
    step1.position.set(0, L.plinthH + 0.05 * S, L.tier2D * 0.5 + 0.20 * S);
    const step2 = makeMesh('waygate_front_step_2', makeRoundedBox(2.22 * S, 0.12 * S, 0.34 * S, 0.03 * S, 2, 2.5), matStone);
    step2.position.set(0, L.plinthH + 0.15 * S, L.tier2D * 0.5 + 0.05 * S);
    const rearStep = makeMesh('waygate_rear_step', makeRoundedBox(2.36 * S, 0.14 * S, 0.46 * S, 0.03 * S, 2, 2.5), matTrimStone);
    rearStep.position.set(0, L.plinthH + 0.05 * S, -(L.tier2D * 0.5 + 0.16 * S));
    animGroup.add(step1, step2, rearStep);

    const rRitual = 1.05 * S;
    const ritualDiscGeo = makeLatheProfile([[0, 0], [rRitual, 0], [rRitual, 0.05 * S], [rRitual * 0.94, 0.07 * S], [0, 0.07 * S]], 24);
    const ritualDisc = markNamedPart(makeMesh('waygate_ritual_medallion', ritualDiscGeo, matIron));
    ritualDisc.position.set(0, L.deckY - 0.01 * S, 0);
    animGroup.add(ritualDisc);
    ritualDiscGeo.dispose();

    const matRitualDecal = makeCanvasDecal('mat_wg_ritual_sigil', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#1C1B24';
        ctx2d.fillRect(0, 0, w, h);
        const cx = w * 0.5, cy = h * 0.5;
        ctx2d.strokeStyle = pal.brass;
        ctx2d.lineWidth = 14;
        ctx2d.beginPath(); ctx2d.arc(cx, cy, w * 0.44, 0, Math.PI * 2); ctx2d.stroke();
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 10;
        ctx2d.beginPath(); ctx2d.arc(cx, cy, w * 0.34, 0, Math.PI * 2); ctx2d.stroke();
        ctx2d.beginPath();
        for (let i = 0; i < 6; i++) {
            const a = (i / 6) * Math.PI * 2 - Math.PI * 0.5;
            const r = w * 0.34;
            const px = cx + Math.cos(a) * r, py = cy + Math.sin(a) * r;
            if (i === 0) ctx2d.moveTo(px, py); else ctx2d.lineTo(px, py);
        }
        ctx2d.closePath(); ctx2d.stroke();
        ctx2d.fillStyle = glowHex;
        ctx2d.beginPath(); ctx2d.arc(cx, cy, w * 0.11, 0, Math.PI * 2); ctx2d.fill();
        ctx2d.fillStyle = '#1C1B24';
        ctx2d.beginPath(); ctx2d.arc(cx + w * 0.04, cy - h * 0.02, w * 0.09, 0, Math.PI * 2); ctx2d.fill();
    }, { width: 512, height: 512, clipCircle: true, dayEmissive: glowHex, dayEmissiveIntensity: 0.28, nightEmissive: glowHex, nightEmissiveIntensity: 1.35, nightUseAccent: true });
    mountSurfaceDecal('waygate_ritual_decal', ritualDisc, matRitualDecal, [rRitual * 1.72, rRitual * 1.72], {
        face: '+y', shape: 'circle', surfaceOffset: 0.008 * S, parent: animGroup
    });

    // 2. Twin Tapered Gothic Gate Pillars, Buttresses & Recessed Crystal Niches
    const pillarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.pillarW, L.pillarH, L.pillarD, 0.07 * S, 2, 2.45, 0.90));
    const pilBaseGeo = makeRoundedBox(L.pillarW + 0.20 * S, 0.36 * S, L.pillarD + 0.20 * S, 0.05 * S, 2, 2.5, 0.92);
    const pilCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.pillarW + 0.16 * S, 0.28 * S, L.pillarD + 0.16 * S, 0.04 * S, 2, 2.5, 1.10));
    const pilBandGeo = makeRoundedBox(L.pillarW * 0.98, 0.15 * S, L.pillarD * 0.98, 0.03 * S, 1, 2.5);
    const buttressGeo = makeRoundedBox(0.46 * S, L.pillarH * 0.62, 0.72 * S, 0.05 * S, 2, 2.45, 0.74);
    const rearButtGeo = makeRoundedBox(0.56 * S, L.pillarH * 0.56, 0.44 * S, 0.05 * S, 2, 2.45, 0.76);
    const nicheGeo = makeRecessedPanel(0.46 * S, 1.05 * S, 0.18 * S, 0.07 * S, 0.11 * S, 0.018 * S);
    const gemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.14 * S, 0)));
    gemGeo.scale(0.82, 2.15, 0.68);

    const nicheY = L.deckY + L.pillarH * 0.52;
    const nicheBotFrac = (nicheY - 0.525 * S - L.deckY) / L.pillarH;
    const zWallAtNiche = L.pillarD * 0.5 * (1 - 0.10 * nicheBotFrac);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const px = sgn * L.pillarX;

        const pil = markNamedPart(makeMesh(`waygate_pillar_${tag}`, pillarGeo, matStone));
        pil.position.set(px, L.deckY + L.pillarH * 0.5, 0);
        animGroup.add(pil);

        const pBase = makeMesh(`waygate_pillar_base_${tag}`, pilBaseGeo, matTrimStone);
        pBase.position.set(px, L.deckY + 0.18 * S, 0);
        const pCap = makeMesh(`waygate_pillar_capital_${tag}`, pilCapGeo, matTrimStone);
        pCap.position.set(px, L.deckY + L.pillarH - 0.08 * S, 0);
        const pBand = makeMesh(`waygate_pillar_band_${tag}`, pilBandGeo, matIron);
        pBand.position.set(px, L.deckY + L.pillarH * 0.34, 0);
        animGroup.add(pBase, pCap, pBand);

        const butt = makeMesh(`waygate_side_buttress_${tag}`, buttressGeo, matTrimStone);
        butt.position.set(px + sgn * (L.pillarW * 0.56), L.deckY + L.pillarH * 0.31, 0);
        const rButt = makeMesh(`waygate_rear_buttress_${tag}`, rearButtGeo, matTrimStone);
        rButt.position.set(px, L.deckY + L.pillarH * 0.28, -(L.pillarD * 0.52));
        animGroup.add(butt, rButt);

        for (const sz of [1, -1]) {
            const faceTag = sz > 0 ? 'f' : 'b';
            const niche = makeMesh(`waygate_niche_${tag}_${faceTag}`, nicheGeo, matIron);
            niche.position.set(px, nicheY, sz * (zWallAtNiche + 0.045 * S));
            if (sz < 0) niche.rotation.y = Math.PI;
            const gem = makeMesh(`waygate_niche_crystal_${tag}_${faceTag}`, gemGeo, matCrystal, false);
            gem.position.set(px, nicheY, sz * (zWallAtNiche + 0.065 * S));
            animGroup.add(niche, gem);
        }
    }
    pillarGeo.dispose(); pilBaseGeo.dispose(); pilCapGeo.dispose(); pilBandGeo.dispose();
    buttressGeo.dispose(); rearButtGeo.dispose(); nicheGeo.dispose(); gemGeo.dispose();

    // 3. Pointed Gothic Ogive Archway, Iron Molding & Keystone Crest
    const buildOgivePts = (halfW, riseH, baseDrop, samples) => {
        const pts = [];
        pts.push([-halfW, -baseDrop]);
        for (let i = 0; i <= samples; i++) {
            const t = i / samples;
            const x = -halfW * Math.pow(1 - t, 1.08);
            const y = riseH * Math.sin(t * Math.PI * 0.5) * (1 + 0.14 * t);
            pts.push([x, Math.min(y, riseH)]);
        }
        for (let i = 1; i <= samples; i++) {
            const t = i / samples;
            const x = halfW * Math.pow(t, 1.08);
            const y = riseH * Math.cos(t * Math.PI * 0.5) * (1 + 0.14 * (1 - t));
            pts.push([x, Math.min(y, riseH)]);
        }
        pts.push([halfW, -baseDrop]);
        return pts;
    };

    const outerHalfW = L.pillarX + L.pillarW * 0.34;
    const innerHalfW = L.gateSpanX * 0.5;
    const outerArchPts = buildOgivePts(outerHalfW, L.archRise + 0.28 * S, 0.14 * S, 10);
    const innerHolePts = buildOgivePts(innerHalfW, L.archRise - 0.16 * S, 0.18 * S, 10).reverse();

    const archGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(outerArchPts, L.archDepth, 0.06 * S, {
        axis: 'z', cornerRadius: 0.03 * S, bevelSegments: 2, holes: [innerHolePts]
    }));
    const archMesh = markNamedPart(makeMesh('waygate_ogive_arch', archGeo, matStone));
    archMesh.position.set(0, L.archSpringY, 0);
    animGroup.add(archMesh);
    archGeo.dispose();

    const trimOuterPts = buildOgivePts(innerHalfW + 0.22 * S, L.archRise + 0.06 * S, 0.12 * S, 10);
    const trimHolePts = buildOgivePts(innerHalfW - 0.02 * S, L.archRise - 0.18 * S, 0.16 * S, 10).reverse();
    const trimArchGeo = makeBeveledExtrude(trimOuterPts, L.archDepth + 0.12 * S, 0.035 * S, {
        axis: 'z', cornerRadius: 0.02 * S, bevelSegments: 2, holes: [trimHolePts]
    });
    const trimArch = markNamedPart(makeMesh('waygate_inner_iron_arch', trimArchGeo, matIron));
    trimArch.position.set(0, L.archSpringY, 0);
    animGroup.add(trimArch);
    trimArchGeo.dispose();

    const keystone = markNamedPart(makeMesh('waygate_keystone_crest', bakeConvexEdgeHighlight(makeRoundedBox(0.76 * S, 0.84 * S, L.archDepth + 0.26 * S, 0.05 * S, 2, 2.45, 1.16)), matTrimStone));
    keystone.position.set(0, L.archTopY - 0.06 * S, 0);
    animGroup.add(keystone);

    const matHeraldry = makeCanvasDecal('mat_wg_heraldry', (ctx2d, w, h) => {
        drawCivilizationMotif(ctx2d, w, h, 'medieval_heraldry', { bgColor: '#221E2B', primaryColor: pal.brass, accentColor: glowHex });
        ctx2d.fillStyle = glowHex;
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.5, h * 0.28);
        ctx2d.lineTo(w * 0.62, h * 0.50);
        ctx2d.lineTo(w * 0.5, h * 0.72);
        ctx2d.lineTo(w * 0.38, h * 0.50);
        ctx2d.closePath();
        ctx2d.fill();
    }, { width: 512, height: 512, roughness: 0.34, metalness: 0.22 });
    mountSurfaceDecal('waygate_crest_front', keystone, matHeraldry, [0.48 * S, 0.52 * S], { face: '+z', surfaceOffset: 0.014 * S, parent: animGroup });
    mountSurfaceDecal('waygate_crest_back', keystone, matHeraldry, [0.48 * S, 0.52 * S], { face: '-z', surfaceOffset: 0.014 * S, parent: animGroup });

    const spirePts = [
        [0, 0], [0.30 * S, 0], [0.28 * S, 0.14 * S], [0.18 * S, 0.32 * S],
        [0.24 * S, 0.42 * S], [0.13 * S, 0.76 * S], [0.04 * S, L.spireH - 0.12 * S], [0, L.spireH]
    ];
    const spireGeo = makeLatheProfile(spirePts, 10);
    const crownSpire = markNamedPart(makeMesh('waygate_crown_spire', spireGeo, matIron));
    crownSpire.position.set(0, L.archTopY + 0.30 * S, 0);
    animGroup.add(crownSpire);
    spireGeo.dispose();

    const rOrb = 0.20 * S;
    const crownOrb = markNamedPart(makeMesh('waygate_blood_moon_orb', makeFaceted(new THREE.OctahedronGeometry(rOrb, 1)), matGlow, false));
    crownOrb.position.set(0, L.archTopY + 0.74 * S, 0);
    animGroup.add(crownOrb);

    const haloRingGeo = new THREE.TorusGeometry(rOrb * 1.48, 0.032 * S, 8, 20);
    const crownHalo = makeMesh('waygate_crown_halo', haloRingGeo, matBrass);
    crownHalo.position.set(0, L.archTopY + 0.74 * S, 0);
    animGroup.add(crownHalo);
    haloRingGeo.dispose();

    // 4. Rotary Portal Energy Core (`beacon_core` standard static_diorama node)
    const beaconCore = mountPivotAtLocal('beacon_core', animGroup, [0, L.portalCenterY, 0], {
        role: 'energy_core', kind: 'rigid_pivot', order: 'XYZ', axes: ['z'],
        limitsDeg: { z: [-360, 360] },
        idleMotion: { spinRpm: 10, spinAxis: 'z', bobAmpMeters: 0.025, bobHz: 0.6 }
    });
    markNamedPart(beaconCore);

    const vortexGeo = new THREE.CircleGeometry(L.rPortal * 0.96, 24);
    const vortexMesh = makeMesh('waygate_portal_vortex', vortexGeo, matVortex, false);
    vortexMesh.userData.allowFloat = true;
    beaconCore.add(vortexMesh);
    vortexGeo.dispose();

    const runeRingGeo = makeShockwaveRingGeo(L.rPortal * 0.74, L.rPortal * 0.92, 0.06 * S, {
        radialSeg: 24, ringSeg: 4, waveCount: 6, waveAmp: 0.04 * S, vfxFadeEnds: false
    });
    runeRingGeo.rotateX(Math.PI * 0.5);
    const runeRing = makeMesh('waygate_portal_rune_ring', runeRingGeo, matGlow, false);
    runeRing.userData.allowFloat = true;
    beaconCore.add(runeRing);
    runeRingGeo.dispose();

    const sigilShardGeo = makeFaceted(new THREE.OctahedronGeometry(0.11 * S, 0));
    sigilShardGeo.scale(0.65, 1.85, 0.65);
    for (let i = 0; i < 4; i++) {
        const ang = (i / 4) * Math.PI * 2 + Math.PI * 0.25;
        const shard = makeMesh(`waygate_portal_shard_${i + 1}`, sigilShardGeo, matBrass, false);
        shard.position.set(Math.cos(ang) * L.rPortal * 0.84, Math.sin(ang) * L.rPortal * 0.84, 0);
        shard.rotation.z = ang - Math.PI * 0.5;
        shard.userData.allowFloat = true;
        beaconCore.add(shard);
    }
    sigilShardGeo.dispose();

    // 5. Hero Asymmetry: Left Gothic Lantern Post + Right Obsidian Crystal Outcrop
    const lanternGroup = makeGroup('waygate_asymmetric_lantern_post');
    const postH = 2.15 * S;
    const lPost = makeMesh('lantern_post_shaft', makeRoundedBox(0.16 * S, postH, 0.16 * S, 0.03 * S, 1, 2.5, 0.84), matIron);
    lPost.position.set(0, postH * 0.5, 0);
    const lBase = makeMesh('lantern_post_base', makeRoundedBox(0.34 * S, 0.24 * S, 0.34 * S, 0.04 * S, 1, 2.5, 0.82), matTrimStone);
    lBase.position.set(0, 0.12 * S, 0);
    lanternGroup.add(lPost, lBase);
    makeStrutBetween('lantern_bracket_arm', [0, postH - 0.12 * S, 0], [-0.46 * S, postH - 0.04 * S, 0.18 * S], 0.028 * S, matIron, { parent: lanternGroup, embed: 0.025 * S });
    makeStrutBetween('lantern_bracket_brace', [0, postH - 0.46 * S, 0], [-0.34 * S, postH - 0.08 * S, 0.12 * S], 0.020 * S, matIron, { parent: lanternGroup, embed: 0.025 * S });
    makeStrutBetween('lantern_chain', [-0.46 * S, postH - 0.04 * S, 0.18 * S], [-0.46 * S, postH - 0.34 * S, 0.18 * S], 0.014 * S, matBrass, { parent: lanternGroup, embed: 0.02 * S });
    const lCap = makeMesh('lantern_cap', makeLatheProfile([[0, 0], [0.18 * S, 0], [0.10 * S, 0.16 * S], [0, 0.22 * S]], 6), matIron);
    lCap.position.set(-0.46 * S, postH - 0.44 * S, 0.18 * S);
    const lGlass = makeMesh('lantern_glow_core', makeRoundedBox(0.20 * S, 0.28 * S, 0.20 * S, 0.04 * S, 1, 2.4), matGlow, false);
    lGlass.position.set(-0.46 * S, postH - 0.56 * S, 0.18 * S);
    const lBot = makeMesh('lantern_bottom', makeRoundedBox(0.24 * S, 0.07 * S, 0.24 * S, 0.02 * S, 1, 2.5), matIron);
    lBot.position.set(-0.46 * S, postH - 0.72 * S, 0.18 * S);
    lanternGroup.add(lCap, lGlass, lBot);
    placeOnPlinth(lanternGroup, plinth, { xRatio: 0.78, zRatio: 0.68, margin: 0.26 * S, embed: 0.02 * S });
    markNamedPart(lanternGroup);
    animGroup.add(lanternGroup);

    const outcropGeo = makeFaceted(makeImplicitBlob([
        { pos: [0, 0.22 * S, 0], r: 0.32 * S },
        { pos: [-0.18 * S, 0.14 * S, 0.12 * S], r: 0.24 * S },
        { pos: [0.16 * S, 0.16 * S, -0.10 * S], r: 0.22 * S }
    ], { resolution: 14, blend: 0.12 * S, noiseAmp: 0.025 * S }));
    const outcrop = markNamedPart(makeMesh('waygate_obsidian_outcrop', outcropGeo, matStone));
    outcrop.position.set(-(L.pillarX + L.pillarW * 0.62), L.plinthH + 0.06 * S, 0.46 * S);
    animGroup.add(outcrop);
    outcropGeo.dispose();

    const shardClusterGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.ConeGeometry(0.14 * S, 0.78 * S, 5)));
    for (const [ci, dx, dz, rx, rz, sc] of [
        [1, -0.04 * S, 0.06 * S, 0.18, 0.24, 1.0],
        [2, 0.14 * S, -0.04 * S, -0.16, -0.28, 0.78],
        [3, -0.16 * S, -0.08 * S, 0.10, 0.36, 0.64]
    ]) {
        const sh = makeMesh(`waygate_outcrop_crystal_${ci}`, shardClusterGeo, matCrystal, false);
        sh.position.set(outcrop.position.x + dx, L.plinthH + 0.34 * S * sc, outcrop.position.z + dz);
        sh.rotation.set(rx + (rand() - 0.5) * 0.06, ci * 1.1, rz);
        sh.scale.setScalar(sc);
        animGroup.add(sh);
    }
    shardClusterGeo.dispose();

    // 6. Optional Structure Toggle: Bat-Wing Arch Spires, Twin Plinth Braziers & Iron Chains
    if (L.hasBatSpiresAndBraziers) {
        const batPts = [
            [0, 0], [0.24 * S, 0.08 * S], [0.58 * S, 0.68 * S], [0.88 * S, 1.24 * S],
            [0.64 * S, 1.02 * S], [0.52 * S, 0.68 * S], [0.34 * S, 0.82 * S],
            [0.24 * S, 0.44 * S], [0.06 * S, 0.52 * S], [-0.08 * S, 0.18 * S]
        ];
        const batGeoL = bakeConvexEdgeHighlight(makeBeveledExtrude(batPts, 0.14 * S, 0.025 * S, { axis: 'z', cornerRadius: 0.015 * S }));
        const batPtsR = batPts.map(([x, y]) => [-x, y]).reverse();
        const batGeoR = bakeConvexEdgeHighlight(makeBeveledExtrude(batPtsR, 0.14 * S, 0.025 * S, { axis: 'z', cornerRadius: 0.015 * S }));

        const wingL = markNamedPart(makeMesh('waygate_bat_wing_spire_l', batGeoL, matIron));
        wingL.position.set(L.pillarX + 0.08 * S, L.deckY + L.pillarH - 0.04 * S, 0);
        const wingR = markNamedPart(makeMesh('waygate_bat_wing_spire_r', batGeoR, matIron));
        wingR.position.set(-(L.pillarX + 0.08 * S), L.deckY + L.pillarH - 0.04 * S, 0);
        animGroup.add(wingL, wingR);
        batGeoL.dispose(); batGeoR.dispose();

        const pinGeo = makeLatheProfile([
            [0, 0], [0.22 * S, 0], [0.20 * S, 0.18 * S], [0.12 * S, 0.56 * S], [0.03 * S, 0.96 * S], [0, 1.05 * S]
        ], 8);
        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const pin = makeMesh(`waygate_pinnacle_${tag}`, pinGeo, matTrimStone);
            pin.position.set(sgn * (L.pillarX - 0.08 * S), L.deckY + L.pillarH + 0.02 * S, 0);
            animGroup.add(pin);
            makeStrutBetween(`waygate_buttress_chain_${tag}`,
                [sgn * (L.pillarX + L.pillarW * 0.56), L.deckY + L.pillarH * 0.58, 0],
                [sgn * (L.pillarX + L.pillarW * 0.36), L.deckY + L.pillarH * 0.86, 0],
                0.024 * S, matBrass, { parent: animGroup, embed: 0.03 * S }
            );
        }
        pinGeo.dispose();

        const bowlGeo = makeLatheProfile([
            [0, 0], [0.18 * S, 0], [0.26 * S, 0.10 * S], [0.34 * S, 0.28 * S],
            [0.30 * S, 0.30 * S], [0.20 * S, 0.14 * S], [0, 0.12 * S]
        ], 10);
        const emberGeo = makeFaceted(new THREE.DodecahedronGeometry(0.18 * S, 0));
        emberGeo.scale(1.15, 0.72, 1.15);

        for (const [tag, xRatio] of [['l', 0.62], ['r', -0.62]]) {
            const brazier = makeGroup(`waygate_brazier_${tag}`);
            const ped = makeMesh(`brazier_pedestal_${tag}`, makeRoundedBox(0.46 * S, 0.58 * S, 0.46 * S, 0.04 * S, 1, 2.5, 0.86), matStone);
            ped.position.set(0, 0.29 * S, 0);
            const bowl = makeMesh(`brazier_bowl_${tag}`, bowlGeo, matIron);
            bowl.position.set(0, 0.56 * S, 0);
            const ember = makeMesh(`brazier_ember_${tag}`, emberGeo, matGlow, false);
            ember.position.set(0, 0.78 * S, 0);
            brazier.add(ped, bowl, ember);
            placeOnPlinth(brazier, plinth, { xRatio, zRatio: 0.74, margin: 0.28 * S, embed: 0.02 * S });
            markNamedPart(brazier);
            animGroup.add(brazier);
        }
        bowlGeo.dispose(); emberGeo.dispose();
    }

    // 7. Standard Sockets & Walkable Portal Colliders
    addSocket('front_entry', animGroup, [0, L.deckY, L.plinthD * 0.5 + 0.15 * S], [0, 0, 0], { accepts: ['character_npc', 'character_rider'] });
    addSocket('roof_mount', animGroup, [0, L.spireTopY + 0.08 * S, 0], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('portal_core', beaconCore, [0, 0, 0], [0, 0, 0], { accepts: ['vfx_status', 'vfx_impact'] });

    addCollider({
        name: 'col_waygate_plinth', type: 'box', parentNode: animGroup,
        center: [0, L.deckY * 0.5, 0], halfExtents: [L.plinthW * 0.5, L.deckY * 0.5, L.plinthD * 0.5], layer: 'architecture'
    });
    addCollider({
        name: 'col_waygate_pillar_l', type: 'box', parentNode: animGroup,
        center: [L.pillarX, L.deckY + L.pillarH * 0.5, 0], halfExtents: [L.pillarW * 0.65, L.pillarH * 0.5, L.pillarD * 0.6], layer: 'architecture'
    });
    addCollider({
        name: 'col_waygate_pillar_r', type: 'box', parentNode: animGroup,
        center: [-L.pillarX, L.deckY + L.pillarH * 0.5, 0], halfExtents: [L.pillarW * 0.65, L.pillarH * 0.5, L.pillarD * 0.6], layer: 'architecture'
    });
    addCollider({
        name: 'col_waygate_arch_crown', type: 'box', parentNode: animGroup,
        center: [0, L.archTopY + 0.15 * S, 0], halfExtents: [L.pillarX + L.pillarW * 0.4, 0.55 * S, L.archDepth * 0.6], layer: 'architecture'
    });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}