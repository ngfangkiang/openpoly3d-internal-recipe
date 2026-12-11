// Asset: heart_pickup | Pack: powerup_pickup_pack | OpenPoly3D V1.0 Recipe
// Archetype: #6 loot_pickup (powerup_relic) | Rig: handheld_showcase (core_pivot + ring_1_pivot)
export const meta = {
    id: 'heart_pickup',
    name: 'Vitality Heart Pickup',
    pack: 'powerup_pickup_pack',
    archetype: 'loot_pickup',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.28, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['collectible_pickup', 'health_restore', 'powerup_relic'],
    sceneTags: ['heart', 'health', 'pickup', 'powerup', 'relic', 'vitality', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
    parameters: {
        rarity: { type: 'select', group: 'style', default: 'epic', options: ['rare', 'epic', 'legendary'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        heartPlumpness: { type: 'number', group: 'proportion', default: 1.0, min: 0.80, max: 1.25, step: 0.05 },
        hasCrownAndWings: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.80, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Royal Vitality Heart', values: { rarity: 'epic', accentColor: '', heartPlumpness: 1.0, hasCrownAndWings: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Mini Health Heart', values: { rarity: 'rare', accentColor: '', heartPlumpness: 0.82, hasCrownAndWings: false, nightMode: false, scale: 0.80 } },
        grand_max: { label: 'Sovereign Life Relic', values: { rarity: 'legendary', accentColor: '', heartPlumpness: 1.22, hasCrownAndWings: true, nightMode: false, scale: 1.22 } },
        night_or_state: { label: 'Luminous Soul Heart', values: { rarity: 'epic', accentColor: '#FF3B6B', heartPlumpness: 1.05, hasCrownAndWings: true, nightMode: true, scale: 1.02 } },
        alt_silhouette: { label: 'Amber Heart Gem', values: { rarity: 'legendary', accentColor: '#FF9E2C', heartPlumpness: 0.92, hasCrownAndWings: false, nightMode: false, scale: 1.08 } }
    },
    relatedAssets: ['star_powerup_pickup', 'mana_crystal_pickup', 'shield_orb_pickup', 'golden_coin_pickup'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferPropVfxRoleProfile,
        makeMat, makeMesh, makeLatheProfile, makeBeveledExtrude, makeRoundedBox,
        makeTaperedTube, makeFeatherGeo, makeFaceted, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, mountPivotAtLocal, makeOffsetGroup,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const rarity = pick(options.rarity, ['rare', 'epic', 'legendary'], 'epic');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const heartPlumpness = clamp(options.heartPlumpness, 0.80, 1.25, 1.0);
    const hasCrownAndWings = options.hasCrownAndWings !== undefined ? Boolean(options.hasCrownAndWings) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.80, 1.25, 1.0);

    setAppliedOptions({ rarity, accentColor, heartPlumpness, hasCrownAndWings, nightMode, scale: S });

    const roleProfile = inferPropVfxRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, rarity
    });

    const PALETTES = {
        rare: { heart: '#E03E52', core: '#FF6B8A', trim: '#B8C4D0', plinth: '#525964', velvet: '#2F4878', wing: '#EEF5FB' },
        epic: { heart: '#D92648', core: '#FF4F7B', trim: '#D4A24C', plinth: '#4A4E5A', velvet: '#5B2848', wing: '#FFF6E5' },
        legendary: { heart: '#C91D3A', core: '#FF9E2C', trim: '#E6B84C', plinth: '#3E434E', velvet: '#6A2334', wing: '#FFF3D6' }
    };
    const pal = PALETTES[rarity] || PALETTES.epic;
    const coreHex = resolveHex(accentColor, pal.core);
    const heartHex = accentColor ? resolveHex(accentColor, pal.heart) : pal.heart;

    const plinthH = 0.068 * S;
    const stemH = 0.052 * S;
    const heartHalfW = 0.138 * S;
    const heartHalfH = 0.132 * S;
    const heartDepth = 0.072 * S * heartPlumpness;
    const rimDepth = 0.048 * S * heartPlumpness;
    const wingSpan = 0.072 * S;
    const maxBodyOuterR = hasCrownAndWings ? (heartHalfW + wingSpan) : (heartHalfW + 0.018 * S);

    const L = strictLayout({
        S,
        plinthH,
        rPlinth: 0.135 * S,
        rPlinthTop: 0.106 * S,
        rMedallion: 0.024 * S,
        stemH,
        rStem: 0.032 * S,
        heartHalfW,
        heartHalfH,
        heartDepth,
        rimDepth,
        heartCenterY: plinthH + stemH + heartHalfH - 0.016 * S,
        crownH: 0.048 * S,
        rCrown: 0.036 * S,
        wingSpan,
        maxBodyOuterR,
        rRingInner: maxBodyOuterR + 0.030 * S,
        rRingTube: 0.007 * S,
        rStud: 0.008 * S,
        rPearl: 0.009 * S
    });

    const matPlinth = makeMat('mat_heart_plinth', 'stone_mineral', {
        color: pal.plinth, roughness: 0.80, metalness: 0.04, weathering: roleProfile.weatheringPreset
    });
    const matVelvet = makeMat('mat_heart_velvet', 'cloth_accent', {
        color: pal.velvet, roughness: 0.88, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matTrim = makeMat('mat_heart_trim', 'metal_hardware', {
        color: pal.trim, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
    });
    const matRing = makeMat('mat_heart_ring', 'metal_hardware', {
        color: pal.trim, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92, aoAxis: 'radial_y'
    });
    const matHeart = makeMat('mat_heart_body', 'primary_surface', {
        color: heartHex, roughness: 0.14, metalness: 0.10,
        hdrClearcoat: 0.88, hdrClearcoatRoughness: 0.10, surfaceFinish: 'glossy',
        aoMode: 'warm'
    });
    const matCoreGem = makeMat('mat_heart_core_gem', 'emissive_core', {
        color: coreHex, roughness: 0.10, metalness: 0.14,
        emissive: coreHex, emissiveIntensity: nightMode ? 1.45 : 0.38,
        dayEmissive: coreHex, dayEmissiveIntensity: 0.38,
        nightEmissive: coreHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });
    const matWing = makeMat('mat_heart_wing', 'organic_skin', {
        color: pal.wing, roughness: 0.44, metalness: 0.04, aoMode: 'warm'
    });

    const decalEmblem = makeCanvasDecal('mat_heart_emblem_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        const cx = w * 0.5, cy = h * 0.5, r = w * 0.44;
        ctx.fillStyle = '#3B1E2E';
        ctx.beginPath();
        ctx.arc(cx, cy, r, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#E6B84C';
        ctx.lineWidth = w * 0.055;
        ctx.beginPath();
        ctx.arc(cx, cy, r * 0.86, 0, Math.PI * 2);
        ctx.stroke();
        ctx.fillStyle = '#FF4F7B';
        const arm = r * 0.50, bar = r * 0.22;
        ctx.fillRect(cx - bar, cy - arm, bar * 2, arm * 2);
        ctx.fillRect(cx - arm, cy - bar, arm * 2, bar * 2);
        ctx.fillStyle = '#FFF6E5';
        ctx.beginPath();
        ctx.arc(cx, cy, bar * 0.55, 0, Math.PI * 2);
        ctx.fill();
    }, { size: 256, clipCircle: true, roughness: 0.28, metalness: 0.18 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.rarity] || PALETTES.epic;
        const hasAcc = typeof applied.accentColor === 'string' && applied.accentColor.trim().length > 0;
        const cHex = rHex(applied.accentColor, p.core);
        const hHex = hasAcc ? rHex(applied.accentColor, p.heart) : p.heart;
        if (matByName.mat_heart_plinth) matByName.mat_heart_plinth.color.set(p.plinth);
        if (matByName.mat_heart_velvet) matByName.mat_heart_velvet.color.set(p.velvet);
        if (matByName.mat_heart_trim) matByName.mat_heart_trim.color.set(p.trim);
        if (matByName.mat_heart_ring) matByName.mat_heart_ring.color.set(p.trim);
        if (matByName.mat_heart_wing) matByName.mat_heart_wing.color.set(p.wing);
        if (matByName.mat_heart_body) matByName.mat_heart_body.color.set(hHex);
        if (matByName.mat_heart_core_gem) {
            matByName.mat_heart_core_gem.color.set(cHex);
            setDayEmissive(matByName.mat_heart_core_gem, cHex, 0.38);
            setNightEmissive(matByName.mat_heart_core_gem, cHex, 1.45);
        }
    });

    const buildHeartPoints = (halfW, halfH, count = 32) => {
        const pts = [];
        for (let i = 0; i < count; i++) {
            const t = -(i / count) * Math.PI * 2;
            const sx = Math.sin(t);
            const rawX = 16 * sx * sx * sx;
            const rawY = 13 * Math.cos(t) - 5 * Math.cos(2 * t) - 2 * Math.cos(3 * t) - Math.cos(4 * t);
            const nx = rawX / 16;
            const ny = (rawY + 2.55) / 14.45;
            pts.push([nx * halfW, ny * halfH]);
        }
        return pts;
    };

    const plinthBaseGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0],
        [L.rPlinth, 0],
        [L.rPlinth, L.plinthH * 0.34],
        [L.rPlinth * 0.90, L.plinthH * 0.46],
        [L.rPlinth * 0.86, L.plinthH * 0.78],
        [L.rPlinthTop, L.plinthH],
        [0, L.plinthH]
    ], 16));
    animGroup.add(markNamedPart(makeMesh('plinth_base', plinthBaseGeo, matPlinth)));
    plinthBaseGeo.dispose();

    const plinthTrimGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [L.rPlinth * 0.88, L.plinthH * 0.32],
        [L.rPlinth * 1.04, L.plinthH * 0.36],
        [L.rPlinth * 1.04, L.plinthH * 0.50],
        [L.rPlinth * 0.87, L.plinthH * 0.54]
    ], 16));
    animGroup.add(makeMesh('plinth_trim_band', plinthTrimGeo, matTrim));
    plinthTrimGeo.dispose();

    const velvetGeo = makeLatheProfile([
        [0, L.plinthH - 0.004 * S],
        [L.rPlinthTop * 0.90, L.plinthH - 0.004 * S],
        [L.rPlinthTop * 0.86, L.plinthH + 0.012 * S],
        [0, L.plinthH + 0.016 * S]
    ], 16);
    animGroup.add(makeMesh('plinth_velvet_pad', velvetGeo, matVelvet));
    velvetGeo.dispose();

    const footGeo = makeRoundedBox(0.032 * S, 0.022 * S, 0.032 * S, 0.007 * S, 1, 2.3);
    for (let i = 0; i < 4; i++) {
        const ang = (i * 0.5 + 0.25) * Math.PI;
        const foot = makeMesh(`plinth_corner_foot_${i + 1}`, footGeo, matTrim);
        foot.position.set(Math.cos(ang) * L.rPlinth * 0.90, 0.011 * S, Math.sin(ang) * L.rPlinth * 0.90);
        foot.rotation.y = -ang;
        animGroup.add(foot);
    }
    footGeo.dispose();

    const medGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0], [L.rMedallion, 0], [L.rMedallion, 0.009 * S],
        [L.rMedallion * 0.86, 0.013 * S], [0, 0.013 * S]
    ], 16));
    medGeo.rotateX(Math.PI * 0.5);
    const medFront = makeMesh('plinth_medallion_front', medGeo, matTrim);
    medFront.position.set(0, L.plinthH * 0.52, L.rPlinth * 0.87);
    animGroup.add(medFront);

    const medBack = makeMesh('plinth_medallion_back', medGeo, matTrim);
    medBack.position.set(0, L.plinthH * 0.52, -L.rPlinth * 0.87);
    medBack.rotation.y = Math.PI;
    animGroup.add(medBack);
    medGeo.dispose();

    mountSurfaceDecal('plinth_vitality_emblem', medFront, decalEmblem, [L.rMedallion * 1.62, L.rMedallion * 1.62], {
        face: '+z', shape: 'circle', surfaceOffset: 0.0045, conformToSurface: 'auto', parent: animGroup
    });

    const stemGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, L.plinthH - 0.006 * S],
        [L.rStem * 1.65, L.plinthH - 0.006 * S],
        [L.rStem * 1.35, L.plinthH + L.stemH * 0.26],
        [L.rStem * 0.78, L.plinthH + L.stemH * 0.58],
        [L.rStem * 1.25, L.plinthH + L.stemH * 0.96],
        [L.rStem * 1.48, L.plinthH + L.stemH + 0.014 * S],
        [0, L.plinthH + L.stemH + 0.014 * S]
    ], 14));
    animGroup.add(markNamedPart(makeMesh('cradle_stem', stemGeo, matTrim)));
    stemGeo.dispose();

    const collarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [L.rStem * 0.72, L.plinthH + L.stemH * 0.44],
        [L.rStem * 1.18, L.plinthH + L.stemH * 0.52],
        [L.rStem * 1.18, L.plinthH + L.stemH * 0.64],
        [L.rStem * 0.72, L.plinthH + L.stemH * 0.72]
    ], 14));
    animGroup.add(makeMesh('cradle_mid_collar', collarGeo, matPlinth));
    collarGeo.dispose();

    for (const [tag, sgn] of [['l', 1], ['r', -1]]) {
        const prongPts = [
            [sgn * L.rStem * 0.95, L.plinthH + L.stemH * 0.85, 0],
            [sgn * L.heartHalfW * 0.48, L.plinthH + L.stemH + 0.022 * S, 0],
            [sgn * L.heartHalfW * 0.74, L.plinthH + L.stemH + 0.072 * S, 0]
        ];
        const prongGeo = makeTaperedTube(prongPts, [0.011 * S, 0.009 * S, 0.006 * S], 10, 8, { profile: 'strap' });
        animGroup.add(makeMesh(`cradle_prong_${tag}`, prongGeo, matTrim));
        prongGeo.dispose();
    }

    const corePivot = mountPivotAtLocal('core_pivot', animGroup, [0, L.heartCenterY, 0], {
        role: 'energy_core',
        kind: 'rigid_pivot',
        order: 'YXZ',
        axes: ['y'],
        limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: 12, spinAxis: 'y', bobAmpMeters: 0.012, bobHz: 0.85 }
    });

    const outerPts = buildHeartPoints(L.heartHalfW, L.heartHalfH, 32);
    const rimGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(outerPts, L.rimDepth, 0.012 * S, {
        axis: 'z', bevelSegments: 2, smoothBevel: true, bevelHighlight: 0.14
    }));
    corePivot.add(markNamedPart(makeMesh('heart_outer_rim', rimGeo, matTrim)));
    rimGeo.dispose();

    const innerPts = buildHeartPoints(L.heartHalfW * 0.89, L.heartHalfH * 0.89, 32);
    const bodyGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(innerPts, L.heartDepth, 0.018 * S * heartPlumpness, {
        axis: 'z', bevelSegments: 3, smoothBevel: true, bevelHighlight: 0.10
    }));
    corePivot.add(markNamedPart(makeMesh('heart_body_core', bodyGeo, matHeart)));
    bodyGeo.dispose();

    const gemBezelPts = buildHeartPoints(L.heartHalfW * 0.42, L.heartHalfH * 0.42, 24);
    const gemBezelGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(gemBezelPts, 0.014 * S, 0.004 * S, {
        axis: 'z', bevelSegments: 1, smoothBevel: true
    }));
    const gemPts = buildHeartPoints(L.heartHalfW * 0.33, L.heartHalfH * 0.33, 18);
    const gemGeo = bakeConvexEdgeHighlight(makeFaceted(makeBeveledExtrude(gemPts, 0.018 * S, 0.007 * S, {
        axis: 'z', bevelSegments: 1, smoothBevel: false
    })));
    const gemFaceZ = L.heartDepth * 0.5 + 0.016 * S * heartPlumpness;

    for (const [sideTag, zSgn] of [['front', 1], ['back', -1]]) {
        const bezel = makeMesh(`heart_gem_bezel_${sideTag}`, gemBezelGeo, matTrim);
        bezel.position.set(0, 0.008 * S, zSgn * (gemFaceZ - 0.006 * S));
        corePivot.add(bezel);

        const gem = markNamedPart(makeMesh(`heart_core_gem_${sideTag}`, gemGeo, matCoreGem, false));
        gem.position.set(0, 0.008 * S, zSgn * (gemFaceZ + 0.002 * S));
        corePivot.add(gem);
    }
    gemBezelGeo.dispose();
    gemGeo.dispose();

    const rivetGeo = new THREE.SphereGeometry(L.rStud, 8, 6);
    for (const [idx, rx, ry] of [
        [1, -L.heartHalfW * 0.74, L.heartHalfH * 0.58],
        [2, L.heartHalfW * 0.74, L.heartHalfH * 0.58],
        [3, -L.heartHalfW * 0.54, -L.heartHalfH * 0.34],
        [4, L.heartHalfW * 0.54, -L.heartHalfH * 0.34]
    ]) {
        const stud = makeMesh(`heart_rim_rivet_${idx}`, rivetGeo, matTrim);
        stud.position.set(rx, ry, 0);
        stud.scale.set(1.0, 1.0, 1.5);
        corePivot.add(stud);
    }
    rivetGeo.dispose();

    const bailGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0], [0.016 * S, 0], [0.020 * S, 0.012 * S], [0.014 * S, 0.024 * S], [0, 0.024 * S]
    ], 12));
    const topBail = makeMesh('heart_top_cleft_bail', bailGeo, matTrim);
    topBail.position.set(0, L.heartHalfH * 0.48, 0);
    corePivot.add(topBail);
    bailGeo.dispose();

    if (hasCrownAndWings) {
        const crownY = L.heartHalfH * 0.62;
        const crownBandGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, 0],
            [L.rCrown * 0.88, 0],
            [L.rCrown * 1.06, L.crownH * 0.42],
            [L.rCrown * 0.84, L.crownH * 0.42],
            [0, L.crownH * 0.14]
        ], 14));
        const crownBand = markNamedPart(makeMesh('heart_royal_crown', crownBandGeo, matTrim));
        crownBand.position.set(0, crownY, 0);
        corePivot.add(crownBand);
        crownBandGeo.dispose();

        const prongGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, 0], [0.011 * S, 0], [0.005 * S, L.crownH * 0.62], [0, L.crownH * 0.65]
        ], 8));
        const pearlGeo = new THREE.SphereGeometry(L.rPearl, 8, 6);
        for (let i = 0; i < 3; i++) {
            const ang = (i / 3) * Math.PI * 2 + Math.PI * 0.5;
            const px = Math.cos(ang) * L.rCrown * 0.86;
            const pz = Math.sin(ang) * L.rCrown * 0.86;
            const prong = makeMesh(`crown_prong_${i + 1}`, prongGeo, matTrim);
            prong.position.set(px, crownY + L.crownH * 0.34, pz);
            prong.rotation.z = -Math.cos(ang) * 0.22;
            prong.rotation.x = Math.sin(ang) * 0.22;
            corePivot.add(prong);

            const pearl = makeMesh(`crown_pearl_${i + 1}`, pearlGeo, matCoreGem, false);
            pearl.position.set(px * 1.15, crownY + L.crownH * 0.98, pz * 1.15);
            corePivot.add(pearl);
        }
        prongGeo.dispose();
        pearlGeo.dispose();

        const claspGeo = makeRoundedBox(0.022 * S, 0.036 * S, 0.028 * S, 0.007 * S, 1, 2.3);
        for (const [sideTag, sgn] of [['l', 1], ['r', -1]]) {
            const clasp = makeMesh(`heart_wing_clasp_${sideTag}`, claspGeo, matTrim);
            clasp.position.set(sgn * (L.heartHalfW - 0.006 * S), L.heartHalfH * 0.18, 0);
            clasp.rotation.z = sgn * -0.18;
            corePivot.add(clasp);

            for (const [fi, fLen, fWid, fY, fRotZ, fZ] of [
                [1, L.wingSpan * 1.05, 0.026 * S, L.heartHalfH * 0.30, 0.38, 0.004 * S],
                [2, L.wingSpan * 0.86, 0.023 * S, L.heartHalfH * 0.16, 0.10, -0.002 * S],
                [3, L.wingSpan * 0.64, 0.020 * S, L.heartHalfH * 0.02, -0.22, -0.006 * S]
            ]) {
                const featherGeo = makeFeatherGeo(fLen, fWid, 0.009 * S, {
                    side: sideTag, droop: 0.008 * S, style: 'avian_organic'
                });
                const feather = makeMesh(`heart_wing_${sideTag}_feather_${fi}`, featherGeo, matWing);
                feather.position.set(sgn * (L.heartHalfW - 0.008 * S), fY, fZ);
                feather.rotation.set(0, sgn > 0 ? Math.PI * 0.5 : -Math.PI * 0.5, sgn * fRotZ);
                corePivot.add(feather);
                featherGeo.dispose();
            }
        }
        claspGeo.dispose();

        const ring1Pivot = mountPivotAtLocal('ring_1_pivot', animGroup, [0, L.heartCenterY, 0], {
            role: 'vfx_spinner',
            kind: 'rigid_pivot',
            order: 'XYZ',
            axes: ['y'],
            limitsDeg: { y: [-360, 360] },
            idleMotion: { spinRpm: 18, spinAxis: 'y' }
        });
        const ring1Offset = makeOffsetGroup(ring1Pivot, 'ring_1_offset', { rot: [0.28, 0, -0.18] });

        const ringPts = [];
        const ringSegs = 28;
        const rMid = L.rRingInner + L.rRingTube;
        for (let i = 0; i < ringSegs; i++) {
            const a = (i / ringSegs) * Math.PI * 2;
            ringPts.push([Math.cos(a) * rMid, 0, Math.sin(a) * rMid]);
        }
        const haloGeo = bakeConvexEdgeHighlight(makeTaperedTube(ringPts, L.rRingTube, ringSegs, 8, {
            closed: true, profile: 'strap', aspect: 0.72
        }));
        ring1Offset.add(markNamedPart(makeMesh('orbit_halo_ring', haloGeo, matRing)));
        haloGeo.dispose();

        const orbGeo = makeFaceted(new THREE.OctahedronGeometry(0.013 * S, 0));
        for (let i = 0; i < 4; i++) {
            const a = (i * 0.5) * Math.PI;
            const orb = makeMesh(`orbit_ring_gem_${i + 1}`, orbGeo, matCoreGem, false);
            orb.position.set(Math.cos(a) * rMid, 0, Math.sin(a) * rMid);
            ring1Offset.add(orb);
        }
        orbGeo.dispose();
    }

    addSocket('pickup_center', animGroup, [0, L.heartCenterY, 0], [0, 0, 0], { provides: 'pickup' });
    addAutoCollider(animGroup, { name: 'col_heart_pickup_main', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'pickup' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'auto-bottom', rigMetrics: {}
    });
}