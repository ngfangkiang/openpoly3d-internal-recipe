// Asset: arcane_gem_pendant | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Sculpted octagonal gold medallion pendant on a velvet display cradle with faceted energy core,
// filigree wing scrolls, braided chain arch, and rear arcane crest engraving.

export const meta = {
    id: 'arcane_gem_pendant',
    name: 'Arcane Gem Pendant',
    pack: 'loot_pack',
    archetype: 'loot_pickup',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.24, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['collectible_pickup', 'arcane_relic'],
    sceneTags: ['pendant', 'amulet', 'jewelry', 'gem', 'relic', 'loot', 'pickup', 'fantasy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
    parameters: {
        rarity: { type: 'select', group: 'style', default: 'epic', options: ['rare', 'epic', 'legendary'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        gemRatio: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.25, step: 0.05 },
        hasFiligreeWings: { type: 'boolean', group: 'structure', default: true },
        hasChainArch: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Arcane Sovereign Pendant',
            values: { rarity: 'epic', accentColor: '', gemRatio: 1.0, hasFiligreeWings: true, hasChainArch: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Minimalist Charm',
            values: { rarity: 'rare', accentColor: '', gemRatio: 0.85, hasFiligreeWings: false, hasChainArch: false, nightMode: false, scale: 0.80 }
        },
        grand_max: {
            label: 'Grand Imperial Amulet',
            values: { rarity: 'legendary', accentColor: '', gemRatio: 1.25, hasFiligreeWings: true, hasChainArch: true, nightMode: false, scale: 1.16 }
        },
        night_or_state: {
            label: 'Astral Night Relic',
            values: { rarity: 'epic', accentColor: '#00E5FF', gemRatio: 1.05, hasFiligreeWings: true, hasChainArch: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Ruby Crest Locket',
            values: { rarity: 'legendary', accentColor: '#FF3B6B', gemRatio: 1.15, hasFiligreeWings: false, hasChainArch: true, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['golden_elixir_flask', 'stylized_treasure_chest', 'arcane_signet_ring', 'enchanted_spell_tome'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferPropVfxRoleProfile,
        makeMat, makeMesh, makeLatheProfile, makeBeveledExtrude, makeTaperedTube,
        makeFaceted, bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        mountPivotAtLocal, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const rarity = pick(options.rarity, ['rare', 'epic', 'legendary'], 'epic');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const gemRatio = clamp(options.gemRatio, 0.85, 1.25, 1.0);
    const hasFiligreeWings = options.hasFiligreeWings !== undefined ? Boolean(options.hasFiligreeWings) : true;
    const hasChainArch = options.hasChainArch !== undefined ? Boolean(options.hasChainArch) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.25, 1.0);

    setAppliedOptions({ rarity, accentColor, gemRatio, hasFiligreeWings, hasChainArch, nightMode, scale: S });

    const roleProfile = inferPropVfxRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, rarity
    });

    const PALETTES = {
        rare: { gem: '#2F81F7', gold: '#B8C4D0', trim: '#637080', enamel: '#1D2D44', velvet: '#2C3A52' },
        epic: { gem: '#A371F7', gold: '#D4A24C', trim: '#8F6830', enamel: '#261C3A', velvet: '#4A2545' },
        legendary: { gem: '#FF3B6B', gold: '#E6B84C', trim: '#9B6B24', enamel: '#331824', velvet: '#5E1F2E' }
    };
    const pal = PALETTES[rarity] || PALETTES.epic;
    const gemHex = resolveHex(accentColor, pal.gem);

    const plinthH = 0.052 * S;
    const cushionTopY = 0.074 * S;
    const rMedX = 0.098 * S * gemRatio;
    const rMedY = 0.120 * S * gemRatio;
    const medallionY = cushionTopY + 0.028 * S + rMedY;
    const bailBaseY = medallionY + rMedY - 0.008 * S;
    const bailTopY = bailBaseY + 0.056 * S;
    const rJump = 0.018 * S;
    const jumpCenterY = bailTopY + rJump * 0.65;

    const L = strictLayout({
        S, gemRatio, plinthH, cushionTopY,
        rPlinthBot: 0.114 * S,
        rPlinthTop: 0.092 * S,
        rCushion: 0.080 * S,
        rMedX, rMedY,
        medD: 0.032 * S,
        medallionY,
        rGemX: rMedX * 0.60,
        rGemY: rMedY * 0.62,
        gemDepth: 0.038 * S * Math.sqrt(gemRatio),
        bailBaseY, bailTopY, rJump, jumpCenterY,
        chainArchW: 0.102 * S,
        chainArchH: 0.080 * S
    });

    const matGold = makeMat('mat_pendant_gold', 'metal_hardware', {
        color: pal.gold, roughness: 0.25, metalness: 0.56, hdrMetalness: 0.90,
        weathering: roleProfile.weatheringPreset
    });
    const matTrim = makeMat('mat_pendant_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.34, metalness: 0.50, hdrMetalness: 0.82
    });
    const matEnamel = makeMat('mat_pendant_enamel', 'primary_surface', {
        color: pal.enamel, roughness: 0.38, metalness: 0.14
    });
    const matVelvet = makeMat('mat_pendant_velvet', 'cloth_accent', {
        color: pal.velvet, roughness: 0.86, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matGem = makeMat('mat_pendant_gem', 'emissive_core', {
        color: gemHex, roughness: 0.10, metalness: 0.16,
        emissive: gemHex, emissiveIntensity: nightMode ? 1.38 : 0.34,
        dayEmissive: gemHex, dayEmissiveIntensity: 0.34,
        nightEmissive: gemHex, nightEmissiveIntensity: 1.38,
        nightUseAccent: true
    });
    const matGlass = makeMat('mat_pendant_glass', 'glass_clear', {
        color: '#E6F7FF', roughness: 0.08, metalness: 0.12,
        transparent: true, opacity: 0.28, side: THREE.FrontSide, depthWrite: false
    });

    const matBackCrest = makeCanvasDecal('mat_pendant_back_crest', (ctx, w, h) => {
        const cx = w * 0.5;
        const cy = h * 0.5;
        const r = w * 0.44;
        ctx.clearRect(0, 0, w, h);
        ctx.strokeStyle = pal.gold;
        ctx.lineWidth = w * 0.032;
        ctx.beginPath();
        ctx.arc(cx, cy, r, 0, Math.PI * 2);
        ctx.stroke();

        ctx.lineWidth = w * 0.016;
        ctx.beginPath();
        ctx.arc(cx, cy, r * 0.78, 0, Math.PI * 2);
        ctx.stroke();

        ctx.fillStyle = pal.gold;
        for (let i = 0; i < 8; i++) {
            const a = (i * Math.PI) / 4;
            const x1 = cx + Math.cos(a) * r * 0.34;
            const y1 = cy + Math.sin(a) * r * 0.34;
            const x2 = cx + Math.cos(a) * r * 0.72;
            const y2 = cy + Math.sin(a) * r * 0.72;
            ctx.beginPath();
            ctx.moveTo(x1, y1);
            ctx.lineTo(x2, y2);
            ctx.stroke();
        }
        ctx.beginPath();
        ctx.moveTo(cx, cy - r * 0.32);
        ctx.lineTo(cx + r * 0.22, cy);
        ctx.lineTo(cx, cy + r * 0.32);
        ctx.lineTo(cx - r * 0.22, cy);
        ctx.closePath();
        ctx.fill();

        ctx.fillStyle = gemHex;
        ctx.font = `bold ${Math.round(w * 0.09)}px serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('IX', cx, cy, r * 0.36);
    }, {
        size: 512, clipCircle: true, roughness: 0.30, metalness: 0.45,
        dayEmissive: gemHex, dayEmissiveIntensity: 0.08,
        nightEmissive: gemHex, nightEmissiveIntensity: 0.55, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.rarity] || PALETTES.epic;
        const g = rHex(applied.accentColor, p.gem);
        if (matByName.mat_pendant_gold) matByName.mat_pendant_gold.color.set(p.gold);
        if (matByName.mat_pendant_trim) matByName.mat_pendant_trim.color.set(p.trim);
        if (matByName.mat_pendant_enamel) matByName.mat_pendant_enamel.color.set(p.enamel);
        if (matByName.mat_pendant_velvet) matByName.mat_pendant_velvet.color.set(p.velvet);
        if (matByName.mat_pendant_gem) {
            matByName.mat_pendant_gem.color.set(g);
            setDayEmissive(matByName.mat_pendant_gem, g, 0.34);
            setNightEmissive(matByName.mat_pendant_gem, g, 1.38);
        }
        if (matByName.mat_pendant_back_crest) {
            setDayEmissive(matByName.mat_pendant_back_crest, g, 0.08);
            setNightEmissive(matByName.mat_pendant_back_crest, g, 0.55);
        }
    });

    // ---- Primary: Weighted Brass & Velvet Display Cradle ----
    const plinthGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0], [L.rPlinthBot, 0], [L.rPlinthBot * 0.96, L.plinthH * 0.34],
        [L.rPlinthTop * 1.04, L.plinthH * 0.58], [L.rPlinthTop, L.plinthH],
        [L.rCushion * 0.96, L.plinthH], [0, L.plinthH * 0.86]
    ], 24));
    animGroup.add(markNamedPart(makeMesh('pendant_plinth_base', plinthGeo, matGold)));
    plinthGeo.dispose();

    const cushionGeo = makeLatheProfile([
        [0, L.plinthH * 0.80], [L.rCushion, L.plinthH * 0.94],
        [L.rCushion * 0.96, L.cushionTopY * 0.92], [L.rCushion * 0.64, L.cushionTopY],
        [0, L.cushionTopY]
    ], 22);
    animGroup.add(markNamedPart(makeMesh('pendant_plinth_cushion', cushionGeo, matVelvet)));
    cushionGeo.dispose();

    const stemTopY = L.medallionY - L.rMedY + 0.016 * S;
    const stemGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, L.cushionTopY - 0.014 * S], [0.022 * S, L.cushionTopY - 0.014 * S],
        [0.016 * S, L.cushionTopY + 0.008 * S], [0.011 * S, stemTopY - 0.010 * S],
        [0.018 * S, stemTopY], [0, stemTopY]
    ], 14));
    animGroup.add(makeMesh('pendant_cradle_stem', stemGeo, matTrim));
    stemGeo.dispose();

    for (const [tag, sgn] of [['l', 1], ['r', -1]]) {
        const armPts = [
            [sgn * 0.014 * S, L.cushionTopY - 0.008 * S, 0],
            [sgn * 0.044 * S, L.cushionTopY + 0.012 * S, 0],
            [sgn * L.rMedX * 0.68, L.medallionY - L.rMedY * 0.66, 0],
            [sgn * L.rMedX * 0.88, L.medallionY - L.rMedY * 0.32, 0]
        ];
        const armGeo = makeTaperedTube(armPts, [0.010 * S, 0.009 * S, 0.008 * S, 0.006 * S], 12, 8);
        animGroup.add(makeMesh(`pendant_cradle_arm_${tag}`, armGeo, matGold));
        armGeo.dispose();
    }

    // ---- Primary: Sculpted Octagonal-Oval Medallion Frame ----
    const octPts = (rx, ry) => {
        const pts = [];
        for (let i = 0; i < 8; i++) {
            const a = (i / 8) * Math.PI * 2 + Math.PI / 8;
            pts.push([Math.cos(a) * rx, Math.sin(a) * ry]);
        }
        return pts;
    };

    const bezelGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
        octPts(L.rMedX, L.rMedY), L.medD, 0.008 * S,
        { axis: 'z', cornerRadius: 0.018 * S, cornerSegments: 3, bevelSegments: 2 }
    ));
    const bezelMesh = markNamedPart(makeMesh('pendant_bezel_outer', bezelGeo, matGold));
    bezelMesh.position.set(0, L.medallionY, 0);
    animGroup.add(bezelMesh);
    bezelGeo.dispose();

    const innerRimGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
        octPts(L.rMedX * 0.82, L.rMedY * 0.84), L.medD + 0.012 * S, 0.005 * S,
        { axis: 'z', cornerRadius: 0.014 * S, cornerSegments: 3, bevelSegments: 2 }
    ));
    const innerRimMesh = makeMesh('pendant_bezel_inner_rim', innerRimGeo, matTrim);
    innerRimMesh.position.set(0, L.medallionY, 0);
    animGroup.add(innerRimMesh);
    innerRimGeo.dispose();

    const frontEnamelGeo = makeBeveledExtrude(
        octPts(L.rMedX * 0.72, L.rMedY * 0.74), 0.012 * S, 0.003 * S,
        { axis: 'z', cornerRadius: 0.012 * S, cornerSegments: 2, bevelSegments: 1 }
    );
    const frontEnamelMesh = makeMesh('pendant_front_enamel', frontEnamelGeo, matEnamel);
    frontEnamelMesh.position.set(0, L.medallionY, L.medD * 0.5 + 0.002 * S);
    animGroup.add(frontEnamelMesh);
    frontEnamelGeo.dispose();

    const backPlateGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
        octPts(L.rMedX * 0.72, L.rMedY * 0.74), 0.012 * S, 0.003 * S,
        { axis: 'z', cornerRadius: 0.012 * S, cornerSegments: 2, bevelSegments: 1 }
    ));
    const backPlateMesh = markNamedPart(makeMesh('pendant_back_plate', backPlateGeo, matEnamel));
    backPlateMesh.position.set(0, L.medallionY, -(L.medD * 0.5 + 0.002 * S));
    animGroup.add(backPlateMesh);
    backPlateGeo.dispose();

    const decalD = Math.min(L.rMedX, L.rMedY) * 1.12;
    mountSurfaceDecal('pendant_back_crest_decal', backPlateMesh, matBackCrest, [decalD, decalD], {
        face: '-z', shape: 'circle', surfaceOffset: 0.0045, conformToSurface: 'auto', parent: animGroup
    });

    // ---- Hero Energy Core: Faceted Center Gemstone under core_pivot ----
    const corePivot = mountPivotAtLocal('core_pivot', animGroup, [0, L.medallionY, L.medD * 0.5 + 0.008 * S], {
        role: 'energy_core', kind: 'rigid_pivot', order: 'XYZ', axes: ['z'], limitsDeg: { z: [-15, 15] }
    });

    const gemRawGeo = makeLatheProfile([
        [0, -L.gemDepth * 0.35],
        [L.rGemX * 0.76, -L.gemDepth * 0.10],
        [L.rGemX, 0.002 * S],
        [L.rGemX * 0.62, L.gemDepth * 0.54],
        [0, L.gemDepth * 0.62]
    ], 8, [1.0, 1.0, L.rGemY / L.rGemX]);
    gemRawGeo.rotateX(Math.PI * 0.5);
    const gemFacetedGeo = bakeConvexEdgeHighlight(makeFaceted(gemRawGeo, true), 0.16, 0.25);
    corePivot.add(markNamedPart(makeMesh('pendant_hero_gem', gemFacetedGeo, matGem)));
    gemFacetedGeo.dispose();

    const glazeRawGeo = makeLatheProfile([
        [0, 0], [L.rGemX * 1.05, 0.003 * S], [L.rGemX * 0.66, L.gemDepth * 0.60], [0, L.gemDepth * 0.68]
    ], 8, [1.0, 1.0, L.rGemY / L.rGemX]);
    glazeRawGeo.rotateX(Math.PI * 0.5);
    const glazeGeo = makeFaceted(glazeRawGeo, true);
    corePivot.add(makeMesh('pendant_gem_glaze', glazeGeo, matGlass, false));
    glazeGeo.dispose();

    // ---- Secondary: 4 Sculpted Claw Prongs & Cardinal Bezel Studs ----
    const prongAngles = [Math.PI * 0.25, Math.PI * 0.75, Math.PI * 1.25, Math.PI * 1.75];
    for (let i = 0; i < prongAngles.length; i++) {
        const a = prongAngles[i];
        const ca = Math.cos(a), sa = Math.sin(a);
        const pts = [
            [ca * L.rMedX * 0.84, L.medallionY + sa * L.rMedY * 0.84, L.medD * 0.30],
            [ca * L.rGemX * 1.12, L.medallionY + sa * L.rGemY * 1.12, L.medD * 0.5 + 0.020 * S],
            [ca * L.rGemX * 0.72, L.medallionY + sa * L.rGemY * 0.72, L.medD * 0.5 + L.gemDepth * 0.52]
        ];
        const pGeo = makeTaperedTube(pts, [0.0085 * S, 0.007 * S, 0.004 * S], 10, 6);
        animGroup.add(makeMesh(`pendant_prong_${i + 1}`, pGeo, matGold));
        pGeo.dispose();
    }

    const studGeo = new THREE.SphereGeometry(0.009 * S, 8, 6);
    for (let i = 0; i < 4; i++) {
        const a = i * Math.PI * 0.5;
        const stud = makeMesh(`pendant_bezel_stud_${i + 1}`, studGeo, matGold);
        stud.position.set(
            Math.cos(a) * L.rMedX * 0.90,
            L.medallionY + Math.sin(a) * L.rMedY * 0.90,
            L.medD * 0.5 + 0.008 * S
        );
        animGroup.add(stud);
    }
    studGeo.dispose();

    // ---- Secondary: Crown Bail & Jump Ring ----
    const bailCollarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, L.bailBaseY - 0.008 * S], [0.026 * S, L.bailBaseY - 0.008 * S],
        [0.030 * S, L.bailBaseY + 0.008 * S], [0.020 * S, L.bailBaseY + 0.018 * S], [0, L.bailBaseY + 0.018 * S]
    ], 14));
    animGroup.add(makeMesh('pendant_bail_collar', bailCollarGeo, matTrim));
    bailCollarGeo.dispose();

    const bailGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-0.022 * S, 0], [0.022 * S, 0], [0.015 * S, 0.044 * S], [0, 0.056 * S], [-0.015 * S, 0.044 * S]
    ], 0.024 * S, 0.005 * S, { axis: 'z', cornerRadius: 0.006 * S, cornerSegments: 2, bevelSegments: 2 }));
    const bailMesh = markNamedPart(makeMesh('pendant_crown_bail', bailGeo, matGold));
    bailMesh.position.set(0, L.bailBaseY + 0.006 * S, 0);
    animGroup.add(bailMesh);
    bailGeo.dispose();

    const jumpPts = [];
    for (let i = 0; i < 16; i++) {
        const a = (i / 16) * Math.PI * 2;
        jumpPts.push([0, L.jumpCenterY + Math.sin(a) * L.rJump, Math.cos(a) * L.rJump]);
    }
    const jumpGeo = makeTaperedTube(jumpPts, 0.0055 * S, 16, 8, { closed: true });
    animGroup.add(markNamedPart(makeMesh('pendant_jump_ring', jumpGeo, matGold)));
    jumpGeo.dispose();

    // ---- Optional Structure 1: Filigree Wing Scrolls, Side Cabochons & Drop Finial ----
    if (hasFiligreeWings) {
        const cabBezelGeo = makeLatheProfile([
            [0, -0.008 * S], [0.018 * S, -0.008 * S], [0.020 * S, 0.006 * S], [0.014 * S, 0.010 * S], [0, 0.006 * S]
        ], 12);
        cabBezelGeo.rotateX(Math.PI * 0.5);
        const cabGemGeo = makeFaceted(new THREE.OctahedronGeometry(0.013 * S, 1), true);

        for (const [tag, sgn] of [['l', 1], ['r', -1]]) {
            const upperWingPts = [
                [sgn * L.rMedX * 0.72, L.medallionY + L.rMedY * 0.54, 0],
                [sgn * (L.rMedX + 0.036 * S), L.medallionY + L.rMedY * 0.74, -0.004 * S],
                [sgn * (L.rMedX + 0.052 * S), L.medallionY + L.rMedY * 0.34, 0.004 * S],
                [sgn * (L.rMedX + 0.024 * S), L.medallionY + L.rMedY * 0.16, 0.006 * S]
            ];
            const uwGeo = makeTaperedTube(upperWingPts, [0.009 * S, 0.008 * S, 0.0065 * S, 0.0045 * S], 14, 7);
            animGroup.add(makeMesh(`pendant_filigree_upper_${tag}`, uwGeo, matGold));
            uwGeo.dispose();

            const lowerWingPts = [
                [sgn * L.rMedX * 0.80, L.medallionY - L.rMedY * 0.16, 0],
                [sgn * (L.rMedX + 0.044 * S), L.medallionY - L.rMedY * 0.10, -0.004 * S],
                [sgn * (L.rMedX + 0.032 * S), L.medallionY - L.rMedY * 0.54, 0.003 * S],
                [sgn * L.rMedX * 0.70, L.medallionY - L.rMedY * 0.62, 0]
            ];
            const lwGeo = makeTaperedTube(lowerWingPts, [0.0085 * S, 0.0075 * S, 0.006 * S, 0.005 * S], 14, 7);
            animGroup.add(makeMesh(`pendant_filigree_lower_${tag}`, lwGeo, matTrim));
            lwGeo.dispose();

            const cabX = sgn * (L.rMedX + 0.016 * S);
            const cabY = L.medallionY + L.rMedY * 0.04;
            const cabBezel = makeMesh(`pendant_side_bezel_${tag}`, cabBezelGeo, matGold);
            cabBezel.position.set(cabX, cabY, 0.004 * S);
            animGroup.add(cabBezel);

            const cabGem = makeMesh(`pendant_side_gem_${tag}`, cabGemGeo, matGem);
            cabGem.position.set(cabX, cabY, 0.014 * S);
            animGroup.add(cabGem);
        }
        cabBezelGeo.dispose();
        cabGemGeo.dispose();

        const finialGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, L.medallionY - L.rMedY - 0.034 * S],
            [0.014 * S, L.medallionY - L.rMedY - 0.016 * S],
            [0.018 * S, L.medallionY - L.rMedY + 0.004 * S],
            [0, L.medallionY - L.rMedY + 0.014 * S]
        ], 10));
        animGroup.add(makeMesh('pendant_lower_finial', finialGeo, matGold));
        finialGeo.dispose();
    }

    // ---- Optional Structure 2: Sculpted Overhead Braided Chain Arch & Clasp ----
    if (hasChainArch) {
        const chainPts = [];
        const nSeg = 18;
        for (let i = 0; i <= nSeg; i++) {
            const t = i / nSeg;
            const ang = t * Math.PI * 2;
            const x = Math.sin(ang) * L.chainArchW * 0.56;
            const y = L.jumpCenterY + L.rJump * 0.65 + (1 - Math.cos(ang)) * L.chainArchH * 0.5;
            const z = -Math.sin(ang * 0.5) * 0.016 * S;
            chainPts.push([x, y, z]);
        }
        const chainGeo = makeTaperedTube(chainPts, 0.0062 * S, 24, 8, { closed: true });
        animGroup.add(markNamedPart(makeMesh('pendant_chain_arch', chainGeo, matGold)));
        chainGeo.dispose();

        const apexY = L.jumpCenterY + L.rJump * 0.65 + L.chainArchH;
        const claspGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, -0.018 * S], [0.010 * S, -0.015 * S], [0.012 * S, 0], [0.010 * S, 0.015 * S], [0, 0.018 * S]
        ], 12));
        claspGeo.rotateZ(Math.PI * 0.5);
        const claspMesh = makeMesh('pendant_chain_clasp', claspGeo, matTrim);
        claspMesh.position.set(0, apexY, -0.016 * S);
        animGroup.add(claspMesh);
        claspGeo.dispose();

        const beadGeo = new THREE.SphereGeometry(0.0095 * S, 8, 6);
        for (const [bi, frac] of [[1, 0.18], [2, 0.36], [3, 0.64], [4, 0.82]]) {
            const idx = Math.round(frac * nSeg);
            const pt = chainPts[idx];
            const bead = makeMesh(`pendant_chain_bead_${bi}`, beadGeo, matTrim);
            bead.position.set(pt[0], pt[1], pt[2]);
            animGroup.add(bead);
        }
        beadGeo.dispose();
    }

    addSocket('pickup_center', animGroup, [0, L.medallionY, 0], [0, 0, 0], { provides: 'pickup' });
    addAutoCollider(animGroup, { name: 'col_pendant_main', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'pickup' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'auto-bottom', rigMetrics: {}
    });
}