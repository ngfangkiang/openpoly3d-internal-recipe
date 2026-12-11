// Asset: royal_gem_ring | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Blueprint: Vinyl-chibi stylized RPG relic ring with faceted crown gem, filigree shoulders, and optional velvet display cushion.
export const meta = {
    id: 'royal_gem_ring',
    name: 'Royal Gem Ring',
    pack: 'loot_pack',
    archetype: 'loot_pickup',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.26, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['collectible_pickup', 'equipable_ring', 'arcane_relic'],
    sceneTags: ['ring', 'gem', 'jewelry', 'loot', 'pickup', 'relic', 'fantasy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
    parameters: {
        rarity: { type: 'select', group: 'style', default: 'legendary', options: ['rare', 'epic', 'legendary'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        gemCut: { type: 'select', group: 'structure', default: 'crown_solitaire', options: ['crown_solitaire', 'royal_halo', 'signet_cabochon'] },
        bandWidth: { type: 'number', group: 'proportion', default: 1.0, min: 0.75, max: 1.35, step: 0.1 },
        hasDisplayCushion: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Royal Ruby Solitaire',
            values: { rarity: 'legendary', accentColor: '', gemCut: 'crown_solitaire', bandWidth: 1.0, hasDisplayCushion: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Sapphire Signet Ring',
            values: { rarity: 'rare', accentColor: '', gemCut: 'signet_cabochon', bandWidth: 0.75, hasDisplayCushion: false, nightMode: false, scale: 0.8 }
        },
        grand_max: {
            label: 'Sovereign Sunburst Halo',
            values: { rarity: 'legendary', accentColor: '#FF9E2C', gemCut: 'royal_halo', bandWidth: 1.3, hasDisplayCushion: true, nightMode: false, scale: 1.22 }
        },
        night_or_state: {
            label: 'Luminous Astral Ring',
            values: { rarity: 'epic', accentColor: '#00E5FF', gemCut: 'royal_halo', bandWidth: 1.05, hasDisplayCushion: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Loose Amethyst Band',
            values: { rarity: 'epic', accentColor: '#FF3B6B', gemCut: 'crown_solitaire', bandWidth: 1.15, hasDisplayCushion: false, nightMode: false, scale: 1.05 }
        }
    },
    relatedAssets: ['golden_elixir_flask', 'stylized_treasure_chest', 'golden_aegis_greatsword', 'golden_arcane_vortex_rune'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferPropVfxRoleProfile,
        makeMat, makeMesh, makeGroup, mountPivotAtLocal,
        makeLatheProfile, makeTaperedTube, makeRoundedBox, makeFaceted,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const rarity = pick(options.rarity, ['rare', 'epic', 'legendary'], 'legendary');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const gemCut = pick(options.gemCut, ['crown_solitaire', 'royal_halo', 'signet_cabochon'], 'crown_solitaire');
    const bandWidth = clamp(options.bandWidth, 0.75, 1.35, 1.0);
    const hasDisplayCushion = options.hasDisplayCushion !== undefined ? Boolean(options.hasDisplayCushion) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.25, 1.0);

    setAppliedOptions({ rarity, accentColor, gemCut, bandWidth, hasDisplayCushion, nightMode, scale: S });

    const roleProfile = inferPropVfxRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags,
        rarity
    });

    const PALETTES = {
        rare: { gem: '#2F81F7', accentGem: '#8FD3F4', metal: '#B8C4D0', trim: '#8A96A8', velvet: '#244A7C', inlay: '#2C3748', plinth: '#5C4028' },
        epic: { gem: '#A371F7', accentGem: '#E0B0FF', metal: '#D4A24C', trim: '#B88438', velvet: '#52296B', inlay: '#3A284C', plinth: '#5A3A22' },
        legendary: { gem: '#E62E5C', accentGem: '#FFD27D', metal: '#E4B44C', trim: '#C88D32', velvet: '#7D1E2E', inlay: '#4A1F2B', plinth: '#4D2F1C' }
    };
    const pal = PALETTES[rarity] || PALETTES.legendary;
    const gemHex = resolveHex(accentColor, pal.gem);

    const plinthH = 0.044 * S;
    const cushionH = 0.068 * S;
    const cushionTopY = plinthH + cushionH - 0.006 * S;
    const rRing = 0.132 * S;
    const rTubeBot = 0.019 * S;
    const rTubeTop = 0.029 * S;
    const bandAspect = clamp(bandWidth * 1.32, 0.98, 1.82, 1.32);
    const ringCenterY = hasDisplayCushion ? (cushionTopY - 0.022 * S + rRing + rTubeBot) : (rRing + rTubeBot);
    const crownLocalY = rRing + rTubeTop * 0.78 + 0.036 * S;

    const L = strictLayout({
        S,
        plinthW: 0.34 * S,
        plinthD: 0.34 * S,
        plinthH,
        cushionW: 0.27 * S,
        cushionD: 0.27 * S,
        cushionH,
        cushionTopY,
        rRing,
        rTubeBot,
        rTubeTop,
        bandAspect,
        bandHalfZ: rTubeTop * bandAspect * 0.92,
        ringCenterY,
        crownLocalY,
        rGalleryBot: 0.042 * S * clamp(bandWidth, 0.85, 1.2, 1.0),
        rGalleryTop: 0.064 * S,
        rGem: (gemCut === 'signet_cabochon' ? 0.056 : 0.062) * S,
        gemCrownH: (gemCut === 'signet_cabochon' ? 0.034 : 0.042) * S,
        gemPavH: 0.032 * S,
        rHalo: 0.088 * S
    });

    const matGold = makeMat('mat_ring_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.92, weathering: roleProfile.weatheringPreset
    });
    const matTrim = makeMat('mat_ring_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.34, metalness: 0.52, hdrMetalness: 0.86
    });
    const matInlay = makeMat('mat_ring_inlay', 'cloth_accent', {
        color: pal.inlay, roughness: 0.70, metalness: 0.04, microKind: 'leather'
    });
    const matGem = makeMat('mat_ring_gem', 'emissive_core', {
        color: gemHex, roughness: 0.10, metalness: 0.22, clearcoat: 1.0, clearcoatRoughness: 0.08,
        emissive: gemHex, emissiveIntensity: nightMode ? 1.38 : 0.26,
        dayEmissive: gemHex, dayEmissiveIntensity: 0.26, nightEmissive: gemHex, nightEmissiveIntensity: 1.38, nightUseAccent: true
    });
    const matAccentGem = makeMat('mat_ring_accent_gem', 'primary_surface', {
        color: pal.accentGem, roughness: 0.12, metalness: 0.18, clearcoat: 0.9, clearcoatRoughness: 0.10
    });
    const matVelvet = makeMat('mat_ring_velvet', 'cloth_accent', {
        color: pal.velvet, roughness: 0.88, metalness: 0.0, microKind: 'cloth_fold', aoMode: 'warm'
    });
    const matPlinth = makeMat('mat_ring_plinth', 'wood_natural', {
        color: pal.plinth, roughness: 0.72, metalness: 0.02, microKind: 'wood'
    });

    const matPlaqueDecal = makeCanvasDecal('mat_ring_crest_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        const cx = w * 0.5, cy = h * 0.5, rad = w * 0.44;
        ctx.fillStyle = '#2B1B12';
        ctx.beginPath();
        ctx.arc(cx, cy, rad, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#E4B44C';
        ctx.lineWidth = w * 0.05;
        ctx.stroke();
        ctx.fillStyle = '#F7D782';
        ctx.beginPath();
        ctx.moveTo(cx, cy - rad * 0.56);
        ctx.lineTo(cx + rad * 0.40, cy);
        ctx.lineTo(cx, cy + rad * 0.56);
        ctx.lineTo(cx - rad * 0.40, cy);
        ctx.closePath();
        ctx.fill();
        ctx.fillStyle = '#2B1B12';
        ctx.font = `bold ${Math.round(w * 0.18)}px sans-serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('I', cx, cy + w * 0.01, w * 0.4);
    }, { size: 256, clipCircle: true, roughness: 0.34, metalness: 0.42 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.rarity] || PALETTES.legendary;
        const g = rHex(applied.accentColor, p.gem);
        if (matByName.mat_ring_metal) matByName.mat_ring_metal.color.set(p.metal);
        if (matByName.mat_ring_trim) matByName.mat_ring_trim.color.set(p.trim);
        if (matByName.mat_ring_inlay) matByName.mat_ring_inlay.color.set(p.inlay);
        if (matByName.mat_ring_accent_gem) matByName.mat_ring_accent_gem.color.set(p.accentGem);
        if (matByName.mat_ring_velvet) matByName.mat_ring_velvet.color.set(p.velvet);
        if (matByName.mat_ring_plinth) matByName.mat_ring_plinth.color.set(p.plinth);
        if (matByName.mat_ring_gem) {
            matByName.mat_ring_gem.color.set(g);
            setDayEmissive(matByName.mat_ring_gem, g, 0.26);
            setNightEmissive(matByName.mat_ring_gem, g, 1.38);
        }
    });

    if (hasDisplayCushion) {
        const plinthGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.012 * S, 2, 2.35, 0.94));
        const plinthMesh = markNamedPart(makeMesh('ring_display_plinth', plinthGeo, matPlinth));
        plinthMesh.position.set(0, L.plinthH * 0.5, 0);
        animGroup.add(plinthMesh);
        plinthGeo.dispose();

        const plinthTrimGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.plinthW * 0.92, 0.012 * S, L.plinthD * 0.92, 0.005 * S, 2, 2.4));
        const plinthTrim = makeMesh('ring_plinth_brass_trim', plinthTrimGeo, matTrim);
        plinthTrim.position.set(0, L.plinthH + 0.002 * S, 0);
        animGroup.add(plinthTrim);
        plinthTrimGeo.dispose();

        mountSurfaceDecal('ring_plinth_crest_decal', plinthMesh, matPlaqueDecal, [0.032 * S, 0.032 * S], {
            face: '+z', shape: 'circle', surfaceOffset: 0.0045, conformToSurface: 'auto', parent: animGroup
        });

        const cushionGeo = makeRoundedBox(L.cushionW, L.cushionH, L.cushionD, 0.032 * S, 3, 2.6, 0.92);
        const cushionMesh = markNamedPart(makeMesh('ring_velvet_cushion', cushionGeo, matVelvet));
        cushionMesh.position.set(0, L.plinthH + L.cushionH * 0.48, 0);
        animGroup.add(cushionMesh);
        cushionGeo.dispose();

        const slotRimGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.rRing * 1.15, 0.014 * S, L.bandHalfZ * 2.5, 0.005 * S, 2, 2.3));
        const slotRim = makeMesh('ring_cushion_slot_trim', slotRimGeo, matInlay);
        slotRim.position.set(0, L.cushionTopY - 0.003 * S, 0);
        animGroup.add(slotRim);
        slotRimGeo.dispose();

        const tasselGeo = new THREE.SphereGeometry(0.015 * S, 10, 8);
        for (const [ti, sx, sz] of [[1, 1, 1], [2, -1, 1], [3, 1, -1], [4, -1, -1]]) {
            const tassel = makeMesh(`ring_cushion_tassel_${ti}`, tasselGeo, matGold);
            tassel.position.set(sx * L.cushionW * 0.46, L.plinthH + L.cushionH * 0.34, sz * L.cushionD * 0.46);
            animGroup.add(tassel);
        }
        tasselGeo.dispose();
    }

    const ringHost = makeGroup('ring_body_group');
    ringHost.position.set(0, L.ringCenterY, 0);
    animGroup.add(ringHost);

    const bandPts = [];
    const bandRads = [];
    const segCount = 28;
    for (let i = 0; i < segCount; i++) {
        const theta = (i / segCount) * Math.PI * 2;
        const topFactor = Math.pow(0.5 + 0.5 * Math.sin(theta), 1.6);
        const rad = L.rTubeBot + (L.rTubeTop - L.rTubeBot) * topFactor;
        bandPts.push([Math.cos(theta) * L.rRing, Math.sin(theta) * L.rRing, 0]);
        bandRads.push(rad);
    }
    const bandGeo = bakeConvexEdgeHighlight(makeTaperedTube(bandPts, bandRads, 36, 12, {
        closed: true, profile: 'round', aspect: L.bandAspect, normalHint: [0, 0, 1]
    }));
    ringHost.add(markNamedPart(makeMesh('ring_band_main', bandGeo, matGold)));
    bandGeo.dispose();

    const footPadGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.016 * S, L.bandHalfZ * 1.42, 0.006 * S, 2, 2.3));
    const footPad = makeMesh('ring_bottom_foot_pad', footPadGeo, matTrim);
    footPad.position.set(0, -(L.rRing + L.rTubeBot * 0.62), 0);
    ringHost.add(footPad);
    footPadGeo.dispose();

    for (const [sideName, sz] of [['front', 1], ['back', -1]]) {
        const rimPts = [];
        const rimRads = [];
        for (let i = 0; i < 24; i++) {
            const theta = (i / 24) * Math.PI * 2;
            const topFactor = Math.pow(0.5 + 0.5 * Math.sin(theta), 1.6);
            const rLocal = L.rTubeBot + (L.rTubeTop - L.rTubeBot) * topFactor;
            const zEdge = sz * (rLocal * L.bandAspect * 0.88 + 0.004 * S);
            rimPts.push([Math.cos(theta) * (L.rRing + rLocal * 0.36), Math.sin(theta) * (L.rRing + rLocal * 0.36), zEdge]);
            rimRads.push(0.0055 * S);
        }
        const rimGeo = bakeConvexEdgeHighlight(makeTaperedTube(rimPts, rimRads, 28, 6, { closed: true, profile: 'round' }));
        ringHost.add(makeMesh(`ring_rim_fillet_${sideName}`, rimGeo, matTrim));
        rimGeo.dispose();
    }

    const studGeo = new THREE.SphereGeometry(0.0085 * S, 8, 6);
    for (const [sideTag, sx] of [['l', 1], ['r', -1]]) {
        const inlayPts = [];
        for (let k = 0; k <= 6; k++) {
            const ang = (0.14 + (k / 6) * 0.24) * Math.PI;
            const x = sx * Math.cos(ang) * (L.rRing + L.rTubeTop * 0.92);
            const y = Math.sin(ang) * (L.rRing + L.rTubeTop * 0.92);
            inlayPts.push([x, y, 0]);
        }
        const inlayGeo = makeTaperedTube(inlayPts, 0.0085 * S, 10, 6, {
            profile: 'strap', aspect: clamp(bandWidth * 1.25, 0.9, 1.6, 1.25), normalHint: [0, 0, 1]
        });
        ringHost.add(makeMesh(`ring_shoulder_inlay_${sideTag}`, inlayGeo, matInlay));
        inlayGeo.dispose();

        const crestAng = 0.26 * Math.PI;
        const crestGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.022 * S, 0.036 * S, L.bandHalfZ * 1.92, 0.006 * S, 2, 2.35));
        const crestMesh = makeMesh(`ring_shoulder_crest_${sideTag}`, crestGeo, matTrim);
        crestMesh.position.set(sx * Math.cos(crestAng) * (L.rRing + L.rTubeTop * 0.56), Math.sin(crestAng) * (L.rRing + L.rTubeTop * 0.56), 0);
        crestMesh.rotation.z = -sx * (Math.PI * 0.5 - crestAng);
        ringHost.add(crestMesh);
        crestGeo.dispose();

        for (const [bi, angFrac] of [[1, 0.11], [2, 0.36]]) {
            const a = angFrac * Math.PI;
            const bead = makeMesh(`ring_shoulder_bead_${sideTag}_${bi}`, studGeo, matGold);
            bead.position.set(sx * Math.cos(a) * (L.rRing + L.rTubeTop * 0.98), Math.sin(a) * (L.rRing + L.rTubeTop * 0.98), 0);
            ringHost.add(bead);
        }
    }

    const galleryGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, -0.056 * S],
        [L.rGalleryBot * 0.85, -0.056 * S],
        [L.rGalleryBot, -0.038 * S],
        [L.rGalleryTop * 0.96, -0.008 * S],
        [L.rGalleryTop, 0.006 * S],
        [L.rGalleryTop * 0.72, 0.006 * S],
        [0, -0.012 * S]
    ], 8));
    const galleryMesh = markNamedPart(makeMesh('ring_gallery_basket', galleryGeo, matGold));
    galleryMesh.position.set(0, L.crownLocalY, 0);
    ringHost.add(galleryMesh);
    galleryGeo.dispose();

    for (const [sideName, sz] of [['front', 1], ['back', -1]]) {
        const archPts = [
            [-L.rGalleryTop * 0.72, L.crownLocalY - 0.032 * S, sz * L.rGalleryBot * 0.92],
            [0, L.crownLocalY - 0.006 * S, sz * L.rGalleryTop * 0.98],
            [L.rGalleryTop * 0.72, L.crownLocalY - 0.032 * S, sz * L.rGalleryBot * 0.92]
        ];
        const archGeo = bakeConvexEdgeHighlight(makeTaperedTube(archPts, 0.007 * S, 10, 6, { profile: 'round' }));
        ringHost.add(makeMesh(`ring_gallery_arch_${sideName}`, archGeo, matTrim));
        archGeo.dispose();
    }

    const corePivot = mountPivotAtLocal('core_pivot', ringHost, [0, L.crownLocalY, 0], {
        role: 'energy_core',
        kind: 'rigid_pivot',
        order: 'XYZ',
        axes: ['y'],
        limitsDeg: { y: [-360, 360] }
    });

    if (gemCut === 'signet_cabochon') {
        const bezelGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, -0.016 * S],
            [L.rGem * 1.18, -0.016 * S],
            [L.rGem * 1.24, 0.010 * S],
            [L.rGem * 1.08, 0.020 * S],
            [L.rGem * 0.96, 0.016 * S],
            [0, 0.004 * S]
        ], 16));
        corePivot.add(markNamedPart(makeMesh('ring_bezel_collar', bezelGeo, matTrim)));
        bezelGeo.dispose();

        const cabGeo = makeLatheProfile([
            [0, 0.0],
            [L.rGem * 0.98, 0.002 * S],
            [L.rGem * 0.94, 0.018 * S],
            [L.rGem * 0.68, L.gemCrownH * 0.84],
            [0, L.gemCrownH]
        ], 18);
        corePivot.add(markNamedPart(makeMesh('ring_hero_gem', cabGeo, matGem)));
        cabGeo.dispose();

        for (let i = 0; i < 4; i++) {
            const a = (i * 0.5 + 0.25) * Math.PI;
            const rivet = makeMesh(`ring_bezel_stud_${i + 1}`, studGeo, matGold);
            rivet.position.set(Math.cos(a) * L.rGem * 1.18, 0.014 * S, Math.sin(a) * L.rGem * 1.18);
            corePivot.add(rivet);
        }
    } else {
        const gemRawGeo = makeLatheProfile([
            [0, -L.gemPavH],
            [L.rGem * 0.56, -L.gemPavH * 0.46],
            [L.rGem, 0.005 * S],
            [L.rGem * 0.98, 0.012 * S],
            [L.rGem * 0.64, L.gemCrownH],
            [0, L.gemCrownH]
        ], 8);
        const gemFacetedGeo = bakeConvexEdgeHighlight(makeFaceted(gemRawGeo));
        corePivot.add(markNamedPart(makeMesh('ring_hero_gem', gemFacetedGeo, matGem)));
        gemFacetedGeo.dispose();

        const prongCount = gemCut === 'royal_halo' ? 4 : 6;
        const tipGeo = new THREE.SphereGeometry(0.009 * S, 8, 6);
        for (let i = 0; i < prongCount; i++) {
            const ang = (i / prongCount) * Math.PI * 2 + Math.PI * 0.25;
            const c = Math.cos(ang), s = Math.sin(ang);
            const prongPts = [
                [c * L.rGalleryBot * 0.92, -0.036 * S, s * L.rGalleryBot * 0.92],
                [c * (L.rGem + 0.007 * S), 0.008 * S, s * (L.rGem + 0.007 * S)],
                [c * (L.rGem * 0.78), L.gemCrownH * 0.88, s * (L.rGem * 0.78)]
            ];
            const prongGeo = bakeConvexEdgeHighlight(makeTaperedTube(prongPts, [0.0085 * S, 0.0075 * S, 0.0065 * S], 10, 6, { profile: 'round' }));
            corePivot.add(makeMesh(`ring_crown_prong_${i + 1}`, prongGeo, matGold));
            prongGeo.dispose();

            const tip = makeMesh(`ring_prong_tip_${i + 1}`, tipGeo, matGold);
            tip.position.set(c * (L.rGem * 0.76), L.gemCrownH * 0.90, s * (L.rGem * 0.76));
            corePivot.add(tip);
        }
        tipGeo.dispose();

        if (gemCut === 'royal_halo') {
            const haloCollarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
                [L.rGem * 0.98, -0.012 * S],
                [L.rHalo * 1.12, -0.010 * S],
                [L.rHalo * 1.14, 0.004 * S],
                [L.rGem * 0.98, 0.004 * S]
            ], 8));
            corePivot.add(markNamedPart(makeMesh('ring_halo_collar', haloCollarGeo, matTrim)));
            haloCollarGeo.dispose();

            const miniGemRaw = makeLatheProfile([
                [0, -0.010 * S],
                [0.015 * S, 0.002 * S],
                [0.009 * S, 0.013 * S],
                [0, 0.014 * S]
            ], 6);
            const miniGemGeo = bakeConvexEdgeHighlight(makeFaceted(miniGemRaw));
            for (let i = 0; i < 8; i++) {
                const a = (i / 8) * Math.PI * 2;
                const mini = makeMesh(`ring_halo_gem_${i + 1}`, miniGemGeo, matAccentGem);
                mini.position.set(Math.cos(a) * L.rHalo * 0.98, 0.004 * S, Math.sin(a) * L.rHalo * 0.98);
                corePivot.add(mini);
            }
            miniGemGeo.dispose();
        }
    }

    studGeo.dispose();

    addSocket('pickup_center', animGroup, [0, L.ringCenterY, 0], [0, 0, 0], { provides: 'pickup' });
    addAutoCollider(animGroup, { name: 'col_gem_ring_main', type: 'box', parentNode: animGroup, layer: 'pickup' });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'auto-bottom',
        rigMetrics: {}
    });
}