// Asset: gem_encrusted_chalice | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Blueprint: Hollow gilded chalice with stepped velvet-cushioned plinth, baluster knop, faceted bezel-set gemstones, heraldic medallion, and optional scroll handles.
// Rig: handheld_showcase (bottom-center / auto-bottom) | Socket: pickup_center (provides: pickup)

export const meta = {
    id: 'gem_encrusted_chalice',
    name: 'Gem Encrusted Chalice',
    pack: 'loot_pack',
    archetype: 'loot_pickup',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: {
        surface: 'floor',
        clearanceRadius: 0.24,
        canStackOnTop: false,
        defaultForwardAxis: '+Z',
        upAxis: '+Y'
    },
    affordances: ['collectible_pickup', 'treasure_relic'],
    sceneTags: ['chalice', 'goblet', 'gem', 'treasure', 'relic', 'loot', 'pickup', 'royal', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
    parameters: {
        rarity: { type: 'select', group: 'style', default: 'legendary', options: ['rare', 'epic', 'legendary'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        cupHeight: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 },
        gemCount: { type: 'number', group: 'structure', default: 6, min: 4, max: 8, step: 2 },
        hasHandlesAndCrown: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Sovereign Ruby Chalice',
            values: { rarity: 'legendary', accentColor: '', cupHeight: 1.0, gemCount: 6, hasHandlesAndCrown: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Silver Novice Goblet',
            values: { rarity: 'rare', accentColor: '', cupHeight: 0.85, gemCount: 4, hasHandlesAndCrown: false, nightMode: false, scale: 0.82 }
        },
        grand_max: {
            label: 'Imperial Crown Chalice',
            values: { rarity: 'legendary', accentColor: '', cupHeight: 1.2, gemCount: 8, hasHandlesAndCrown: true, nightMode: false, scale: 1.22 }
        },
        night_or_state: {
            label: 'Astral Relic Chalice',
            values: { rarity: 'epic', accentColor: '#00E5FF', cupHeight: 1.05, gemCount: 6, hasHandlesAndCrown: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Handleless Ceremonial Cup',
            values: { rarity: 'epic', accentColor: '#FF3B6B', cupHeight: 1.15, gemCount: 8, hasHandlesAndCrown: false, nightMode: false, scale: 0.95 }
        }
    },
    relatedAssets: ['golden_elixir_flask', 'stylized_treasure_chest', 'royal_signet_crown', 'jeweled_relic_coffer'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout, inferPropVfxRoleProfile,
        makeMat, makeMesh, makeLatheProfile, makeTaperedTube, makeRoundedBox,
        makeFaceted, bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const rarity = pick(options.rarity, ['rare', 'epic', 'legendary'], 'legendary');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const cupHeight = clamp(options.cupHeight, 0.85, 1.2, 1.0);
    const rawGemCount = clampInt(options.gemCount, 4, 8, 6);
    const gemCount = rawGemCount % 2 === 0 ? rawGemCount : rawGemCount - 1;
    const hasHandlesAndCrown = options.hasHandlesAndCrown !== undefined ? Boolean(options.hasHandlesAndCrown) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.25, 1.0);

    setAppliedOptions({ rarity, accentColor, cupHeight, gemCount, hasHandlesAndCrown, nightMode, scale: S });

    const roleProfile = inferPropVfxRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags,
        rarity,
        hostRoleTrack: 'paladin_knight'
    });

    const PALETTES = {
        rare: {
            body: '#C6D0DC',
            trim: '#7D8B9D',
            enamel: '#243B6B',
            velvet: '#1E2D4D',
            gem: '#2F81F7',
            nectar: '#3B6FE0'
        },
        epic: {
            body: '#D8A848',
            trim: '#9A6F2E',
            enamel: '#4A2466',
            velvet: '#3A194E',
            gem: '#B06BFF',
            nectar: '#7D3AC1'
        },
        legendary: {
            body: '#E2B44C',
            trim: '#B6812A',
            enamel: '#7A1C2E',
            velvet: '#5E1525',
            gem: '#FF3B6B',
            nectar: '#A81C38'
        }
    };
    const pal = PALETTES[rarity] || PALETTES.legendary;
    const gemHex = resolveHex(accentColor, pal.gem);

    const H = cupHeight;
    const L = strictLayout({
        S,
        H,
        gemCount,
        hasHandlesAndCrown,
        rFoot: 0.118 * S,
        footH: 0.068 * S,
        rStem: 0.025 * S,
        stemH: 0.128 * S * H,
        knopY: 0.126 * S * (0.4 + 0.6 * H),
        rKnop: 0.048 * S,
        bowlBaseY: (0.068 + 0.122 * H) * S,
        bowlH: 0.215 * S * H,
        bowlTopY: (0.068 + 0.337 * H) * S,
        rBowlBase: 0.056 * S,
        rBowlMid: 0.114 * S,
        rBowlTop: 0.132 * S,
        wallT: 0.014 * S,
        gemRingY: (0.068 + 0.222 * H) * S,
        nectarY: (0.068 + 0.302 * H) * S,
        rGemBowl: 0.019 * S,
        rGemFoot: 0.013 * S,
        rGemKnop: 0.012 * S
    });

    const matBody = makeMat('mat_chalice_body', 'primary_surface', {
        color: pal.body,
        roughness: 0.25,
        metalness: 0.56,
        hdrMetalness: 0.90,
        aoMode: 'warm',
        weathering: roleProfile.weatheringPreset
    });
    const matTrim = makeMat('mat_chalice_trim', 'metal_hardware', {
        color: pal.trim,
        roughness: 0.34,
        metalness: 0.54,
        hdrMetalness: 0.86,
        aoMode: 'warm'
    });
    const matEnamel = makeMat('mat_chalice_enamel', 'secondary_trim', {
        color: pal.enamel,
        roughness: 0.44,
        metalness: 0.08,
        aoMode: 'warm'
    });
    const matVelvet = makeMat('mat_chalice_velvet', 'cloth_accent', {
        color: pal.velvet,
        roughness: 0.84,
        metalness: 0.02,
        microKind: 'cloth_fold',
        aoMode: 'warm'
    });
    const matGem = makeMat('mat_chalice_gem', 'emissive_core', {
        color: gemHex,
        roughness: 0.10,
        metalness: 0.22,
        emissive: gemHex,
        emissiveIntensity: nightMode ? 1.38 : 0.28,
        dayEmissive: gemHex,
        dayEmissiveIntensity: 0.28,
        nightEmissive: gemHex,
        nightEmissiveIntensity: 1.38,
        nightUseAccent: true
    });
    const matNectar = makeMat('mat_chalice_nectar', 'emissive_core', {
        color: pal.nectar,
        roughness: 0.12,
        metalness: 0.06,
        emissive: gemHex,
        emissiveIntensity: nightMode ? 0.65 : 0.12,
        dayEmissive: gemHex,
        dayEmissiveIntensity: 0.12,
        nightEmissive: gemHex,
        nightEmissiveIntensity: 0.65,
        nightUseAccent: true
    });

    const matCrestDecal = makeCanvasDecal('mat_chalice_crest_decal', (ctx, w, h) => {
        const cx = w * 0.5;
        const cy = h * 0.5;
        const rad = w * 0.46;
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = pal.enamel;
        ctx.beginPath();
        ctx.arc(cx, cy, rad, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#F5D576';
        ctx.lineWidth = w * 0.055;
        ctx.beginPath();
        ctx.arc(cx, cy, rad * 0.88, 0, Math.PI * 2);
        ctx.stroke();
        ctx.fillStyle = '#FFF2B8';
        ctx.beginPath();
        for (let k = 0; k < 8; k++) {
            const a = (k * Math.PI) / 4;
            const rPt = k % 2 === 0 ? rad * 0.58 : rad * 0.24;
            const px = cx + Math.cos(a) * rPt;
            const py = cy + Math.sin(a) * rPt;
            if (k === 0) ctx.moveTo(px, py);
            else ctx.lineTo(px, py);
        }
        ctx.closePath();
        ctx.fill();
        ctx.fillStyle = gemHex;
        ctx.beginPath();
        ctx.arc(cx, cy, rad * 0.17, 0, Math.PI * 2);
        ctx.fill();
    }, {
        size: 256,
        clipCircle: true,
        roughness: 0.28,
        metalness: 0.35
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.rarity] || PALETTES.legendary;
        const g = rHex(applied.accentColor, p.gem);
        if (matByName.mat_chalice_body) matByName.mat_chalice_body.color.set(p.body);
        if (matByName.mat_chalice_trim) matByName.mat_chalice_trim.color.set(p.trim);
        if (matByName.mat_chalice_enamel) matByName.mat_chalice_enamel.color.set(p.enamel);
        if (matByName.mat_chalice_velvet) matByName.mat_chalice_velvet.color.set(p.velvet);
        if (matByName.mat_chalice_gem) {
            matByName.mat_chalice_gem.color.set(g);
            setDayEmissive(matByName.mat_chalice_gem, g, 0.28);
            setNightEmissive(matByName.mat_chalice_gem, g, 1.38);
        }
        if (matByName.mat_chalice_nectar) {
            matByName.mat_chalice_nectar.color.set(p.nectar);
            setDayEmissive(matByName.mat_chalice_nectar, g, 0.12);
            setNightEmissive(matByName.mat_chalice_nectar, g, 0.65);
        }
    });

    const evalBowlOuterR = (y) => {
        const u = Math.max(0, Math.min(1, (y - L.bowlBaseY) / L.bowlH));
        if (u < 0.45) {
            const t = u / 0.45;
            return L.rBowlBase + (L.rBowlMid - L.rBowlBase) * Math.sin(t * Math.PI * 0.5);
        }
        const t = (u - 0.45) / 0.55;
        return L.rBowlMid + (L.rBowlTop - L.rBowlMid) * (0.25 * t + 0.75 * t * t);
    };

    const evalFootOuterR = (y) => {
        const u = Math.max(0, Math.min(1, y / L.footH));
        return L.rFoot * (1 - u * 0.64) + L.rStem * 1.35 * u;
    };

    // 1. Stepped Pedestal Foot & Velvet Cushion
    const velvetPadGeo = makeLatheProfile([
        [0, 0], [L.rFoot * 0.94, 0], [L.rFoot * 0.94, 0.011 * S], [0, 0.011 * S]
    ], 20);
    animGroup.add(markNamedPart(makeMesh('chalice_velvet_pad', velvetPadGeo, matVelvet)));
    velvetPadGeo.dispose();

    const footGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0.008 * S],
        [L.rFoot, 0.008 * S],
        [L.rFoot * 1.02, 0.022 * S],
        [L.rFoot * 0.90, 0.032 * S],
        [L.rFoot * 0.72, 0.048 * S],
        [L.rFoot * 0.48, L.footH * 0.88],
        [L.rStem * 1.48, L.footH],
        [0, L.footH]
    ], 24));
    animGroup.add(markNamedPart(makeMesh('chalice_foot_base', footGeo, matBody)));
    footGeo.dispose();

    const footBandGeo = makeLatheProfile([
        [0, 0.024 * S],
        [L.rFoot * 0.96, 0.024 * S],
        [L.rFoot * 0.84, 0.042 * S],
        [0, 0.042 * S]
    ], 20);
    animGroup.add(makeMesh('chalice_foot_enamel_band', footBandGeo, matEnamel));
    footBandGeo.dispose();

    // 2. Baluster Stem, Knop & Flanged Collars
    const stemGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, L.footH - 0.008 * S],
        [L.rStem * 1.32, L.footH - 0.008 * S],
        [L.rStem * 0.92, L.footH + (L.knopY - L.footH) * 0.45],
        [L.rStem * 1.05, L.knopY],
        [L.rStem * 0.92, L.knopY + (L.bowlBaseY - L.knopY) * 0.55],
        [L.rStem * 1.42, L.bowlBaseY + 0.012 * S],
        [0, L.bowlBaseY + 0.012 * S]
    ], 18));
    animGroup.add(markNamedPart(makeMesh('chalice_stem_shaft', stemGeo, matBody)));
    stemGeo.dispose();

    const knopGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, L.knopY - 0.028 * S],
        [L.rStem * 1.25, L.knopY - 0.026 * S],
        [L.rKnop * 0.88, L.knopY - 0.014 * S],
        [L.rKnop, L.knopY],
        [L.rKnop * 0.88, L.knopY + 0.014 * S],
        [L.rStem * 1.25, L.knopY + 0.026 * S],
        [0, L.knopY + 0.028 * S]
    ], 20));
    animGroup.add(markNamedPart(makeMesh('chalice_stem_knop', knopGeo, matBody)));
    knopGeo.dispose();

    const collarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, -0.009 * S], [L.rStem * 1.64, -0.006 * S], [L.rStem * 1.72, 0],
        [L.rStem * 1.64, 0.006 * S], [0, 0.009 * S]
    ], 16));
    for (const [cid, cy] of [['bot', L.knopY - 0.032 * S], ['top', L.knopY + 0.032 * S]]) {
        const col = makeMesh(`chalice_stem_collar_${cid}`, collarGeo, matTrim);
        col.position.set(0, cy, 0);
        animGroup.add(col);
    }
    collarGeo.dispose();

    // 3. Double-Walled Hollow Chalice Bowl, Rolled Lip & Glossy Nectar Pool
    const bowlProfile = [[0, L.bowlBaseY]];
    const bowlSteps = 10;
    for (let k = 0; k <= bowlSteps; k++) {
        const y = L.bowlBaseY + (k / bowlSteps) * L.bowlH;
        bowlProfile.push([evalBowlOuterR(y), y]);
    }
    bowlProfile.push([L.rBowlTop + 0.006 * S, L.bowlTopY + 0.008 * S]);
    bowlProfile.push([L.rBowlTop - L.wallT * 0.45, L.bowlTopY + 0.012 * S]);
    bowlProfile.push([L.rBowlTop - L.wallT, L.bowlTopY + 0.004 * S]);
    for (let k = bowlSteps - 1; k >= 1; k--) {
        const y = L.bowlBaseY + (k / bowlSteps) * L.bowlH;
        bowlProfile.push([Math.max(0.018 * S, evalBowlOuterR(y) - L.wallT), y]);
    }
    bowlProfile.push([0, L.bowlBaseY + 0.024 * S]);

    const bowlGeo = bakeConvexEdgeHighlight(makeLatheProfile(bowlProfile, 26));
    animGroup.add(markNamedPart(makeMesh('chalice_bowl_cup', bowlGeo, matBody)));
    bowlGeo.dispose();

    const lipRingY0 = L.bowlTopY - 0.022 * S;
    const lipRingY1 = L.bowlTopY - 0.006 * S;
    const lipRingGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [evalBowlOuterR(lipRingY0) - 0.004 * S, lipRingY0],
        [evalBowlOuterR(lipRingY0) + 0.008 * S, lipRingY0 + 0.003 * S],
        [evalBowlOuterR(lipRingY1) + 0.008 * S, lipRingY1 - 0.003 * S],
        [evalBowlOuterR(lipRingY1) - 0.004 * S, lipRingY1]
    ], 24));
    animGroup.add(makeMesh('chalice_bowl_lip_ring', lipRingGeo, matTrim));
    lipRingGeo.dispose();

    const girdleY0 = L.gemRingY - 0.024 * S;
    const girdleY1 = L.gemRingY + 0.024 * S;
    const girdleGeo = makeLatheProfile([
        [evalBowlOuterR(girdleY0) - 0.004 * S, girdleY0],
        [evalBowlOuterR(girdleY0) + 0.007 * S, girdleY0 + 0.004 * S],
        [evalBowlOuterR(L.gemRingY) + 0.008 * S, L.gemRingY],
        [evalBowlOuterR(girdleY1) + 0.007 * S, girdleY1 - 0.004 * S],
        [evalBowlOuterR(girdleY1) - 0.004 * S, girdleY1]
    ], 24);
    animGroup.add(markNamedPart(makeMesh('chalice_bowl_girdle', girdleGeo, matEnamel)));
    girdleGeo.dispose();

    const rNectar = evalBowlOuterR(L.nectarY) - L.wallT + 0.004 * S;
    const nectarGeo = makeLatheProfile([
        [0, L.nectarY - 0.012 * S],
        [rNectar, L.nectarY - 0.012 * S],
        [rNectar, L.nectarY],
        [rNectar * 0.55, L.nectarY + 0.002 * S],
        [0, L.nectarY + 0.003 * S]
    ], 20);
    animGroup.add(markNamedPart(makeMesh('chalice_nectar_pool', nectarGeo, matNectar, false)));
    nectarGeo.dispose();

    // 4. Faceted Gem Encrustation (Bowl Ring + Pedestal Foot + Stem Knop)
    const rawOcta = new THREE.OctahedronGeometry(1.0, 0);
    const heroGemGeo = bakeConvexEdgeHighlight(makeFaceted(rawOcta));
    rawOcta.dispose();

    const bowlBezelGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.048 * S, 0.018 * S, 0.006 * S, 2, 2.3));
    const rBowlGemRing = evalBowlOuterR(L.gemRingY) + 0.007 * S;
    const startBowlAng = gemCount === 4 ? Math.PI * 0.25 : Math.PI * 0.5;
    for (let i = 0; i < gemCount; i++) {
        const ang = startBowlAng + (i / gemCount) * Math.PI * 2;
        const gx = Math.cos(ang) * rBowlGemRing;
        const gz = Math.sin(ang) * rBowlGemRing;
        const yaw = Math.atan2(gx, gz);

        const bezel = makeMesh(`chalice_bowl_bezel_${i + 1}`, bowlBezelGeo, matTrim);
        bezel.position.set(gx, L.gemRingY, gz);
        bezel.rotation.set(-0.10, yaw, 0);
        animGroup.add(bezel);

        const gem = makeMesh(`chalice_bowl_gem_${i + 1}`, heroGemGeo, matGem);
        gem.position.set(
            Math.cos(ang) * (rBowlGemRing + 0.009 * S),
            L.gemRingY,
            Math.sin(ang) * (rBowlGemRing + 0.009 * S)
        );
        gem.rotation.set(-0.10, yaw, 0);
        gem.scale.set(L.rGemBowl * 0.80, L.rGemBowl * 1.20, L.rGemBowl * 0.56);
        animGroup.add(gem);
    }
    bowlBezelGeo.dispose();

    const footGemY = 0.035 * S;
    const rFootGem = evalFootOuterR(footGemY) + 0.005 * S;
    const footBezelGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.025 * S, 0.025 * S, 0.014 * S, 0.005 * S, 1, 2.4));
    for (let i = 0; i < 4; i++) {
        const ang = (i * 0.5 + 0.25) * Math.PI;
        const fx = Math.cos(ang) * rFootGem;
        const fz = Math.sin(ang) * rFootGem;
        const yaw = Math.atan2(fx, fz);

        const fBez = makeMesh(`chalice_foot_bezel_${i + 1}`, footBezelGeo, matTrim);
        fBez.position.set(fx, footGemY, fz);
        fBez.rotation.set(-0.48, yaw, 0);
        animGroup.add(fBez);

        const fGem = makeMesh(`chalice_foot_gem_${i + 1}`, heroGemGeo, matGem);
        fGem.position.set(
            Math.cos(ang) * (rFootGem + 0.006 * S),
            footGemY + 0.004 * S,
            Math.sin(ang) * (rFootGem + 0.006 * S)
        );
        fGem.rotation.set(-0.48, yaw, 0);
        fGem.scale.set(L.rGemFoot * 0.85, L.rGemFoot * 0.85, L.rGemFoot * 0.55);
        animGroup.add(fGem);
    }
    footBezelGeo.dispose();

    for (let i = 0; i < 4; i++) {
        const ang = i * Math.PI * 0.5;
        const kx = Math.cos(ang) * (L.rKnop + 0.002 * S);
        const kz = Math.sin(ang) * (L.rKnop + 0.002 * S);
        const kGem = makeMesh(`chalice_knop_gem_${i + 1}`, heroGemGeo, matGem);
        kGem.position.set(kx, L.knopY, kz);
        kGem.rotation.set(0, Math.atan2(kx, kz), 0);
        kGem.scale.set(L.rGemKnop * 0.78, L.rGemKnop * 1.05, L.rGemKnop * 0.52);
        animGroup.add(kGem);
    }
    heroGemGeo.dispose();

    // 5. Front Heraldic Crest Medallion + Circular Canvas Decal
    const medPlaqueGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0], [0.022 * S, 0], [0.024 * S, 0.006 * S], [0.021 * S, 0.011 * S], [0, 0.011 * S]
    ], 18));
    medPlaqueGeo.rotateX(Math.PI * 0.5);
    const medMesh = markNamedPart(makeMesh('chalice_front_medallion', medPlaqueGeo, matTrim));
    medMesh.position.set(0, 0.036 * S, evalFootOuterR(0.036 * S) + 0.004 * S);
    medMesh.rotation.x = -0.45;
    animGroup.add(medMesh);
    medPlaqueGeo.dispose();

    mountSurfaceDecal('chalice_crest_decal', medMesh, matCrestDecal, [0.036 * S, 0.036 * S], {
        face: '+z',
        shape: 'circle',
        surfaceOffset: 0.0045
    });

    // 6. Optional Twin Ornate Scroll Handles, Lower Calyx Petals & Rim Pearls
    if (hasHandlesAndCrown) {
        for (const [side, sgn] of [['l', 1], ['r', -1]]) {
            const topY = L.bowlTopY - 0.018 * S;
            const botY = L.bowlBaseY + 0.016 * S;
            const rTopAnchor = evalBowlOuterR(topY) - 0.008 * S;
            const rBotAnchor = evalBowlOuterR(botY) - 0.008 * S;
            const bowX = L.rBowlTop + 0.064 * S;
            const handlePts = [
                [sgn * rTopAnchor, topY, 0],
                [sgn * (L.rBowlTop + 0.042 * S), topY + 0.020 * S, 0],
                [sgn * bowX, L.gemRingY + 0.036 * S, 0],
                [sgn * (bowX - 0.010 * S), L.gemRingY - 0.022 * S, 0],
                [sgn * (L.rBowlMid + 0.028 * S), botY + 0.018 * S, 0],
                [sgn * rBotAnchor, botY, 0]
            ];
            const handleRadii = [0.011 * S, 0.013 * S, 0.012 * S, 0.010 * S, 0.011 * S, 0.010 * S];
            const handleGeo = bakeConvexEdgeHighlight(makeTaperedTube(handlePts, handleRadii, 16, 8, {
                profile: 'd_trim',
                normalHint: [0, 0, 1]
            }));
            animGroup.add(markNamedPart(makeMesh(`chalice_scroll_handle_${side}`, handleGeo, matTrim)));
            handleGeo.dispose();
        }

        const petalGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.034 * S, 0.068 * S, 0.014 * S, 0.006 * S, 2, 2.3, 1.28));
        const petalY = L.bowlBaseY + 0.038 * S;
        const rPetal = evalBowlOuterR(petalY) + 0.004 * S;
        for (let i = 0; i < 6; i++) {
            const ang = (i / 6) * Math.PI * 2 + Math.PI / 6;
            const px = Math.cos(ang) * rPetal;
            const pz = Math.sin(ang) * rPetal;
            const petal = makeMesh(`chalice_calyx_petal_${i + 1}`, petalGeo, matTrim);
            petal.position.set(px, petalY, pz);
            petal.rotation.set(0.32, Math.atan2(px, pz), 0);
            animGroup.add(petal);
        }
        petalGeo.dispose();

        const pearlGeo = new THREE.SphereGeometry(0.0075 * S, 8, 6);
        const rPearlRing = L.rBowlTop + 0.007 * S;
        for (let i = 0; i < 8; i++) {
            const ang = (i / 8) * Math.PI * 2 + Math.PI / 8;
            const pearl = makeMesh(`chalice_rim_pearl_${i + 1}`, pearlGeo, matBody);
            pearl.position.set(Math.cos(ang) * rPearlRing, L.bowlTopY - 0.014 * S, Math.sin(ang) * rPearlRing);
            animGroup.add(pearl);
        }
        pearlGeo.dispose();
    }

    addSocket('pickup_center', animGroup, [0, L.bowlBaseY * 0.85, 0], [0, 0, 0], { provides: 'pickup' });
    addAutoCollider(animGroup, { name: 'col_chalice_main', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'pickup' });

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